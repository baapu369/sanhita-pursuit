// What the game is discussing right now: the sections on screen, so the CrPC ⇄ BNSS book can open at just those,
// and so the player can jump to the moment in the class video where the teacher explains them.
// © 2026 Aristotle. All rights reserved.
import { PAIRS } from './data/sections.js?v=dc9fbb31';
import { MOMENTS, CLASS_OF, link, clock } from './data/teacher.js?v=dc9fbb31';
import { esc } from './ui.js?v=dc9fbb31';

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
const PAIR_OF = { schedule: null, efir: '173-1', dying: null };
export const TOPIC = { ep: null, keys: [] };

export function setEp(ep) { TOPIC.ep = ep; TOPIC.keys = []; }
// keys: explicit keys and/or texts to scan
export function setTopic(...src) {
  const keys = new Set();
  for (const s of src.flat()) {
    if (!s) continue;
    if (RX[s] || PAIRS.some(p => p.key === s)) { keys.add(s); continue; }
    for (const [k, rx] of Object.entries(RX)) if (rx.test(s)) keys.add(k);
  }
  // keep this level's sections first, and at most four
  const mine = PAIRS.filter(p => p.ep === TOPIC.ep).map(p => p.key);
  TOPIC.keys = [...keys].sort((a, b) => (mine.includes(b) ? 1 : 0) - (mine.includes(a) ? 1 : 0)).slice(0, 4);
  return TOPIC.keys;
}
export function keysIn(text) { const ks = []; for (const [k, rx] of Object.entries(RX)) if (rx.test(text || '')) ks.push(k); return ks; }
// the section pairs to show in the book for the current topic (this level's if nothing matched)
export function topicPairs() {
  const ks = new Set(TOPIC.keys.map(k => (k in PAIR_OF ? PAIR_OF[k] : k)).filter(Boolean));
  let list = PAIRS.filter(p => ks.has(p.key));
  if (!list.length) list = PAIRS.filter(p => p.ep === TOPIC.ep);
  return list;
}
// links to the class video, at the moments for these keys (or the current topic), plus the whole class
export function teacherHTML(keys = TOPIC.keys, { whole = true } = {}) {
  const seen = new Set(), rows = [];
  for (const k of keys) { const m = MOMENTS[k]; if (!m) continue; const id = m[0] + ':' + m[1]; if (seen.has(id)) continue; seen.add(id);
    rows.push(`<a class="teach" href="${link(m[0], m[1])}" target="_blank" rel="noopener">▶ Class ${m[0]} at ${clock(m[1])}: ${esc(m[2])}</a>`); }
  const cls = CLASS_OF[TOPIC.ep];
  if (whole && cls && !rows.length) rows.push(`<a class="teach" href="${link(cls, 0)}" target="_blank" rel="noopener">▶ Class ${cls} from the start</a>`);
  return rows.length ? `<div class="teachrow"><span class="muted small">Hear the teacher:</span>${rows.join('')}</div>` : '';
}
export function teacherForPair(key) {
  const k = key === '173-1' ? ['173-1', 'efir'] : [key];
  return teacherHTML(k, { whole: false });
}
// any click on a teacher link pauses the game first, so nothing runs on while the video plays
document.addEventListener('click', e => { if (e.target.closest && e.target.closest('a.teach')) document.dispatchEvent(new CustomEvent('sp:pause')); }, true);
