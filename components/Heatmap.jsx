"use client";
import { dayKey, fromKey, addDays, totals } from "@/lib/points";

const MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
function levelFor(points) {
  if (!points) return 0;
  if (points <= 5) return 1;
  if (points <= 10) return 2;
  if (points <= 20) return 3;
  return 4;
}

export default function Heatmap({ user }) {
  const weeks = 27;
  const end = new Date(); end.setHours(0, 0, 0, 0);
  const start = addDays(end, -(weeks - 1) * 7 - end.getDay());

  const monthCells = [];
  const weekCols = [];
  let lastMonth = -1;
  for (let w = 0; w < weeks; w++) {
    const colStart = addDays(start, w * 7);
    const m = colStart.getMonth();
    monthCells.push(
      <span key={"m" + w} style={{ gridColumn: w + 1 }}>{m !== lastMonth ? MONTHS[m] : ""}</span>
    );
    lastMonth = m;

    const cells = [];
    for (let d = 0; d < 7; d++) {
      const date = addDays(colStart, d);
      const key = dayKey(date);
      if (date > end) { cells.push(<span key={key} className="hm-cell future" />); continue; }
      const rec = user.days[key];
      const lvl = levelFor(rec?.points);
      const title = rec ? `${key} · ${rec.points} pts${rec.dish ? " · " + rec.dish : ""}` : `${key} · no breakfast`;
      cells.push(<span key={key} className="hm-cell" data-lvl={lvl} title={title} />);
    }
    weekCols.push(<div key={"w" + w} className="hm-week">{cells}</div>);
  }

  return (
    <div className="heatmap">
      <div />
      <div className="hm-monthrow" style={{ gridTemplateColumns: `repeat(${weeks},13px)`, gap: "3px" }}>{monthCells}</div>
      <div className="hm-daylabels"><span /><span>Mon</span><span /><span>Wed</span><span /><span>Fri</span><span /></div>
      <div className="hm-weeks">{weekCols}</div>
    </div>
  );
}

export function HeatmapSummary({ user }) {
  const t = totals(user);
  return <>{t.count} breakfasts logged · longest streak {t.longest} days</>;
}
