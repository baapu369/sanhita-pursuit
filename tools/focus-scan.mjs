const G = new URL('../js/', import.meta.url).pathname;
const V = '?v=' + (await import('fs')).readFileSync(G + 'data/levels.js', 'utf8').match(/\?v=(\w+)/)[1];
const { secsIn } = await import(G + 'secref.js' + V); const { CRPC, COVER } = await import(G + 'data/coverage.js' + V); const rows = [];
const { DRILLS } = await import(G + 'data/drills.js' + V);
const { BOSS } = await import(G + 'data/boss.js' + V);
const { AMICUS } = await import(G + 'data/amicus.js' + V);
const { PAIRS } = await import(G + 'data/sections.js' + V);
await import(G + 'data/levels.js' + V).catch(e => console.log('levels import fail', e.message));
const NUM = /(?:\bss?\.\s?|\bsections?\s|\bold\s(?:CrPC\s)?(?:s\.\s?)?|\bCrPC\s(?:s\.\s?)?|\bBNSS\s(?:s\.\s?)?|\bBNS\s(?:s\.\s?)?|\bIPC\s(?:s\.\s?)?|\bAdhiniyam\s(?:s\.\s?)?)(\d{1,3}[A-Z]{0,2})/gi;
const nums = (t) => { const out = new Set(); let m; NUM.lastIndex = 0; while ((m = NUM.exec(t))) out.add(m[1].toUpperCase());
  const re2 = /\b(?:and|or|to|,)\s(\d{2,3}[A-Z]?)\b(?!\s(?:days|hours|years|months|rupees|minutes|crore|lakh|pages|percent))/g; while ((m = re2.exec(t))) out.add(m[1]); return out; };
const strs = (o, acc = []) => { if (typeof o === 'string') acc.push(o); else if (Array.isArray(o)) o.forEach(x => strs(x, acc)); else if (o && typeof o === 'object') Object.values(o).forEach(x => strs(x, acc)); return acc; };
const SEC = /^\d{1,3}[A-Z]?(\(\d+\))?$/;
const taught = new Set(); const report = []; let total = 0;
for (let n = 1; n <= 28; n++) {
  const id = 'ep' + n;
  const S = await import(G + id + '/script.js' + V);
  let X = {}; try { X = await import(G + id + '/extra.js' + V); } catch {}
  const pairs = PAIRS.filter(p => p.ep === id);
  const teach = (o) => strs(o).forEach(t => nums(t).forEach(x => taught.add(x)));
  const Lof = (ks) => (ks || []).map(k => S.L && S.L[k]).filter(Boolean);
  const ask = (kind, q, ans, why) => { total++; const s1 = secsIn(q + ' \n ' + (ans || ''), CRPC, { cover: new Set(COVER[id] || []) }); const s2 = s1.length ? [] : secsIn(why || '', CRPC, { cover: new Set(COVER[id] || []) }); const s3 = (s1.length||s2.length||!ans) ? [] : secsIn(ans, CRPC, {bare:true}); const all=[...s1,...s2,...s3]; rows.push({id, kind, q, ans, s1, s2, s3}); };
  const drills = X.DRILLS || Object.fromEntries(Object.entries(DRILLS).filter(([k]) => pairs.some(p => p.key === k)));
  const amic = X.AMICUS || AMICUS[id] || [];
  const boss = X.BOSS || BOSS[id];
  const run = {
    film: (b) => teach(S.FILMS[b.key]),
    talk: (b) => teach(b.lines),
    walk: (b) => teach(Lof([b.line])),
    class: (b) => { const C = S.CLASSES[b.key]; for (const st of C.steps) { teach(st.board); teach(st.lines); teach(st.say); if (st.book) { const p = pairs.find(p => p.key === st.book) || PAIRS.find(p => p.key === st.book); if (p) { teach(p); taught.add(String(p.key).split('-')[0]); } } } for (const q of C.check || []) { ask('check', q.q, q.options[q.a ?? 0]); teach(q.why); } },
    quiz: (b) => { for (const q of S.QUIZ[b.key]) { ask('quiz', q.q, q.options[q.a ?? 0], q.why); teach(q.why); } },
    recall: (b) => { for (const q of S.RECALL[b.key]) { ask('recall', q.q, q.options[q.a ?? 0], q.why); teach(q.why); } },
    argue: (b) => { for (const q of S.ARGUE[b.key]) { ask('argue', q.say, q.options[q.a ?? 0], q.why); teach([q.why, q.verdictWhy, q.options[q.a ?? 0]]); } },
    amicus: () => { for (const a of amic) { ask('amicus', a.ask, a.options ? a.options[0] : '', a.why); teach([a.say, a.why]); } },
    wbw: (b) => { const W = S.WBW[b.key]; teach([W.no, W.head, W.chunks]); },
    drill: () => { for (const [k, d] of Object.entries(drills)) { const p = pairs.find(p => p.key === k); ask('drill', d.q + ' [' + (p ? p.bnss.no + ' / ' + (p.crpc ? p.crpc.no : 'new') : k) + ']', d.options ? d.options[0] : ''); teach([d.why, d.options && d.options[0]]); } },
    boss: () => { for (const t of (boss && boss.tricks) || []) { ask('boss', t.q, t.show || (t.accept || [])[0], t.why); teach([t.why, t.show]); } },
    chase: () => { for (const g of S.GATES || []) { const a = g.lanes[g.a ?? 0]; ask('gate', g.q, SEC.test(a) ? 's.' + a : a); } },
    deadline: () => { teach(S.DEADLINE); for (const g of (S.DEADLINE && S.DEADLINE.gates) || []) ask('dgate', g.q, g.lanes[g.a ?? 0]); },
    sort: (b) => { const cards = (S.CARDS || {})[b.key] || []; for (const c of cards) { ask('sort', c.t || c.text || '', c.bin || '', c.why); teach(c.why); } },
  };
  run.argue2 = run.argue; run.bareact = run.wbw; run.bareact2 = run.wbw;
  let beats = S.BEATS;
  if (!beats) { // ep1 order, hand-copied from ep1.js
    teach(S.L);
    beats = [{ t: 'film', key: 'f1' }, { t: 'film', key: 'f2' }, { t: 'sortall' }, { t: 'film', key: 'f3' }, { t: 'film', key: 'f4' }, { t: 'balance' }, { t: 'film', key: 'f5' }, { t: 'class', key: 'inherent' }, { t: 'argue', key: 'hc' }, { t: 'amicus' }, { t: 'wbwone' }, { t: 'duel' }, { t: 'film', key: 'f6' }, { t: 'drill' }, { t: 'boss' }, { t: 'chase' }];
    run.sortall = () => { for (const c of S.CARDS) { ask('sort', c.t || c.text || c.q || '', c.bin || ''); teach(c.why); } };
    run.balance = () => { for (const B of S.BALANCE) { ask("balance", B.situation || B.situ || B.q || "", ''); teach(B.why); } };
    run.wbwone = () => teach([S.WBW.no, S.WBW.head, S.WBW.chunks]);
    run.duel = () => { for (const d of S.DUEL) { ask("duel", d.q || d.arg || d.trick || "", d.answer || (d.options ? d.options[d.a ?? 0] : '')); teach(d.why); } };
  }
  for (const b of beats) { teach(Lof(b.intro)); teach(Lof(b.before)); teach(Lof([b.line])); (run[b.t] || (() => {}))(b); teach(Lof(b.after)); }
}
import("fs").then(fs=>{fs.writeFileSync("/tmp/focus-rows.json", JSON.stringify(rows,null,0)); const none=rows.filter(r=>!r.s1.length&&!r.s2.length&&!r.s3.length); console.log("total",rows.length,"direct",rows.filter(r=>r.s1.length).length,"why",rows.filter(r=>r.s2.length).length,"bare",rows.filter(r=>r.s3.length).length,"none",none.length); const by={}; none.forEach(r=>by[r.kind]=(by[r.kind]||0)+1); console.log(by);});
