// Collect every spoken line of an episode into lines-<ep>.json: node tools/lines.mjs ep1
// Reads the films, the L lines, the class breaks (Vidhi), the court arguments, and the judges' rulings.
// © 2026 Aristotle. All rights reserved.
import { writeFileSync } from 'fs';
import { pathToFileURL } from 'url';
import path from 'path';
const ep = process.argv[2] || 'ep1';
const m = await import(pathToFileURL(path.resolve(`js/${ep}/script.js`)).href);
const { RULINGS } = await import(pathToFileURL(path.resolve('js/data/rulings.js')).href);
const seen = new Map();
const add = (text, who) => { if (text && text.trim()) seen.set(text.trim(), who); };
for (const f of Object.values(m.FILMS)) for (const s of f.shots) for (const l of s.lines) add(l.text, l.who);
for (const l of Object.values(m.L || {})) add(l.text, l.who);
for (const c of Object.values(m.CLASSES || {})) for (const st of c.steps) { if (st.say) add(st.say, 'vidhi'); for (const t of (st.lines || [])) typeof t === 'string' ? add(t, 'vidhi') : add(t.text, t.who); }
for (const list of Object.values(m.ARGUE || {})) for (const it of list) add(it.say, it.who);
const JUDGE = { magCourt: 'mag', hcHall: 'judge', sessions: 'sj', cjm: 'cjm' };
const { AMICUS } = await import(pathToFileURL(path.resolve('js/data/amicus.js')).href);
const am = AMICUS[ep] || [];
const amJudge = ep === 'ep1' ? 'judge' : JUDGE[((m.BEATS || []).find(b => b.t === 'amicus') || {}).place || 'magCourt'];
const extra = [];
for (const it of am) { extra.push({ text: it.ask, who: amJudge }); extra.push({ text: it.say, who: 'amicus' }); }
const judges = new Set();
for (const b of (m.BEATS || [])) if (b.t === 'argue') judges.add(JUDGE[b.place || 'magCourt']);
if (ep === 'ep1') judges.add('judge');
const out = [...seen].map(([text, who]) => ({ text, who })).concat(extra);
if (RULINGS) for (const j of judges) for (const r of Object.values(RULINGS)) out.push({ text: r, who: j });
writeFileSync(`tools/lines-${ep}.json`, JSON.stringify(out, null, 1));
console.log(ep, out.length, 'lines');
