// The city block for Episode 1: bank, Justice Square, police station, Magistrate's court, the street with the scale,
// and the High Court at the far end. Everything is built in code.
// © 2026 Aristotle. All rights reserved.
import { THREE, mat, glow, textPlane, canvasTex, skyDome, lights, roundRect, makeDirector } from '../engine.js?v=475eb706';
import { makePerson } from './people.js?v=475eb706';
import E from '../engine.js?v=475eb706';
import { TEX, surface, walkers } from './look.js?v=475eb706';

export const BOUNDS = { x0: -9.2, x1: 9.2, z0: -27, z1: 33 };

function windowsTex(cols, rows, base = '#d9cfbf', win = '#36506b', lit = 0.25) {
  return canvasTex(256, 256, (g, w, h) => {
    g.fillStyle = base; g.fillRect(0, 0, w, h);
    const cw = w / cols, rh = h / rows;
    for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) {
      g.fillStyle = Math.random() < lit ? '#ffe7a3' : win;
      g.fillRect(i * cw + cw * 0.2, j * rh + rh * 0.22, cw * 0.6, rh * 0.56);
    }
  });
}

function box(w, h, d, m) { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); b.castShadow = true; b.receiveShadow = true; return b; }

function sign(text, o = {}) {
  const p = textPlane(text, { w: o.w ?? 1024, h: o.h ?? 160, size: o.size ?? 72, bg: o.bg ?? 'rgba(10,30,60,.92)', color: o.color ?? '#ffffff', pw: o.pw ?? 6 });
  return p;
}

export function buildCity() {
  const scene = new THREE.Scene();
  scene.add(skyDome(0x2f7fd6, 0xffe2b8));
  scene.fog = new THREE.Fog(0xf3dcc0, 60, 150);
  const L = lights(scene, { sunPos: [18, 30, 14], shadowSize: 40, sun: 2.3, hemi: 1.0 });
  L.sun.target.position.set(0, 0, 0); scene.add(L.sun.target);

  // ground: paving, boulevard stones and grass beyond
  const grass = new THREE.Mesh(new THREE.PlaneGeometry(300, 300), surface(TEX.plaster(0x6f9050, [60, 60]), { r: 1, env: 0.3 }));
  grass.rotation.x = -Math.PI / 2; grass.position.y = -0.02; grass.receiveShadow = true; scene.add(grass);
  const paveTex = canvasTex(256, 256, (g, w, h) => {
    g.fillStyle = '#cdbfa6'; g.fillRect(0, 0, w, h);
    g.strokeStyle = 'rgba(90,70,50,.25)'; g.lineWidth = 2;
    for (let i = 0; i <= 8; i++) { g.beginPath(); g.moveTo(0, i * 32); g.lineTo(w, i * 32); g.stroke(); }
    for (let j = 0; j < 8; j++) for (let i = 0; i <= 4; i++) { const x = i * 64 + (j % 2) * 32; g.beginPath(); g.moveTo(x, j * 32); g.lineTo(x, j * 32 + 32); g.stroke(); }
  });
  paveTex.wrapS = paveTex.wrapT = THREE.RepeatWrapping; paveTex.repeat.set(14, 22);
  const paveN = TEX.stone(0xcdbfa6, [14, 22]);
  const pave = new THREE.Mesh(new THREE.PlaneGeometry(56, 90), new THREE.MeshStandardMaterial({ map: paveTex, normalMap: paveN.normalMap, roughnessMap: paveN.roughnessMap, roughness: 1, envMap: E.envMap, envMapIntensity: 0.5 }));
  pave.rotation.x = -Math.PI / 2; pave.position.set(0, 0, 2); pave.receiveShadow = true; scene.add(pave);
  // a red carpet-like walkway stripe down the middle
  const stripe = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 62), mat(0xa8553a, { r: 0.9 }));
  stripe.rotation.x = -Math.PI / 2; stripe.position.set(0, 0.005, 3); stripe.receiveShadow = true; scene.add(stripe);

  const H = { scene, sun: L.sun, ticks: [], people: {}, spots: {} };

  // ---------- Bank (west, near start) ----------
  const bank = new THREE.Group(); bank.position.set(-15, 0, 25); scene.add(bank);
  const bankBody = box(10, 9, 12, new THREE.MeshStandardMaterial({ map: windowsTex(5, 4, '#e9e4d6', '#2f6f8f', 0.15), roughness: 0.7 }));
  bankBody.position.y = 4.5; bank.add(bankBody);
  const bankPorch = box(1.2, 4, 6, surface(TEX.marble(0xf3f0e8, 0xb8b2a6, [1, 2]), { r: 1 })); bankPorch.position.set(5.4, 2, 0); bank.add(bankPorch);
  for (const z of [-2.4, -0.8, 0.8, 2.4]) { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.3, 4.4, 12), mat(0xffffff, { r: 0.4 })); c.position.set(6.3, 2.2, z); c.castShadow = true; bank.add(c); }
  const bankSign = sign('SAHYADRI URBAN CO-OP BANK', { bg: 'rgba(20,90,60,.95)', pw: 7, size: 64 }); bankSign.position.set(6.45, 5.2, 0); bankSign.rotation.y = Math.PI / 2; bank.add(bankSign);
  H.spots.bankDoor = new THREE.Vector3(-8, 0, 25);

  // ---------- Police station (east) ----------
  const ps = new THREE.Group(); ps.position.set(15, 0, 17); scene.add(ps);
  const psBody = box(10, 7, 12, new THREE.MeshStandardMaterial({ map: windowsTex(5, 3, '#2d5b9a', '#cfe0f5', 0.1), roughness: 0.7 }));
  psBody.position.y = 3.5; ps.add(psBody);
  const psBand = box(10.2, 0.6, 12.2, mat(0xffffff)); psBand.position.y = 7.1; ps.add(psBand);
  const psSign = sign('POLICE STATION', { bg: 'rgba(180,30,30,.95)', pw: 6 }); psSign.position.set(-5.06, 5.4, 0); psSign.rotation.y = -Math.PI / 2; ps.add(psSign);
  const psDoor = box(0.2, 3, 2.4, mat(0x3a2a1a)); psDoor.position.set(-5.05, 1.5, 0); ps.add(psDoor);
  const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.25, 12, 8), new THREE.MeshBasicMaterial({ color: 0xff3030 })); lamp.position.set(-5.3, 3.5, 1.6); ps.add(lamp);
  const lamp2 = lamp.clone(); lamp2.material = new THREE.MeshBasicMaterial({ color: 0x3060ff }); lamp2.position.z = -1.6; ps.add(lamp2);
  H.ticks.push((dt, t) => { const on = Math.sin(t * 6) > 0; lamp.material.color.setHex(on ? 0xff3030 : 0x551010); lamp2.material.color.setHex(on ? 0x101a55 : 0x3060ff); });
  H.spots.psDoor = new THREE.Vector3(8.6, 0, 17);

  // ---------- Magistrate's court (west, middle) ----------
  const mc = new THREE.Group(); mc.position.set(-15, 0, -2); scene.add(mc);
  const mcBody = box(10, 8, 13, new THREE.MeshStandardMaterial({ map: windowsTex(6, 3, '#a8543b', '#f3e6c8', 0.05), roughness: 0.85 }));
  mcBody.position.y = 4; mc.add(mcBody);
  const mcRoof = new THREE.Mesh(new THREE.ConeGeometry(8.6, 3, 4), mat(0x6e3a2a)); mcRoof.position.y = 9.5; mcRoof.rotation.y = Math.PI / 4; mcRoof.scale.z = 1.3; mc.add(mcRoof);
  const mcSign = sign("CHIEF JUDICIAL MAGISTRATE'S COURT", { pw: 7.5, size: 56, bg: 'rgba(60,30,20,.95)' }); mcSign.position.set(5.06, 6.2, 0); mcSign.rotation.y = Math.PI / 2; mc.add(mcSign);
  const mcDoor = box(0.2, 3.2, 2.6, mat(0x2c1a10)); mcDoor.position.set(5.05, 1.6, 0); mc.add(mcDoor);
  H.spots.magDoor = new THREE.Vector3(-8.6, 0, -2);

  // ---------- High Court (north end, gothic) ----------
  const hc = new THREE.Group(); hc.position.set(0, 0, -40); scene.add(hc);
  const stone = new THREE.MeshStandardMaterial({ map: windowsTex(10, 4, '#d8c9a8', '#4a3b2a', 0.05), roughness: 0.9 });
  const hcBody = box(34, 12, 14, stone); hcBody.position.y = 6; hc.add(hcBody);
  const tower = box(6, 24, 6, surface(TEX.stone(0xd2c19c, [2, 8]), { r: 1 })); tower.position.set(0, 12, 4); hc.add(tower);
  const spire = new THREE.Mesh(new THREE.ConeGeometry(4.2, 7, 4), mat(0x5a6a7a, { r: 0.6 })); spire.position.set(0, 27.5, 4); spire.rotation.y = Math.PI / 4; hc.add(spire);
  for (const x of [-15, -7.5, 7.5, 15]) { const t = new THREE.Mesh(new THREE.ConeGeometry(1.4, 4, 4), mat(0x5a6a7a)); t.position.set(x, 14, 0); t.rotation.y = Math.PI / 4; hc.add(t); }
  for (let i = -3; i <= 3; i++) { // pointed arches
    if (i === 0) continue;
    const a = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.1, 0.4, 16, 1, false, 0, Math.PI), mat(0x3a2e22)); a.rotation.z = Math.PI / 2; a.rotation.y = Math.PI / 2; a.position.set(i * 4.2, 3.4, 7.05); hc.add(a);
    const ab = box(2.2, 3.4, 0.3, mat(0x3a2e22)); ab.position.set(i * 4.2, 1.7, 7.05); hc.add(ab);
  }
  const clock = new THREE.Mesh(new THREE.CircleGeometry(1.6, 32), mat(0xfff7e0)); clock.position.set(0, 18, 7.02); hc.add(clock);
  const hands = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.2, 0.05), mat(0x222222)); hands.position.set(0, 18.4, 7.08); hc.add(hands);
  const hcSign = sign('HIGH COURT', { bg: 'rgba(40,30,20,.95)', color: '#ffe9a8', pw: 7, size: 84 }); hcSign.position.set(0, 9.5, 7.08); hc.add(hcSign);
  const hcDoor = box(3.4, 5, 0.4, mat(0x2a1d12)); hcDoor.position.set(0, 2.5, 7.1); hc.add(hcDoor);
  const steps = box(10, 0.5, 3, surface(TEX.stone(0xcfc2a4, [4, 1]), { r: 1 })); steps.position.set(0, 0.25, 8.6); hc.add(steps);
  H.spots.hcDoor = new THREE.Vector3(0, 0, -26);

  // ---------- background towers (Mumbai skyline) ----------
  const rng = (a, b) => a + Math.random() * (b - a);
  for (let i = 0; i < 26; i++) {
    const side = i % 2 ? 1 : -1;
    const x = side * rng(24, 60), z = rng(-90, 60);
    const h = rng(10, 46);
    const b = box(rng(6, 12), h, rng(6, 12), new THREE.MeshStandardMaterial({ map: windowsTex(6, 10, ['#c9c2b6', '#9fb3c8', '#e0d6c6', '#b7a58c'][i % 4], '#3b5670', 0.2), roughness: 0.8 }));
    b.position.set(x, h / 2, z); scene.add(b);
  }

  // ---------- trees and lamps along the boulevard ----------
  const trunkM = mat(0x6b4a2e, { r: 1 }), leafM = mat(0x3f8a3a, { r: 0.9 });
  for (const z of [30, 20, 12, 2, -8, -18]) for (const x of [-10, 10]) {
    if ((x === 10 && Math.abs(z - 17) < 5) || (x === -10 && Math.abs(z - 25) < 5) || (x === -10 && Math.abs(z + 2) < 5)) continue;
    const tr = new THREE.Group(); tr.position.set(x, 0, z);
    const tk = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.25, 3, 8), trunkM); tk.position.y = 1.5; tk.castShadow = true; tr.add(tk);
    for (let k = 0; k < 3; k++) { const lf = new THREE.Mesh(new THREE.IcosahedronGeometry(1.3 - k * 0.2, 0), leafM); lf.position.set(rng(-0.4, 0.4), 3.2 + k * 0.8, rng(-0.4, 0.4)); lf.castShadow = true; tr.add(lf); }
    scene.add(tr);
  }
  const poleM = mat(0x2d3338, { m: 0.6, r: 0.4 });
  for (const z of [26, 6, -14]) for (const x of [-8.5, 8.5]) {
    const p = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.1, 4.5, 8), poleM); p.position.set(x, 2.25, z); scene.add(p);
    const b = new THREE.Mesh(new THREE.SphereGeometry(0.22, 10, 8), new THREE.MeshBasicMaterial({ color: 0xfff1c4 })); b.position.set(x, 4.6, z); scene.add(b);
  }
  // parked taxis (black and yellow)
  for (const [x, z, r] of [[-7.5, 15, 0], [7.4, 4, Math.PI], [-7.5, -16, 0]]) { const c = makeCar(0x1d1d1d, 0xf2c200); c.position.set(x, 0, z); c.rotation.y = r; scene.add(c); }

  // ---------- Justice Square: three arches ----------
  const arches = {};
  const ARCH = [['fir', 'FIR', 'at the police station', -5.8, 6, 0x4ea8ff], ['complaint', 'COMPLAINT', 'to the Magistrate', 0, 4.2, 0xffb347], ['knowledge', "MAGISTRATE'S OWN", 'knowledge (suo motu)', 5.8, 6, 0xc58bff]];
  for (const [key, a, b, x, z, col] of ARCH) {
    const g = new THREE.Group(); g.position.set(x, 0, z); scene.add(g);
    const m = mat(col, { r: 0.3, m: 0.2, extra: { emissive: col, emissiveIntensity: 0.35 } });
    for (const s of [-1, 1]) { const p = box(0.4, 3.6, 0.4, m); p.position.set(1.3 * s, 1.8, 0); g.add(p); }
    const top = new THREE.Mesh(new THREE.TorusGeometry(1.3, 0.2, 8, 24, Math.PI), m); top.position.y = 3.6; g.add(top);
    const lbl = textPlane(a + '\n' + b, { w: 512, h: 200, size: 52, bg: 'rgba(0,0,0,.6)', pw: 2.6 }); lbl.position.y = 5.6; g.add(lbl);
    const floor = new THREE.Mesh(new THREE.CircleGeometry(1.3, 28), new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.35, depthWrite: false }));
    floor.rotation.x = -Math.PI / 2; floor.position.y = 0.02; g.add(floor);
    const gl = glow(col, 3.5, 0.35); gl.position.y = 2; g.add(gl);
    arches[key] = { group: g, x, z, col, floor, label: lbl };
  }
  H.arches = arches; H.archesGroup = Object.values(arches).map(a => a.group);

  // ---------- The giant scale (balance of interests) ----------
  const scale = new THREE.Group(); scale.position.set(0, 0, -12); scene.add(scale);
  const brass = mat(0xd4a93c, { m: 0.9, r: 0.25, env: 1.4 });
  const base = new THREE.Mesh(new THREE.CylinderGeometry(1.2, 1.6, 0.6, 20), mat(0x55606a, { r: 0.5 })); base.position.y = 0.3; scale.add(base);
  const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.28, 6, 12), brass); pillar.position.y = 3.6; pillar.castShadow = true; scale.add(pillar);
  const beamPivot = new THREE.Group(); beamPivot.position.y = 6.6; scale.add(beamPivot);
  const beam = new THREE.Mesh(new THREE.BoxGeometry(7, 0.22, 0.22), brass); beamPivot.add(beam);
  const pans = [];
  for (const s of [-1, 1]) {
    const hang = new THREE.Group(); hang.position.x = 3.4 * s; beamPivot.add(hang);
    for (const a of [0, 2.1, 4.2]) { const ch = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 2.4, 4), brass); ch.position.set(Math.cos(a) * 0.55, -1.2, Math.sin(a) * 0.55); ch.rotation.z = -Math.cos(a) * 0.22; ch.rotation.x = Math.sin(a) * 0.22; hang.add(ch); }
    const pan = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 0.8, 0.25, 24), brass); pan.position.y = -2.4; hang.add(pan);
    const lbl = textPlane(s < 0 ? 'SOCIETY' : 'THE ACCUSED', { w: 512, h: 120, size: 64, bg: s < 0 ? 'rgba(160,40,40,.9)' : 'rgba(40,70,160,.9)', pw: 2.2 });
    lbl.position.set(0, -3.3, 0.9); hang.add(lbl);
    pans.push(hang);
  }
  // tiny figures on the pans
  for (let i = 0; i < 4; i++) { const p = makePerson('civilian', { scale: 0.28 }); p.position.set(-0.5 + (i % 2) * 0.6, -2.27, -0.3 + Math.floor(i / 2) * 0.5); pans[0].add(p); }
  const acc = makePerson('kaagaz', { scale: 0.34 }); acc.position.set(0, -2.27, 0); pans[1].add(acc);
  H.scale = { group: scale, beamPivot, pans, tilt: 0, target: 0 };
  H.ticks.push((dt, t) => {
    const S = H.scale; S.tilt += (S.target - S.tilt) * Math.min(1, dt * 3);
    S.beamPivot.rotation.z = S.tilt + Math.sin(t * 1.3) * 0.01;
    S.pans.forEach(p => { p.rotation.z = -S.beamPivot.rotation.z; });
  });

  // ---------- the crowd by the scale ----------
  const crowd = new THREE.Group(); scene.add(crowd);
  H.crowd = [];
  for (let i = 0; i < 16; i++) {
    const p = makePerson('civilian');
    const a = (i / 16) * Math.PI - Math.PI / 2;
    p.position.set(-6.5 + Math.cos(a) * 1.5 + (i % 3) * 0.6, 0, -15 + Math.sin(a) * 2.6);
    p.rotation.y = Math.PI / 2.2;
    crowd.add(p); H.crowd.push(p);
  }
  const banner = textPlane('JUSTICE NOW!', { w: 512, h: 128, size: 72, bg: 'rgba(200,30,30,.95)', pw: 2.4 });
  banner.position.set(-6.5, 3.2, -14.6); banner.rotation.y = Math.PI / 2.4; crowd.add(banner);
  H.crowdChant = false;
  H.ticks.push((dt, t) => { H.crowd.forEach((p, i) => { p.userData.armPose = H.crowdChant ? (i % 3 === 0 ? 'up' : 'argue') : (i % 4 === 0 ? 'argue' : null); p.userData.tick(dt, t + i); }); });

  // ---------- film screen kiosks ----------
  H.screens = {};
  const mkScreen = (key, x, z, ry, title) => {
    const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; scene.add(g);
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 2.2, 8), poleM); post.position.y = 1.1; g.add(post);
    const frame = box(2.6, 1.6, 0.12, mat(0x15181c, { r: 0.4, m: 0.5 })); frame.position.y = 2.8; g.add(frame);
    const tex = canvasTex(512, 300, (c, w, h) => {
      const gr = c.createLinearGradient(0, 0, w, h); gr.addColorStop(0, '#0d3b66'); gr.addColorStop(1, '#3a0d66'); c.fillStyle = gr; c.fillRect(0, 0, w, h);
      c.fillStyle = '#fff'; c.beginPath(); c.moveTo(w / 2 - 34, h / 2 - 44); c.lineTo(w / 2 + 46, h / 2); c.lineTo(w / 2 - 34, h / 2 + 44); c.closePath(); c.fill();
      c.font = '800 34px "Exo 2", sans-serif'; c.textAlign = 'center'; c.fillText(title, w / 2, h - 30);
      c.font = '700 26px "Exo 2", sans-serif'; c.fillStyle = '#ffd166'; c.fillText('CASE FILM', w / 2, 40);
    });
    const scr = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 1.4), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false }));
    scr.position.set(0, 2.8, 0.07); g.add(scr);
    H.screens[key] = g;
    return g;
  };
  mkScreen('f1', -5.6, 27.5, Math.PI / 5, 'The forged FDs');
  mkScreen('f2', 0, 12.6, 0, 'Three roads to court');
  mkScreen('f4', 4.2, -10.5, -Math.PI / 6, 'Balancing interests');

  // ---------- characters ----------
  const add = (k, kind, x, z, ry = 0, o) => { const p = makePerson(kind, o); p.position.set(x, 0, z); p.rotation.y = ry; scene.add(p); H.people[k] = p; return p; };
  add('meera', 'acp', -2.2, 29.5, Math.PI);
  add('kaagaz', 'kaagaz', -6.8, 22.5, Math.PI / 2);
  add('desh', 'manager', -7.6, 26.5, Math.PI / 2);
  add('sho', 'sho', 9.6, 17.6, -Math.PI / 2);
  add('guard', 'constable', 9.4, 15.3, -Math.PI / 2);
  H.ticks.push((dt, t) => { for (const k in H.people) if (k !== 'player') H.people[k].userData.tick(dt, t); });

  // FD papers pile (film 1 prop)
  const fd = new THREE.Group(); fd.position.set(-7, 0.9, 24); fd.visible = false; scene.add(fd);
  const table = box(1.4, 0.06, 0.8, mat(0x6b4a2e)); table.position.y = -0.03; fd.add(table);
  for (const s of [-1, 1]) for (const t of [-1, 1]) { const l = box(0.06, 0.9, 0.06, mat(0x4a3220)); l.position.set(0.6 * s, -0.48, 0.32 * t); fd.add(l); }
  const fdTex = canvasTex(256, 160, (g, w, h) => { g.fillStyle = '#fff6d8'; g.fillRect(0, 0, w, h); g.strokeStyle = '#2a6f4a'; g.lineWidth = 6; g.strokeRect(6, 6, w - 12, h - 12); g.fillStyle = '#2a6f4a'; g.font = '800 26px sans-serif'; g.fillText('FIXED DEPOSIT', 24, 46); g.font = '600 20px sans-serif'; g.fillText('Rs 50,00,000', 24, 84); g.fillStyle = '#c0392b'; g.font = '800 30px sans-serif'; g.fillText('FORGED', 120, 140); });
  for (let i = 0; i < 6; i++) { const p = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.26), new THREE.MeshBasicMaterial({ map: fdTex, side: THREE.DoubleSide })); p.rotation.x = -Math.PI / 2; p.rotation.z = (Math.random() - 0.5) * 0.6; p.position.set((Math.random() - 0.5) * 0.9, 0.01 + i * 0.006, (Math.random() - 0.5) * 0.4); fd.add(p); }
  H.fdPile = fd;

  H.cams = {
    bankWide: [[2, 5, 34], [-8, 2, 23]],
    bankDoor: [[-3.5, 2.6, 26.5], [-7, 1, 24]],
    bankBoard: [[1, 6, 36], [-6, 2, 20]],
    kaagazClose: [[-4.6, 2.1, 23.2], [-6.8, 1.7, 22.5]],
    arches: [[0, 9, 22], [0, 2, 6]],
    cards: [[0, 7, 20], [0, 0.5, 12]],
    magBench: [[-3, 4, 4], [-12, 3, -2]],
    crowd: [[3, 3.5, -8], [-6, 1.5, -15]],
    scale: [[6, 6, -2], [0, 4.5, -12]],
    hcFront: [[0, 6, -12], [0, 9, -34]],
    station: [[4, 3.2, 21.5], [9.6, 1.6, 17.4]],
    square: [[0, 6, 26], [0, 2, 10]],
    skyline: [[14, 18, 40], [0, 2, -2]],
  };
  // people going about their day on both sides of the boulevard
  const per = E.gfx === 'fast' ? 3 : E.gfx === 'best' ? 9 : 6;
  const wl = walkers(scene, { n: per, path: [[-7.4, 31], [-7.4, -22]] }), wr = walkers(scene, { n: per, path: [[7.4, 31], [7.4, -22]] });
  H.walkers = [...wl.list, ...wr.list].map(w => w.p);
  H.ticks.push(wl.tick, wr.tick);
  H.direct = makeDirector(H, { meera: 'meera', kaagaz: 'kaagaz', desh: 'desh', sho: 'sho', munna: 'munna', asha: 'asha' });
  H.update = (dt, t) => { H.ticks.forEach(f => f(dt, t)); };
  return H;
}

export function makeCar(body = 0x1d1d1d, top = 0xf2c200, o = {}) {
  const g = new THREE.Group();
  const paint = new THREE.MeshPhysicalMaterial({ color: body, roughness: 0.3, metalness: 0.5, clearcoat: 1, clearcoatRoughness: 0.08, envMap: E.envMap, envMapIntensity: 1.2 });
  const b = box(1.8, 0.7, 3.8, paint); b.position.y = 0.6; g.add(b);
  const c = box(1.6, 0.6, 2, mat(top, { r: 0.35, m: 0.3 })); c.position.set(0, 1.2, -0.2); g.add(c);
  const glassM = mat(0x9fc6e0, { r: 0.05, m: 0.5, env: 1.6 });
  const w1 = box(1.5, 0.45, 0.05, glassM); w1.position.set(0, 1.22, 0.82); w1.rotation.x = -0.3; g.add(w1);
  const wheelM = mat(0x111111, { r: 0.7 });
  g.userData.wheels = [];
  for (const x of [-0.9, 0.9]) for (const z of [-1.2, 1.2]) { const w = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.28, 14), wheelM); w.rotation.z = Math.PI / 2; w.position.set(x, 0.34, z); g.add(w); g.userData.wheels.push(w); }
  for (const x of [-0.6, 0.6]) { const hl = new THREE.Mesh(new THREE.SphereGeometry(0.1, 8, 6), new THREE.MeshBasicMaterial({ color: 0xfff6d0 })); hl.position.set(x, 0.65, 1.92); g.add(hl); const tl = new THREE.Mesh(new THREE.SphereGeometry(0.09, 8, 6), new THREE.MeshBasicMaterial({ color: 0xff2020 })); tl.position.set(x, 0.65, -1.92); g.add(tl); }
  if (o.police) {
    const bar = box(1.1, 0.14, 0.3, mat(0x222222)); bar.position.set(0, 1.58, -0.2); g.add(bar);
    const r = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.16, 0.28), new THREE.MeshBasicMaterial({ color: 0xff2020 })); r.position.set(-0.3, 1.66, -0.2); g.add(r);
    const bl = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.16, 0.28), new THREE.MeshBasicMaterial({ color: 0x2050ff })); bl.position.set(0.3, 1.66, -0.2); g.add(bl);
    g.userData.lights = [r, bl];
    const txt = textPlane('POLICE', { w: 512, h: 128, size: 80, color: '#ffffff', pw: 1.6 }); txt.position.set(0.91, 0.65, 0); txt.rotation.y = Math.PI / 2; g.add(txt);
    const txt2 = txt.clone(); txt2.position.x = -0.91; txt2.rotation.y = -Math.PI / 2; g.add(txt2);
  }
  g.traverse(o2 => { if (o2.isMesh) o2.castShadow = true; });
  for (const x of [-0.6, 0.6]) { const hg = glow(0xfff2c8, 1.0, 0.8); hg.position.set(x, 0.65, 2.0); g.add(hg); const tg = glow(0xff3030, 0.6, 0.65); tg.position.set(x, 0.7, -1.95); g.add(tg); }
  return g;
}

// A labelled 3D card that can be carried
export function makeCard(text, color = 0xfff6d8) {
  const tex = canvasTex(512, 320, (g, w, h) => {
    g.fillStyle = '#fffaf0'; roundRect(g, 4, 4, w - 8, h - 8, 26); g.fill();
    g.strokeStyle = '#7a5a2a'; g.lineWidth = 6; roundRect(g, 10, 10, w - 20, h - 20, 22); g.stroke();
    g.fillStyle = '#7a5a2a'; g.font = '800 30px "Exo 2", sans-serif'; g.fillText('BANK FILE', 30, 52);
    g.fillStyle = '#222'; g.font = '600 26px "Nunito", sans-serif';
    const words = text.split(' '); let line = '', y = 100;
    for (const w2 of words) { if (g.measureText(line + w2).width > w - 60) { g.fillText(line, 30, y); y += 34; line = ''; } line += w2 + ' '; }
    g.fillText(line, 30, y);
  });
  const m = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.7, 0.03), [mat(color), mat(color), mat(color), mat(color), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false }), mat(0xd8cba8)]);
  m.castShadow = true;
  return m;
}
