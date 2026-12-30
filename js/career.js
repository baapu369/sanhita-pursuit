// The player's career: from Sub-Inspector to Superintendent of Police, earned with merit points.
// A star on a level is one point; a case file solved without a mistake is one; an offence drill at 80% or
// better is one; the final exam at 60% or better is three. New classes add levels, so the ladder grows with them.
// (c) 2026 Aristotle. All rights reserved.
export const RANKS = [
  { at: 0, name: 'Sub-Inspector', short: 'SI' },
  { at: 4, name: 'Inspector', short: 'Insp' },
  { at: 10, name: 'Deputy Superintendent of Police', short: 'DSP' },
  { at: 17, name: 'Additional Superintendent of Police', short: 'Addl SP' },
  { at: 25, name: 'Superintendent of Police', short: 'SP' },
];
export function merit(p) {
  if (!p) return 0;
  let m = 0;
  for (const k in p.best || {}) m += p.best[k].stars || 0;
  for (const k in p.cases || {}) if (p.cases[k].best === p.cases[k].of) m += 1;
  if ((p.offBest || 0) >= 80) m += 1;
  if (p.exam && p.exam.final && p.exam.final.best >= 60) m += 3;
  return m;
}
export function rankOf(p) {
  const m = merit(p); let i = 0; RANKS.forEach((r, j) => { if (m >= r.at) i = j; });
  const next = RANKS[i + 1];
  return { ...RANKS[i], i, merit: m, next, toNext: next ? next.at - m : 0 };
}
