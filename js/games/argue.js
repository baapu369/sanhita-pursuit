// Arguments in court: the Public Prosecutor and the defence counsel each try to sway the judge with their reading of
// a section. Some readings quote the old CrPC, some twist the meaning, and some are right. The player, the police
// officer in the case, first says whether the submission is right, then picks the exact law that settles it.
// © 2026 Aristotle. All rights reserved.
import { flyCam, wait } from '../engine.js';
import { sfx, fx, say, stop } from '../audio.js';
import { choose, reveal } from './choice.js';
import { esc } from '../ui.js';

import { RULINGS } from '../data/rulings.js';
export { RULINGS };
const WHO = { def: { name: 'The defence', key: 'def', cam: 'def' }, pp: { name: 'The Public Prosecutor', key: 'pp', cam: 'pp' } };

// G: game hooks; CH: courtroom; items: [{ who: 'def'|'pp', say, right, verdictWhy, q, options, a, why, tag }]
export async function runArgue({ G, CH, items, judge = 'mag', seconds = 0, part = 'argue', kicker = 'Arguments before the court' }) {
  let correct = 0;
  const flash = document.getElementById('flash');
  const P = CH.people;
  flyCam(...CH.cams.lawyers, 1.2);
  await wait(1.2);
  for (let n = 0; n < items.length; n++) {
    const it = items[n];
    const w = WHO[it.who] || WHO.def;
    const speaker = P[w.key === 'def' ? 'defence' : 'pp'];
    const other = P[w.key === 'def' ? 'pp' : 'defence'];
    flyCam(...CH.cams[w.cam], 1.0);
    speaker.userData.armPose = 'argue';
    G.hud(false);
    await G.talk([{ who: w.key, text: it.say }]);
    G.hud(true);
    speaker.userData.armPose = null;
    flyCam(...CH.cams.lawyers, 0.8);
    const tagLine = it.tag === 'old' ? '<p class="hintline">Listen for old CrPC words.</p>' : '';
    // Step 1: right or wrong?
    const r1 = await choose({ kicker: `${kicker} · ${n + 1} of ${items.length}`, title: `${w.name} submits:`,
      html: `<blockquote class="argq">${esc(it.say)}</blockquote>${tagLine}<p class="hintline">You are the officer in the case. Is this right in law?</p>`,
      options: ['Right. The court should accept it.', 'Wrong. It should be countered.'], seconds });
    const want = it.right ? 0 : 1;
    const ok1 = r1.i === want;
    G.record(part, ok1);
    if (ok1) { sfx.correct(); G.score(100); } else { sfx.wrong(); G.score(-50); G.escape(6); P.kaagaz && (P.kaagaz.userData.mood = 'laugh'); }
    await reveal(r1, want, it.verdictWhy || (it.right ? 'This reading matches the bare Act.' : 'This reading does not match the bare Act.'), { good: 'Well judged', bad: it.right ? 'That submission was actually right' : 'That submission was wrong' });
    P.kaagaz && (P.kaagaz.userData.mood = 'idle');
    // Step 2: the exact law
    const r2 = await choose({ kicker: it.right ? 'Back it up' : 'Counter it', title: it.q || (it.right ? 'Which exact words support it?' : 'How do you counter it?'),
      html: `<blockquote class="argq small">${esc(it.say)}</blockquote>`, options: it.options, seconds, shuffle: true });
    const ok2 = r2.i === it.a;
    G.record(part, ok2);
    if (ok2) {
      correct++; fx.shield(); sfx.correct(); G.score(120);
      (it.right ? speaker : other).userData.mood = 'nod';
    } else {
      fx.hit(); sfx.wrong(); G.score(-50); G.escape(8);
      flash.classList.remove('hidden'); flash.classList.add('on'); setTimeout(() => { flash.classList.remove('on'); flash.classList.add('hidden'); }, 450);
      P.kaagaz && (P.kaagaz.userData.mood = 'laugh');
    }
    flyCam(...CH.cams.bench, 0.8);
    fx.gavel && fx.gavel();
    say(it.right ? RULINGS.accepted : RULINGS.sustained, { who: judge });
    await reveal(r2, it.a, it.why, { good: it.right ? 'Submission accepted' : 'Countered', bad: 'Not the right law' });
    stop();
    speaker.userData.mood = 'idle'; other.userData.mood = 'idle'; P.kaagaz && (P.kaagaz.userData.mood = 'idle');
  }
  return { correct, total: items.length };
}

// The amicus curiae: the judge asks a senior advocate whether, or how, a section applies. The player predicts the
// answer, then hears the amicus. items: [{ ask, options (first is right), say, why, keys }]
export async function runAmicus({ G, CH, items, judge = 'mag', seconds = 0, part = 'amicus' }) {
  const P = CH.people, A = P.amicus;
  let correct = 0;
  for (let n = 0; n < items.length; n++) {
    const it = items[n];
    G.setTopic && G.setTopic(it.keys || [], it.ask);
    flyCam(...CH.cams.bench, 1.0); P.judge && (P.judge.userData.armPose = 'argue');
    G.hud(false); await G.talk([{ who: judge, text: it.ask }]); G.hud(true);
    P.judge && (P.judge.userData.armPose = null);
    flyCam(...CH.cams.amicus, 0.9);
    const r = await choose({ kicker: `The court asks the amicus curiae · ${n + 1} of ${items.length}`, title: 'What will the amicus tell the court?',
      html: `<blockquote class="amq">${esc(it.ask)}</blockquote>`, options: it.options, seconds, shuffle: true });
    const ok = r.i === 0; G.record(part, ok);
    if (ok) { correct++; sfx.correct(); G.score(100); } else { sfx.wrong(); G.score(-40); G.escape(4); }
    A && (A.userData.armPose = 'argue');
    const box = r.el.querySelector('.pbody');
    const note = document.createElement('p'); note.className = 'hintline'; note.textContent = 'The amicus answers the court.'; box.appendChild(note);
    r.el.querySelectorAll('.opt').forEach(b => { b.disabled = true; });
    G.hud(false); await G.talk([{ who: 'amicus', text: it.say }]); G.hud(true);
    A && (A.userData.armPose = null);
    note.remove();
    await reveal(r, 0, it.why, { good: 'You read it the way the amicus did', bad: 'The amicus read it differently' });
  }
  return { correct, total: items.length };
}
