/* localStorage persistence, club seeding, and the food-scatter background. */
import { FOOD_DB } from "./foodData";
import { BASE_POINTS, dayKey, addDays } from "./points";
import { ICONS, BG_ICONS } from "./icons";

export const LS = {
  // v2 — fresh start: everyone resets to 0 points / empty heatmap
  users: "tbc_users_v2",
  session: "tbc_session_v2",
  firstByDay: "tbc_firstByDay_v2",
  keys: "tbc_keys_v1",
};

// Only the (public) Google Client ID lives client-side. The Gemini key is
// server-only (GEMINI_API_KEY env var, used by /api/analyze).
export const DEFAULT_KEYS = {
  googleClientId: "999017755564-7k4q72kq55nh91jikuv74q6dslgf3j04.apps.googleusercontent.com",
};

export const read = (k, d) => {
  if (typeof window === "undefined") return d;
  try { const v = JSON.parse(localStorage.getItem(k)); return v ?? d; } catch { return d; }
};
export const write = (k, v) => { if (typeof window !== "undefined") localStorage.setItem(k, JSON.stringify(v)); };

export function loadKeys() {
  const k = read(LS.keys, {});
  return { googleClientId: k.googleClientId || DEFAULT_KEYS.googleClientId };
}

/* ---- seeding ---- */
const SEED_MEMBERS = [
  { name: "Arth Gada", tag: "Founding Father", density: 0.92 },
  { name: "Ishaan R.", tag: "Streak Keeper", density: 0.74 },
  { name: "Meher K.", tag: "Social Architect", density: 0.81 },
  { name: "Dev Patel", tag: "member", density: 0.55 },
  { name: "Sara N.", tag: "member", density: 0.66 },
  { name: "Rohan T.", tag: "member", density: 0.40 },
];

function rng(seed) { let s = seed; return () => (s = (s * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff; }

export function buildHistory(density, seed, firstByDay, days = 175) {
  const out = {}; const rand = rng(seed); let streak = 0;
  for (let i = days; i >= 1; i--) {
    const key = dayKey(addDays(new Date(), -i));
    if (rand() < density) {
      streak++; const first = rand() < 0.18 ? BASE_POINTS : 0;
      out[key] = { points: BASE_POINTS * streak + first, base: BASE_POINTS * streak, first: first > 0,
        dish: FOOD_DB[Math.floor(rand() * FOOD_DB.length)].name, balanced: 60 + Math.floor(rand() * 30) };
      if (first) firstByDay[key] = "seed:" + seed;
    } else { streak = 0; }
  }
  return out;
}

export function seedClub(users, firstByDay) {
  let changed = false;
  SEED_MEMBERS.forEach((m, i) => {
    const id = "seed_" + i;
    if (!users[id]) {
      // everyone starts at zero — a clean slate
      users[id] = { id, name: m.name, email: null, picture: null, provider: "seed",
        tag: m.tag, days: {}, plates: [] };
      changed = true;
    }
  });
  return changed;
}

// new members start clean (0 points, empty heatmap)
export function plantStarterHistory(user /*, firstByDay */) {
  user.days = {};
}

/* ============================================================================
   Food-scatter background: white canvas + bigger, vivid, scattered dishes.
   Returns { url, size } for use as a CSS background-image.
   ========================================================================== */
export function buildFoodBackground() {
  const cells = [];
  const cols = 4, rows = 4, step = 170, pad = 36;
  let k = 0;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const id = BG_ICONS[(k * 7 + r * 5) % BG_ICONS.length];
      const jx = ((k * 53) % 60) - 30;
      const jy = ((k * 37) % 60) - 30;
      const rot = ((k * 47) % 36) - 18;
      const sc = 0.72 + ((k * 13) % 34) / 100; // ~46–68px — a touch bigger
      const x = pad + c * step + jx;
      const y = pad + r * step + jy;
      const icon = ICONS[id].replace("<svg ", '<svg width="64" height="64" ');
      cells.push(`<g transform="translate(${x},${y}) rotate(${rot} 32 32) scale(${sc})">${icon}</g>`);
      k++;
    }
  }
  const T = cols * step + 2 * pad;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${T}" height="${T}" viewBox="0 0 ${T} ${T}"><g opacity="0.95">${cells.join("")}</g></svg>`;
  return { url: `url("data:image/svg+xml,${encodeURIComponent(svg)}")`, size: `${T}px ${T}px` };
}

/* small SVG -> data URI for inline icon rendering in React (dangerouslySetInnerHTML) */
export function iconHTML(name) { return ICONS[name] || ""; }
