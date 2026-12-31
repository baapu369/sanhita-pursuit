// The class break: a bright classroom where Vidhi, the robot tutor, teaches CrPC and BNSS on a big board.
// © 2026 Aristotle. All rights reserved.
import { THREE, mat, glow, textPlane, canvasTex, lights } from '../engine.js?v=22a8b095';
import { makePerson } from './people.js?v=22a8b095';
import { TEX, surface } from './look.js?v=22a8b095';

function box(w, h, d, m) { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); b.castShadow = true; b.receiveShadow = true; return b; }

// Vidhi: a friendly hovering robot with a screen face
export function makeRobot() {
  const g = new THREE.Group();
  const shell = mat(0xe9eef5, { r: 0.35, m: 0.35 }), trim = mat(0x2f6fd6, { r: 0.3, m: 0.5, extra: { emissive: 0x1b4fae, emissiveIntensity: 0.35 } });
  const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.42, 0.55, 8, 18), shell); body.position.y = 1.15; body.castShadow = true; g.add(body);
  const belt = new THREE.Mesh(new THREE.TorusGeometry(0.43, 0.04, 8, 28), trim); belt.rotation.x = Math.PI / 2; belt.position.y = 1.05; g.add(belt);
  const badge = textPlane('VIDHI', { w: 256, h: 80, size: 50, color: '#ffffff', bg: 'rgba(47,111,214,.95)', pw: 0.42 }); badge.position.set(0, 1.32, 0.43); g.add(badge);
  const head = new THREE.Group(); head.position.y = 2.05; g.add(head);
  const skull = box(0.78, 0.56, 0.56, shell); head.add(skull);
  const faceTex = canvasTex(256, 160, () => {});
  const face = new THREE.Mesh(new THREE.PlaneGeometry(0.64, 0.4), new THREE.MeshBasicMaterial({ map: faceTex, toneMapped: false })); face.position.z = 0.285; head.add(face);
  const drawFace = (mood, blink) => {
    const c = faceTex.image.getContext('2d'), w = 256, h = 160;
    c.fillStyle = '#0b1830'; c.fillRect(0, 0, w, h);
    c.fillStyle = '#7fe3ff'; c.strokeStyle = '#7fe3ff'; c.lineWidth = 10; c.lineCap = 'round';
    for (const x of [80, 176]) { if (blink) { c.beginPath(); c.moveTo(x - 20, 62); c.lineTo(x + 20, 62); c.stroke(); } else { c.beginPath(); c.arc(x, 62, 20, 0, Math.PI * 2); c.fill(); } }
    c.beginPath();
    if (mood === 'talk') { c.ellipse(128, 118, 26, 12, 0, 0, Math.PI * 2); c.fill(); }
    else { c.arc(128, 100, 34, 0.15 * Math.PI, 0.85 * Math.PI); c.stroke(); }
    faceTex.needsUpdate = true;
  };
  drawFace('smile', false);
  const ant = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.32, 6), trim); ant.position.y = 0.44; head.add(ant);
  const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.07, 12, 10), new THREE.MeshBasicMaterial({ color: 0xffd166 })); bulb.position.y = 0.62; head.add(bulb);
  const bg = glow(0xffd166, 0.6, 0.6); bg.position.y = 0.62; head.add(bg);
  const arms = [];
  for (const s of [-1, 1]) {
    const sh = new THREE.Group(); sh.position.set(0.52 * s, 1.5, 0); g.add(sh);
    const a = new THREE.Mesh(new THREE.CapsuleGeometry(0.07, 0.5, 4, 8), shell); a.position.y = -0.32; sh.add(a);
    const hand = new THREE.Mesh(new THREE.SphereGeometry(0.1, 12, 10), trim); hand.position.y = -0.66; sh.add(hand);
    arms.push(sh);
  }
  const jet = glow(0x7fe3ff, 1.1, 0.7); jet.position.y = 0.35; g.add(jet);
  const U = g.userData;
  U.mood = 'idle'; U.talking = false; U.armPose = null;
  let lastFace = '', blinkT = 2;
  U.tick = (dt, t) => {
    g.position.y = 0.25 + Math.sin(t * 2.2) * 0.07;
    jet.material.opacity = 0.5 + Math.sin(t * 9) * 0.2;
    head.rotation.y = Math.sin(t * 0.7) * 0.15;
    if (U.armPose === 'point') { arms[1].rotation.z = 1.2; arms[1].rotation.x = -0.3; arms[0].rotation.z = -0.15; }
    else if (U.armPose === 'up') { arms[0].rotation.z = -2.4 + Math.sin(t * 6) * 0.2; arms[1].rotation.z = 2.4 - Math.sin(t * 6) * 0.2; }
    else { arms[0].rotation.z = -0.15 - Math.sin(t * 1.5) * 0.05; arms[1].rotation.z = 0.15 + Math.sin(t * 1.5) * 0.05; arms[0].rotation.x = arms[1].rotation.x = 0; }
    blinkT -= dt; const blink = blinkT < 0.12; if (blinkT < 0) blinkT = 2 + Math.random() * 2;
    const mouth = U.talking && Math.sin(t * 16) > 0 ? 'talk' : 'smile';
    const key = mouth + blink;
    if (key !== lastFace) { drawFace(mouth, blink); lastFace = key; }
  };
  return g;
}

function wrapLines(g, text, maxW) {
  const out = [];
  for (const para of String(text).split('\n')) {
    let line = '';
    for (const w of para.split(' ')) { const t = line ? line + ' ' + w : w; if (g.measureText(t).width > maxW && line) { out.push(line); line = w; } else line = t; }
    out.push(line);
  }
  return out;
}

export function buildClassroom() {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0xdfe9f2);
  lights(scene, { sunPos: [6, 12, 9], shadowSize: 14, sun: 1.5, hemi: 1.1, sky: 0xffffff, ground: 0xb9c7d6 });
  const H = { scene, ticks: [], people: {} };
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(20, 20), surface(TEX.wood(0xc9a070, 0x8a6440, [5, 5]), { r: 0.8, env: 1 })); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);
  const wallM = mat(0xf2f5f8, { r: 0.95 });
  const back = box(20, 8, 0.3, wallM); back.position.set(0, 4, -6); scene.add(back);
  for (const s of [-1, 1]) { const w = box(0.3, 8, 20, wallM); w.position.set(8 * s, 4, 3); scene.add(w); }
  for (const z of [-2, 3]) { const win = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 3), new THREE.MeshBasicMaterial({ color: 0xcfe8ff })); win.position.set(7.84, 4, z); win.rotation.y = -Math.PI / 2; scene.add(win); const gw = glow(0xffffff, 4, 0.25); gw.position.copy(win.position); scene.add(gw); }
  // the board
  const frame = box(9.6, 4.6, 0.2, mat(0x6b4a2e, { r: 0.6 })); frame.position.set(0, 3.9, -5.8); scene.add(frame);
  const BW = 1600, BH = 760;
  const boardTex = canvasTex(BW, BH, () => {});
  const board = new THREE.Mesh(new THREE.PlaneGeometry(9.2, 4.37), new THREE.MeshBasicMaterial({ map: boardTex, toneMapped: false })); board.position.set(0, 3.9, -5.68); scene.add(board);
  H.setBoard = (b = {}) => {
    const g = boardTex.image.getContext('2d');
    g.fillStyle = '#12352a'; g.fillRect(0, 0, BW, BH);
    g.strokeStyle = 'rgba(255,255,255,.06)'; g.lineWidth = 2; for (let i = 0; i < 40; i++) { g.beginPath(); const y = Math.random() * BH; g.moveTo(Math.random() * BW, y); g.lineTo(Math.random() * BW, y + (Math.random() - 0.5) * 20); g.stroke(); }
    let y = 70;
    if (b.head) { g.fillStyle = '#ffd166'; g.font = '800 58px "Exo 2", sans-serif'; for (const l of wrapLines(g, b.head, BW - 120)) { g.fillText(l, 60, y); y += 66; } y += 14; }
    if (b.cols) { // two columns: CrPC on the left, BNSS on the right
      const cw = (BW - 160) / 2; const ys = y;
      b.cols.forEach((col, ci) => {
        let yy = ys; const x = 60 + ci * (cw + 40);
        g.fillStyle = ci ? '#7fe3ff' : '#ffb3a0'; g.font = '800 44px "Exo 2", sans-serif'; g.fillText(col.title, x, yy); yy += 56;
        g.font = '600 38px Nunito, sans-serif'; g.fillStyle = '#f4f1e8';
        for (const l of (col.lines || [])) for (const w of wrapLines(g, '• ' + l, cw)) { g.fillText(w, x, yy); yy += 46; }
      });
    } else if (b.lines) {
      g.font = '600 42px Nunito, sans-serif'; g.fillStyle = '#f4f1e8';
      for (const l of b.lines) { for (const w of wrapLines(g, '• ' + l, BW - 140)) { g.fillText(w, 60, y); y += 52; } y += 8; }
    }
    if (b.foot) { g.fillStyle = '#ffd166'; g.font = '700 36px Nunito, sans-serif'; g.fillText(b.foot, 60, BH - 40); }
    boardTex.needsUpdate = true;
  };
  H.setBoard({ head: 'Class break with Vidhi', lines: ['CrPC 1973 and BNSS 2023, side by side'] });
  const sign = textPlane('LAW CLASSROOM', { w: 1024, h: 110, size: 60, color: '#ffffff', bg: 'rgba(47,111,214,.95)', pw: 5 }); sign.position.set(0, 7, -5.84); scene.add(sign);
  // desks and students
  const deskM = surface(TEX.wood(0x9a7650, 0x6a4a2c, [1, 1]), { r: 0.8 }), legM = mat(0x2b2b2b, { r: 0.5 });
  for (let r = 0; r < 3; r++) for (let c = -2; c <= 2; c++) {
    if (c === 0) continue;
    const x = c * 2.4, z = 1 + r * 2.2;
    const d = box(1.6, 0.08, 0.8, deskM); d.position.set(x, 0.78, z); scene.add(d);
    for (const s of [-1, 1]) { const l = box(0.06, 0.78, 0.6, legM); l.position.set(x + 0.7 * s, 0.39, z); scene.add(l); }
    if (r === 0 && c === -1) continue; // Meera's desk
    const p = makePerson('civilian'); p.position.set(x, -0.35, z + 0.65); p.rotation.y = Math.PI; p.scale.setScalar(0.95); scene.add(p);
    const i = r * 5 + c; H.ticks.push((dt, t) => p.userData.tick(dt, t + i));
  }
  const meera = makePerson('acp'); meera.position.set(-2.4, -0.35, 1.65); meera.rotation.y = Math.PI; scene.add(meera); H.people.meera = meera;
  const vidhi = makeRobot(); vidhi.position.set(3.6, 0, -3.6); vidhi.rotation.y = -0.35; scene.add(vidhi); H.people.vidhi = vidhi;
  // a big open book prop on the teacher's table
  const table = box(2, 0.1, 1, deskM); table.position.set(-3.4, 0.95, -3.8); scene.add(table);
  for (const s of [-1, 1]) for (const t of [-1, 1]) { const l = box(0.08, 0.95, 0.08, legM); l.position.set(-3.4 + 0.9 * s, 0.47, -3.8 + 0.4 * t); scene.add(l); }
  const bookTex = canvasTex(512, 320, (g, w, h) => { g.fillStyle = '#fbf6e8'; g.fillRect(0, 0, w, h); g.fillStyle = '#8a1f2b'; g.font = '800 34px sans-serif'; g.fillText('CrPC', 60, 70); g.fillText('BNSS', 310, 70); g.fillStyle = '#555'; for (let i = 0; i < 9; i++) { g.fillRect(40, 100 + i * 22, 190, 6); g.fillRect(290, 100 + i * 22, 190, 6); } g.fillStyle = '#ccc'; g.fillRect(w / 2 - 2, 0, 4, h); });
  const book = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 0.88), new THREE.MeshBasicMaterial({ map: bookTex, side: THREE.DoubleSide })); book.rotation.x = -Math.PI / 2 + 0.25; book.position.set(-3.4, 1.06, -3.8); scene.add(book);
  const bookGlow = glow(0xffd166, 2.2, 0.0); bookGlow.position.set(-3.4, 1.3, -3.8); scene.add(bookGlow);
  H.bookGlow = (on) => { bookGlow.material.opacity = on ? 0.55 : 0; };
  H.ticks.push((dt, t) => { meera.userData.tick(dt, t); vidhi.userData.tick(dt, t); if (bookGlow.material.opacity > 0) bookGlow.material.opacity = 0.4 + Math.sin(t * 5) * 0.2; });
  H.cams = {
    board: [[0.4, 3.6, 4.2], [0, 3.8, -5.8]],
    robot: [[1.6, 2.4, -0.6], [3.6, 2.1, -3.6]],
    wide: [[-5.5, 4.6, 8.5], [0.6, 2.4, -3.5]],
    book: [[-2.6, 2.4, -1.6], [-3.4, 1.05, -3.8]],
  };
  H.update = (dt, t) => H.ticks.forEach(f => f(dt, t));
  return H;
}
