/* ============================================================================
   Charter Section 5 points engine + date helpers (framework-agnostic, pure).
   • valid proof = 5 base points
   • first proof of the day = +5 bonus
   • consecutive days scale ×5  (Day1=5, Day2=10, Day3=15 …)
   • streak break resets to base
   ========================================================================== */

export const BASE_POINTS = 5;

export const dayKey = (d = new Date()) => {
  const x = new Date(d); x.setHours(0, 0, 0, 0);
  return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, "0")}-${String(x.getDate()).padStart(2, "0")}`;
};
export const fromKey = (k) => { const [y, m, d] = k.split("-").map(Number); return new Date(y, m - 1, d); };
export const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
export const monthKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;

export function computeStreakEndingOn(user, key) {
  let streak = 0, cur = fromKey(key);
  while (user.days[dayKey(cur)]) { streak++; cur = addDays(cur, -1); }
  return streak;
}

export function longestStreak(user) {
  const keys = Object.keys(user.days).sort();
  let best = 0, run = 0, prev = null;
  for (const k of keys) {
    if (prev && dayKey(addDays(fromKey(prev), 1)) === k) run++; else run = 1;
    best = Math.max(best, run); prev = k;
  }
  return best;
}

export function totals(user) {
  const mk = monthKey();
  let all = 0, month = 0, count = 0;
  for (const [k, v] of Object.entries(user.days)) {
    all += v.points; count++;
    if (k.startsWith(mk)) month += v.points;
  }
  return { all, month, count, streak: computeStreakEndingOn(user, dayKey()), longest: longestStreak(user) };
}

/* preview today's points without committing */
export function previewPoints(user, firstByDay) {
  const today = dayKey();
  const yesterday = dayKey(addDays(new Date(), -1));
  const prior = user.days[yesterday] ? computeStreakEndingOn(user, yesterday) : 0;
  const streakDay = prior + 1;
  const base = BASE_POINTS * streakDay;
  const willBeFirst = !firstByDay[today];
  return { base, streakDay, firstBonus: willBeFirst ? BASE_POINTS : 0, total: base + (willBeFirst ? BASE_POINTS : 0) };
}

/* mutate user + firstByDay, returning what was earned */
export function logBreakfast(user, firstByDay, dishName, balanced, imgThumb) {
  const today = dayKey();
  if (user.days[today]) return { already: true };
  const p = previewPoints(user, firstByDay);
  if (p.firstBonus) firstByDay[today] = user.id;
  const earned = p.base + p.firstBonus;
  user.days[today] = { points: earned, base: p.base, first: p.firstBonus > 0, dish: dishName, balanced };
  user.plates = user.plates || [];
  user.plates.unshift({ date: today, dish: dishName, balanced, img: imgThumb || null });
  user.plates = user.plates.slice(0, 12);
  return { already: false, earned, base: p.base, firstBonus: p.firstBonus, streakDay: p.streakDay };
}
