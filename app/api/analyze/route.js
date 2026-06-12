import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MODEL = "gemini-2.5-flash";

/* Real Gemini vision runs server-side so the API key (GEMINI_API_KEY) never
   reaches the browser. If the key is absent or the call fails, we return
   { fallback: true } and the client uses its built-in "chef brain". */
export async function POST(request) {
  const key = process.env.GEMINI_API_KEY;
  if (!key) return NextResponse.json({ fallback: true });
  try {
    const { dataUrl } = await request.json();
    if (!dataUrl || !dataUrl.includes(",")) return NextResponse.json({ fallback: true });
    const b64 = dataUrl.split(",")[1];
    const mime = dataUrl.substring(5, dataUrl.indexOf(";"));
    const prompt = `You are "Chef AI", a fun, warm breakfast coach for The Breakfast Club.
Look at this breakfast photo. Identify the single main dish. Reply ONLY as compact JSON:
{"dish":"<name>","confidence":<0-100>,"opener":"<one upbeat fun sentence starting like 'Oh wow,'>",
"calories":<int>,"protein":<g int>,"carbs":<g int>,"fat":<g int>,"fiber":<g int>,
"balanced":<0-100 how complete a balanced breakfast this is>,"note":"<one helpful tip>"}`;
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent?key=${encodeURIComponent(key)}`;
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }, { inline_data: { mime_type: mime, data: b64 } }] }],
        generationConfig: { maxOutputTokens: 2048, temperature: 0.9 },
      }),
    });
    if (!res.ok) return NextResponse.json({ fallback: true });
    const json = await res.json();
    const text = json.candidates?.[0]?.content?.parts?.[0]?.text || "";
    const m = text.match(/\{[\s\S]*\}/);
    if (!m) return NextResponse.json({ fallback: true });
    const d = JSON.parse(m[0]);
    return NextResponse.json({ ...d, source: "Gemini" });
  } catch {
    return NextResponse.json({ fallback: true });
  }
}
