// Boss fight: the villain tries three loopholes; the player blocks each by typing the section that shuts it.
// Reusable: give it a list of tricks ({ trick, q, accept, show, clue, why }) and who speaks them.
// © 2026 Aristotle. All rights reserved.
import { askNumber, revealNumber } from './typein.js?v=afa6d0a5';
import { sfx, fx } from '../audio.js?v=afa6d0a5';
import { esc } from '../ui.js?v=afa6d0a5';
import { TAUNTS, WINS } from '../data/boss.js?v=afa6d0a5';

export async function runBoss({ G, X, tricks, who = 'kaagaz', seconds = 0, part = 'boss' }) {
  const villain = X && X.people && (X.people[who] || X.people.kaagaz);
  let hp = tricks.length, blocked = 0;
  const hearts = () => '<div class="bosshp">' + tricks.map((_, i) => `<span class="${i < hp ? 'on' : ''}">◆</span>`).join('') + ` <small>${hp} loophole${hp === 1 ? '' : 's'} left</small></div>`;
  for (let n = 0; n < tricks.length; n++) {
    const t = tricks[n];
    G.setTopic && (G.setTopic(t.q).length || G.setTopic(t.accept));
    if (villain) { villain.visible = true; villain.userData.armPose = 'argue'; villain.userData.mood = 'laugh'; }
    if (X && X.cams && (X.cams.kaagaz || X.cams.bench)) { /* camera is set by the caller's place */ }
    G.hud(false); await G.talk([{ who, text: t.trick }]); G.hud(true);
    if (villain) villain.userData.mood = 'idle';
    const r = await askNumber({ kicker: `Boss fight · loophole ${n + 1} of ${tricks.length}`, title: 'Block the trick: ' + t.q,
      html: `<div class="bosscard"><b>${who === 'munna' ? 'Munna Stamp' : 'Kaagaz'} tries:</b> ${esc(t.trick)}</div>${hearts()}`, accept: t.accept, clue: t.clue, seconds });
    G.record(part, r.ok); if (G.secResult && t.accept && /^\d/.test(String(t.accept[0]))) G.secResult(t.accept[0], r.ok);
    if (r.ok) { blocked++; hp--; fx.shield && fx.shield(); G.score(r.tries > 1 ? 90 : 150); }
    else { fx.hit && fx.hit(); G.score(-40); G.escape(8); }
    await revealNumber(r, { show: t.show, why: esc(t.why), good: 'Blocked', bad: 'He slipped through' });
    if (n < tricks.length - 1 || !r.ok) { G.hud(false); await G.talk([{ who, text: r.ok ? TAUNTS[n % TAUNTS.length] : WINS[0] }]); G.hud(true); }
  }
  if (villain) villain.userData.armPose = 'cuffed';
  return { blocked, total: tricks.length };
}
