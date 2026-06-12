# 🍳 The Breakfast Club

A playful, neobrutalist breakfast-streak tracker built with **Next.js**. Log your
morning plate, let the AI praise it, climb the leaderboard. Points follow the
club Charter (Section 5).

## Stack
- **Next.js 14** (App Router) + React 18
- **next/font** — Bricolage Grotesque (display) + Inter (body), same as the portfolio
- Real glossy breakfast icons (cropped from the reference sheet, backgrounds
  removed) in `public/icons/` — scattered bigger & sparser on a white canvas
- **Gemini** vision (`gemini-2.5-flash`) for real photo analysis
- **Google Identity Services**, verified server-side, with HMAC-signed httpOnly
  session cookies (no insecure username login)
- Shared server-side store (Vercel KV in prod, local file in dev)

## Run
```bash
npm install
npm run dev        # http://localhost:4173
```
Build for production: `npm run build && npm start`.

## How the points work (Charter §5)
| Rule | Points |
|------|--------|
| Valid breakfast proof | **5 base** |
| First valid submission of the day | **+5 bonus** |
| Each consecutive streak day | scales ×5 → Day 1 = 5, Day 2 = 10, Day 3 = 15 … |
| Streak broken | resets to base (5) |

All-time **and** monthly leaderboards are tracked (top 5 shown).

## Project layout
```
app/
  layout.jsx     fonts + html shell
  page.jsx       client orchestrator (auth + dashboard + Google sign-in)
  globals.css    design system, white food-scatter canvas
components/
  Heatmap.jsx        GitHub-style contribution heatmap
  Leaderboard.jsx    top-5 sidebar (all-time / monthly)
  UploadModal.jsx    upload portal + AI result + finish
lib/
  icons.js       22 glossy, high-saturation SVG food icons
  foodData.js    nutrition DB + fun lines for 10 dishes
  points.js      Charter §5 points engine + date helpers
  gemini.js      real Gemini vision + offline "chef brain" fallback
  store.js       localStorage, club seeding, food-scatter background builder
```

## Real integrations — already wired
The Gemini key and Google OAuth Client ID are pre-filled in
`lib/store.js → DEFAULT_KEYS`, so:

- **Photo analysis uses real Gemini.** Upload a plate and the model identifies the
  dish, returns macros + a balanced score, and writes a fun "Oh wow…" message.
  If a call fails it falls back to the built-in chef brain (which you can correct).
- **Sign in with Google** shows the real Google button.
  ⚠️ For sign-in to *complete*, add your serving origin (e.g. `http://localhost:4173`,
  and your deployed URL) to **Authorized JavaScript origins** for that OAuth client
  in the Google Cloud console. The demo username login always works.

Override either value live via the ⚙️ panel (stored in `localStorage`).

> **Security note:** in a client-only app the Gemini key ships in the JS bundle and
> is visible in page source. Fine for a private club demo. Before going public,
> restrict the key by HTTP referrer in Google Cloud, or move the Gemini call into a
> Next.js Route Handler (`app/api/analyze/route.js`) so the key stays server-side.

## Public leaderboard (shared across everyone)

The leaderboard is **public/shared** via Next.js Route Handlers backed by a
key-value store:

- `app/api/leaderboard` (GET) — public top-5 (all-time + monthly) and your rank
- `app/api/upsert` (POST) — registers a user on login
- `app/api/log` (POST) — records a breakfast; the **server** runs the Charter §5
  points engine, so the streak math and the global "first-of-day +5" bonus are
  authoritative across all users
- `lib/server/store.js` — the store itself

**Local dev:** no setup needed — it persists to `.data/db.json` (gitignored).

**On Vercel — turn on the shared store (one-time):**
1. Deploy the repo to Vercel.
2. In your project → **Storage → Create Database → KV (Upstash Redis)** →
   **Connect** it to the project. Vercel auto-injects `KV_REST_API_URL` and
   `KV_REST_API_TOKEN`.
3. Add a project **Environment Variable** `SESSION_SECRET` = any long random
   string (used to sign login sessions). *(Optional `GOOGLE_CLIENT_ID` if you
   use a different OAuth client than the built-in one.)*
4. **Redeploy.** Done — the leaderboard is now shared by every visitor.

If those env vars are absent the API still runs (per-instance fallback), but the
leaderboard only becomes truly global once KV is connected.

## Sign-in & security

Accounts are **not** based on a typed username (which anyone could claim).
Instead:

- **Sign in with Google** — the Google ID token is **verified on the server**
  (signature + audience checked against Google). The user is then identified by
  their Google `sub`, carried in an **HMAC-signed, httpOnly session cookie**. A
  client can't forge or edit it to become someone else (verified: tampered
  cookies are rejected).
- **Continue as guest** — gets a **random server-assigned id** (e.g. "Guest
  4764"); there's no chosen name to collide with, so guests can't impersonate
  anyone. Guest progress is saved to that browser.
- Every write (`/api/log`) derives the user from the **cookie**, never from a
  value sent by the client — so points and streaks can't be forged for another
  account.
- Progress (days, points, streak) is saved server-side per verified user, so it
  follows a Google account across devices.

> For real Google sign-in to complete, add your serving origin
> (`http://localhost:4173` and your deployed URL) to **Authorized JavaScript
> origins** on the OAuth client in Google Cloud, and add yourself as a Test user
> (or publish the consent screen). Guest works with no setup.

> Each user's own dashboard (heatmap, recent plates) is also cached in their
> browser for instant/offline display; points, rank and the leaderboard come
> from the shared server.

## Fresh start
All members begin at **0 points** with an empty heatmap (seeded members are
placeholders at 0). Rank is always a real position (never 0).
