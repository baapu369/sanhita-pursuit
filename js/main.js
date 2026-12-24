// Sanhita Pursuit — title, inspectors, case board, settings, film library, results.
// © 2026 Aristotle. All rights reserved.
import { init, setScene, flyCam, clearTweens, setPaused, untilResumed } from './engine.js';
import E from './engine.js';
import { settings, unlockAudio, unlockSpeech, applyVolumes, setMusic, say, stop, sfx, CAST, registerClips, pauseAudio, resumeMusic } from './audio.js';
import { PAIRS, OFFENCES } from './data/sections.js';
import { $, esc, modal, closeModal, toast, hidePanel, starsSVG } from './ui.js';
import { buildCity } from './world/city.js';
import { playFilm } from './film.js';
import { EPISODES } from './data/episodes.js';

const KEY = 'sanhita-pursuit-v1';
let S = load();
function load() { try { return JSON.parse(localStorage.getItem(KEY)) || null; } catch (e) { return null; } }
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* private mode */ } }
if (!S) S = { players: [], cur: -1, mode: 'learn', settings: {} };
Object.assign(settings, S.settings || {});
const me = () => S.players[S.cur];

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
  const p = me();
  $('#boardWho').textContent = `Inspector ${p.name} · ${S.mode === 'challenge' ? 'Challenge mode' : 'Learn mode'}`;
  $('#episodes').innerHTML = EPISODES.map(ep => {
    const best = p.best[ep.id];
    const state = ep.load ? (best ? `Solved · ${best.stars} star${best.stars > 1 ? 's' : ''} · best ${best.score} pts` : 'Open the file') : ep.next ? 'Built after your go-ahead' : 'Coming with the next lessons';
    return `<button class="epcard ${ep.load ? '' : 'locked'} ${ep.next ? 'next' : ''}" data-id="${ep.id}" ${ep.load ? '' : 'aria-disabled="true"'}><span class="n">EPISODE ${ep.num} · ${esc(ep.cls)}</span><b>${esc(ep.title)}</b><span class="c">${esc(ep.topics)}</span>${ep.sections ? `<span class="s">${esc(ep.sections)}</span>` : ''}<span class="st">${state}</span></button>`;
  }).join('');
  document.querySelectorAll('.epcard').forEach(b => b.onclick = () => { const ep = EPISODES.find(e => e.id === b.dataset.id); if (ep.load) startEpisode(ep); else toast(ep.next ? 'This episode is designed and will be built next.' : 'This lesson is added with the next set of classes.'); });
}
$('#boardTitle').onclick = showTitle;
$('#boardSettings').onclick = openSettings;
$('#boardFilms').onclick = openLibrary;

// ---------- settings ----------
function openSettings() {
  const c = modal(`<h2>Voice and sound</h2>
    <div class="setrow"><span>Character voices</span><div class="seg" id="sNar"><button data-v="1">On</button><button data-v="0">Off (captions only)</button></div></div>
    <div class="setrow"><span>Voice speed</span><input type="range" id="sRate" min="0.9" max="1.1" step="0.05" value="${settings.rate}"></div>
    <div class="setrow"><span>Music</span><input type="range" id="sMus" min="0" max="1" step="0.05" value="${settings.music}"></div>
    <div class="setrow"><span>Sound effects</span><input type="range" id="sSfx" min="0" max="1" step="0.05" value="${settings.sfx}"></div>
    <div class="row"><button class="btn" id="sTest">Test voice</button><span class="spacer"></span><button class="btn primary" id="sDone">Done</button></div>`);
  const seg = c.querySelector('#sNar');
  const paint = () => seg.querySelectorAll('button').forEach(b => b.classList.toggle('on', (+b.dataset.v === 1) === settings.narrate));
  paint();
  seg.onclick = e => { const b = e.target.closest('button'); if (!b) return; settings.narrate = b.dataset.v === '1'; paint(); persist(); };
  c.querySelector('#sRate').oninput = e => { settings.rate = +e.target.value; persist(); };
  c.querySelector('#sMus').oninput = e => { settings.music = +e.target.value; applyVolumes(); persist(); };
  c.querySelector('#sSfx').oninput = e => { settings.sfx = +e.target.value; applyVolumes(); persist(); };
  c.querySelector('#sTest').onclick = () => { unlockAudio(); say('Then we answer every hole with the exact words of the law. In this case, every word matters.', { who: 'meera', force: true }); };
  c.querySelector('#sDone').onclick = () => { stop(); closeModal(); };
}
function persist() { S.settings = { narrate: settings.narrate, rate: settings.rate, music: settings.music, sfx: settings.sfx }; save(); }

// ---------- dialogue bar ----------
let talkToken = 0;
function talk(lines) {
  const my = ++talkToken;
  const bar = $('#talk');
  return (async () => {
    for (const l of lines) {
      if (my !== talkToken) return;
      const c = CAST[l.who] || CAST.meera;
      $('#talkWho').textContent = c.name; $('#talkWho').style.color = c.color; $('#talkText').textContent = l.text;
      $('#talkNext').classList.remove('hidden');
      bar.classList.remove('hidden');
      await new Promise(res => { let done = false; const fin = () => { if (!done) { done = true; res(); } }; $('#talkNext').onclick = () => { sfx.click(); stop(); fin(); };
        const speak = () => { const ep0 = E.pauseEpoch; say(l.text, { who: l.who }).then(() => { if (done) return; if (E.pauseEpoch !== ep0 || E.paused) untilResumed().then(speak); else setTimeout(fin, 500); }); };
        speak(); });
    }
    if (my === talkToken) bar.classList.add('hidden');
  })();
}
let capT = null;
function caption(l) {
  const my = ++talkToken;
  const c = CAST[l.who] || CAST.meera;
  $('#talkWho').textContent = c.name; $('#talkWho').style.color = c.color; $('#talkText').textContent = l.text;
  $('#talkNext').classList.add('hidden');
  $('#talk').classList.remove('hidden');
  clearTimeout(capT); capT = setTimeout(() => { if (my === talkToken) $('#talk').classList.add('hidden'); }, Math.max(4000, l.text.split(' ').length * 420));
}

// ---------- playing an episode ----------
let running = null;
async function startEpisode(ep) {
  hideAll(); bgOn = false;
  const mod = await ep.load();
  const tally = {}; let score = 0, esc2 = 0, quitFns = [];
  const p = me();
  $('#hud').classList.remove('hidden');
  $('#hudEp').textContent = `Ep ${ep.num} · ${ep.title}`;
  const setScore = () => { $('#hudScore').textContent = score; };
  const setEsc = () => { $('#hudEsc').style.width = Math.min(100, esc2) + '%'; };
  score = 0; esc2 = 0; setScore(); setEsc();
  const G = {
    mode: S.mode,
    hud: (on) => $('#hud').classList.toggle('hidden', !on),
    objective: (t) => { $('#hudObj').textContent = t; },
    score: (n) => { score = Math.max(0, score + n); setScore(); },
    escape: (n) => { esc2 = Math.min(100, esc2 + n); setEsc(); },
    record: (cat, ok) => { const r = tally[cat] ||= { ok: 0, n: 0 }; r.n++; if (ok) r.ok++; },
    toast: (t) => toast(t, 4200),
    caption, talk,
    filmSeen: (k) => { p.films ||= {}; p.films[ep.id + ':' + k] = 1; save(); },
    onQuit: (f) => quitFns.push(f),
  };
  const token = {}; running = token;
  token.quit = () => { quitFns.forEach(f => f()); };
  try {
    const res = await mod.run(G);
    if (running !== token) return;
    running = null;
    $('#hud').classList.add('hidden');
    showResults(ep, mod, tally, score, esc2, () => { res.dispose(); showBoard(); });
  } catch (e) { console.error(e); if (running === token) { running = null; toast('Something went wrong. Back to the case board.'); showBoard(); } }
}
$('#hudMenu').onclick = () => {
  const c = modal(`<h2>Menu</h2><p class="muted">The case keeps running in the background.</p><div class="row"><button class="btn" id="mSet">Voice and sound</button><button class="btn" id="mQuit">Leave the case (progress in this episode is lost)</button><span class="spacer"></span><button class="btn primary" id="mBack">Back to the case</button></div>`);
  c.querySelector('#mSet').onclick = openSettings;
  c.querySelector('#mBack').onclick = closeModal;
  c.querySelector('#mQuit').onclick = () => { closeModal(); if (running) { running.quit(); running = null; } stop(); hidePanel(); clearTweens(); ['#film', '#talk', '#carry', '#sortTimer', '#chaseHud'].forEach(s => $(s).classList.add('hidden')); location.reload(); };
};

const PART_NAMES = { arches: 'Three roads to court (sorting the files)', forum: 'Where the victim goes (Sakiri Vasu)', affidavit: 'Affidavit under s.175(3) BNSS', balance: 'Balancing of interests', bareact: 's.528 rebuilt word by word, with no mistakes', duel: 'Inherent power duel (s.528)', chase: 'Sea link chase' };
function showResults(ep, mod, tally, score, escv, onDone) {
  let ok = 0, n = 0; for (const k in tally) { ok += tally[k].ok; n += tally[k].n; }
  const acc = n ? ok / n : 0;
  const stars = acc >= 0.9 ? 3 : acc >= 0.7 ? 2 : 1;
  const p = me(); const prev = p.best[ep.id];
  if (!prev || score > prev.score) p.best[ep.id] = { score, stars: Math.max(stars, prev?.stars || 0) }; else prev.stars = Math.max(prev.stars, stars);
  save(); setMusic('calm');
  const rows = Object.keys(tally).map(k => `<tr><td>${esc(PART_NAMES[k] || k)}</td><td>${tally[k].ok} of ${tally[k].n}</td></tr>`).join('');
  const c = modal(`<h2 class="center">Case closed: ${esc(ep.title)}</h2>${starsSVG(stars)}<div class="bigscore">${score}</div><p class="center muted">points · ${ok} of ${n} answers right · Kaagaz's escape meter ${Math.round(escv)}%</p>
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


// ---------- pause ----------
let pauseOpen = false;
function pauseGame() {
  if (pauseOpen || (!running && $('#film').classList.contains('hidden'))) return;
  pauseOpen = true; setPaused(true); pauseAudio();
  const c = modal(`<div class="pausecard"><h2>Paused</h2><p class="muted">Everything has stopped: the clock, the arguments, the chase and the voices. Take your time.</p>
    <div class="row"><button class="btn primary big" id="pResume">Resume</button></div>
    <div class="row"><button class="btn" id="pBook">CrPC ⇄ BNSS sections</button><button class="btn" id="pSet">Voice and sound</button></div>
    <div class="row"><button class="btn ghost" id="pQuit">Leave the case (progress in this episode is lost)</button></div></div>`);
  c.querySelector('#pResume').onclick = resumeGame;
  c.querySelector('#pBook').onclick = () => openBook({ back: () => { pauseOpen = false; pauseGame(); } });
  c.querySelector('#pSet').onclick = () => { openSettings(); const d = $('#sDone'); if (d) d.onclick = () => { stop(); pauseOpen = false; pauseGame(); }; };
  c.querySelector('#pQuit').onclick = () => { location.reload(); };
}
function resumeGame() {
  closeModal(); pauseOpen = false; setPaused(false); resumeMusic(); sfx.click();
}
$('#hudPause').onclick = pauseGame; $('#talkPause').onclick = pauseGame; $('#chasePause').onclick = pauseGame;
document.addEventListener('sp:pause', pauseGame);
document.addEventListener('sp:sections', () => { if (running || !$('#film').classList.contains('hidden')) { pauseGame(); openBook({ back: () => { pauseOpen = false; pauseGame(); } }); } else openBook({}); });
addEventListener('keydown', e => {
  if (e.target && e.target.tagName === 'INPUT') return;
  const k = e.key.toLowerCase();
  if (k === 'p' || k === 'escape') { if (pauseOpen) { if ($('#pResume')) resumeGame(); } else pauseGame(); e.preventDefault(); }
});
addEventListener('visibilitychange', () => { if (document.hidden && running && !pauseOpen) pauseGame(); });

// ---------- sections book: CrPC and BNSS side by side ----------
function marked(t) { return esc(t).replace(/\[\[(.+?)\]\]/g, '<mark>$1</mark>'); }
function plain(t) { return t.replace(/\[\[|\]\]/g, ''); }
function openBook({ back = null, tab = 'sections' } = {}) {
  if (!pauseOpen && (running || !$('#film').classList.contains('hidden'))) { pauseGame(); }
  const body = tab === 'sections'
    ? PAIRS.map(p => `<div class="pair"><h3>${esc(p.title)}</h3><div class="pcols">
        <div class="pcol"><div class="lab">BNSS 2023</div><div class="no">${esc(p.bnss.no)}</div><div class="hd">${esc(p.bnss.head)}</div><div class="tx">${marked(p.bnss.text)}</div></div>
        <div class="pcol old"><div class="lab">CrPC 1973</div><div class="no">${esc(p.crpc.no)}</div><div class="hd">${esc(p.crpc.head)}</div><div class="tx">${marked(p.crpc.text)}</div></div>
      </div><div class="pnote">${esc(p.note)}</div></div>`).join('')
    : `<table class="offt"><tr><th>BNS</th><th>Old IPC</th><th>Offence</th><th>Punishment</th><th>First Schedule</th></tr>${OFFENCES.map(r => `<tr>${r.map(x => `<td>${esc(x)}</td>`).join('')}</tr>`).join('')}</table>`;
  const c = modal(`<div class="book"><h2>CrPC ⇄ BNSS</h2><p class="muted small">Word for word from the bare Acts. Highlighted words are the ones that changed.</p>
    <div class="tabs"><button class="btn small ${tab === 'sections' ? 'on' : ''}" id="bkS">Sections in this game</button><button class="btn small ${tab === 'offences' ? 'on' : ''}" id="bkO">The offences (BNS ⇄ IPC)</button></div>
    ${body}<div class="row"><span class="spacer"></span><button class="btn primary" id="bkBack">${back ? 'Back' : 'Close'}</button></div></div>`);
  c.querySelector('#bkS').onclick = () => openBook({ back, tab: 'sections' });
  c.querySelector('#bkO').onclick = () => openBook({ back, tab: 'offences' });
  c.querySelector('#bkBack').onclick = () => { closeModal(); if (back) back(); };
}
$('#hudBook').onclick = () => document.dispatchEvent(new CustomEvent('sp:sections'));
$('#boardBook').onclick = () => openBook({});
window.SP_BOOK = { PAIRS, plain };

// ---------- start ----------
window.SP = { S, startEpisode: (id) => startEpisode(EPISODES.find(e => e.id === id)) };
document.fonts && document.fonts.ready.then(() => {});
setTimeout(showTitle, 300);
