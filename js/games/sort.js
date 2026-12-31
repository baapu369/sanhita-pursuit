// Carry-and-sort: cards lie on the ground; walk over one to pick it up, read it, and carry it through the right arch.
// © 2026 Aristotle. All rights reserved.
import { THREE, glow, tween } from '../engine.js?v=22a8b095';
import { makeCard } from '../world/city.js?v=22a8b095';
import { sfx } from '../audio.js?v=22a8b095';
import { esc } from '../ui.js?v=22a8b095';

import { setTopic } from '../topic.js?v=22a8b095';
export function runSort({ H, W, cards, bins, area, seconds = 0, onResult, onTick }) {
  const carry = document.getElementById('carry');
  const timer = document.getElementById('sortTimer');
  const pending = cards.map((c, i) => ({ ...c, i, mesh: null, placed: false }));
  const onGround = [];
  let held = null, left = seconds, done = false;
  const rand = (a, b) => a + Math.random() * (b - a);
  const spawn = (c) => {
    const m = makeCard(c.text);
    const gl = glow(0xffe08a, 1.8, 0.6); m.add(gl);
    m.position.set(rand(area.x0, area.x1), 0.9, rand(area.z0, area.z1));
    // keep cards apart
    for (let k = 0; k < 20 && onGround.some(o => o.mesh.position.distanceTo(m.position) < 2); k++) m.position.set(rand(area.x0, area.x1), 0.9, rand(area.z0, area.z1));
    H.scene.add(m); c.mesh = m; onGround.push(c);
  };
  const queue = pending.slice();
  const refill = () => { while (onGround.length < 3 && queue.length) spawn(queue.shift()); };
  refill();
  const showCarry = () => {
    if (!held) { carry.innerHTML = '<div class="ctitle">Walk over a glowing card to pick it up</div>'; return; }
    setTopic(held.text);
    carry.innerHTML = `<div class="ctitle">You are carrying</div><div class="ctext">${esc(held.text)}</div><div class="csub">Walk through the arch it belongs to.</div>`;
  };
  carry.classList.remove('hidden'); showCarry();
  if (seconds) timer.classList.remove('hidden');
  return new Promise(resolve => {
    const prevMove = W.onMove;
    W.onMove = (p, dt, t) => {
      if (done) return;
      onGround.forEach((c, k) => { c.mesh.rotation.y += dt * 1.2; c.mesh.position.y = 0.9 + Math.sin(t * 2 + k) * 0.12; });
      if (held) { held.mesh.position.set(p.x, 2.7 + Math.sin(t * 3) * 0.05, p.z); held.mesh.rotation.y += dt * 2; }
      if (!held) {
        const c = onGround.find(c2 => Math.hypot(c2.mesh.position.x - p.x, c2.mesh.position.z - p.z) < 1.1);
        if (c) { held = c; onGround.splice(onGround.indexOf(c), 1); sfx.coin(); showCarry(); }
      } else {
        for (const key in bins) {
          const b = bins[key];
          if (Math.hypot(b.x - p.x, b.z - p.z) < 1.3) {
            const ok = held.to === key, c = held; held = null;
            if (ok) {
              sfx.correct(); c.placed = true;
              const m = c.mesh; const y0 = m.position.y;
              tween(0.6, k => { m.position.set(b.x, y0 + k * 3, b.z); m.scale.setScalar(1 - k); }).then(() => { H.scene.remove(m); });
            } else {
              sfx.wrong();
              c.mesh.position.set(rand(area.x0, area.x1), 0.9, rand(area.z0, area.z1)); onGround.push(c);
            }
            if (b.floor) { const col = b.floor.material.color.getHex(); b.floor.material.color.setHex(ok ? 0x4bff8a : 0xff3b30); setTimeout(() => b.floor.material.color.setHex(col), 600); }
            onResult && onResult(c, ok, key);
            refill(); showCarry();
            W.place(p.x, p.z + 2.6, Math.PI); // step back out of the arch
            break;
          }
        }
      }
      if (seconds) {
        left -= dt; timer.textContent = Math.max(0, Math.ceil(left)) + ' s';
        timer.classList.toggle('low', left < 15);
      }
      if (onTick) onTick(dt, t);
      const allDone = pending.every(c => c.placed);
      if (allDone || (seconds && left <= 0)) {
        done = true; W.onMove = prevMove;
        carry.classList.add('hidden'); timer.classList.add('hidden');
        [...onGround, ...(held ? [held] : [])].forEach(c => H.scene.remove(c.mesh));
        queue.forEach(() => {});
        resolve({ placed: pending.filter(c => c.placed).length, missed: pending.filter(c => !c.placed), timeLeft: Math.max(0, left) });
      }
    };
  });
}
