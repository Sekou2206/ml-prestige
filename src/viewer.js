import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { loadCar, studioEnv } from './scene.js';

export class CarViewer {
  constructor(host) {
    this.host = host;
    this.cache = new Map();
    const r = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    r.domElement.addEventListener('webglcontextlost', e => e.preventDefault());
    r.setClearColor(0x000000, 0);
    r.setPixelRatio(Math.min(window.devicePixelRatio, window.matchMedia('(max-width: 820px)').matches ? 1.25 : 1.5));
    r.toneMapping = THREE.NeutralToneMapping;
    r.domElement.className = 'viewer-canvas';
    this.renderer = r;
    this.scene = new THREE.Scene();
    this.scene.environment = new THREE.PMREMGenerator(r).fromScene(studioEnv(), 0.02).texture;
    this.camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
    this.camera.position.set(6.2, 1.9, 6.6);
    this.controls = new OrbitControls(this.camera, r.domElement);
    this.controls.target.set(0, 0.7, 0);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.06;
    this.controls.enablePan = false;
    this.controls.minDistance = 4.6;
    this.controls.maxDistance = 11;
    this.controls.minPolarAngle = 0.9;
    this.controls.maxPolarAngle = 1.5;
    this.controls.autoRotate = true;
    this.controls.autoRotateSpeed = 1.1;
    this.controls.addEventListener('start', () => { this.controls.autoRotate = false; clearTimeout(this.idle); });
    this.controls.addEventListener('end', () => { this.idle = setTimeout(() => { this.controls.autoRotate = true; }, 3500); });
    this.running = false;
    this.ro = new ResizeObserver(() => this.resize());
  }

  mount(el) {
    el.appendChild(this.renderer.domElement);
    this.el = el;
    this.ro.disconnect();
    this.ro.observe(el);
    this.resize();
    this.start();
  }

  resize() {
    if (!this.el) return;
    const w = this.el.clientWidth, h = this.el.clientHeight;
    if (!w || !h) return;
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.camera.fov = w / h < 1 ? 34 : 30;
    this.camera.updateProjectionMatrix();
  }

  get(url, onProgress) {
    if (!this.cache.has(url)) {
      const p = loadCar(url, onProgress);
      this.cache.set(url, p);
      p.catch(() => this.cache.delete(url));
    }
    return this.cache.get(url);
  }

  trim(keep) {
    const max = window.matchMedia('(max-width: 820px)').matches ? 2 : 4;
    const keys = [...this.cache.keys()].filter(k => k !== keep);
    while (keys.length >= max) {
      const k = keys.shift();
      const p = this.cache.get(k);
      this.cache.delete(k);
      p.then(car => car.group.traverse(o => {
        if (!o.isMesh && !o.isLineSegments) return;
        o.geometry?.dispose();
        [].concat(o.material).forEach(m => {
          Object.values(m).forEach(v => { if (v && v.isTexture) v.dispose(); });
          m.dispose();
        });
      })).catch(() => {});
    }
  }

  async show(url, onProgress) {
    const token = (this.token = Symbol());
    if (this.current) { this.scene.remove(this.current); this.current = null; }
    this.trim(url);
    const car = await this.get(url, onProgress);
    if (token !== this.token) return;
    car.group.rotation.y = 0;
    this.current = car.group;
    this.scene.add(car.group);
    this.controls.target.set(0, car.dims.y * 0.45, 0);
    this.camera.position.set(6.3, 1.7, 6.6);
    this.controls.autoRotate = true;
    this.controls.update();
  }

  start() {
    if (this.running) return;
    this.running = true;
    const tick = () => {
      if (!this.running) return;
      requestAnimationFrame(tick);
      if (document.hidden) return;
      this.controls.update();
      this.renderer.render(this.scene, this.camera);
    };
    tick();
  }

  stop() { this.running = false; }
}
