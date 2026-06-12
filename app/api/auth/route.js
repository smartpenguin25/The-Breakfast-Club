import { NextResponse } from "next/server";
import { verifyGoogleCredential, makeGuest, makeSessionToken, SESSION_COOKIE, cookieOptions } from "@/lib/server/auth";
import { stateFor } from "@/lib/server/store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request) {
  try {
    const body = await request.json().catch(() => ({}));
    let session;
    if (body.credential) {
      session = await verifyGoogleCredential(body.credential); // verified server-side
    } else if (body.guest) {
      session = makeGuest();
    } else {
      return NextResponse.json({ error: "no credential" }, { status: 400 });
    }
    const state = await stateFor(session);
    const res = NextResponse.json({ ok: true, state });
    res.cookies.set(
      SESSION_COOKIE,
      makeSessionToken({ uid: session.uid, name: session.name, picture: session.picture, kind: session.kind }),
      cookieOptions()
    );
    return res;
  } catch (e) {
    return NextResponse.json({ error: String(e?.message || e) }, { status: 401 });
  }
}
