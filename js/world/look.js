// Realism, built in code: procedural textures with surface relief (wood, marble, plaster, asphalt, concrete),
// moving sea water, a night-lit Mumbai skyline, rain, walking crowds and headlight glow.
// Everything here is drawn at run time, so it adds almost nothing to the download.
// © 2026 Aristotle. All rights reserved.
import { THREE, glow } from '../engine.js?v=7d450d68';
import E from '../engine.js?v=7d450d68';
import { makePerson } from './people.js?v=7d450d68';

const cache = new Map();
const rnd = (a, b) => a + Math.random() * (b - a);
// a grey height canvas -> colour map, normal map and roughness map
function bake(key, size, drawHeight, colorize, { repeat = [1, 1], rough = [0.6, 0.9], strength = 2.2 } = {}) {
  if (cache.has(key)) { const c = cache.get(key); return { map: c.map.clone(), normalMap: c.normalMap.clone(), roughnessMap: c.roughnessMap.clone(), _shared: true }; }
  const hc = document.createElement('canvas'); hc.width = hc.height = size; const hg = hc.getContext('2d');
  drawHeight(hg, size);
  const hd = hg.getImageData(0, 0, size, size).data;
  const H = (x, y) => hd[(((y + size) % size) * size + ((x + size) % size)) * 4] / 255;
  const mk = () => { const c = document.createElement('canvas'); c.width = c.height = size; return c; };
  const nc = mk(), ng = nc.getContext('2d'), nd = ng.createImageData(size, size);
  const rc = mk(), rg = rc.getContext('2d'), rd = rg.createImageData(size, size);
  const cc = mk(), cg = cc.getContext('2d'), cd = cg.createImageData(size, size);
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const i = (y * size + x) * 4, h = H(x, y);
    const dx = (H(x + 1, y) - H(x - 1, y)) * strength, dy = (H(x, y + 1) - H(x, y - 1)) * strength;
    const l = Math.hypot(dx, dy, 1);
    nd.data[i] = (-dx / l * 0.5 + 0.5) * 255; nd.data[i + 1] = (dy / l * 0.5 + 0.5) * 255; nd.data[i + 2] = (1 / l * 0.5 + 0.5) * 255; nd.data[i + 3] = 255;
    const r = rough[0] + (rough[1] - rough[0]) * (1 - h); rd.data[i] = rd.data[i + 1] = rd.data[i + 2] = r * 255; rd.data[i + 3] = 255;
    const [cr, cgv, cb] = colorize(h, x, y); cd.data[i] = cr; cd.data[i + 1] = cgv; cd.data[i + 2] = cb; cd.data[i + 3] = 255;
  }
  ng.putImageData(nd, 0, 0); rg.putImageData(rd, 0, 0); cg.putImageData(cd, 0, 0);
  const tex = (c, srgb) => { const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...repeat); t.anisotropy = 8; if (srgb) t.colorSpace = THREE.SRGBColorSpace; return t; };
  const out = { map: tex(cc, true), normalMap: tex(nc), roughnessMap: tex(rc) };
  cache.set(key, out);
  return out;
}
function noise(g, s, n, a, r0, r1) { for (let i = 0; i < n; i++) { g.fillStyle = `rgba(255,255,255,${a})`; g.beginPath(); g.arc(Math.random() * s, Math.random() * s, rnd(r0, r1), 0, 7); g.fill(); g.fillStyle = `rgba(0,0,0,${a})`; g.beginPath(); g.arc(Math.random() * s, Math.random() * s, rnd(r0, r1), 0, 7); g.fill(); } }
const mix = (c1, c2, t) => [0, 1, 2].map(k => c1[k] + (c2[k] - c1[k]) * t);
const hex = (h) => [(h >> 16) & 255, (h >> 8) & 255, h & 255];

export const TEX = {
  wood(c1 = 0x7a4a26, c2 = 0x4a2a14, rep = [2, 2]) {
    return bake('wood' + c1 + c2 + rep, 256, (g, s) => {
      g.fillStyle = '#808080'; g.fillRect(0, 0, s, s);
      for (let y = 0; y < s; y += 2) { const v = 128 + Math.sin(y * 0.09 + Math.sin(y * 0.013) * 6) * 50 + rnd(-12, 12); g.fillStyle = `rgb(${v},${v},${v})`; g.fillRect(0, y, s, 2); }
      g.fillStyle = 'rgba(0,0,0,.55)'; for (let x = 0; x < s; x += 64) g.fillRect(x, 0, 2, s); // plank joints
      for (let k = 0; k < 6; k++) { g.fillStyle = 'rgba(0,0,0,.25)'; g.beginPath(); g.ellipse(rnd(0, s), rnd(0, s), rnd(3, 8), rnd(8, 16), 0, 0, 7); g.fill(); }
    }, (h) => mix(hex(c2), hex(c1), h), { repeat: rep, rough: [0.35, 0.75], strength: 1.6 });
  },
  marble(c1 = 0xece6da, c2 = 0x9a9488, rep = [4, 4]) {
    return bake('marble' + c1 + rep, 256, (g, s) => {
      g.fillStyle = '#e0e0e0'; g.fillRect(0, 0, s, s);
      for (let k = 0; k < 14; k++) { g.strokeStyle = `rgba(40,40,40,${rnd(0.15, 0.4)})`; g.lineWidth = rnd(0.6, 2.2); g.beginPath(); let x = rnd(0, s), y = 0; g.moveTo(x, y); while (y < s) { x += rnd(-14, 14); y += rnd(6, 18); g.lineTo(x, y); } g.stroke(); }
      g.fillStyle = 'rgba(0,0,0,.6)'; for (let i = 0; i <= s; i += 128) { g.fillRect(i, 0, 2, s); g.fillRect(0, i, s, 2); } // tile joints
    }, (h) => mix(hex(c2), hex(c1), h), { repeat: rep, rough: [0.08, 0.3], strength: 1.2 });
  },
  plaster(c = 0xe8dcc4, rep = [4, 3]) {
    return bake('plaster' + c + rep, 256, (g, s) => { g.fillStyle = '#909090'; g.fillRect(0, 0, s, s); noise(g, s, 900, 0.05, 1, 5); }, (h) => mix(hex(c).map(v => v * 0.86), hex(c), h), { repeat: rep, rough: [0.8, 0.95], strength: 1.4 });
  },
  asphalt(rep = [1, 40]) {
    return bake('asphalt' + rep, 512, (g, s) => {
      g.fillStyle = '#707070'; g.fillRect(0, 0, s, s); noise(g, s, 4000, 0.12, 0.5, 1.6);
      // lane markings and edge lines, raised slightly
      g.fillStyle = '#f0f0f0'; for (const x of [s * 0.33, s * 0.66]) for (let y = 0; y < s; y += 64) g.fillRect(x - 3, y, 6, 34);
      g.fillStyle = '#d8d8d8'; g.fillRect(8, 0, 6, s); g.fillRect(s - 14, 0, 6, s);
    }, (h, x) => { const lane = Math.abs(x - 512 * 0.33) < 4 || Math.abs(x - 512 * 0.66) < 4; const edge = (x >= 8 && x < 14) || (x >= 512 - 14 && x < 512 - 8); if (edge) return [242, 194, 0]; if (lane && h > 0.8) return [235, 235, 235]; const v = 48 + h * 38; return [v, v, v + 3]; }, { repeat: rep, rough: [0.55, 0.9], strength: 2.4 });
  },
  concrete(c = 0x9a948c, rep = [3, 3]) {
    return bake('concrete' + c + rep, 256, (g, s) => { g.fillStyle = '#888'; g.fillRect(0, 0, s, s); noise(g, s, 1500, 0.08, 0.6, 3); g.strokeStyle = 'rgba(0,0,0,.4)'; g.lineWidth = 1.5; for (let k = 0; k < 4; k++) { g.beginPath(); let x = rnd(0, s), y = rnd(0, s); g.moveTo(x, y); for (let j = 0; j < 8; j++) { x += rnd(-20, 20); y += rnd(-20, 20); g.lineTo(x, y); } g.stroke(); } }, (h) => mix(hex(c).map(v => v * 0.8), hex(c), h), { repeat: rep, rough: [0.7, 0.95], strength: 1.8 });
  },
  stone(c = 0xd2c19c, rep = [3, 2]) {
    return bake('stone' + c + rep, 256, (g, s) => {
      g.fillStyle = '#9a9a9a'; g.fillRect(0, 0, s, s); noise(g, s, 700, 0.06, 1, 4);
      g.fillStyle = 'rgba(0,0,0,.7)'; for (let y = 0; y < s; y += 32) { g.fillRect(0, y, s, 2); for (let x = (y / 32) % 2 ? 32 : 0; x < s; x += 64) g.fillRect(x, y, 2, 32); }
    }, (h) => mix(hex(c).map(v => v * 0.78), hex(c), h), { repeat: rep, rough: [0.7, 0.95], strength: 2 });
  },
};
// a MeshStandardMaterial from one of the textures above
export function surface(t, o = {}) {
  return new THREE.MeshStandardMaterial({ map: t.map, normalMap: t.normalMap, roughnessMap: t.roughnessMap, roughness: o.r ?? 1, metalness: o.m ?? 0, envMap: E.envMap, envMapIntensity: o.env ?? 0.9, normalScale: new THREE.Vector2(o.n ?? 1, o.n ?? 1) });
}
export function retexture(mesh, t, repeat, o) {
  const tt = { map: t.map, normalMap: t.normalMap, roughnessMap: t.roughnessMap };
  if (repeat) for (const k of ['map', 'normalMap', 'roughnessMap']) { tt[k] = t[k].clone(); tt[k].repeat.set(...repeat); tt[k].needsUpdate = true; }
  mesh.material = surface(tt, o);
}

// sea water: a glossy surface whose ripples drift; the sky and the sun reflect in it
let waterN = null;
export function water(w, l, color = 0x1d5a80) {
  if (!waterN) {
    waterN = bake('water', 256, (g, s) => { g.fillStyle = '#808080'; g.fillRect(0, 0, s, s); for (let i = 0; i < 260; i++) { const x = rnd(0, s), y = rnd(0, s), r = rnd(6, 26); const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, 'rgba(255,255,255,.35)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(x - r, y - r, r * 2, r * 2); } }, () => [0, 0, 0], { strength: 3 });
  }
  const n1 = waterN.normalMap.clone(); n1.repeat.set(w / 14, l / 14); n1.needsUpdate = true;
  const m = new THREE.MeshPhysicalMaterial({ color, roughness: 0.12, metalness: 0.05, envMap: E.envMap, envMapIntensity: 1.3, normalMap: n1, normalScale: new THREE.Vector2(0.9, 0.9), clearcoat: 0.6, clearcoatRoughness: 0.1, transparent: false });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, l, 60, 120), m);
  mesh.rotation.x = -Math.PI / 2; mesh.receiveShadow = true;
  // gentle swell in the geometry
  const pos = mesh.geometry.attributes.position, base = Float32Array.from(pos.array);
  mesh.userData.tick = (dt, t) => {
    n1.offset.x += dt * 0.012; n1.offset.y += dt * 0.02;
    for (let i = 0; i < pos.count; i++) { const x = base[i * 3], y = base[i * 3 + 1]; pos.array[i * 3 + 2] = Math.sin(x * 0.05 + t * 0.9) * 0.35 + Math.sin(y * 0.03 - t * 0.7) * 0.45; }
    pos.needsUpdate = true;
  };
  return mesh;
}

// a skyline of towers with lit windows; some have crowns and red aviation lights
function towerDraw(night, seed) {
  return (g, s) => {
    let r = (seed + 1) * 9301 + 49297; const rand = () => (r = (r * 9301 + 49297) % 233280) / 233280; // same windows lit in both maps
    g.fillStyle = '#4a4a4a'; g.fillRect(0, 0, s, s);
    for (let y = 4; y < s; y += 10) for (let x = 4; x < s; x += 10) { g.fillStyle = rand() < (night ? 0.45 : 0.2) ? '#fff' : '#bbb'; g.fillRect(x, y, 6, 7); }
  };
}
function towerTex(seed, night) {
  return bake('tower' + seed + night, 128, towerDraw(night, seed), (h) => (h > 0.95 ? [255, 214, 140] : h > 0.6 ? [70, 96, 122] : [[190, 182, 170], [160, 178, 196], [214, 204, 188]][seed % 3]), { repeat: [1, 1], rough: [0.15, 0.8], strength: 0.8 });
}
// only the lit windows glow at night; the walls stay dark
function towerGlow(seed) {
  return bake('towerE' + seed, 128, towerDraw(true, seed), (h) => (h > 0.95 ? [255, 214, 140] : [0, 0, 0]), { repeat: [1, 1] }).map;
}
export function skyline(scene, { x0, x1, z0, z1, count = 40, hMin = 20, hMax = 110, night = false } = {}) {
  const g = new THREE.Group(); const ticks = [];
  for (let i = 0; i < count; i++) {
    const w = rnd(8, 18), d = rnd(8, 16), h = rnd(hMin, hMax);
    const t = towerTex(i % 6, night);
    const mm = t.map.clone(); mm.repeat.set(w / 10, h / 12); mm.needsUpdate = true;
    const em = night ? towerGlow(i % 6).clone() : null; if (em) { em.repeat.copy(mm.repeat); em.needsUpdate = true; }
    const m = new THREE.MeshStandardMaterial({ map: mm, roughness: 0.5, metalness: 0.2, envMap: E.envMap, envMapIntensity: 1.1, emissive: night ? 0xffffff : 0x000000, emissiveMap: em, emissiveIntensity: night ? 0.9 : 0 });
    const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m);
    b.position.set(rnd(x0, x1), h / 2 - 6, rnd(z0, z1)); g.add(b);
    if (Math.random() < 0.3) { const crown = new THREE.Mesh(new THREE.CylinderGeometry(w * 0.25, w * 0.42, h * 0.12, 4), m); crown.position.set(b.position.x, h - 6 + h * 0.06, b.position.z); crown.rotation.y = Math.PI / 4; g.add(crown); }
    if (h > 70) { const red = glow(0xff3030, 3, 0.9); red.position.set(b.position.x, h - 4, b.position.z); g.add(red); ticks.push((dt, tt) => { red.visible = Math.sin(tt * 2 + i) > 0; }); }
  }
  scene.add(g);
  return { group: g, tick: (dt, t) => ticks.forEach(f => f(dt, t)) };
}

// rain: streaks that fall around the camera
export function rain(scene, { count = E.gfx === 'fast' ? 600 : 1800, area = 40, height = 22 } = {}) {
  const geo = new THREE.BufferGeometry(); const pos = new Float32Array(count * 6); const spd = new Float32Array(count);
  for (let i = 0; i < count; i++) { const x = rnd(-area, area), y = rnd(0, height), z = rnd(-area, area); pos.set([x, y, z, x + 0.05, y - 0.7, z], i * 6); spd[i] = rnd(18, 26); }
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const lines = new THREE.LineSegments(geo, new THREE.LineBasicMaterial({ color: 0xc8d8ea, transparent: true, opacity: 0.42, depthWrite: false }));
  lines.frustumCulled = false; scene.add(lines);
  const tick = (dt) => {
    const c = E.camera.position;
    for (let i = 0; i < count; i++) {
      let y = pos[i * 6 + 1] - spd[i] * dt;
      if (y < 0) { y = height; pos[i * 6] = c.x + rnd(-area, area); pos[i * 6 + 2] = c.z + rnd(-area, area); pos[i * 6 + 3] = pos[i * 6] + 0.05; pos[i * 6 + 5] = pos[i * 6 + 2]; }
      pos[i * 6 + 1] = y; pos[i * 6 + 4] = y - 0.7;
    }
    geo.attributes.position.needsUpdate = true;
  };
  return { lines, tick, set: (on) => { lines.visible = on; } };
}

// people walking along a line, back and forth
export function walkers(scene, { n = 10, path = [[-9, 30], [-9, -20]], speed = [0.9, 1.5] } = {}) {
  const list = [];
  for (let i = 0; i < n; i++) {
    const p = makePerson(Math.random() < 0.2 ? 'manager' : 'civilian'); scene.add(p);
    const [a, b] = path; const t0 = Math.random(), v = rnd(...speed) * (Math.random() < 0.5 ? 1 : -1), off = rnd(-0.8, 0.8);
    list.push({ p, t: t0, v, off, a, b });
  }
  const len = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]);
  const tick = (dt, time) => {
    for (const w of list) {
      w.t += w.v * dt / len(w.a, w.b); if (w.t > 1) { w.t = 1; w.v *= -1; } if (w.t < 0) { w.t = 0; w.v *= -1; }
      const x = w.a[0] + (w.b[0] - w.a[0]) * w.t + w.off, z = w.a[1] + (w.b[1] - w.a[1]) * w.t;
      w.p.position.set(x, 0, z); w.p.rotation.y = Math.atan2((w.b[0] - w.a[0]) * Math.sign(w.v), (w.b[1] - w.a[1]) * Math.sign(w.v));
      w.p.userData.speed = Math.abs(w.v) / 3; w.p.userData.tick(dt, time);
    }
  };
  return { list, tick };
}

// glowing headlights and tail lights on a car built by makeCar
export function carGlow(car) {
  for (const x of [-0.6, 0.6]) { const h = glow(0xfff2c8, 1.1, 0.85); h.position.set(x, 0.65, 2.0); car.add(h); const t = glow(0xff3030, 0.7, 0.7); t.position.set(x, 0.7, -1.95); car.add(t); }
  return car;
}
