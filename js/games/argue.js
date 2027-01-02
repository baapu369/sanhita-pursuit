// Arguments in court: the Public Prosecutor and the defence counsel each try to sway the judge with their reading of
// a section. Some readings quote the old CrPC, some twist the meaning, and some are right. The player, the police
// officer in the case, first says whether the submission is right, then picks the exact law that settles it.
// © 2026 Aristotle. All rights reserved.
import { flyCam, wait, gameNow } from '../engine.js?v=0c5afef8';
import { sfx, fx, say, stop } from '../audio.js?v=0c5afef8';
import { choose, reveal } from './choice.js?v=0c5afef8';
import { esc } from '../ui.js?v=0c5afef8';

import { RULINGS, OBJ, BACK, REPLY, OBJECT } from '../data/rulings.js?v=0c5afef8';
import { showPanel, hidePanel, autoGo } from '../ui.js?v=0c5afef8';
import E from '../engine.js?v=0c5afef8';
export { RULINGS, OBJ };
const WHO = { def: { name: 'The defence', key: 'def', cam: 'def' }, pp: { name: 'The Public Prosecutor', key: 'pp', cam: 'pp' } };

// Live objections. Each lawyer speaks; while he speaks (and for a moment after), an OBJECTION button is live. Object
// to a wrong submission and the Public Prosecutor stands up for you; object to a right one, or let a wrong one pass,
// and the judge's patience drops. Then the player settles it with the exact law.
// G: game hooks; CH: courtroom; items: [{ who: 'def'|'pp', say, right, verdictWhy, q, options, a, why, tag }]
function objectionButton() {
  let b = document.getElementById('objBtn');
  if (!b) { b = document.createElement('button'); b.id = 'objBtn'; document.body.appendChild(b); }
  b.innerHTML = 'OBJECTION!<small>tap or press O</small>'; b.classList.remove('hidden'); b.style.display = '';
  const st = { hit: false, cb: null };
  const go = () => { if (st.hit) return; st.hit = true; sfx.click(); st.cb && st.cb(); };
  b.onclick = go;
  const kd = e => { if (e.target && e.target.tagName === 'INPUT') return; if (e.key && e.key.toLowerCase() === 'o') go(); };
  addEventListener('keydown', kd);
  st.hide = () => { b.style.display = 'none'; removeEventListener('keydown', kd); };
  return st;
}
function patienceBar() {
  let el = document.getElementById('patience');
  if (!el) { el = document.createElement('div'); el.id = 'patience'; el.className = 'glass'; document.body.appendChild(el); }
  const P = { n: 5, max: 5 };
  P.draw = () => { el.innerHTML = `The judge's patience <span class="ph">${'★'.repeat(P.n)}<i>${'★'.repeat(P.max - P.n)}</i></span>`; el.style.display = ''; };
  P.hide = () => { el.style.display = 'none'; };
  P.draw();
  return P;
}
function note(html) {
  const p = showPanel(html, '<button class="btn primary" data-act="go">Continue</button>');
  return new Promise(r => { const b = p.querySelector('[data-act=go]'); b.focus({ preventScroll: true }); b.onclick = () => { sfx.click(); hidePanel(); r(); }; autoGo(b, html, { isPaused: () => E.paused }); });
}
export async function runArgue({ G, CH, items, judge = 'mag', seconds = 0, part = 'argue', kicker = 'Arguments before the court' }) {
  let correct = 0, objCount = 0;
  const flash = document.getElementById('flash');
  const P = CH.people;
  const pat = patienceBar();
  flyCam(...CH.cams.lawyers, 1.2);
  await wait(1.2);
  G.toast('Live arguments: press OBJECTION the moment a lawyer misreads a section.');
  for (let n = 0; n < items.length; n++) {
    const it = items[n];
    const w = WHO[it.who] || WHO.def;
    const speaker = P[w.key === 'def' ? 'defence' : 'pp'];
    const other = P[w.key === 'def' ? 'pp' : 'defence'];
    flyCam(...CH.cams[w.cam], 1.0);
    speaker.userData.armPose = 'argue';
    G.setTopic && G.setTopic(it.say);
    const ob = objectionButton();
    ob.cb = () => { const nb = document.getElementById('talkNext'); if (nb) nb.click(); };
    G.hud(false);
    await G.talk([{ who: w.key, text: it.say }]);
    // a short grace window after the last word
    const t0 = gameNow(), grace = seconds ? 1500 : 2500;
    while (!ob.hit && gameNow() - t0 < grace) await wait(0.1);
    ob.hide();
    speaker.userData.armPose = null;
    const objected = ob.hit;
    let ok1;
    if (objected) {
      fx.gavel && fx.gavel();
      // the other side objects, the maker of the submission argues back, and the objector answers before the ruling
      const objector = w.key === 'def' ? 'pp' : 'def';
      const pool = BACK[it.tag] || BACK[it.right ? 'correct' : 'meaning'];
      const back = it.back || pool[(n + objCount) % pool.length];
      const reply = it.reply || REPLY[(n + objCount) % REPLY.length];
      objCount++;
      flyCam(...CH.cams[objector], 0.6); P[objector === 'def' ? 'defence' : 'pp'].userData.armPose = 'argue';
      await G.talk([{ who: objector, text: OBJECT[w.key] }]);
      P[objector === 'def' ? 'defence' : 'pp'].userData.armPose = null;
      flyCam(...CH.cams[w.cam], 0.6); speaker.userData.armPose = 'argue';
      await G.talk([{ who: w.key, text: back }]);
      speaker.userData.armPose = null;
      flyCam(...CH.cams[objector], 0.6);
      await G.talk([{ who: objector, text: reply }]);
      flyCam(...CH.cams.bench, 0.6);
      await G.talk([{ who: judge, text: it.right ? OBJ.overruled : RULINGS.sustained }]);
      ok1 = !it.right;
    } else {
      ok1 = !!it.right;
      if (!it.right) { flyCam(...CH.cams.bench, 0.6); await G.talk([{ who: judge, text: RULINGS.accepted }]); }
    }
    G.hud(true);
    G.record(part, ok1);
    if (ok1) { sfx.correct(); G.score(objected ? 120 : 60); }
    else {
      sfx.wrong(); G.score(-50); G.escape(6); P.kaagaz && (P.kaagaz.userData.mood = 'laugh');
      pat.n--; pat.draw();
      if (pat.n <= 0) { flyCam(...CH.cams.bench, 0.5); G.hud(false); await G.talk([{ who: judge, text: OBJ.patience }]); G.hud(true); G.escape(10); G.score(-60); pat.n = 3; pat.draw(); }
    }
    const head = objected ? (it.right ? 'Overruled: that submission was right.' : 'Sustained: well caught.') : (it.right ? 'Rightly let it stand.' : 'You let a wrong submission pass.');
    await note(`<div class="kicker">${esc(kicker)} · ${n + 1} of ${items.length}</div><h3>${esc(head)}</h3><blockquote class="argq small">${esc(it.say)}</blockquote><div class="why ${ok1 ? 'ok' : 'no'}">${it.verdictWhy || (it.right ? 'This reading matches the bare Act.' : 'This reading does not match the bare Act.')}</div>`);
    P.kaagaz && (P.kaagaz.userData.mood = 'idle');
    // Step 2: the exact law
    const r2 = await choose({ kicker: it.right ? 'Back it up' : 'Correct the record', title: it.q || (it.right ? 'Which exact words support it?' : 'How do you counter it?'),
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
    await reveal(r2, it.a, it.why, { good: it.right ? 'Submission backed up' : 'Record corrected', bad: 'Not the right law' });
    stop();
    speaker.userData.mood = 'idle'; other.userData.mood = 'idle'; P.kaagaz && (P.kaagaz.userData.mood = 'idle');
  }
  pat.hide();
  return { correct, total: items.length };
}

// The amicus curiae: the judge asks a senior advocate whether, or how, a section applies. The player predicts the
// answer, then hears the amicus. items: [{ ask, options (first is right), say, why, keys }]
export async function runAmicus({ G, CH, items, judge = 'mag', seconds = 0, part = 'amicus' }) {
  const P = CH.people, A = P.amicus;
  let correct = 0;
  for (let n = 0; n < items.length; n++) {
    const it = items[n];
    G.setTopic && (G.setTopic(it.ask).length || G.setTopic(it.keys || []));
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
