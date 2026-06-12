/* ============================================================================
   The Breakfast Club — glossy, full-colour food icons (pure SVG, no emoji font)
   Vivid / high-saturation palette, dimensional "breakfast emoji" look.
   64×64 grid. Gradient IDs namespaced per icon so copies coexist in one doc.
   ========================================================================== */

export const ICONS = {

  /* -------- fried egg -------- */
  eggs: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient id="egg_w" cx="40%" cy="35%" r="75%"><stop offset="0%" stop-color="#fff"/><stop offset="100%" stop-color="#eef0ee"/></radialGradient>
      <radialGradient id="egg_y" cx="38%" cy="32%" r="70%"><stop offset="0%" stop-color="#ffd84d"/><stop offset="55%" stop-color="#ff9f00"/><stop offset="100%" stop-color="#f97316"/></radialGradient>
    </defs>
    <ellipse cx="33" cy="52" rx="22" ry="5" fill="#000" opacity=".12"/>
    <path d="M22 50c-13 1-17-12-9-19-1-11 13-16 19-8 11-3 18 6 14 15-1 9-12 12-18 8-2 3-4 4-6 4Z" fill="url(#egg_w)" stroke="#e0e3df" stroke-width="1.5"/>
    <circle cx="30" cy="31" r="10" fill="url(#egg_y)"/>
    <ellipse cx="27" cy="27" rx="3.5" ry="2.4" fill="#fff" opacity=".65"/>
  </svg>`,

  /* -------- pancakes stack -------- */
  pancakes: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="pan_c" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#f8cc6a"/><stop offset="100%" stop-color="#df9a32"/></linearGradient>
    </defs>
    <ellipse cx="32" cy="50" rx="23" ry="5" fill="#000" opacity=".12"/>
    <ellipse cx="32" cy="46" rx="22" ry="7" fill="#d18f2c"/>
    <ellipse cx="32" cy="44" rx="22" ry="7" fill="url(#pan_c)"/>
    <ellipse cx="32" cy="37" rx="22" ry="7" fill="#dd9a32"/>
    <ellipse cx="32" cy="35" rx="22" ry="7" fill="url(#pan_c)"/>
    <ellipse cx="32" cy="28" rx="22" ry="7" fill="#e8a83c"/>
    <ellipse cx="32" cy="26" rx="22" ry="7" fill="url(#pan_c)"/>
    <path d="M14 24c4 7 30 7 36 0 1 6-1 9-3 11-7 4-25 4-31-1-2-2-3-5-2-10Z" fill="#bb6f1f" opacity=".6"/>
    <path d="M27 17h10c2 0 3 5 0 6H27c-3-1-2-6 0-6Z" fill="#ffd23f" stroke="#e0a200" stroke-width="1"/>
    <ellipse cx="22" cy="24" rx="5" ry="2" fill="#fff" opacity=".4"/>
  </svg>`,

  /* -------- coffee cup -------- */
  coffee: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="cof_c" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#ffffff"/><stop offset="100%" stop-color="#e6e9ee"/></linearGradient>
    </defs>
    <ellipse cx="30" cy="52" rx="22" ry="5" fill="#000" opacity=".12"/>
    <path d="M20 18c-4-1-7 4-3 6M22 14c-3-1-6 3-2 5" stroke="#bdbdbd" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".7"/>
    <path d="M12 24h36v8c0 11-9 16-18 16S12 43 12 32Z" fill="url(#cof_c)" stroke="#cfd4da" stroke-width="1.5"/>
    <path d="M48 26c8 0 8 12 0 13" fill="none" stroke="#cfd4da" stroke-width="4"/>
    <path d="M16 27h28v5c0 9-7 13-14 13s-14-4-14-13Z" fill="#5b3413"/>
    <ellipse cx="30" cy="28" rx="14" ry="3.4" fill="#6e4420"/>
    <ellipse cx="24" cy="34" rx="5" ry="2.2" fill="#fff" opacity=".2"/>
  </svg>`,

  /* -------- poha (bowl of flattened rice + lime) -------- */
  poha: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="poh_b" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#ffffff"/><stop offset="100%" stop-color="#dbe3e8"/></linearGradient>
      <radialGradient id="poh_f" cx="45%" cy="35%" r="70%"><stop offset="0%" stop-color="#ffe45c"/><stop offset="100%" stop-color="#f2b81e"/></radialGradient>
    </defs>
    <ellipse cx="32" cy="51" rx="24" ry="5" fill="#000" opacity=".12"/>
    <path d="M8 30h48c0 13-10 21-24 21S8 43 8 30Z" fill="url(#poh_b)" stroke="#c6d0d6" stroke-width="1.5"/>
    <ellipse cx="32" cy="30" rx="24" ry="6" fill="url(#poh_f)"/>
    <circle cx="22" cy="30" r="1.6" fill="#ff3b30"/><circle cx="34" cy="32" r="1.6" fill="#16a34a"/>
    <circle cx="40" cy="29" r="1.6" fill="#ff3b30"/><circle cx="28" cy="33" r="1.5" fill="#ff9500"/>
    <path d="M44 22a7 7 0 0 1 7 7H37a7 7 0 0 1 7-7Z" fill="#86e05a" stroke="#3fae00" stroke-width="1.5"/>
    <path d="M44 22v7M40 25l8 0" stroke="#c9f0b0" stroke-width="1"/>
    <ellipse cx="22" cy="28" rx="5" ry="1.6" fill="#fff" opacity=".45"/>
  </svg>`,

  /* -------- paratha -------- */
  paratha: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient id="par_b" cx="42%" cy="36%" r="65%"><stop offset="0%" stop-color="#f6cd78"/><stop offset="70%" stop-color="#e0a23f"/><stop offset="100%" stop-color="#c47d1f"/></radialGradient>
    </defs>
    <ellipse cx="32" cy="38" rx="24" ry="5" fill="#000" opacity=".12"/>
    <circle cx="32" cy="33" r="23" fill="url(#par_b)" stroke="#b06f1c" stroke-width="1.5"/>
    <circle cx="24" cy="26" r="2" fill="#9a5e1a" opacity=".75"/><circle cx="40" cy="30" r="2.4" fill="#9a5e1a" opacity=".75"/>
    <circle cx="34" cy="42" r="1.8" fill="#9a5e1a" opacity=".65"/><circle cx="20" cy="38" r="1.6" fill="#9a5e1a" opacity=".65"/>
    <path d="M27 24h10c2 0 3 5 0 6H27c-3-1-2-6 0-6Z" fill="#ffd23f" stroke="#e0a200" stroke-width="1"/>
    <ellipse cx="24" cy="24" rx="6" ry="2.4" fill="#fff" opacity=".4"/>
  </svg>`,

  /* -------- sandwich (triangle) -------- */
  sandwich: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="san_b" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#f7d36a"/><stop offset="100%" stop-color="#dd9f30"/></linearGradient>
    </defs>
    <ellipse cx="32" cy="51" rx="22" ry="5" fill="#000" opacity=".12"/>
    <path d="M10 48 32 12l22 36H10Z" fill="url(#san_b)" stroke="#c98a2e" stroke-width="1.5" stroke-linejoin="round"/>
    <path d="M16 44h32" stroke="#fff" stroke-width="2.2" opacity=".5"/>
    <path d="M19 42h26" stroke="#16a34a" stroke-width="3" stroke-linecap="round"/>
    <path d="M22 37l20 0" stroke="#ff3b30" stroke-width="3" stroke-linecap="round"/>
    <path d="M25 33l14 0" stroke="#ffd23f" stroke-width="3" stroke-linecap="round"/>
    <path d="M32 12 16 38" stroke="#fff" stroke-width="2" opacity=".4"/>
  </svg>`,

  /* -------- idli (two steamed cakes on plate) -------- */
  idli: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient id="idl_c" cx="40%" cy="32%" r="70%"><stop offset="0%" stop-color="#ffffff"/><stop offset="100%" stop-color="#edf0ec"/></radialGradient>
      <linearGradient id="idl_p" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#eaf2fb"/><stop offset="100%" stop-color="#bcd0e6"/></linearGradient>
    </defs>
    <ellipse cx="32" cy="46" rx="26" ry="7" fill="url(#idl_p)" stroke="#a7bdd6" stroke-width="1.5"/>
    <ellipse cx="32" cy="44" rx="20" ry="4.5" fill="#fff"/>
    <ellipse cx="22" cy="34" rx="12" ry="10" fill="url(#idl_c)" stroke="#dde0db" stroke-width="1.3"/>
    <ellipse cx="42" cy="34" rx="12" ry="10" fill="url(#idl_c)" stroke="#dde0db" stroke-width="1.3"/>
    <ellipse cx="18" cy="30" rx="3.5" ry="2.2" fill="#fff" opacity=".75"/>
    <ellipse cx="38" cy="30" rx="3.5" ry="2.2" fill="#fff" opacity=".75"/>
  </svg>`,

  /* -------- dosa (golden folded cone) -------- */
  dosa: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="dos_b" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f4c155"/><stop offset="55%" stop-color="#dc9526"/><stop offset="100%" stop-color="#b56e16"/></linearGradient>
      <linearGradient id="dos_p" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#eaf2fb"/><stop offset="100%" stop-color="#bcd0e6"/></linearGradient>
    </defs>
    <ellipse cx="32" cy="47" rx="27" ry="6" fill="url(#dos_p)" stroke="#a7bdd6" stroke-width="1.5"/>
    <ellipse cx="32" cy="45" rx="21" ry="4" fill="#fff" opacity=".85"/>
    <path d="M9 43C16 21 30 12 52 15c-7 16-19 27-35 30-3 .6-6-1-8-2Z" fill="url(#dos_b)" stroke="#9c6418" stroke-width="1.5" stroke-linejoin="round"/>
    <path d="M16 38C22 24 33 17 47 18" fill="none" stroke="#fff" stroke-width="1.6" opacity=".4"/>
    <circle cx="40" cy="36" r="6" fill="#fff" stroke="#e6c9a0" stroke-width="1.5"/>
    <circle cx="40" cy="36" r="2" fill="#ff9500"/>
  </svg>`,

  /* -------- upma (bowl with savoury mound) -------- */
  upma: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="upm_b" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#ffffff"/><stop offset="100%" stop-color="#dbe3e8"/></linearGradient>
      <radialGradient id="upm_f" cx="45%" cy="32%" r="70%"><stop offset="0%" stop-color="#f2e7a0"/><stop offset="100%" stop-color="#d2bd5e"/></radialGradient>
    </defs>
    <ellipse cx="32" cy="51" rx="24" ry="5" fill="#000" opacity=".12"/>
    <path d="M8 33h48c0 12-10 19-24 19S8 45 8 33Z" fill="url(#upm_b)" stroke="#c6d0d6" stroke-width="1.5"/>
    <path d="M14 33c5-9 11-12 18-12s13 3 18 12Z" fill="url(#upm_f)" stroke="#c1ac4c" stroke-width="1.3"/>
    <circle cx="24" cy="28" r="1.7" fill="#ff3b30"/><circle cx="38" cy="27" r="1.7" fill="#16a34a"/>
    <circle cx="32" cy="30" r="1.5" fill="#ff9500"/>
    <ellipse cx="24" cy="31" rx="5" ry="1.5" fill="#fff" opacity=".45"/>
  </svg>`,

  /* -------- toast with jam -------- */
  toast: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="toa_b" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#f4c155"/><stop offset="100%" stop-color="#dc9526"/></linearGradient>
    </defs>
    <ellipse cx="32" cy="52" rx="20" ry="4.5" fill="#000" opacity=".12"/>
    <path d="M16 24c0-9 7-13 16-13s16 4 16 13v22a4 4 0 0 1-4 4H20a4 4 0 0 1-4-4Z" fill="url(#toa_b)" stroke="#b3791f" stroke-width="1.5"/>
    <path d="M23 23c0-4 4-6 9-6s9 2 9 6v17H23Z" fill="#f8dc92"/>
    <path d="M30 28c5-1 7 2 5 5-2 2-6 1-6-2 0-2 0-3 1-3Z" fill="#e01040"/>
    <ellipse cx="24" cy="20" rx="6" ry="2.2" fill="#fff" opacity=".4"/>
  </svg>`,

  /* -------- fruit bowl (berries + fruit) -------- */
  fruitbowl: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="fr_b" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#7ac6f0"/><stop offset="100%" stop-color="#3d9bdc"/></linearGradient>
    </defs>
    <ellipse cx="32" cy="51" rx="24" ry="5" fill="#000" opacity=".12"/>
    <circle cx="22" cy="24" r="7" fill="#ff3b40"/><circle cx="20" cy="22" r="2" fill="#fff" opacity=".55"/>
    <circle cx="38" cy="22" r="7" fill="#ff9500"/><circle cx="36" cy="20" r="2" fill="#fff" opacity=".55"/>
    <circle cx="31" cy="29" r="6" fill="#16a34a"/><circle cx="29" cy="27" r="1.7" fill="#fff" opacity=".55"/>
    <circle cx="44" cy="29" r="4" fill="#8b3fd6"/>
    <path d="M8 32h48c0 12-10 19-24 19S8 44 8 32Z" fill="url(#fr_b)" stroke="#3387c4" stroke-width="1.5"/>
    <ellipse cx="32" cy="32" rx="24" ry="5" fill="#fff" opacity=".25"/>
  </svg>`,

  /* ===== background-variety icons ===== */

  croissant: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
    <defs><linearGradient id="cro_b" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#f6c14d"/><stop offset="100%" stop-color="#cc8420"/></linearGradient></defs>
    <ellipse cx="32" cy="48" rx="22" ry="5" fill="#000" opacity=".12"/>
    <path d="M14 40c-4-12 6-22 18-22s22 10 18 22c-2-6-7-9-10-7 2-7-3-10-8-10s-10 3-8 10c-3-2-8 1-10 7Z" fill="url(#cro_b)" stroke="#a86b18" stroke-width="1.5" stroke-linejoin="round"/>
    <path d="M24 22c1 6 3 10 8 10s7-4 8-10" fill="none" stroke="#9a5e1a" stroke-width="1.4" opacity=".6"/>
    <ellipse cx="26" cy="26" rx="4" ry="2" fill="#fff" opacity=".4"/>
  </svg>`,

  juice: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
    <defs><linearGradient id="ju_l" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#ff9f00"/><stop offset="100%" stop-color="#f4690a"/></linearGradient></defs>
    <ellipse cx="30" cy="54" rx="15" ry="4" fill="#000" opacity=".12"/>
    <path d="M18 16h26l-3 36c-.3 3-2 5-5 5H26c-3 0-4.7-2-5-5Z" fill="#dcefff" opacity=".55" stroke="#b6dbef" stroke-width="1.4"/>
    <path d="M19 24h24l-2.4 28c-.3 3-2 5-5 5H26.4c-3 0-4.7-2-5-5Z" fill="url(#ju_l)"/>
    <circle cx="38" cy="16" r="8" fill="#ff8c00" stroke="#dd6a08" stroke-width="1.5"/>
    <path d="M38 8v16M30 16h16" stroke="#ffc266" stroke-width="1.4"/>
    <rect x="33" y="6" width="3" height="22" rx="1.5" fill="#ff3b30" transform="rotate(12 34 16)"/>
    <ellipse cx="24" cy="30" rx="3" ry="8" fill="#fff" opacity=".3"/>
  </svg>`,

  milk: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="30" cy="54" rx="15" ry="4" fill="#000" opacity=".12"/>
    <path d="M18 16h26l-3 36c-.3 3-2 5-5 5H26c-3 0-4.7-2-5-5Z" fill="#eaf3fb" opacity=".5" stroke="#c6dbec" stroke-width="1.4"/>
    <path d="M19.6 26h22.8l-2.2 26c-.3 3-2 5-5 5H26.8c-3 0-4.7-2-5-5Z" fill="#ffffff" stroke="#e3eaf1" stroke-width="1.2"/>
    <ellipse cx="31" cy="26" rx="11" ry="3" fill="#fff"/>
    <ellipse cx="24" cy="36" rx="3" ry="9" fill="#d6e6f4" opacity=".7"/>
  </svg>`,

  apple: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
    <defs><radialGradient id="ap_b" cx="38%" cy="32%" r="70%"><stop offset="0%" stop-color="#ff5147"/><stop offset="100%" stop-color="#c8102e"/></radialGradient></defs>
    <ellipse cx="32" cy="54" rx="18" ry="4" fill="#000" opacity=".12"/>
    <path d="M32 20c-6-5-18-3-19 9-1 10 6 23 12 23 3 0 4-2 7-2s4 2 7 2c6 0 13-13 12-23-1-12-13-14-19-9Z" fill="url(#ap_b)"/>
    <path d="M32 20c0-6 4-9 9-10-1 5-3 9-9 10Z" fill="#16a34a"/>
    <path d="M32 12c0-3 2-5 4-6" stroke="#7a4a25" stroke-width="2.4" fill="none" stroke-linecap="round"/>
    <ellipse cx="24" cy="28" rx="4" ry="6" fill="#fff" opacity=".4" transform="rotate(-20 24 28)"/>
  </svg>`,

  strawberry: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
    <defs><radialGradient id="st_b" cx="40%" cy="30%" r="75%"><stop offset="0%" stop-color="#ff465f"/><stop offset="100%" stop-color="#d10f2e"/></radialGradient></defs>
    <ellipse cx="32" cy="55" rx="13" ry="3.5" fill="#000" opacity=".12"/>
    <path d="M32 22c11 0 18 6 18 14 0 9-9 18-18 18s-18-9-18-18c0-8 7-14 18-14Z" fill="url(#st_b)"/>
    <path d="M22 18c3 3 7 4 10 4s7-1 10-4c-1 5-5 8-10 8s-9-3-10-8Z" fill="#16a34a"/>
    <g fill="#ffe066"><circle cx="26" cy="34" r="1.3"/><circle cx="34" cy="32" r="1.3"/><circle cx="40" cy="38" r="1.3"/><circle cx="30" cy="42" r="1.3"/><circle cx="38" cy="46" r="1.3"/><circle cx="24" cy="44" r="1.3"/></g>
    <ellipse cx="25" cy="30" rx="3" ry="4" fill="#fff" opacity=".35"/>
  </svg>`,

  waffle: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
    <defs><radialGradient id="wa_b" cx="40%" cy="35%" r="70%"><stop offset="0%" stop-color="#f5c75a"/><stop offset="100%" stop-color="#c98420"/></radialGradient></defs>
    <ellipse cx="32" cy="52" rx="20" ry="4.5" fill="#000" opacity=".12"/>
    <circle cx="32" cy="32" r="21" fill="url(#wa_b)" stroke="#a86b18" stroke-width="1.5"/>
    <g stroke="#9a5e1a" stroke-width="2.4" opacity=".6"><path d="M20 24h24M20 32h24M20 40h24M24 20v24M32 20v24M40 20v24"/></g>
    <ellipse cx="24" cy="24" rx="4" ry="2.2" fill="#fff" opacity=".35"/>
  </svg>`,

  donut: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
    <defs><linearGradient id="do_b" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#ff7ab6"/><stop offset="100%" stop-color="#e5478f"/></linearGradient></defs>
    <ellipse cx="32" cy="50" rx="21" ry="5" fill="#000" opacity=".12"/>
    <circle cx="32" cy="32" r="21" fill="#dd9a4f"/>
    <path d="M32 11a21 21 0 0 1 0 42 21 21 0 0 1 0-42Zm0 13a8 8 0 1 0 0 16 8 8 0 0 0 0-16Z" fill="url(#do_b)"/>
    <g><circle cx="24" cy="22" r="1.5" fill="#16a34a"/><circle cx="42" cy="24" r="1.5" fill="#ffd23f"/><circle cx="44" cy="38" r="1.5" fill="#3d9bdc"/><circle cx="22" cy="40" r="1.5" fill="#fff"/><circle cx="33" cy="18" r="1.5" fill="#8b3fd6"/></g>
  </svg>`,

  cheese: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
    <defs><linearGradient id="ch_b" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#ffd23f"/><stop offset="100%" stop-color="#f2a900"/></linearGradient></defs>
    <ellipse cx="32" cy="50" rx="24" ry="5" fill="#000" opacity=".12"/>
    <path d="M8 44 50 18l6 6v18a4 4 0 0 1-4 4H12a4 4 0 0 1-4-4Z" fill="url(#ch_b)" stroke="#d18f00" stroke-width="1.5" stroke-linejoin="round"/>
    <path d="M8 44 50 18l6 6-44 22Z" fill="#ffe06b" opacity=".5"/>
    <g fill="#d98e0a"><circle cx="22" cy="40" r="3"/><circle cx="38" cy="38" r="2.4"/><circle cx="30" cy="34" r="2"/><circle cx="46" cy="34" r="2.4"/></g>
  </svg>`,

  bacon: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
    <defs><linearGradient id="ba_b" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#e34a2f"/><stop offset="100%" stop-color="#b52d1f"/></linearGradient></defs>
    <ellipse cx="32" cy="50" rx="22" ry="5" fill="#000" opacity=".12"/>
    <path d="M10 26c8-6 14 6 22 0s14 6 22 0v10c-8 6-14-6-22 0s-14-6-22 0Z" fill="url(#ba_b)"/>
    <path d="M10 26c8-6 14 6 22 0s14 6 22 0" fill="none" stroke="#ffe7d6" stroke-width="3" stroke-linecap="round"/>
    <path d="M10 33c8-6 14 6 22 0s14 6 22 0" fill="none" stroke="#ffcdb8" stroke-width="2.4" stroke-linecap="round" opacity=".7"/>
  </svg>`,

  banana: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
    <defs><linearGradient id="bn_b" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#ffe23f"/><stop offset="100%" stop-color="#f2c20a"/></linearGradient></defs>
    <ellipse cx="32" cy="52" rx="20" ry="4.5" fill="#000" opacity=".12"/>
    <path d="M14 22c2 18 16 28 34 24-2 4-7 6-7 6C24 56 12 42 12 24c0-2 1-2 2-2Z" fill="url(#bn_b)" stroke="#d29a08" stroke-width="1.5" stroke-linejoin="round"/>
    <path d="M41 52c4-1 7-3 7-3" stroke="#7a5a12" stroke-width="2.4" fill="none" stroke-linecap="round"/>
    <path d="M16 24c3 15 14 24 28 23" fill="none" stroke="#fff" stroke-width="1.6" opacity=".35"/>
  </svg>`,

  orange: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
    <defs><radialGradient id="or_b" cx="38%" cy="32%" r="70%"><stop offset="0%" stop-color="#ffa820"/><stop offset="100%" stop-color="#f4690a"/></radialGradient></defs>
    <ellipse cx="32" cy="53" rx="17" ry="4" fill="#000" opacity=".12"/>
    <circle cx="32" cy="34" r="20" fill="url(#or_b)" stroke="#dd6208" stroke-width="1.5"/>
    <path d="M30 14c1-3 4-4 6-3-1 3-3 4-6 3Z" fill="#16a34a"/>
    <ellipse cx="24" cy="26" rx="5" ry="7" fill="#fff" opacity=".35" transform="rotate(-20 24 26)"/>
  </svg>`
};

export const ICON_ORDER = ["poha","paratha","eggs","sandwich","idli","dosa","upma","pancakes","toast","fruitbowl"];
export const BG_ICONS = ["eggs","pancakes","coffee","poha","paratha","sandwich","idli","dosa","upma","toast","fruitbowl","croissant","juice","milk","apple","strawberry","waffle","donut","cheese","bacon","banana","orange"];
