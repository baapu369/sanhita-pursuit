// Study tools that work across every level, so new classes slot in by data alone:
// - memory of each section: seen, tested, mastered, and when it next comes back for revision
// - a question bank made from the level guides (js/data/intro.js) and the drills (js/data/drills.js)
// - revision: missed sections come back a day later, then a week later, then a month, until right without the book
// (c) 2026 Aristotle. All rights reserved.
import { INTRO } from './data/intro.js?v=0c5afef8';
import { DRILLS } from './data/drills.js?v=0c5afef8';
import { PAIRS } from './data/sections.js?v=0c5afef8';
import { COVER, CRPC } from './data/coverage.js?v=0c5afef8';
import { askNumber, revealNumber } from './games/typein.js?v=0c5afef8';
import { choose, reveal } from './games/choice.js?v=0c5afef8';
import { esc, shuffle, $ } from './ui.js?v=0c5afef8';
import { sfx } from './audio.js?v=0c5afef8';

const DAY = 24 * 3600 * 1000;
const GAPS = [0, 1 * DAY, 7 * DAY, 30 * DAY];   // box 1 comes back in a day, box 2 in a week, box 3 in a month
export const MASTER_BOX = 3;
let me = () => null, save = () => {};
export function initStudy(getMe, saveFn) { me = getMe; save = saveFn; }
export const keyOf = (n) => { const m = String(n).match(/\d+/); return m ? m[0] : String(n); };
function rec(k) { const p = me(); if (!p) return null; p.sec ||= {}; return (p.sec[k] ||= { seen: 0, tested: 0, right: 0, wrong: 0, box: 0, due: 0 }); }

// a level was played: its sections are now "seen"
export function markSeen(epId) { for (const n of COVER[epId] || []) { const r = rec(keyOf(n)); if (r) r.seen = 1; } save(); }
// an answer anywhere in the game. In a level, a miss starts the section over; revision moves it up a box.
export function result(key, ok, { revision = false, book = false } = {}) {
  const r = rec(keyOf(key)); if (!r) return;
  r.tested = 1; r.seen = 1; ok ? r.right++ : r.wrong++;
  const now = Date.now();
  if (!ok) { r.box = 1; r.due = now + GAPS[1]; }
  else if (revision && !book) { r.box = Math.min(MASTER_BOX, (r.box || 1) + 1); r.due = now + (GAPS[r.box] || GAPS[3]); }
  else if (revision && book) { r.due = now + GAPS[1]; }   // right, but with the book open: it comes back tomorrow
  else if (!r.box) { r.box = 1; r.due = now + GAPS[1]; }   // right in a level: still comes back tomorrow, so it sticks
  save();
}
export function stateOf(n) {
  const p = me(); const r = p && p.sec && p.sec[keyOf(n)];
  if (!r) return '';
  if (r.box >= MASTER_BOX) return 'mastered';
  if (r.tested) return 'tested';
  return r.seen ? 'seen' : '';
}
export function dueKeys(now = Date.now()) {
  const p = me(); if (!p || !p.sec) return [];
  return Object.entries(p.sec).filter(([, r]) => r.box && r.box < MASTER_BOX && r.due <= now).sort((a, b) => a[1].due - b[1].due).map(([k]) => k);
}
export function nextDue() {
  const p = me(); if (!p || !p.sec) return null;
  const t = Object.values(p.sec).filter(r => r.box && r.box < MASTER_BOX).map(r => r.due).sort((a, b) => a - b)[0];
  return t || null;
}

// ---------- question bank ----------
// One entry per section key: the BNSS number(s), the old CrPC number(s), and what the section does.
export function bank(epIds = null) {
  const out = new Map();
  for (const [ep, I] of Object.entries(INTRO)) {
    if (epIds && !epIds.includes(ep)) continue;
    for (const [b, c, text] of I.items) {
      const bn = String(b).match(/\d+(\([0-9a-z]+\))*/g) || [], cn = c === 'new' ? [] : (String(c).match(/\d+(\([0-9a-z]+\))*/g) || []);
      if (!bn.length) continue;
      const what = text.replace(/^Sections? [^:]+:\s*/, '');
      const k = keyOf(bn[0]);
      if (!out.has(k)) out.set(k, { key: k, bnss: bn, crpc: cn, what, ep, multi: bn.length > 1 });
    }
  }
  return [...out.values()];
}
const drillFor = (k) => { const p = PAIRS.find(x => keyOf(x.key) === k); return p && DRILLS[p.key] ? DRILLS[p.key] : null; };

// Ask one question about a section. Resolves true when answered right.
export async function askAbout(item, { kicker = 'Revision', seconds = 0, kind = null } = {}) {
  const kinds = ['bnss'];
  if (item.crpc.length) kinds.push('fromCrpc', 'toCrpc');
  if (drillFor(item.key)) kinds.push('changed');
  const t = kind && kinds.includes(kind) ? kind : shuffle(kinds)[0];
  const both = `s.${item.bnss.join(', ')} BNSS${item.crpc.length ? ' (old CrPC ' + item.crpc.join(', ') + ')' : ' (new, no CrPC twin)'}`;
  if (t === 'changed') {
    const d = drillFor(item.key);
    const r = await choose({ kicker, title: d.q, html: `<p class="situ">${esc(both)}</p>`, options: d.options, seconds, shuffle: true });
    await reveal(r, 0, esc(d.why)); return r.i === 0;
  }
  const many = item.multi ? ' (any one of them)' : '';
  const ask = t === 'bnss' ? { title: 'Which BNSS section is this? Type the number.' + many, html: `<p class="situ">${esc(item.what)}</p>`, accept: item.bnss, show: both }
    : t === 'fromCrpc' ? { title: `The old CrPC ${item.crpc.join(' and ')} is now which BNSS section?`, html: `<p class="situ">${esc(item.what)}</p>`, accept: item.bnss, show: both }
    : { title: `BNSS ${item.bnss.join(' and ')}: which section of the old CrPC was this?`, html: `<p class="situ">${esc(item.what)}</p>`, accept: item.crpc, show: both };
  const r = await askNumber({ kicker, seconds, clue: 'Clue: it starts with ' + String(ask.accept[0])[0] + '.', ...ask });
  await revealNumber(r, { show: ask.show, why: esc(item.what) });
  return r.ok;
}

// ---------- revision ----------
let bookOpens = 0;
export function noteBook() { bookOpens++; }
export async function runRevision({ onDone, practice = false } = {}) {
  const items = new Map(bank().map(b => [b.key, b]));
  let keys = practice ? shuffle(Object.keys((me() || {}).sec || {}).filter(k => items.has(k))).slice(0, 8) : dueKeys().filter(k => items.has(k)).slice(0, 10);
  const bar = studyBar(practice ? 'Practice round' : 'Revision', keys.length);
  let right = 0;
  for (let i = 0; i < keys.length; i++) {
    bar.step(i);
    const before = bookOpens;
    const ok = await askAbout(items.get(keys[i]), { kicker: `${practice ? 'Practice' : 'Revision'} · ${i + 1} of ${keys.length}` });
    const book = bookOpens > before;
    if (!practice) result(keys[i], ok, { revision: true, book });
    if (ok) right++;
    if (ok && book && !practice) bar.note('Right, but you opened the book, so it comes back again.');
  }
  bar.close();
  onDone && onDone({ right, total: keys.length });
}

// A small strip at the top during study rounds: title, progress and the book button.
export function studyBar(title, n) {
  let el = $('#studyBar');
  if (!el) { el = document.createElement('div'); el.id = 'studyBar'; el.className = 'glass'; document.body.appendChild(el); }
  el.innerHTML = `<b>${esc(title)}</b><span id="sbProg"></span><span id="sbNote" class="muted small"></span><span class="spacer"></span><button class="btn small ghost" id="sbBook">Open the book</button>`;
  el.classList.remove('hidden');
  el.querySelector('#sbBook').onclick = () => { noteBook(); window.SP && window.SP.openBook && window.SP.openBook({ view: 'all' }); };
  return {
    step: (i) => { el.querySelector('#sbProg').textContent = n ? ` · ${i + 1} of ${n}` : ''; el.querySelector('#sbNote').textContent = ''; },
    note: (t) => { el.querySelector('#sbNote').textContent = t; },
    set: (t) => { el.querySelector('#sbProg').textContent = t; },
    close: () => el.classList.add('hidden'),
  };
}
export function crpcOf(n) { return CRPC[n] || null; }
