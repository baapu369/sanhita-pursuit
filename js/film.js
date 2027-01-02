// Case films: short animated, voiced lessons played in the 3D scenes, with a "board" like the teacher's.
// Controls: pause, back one line, next line, skip film. Every line also shows as a caption.
// © 2026 Aristotle. All rights reserved.
import { shown } from './data/crpcnotes.js?v=0c5afef8';
import { flyCam, wait, untilResumed } from './engine.js?v=0c5afef8';
import E from './engine.js?v=0c5afef8';
import { say, stop, CAST, sfx } from './audio.js?v=0c5afef8';
import { esc } from './ui.js?v=0c5afef8';

const $ = id => document.getElementById(id);

export function boardHTML(b) {
  if (!b) return '';
  let h = `<div class="bhead">${esc(b.head)}</div>`;
  if (b.rows) h += `<table class="btable">${b.rows.map(r => `<tr><td class="bsec">${esc(r[0])}</td><td class="bold">${esc(r[1])}</td><td>${esc(r[2])}</td></tr>`).join('')}</table>`;
  if (b.list) h += `<ul class="blist">${b.list.map(x => `<li>${x}</li>`).join('')}</ul>`;
  if (b.quote) h += `<blockquote class="bquote">${esc(b.quote)}</blockquote>`;
  if (b.foot) h += `<div class="bfoot">${esc(b.foot)}</div>`;
  return h;
}

// ctx: { usePlace(name) -> scene object with cams, acts: { [key]: fn } }
export function playFilm(film, ctx) {
  document.getElementById('talk').classList.add('hidden');
  const el = $('film'), cap = $('filmCap'), who = $('filmWho'), board = $('filmBoard'), ttl = $('filmTitle'), prog = $('filmProg');
  el.classList.remove('hidden'); ttl.textContent = film.title;
  const flat = [];
  film.shots.forEach((s, si) => s.lines.forEach((l, li) => flat.push({ si, li, l })));
  let i = 0, skip = false, shot = -1, jump = null;
  const showShot = async (si) => {
    if (si === shot) return;
    shot = si;
    const s = film.shots[si];
    const H = ctx.usePlace(s.place || film.place);
    if (s.cam && H.cams && H.cams[s.cam]) flyCam(...H.cams[s.cam], shot === 0 ? 0 : 1.4);
    if (s.act && ctx.acts && ctx.acts[s.act]) ctx.acts[s.act]();
    if (s.board) { board.innerHTML = boardHTML(s.board); board.classList.remove('hidden'); board.scrollTop = 0; }
    else board.classList.add('hidden');
  };
  return new Promise(resolve => {
    const btn = (id, f) => { const b = $(id); b.onclick = (e) => { e.stopPropagation(); sfx.click(); f(); }; };
    btn('filmPause', () => document.dispatchEvent(new CustomEvent('sp:pause')));
    btn('filmBook', () => document.dispatchEvent(new CustomEvent('sp:sections')));
    btn('filmBack', () => { jump = Math.max(0, i - 1); stop(); });
    btn('filmAgain', () => { jump = i; stop(); });
    btn('filmNext', () => { jump = Math.min(flat.length, i + 1); stop(); });
    btn('filmSkip', () => { skip = true; stop(); });
    const finish = () => { stop(); el.classList.add('hidden'); board.classList.add('hidden'); resolve(); };
    (async () => {
      while (i < flat.length && !skip) {
        const { si, l } = flat[i];
        await showShot(si);
        const c = CAST[l.who] || CAST.meera;
        who.textContent = c.name; who.style.color = c.color;
        cap.textContent = shown(l.text);
        prog.style.width = ((i + 1) / flat.length * 100).toFixed(1) + '%';
        const my = i, epoch = E.pauseEpoch;
        const ok = await say(l.text, { who: l.who });
        if (skip) break;
        // a pause holds the line; it is replayed only if it was cut off
        if (E.paused) await untilResumed();
        if (!ok && E.pauseEpoch !== epoch && jump === null) jump = i;
        if (jump !== null) { i = jump; jump = null; if (i < flat.length && flat[i].si !== shot) shot = -1; continue; }
        if (my === i) { await wait(0.35); i++; }
      }
      finish();
    })();
  });
}
