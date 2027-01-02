// Kaagaz's den: the back-room print shop where the forged deposit receipts were made. Used for the search raid.
// © 2026 Aristotle. All rights reserved.
import { THREE, mat, glow, textPlane, canvasTex, lights } from '../engine.js?v=475eb706';
import { makePerson } from './people.js?v=475eb706';
import { TEX, surface } from './look.js?v=475eb706';

function box(w, h, d, m) { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); b.castShadow = true; b.receiveShadow = true; return b; }
export function buildDen() {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x1d1a16);
  lights(scene, { sunPos: [3, 10, 6], shadowSize: 12, sun: 1.2, hemi: 0.7, sky: 0xffe2b0, ground: 0x2a2018 });
  const H = { scene, ticks: [], people: {} };
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(16, 14), surface(TEX.concrete(0x6b6258, [4, 4]), { r: 1 })); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);
  const wallM = surface(TEX.plaster(0x9c8f7a, [4, 2]), { r: 1 });
  const back = box(16, 6, 0.3, wallM); back.position.set(0, 3, -7); scene.add(back);
  for (const s of [-1, 1]) { const w = box(0.3, 6, 14, wallM); w.position.set(8 * s, 3, 0); scene.add(w); }
  const sign = textPlane('SHREE PRINTERS', { w: 512, h: 100, size: 56, color: '#ffe9a8', bg: 'rgba(90,20,20,.92)', pw: 4.2 }); sign.position.set(0, 4.8, -6.8); scene.add(sign);
  // printing table, receipts, stamp rack, cupboard
  const table = box(4, 0.9, 1.6, mat(0x6b4a2b)); table.position.set(-2.5, 0.45, -3); scene.add(table);
  const paperM = mat(0xf4efe0);
  for (let i = 0; i < 9; i++) { const p = box(0.5, 0.02 + Math.random() * 0.12, 0.35, paperM); p.position.set(-3.9 + i * 0.35, 0.95, -3 + (Math.random() - 0.5) * 0.6); scene.add(p); }
  const printer = box(1.1, 0.6, 0.8, mat(0x2b2f36, { m: 0.4 })); printer.position.set(-1.1, 1.2, -3.2); scene.add(printer);
  const rack = box(1.8, 1.6, 0.4, mat(0x4a3220)); rack.position.set(3.2, 1.3, -6.6); scene.add(rack);
  for (let i = 0; i < 10; i++) { const st = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.25, 8), mat([0xc0392b, 0x2e86de, 0x27ae60][i % 3])); st.position.set(2.5 + (i % 5) * 0.35, 1.0 + Math.floor(i / 5) * 0.5, -6.35); scene.add(st); }
  const cup = box(1.6, 2.6, 0.8, mat(0x3d3a36, { m: 0.3 })); cup.position.set(6.2, 1.3, -4); scene.add(cup);
  const lamp = glow(0xffd28a, 3, 0.35); lamp.position.set(-2.5, 3.4, -3); scene.add(lamp);
  const add = (k, kind, x, z, ry = 0, o) => { const p = makePerson(kind, o); p.position.set(x, 0, z); p.rotation.y = ry; scene.add(p); H.people[k] = p; return p; };
  add('meera', 'acp', 1.2, 3.6, Math.PI - 0.2);
  add('const', 'constable', 2.4, 3.2, Math.PI);
  add('pakya', 'civilian', -2.6, -1.6, 0.4, { shirt: 0x9a6b2f });
  add('tailor', 'civilian', -4.6, 3.8, 2.6, { shirt: 0x2f7a9a });
  add('chemist', 'manager', -5.6, 2.4, 2.4);
  add('cousin', 'civilian', 5.4, 1.2, -2.4, { shirt: 0x6a3d9a });
  H.ticks.push((dt, t) => { for (const k in H.people) H.people[k].userData.tick(dt, t); });
  H.cams = { wide: [[0, 5.5, 9], [0, 1.2, -2]], table: [[0.5, 2.6, 0.6], [-2.5, 1, -3]], door: [[-2, 2.4, 7], [-4.5, 1.4, 3]] };
  H.update = (dt, t) => H.ticks.forEach(f => f(dt, t));
  return H;
}
