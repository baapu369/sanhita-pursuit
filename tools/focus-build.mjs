// Builds js/data/focus.js: which sections each question asks about, and where in the classes the teacher explains them.
// Run: node tools/focus-scan.mjs && node tools/focus-build.mjs   (transcripts in /home/user/work/scripts1 and scripts2)
import fs from 'fs';
import { MANUAL, TOPICS, SWAP, SECX } from './focus-manual.mjs';
const G = new URL('../js/', import.meta.url).pathname;
const V = '?v=' + (await import('fs')).readFileSync(G + 'data/levels.js', 'utf8').match(/\?v=(\w+)/)[1];
const { secsIn } = await import(G + 'secref.js' + V);
const { PAIRS } = await import(G + 'data/sections.js' + V);
const { COVER, CRPC, CHAPTERS } = await import(G + 'data/coverage.js' + V);
const { MOMENTS, CLASS_OF } = await import(G + 'data/teacher.js' + V);
await import(G + 'data/levels.js' + V);
const rows = JSON.parse(fs.readFileSync('/tmp/focus-rows.json', 'utf8'));
const norm = (t) => String(t || '').replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&#39;|&quot;/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '');
// ---------- 1. the question -> keys table
const FOCUS = {}; let nMan = 0, nAuto = 0, nNone = 0;
for (const r of rows) {
  const q = r.q || ''; if (!q.trim()) { nNone++; continue; }
  const man = MANUAL.find(([ep, start]) => ep === r.id && norm(q).startsWith(norm(start)));
  let keys = man ? man[2] : [...r.s1, ...r.s2, ...r.s3];
  if (r.id === 'ep1' && r.kind === 'duel') keys = ['528'];
  if (r.id === 'ep1' && r.kind === 'balance') keys = ['balance'];
  if (SWAP[r.id]) keys = keys.map(k => k in SWAP[r.id] ? SWAP[r.id][k] : k).filter(Boolean);
  if (!keys.length) { nNone++; console.log('NONE', r.id, r.kind, q.slice(0, 70)); continue; }
  man ? nMan++ : nAuto++;
  const k = norm(q).slice(0, 60); if (k.length < 10) continue;
  (FOCUS[r.id] ||= {})[k] = [...new Set(keys)].slice(0, 3);
}
// ---------- 2. where each section is explained in the classes
const classOf = { ...CLASS_OF };
const tdir = (c) => c <= 7 ? `/home/user/work/scripts1/v0${c}.txt` : `/home/user/work/scripts2/v${String(c).padStart(2, '0')}.txt`;
const TX = {};
for (let c = 1; c <= 28; c++) {
  const lines = fs.readFileSync(tdir(c), 'utf8').split('\n'); const out = [];
  for (const l of lines) { const m = /^\[(?:(\d+):)?(\d+):(\d\d)\]\s*(.*)$/.exec(l); if (m) out.push([(+(m[1] || 0)) * 3600 + (+m[2]) * 60 + (+m[3]), m[4]]); }
  TX[c] = out;
}
const UNIT = /^\s*(?:\)|\.|,)?\s*(?:दिन|डेज़?|ईयर|साल|वर्ष|मिनट|घंटे|आवर|ऑवर|रुपए|रुपये|रुपीज़?|परसेंट|प्रतिशत|लाख|हज़ार|हजार|करोड़|मंथ|महीन|पेज|%|सेकंड|वीक|हफ्त|एज|बजे|पर्सेंट|मार्क्स|नंबर)/;
const PRE = /(?:सेक्शन|सेक्शंस|धारा|एस\.?|section|s\.)\s*$/i;
function hits(c, n, needPre) {
  const out = []; const re = new RegExp(`(?<![\\d.:/₹,])${n}(?![\\d])`, 'g');
  for (const [t, s] of TX[c]) { let m; re.lastIndex = 0; while ((m = re.exec(s))) {
    const before = s.slice(Math.max(0, m.index - 14), m.index), after = s.slice(m.index + n.length, m.index + n.length + 14);
    if (UNIT.test(after) || /आर्टिकल|अनुच्छेद|आईपीसी|बीएनएस(?!एस)|एविडेंस एक्ट|साक्ष्य/.test(before)) continue;
    if (needPre && !PRE.test(before)) continue;
    out.push(t); } }
  return out;
}
function cluster(ts) { // start of the busiest three minutes
  if (!ts.length) return null; let best = [0, ts[0]];
  for (let i = 0; i < ts.length; i++) { let k = 0; for (let j = i; j < ts.length && ts[j] - ts[i] <= 180; j++) k++; if (k > best[0]) best = [k, ts[i]]; }
  return [Math.max(0, best[1] - 8), best[0]];
}
const secs = new Set();
for (const ep in FOCUS) for (const ks of Object.values(FOCUS[ep])) ks.forEach(k => /^\d+$/.test(k) && secs.add(k));
for (const ep in COVER) COVER[ep].forEach(n => secs.add(String(n)));
Object.keys(CRPC).forEach(n => secs.add(n));
PAIRS.forEach(p => { const m = /^\d+/.exec(p.key); if (m) secs.add(m[0]); });
const teachEp = (n) => { for (let e = 1; e <= 28; e++) if ((COVER['ep' + e] || []).includes(+n)) return 'ep' + e; return null; };
const SECM = {}; const missing = [];
for (const n of [...secs].sort((a, b) => a - b)) {
  const old = CRPC[n] ? String(CRPC[n]).match(/^\d+[A-Z]?/)?.[0] : null; const te = teachEp(n); const tc = te ? classOf[te] : null;
  const small = +n < 30, list = [];
  for (let c = 1; c <= 28; c++) {
    let ts = hits(c, n, small || c !== tc);
    if (!ts.length && c === tc && old && old !== n) ts = hits(c, old, +old < 30);
    const cl = cluster(ts); if (cl && (c === tc || cl[1] >= 2)) list.push([c, cl[0], cl[1]]);
  }
  list.sort((a, b) => (b[0] === tc) - (a[0] === tc) || b[2] - a[2]);
  if (SECX[n]) list.unshift([SECX[n][0], SECX[n][1], 9, SECX[n][2]]);
  if (list.length) SECM[n] = list.slice(0, 4).map(x => x.slice(0, 4)); else missing.push(n);
}
// ---------- 3. what the game itself taught about each section (for sections with no word-for-word pair)
const NOTES = {};
for (let e = 1; e <= 28; e++) {
  const S = await import(G + `ep${e}/script.js` + V); const C = S.CLASSES || {};
  const strs = (o, acc = []) => { if (typeof o === 'string') acc.push(o); else if (Array.isArray(o)) o.forEach(x => strs(x, acc)); else if (o && typeof o === 'object') Object.values(o).forEach(x => strs(x, acc)); return acc; };
  for (const cl of Object.values(C)) for (const st of cl.steps || []) for (const s of strs(st.board)) {
    const t = s.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim(); if (t.length < 20 || t.length > 260) continue;
    for (const n of secsIn(t, CRPC)) { const a = (NOTES[n] ||= []); if (a.length < 4 && !a.some(x => x[1] === t)) a.push(['ep' + e, t]); }
  }
}
const chapterOf = (n) => { const c = CHAPTERS.find(([, , a, b]) => n >= a && n <= b); return c ? `Chapter ${c[0]}: ${c[1]}` : ''; };
const CHAP = {}; for (const n of secs) CHAP[n] = chapterOf(+n);
const head = `// Generated by tools/focus-build.mjs. Do not edit by hand.\n// FOCUS: per level, the start of each question (letters and digits only) -> the sections or topics it asks about.\n// SECM: BNSS section -> [class, second, mentions] where the teacher takes it up (the class that teaches it first).\n// TOPICS: topic key -> [class, second, label]. NOTES: what the game teaches about a section. CHAP: its chapter.\n// (c) 2026 Aristotle. All rights reserved.\n`;
fs.writeFileSync(G + 'data/focus.js', head + `export const FOCUS = ${JSON.stringify(FOCUS)};\nexport const SECM = ${JSON.stringify(SECM)};\nexport const TOPICS = ${JSON.stringify(TOPICS)};\nexport const NOTES = ${JSON.stringify(NOTES)};\nexport const CHAP = ${JSON.stringify(CHAP)};\n`);
console.log('manual', nMan, 'auto', nAuto, 'none', nNone, 'sections', secs.size, 'with moment', Object.keys(SECM).length, 'missing', missing.join(','));
