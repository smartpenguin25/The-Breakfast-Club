"use client";
import { totals } from "@/lib/points";

const initials = (n) => (n || "?").trim().split(/\s+/).map((w) => w[0]).slice(0, 2).join("").toUpperCase();

export default function Leaderboard({ users = {}, currentId, board, setBoard, serverRows }) {
  // Public/shared leaderboard from the server; fall back to local if offline.
  const rows = (serverRows && serverRows.length)
    ? serverRows
    : Object.values(users)
        .map((u) => { const t = totals(u); return { id: u.id, name: u.name, picture: u.picture, all: t.all, month: t.month }; })
        .sort((a, b) => (board === "all" ? b.all - a.all : b.month - a.month))
        .slice(0, 5);

  return (
    <div className="card leaderboard">
      <h3>🏆 Leaderboard</h3>
      <div className="lb-tabs">
        <button className={"lb-tab" + (board === "all" ? " is-active" : "")} onClick={() => setBoard("all")}>All-time</button>
        <button className={"lb-tab" + (board === "month" ? " is-active" : "")} onClick={() => setBoard("month")}>This month</button>
      </div>
      <div className="lb-list">
        {rows.map((r, i) => {
          const pts = board === "all" ? r.all : r.month;
          return (
            <div key={r.id} className={"lb-row" + (r.id === currentId ? " me" : "")}>
              <span className="lb-rank">{i + 1}</span>
              {r.picture
                ? <span className="lb-av"><img src={r.picture} alt="" /></span>
                : <span className="lb-av">{initials(r.name)}</span>}
              <span className="lb-name">{r.name}</span>
              <span className="lb-pts">{pts}<small> pts</small></span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
