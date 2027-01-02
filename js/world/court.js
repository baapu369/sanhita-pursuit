// High Court courtroom interior and the Magistrate's courtroom (shared builder with different dressing).
// © 2026 Aristotle. All rights reserved.
import { THREE, mat, glow, textPlane, canvasTex, lights, makeDirector } from '../engine.js?v=0c5afef8';
import { makePerson } from './people.js?v=0c5afef8';
import { TEX, surface } from './look.js?v=0c5afef8';

function box(w, h, d, m) { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); b.castShadow = true; b.receiveShadow = true; return b; }

const TITLES = { hc: 'IN THE HIGH COURT OF JUDICATURE', mag: 'COURT OF THE JUDICIAL MAGISTRATE', sessions: 'COURT OF SESSION', cjm: 'COURT OF THE CHIEF JUDICIAL MAGISTRATE' };
export function buildCourt(kind = 'hc') {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(kind === 'hc' ? 0x2a1c12 : 0x2b2118);
  const L = lights(scene, { sunPos: [4, 14, 10], shadowSize: 16, sun: 1.6, hemi: 0.9, sky: 0xffe8c8, ground: 0x3a2a1a });
  const H = { scene, ticks: [], people: {} };
  const wood = surface(TEX.wood(0x7a4a26, 0x4a2a14, [1, 1]), { r: 0.8, env: 1.1 }), woodD = surface(TEX.wood(0x5a3218, 0x2e1a0c, [1, 1]), { r: 0.8, env: 1.1 }), cream = surface(TEX.plaster(0xe8dcc4, [3, 2]), { r: 1 });
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(22, 26), surface(TEX.marble(0xe6ddcc, 0x8a7f6c, [6, 7]), { r: 0.9, env: 1.2 }));
  floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);
  // walls
  const back = box(22, 10, 0.4, cream); back.position.set(0, 5, -11); scene.add(back);
  for (const s of [-1, 1]) { const w = box(0.4, 10, 26, cream); w.position.set(11 * s, 5, 0); scene.add(w);
    for (const z of [-6, 0, 6]) { const win = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 4), new THREE.MeshBasicMaterial({ color: 0xfff1c9 })); win.position.set(10.75 * s, 5.5, z); win.rotation.y = -s * Math.PI / 2; scene.add(win); const gw = glow(0xffe2a0, 5, 0.25); gw.position.copy(win.position); scene.add(gw); } }
  const panel = box(22, 2.2, 0.5, wood); panel.position.set(0, 1.1, -10.7); scene.add(panel);
  // the bench (raised dais)
  const dais = box(10, 1.2, 4, woodD); dais.position.set(0, 0.6, -8.5); scene.add(dais);
  const bench = box(9, 1.6, 0.6, wood); bench.position.set(0, 2.0, -6.8); scene.add(bench);
  const chairBack = box(1.4, 2.6, 0.3, mat(0x7a1d1d, { r: 0.6 })); chairBack.position.set(0, 2.9, -9.6); scene.add(chairBack);
  // scales of justice emblem on the back wall
  const emb = textPlane('⚖', { w: 256, h: 256, size: 200, color: '#e9c46a', pw: 2.2 }); emb.position.set(0, 6.6, -10.75); scene.add(emb);
  const title = textPlane(TITLES[kind] || TITLES.mag, { w: 1024, h: 110, size: 54, color: '#f3e3b5', bg: 'rgba(60,30,15,.9)', pw: 8 });
  title.position.set(0, 8.8, -10.75); scene.add(title);
  // lawyers' tables
  for (const s of [-1, 1]) { const t = box(3.4, 0.9, 1.4, wood); t.position.set(3.2 * s, 0.45, 0.5); scene.add(t); }
  // podium for Kaagaz
  const pod = box(1, 1.2, 0.7, woodD); pod.position.set(-3.2, 0.6, -1.4); scene.add(pod);
  // public benches
  for (let r = 0; r < 3; r++) for (const s of [-1, 1]) { const b = box(6, 0.5, 0.8, wood); b.position.set(4.5 * s, 0.25, 4.5 + r * 2); scene.add(b); const bb = box(6, 0.9, 0.15, wood); bb.position.set(4.5 * s, 0.7, 4.9 + r * 2); scene.add(bb); }
  // ceiling fans
  for (const x of [-5, 5]) { const f = new THREE.Group(); f.position.set(x, 8.5, 0); scene.add(f); for (let i = 0; i < 3; i++) { const bl = box(2, 0.04, 0.3, woodD); bl.rotation.y = i * 2.09; bl.position.set(Math.cos(i * 2.09) * 0.0, 0, 0); f.add(bl); } H.ticks.push((dt) => { f.rotation.y += dt * 4; }); }

  const add = (k, kind2, x, z, ry = 0, y = 0) => { const p = makePerson(kind2); p.position.set(x, y, z); p.rotation.y = ry; scene.add(p); H.people[k] = p; return p; };
  if (kind === 'hc' || kind === 'sessions') add('judge', 'judge', 0, -8.6, 0, 1.2); else add('judge', 'magistrate', 0, -8.6, 0, 1.2);
  add('kaagaz', 'kaagaz', -3.2, -2.3, 0.15);
  add('meera', 'acp', 5.3, 2.6, -0.9);
  add('defence', 'defence', -3.0, 1.7, Math.PI - 0.55);
  add('pp', 'pp', 3.0, 1.7, Math.PI + 0.55);
  add('amicus', 'amicus', 0.2, 3.0, Math.PI);
  // name boards on the lawyers' tables
  const tag = (t, x) => { const b = textPlane(t, { w: 512, h: 90, size: 40, color: '#f3e3b5', bg: 'rgba(40,20,10,.92)', pw: 2.2 }); b.position.set(x, 1.05, 1.22); scene.add(b); };
  tag('DEFENCE', -3.2); tag('PUBLIC PROSECUTOR', 3.2);
  { const b = textPlane('AMICUS CURIAE', { w: 512, h: 90, size: 40, color: '#e6dcff', bg: 'rgba(30,20,50,.92)', pw: 1.8 }); b.position.set(0.2, 0.5, 3.35); scene.add(b); }
  for (let i = 0; i < 6; i++) { const p = makePerson('civilian'); p.position.set((i % 2 ? 1 : -1) * (2.5 + (i % 3) * 1.6), 0.25, 4.4 + Math.floor(i / 2) * 2); p.rotation.y = Math.PI; scene.add(p); p.scale.setScalar(0.98); H.ticks.push((dt, t) => p.userData.tick(dt, t + i)); }
  H.people.judge.position.y = 1.2;
  H.ticks.push((dt, t) => { for (const k in H.people) H.people[k].userData.tick(dt, t); });

  H.cams = {
    hcBench: [[2.5, 4.2, 4.5], [0, 3.6, -8]],
    judgeClose: [[0.6, 3.6, -4.2], [0, 3.4, -8.6]],
    duel: [[2.8, 2.8, 6.5], [-2.2, 2.1, -3]],
    magBench: [[2.5, 4.2, 4.5], [0, 3.6, -8]],
    bench: [[2.5, 4.2, 4.5], [0, 3.6, -8]],
    wide: [[0, 5.2, 10], [0, 2, -5]],
    pp: [[1.2, 2.3, -2.6], [3.2, 1.75, 1.8]],
    def: [[-1.2, 2.3, -2.6], [-3.2, 1.75, 1.8]],
    lawyers: [[0, 2.6, -4.4], [0, 1.6, 2.4]],
    amicus: [[0.9, 2.2, 0.2], [0.2, 1.75, 3.0]],
    kaagaz: [[-1.4, 2.1, 0.6], [-3.2, 1.7, -2.3]],
  };
  H.direct = makeDirector(H, { pp: 'pp', def: 'defence', mag: 'judge', judge: 'judge', sj: 'judge', cjm: 'judge', amicus: 'amicus', kaagaz: 'kaagaz', meera: 'meera' });
  H.update = (dt, t) => H.ticks.forEach(f => f(dt, t));
  return H;
}
