import { NextResponse } from "next/server";
import { getLeaderboard } from "@/lib/server/store";

export const dynamic = "force-dynamic"; // always fresh, public

export async function GET(request) {
  const userId = new URL(request.url).searchParams.get("userId") || "";
  try {
    const data = await getLeaderboard(userId);
    return NextResponse.json(data);
  } catch (e) {
    return NextResponse.json({ error: String(e) }, { status: 500 });
  }
}
