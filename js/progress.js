// Save progress and Load progress: a code (or a file) that carries every inspector's progress to another
// phone, laptop, TV or PS4 browser. No account and no internet needed. (c) 2026 Aristotle. All rights reserved.
import { encode, decode, pretty, jsonCode, jsonOf, utf8, unutf8 } from './savecode.js?v=afa6d0a5';
import { esc, modal, closeModal, toast } from './ui.js?v=afa6d0a5';

const GAMES = { SP: true, CD: 'Case Desk' };
const LEVELS = 28;
// the short code: one inspector's levels, stars and scores, small enough to type with a TV remote
function shortBytes(p, mode) {
  const name = utf8(p.name).slice(0, 40); const out = [1, mode === 'challenge' ? 1 : 0, name.length, ...name];
  let mask = 0; const lv = [];
  for (let i = 1; i <= LEVELS; i++) { const b = p.best && p.best['ep' + i]; if (b) { mask |= 1 << (i - 1); const v = ((Math.min(3, b.stars | 0)) << 14) | Math.min(16383, Math.max(0, b.score | 0)); lv.push(v >>> 8, v & 255); } }
  out.push((mask >>> 24) & 255, (mask >>> 16) & 255, (mask >>> 8) & 255, mask & 255, ...lv);
  return Uint8Array.from(out);
}
function fromShort(b) {
  if (b[0] !== 1) throw new Error('This code comes from a newer version of the game.');
  const mode = b[1] & 1 ? 'challenge' : 'learn', n = b[2]; const name = unutf8(b.slice(3, 3 + n)); let k = 3 + n;
  const mask = ((b[k] << 24) | (b[k + 1] << 16) | (b[k + 2] << 8) | b[k + 3]) >>> 0; k += 4; const best = {};
  for (let i = 1; i <= LEVELS; i++) if (mask & (1 << (i - 1))) { const v = (b[k] << 8) | b[k + 1]; k += 2; best['ep' + i] = { score: v & 16383, stars: v >>> 14 }; }
  return { name, mode, best };
}
const codeBox = (lines, big) => `<div class="savecode${big ? ' big' : ''}">${pretty(lines).map((l, i) => `<div><i>${i + 1}</i><code>${esc(l)}</code></div>`).join('')}</div>`;
async function copy(text) {
  try { await navigator.clipboard.writeText(text); return true; } catch (e) { /* older browsers */ }
  const t = document.createElement('textarea'); t.value = text; t.style.position = 'fixed'; t.style.opacity = '0'; document.body.appendChild(t); t.select();
  let ok = false; try { ok = document.execCommand('copy'); } catch (e) { /* none */ } t.remove(); return ok;
}
function download(text) {
  try { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], { type: 'text/plain' })); a.download = 'sanhita-pursuit-save.txt'; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500); return true; } catch (e) { return false; }
}
export function initProgress({ KEY, getS, me, save }) {
  function openSave() {
    const S = getS(); const p = me();
    if (!S.players.length) { toast('There is no progress to save yet.'); return; }
    let gfx = null; try { gfx = localStorage.getItem('sp-gfx'); } catch (e) { /* none */ }
    const full = jsonCode('SPF', { v: 1, t: Date.now(), S, gfx }); const fullText = full.join('\n');
    const short = p ? encode('SPS', shortBytes(p, S.mode)) : null;
    const c = modal(`<h2>Save progress</h2>
      <p>On your other device, open Sanhita Pursuit, choose <b>Load progress</b>, and paste or type a code.</p>
      <h3>Full code: everything</h3><p class="muted small">All inspectors, levels, rank, mastery, revision dates and settings. It is long, so copy it and send it to yourself, or keep it as a file. ${full.length} lines.</p>
      <div class="row"><button class="btn primary" id="svCopy">Copy the full code</button><button class="btn" id="svFile">Save as a file</button><button class="btn ghost" id="svShowFull">Show it</button></div>
      <div id="svFull" class="hidden">${codeBox(full)}</div>
      ${short ? `<h3>Short code: for typing on a TV or PS4</h3><p class="muted small">${esc(p.name)}'s levels, stars and scores only. Mastery and revision dates start again. Type it line by line; if a line has a typo, the game tells you which.</p>${codeBox(short, true)}<div class="row"><button class="btn" id="svCopyShort">Copy the short code</button></div>` : ''}
      <div class="row"><span class="spacer"></span><button class="btn primary" id="svDone">Done</button></div>`, { wide: true });
    c.querySelector('#svCopy').onclick = async () => toast((await copy(fullText)) ? 'Full code copied.' : 'Copy did not work here. Use Show it, or Save as a file.');
    c.querySelector('#svFile').onclick = () => toast(download(fullText) ? 'Saved as sanhita-pursuit-save.txt.' : 'This browser cannot save files. Copy the code instead.');
    c.querySelector('#svShowFull').onclick = () => c.querySelector('#svFull').classList.toggle('hidden');
    const cs = c.querySelector('#svCopyShort'); if (cs) cs.onclick = async () => toast((await copy(short.join('\n'))) ? 'Short code copied.' : 'Copy did not work here. Write the lines down instead.');
    c.querySelector('#svDone').onclick = closeModal;
  }
  function openLoad() {
    const c = modal(`<h2>Load progress</h2>
      <p>Paste or type a code from <b>Save progress</b> on your other device. Spaces, line breaks and small letters are fine.</p>
      <textarea id="ldCode" class="codein" rows="6" spellcheck="false" autocapitalize="characters" autocomplete="off" placeholder="SPS12 34ABC ..."></textarea>
      <div class="row"><label class="btn ghost" id="ldFileLbl">Open a save file<input id="ldFile" type="file" accept=".txt,text/plain" hidden></label></div>
      <p id="ldErr" class="bad" role="alert"></p>
      <div class="row"><span class="spacer"></span><button class="btn ghost" id="ldNo">Cancel</button><button class="btn primary" id="ldOk">Load</button></div>`, { wide: true });
    const err = (m) => { c.querySelector('#ldErr').textContent = m; };
    const go = (text) => {
      let d; try { d = decode(text, GAMES); } catch (e) { err(e.message); return; }
      const S = getS();
      if (d.tag === 'SPF') {
        let o; try { o = jsonOf(d.bytes); } catch (e) { err('The code could not be read. Copy it again.'); return; }
        if (!o || !o.S || !Array.isArray(o.S.players)) { err('The code could not be read. Copy it again.'); return; }
        const names = o.S.players.map(p => p.name).join(', ');
        c.innerHTML = `<h2>Replace the progress on this device?</h2><p>The code holds ${o.S.players.length} inspector${o.S.players.length === 1 ? '' : 's'}: ${esc(names)}. It replaces every inspector and all progress on this device${S.players.length ? ', including ' + esc(S.players.map(p => p.name).join(', ')) : ''}.</p><div class="row"><span class="spacer"></span><button class="btn ghost" id="ldNo2">Cancel</button><button class="btn primary" id="ldYes">Replace and load</button></div>`;
        c.querySelector('#ldNo2').onclick = closeModal;
        c.querySelector('#ldYes').onclick = () => { try { localStorage.setItem(KEY, JSON.stringify(o.S)); if (o.gfx) localStorage.setItem('sp-gfx', o.gfx); localStorage.setItem('sanhita-pursuit-saved-at', String(Date.now())); } catch (e) { toast('This browser will not store progress (private mode?).'); return; } location.reload(); };
        return;
      }
      if (d.tag === 'SPS') {
        let o; try { o = fromShort(d.bytes); } catch (e) { err(e.message || 'The code could not be read.'); return; }
        let p = S.players.find(x => x.name === o.name);
        if (!p) { p = { name: o.name, best: {}, films: {} }; S.players.push(p); }
        p.best ||= {};
        for (const [k, b] of Object.entries(o.best)) { const a = p.best[k]; if (!a || b.score > a.score) p.best[k] = { ...(a || {}), score: b.score, stars: Math.max(b.stars, a ? a.stars | 0 : 0) }; }
        S.cur = S.players.indexOf(p); save();
        toast(`Loaded ${o.name}: ${Object.keys(o.best).length} level${Object.keys(o.best).length === 1 ? '' : 's'}.`); setTimeout(() => location.reload(), 900); return;
      }
      err('This is not a save code for this game.');
    };
    c.querySelector('#ldOk').onclick = () => go(c.querySelector('#ldCode').value);
    c.querySelector('#ldNo').onclick = closeModal;
    c.querySelector('#ldFile').onchange = (e) => { const f = e.target.files && e.target.files[0]; if (!f) return; const r = new FileReader(); r.onload = () => { c.querySelector('#ldCode').value = String(r.result); go(String(r.result)); }; r.onerror = () => err('That file could not be opened.'); r.readAsText(f); };
    setTimeout(() => { const t = c.querySelector('#ldCode'); if (t) t.focus(); }, 50);
  }
  return { openSave, openLoad };
}
