// The sea link for the chase: a long bridge over the sea with cable pylons, toll gantries and the toll plaza.
// © 2026 Aristotle. All rights reserved.
import { THREE, mat, glow, textPlane, canvasTex, skyDome, lights } from '../engine.js?v=0c5afef8';
import E from '../engine.js?v=0c5afef8';
import { makeCar } from './city.js?v=0c5afef8';
import { makePerson } from './people.js?v=0c5afef8';
import { TEX, surface, water, skyline, rain } from './look.js?v=0c5afef8';

export const LANES = [-3.2, 0, 3.2];
export const GATE_GAP = 170, FIRST_GATE = 160;

function box(w, h, d, m) { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); b.castShadow = true; b.receiveShadow = true; return b; }

export function buildRoad(nGates = 8, opts = {}) {
  const scene = new THREE.Scene();
  const wet = !!opts.rain;
  scene.add(wet ? skyDome(0x4a5a6e, 0x9aa4ae, 900, [-0.4, 0.2, -1]) : skyDome(0x1d5fb8, 0xffc48a, 900, [-0.45, 0.1, -1]));
  scene.fog = wet ? new THREE.Fog(0x9aa4ae, 50, 360) : new THREE.Fog(0xffc9a0, 80, 520);
  const L = lights(scene, wet ? { sunPos: [-30, 40, 20], shadowSize: 30, sun: 1.1, hemi: 1.3, sky: 0xc8d2de, ground: 0x404850 } : { sunPos: [-30, 40, 20], shadowSize: 30, sun: 2.2, hemi: 1 });
  scene.add(L.sun.target);
  const H = { scene, ticks: [], gates: [], sun: L.sun };
  const length = FIRST_GATE + GATE_GAP * nGates + 200;
  H.length = length;
  // sea: moving water that reflects the sky
  const sea = water(1200, length + 900, wet ? 0x2a4a5e : 0x1d5a80);
  sea.position.set(0, -6, -length / 2 + 100); scene.add(sea);
  H.ticks.push(sea.userData.tick);
  // road deck
  // asphalt with grain and raised lane paint; in rain it turns dark and shiny
  const at = TEX.asphalt([1, length / 30]);
  for (const k of ['map', 'normalMap', 'roughnessMap']) { at[k] = at[k].clone(); at[k].repeat.set(1, (length + 300) / 30); at[k].needsUpdate = true; }
  const roadM = surface(at, { r: wet ? 0.35 : 1, env: wet ? 1.8 : 0.6 });
  if (wet) roadM.color.setScalar(0.7);
  const road = new THREE.Mesh(new THREE.PlaneGeometry(10.5, length + 300), roadM);
  road.rotation.x = -Math.PI / 2; road.position.set(0, 0, -length / 2 + 100); road.receiveShadow = true; scene.add(road);
  const conc = TEX.concrete(0xa8a39a, [1, 40]);
  const deck = box(12, 1, length + 300, surface(conc, { r: 1 })); deck.position.set(0, -0.55, -length / 2 + 100); scene.add(deck);
  for (const s of [-1, 1]) { const rail = box(0.3, 0.9, length + 300, mat(0xd0d4d8, { m: 0.5, r: 0.4 })); rail.position.set(5.6 * s, 0.45, -length / 2 + 100); scene.add(rail); }
  // cable-stayed pylons
  const pyM = surface(TEX.concrete(0xd9d4cc, [1, 6]), { r: 1 }), cableM = new THREE.LineBasicMaterial({ color: 0xf0f0f0 });
  for (let z = -60; z > -length; z -= 260) {
    const py = new THREE.Group(); py.position.z = z; scene.add(py);
    for (const s of [-1, 1]) { const leg = box(1, 46, 1.4, pyM); leg.position.set(7 * s, 17, 0); leg.rotation.z = -0.12 * s; py.add(leg); }
    const top = box(6, 2, 1.4, pyM); top.position.set(0, 39, 0); py.add(top);
    const pts = [];
    for (let k = 1; k <= 9; k++) for (const dir of [-1, 1]) for (const s of [-1, 1]) { pts.push(new THREE.Vector3(2.6 * s, 37 - k * 0.6, 0), new THREE.Vector3(5.6 * s, 0.6, dir * k * 12)); }
    const geo = new THREE.BufferGeometry().setFromPoints(pts);
    py.add(new THREE.LineSegments(geo, cableM));
  }
  // Mumbai skyline across the water, with lit windows and red lights on the tallest towers
  const sky1 = skyline(scene, { x0: -340, x1: -170, z0: -length, z1: 60, count: E.gfx === 'fast' ? 34 : 60, hMin: 20, hMax: 130, night: wet });
  const sky2 = skyline(scene, { x0: 200, x1: 320, z0: -length * 0.7, z1: -length * 0.2, count: E.gfx === 'fast' ? 10 : 18, hMin: 15, hMax: 70, night: wet });
  H.ticks.push(sky1.tick, sky2.tick);
  if (wet) { const R = rain(scene); H.ticks.push(R.tick); H.rain = R; }

  // toll gantries with three lanes
  const gateM = mat(0x2a3a4a, { m: 0.5, r: 0.4 });
  for (let i = 0; i < nGates; i++) {
    const z = -(FIRST_GATE + i * GATE_GAP);
    const g = new THREE.Group(); g.position.z = z; scene.add(g);
    for (const x of [-5.4, -1.6, 1.6, 5.4]) { const p = box(0.4, 6.2, 0.4, gateM); p.position.set(x, 3.1, 0); g.add(p); }
    const beam = box(11.4, 0.7, 0.6, gateM); beam.position.set(0, 6.1, 0); g.add(beam);
    const signs = [], arms = [];
    for (let l = 0; l < 3; l++) {
      const sg = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 1.5), new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false }));
      sg.position.set(LANES[l], 5.1, 0.35); g.add(sg); signs.push(sg);
      const arm = new THREE.Group(); arm.position.set(LANES[l] - 1.5, 1.0, 0.2); g.add(arm);
      const bar = box(3, 0.16, 0.16, mat(0xff3b30, { r: 0.5 })); bar.position.x = 1.5; arm.add(bar);
      const stripe = box(0.4, 0.17, 0.17, mat(0xffffff)); stripe.position.x = 1.0; arm.add(stripe); const st2 = stripe.clone(); st2.position.x = 2.0; arm.add(st2);
      arms.push(arm);
    }
    const num = textPlane('GATE ' + (i + 1), { w: 512, h: 96, size: 64, color: '#ffd166', bg: 'rgba(0,0,0,.75)', pw: 3 }); num.position.set(0, 7.0, 0.35); g.add(num);
    H.gates.push({ z, group: g, signs, arms, done: false });
  }
  // toll plaza at the end, with police barricade
  const endZ = -(FIRST_GATE + nGates * GATE_GAP + 90);
  H.endZ = endZ;
  const plaza = new THREE.Group(); plaza.position.z = endZ; scene.add(plaza);
  const roof = box(14, 0.6, 8, mat(0xe8e2d6)); roof.position.y = 6.5; plaza.add(roof);
  for (const x of [-6, -2, 2, 6]) { const p = box(0.6, 6.5, 0.6, mat(0xc8c0b0)); p.position.set(x, 3.25, 0); plaza.add(p); }
  const tsign = textPlane(opts.plaza || 'TOLL PLAZA', { w: 512, h: 110, size: 72, color: '#ffffff', bg: 'rgba(20,80,160,.95)', pw: 5 }); tsign.position.set(0, 7.4, 4.05); plaza.add(tsign);
  const barricade = new THREE.Group(); barricade.position.z = 10; plaza.add(barricade);
  for (const x of [-3.2, 0, 3.2]) { const bc = box(2.6, 1, 0.5, mat(0xf2c200)); bc.position.set(x, 0.5, 0); barricade.add(bc); const st = box(2.62, 0.25, 0.52, mat(0x111111)); st.position.set(x, 0.55, 0); barricade.add(st); }
  H.plazaCops = [];
  for (const x of [-4.5, 4.5, -1.5]) { const c = makePerson('constable'); c.position.set(x, 0, 6); c.rotation.y = 0; plaza.add(c); H.plazaCops.push(c); H.ticks.push((dt, t) => c.userData.tick(dt, t)); }
  const pc = makeCar(0xffffff, 0x2050ff, { police: true }); pc.position.set(4.8, 0, 13); pc.rotation.y = 0.5; plaza.add(pc);
  H.ticks.push((dt, t) => { if (pc.userData.lights) { const on = Math.sin(t * 10) > 0; pc.userData.lights[0].visible = on; pc.userData.lights[1].visible = !on; } });

  // slow traffic in the lanes, for the deadline drive
  H.traffic = [];
  if (opts.traffic) {
    const cols = [0xd33f49, 0x3d7dd8, 0x2fa36b, 0xe0a030, 0x8a5cc8, 0xdddddd];
    for (let z = -70; z > endZ + 80; z -= 46 + Math.random() * 30) {
      if (H.gates.some(g => Math.abs(g.z - z) < 28)) continue;
      const lane = Math.floor(Math.random() * 3);
      const c = makeCar(cols[Math.floor(Math.random() * cols.length)], 0x333333); c.position.set(LANES[lane], 0, z); scene.add(c);
      H.traffic.push({ car: c, lane, z, hit: false });
      if (Math.random() < 0.25) { const l2 = (lane + 1 + Math.floor(Math.random() * 2)) % 3; const c2 = makeCar(cols[Math.floor(Math.random() * cols.length)], 0x333333); c2.position.set(LANES[l2], 0, z - 4); scene.add(c2); H.traffic.push({ car: c2, lane: l2, z: z - 4, hit: false }); }
    }
  }
  // cars
  H.player = makeCar(0xffffff, 0x2050ff, { police: true }); scene.add(H.player);
  H.kaagaz = makeCar(0xc9962a, 0x7a5a1a); scene.add(H.kaagaz);
  H.player.position.set(0, 0, 0); H.kaagaz.position.set(0, 0, -70);
  H.kaagazMan = makePerson('kaagaz'); H.kaagazMan.visible = false; scene.add(H.kaagazMan);
  H.meeraMan = makePerson('acp'); H.meeraMan.visible = false; scene.add(H.meeraMan);
  H.ticks.push((dt, t) => { const L2 = H.player.userData.lights; if (L2) { const on = Math.sin(t * 12) > 0; L2[0].visible = on; L2[1].visible = !on; } H.kaagazMan.userData.tick(dt, t); H.meeraMan.userData.tick(dt, t); });

  H.cams = {
    chaseStart: [[6, 4, 12], [0, 1, -10]],
    tollEnd: [[7, 4.5, endZ + 26], [0, 1.2, endZ + 14]],
  };
  H.update = (dt, t) => H.ticks.forEach(f => f(dt, t));
  return H;
}

// draw the lane answer onto a sign
export function paintSign(sign, text, sub = '', col = '#0b3d2e') {
  const tex = canvasTex(512, 220, (g, w, h) => {
    g.fillStyle = col; g.fillRect(0, 0, w, h);
    g.strokeStyle = '#ffffff'; g.lineWidth = 8; g.strokeRect(8, 8, w - 16, h - 16);
    g.fillStyle = '#ffffff'; g.textAlign = 'center'; g.textBaseline = 'middle';
    let size = 64; g.font = `800 ${size}px "Exo 2", sans-serif`;
    while (g.measureText(text).width > w - 40 && size > 30) { size -= 4; g.font = `800 ${size}px "Exo 2", sans-serif`; }
    g.fillText(text, w / 2, sub ? h / 2 - 22 : h / 2);
    if (sub) { g.font = '600 38px "Nunito", sans-serif'; g.fillText(sub, w / 2, h / 2 + 40); }
  });
  if (sign.material.map) sign.material.map.dispose();
  sign.material.map = tex; sign.material.needsUpdate = true;
}
