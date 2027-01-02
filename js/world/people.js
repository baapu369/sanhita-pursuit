// Low-poly people built from simple shapes, with a walk cycle and a few gestures.
// © 2026 Aristotle. All rights reserved.
import { THREE, mat } from '../engine.js?v=afa6d0a5';
import { mouthLevel } from '../audio.js?v=afa6d0a5';

const SKIN = [0xc68a5a, 0xb87a4b, 0xd9a274, 0x9c6a44, 0xe0b08a];

// kind: inspector | acp | constable | kaagaz | judge | magistrate | lawyer | pp | defence | manager | sho | civilian
export function makePerson(kind = 'civilian', o = {}) {
  const g = new THREE.Group();
  const skin = mat(o.skin ?? SKIN[Math.floor(Math.random() * SKIN.length)], { r: 0.7 });
  const P = paletteFor(kind, o);
  const shirt = mat(P.shirt, { r: 0.75 }), pants = mat(P.pants, { r: 0.8 }), shoe = mat(0x1d1a17, { r: 0.5 });
  const hairM = mat(P.hair, { r: 0.9 });
  const fat = P.fat ?? 1;

  // legs (pivot at hip)
  const legs = [];
  for (const s of [-1, 1]) {
    const hip = new THREE.Group(); hip.position.set(0.11 * s, 0.86, 0); g.add(hip);
    const leg = new THREE.Mesh(new THREE.CapsuleGeometry(0.085, 0.62, 4, 8), P.robe ? mat(P.robeColor, { r: 0.8 }) : pants);
    leg.position.y = -0.4; leg.castShadow = true; hip.add(leg);
    const foot = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.08, 0.26), shoe); foot.position.set(0, -0.8, 0.05); hip.add(foot);
    legs.push(hip);
  }
  // torso
  const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.22 * fat, 0.42, 6, 12), shirt);
  torso.position.y = 1.2; torso.scale.set(1, 1, 0.72); torso.castShadow = true; g.add(torso);
  if (P.robe) { // long black robe over the body
    const robe = new THREE.Mesh(new THREE.CylinderGeometry(0.27, 0.36, 1.05, 14, 1, true), mat(P.robeColor, { r: 0.85, extra: { side: THREE.DoubleSide } }));
    robe.position.y = 1.0; robe.castShadow = true; g.add(robe);
    const bands = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.16, 0.02), mat(0xffffff)); bands.position.set(0, 1.42, 0.2); g.add(bands);
  }
  if (P.belt) { const b = new THREE.Mesh(new THREE.TorusGeometry(0.2 * fat, 0.035, 6, 20), mat(P.belt, { r: 0.4 })); b.rotation.x = Math.PI / 2; b.scale.set(1, 0.72, 1); b.position.y = 0.98; g.add(b); }
  if (P.tie) { const t = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.32, 0.02), mat(P.tie)); t.position.set(0, 1.25, 0.17); g.add(t); }
  if (P.jacket) {
    for (const s of [-1, 1]) { const j = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.6, 0.05), mat(P.jacket, { r: 0.4, m: 0.3 })); j.position.set(0.12 * s, 1.18, 0.15); j.rotation.y = -0.2 * s; g.add(j); }
  }
  if (P.badge) { const b = new THREE.Mesh(new THREE.CircleGeometry(0.035, 10), mat(0xffd54a, { m: 0.8, r: 0.3 })); b.position.set(0.1, 1.33, 0.165); g.add(b); }
  if (P.shoulder) for (const s of [-1, 1]) { const st = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.03, 0.12), mat(P.shoulder, { m: 0.5, r: 0.3 })); st.position.set(0.21 * s, 1.47, 0); g.add(st); }
  // arms (pivot at shoulder)
  const arms = [];
  for (const s of [-1, 1]) {
    const sh = new THREE.Group(); sh.position.set(0.28 * fat, 1.42, 0); sh.position.x *= s; g.add(sh);
    const arm = new THREE.Mesh(new THREE.CapsuleGeometry(0.065, 0.5, 4, 8), P.robe ? mat(P.robeColor, { r: 0.8 }) : shirt);
    arm.position.y = -0.3; arm.castShadow = true; sh.add(arm);
    const hand = new THREE.Mesh(new THREE.SphereGeometry(0.07, 10, 8), skin); hand.position.y = -0.62; sh.add(hand);
    arms.push(sh);
  }
  // head
  const head = new THREE.Group(); head.position.y = 1.78; g.add(head);
  const skull = new THREE.Mesh(new THREE.SphereGeometry(0.17, 18, 14), skin); skull.scale.set(1, 1.1, 1); skull.castShadow = true; head.add(skull);
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, 0.12, 8), skin); neck.position.y = -0.18; head.add(neck);
  const eyeM = new THREE.MeshBasicMaterial({ color: 0x111111 });
  for (const s of [-1, 1]) { const e = new THREE.Mesh(new THREE.SphereGeometry(0.022, 8, 6), eyeM); e.position.set(0.06 * s, 0.03, 0.155); head.add(e); }
  // the mouth opens with the voice while this person speaks
  const mouth = new THREE.Mesh(new THREE.SphereGeometry(0.042, 12, 6), new THREE.MeshBasicMaterial({ color: 0x3b1612 }));
  mouth.position.set(0, -0.092, 0.148); mouth.scale.set(1, 0.12, 0.35); head.add(mouth);
  if (P.moustache) { const m = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.025, 0.03), hairM); m.position.set(0, -0.05, 0.16); head.add(m); }
  if (P.hairStyle === 'bun') {
    const top = new THREE.Mesh(new THREE.SphereGeometry(0.18, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), hairM); top.position.y = 0.02; head.add(top);
    const bun = new THREE.Mesh(new THREE.SphereGeometry(0.08, 10, 8), hairM); bun.position.set(0, 0.02, -0.18); head.add(bun);
  } else if (P.hairStyle !== 'bald') {
    const top = new THREE.Mesh(new THREE.SphereGeometry(0.178, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2.3), hairM); top.position.y = 0.03; head.add(top);
  }
  if (P.cap) { // police peaked cap
    const c = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.17, 0.1, 16), mat(P.cap, { r: 0.6 })); c.position.y = 0.16; head.add(c);
    const peak = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.02, 16, 1, false, -Math.PI / 2, Math.PI), mat(0x111111, { r: 0.3 })); peak.position.set(0, 0.11, 0.1); head.add(peak);
    const band = new THREE.Mesh(new THREE.CylinderGeometry(0.192, 0.192, 0.03, 16), mat(P.capBand ?? 0xb3261e)); band.position.y = 0.13; head.add(band);
  }
  if (P.shades) { const sg = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.05, 0.03), mat(0x050505, { r: 0.1, m: 0.6 })); sg.position.set(0, 0.04, 0.165); head.add(sg); }
  if (P.chain) { const ch = new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.015, 6, 20), mat(0xffcc33, { m: 1, r: 0.2 })); ch.rotation.x = Math.PI / 2.4; ch.position.set(0, 1.5, 0.05); g.add(ch); }
  if (o.scale) g.scale.setScalar(o.scale);

  const U = g.userData;
  U.kind = kind; U.walk = 0; U.speed = 0; U.mood = 'idle'; U.armPose = null;
  U.tick = (dt, t) => {
    const sw = U.speed > 0.05 ? Math.sin(U.walk) * 0.6 : 0;
    U.walk += dt * U.speed * 5.5;
    legs[0].rotation.x = sw; legs[1].rotation.x = -sw;
    if (U.armPose === 'point') { arms[1].rotation.x = -1.4; arms[0].rotation.x = -sw * 0.8; }
    else if (U.armPose === 'up') { arms[0].rotation.x = arms[1].rotation.x = -2.6 + Math.sin(t * 8) * 0.25; }
    else if (U.armPose === 'cuffed') { arms[0].rotation.x = arms[1].rotation.x = 0.35; arms[0].rotation.z = 0.35; arms[1].rotation.z = -0.35; }
    else if (U.armPose === 'argue') {
      // six gestures, moving with the voice: beating hand, open palms, pointing, hand on heart, counting, clasped
      const lv = U.talking ? mouthLevel() : 0.3, e = (U.emph || 1) * (0.55 + lv * 0.8), G = U.gest || 0;
      const A = arms[0].rotation, B = arms[1].rotation;
      if (G === 0) { B.x = -1.1 + Math.sin(t * 6) * 0.45 * e; B.z = 0; A.x = -0.35 + Math.cos(t * 5) * 0.2; A.z = 0; }
      else if (G === 1) { A.x = B.x = -0.95 + Math.sin(t * 3.2) * 0.18 * e; A.z = -0.45 - Math.sin(t * 2.4) * 0.15 * e; B.z = 0.45 + Math.sin(t * 2.4) * 0.15 * e; }
      else if (G === 2) { B.x = -1.45 + Math.sin(t * 9) * 0.12 * e; B.z = -0.08; A.x = -0.15; A.z = 0.05; }
      else if (G === 3) { B.x = -1.15; B.z = -0.75 + Math.sin(t * 2) * 0.05; A.x = -0.6 + Math.sin(t * 4) * 0.35 * e; A.z = -0.1; }
      else if (G === 4) { A.x = -1.2; A.z = 0.35; B.x = -1.0 + Math.abs(Math.sin(t * 4.5)) * -0.35 * e; B.z = -0.3; }
      else { A.x = B.x = -0.55 + Math.sin(t * 3) * 0.08 * e; A.z = 0.38; B.z = -0.38; }
      head.rotation.y = Math.sin(t * 1.3 + G) * 0.18 * e; head.rotation.z = Math.sin(t * 0.9) * 0.05;
    }
    else { arms[0].rotation.x = -sw * 0.8; arms[1].rotation.x = sw * 0.8; arms[0].rotation.z = 0; arms[1].rotation.z = 0; }
    g.children[2] && (torso.position.y = 1.2 + (U.speed > 0.05 ? Math.abs(Math.sin(U.walk)) * 0.03 : Math.sin(t * 1.6) * 0.008));
    if (U.mood === 'laugh') head.rotation.x = -0.15 + Math.sin(t * 14) * 0.08;
    else if (U.mood === 'nod') head.rotation.x = Math.sin(t * 5) * 0.12;
    else head.rotation.x *= 0.9;
    if (U.armPose !== 'argue') { head.rotation.y *= 0.9; head.rotation.z *= 0.9; }
    const open = U.talking ? 0.12 + mouthLevel() * 0.95 : 0.12;
    mouth.scale.y += (open - mouth.scale.y) * Math.min(1, dt * 18);
  };
  return g;
}

function paletteFor(kind, o) {
  const khaki = 0xb59a62, khakiD = 0x8f7a4a;
  switch (kind) {
    case 'inspector': return { shirt: khaki, pants: khakiD, hair: 0x1a1410, cap: 0x8f7a4a, belt: 0x3b2a1a, badge: 1, shoulder: 0xd8c27a, moustache: o.moustache ?? 0 };
    case 'acp': return { shirt: khaki, pants: khakiD, hair: 0x15100c, hairStyle: 'bun', cap: 0x8f7a4a, belt: 0x3b2a1a, badge: 1, shoulder: 0xe5c95a };
    case 'constable': return { shirt: khaki, pants: khakiD, hair: 0x1a1410, cap: 0x2b4a8a, capBand: 0xb3261e, belt: 0x3b2a1a, moustache: 1 };
    case 'sho': return { shirt: khaki, pants: khakiD, hair: 0x1a1410, cap: 0x8f7a4a, belt: 0x3b2a1a, moustache: 1, fat: 1.35, badge: 1 };
    case 'kaagaz': return { shirt: 0xf4efe2, pants: 0xf4efe2, hair: 0x0e0b09, jacket: 0xc9962a, shades: 1, chain: 1, moustache: 1 };
    case 'judge': return { shirt: 0xffffff, pants: 0x111111, hair: 0xcfcfcf, robe: 1, robeColor: 0x121212, hairStyle: o.bald ? 'bald' : '' };
    case 'magistrate': return { shirt: 0xffffff, pants: 0x111111, hair: 0x1a1410, hairStyle: 'bun', robe: 1, robeColor: 0x1b1b1b };
    case 'lawyer': return { shirt: 0xffffff, pants: 0x111111, hair: 0x1a1410, robe: 1, robeColor: 0x222222 };
    case 'pp': return { shirt: 0xffffff, pants: 0x111111, hair: 0x120d0a, hairStyle: 'bun', robe: 1, robeColor: 0x1a1a22 };
    case 'amicus': return { shirt: 0xffffff, pants: 0x111111, hair: 0xb8b8b8, robe: 1, robeColor: 0x15151c, moustache: 1, fat: 1.04 };
    case 'defence': return { shirt: 0xffffff, pants: 0x111111, hair: 0x2a2018, robe: 1, robeColor: 0x0f0f0f, moustache: 1, fat: 1.12 };
    case 'manager': return { shirt: 0x9cc3e6, pants: 0x34404e, hair: 0x2a2a2a, tie: 0x8a1f2b };
    default: {
      const shirts = [0xd94f4f, 0x4f8fd9, 0xe8c547, 0x5fbf77, 0xb065c9, 0xf08a3c, 0xeeeeee, 0x3fb8b0];
      const pantsC = [0x2b2f3a, 0x3d3324, 0x1f2b44, 0x4a4a4a, 0x6b5a3a];
      return { shirt: o.shirt ?? shirts[Math.floor(Math.random() * shirts.length)], pants: pantsC[Math.floor(Math.random() * pantsC.length)], hair: 0x16110d, hairStyle: Math.random() < 0.4 ? 'bun' : '' };
    }
  }
}

// Move a person toward (x,z) at speed; returns true when arrived
export function stepToward(p, x, z, dt, speed = 3) {
  const dx = x - p.position.x, dz = z - p.position.z, d = Math.hypot(dx, dz);
  if (d < 0.08) { p.userData.speed = 0; return true; }
  const s = Math.min(d, speed * dt);
  p.position.x += dx / d * s; p.position.z += dz / d * s;
  const want = Math.atan2(dx, dz);
  let dr = want - p.rotation.y; while (dr > Math.PI) dr -= Math.PI * 2; while (dr < -Math.PI) dr += Math.PI * 2;
  p.rotation.y += dr * Math.min(1, dt * 10);
  p.userData.speed = speed / 3;
  return false;
}
