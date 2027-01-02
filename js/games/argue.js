// Arguments in court: the Public Prosecutor and the defence counsel each try to sway the judge with their reading of
// a section. Some readings quote the old CrPC, some twist the meaning, and some are right. The player, the police
// officer in the case, first says whether the submission is right, then picks the exact law that settles it.
// © 2026 Aristotle. All rights reserved.
import { flyCam, wait, gameNow } from '../engine.js?v=afa6d0a5';
import { sfx, fx, say, stop } from '../audio.js?v=afa6d0a5';
import { choose, reveal } from './choice.js?v=afa6d0a5';
import { esc } from '../ui.js?v=afa6d0a5';

import { RULINGS, OBJ, BACK, OPEN, SUSTAIN, OVERRULE, WRONG_GROUND, STEP_IN, ACCEPT, FIXED, FIX_END, NOT_FIXED, NOT_FIX_END } from '../data/rulings.js?v=afa6d0a5';
import { showPanel, hidePanel, autoGo } from '../ui.js?v=afa6d0a5';
import E from '../engine.js?v=afa6d0a5';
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
// Lines used once each before any comes round again, across the whole session.
const used = new Set();
function fresh(pool, seed, fill = {}) {
  const ok = pool.filter(x => !/\{sec\}/.test(x) || fill.sec);
  const free = ok.filter(x => !used.has(x));
  const list = free.length ? free : ok;
  const x = list[Math.abs(seed) % list.length]; used.add(x);
  return x.replace(/\{(\w+)\}/g, (_, k) => fill[k] || '');
}
// the provision a ground relies on, as it would be spoken: "section 193(9)"
function secIn(t) {
  const m = String(t).match(/\b(?:s|ss|section)\.?\s?(\d+[A-Z]?(?:\(\d+\))*(?:\([a-z]\))?)/i) || String(t).match(/\b(?:section|s)\s(\d+[A-Z]?(?:\(\d+\))*)/i);
  return m ? 'section ' + m[1] : '';
}
// what the judge can say from a submission's own explanation: no talk of the class, two sentences at most
function reason(t, max = 2) {
  const plain = String(t || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  const sents = plain.match(/[^.!?]+[.!?]+["”']?|[^.!?]+$/g) || [];
  const keep = sents.map(x => x.trim()).filter(x => x && !/\b(class|teacher|lecture)\b/i.test(x));
  return keep.slice(0, max).join(' ');
}
const cap1 = (t) => (/^(s|ss)\.\s?\d/.test(String(t)) ? String(t) : String(t).replace(/^./, c => c.toUpperCase())).replace(/[.;:]?$/, '.');
// a judge's reason: the submission's own explanation, or the right law when that explanation is too short to stand
const why2 = (it, right) => { const r = reason(it.why); return r.length < 70 ? `${cap1(right)} ${r}`.trim() : r; };
const vw = (it) => { const r = reason(it.verdictWhy, 1); return r.length > 14 ? r : ''; };

export async function runArgue({ G, CH, items, judge = 'mag', seconds = 0, part = 'argue', kicker = 'Arguments before the court' }) {
  let correct = 0;
  const flash = document.getElementById('flash');
  const P = CH.people;
  const pat = patienceBar();
  const seed = Math.floor(Math.random() * 97);
  flyCam(...CH.cams.lawyers, 1.2);
  await wait(1.2);
  G.toast('Live arguments: press OBJECTION the moment a lawyer misreads a section. Then give the exact ground.');
  const speak = async (who, text) => {
    const person = P[who === 'def' ? 'defence' : who === 'pp' ? 'pp' : 'judge'];
    flyCam(...CH.cams[who === 'def' || who === 'pp' ? who : 'bench'], 0.6);
    if (person && who !== judge) person.userData.armPose = 'argue';
    G.hud(false); await G.talk([{ who, text }]); G.hud(true);
    if (person && who !== judge) person.userData.armPose = null;
  };
  const lose = () => {
    sfx.wrong(); G.score(-50); G.escape(6); P.kaagaz && (P.kaagaz.userData.mood = 'laugh');
    fx.hit && fx.hit();
    flash.classList.remove('hidden'); flash.classList.add('on'); setTimeout(() => { flash.classList.remove('on'); flash.classList.add('hidden'); }, 450);
    pat.n--; pat.draw();
  };
  for (let n = 0; n < items.length; n++) {
    const it = items[n];
    const w = WHO[it.who] || WHO.def;
    const speaker = P[w.key === 'def' ? 'defence' : 'pp'];
    const objector = w.key === 'def' ? 'pp' : 'def';
    const them = w.key === 'def' ? 'my learned friend for the defence' : 'my learned friend for the prosecution';
    const right = it.options[it.a];
    const sec = secIn(right) || secIn(it.say);
    flyCam(...CH.cams[w.cam], 1.0);
    speaker.userData.armPose = 'argue';
    G.setTopic && G.setTopic(it.say);
    const ob = objectionButton();
    ob.cb = () => { const nb = document.getElementById('talkNext'); if (nb) nb.click(); };
    G.hud(false);
    await G.talk([{ who: w.key, text: it.say }]);
    const t0 = gameNow(), grace = seconds ? 1500 : 2500;
    while (!ob.hit && gameNow() - t0 < grace) await wait(0.1);
    ob.hide(); G.hud(true);
    speaker.userData.armPose = null;
    const objected = ob.hit;
    G.record(part, objected === !it.right);
    let res, ok;
    if (objected) {
      fx.gavel && fx.gavel();
      await speak(objector, fresh(OPEN, seed + n, { them, Them: them.replace(/^m/, 'M') }));
      // the player gives the exact ground; the other side puts it to the court
      res = await choose({ kicker: `Your objection · ${n + 1} of ${items.length}`, title: 'On what ground? Pick the exact law.',
        html: `<blockquote class="argq small">${esc(it.say)}</blockquote>`, options: it.options, seconds, shuffle: true });
      res.el.querySelectorAll('.opt').forEach(b => { b.disabled = true; });
      const pick = it.options[res.i] || '';
      if (res.i >= 0) await speak(objector, `My Lord, the ground is this. ${cap1(pick)}`);
      // the lawyer objected to answers back, in words that fit this submission
      await speak(w.key, fresh(BACK[it.tag] || BACK[it.right ? 'correct' : 'meaning'], seed * 7 + n, { sec }));
      fx.gavel && fx.gavel();
      let ruling;
      if (it.right) {
        ok = false;
        ruling = `${fresh(OVERRULE, seed + n)} ${vw(it) || 'The submission is correct in law.'} ${res.i === it.a ? 'The very words you cite support the submission, Inspector, not your objection.' : `The law is this: ${cap1(right)}`}`;
      } else if (res.i === it.a) {
        ok = true;
        ruling = `${fresh(SUSTAIN, seed + n)} ${vw(it)} ${why2(it, right)}`;
      } else {
        ok = false;
        ruling = `${fresh(WRONG_GROUND, seed + n)} ${res.i < 0 ? 'You gave none in time.' : 'What you cite is not the law.'} The correct position: ${cap1(right)}`;
      }
      await speak(judge, ruling.replace(/\s+/g, ' ').trim());
    } else {
      if (!it.right) {
        // nobody objected: the judge asks the Inspector to set the record straight
        await speak(judge, fresh(STEP_IN, seed + n));
        res = await choose({ kicker: `Correct the record · ${n + 1} of ${items.length}`, title: it.q || 'What is the correct law?',
          html: `<blockquote class="argq small">${esc(it.say)}</blockquote>`, options: it.options, seconds, shuffle: true });
        res.el.querySelectorAll('.opt').forEach(b => { b.disabled = true; });
        ok = res.i === it.a;
        await speak(judge, ok ? `${fresh(FIXED, seed + n)} ${why2(it, right)} ${fresh(FIX_END, seed + n)}` : `${fresh(NOT_FIXED, seed + n)} ${cap1(right)} ${fresh(NOT_FIX_END, seed + n)}`);
      } else {
        res = await choose({ kicker: `Back it up · ${n + 1} of ${items.length}`, title: it.q || 'You let it stand. Which exact words support it?',
          html: `<blockquote class="argq small">${esc(it.say)}</blockquote>`, options: it.options, seconds, shuffle: true });
        res.el.querySelectorAll('.opt').forEach(b => { b.disabled = true; });
        ok = res.i === it.a;
        await speak(judge, ok ? `${fresh(ACCEPT, seed + n)} ${vw(it)}`.trim() : `The submission is right, Inspector, but not for that reason. ${cap1(right)}`);
      }
    }
    G.record(part, ok);
    if (ok) { correct++; sfx.correct(); fx.shield && fx.shield(); G.score(objected ? 200 : 120); (it.right ? speaker : P[objector === 'def' ? 'defence' : 'pp']).userData.mood = 'nod'; }
    else {
      lose();
      if (pat.n <= 0) { G.hud(false); await speak(judge, OBJ.patience); G.escape(10); G.score(-60); pat.n = 3; pat.draw(); }
    }
    const head = objected ? (it.right ? 'Overruled: that submission was right' : ok ? 'Sustained on the right ground' : 'Sustained, but on the court\'s ground, not yours') : (it.right ? (ok ? 'Rightly let it stand' : 'It stood, but not for that reason') : (ok ? 'You should have objected' : 'A wrong submission nearly passed'));
    await reveal(res, it.a, `${it.verdictWhy ? esc(it.verdictWhy) + ' ' : ''}${it.why}`, { good: head, bad: head });
    stop();
    speaker.userData.mood = 'idle'; P.defence && (P.defence.userData.mood = 'idle'); P.pp && (P.pp.userData.mood = 'idle'); P.kaagaz && (P.kaagaz.userData.mood = 'idle');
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
