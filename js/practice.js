// Case files, drafting rounds and the exams. All of them read their content from data files, so new classes
// add case files, drafts and questions without touching this code.
// (c) 2026 Aristotle. All rights reserved.
import { CASEFILES } from './data/casefiles.js?v=dc9fbb31';
import { DRAFTS } from './data/drafts.js?v=dc9fbb31';
import { EPISODES } from './data/episodes.js?v=dc9fbb31';
import { choose, reveal } from './games/choice.js?v=dc9fbb31';
import { bank, askAbout, result, studyBar, noteBook } from './study.js?v=dc9fbb31';
import { esc, shuffle, modal, closeModal, showPanel, hidePanel } from './ui.js?v=dc9fbb31';
import { sfx } from './audio.js?v=dc9fbb31';
import { OFFPAIRS, OFFFACTS, procedureOf } from './data/offences.js?v=dc9fbb31';

const epNum = (id) => +String(id).replace(/\D/g, '');
const built = () => EPISODES.filter(e => e.load).map(e => e.id);
export const caseFilesOpen = () => CASEFILES.filter(c => built().includes(c.from));
export const draftsOpen = () => DRAFTS.filter(d => built().includes(d.from));

// ---------- case files ----------
export async function runCaseFile(cf, { me, save }) {
  const bar = studyBar('Case file: ' + cf.title, cf.steps.length);
  const factsHTML = `<div class="casefacts"><div class="kicker">The facts</div><p>${esc(cf.facts)}</p></div>`;
  await new Promise(r => { const p = showPanel(`<div class="kicker">Case file</div><h3>${esc(cf.title)}</h3>${factsHTML}<p class="muted small">No lesson first. You decide each step and each deadline. The book is there if you need it.</p>`, '<button class="btn primary" id="cfGo">Open the file</button>'); p.querySelector('#cfGo').onclick = () => { sfx.click(); hidePanel(); r(); }; });
  let right = 0; const line = [];
  for (let i = 0; i < cf.steps.length; i++) {
    const s = cf.steps[i]; bar.step(i);
    const tl = `<div class="timeline">${line.map(x => `<div class="tl ${x.ok ? 'ok' : 'no'}"><b>${esc(x.clock)}</b></div>`).join('')}<div class="tl now"><b>${esc(s.clock || '')}</b></div></div>`;
    const r = await choose({ kicker: `${cf.title} · step ${i + 1} of ${cf.steps.length}`, title: s.q, html: tl + `<details class="facts"><summary>The facts</summary>${esc(cf.facts)}</details>`, options: s.options, shuffle: true });
    const ok = r.i === 0; if (ok) { right++; sfx.correct(); } else sfx.wrong();
    for (const k of s.keys || []) result(k, ok);
    line.push({ clock: s.clock || '', ok });
    await reveal(r, 0, esc(s.why));
  }
  bar.close();
  const p = me(); p.cases ||= {}; const prev = p.cases[cf.id]; if (!prev || right > prev.best) p.cases[cf.id] = { best: right, of: cf.steps.length }; save();
  return { right, total: cf.steps.length };
}

// ---------- drafting rounds ----------
export function runDraft(d, { me, save }) {
  return new Promise(done => {
    const order = {}; for (const [k, opts] of Object.entries(d.blanks)) order[k] = shuffle(opts.map((_, i) => i));
    const docHTML = d.doc.replace(/\{\{(\w+)\}\}/g, (_, k) => `<select class="dblank" data-k="${k}"><option value="">choose</option>${order[k].map(i => `<option value="${i}">${esc(d.blanks[k][i])}</option>`).join('')}</select>`);
    const c = modal(`<h2>${esc(d.title)}</h2><p class="muted">${esc(d.brief)}</p><div class="draftdoc">${docHTML}</div>
      <div class="row"><button class="btn ghost" id="drBook">Open the book</button><span class="spacer"></span><button class="btn ghost" id="drClose">Leave</button><button class="btn primary" id="drGo">Check my draft</button></div>`, { wide: true });
    let usedBook = false;
    c.querySelector('#drBook').onclick = () => { usedBook = true; noteBook(); window.SP && window.SP.openBook && window.SP.openBook({ view: 'all', push: true }); };
    c.querySelector('#drClose').onclick = () => { closeModal(); done(null); };
    c.querySelector('#drGo').onclick = () => {
      const sels = [...c.querySelectorAll('.dblank')];
      if (sels.some(s => s.value === '')) { sels.filter(s => s.value === '').forEach(s => s.classList.add('need')); return; }
      let right = 0;
      sels.forEach(s => { const ok = s.value === '0'; if (ok) right++; s.classList.add(ok ? 'ok' : 'no'); s.disabled = true;
        if (!ok) { const t = document.createElement('span'); t.className = 'dfix'; t.textContent = d.blanks[s.dataset.k][0]; s.after(t); } });
      const all = right === sels.length; all ? sfx.correct() : sfx.wrong();
      for (const k of d.keys) result(k, all && !usedBook);
      const p = me(); p.drafts ||= {}; const prev = p.drafts[d.id]; if (!prev || right > prev.best) p.drafts[d.id] = { best: right, of: sels.length }; save();
      const res = document.createElement('div'); res.className = 'why ' + (all ? 'ok' : 'no');
      res.innerHTML = `<b>${right} of ${sels.length} right.</b> ${all ? 'A clean draft.' : 'The right words are shown beside each wrong choice.'}<div class="bquote">${esc(d.bare)}</div>`;
      c.querySelector('.draftdoc').after(res);
      const go = c.querySelector('#drGo'); go.textContent = 'Done'; go.onclick = () => { closeModal(); done({ right, total: sels.length }); };
    };
  });
}

// ---------- exams ----------
export const finalUnlocked = (p) => EPISODES.every(e => e.load && p && p.best && p.best[e.id]);
export async function runExam({ final = false, me, save }) {
  const eps = built();
  const items = bank(eps);
  const nQ = final ? 30 : 15, minutes = final ? 30 : 15;
  // a mix: section questions from every level so far, and case file steps
  const steps = caseFilesOpen().flatMap(cf => cf.steps.map(s => ({ cf, s })));
  const offQ = shuffle(OFFPAIRS.filter(o => o.pNew)).slice(0, final ? 6 : 3).map(o => ({ oq: shuffle(offQuestions(o))[0] }));
  const pool = shuffle([...shuffle([...items.map(it => ({ it })), ...steps]).slice(0, nQ - offQ.length), ...offQ]);
  const bar = studyBar(final ? 'Final exam' : 'Practice paper', pool.length);
  const end = Date.now() + minutes * 60 * 1000;
  const tick = setInterval(() => { const left = Math.max(0, end - Date.now()); bar.note(`${Math.floor(left / 60000)}:${String(Math.floor(left / 1000) % 60).padStart(2, '0')} left`); }, 500);
  let right = 0, asked = 0;
  for (let i = 0; i < pool.length; i++) {
    const left = (end - Date.now()) / 1000; if (left <= 0) break;
    bar.step(i); asked++;
    const q = pool[i]; const secs = Math.max(10, Math.min(90, Math.floor(left)));
    let ok;
    if (q.oq) { const r = await choose({ kicker: `${final ? 'Final exam' : 'Practice paper'} · ${i + 1} of ${pool.length} · the offences`, title: q.oq.title, html: q.oq.html || '', options: q.oq.options, shuffle: true, seconds: secs }); ok = r.i === 0; await reveal(r, 0, esc(q.oq.why)); }
    else if (q.it) ok = await askAbout(q.it, { kicker: `${final ? 'Final exam' : 'Practice paper'} · ${i + 1} of ${pool.length}`, seconds: secs });
    else {
      const r = await choose({ kicker: `${final ? 'Final exam' : 'Practice paper'} · ${i + 1} of ${pool.length} · from case file: ${q.cf.title}`, title: q.s.q, html: `<p class="situ">${esc(q.cf.facts)}</p>`, options: q.s.options, shuffle: true, seconds: secs });
      ok = r.i === 0; await reveal(r, 0, esc(q.s.why));
    }
    if (ok) right++;
    for (const k of q.oq ? [] : q.it ? [q.it.key] : (q.s.keys || [])) result(k, ok);
  }
  clearInterval(tick); bar.close();
  const p = me(); p.exam ||= {}; const k = final ? 'final' : 'practice';
  const prev = p.exam[k]; const pct = Math.round(100 * right / Math.max(1, pool.length));
  if (!prev || pct > prev.best) p.exam[k] = { best: pct, right, of: pool.length, at: Date.now() }; save();
  return { right, total: pool.length, asked, pct };
}

// ---------- offence drill: name the offence from the facts, then the procedure it sets off ----------
const pick = (a, n) => shuffle(a).slice(0, n);
function offQuestions(o) {
  const pr = procedureOf(o);
  const same = OFFPAIRS.filter(x => x.group === o.group && x.key !== o.key && x.pNew);
  const label = (x) => `${x.bns.no} (old IPC ${x.key}): ${x.title}`;
  const qs = [];
  const f = OFFFACTS.find(x => x.key === o.key);
  if (f && same.length >= 2) qs.push({ title: 'Which offence do these facts make out?', html: `<p class="situ">${esc(f.facts)}</p>`, options: [label(o), ...pick(same, 2).map(label)], why: `${o.bns.no}, old IPC ${o.key}. ${o.note}` });
  qs.push({ title: `${o.bns.no} (old IPC ${o.key}), ${o.title.toLowerCase()}: can the police investigate it without a Magistrate's order?`,
    options: o.cog ? ['Yes. It is cognizable', 'No. It is non-cognizable, so s.174(2) BNSS needs the Magistrate\'s order'] : ['No. It is non-cognizable, so s.174(2) BNSS needs the Magistrate\'s order, unless a cognizable offence is in the same case', 'Yes. It is cognizable'],
    why: `First Schedule: ${o.cNew}. ${pr.fir}` });
  qs.push({ title: `${o.bns.no} (old IPC ${o.key}): the accused is remanded. After how many days without a charge sheet does default bail arise?`,
    options: pr.days === 90 ? ['90 days', '60 days', '180 days'] : ['60 days', '90 days', '30 days'],
    why: `It carries: ${o.pNew}. ${pr.bail}` });
  if (o.cog) qs.push({ title: `${o.bns.no} (old IPC ${o.key}): on what footing can the accused be arrested without a warrant?`,
    options: o.yrs > 7 ? ['On credible information under s.35(1)(c) BNSS: it carries more than seven years', 'Only if necessary under s.35(1)(b), with reasons; otherwise a notice under s.35(3)'] : ['Only if necessary under s.35(1)(b) BNSS, with reasons recorded; otherwise a notice under s.35(3)', 'On credible information under s.35(1)(c): it carries more than seven years'],
    why: pr.arrest });
  if (o.cog) qs.push({ title: `${o.bns.no} (old IPC ${o.key}): is a 14-day preliminary enquiry under s.173(3) BNSS open before registering the FIR?`,
    options: /^Yes/.test(pr.pe) ? ['Yes, with a DSP\'s permission: it carries three years or more but less than seven', 'No. s.173(3) does not reach this offence'] : ['No. s.173(3) covers only offences carrying three years or more but less than seven', 'Yes, with a DSP\'s permission'],
    why: pr.pe });
  if (o.oldYrs) qs.push({ title: `What did the BNS do to the maximum punishment of old IPC ${o.key}?`,
    options: [`Raised it from ${o.oldYrs} year${o.oldYrs > 1 ? 's' : ''} to ${o.yrs} years`, 'Left it unchanged', 'Made it punishable with fine only'],
    why: `${o.ipc.no}: ${o.pOld}. ${o.bns.no}: ${o.pNew}.` });
  return qs.map(q => ({ ...q, key: o.key }));
}
export async function runOffenceDrill({ me, save, n = 10 }) {
  const p = me(); p.off ||= {};
  const offs = OFFPAIRS.filter(o => o.pNew);
  // offences you got wrong last time come first
  const weak = offs.filter(o => p.off[o.key] && p.off[o.key].wrong > p.off[o.key].right);
  const order = [...shuffle(weak), ...shuffle(offs.filter(o => !weak.includes(o)))];
  const pool = order.slice(0, n).map(o => pick(offQuestions(o), 1)[0]);
  const bar = studyBar('Offence drill', pool.length);
  let right = 0;
  for (let i = 0; i < pool.length; i++) {
    const q = pool[i]; bar.step(i);
    const r = await choose({ kicker: `Offence drill · ${i + 1} of ${pool.length}`, title: q.title, html: q.html || '', options: q.options, shuffle: true });
    const ok = r.i === 0; if (ok) { right++; sfx.correct(); } else sfx.wrong();
    const rec = (p.off[q.key] ||= { right: 0, wrong: 0 }); ok ? rec.right++ : rec.wrong++;
    await reveal(r, 0, esc(q.why));
  }
  bar.close();
  p.offBest = Math.max(p.offBest || 0, Math.round(100 * right / Math.max(1, pool.length))); save();
  return { right, total: pool.length };
}
