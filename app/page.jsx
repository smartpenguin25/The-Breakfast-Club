"use client";
import { useState, useEffect, useRef, useCallback } from "react";
import { LS, read, write, loadKeys, DEFAULT_KEYS } from "@/lib/store";
import Heatmap, { HeatmapSummary } from "@/components/Heatmap";
import Leaderboard from "@/components/Leaderboard";
import UploadModal from "@/components/UploadModal";
import FoodBg from "@/components/FoodBg";

/* dish name -> real PNG icon for the no-photo plate thumbnail */
const DISH_PNG = {
  Poha: "cerealbowl", Paratha: "toast", Eggs: "eggs", Sandwich: "sandwich",
  Idli: "cerealbowl", Dosa: "croissant", Upma: "cerealbowl", Pancakes: "pancakes",
  Toast: "toast", "Fruit Bowl": "cerealbowl",
};
const initials = (n) => (n || "?").trim().split(/\s+/).map((w) => w[0]).slice(0, 2).join("").toUpperCase();
const firstName = (n) => (n || "friend").split(/\s+/)[0];
const greetWord = () => { const h = new Date().getHours(); return h < 12 ? "Good morning" : h < 17 ? "Good afternoon" : "Good evening"; };
const friendlyDate = (k) => { const [y, m, d] = k.split("-").map(Number); return new Date(y, m - 1, d).toLocaleDateString(undefined, { month: "short", day: "numeric" }); };

export default function Page() {
  const [mounted, setMounted] = useState(false);
  const [session, setSession] = useState(null); // server-verified state, or null
  const [keys, setKeys] = useState(DEFAULT_KEYS);
  const [toastMsg, setToastMsg] = useState("");
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [lbBoard, setLbBoard] = useState("all");
  const [clientIdInput, setClientIdInput] = useState("");
  const [busy, setBusy] = useState(false);
  const googleSlotRef = useRef(null);
  const toastTimer = useRef(null);

  const toast = useCallback((m) => {
    setToastMsg(m);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToastMsg(""), 2800);
  }, []);

  /* ---- boot: restore the signed-in session from the secure cookie ---- */
  useEffect(() => {
    const k = loadKeys();
    setKeys(k); setClientIdInput(k.googleClientId);
    (async () => {
      try { const r = await fetch("/api/me"); const d = await r.json(); setSession(d.state || null); }
      catch { setSession(null); }
      setMounted(true);
    })();
  }, []);

  /* ---- auth actions ---- */
  const authPost = useCallback(async (payload, fail) => {
    setBusy(true);
    try {
      const r = await fetch("/api/auth", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(payload) });
      const d = await r.json();
      if (r.ok && d.state) setSession(d.state);
      else toast(fail || "Sign-in failed");
    } catch { toast(fail || "Sign-in failed"); }
    finally { setBusy(false); }
  }, [toast]);

  const guestLogin = useCallback(() => authPost({ guest: true }, "Could not start guest session"), [authPost]);
  const onGoogleCredential = useCallback((credential) => authPost({ credential }, "Google sign-in was rejected"), [authPost]);

  const logout = useCallback(async () => {
    setSettingsOpen(false);
    try { await fetch("/api/logout", { method: "POST" }); } catch {}
    setSession(null);
  }, []);

  /* ---- Google Identity Services button (verified server-side on callback) ---- */
  useEffect(() => {
    if (!mounted || session || !keys.googleClientId) return;
    let cancelled = false;
    const setup = () => {
      if (cancelled || !window.google?.accounts?.id || !googleSlotRef.current) return;
      try {
        window.google.accounts.id.initialize({
          client_id: keys.googleClientId,
          callback: (resp) => onGoogleCredential(resp.credential),
        });
        googleSlotRef.current.innerHTML = "";
        window.google.accounts.id.renderButton(googleSlotRef.current, { theme: "outline", size: "large", shape: "rectangular", width: 300, text: "continue_with" });
      } catch (e) { console.warn("GIS init failed", e); }
    };
    if (window.google?.accounts?.id) setup();
    else {
      let s = document.getElementById("gsi-script");
      if (!s) { s = document.createElement("script"); s.src = "https://accounts.google.com/gsi/client"; s.async = true; s.defer = true; s.id = "gsi-script"; s.onload = setup; document.head.appendChild(s); }
      else s.addEventListener("load", setup);
    }
    return () => { cancelled = true; };
  }, [mounted, session, keys.googleClientId, onGoogleCredential]);

  /* ---- log today's breakfast (server is authoritative) ---- */
  const handleFinish = useCallback(async (result) => {
    setModalOpen(false);
    try {
      const r = await fetch("/api/log", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ dish: result.dish, balanced: result.balanced }) });
      const d = await r.json();
      if (!r.ok) { toast(d.error === "not signed in" ? "Please sign in again" : "Could not save"); return; }
      if (d.state) setSession(d.state);
      if (d.already) { toast("Already logged today!"); return; }
      const bonus = d.firstBonus ? ` (incl. 🥇 first-of-day +${d.firstBonus})` : "";
      toast(`🔥 +${d.earned} points logged${bonus}! Day ${d.streakDay} of your streak.`);
    } catch { toast("Network error — try again"); }
  }, [toast]);

  const saveKeys = useCallback(() => {
    const next = { googleClientId: clientIdInput.trim() || DEFAULT_KEYS.googleClientId };
    setKeys(next); write(LS.keys, next); setSettingsOpen(false);
    toast("Saved ✓");
  }, [clientIdInput, toast]);

  if (!mounted) return null;

  const Toast = toastMsg ? <div className="toast show">{toastMsg}</div> : null;

  /* ===================== AUTH ===================== */
  if (!session || !session.user) {
    return (
      <>
        <FoodBg />
        <div className="auth-wrap">
          <div className="auth-card">
            <div className="brand-stack">
              <div className="logo-badge"><img src="/icons/cheese.png" alt="" /></div>
              <span className="tag">🍳 est. 2026 · Charter v1</span>
            </div>
            <h1>The <span className="clip">Breakfast</span><br />Club</h1>
            <p className="auth-sub">Show up. Plate up. <b>Earn your streak.</b><br />Sign in with Google to save your progress.</p>

            <div id="google-slot" ref={googleSlotRef} />
            <div className="auth-or">— OR —</div>
            <button className="btn btn--block" onClick={guestLogin} disabled={busy}>Continue as guest</button>
            <p className="auth-foot">
              Google keeps your streak safe across devices. Guest progress is saved to this browser only.
            </p>
          </div>
        </div>
        {Toast}
      </>
    );
  }

  /* ===================== DASHBOARD ===================== */
  const u = session.user;
  const days = session.days || {};
  const tt = session.totals || { all: 0, streak: 0 };
  const rank = session.rank || 1;
  const plates = (session.plates || []).filter((p) => p.dish).slice(0, 10);
  const isGuest = u.kind !== "google";

  return (
    <>
      <FoodBg />
      <div className="app">
        <div className="shell">
          <aside className="sidebar">
            <div className="side-id">
              <div className="avatar">{u.picture ? <img src={u.picture} alt="" /> : initials(u.name)}</div>
              <h2>{u.name}</h2>
              <div className="who">{isGuest ? "Guest · this device" : "Google account ✓"}</div>
              <div className="side-socials">
                <span className="chip" title="streak">🔥</span>
                <span className="chip" title="plates logged">🍽️</span>
                <span className="chip" title="rank">🏆</span>
              </div>
            </div>
            <Leaderboard currentId={u.uid} board={lbBoard} setBoard={setLbBoard} serverRows={session.board ? session.board[lbBoard] : null} />
          </aside>

          <main className="main">
            <div className="topbar">
              <div className="greet">{greetWord()}, <b>{firstName(u.name)}</b> 👋</div>
              <div className="right">
                <button className="btn btn--ghost" title="AI & Google keys" onClick={() => setSettingsOpen((s) => !s)}>⚙️</button>
                <button className="btn" onClick={logout}>Log out</button>
                {settingsOpen && (
                  <div className="card settings-pop">
                    <h4>🔌 Power-ups</h4>
                    <label>Google OAuth Client ID</label>
                    <input value={clientIdInput} onChange={(e) => setClientIdInput(e.target.value)} placeholder="xxxx.apps.googleusercontent.com" />
                    <button className="btn btn--coral btn--block" style={{ marginTop: 12 }} onClick={saveKeys}>Save</button>
                    <p className="hint">Photo AI runs server-side (set <code>GEMINI_API_KEY</code> in the environment). Without it, the built-in chef brain is used.</p>
                  </div>
                )}
              </div>
            </div>

            <section className="stats">
              <div className="stat stat--pts">
                <img src="/icons/pancakes.png" className="ico" alt="" />
                <div className="label">All-time points</div>
                <div className="value">{(tt.all ?? 0).toLocaleString()}</div>
              </div>
              <div className="stat stat--streak">
                <img src="/icons/coffee.png" className="ico" alt="" />
                <div className="label">Current streak</div>
                <div className="value">{tt.streak}<small> days</small></div>
              </div>
              <div className="stat">
                <img src="/icons/apple.png" className="ico" alt="" />
                <div className="label">Your rank</div>
                <div className="value">#{rank}</div>
              </div>
            </section>

            <section className="card panel">
              <div className="panel-h">
                <h3>🗓️ Your breakfast heatmap</h3>
                <span className="muted"><HeatmapSummary user={{ days }} /></span>
              </div>
              <div className="heatmap-scroll"><Heatmap user={{ days }} /></div>
              <div className="hm-legend">
                Less
                <span className="hm-cell" data-lvl="0" /><span className="hm-cell" data-lvl="1" /><span className="hm-cell" data-lvl="2" /><span className="hm-cell" data-lvl="3" /><span className="hm-cell" data-lvl="4" />
                More
              </div>
            </section>

            <section className="card panel">
              <div className="panel-h"><h3>🍽️ Recent plates</h3></div>
              <div className="plates">
                {plates.length === 0
                  ? <div className="plates-empty">No plates yet — hit the + button to log today&apos;s breakfast! 🍳</div>
                  : plates.map((p, i) => (
                      <div className="plate-thumb" key={i}>
                        {p.img ? <img src={p.img} alt={p.dish} />
                          : <div className="pt-fallback"><img src={`/icons/${DISH_PNG[p.dish] || "toast"}.png`} alt="" /></div>}
                        <div className="pt-meta"><b>{p.dish || "Breakfast"}</b><br /><span>{friendlyDate(p.date)}</span></div>
                      </div>
                    ))}
              </div>
            </section>
          </main>
        </div>

        <button className="fab" aria-label="Upload today's breakfast" onClick={() => setModalOpen(true)}>
          <span className="fab-label">Log today&apos;s breakfast</span>
          <svg viewBox="0 0 24 24" fill="none"><path d="M12 5v14M5 12h14" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" /></svg>
        </button>
      </div>

      {modalOpen && (
        <UploadModal days={days} onClose={() => setModalOpen(false)} onFinish={handleFinish} />
      )}
      {Toast}
    </>
  );
}
