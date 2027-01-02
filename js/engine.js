// Sanhita Pursuit — 3D engine helpers (three.js, everything built in code)
// © 2026 Aristotle. All rights reserved.
import * as THREE from './lib/three.module.min.js?v=475eb706';
export { THREE };

const E = {
  THREE, renderer: null, camera: null, current: null, clock: new THREE.Clock(),
  tweens: [], insets: { right: 0, bottom: 0 }, labelLayer: null, envMap: null,
  ray: new THREE.Raycaster(), pointer: new THREE.Vector2(), quality: 1,
};
export default E;

let glowTex = null;
export function glowTexture() {
  if (glowTex) return glowTex;
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const g = c.getContext('2d');
  const r = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(0.25, 'rgba(255,255,255,.8)');
  r.addColorStop(0.6, 'rgba(255,255,255,.18)'); r.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = r; g.fillRect(0, 0, 128, 128);
  glowTex = new THREE.CanvasTexture(c); glowTex.colorSpace = THREE.SRGBColorSpace;
  return glowTex;
}

// Graphics level: 'fast' for older laptops and phones, 'normal', 'best'. Saved in this browser.
export function gfxLevel() {
  try { const v = localStorage.getItem('sp-gfx'); if (v === 'fast' || v === 'normal' || v === 'best') return v; } catch (e) {}
  return Math.min(innerWidth, innerHeight) < 600 ? 'fast' : 'normal';
}
export function setGfx(v) { try { localStorage.setItem('sp-gfx', v); } catch (e) {} applyGfx(v); }
function applyGfx(v) {
  E.gfx = v; E.quality = v === 'fast' ? 0.75 : 1;
  if (!E.renderer) return;
  const dpr = devicePixelRatio || 1;
  E.renderer.setPixelRatio(v === 'fast' ? 1 : v === 'best' ? Math.min(dpr, 2) : Math.min(dpr, 1.5));
  E.renderer.shadowMap.type = v === 'fast' ? THREE.PCFShadowMap : THREE.PCFSoftShadowMap;
  E.renderer.shadowMap.needsUpdate = true;
  resize();
}

export function init(canvas) {
  const lvl = gfxLevel();
  const r = new THREE.WebGLRenderer({ canvas, antialias: lvl !== 'fast', powerPreference: 'high-performance' });
  r.outputColorSpace = THREE.SRGBColorSpace;
  r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 1.0;
  r.shadowMap.enabled = true;
  E.renderer = r;
  applyGfx(lvl);
  E.camera = new THREE.PerspectiveCamera(50, 1, 0.05, 2000);
  E.camera.userData.look = new THREE.Vector3();
  E.labelLayer = document.getElementById('labels');
  E.envMap = buildEnv(r);
  addEventListener('resize', resize); resize();
  canvas.addEventListener('pointerdown', onDown);
  canvas.addEventListener('pointerup', onUp);
  r.setAnimationLoop(loop);
}

// The reflection map every shiny surface uses: a sky with a bright sun, a warm horizon, the ground,
// and a few soft window panels so polished wood and marble indoors show highlights.
function buildEnv(renderer) {
  const s = new THREE.Scene();
  const geo = new THREE.SphereGeometry(10, 48, 24);
  const cols = [];
  const pos = geo.attributes.position;
  const top = new THREE.Color(0x5a9be0), hor = new THREE.Color(0xfde6c8), bot = new THREE.Color(0x4f4840);
  for (let i = 0; i < pos.count; i++) {
    const y = pos.getY(i) / 10;
    const c = y > 0 ? hor.clone().lerp(top, Math.pow(y, 0.6)) : hor.clone().lerp(bot, Math.min(1, -y * 3));
    cols.push(c.r, c.g, c.b);
  }
  geo.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3));
  s.add(new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide })));
  const sun = new THREE.Mesh(new THREE.SphereGeometry(0.7, 16, 8), new THREE.MeshBasicMaterial({ color: new THREE.Color(0xfff1d6).multiplyScalar(30) }));
  sun.position.set(5, 6.5, 4); s.add(sun);
  const panelM = new THREE.MeshBasicMaterial({ color: new THREE.Color(0xffffff).multiplyScalar(3) });
  for (const [x, z, ry] of [[0, -8, 0], [-8, 0, Math.PI / 2], [8, 0, -Math.PI / 2]]) {
    const p = new THREE.Mesh(new THREE.PlaneGeometry(4, 2.4), panelM); p.position.set(x, 3.4, z); p.rotation.y = ry; s.add(p);
  }
  const pm = new THREE.PMREMGenerator(renderer);
  const rt = pm.fromScene(s, 0.03);
  pm.dispose();
  return rt.texture;
}

export function setInsets(right, bottom) { E.insets.right = right; E.insets.bottom = bottom; resize(); }

export function resize() {
  if (!E.renderer || !E.camera) return;
  const w = innerWidth, h = innerHeight;
  E.renderer.setSize(w, h, false);
  const cam = E.camera;
  cam.aspect = w / h;
  const ox = E.insets.right / 2, oy = E.insets.bottom / 2;
  if (ox || oy) cam.setViewOffset(w, h, ox, oy, w, h); else cam.clearViewOffset();
  cam.updateProjectionMatrix();
  E.fit = fitFactor();
}

// How much further the camera should stand back when the visible part of the screen is small.
// The camera keeps the full-screen frustum and shifts it (setViewOffset), so a panel at the side or
// bottom crops the view. Compare the visible angle across and down with a laptop with the side panel.
export function fitFactor() {
  const W = innerWidth, H = Math.max(1, innerHeight);
  const vw = Math.max(1, W - E.insets.right), vh = Math.max(1, H - E.insets.bottom);
  const across = vw / H, down = vh / H;          // proportional to tan of the visible half-angles
  const refAcross = 1.06, refDown = 1.0;          // laptop 1280x800 with the side panel open
  const k = Math.max(refAcross / across, refDown / down);
  return Math.max(1, Math.min(2.6, Math.pow(k, 0.85)));
}

export function setScene(obj) {
  if (E.current && E.current.labels) E.current.labels.forEach(l => (l.el.style.display = 'none'));
  E.current = obj;
  if (obj.labels) obj.labels.forEach(l => (l.el.style.display = l.hidden ? 'none' : ''));
  if (obj.onEnter) obj.onEnter();
}

// ---------- tweens ----------
export const ease = {
  lin: t => t, out: t => 1 - Math.pow(1 - t, 3), inOut: t => (t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2),
  back: t => { const c = 1.70158; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); },
};
export function tween(dur, fn, e = ease.inOut) {
  return new Promise(res => { E.tweens.push({ t: 0, dur: Math.max(0.001, dur), fn, e, res }); });
}
export function wait(s) { return tween(s, () => {}, ease.lin); }
export function clearTweens() { E.tweens.forEach(t => t.res()); E.tweens = []; }

export function flyCam(pos, look, dur = 1.6) {
  const cam = E.camera;
  const k = fitFactor();
  const P = new THREE.Vector3(...pos), L = new THREE.Vector3(...look);
  const target = L.clone().add(P.clone().sub(L).multiplyScalar(k));
  const p0 = cam.position.clone(), l0 = cam.userData.look.clone();
  // only one camera move at a time: a new one replaces the old one
  if (E.camTw) { const i = E.tweens.indexOf(E.camTw); if (i >= 0) { E.tweens.splice(i, 1); E.camTw.res(); } E.camTw = null; }
  if (dur <= 0) { cam.position.copy(target); cam.userData.look.copy(L); cam.lookAt(L); return Promise.resolve(); }
  const pr = tween(dur, t => {
    cam.position.lerpVectors(p0, target, t);
    cam.userData.look.lerpVectors(l0, L, t);
    cam.lookAt(cam.userData.look);
  });
  E.camTw = E.tweens[E.tweens.length - 1];
  return pr;
}

// Move the camera to an exact place (no fit factor), e.g. back to where a scene had it.
export function camExact(pos, look, dur = 0.7) {
  const cam = E.camera, P = new THREE.Vector3(...pos), L = new THREE.Vector3(...look);
  if (E.camTw) { const i = E.tweens.indexOf(E.camTw); if (i >= 0) { E.tweens.splice(i, 1); E.camTw.res(); } E.camTw = null; }
  const p0 = cam.position.clone(), l0 = cam.userData.look.clone();
  const pr = tween(dur, t => { cam.position.lerpVectors(p0, P, t); cam.userData.look.lerpVectors(l0, L, t); cam.lookAt(cam.userData.look); });
  E.camTw = E.tweens[E.tweens.length - 1];
  return pr;
}

// The director: in a conversation the camera cuts to whoever speaks, over the shoulder, like a film.
// The speaker talks with their hands, the judge nods, and listeners turn to the speaker.
export function makeDirector(H, map) {
  const v = new THREE.Vector3(), f = new THREE.Vector3();
  let last = null, side = 1;
  return (who, text) => {
    if (last) { last.userData.armPose = last.userData.prevPose ?? null; last.userData.talking = false; if (last.userData.mood === 'nod') last.userData.mood = 'idle'; last = null; }
    if (!who) { for (const p of Object.values(H.people)) if (p.userData.facing0 !== undefined) { p.rotation.y = p.userData.facing0; delete p.userData.facing0; } return; }
    const p = H.people[map[who] || who];
    if (!p || !p.visible) return;
    p.getWorldPosition(v); const head = v.clone(); head.y += 1.62 * p.scale.y;
    f.set(Math.sin(p.rotation.y), 0, Math.cos(p.rotation.y));
    const right = new THREE.Vector3(f.z, 0, -f.x);
    side = -side; // alternate the shoulder between lines, as films do
    const cam = head.clone().addScaledVector(f, 2.3).addScaledVector(right, 0.75 * side); cam.y += 0.15;
    camExact(cam.toArray(), head.clone().addScaledVector(f, 0.1).toArray(), 0.55);
    p.userData.prevPose = p.userData.armPose;
    const isJudge = /judge|magistrate/.test(p.userData.kind);
    p.userData.talking = true;
    // a different gesture for each line, so a speaker does not move the same way every time
    p.userData.gest = ((p.userData.gest ?? Math.floor(Math.random() * 6)) + 1 + Math.floor(Math.random() * 4)) % 6;
    p.userData.emph = /!|\?/.test(text || '') ? 1.35 : 1;
    if (isJudge) p.userData.mood = 'nod'; else if (p.userData.armPose !== 'cuffed') p.userData.armPose = 'argue';
    last = p;
    // listeners nearby turn a little toward the speaker
    for (const [k, q] of Object.entries(H.people)) {
      if (q === p || !q.visible || k === 'player') continue;
      const dx = v.x - q.position.x, dz = v.z - q.position.z; if (dx * dx + dz * dz > 120) continue;
      if (q.userData.facing0 === undefined) q.userData.facing0 = q.rotation.y;
      const want = Math.atan2(dx, dz); let d = want - q.userData.facing0; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI;
      q.rotation.y = q.userData.facing0 + Math.max(-0.7, Math.min(0.7, d));
    }
  };
}

// ---------- loop ----------
// ---------- pause ----------
// While paused, tweens, scene updates and game timers stop; the last frame stays on screen.
E.paused = false; E.pauseEpoch = 0; let pausedAt = 0, pausedTotal = 0;
export function setPaused(v) {
  if (v === E.paused) return;
  E.paused = v;
  if (v) { pausedAt = performance.now(); E.pauseEpoch++; } else pausedTotal += performance.now() - pausedAt;
}
// a clock in milliseconds that stands still while the game is paused
export function gameNow() { return (E.paused ? pausedAt : performance.now()) - pausedTotal; }
export function untilResumed() { return new Promise(res => { const c = () => (E.paused ? setTimeout(c, 120) : res()); c(); }); }

let fpsT = 0, fpsN = 0, fpsChecks = 0;
function watchFps(dt) {
  if (fpsChecks > 3 || E.gfx === 'fast' || E.paused) return;
  fpsT += dt; fpsN++;
  if (fpsT < 4) return;
  const fps = fpsN / fpsT; fpsT = 0; fpsN = 0; fpsChecks++;
  if (fps < 28 && E.renderer.getPixelRatio() > 1) { E.renderer.setPixelRatio(Math.max(1, E.renderer.getPixelRatio() - 0.5)); resize(); }
}
function loop() {
  const dt = Math.min(0.1, E.clock.getDelta());
  watchFps(dt);
  const t = E.clock.elapsedTime;
  if (E.paused) { if (E.current) E.renderer.render(E.current.scene, E.camera); return; }
  for (let i = E.tweens.length - 1; i >= 0; i--) {
    const tw = E.tweens[i];
    tw.t += dt;
    const k = Math.min(1, tw.t / tw.dur);
    tw.fn(tw.e(k), k);
    if (k >= 1) { E.tweens.splice(i, 1); tw.res(); }
  }
  const cur = E.current;
  if (!cur) return;
  if (cur.update) cur.update(dt, t);
  E.renderer.render(cur.scene, E.camera);
  if (cur.labels) updateLabels(cur.labels);
}

const v3 = new THREE.Vector3();
function updateLabels(list) {
  const w = innerWidth, h = innerHeight;
  for (const l of list) {
    if (l.hidden) continue;
    l.obj.getWorldPosition(v3); v3.y += l.dy || 0;
    v3.project(E.camera);
    const visible = v3.z < 1 && v3.z > -1 && l.obj.visible !== false;
    if (!visible) { l.el.style.display = 'none'; continue; }
    l.el.style.display = '';
    // account for view offset: projected coords are relative to the offset view
    const x = (v3.x * 0.5 + 0.5) * w;
    const y = (-v3.y * 0.5 + 0.5) * h;
    l.el.style.left = x.toFixed(1) + 'px'; l.el.style.top = y.toFixed(1) + 'px';
  }
}

// ---------- labels ----------
export function addLabel(sceneObj, obj, text, dy = 0, cls = '') {
  const el = document.createElement('div');
  el.className = 'lbl ' + cls; el.textContent = text;
  E.labelLayer.appendChild(el);
  const l = { el, obj, dy, hidden: false };
  if (E.current !== sceneObj) el.style.display = 'none';
  (sceneObj.labels ||= []).push(l);
  l.set = s => { el.textContent = s; };
  l.show = v => { l.hidden = !v; el.style.display = v && E.current === sceneObj ? '' : 'none'; };
  return l;
}
export function removeLabels(sceneObj) {
  (sceneObj.labels || []).forEach(l => l.el.remove());
  sceneObj.labels = [];
}

// ---------- picking ----------
let down = null;
function onDown(e) { down = { x: e.clientX, y: e.clientY }; }
function onUp(e) {
  if (!down || !E.current) return;
  const moved = Math.hypot(e.clientX - down.x, e.clientY - down.y);
  down = null;
  if (moved > 12) return;
  const w = innerWidth, h = innerHeight;
  // convert to normalized device coords of the offset view
  E.pointer.set((e.clientX / w) * 2 - 1, -(e.clientY / h) * 2 + 1);
  E.ray.setFromCamera(E.pointer, E.camera);
  const hits = E.ray.intersectObjects(E.current.scene.children, true);
  for (const hit of hits) {
    let o = hit.object;
    while (o) { if (o.userData.onPick) { o.userData.onPick(hit); return; } o = o.parent; }
  }
}

// ---------- materials & builders ----------
export function mat(color, o = {}) {
  return new THREE.MeshStandardMaterial({ color, roughness: o.r ?? 0.5, metalness: o.m ?? 0, envMap: E.envMap, envMapIntensity: o.env ?? 0.8, ...o.extra });
}
export function glassMat(o = {}) {
  return new THREE.MeshPhysicalMaterial({
    color: o.color ?? 0xdff4ff, roughness: 0.05, metalness: 0, transparent: true, opacity: o.opacity ?? 0.22,
    envMap: E.envMap, envMapIntensity: 1.4, clearcoat: 1, clearcoatRoughness: 0.05, side: o.side ?? THREE.DoubleSide, depthWrite: false,
  });
}
export function glow(color, size = 1, opacity = 1) {
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTexture(), color, transparent: true, opacity, blending: THREE.AdditiveBlending, depthWrite: false }));
  s.scale.setScalar(size);
  return s;
}
export function canvasTex(w, h, draw) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  return t;
}
export function textPlane(text, o = {}) {
  const w = o.w ?? 512, h = o.h ?? 128;
  const tex = canvasTex(w, h, (g) => {
    if (o.bg) { g.fillStyle = o.bg; roundRect(g, 4, 4, w - 8, h - 8, 24); g.fill(); }
    g.fillStyle = o.color ?? '#ffffff';
    g.font = `${o.weight ?? 800} ${o.size ?? 64}px "Exo 2", "Nunito", sans-serif`;
    g.textAlign = 'center'; g.textBaseline = 'middle';
    const lines = String(text).split('\n');
    const lh = (o.size ?? 64) * 1.1;
    lines.forEach((ln, i) => g.fillText(ln, w / 2, h / 2 + (i - (lines.length - 1) / 2) * lh));
  });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(o.pw ?? 2, (o.pw ?? 2) * h / w),
    new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, toneMapped: false }));
  return m;
}
export function roundRect(g, x, y, w, h, r) {
  g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r);
  g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath();
}

export function skyDome(top = 0x3d8fe0, bottom = 0xcfe8ff, radius = 400, sunDir = [0.45, 0.35, -0.8]) {
  const m = new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false,
    uniforms: { top: { value: new THREE.Color(top) }, bottom: { value: new THREE.Color(bottom) }, sun: { value: new THREE.Vector3(...sunDir).normalize() } },
    vertexShader: 'varying vec3 vp; void main(){ vp = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0);}',
    fragmentShader: `uniform vec3 top; uniform vec3 bottom; uniform vec3 sun; varying vec3 vp;
      float h21(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
      float vn(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y); }
      void main(){
        float h = clamp(vp.y*0.5+0.5,0.0,1.0);
        vec3 c = mix(bottom, top, pow(h,1.4));
        float d = max(dot(normalize(vp), sun), 0.0);
        c += vec3(1.0,0.82,0.55) * (pow(d, 8.0)*0.35 + pow(d, 64.0)*0.6) + vec3(1.0,0.97,0.9) * smoothstep(0.9993, 0.9997, d) * 2.5;
        float haze = 1.0 - smoothstep(0.0, 0.18, vp.y);
        c = mix(c, bottom*1.05, haze*0.55);
        if (vp.y > 0.04) { vec2 q = vp.xz/(vp.y+0.15)*1.6; float n = vn(q)*0.55 + vn(q*2.3)*0.3 + vn(q*5.1)*0.15; float cl = smoothstep(0.55, 0.85, n) * smoothstep(0.04, 0.3, vp.y); c = mix(c, vec3(1.0,0.97,0.94) + vec3(1.0,0.8,0.6)*pow(d,6.0)*0.3, cl*0.6); }
        gl_FragColor = vec4(c,1.0);
        #include <colorspace_fragment>
      }`,
  });
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(radius, 48, 24), m);
  mesh.renderOrder = -1; mesh.frustumCulled = false;
  return mesh;
}

export function cloudPuff(scale = 1) {
  const g = new THREE.Group();
  const m = mat(0xffffff, { r: 1, env: 0.4, extra: { emissive: 0x6688aa, emissiveIntensity: 0.25 } });
  const n = 5 + Math.floor(Math.random() * 4);
  for (let i = 0; i < n; i++) {
    const s = new THREE.Mesh(new THREE.SphereGeometry(1, 14, 10), m);
    s.position.set((Math.random() - .5) * 4, Math.random() * 0.8, (Math.random() - .5) * 1.6);
    s.scale.setScalar(0.8 + Math.random() * 1.1);
    g.add(s);
  }
  g.scale.setScalar(scale);
  return g;
}

export function lights(scene, o = {}) {
  const hemi = new THREE.HemisphereLight(o.sky ?? 0xcfe8ff, o.ground ?? 0x5a4a3a, o.hemi ?? 0.9);
  scene.add(hemi);
  const sun = new THREE.DirectionalLight(o.sunColor ?? 0xfff2dd, o.sun ?? 2.2);
  sun.position.set(...(o.sunPos ?? [6, 12, 8]));
  sun.castShadow = true;
  const s = o.shadowSize ?? 10;
  sun.shadow.camera.left = -s; sun.shadow.camera.right = s; sun.shadow.camera.top = s; sun.shadow.camera.bottom = -s;
  const ms = E.gfx === 'fast' ? 1024 : E.gfx === 'best' ? 4096 : 2048;
  sun.shadow.mapSize.set(ms, ms);
  sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.02; sun.shadow.radius = E.gfx === 'best' ? 6 : 4;
  scene.add(sun);
  // light bounced back from the ground and walls, so shadows are soft and not black
  const bounce = new THREE.DirectionalLight(o.bounceColor ?? 0xffe0c0, o.bounce ?? 0.35);
  const sp = o.sunPos ?? [6, 12, 8]; bounce.position.set(-sp[0], sp[1] * 0.4, -sp[2]);
  scene.add(bounce);
  return { hemi, sun, bounce };
}

export function disposeScene(scene) {
  scene.traverse(o => {
    if (o.geometry) o.geometry.dispose();
    if (o.material) {
      const ms = Array.isArray(o.material) ? o.material : [o.material];
      ms.forEach(m => { for (const k of ['map', 'normalMap', 'roughnessMap', 'emissiveMap']) if (m[k] && m[k] !== glowTex) m[k].dispose(); m.dispose(); });
    }
  });
}
