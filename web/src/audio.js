// Âm thanh: giọng đọc tiếng Anh dựng sẵn (ogg), giọng tiếng Việt của máy (Android TTS),
// nhạc bài hát và hiệu ứng tổng hợp bằng WebAudio (không cần file nhạc).
import MANIFEST from './audio-manifest.json';
// bản ghi âm người thật đọc (Wikimedia Commons), dùng chung cho cả hai lựa chọn giọng
import REAL from './real-manifest.json';

let ctx = null;
const cache = new Map();
let current = null;
const native = () => window.EchApp;

// iPhone: phát cả khi gạt nút im lặng, và mở khoá âm thanh ở lần chạm đầu
try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) { }
const unlock = () => { try { const c = ac(); if (c.state !== 'running') c.resume(); const b = c.createBuffer(1, 1, 22050), s = c.createBufferSource(); s.buffer = b; s.connect(c.destination); s.start(0); } catch (e) { } };
['touchend', 'click'].forEach((ev) => window.addEventListener(ev, unlock, { capture: true, passive: true }));
export function ac() {
  if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}
export const settings = { voice: 'g', praiseLang: 'vi', rate: 0.7 };
// giọng người lớn tự ghi âm thay cho từ có sẵn: text -> dataURL
export const overrides = new Map();
// mỗi mức tốc độ có bộ giọng dựng sẵn riêng: s = rất chậm, '' = chậm, f = bình thường
export const speedKey = (r = settings.rate) => (r <= 0.6 ? 's' : r <= 0.75 ? '' : 'f');

async function load(url) {
  if (cache.has(url)) return cache.get(url);
  const p = fetch(url).then((r) => { if (!r.ok) throw new Error(url); return r.arrayBuffer(); }).then((b) => ac().decodeAudioData(b));
  cache.set(url, p);
  p.catch(() => cache.delete(url));
  return p;
}
export function hasClip(text) { return !!(MANIFEST[text] || REAL[text]); }
export const isReal = (text) => !!REAL[text];
// bản web cho iPhone dùng m4a (Safari không chắc phát được ogg); APK Android dùng ogg
const EXT = window.__AUDIO_EXT || 'ogg';
export function clipUrl(text, voice = settings.voice) { if (REAL[text]) return `audio/real${speedKey()}/${REAL[text]}.${EXT}`; return MANIFEST[text] ? `audio/${voice}${speedKey()}/${MANIFEST[text]}.${EXT}` : null; }
export function preload(texts) { for (const t of texts) { const u = clipUrl(t); if (u) load(u).catch(() => {}); } }

export function stopAll() {
  if (current) { try { current.stop(); } catch (e) { } current = null; }
  if (native()) try { native().stopSpeak(); } catch (e) { }
  if (window.speechSynthesis) speechSynthesis.cancel();
}

// Phát một buffer; trả về Promise kết thúc, kèm thời lượng
async function playBuffer(buf, onStart) {
  const c = ac();
  stopAll();
  const src = c.createBufferSource(); src.buffer = buf;
  const g = c.createGain(); g.gain.value = 1; src.connect(g).connect(c.destination);
  current = src;
  onStart && onStart(buf.duration);
  return new Promise((res) => { src.onended = () => { if (current === src) current = null; res(); }; src.start(); });
}

// Đọc câu tiếng Anh. userAudio: dataURL ghi âm của người lớn (nếu có)
export async function say(text, onStart, userAudio) {
  try {
    if (!userAudio && overrides.has(text)) userAudio = overrides.get(text);
    if (userAudio) {
      const buf = await ac().decodeAudioData(await (await fetch(userAudio)).arrayBuffer());
      return playBuffer(buf, onStart);
    }
    const u = clipUrl(text);
    if (u) {
      return playBuffer(await load(u), onStart);
    }
    return speakNative(text, 'en-US', onStart);
  } catch (e) { console.warn(e); }
}

// ===== Giọng máy của điện thoại (dùng cho tiếng Việt và từ người lớn tự thêm) =====
let ttsCb = {}, ttsN = 0;
window.__ttsDone = (id) => { const f = ttsCb[id]; delete ttsCb[id]; f && f(); };
export function nativeTtsState(lang) {
  const n = native();
  if (n && n.ttsState) { try { return n.ttsState(lang); } catch (e) { return 'none'; } }
  if (window.speechSynthesis) {
    const vs = speechSynthesis.getVoices();
    return vs.some((v) => v.lang && v.lang.toLowerCase().startsWith(lang.slice(0, 2))) ? 'ready' : (vs.length ? 'none' : 'init');
  }
  return 'none';
}
// opts.warm: đọc chậm, giọng trầm hơn một chút cho ấm và êm (tiêu đề truyện)
export function speakNative(text, lang, onStart, opts = {}) {
  return new Promise((res) => {
    const n = native();
    const est = Math.max(1, text.length / 12 * 0.7 / (settings.rate || 0.7));
    stopAll();
    if (n && n.speak) {
      const id = 't' + (++ttsN);
      ttsCb[id] = res;
      onStart && onStart(est);
      n.speak(text, lang, (opts.warm ? 0.95 : lang.startsWith('vi') ? 1.15 : 1.05) * (settings.rate || 0.7), opts.warm ? 0.95 : 1.2, id);
      setTimeout(() => { if (ttsCb[id]) { delete ttsCb[id]; res(); } }, est * 1000 + 4000);
      return;
    }
    if (window.speechSynthesis) {
      const u = new SpeechSynthesisUtterance(text); u.lang = lang; u.rate = (opts.warm ? 0.95 : 1.15) * (settings.rate || 0.7); u.pitch = opts.warm ? 0.95 : 1.2;
      const v = speechSynthesis.getVoices().find((x) => x.lang && x.lang.toLowerCase().startsWith(lang.slice(0, 2).toLowerCase()));
      if (v) u.voice = v;
      u.onend = u.onerror = () => res();
      onStart && onStart(est);
      speechSynthesis.speak(u);
      setTimeout(res, est * 1000 + 4000);
      return;
    }
    res();
  });
}

// Câu tiếng Việt (khen, nhắc giờ). Nếu máy không có giọng Việt thì đọc câu tiếng Anh thay.
export function sayVi(text, fallbackEn, onStart, opts) {
  const st = nativeTtsState('vi-VN');
  if (st === 'ready') return speakNative(text, 'vi-VN', onStart, opts);
  if (fallbackEn) return say(fallbackEn, onStart);
  return Promise.resolve();
}

// ===== Hiệu ứng =====
function tone(f, t0, d, type = 'sine', vol = 0.2, dest) {
  const c = ac();
  const o = c.createOscillator(), g = c.createGain();
  o.type = type; o.frequency.setValueAtTime(f, t0);
  g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(vol, t0 + 0.015);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + d);
  o.connect(g).connect(dest || c.destination); o.start(t0); o.stop(t0 + d + 0.05);
}
export function sfx(kind) {
  try {
    const c = ac(), t = c.currentTime + 0.01;
    if (kind === 'ok') [784, 988, 1175, 1568].forEach((f, i) => tone(f, t + i * 0.08, 0.3, 'triangle', 0.18));
    else if (kind === 'no') { tone(330, t, 0.18, 'square', 0.06); tone(262, t + 0.16, 0.28, 'square', 0.06); }
    else if (kind === 'tap') tone(880, t, 0.08, 'sine', 0.12);
    else if (kind === 'boing') { const o = c.createOscillator(), g = c.createGain(); o.type = 'sine'; o.frequency.setValueAtTime(220, t); o.frequency.exponentialRampToValueAtTime(660, t + 0.18); g.gain.setValueAtTime(0.15, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.3); o.connect(g).connect(c.destination); o.start(t); o.stop(t + 0.32); }
    else if (kind === 'win') [523, 659, 784, 1047, 784, 1047].forEach((f, i) => tone(f, t + i * 0.12, 0.35, 'triangle', 0.2));
    else if (kind === 'page') { tone(600, t, 0.08, 'sine', 0.08); tone(900, t + 0.06, 0.1, 'sine', 0.08); }
  } catch (e) { }
}

// ===== Nhạc bài hát: hộp nhạc + bè trầm + nhịp nhẹ =====
const NOTE = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
export function freq(n) {
  const m = /^([A-G])(#?)(\d)$/.exec(n); if (!m) return 440;
  const midi = 12 * (+m[3] + 1) + NOTE[m[1]] + (m[2] ? 1 : 0);
  return 440 * Math.pow(2, (midi - 69) / 12);
}
// Trả về danh sách {syl, line, idx, t, d, f} cho cả bài
export function scoreOf(song) {
  const beat = 60 / song.bpm; const ev = []; let t = 0;
  song.lines.forEach(([ly, notes], li) => {
    const syl = ly.replace(/[,.?!"]/g, '').split(/[\s-]+/).filter(Boolean);
    let si = -1;
    for (const tok of notes.split(' ')) {
      const cont = tok.startsWith('~');
      const [n, d] = tok.replace('~', '').split(':');
      const dur = (d ? +d : 1) * beat;
      if (!cont) si++;
      ev.push({ line: li, idx: si, cont, t, d: dur, f: freq(n) });
      t += dur;
    }
    t += beat; // nghỉ giữa các dòng
  });
  return { ev, total: t };
}
// Giọng hát bố mẹ đã ghi (dataURL) -> AudioBuffer
export async function decodeVocal(dataUrl) {
  return ac().decodeAudioData(await (await fetch(dataUrl)).arrayBuffer());
}
// opts.volume: độ to của nhạc app; opts.vocal: AudioBuffer giọng hát bố mẹ.
// Bản ghi bắt đầu đúng lúc gọi playSong khi thu, nên phát nó sớm hơn nốt đầu LEAD giây.
export const SONG_LEAD = 0.3;
export function playSong(song, onEvent, opts = {}) {
  const c = ac(); stopAll();
  const { ev, total } = scoreOf(song);
  const t0 = c.currentTime + SONG_LEAD;
  const master = c.createGain(); master.gain.value = 0.9 * (opts.volume ?? 1); master.connect(c.destination);
  const nodes = [];
  let vocal = null;
  if (opts.vocal) {
    vocal = c.createBufferSource(); vocal.buffer = opts.vocal;
    const vg = c.createGain(); vg.gain.value = 1.4; vocal.connect(vg).connect(c.destination);
    vocal.start(t0 - SONG_LEAD); nodes.push(vocal);
  }
  for (const e of ev) {
    // giai điệu: hộp nhạc (sine + bội âm)
    const o = c.createOscillator(), o2 = c.createOscillator(), g = c.createGain();
    o.type = 'triangle'; o2.type = 'sine'; o.frequency.value = e.f; o2.frequency.value = e.f * 2;
    const st = t0 + e.t;
    g.gain.setValueAtTime(0.0001, st); g.gain.exponentialRampToValueAtTime(0.22, st + 0.02);
    g.gain.exponentialRampToValueAtTime(0.06, st + Math.min(e.d, 0.4)); g.gain.exponentialRampToValueAtTime(0.0001, st + e.d + 0.25);
    const g2 = c.createGain(); g2.gain.value = 0.25;
    o.connect(g); o2.connect(g2).connect(g); g.connect(master);
    o.start(st); o2.start(st); o.stop(st + e.d + 0.3); o2.stop(st + e.d + 0.3);
    nodes.push(o, o2);
  }
  // bè trầm theo phách: nốt gốc của câu (đơn giản)
  const beat = 60 / song.bpm;
  for (let t = 0; t < total; t += beat * 2) {
    const e = ev.reduce((a, b) => (b.t <= t ? b : a), ev[0]);
    const root = e.f / 4;
    const o = c.createOscillator(), g = c.createGain(); o.type = 'sine'; o.frequency.value = root;
    const st = t0 + t; g.gain.setValueAtTime(0.0001, st); g.gain.exponentialRampToValueAtTime(0.16, st + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, st + beat * 1.8);
    o.connect(g).connect(master); o.start(st); o.stop(st + beat * 2); nodes.push(o);
    // tiếng gõ nhẹ
    const n = c.createOscillator(), ng = c.createGain(); n.type = 'square'; n.frequency.value = 1800;
    ng.gain.setValueAtTime(0.03, st); ng.gain.exponentialRampToValueAtTime(0.0001, st + 0.04);
    n.connect(ng).connect(master); n.start(st); n.stop(st + 0.05); nodes.push(n);
  }
  let raf, stopped = false;
  const tick = () => {
    if (stopped) return;
    const now = c.currentTime - t0;
    const cur = ev.filter((e) => e.t <= now).pop();
    onEvent && onEvent(cur, now / total);
    const end = vocal ? Math.max(total, vocal.buffer.duration - SONG_LEAD) : total;
    if (now < end) raf = requestAnimationFrame(tick); else { stopped = true; onEvent && onEvent(null, 1); }
  };
  raf = requestAnimationFrame(tick);
  const stop = () => { stopped = true; cancelAnimationFrame(raf); nodes.forEach((n) => { try { n.stop(); } catch (e) { } }); master.disconnect(); };
  current = { stop };
  return { stop, total };
}
