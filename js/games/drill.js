// Section drill: for each section pair, name the old CrPC number, then say what changed in the BNSS.
// Earlier levels' sections come back for revision, so the old numbers stick.
// © 2026 Aristotle. All rights reserved.
import { choose, reveal } from './choice.js';
import { sfx } from '../audio.js';
import { esc, shuffle } from '../ui.js';
import { PAIRS } from '../data/sections.js';
import { DRILLS } from '../data/drills.js';

const NEW = 'There is none: it is new in the BNSS';
function crpcNo(p) { return p.crpc ? p.crpc.no.replace(/^s\./, 's.') + ' CrPC' : NEW; }
// three wrong numbers that look plausible: other pairs' CrPC numbers, nearby numbers
function decoys(p) {
  const right = crpcNo(p); const out = new Set();
  const nums = PAIRS.filter(q => q.crpc && q.key !== p.key).map(crpcNo);
  if (p.crpc) {
    const m = p.crpc.no.match(/s\.(\d+)(.*)/);
    if (m) { const n = +m[1]; for (const d of [n + 1, n - 1, n + 2, n + 10]) if (d > 0) out.add(`s.${d}${m[2]} CrPC`); }
    if (p.bnss.no !== p.crpc.no) out.add(p.bnss.no + ' CrPC');
  } else out.add(NEW === right ? 's.154(4) CrPC' : NEW);
  for (const x of shuffle(nums)) { if (out.size >= 8) break; out.add(x); }
  out.delete(right);
  const pick = shuffle([...out]).slice(0, 2);
  if (p.crpc) pick.push(NEW); else pick.push(shuffle(nums)[0]);
  return [...new Set(pick)].filter(x => x !== right).slice(0, 3);
}
export async function runDrill({ G, ep, revise = 3, seconds = 0, part = 'drill' }) {
  const mine = PAIRS.filter(p => p.ep === ep);
  const epNum = +String(ep).replace(/\D/g, '');
  const older = shuffle(PAIRS.filter(p => +String(p.ep).replace(/\D/g, '') < epNum)).slice(0, revise);
  const list = [...mine, ...older];
  let right = 0;
  for (let n = 0; n < list.length; n++) {
    const p = list[n]; const rev = !mine.includes(p);
    G.setTopic && G.setTopic([p.key]);
    const opts = [crpcNo(p), ...decoys(p)];
    const r1 = await choose({ kicker: `Section drill${rev ? ' · revision' : ''} · ${n + 1} of ${list.length}`, title: 'What was this section called in the old CrPC?',
      html: `<div class="drillno">${esc(p.bnss.no)} BNSS</div><p class="situ">${esc(p.title)}</p>`, options: opts, seconds, shuffle: true });
    const ok1 = r1.i === 0; G.record(part, ok1);
    if (ok1) { right++; sfx.correct(); G.score(60); } else { sfx.wrong(); G.score(-20); G.escape(2); }
    await reveal(r1, 0, p.crpc ? `${esc(p.bnss.no)} BNSS was ${esc(p.crpc.no)} CrPC. Say it aloud: ${esc(p.bnss.no.replace('s.', ''))} was ${esc(p.crpc.no.replace('s.', ''))}.` : `${esc(p.bnss.no)} BNSS has no twin in the CrPC. It is new.`);
    const d = DRILLS[p.key]; if (!d) continue;
    const r2 = await choose({ kicker: `What changed? · ${esc(p.bnss.no)} BNSS`, title: d.q, html: '', options: d.options, seconds, shuffle: true });
    const ok2 = r2.i === 0; G.record(part, ok2);
    if (ok2) { right++; sfx.correct(); G.score(80); } else { sfx.wrong(); G.score(-30); G.escape(3); }
    await reveal(r2, 0, esc(d.why));
  }
  return { right, total: list.length * 2 };
}
