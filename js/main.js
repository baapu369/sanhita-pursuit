// Sanhita Pursuit — title, inspectors, case board, settings, film library, results.
// © 2026 Aristotle. All rights reserved.
import { init, setScene, flyCam, clearTweens, setPaused, untilResumed, setGfx, gameNow, camExact } from './engine.js?v=afa6d0a5';
import E from './engine.js?v=afa6d0a5';
import { initStudy, markSeen, result as secResult, stateOf, dueKeys, nextDue, runRevision, noteBook } from './study.js?v=afa6d0a5';
import { caseFilesOpen, draftsOpen, runCaseFile, runDraft, runExam, finalUnlocked, runOffenceDrill } from './practice.js?v=afa6d0a5';
import { CASEFILES } from './data/casefiles.js?v=afa6d0a5';
import { DRAFTS } from './data/drafts.js?v=afa6d0a5';
import { shown } from './data/crpcnotes.js?v=afa6d0a5';
import { settings, unlockAudio, unlockSpeech, applyVolumes, setMusic, sting, say, stop, sfx, CAST, registerClips, pauseAudio, resumeMusic, resumeAudio, clipDur, voiceInfo, voiceProgress } from './audio.js?v=afa6d0a5';
import { PAIRS, OFFENCES } from './data/sections.js?v=afa6d0a5';
import { OFFPAIRS, GROUPS as OFFGROUPS, procedureOf } from './data/offences.js?v=afa6d0a5';
import { $, esc, modal, closeModal, toast, hidePanel, showPanel, starsSVG, modalDepth, modalOpen, hideModal } from './ui.js?v=afa6d0a5';
import { setEp, setTopic, topicPairs, topicCards, teacherHTML, teacherForPair, TOPIC } from './topic.js?v=afa6d0a5';
import { buildCity } from './world/city.js?v=afa6d0a5';
import { playFilm } from './film.js?v=afa6d0a5';
import { EPISODES } from './data/episodes.js?v=afa6d0a5';
import './data/levels.js?v=afa6d0a5';
import { SEASON } from './data/season.js?v=afa6d0a5';
import { rankOf } from './career.js?v=afa6d0a5';
import { CHAPTERS, COVER, CRPC, OTHER, TOTAL } from './data/coverage.js?v=afa6d0a5';
import { initProgress } from './progress.js?v=afa6d0a5';
import { storeInit, storeSaved, onStatus, storeLine } from './store.js?v=afa6d0a5';

const KEY = 'sanhita-pursuit-v1';
// Progress is kept in this browser and, on the Claude page, in the player's own Claude account (store.js).
await storeInit({ name: 'sp', mine: (k) => k === KEY || k === 'sp-gfx', stamp: 'sanhita-pursuit-saved-at', onNewer: newerFound });
let S = load();
function load() { try { return JSON.parse(localStorage.getItem(KEY)) || null; } catch (e) { return null; } }
function save(tick = false) { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* private mode */ } storeSaved({ tick }); }
// A newer copy in the Claude account turned up after the game had started: offer it on the title screen.
function newerFound(at, applied, take) {
  const use = () => { S = load() || S; Object.assign(settings, S.settings || {}); if (!$('#title').classList.contains('hidden')) showTitle(); toast('Your saved progress from the Claude account is loaded.'); };
  if (applied) { use(); return; }
  const el = $('#newerNote'); if (!el) return;
  el.innerHTML = `<span>Your Claude account has newer progress, saved ${esc(new Date(at).toLocaleString())}.</span> <button class="btn small primary" id="nwUse">Use it</button> <button class="btn small ghost" id="nwKeep">Keep this device's</button>`;
  el.classList.remove('hidden');
  el.querySelector('#nwUse').onclick = () => { take(); el.classList.add('hidden'); use(); };
  el.querySelector('#nwKeep').onclick = () => { el.classList.add('hidden'); save(); };
}
function paintStore(st) { const el = $('#storeNote'); if (!el) return; const l = storeLine(st); el.textContent = l.text; el.classList.toggle('warn', l.warn); }
onStatus(paintStore);
if (!S) S = { players: [], cur: -1, mode: 'learn', settings: {} };
Object.assign(settings, S.settings || {});
// Edge's natural Indian voices are the default from Dec 30; an earlier saved 'recorded' counts only if chosen by hand.
if (!(S.settings && S.settings.voicePicked)) settings.voiceSrc = 'device';
// a little quicker than before, unless the player has set the speed themselves
if (!(S.settings && S.settings.ratePicked)) settings.rate = 1.12;
if (settings.voiceSrc !== 'recorded') settings.voiceSrc = 'device';
const me = () => S.players[S.cur];
initStudy(() => me(), () => save());

// ---------- 3D background for menus ----------
init($('#view'));
const BG = buildCity();
let bgOn = true;
const bgUpdate = BG.update;
BG.update = (dt, t) => { bgUpdate(dt, t); if (bgOn) { const a = t * 0.06; E.camera.position.set(Math.sin(a) * 30, 13, 4 + Math.cos(a) * 30); E.camera.userData.look.set(0, 3, -4); E.camera.lookAt(E.camera.userData.look); } };
function showBG() { bgOn = true; setScene(BG); }
showBG();

// ---------- title ----------
function renderPlayers() {
  const box = $('#players');
  box.innerHTML = S.players.map((p, i) => `<button class="pcard ${i === S.cur ? 'on' : ''}" data-i="${i}" role="radio" aria-checked="${i === S.cur}"><span class="av">${esc(p.name[0] || '?').toUpperCase()}</span><span class="pinfo"><b>${esc(p.name)}</b><span>${Object.keys(p.best || {}).length} episode(s) solved</span></span></button>`).join('')
    + '<button class="pcard new" id="addPilot">+ New inspector</button>';
  box.querySelectorAll('.pcard[data-i]').forEach(b => b.onclick = () => { S.cur = +b.dataset.i; save(); renderPlayers(); sfx.click(); });
  $('#addPilot').onclick = () => { $('#newPilot').classList.remove('hidden'); $('#pilotName').focus(); };
  $('#pilotTools').classList.toggle('hidden', S.cur < 0);
}
function renderModes() { document.querySelectorAll('.mode').forEach(m => { const on = m.dataset.mode === S.mode; m.classList.toggle('on', on); m.setAttribute('aria-checked', on); }); }
$('#createPilot').onclick = () => { const n = $('#pilotName').value.trim().slice(0, 20); if (!n) return; S.players.push({ name: n, best: {}, films: {} }); S.cur = S.players.length - 1; save(); $('#pilotName').value = ''; $('#newPilot').classList.add('hidden'); renderPlayers(); };
$('#pilotName').onkeydown = e => { if (e.key === 'Enter') $('#createPilot').click(); };
$('#cancelAdd').onclick = () => $('#newPilot').classList.add('hidden');
$('#renamePilot').onclick = () => { const p = me(); if (!p) return;
  const c = modal(`<h2>Rename inspector</h2><label class="field">Name<input id="rnName" type="text" maxlength="20" value="${esc(p.name)}"></label><div class="row"><span class="spacer"></span><button class="btn ghost" id="rnNo">Cancel</button><button class="btn primary" id="rnOk">Save</button></div>`);
  c.querySelector('#rnNo').onclick = closeModal;
  c.querySelector('#rnOk').onclick = () => { const n = c.querySelector('#rnName').value.trim(); if (n) { p.name = n.slice(0, 20); save(); renderPlayers(); } closeModal(); }; };
$('#deletePilot').onclick = () => { const p = me(); if (!p) return;
  const c = modal(`<h2>Remove ${esc(p.name)}?</h2><p>This removes the inspector and their progress on this device.</p><div class="row"><span class="spacer"></span><button class="btn ghost" id="dlNo">Keep</button><button class="btn primary" id="dlOk">Remove</button></div>`);
  c.querySelector('#dlNo').onclick = closeModal;
  c.querySelector('#dlOk').onclick = () => { S.players.splice(S.cur, 1); S.cur = S.players.length ? 0 : -1; save(); renderPlayers(); closeModal(); }; };
{ const PG = initProgress({ KEY, getS: () => S, me, save }); $('#saveProg').onclick = PG.openSave; $('#loadProg').onclick = PG.openLoad; }
document.querySelectorAll('.mode').forEach(m => m.onclick = () => { S.mode = m.dataset.mode; save(); renderModes(); sfx.click(); });
$('#startBtn').onclick = () => {
  unlockAudio(); unlockSpeech();
  if (S.cur < 0) { $('#newPilot').classList.remove('hidden'); $('#pilotName').focus(); toast('Add an inspector first.'); return; }
  showBoard();
};
$('#titleSettings').onclick = () => { unlockAudio(); openSettings(); };

function showTitle() { hideAll(); $('#title').classList.remove('hidden'); renderPlayers(); renderModes(); showBG(); setMusic('calm'); }
function hideAll() { ['#title', '#board', '#hud', '#loading'].forEach(s => $(s).classList.add('hidden')); }

// ---------- case board ----------
function showBoard() {
  hideAll(); showBG(); setMusic('calm');
  $('#board').classList.remove('hidden');
  setTimeout(paintStudy, 0);
  const p = me();
  const rk = rankOf(p);
  $('#boardWho').innerHTML = `<span class="rank">${esc(rk.name)}</span> ${esc(p.name)} · ${S.mode === 'challenge' ? 'Challenge mode' : 'Learn mode'}<br><span class="muted small">${rk.merit} merit point${rk.merit === 1 ? '' : 's'}${rk.next ? ` · ${rk.toNext} more for ${esc(rk.next.name)}` : ' · the top of the ladder'}. Stars, clean case files, the offence drill and the final exam earn merit.</span>`;
  if (p.rankSeen !== undefined && rk.i > p.rankSeen) setTimeout(() => promoted(rk), 400);
  p.rankSeen = Math.max(p.rankSeen ?? 0, rk.i); save();
  $('#episodes').innerHTML = EPISODES.map(ep => {
    const best = p.best[ep.id];
    const rs = p.resume && p.resume[ep.id];
    const state = ep.load && rs ? `Resume where you left off · saved ${fmtAgo(rs.at)}` : ep.load ? (best ? `Solved · ${best.stars} star${best.stars > 1 ? 's' : ''} · best ${best.score} pts` : 'Open the file') : ep.next ? 'Built after your go-ahead' : 'Coming with the next lessons';
    return `<button class="epcard ${ep.load ? '' : 'locked'} ${ep.next ? 'next' : ''}" data-id="${ep.id}" ${ep.load ? '' : 'aria-disabled="true"'}><span class="n">LEVEL ${ep.num} · ${esc(ep.cls)}</span><b>${esc(ep.title)}</b><span class="c">${esc(ep.topics)}</span>${ep.sections ? `<span class="s">${esc(ep.sections)}</span>` : ''}<span class="st">${state}</span></button>`;
  }).join('');
  document.querySelectorAll('.epcard').forEach(b => b.onclick = () => { const ep = EPISODES.find(e => e.id === b.dataset.id); if (ep.load && p.resume && p.resume[ep.id]) askResume(ep, p.resume[ep.id]); else if (ep.load) startEpisode(ep); else toast(ep.next ? 'This episode is designed and will be built next.' : 'This lesson is added with the next set of classes.'); });
}
function fmtAgo(t) { const m = Math.round((Date.now() - (t || 0)) / 60000); return m < 1 ? 'just now' : m < 60 ? `${m} min ago` : m < 48 * 60 ? `${Math.round(m / 60)} h ago` : new Date(t).toLocaleDateString(); }
function askResume(ep, rs) {
  const c = modal(`<h2>Level ${ep.num} · ${esc(ep.title)}</h2><p>You left this level midway, ${esc(fmtAgo(rs.at))}, with ${rs.score || 0} points. Pick up at the step you were on, or start the level again.</p><div class="row"><button class="btn ghost" id="rsNew">Start again</button><span class="spacer"></span><button class="btn primary" id="rsGo">Resume where I left off</button></div>`);
  c.querySelector('#rsGo').onclick = () => { closeModal(); if (rs.mode) S.mode = rs.mode; startEpisode(ep, rs); };
  c.querySelector('#rsNew').onclick = () => { closeModal(); startEpisode(ep); };
}
$('#boardTitle').onclick = showTitle;
$('#boardSettings').onclick = () => openSettings();
$('#boardFilms').onclick = openLibrary;
$('#boardTrack').onclick = () => openTracker();
['#stRev', '#stCase', '#stDraft', '#stOff', '#stExam'].forEach(id => { const b = document.querySelector(id); if (b) b.onclick = () => openStudy(); });
// ---------- study: revision, case files, drafting, exams ----------
function studyRun(fn) { hideAll(); showBG(); $('#hud').classList.add('hidden'); return Promise.resolve(fn()).finally(() => { hidePanel(); showBoard(); }); }
function fmtDue(t) { if (!t) return 'nothing scheduled yet'; const d = Math.max(0, t - Date.now()); const h = Math.round(d / 3600000); return h < 1 ? 'now' : h < 36 ? `in about ${h} hour${h === 1 ? '' : 's'}` : `in about ${Math.round(h / 24)} days`; }
function paintStudy() {
  const el = $('#study'); if (!el) return; const n = dueKeys().length;
  el.querySelector('#stRev').innerHTML = `Revision${n ? ` <span class="badge">${n} due</span>` : ''}`;
}
function openStudy() {
  const p = me(); const n = dueKeys().length; const cf = caseFilesOpen(), dr = draftsOpen();
  const fin = finalUnlocked(p);
  const c = modal(`<h2>Study room</h2>
    <div class="studygrid">
      <div class="scard"><h3>Revision</h3><p>${n ? `<b>${n}</b> section${n === 1 ? '' : 's'} due now.` : `Nothing due. Next one ${fmtDue(nextDue())}.`} Missed sections come back a day later, then a week, then a month, until you get them right without the book.</p><div class="row"><button class="btn primary" id="sRev" ${n ? '' : 'disabled'}>Revise now</button><button class="btn ghost" id="sPrac">Practice round</button></div></div>
      <div class="scard"><h3>Case files</h3><p>Fresh facts, no lesson first. You set the steps and the deadlines.</p>${cf.map(x => `<button class="btn opt2" data-cf="${x.id}">${esc(x.title)}${p.cases && p.cases[x.id] ? ` <small>best ${p.cases[x.id].best} of ${p.cases[x.id].of}</small>` : ''}</button>`).join('') || '<p class="muted small">Opens with Level 2.</p>'}<p class="muted small">${CASEFILES.length - cf.length ? `${CASEFILES.length - cf.length} more open with later levels.` : ''}</p></div>
      <div class="scard"><h3>Drafting</h3><p>Fill in a real document, scored against the bare text.</p>${dr.map(x => `<button class="btn opt2" data-dr="${x.id}">${esc(x.title)}${p.drafts && p.drafts[x.id] ? ` <small>best ${p.drafts[x.id].best} of ${p.drafts[x.id].of}</small>` : ''}</button>`).join('')}</div>
      <div class="scard"><h3>The offences</h3><p>Ten quick questions on breach of trust, cheating and forgery: name the offence from the facts, then say what it sets off under the BNSS.${p.offBest ? ` Your best: ${p.offBest}%.` : ''}</p><div class="row"><button class="btn primary" id="sOff">Offence drill</button><button class="btn ghost" id="sOffBook">Read the sections</button></div></div>
      <div class="scard"><h3>Exams</h3><p>A timed paper across every level so far.${p.exam && p.exam.practice ? ` Your best: ${p.exam.practice.best}%.` : ''}</p><div class="row"><button class="btn" id="sPaper">Practice paper (15 minutes)</button><button class="btn" id="sFinal" ${fin ? '' : 'disabled'}>Final exam (30 minutes)</button></div><p class="muted small">${fin ? 'The final exam is open.' : 'The final exam opens once all the classes are in the game and every level is solved.'}</p></div>
    </div>
    <div class="row"><span class="spacer"></span><button class="btn primary" id="sClose">Close</button></div>`, { wide: true });
  const after = (msg) => { toast(msg); };
  c.querySelector('#sClose').onclick = closeModal;
  c.querySelector('#sRev').onclick = () => { closeModal(); studyRun(() => runRevision({ onDone: r => after(`Revision: ${r.right} of ${r.total} right.`) })); };
  c.querySelector('#sPrac').onclick = () => { closeModal(); studyRun(() => runRevision({ practice: true, onDone: r => after(r.total ? `Practice: ${r.right} of ${r.total} right.` : 'Play a level first, then practise its sections here.') })); };
  c.querySelectorAll('[data-cf]').forEach(b => b.onclick = () => { closeModal(); const x = CASEFILES.find(q => q.id === b.dataset.cf); studyRun(() => runCaseFile(x, { me, save }).then(r => after(`${x.title}: ${r.right} of ${r.total} steps right.`))); });
  c.querySelectorAll('[data-dr]').forEach(b => b.onclick = () => { closeModal(); const x = DRAFTS.find(q => q.id === b.dataset.dr); runDraft(x, { me, save }).then(() => { paintStudy(); }); });
  c.querySelector('#sOff').onclick = () => { closeModal(); studyRun(() => runOffenceDrill({ me, save }).then(r => after(`Offence drill: ${r.right} of ${r.total} right.`))); };
  c.querySelector('#sOffBook').onclick = () => { closeModal(); openBook({ view: 'offences', back: openStudy }); };
  c.querySelector('#sPaper').onclick = () => { closeModal(); studyRun(() => runExam({ me, save }).then(r => after(`Practice paper: ${r.right} of ${r.total} (${r.pct}%).`))); };
  c.querySelector('#sFinal').onclick = () => { closeModal(); studyRun(() => runExam({ final: true, me, save }).then(r => after(`Final exam: ${r.right} of ${r.total} (${r.pct}%).`))); };
}

// ---------- settings ----------
const TS = { normal: 1, large: 1.15, xl: 1.32 };
function applyText() { document.documentElement.style.setProperty('--ts', TS[settings.textSize || 'large'] || 1.15); }
applyText();
function openSettings(push = false) {
  const c = modal(`<h2>Voice, sound, text and graphics</h2>
    <div class="setrow"><span>Text size</span><div class="seg" id="sTs"><button data-v="normal">Normal</button><button data-v="large">Large</button><button data-v="xl">Extra large</button></div></div>
    <div class="setrow"><span>Graphics</span><div class="seg" id="sGfx"><button data-v="fast">Fast</button><button data-v="normal">Normal</button><button data-v="best">Best</button></div></div>
    <div class="setrow"><span>Voices</span><div class="seg" id="sSrc"><button data-v="device">Edge's Indian voices</button><button data-v="recorded">Game recordings</button></div></div>
    <p class="muted small" id="sSrcInfo"></p>
    <div class="setrow"><span>Character voices</span><div class="seg" id="sNar"><button data-v="1">On</button><button data-v="0">Off (captions only)</button></div></div>
    <div class="setrow"><span>Voice speed</span><input type="range" id="sRate" min="0.9" max="1.35" step="0.05" value="${settings.rate}"></div>
    <div class="setrow"><span>Music</span><input type="range" id="sMus" min="0" max="1" step="0.05" value="${settings.music}"></div>
    <div class="setrow"><span>Sound effects</span><input type="range" id="sSfx" min="0" max="1" step="0.05" value="${settings.sfx}"></div>
    <div class="row"><button class="btn" id="sTest">Test voice</button><span class="spacer"></span><button class="btn primary" id="sDone">Done</button></div>`, { push });
  const ts = c.querySelector('#sTs');
  const paintTs = () => ts.querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.v === (settings.textSize || 'large')));
  paintTs(); ts.onclick = e => { const b = e.target.closest('button'); if (!b) return; settings.textSize = b.dataset.v; applyText(); paintTs(); persist(); };
  const src = c.querySelector('#sSrc'), srcInfo = c.querySelector('#sSrcInfo');
  const paintSrc = () => { src.querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.v === (settings.voiceSrc === 'device' ? 'device' : 'recorded'))); srcInfo.textContent = voiceInfo().text; };
  paintSrc(); setTimeout(paintSrc, 600);
  src.onclick = e => { const b = e.target.closest('button'); if (!b) return; settings.voiceSrc = b.dataset.v; settings.voicePicked = true; paintSrc(); persist(); };
  const gx = c.querySelector('#sGfx');
  const paintGx = () => gx.querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.v === E.gfx));
  paintGx(); gx.onclick = e => { const b = e.target.closest('button'); if (!b) return; setGfx(b.dataset.v); paintGx(); toast(b.dataset.v === 'fast' ? 'Fast graphics: smoother on older laptops. Shadows are simpler.' : b.dataset.v === 'best' ? 'Best graphics: sharpest picture. Rain and shadows are fullest from the next scene.' : 'Normal graphics.'); };
  const seg = c.querySelector('#sNar');
  const paint = () => seg.querySelectorAll('button').forEach(b => b.classList.toggle('on', (+b.dataset.v === 1) === settings.narrate));
  paint();
  seg.onclick = e => { const b = e.target.closest('button'); if (!b) return; settings.narrate = b.dataset.v === '1'; paint(); persist(); };
  c.querySelector('#sRate').oninput = e => { settings.rate = +e.target.value; settings.ratePicked = true; persist(); };
  c.querySelector('#sMus').oninput = e => { settings.music = +e.target.value; applyVolumes(); persist(); };
  c.querySelector('#sSfx').oninput = e => { settings.sfx = +e.target.value; applyVolumes(); persist(); };
  c.querySelector('#sTest').onclick = () => { unlockAudio(); say('Then we answer every hole with the exact words of the law. In this case, every word matters.', { who: 'meera', force: true }); };
  c.querySelector('#sDone').onclick = () => { stop(); closeModal(); };
}
function persist() { S.settings = { narrate: settings.narrate, rate: settings.rate, music: settings.music, sfx: settings.sfx, textSize: settings.textSize || 'large', voiceSrc: settings.voiceSrc === 'device' ? 'device' : 'recorded', voicePicked: !!settings.voicePicked, ratePicked: !!settings.ratePicked }; save(); }

// ---------- dialogue bar ----------
// Long lines are shown two lines at a time: sentences grouped into short bursts, timed to the voice.
function bursts(t) {
  const sents = String(t).match(/[^.!?]+[.!?]+["”']?\s*|[^.!?]+$/g) || [t];
  const out = []; let cur = '';
  for (const x of sents) { if (cur && (cur + x).length > 125) { out.push(cur.trim()); cur = x; } else cur += x; }
  if (cur.trim()) out.push(cur.trim());
  return out;
}
let burstT = [];
function showBursts(l) {
  burstT.forEach(b => (b && b.iv ? clearInterval(b.iv) : clearTimeout(b))); burstT = [];
  const parts = bursts(shown(l.text)), el = $('#talkText');
  const paint = (i) => { el.textContent = parts[i]; el.dataset.burst = parts.length > 1 ? `${i + 1}/${parts.length}` : ''; };
  paint(0);
  if (parts.length < 2) return;
  // each burst comes up when the voice reaches it, never on a clock of its own, so text and voice stay together
  const total = parts.reduce((a, p) => a + p.length, 0);
  const at = []; let acc = 0; for (const p of parts) { at.push(acc / total); acc += p.length; }
  let cur = 0; const t0 = gameNow(), est = (clipDur(l.text, l.who) || l.text.split(' ').length * 0.42) * 1000;
  const iv = setInterval(() => { let f = voiceProgress(); if (f == null) { const e = gameNow() - t0 - 3000; if (e < 0) return; f = e / est; } let k = cur; while (k + 1 < parts.length && f >= at[k + 1] - 0.01) k++; if (k !== cur) { cur = k; paint(k); } if (cur >= parts.length - 1) clearInterval(iv); }, 80);
  burstT.push({ iv });
}
let talkToken = 0;
// Listen again: the ↻ button (or R) replays the line on screen; ◀ (or B) goes back one line and plays on from there.
let talkCtl = null;
function talk(lines, opts = {}) {
  const my = ++talkToken;
  const bar = $('#talk');
  // film-style: the camera cuts to each speaker; after the talk it goes back to where the scene had it
  const sc = E.current, D = !opts.still && sc && sc.direct && lines.length ? sc.direct : null;
  const saved = D ? [E.camera.position.toArray(), E.camera.userData.look.toArray()] : null;
  return (async () => {
    let i = 0;
    try {
    while (i < lines.length) {
      if (my !== talkToken) return;
      const l = lines[i];
      if (opts.onLine) opts.onLine(i);
      if (D && E.current === sc) D(l.who, l.text);
      const c = CAST[l.who] || CAST.meera;
      $('#talkWho').textContent = c.name; $('#talkWho').style.color = c.color; $('#talkText').textContent = shown(l.text);
      $('#talkNext').classList.remove('hidden');
      $('#talkBack').classList.toggle('hidden', i === 0);
      const tb = $('#talkTeach'); const teach = /teacher|the class (said|put|called|mentioned|stressed|gave|on)|your class/i.test(l.text);
      tb.classList.toggle('hidden', !teach); tb.onclick = () => { setTopic(TOPIC.keys, l.text); document.dispatchEvent(new CustomEvent('sp:pause')); };
      if (!teach) setTopic(TOPIC.keys.length ? TOPIC.keys : [], l.text);
      bar.classList.remove('hidden');
      const step = await new Promise(res => {
        let done = false, rep = 0;
        const fin = (v = 1) => { if (!done) { done = true; talkCtl = null; res(v); } };
        $('#talkNext').onclick = () => { sfx.click(); stop(); fin(1); };
        const speak = () => { const r = ++rep, ep0 = E.pauseEpoch; showBursts(l); say(l.text, { who: l.who }).then((ok) => {
          if (done || r !== rep) return;
          if (E.paused) { untilResumed().then(() => { if (r !== rep || done) return; if (ok) setTimeout(() => { if (r === rep) fin(1); }, 500); else speak(); }); return; }
          if (!ok && E.pauseEpoch !== ep0) { speak(); return; }
          setTimeout(() => { if (r === rep) fin(1); }, 500); }); };
        talkCtl = { again: () => { if (done) return; stop(); speak(); }, back: () => { if (done || i === 0) return; stop(); fin(-1); } };
        $('#talkAgain').onclick = () => { sfx.click(); talkCtl && talkCtl.again(); };
        $('#talkBack').onclick = () => { sfx.click(); talkCtl && talkCtl.back(); };
        speak(); });
      i = Math.max(0, i + step);
    }
    if (my === talkToken) bar.classList.add('hidden');
    } finally { if (D && E.current === sc) { D(null); camExact(saved[0], saved[1], 0.6); } }
  })();
}
let capT = null;
function caption(l, voice) {
  const my = ++talkToken;
  const c = CAST[l.who] || CAST.meera;
  burstT.forEach(b => (b && b.iv ? clearInterval(b.iv) : clearTimeout(b))); burstT = [];
  $('#talkWho').textContent = c.name; $('#talkWho').style.color = c.color; $('#talkText').textContent = shown(l.text); $('#talkText').dataset.burst = '';
  $('#talkNext').classList.add('hidden'); $('#talkBack').classList.add('hidden');
  talkCtl = { again: () => { stop(); say(l.text, { who: l.who }); }, back: () => {} };
  $('#talkAgain').onclick = () => { sfx.click(); talkCtl.again(); };
  $('#talk').classList.remove('hidden');
  clearTimeout(capT);
  const hide = () => { if (my === talkToken) $('#talk').classList.add('hidden'); };
  if (voice && voice.then) voice.then(() => { if (E.paused) untilResumed().then(() => { capT = setTimeout(hide, 1200); }); else capT = setTimeout(hide, 1200); });
  else capT = setTimeout(hide, Math.max(4000, l.text.split(' ').length * 420));
}

function promoted(rk) {
  sting('verdict');
  const c = modal(`<div class="promo"><div class="kicker">Promotion order</div><h2>${esc(rk.name)}</h2><p>With ${rk.merit} merit points you are promoted. ${rk.next ? `${rk.toNext} more points for ${esc(rk.next.name)}.` : 'You have reached the top of the ladder.'}</p></div><div class="row"><span class="spacer"></span><button class="btn primary" id="prOk">Take charge</button></div>`);
  c.querySelector('#prOk').onclick = () => { sfx.click(); closeModal(); };
}
// ---------- cold opens and cliffhangers: a letterboxed title card with two spoken lines ----------
function cine(card, kind = 'hook') {
  if (!card) return Promise.resolve();
  return new Promise(done => {
    let el = $('#cine'); if (!el) { el = document.createElement('section'); el.id = 'cine'; document.body.appendChild(el); }
    el.className = 'cine ' + kind;
    const label = kind === 'hook' ? 'Begin the case' : 'Continue';
    el.innerHTML = `<div class="bar top"></div><div class="cin"><div class="ck">${esc(card.kicker)}</div><h1>${esc(card.headline)}</h1><div class="cl"></div><div class="cgo"><button class="btn primary" id="cineGo">${label} ▸</button><span class="cnote" id="cineNote">or press Enter or Space</span></div></div><div class="bar bot"></div>`;
    const lines = el.querySelector('.cl'); let gone = false, auto = null;
    const key = (e) => { if (e.key === 'Enter' || e.key === ' ' || e.code === 'Space' || e.key === 'Escape') { e.preventDefault(); e.stopImmediatePropagation(); sfx.click(); end(); } };
    const end = () => { if (gone) return; gone = true; clearInterval(auto); removeEventListener('keydown', key, true); stop(); el.classList.add('out'); setTimeout(() => { el.remove(); done(); }, 450); };
    addEventListener('keydown', key, true);
    el.querySelector('#cineGo').onclick = () => { sfx.click(); end(); };
    sting(kind === 'hook' ? 'reveal' : 'cliff');
    (async () => {
      await new Promise(r => setTimeout(r, 1100));
      for (const [who, text] of card.lines) {
        if (gone) return;
        const c = CAST[who] || CAST.meera;
        const row = document.createElement('p'); row.innerHTML = `<b style="color:${c.color}">${esc(c.name)}</b> ${esc(shown(text))}`; lines.appendChild(row);
        await Promise.race([say(text, { who }), new Promise(r => setTimeout(r, 4000 + text.length * 90))]);
        await new Promise(r => setTimeout(r, 450));
      }
      if (gone) return;
      // move on by itself a few seconds after the last line, with a visible countdown
      let n = 4; const note = el.querySelector('#cineNote');
      const tick = () => { if (gone) return; if (n <= 0) return end(); note.textContent = `Starting in ${n}… or press Enter or Space`; n--; };
      tick(); auto = setInterval(tick, 1000);
    })();
  });
}

// ---------- playing an episode ----------
let running = null;
async function startEpisode(ep, resume = null) {
  hideAll(); bgOn = false;
  const mod = await ep.load();
  const tally = resume ? JSON.parse(JSON.stringify(resume.tally || {})) : {}; let score = resume ? resume.score || 0 : 0, esc2 = resume ? resume.esc || 0 : 0, quitFns = [];
  const p = me();
  if (!resume && p.resume) { delete p.resume[ep.id]; save(); }
  $('#hud').classList.remove('hidden');
  $('#hudEp').textContent = `Level ${ep.num} · ${ep.title}`;
  setEp(ep.id);
  const setScore = () => { $('#hudScore').textContent = score; };
  const setEsc = () => { $('#hudEsc').style.width = Math.min(100, esc2) + '%'; };
  setScore(); setEsc();
  const G = {
    mode: S.mode,
    startAt: resume ? resume.i || 0 : 0,
    // the player's place: saved at the start of every step, so a level left midway can be resumed there
    checkpoint: (i) => { (p.resume ||= {})[ep.id] = { i, score, esc: esc2, tally: JSON.parse(JSON.stringify(tally)), mode: S.mode, at: Date.now() }; save(true); },
    hud: (on) => $('#hud').classList.toggle('hidden', !on),
    objective: (t) => { $('#hudObj').textContent = t; },
    score: (n) => { score = Math.max(0, score + n); setScore(); },
    escape: (n) => { esc2 = Math.min(100, esc2 + n); setEsc(); },
    record: (cat, ok) => { const r = tally[cat] ||= { ok: 0, n: 0 }; r.n++; if (ok) r.ok++; },
    toast: (t) => toast(t, 4200),
    secResult, caption, talk, endTalk: () => { talkToken++; talkCtl = null; stop(); $('#talk').classList.add('hidden'); },
    filmSeen: (k) => { p.films ||= {}; p.films[ep.id + ':' + k] = 1; save(); },
    onQuit: (f) => quitFns.push(f),
    setTopic: (...a) => setTopic(...a),
    flags: { get: (k) => (p.flags || {})[k], set: (k, v) => { p.flags ||= {}; p.flags[k] = v; save(); } },
    openBookTask: (key, ask) => new Promise(res => {
      setTopic([key]);
      const pr = PAIRS.find(x => x.key === key);
      const p2 = showPanel(`<div class="kicker">Vidhi's book task</div><h3>${esc(ask)}</h3><p class="situ">Open the book at <b>${esc(pr ? pr.bnss.no + ' BNSS' : key)}</b>${pr && pr.crpc ? ` and its old twin <b>${esc(pr.crpc.no)} CrPC</b>` : ''}. The changed words are highlighted.</p>`,
        '<button class="btn primary" id="obGo">Open the CrPC ⇄ BNSS book</button>');
      p2.querySelector('#obGo').onclick = () => { sfx.click(); hidePanel(); openBook({ keys: [key], focus: key, task: true, back: () => res() }); };
    }),
  };
  const token = {}; running = token;
  token.quit = () => { quitFns.forEach(f => f()); };
  const story = SEASON[ep.id] || {};
  try {
    if (story.hook && !resume) { $('#hud').classList.add('hidden'); setMusic('tense'); await cine(story.hook, 'hook'); $('#hud').classList.remove('hidden'); }
    const res = await mod.run(G);
    if (running !== token) return;
    running = null;
    $('#hud').classList.add('hidden');
    if (story.cliff) { setMusic(null); await cine(story.cliff, 'cliff'); }
    showResults(ep, mod, tally, score, esc2, () => { res.dispose(); showBoard(); });
  } catch (e) { console.error(e); if (running === token) { running = null; toast('Something went wrong. Back to the case board.'); showBoard(); } }
}
$('#hudMenu').onclick = () => {
  const c = modal(`<h2>Menu</h2><p class="muted">The case keeps running in the background.</p><div class="row"><button class="btn" id="mSet">Voice and sound</button><button class="btn" id="mQuit">Leave the case (your place is saved)</button><span class="spacer"></span><button class="btn primary" id="mBack">Back to the case</button></div>`);
  c.querySelector('#mSet').onclick = () => openSettings(true);
  c.querySelector('#mBack').onclick = closeModal;
  c.querySelector('#mQuit').onclick = () => { closeModal(); if (running) { running.quit(); running = null; } stop(); hidePanel(); clearTweens(); ['#film', '#talk', '#carry', '#sortTimer', '#chaseHud'].forEach(s => $(s).classList.add('hidden')); location.reload(); };
};

const PART_NAMES = { arches: 'Three roads to court (sorting the files)', forum: 'Where the victim goes (Sakiri Vasu)', affidavit: 'Affidavit under s.175(3) BNSS', balance: 'Balancing of interests', bareact: 's.528 rebuilt word by word, with no mistakes', duel: 'Inherent power arguments (s.528)', chase: 'Sea link chase', class: 'Class break checks with Vidhi', argue: 'Arguments in court', quiz: 'Case decisions', sort: 'Sorting the files', amicus: 'The amicus curiae', drill: 'Section drill: old CrPC numbers', deadline: 'The 24-hour deadline drive', raid: 'Search raid by procedure', boss: "Kaagaz's loopholes (boss fight)" };
function showResults(ep, mod, tally, score, escv, onDone) {
  let ok = 0, n = 0; for (const k in tally) { ok += tally[k].ok; n += tally[k].n; }
  const acc = n ? ok / n : 0;
  const stars = acc >= 0.9 ? 3 : acc >= 0.7 ? 2 : 1;
  const p = me(); const prev = p.best[ep.id];
  if (!prev || score > prev.score) p.best[ep.id] = { score, stars: Math.max(stars, prev?.stars || 0) }; else prev.stars = Math.max(prev.stars, stars);
  if (p.resume) delete p.resume[ep.id];
  markSeen(ep.id); save(true); setMusic('victory'); sting('verdict');
  const names = { ...PART_NAMES, ...(mod.PARTS || {}) };
  const rows = Object.keys(tally).map(k => `<tr><td>${esc(names[k] || k)}</td><td>${tally[k].ok} of ${tally[k].n}</td></tr>`).join('');
  const c = modal(`<h2 class="center">Case closed: ${esc(ep.title)}</h2>${starsSVG(stars)}<div class="bigscore">${score}</div><p class="center muted">points · ${ok} of ${n} answers right · Kaagaz's escape meter ${Math.round(escv)}%</p><p class="center"><span class="rank">${esc(rankOf(p).name)}</span> <span class="muted small">${rankOf(p).merit} merit points${rankOf(p).next ? ` · ${rankOf(p).toNext} more for ${esc(rankOf(p).next.name)}` : ''}</span></p><p class="center small">Sections you answered come back in Revision tomorrow, then in a week, until you get them right without the book.</p>
    <table class="parts">${rows}</table>
    <div class="row"><button class="btn" id="rDiary">Case diary (revision page)</button><button class="btn" id="rFilms">Watch the films again</button><span class="spacer"></span><button class="btn primary" id="rDone">Back to the case board</button></div>`);
  c.querySelector('#rDiary').onclick = () => openDiary(mod, () => showResults(ep, mod, tally, score, escv, onDone));
  c.querySelector('#rFilms').onclick = () => { closeModal(); onDone(); openLibrary(); };
  c.querySelector('#rDone').onclick = () => { closeModal(); onDone(); };
}
function openDiary(mod, back) {
  const c = modal(`<h2>Case diary · ${esc(mod.EP.title)}</h2><p class="muted">${esc(mod.EP.cls)}<br>${esc(mod.EP.sections)}</p><dl class="diary">${mod.DIARY.map(([a, b]) => `<dt>${esc(a)}</dt><dd>${esc(b)}</dd>`).join('')}</dl>
    <p class="muted small">© 2026 Aristotle. All rights reserved.</p>
    <div class="row noprint"><button class="btn" id="dPrint">Print</button><span class="spacer"></span><button class="btn primary" id="dBack">Back</button></div>`);
  c.querySelector('#dPrint').onclick = () => { try { window.print(); } catch (e) { toast('Printing works on the GitHub Pages copy of the game.'); } };
  c.querySelector('#dBack').onclick = () => { closeModal(); back && back(); };
}

// ---------- film library ----------
async function openLibrary() {
  const p = me();
  const ready = EPISODES.filter(e => e.load);
  const mods = await Promise.all(ready.map(e => e.load()));
  const c = modal(`<h2>Film library</h2><p class="muted">Every case film, to watch again. Films you have not reached yet are marked new.</p>
    ${ready.map((e, i) => `<h3>Episode ${e.num} · ${esc(e.title)}</h3><div class="filmlist">${Object.entries(mods[i].FILMS).map(([k, f]) => `<button class="btn" data-ep="${i}" data-k="${k}">${esc(f.title)}${p && p.films && p.films[e.id + ':' + k] ? '' : ' · new'}</button>`).join('')}<button class="btn ghost" data-diary="${i}">Case diary</button></div>`).join('')}
    <div class="row"><span class="spacer"></span><button class="btn primary" id="lClose">Close</button></div>`);
  c.querySelector('#lClose').onclick = closeModal;
  c.querySelectorAll('[data-diary]').forEach(b => b.onclick = () => openDiary(mods[+b.dataset.diary], openLibrary));
  c.querySelectorAll('[data-k]').forEach(b => b.onclick = async () => {
    closeModal(); hideAll(); bgOn = false; unlockAudio();
    const m = mods[+b.dataset.ep];
    if (m.CLIPS) registerClips(m.CLIPS);
    const st = m.stage();
    setMusic('calm');
    await playFilm(m.FILMS[b.dataset.k], { usePlace: st.usePlace, acts: st.acts });
    st.dispose(); showBoard(); openLibrary();
  });
}


// ---------- pause: a dock at the side, so the screen stays visible; Space pauses and resumes ----------
let pauseOpen = false, base = { depth: 0, open: false };
const TOUCH = !!(globalThis.matchMedia && matchMedia('(hover: none), (pointer: coarse)').matches);
// make room for the dock: the talk bar, film captions and panels move aside instead of sitting under it
function dockSpace() {
  const d = $('#pauseDock'), on = pauseOpen && !d.classList.contains('hidden');
  document.body.classList.toggle('docked', on);
  if (on) { const r = d.getBoundingClientRect(); document.documentElement.style.setProperty('--dockW', Math.ceil(r.right + 10) + 'px'); document.documentElement.style.setProperty('--dockH', Math.ceil(r.bottom + 8) + 'px'); }
}
addEventListener('resize', () => { if (pauseOpen) dockSpace(); });
const canPause = () => !!running || !$('#film').classList.contains('hidden');
function pauseGame() {
  if (pauseOpen || !canPause()) return;
  pauseOpen = true; setPaused(true); pauseAudio();
  base = { depth: modalDepth(), open: modalOpen() };
  const d = $('#pauseDock');
  d.innerHTML = `<div class="dhead">❚❚ Paused</div><p class="dsub">${TOUCH ? 'Everything has stopped. Tap Resume to carry on. In the talk bar, ↻ Again plays a line again and ◀ goes back a line.' : 'Everything has stopped. Press <kbd>Space</kbd> to carry on. While someone speaks, <kbd>R</kbd> plays the line again and <kbd>B</kbd> goes back a line.'}</p>
    <button class="btn primary" id="dResume">▶ Resume</button>
    <button class="btn" id="dBook">CrPC ⇄ BNSS: sections now</button>
    <button class="btn" id="dAll">All sections in the game</button>
    <button class="btn" id="dTrack">Sections tracker</button>
    ${teacherHTML()}
    <button class="btn" id="dSet">Voice, sound and text size</button>
    <button class="btn ghost" id="dQuit">Leave the case</button>`;
  d.classList.remove('hidden');
  dockSpace();
  d.querySelector('#dResume').onclick = resumeGame;
  d.querySelector('#dBook').onclick = () => openBook({ push: true });
  d.querySelector('#dAll').onclick = () => openBook({ push: true, view: 'all' });
  d.querySelector('#dTrack').onclick = () => openTracker(null, true);
  d.querySelector('#dSet').onclick = () => openSettings(true);
  d.querySelector('#dQuit').onclick = () => { const c = modal(`<h2>Leave the case?</h2><p>Your place in this level is saved. Open the level again from the case board to resume it.</p><div class="row"><span class="spacer"></span><button class="btn ghost" id="lqNo">Stay</button><button class="btn primary" id="lqOk">Leave</button></div>`, { push: true });
    c.querySelector('#lqNo').onclick = closeModal; c.querySelector('#lqOk').onclick = () => location.reload(); };
}
function resumeGame() {
  if (!pauseOpen) return;
  while (modalDepth() > base.depth) closeModal();
  if (!base.open) hideModal();
  $('#pauseDock').classList.add('hidden');
  pauseOpen = false; dockSpace(); setPaused(false); resumeAudio(); sfx.click();
}
$('#hudPause').onclick = pauseGame; $('#talkPause').onclick = pauseGame; $('#chasePause').onclick = pauseGame;
document.addEventListener('sp:pause', () => { if (pauseOpen) { const t = $('#pauseDock .teachrow'); const h = teacherHTML(); if (t) t.outerHTML = h; else if (h) $('#dSet').insertAdjacentHTML('beforebegin', h); } else pauseGame(); });
document.addEventListener('sp:sections', () => { if (canPause()) { pauseGame(); openBook({ push: true }); } else openBook({ view: 'all' }); });
let spaceHandled = false;
addEventListener('keydown', e => {
  const tg = e.target && e.target.tagName;
  if (tg === 'INPUT' || tg === 'TEXTAREA') return;
  const k = e.key.toLowerCase();
  if (e.code === 'Space' || k === ' ') {
    if (!canPause() && !pauseOpen) return;
    e.preventDefault(); spaceHandled = true;
    if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
    if (!e.repeat) { if (pauseOpen) resumeGame(); else pauseGame(); }
    return;
  }
  if (k === 'p') { if (pauseOpen) resumeGame(); else pauseGame(); e.preventDefault(); }
  if ((k === 'r' || k === 'b') && !pauseOpen && !modalOpen() && talkCtl && !$('#talk').classList.contains('hidden')) { e.preventDefault(); if (k === 'r') talkCtl.again(); else talkCtl.back(); }
  if (k === 'escape') { if (pauseOpen) { if (modalDepth() > base.depth || (modalOpen() && !base.open)) closeModal(); else resumeGame(); } else pauseGame(); e.preventDefault(); }
});
addEventListener('keyup', e => { if (spaceHandled && (e.code === 'Space' || e.key === ' ')) { e.preventDefault(); spaceHandled = false; } });
addEventListener('visibilitychange', () => { if (document.hidden && running && !pauseOpen) pauseGame(); });

// ---------- sections book: CrPC and BNSS side by side ----------
function marked(t) { return esc(t).replace(/\[\[(.+?)\]\]/g, '<mark>$1</mark>'); }
function plain(t) { return t.replace(/\[\[|\]\]/g, ''); }
function pairHTML(p, focus) {
  const crpc = p.crpc ? `<div class="pcol old"><div class="lab">CrPC 1973</div><div class="no">${esc(p.crpc.no)}</div><div class="hd">${marked(p.crpc.head)}</div><div class="tx">${marked(p.crpc.text)}</div></div>`
    : '<div class="pcol old"><div class="lab">CrPC 1973</div><div class="tx muted">No matching provision. This is new in the BNSS.</div></div>';
  return `<div class="pair ${p.key === focus ? 'focus' : ''}" id="pair-${esc(p.key)}"><h3>${esc(p.title)}</h3><div class="pcols">
        <div class="pcol"><div class="lab">BNSS 2023</div><div class="no">${esc(p.bnss.no)}</div><div class="hd">${marked(p.bnss.head)}</div><div class="tx">${marked(p.bnss.text)}</div></div>
        ${crpc}
      </div><div class="pnote">${esc(p.note)}</div>${teacherForPair(p.key)}</div>`;
}
// a section on screen that has no word-for-word pair yet: its numbers, chapter, what the game taught, and the teacher
function cardHTML(c) {
  const notes = c.notes.length ? `<div class="tx">${c.notes.map(t => `<p>${esc(t)}</p>`).join('')}</div>` : '';
  return `<div class="pair card"><h3>BNSS s.${esc(c.n)}${c.old && c.old !== c.n ? ` <span class="muted">(old CrPC s.${esc(c.old)})</span>` : ''}</h3><div class="pcols"><div class="pcol"><div class="lab">${esc(c.chap || 'BNSS 2023')}</div>${notes || '<div class="tx muted">The game names this section here; its full text is not in the book yet.</div>'}</div></div>${notes ? '<div class="pnote">What the game teaches about it. The full text of this section is not in the book yet.</div>' : ''}${teacherHTML([c.n], { whole: false })}</div>`;
}
// the offences the game turns on: IPC beside BNS, word for word, with what each sets off under the BNSS
function offPairHTML(o, focus) {
  const pr = o.yrs ? procedureOf(o) : null;
  const facts = o.yrs ? `<div class="offfacts"><div><b>Punishment</b><span>BNS: ${esc(o.pNew)}</span><span class="old">IPC: ${esc(o.pOld)}</span></div><div><b>First Schedule</b><span>BNSS: ${esc(o.cNew)}</span><span class="old">CrPC: ${esc(o.cOld)}</span></div></div>
    <details class="offproc"><summary>What this offence sets off under the BNSS</summary><ul><li><b>Information:</b> ${esc(pr.fir)}</li><li><b>Preliminary enquiry:</b> ${esc(pr.pe)}</li><li><b>Arrest:</b> ${esc(pr.arrest)}</li><li><b>Default bail:</b> ${esc(pr.bail)}</li></ul></details>` : '';
  return `<div class="pair ${o.key === focus ? 'focus' : ''}" id="off-${esc(o.key)}"><h3>${esc(o.title)}</h3><div class="pcols">
        <div class="pcol"><div class="lab">BNS 2023</div><div class="no">${esc(o.bns.no)}</div><div class="hd">${marked(o.bns.head)}</div><div class="tx">${marked(o.bns.text)}</div></div>
        <div class="pcol old"><div class="lab">IPC 1860</div><div class="no">${esc(o.ipc.no)}</div><div class="hd">${marked(o.ipc.head)}</div><div class="tx">${marked(o.ipc.text)}</div></div>
      </div>${facts}<div class="pnote">${esc(o.note)}</div></div>`;
}
function offencesHTML(focus) {
  const jump = `<div class="offjump">${OFFGROUPS.map((g, i) => `<a href="#offg-${i}" data-offg="${i}">${esc(g)}</a>`).join('')}<a href="#offg-t" data-offg="t">Quick table</a></div>`;
  const groups = OFFGROUPS.map((g, i) => `<h3 class="bookep" id="offg-${i}">${esc(g)}</h3>` + OFFPAIRS.filter(o => o.group === g).map(o => offPairHTML(o, focus)).join('')).join('');
  const table = `<h3 class="bookep" id="offg-t">Quick table</h3><table class="offt"><tr><th>BNS</th><th>Old IPC</th><th>Offence</th><th>Punishment</th><th>First Schedule</th></tr>${OFFPAIRS.filter(o => o.pNew).map(o => [o.bns.no.replace(/^s\./, 'BNS ').replace(/ BNS$/, ''), o.ipc.no.replace(/^s\./, 'IPC ').replace(/ IPC$/, ''), o.title, o.pNew, o.cNew]).concat(OFFENCES.filter(r => /^BNS (109|78)/.test(r[0]))).map(r => `<tr>${r.map(x => `<td>${esc(x)}</td>`).join('')}</tr>`).join('')}</table>`;
  return `<p class="muted small">IPC 405 to 409, 415 to 424 and 463 to 477A, each beside its BNS section, with punishment and classification. The illustrations to these sections are left out.</p>${jump}${groups}${table}`;
}
// view: 'topic' (the sections being discussed now), 'all' (every section in the game) or 'offences'
function openBook({ back = null, view = 'topic', focus = null, keys = null, push = false, task = false } = {}) {
  noteBook();
  if (!task && !pauseOpen && canPause()) { pauseGame(); push = true; }
  let list = keys ? PAIRS.filter(p => keys.includes(p.key)) : topicPairs();
  const cards = keys ? [] : topicCards();
  if (!list.length && !cards.length) view = view === 'topic' ? 'all' : view;
  let body;
  if (view === 'topic') {
    const n = list.length + cards.length;
    body = `<p class="muted small">Showing ${n === 1 ? 'the section' : 'the sections'} on screen now.</p>` + cards.map(cardHTML).join('') + list.map(p => pairHTML(p, focus)).join('');
  } else if (view === 'all') {
    const eps = [...new Set(PAIRS.map(p => p.ep))];
    body = eps.map(e => { const E2 = EPISODES.find(x => x.id === e); return `<h3 class="bookep">Level ${E2 ? E2.num + ' · ' + esc(E2.title) : esc(e)}</h3>` + PAIRS.filter(p => p.ep === e).map(p => pairHTML(p, focus)).join(''); }).join('');
  } else body = offencesHTML(focus);
  const hasTopic = !!(list.length || cards.length) && (running || keys);
  const c = modal(`<div class="book"><h2>${view === 'offences' ? 'IPC ⇄ BNS: the offences' : 'CrPC ⇄ BNSS'}</h2><p class="muted small">Word for word from the bare Acts. Highlighted words are the ones that changed.</p>
    <div class="tabs">${hasTopic ? `<button class="btn small ${view === 'topic' ? 'on' : ''}" id="bkT">Sections now</button>` : ''}<button class="btn small ${view === 'all' ? 'on' : ''}" id="bkS">All sections in the game</button><button class="btn small ${view === 'offences' ? 'on' : ''}" id="bkO">The offences (IPC ⇄ BNS)</button></div>
    ${body}<div class="row"><span class="spacer"></span><button class="btn primary" id="bkBack">${task ? 'Done reading' : 'Back'}</button></div></div>`, { push, wide: true });
  const again = (v) => { closeModal(); openBook({ back, view: v, focus, keys, push: true, task }); };
  if (c.querySelector('#bkT')) c.querySelector('#bkT').onclick = () => again('topic');
  c.querySelector('#bkS').onclick = () => again('all');
  c.querySelector('#bkO').onclick = () => again('offences');
  c.querySelectorAll('[data-offg]').forEach(a => a.onclick = (e) => { e.preventDefault(); const el = document.getElementById('offg-' + a.dataset.offg); if (el) el.scrollIntoView({ block: 'start', behavior: 'smooth' }); });
  if (focus && view === 'offences') { const el = document.getElementById('off-' + focus); if (el) setTimeout(() => el.scrollIntoView({ block: 'start' }), 60); }
  if (focus && view === 'all') { const el = document.getElementById('pair-' + focus); if (el) setTimeout(() => el.scrollIntoView({ block: 'start' }), 60); }
  c.querySelector('#bkBack').onclick = () => { closeModal(); if (back) back(); };
}
$('#hudBook').onclick = () => document.dispatchEvent(new CustomEvent('sp:sections'));
$('#boardBook').onclick = () => openBook({ view: 'all' });
window.SP_BOOK = { PAIRS, plain };

// ---------- sections tracker: which BNSS sections the game covers, and which are left ----------
function openTracker(back = null, push = false) {
  const p = me();
  const built = EPISODES.filter(e => e.load).map(e => e.id);
  const inGame = new Set(), met = new Set(), byEp = {};
  for (const id of built) for (const n of (COVER[id] || [])) { inGame.add(n); (byEp[n] ||= []).push(id); if (p && p.best && p.best[id]) met.add(n); }
  const leftN = TOTAL - inGame.size;
  const mast = { mastered: 0, tested: 0, seen: 0 }; for (const n of inGame) { const st = stateOf(n); if (st) mast[st]++; }
  const chip = (n) => { const st = inGame.has(n) ? stateOf(n) : ''; const cls = st === 'mastered' ? 'mast' : st === 'tested' ? 'tested' : (met.has(n) || st === 'seen') ? 'met' : inGame.has(n) ? 'ingame' : ''; const t = inGame.has(n) ? `s.${n} BNSS${CRPC[n] ? ' (CrPC ' + CRPC[n] + ')' : ''} · Level ${byEp[n].map(x => x.slice(2)).join(', ')}` : `s.${n} BNSS · not in the game yet`; return `<span class="sc ${cls}" title="${esc(t)}">${n}</span>`; };
  const rows = CHAPTERS.map(([ch, name, a, b]) => {
    let k = 0; const cells = []; for (let n = a; n <= b; n++) { cells.push(chip(n)); if (inGame.has(n)) k++; }
    return `<div class="trow"><div class="tch"><b>Chapter ${ch}</b> ${esc(name)} <span class="muted small">ss.${a} to ${b} · ${k} of ${b - a + 1} in the game</span></div><div class="tcells">${cells.join('')}</div></div>`;
  }).join('');
  const list = [...inGame].sort((x, y) => x - y).map(n => `<tr><td>s.${n}</td><td>${CRPC[n] ? 's.' + CRPC[n] : 'new'}</td><td>Level ${byEp[n].map(x => x.slice(2)).join(', ')}</td><td>${({ mastered: 'Mastered', tested: 'Tested', seen: 'Seen' })[stateOf(n)] || (met.has(n) ? 'Seen' : 'Not yet played')}</td></tr>`).join('');
  const c = modal(`<div class="tracker"><h2>Sections tracker</h2>
    <p><b>${inGame.size}</b> of ${TOTAL} BNSS sections are in the game so far, across ${built.length} levels. <b>${met.size}</b> of them are in levels you have solved. <b>${leftN}</b> are left for the classes still to come.</p>
    <p>Mastery: <b>${mast.mastered}</b> mastered, <b>${mast.tested}</b> tested, <b>${mast.seen}</b> seen only. A section is mastered once you get it right in revision a day and a week later, without the book.</p>
    <div class="legend"><span class="sc mast">n</span> mastered <span class="sc tested">n</span> tested <span class="sc met">n</span> seen <span class="sc ingame">n</span> in the game, not met yet <span class="sc">n</span> not in the game yet</div>
    ${rows}
    <h3>Covered sections, with the old CrPC number</h3><table class="offt"><tr><th>BNSS</th><th>CrPC</th><th>Where</th><th>You</th></tr>${list}</table>
    <h3>Other Acts the game touches</h3><table class="offt">${OTHER.map(o => `<tr><td>${esc(o[0])}</td><td>${esc(o[1])}</td><td>Level ${o[2].slice(2)}</td></tr>`).join('')}</table>
    <div class="row"><span class="spacer"></span><button class="btn primary" id="trBack">${back || push ? 'Back' : 'Close'}</button></div></div>`, { push, wide: true });
  c.querySelector('#trBack').onclick = () => { closeModal(); if (back) back(); };
}

// ---------- start ----------
window.SP = { get S() { return S; }, openTracker, openBook, startEpisode: (id, rs) => startEpisode(EPISODES.find(e => e.id === id), rs) };
document.fonts && document.fonts.ready.then(() => {});
setTimeout(showTitle, 300);
