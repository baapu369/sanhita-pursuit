// Keeping progress. The game saves in this browser; on the Claude page it also keeps a copy in the player's own
// Claude account (a private record only they can read), so a browser that forgets, a private window or another
// device does not lose it. Where neither works, the save code is the way to carry progress.
// The same file serves Sanhita Pursuit and Case Desk. (c) 2026 Aristotle. All rights reserved.

let opts = null, readDone = null, blocked = false, cloud = null, cloudState = 'pending', listeners = [], putT = 0, putting = false, again = false, tickT = 0, shownAt = 0;

function memStore() {
  const m = new Map();
  return { get length() { return m.size; }, key: (i) => [...m.keys()][i] ?? null, getItem: (k) => (m.has(k) ? m.get(k) : null),
    setItem: (k, v) => { m.set(String(k), String(v)); }, removeItem: (k) => { m.delete(k); }, clear: () => m.clear() };
}
// A browser that refuses storage (or drops every write) gets a store in memory for this visit.
function checkStorage() {
  try { const t = '__sp_test__' + Math.random(); localStorage.setItem(t, '1'); const ok = localStorage.getItem(t) === '1'; localStorage.removeItem(t); if (ok) return false; } catch (e) { /* refused */ }
  try { Object.defineProperty(globalThis, 'localStorage', { value: memStore(), configurable: true }); } catch (e) { /* cannot replace */ }
  return true;
}
function collect() { const d = {}; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k && opts.mine(k)) d[k] = localStorage.getItem(k); } return d; }
const savedAt = () => { try { return +localStorage.getItem(opts.stamp) || 0; } catch (e) { return 0; } };
function apply(doc) { let d; try { d = JSON.parse(doc.d); } catch (e) { return false; } try { for (const k of Object.keys(collect())) localStorage.removeItem(k); for (const [k, v] of Object.entries(d)) if (opts.mine(k)) localStorage.setItem(k, v); localStorage.setItem(opts.stamp, String(doc.at)); return true; } catch (e) { return false; } }

function startCloud() {
  return (async () => {
    try {
      const c = globalThis.claude; if (!c || typeof c.use !== 'function') return null;
      const [db, user] = await Promise.all([c.use('db'), c.use('user')]);
      if (!db || !user) return null;
      const id = await user.id(); if (!id) return null;
      return { db, ref: db.doc(`data/users/${id}/${opts.name}`) };
    } catch (e) { return null; }
  })();
}
async function readCloud() {
  const c = await cloud; if (!c) return undefined;
  try { const s = await c.ref.get(); if (!s.exists) return (s.metadata && s.metadata.fromCache) ? undefined : null; const v = s.data(); return v && typeof v.d === 'string' ? v : null; } catch (e) { return undefined; }
}
function setState(s) { cloudState = s; listeners.forEach((f) => { try { f(status()); } catch (e) { /* ignore */ } }); }

// Call once, before the game reads its saved state. Waits a moment for the Claude account copy, and takes it if
// it is newer than this browser's. onNewer(when) is called if a newer copy turns up only after the game started.
export async function storeInit({ name, mine, stamp, wait = 2500, onNewer }) {
  opts = { name, mine, stamp, onNewer };
  blocked = checkStorage();
  cloud = startCloud();
  const initStamp = savedAt(), initEmpty = !Object.keys(collect()).length;
  const first = readCloud().then((doc) => ({ doc }));
  let done; readDone = new Promise((r) => { done = r; });
  const r = await Promise.race([first, new Promise((res) => setTimeout(() => res(null), blocked ? Math.max(wait, 8000) : wait))]);
  const handle = (doc, early) => {
    if (doc === undefined) { setState('off'); done(); return; }
    setState('on');
    // compare with what this browser held when the game opened, not with saves made since
    if (doc && doc.at > initStamp + 1000) {
      if (early || initEmpty) { apply(doc); done(); if (!early && opts.onNewer) opts.onNewer(doc.at, true); }
      else { done(); if (opts.onNewer) opts.onNewer(doc.at, false, () => { apply(doc); }); }
    } else { done(); if (Object.keys(collect()).length && (!doc || savedAt() > doc.at + 1000)) queuePut(0); }
  };
  if (r) handle(r.doc, true); else first.then(({ doc }) => handle(doc, false));
  return status();
}
export function status() { return { blocked, cloud: cloudState }; }
export function onStatus(f) { listeners.push(f); f(status()); }
export function takeNewer(doc) { return apply(doc); }

function queuePut(ms = 1500) { clearTimeout(putT); putT = setTimeout(put, ms); }
async function put() {
  if (putting) { again = true; return; }
  const c = await cloud; if (!c) return;
  await readDone; // never overwrite the account copy before it has been read
  putting = true;
  try { const d = JSON.stringify(collect()); if (d.length < 900000) await c.ref.set({ d, at: savedAt() || Date.now() }); } catch (e) { /* try again at the next save */ }
  putting = false;
  if (again) { again = false; queuePut(800); }
}
// Call after every save. Stamps the time, sends a copy to the account, and shows a small "Saved" mark.
export function storeSaved({ tick = true } = {}) {
  if (!opts) return;
  try { localStorage.setItem(opts.stamp, String(Date.now())); } catch (e) { /* none */ }
  queuePut();
  if (tick) showTick();
}
function showTick() {
  const now = Date.now(); if (now - shownAt < 4000) return; shownAt = now;
  let el = document.getElementById('savedTick');
  if (!el) { el = document.createElement('div'); el.id = 'savedTick'; el.setAttribute('role', 'status'); el.setAttribute('aria-live', 'polite');
    el.style.cssText = 'position:fixed;right:12px;bottom:12px;z-index:9999;padding:6px 12px;border-radius:999px;background:rgba(20,28,24,.86);color:#d9f7e2;font:600 13px/1.3 system-ui,sans-serif;box-shadow:0 2px 10px rgba(0,0,0,.35);pointer-events:none;transition:opacity .4s;opacity:0';
    document.body.appendChild(el); }
  el.textContent = '✓ Progress saved' + (cloudState === 'on' ? ' in your Claude account' : blocked ? ' for this visit only' : ' on this device');
  el.style.opacity = '1'; clearTimeout(tickT); tickT = setTimeout(() => { el.style.opacity = '0'; }, 1800);
}
// One line for the title screen on where progress is kept.
export function storeLine(s = status()) {
  if (s.blocked && s.cloud === 'on') return { warn: false, text: 'This browser does not keep game data, so your progress is kept in your Claude account instead.' };
  if (s.blocked) return { warn: true, text: 'This browser is not keeping your progress (a private window, or site data is blocked). Before you close the game, use Save progress to get a code.' };
  if (s.cloud === 'on') return { warn: false, text: 'Your progress is saved as you play, on this device and in your Claude account.' };
  if (s.cloud === 'pending') return { warn: false, text: 'Your progress is saved as you play.' };
  return { warn: false, text: 'Your progress is saved as you play, in this browser only. Clearing browsing data or a private window loses it, so use Save progress for a code you can keep.' };
}
