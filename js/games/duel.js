// The objection duel: the accused fires an argument (a glowing scroll) across the courtroom. Block it with the
// exact law before it reaches you. Wrong or late blocks let it hit, and the accused's escape meter rises.
// © 2026 Aristotle. All rights reserved.
import { THREE, glow, textPlane, tween, flyCam } from '../engine.js?v=0c5afef8';
import E from '../engine.js?v=0c5afef8';
import { sfx, fx, say } from '../audio.js?v=0c5afef8';
import { choose, reveal } from './choice.js?v=0c5afef8';

function wrap(s, n = 30) { const out = []; let line = ''; for (const w of s.split(' ')) { if ((line + ' ' + w).trim().length > n) { out.push(line.trim()); line = w; } else line += ' ' + w; } if (line.trim()) out.push(line.trim()); return out.join('\n'); }

import { setTopic } from '../topic.js?v=0c5afef8';
export async function runDuel({ CH, items, seconds = 30, attacker, cam = 'duel', onResult, lineWin, lineLose, kicker = 'Objection!' }) {
  flyCam(...CH.cams[cam], 1.2);
  const flash = document.getElementById('flash');
  let correct = 0;
  for (let n = 0; n < items.length; n++) {
    const it = items[n]; setTopic(it.arg);
    attacker.userData.armPose = 'argue';
    fx.paper();
    const lines = wrap(it.arg, 30).split('\n').length;
    const scroll = textPlane(wrap(it.arg, 30), { w: 1024, h: Math.max(220, 64 * lines + 80), size: 52, color: '#3a2410', bg: 'rgba(255,240,200,.97)', pw: 3.2 });
    const gl = glow(0xffb347, 5, 0.45); gl.position.z = -0.05; scroll.add(gl);
    const from = attacker.position.clone().add(new THREE.Vector3(0.4, 2.2, 0.4));
    const camPos = E.camera.position.clone();
    const to = camPos.clone().lerp(from, 0.18); to.y -= 0.3;
    scroll.position.copy(from); scroll.scale.setScalar(0.3); CH.scene.add(scroll);
    let flying = true, prog = 0;
    const speed = 1 / seconds;
    const tick = (dt, t) => {
      if (!flying) return;
      prog = Math.min(1, prog + dt * speed);
      const k = prog;
      scroll.position.lerpVectors(from, to, k); scroll.position.y += Math.sin(k * Math.PI) * 0.8;
      scroll.scale.setScalar(0.3 + 0.7 * Math.min(1, k * 3));
      scroll.lookAt(E.camera.position);
      scroll.rotation.z = Math.sin(t * 3) * 0.04;
    };
    CH.ticks.push(tick);
    const res = await choose({ kicker: `${kicker} · Argument ${n + 1} of ${items.length}`, title: 'Kaagaz argues:', html: `<blockquote class="argq">${it.arg}</blockquote><p class="hintline">Block it with the exact law.</p>`, options: it.options, seconds, shuffle: true });
    flying = false;
    attacker.userData.armPose = null;
    const ok = res.i === it.a;
    if (ok) {
      correct++; fx.shield(); sfx.correct();
      const sh = glow(0x7fe3ff, 0.1, 0.9); sh.position.copy(scroll.position); CH.scene.add(sh);
      tween(0.5, k => { sh.scale.setScalar(0.1 + k * 7); sh.material.opacity = 0.9 * (1 - k); scroll.scale.setScalar((1 - k) * scroll.scale.x + 0.001); }).then(() => { CH.scene.remove(sh); CH.scene.remove(scroll); });
      attacker.userData.mood = 'nod';
      if (lineLose && n === items.length - 1) say(lineLose.text, { who: lineLose.who });
    } else {
      const p0 = scroll.position.clone();
      tween(0.35, k => { scroll.position.lerpVectors(p0, E.camera.position, k); }).then(() => { CH.scene.remove(scroll); });
      setTimeout(() => { fx.hit(); flash.classList.remove('hidden'); flash.classList.add('on'); setTimeout(() => { flash.classList.remove('on'); flash.classList.add('hidden'); }, 450); }, 330);
      attacker.userData.mood = 'laugh';
      if (lineWin && n % 3 === 0) say(lineWin.text, { who: lineWin.who });
    }
    onResult && onResult(it, ok, res);
    await reveal(res, it.a, it.why, { good: 'Objection sustained', bad: 'Objection fails' });
    attacker.userData.mood = 'idle';
    CH.ticks.splice(CH.ticks.indexOf(tick), 1);
  }
  return { correct, total: items.length };
}
