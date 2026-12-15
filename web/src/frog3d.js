// Chú ếch cốm 3D (three.js), kiểu đồ chơi nhựa bóng giống icon: xoay 360° bằng tay, nhảy qua lại, vui mừng, nói.
import * as THREE from 'three';

function toonGradient() {
  const c = document.createElement('canvas'); c.width = 4; c.height = 1;
  const g = c.getContext('2d');
  ['#6f6f6f', '#b0b0b0', '#e8e8e8', '#ffffff'].forEach((col, i) => { g.fillStyle = col; g.fillRect(i, 0, 1, 1); });
  const t = new THREE.CanvasTexture(c); t.minFilter = t.magFilter = THREE.NearestFilter; t.generateMipmaps = false;
  return t;
}

export class Frog3D {
  constructor() {
    this.canvas = document.createElement('canvas');
    this.canvas.className = 'frog3d';
    this.renderer = new THREE.WebGLRenderer({ canvas: this.canvas, antialias: true, alpha: true, preserveDrawingBuffer: false });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.setClearColor(0x000000, 0);
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
    this.camera.position.set(0, 2.4, 10);
    this.camera.lookAt(0, 1.3, 0);
    this.scene.add(new THREE.HemisphereLight(0xffffff, 0x88aa77, 1.4));
    const d = new THREE.DirectionalLight(0xffffff, 1.6); d.position.set(3, 6, 6); this.scene.add(d);
    this.grad = toonGradient();
    this.build();
    this.yaw = 0; this.pitch = 0; this.vyaw = 0; this.dragging = false; this.lastTouch = 0;
    this.x = 0; this.hopT = -1; this.hopFrom = 0; this.hopEnd = 0; this.hopDur = 0.55; this.hopH = 0.9;
    this.spin = 0; this.mood = 'idle'; this.wander = true; this.range = 1.6;
    this.talkUntil = 0; this.blinkAt = 2; this.nextHop = 2.5; this.queue = [];
    this.last = performance.now();
    this.bindPointer();
    this.running = false;
    this.onTap = null;
  }

  // Chất liệu bóng như đồ chơi nhựa (giống icon app)
  mat(color, opt = {}) { return new THREE.MeshPhongMaterial({ color, specular: 0x3a3a3a, shininess: 70, emissive: new THREE.Color(color).multiplyScalar(0.12), ...opt }); }

  part(geo, color, pos, scale, parent, outline = false) {
    const m = new THREE.Mesh(geo, this.mat(color));
    m.position.set(...pos); if (scale) m.scale.set(...scale);
    parent.add(m);
    if (outline) {
      const o = new THREE.Mesh(geo, this.outlineMat);
      o.scale.setScalar(1.06); m.add(o);
    }
    return m;
  }

  build() {
    this.outlineMat = new THREE.MeshBasicMaterial({ color: 0x3f8a0e, side: THREE.BackSide });
    const S = (r = 1, w = 40, h = 30) => new THREE.SphereGeometry(r, w, h);
    const G = 0x7fd226, D = 0x6cc01c, B = 0xf4f760;
    this.root = new THREE.Group(); this.scene.add(this.root);
    // bóng
    const sh = new THREE.Mesh(new THREE.CircleGeometry(1.35, 40), new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.14 }));
    sh.rotation.x = -Math.PI / 2; sh.position.y = 0.01; this.scene.add(sh); this.shadow = sh;
    this.hop = new THREE.Group(); this.root.add(this.hop);      // nhảy (dịch y)
    this.squash = new THREE.Group(); this.hop.add(this.squash); // co giãn
    this.turn = new THREE.Group(); this.squash.add(this.turn);  // quay người
    const t = this.turn;
    // chân sau: đùi tròn to hai bên, bàn chân dài
    this.backL = new THREE.Group(); this.backL.position.set(-0.9, 0.42, -0.1); t.add(this.backL);
    this.backR = new THREE.Group(); this.backR.position.set(0.9, 0.42, -0.1); t.add(this.backR);
    for (const [g, s] of [[this.backL, -1], [this.backR, 1]]) {
      this.part(S(0.55), D, [0, 0, 0], [1.0, 0.72, 1.2], g);
      this.part(S(0.3), D, [s * 0.22, -0.34, 0.42], [1.5, 0.32, 1.1], g);
      for (let i = -1; i <= 1; i++) this.part(S(0.12), D, [s * 0.32 + i * 0.16, -0.38, 0.72 + Math.abs(i) * -0.05], [1, 0.55, 1.2], g);
    }
    // thân và bụng vàng
    this.body = this.part(S(0.9), G, [0, 0.9, 0], [0.92, 1.0, 0.82], t);
    this.part(S(0.62), B, [0, 0.72, 0.42], [0.78, 0.95, 0.55], t);
    // tay trước dài, thẳng xuống đất, ba ngón xòe
    // mỗi tay là một nhóm xoay quanh vai để vẫy tay
    this.arms = [];
    for (const s of [-1, 1]) {
      const g = new THREE.Group(); g.position.set(s * 0.5, 1.08, 0.55); t.add(g); g.userData.s = s;
      const arm = this.part(new THREE.CapsuleGeometry(0.15, 0.78, 10, 20), D, [0, -0.5, 0], null, g);
      arm.rotation.z = s * 0.06; arm.rotation.x = 0.08;
      for (let i = -1; i <= 1; i++) this.part(S(0.11), D, [s * 0.02 + i * 0.15, -1.03, 0.17 + (i === 0 ? 0.08 : 0)], [1, 0.5, 1.4], g);
      this.arms.push(g);
    }
    // đầu: rộng, dẹt, hai bướu mắt to
    this.head = new THREE.Group(); this.head.position.set(0, 1.72, 0.12); t.add(this.head);
    const h = this.head;
    this.part(S(1), G, [0, 0, 0], [1.42, 0.78, 1.0], h);
    this.eyes = [];
    for (const s of [-1, 1]) {
      this.part(S(0.5), G, [s * 0.66, 0.6, 0.12], null, h);
      const white = this.part(S(0.4), 0xffffff, [s * 0.66, 0.62, 0.32], null, h);
      white.material.shininess = 120; white.material.specular.setHex(0x777777);
      const pupil = new THREE.Mesh(S(0.3), new THREE.MeshPhongMaterial({ color: 0x2a1618, specular: 0xffffff, shininess: 140 }));
      pupil.position.set(0, -0.02, 0.16); white.add(pupil);
      const hl = new THREE.Mesh(S(0.07), new THREE.MeshBasicMaterial({ color: 0xffffff }));
      hl.position.set(0.1, 0.11, 0.25); pupil.add(hl);
      const hl2 = new THREE.Mesh(S(0.03), new THREE.MeshBasicMaterial({ color: 0xffffff }));
      hl2.position.set(-0.11, -0.1, 0.25); pupil.add(hl2);
      this.eyes.push(white);
      const nos = new THREE.Mesh(S(0.04), new THREE.MeshBasicMaterial({ color: 0x3f8a0e }));
      nos.position.set(s * 0.14, 0.2, 0.98); nos.scale.set(1.3, 0.8, 0.6); h.add(nos);
    }
    // miệng: nụ cười dài, mảnh + miệng mở khi nói
    const smile = new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.042, 8, 48, Math.PI * 0.8), new THREE.MeshBasicMaterial({ color: 0x2f6e08 }));
    smile.rotation.z = Math.PI + Math.PI * 0.1; smile.scale.set(1.15, 0.32, 1); smile.position.set(0, 0.1, 0.9); smile.rotation.x = -0.35; h.add(smile); this.smile = smile;
    // miệng mở hình chữ D ôm theo nụ cười, có lưỡi hồng; độ mở cập nhật mỗi khung hình
    const N = 24;
    this.mouthGeo = new THREE.BufferGeometry();
    this.mouthGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array((N + 1) * 2 * 3), 3));
    const idx = []; for (let i = 0; i < N; i++) { const a = i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
    this.mouthGeo.setIndex(idx);
    const mouth = new THREE.Mesh(this.mouthGeo, new THREE.MeshBasicMaterial({ color: 0x8e1a1a, side: THREE.DoubleSide }));
    h.add(mouth); this.mouth = mouth; this.mouthOpen = 0.02;
    const tongue = new THREE.Mesh(new THREE.CircleGeometry(1, 24), new THREE.MeshBasicMaterial({ color: 0xff7f9a, side: THREE.DoubleSide }));
    h.add(tongue); this.tongue = tongue;
    this.setMouth(0.02);
    for (const s of [-1, 1]) {
      const ck = new THREE.Mesh(S(0.17), new THREE.MeshBasicMaterial({ color: 0xff8fa3, transparent: true, opacity: 0.55 }));
      ck.position.set(s * 0.92, 0.0, 0.62); ck.scale.set(1.2, 0.6, 0.4); ck.lookAt(s * 3, 0, 3); h.add(ck);
    }
  }

  setMouth(d) {
    // d: độ sâu miệng (0 = khép, ~0.34 = há to)
    const N = 24, w = 0.44, pos = this.mouthGeo.attributes.position.array;
    const zOf = (x, y) => Math.sqrt(Math.max(0, 1 - (x / 1.42) ** 2 - (y / 0.78) ** 2)) + 0.015;
    for (let i = 0; i <= N; i++) {
      const x = -w + (2 * w * i) / N, k = Math.sqrt(Math.max(0, 1 - (x / w) ** 2));
      const top = 0.1 - 0.198 * Math.sqrt(Math.max(0, 1 - (x / 0.713) ** 2)) + 0.01;
      const bot = top - d * k;
      pos.set([x, top, zOf(x, top) + 0.004, x, bot, zOf(x, bot) + 0.004], i * 6);
    }
    this.mouthGeo.attributes.position.needsUpdate = true;
    this.mouthGeo.computeBoundingSphere();
    const ty = -0.09 - d * 0.62;
    this.tongue.visible = d > 0.12;
    this.tongue.scale.set(0.2, Math.min(0.1, d * 0.3), 1);
    this.tongue.position.set(0, ty, zOf(0, ty) + 0.008);
  }
  bindPointer() {
    const c = this.canvas;
    let sx = 0, sy = 0, lx = 0, moved = 0, t0 = 0;
    c.addEventListener('pointerdown', (e) => {
      this.dragging = true; sx = lx = e.clientX; sy = e.clientY; moved = 0; t0 = performance.now();
      c.setPointerCapture && c.setPointerCapture(e.pointerId); this.vyaw = 0;
    });
    c.addEventListener('pointermove', (e) => {
      if (!this.dragging) return;
      const dx = e.clientX - lx; lx = e.clientX;
      moved += Math.abs(dx) + Math.abs(e.clientY - sy) * 0.1;
      this.yaw += dx * 0.012; this.vyaw = dx * 0.012;
      this.pitch = Math.max(-0.35, Math.min(0.45, (e.clientY - sy) * 0.004));
      this.lastTouch = performance.now();
    });
    const up = () => {
      if (!this.dragging) return;
      this.dragging = false; this.lastTouch = performance.now();
      if (moved < 12 && performance.now() - t0 < 500) { this.happy(); this.onTap && this.onTap(); }
    };
    c.addEventListener('pointerup', up); c.addEventListener('pointercancel', up);
  }

  mount(el) {
    if (this.canvas.parentNode !== el) el.appendChild(this.canvas);
    this.resize();
    if (!this.running) { this.running = true; this.last = performance.now(); this.loop(); }
  }
  resize() {
    const p = this.canvas.parentNode; if (!p) return;
    const w = p.clientWidth || 300, h = p.clientHeight || 300;
    this.renderer.setSize(w, h, false);
    this.canvas.style.width = w + 'px'; this.canvas.style.height = h + 'px';
    this.camera.aspect = w / h;
    // giữ ếch vừa khung: khung hẹp thì lùi camera
    if (this.view === 'home') {
      // trang chính: ếch đứng giữa khung, cao khoảng 40% khung, các nút xếp xung quanh
      const hv = Math.max(2.75 / 0.36, 3.1 / (0.58 * this.camera.aspect));
      const dist = hv / 2 / Math.tan((this.camera.fov / 2) * Math.PI / 180);
      const ty = 1.35 + 0.075 * hv;
      this.camera.position.set(0, ty + 0.5, dist); this.camera.lookAt(0, ty, 0);
    } else {
      const dist = Math.max(9.8, 11 / Math.min(1, this.camera.aspect * 1.05)) * (this.zoom || 1);
      this.camera.position.set(0, 2.9, dist); this.camera.lookAt(0, 2.0, 0);
    }
    this.range = Math.max(0.6, Math.min(2.4, this.camera.aspect * 1.4));
    this.camera.updateProjectionMatrix();
  }
  stop() { this.running = false; }

  hopTo(x) { if (this.hopT >= 0) return; this.hopFrom = this.x; this.hopEnd = x; this.hopT = 0; this.hopDur = 0.6; this.hopH = 0.9; this.spin = 0; }
  happy() { this.hopFrom = this.x; this.hopEnd = this.x; this.hopT = 0; this.hopDur = 0.9; this.hopH = this.view === 'home' ? 0.9 : 1.8; this.spin = Math.PI * 2; this.mood = 'happy'; this.moodUntil = performance.now() + 1600; }
  bounce() { if (this.hopT >= 0) return; this.hopFrom = this.hopEnd = this.x; this.hopT = 0; this.hopDur = 0.5; this.hopH = 0.45; this.spin = 0; }
  wave(sec = 1.8, both = false) { this.waveUntil = performance.now() + sec * 1000; this.waveBoth = both; }
  sad() { this.mood = 'sad'; this.moodUntil = performance.now() + 1200; }
  talk(sec) { this.talkUntil = performance.now() + sec * 1000; }

  loop() {
    if (!this.running) return;
    requestAnimationFrame(() => this.loop());
    if (!this.canvas.isConnected) return;
    const now = performance.now(), tt = now / 1000;
    const dt = Math.min(0.05, (now - this.last) / 1000); this.last = now;
    // xoay: quán tính, sau 3,5 s không chạm thì quay mặt về phía bé
    if (!this.dragging) {
      this.yaw += this.vyaw; this.vyaw *= 0.93;
      if (now - this.lastTouch > 3500) {
        const target = Math.round(this.yaw / (Math.PI * 2)) * Math.PI * 2;
        this.yaw += (target - this.yaw) * 0.04;
      }
      this.pitch *= 0.9;
    }
    this.root.rotation.y = this.yaw; this.root.rotation.x = this.pitch;
    // tự nhảy qua lại
    if (this.wander && this.hopT < 0 && !this.dragging) {
      this.nextHop -= dt;
      if (this.nextHop <= 0) {
        const nx = Math.abs(this.x) > 0.2 ? (this.x > 0 ? -this.range : this.range) * (0.4 + Math.random() * 0.6) : (Math.random() < 0.5 ? -1 : 1) * this.range * 0.8;
        this.hopTo(Math.max(-this.range, Math.min(this.range, nx)));
        this.nextHop = 2 + Math.random() * 2.5;
      }
    }
    // vui vẻ ở trang chính: nhún nhảy, vẫy tay, xoay vòng, lắc lư
    if (this.cheer && this.hopT < 0 && !this.dragging && now > (this.talkUntil || 0)) {
      this.nextAct = (this.nextAct ?? 1.5) - dt;
      if (this.nextAct <= 0) {
        const r = Math.random();
        if (r < 0.35) { this.bounce(); setTimeout(() => this.cheer && this.bounce(), 560); }
        else if (r < 0.65) this.wave(1.8, false);
        else if (r < 0.82) this.wave(1.4, true);
        else this.happy();
        this.nextAct = 2.2 + Math.random() * 2;
      }
    }
    const waving = now < (this.waveUntil || 0);
    for (const a of this.arms) {
      const s = a.userData.s;
      const up = waving && (this.waveBoth || s > 0);
      const target = up ? s * (2.4 + 0.35 * Math.sin(tt * 11 + (s > 0 ? 0 : 1.5))) : (this.cheer ? s * 0.12 * (1 + Math.sin(tt * 2.2)) : 0);
      a.rotation.z += (target - a.rotation.z) * 0.25;
    }
    let y = 0, sq = 1, legs = 0, face = 0;
    if (this.hopT >= 0) {
      this.hopT += dt;
      const p = Math.min(1, this.hopT / this.hopDur);
      const pre = 0.18; // thời gian nhún
      if (p < pre) { sq = 1 - 0.18 * Math.sin((p / pre) * Math.PI / 2); }
      else {
        const q = (p - pre) / (1 - pre);
        y = Math.sin(q * Math.PI) * this.hopH;
        sq = 1 + 0.14 * Math.sin(q * Math.PI);
        legs = Math.sin(q * Math.PI);
        this.x = this.hopFrom + (this.hopEnd - this.hopFrom) * (q < 0.5 ? 2 * q * q : 1 - Math.pow(-2 * q + 2, 2) / 2);
        if (this.spin) this.turn.rotation.y = this.spin * q;
      }
      face = Math.sign(this.hopEnd - this.hopFrom) * 0.9 * Math.sin(p * Math.PI);
      if (p >= 1) { this.hopT = -1; this.turn.rotation.y = 0; this.spin = 0; }
    }
    if (!this.spin) this.turn.rotation.y = face;
    this.hop.position.set(this.x, y, 0);
    const breath = 1 + Math.sin(tt * 2.2) * 0.02;
    this.squash.scale.set(1 / Math.sqrt(sq), sq * breath, 1 / Math.sqrt(sq));
    this.backL.rotation.x = this.backR.rotation.x = -legs * 0.9;
    this.shadow.position.x = this.x * Math.cos(this.yaw);
    this.shadow.scale.setScalar(1 - Math.min(0.5, y * 0.25));
    // chớp mắt
    this.blinkAt -= dt;
    let eyeY = 1;
    if (this.mood === 'happy' && now < this.moodUntil) eyeY = 0.25;
    else if (this.blinkAt < 0.12) eyeY = Math.abs(this.blinkAt - 0.06) / 0.06 * 0.9 + 0.1;
    if (this.blinkAt < 0) this.blinkAt = 2.5 + Math.random() * 3;
    for (const e of this.eyes) e.scale.y = eyeY;
    // miệng nói
    const talking = now < this.talkUntil;
    const open = talking ? 0.35 + 0.65 * Math.abs(Math.sin(tt * 14)) : (this.mood === 'happy' && now < this.moodUntil ? 0.8 : (this.cheer ? 0.55 + 0.1 * Math.sin(tt * 2.2) : 0.05));
    this.mouthOpen += (open * 0.36 - this.mouthOpen) * 0.4;
    this.setMouth(Math.max(0.015, this.mouthOpen));
    this.head.rotation.z = talking ? Math.sin(tt * 6) * 0.06 : (this.mood === 'sad' && now < this.moodUntil ? 0.18 : (this.cheer ? Math.sin(tt * 2.2) * 0.045 : 0));
    this.squash.rotation.z = this.cheer && this.hopT < 0 ? Math.sin(tt * 2.2) * 0.05 : 0;
    this.renderer.render(this.scene, this.camera);
  }
}
