// What the game is discussing right now: the sections on screen, so the CrPC ⇄ BNSS book can open at just those,
// and so the player can jump to the moment in the class video where the teacher explains them.
// © 2026 Aristotle. All rights reserved.
import { PAIRS } from './data/sections.js?v=475eb706';
import { MOMENTS, CLASS_OF, link, clock } from './data/teacher.js?v=475eb706';
import { esc } from './ui.js?v=475eb706';
import { FOCUS, SECM, TOPICS, NOTES, CHAP } from './data/focus.js?v=475eb706';
import { CRPC, COVER } from './data/coverage.js?v=475eb706';
import { secsIn } from './secref.js?v=475eb706';

const RX = {
  '528': /\b(528|482)\b|inherent power/i,
  '175': /\b(175|156)\s*\(3\)|\b(175|156)\(3\)|Sakiri Vasu/i,
  '173': /\b(173|154)\s*\((4|3)\)(?![^.]*preliminary)|refus\w* to (record|register)/i,
  '210': /\b(210|190)\s*\(1\)|\bs(ection)?s?\.?\s*(210|190)\b|cognizance/i,
  '6': /\bs(ection)?\.?\s*6\b|classes of criminal courts|Metropolitan Magistrate/i,
  '23': /\bs(ection)?s?\.?\s*(23|29)\b|\b(23|29)\s*\(\d\)|fifty thousand|community service/i,
  '24': /\bs(ection)?s?\.?\s*(24|30)\b|\b24\s*\(1\)|default of (payment of )?fine|one-fourth/i,
  'schedule': /First Schedule|Part II/i,
  '232': /\b(232|209)\b|committal|commit\b/i,
  '362': /\b(362|323)\b/,
  '364': /\b(364|325)\b|submi\w+ to the Chief/i,
  '211': /\b(211|191)\b/,
  '212': /\b(212|192)\b|making over|marking/i,
  '213': /\b(213|193)\b(?!\s*\(\d)|\b222\s*\(2\)/,
  '2l': /2\s*\(1\)\s*\(l\)|2\(h\)|meaning of investigation|"investigation"/i,
  '193-9': /\b193\s*\(9\)|173\s*\(8\)|further investigation/i,
  '173-1': /\b(173|154)\s*\(1\)|zero FIR|irrespective of the area/i,
  'efir': /e-FIR|electronic communication/i,
  '173-2': /\b(173|154)\s*\(2\)|copy of the (FIR|information)/i,
  '173-3': /\b173\s*\(3\)|preliminary enquiry/i,
  '181': /\b(181|162)\b|statements? to (the )?police/i,
  'dying': /dying declaration|26\s*\(a\)/i,
  '58': /\b(58|57)\b(?!\s*\()|twenty-four hours|24 hours/i,
};
const PAIR_OF = { schedule: null, efir: '173-1', dying: null, closure: '193', overlap: '2l', cryptic: '173-1', lalita: '173-1' };
export const TOPIC = { ep: null, keys: [] };

export function setEp(ep) { TOPIC.ep = ep; TOPIC.keys = []; }
// keys: explicit keys and/or texts to scan
const norm = (t) => String(t || '').replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&#39;|&quot;/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '');
const cover = () => new Set(COVER[TOPIC.ep] || []);
// the sections a question asks about, from the table built over every question in the game
function focusOf(text) {
  const n = norm(text); if (n.length < 10) return null;
  const look = (tab) => { let best = null; for (const k in tab) if (n.includes(k) && (!best || k.length > best.length)) best = k; return best ? tab[best] : null; };
  return look(FOCUS[TOPIC.ep] || {}) || (() => { for (const ep in FOCUS) { if (ep === TOPIC.ep) continue; const r = look(FOCUS[ep]); if (r) return r; } return null; })();
}
// sections some level teaches (a number read from a talk line that no level teaches is another Act's)
const taught = (k) => Object.values(COVER).some(a => a.includes(+k)) || PAIRS.some(p => base(p.key) === k);
const isKey = (s) => RX[s] || TOPICS[s] || MOMENTS[s] || PAIRS.some(p => p.key === s);
// keys: explicit keys and/or texts to scan. A question found in the table sets exactly its sections.
export function setTopic(...src) {
  const keys = [], add = (k) => { if (k && !keys.includes(k)) keys.push(k); };
  const scanned = [];
  for (const s of src.flat()) {
    if (!s) continue;
    const str = String(s);
    if (/^\d{1,3}[A-Z]?$/.test(str)) { secsIn('s.' + str, CRPC, { cover: cover() }).forEach(add); continue; }
    if (isKey(str)) { add(str); continue; }
    const f = focusOf(str); if (f) { f.forEach(add); continue; }
    scanned.push(str);
  }
  const extra = [];
  for (const str of scanned) {
    for (const [k, rx] of Object.entries(RX)) if (rx.test(str) && !extra.includes(k)) extra.push(k);
    for (const k of secsIn(str, CRPC, { cover: cover() })) if (k !== '2' && taught(k) && !extra.includes(k) && !extra.some(e => new RegExp('^' + k + '(\\D|$)').test(e))) extra.push(k);
  }
  // keep this level's sections first among what was read from the text
  const mine = (k) => PAIRS.some(p => p.ep === TOPIC.ep && (p.key === k || p.key.split('-')[0] === k)) || cover().has(+k);
  extra.sort((a, b) => mine(b) - mine(a)).forEach(add);
  TOPIC.keys = keys.slice(0, 4);
  return TOPIC.keys;
}
export function keysIn(text) { const ks = []; for (const [k, rx] of Object.entries(RX)) if (rx.test(text || '')) ks.push(k); return ks; }
const base = (k) => (/^\d/.test(k) ? String(parseInt(k, 10)) : null);
// the section pairs to show in the book for the current topic (this level's if nothing matched)
export function topicPairs() {
  const out = [];
  for (const k0 of TOPIC.keys) {
    const k = k0 in PAIR_OF ? PAIR_OF[k0] : k0; if (!k) continue;
    let ps = PAIRS.filter(p => p.key === k);
    if (!ps.length && /^\d+$/.test(k)) { ps = PAIRS.filter(p => base(p.key) === k); const here = ps.filter(p => p.ep === TOPIC.ep); if (here.length) ps = here; }
    ps.forEach(p => { if (!out.includes(p)) out.push(p); });
  }
  if (!out.length && !topicCards().length) return PAIRS.filter(p => p.ep === TOPIC.ep);
  return out;
}
// sections on screen that have no word-for-word pair in the book: what the game teaches about them
export function topicCards() {
  return TOPIC.keys.filter(k => /^\d+$/.test(k) && !PAIRS.some(p => base(p.key) === k)).map(k => ({ n: k, old: CRPC[k] || '', chap: CHAP[k] || '', notes: (NOTES[k] || []).map(x => x[1]) }));
}
const cur = () => CLASS_OF[TOPIC.ep];
// where the teacher explains a key: in this level's class if she takes it up there, else where it is taught
export function momentOf(k) {
  if (TOPICS[k]) return TOPICS[k];
  const c = cur(), cands = [];
  if (MOMENTS[k]) cands.push(MOMENTS[k]);
  for (const x of SECM[k] || []) cands.push([x[0], x[1], x[3] || '']);
  for (const [mk, m] of Object.entries(MOMENTS)) if (mk !== k && mk.split('-')[0] === k && /^\d/.test(mk)) cands.push(m);
  const m = cands.find(m => m[0] === c) || cands[0] || null;
  return m || (/^\d+\D/.test(k) ? momentOf(base(k)) : null);
}
const label = (k) => { if (!/^\d+/.test(k)) return ''; k = base(k); const o = CRPC[k]; return `s.${k}${o && o !== k ? ` (old ${o})` : ''}`; };
// links to the class video, at the moments for these keys (or the current topic)
export function teacherHTML(keys = TOPIC.keys, { whole = true } = {}) {
  const seen = new Set(), rows = [];
  for (const k of keys) {
    const m = momentOf(k);
    if (!m) { if (/^\d+/.test(k)) rows.push(`<span class="teach none">${esc(label(k))}: no class discussion of this section was found</span>`); continue; }
    const id = m[0] + ':' + m[1]; if (seen.has(id)) continue; seen.add(id);
    const what = m[2] && !/^\d+$/.test(k) ? m[2] : (label(k) ? `where the teacher takes up ${label(k)}${m[2] ? ': ' + m[2] : ''}` : m[2]);
    rows.push(`<a class="teach" href="${link(m[0], m[1])}" target="_blank" rel="noopener">▶ Class ${m[0]} at ${clock(m[1])}: ${esc(what)}</a>`);
  }
  const cls = cur();
  if (whole && cls && !rows.length) rows.push(`<a class="teach" href="${link(cls, 0)}" target="_blank" rel="noopener">▶ Class ${cls}: the whole class</a>`);
  return rows.length ? `<div class="teachrow"><span class="muted small">Hear the teacher:</span>${rows.join('')}</div>` : '';
}
export function teacherForPair(key) {
  const k = key === '173-1' ? ['173-1', 'efir'] : [key];
  return teacherHTML(k, { whole: false });
}
// any click on a teacher link pauses the game first, so nothing runs on while the video plays
document.addEventListener('click', e => { if (e.target.closest && e.target.closest('a.teach')) document.dispatchEvent(new CustomEvent('sp:pause')); }, true);
