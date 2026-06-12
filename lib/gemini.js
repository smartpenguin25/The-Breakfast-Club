/* AI breakfast analysis — calls the server route (which holds the Gemini key
   in an env var), falling back to the built-in "chef brain" if it's not set. */
import { FOOD_DB } from "./foodData";

export async function analyze(dataUrl) {
  try {
    const r = await fetch("/api/analyze", {
      method: "POST", headers: { "content-type": "application/json" },
      body: JSON.stringify({ dataUrl }),
    });
    if (r.ok) {
      const d = await r.json();
      if (d && !d.fallback && d.dish) return { ...d, source: d.source || "Gemini", correctable: false };
    }
  } catch (e) { console.warn("analyze route failed, using chef brain:", e); }
  return await analyzeOffline(dataUrl);
}

export async function analyzeOffline(dataUrl) {
  await new Promise((r) => setTimeout(r, 1100));
  const avg = await averageColor(dataUrl);
  let best = FOOD_DB[0], bestDist = Infinity;
  for (const f of FOOD_DB) {
    const dist = (f.color[0]-avg[0])**2 + (f.color[1]-avg[1])**2 + (f.color[2]-avg[2])**2;
    if (dist < bestDist) { bestDist = dist; best = f; }
  }
  return dishToResult(best, 70 + Math.floor(Math.random() * 22), true);
}

export function dishToResult(f, confidence, correctable) {
  return {
    dish: f.name, confidence,
    opener: f.openers[Math.floor(Math.random() * f.openers.length)],
    calories: f.calories, protein: f.protein, carbs: f.carbs, fat: f.fat, fiber: f.fiber,
    balanced: f.balanced, note: f.note, source: "Chef brain", correctable,
  };
}

export function averageColor(dataUrl) {
  return new Promise((res) => {
    const img = new Image();
    img.onload = () => {
      const c = document.createElement("canvas"); c.width = 40; c.height = 40;
      const ctx = c.getContext("2d"); ctx.drawImage(img, 0, 0, 40, 40);
      const d = ctx.getImageData(0, 0, 40, 40).data;
      let r = 0, g = 0, b = 0, n = 0;
      for (let i = 0; i < d.length; i += 4) { r += d[i]; g += d[i+1]; b += d[i+2]; n++; }
      res([r/n, g/n, b/n]);
    };
    img.onerror = () => res([200, 180, 120]);
    img.src = dataUrl;
  });
}

/* shrink a photo to a small JPEG thumbnail for localStorage */
export function makeThumb(dataUrl, max = 240) {
  return new Promise((res) => {
    const img = new Image();
    img.onload = () => {
      const scale = Math.min(1, max / Math.max(img.width, img.height));
      const c = document.createElement("canvas");
      c.width = Math.round(img.width * scale); c.height = Math.round(img.height * scale);
      c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
      try { res(c.toDataURL("image/jpeg", 0.7)); } catch { res(null); }
    };
    img.onerror = () => res(null);
    img.src = dataUrl;
  });
}
