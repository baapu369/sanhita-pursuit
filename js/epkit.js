// The episode kit: plays an episode written as a list of beats (walk, film, class break, arguments, quiz,
// word by word, sorting, chase). Episodes 2 onwards are written this way, so a new class only needs a script.
// © 2026 Aristotle. All rights reserved.
import { setScene, flyCam, wait, removeLabels, disposeScene, textPlane } from './engine.js?v=afa6d0a5';
import { say, stop, registerClips, preloadClips, setMusic, fx, sfx } from './audio.js?v=afa6d0a5';
import { buildCity, BOUNDS } from './world/city.js?v=afa6d0a5';
import { buildCourt } from './world/court.js?v=afa6d0a5';
import { buildRoad } from './world/road.js?v=afa6d0a5';
import { buildClassroom } from './world/classroom.js?v=afa6d0a5';
import { makePerson } from './world/people.js?v=afa6d0a5';
import { makeWalker } from './walker.js?v=afa6d0a5';
import { playFilm } from './film.js?v=afa6d0a5';
import { choose, reveal } from './games/choice.js?v=afa6d0a5';
import { runSort } from './games/sort.js?v=afa6d0a5';
import { runChase } from './games/chase.js?v=afa6d0a5';
import { runWordByWord } from './games/wordbyword.js?v=afa6d0a5';
import { runArgue, runAmicus } from './games/argue.js?v=afa6d0a5';
import { runDrill } from './games/drill.js?v=afa6d0a5';
import { AMICUS } from './data/amicus.js?v=afa6d0a5';
import { runDeadline } from './games/deadline.js?v=afa6d0a5';
import { runRaid, runRaidReview } from './games/raid.js?v=afa6d0a5';
import { runBoss } from './games/boss.js?v=afa6d0a5';
import { BOSS } from './data/boss.js?v=afa6d0a5';
import { RAID, RAID_REVIEW } from './data/raid.js?v=afa6d0a5';
import { DIAGRAMS } from './data/diagrams.js?v=afa6d0a5';
import { showDiagram, hideDiagram } from './diagram.js?v=afa6d0a5';
import { runIntro } from './intro.js?v=afa6d0a5';
import { applyScenes, expand } from './data/scenes.js?v=afa6d0a5';
import { buildDen } from './world/den.js?v=afa6d0a5';
import { esc, showPanel, hidePanel } from './ui.js?v=afa6d0a5';

const COURTS = { magCourt: 'mag', hcHall: 'hc', sessions: 'sessions', cjm: 'cjm' };
export const JUDGE_OF = { magCourt: 'mag', hcHall: 'judge', sessions: 'sj', cjm: 'cjm' };

export function makeStage(S) {
  return function stage() {
    const H = buildCity();
    const ST = { H, cur: null, built: {} };
    const P = H.people;
    if (!P.munna) { const m = makePerson('civilian', { shirt: 0x6a3d9a }); m.visible = false; H.scene.add(m); P.munna = m; }
    if (!P.asha) { const a = makePerson('manager'); a.visible = false; H.scene.add(a); P.asha = a; }
    const places = { city: () => H };
    for (const k of Object.keys(COURTS)) places[k] = () => (ST.built[k] ||= buildCourt(COURTS[k]));
    places.class = () => (ST.built.class ||= buildClassroom());
    places.chase = () => (ST.built.chase ||= buildRoad((S.GATES || []).length || 6));
    places.deadline = () => (ST.built.deadline ||= buildRoad((S.DEADLINE && S.DEADLINE.gates.length) || 4, { plaza: "MAGISTRATE'S COURT", traffic: true, rain: true }));
    places.den = () => (ST.built.den ||= buildDen());
    ST.places = places;
    ST.usePlace = (name) => { const X = (places[name] || places.city)(); if (X !== ST.cur) { setScene(X); ST.cur = X; } return X; };
    const base = {
      kaagazStrut: () => { P.kaagaz.visible = true; P.kaagaz.position.set(-6.8, 0, 22.5); P.kaagaz.userData.armPose = 'argue'; },
      kaagazLaugh: () => { P.kaagaz.userData.mood = 'laugh'; },
      munnaAtStation: () => { P.munna.visible = true; P.munna.position.set(8.4, 0, 19.6); P.munna.rotation.y = -Math.PI / 2; P.munna.userData.armPose = 'cuffed'; },
      munnaLurk: () => { P.munna.visible = true; P.munna.position.set(6.2, 0, 20.6); P.munna.rotation.y = -2.2; P.munna.userData.armPose = 'argue'; P.munna.userData.mood = 'laugh'; },
      kaagazAtStation: () => { P.kaagaz.visible = true; P.kaagaz.position.set(8.4, 0, 19.6); P.kaagaz.rotation.y = -Math.PI / 2; P.kaagaz.userData.armPose = 'cuffed'; },
      ashaAtStation: () => { P.asha.visible = true; P.asha.position.set(7.2, 0, 18.4); P.asha.rotation.y = -Math.PI / 2; },
      kaagazHide: () => { P.kaagaz.visible = false; P.kaagaz.userData.mood = 'idle'; P.kaagaz.userData.armPose = null; },
      fdPile: () => { H.fdPile.visible = true; },
      crowdChant: () => { H.crowdChant = true; fx.crowd(3); },
      siren: () => fx.siren(3),
      dockArgue: () => { const C = ST.cur; if (C && C.people && C.people.kaagaz) C.people.kaagaz.userData.armPose = 'argue'; },
      dockCuffed: () => { const C = ST.cur; if (C && C.people && C.people.kaagaz) C.people.kaagaz.userData.armPose = 'cuffed'; },
      robotPoint: () => { const C = places.class(); C.people.vidhi.userData.armPose = 'point'; },
      arrest: () => {
        const X = places.chase();
        X.kaagazMan.visible = true; X.meeraMan.visible = true;
        X.kaagazMan.position.set(X.kaagaz.position.x + 1.6, 0, X.kaagaz.position.z + 1); X.kaagazMan.rotation.y = 0; X.kaagazMan.userData.armPose = 'cuffed';
        X.meeraMan.position.set(X.kaagaz.position.x + 2.6, 0, X.kaagaz.position.z + 2); X.meeraMan.rotation.y = -2.2; X.meeraMan.userData.armPose = 'point';
        fx.siren(3);
      },
    };
    ST.acts = new Proxy(base, { get: (o, k) => (S.ACTS && S.ACTS[k] ? () => S.ACTS[k](ST) : o[k]) });
    ST.dispose = () => { for (const X of [H, ...Object.values(ST.built)]) if (X) { removeLabels(X); disposeScene(X.scene); } };
    return ST;
  };
}

export function makeRun(S, CLIPS) {
  const stage = makeStage(S);
  return async function run(G) {
    registerClips(CLIPS || {});
    const firstFilm = S.FILMS[Object.keys(S.FILMS)[0]];
    preloadClips(firstFilm ? firstFilm.shots.flatMap(s => s.lines.map(l => l.text)).slice(0, 6) : []);
    const ST = stage();
    const H = ST.H, usePlace = ST.usePlace, acts = ST.acts, places = ST.places;
    const W = makeWalker(H, BOUNDS, { start: S.START || [0, 0, 31], block: (p) => {
      const dx = p.x, dz = p.z + 12; const d = Math.hypot(dx, dz); if (d < 1.9) { p.x = dx / d * 1.9; p.z = dz / d * 1.9 - 12; }
    } });
    const baseUpdate = H.update; H.update = (dt, t) => { baseUpdate(dt, t); W.tick(dt, t); };
    globalThis.__ep = { W, H, ST, S };
    G.onQuit(() => { W.dispose(); });
    const L = S.L || {};
    const lineOf = (x) => (typeof x === 'string' ? L[x] : x);
    const linesOf = (arr) => arr.flatMap(x => (typeof x === 'string' ? expand(S.EP.id, x, L) : [x]));
    const film = async (key) => { W.enabled = false; G.hud(false); setMusic('calm'); await playFilm(S.FILMS[key], { usePlace, acts }); G.filmSeen(key); G.hud(true); };
    const challenge = G.mode === 'challenge';
    let inCity = false;

    const beats = {
      async intro(b) { usePlace('city'); W.place(...(b.at || [0, 31, Math.PI])); W.camNow(); flyCam(...(b.from || [[2, 9, 44], [0, 1, 26]]), 0); await W.camTo(2.2); inCity = true; },
      async walk(b) {
        if (!inCity || ST.cur !== H) { usePlace('city'); W.place(...(b.at || [0, 20, Math.PI])); W.camNow(); }
        inCity = true; W.enabled = true; setMusic('city');
        G.objective(b.obj);
        if (b.line) { const ex = expand(S.EP.id, b.line, L); if (ex.length > 1) { W.enabled = false; G.hud(false); await G.talk(ex); G.hud(true); W.enabled = true; } else { const l = lineOf(b.line); G.caption(l, say(l.text, { who: l.who })); } }
        if (b.follow && H.people[b.follow]) { const p = H.people[b.follow]; p.visible = true; if (b.followAt) p.position.set(b.followAt[0], 0, b.followAt[1]); W.follow(p, 1.6); }
        const [x, z, label, col] = b.ring;
        const r = W.addRing('r', x, z, label, col || 0x7fd3ff);
        await W.waitRing([r]); r.remove(); W.enabled = false; stop();
        if (b.follow && H.people[b.follow]) W.unfollow(H.people[b.follow]);
      },
      async film(b) { await film(b.key); inCity = false; },
      async talk(b) {
        if (b.place) { const X = usePlace(b.place); if (b.cam && X.cams[b.cam]) flyCam(...X.cams[b.cam], b.fly ?? 1); inCity = b.place === 'city' && inCity; }
        if (b.act) acts[b.act] && acts[b.act]();
        G.hud(false); await G.talk(linesOf(b.lines)); G.hud(true);
      },
      async act(b) { acts[b.name] && acts[b.name](); if (b.wait) await wait(b.wait); },
      async class(b) {
        W.enabled = false; inCity = false;
        const C0 = S.CLASSES[b.key]; G.setTopic && G.setTopic(C0.steps.filter(x => x.book).map(x => x.book), C0.title);
        await classBreak({ G, X: usePlace('class'), C: C0, challenge, dkey: S.EP.id + ':' + b.key });
      },
      async quiz(b) {
        const items = S.QUIZ[b.key];
        if (b.place) { const X = usePlace(b.place); if (b.cam && X.cams[b.cam]) flyCam(...X.cams[b.cam], 1); inCity = false; }
        if (b.obj) G.objective(b.obj);
        if (b.music) setMusic(b.music);
        for (let n = 0; n < items.length; n++) {
          const q = items[n];
          const res = await choose({ kicker: (b.kicker || 'Your call') + ` · ${n + 1} of ${items.length}` + (q.from ? ` · taught in Level ${String(q.from).replace('ep', '')}` : ''), title: q.q, html: q.situ ? `<p class="situ">${esc(q.situ)}</p>` : '', options: q.options, seconds: challenge ? 30 : 0, shuffle: true });
          const ok = res.i === q.a; G.record(b.part || 'quiz', ok);
          if (ok) { sfx.correct(); G.score(100); } else { sfx.wrong(); G.score(-40); G.escape(6); }
          await reveal(res, q.a, q.why);
        }
      },
      // Case memory: a section taught in an earlier level comes back in the story, and the player recalls it
      async recall(b) {
        const items = (S.RECALL || {})[b.key] || []; if (!items.length) return;
        if (b.place) { const X = usePlace(b.place); if (b.cam && X.cams[b.cam]) flyCam(...X.cams[b.cam], 1); inCity = false; }
        W.enabled = false; G.objective(b.obj || 'Case memory: an old section comes back');
        for (let n = 0; n < items.length; n++) {
          const q = items[n];
          if (q.lines) { G.hud(false); await G.talk(linesOf(q.lines)); G.hud(true); }
          const lv = String(q.from || '').replace('ep', '');
          const res = await choose({ kicker: `Case memory · taught in Level ${lv}`, title: q.q, html: q.situ ? `<p class="situ">${esc(q.situ)}</p>` : '', options: q.options, seconds: challenge ? 30 : 0, shuffle: true });
          const ok = res.i === (q.a || 0); G.record(b.part || 'recall', ok);
          if (ok) { sfx.correct(); G.score(100); } else { sfx.wrong(); G.score(-40); G.escape(5); }
          if (q.keys && G.secResult) q.keys.forEach(k => G.secResult(k, ok));
          await reveal(res, q.a || 0, q.why + (lv ? ` <span class="muted small">(Level ${esc(lv)})</span>` : ''));
        }
      },
      async argue(b) {
        const X = usePlace(b.place || 'magCourt'); inCity = false; W.enabled = false;
        setMusic('court'); if (b.obj) G.objective(b.obj); else G.objective('Judge each submission, then settle it with the exact law');
        if (b.intro) { flyCam(...X.cams.wide, 1); G.hud(false); await G.talk(linesOf(b.intro)); G.hud(true); }
        await runArgue({ G, CH: X, items: S.ARGUE[b.key], judge: JUDGE_OF[b.place || 'magCourt'], seconds: challenge ? 30 : 0, part: b.part || 'argue' });
      },
      async amicus(b) {
        const X = usePlace(b.place || 'magCourt'); inCity = false; W.enabled = false;
        setMusic('court'); G.objective('The court asks the amicus curiae: predict what he will say');
        if (b.intro) { flyCam(...X.cams.wide, 1); G.hud(false); await G.talk(linesOf(b.intro)); G.hud(true); }
        const items = (AMICUS[S.EP.id] || []).slice(b.from || 0, b.to || 99);
        await runAmicus({ G, CH: X, items, judge: JUDGE_OF[b.place || 'magCourt'], seconds: challenge ? 35 : 0, part: b.part || 'amicus' });
      },
      async drill(b) {
        if (b.place) { const X = usePlace(b.place); if (b.cam && X.cams[b.cam]) flyCam(...X.cams[b.cam], 1); inCity = false; X.setBoard && X.setBoard({ head: 'Section drill: the old CrPC numbers', lines: ['1. Name the old CrPC number', '2. Say what the BNSS changed', '3. Earlier levels come back for revision'] }); }
        W.enabled = false; setMusic('calm'); G.objective('Section drill: old CrPC numbers and what changed');
        if (b.intro) { G.hud(false); await G.talk(linesOf(b.intro)); G.hud(true); }
        await runDrill({ G, ep: S.EP.id, revise: b.revise ?? 3, seconds: challenge ? 20 : 0, part: b.part || 'drill' });
      },
      async deadline(b) {
        const D = S.DEADLINE; const rd = usePlace('deadline'); inCity = false; W.enabled = false;
        setMusic('chase'); fx.siren(2); G.objective('Produce him before a Magistrate within 24 hours');
        if (D.intro) { flyCam(...rd.cams.chaseStart, 0.8); G.hud(false); await G.talk(linesOf(D.intro)); G.hud(true); }
        G.setTopic(['58'], 'twenty-four hours s.58');
        const res = await runDeadline({ R: rd, gates: D.gates, start: D.start, hoursLeft: D.hours || 24, speed: challenge ? 20 : 17, hourPerSec: challenge ? 0.36 : 0.3,
          onResult: (g, ok) => { G.record('deadline', ok); G.score(ok ? 60 : -30); } });
        G.record('deadline', res.inTime);
        if (res.inTime) { G.score(200 + Math.round(res.hoursLeft * 10)); G.toast(`Produced before the Magistrate with ${Math.floor(res.hoursLeft)} hours to spare.`); }
        else { G.escape(15); G.score(-150); }
        G.hud(false); await G.talk(linesOf((res.inTime ? D.win : D.lose))); G.hud(true);
      },
      async raid(b) {
        const X = usePlace('den'); inCity = false; W.enabled = false; setMusic('city');
        await runRaid({ G, X, R: { ...RAID[S.EP.id], id: S.EP.id } });
      },
      async raidReview(b) {
        const X = usePlace(b.place || 'sessions'); inCity = false; W.enabled = false; setMusic('court');
        G.objective('The defence attacks your search from Level ' + b.from.replace('ep', ''));
        await runRaidReview({ G, X, RV: RAID_REVIEW, flags: G.flags && G.flags.get('raid:' + b.from), judge: JUDGE_OF[b.place || 'sessions'] });
      },
      async boss(b) {
        const B = BOSS[S.EP.id]; if (!B) return;
        const X = usePlace(B.place); inCity = B.place === 'city' && inCity; W.enabled = false;
        if (B.act) acts[B.act] && acts[B.act]();
        if (X.cams && (X.cams[B.cam] || X.cams.kaagaz)) flyCam(...(X.cams[B.cam] || X.cams.kaagaz), 1);
        setMusic('chase'); G.objective('Boss fight: block every loophole with the right section');
        await runBoss({ G, X, tricks: B.tricks, who: B.who || 'kaagaz', seconds: challenge ? 30 : 0 });
        setMusic('calm');
      },
      async wbw(b) {
        const Wb = S.WBW[b.key];
        G.setTopic && G.setTopic(Wb.no);
        if (b.place) { const X = usePlace(b.place); if (b.cam && X.cams[b.cam]) flyCam(...X.cams[b.cam], 1); inCity = false; }
        G.objective('Rebuild ' + Wb.no + ' word by word');
        if (b.before) {
          if (b.act) acts[b.act] && acts[b.act]();
          const C = ST.cur; const k = C && C !== H && C.people && C.people.kaagaz;
          if (k) { k.visible = true; k.userData.armPose = 'argue'; k.userData.mood = 'laugh'; }
          fx.paper && fx.paper();
          G.hud(false); await G.talk(linesOf(b.before)); G.hud(true);
          if (k) { k.userData.armPose = null; k.userData.mood = 'idle'; }
        }
        const res = await runWordByWord({ kicker: Wb.kicker || 'The torn bare Act · word by word', no: Wb.no, head: Wb.head, chunks: Wb.chunks, decoys: Wb.decoys, onMistake: () => { G.score(-15); G.escape(2); } });
        G.record(b.part || 'bareact', res.mistakes === 0); G.score(Math.max(40, 200 - res.mistakes * 15));
        if (b.after) { G.hud(false); await G.talk(linesOf(b.after)); G.hud(true); }
      },
      async sort(b) {
        usePlace('city'); W.place(...(b.at || [0, 16.5, Math.PI])); W.camNow(); W.enabled = true; inCity = true; setMusic('city');
        if (b.labels) for (const [k, txt] of Object.entries(b.labels)) {
          const A = H.arches[k]; if (!A) continue;
          A.group.remove(A.label); const lbl = textPlane(txt, { w: 512, h: 200, size: 46, bg: 'rgba(0,0,0,.6)', pw: 2.6 }); lbl.position.y = 5.6; A.group.add(lbl); A.label = lbl;
        }
        G.objective(b.obj);
        const cards = S.CARDS[b.key];
        const res = await runSort({ H, W, cards, bins: H.arches, area: { x0: -6.5, x1: 6.5, z0: 13, z1: 22 }, seconds: challenge ? 110 : 0,
          onResult: (c, ok) => { G.record(b.part || 'sort', ok); if (ok) { G.score(100); G.toast(c.why); } else { G.score(-30); G.escape(6); G.toast('Wrong arch. ' + (c.hint || c.why)); } } });
        res.missed.forEach(() => { G.record(b.part || 'sort', false); G.escape(6); });
        W.enabled = false;
      },
      async chase(b) {
        const rd = usePlace('chase'); inCity = false; W.enabled = false;
        G.objective('Steer into the lane with the right answer'); G.setTopic && G.setTopic([]);
        setMusic('chase'); fx.siren(2);
        if (b.line) { const l = lineOf(b.line); say(l.text, { who: l.who }); }
        await runChase({ R: rd, gates: S.GATES, speed: challenge ? 24 : 15,
          onResult: (g, ok) => { G.record('chase', ok); if (ok) G.score(80); else { G.score(-30); G.escape(8); } },
          onLine: (ok) => { const l = ok ? L.chaseGood : L.chaseHit; if (l && Math.random() < 0.6) say(l.text, { who: l.who }); } });
      },
    };
    const from = Math.min(G.startAt || 0, S.BEATS.length - 1);
    if (!from && S.EP && S.EP.id) await runIntro(G, S.EP.id);
    // resuming: set the scene up as the skipped steps would have left it, then go on from the saved step
    if (from) { for (const b of S.BEATS.slice(0, from)) { const a = b.t === 'act' ? b.name : b.act; if (a && acts[a]) { try { acts[a](); } catch (e) { /* scene only */ } } } G.toast('Resumed where you left off.'); }
    for (let i = from; i < S.BEATS.length; i++) { G.checkpoint && G.checkpoint(i); const b = S.BEATS[i]; await beats[b.t](b); }
    W.dispose(); setMusic('calm');
    return { dispose: ST.dispose };
  };
}

// A class break: Vidhi teaches at the board, asks the player to open the book, then checks with a question or two.
export async function classBreak({ G, X, C, challenge = false, dkey = '' }) {
  const R = X.people.vidhi;
  G.toast('Class break: the case is paused while Vidhi teaches.');
  setMusic('calm'); flyCam(...X.cams.wide, 0); await wait(0.3); flyCam(...X.cams.board, 1.6);
  G.objective('Class break with Vidhi: ' + C.title);
  X.setBoard({ head: C.title, lines: C.intro || [] });
  for (let si = 0; si < C.steps.length; si++) {
    const st = C.steps[si];
    const dia = DIAGRAMS[dkey + ':' + si];
    if (dia) { X.setBoard({ head: st.board ? st.board.head : C.title, lines: [] }); showDiagram(dia); }
    else if (st.board) { hideDiagram(); X.setBoard(st.board); }
    if (st.cam && X.cams[st.cam]) flyCam(...X.cams[st.cam], 1);
    R.userData.armPose = st.point ? 'point' : null;
    if (st.book) {
      hideDiagram(); X.bookGlow(true); flyCam(...X.cams.book, 1); R.userData.armPose = 'point';
      R.userData.talking = true; G.hud(false); await G.talk([{ who: 'vidhi', text: st.say }]); G.hud(true); R.userData.talking = false;
      await G.openBookTask(st.book, st.ask || 'Vidhi asks you to open the book and read both columns.');
      X.bookGlow(false); flyCam(...X.cams.board, 1); R.userData.armPose = null;
      continue;
    }
    R.userData.talking = true; G.hud(false); await G.talk(st.lines.map(t => (typeof t === 'string' ? { who: 'vidhi', text: t } : t))); G.hud(true); R.userData.talking = false;
  }
  R.userData.armPose = null; hideDiagram();
  for (const q of (C.check || [])) {
    const res = await choose({ kicker: 'Vidhi checks', title: q.q, options: q.options, seconds: challenge ? 35 : 0, shuffle: true });
    const ok = res.i === q.a; G.record('class', ok); if (ok) { sfx.correct(); G.score(80); } else { sfx.wrong(); G.score(-30); }
    await reveal(res, q.a, q.why);
  }
  G.toast('Back to the case.');
}

// Build the module an episode exports from its script and clips.
export function episode(S, CLIPS) {
  applyScenes(S.EP.id, S);
  return { EP: S.EP, FILMS: S.FILMS, DIARY: S.DIARY, PARTS: S.PARTS || {}, CLIPS, stage: makeStage(S), run: makeRun(S, CLIPS) };
}
