// Sanhita Pursuit — recorded voices, browser speech fallback, music and sound effects made in code
// © 2026 Aristotle. All rights reserved.
import { shown } from './data/crpcnotes.js?v=afa6d0a5';
export const settings = {
  voice: 'recorded', rate: 1.12, narrate: true, music: 0.35, sfx: 0.8, muted: false,
  voiceSrc: 'device', // 'device' (default): Edge's natural Indian English voices when present, else the recordings; 'recorded': always the recordings
};

// ================= Narration =================
const synth = typeof speechSynthesis !== 'undefined' ? speechSynthesis : null;
let voices = [];
let chosen = null;
let token = 0;
const PREFS = {
  female: [/neerja/i, /heera/i, /aditi/i, /veena/i, /isha/i, /kajal/i],
  male: [/prabhat/i, /ravi/i, /hemant/i, /rishi/i],
};
function loadVoices() { if (synth) { voices = synth.getVoices(); pickVoice(); } }
if (synth) { loadVoices(); synth.onvoiceschanged = loadVoices; }

export function pickVoice() {
  chosen = null;
  if (!voices.length) return null;
  const want = settings.voice === 'male' ? 'male' : 'female';
  const other = want === 'male' ? 'female' : 'male';
  const isIN = v => /en[-_]IN/i.test(v.lang) || /india/i.test(v.name);
  for (const re of PREFS[want]) { const v = voices.find(v => re.test(v.name) && (isIN(v) || /en/i.test(v.lang))); if (v) return (chosen = v); }
  // any Indian English voice that is not clearly the other gender
  const inVoices = voices.filter(isIN);
  const notOther = inVoices.find(v => !PREFS[other].some(re => re.test(v.name)));
  if (notOther) return (chosen = notOther);
  if (inVoices.length) return (chosen = inVoices[0]);
  const en = voices.filter(v => /^en/i.test(v.lang));
  const fem = /female|zira|aria|jenny|sonia|libby|samantha|karen|moira|tessa|serena|hazel|susan/i;
  const mal = /\bmale\b|david|guy|ryan|daniel|george|alex|fred|mark/i;
  if (want === 'female') return (chosen = en.find(v => fem.test(v.name)) || en[0] || voices[0]);
  return (chosen = en.find(v => mal.test(v.name) && !/female/i.test(v.name)) || en[0] || voices[0]);
}
// ---- this device's own Indian English voices (Edge: Neerja, Prabhat; Windows: Heera, Ravi; Android: Google English India) ----
export const FEMALE = new Set(['meera', 'mag', 'pp', 'vidhi', 'cjm', 'asha']);
const isIN = v => /en[-_]IN/i.test(v.lang) || /india/i.test(v.name);
const FEM_RE = /neerja|heera|aditi|veena|isha|kajal|swara|female/i, MAL_RE = /prabhat|ravi|hemant|rishi|madhur|\bmale/i;
export function indianVoices() {
  if (!synth) return [];
  if (!voices.length) voices = synth.getVoices();
  const list = voices.filter(isIN);
  // natural (online) voices first: they sound far better
  return list.sort((a, b) => (/natural|online/i.test(b.name) ? 1 : 0) - (/natural|online/i.test(a.name) ? 1 : 0));
}
// Natural (online) voices only: Edge's Neerja and Prabhat, or Google's English (India). Older offline voices
// such as Heera and Ravi sound robotic, so the recordings play instead of them.
const NATURAL = v => /natural|online|google/i.test(v.name);
export function naturalIndian() { return indianVoices().filter(v => /en[-_]IN/i.test(v.lang) && NATURAL(v)); }
export function usingDevice() {
  if (settings.voiceSrc !== 'device') return false;
  return naturalIndian().length > 0;
}
// A few minor characters use Edge's Hindi voices (they read English with an Indian accent) for variety.
const HINDI_FOR = { munna: /madhur/i, sho: /madhur/i, crowd: /madhur/i, asha: /swara/i };
const FEM_EN = /neerja|aashi|ananya|kavya|heera|female/i, MAL_EN = /prabhat|aarav|kunal|rehaan|arjun|ravi|\bmale/i;
function deviceVoiceFor(who) {
  const nat = naturalIndian(); if (!nat.length) return null;
  const k = who || 'meera';
  if (HINDI_FOR[k]) { const h = voices.find(v => HINDI_FOR[k].test(v.name) && /hi[-_]IN/i.test(v.lang) && NATURAL(v)); if (h) return { v: h, shift: 0 }; }
  const fem = FEMALE.has(k);
  const want = nat.filter(v => (fem ? FEM_EN.test(v.name) && !/\bmale/i.test(v.name.replace(/female/i, '')) : MAL_EN.test(v.name) && !/female/i.test(v.name)));
  const pool = want.length ? want : nat;
  const keys = Object.keys(CAST).filter(c => FEMALE.has(c) === fem && !HINDI_FOR[c]);
  const v = pool[Math.max(0, keys.indexOf(k)) % pool.length];
  const shift = want.length ? 0 : (fem ? 0.22 : -0.25);
  return { v, shift };
}
export function voiceInfo() {
  if (!synth) return { ok: false, text: 'This browser has no speech engine, so the recordings play.' };
  if (!voices.length) loadVoices();
  const nat = naturalIndian();
  const names = nat.map(v => v.name.replace(/^Microsoft /, '').replace(/ Online \(Natural\)/, '').replace(/ - .*$/, '')).slice(0, 4).join(', ');
  if (settings.voiceSrc !== 'device') return { ok: true, indian: false, text: nat.length ? `Using the game's recordings. This browser also has natural Indian voices: ${names}.` : "Using the game's recordings." };
  if (nat.length) return { ok: true, indian: true, text: `Using this browser's natural Indian English voices: ${names}.` };
  return { ok: false, text: "No natural Indian English voice on this device, so the game's recordings play, and the device's own voice reads any line without a recording. For Indian voices on a tablet or phone, add English (India) in the device's text-to-speech settings. On a computer, Microsoft Edge has Neerja and Prabhat." };
}

// How a line with section numbers is read aloud by a device voice: "175(3) (CrPC 156(3))" -> "175 3, old C R P C 156 3,"
export function lawSpoken(text) {
  let t = shown(String(text));
  for (let i = 0; i < 3; i++) t = t.replace(/(\d+[A-Z]{0,2})\((\d+[A-Za-z]?)\)/g, '$1 $2');
  return t
    .replace(/\((?:old )?CrPC ([^()]*)\)/g, ', old C R P C $1,')
    .replace(/\((?:old )?IPC ([^()]*)\)/g, ', old I P C $1,')
    .replace(/\((?:old )?(?:Evidence Act|IEA) ([^()]*)\)/g, ', old Evidence Act $1,')
    .replace(/\bCrPC\b/g, 'C R P C').replace(/\bss\.\s?(?=\d)/g, 'sections ').replace(/\bs\.\s?(?=\d)/g, 'section ')
    .replace(/\br\/w\b/gi, 'read with').replace(/\bu\/s\b/gi, 'under section');
}
// Turn written text into words the speech engine reads correctly
const ROMAN = { i: 'one', ii: 'two', iii: 'three', iv: 'four', v: 'five', vi: 'six', vii: 'seven', viii: 'eight', ix: 'nine', x: 'ten' };
export function speakable(text) {
  return String(text)
    .replace(/\s+/g, ' ')
    // fill-in blanks and symbols that speech engines read out letter by letter ("underscore underscore")
    .replace(/_{2,}/g, ' blank, ').replace(/_/g, ' ').replace(/…|\.{3,}/g, ', ')
    .replace(/\s*(→|->|⟶)\s*/g, ', gives, ').replace(/\s+\+\s+/g, ' plus ')
    .replace(/(\d)\s*×/g, '$1 times').replace(/−\s*(\d)/g, ' minus $1')
    .replace(/[×·•▲▼★☆—|*#=<>\[\]{}\\\/^~`"]/g, ' ')
    .replace(/\bCO2\b/g, 'carbon dioxide').replace(/\bO2\b/g, 'oxygen').replace(/\bN2\b/g, 'nitrogen').replace(/\bH2O\b/g, 'water')
    .replace(/\be\.g\./gi, 'for example').replace(/\bi\.e\./gi, 'that is').replace(/\betc\./gi, 'et cetera')
    .replace(/\bDr\./g, 'Doctor').replace(/\bMr\./g, 'Mister').replace(/\bMrs\./g, 'Missis')
    .replace(/\bQ(\d+)\b/g, 'Question $1')
    .replace(/\b(\d{1,2}),00,000\b/g, '$1 lakh').replace(/\bSI\b/g, 'S I').replace(/\bCGS\b/g, 'C G S').replace(/\bMKS\b/g, 'M K S')
    .replace(/(\d)\s*N\b/g, '$1 newtons').replace(/(\d),(\d{3})\b/g, '$1$2')
    .replace(/\((i{1,3}|iv|v|vi{1,3}|ix|x)\)/g, (m, r) => `part ${ROMAN[r]}`)
    .replace(/(\d)\s*km\b/g, '$1 kilometres')
    .replace(/(\d)\s*°\s*C\b/g, '$1 degrees Celsius')
    // 78.10 -> "78 point 1 0" so no full stop is left inside a number
    .replace(/(\d+)\.(\d+)/g, (m, a, b) => `${a} point ${b.split('').join(' ')}`)
    .replace(/(\d)\s*[–-]\s*(\d)/g, '$1 to $2')
    .replace(/%/g, ' percent')
    .replace(/[()]/g, ', ')
    .replace(/\s+([,.!?:;])/g, '$1').replace(/,\s*([,.!?])/g, '$1').replace(/^\s*,\s*/, '').replace(/,\s*$/, '').replace(/\s+/g, ' ').trim();
}
// Split into short pieces: whole sentences, and long sentences again at commas,
// because some browsers cut off a single long utterance part-way.
function sentences(text, max = 180) {
  const out = [];
  for (const sen of text.split(/(?<=[.!?])\s+/)) {
    if (sen.length <= max) { if (sen.trim()) out.push(sen.trim()); continue; }
    let buf = '';
    for (const bit of sen.split(/(?<=[,;:])\s+/)) {
      if (buf && (buf + ' ' + bit).length > max) { out.push(buf); buf = bit; } else buf = buf ? buf + ' ' + bit : bit;
    }
    if (buf.trim()) out.push(buf.trim());
  }
  return out.length ? out : [text];
}
function readTime(text) { return Math.min(14, 1.2 + text.split(' ').length * 0.36 / settings.rate); }

// Speak text; resolves when finished (or after reading time if speech is unavailable/off)
const live = new Set(); // keep utterances referenced so Chrome does not drop them mid-speech
// ---- recorded character voices (Kokoro clips made ahead of time) ----
// CLIPS: { [text]: { who, f: 'file for female narrator', m: 'file for male narrator' } or { who, a: 'file' } }
const CLIPS = {};
export function registerClips(map) { Object.assign(CLIPS, map); }
export const CAST = {
  meera: { name: 'ACP Meera Rane', pitch: 1.05, rate: 1, color: '#7fd3ff' },
  kaagaz: { name: 'Kaagaz', pitch: 0.8, rate: 1.02, color: '#ffb347' },
  judge: { name: 'Justice Kulkarni', pitch: 0.7, rate: 0.9, color: '#e6e6e6' },
  mag: { name: 'The Magistrate', pitch: 1.1, rate: 0.95, color: '#c9b6ff' },
  sho: { name: 'SHO Pawar', pitch: 0.6, rate: 0.95, color: '#d9c27a' },
  desh: { name: 'Mr Deshmukh', pitch: 0.9, rate: 1, color: '#9fe3a0' },
  crowd: { name: 'The crowd', pitch: 0.9, rate: 1.1, color: '#ff7b7b' },
  pp: { name: 'Adv. Sunita Joshi, Public Prosecutor', pitch: 1.0, rate: 1, color: '#9fd0ff' },
  def: { name: 'Adv. Vikram Shirke, for the defence', pitch: 0.85, rate: 1.05, color: '#ff9f7a' },
  vidhi: { name: 'Vidhi, the robot tutor', pitch: 1.2, rate: 0.98, color: '#7fe3ff' },
  sj: { name: 'The Sessions Judge', pitch: 0.7, rate: 0.9, color: '#e6e6e6' },
  cjm: { name: 'The Chief Judicial Magistrate', pitch: 0.95, rate: 0.95, color: '#d6c2ff' },
  munna: { name: 'Munna Stamp', pitch: 0.9, rate: 1.05, color: '#ffcf70' },
  asha: { name: 'Asha Patil', pitch: 1.1, rate: 1, color: '#a8f0c0' },
  amicus: { name: 'Mr. Anand Rao, Senior Advocate, amicus curiae', pitch: 0.8, rate: 0.98, color: '#c8b8ff' },
};
let srcNode = null;
// How far the voice has got through the line now playing, 0 to 1, or null before it starts. The dialogue bar
// follows this, so the words on screen never run ahead of the voice.
let prog = null, ana = null, anaBuf = null, lastWord = 0;
export function voiceProgress() {
  const p = prog;
  if (!p || p.my !== token) return null;
  if (p.kind === 'clip') return ctx ? Math.max(0, Math.min(1, (ctx.currentTime - p.t0) / (p.dur || 1))) : null;
  if (p.kind === 'time') return Math.min(1, (performance.now() - p.t0) / p.dur);
  if (!p.started) return null;
  const st = p.st; let before = 0; for (let k = 0; k < st.i && k < p.lens.length; k++) before += p.lens[k];
  if (p.bound) return Math.min(1, (before + st.word) / p.total);
  // a voice that reports no word positions: estimate from the time since it began
  const est = (0.6 + p.words * 0.4 / (settings.rate || 1)) * 1000;
  return Math.min(0.98, (performance.now() - p.started) / est);
}
// How open a speaking mouth should be now, 0 to 1: the loudness of a recorded line, or the rhythm of the
// device voice's words.
export function mouthLevel() {
  if (clipOn && ana && anaBuf) {
    ana.getByteTimeDomainData(anaBuf);
    let sum = 0; for (let k = 0; k < anaBuf.length; k += 4) { const v = (anaBuf[k] - 128) / 128; sum += v * v; }
    return Math.min(1, Math.sqrt(sum / (anaBuf.length / 4)) * 5.5);
  }
  if (synth && synth.speaking && !synth.paused) {
    const t = performance.now(), since = t - lastWord;
    const beat = Math.abs(Math.sin(t * 0.021)) * (0.55 + 0.45 * Math.abs(Math.sin(t * 0.0071)));
    return Math.min(1, 0.15 + beat * 0.7 + (since < 180 ? 0.25 : 0));
  }
  return 0;
}
// Each character's lines are joined into a few sound files; a clip is [file, start, length].
// Decoded files are kept in a small cache, so a phone never holds them all at once.
const bufs = new Map(); // file -> Promise<AudioBuffer|null>
const MAX_BUFS = 5;
function loadBuf(file) {
  if (!ctx) return Promise.resolve(null);
  if (bufs.has(file)) { const v = bufs.get(file); bufs.delete(file); bufs.set(file, v); return v; }
  const pr = fetch(file).then(r => (r.ok ? r.arrayBuffer() : null))
    .then(ab => (ab ? new Promise((ok, no) => ctx.decodeAudioData(ab, ok, no)) : null)).catch(() => null);
  bufs.set(file, pr);
  while (bufs.size > MAX_BUFS) bufs.delete(bufs.keys().next().value);
  return pr;
}
// fetch the sound files that these lines use, so the first ones start without a gap
export function preloadClips(texts) { const files = new Set(); for (const t of texts) { const c = clipFor(t); if (c) files.add(c[0]); } [...files].slice(0, MAX_BUFS - 1).forEach(loadBuf); }
export function unlockVoice() { /* clips play through the Web Audio context, which a tap already unlocks */ }
export function clipDur(text, who) { const c = clipFor(text, who); return c ? c[2] / Math.max(0.88, Math.min(1.12, settings.rate || 1)) : 0; }
function clipFor(text, who) {
  const t = String(text).trim();
  const c = (who && CLIPS[who + '|' + t]) || CLIPS[t]; if (!c) return null;
  if (who && c.who !== who) return null;
  const v = c.a || null;
  return Array.isArray(v) ? v : v ? [v, 0, 0] : null;
}
function playClip(clip, my) {
  if (!ctx) return Promise.resolve(null);
  if (ctx.state === 'suspended') ctx.resume().catch(() => {});
  const [file, off, len] = clip;
  return loadBuf(file).then(buf => new Promise(res => {
    if (my !== token) return res(false);
    if (!buf) return res(null); // fall back to the browser voice
    const s = ctx.createBufferSource(); s.buffer = buf;
    const rate = Math.max(0.88, Math.min(1.12, settings.rate || 1));
    s.playbackRate.value = rate;
    const g = ctx.createGain(); g.gain.value = 1.0; s.connect(g); g.connect(master);
    try { if (!ana) { ana = ctx.createAnalyser(); ana.fftSize = 512; anaBuf = new Uint8Array(ana.fftSize); } g.connect(ana); } catch (e) { /* no analyser */ }
    let done = false;
    const end = (v) => { if (done) return; done = true; clipOn = false; clearInterval(poll); clearTimeout(cut); try { s.stop(); } catch (e) { /* ignore */ } res(v); };
    s.onended = () => end(my === token);
    const t0 = ctx.currentTime, maxT = (len || buf.duration) / rate + 1.5;
    const poll = setInterval(() => { if (my !== token) end(false); else if (ctx.currentTime - t0 > maxT) end(true); }, 80); // safety net in audio time
    srcNode = s; clipOn = true;
    if (len > 0) { s.start(0, off, len); } else s.start();
    prog = { my, kind: 'clip', t0: ctx.currentTime, dur: (len || buf.duration) / rate };
    const cut = null;
  }));
}
// speak several lines in a row, each with its own character
export async function sayLines(lines, opts = {}) {
  let first = true;
  for (const l of lines) {
    if (!l || !l.text) continue;
    const ok = await say(l.text, { ...opts, who: l.who || 'meera', chain: !first });
    first = false;
    if (!ok) return false;
  }
  return true;
}
export function say(text, { force = false, who = null, chain = false } = {}) {
  const wasBusy = !!(synth && (synth.speaking || synth.pending));
  if (!chain) stop();
  const my = chain ? token : ++token;
  if (!text) return Promise.resolve();
  const silent = () => { prog = { my, kind: 'time', t0: performance.now(), dur: readTime(text) * 1000 }; return new Promise(res => setTimeout(() => res(my === token), readTime(text) * 1000)); };
  if (!clipFor(text, who)) (globalThis.__missing ||= new Map()).set(String(text).trim(), who || 'meera');
  if (settings.muted || (!settings.narrate && !force)) return silent();
  const file = usingDevice() ? null : clipFor(text, who);
  if (file) return playClip(file, my).then(r => (r === null ? (my === token ? tts() : false) : r));
  return tts();
  function tts() {
  // some tablets list no voices until later; the line is then spoken in the device's default voice
  if (!synth) return silent();
  if (!voices.length) loadVoices();
  if (!chosen) pickVoice();
  const cast = CAST[who] || CAST.meera;
  const dev = usingDevice();
  // Natural voices read a whole line in one breath, so they are not cut into pieces;
  // other voices get short pieces, because some browsers stop a long utterance part-way.
  const parts = dev ? [speakable(lawSpoken(text))] : sentences(speakable(text));
  return new Promise(res => {
    const st = { parts, i: 0, off: 0, word: 0, paused: false, my, res, run: null };
    prog = { my, kind: 'tts', st, lens: parts.map(x => x.length), total: parts.reduce((a, x) => a + x.length, 0) || 1, started: 0, bound: false, words: parts.join(' ').split(/\s+/).length };
    const next = () => {
      if (my !== token) { if (live.st === st) live.st = null; return res(false); }
      if (st.paused) return;
      if (st.i >= parts.length) { if (live.st === st) live.st = null; return res(true); }
      const piece = parts[st.i].slice(st.off);
      const base = st.off; st.word = base;
      const u = new SpeechSynthesisUtterance(piece);
      const dd = dev ? deviceVoiceFor(who) : null, dv = dd && dd.v;
      const vv = dv || chosen;
      if (vv) { u.voice = vv; u.lang = vv.lang; } else u.lang = 'en-IN';
      // with a real Indian voice, keep pitch near natural so it does not sound robotic
      const feel = /!/.test(piece) ? { r: 1.07, p: 0.06 } : /\?\s*$/.test(piece) ? { r: 1.02, p: 0.04 } : { r: 1, p: 0 };
      u.rate = settings.rate * feel.r * (dv ? 0.5 + cast.rate * 0.5 : cast.rate); u.pitch = Math.max(0.5, Math.min(1.7, (dv ? 1 + (cast.pitch - 1) * 0.35 + dd.shift : cast.pitch) + feel.p)); u.volume = 1;
      live.add(u);
      let done = false, started = false;
      const words = u.text.split(' ').length;
      const fin = () => { if (done) return; done = true; clearTimeout(guard); live.delete(u); if (st.paused) return; st.i++; st.off = 0; next(); };
      u.onstart = () => { started = true; if (prog && prog.st === st && !prog.started) prog.started = performance.now(); };
      let lastB = Date.now(); const t0 = Date.now(), cap = (6 + words * 0.75 / settings.rate) * 1000;
      u.onboundary = e => { lastB = Date.now(); lastWord = performance.now(); if (!e.name || e.name === 'word') { st.word = base + e.charIndex; if (prog && prog.st === st) { prog.bound = true; if (!prog.started) prog.started = performance.now(); } } };
      u.onend = fin; u.onerror = fin;
      // safety net: keep waiting while words are still coming, but never past a hard cap, and move on once the
      // last word has been reached and nothing more is heard
      const guard = setTimeout(function chk() {
        if (done || st.paused) return;
        const nearEnd = st.word - base >= piece.length * 0.85;
        if (synth.speaking && started && Date.now() - t0 < cap && !(nearEnd && Date.now() - lastB > 2200)) { setTimeout(chk, 700); return; }
        fin();
      }, (1 + words * 0.42 / settings.rate) * 1000 + 1500);
      synth.speak(u);
      if (synth.paused) synth.resume();
    };
    st.run = next;
    live.st = st;
    // Chrome may swallow the first words if we speak in the same instant we cancelled
    if (wasBusy) setTimeout(next, 120); else next();
  });
  }
}
export function stop() { token++; prog = null; const st = live.st; if (st && st.paused) { live.st = null; st.res(false); } if (synth) synth.cancel(); if (srcNode) { try { srcNode.stop(); } catch (e) { /* ignore */ } srcNode = null; } }
export function speaking() { return !!(synth && synth.speaking); }
// unlock speech on iOS/Safari: must be called from a tap
export function unlockSpeech() {
  if (!synth) return;
  try { const u = new SpeechSynthesisUtterance(' '); u.volume = 0; synth.speak(u); } catch (e) { /* ignore */ }
}

// ================= Web Audio =================
let ctx = null, master, musicBus, sfxBus, noiseBuf;
export function audioCtx() { return ctx; }
export function unlockAudio() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    ctx = new AC();
    master = ctx.createGain(); master.connect(ctx.destination);
    musicBus = ctx.createGain(); musicBus.connect(master);
    sfxBus = ctx.createGain(); sfxBus.connect(master);
    const len = ctx.sampleRate * 2;
    noiseBuf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = noiseBuf.getChannelData(0); for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    applyVolumes();
  }
  if (ctx.state === 'suspended') ctx.resume().catch(() => {});
}
export function applyVolumes() {
  if (!ctx) return;
  master.gain.value = settings.muted ? 0 : 1;
  musicBus.gain.value = settings.music * 0.9;
  sfxBus.gain.value = settings.sfx;
}

function tone(freq, t0, dur, { type = 'sine', gain = 0.2, attack = 0.01, bus = sfxBus, slideTo = null, filter = null } = {}) {
  if (!ctx) return;
  const o = ctx.createOscillator(), g = ctx.createGain();
  o.type = type; o.frequency.setValueAtTime(freq, t0);
  if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(gain, t0 + attack);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  let node = o;
  if (filter) { const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = filter; o.connect(f); node = f; }
  node.connect(g); g.connect(bus);
  o.start(t0); o.stop(t0 + dur + 0.05);
}
function noise(t0, dur, { type = 'bandpass', freq = 2000, q = 1, gain = 0.2, attack = 0.01, sweepTo = null } = {}) {
  if (!ctx) return;
  const s = ctx.createBufferSource(); s.buffer = noiseBuf; s.loop = true;
  const f = ctx.createBiquadFilter(); f.type = type; f.frequency.setValueAtTime(freq, t0); f.Q.value = q;
  if (sweepTo) f.frequency.exponentialRampToValueAtTime(sweepTo, t0 + dur);
  const g = ctx.createGain();
  g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(gain, t0 + attack); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  s.connect(f); f.connect(g); g.connect(sfxBus);
  s.start(t0, Math.random()); s.stop(t0 + dur + 0.05);
}

export const sfx = {
  correct() { if (!ctx) return; const t = ctx.currentTime; tone(587.3, t, 0.9, { gain: 0.12 }); tone(880, t + 0.08, 1.1, { gain: 0.1 }); tone(1174.7, t + 0.08, 0.7, { gain: 0.03 }); },
  wrong() { if (!ctx) return; const t = ctx.currentTime; tone(73.4, t, 0.6, { type: 'sawtooth', gain: 0.1, filter: 380 }); tone(77.8, t, 0.6, { type: 'sawtooth', gain: 0.08, filter: 380 }); noise(t, 0.12, { type: 'lowpass', freq: 500, gain: 0.12 }); },
  click() { if (!ctx) return; const t = ctx.currentTime; tone(640, t, 0.045, { gain: 0.05, type: 'sine' }); noise(t, 0.02, { type: 'highpass', freq: 3000, gain: 0.03 }); },
  whoosh() { if (!ctx) return; noise(ctx.currentTime, 0.6, { freq: 400, sweepTo: 3000, gain: 0.12, attack: 0.2 }); },
  scoop() { if (!ctx) return; const t = ctx.currentTime; noise(t, 0.8, { freq: 3000, sweepTo: 500, gain: 0.1, attack: 0.1 }); tone(300, t, 0.6, { slideTo: 700, gain: 0.06 }); },
  fizz() { if (!ctx) return; const t = ctx.currentTime; noise(t, 0.9, { type: 'highpass', freq: 3000, gain: 0.25, attack: 0.02 }); tone(500, t, 0.4, { type: 'triangle', slideTo: 1200, gain: 0.08 }); },
  hiss() { if (!ctx) return; noise(ctx.currentTime, 0.9, { type: 'highpass', freq: 5000, gain: 0.12, attack: 0.05, sweepTo: 2500 }); },
  pop() { if (!ctx) return; const t = ctx.currentTime; tone(600, t, 0.12, { slideTo: 120, gain: 0.25 }); },
  puff() { if (!ctx) return; noise(ctx.currentTime, 0.35, { type: 'lowpass', freq: 900, gain: 0.25, attack: 0.03 }); },
  bubble() { if (!ctx) return; const t = ctx.currentTime; for (let i = 0; i < 8; i++) tone(400 + Math.random() * 500, t + i * 0.09, 0.08, { slideTo: 900 + Math.random() * 600, gain: 0.07 }); },
  clunk() { if (!ctx) return; const t = ctx.currentTime; tone(90, t, 0.3, { type: 'triangle', gain: 0.3 }); noise(t, 0.15, { freq: 800, gain: 0.1 }); },
  star(i = 0) { if (!ctx) return; const t = ctx.currentTime; tone(660 * Math.pow(1.26, i), t, 0.5, { gain: 0.16 }); tone(1320 * Math.pow(1.26, i), t + 0.05, 0.6, { gain: 0.06 }); },
  fanfare() { sting('verdict'); },
  tick() { if (!ctx) return; tone(1600, ctx.currentTime, 0.03, { gain: 0.05, type: 'square', filter: 3000 }); },
  heartbeat() { if (!ctx) return; const t = ctx.currentTime; tone(62, t, 0.16, { type: 'sine', gain: 0.5, attack: 0.005 }); tone(55, t + 0.2, 0.2, { type: 'sine', gain: 0.38, attack: 0.005 }); },
  thunder() { if (!ctx) return; noise(ctx.currentTime, 1.6, { type: 'lowpass', freq: 300, gain: 0.5, attack: 0.02, sweepTo: 80 }); },
  zap() { if (!ctx) return; const t = ctx.currentTime; tone(1800, t, 0.25, { type: 'sawtooth', slideTo: 300, gain: 0.08, filter: 5000 }); noise(t, 0.25, { type: 'highpass', freq: 4000, gain: 0.12 }); },
  coin() { if (!ctx) return; const t = ctx.currentTime; tone(988, t, 0.08, { gain: 0.1, type: 'square', filter: 4000 }); tone(1319, t + 0.07, 0.25, { gain: 0.1, type: 'square', filter: 4000 }); },
};

// Continuous drone hum; pitch follows speed/height
let hum = null;
export const droneHum = {
  start() {
    if (!ctx || hum) return;
    const o1 = ctx.createOscillator(), o2 = ctx.createOscillator(), f = ctx.createBiquadFilter(), g = ctx.createGain();
    o1.type = 'sawtooth'; o2.type = 'sawtooth'; o1.frequency.value = 110; o2.frequency.value = 112.5;
    f.type = 'lowpass'; f.frequency.value = 700; g.gain.value = 0.0001;
    o1.connect(f); o2.connect(f); f.connect(g); g.connect(sfxBus);
    o1.start(); o2.start();
    g.gain.exponentialRampToValueAtTime(0.035, ctx.currentTime + 0.6);
    hum = { o1, o2, f, g };
  },
  set(level) { // level 0..1
    if (!hum) return;
    const t = ctx.currentTime;
    hum.o1.frequency.setTargetAtTime(105 + level * 90, t, 0.2);
    hum.o2.frequency.setTargetAtTime(108 + level * 92, t, 0.2);
    hum.f.frequency.setTargetAtTime(600 + level * 900, t, 0.2);
  },
  stop() {
    if (!hum) return;
    const h = hum; hum = null;
    const t = ctx.currentTime;
    h.g.gain.setTargetAtTime(0.0001, t, 0.15);
    setTimeout(() => { try { h.o1.stop(); h.o2.stop(); } catch (e) { /* ignore */ } }, 600);
  },
};

// ================= Score (composed in code) =================
// An original thriller score with an Indian colour, written note by note: nothing here is random.
// Instruments are built from oscillators and noise: strings, pads, tanpura, a bansuri-like flute,
// tabla, timpani, taiko and low brass. A small hall reverb sits on everything, and the music
// drops under any spoken line so the words stay clear. (c) 2026 Aristotle. Free of any licence.
const N = n => 440 * Math.pow(2, (n - 69) / 12);
let verbSend = null, duckG = null;
function scoreBus() {
  if (duckG) return;
  duckG = ctx.createGain(); duckG.connect(musicBus);
  const verb = ctx.createConvolver();
  const len = Math.floor(ctx.sampleRate * 2.6), ir = ctx.createBuffer(2, len, ctx.sampleRate);
  for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3.2); }
  verb.buffer = ir; verbSend = ctx.createGain(); verbSend.gain.value = 0.3; verbSend.connect(verb); verb.connect(duckG);
}
function env(g, t, a, hold, rel, peak) { g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(peak, t + a); g.gain.setValueAtTime(peak, t + a + hold); g.gain.exponentialRampToValueAtTime(0.0001, t + a + hold + rel); return t + a + hold + rel; }
function osc(type, f, t, end, dest, detune = 0) { const o = ctx.createOscillator(); o.type = type; o.frequency.setValueAtTime(f, t); o.detune.value = detune; o.connect(dest); o.start(t); o.stop(end + 0.05); return o; }
function lp(freq, dest, q = 0.7) { const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = freq; f.Q.value = q; f.connect(dest); return f; }
function gainTo(dest, v = 1) { const g = ctx.createGain(); g.gain.value = v; g.connect(dest); return g; }
function hiss(out, t, dur, { type = 'bandpass', freq = 2000, q = 1, vol = 0.05, a = 0.003, to = null } = {}) {
  const s = ctx.createBufferSource(); s.buffer = noiseBuf; s.loop = true;
  const f = ctx.createBiquadFilter(); f.type = type; f.frequency.setValueAtTime(freq, t); f.Q.value = q; if (to) f.frequency.exponentialRampToValueAtTime(to, t + dur);
  const g = ctx.createGain(); s.connect(f); f.connect(g); g.connect(out);
  env(g, t, a, 0, Math.max(0.01, dur - a), vol); s.start(t, Math.random()); s.stop(t + dur + 0.05);
}
const I = {
  pad(out, t, notes, dur, { vol = 0.018, cut = 900 } = {}) {
    const g = gainTo(out, 0), f = lp(cut * 0.6, g); const end = env(g, t, Math.min(1.2, dur * 0.35), dur * 0.4, Math.max(0.6, dur * 0.5), vol);
    f.frequency.linearRampToValueAtTime(cut, t + dur * 0.5);
    for (const n of notes) { osc('sawtooth', N(n), t, end, f, -8); osc('sawtooth', N(n), t, end, f, 8); }
  },
  string(out, t, n, dur, { vol = 0.045, cut = 1500, a = 0.012 } = {}) {
    const g = gainTo(out, 0), f = lp(cut, g, 1.1); const end = env(g, t, a, dur * 0.35, dur * 0.65, vol);
    osc('sawtooth', N(n), t, end, f, -6); osc('sawtooth', N(n), t, end, f, 6);
  },
  tanpura(out, t, n, { vol = 0.035 } = {}) {
    const g = gainTo(out, 0), f = lp(3400, g, 2.5); f.frequency.setValueAtTime(3400, t); f.frequency.exponentialRampToValueAtTime(650, t + 2.6);
    const end = env(g, t, 0.015, 0.25, 3, vol); osc('sawtooth', N(n), t, end, f); osc('sawtooth', N(n), t, end, f, 5);
  },
  flute(out, t, n, dur, { vol = 0.05 } = {}) {
    const g = gainTo(out, 0); const end = env(g, t, 0.07, dur * 0.65, dur * 0.35 + 0.25, vol);
    const o = osc('sine', N(n), t, end, g), o2 = osc('triangle', N(n) * 2, t, end, gainTo(g, 0.1));
    const lfo = ctx.createOscillator(), lg = ctx.createGain(); lfo.frequency.value = 5.3; lg.gain.setValueAtTime(0, t); lg.gain.linearRampToValueAtTime(N(n) * 0.007, t + Math.min(0.5, dur + 0.1));
    lfo.connect(lg); lg.connect(o.frequency); lfo.start(t); lfo.stop(end + 0.05);
    hiss(out, t, 0.12, { freq: N(n) * 2, q: 1.5, vol: vol * 0.25, a: 0.02 });
  },
  tabla(out, t, bol, vol = 1) {
    if (bol === 'dha' || bol === 'ge') { const b = gainTo(out, 0); const e = env(b, t, 0.004, 0.02, 0.42, 0.15 * vol); const o = osc('sine', 80, t, e, b); o.frequency.exponentialRampToValueAtTime(bol === 'ge' ? 116 : 94, t + 0.22); }
    if (bol !== 'ge') {
      const d = gainTo(out, 0); const e = env(d, t, 0.002, 0.004, bol === 'tin' ? 0.1 : bol === 'ta' ? 0.16 : 0.34, (bol === 'ta' ? 0.06 : 0.08) * vol);
      [1, 2, 2.98, 4.1].forEach((m, i) => osc('sine', 392 * m, t, e, gainTo(d, [1, 0.5, 0.3, 0.14][i])));
      hiss(out, t, 0.02, { type: 'highpass', freq: 3500, vol: 0.03 * vol });
    }
  },
  timpani(out, t, n, vol = 0.22) { const g = gainTo(out, 0); const e = env(g, t, 0.004, 0.04, 1.3, vol); const o = osc('sine', N(n), t, e, g); o.frequency.exponentialRampToValueAtTime(N(n) * 0.97, t + 0.5); osc('sine', N(n) * 1.5, t, t + 0.5, gainTo(g, 0.25)); hiss(out, t, 0.1, { type: 'lowpass', freq: 400, vol: vol * 0.4 }); },
  taiko(out, t, vol = 0.3) { const g = gainTo(out, 0); const e = env(g, t, 0.003, 0.01, 0.36, vol); const o = osc('sine', 72, t, e, g); o.frequency.exponentialRampToValueAtTime(38, t + 0.3); hiss(out, t, 0.08, { type: 'lowpass', freq: 900, vol: vol * 0.35 }); },
  brass(out, t, notes, dur, vol = 0.03) {
    const g = gainTo(out, 0), f = lp(400, g, 1.5); f.frequency.setValueAtTime(400, t); f.frequency.exponentialRampToValueAtTime(2600, t + 0.07); f.frequency.exponentialRampToValueAtTime(900, t + 0.5);
    const end = env(g, t, 0.035, dur * 0.4, dur * 0.6 + 0.2, vol); for (const n of notes) { osc('sawtooth', N(n), t, end, f, -4); osc('sawtooth', N(n), t, end, f, 5); }
  },
  bell(out, t, n, vol = 0.05) { [[1, 1, 2.4], [2.76, 0.45, 1.2], [5.4, 0.2, 0.6]].forEach(([m, v, d]) => { const g = gainTo(out, 0); const e = env(g, t, 0.002, 0, d, vol * v); osc('sine', N(n) * m, t, e, g); }); },
};
// harmony: D minor with the raised seventh (the colour of raga Kirwani). MIDI 50 is D3.
const DM = [50, 53, 57, 62], BB = [46, 53, 58, 62], GM = [43, 50, 55, 58], AM = [45, 52, 57, 61], CM = [48, 55, 60, 64], EB = [51, 55, 58, 63], CSD = [49, 52, 55, 61];
// the main theme: rises to the dominant, falls through the raised seventh back home
const THEME = [[74, 2], [69, 1], [70, 1], [69, 2], [67, 1], [65, 1], [64, 2], [61, 1], [62, 5]];
function melody(out, t, s, notes, { inst = 'flute', vol = 0.05, unit = 2, oct = 0 } = {}) {
  let at = t; for (const [n, len] of notes) { const d = len * unit * s; if (inst === 'flute') I.flute(out, at, n + oct, d * 0.95, { vol }); else I.string(out, at, n + oct, d, { vol, a: 0.06, cut: 2400 }); at += d; }
}
const SCORE = {
  calm: { bpm: 64, bar(out, t, s, b) {
    const ch = [DM, BB, GM, AM][Math.floor(b / 2) % 4];
    [45, 50, 50, 38].forEach((n, i) => I.tanpura(out, t + i * 4 * s, n));
    if (b % 2 === 0) I.pad(out, t, ch, 32 * s, { vol: 0.012, cut: 800 });
    if (b % 8 === 2) melody(out, t, s, THEME, { vol: 0.04, unit: 2 });
  } },
  city: { bpm: 92, bar(out, t, s, b) {
    const ch = [DM, BB, GM, AM][b % 4], r = ch[0] - 12 + (ch[0] < 48 ? 12 : 0);
    [0, 0, 7, 0, 3, 0, 7, 5].forEach((iv, i) => I.string(out, t + i * 2 * s, r + iv, 1.6 * s, { vol: i % 4 === 0 ? 0.05 : 0.032, cut: 1100 }));
    ['dha', 'ge', 'na', 'tin', 'na', 'ta', 'dha', 'na'].forEach((bol, i) => I.tabla(out, t + i * 2 * s, bol, i % 4 === 0 ? 1 : 0.7));
    I.pad(out, t, ch, 16 * s, { vol: 0.011, cut: 1000 });
    if (b % 16 === 8) melody(out, t, s, THEME, { vol: 0.04, unit: 2 });
  } },
  court: { bpm: 70, bar(out, t, s, b) {
    const ch = [DM, [48, 53, 57, 62], BB, AM][b % 4];
    I.string(out, t, ch[0] - 12, 16 * s, { vol: 0.035, cut: 700, a: 0.6 }); I.string(out, t, ch[0] - 5, 16 * s, { vol: 0.022, cut: 700, a: 0.8 });
    I.pad(out, t, ch, 16 * s, { vol: 0.012, cut: 700 });
    I.timpani(out, t, 38, 0.16); I.timpani(out, t + 1.4 * s, 38, 0.1);
    if (b % 4 === 0) I.bell(out, t + 8 * s, 86, 0.025);
    if (b % 8 === 4) melody(out, t, s, THEME.slice(0, 5), { inst: 'string', vol: 0.03, unit: 2, oct: -12 });
  } },
  tense: { bpm: 104, bar(out, t, s, b) {
    const ch = [DM, EB, DM, CSD][b % 4];
    for (let i = 0; i < 16; i++) I.string(out, t + i * s, ch[0] + (i % 2 ? 12 : 0), 0.85 * s, { vol: i % 4 === 0 ? 0.04 : 0.024, cut: 1300 });
    I.pad(out, t, ch, 16 * s, { vol: 0.012, cut: 900 });
    I.timpani(out, t, 38, 0.18); I.timpani(out, t + 1.5 * s, 38, 0.12);
    if (b % 4 === 3) hiss(out, t + 8 * s, 8 * s, { freq: 500, to: 4000, q: 0.8, vol: 0.025, a: 7 * s });
  } },
  chase: { bpm: 138, bar(out, t, s, b) {
    const ch = [DM, BB, CM, AM][b % 4], r = ch[0] < 48 ? ch[0] : ch[0] - 12;
    for (let i = 0; i < 16; i++) I.string(out, t + i * s, r + [0, 12, 7, 12][i % 4], 0.8 * s, { vol: i % 4 === 0 ? 0.042 : 0.026, cut: 1600 });
    [0, 6, 8, 11].forEach(i => I.taiko(out, t + i * s, i === 0 ? 0.34 : 0.24));
    [2, 4, 10, 14].forEach(i => I.tabla(out, t + i * s, 'na', 0.8)); [7, 15].forEach(i => I.tabla(out, t + i * s, 'tin', 0.7));
    if (b % 2 === 0) { I.brass(out, t, ch.slice(0, 3), 2 * s, 0.028); I.brass(out, t + 3 * s, ch.slice(0, 3), 2 * s, 0.022); }
    if (b % 8 === 4) melody(out, t, s, THEME, { inst: 'string', vol: 0.03, unit: 1, oct: 12 });
  } },
  victory: { bpm: 84, bar(out, t, s, b) {
    const ch = [[50, 54, 57, 62], [55, 59, 62, 67], [57, 61, 64, 69], [50, 54, 57, 62]][b % 4];
    I.pad(out, t, ch, 16 * s, { vol: 0.016, cut: 1400 });
    [45, 50, 50, 38].forEach((n, i) => I.tanpura(out, t + i * 4 * s, n, { vol: 0.025 }));
    if (b % 4 === 0) melody(out, t, s, [[62, 2], [66, 2], [69, 4], [74, 8]], { vol: 0.045, unit: 1 });
  } },
};
let track = null, timer = null, intensity = 1, nextBar = 0, barNo = 0, out = null, clipOn = false;
// speed the music up (1 = normal, up to about 1.6) when time is running out
export function setMusicIntensity(x) { intensity = Math.max(0.8, Math.min(1.8, x || 1)); }
export function setMusic(name) {
  if (!ctx) { track = name; return; }
  if (track === name && timer) return;
  scoreBus();
  track = name; intensity = 1;
  if (out) { const o = out; o.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.3); setTimeout(() => { try { o.disconnect(); } catch (e) { /* ignore */ } }, 3000); out = null; }
  if (timer) { clearInterval(timer); timer = null; }
  if (!name || !SCORE[name]) return;
  out = ctx.createGain(); out.gain.setValueAtTime(0.0001, ctx.currentTime); out.gain.exponentialRampToValueAtTime(1, ctx.currentTime + 0.8);
  out.connect(duckG); out.connect(verbSend);
  barNo = 0; nextBar = ctx.currentTime + 0.12;
  timer = setInterval(schedule, 100); schedule();
}
export function resumeMusic() { if (track && ctx && !timer) { const n = track; track = null; setMusic(n); } }
function schedule() {
  if (!ctx || !track || !out) return;
  const talking = clipOn || !!(synth && synth.speaking);
  duckG.gain.setTargetAtTime(talking ? 0.35 : 1, ctx.currentTime, talking ? 0.12 : 0.6);
  const T = SCORE[track];
  while (nextBar < ctx.currentTime + 0.5) { const s = 60 / (T.bpm * intensity) / 4; T.bar(out, nextBar, s, barNo); nextBar += 16 * s; barNo++; }
}
// short dramatic cues: a reveal, a cliffhanger, a verdict
export function sting(kind = 'reveal') {
  if (!ctx) return; scoreBus();
  const o = gainTo(duckG, 1); o.connect(verbSend); const t = ctx.currentTime + 0.02;
  if (kind === 'reveal') { hiss(o, t, 0.7, { freq: 300, to: 5000, q: 0.7, vol: 0.05, a: 0.65 }); I.timpani(o, t + 0.7, 38, 0.3); I.brass(o, t + 0.7, [38, 45, 50, 53], 1.4, 0.05); }
  else if (kind === 'cliff') { I.string(o, t, 49, 2.4, { vol: 0.05, cut: 900, a: 0.4 }); I.string(o, t, 50, 2.4, { vol: 0.05, cut: 900, a: 0.4 }); for (let i = 0; i < 10; i++) I.timpani(o, t + i * 0.08, 38, 0.06 + i * 0.012); I.taiko(o, t + 0.9, 0.4); }
  else if (kind === 'verdict') { I.bell(o, t, 74, 0.06); I.brass(o, t + 0.05, [50, 54, 57, 62], 2, 0.04); I.timpani(o, t, 38, 0.25); }
  setTimeout(() => { try { o.disconnect(); } catch (e) { /* ignore */ } }, 6000);
}

// ---- extra sounds for Sanhita Pursuit ----
export const fx = {
  gavel() { if (!ctx) return; const t = ctx.currentTime; for (let i = 0; i < 3; i++) { tone(180, t + i * 0.22, 0.12, { type: 'triangle', gain: 0.4, attack: 0.002 }); noise(t + i * 0.22, 0.08, { freq: 1200, gain: 0.25, attack: 0.002 }); } },
  crash() { if (!ctx) return; const t = ctx.currentTime; noise(t, 0.7, { type: 'lowpass', freq: 1800, gain: 0.5, attack: 0.005, sweepTo: 200 }); tone(80, t, 0.5, { type: 'sawtooth', gain: 0.2, filter: 400 }); },
  siren(dur = 2) { if (!ctx) return; const t = ctx.currentTime; for (let i = 0; i < dur * 2; i++) tone(i % 2 ? 700 : 960, t + i * 0.5, 0.48, { type: 'square', gain: 0.035, filter: 1800, attack: 0.03 }); },
  shield() { if (!ctx) return; const t = ctx.currentTime; tone(500, t, 0.3, { type: 'triangle', slideTo: 1500, gain: 0.15 }); noise(t, 0.3, { type: 'highpass', freq: 3000, gain: 0.1 }); },
  hit() { if (!ctx) return; const t = ctx.currentTime; tone(220, t, 0.4, { type: 'sawtooth', slideTo: 60, gain: 0.18, filter: 900 }); noise(t, 0.3, { freq: 500, gain: 0.2 }); },
  paper() { if (!ctx) return; noise(ctx.currentTime, 0.25, { type: 'highpass', freq: 2500, gain: 0.15, attack: 0.01, sweepTo: 6000 }); },
  crowd(dur = 2.5) { if (!ctx) return; const t = ctx.currentTime; for (let i = 0; i < 6; i++) noise(t + i * 0.35, 0.6, { freq: 500 + Math.random() * 400, q: 2, gain: 0.08, attack: 0.15 }); },
  boost() { if (!ctx) return; noise(ctx.currentTime, 0.8, { freq: 300, sweepTo: 2500, gain: 0.12, attack: 0.1 }); },
};
export function sayAny(text, who) { return say(text, { who, force: false }); }
// stop speech and music while the game is paused (resumeMusic starts the music again)
// Pause holds the line where it is: recorded lines freeze mid-word and carry on from there on resume.
let held = false;
export function pauseAudio() {
  if (timer) { clearInterval(timer); timer = null; if (out) out.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.05); }
  if (ctx && srcNode && ctx.state === 'running') { held = true; ctx.suspend().catch(() => {}); }
  // a device voice holds its place: we note the word being spoken and start again from it on resume
  const st = live.st;
  if (st && !st.paused && synth && (synth.speaking || synth.pending)) { st.paused = true; st.off = st.word || st.off; synth.cancel(); }
  else if (synth && (synth.speaking || synth.pending)) { token++; synth.cancel(); }
}
export function resumeAudio() {
  if (ctx && (held || ctx.state === 'suspended')) ctx.resume().catch(() => {});
  held = false;
  const st = live.st;
  if (st && st.paused) { st.paused = false; if (st.my === token) setTimeout(st.run, 60); else st.res(false); }
  resumeMusic();
}
