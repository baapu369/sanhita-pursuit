// Lane chase: drive the police car down the sea link and steer into the lane with the right answer at each toll gate.
// Left/right arrows or A/D, the on-screen arrows, or swipe. Right lanes close the gap; wrong lanes crash the barrier.
// © 2026 Aristotle. All rights reserved.
import { THREE } from '../engine.js?v=475eb706';
import E from '../engine.js?v=475eb706';
import { sfx, fx, setMusicIntensity } from '../audio.js?v=475eb706';
import { LANES, paintSign } from '../world/road.js?v=475eb706';
import { esc } from '../ui.js?v=475eb706';

import { setTopic } from '../topic.js?v=475eb706';
export function runChase({ R, gates, speed = 16, onResult, onLine }) {
  const hud = document.getElementById('chaseHud'), qEl = document.getElementById('chaseQ'), gapEl = document.getElementById('chaseGap');
  const btnL = document.getElementById('laneL'), btnR = document.getElementById('laneR');
  hud.classList.remove('hidden');
  R.gates.forEach((g, i) => { const G = gates[i]; g.signs.forEach((s, l) => { if (l < G.lanes.length) paintSign(s, G.lanes[l], G.sub ? G.sub[l] : ''); else { s.visible = false; g.arms[l].visible = false; } }); });
  // two-answer gates use the left and right lanes only
  const laneOf = (G, l) => (G.lanes.length === 2 ? [0, 2][l] : l);
  R.gates.forEach((g, i) => { const G = gates[i]; if (G.lanes.length === 2) { g.signs[2].visible = true; g.arms[2].visible = true; paintSign(g.signs[2], G.lanes[1], G.sub ? G.sub[1] : ''); g.signs[1].visible = false; g.arms[1].visible = false; } });
  const car = R.player, kc = R.kaagaz;
  let z = 0, lane = 1, x = LANES[1], v = speed, slow = 0, gap = 70, gapT = 70, gi = 0, done = false, shake = 0, correct = 0;
  car.position.set(x, 0, 0); kc.position.set(LANES[1], 0, -gap);
  const setLane = d => { if (done) return; lane = Math.max(0, Math.min(2, lane + d)); sfx.click(); };
  const kd = e => { const k = e.key.toLowerCase(); if (k === 'arrowleft' || k === 'a') { setLane(-1); e.preventDefault(); } if (k === 'arrowright' || k === 'd') { setLane(1); e.preventDefault(); } };
  addEventListener('keydown', kd);
  btnL.onclick = () => setLane(-1); btnR.onclick = () => setLane(1);
  let sx = null; const ts = e => { sx = e.touches[0].clientX; }, te = e => { if (sx === null) return; const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 40) setLane(dx > 0 ? 1 : -1); sx = null; };
  E.renderer.domElement.addEventListener('touchstart', ts, { passive: true }); E.renderer.domElement.addEventListener('touchend', te, { passive: true });
  const showQ = () => {
    if (gi >= gates.length) { qEl.innerHTML = '<b>Toll plaza ahead.</b> The barricade is up!'; return; }
    const G = gates[gi]; setTopic(G.q);
    const names = G.lanes.length === 2 ? ['Left lane', 'Right lane'] : ['Left', 'Middle', 'Right'];
    qEl.innerHTML = `<div class="qn">Gate ${gi + 1} of ${gates.length}</div><div class="qt">${esc(G.q)}</div><div class="ql">${G.lanes.map((l, k) => `<span><i>${names[k]}</i> ${esc(l)}${G.sub ? ' ' + esc(G.sub[k]) : ''}</span>`).join('')}</div>`;
  };
  showQ();
  setMusicIntensity(1.1);
  return new Promise(resolve => {
    const tick = (dt, t) => {
      if (!R.gates) return;
      // speed and steering
      if (done) v = Math.max(0, v - dt * speed * 0.9);
      else if (slow > 0) { slow -= dt; v += (speed * 0.35 - v) * Math.min(1, dt * 6); } else v += (speed - v) * Math.min(1, dt * 1.5);
      z -= v * dt;
      if (done && z < R.endZ + 24) { z = R.endZ + 24; v = 0; }
      x += (LANES[lane] - x) * Math.min(1, dt * 8);
      car.position.set(x + (shake > 0 ? (Math.random() - 0.5) * shake : 0), 0, z);
      car.rotation.y = (LANES[lane] - x) * 0.08;
      car.userData.wheels.forEach(w => { w.rotation.x -= v * dt / 0.34; });
      if (shake > 0) shake = Math.max(0, shake - dt * 1.2);
      // Kaagaz car ahead
      gap += (gapT - gap) * Math.min(1, dt * 1.2);
      let kz = z - gap;
      if (done) kz = Math.max(kz, R.endZ + 16);
      kc.position.z = Math.max(kz, R.endZ + 16); kc.position.x += (LANES[(Math.floor(t / 3) % 3)] - kc.position.x) * dt * 0.8;
      kc.userData.wheels.forEach(w => { w.rotation.x -= v * dt / 0.34; });
      // gate check
      if (gi < gates.length && z < R.gates[gi].z) {
        const G = gates[gi], g = R.gates[gi];
        const ans = laneOf(G, G.a);
        const ok = lane === ans;
        if (ok) { correct++; sfx.correct(); fx.boost(); gapT = Math.max(12, gapT - 12); const arm = g.arms[lane]; arm.rotation.z = 1.3; }
        else { fx.crash(); slow = 1.6; shake = 0.6; gapT = Math.min(110, gapT + 16); const arm = g.arms[lane]; arm.rotation.z = -0.6; arm.position.y = 0.3; }
        g.signs.forEach((s, l) => { if (l !== ans) s.material.color.setHex(0x777777); });
        onResult && onResult(G, ok, lane);
        if (onLine) onLine(ok);
        gi++; showQ();
      }
      gapEl.style.width = Math.max(4, 100 - (gap - 10) / 100 * 100) + '%';
      // end at the toll plaza
      if (gi >= gates.length && !done && z < R.endZ + 60) { done = true; }
      if (done && v < 0.4) {
        R.ticks.splice(R.ticks.indexOf(tick), 1);
        removeEventListener('keydown', kd);
        E.renderer.domElement.removeEventListener('touchstart', ts); E.renderer.domElement.removeEventListener('touchend', te);
        hud.classList.add('hidden'); setMusicIntensity(1);
        resolve({ correct, total: gates.length });
      }
      // camera chases the car
      const cam = E.camera, look = cam.userData.look, f = E.fit;
      const tx = x * 0.6, ty = 3.4 * f, tz = z + 8.5 * f;
      const a = Math.min(1, dt * 5);
      cam.position.x += (tx - cam.position.x) * a; cam.position.y += (ty - cam.position.y) * a; cam.position.z = tz;
      look.set(x * 0.8, 1.2, z - 14); cam.lookAt(look);
      if (R.sun) { R.sun.position.set(-30, 40, z + 20); R.sun.target.position.set(0, 0, z - 10); }
    };
    R.ticks.push(tick);
  });
}
