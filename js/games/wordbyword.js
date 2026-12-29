// Word by word: the accused has torn a page of the bare Act. Rebuild the section in its exact words and order.
// Decoy pieces (old CrPC words, overriding words, wrong courts) cost points.
// © 2026 Aristotle. All rights reserved.
import { showPanel, hidePanel, esc, shuffle } from '../ui.js?v=157ae768';
import { sfx } from '../audio.js?v=157ae768';

export function runWordByWord({ kicker = 'Word by word', no, head, chunks, decoys = [], onMistake }) {
  let next = 0, mistakes = 0;
  const tiles = shuffle([...chunks.map((t, i) => ({ t, i })), ...decoys.map(d => ({ t: d.t, why: d.why, decoy: true }))]);
  const p = showPanel('', '', { tall: true });
  const body = p.querySelector('.pbody');
  const draw = (msg = '') => {
    const placed = chunks.slice(0, next).map(c => `<span class="w">${esc(c)}</span>`).join(' ');
    body.innerHTML = `<div class="kicker">${esc(kicker)}</div><h3>${esc(no)} · ${esc(head)}</h3>
      <div class="count">${next} of ${chunks.length} pieces in place · mistakes: ${mistakes}</div>
      <div class="slots">${placed} ${next < chunks.length ? '<span class="gap"></span>' : ''}</div>
      ${msg ? `<div class="why no">${msg}</div>` : ''}
      <div class="tiles">${tiles.filter(x => x.decoy ? !x.gone : x.i >= next).map((x, k) => `<button class="tile" data-k="${tiles.indexOf(x)}">${esc(x.t)}</button>`).join('')}</div>`;
  };
  draw();
  return new Promise(res => {
    body.onclick = (e) => {
      const b = e.target.closest('.tile'); if (!b) return;
      const x = tiles[+b.dataset.k];
      if (!x.decoy && x.i === next) {
        sfx.coin(); next++;
        if (next === chunks.length) {
          sfx.fanfare();
          body.innerHTML = `<div class="kicker">${esc(kicker)}</div><h3>${esc(no)} rebuilt</h3><div class="slots">${chunks.map(c => `<span class="w">${esc(c)}</span>`).join(' ')}</div>
            <div class="why ok"><b>Every word in place.</b> Mistakes: ${mistakes}.</div>`;
          const foot = document.createElement('div'); foot.className = 'pfoot';
          foot.innerHTML = '<button class="btn primary">Continue</button>'; p.appendChild(foot);
          foot.querySelector('button').onclick = () => { sfx.click(); body.onclick = null; hidePanel(); res({ mistakes }); };
          return;
        }
        draw();
      } else {
        sfx.wrong(); mistakes++; onMistake && onMistake();
        const why = x.decoy ? x.why : 'Right words, wrong place. That piece comes later in the section.';
        if (x.decoy) x.gone = true;
        draw(why);
      }
    };
  });
}
