import { NextResponse } from "next/server";
import { readSession } from "@/lib/server/auth";
import { logFor } from "@/lib/server/store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request) {
  const session = readSession();
  if (!session) return NextResponse.json({ error: "not signed in" }, { status: 401 });
  try {
    const body = await request.json().catch(() => ({}));
    const out = await logFor(session, { dish: body.dish, balanced: body.balanced });
    return NextResponse.json(out);
  } catch (e) {
    return NextResponse.json({ error: String(e?.message || e) }, { status: 500 });
  }
}
