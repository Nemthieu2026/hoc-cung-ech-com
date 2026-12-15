// Ếch 2D dự phòng khi máy không tạo được WebGL (cùng cách dùng như Frog3D)
import { frog2d } from './art.js';

export class Frog2D {
  constructor() {
    this.el = document.createElement('div');
    this.el.className = 'frog3d frog2d';
    this.pose = 'stand'; this.x = 0; this.wander = true; this.view = ''; this.cheer = false; this.onTap = null;
    this.draw();
    let t0 = 0;
    this.el.addEventListener('pointerdown', () => { t0 = performance.now(); });
    this.el.addEventListener('pointerup', () => { if (performance.now() - t0 < 500) { this.happy(); this.onTap && this.onTap(); } });
    setInterval(() => { if (this.wander && this.el.isConnected && !this.busy) this.anim('a2-hop', 700); }, 4000);
  }
  draw() {
    this.el.innerHTML = `<svg viewBox="0 0 200 200" width="100%" height="100%" preserveAspectRatio="xMidYMid meet"><g class="f2">${frog2d(100, 190, 0.5, this.pose)}</g></svg>`;
    this.fit();
  }
  fit() {
    const svg = this.el.firstChild, g = svg && svg.firstChild;
    if (!g || !this.el.isConnected) return;
    if (!this.box) { try { const b = g.getBBox(); if (b.width) this.box = `${b.x - 12} ${b.y - 40} ${b.width + 24} ${b.height + 48}`; } catch (e) { } }
    if (this.box) svg.setAttribute('viewBox', this.box);
    svg.style.height = this.view === 'home' ? '46%' : '92%';
  }
  setPose(p) { if (p !== this.pose) { this.pose = p; this.draw(); } }
  anim(cls, ms) {
    const g = this.el; g.classList.remove('a2-hop', 'a2-happy', 'a2-sad', 'a2-wave');
    void g.offsetWidth; g.classList.add(cls); this.busy = true;
    clearTimeout(this.tAnim); this.tAnim = setTimeout(() => { g.classList.remove(cls); this.busy = false; this.setPose('stand'); }, ms);
  }
  mount(el) { if (this.el.parentNode !== el) el.appendChild(this.el); this.resize(); }
  resize() { const p = this.el.parentNode; if (!p) return; this.el.style.width = (p.clientWidth || 300) + 'px'; this.el.style.height = (p.clientHeight || 300) + 'px'; this.fit(); }
  stop() { }
  hopTo() { this.anim('a2-hop', 700); }
  bounce() { this.anim('a2-hop', 600); }
  happy() { this.setPose('happy'); this.anim('a2-happy', 1500); }
  sad() { this.anim('a2-sad', 1200); }
  wave(sec = 1.8) { this.anim('a2-wave', sec * 1000); }
  talk(sec) { this.el.classList.add('a2-talk'); clearTimeout(this.tTalk); this.tTalk = setTimeout(() => this.el.classList.remove('a2-talk'), sec * 1000); }
}
