// Typed answers: the player types a section number with no options to lean on. Accepts the forms lawyers write:
// 167, s.167, s 167, sec 167, section 167, u/s 167, 167 CrPC, 154(3), s.154 (3). Two tries, then a clue, then the answer.
// © 2026 Aristotle. All rights reserved.
import { showPanel, hidePanel, esc, autoGo } from '../ui.js?v=22a8b095';
import { sfx } from '../audio.js?v=22a8b095';
import E, { gameNow } from '../engine.js?v=22a8b095';

// "u/s 154 (3) CrPC" -> { n: '154', sub: '(3)' }
import { setTopic } from '../topic.js?v=22a8b095';
export function parseSection(s) {
  const t = String(s || '').toLowerCase().replace(/u\/s|under section|sections?|sec\.?|ss?\.|crpc|bnss|bns|ipc|code|sanhita/g, ' ');
  const m = t.match(/(\d{1,3})\s*((?:\(\s*[0-9a-z]+\s*\)\s*)*)/);
  if (!m) return null;
  return { n: m[1], sub: m[2].replace(/\s+/g, '') };
}
// accept: list like ['154(3)', '154'] ; the main number must match; a sub-section, if typed, must match too
export function matches(input, accept) {
  const a = parseSection(input); if (!a) return false;
  return accept.some(x => { const b = parseSection(x); return b && b.n === a.n && (!a.sub || !b.sub || b.sub.startsWith(a.sub) || a.sub.startsWith(b.sub)); });
}
// Resolves { ok, tries, late }
export function askNumber({ kicker = '', title = '', html = '', accept = [], show = '', clue = '', seconds = 0, placeholder = 'Type the section number, e.g. 167' }) {
  setTopic(title + ' ' + String(html).replace(/<[^>]+>/g, ' '));
  const p = showPanel(`${kicker ? `<div class="kicker">${esc(kicker)}</div>` : ''}${title ? `<h3>${esc(title)}</h3>` : ''}${html}
    ${seconds ? '<div class="timer"><div class="timerfill" id="tiTimer"></div></div>' : ''}
    <div class="typein"><span class="tsec">s.</span><input id="tiIn" type="text" inputmode="text" autocomplete="off" spellcheck="false" placeholder="${esc(placeholder)}" aria-label="Section number"><button class="btn primary" id="tiGo">Check</button></div>
    <div class="tihint" id="tiHint"></div>`);
  const inp = p.querySelector('#tiIn'), hint = p.querySelector('#tiHint'); globalThis.__ti = accept;
  setTimeout(() => inp.focus({ preventScroll: true }), 50);
  return new Promise(res => {
    let tries = 0, done = false, raf = 0; const t0 = gameNow();
    const finish = (ok, late = false) => {
      if (done) return; done = true; cancelAnimationFrame(raf);
      inp.disabled = true; p.querySelector('#tiGo').disabled = true;
      res({ ok, tries, late, el: p });
    };
    const check = () => {
      if (done) return;
      const v = inp.value.trim(); if (!v) return;
      if (!parseSection(v)) { hint.textContent = 'Type a number, like 154 or s.154(3).'; return; }
      tries++;
      if (matches(v, accept)) { sfx.correct(); hint.innerHTML = ''; return finish(true); }
      sfx.wrong(); inp.value = ''; inp.focus();
      if (tries === 1) hint.innerHTML = `Not ${esc(v)}. ${clue ? esc(clue) : 'Try once more.'}`;
      else finish(false);
    };
    p.querySelector('#tiGo').onclick = check;
    inp.addEventListener('keydown', e => { e.stopPropagation(); if (e.key === 'Enter') check(); });
    if (seconds) {
      const bar = p.querySelector('#tiTimer');
      const loop = () => { const f = 1 - (gameNow() - t0) / 1000 / seconds; if (bar) bar.style.width = Math.max(0, f * 100) + '%'; if (f <= 0) { sfx.wrong(); return finish(false, true); } raf = requestAnimationFrame(loop); };
      raf = requestAnimationFrame(loop);
    }
  });
}
// show the answer and wait for Continue
export function revealNumber(res, { show, why, good = 'Right', bad = 'Not quite' }) {
  const p = res.el;
  const box = document.createElement('div'); box.className = 'why ' + (res.ok ? 'ok' : 'no');
  box.innerHTML = `<b>${res.ok ? good : res.late ? 'Too late' : bad}.</b> The answer is <b>${esc(show)}</b>. ${why || ''}`;
  p.querySelector('.pbody').appendChild(box);
  const foot = document.createElement('div'); foot.className = 'pfoot'; foot.innerHTML = '<button class="btn primary">Continue</button>'; p.appendChild(foot);
  box.scrollIntoView({ block: 'nearest' });
  return new Promise(r => { const b = foot.querySelector('button'); b.focus({ preventScroll: true }); b.onclick = () => { sfx.click(); hidePanel(); r(res.ok); }; autoGo(b, why, { isPaused: () => E.paused }); });
}
