/* ============================================================================
   Server-side authentication.
   - Google sign-in is verified ON THE SERVER (token signature/audience checked
     against Google), so a client can never claim to be another user.
   - Identity is then carried in an HMAC-signed, httpOnly session cookie.
   - "Guest" gives a random server-assigned id (no chosen username) so it can
     never impersonate a real account.
   Set SESSION_SECRET (and optionally GOOGLE_CLIENT_ID) in the environment.
   ========================================================================== */
import crypto from "crypto";
import { cookies } from "next/headers";

const SECRET = process.env.SESSION_SECRET || "tbc-dev-secret-CHANGE-ME-in-prod";
export const SESSION_COOKIE = "tbc_session";
const CLIENT_ID =
  process.env.GOOGLE_CLIENT_ID ||
  "999017755564-7k4q72kq55nh91jikuv74q6dslgf3j04.apps.googleusercontent.com";

const b64url = (buf) => Buffer.from(buf).toString("base64url");

export function makeSessionToken(session) {
  const body = b64url(JSON.stringify({ ...session, iat: Date.now() }));
  const sig = crypto.createHmac("sha256", SECRET).update(body).digest("base64url");
  return `${body}.${sig}`;
}

export function verifySessionToken(token) {
  if (!token || !token.includes(".")) return null;
  const [body, sig] = token.split(".");
  const expect = crypto.createHmac("sha256", SECRET).update(body).digest("base64url");
  const a = Buffer.from(sig);
  const b = Buffer.from(expect);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;
  try { return JSON.parse(Buffer.from(body, "base64url").toString()); } catch { return null; }
}

/* Verify a Google ID token (the GIS `credential`) with Google directly. */
export async function verifyGoogleCredential(credential) {
  const res = await fetch(
    "https://oauth2.googleapis.com/tokeninfo?id_token=" + encodeURIComponent(credential)
  );
  if (!res.ok) throw new Error("invalid Google token");
  const c = await res.json();
  if (c.aud !== CLIENT_ID) throw new Error("token not issued for this app");
  if (c.iss !== "accounts.google.com" && c.iss !== "https://accounts.google.com")
    throw new Error("bad token issuer");
  return {
    uid: "g_" + c.sub,
    name: c.name || c.email || "Member",
    picture: c.picture || null,
    email: c.email || null,
    kind: "google",
  };
}

export function makeGuest() {
  const rand = crypto.randomBytes(6).toString("hex");
  const num = 1000 + (crypto.randomBytes(2).readUInt16BE(0) % 9000);
  return { uid: "guest_" + rand, name: "Guest " + num, picture: null, kind: "guest" };
}

export function readSession() {
  const token = cookies().get(SESSION_COOKIE)?.value;
  return verifySessionToken(token);
}

export function cookieOptions() {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 365, // 1 year
  };
}
