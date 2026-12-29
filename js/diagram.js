// Moving diagrams for Vidhi's class breaks, in place of blackboard text. Four reusable kinds:
//   lift:    { type: 'lift', head, floors: [{ name, note }], at }        a lift rides up a ladder of courts
//   flow:    { type: 'flow', head, nodes: [label], at, timer }            a token moves along a chain of steps
//   roads:   { type: 'roads', head, into, roads: [label], at }            roads that lead into one place
//   compare: { type: 'compare', head, cols: [old, new], rows: [[a, b]] }  old CrPC against new BNSS, changes glowing
// © 2026 Aristotle. All rights reserved.
const X = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
function wrap(t, n) { const w = String(t).split(' '), out = []; let cur = ''; for (const x of w) { if ((cur + ' ' + x).trim().length > n) { out.push(cur.trim()); cur = x; } else cur += ' ' + x; } if (cur.trim()) out.push(cur.trim()); return out; }
function tspans(t, x, y, n, lh = 18) { return wrap(t, n).map((l, i) => `<tspan x="${x}" y="${y + i * lh}">${X(l)}</tspan>`).join(''); }
const C = { ink: '#f4ead2', mute: '#b8b0a0', gold: '#e9c46a', blue: '#7fd3ff', red: '#ff8a7a', green: '#7fffb0', box: 'rgba(255,255,255,.07)', line: 'rgba(255,255,255,.25)' };

function lift(d) {
  const n = d.floors.length, H = 60 + n * 58, at = d.at ?? n - 1;
  const fy = i => H - 40 - i * 58;
  let s = `<svg viewBox="0 0 760 ${H}" role="img" aria-label="${X(d.head || 'ladder')}">`;
  s += `<rect x="40" y="10" width="110" height="${H - 30}" rx="10" fill="${C.box}" stroke="${C.line}"/>`;
  d.floors.forEach((f, i) => {
    const y = fy(i), on = i === at;
    s += `<line x1="40" x2="740" y1="${y + 26}" y2="${y + 26}" stroke="${C.line}" stroke-dasharray="4 6"/>`;
    s += `<text x="170" y="${y + 6}" fill="${on ? C.gold : C.ink}" font-size="19" font-weight="800">${X(f.name)}</text>`;
    if (f.note) s += `<text fill="${on ? C.green : C.mute}" font-size="15">${tspans(f.note, 170, y + 24, 70, 17)}</text>`;
  });
  const from = d.from ?? 0;
  s += `<g class="liftcar" data-to="translateY(${fy(at) - fy(0)}px)" style="transform:translateY(${fy(from) - fy(0)}px);transition:transform 1.6s cubic-bezier(.5,0,.3,1)"><rect x="52" y="${fy(0) - 20}" width="86" height="44" rx="8" fill="${C.gold}"/><text x="95" y="${fy(0) + 8}" text-anchor="middle" font-size="16" font-weight="900" fill="#221600">CASE</text></g>`;
  return s + '</svg>';
}
function flow(d) {
  const n = d.nodes.length, w = 740 / n, at = d.at ?? 0;
  let s = `<svg viewBox="0 0 760 ${d.timer ? 190 : 150}" role="img">`;
  d.nodes.forEach((t, i) => {
    const x = 10 + i * w, on = i <= at;
    s += `<rect x="${x}" y="30" width="${w - 30}" height="80" rx="12" fill="${on ? 'rgba(233,196,106,.18)' : C.box}" stroke="${i === at ? C.gold : C.line}" stroke-width="${i === at ? 3 : 1}"/>`;
    s += `<text text-anchor="middle" fill="${on ? C.ink : C.mute}" font-size="15" font-weight="700">${tspans(t, x + (w - 30) / 2, 58, Math.max(10, Math.floor(w / 9)), 17)}</text>`;
    if (i < n - 1) s += `<path d="M${x + w - 28} 70 L${x + w - 4} 70" stroke="${C.gold}" stroke-width="3" marker-end="url(#ar)"/>`;
  });
  s += `<defs><marker id="ar" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="${C.gold}"/></marker></defs>`;
  s += `<circle r="11" cy="128" cx="${10 + (w - 30) / 2}" fill="${C.green}" data-to="translateX(${at * w}px)" style="transform:translateX(${(d.from ?? Math.max(0, at - 1)) * w}px);transition:transform 1.6s cubic-bezier(.5,0,.3,1)"/>`;
  if (d.timer) s += `<rect x="10" y="150" width="740" height="16" rx="8" fill="${C.box}"/><rect x="10" y="150" width="740" height="16" rx="8" fill="${C.red}" style="transform-origin:10px 0;animation:dgTimer 6s linear forwards"/><text x="380" y="185" text-anchor="middle" fill="${C.ink}" font-size="14" font-weight="800">${X(d.timer)}</text>`;
  return s + '</svg>';
}
function roads(d) {
  const n = d.roads.length, at = d.at ?? -1;
  let s = '<svg viewBox="0 0 760 240" role="img">';
  s += `<rect x="560" y="70" width="180" height="110" rx="12" fill="rgba(233,196,106,.16)" stroke="${C.gold}" stroke-width="2"/><text text-anchor="middle" fill="${C.gold}" font-size="17" font-weight="900">${tspans(d.into, 650, 115, 16, 19)}</text>`;
  d.roads.forEach((t, i) => {
    const y = 30 + i * (180 / Math.max(1, n - 1)), on = at < 0 || i === at;
    s += `<path d="M180 ${y} C 380 ${y}, 420 125, 560 125" fill="none" stroke="${on ? C.blue : C.line}" stroke-width="${on ? 6 : 3}" stroke-dasharray="${on ? '0' : '6 8'}"/>`;
    s += `<text x="10" y="${y + 5}" fill="${on ? C.ink : C.mute}" font-size="15" font-weight="700">${tspans(t, 10, y + 5, 20, 16)}</text>`;
    if (on && at >= 0) s += `<circle r="9" fill="${C.green}"><animateMotion dur="1.8s" repeatCount="indefinite" path="M180 ${y} C 380 ${y}, 420 125, 560 125"/></circle>`;
  });
  return s + '</svg>';
}
function compare(d) {
  const rows = d.rows || [], H = 50 + rows.length * 52;
  let s = `<svg viewBox="0 0 760 ${H}" role="img">`;
  s += `<text x="190" y="26" text-anchor="middle" fill="${C.gold}" font-size="17" font-weight="900">${X(d.cols[0])}</text><text x="570" y="26" text-anchor="middle" fill="${C.blue}" font-size="17" font-weight="900">${X(d.cols[1])}</text>`;
  rows.forEach((r, i) => {
    const y = 42 + i * 52, same = r[0] === r[1];
    s += `<rect x="10" y="${y}" width="360" height="44" rx="8" fill="${C.box}"/><rect x="390" y="${y}" width="360" height="44" rx="8" fill="${same ? C.box : 'rgba(127,211,255,.16)'}" stroke="${same ? 'none' : C.blue}" style="${same ? '' : `animation:dgPulse 1.6s ${i * 0.35}s 2`}"/>`;
    s += `<text fill="${C.ink}" font-size="14">${tspans(r[0], 20, y + 18, 44, 16)}</text><text fill="${same ? C.mute : C.ink}" font-size="14" font-weight="${same ? 400 : 800}">${tspans(r[1], 400, y + 18, 44, 16)}</text>`;
    if (!same) s += `<text x="372" y="${y + 28}" fill="${C.blue}" font-size="18" font-weight="900">›</text>`;
  });
  return s + '</svg>';
}
const KINDS = { lift, flow, roads, compare };
let el = null;
export function showDiagram(d) {
  if (!el) {
    el = document.createElement('div'); el.id = 'diagram'; el.className = 'glass'; document.body.appendChild(el);
    const st = document.createElement('style'); st.textContent = '@keyframes dgTimer{from{transform:scaleX(1)}to{transform:scaleX(.02)}}@keyframes dgPulse{50%{fill:rgba(127,211,255,.4)}}'; document.head.appendChild(st);
  }
  const f = KINDS[d.type]; if (!f) return hideDiagram();
  const same = el.dataset.k === (d.head || '') && el.dataset.type === d.type;
  const from = same ? +el.dataset.at : (d.type === 'lift' ? 0 : undefined);
  el.innerHTML = `<div class="dh">${X(d.head || '')}</div>${f({ ...d, from })}`;
  el.dataset.k = d.head || ''; el.dataset.type = d.type; el.dataset.at = d.at ?? 0;
  el.style.display = '';
  requestAnimationFrame(() => requestAnimationFrame(() => el.querySelectorAll('[data-to]').forEach(n => { n.style.transform = n.dataset.to; })));
}
export function hideDiagram() { if (el) el.style.display = 'none'; }
