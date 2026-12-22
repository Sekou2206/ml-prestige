import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/addons/loaders/DRACOLoader.js';
import gsap from 'gsap';

const PLAT = new THREE.Color('#e7e6e6');
const PEAR = new THREE.Color('#cda75c');
export const CAR_LENGTH = 4.7;

const draco = new DRACOLoader();
draco.setDecoderPath('./draco/');
draco.setDecoderConfig({ type: typeof WebAssembly === 'object' && !window.ML_NO_WASM ? 'wasm' : 'js' });
draco.preload();
const loader = new GLTFLoader();
loader.setDRACOLoader(draco);

export function studioEnv() {
  const env = new THREE.Scene();
  env.background = new THREE.Color('#000000');
  const box = (w, h, intensity, pos) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(1, 1, 1).multiplyScalar(intensity), side: THREE.DoubleSide }));
    m.position.set(...pos);
    m.lookAt(0, pos[1] > 6 ? 0 : 1, 0);
    env.add(m);
  };
  box(14, 5, 6, [0, 9, 0]);
  box(16, 0.8, 5, [-9, 3.2, 0]);
  box(16, 0.8, 5, [9, 3.2, 0]);
  box(16, 0.25, 3, [-8, 1.2, 4]);
  box(16, 0.25, 3, [8, 1.2, -4]);
  box(0.9, 7, 1.4, [0, 3, -10]);
  box(6, 2.5, 1.1, [0, 2.4, 10]);
  return env;
}

export function radialTexture(stops) {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const g = c.getContext('2d');
  const grd = g.createRadialGradient(128, 128, 4, 128, 128, 128);
  stops.forEach(([o, col]) => grd.addColorStop(o, col));
  g.fillStyle = grd;
  g.fillRect(0, 0, 256, 256);
  return new THREE.CanvasTexture(c);
}

export async function loadCar(url, onProgress) {
  const gltf = await new Promise((res, rej) => loader.load(url, res, e => { if (e.total) onProgress?.(e.loaded / e.total); }, rej));
  const model = gltf.scene;
  model.updateMatrixWorld(true);
  const box = new THREE.Box3().setFromObject(model);
  const size = box.getSize(new THREE.Vector3());
  const s = CAR_LENGTH / size.z;
  model.scale.setScalar(s);
  model.updateMatrixWorld(true);
  box.setFromObject(model);
  const c = box.getCenter(new THREE.Vector3());
  model.position.set(-c.x, -box.min.y, -c.z);
  const group = new THREE.Group();
  group.add(model);
  const dims = box.getSize(new THREE.Vector3());
  let paint = null;
  model.traverse(o => {
    if (!o.isMesh) return;
    o.frustumCulled = true;
    [].concat(o.material).forEach(m => {
      if (m.name === 'ML_PAINT') { paint = m; m.envMapIntensity = 1.4; }
      if (m.transparent && m.opacity < 0.6) m.depthWrite = false;
    });
  });
  const shadow = new THREE.Mesh(
    new THREE.PlaneGeometry(dims.x * 1.5, dims.z * 1.25),
    new THREE.MeshBasicMaterial({ map: radialTexture([[0, 'rgba(0,0,0,0.9)'], [0.55, 'rgba(0,0,0,0.55)'], [1, 'rgba(0,0,0,0)']]), transparent: true, depthWrite: false, toneMapped: false })
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = 0.006;
  shadow.renderOrder = 1;
  group.add(shadow);
  return { group, model, dims, paint, shadow };
}

const PRESETS = {
  hall: { pos: [6.3, 1.3, 7.3], target: [0, 1.15, 0], rot: -0.62, fov: 26, env: 1 },
  'hover-location': { pos: [6.0, 1.2, 7.0], target: [0, 1.15, 0], rot: 0.55, fov: 26, env: 1.05 },
  'hover-atelier': { pos: [0.01, 1.3, 9.9], target: [0, 1.15, 0], rot: -Math.PI / 2, fov: 26, env: 0.8 },
  'hover-connexion': { pos: [-6.0, 1.7, 7.3], target: [0, 1.15, 0], rot: 2.5, fov: 26, env: 0.9 },
  location: { pos: [6.1, 1.2, 7.1], target: [0, 1.05, 0], rot: -0.5, fov: 26, env: 1 },
  atelier: { pos: [0.01, 2.3, 9.8], target: [0, 0.95, 0], rot: -1.05, fov: 27, env: 0.3 },
  connexion: { pos: [0.01, 2.4, 11.6], target: [0, 1.3, 0], rot: -0.9, fov: 28, env: 0.75 }
};

export class Showroom {
  constructor(canvas) {
    this.canvas = canvas;
    this.mode = 'hall';
    this.mobile = window.matchMedia('(max-width: 820px)').matches;
    this.spin = { auto: 0, vel: 0 };
    this.mouse = new THREE.Vector2();
    this.mouseSmooth = new THREE.Vector2();
    this.anchors = {};
    this.listeners = [];
    this.timer = new THREE.Timer();
    this.scan = { s: -20 };
    this.paused = false;
    this.init();
  }

  init() {
    const r = new THREE.WebGLRenderer({ canvas: this.canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
    r.setClearColor(0x000000, 0);
    this.maxDpr = Math.min(window.devicePixelRatio, this.mobile ? 2 : 1.5);
    this.dpr = this.maxDpr;
    r.setPixelRatio(this.dpr);
    this.frames = [];
    this.reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.canvas.addEventListener('webglcontextlost', e => e.preventDefault());
    r.toneMapping = THREE.NeutralToneMapping;
    r.localClippingEnabled = true;
    this.renderer = r;

    const scene = new THREE.Scene();
    this.scene = scene;
    this.pmrem = new THREE.PMREMGenerator(r);
    scene.environment = this.pmrem.fromScene(studioEnv(), 0.02).texture;

    this.camera = new THREE.PerspectiveCamera(26, 1, 0.1, 120);
    this.camTarget = new THREE.Vector3(...PRESETS.hall.target);
    this.camPos = new THREE.Vector3(...PRESETS.hall.pos);

    this.buildStudio();
    this.buildNetwork();
    this.resize();
    window.addEventListener('resize', () => this.resize());
    new ResizeObserver(() => this.resize()).observe(this.canvas);
    document.addEventListener('visibilitychange', () => { if (!document.hidden) this.timer.reset?.(); });
    this.bindPointer();
  }

  buildStudio() {
    const scene = this.scene;
    this.rig = new THREE.Group();
    scene.add(this.rig);

    const c = document.createElement('canvas');
    c.width = 128; c.height = 8;
    const g = c.getContext('2d');
    const grd = g.createLinearGradient(0, 0, 128, 0);
    grd.addColorStop(0, 'rgba(0,0,0,0)');
    grd.addColorStop(0.5, 'rgba(255,255,255,1)');
    grd.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = grd;
    g.fillRect(0, 0, 128, 8);
    this.beam = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 3.2), new THREE.MeshBasicMaterial({ color: PLAT, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false, side: THREE.DoubleSide, map: new THREE.CanvasTexture(c) }));
    this.beam.rotation.y = Math.PI / 2;
    this.beam.position.set(-20, 1.4, 0);
    scene.add(this.beam);
  }

  buildNetwork() {
    const group = new THREE.Group();
    const cloud = new THREE.Group();
    group.add(cloud);
    this.cloud = cloud;
    const N = this.mobile ? 60 : 100;
    const pts = [];
    for (let i = 0; i < N; i++) {
      const a = Math.random() * Math.PI * 2;
      const r = 4.8 + Math.random() * 4;
      pts.push(new THREE.Vector3(Math.cos(a) * r, 0.3 + Math.pow(Math.random(), 1.4) * 5.5, Math.sin(a) * r));
    }
    const pMat = new THREE.PointsMaterial({ color: PLAT, size: 0.035, transparent: true, opacity: 0, depthWrite: false, toneMapped: false });
    cloud.add(new THREE.Points(new THREE.BufferGeometry().setFromPoints(pts), pMat));
    const seg = [];
    pts.forEach((p, i) => {
      pts.map((q, j) => [p.distanceTo(q), j]).filter(d => d[1] !== i).sort((x, y) => x[0] - y[0]).slice(0, 2)
        .forEach(([d, j]) => { if (d < 3) seg.push(p, pts[j]); });
    });
    const lMat = new THREE.LineBasicMaterial({ color: PLAT, transparent: true, opacity: 0, depthWrite: false, toneMapped: false });
    cloud.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(seg), lMat));
    const hubs = [
      ['marques', new THREE.Vector3(-3.6, 3.0, 0.8)],
      ['artistes', new THREE.Vector3(3.4, 3.6, -2.2)],
      ['personnalites', new THREE.Vector3(-0.6, 3.1, -4.6)],
      ['evenements', new THREE.Vector3(3.0, 1.2, 3.4)]
    ];
    const hubSeg = [];
    const hubMat = new THREE.MeshBasicMaterial({ color: PLAT, transparent: true, opacity: 0, toneMapped: false });
    hubs.forEach(([, v]) => { v.x *= this.mobile ? 0.3 : 0.78; v.z *= this.mobile ? 0.5 : 0.8; v.y = 1.25 + (v.y - 1.6) * (this.mobile ? 0.45 : 0.5); });
    hubs.forEach(([id, v], i) => {
      const s = new THREE.Mesh(new THREE.SphereGeometry(0.05, 16, 16), hubMat);
      s.position.copy(v);
      group.add(s);
      this.anchors[id] = s;
      hubSeg.push(v, new THREE.Vector3(0, 1.2, 0), v, hubs[(i + 1) % hubs.length][1]);
    });
    const hMat = new THREE.LineBasicMaterial({ color: PEAR, transparent: true, opacity: 0, depthWrite: false, toneMapped: false });
    group.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(hubSeg), hMat));
    this.network = group;
    this.netMats = [pMat, lMat, hMat, hubMat];
    this.netTargets = [0.55, 0.1, 0.35, 0.9];
    group.visible = false;
    this.scene.add(group);
  }

  async load(url, onProgress) {
    const { group, model, dims } = await loadCar(url, onProgress);
    this.car = model;
    this.dims = dims;
    this.clipPaint = new THREE.Plane(new THREE.Vector3(1, 0, 0), 20);
    this.clipEdge = new THREE.Plane(new THREE.Vector3(-1, 0, 0), -20);
    model.traverse(o => { if (o.isMesh) [].concat(o.material).forEach(m => { m.clippingPlanes = [this.clipPaint]; }); });
    this.rig.add(group);

    const L = dims.z, W = dims.x, H = dims.y;
    const pts = {
      meca: [0, H * 0.62, L * 0.36],
      optiques: [W * 0.36, H * 0.5, L * 0.49],
      freins: [W * 0.5, H * 0.2, L * 0.31],
      pneus: [W * 0.5, H * 0.12, -L * 0.31],
      suspension: [W * 0.48, H * 0.42, -L * 0.31],
      carrosserie: [W * 0.5, H * 0.45, 0],
      vitrage: [0, H * 0.78, L * 0.17],
      interieur: [W * 0.28, H * 0.66, -L * 0.04],
      clim: [-W * 0.2, H * 0.6, L * 0.2],
      fap: [-W * 0.3, H * 0.16, -L * 0.2],
      diagnostic: [W * 0.08, H * 0.56, L * 0.06],
      echappement: [W * 0.35, H * 0.14, -L * 0.44],
      esthetique: [0, H * 0.99, -L * 0.18]
    };
    Object.entries(pts).forEach(([id, p]) => {
      const o = new THREE.Object3D();
      o.position.set(...p);
      this.rig.add(o);
      this.anchors[id] = o;
    });
    const center = new THREE.Object3D();
    center.position.set(0, H * 0.5, 0);
    this.rig.add(center);
    this.anchors.car = center;
    this.rig.rotation.y = PRESETS.hall.rot;
    this.prepareEdges();
    this.loop();
  }

  prepareEdges() {
    const meshes = [];
    this.car.traverse(o => { if (o.isMesh) meshes.push(o); });
    this.edgeMat = new THREE.LineBasicMaterial({ color: PLAT, transparent: true, opacity: 0.22, toneMapped: false, clippingPlanes: [this.clipEdge] });
    this.edgeMat.visible = false;
    const build = o => {
      const ls = new THREE.LineSegments(new THREE.EdgesGeometry(o.geometry, 38), this.edgeMat);
      ls.raycast = () => {};
      o.add(ls);
    };
    this.finishEdges = () => { while (meshes.length) build(meshes.shift()); };
    const idle = window.requestIdleCallback ? fn => window.requestIdleCallback(fn, { timeout: 250 }) : fn => setTimeout(() => fn({ timeRemaining: () => 8, didTimeout: true }), 60);
    const step = deadline => {
      let n = 0;
      while (meshes.length && (deadline.timeRemaining() > 4 || (deadline.didTimeout && n < 3))) { build(meshes.shift()); n++; }
      if (meshes.length) idle(step);
    };
    setTimeout(() => idle(step), 1200);
  }

  adapt(dt) {
    this.frames.push(dt);
    if (this.frames.length < 90) return;
    const avg = this.frames.reduce((a, b) => a + b, 0) / this.frames.length;
    this.frames.length = 0;
    const floor = 1;
    if (avg > 0.024 && this.dpr > floor) {
      this.dpr = Math.max(floor, this.dpr - 0.25);
      this.renderer.setPixelRatio(this.dpr);
    } else if (avg < 0.0135 && this.dpr < this.maxDpr) {
      this.dpr = Math.min(this.maxDpr, this.dpr + 0.25);
      this.renderer.setPixelRatio(this.dpr);
    }
  }

  bindPointer() {
    let down = false, lastX = 0;
    const c = this.canvas;
    c.addEventListener('pointerdown', e => { down = true; lastX = e.clientX; c.setPointerCapture(e.pointerId); c.classList.add('grabbing'); });
    c.addEventListener('pointerup', e => { down = false; c.classList.remove('grabbing'); try { c.releasePointerCapture(e.pointerId); } catch (_) {} });
    c.addEventListener('pointermove', e => {
      if (!down) return;
      const dx = e.clientX - lastX;
      lastX = e.clientX;
      this.spin.vel = dx * 0.005;
    });
    window.addEventListener('pointermove', e => {
      this.mouse.set((e.clientX / window.innerWidth) * 2 - 1, (e.clientY / window.innerHeight) * 2 - 1);
    });
  }

  size() {
    return { w: this.canvas.clientWidth || window.innerWidth, h: this.canvas.clientHeight || window.innerHeight };
  }

  resize() {
    const { w, h } = this.size();
    this.mobile = window.matchMedia('(max-width: 820px)').matches;
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    const portrait = w / h < 0.8;
    if (this.portrait !== undefined && portrait !== this.portrait) this.setMode(this.mode, { duration: 0.6 });
    this.portrait = portrait;
  }

  setMode(mode, opts = {}) {
    const p = PRESETS[mode];
    if (!p) return;
    this.mode = mode;
    const d = opts.duration ?? 1.8;
    const ease = 'power3.inOut';
    const { w: vw, h: vh } = this.size();
    const aspect = vw / vh;
    const base = mode.replace('hover-', '');
    const portrait = aspect < 0.8;
    const tgt = new THREE.Vector3(...p.target);
    let pos = new THREE.Vector3(...p.pos);
    let rot = p.rot;
    let fov = p.fov;
    if (portrait) {
      const M = { hall: [11.8, 0.45, 0.62], location: [12, 1.05, 0.62], atelier: [15.2, 1.25, 1.05], connexion: [12.6, 1.35, 0.62] }[base] || [11.4, 0.45, 0.62];
      const ang = Math.atan2(p.pos[0], p.pos[2]);
      rot = ang - M[2];
      tgt.set(0, M[1], 0);
      const dir = new THREE.Vector3(Math.sin(ang), 0.16, Math.cos(ang)).normalize();
      pos = tgt.clone().add(dir.multiplyScalar(M[0]));
      fov = 38;
    } else if (aspect < 1.2) {
      pos.sub(tgt).multiplyScalar(1.6).add(tgt);
    }
    gsap.to(this.camPos, { x: pos.x, y: pos.y, z: pos.z, duration: d, ease });
    gsap.to(this.camTarget, { x: tgt.x, y: tgt.y, z: tgt.z, duration: d, ease });
    gsap.to(this.camera, { fov, duration: d, ease, onUpdate: () => this.camera.updateProjectionMatrix() });
    gsap.to(this.scene, { environmentIntensity: p.env, duration: d });

    const cur = this.rig.rotation.y;
    const delta = ((rot - cur) % (Math.PI * 2) + Math.PI * 3) % (Math.PI * 2) - Math.PI;
    gsap.to(this.rig.rotation, { y: cur + delta, duration: d * 1.05, ease });

    this.spin.auto = this.reduced || portrait ? 0 : mode === 'hall' ? 0.035 : mode === 'location' ? 0.05 : mode === 'connexion' ? 0.03 : 0;

    const light = mode === 'atelier';
    if (this.edgeMat) { this.edgeMat.color.set(light ? '#0a0a0b' : PLAT); this.edgeMat.opacity = light ? 0.32 : 0.22; }
    this.beam.material.color.set(light ? PEAR : PLAT);
    this.beam.material.blending = light ? THREE.NormalBlending : THREE.AdditiveBlending;
    this.beam.material.needsUpdate = true;
    if (mode === 'atelier') { this.finishEdges?.(); this.runScan(); }
    else if (this.scan.s > -10) this.clearScan();

    const net = mode === 'connexion';
    if (net) this.network.visible = true;
    this.netMats.forEach((m, i) => gsap.to(m, { opacity: net ? this.netTargets[i] : 0, duration: net ? 2.2 : 0.8, delay: net ? 0.8 : 0, onComplete: () => { if (!net && i === 0) this.network.visible = false; } }));
  }

  runScan() {
    gsap.killTweensOf(this.scan);
    gsap.killTweensOf(this.beam.material);
    this.scan.s = -3.4;
    gsap.to(this.beam.material, { opacity: 0.45, duration: 0.4, delay: 0.9 });
    gsap.to(this.scan, { s: 3.4, duration: 3, delay: 1.0, ease: 'power2.inOut' });
    gsap.to(this.beam.material, { opacity: 0, duration: 0.6, delay: 3.8 });
  }

  clearScan() {
    gsap.killTweensOf(this.scan);
    gsap.to(this.beam.material, { opacity: 0, duration: 0.3 });
    gsap.to(this.scan, { s: -3.4, duration: 1.1, ease: 'power2.inOut', onComplete: () => { this.scan.s = -20; } });
  }

  onFrame(fn) { this.listeners.push(fn); }

  project(id) {
    const o = this.anchors[id];
    if (!o) return null;
    const v = new THREE.Vector3();
    o.getWorldPosition(v);
    const dir = new THREE.Vector3();
    this.camera.getWorldDirection(dir);
    const behind = v.clone().sub(this.camera.position).dot(dir) < 0;
    v.project(this.camera);
    const { w, h } = this.size();
    return { x: (v.x * 0.5 + 0.5) * w, y: (-v.y * 0.5 + 0.5) * h, behind };
  }

  loop() {
    const tick = () => {
      requestAnimationFrame(tick);
      this.timer.update();
      if (this.paused || document.hidden) return;
      const raw = this.timer.getDelta();
      if (raw < 0.25) this.adapt(raw);
      const dt = Math.min(raw, 0.05);
      const t = this.timer.getElapsed();
      this.mouseSmooth.lerp(this.mouse, 0.035);
      this.spin.vel *= 0.92;
      this.rig.rotation.y += this.spin.auto * dt + this.spin.vel;
      const par = this.mobile ? 0 : 1;
      this.camera.position.set(this.camPos.x + this.mouseSmooth.x * 0.3 * par, this.camPos.y - this.mouseSmooth.y * 0.1 * par, this.camPos.z);
      this.camera.lookAt(this.camTarget);
      this.clipPaint.constant = -this.scan.s;
      this.clipEdge.constant = this.scan.s;
      this.beam.position.x = this.scan.s;
      this.edgeMat.visible = this.scan.s > -9;
      if (this.network.visible) this.cloud.rotation.y = t * 0.025;
      this.renderer.render(this.scene, this.camera);
      this.listeners.forEach(fn => fn(t));
    };
    tick();
  }
}
