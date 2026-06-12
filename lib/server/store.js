/* ============================================================================
   Shared club store (server-side).
   - On Vercel: uses Vercel KV (set env KV_REST_API_URL + KV_REST_API_TOKEN by
     creating a KV/Upstash store and connecting it to the project).
   - Locally / no KV: uses a JSON file at .data/db.json so dev still works.
   This is what makes the leaderboard PUBLIC across all visitors once deployed.
   ========================================================================== */
import { totals, logBreakfast } from "@/lib/points";

const useKV = !!(process.env.KV_REST_API_URL && process.env.KV_REST_API_TOKEN);
const DB_KEY = "tbc:db:v1";

const SEED = [
  { name: "Arth Gada", tag: "Founding Father" },
  { name: "Ishaan R.", tag: "Streak Keeper" },
  { name: "Meher K.", tag: "Social Architect" },
  { name: "Dev Patel", tag: "member" },
  { name: "Sara N.", tag: "member" },
  { name: "Rohan T.", tag: "member" },
];

function emptyDB() {
  const users = {};
  SEED.forEach((m, i) => {
    users["seed_" + i] = { id: "seed_" + i, name: m.name, picture: null, tag: m.tag, days: {}, plates: [] };
  });
  return { users, firstByDay: {} };
}

/* ---- low-level read/write (KV or file) ---- */
async function rawRead() {
  if (useKV) {
    const { kv } = await import("@vercel/kv");
    return (await kv.get(DB_KEY)) || null;
  }
  const fs = await import("fs");
  const path = await import("path");
  const file = path.join(process.cwd(), ".data", "db.json");
  try { return JSON.parse(fs.readFileSync(file, "utf8")); } catch { return null; }
}
async function rawWrite(db) {
  if (useKV) {
    const { kv } = await import("@vercel/kv");
    await kv.set(DB_KEY, db);
    return;
  }
  const fs = await import("fs");
  const path = await import("path");
  const dir = path.join(process.cwd(), ".data");
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "db.json"), JSON.stringify(db));
}

async function getDB() {
  let db = await rawRead();
  if (!db || !db.users) { db = emptyDB(); await rawWrite(db); }
  if (!db.firstByDay) db.firstByDay = {};
  return db;
}

/* ---- public API ---- */
function boardData(db, userId) {
  const rows = Object.values(db.users).map((u) => {
    const t = totals(u);
    return { id: u.id, name: u.name, picture: u.picture || null, all: t.all, month: t.month };
  });
  const all = [...rows].sort((a, b) => b.all - a.all || a.name.localeCompare(b.name));
  const month = [...rows].sort((a, b) => b.month - a.month || a.name.localeCompare(b.name));
  const rankIdx = all.findIndex((r) => r.id === userId);
  const me = rows.find((r) => r.id === userId) || null;
  return {
    all: all.slice(0, 5),
    month: month.slice(0, 5),
    rank: rankIdx >= 0 ? rankIdx + 1 : all.length + 1,
    total: me ? me.all : 0,
    monthTotal: me ? me.month : 0,
  };
}

export async function getLeaderboard(userId) {
  const db = await getDB();
  return boardData(db, userId);
}

/* ensure a user record exists for the verified session identity */
function ensureUser(db, session) {
  const u = db.users[session.uid];
  if (!u) {
    db.users[session.uid] = { id: session.uid, name: session.name || "Member", picture: session.picture || null, days: {}, plates: [] };
    return true;
  }
  let changed = false;
  if (session.name && u.name !== session.name) { u.name = session.name; changed = true; }
  if (session.picture && u.picture !== session.picture) { u.picture = session.picture; changed = true; }
  return changed;
}

function buildState(db, session) {
  const u = db.users[session.uid];
  const t = totals(u);
  const bd = boardData(db, session.uid);
  return {
    user: { uid: session.uid, name: u.name, picture: u.picture || null, kind: session.kind || "guest" },
    days: u.days,
    plates: (u.plates || []).slice(0, 10),
    totals: { all: t.all, month: t.month, streak: t.streak, longest: t.longest, count: t.count },
    board: { all: bd.all, month: bd.month },
    rank: bd.rank,
  };
}

/* full dashboard state for the signed-in user (creates the record if new) */
export async function stateFor(session) {
  const db = await getDB();
  if (ensureUser(db, session)) await rawWrite(db);
  return buildState(db, session);
}

/* record today's breakfast for the verified user; returns earned + new state */
export async function logFor(session, { dish, balanced }) {
  const db = await getDB();
  ensureUser(db, session);
  const res = logBreakfast(db.users[session.uid], db.firstByDay, dish, balanced, null);
  await rawWrite(db);
  return { ...res, state: buildState(db, session) };
}
