// Episode 1 — The Paper King (Class 1). Walk the city, watch the case films, and stop Kaagaz at every step.
// © 2026 Aristotle. All rights reserved.
import { THREE, setScene, flyCam, wait, removeLabels, disposeScene, tween } from '../engine.js?v=afa6d0a5';
import { say, stop, sayLines, registerClips, preloadClips, setMusic, fx, sfx } from '../audio.js?v=afa6d0a5';
import { buildCity, BOUNDS } from '../world/city.js?v=afa6d0a5';
import { buildCourt } from '../world/court.js?v=afa6d0a5';
import { buildRoad } from '../world/road.js?v=afa6d0a5';
import { makeWalker } from '../walker.js?v=afa6d0a5';
import { runIntro } from '../intro.js?v=afa6d0a5';
import { applyScenes, expand } from '../data/scenes.js?v=afa6d0a5';
import { playFilm } from '../film.js?v=afa6d0a5';
import { choose, reveal } from '../games/choice.js?v=afa6d0a5';
import { runSort } from '../games/sort.js?v=afa6d0a5';
import { runDuel } from '../games/duel.js?v=afa6d0a5';
import { runChase } from '../games/chase.js?v=afa6d0a5';
import { runWordByWord } from '../games/wordbyword.js?v=afa6d0a5';
import { stepToward } from '../world/people.js?v=afa6d0a5';
import { EP, FILMS, L, CARDS, BALANCE, DUEL, GATES, DIARY, WBW, PARTS, CLASSES, ARGUE } from './script.js?v=afa6d0a5';
import { buildClassroom } from '../world/classroom.js?v=afa6d0a5';
import { runArgue, runAmicus } from '../games/argue.js?v=afa6d0a5';
import { runDrill } from '../games/drill.js?v=afa6d0a5';
import { AMICUS } from '../data/amicus.js?v=afa6d0a5';
import { runBoss } from '../games/boss.js?v=afa6d0a5';
import { BOSS } from '../data/boss.js?v=afa6d0a5';
import { classBreak } from '../epkit.js?v=afa6d0a5';
import { CLIPS } from '../data/voice-ep1.js?v=afa6d0a5';

applyScenes('ep1', { FILMS });
export { EP, FILMS, DIARY, CLIPS, PARTS };

// The places and film actions, shared by the episode and the film library
export function stage() {
  const H = buildCity();
  const S = { H, CM: null, CH: null, R: null, CL: null, cur: null };
  const P = H.people;
  const places = {
    city: () => H, bank: () => H, square: () => H, street: () => H,
    magCourt: () => (S.CM ||= buildCourt('mag')),
    hcHall: () => (S.CH ||= buildCourt('hc')),
    chase: () => (S.R ||= buildRoad(GATES.length)),
    class: () => (S.CL ||= buildClassroom()),
  };
  S.places = places;
  S.usePlace = (name) => { const X = (places[name] || places.city)(); if (X !== S.cur) { setScene(X); S.cur = X; } return X; };
  S.acts = {
    kaagazStrut: () => { P.kaagaz.visible = true; P.kaagaz.position.set(-6.8, 0, 22.5); P.kaagaz.userData.armPose = 'argue'; },
    fdPile: () => { H.fdPile.visible = true; P.kaagaz.userData.armPose = null; },
    kaagazLaugh: () => { P.kaagaz.userData.mood = 'laugh'; },
    cardsGlow: () => {},
    crowdChant: () => { H.crowdChant = true; fx.crowd(3); },
    arrest: () => {
      const X = places.chase();
      X.kaagazMan.visible = true; X.meeraMan.visible = true;
      X.kaagazMan.position.set(X.kaagaz.position.x + 1.6, 0, X.kaagaz.position.z + 1); X.kaagazMan.rotation.y = 0; X.kaagazMan.userData.armPose = 'cuffed';
      X.meeraMan.position.set(X.kaagaz.position.x + 2.6, 0, X.kaagaz.position.z + 2); X.meeraMan.rotation.y = -2.2; X.meeraMan.userData.armPose = 'point';
      fx.siren(3);
    },
  };
  S.dispose = () => { for (const X of [H, S.CM, S.CH, S.R, S.CL]) if (X) { removeLabels(X); disposeScene(X.scene); } };
  return S;
}

export async function run(G) {
  const xp = (...keys) => keys.flatMap(k => expand('ep1', k, L));
  registerClips(CLIPS);
  preloadClips([L.start.text, ...FILMS.f1.shots.flatMap(s => s.lines.map(l => l.text))].slice(0, 6));
  const ST = stage();
  const H = ST.H, P = H.people, usePlace = ST.usePlace, acts = ST.acts, places = ST.places;
  const W = makeWalker(H, BOUNDS, { start: [0, 0, 31], block: (p) => {
    // keep out of the scale's base
    const dx = p.x, dz = p.z + 12; const d = Math.hypot(dx, dz); if (d < 1.9) { p.x = dx / d * 1.9; p.z = dz / d * 1.9 - 12; }
  } });
  const baseUpdate = H.update; H.update = (dt, t) => { baseUpdate(dt, t); W.tick(dt, t); };
  G.onQuit(() => { W.dispose(); });
  const film = async (key) => { W.enabled = false; G.hud(false); setMusic('calm'); await playFilm(FILMS[key], { usePlace, acts }); G.filmSeen(key); G.hud(true); };
  const toCity = (x, z, ry = Math.PI) => { usePlace('city'); W.place(x, z, ry); W.camNow(); W.enabled = true; setMusic('city'); };
  const line = (l) => { const p = say(l.text, { who: l.who }); G.caption(l, p); return p; };

  // ---------- Part 1: the bank and film 1 ----------
  // each part saves the player's place, so a level left midway resumes at the part it was on
  const AT = Math.min(G.startAt || 0, 7);
  if (AT) { P.kaagaz.visible = false; P.kaagaz.userData.mood = 'idle'; H.fdPile.visible = false; G.toast('Resumed where you left off.'); }
  if (AT <= 0) { G.checkpoint && G.checkpoint(0);
  usePlace('city'); W.camNow(); flyCam([2, 9, 44], [0, 1, 26], 0);
  await runIntro(G, 'ep1');
  await W.camTo(2.2);
  G.objective('Watch case film 1 at the screen by the bank');
  W.enabled = true; setMusic('city');
  line(L.start);
  const r1 = W.addRing('f1', -4.6, 26.4, 'Case film 1', 0x7fd3ff);
  await W.waitRing([r1]); r1.remove(); stop();
  await film('f1');
  P.kaagaz.visible = false; P.kaagaz.userData.mood = 'idle'; H.fdPile.visible = false;
  toCity(-3.6, 25.4);

  }
  // ---------- Part 2: Justice Square, three roads to court ----------
  if (AT <= 1) { G.checkpoint && G.checkpoint(1); if (AT === 1) { toCity(-3.6, 25.4); }
  G.objective('Go to Justice Square, the three glowing arches');
  line(L.goSquare);
  const r2 = W.addRing('sq', 0, 15.6, 'Justice Square', 0x7fd3ff);
  await W.waitRing([r2]); r2.remove(); stop();
  await film('f2');
  toCity(0, 16.5);
  G.objective('Carry each bank file through the right arch');
  const sortRes = await runSort({
    H, W, cards: CARDS, bins: H.arches, area: { x0: -6.5, x1: 6.5, z0: 13, z1: 22 }, seconds: G.mode === 'challenge' ? 100 : 0,
    onResult: (c, ok) => { G.record('arches', ok); if (ok) { G.score(100); G.toast(c.why); } else { G.score(-30); G.escape(6); G.toast('Wrong arch. ' + (c.to === 'fir' ? 'Think: where was the information given?' : c.to === 'complaint' ? 'Think: who received the complaint?' : 'Think: how did the Magistrate learn of it?')); } },
  });
  sortRes.missed.forEach(() => { G.record('arches', false); G.escape(6); });

  }
  // ---------- Part 3: the police station refuses; where to go? ----------
  if (AT <= 2) { G.checkpoint && G.checkpoint(2); if (AT === 2) { toCity(0, 16.5); }
  line(L.sortDone);
  P.desh.position.set(-1.5, 0, 19); W.follow(P.desh, 1.6);
  G.objective('Take Mr Deshmukh to the police station');
  const r3 = W.addRing('ps', 7.6, 17, 'Police station', 0xff6b6b);
  await W.waitRing([r3]); r3.remove(); W.enabled = false; stop();
  flyCam([4, 3.2, 21.5], [9.6, 1.6, 17.4], 1.2);
  P.sho.userData.armPose = 'argue';
  G.hud(false);
  await G.talk(xp('shoRefuse', 'deshAsk', 'meeraThink'));
  P.sho.userData.armPose = null; G.hud(true);
  W.camTo(1); W.enabled = true;
  G.objective('Walk Mr Deshmukh to the right building');
  const rMag = W.addRing('mag', -7.6, -2, "Magistrate's court", 0xffb347);
  const rHC = W.addRing('hc', 0, -24.5, 'High Court', 0xffb347);
  let pick = await W.waitRing([rMag, rHC]);
  if (pick === 'hc') {
    W.enabled = false; rHC.remove(); stop();
    flyCam([0, 5, -16], [0, 6, -34], 1.2);
    G.hud(false); await G.talk([L.wrongHC]); G.hud(true);
    G.record('forum', false); G.score(-50); G.escape(10);
    G.toast('Sakiri Vasu: the Magistrate can order the investigation under s.175(3) BNSS. No need to rush to the High Court.');
    W.camTo(1); W.enabled = true;
    G.objective("Walk Mr Deshmukh to the Magistrate's court");
    await W.waitRing([rMag]);
  } else { G.record('forum', true); G.score(100); }
  rMag.remove(); rHC.remove(); W.enabled = false; stop(); W.unfollow(P.desh);

  // inside the Magistrate's court
  const cm = usePlace('magCourt'); flyCam(...cm.cams.magBench, 0);
  G.hud(false); await G.talk([L.rightMag]); G.hud(true);
  const aff = await choose({ kicker: "Magistrate's court · s.175(3) BNSS", title: 'Is the application supported by an affidavit?', options: [
    'Yes. The affidavit is attached, and the refusal was first sent to the Superintendent of Police under s.173(4).',
    'No affidavit is needed. The SHO\'s refusal is reason enough.',
    'An affidavit is needed only in the High Court.',
  ], shuffle: true });
  const affOk = aff.i === 0;
  G.record('affidavit', affOk); if (affOk) G.score(100); else { G.score(-40); G.escape(8); say(L.affNo.text, { who: 'kaagaz' }); }
  await reveal(aff, 0, 'Under s.175(3) BNSS the Magistrate acts "after considering the application supported by an affidavit made under sub-section (4) of section 173". This is new BNSS wording, beyond the class, but every word matters.');
  await film('f3');

  }
  // ---------- Part 4: the street and the scale ----------
  if (AT <= 3) { G.checkpoint && G.checkpoint(3); if (AT === 3) {  }
  toCity(-7.2, -2, Math.PI / 2);
  line(L.goStreet);
  G.objective('Walk to the giant scale');
  const r4 = W.addRing('scale', 0, -7.4, 'The scale', 0x7fd3ff);
  await W.waitRing([r4]); r4.remove(); stop();
  await film('f4');
  usePlace('city'); W.enabled = false; flyCam(...H.cams.scale, 1);
  G.objective('Keep the scale level');
  setMusic('tense');
  for (let n = 0; n < BALANCE.length; n++) {
    const B = BALANCE[n];
    H.crowdChant = true; fx.crowd(2);
    const res = await choose({ kicker: `Balance ${n + 1} of ${BALANCE.length}`, title: 'Which action keeps the scale level?', html: `<p class="situ">${B.situation}</p>`, options: B.options.map(o => o.t), seconds: G.mode === 'challenge' ? 30 : 0, shuffle: true });
    const eff = res.i >= 0 ? B.options[res.i].effect : 'society';
    H.scale.target = eff === 'society' ? 0.32 : eff === 'accused' ? -0.32 : 0;
    const good = B.options.findIndex(o => o.effect === 'balance');
    const ok = res.i === good;
    if (ok) { sfx.correct(); G.score(100); } else { sfx.wrong(); G.score(-40); G.escape(8); }
    G.record('balance', ok);
    await reveal(res, good, B.why, { good: 'Level', bad: eff === 'society' ? 'The scale tips toward society' : 'The scale tips toward the accused' });
    H.scale.target = 0;
  }
  H.crowdChant = false;

  }
  // ---------- Part 5: the High Court duel ----------
  if (AT <= 4) { G.checkpoint && G.checkpoint(4); if (AT === 4) { toCity(0, -9); }
  W.place(0, -9, Math.PI); W.camNow(); W.enabled = true; setMusic('city');
  line(L.balanceDone);
  G.objective('Follow Kaagaz to the High Court');
  const r5 = W.addRing('hcd', 0, -24.5, 'High Court', 0xffb347);
  await W.waitRing([r5]); r5.remove(); W.enabled = false; stop();
  await film('f5');
  // class break with Vidhi, then counsel argue before the Judge
  await classBreak({ G, X: usePlace('class'), C: CLASSES.inherent, challenge: G.mode === 'challenge', dkey: 'ep1:inherent' });
  const ch = usePlace('hcHall');
  setMusic('court');
  G.objective('Judge each submission, then settle it with the exact law');
  flyCam(...ch.cams.wide, 1); G.hud(false); await G.talk(xp('hcArgue')); G.hud(true);
  await runArgue({ G, CH: ch, items: ARGUE.hc, judge: 'judge', seconds: G.mode === 'challenge' ? 30 : 0, part: 'argue' });
  { G.hud(false); await G.talk(xp('amicusIntro')); G.hud(true);
    await runAmicus({ G, CH: ch, items: AMICUS.ep1, judge: 'judge', seconds: G.mode === 'challenge' ? 35 : 0, part: 'amicus' }); }
  // the torn page: rebuild s.528 word by word
  flyCam(...ch.cams.duel, 1);
  ch.people.kaagaz.userData.armPose = 'argue'; fx.paper();
  G.objective('Rebuild s.528 word by word');
  await G.talk([L.tear, L.rebuild]);
  ch.people.kaagaz.userData.armPose = null;
  const wb = await runWordByWord({ kicker: 'The torn bare Act · word by word', no: WBW.no, head: WBW.head, chunks: WBW.chunks, decoys: WBW.decoys,
    onMistake: () => { G.score(-15); G.escape(2); } });
  G.record('bareact', wb.mistakes === 0); G.score(Math.max(40, 200 - wb.mistakes * 15));
  G.hud(false); await G.talk([L.readFull]); G.hud(true);
  G.objective('Block every argument with the exact law');
  await line(L.duelIntro);
  await runDuel({ CH: ch, items: DUEL, seconds: G.mode === 'challenge' ? 22 : 40, attacker: ch.people.kaagaz, lineWin: L.kaagazWin, lineLose: L.kaagazLose,
    onResult: (it, ok) => { G.record('duel', ok); if (ok) G.score(120); else { G.score(-50); G.escape(10); } } });
  fx.gavel();
  await film('f6');

  }
  // ---------- Part 5b: section drill with Vidhi ----------
  if (AT <= 5) { G.checkpoint && G.checkpoint(5); if (AT === 5) {  }
  { const X = usePlace('class'); flyCam(...X.cams.board, 1); X.setBoard({ head: 'Section drill: the old CrPC numbers', lines: ['1. Name the old CrPC number', '2. Say what the BNSS changed'] });
    setMusic('calm'); G.objective('Section drill: old CrPC numbers and what changed');
    G.hud(false); await G.talk([L.drillIntro]); G.hud(true);
    await runDrill({ G, ep: 'ep1', revise: 0, seconds: G.mode === 'challenge' ? 20 : 0, part: 'drill' }); }
  }
  // ---------- Part 5c: Kaagaz's loopholes ----------
  if (AT <= 6) { G.checkpoint && G.checkpoint(6); if (AT === 6) {  }
  { const X = usePlace('hcHall'); flyCam(...X.cams.kaagaz, 1); setMusic('chase'); G.objective('Boss fight: block every loophole with the right section');
    await runBoss({ G, X, tricks: BOSS.ep1.tricks, who: 'kaagaz', seconds: G.mode === 'challenge' ? 30 : 0 }); }
  }
  // ---------- Part 6: the chase ----------
  if (AT <= 7) { G.checkpoint && G.checkpoint(7); if (AT === 7) {  }
  const rd = usePlace('chase');
  G.objective('Steer into the lane with the right answer');
  setMusic('chase'); fx.siren(2); line(L.chaseGo);
  await runChase({ R: rd, gates: GATES, speed: G.mode === 'challenge' ? 24 : 15,
    onResult: (g, ok) => { G.record('chase', ok); if (ok) G.score(80); else { G.score(-30); G.escape(8); } },
    onLine: (ok) => { if (Math.random() < 0.6) say((ok ? L.chaseGood : L.chaseHit).text, { who: 'meera' }); } });
  await film('f7');

  }
  // ---------- cleanup ----------
  W.dispose(); setMusic('calm');
  return { dispose: ST.dispose };
}
