import { NextResponse } from "next/server";
import { readSession } from "@/lib/server/auth";
import { stateFor } from "@/lib/server/store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  const session = readSession();
  if (!session) return NextResponse.json({ user: null });
  try {
    const state = await stateFor(session);
    return NextResponse.json({ state });
  } catch (e) {
    return NextResponse.json({ error: String(e?.message || e) }, { status: 500 });
  }
}
