// The start of each level: a short guide to its sections, BNSS with the old CrPC beside it, read aloud by Meera.
// (c) 2026 Aristotle. All rights reserved.
import { INTRO, INTRO_END } from './data/intro.js?v=7d450d68';
import { esc, showPanel, hidePanel, $ } from './ui.js?v=7d450d68';
import { sfx } from './audio.js?v=7d450d68';

export async function runIntro(G, id) {
  const I = INTRO[id]; if (!I) return;
  const rows = I.items.map(([b, c, t], i) => `<li data-i="${i}"><div class="inos"><b>BNSS ${esc(b)}</b><span>${c === 'new' ? 'new, no CrPC twin' : 'CrPC ' + esc(c)}</span></div><p>${esc(t.replace(/^Sections? [^:]+:\s*/, ''))}</p></li>`).join('');
  showPanel(`<div class="kicker">What this level covers</div><h3>The sections ahead</h3><ol class="introlist">${rows}</ol>`,
    '<button class="btn primary" id="introGo">Start the case</button>');
  let go; const clicked = new Promise(res => (go = res));
  $('#introGo').onclick = () => { sfx.click(); go(); };
  const mark = (i) => document.querySelectorAll('.introlist li').forEach(li => li.classList.toggle('on', +li.dataset.i === i));
  G.hud(false);
  const lines = [{ who: 'meera', text: I.lead }, ...I.items.map(it => ({ who: 'meera', text: it[2] })), { who: 'meera', text: INTRO_END }];
  const talking = G.talk(lines, { still: true, onLine: (n) => mark(n - 1) });
  await Promise.race([talking.then(() => clicked), clicked]);
  G.endTalk(); hidePanel(); G.hud(true);
}
