// A choice card in the side panel, with an optional countdown. Resolves { i, late }.
// © 2026 Aristotle. All rights reserved.
import { showPanel, hidePanel, esc, autoGo } from '../ui.js?v=afa6d0a5';
import { sfx } from '../audio.js?v=afa6d0a5';
import E, { gameNow } from '../engine.js?v=afa6d0a5';
import { setTopic, keysIn, teacherHTML, TOPIC } from '../topic.js?v=afa6d0a5';

export function choose({ kicker = '', title = '', html = '', options = [], seconds = 0, shuffle = false }) {
  const order = options.map((_, i) => i);
  if (shuffle) for (let i = order.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; }
  const body = `${kicker ? `<div class="kicker">${esc(kicker)}</div>` : ''}${title ? `<h3>${esc(title)}</h3>` : ''}${html}
    ${seconds ? '<div class="timer"><div class="timerfill" id="chTimer"></div></div>' : ''}
    <div class="opts">${order.map((oi, k) => `<button class="opt" data-i="${oi}"><span class="okey">${'ABCD'[k]}</span><span>${esc(options[oi])}</span></button>`).join('')}</div>`;
  const ks = setTopic(title + ' ' + String(html).replace(/<[^>]+>/g, ' '));
  if (!ks.length) setTopic(String(options.join(' ')));
  const p = showPanel(body);
  return new Promise(res => {
    let done = false, t0 = gameNow(), raf = 0;
    const end = (i, late) => { if (done) return; done = true; cancelAnimationFrame(raf); removeEventListener('keydown', kd); res({ i, late, el: p, order }); };
    p.querySelectorAll('.opt').forEach(b => b.onclick = () => { sfx.click(); end(+b.dataset.i, false); });
    const kd = e => { if (document.getElementById('modal').classList.contains('hidden') === false) return; const k = 'abcd'.indexOf(e.key.toLowerCase()); if (k >= 0 && k < order.length) end(order[k], false); };
    addEventListener('keydown', kd);
    if (seconds) {
      const bar = p.querySelector('#chTimer');
      const loop = () => {
        const f = 1 - (gameNow() - t0) / 1000 / seconds;
        if (bar) { bar.style.width = Math.max(0, f * 100) + '%'; bar.classList.toggle('low', f < 0.3); }
        if (f <= 0) { sfx.wrong(); return end(-1, true); }
        if (f < 0.3 && Math.floor(f * 60) % 6 === 0) sfx.tick();
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
    }
  });
}

// Mark the chosen and correct options, show why, and wait for "Continue".
export function reveal(res, correct, why, { good = 'Correct', bad = 'Not quite' } = {}) {
  const p = res.el;
  p.querySelectorAll('.opt').forEach(b => { b.disabled = true; const i = +b.dataset.i; if (i === correct) b.classList.add('right'); else if (i === res.i) b.classList.add('wrongpick'); });
  const ok = res.i === correct;
  const box = document.createElement('div');
  box.className = 'why ' + (ok ? 'ok' : 'no');
  box.innerHTML = `<b>${ok ? good : res.late ? 'Too late' : bad}.</b> ${why}` + (/teacher|the class (said|put|called|mentioned|stressed|gave|on)|your class/i.test(why) ? teacherHTML([...keysIn(why), ...TOPIC.keys]) : '');
  p.querySelector('.pbody').appendChild(box);
  const foot = document.createElement('div'); foot.className = 'pfoot';
  foot.innerHTML = '<button class="btn primary" data-act="go">Continue</button>';
  p.appendChild(foot);
  box.scrollIntoView({ block: 'nearest' });
  return new Promise(r => { const b = foot.querySelector('button'); b.focus({ preventScroll: true }); b.onclick = () => { sfx.click(); hidePanel(); r(ok); }; autoGo(b, why, { isPaused: () => E.paused }); });
}
