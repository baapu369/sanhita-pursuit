// Case files, drafting rounds and the exams. All of them read their content from data files, so new classes
// add case files, drafts and questions without touching this code.
// (c) 2026 Aristotle. All rights reserved.
import { CASEFILES } from './data/casefiles.js?v=7d450d68';
import { DRAFTS } from './data/drafts.js?v=7d450d68';
import { EPISODES } from './data/episodes.js?v=7d450d68';
import { choose, reveal } from './games/choice.js?v=7d450d68';
import { bank, askAbout, result, studyBar, noteBook } from './study.js?v=7d450d68';
import { esc, shuffle, modal, closeModal, showPanel, hidePanel } from './ui.js?v=7d450d68';
import { sfx } from './audio.js?v=7d450d68';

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
  const pool = shuffle([...items.map(it => ({ it })), ...steps]).slice(0, nQ);
  const bar = studyBar(final ? 'Final exam' : 'Practice paper', pool.length);
  const end = Date.now() + minutes * 60 * 1000;
  const tick = setInterval(() => { const left = Math.max(0, end - Date.now()); bar.note(`${Math.floor(left / 60000)}:${String(Math.floor(left / 1000) % 60).padStart(2, '0')} left`); }, 500);
  let right = 0, asked = 0;
  for (let i = 0; i < pool.length; i++) {
    const left = (end - Date.now()) / 1000; if (left <= 0) break;
    bar.step(i); asked++;
    const q = pool[i]; const secs = Math.max(10, Math.min(90, Math.floor(left)));
    let ok;
    if (q.it) ok = await askAbout(q.it, { kicker: `${final ? 'Final exam' : 'Practice paper'} · ${i + 1} of ${pool.length}`, seconds: secs });
    else {
      const r = await choose({ kicker: `${final ? 'Final exam' : 'Practice paper'} · ${i + 1} of ${pool.length} · from case file: ${q.cf.title}`, title: q.s.q, html: `<p class="situ">${esc(q.cf.facts)}</p>`, options: q.s.options, shuffle: true, seconds: secs });
      ok = r.i === 0; await reveal(r, 0, esc(q.s.why));
    }
    if (ok) right++;
    for (const k of q.it ? [q.it.key] : (q.s.keys || [])) result(k, ok);
  }
  clearInterval(tick); bar.close();
  const p = me(); p.exam ||= {}; const k = final ? 'final' : 'practice';
  const prev = p.exam[k]; const pct = Math.round(100 * right / Math.max(1, pool.length));
  if (!prev || pct > prev.best) p.exam[k] = { best: pct, right, of: pool.length, at: Date.now() }; save();
  return { right, total: pool.length, asked, pct };
}
