// Deadline drive: a person arrested without a warrant must reach a Magistrate within 24 hours (s.58 BNSS, old s.57
// CrPC). The clock runs as you drive; traffic and wrong turns cost hours, right answers at the junctions save them.
// Miss it and the prisoner walks free. Reusable: give it junction questions and a clock.
// © 2026 Aristotle. All rights reserved.
import E from '../engine.js?v=22a8b095';
import { sfx, fx, setMusicIntensity } from '../audio.js?v=22a8b095';
import { LANES, paintSign } from '../world/road.js?v=22a8b095';
import { esc } from '../ui.js?v=22a8b095';

import { setTopic } from '../topic.js?v=22a8b095';
export function runDeadline({ R, gates, hoursLeft = 24, start = 'Arrested at the toll plaza', speed = 18, hourPerSec = 0.32, onResult }) {
  const hud = document.getElementById('chaseHud'), qEl = document.getElementById('chaseQ'), gapEl = document.getElementById('chaseGap');
  const btnL = document.getElementById('laneL'), btnR = document.getElementById('laneR');
  hud.classList.remove('hidden'); hud.classList.add('deadline');
  let clock = document.getElementById('clockHud');
  if (!clock) { clock = document.createElement('div'); clock.id = 'clockHud'; clock.className = 'glass'; document.body.appendChild(clock); }
  clock.style.display = '';
  const gapBox = gapEl.closest('.gapbox'); if (gapBox) gapBox.style.display = 'none';
  R.gates.forEach((g, i) => { const G = gates[i]; if (!G) return; g.signs.forEach((s, l) => { if (l < G.lanes.length) paintSign(s, G.lanes[l], ''); else { s.visible = false; g.arms[l].visible = false; } }); });
  const car = R.player; R.kaagaz.visible = false;
  let z = 0, lane = 1, x = LANES[1], v = speed, slow = 0, gi = 0, done = false, shake = 0, left = hoursLeft, hits = 0, right = 0, failed = false;
  car.position.set(x, 0, 0);
  const setLane = d => { if (done) return; lane = Math.max(0, Math.min(2, lane + d)); sfx.click(); };
  const kd = e => { const k = e.key.toLowerCase(); if (k === 'arrowleft' || k === 'a') { setLane(-1); e.preventDefault(); } if (k === 'arrowright' || k === 'd') { setLane(1); e.preventDefault(); } };
  addEventListener('keydown', kd);
  btnL.onclick = () => setLane(-1); btnR.onclick = () => setLane(1);
  const fmt = h => { h = Math.max(0, h); const H = Math.floor(h), M = Math.floor((h - H) * 60); return `${String(H).padStart(2, '0')}:${String(M).padStart(2, '0')}`; };
  const draw = () => { clock.innerHTML = `<div class="cl">${esc(start)} · time left to produce him before a Magistrate</div><div class="ct ${left < 4 ? 'low' : ''}">${fmt(left)}</div><div class="cl">Traffic costs 2 hours · a wrong turn costs 3 · a right answer saves 1</div>`; };
  const showQ = () => {
    if (gi >= gates.length) { qEl.innerHTML = '<b>The Magistrate\'s court is ahead.</b> Keep going!'; return; }
    const G = gates[gi]; const names = ['Left', 'Middle', 'Right']; setTopic(G.q);
    qEl.innerHTML = `<div class="qn">Junction ${gi + 1} of ${gates.length}</div><div class="qt">${esc(G.q)}</div><div class="ql">${G.lanes.map((l, k) => `<span><i>${names[k]}</i> ${esc(l)}</span>`).join('')}</div>`;
  };
  draw(); showQ(); setMusicIntensity(1.05);
  return new Promise(resolve => {
    const tick = (dt) => {
      if (!done) { left -= dt * hourPerSec; if (left <= 0) { left = 0; failed = true; done = true; fx.crash && fx.crash(); } draw(); }
      if (done) v = Math.max(0, v - dt * speed * 1.2);
      else if (slow > 0) { slow -= dt; v += (speed * 0.3 - v) * Math.min(1, dt * 6); } else v += (speed - v) * Math.min(1, dt * 1.5);
      z -= v * dt;
      if (done && !failed && z < R.endZ + 24) { z = R.endZ + 24; v = 0; }
      x += (LANES[lane] - x) * Math.min(1, dt * 8);
      car.position.set(x + (shake > 0 ? (Math.random() - 0.5) * shake : 0), 0, z);
      car.rotation.y = (LANES[lane] - x) * 0.08;
      car.userData.wheels.forEach(w => { w.rotation.x -= v * dt / 0.34; });
      if (shake > 0) shake = Math.max(0, shake - dt * 1.2);
      // traffic: the slow cars crawl ahead; bumping into one costs time
      for (const T of R.traffic) {
        if (T.hit) continue;
        if (Math.abs(T.car.position.z - z) < 3.2 && Math.abs(T.car.position.x - x) < 1.9) { T.hit = true; hits++; left -= 2; slow = 1.4; shake = 0.5; fx.crash && fx.crash(); T.car.rotation.y = 0.5; }
      }
      // junctions
      if (gi < gates.length && z < R.gates[gi].z) {
        const G = gates[gi], g = R.gates[gi], ok = lane === G.a;
        if (ok) { right++; sfx.correct(); fx.boost && fx.boost(); left += 1; g.arms[lane].rotation.z = 1.3; }
        else { sfx.wrong(); left -= 3; slow = 1.2; g.arms[lane].rotation.z = -0.6; }
        g.signs.forEach((s, l) => { if (l !== G.a) s.material.color.setHex(0x777777); });
        onResult && onResult(G, ok);
        gi++; showQ();
      }
      if (gi >= gates.length && !done && z < R.endZ + 60) done = true;
      if (done && v < 0.4) {
        R.ticks.splice(R.ticks.indexOf(tick), 1);
        removeEventListener('keydown', kd);
        hud.classList.add('hidden'); hud.classList.remove('deadline'); clock.style.display = 'none'; if (gapBox) gapBox.style.display = '';
        setMusicIntensity(1);
        resolve({ inTime: !failed, hoursLeft: Math.max(0, left), hits, right, total: gates.length });
      }
      const cam = E.camera, look = cam.userData.look, f = E.fit;
      const a = Math.min(1, dt * 5);
      cam.position.x += (x * 0.6 - cam.position.x) * a; cam.position.y += (3.4 * f - cam.position.y) * a; cam.position.z = z + 8.5 * f;
      look.set(x * 0.8, 1.2, z - 14); cam.lookAt(look);
      if (R.sun) { R.sun.position.set(-30, 40, z + 20); R.sun.target.position.set(0, 0, z - 10); }
    };
    R.ticks.push(tick);
  });
}
