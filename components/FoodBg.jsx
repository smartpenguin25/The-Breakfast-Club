"use client";
import { useMemo } from "react";

const ICON_FILES = [
  "alarm", "coffee", "juice", "milk", "eggs", "cornflakes", "sandwich", "bacon",
  "toast", "croissant", "cerealbowl", "apple", "jam", "honey", "pancakes", "cheese",
];

/* A sparse, scattered field of the real breakfast icons — bigger, fewer,
   non-repeating, fixed behind the content on the white canvas. */
export default function FoodBg() {
  const items = useMemo(() => {
    const cols = 4, rows = 4, out = [];
    let k = 0;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const id = ICON_FILES[(k * 5) % ICON_FILES.length];
        const jx = ((k * 53) % 80) / 10 - 4;   // ±4%
        const jy = ((k * 31) % 70) / 10 - 3.5;  // ±3.5%
        const left = ((c + 0.5) / cols) * 100 + jx;
        const top = ((r + 0.5) / rows) * 100 + jy;
        const size = 74 + ((k * 17) % 42);      // 74–116px (a little bigger)
        const rot = ((k * 47) % 34) - 17;
        out.push({ id, left, top, size, rot, key: k });
        k++;
      }
    }
    return out;
  }, []);

  return (
    <div className="food-bg" aria-hidden="true">
      {items.map((it) => (
        <img
          key={it.key}
          src={`/icons/${it.id}.png`}
          alt=""
          className="food-bg-ic"
          style={{
            left: `${it.left}%`,
            top: `${it.top}%`,
            width: `${it.size}px`,
            transform: `translate(-50%,-50%) rotate(${it.rot}deg)`,
          }}
        />
      ))}
    </div>
  );
}
