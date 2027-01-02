// Walking in a 3D scene: arrow keys / W A S D, or tap the ground to walk there. The camera follows.
// Glowing rings mark places to go; walking into a ring triggers it.
// © 2026 Aristotle. All rights reserved.
import { THREE, flyCam, addLabel, glow } from './engine.js?v=afa6d0a5';
import E from './engine.js?v=afa6d0a5';
import { makePerson, stepToward } from './world/people.js?v=afa6d0a5';

export function makeWalker(H, bounds, opts = {}) {
  const player = makePerson('inspector', { moustache: 1 });
  player.position.set(...(opts.start ?? [0, 0, 30])); player.rotation.y = Math.PI;
  H.scene.add(player); H.people.player = player;
  const W = { player, enabled: false, target: null, keys: {}, rings: [], followers: [], camOff: new THREE.Vector3(0, 7.5, 10.5), speed: 4.2, onMove: null };
  const kd = e => { const k = e.key.toLowerCase(); if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', 'w', 'a', 's', 'd'].includes(k)) { W.keys[k] = true; W.target = null; e.preventDefault(); } };
  const ku = e => { W.keys[e.key.toLowerCase()] = false; };
  addEventListener('keydown', kd); addEventListener('keyup', ku);
  // the ground: a big invisible plane for tap-to-walk
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(400, 400), new THREE.MeshBasicMaterial({ visible: false }));
  ground.rotation.x = -Math.PI / 2; ground.position.y = 0.01; H.scene.add(ground);
  ground.userData.onPick = (hit) => { if (!W.enabled) return; W.target = { x: hit.point.x, z: hit.point.z }; marker.position.set(hit.point.x, 0.03, hit.point.z); marker.visible = true; markerT = 1; };
  const marker = new THREE.Mesh(new THREE.RingGeometry(0.3, 0.42, 24), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.8, depthWrite: false }));
  marker.rotation.x = -Math.PI / 2; marker.visible = false; H.scene.add(marker);
  let markerT = 0;

  W.addRing = (key, x, z, label, color = 0x4bff8a, r = 1.4) => {
    const g = new THREE.Group(); g.position.set(x, 0, z); H.scene.add(g);
    const ring = new THREE.Mesh(new THREE.RingGeometry(r - 0.18, r, 40), new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.85, depthWrite: false, side: THREE.DoubleSide }));
    ring.rotation.x = -Math.PI / 2; ring.position.y = 0.04; g.add(ring);
    const disc = new THREE.Mesh(new THREE.CircleGeometry(r - 0.18, 40), new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.18, depthWrite: false }));
    disc.rotation.x = -Math.PI / 2; disc.position.y = 0.03; g.add(disc);
    const beam = glow(color, 2.4, 0.5); beam.position.y = 1.2; g.add(beam);
    const anchor = new THREE.Object3D(); anchor.position.y = 2.6; g.add(anchor);
    const lbl = label ? addLabel(H, anchor, label, 0, 'ring') : null;
    const R = { key, x, z, r, g, ring, lbl, active: true, inside: false, cb: null };
    R.remove = () => { R.active = false; g.visible = false; if (lbl) lbl.show(false); };
    R.show = (v) => { R.active = v; g.visible = v; if (lbl) lbl.show(v); };
    W.rings.push(R);
    return R;
  };
  W.waitRing = (rings) => new Promise(res => { rings.forEach(R => { R.show(true); R.cb = () => { rings.forEach(o => { o.cb = null; }); res(R.key); }; }); });
  W.follow = (p, dist = 1.6) => { W.followers.push({ p, dist }); };
  W.unfollow = (p) => { W.followers = W.followers.filter(f => f.p !== p); };
  W.place = (x, z, ry = Math.PI) => { player.position.set(x, 0, z); player.rotation.y = ry; W.target = null; };
  W.camNow = () => { const p = player.position; flyCam([p.x + W.camOff.x, W.camOff.y, p.z + W.camOff.z], [p.x, 1.2, p.z - 1.5], 0); };
  W.camTo = (dur = 1) => { const p = player.position; return flyCam([p.x + W.camOff.x, W.camOff.y, p.z + W.camOff.z], [p.x, 1.2, p.z - 1.5], dur); };
  W.walkTo = (x, z) => { W.target = { x, z }; };

  W.tick = (dt, t) => {
    player.userData.tick(dt, t);
    if (markerT > 0) { markerT -= dt; marker.material.opacity = Math.max(0, markerT); if (markerT <= 0) marker.visible = false; }
    W.rings.forEach(R => { if (R.active) R.ring.material.opacity = 0.55 + Math.sin(t * 4) * 0.3; });
    if (!W.enabled) { player.userData.speed = 0; return; }
    let mx = 0, mz = 0; const k = W.keys;
    if (k.arrowup || k.w) mz -= 1; if (k.arrowdown || k.s) mz += 1; if (k.arrowleft || k.a) mx -= 1; if (k.arrowright || k.d) mx += 1;
    const p = player.position;
    if (mx || mz) {
      const d = Math.hypot(mx, mz); mx /= d; mz /= d;
      p.x += mx * W.speed * dt; p.z += mz * W.speed * dt;
      player.rotation.y = Math.atan2(mx, mz); player.userData.speed = W.speed / 3;
    } else if (W.target) {
      if (stepToward(player, W.target.x, W.target.z, dt, W.speed)) W.target = null;
    } else player.userData.speed = 0;
    p.x = Math.max(bounds.x0, Math.min(bounds.x1, p.x)); p.z = Math.max(bounds.z0, Math.min(bounds.z1, p.z));
    if (opts.block) opts.block(p);
    // followers trail behind
    W.followers.forEach((f, i) => {
      const fp = f.p.position; const dx = p.x - fp.x, dz = p.z - fp.z, d = Math.hypot(dx, dz);
      const want = f.dist * (i + 1);
      if (d > want) stepToward(f.p, p.x - dx / d * want, p.z - dz / d * want, dt, W.speed * 1.05); else f.p.userData.speed = 0;
    });
    // camera follows smoothly
    const cam = E.camera, look = cam.userData.look;
    const tx = p.x + W.camOff.x * E.fit, ty = W.camOff.y * E.fit, tz = p.z + W.camOff.z * E.fit;
    const a = Math.min(1, dt * 3.2);
    cam.position.x += (tx - cam.position.x) * a; cam.position.y += (ty - cam.position.y) * a; cam.position.z += (tz - cam.position.z) * a;
    look.x += (p.x - look.x) * a; look.y += (1.2 - look.y) * a; look.z += (p.z - 1.5 - look.z) * a;
    cam.lookAt(look);
    // rings
    W.rings.forEach(R => {
      if (!R.active) return;
      const inside = Math.hypot(p.x - R.x, p.z - R.z) < R.r;
      if (inside && !R.inside && R.cb) { const cb = R.cb; cb(); }
      R.inside = inside;
    });
    if (W.onMove) W.onMove(p, dt, t);
  };
  W.dispose = () => { removeEventListener('keydown', kd); removeEventListener('keyup', ku); };
  return W;
}
