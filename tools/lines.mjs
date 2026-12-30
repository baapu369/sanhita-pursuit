// Collect every spoken line of an episode into lines-<ep>.json: node tools/lines.mjs ep1
// Reads the films, the L lines, the class breaks (Vidhi), the court arguments, and the judges' rulings.
// © 2026 Aristotle. All rights reserved.
import { writeFileSync } from 'fs';
import { pathToFileURL } from 'url';
import path from 'path';
const ep = process.argv[2] || 'ep1';
const m = await import(pathToFileURL(path.resolve(`js/${ep}/script.js`)).href);
const { RULINGS, OBJ } = await import(pathToFileURL(path.resolve('js/data/rulings.js')).href);
const { SCENES, applyScenes } = await import(pathToFileURL(path.resolve('js/data/scenes.js')).href);
applyScenes(ep, m);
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
for (const list of Object.values((SCENES[ep] || {}).expand || {})) for (const l of list) extra.push(l);
const { INTRO, INTRO_END } = await import(pathToFileURL(path.resolve('js/data/intro.js')).href);
if (INTRO[ep]) { extra.push({ text: INTRO[ep].lead, who: 'meera' }); for (const it of INTRO[ep].items) extra.push({ text: it[2], who: 'meera' }); extra.push({ text: INTRO_END, who: 'meera' }); }
const { BOSS, TAUNTS, WINS } = await import(pathToFileURL(path.resolve('js/data/boss.js')).href);
const { RAID, RAID_REVIEW } = await import(pathToFileURL(path.resolve('js/data/raid.js')).href);
const B = BOSS[ep];
if (B) { const w = B.who || 'kaagaz'; for (const t of B.tricks) extra.push({ text: t.trick, who: w }); for (const t of [...TAUNTS, ...WINS]) extra.push({ text: t, who: w }); }
if (RAID[ep]) { for (const l of RAID[ep].intro) extra.push(l); extra.push({ who: 'meera', text: 'The stamps and the receipts are in the van. Whether we did this by the book, the court will tell us.' }); }
if ((m.BEATS || []).some(b => b.t === 'raidReview')) for (const [k, l] of Object.entries(RAID_REVIEW)) extra.push({ text: l.text, who: k === 'careful' ? 'sj' : l.who });
for (const it of am) { extra.push({ text: it.ask, who: amJudge }); extra.push({ text: it.say, who: 'amicus' }); }
const judges = new Set();
for (const b of (m.BEATS || [])) if (b.t === 'argue') judges.add(JUDGE[b.place || 'magCourt']);
if (ep === 'ep1') judges.add('judge');
const out = [...seen].map(([text, who]) => ({ text, who })).concat(extra);
if (RULINGS) for (const j of judges) for (const r of Object.values(RULINGS)) out.push({ text: r, who: j });
if (judges.size) { out.push({ text: OBJ.object, who: 'pp' }, { text: OBJ.correct, who: 'pp' }); for (const j of judges) out.push({ text: OBJ.overruled, who: j }, { text: OBJ.patience, who: j }); }
writeFileSync(`tools/lines-${ep}.json`, JSON.stringify(out, null, 1));
console.log(ep, out.length, 'lines');
