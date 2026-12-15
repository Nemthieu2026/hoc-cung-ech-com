// Học cùng ếch cốm — app học tiếng Anh cho bé 3–5 tuổi
import { TOPICS, SONGS, STORIES, COLORS, SHAPES, PRAISE_EN, PRAISE_VI, RETRY_EN, RETRY_VI, LINES, LINES_VI, questionFor } from './content.js';
import CREDITS from './real-credits.json';
import { pic, noto, kidSvg, BODY_SPOTS, sceneSvg, storyCover, shapeSvg, logoSvg, letterTile, songScene, songKid } from './art.js';
import { Frog3D } from './frog3d.js';
import { Frog2D } from './frog2d.js';
import * as A from './audio.js';
import * as DB from './store.js';

const VERSION = '1.5.3';
const $ = (s, el = document) => el.querySelector(s);
const app = $('#app');
const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = (a) => a[Math.floor(Math.random() * a.length)];
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

// ===== Cài đặt =====
const DEF = { voice: 'g', speed: 0.55, praise: 'vi', choices: 3, showVi: true, minutes: 20, rest: 30, autoPage: true };
const S = Object.assign({}, DEF, JSON.parse(localStorage.getItem('hce-settings') || '{}'));
function saveS() { localStorage.setItem('hce-settings', JSON.stringify(S)); A.settings.voice = S.voice; A.settings.rate = S.speed; }
A.settings.voice = S.voice; A.settings.rate = S.speed;
// biểu tượng: noto:snail noto:turtle noto:rabbit-face
// ba mức tốc độ đọc: ốc sên = rất chậm, rùa = chậm, thỏ = bình thường
// bản 1.3.1 lưu tốc độ 0.7/0.85/1 cho ốc sên/rùa/thỏ: đổi sang thang mới
if (!S.sv) { const old = localStorage.getItem('hce-settings'); if (old && JSON.parse(old).speed !== undefined) S.speed = { 0.7: 0.55, 0.85: 0.7, 1: 0.85 }[S.speed] || 0.7; S.sv = 2; localStorage.setItem('hce-settings', JSON.stringify(S)); }
A.settings.rate = S.speed;
const SPEEDS = [[0.55, 'snail', 'Rất chậm'], [0.7, 'turtle', 'Chậm'], [0.85, 'rabbit-face', 'Bình thường']];
const speedOf = () => SPEEDS.find((x) => x[0] === S.speed) || SPEEDS[1];
const stars = JSON.parse(localStorage.getItem('hce-stars') || '{}');
function addStar(topic, n) { stars[topic] = (stars[topic] || 0) + n; localStorage.setItem('hce-stars', JSON.stringify(stars)); }

let userWords = [];
async function loadUserWords() { try { userWords = await DB.all(); } catch (e) { userWords = []; } }
async function loadVoices() { try { A.overrides.clear(); for (const v of await DB.allVoices()) A.overrides.set(v.text, v.audio); } catch (e) { } }
loadVoices();
function topicWords(t) {
  const extra = userWords.filter((u) => u.topic === t.id).map((u) => ({ en: u.en, vi: u.vi, img: 'user:' + u.img, audio: u.audio, user: true, id: u.id }));
  return [...t.words, ...extra];
}
function allTopics() {
  const mine = userWords.filter((u) => u.topic === 'mine');
  const list = TOPICS.slice();
  if (mine.length) list.push({ id: 'mine', en: 'My Words', vi: 'Từ của bé', icon: 'noto:star', color: '#80cbc4', words: [] });
  return list;
}

// ===== Ếch & lời nói =====
let frog;
try { frog = new Frog3D(); } catch (e) { frog = new Frog2D(); }
frog.onTap = () => { A.sfx('boing'); talk(pick([LINES.tap, LINES.hop, LINES.hi])); };
let bubbleEl = null;
function bubble(en, vi) {
  if (!bubbleEl) return;
  bubbleEl.innerHTML = `<b>${esc(en || '')}</b>${vi && S.showVi ? `<small>${esc(vi)}</small>` : ''}`;
  bubbleEl.classList.toggle('show', !!en);
}
async function talk(text, vi, userAudio) {
  bubble(text, vi);
  // "A. Ant.": đọc tên chữ rồi đọc từ bằng bản ghi giọng người thật (nếu có)
  const m = !userAudio && !A.overrides.has(text) && /^([A-Z])\. (.+)\.$/.exec(text || '');
  if (m && A.isReal(m[2].toLowerCase())) {
    await A.say(m[1] + '.', (d) => frog.talk(d)); await wait(250);
    return A.say(m[2].toLowerCase(), (d) => frog.talk(d));
  }
  await A.say(text, (d) => frog.talk(d), userAudio);
}
async function talkVi(vi, en) {
  bubble(vi);
  if (S.praise === 'en' && en) return A.say(en, (d) => frog.talk(d));
  await A.sayVi(vi, en, (d) => frog.talk(d));
}
function praise() {
  frog.happy(); A.sfx('ok'); confetti();
  if (S.praise === 'en') { const p = pick(PRAISE_EN); bubble(p); return A.say(p, (d) => frog.talk(d)); }
  const v = pick(PRAISE_VI); return talkVi(v, pick(PRAISE_EN));
}
function retry() {
  frog.sad(); A.sfx('no');
  if (S.praise === 'en') { const p = pick(RETRY_EN); bubble(p); return A.say(p, (d) => frog.talk(d)); }
  return talkVi(pick(RETRY_VI), pick(RETRY_EN));
}
function confetti() {
  const box = document.createElement('div'); box.className = 'confetti';
  const em = ['⭐', '🎉', '💚', '✨', '🌟', '🎈'];
  for (let i = 0; i < 22; i++) {
    const s = document.createElement('span'); s.textContent = pick(em);
    s.style.left = Math.random() * 100 + '%'; s.style.animationDelay = Math.random() * 0.4 + 's'; s.style.fontSize = 20 + Math.random() * 22 + 'px';
    box.appendChild(s);
  }
  document.body.appendChild(box); setTimeout(() => box.remove(), 2200);
}

// ===== Điều hướng =====
const stack = [];
let cleanup = null;
function show(name, arg, push = true) {
  A.stopAll();
  if (cleanup) { cleanup(); cleanup = null; }
  if (push) stack.push([name, arg]);
  app.innerHTML = '';
  app.className = 'scr-' + name;
  frog.view = ''; frog.cheer = false;
  SCREENS[name](arg);
  window.scrollTo(0, 0);
}
function back() {
  if (stack.length <= 1) return 'exit';
  stack.pop();
  const [n, a] = stack[stack.length - 1];
  show(n, a, false);
  return 'ok';
}
window.__back = () => { if ($('.overlay')) { const o = $('.overlay'); if (o.classList.contains('locked')) return 'exit'; o.remove(); return 'ok'; } return back(); };
window.__pause = () => A.stopAll();

function header(title, opts = {}) {
  const h = document.createElement('div'); h.className = 'hdr';
  const spd = `<button class="round speed" aria-label="Tốc độ đọc">${noto(speedOf()[1], 34)}</button>`;
  h.innerHTML = `${opts.home ? spd : `<button class="round back" aria-label="Quay lại">${noto('left-arrow', 34)}</button>`}
    <div class="ttl">${title}</div>
    ${opts.home ? '' : spd}<button class="round gear" aria-label="Người lớn">${noto('gear', 30)}</button>`;
  $('.speed', h).onclick = () => {
    const i = SPEEDS.indexOf(speedOf());
    const n = SPEEDS[(i + 1) % SPEEDS.length];
    S.speed = n[0]; saveS();
    $('.speed', h).innerHTML = noto(n[1], 34);
    A.sfx('tap');
    talk('My name is Froggy.', 'Đọc ' + n[2].toLowerCase());
  };
  const b = $('.back', h); if (b) b.onclick = () => { A.sfx('tap'); back(); };
  $('.gear', h).onclick = () => parentGate(() => show('parent'));
  app.appendChild(h);
  return h;
}
function stage(cls = '') {
  const st = document.createElement('div'); st.className = 'stage ' + cls;
  st.innerHTML = '<div class="bubble"></div>';
  app.appendChild(st);
  bubbleEl = $('.bubble', st);
  requestAnimationFrame(() => frog.mount(st));
  return st;
}
window.addEventListener('resize', () => frog.resize());

const SCREENS = {};

// ===== Trang chủ =====
SCREENS.home = () => {
  header(`<span class="brand">Học cùng <b>ếch cốm</b></span>`, { home: true });
  // ếch ở giữa, các nút tròn xếp xung quanh
  const ring = document.createElement('div'); ring.className = 'ring';
  app.appendChild(ring);
  const st = document.createElement('div'); st.className = 'stage ringstage';
  st.innerHTML = '<div class="bubble"></div>';
  ring.appendChild(st);
  bubbleEl = $('.bubble', st);
  frog.view = 'home'; frog.cheer = true; window.__frog = frog; frog.wander = false; frog.x = 0;
  requestAnimationFrame(() => frog.mount(st));
  const items = [
    ['letters', 'letter:A', 'Chữ cái', 'ABC', '#f48fb1', 50, 9],
    ['learn', 'noto:books', 'Học từ', 'Learn', '#ffb74d', 17, 21],
    ['quiz', 'noto:thinking-face', 'Ếch hỏi bé', 'Play', '#4fc3f7', 83, 21],
    ['stories', 'noto:open-book', 'Truyện', 'Stories', '#ce93d8', 17, 79],
    ['songs', 'noto:musical-notes', 'Bài hát', 'Songs', '#aed581', 83, 79],
    ['animals', 'noto:spouting-whale', 'Con vật', 'Animals', '#80deea', 50, 91],
  ];
  ring.insertAdjacentHTML('beforeend', items.map(([id, ic, vi, en, c, x, y], i) =>
    `<button class="orb" data-id="${id}" style="--c:${c};left:${x}%;top:${y}%;--d:${(-i * 0.55).toFixed(2)}s">${pic(ic, 50)}<b>${vi}</b><small>${en}</small></button>`).join(''));
  ring.onclick = (e) => {
    const b = e.target.closest('.orb'); if (!b) return; A.sfx('tap');
    const id = b.dataset.id;
    if (id === 'letters' || id === 'animals') return show('learn', allTopics().find((t) => t.id === id));
    show(id === 'learn' || id === 'quiz' ? 'topics' : id, id);
  };
  if (!SCREENS.greeted) { SCREENS.greeted = true; setTimeout(() => { frog.wave(2.2); talk(LINES.hi, 'Chào bé! Tớ là Ếch Cốm. Cùng học tiếng Anh nhé!'); }, 600); }
};

SCREENS.topics = (mode) => {
  header(mode === 'quiz' ? 'Ếch hỏi bé' : 'Học từ');
  const g = document.createElement('div'); g.className = 'grid topics';
  const list = allTopics();
  g.innerHTML = list.map((t, i) => `<button class="topic" data-i="${i}" style="--c:${t.color}">${pic(t.icon, 70)}<b>${esc(t.vi)}</b><small>${esc(t.en)}</small>${stars[t.id] ? `<span class="stars">⭐ ${stars[t.id]}</span>` : ''}</button>`).join('');
  g.onclick = (e) => {
    const b = e.target.closest('.topic'); if (!b) return; A.sfx('tap');
    const t = list[+b.dataset.i];
    A.say(t.en);
    show(mode === 'quiz' ? 'quizmode' : 'learn', t);
  };
  app.appendChild(g);
};

// ===== Học từ (thẻ) =====
SCREENS.learn = (t) => {
  header(esc(t.vi));
  const words = t.id === 'mine' ? userWords.filter((u) => u.topic === 'mine').map((u) => ({ en: u.en, vi: u.vi, img: 'user:' + u.img, audio: u.audio })) : topicWords(t);
  let i = 0;
  stage('small');
  frog.wander = false;
  const card = document.createElement('div'); card.className = 'card';
  app.appendChild(card);
  const nav = document.createElement('div'); nav.className = 'nav';
  nav.innerHTML = `<button class="round big prev">${noto('left-arrow', 44)}</button><span class="count"></span><button class="round big again">${noto('speaker-high-volume', 44)}</button><button class="round big next">${noto('right-arrow', 44)}</button>`;
  app.appendChild(nav);
  A.preload(words.map((w) => w.say || w.en));
  const render = () => {
    const w = words[i];
    const big = Math.min(220, window.innerWidth * 0.5);
    let word = esc(w.en);
    if (w.letter) { const at = w.en.toLowerCase().indexOf(w.letter.toLowerCase()); if (at >= 0) word = `${esc(w.en.slice(0, at))}<b class="hl">${esc(w.en[at])}</b>${esc(w.en.slice(at + 1))}`; }
    card.innerHTML = `${w.letter ? `<div class="bigletter">${letterTile(w.letter, big * 0.62)}</div>` : ''}<div class="pic">${pic(w.img, w.letter ? big * 0.72 : big)}</div><div class="word">${word}</div>${S.showVi ? `<div class="vi">${esc(w.vi)}</div>` : ''}`;
    $('.count', nav).textContent = `${i + 1} / ${words.length}`;
    card.classList.remove('pop'); void card.offsetWidth; card.classList.add('pop');
    sayWord();
  };
  const sayWord = async () => { await talk(w().say || w().en, w().vi, w().audio); };
  const w = () => words[i];
  card.onclick = () => { A.sfx('tap'); sayWord(); };
  $('.again', nav).onclick = sayWord;
  $('.prev', nav).onclick = () => { A.sfx('page'); i = (i - 1 + words.length) % words.length; render(); };
  $('.next', nav).onclick = () => {
    A.sfx('page');
    if (i === words.length - 1) { frog.happy(); confetti(); talk(LINES.finish, 'Hoan hô! Bé học xong rồi!'); i = 0; setTimeout(render, 2200); return; }
    i++; render();
  };
  // vuốt
  let sx = null;
  card.addEventListener('touchstart', (e) => { sx = e.touches[0].clientX; }, { passive: true });
  card.addEventListener('touchend', (e) => { if (sx == null) return; const dx = e.changedTouches[0].clientX - sx; sx = null; if (Math.abs(dx) > 60) (dx < 0 ? $('.next', nav) : $('.prev', nav)).click(); });
  render();
};

// ===== Ếch hỏi bé đáp =====
SCREENS.quizmode = (t) => {
  header(esc(t.vi));
  stage('mid');
  frog.wander = true;
  const box = document.createElement('div'); box.className = 'modes';
  const canSpeak = srAvailable();
  box.innerHTML = `<button class="tile" data-m="tap" style="--c:#4fc3f7">${noto('backhand-index-pointing-up', 64)}<b>Bé chạm chọn</b><small>Listen and touch</small></button>
    <button class="tile" data-m="say" style="--c:#ffb74d">${noto('studio-microphone', 64)}<b>Bé nói</b><small>${canSpeak ? 'Say it' : 'Bấm chọn chữ'}</small></button>`;
  box.onclick = (e) => {
    const b = e.target.closest('.tile'); if (!b) return;
    A.sfx('tap'); show(b.dataset.m === 'say' ? 'speak' : 'quiz', t);
  };
  app.appendChild(box);
  talk(LINES.listen, 'Bé nghe ếch hỏi rồi trả lời nhé!');
};

function quizWords(t) { return t.id === 'mine' ? userWords.filter((u) => u.topic === 'mine').map((u) => ({ en: u.en, vi: u.vi, img: 'user:' + u.img, audio: u.audio })) : topicWords(t); }

SCREENS.quiz = (t) => {
  header(esc(t.vi));
  stage('mid');
  frog.wander = false;
  const ROUND = 8;
  let n = 0, score = 0, busy = false, tries = 0;
  const prog = document.createElement('div'); prog.className = 'prog'; app.appendChild(prog);
  const area = document.createElement('div'); area.className = 'choices'; app.appendChild(area);
  const words = quizWords(t);
  const pool = t.id === 'shapes' ? shapeQuestions() : shuffle(words);
  const qs = [];
  while (qs.length < ROUND && pool.length) qs.push(...shuffle(pool).slice(0, ROUND - qs.length));
  const drawProg = () => { prog.innerHTML = qs.map((_, k) => `<i class="${k < n ? 'done' : k === n ? 'cur' : ''}"></i>`).join(''); };
  let alive = true; cleanup = () => { alive = false; };

  async function ask() {
    if (!alive) return;
    if (n >= qs.length) return finish();
    drawProg(); tries = 0; busy = false;
    const q = qs[n];
    if (t.id === 'body') return askBody(q);
    const k = Math.max(2, Math.min(S.choices, words.length));
    let opts;
    if (q.shapeQ) opts = shuffle([q, ...shuffle(q.wrong).slice(0, k - 1)]);
    else opts = shuffle([q, ...shuffle(words.filter((x) => x.en !== q.en)).slice(0, k - 1)]);
    area.className = 'choices n' + opts.length;
    area.innerHTML = opts.map((o, i) => `<button class="choice" data-i="${i}">${pic(o.qimg || o.img, opts.length > 3 ? 110 : 140)}${t.id === 'greetings' && S.showVi ? `<small>${esc(o.vi)}</small>` : ''}</button>`).join('');
    area.onclick = async (e) => {
      const b = e.target.closest('.choice'); if (!b || busy) return;
      const o = opts[+b.dataset.i];
      if (o === q) {
        busy = true; b.classList.add('right'); score += tries === 0 ? 1 : 0; n++;
        await praise(); if (q.say) await talk(q.say, q.vi); await wait(500); ask();
      } else {
        tries++; b.classList.add('wrong'); setTimeout(() => b.classList.remove('wrong'), 600);
        await retry();
        if (tries >= 2) { const rb = area.children[opts.indexOf(q)]; rb && rb.classList.add('hint'); }
        if (alive) talk(qText(q), q.qvi || q.vi);
      }
    };
    await wait(300);
    if (q.user && q.audio) { await talk('Where is it?', q.vi); await talk(q.en, q.vi, q.audio); }
    else talk(qText(q), q.qvi || q.vi);
  }
  async function askBody(q) {
    area.className = 'choices body';
    const size = Math.min(230, window.innerWidth * 0.55);
    const draw = (hl) => {
      area.innerHTML = `<div class="kidbox">${kidSvg(hl, size, { id: 'kidq' })}</div>`;
      $('#kidq').onclick = tapKid;
    };
    async function tapKid(e) {
      if (busy) return;
      const svg = $('#kidq');
      const pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY;
      const p = pt.matrixTransform(svg.getScreenCTM().inverse());
      let best = null, bd = 1e9;
      for (const [part, spots] of Object.entries(BODY_SPOTS)) for (const [x, y, r] of spots) {
        const d = Math.hypot(p.x - x, p.y - y) / (r + 4);
        if (d < bd) { bd = d; best = part; }
      }
      const okNear = BODY_SPOTS[q.en].some(([x, y, r]) => Math.hypot(p.x - x, p.y - y) <= r + 10);
      if (best === q.en || okNear) {
        busy = true; n++; score += tries === 0 ? 1 : 0;
        draw(q.en);
        await praise(); if (q.say) await talk(q.say, q.vi); await wait(500); ask();
      } else {
        busy = true; tries++; await retry(); busy = false;
        if (tries >= 2) draw(q.en);
        if (alive) talk(qText(q), q.qvi || q.vi);
      }
    }
    draw(null);
    talk(qText(q), q.qvi || q.vi);
  }
  async function finish() {
    drawProg();
    addStar(t.id, score);
    area.className = 'choices done';
    area.innerHTML = `<div class="result">${noto('trophy', 110)}<div class="big">${'⭐'.repeat(Math.max(1, Math.round(score / qs.length * 5)))}</div>
      <button class="pill again">${noto('counterclockwise-arrows-button', 30)} Chơi lại</button></div>`;
    $('.again', area).onclick = () => show('quiz', t, false);
    frog.wander = true; frog.happy(); A.sfx('win'); confetti();
    await talk(LINES.finish, 'Hoan hô! Bé làm xong rồi!');
  }
  ask();
};
function qText(q) { return q.shapeQ ? q.q : questionFor(q); }
function shapeQuestions() {
  const cols = ['red', 'blue', 'yellow', 'green'], shs = ['circle', 'square', 'triangle', 'star', 'heart'];
  const all = []; for (const c of cols) for (const s of shs) all.push({ en: `${c} ${s}`, vi: `${SHAPES[s]} ${COLORS[c].vi}`, img: `shape:${s}:${c}`, q: `Find the ${c} ${s}.`, shapeQ: true, c, s });
  const basic = TOPICS.find((x) => x.id === 'shapes').words.filter((w) => !w.combo);
  for (const a of all) a.wrong = all.filter((b) => b !== a && (b.c === a.c || b.s === a.s));
  const b2 = basic.map((w) => ({ ...w }));
  for (const w of b2) { w.shapeQ = true; w.q = questionFor(w); w.wrong = b2.filter((x) => x !== w); }
  return [...shuffle(b2).slice(0, 4), ...shuffle(all).slice(0, 6)];
}

// ===== Bé nói (nhận giọng nói của điện thoại) =====
// bản web (iPhone): nhận giọng nói bằng SpeechRecognition của trình duyệt
const WebSR = window.SpeechRecognition || window.webkitSpeechRecognition;
let webRec = null;
const SR = {
  listen(lang) {
    if (window.EchApp && window.EchApp.listen) return window.EchApp.listen(lang);
    let got = false;
    try { webRec = new WebSR(); } catch (e) { return window.__sr({ type: 'error', code: 'nosr' }); }
    webRec.lang = lang; webRec.maxAlternatives = 5; webRec.interimResults = false; webRec.continuous = false;
    webRec.onresult = (e) => { got = true; const r = e.results[0]; const texts = []; for (let k = 0; k < r.length; k++) texts.push(r[k].transcript); window.__sr({ type: 'result', texts }); };
    webRec.onerror = (e) => { if (!got) { got = true; window.__sr({ type: 'error', code: e.error || 'error' }); } };
    webRec.onend = () => { if (!got) { got = true; window.__sr({ type: 'error', code: 'nomatch' }); } webRec = null; };
    webRec.start();
  },
  stop() { try { if (window.EchApp && window.EchApp.stopListen) window.EchApp.stopListen(); else if (webRec) webRec.abort(); } catch (e) { } },
};
function srAvailable() { try { if (window.EchApp && window.EchApp.srAvailable) return !!window.EchApp.srAvailable(); return !!WebSR; } catch (e) { return false; } }
let srHandler = null, lastSrErr = '';
window.__sr = (ev) => { srHandler && srHandler(typeof ev === 'string' ? JSON.parse(ev) : ev); };
function listen() {
  return new Promise((res) => {
    srHandler = (ev) => {
      if (ev.type === 'rms') { const m = $('.mic'); if (m) m.style.setProperty('--lv', Math.max(0, Math.min(1, (ev.v + 2) / 12))); }
      if (ev.type === 'result') { srHandler = null; res(ev.texts || []); }
      if (ev.type === 'error') { srHandler = null; lastSrErr = ev.code || ''; res(null); }
    };
    SR.listen('en-US');
  });
}
const norm = (s) => s.toLowerCase().replace(/[^a-z' ]/g, ' ').replace(/\s+/g, ' ').trim();
function lev(a, b) {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[a.length][b.length];
}
export function matches(target, heard) {
  const t = norm(target); const tw = t.split(' ');
  for (const h0 of heard) {
    const h = norm(h0); if (!h) continue;
    if ((' ' + h + ' ').includes(' ' + t + ' ')) return true;
    const hw = h.split(' ');
    const sing = (x) => x.replace(/(es|s)$/, '');
    const hit = tw.filter((x) => hw.some((y) => y === x || sing(y) === sing(x) || (x.length > 4 && lev(x, y) <= 1))).length;
    if (hit / tw.length >= (tw.length > 2 ? 0.6 : 1)) return true;
  }
  return false;
}
SCREENS.speak = (t) => {
  header(esc(t.vi));
  stage('mid');
  frog.wander = false;
  const words = shuffle(quizWords(t)).slice(0, 6);
  let n = 0, tries = 0, alive = true;
  cleanup = () => { alive = false; srHandler = null; SR.stop(); };
  const area = document.createElement('div'); area.className = 'speak'; app.appendChild(area);
  const prog = document.createElement('div'); prog.className = 'prog'; app.insertBefore(prog, area);
  async function ask() {
    if (!alive) return;
    if (n >= words.length) {
      area.innerHTML = `<div class="result">${noto('trophy', 110)}<button class="pill again">${noto('counterclockwise-arrows-button', 30)} Chơi lại</button></div>`;
      $('.again', area).onclick = () => show('speak', t, false);
      frog.happy(); A.sfx('win'); confetti(); addStar(t.id, words.length); return talk(LINES.finish);
    }
    prog.innerHTML = words.map((_, k) => `<i class="${k < n ? 'done' : k === n ? 'cur' : ''}"></i>`).join('');
    tries = 0;
    const w = words[n];
    const canSpeak = srAvailable();
    // ba nút đáp án: bé bấm để trả lời khi micro không nghe được
    const pool = shuffle(quizWords(t).filter((x) => x.en !== w.en)).slice(0, Math.max(1, Math.min(S.choices, 4) - 1));
    const opts = shuffle([w, ...pool]);
    area.innerHTML = `<div class="pic">${pic(w.img, 150)}</div><div class="said"></div>
      <div class="opts">${opts.map((o, k) => `<button class="opt" data-k="${k}">${noto('speaker-high-volume', 22)}<span>${esc(o.en)}</span></button>`).join('')}</div>
      ${canSpeak ? `<button class="mic" aria-label="Nói">${noto('studio-microphone', 60)}</button>` : ''}<button class="pill skip">Nghe đáp án</button>`;
    $('.skip', area).onclick = async () => { await talk(w.en, w.vi, w.audio); await talk(LINES.sayIt); };
    if (canSpeak) $('.mic', area).onclick = () => go();
    let busy = false;
    $('.opts', area).onclick = async (e) => {
      const b = e.target.closest('.opt'); if (!b || busy) return;
      busy = true; srHandler = null; SR.stop();
      const m = $('.mic', area); if (m) m.classList.remove('on');
      const o = opts[+b.dataset.k];
      A.sfx('tap'); await talk(o.en, o.vi, o.audio);
      if (!alive) return;
      if (o.en === w.en) { b.classList.add('right'); n++; await praise(); await wait(300); busy = false; ask(); }
      else { b.classList.add('wrong'); await retry(); busy = false; }
    };
    await talk(LINES.whatIsThis, 'Đây là gì?');
    if (alive && canSpeak && !busy) go();
    async function go() {
      const mic = $('.mic', area); if (!mic || mic.classList.contains('on') || busy) return;
      A.stopAll(); mic.classList.add('on'); bubble('🎤 ...');
      const heard = await listen();
      if (!alive || busy || !mic.isConnected) return;
      mic.classList.remove('on');
      if (heard && heard.length) $('.said', area).textContent = '"' + heard[0] + '"';
      if (heard && matches(w.en, heard)) {
        n++; await praise(); await talk(w.en, w.vi, w.audio); await wait(300); ask();
      } else {
        tries++;
        if (heard === null && tries === 1) { bubble('Bé bấm micro rồi nói, hoặc bấm chọn chữ nhé', /^(e6|e7|nomatch|no-speech|aborted)$/.test(lastSrErr) || !lastSrErr ? '' : `Máy chưa nghe được (mã ${lastSrErr})`); return; }
        await retry();
        if (tries >= 2) { $('.pic', area).insertAdjacentHTML('beforeend', `<div class="answer">${esc(w.en)}</div>`); await talk(w.en, w.vi, w.audio); await talk(LINES.sayIt); }
        if (tries >= 4) { n++; ask(); }
      }
    }
  }
  ask();
};

// ===== Bài hát =====
SCREENS.songs = () => {
  header('Bài hát');
  const g = document.createElement('div'); g.className = 'list';
  g.innerHTML = SONGS.map((s, i) => `<button class="row" data-i="${i}">${pic(s.icon, 64)}<span><b>${esc(s.en)}</b><small>${esc(s.vi)}</small></span></button>`).join('');
  g.onclick = (e) => { const b = e.target.closest('.row'); if (!b) return; A.sfx('tap'); show('song', SONGS[+b.dataset.i]); };
  app.appendChild(g);
};
// từ trong bài "Head, shoulders..." -> bộ phận sáng lên trên hình em bé
const SONG_PART = { head: 'head', shoul: 'shoulders', ders: 'shoulders', knees: 'knees', toes: 'toes', eyes: 'eyes', ears: 'ears', mouth: 'mouth', nose: 'nose' };
SCREENS.song = (s) => {
  header(esc(s.vi));
  const key = 'song:' + s.id;
  const sc = document.createElement('div'); sc.className = 'songscene';
  sc.innerHTML = songScene(s.id) + '<div class="bubble"></div><span class="who">Giọng bố mẹ</span>';
  app.appendChild(sc);
  bubbleEl = $('.bubble', sc);
  const dn = $('.dancer', sc), kidwrap = $('.kidwrap', sc);
  const box = document.createElement('div'); box.className = 'lyrics';
  // Each syllable remembers whether a space (new word) or a hyphen (same word) follows it.
  const sylLines = s.lines.map(([ly]) => {
    const out = []; const re = /([^\s-]+)(\s+|-)?/g; let m;
    while ((m = re.exec(ly))) out.push({ t: m[1], sp: !!(m[2] && /\s/.test(m[2])) });
    return out;
  });
  box.innerHTML = sylLines.map((sy, li) => `<p data-l="${li}">${sy.map((x, k) => `<span data-k="${k}" class="${x.sp || k === sy.length - 1 ? '' : 'join'}">${esc(x.t)}</span>${x.sp ? ' ' : ''}`).join('')}</p>`).join('');
  const rb = document.createElement('div'); rb.className = 'recbar';
  app.appendChild(rb);
  app.appendChild(box);
  const ctl = document.createElement('div'); ctl.className = 'nav';
  ctl.innerHTML = `<button class="pill sing">${noto('musical-notes', 30)} Hát</button><button class="pill read">${noto('speaker-high-volume', 30)} Đọc lời</button><button class="pill stop">${noto('stop-button', 30)}</button>`;
  app.appendChild(ctl);
  const vi = document.createElement('div'); vi.className = 'songnote';
  vi.innerHTML = `${S.showVi ? `<p>${esc(s.vi_lyrics)}</p>` : ''}<small>${esc(s.note)}</small>`;
  app.appendChild(vi);
  let player = null, readOn = false, lastBeat = -1, rec = null, alive = true;
  const useMine = () => A.overrides.has(key) && localStorage.getItem('hce-songmine-' + s.id) !== '0';
  const mark = (li, k) => {
    box.querySelectorAll('.on').forEach((x) => x.classList.remove('on'));
    box.querySelectorAll('p.cur').forEach((x) => x.classList.remove('cur'));
    const p = box.querySelector(`p[data-l="${li}"]`);
    if (!p) { if (kidwrap) kidwrap.innerHTML = songKid(null); return; }
    p.classList.add('cur');
    const sp = p.querySelector(`span[data-k="${k}"]`); sp && sp.classList.add('on');
    if (kidwrap && sp) { const part = SONG_PART[sp.textContent.toLowerCase().replace(/[^a-z]/g, '')]; if (part && kidwrap.dataset.p !== part) { kidwrap.dataset.p = part; kidwrap.innerHTML = songKid(part); } }
    if (p.offsetTop - box.scrollTop > box.clientHeight * 0.6 || p.offsetTop < box.scrollTop) box.scrollTo({ top: p.offsetTop - 30, behavior: 'smooth' });
  };
  const dance = (beat) => {
    if (!dn) return;
    dn.classList.remove('go'); dn.classList.toggle('l', beat % 2 === 1); void sc.offsetWidth; dn.classList.add('go');
  };
  // chạy nhạc + lời sáng lên + ếch nhảy; vocal: giọng bố mẹ đã ghi (nếu có)
  const run = (opts, onEnd) => {
    lastBeat = -1; sc.classList.add('playing');
    player = A.playSong(s, (e) => {
      if (e === null) { player = null; sc.classList.remove('playing', 'parent'); mark(-1, -1); onEnd && onEnd(); return; }
      if (!e) return; // chưa tới nốt đầu
      if (!e.cont) mark(e.line, e.idx);
      const beat = Math.floor(e.t * s.bpm / 60);
      if (beat !== lastBeat) { lastBeat = beat; dance(beat); }
    }, opts);
  };
  const stopAllSong = () => {
    readOn = false;
    if (rec) { rec.cancel(); rec = null; }
    if (player) { player.stop(); player = null; }
    A.stopAll(); mark(-1, -1); sc.classList.remove('playing', 'parent'); renderRec();
  };
  cleanup = () => { alive = false; stopAllSong(); };
  $('.sing', ctl).onclick = async () => {
    stopAllSong(); bubble(s.en);
    if (useMine()) {
      let buf = null;
      try { buf = await A.decodeVocal(A.overrides.get(key)); } catch (e) { }
      if (!alive) return;
      if (buf) { sc.classList.add('parent'); return run({ vocal: buf, volume: 0.45 }); }
    }
    run({});
  };
  $('.read', ctl).onclick = async () => {
    stopAllSong(); readOn = true;
    for (let li = 0; li < s.lines.length && readOn; li++) {
      box.querySelectorAll('p.cur').forEach((x) => x.classList.remove('cur'));
      const p = box.querySelector(`p[data-l="${li}"]`); p.classList.add('cur');
      p.querySelectorAll('span').forEach((x) => x.classList.add('on'));
      dance(li);
      await A.say(s.lines[li][0].replace(/-/g, ''));
      p.querySelectorAll('span').forEach((x) => x.classList.remove('on'));
      await wait(1600); // bé đọc theo
    }
    readOn = false;
  };
  $('.stop', ctl).onclick = stopAllSong;

  // ----- Bố mẹ thu giọng hát cho bài này -----
  function renderRec() {
    if (!alive) return;
    const has = A.overrides.has(key), on = useMine();
    rb.innerHTML = rec
      ? `<button class="pill on recstop">${noto('studio-microphone', 26)} Đang thu, bấm để dừng</button><small>Bố mẹ hát theo nhạc, chữ sáng đến đâu hát đến đó</small>`
      : `<button class="pill recgo">${noto('studio-microphone', 26)} ${has ? 'Bố mẹ hát lại' : 'Bố mẹ hát'}</button>`
      + (has ? `<button class="pill mine">${noto(on ? 'check-mark-button' : 'musical-notes', 24)} ${on ? 'Đang dùng giọng bố mẹ' : 'Đang dùng nhạc app'}</button><button class="pill recdel" aria-label="Xóa bản thu">${noto('wastebasket', 24)}</button>` : '');
  }
  renderRec();
  rb.onclick = (e) => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.classList.contains('recstop')) { if (rec) rec.finish(); return; }
    if (b.classList.contains('mine')) { localStorage.setItem('hce-songmine-' + s.id, useMine() ? '0' : '1'); A.sfx('tap'); renderRec(); return; }
    if (b.classList.contains('recdel')) return parentGate(async () => {
      if (!confirm('Xóa bản thu giọng hát của bố mẹ cho bài này?')) return;
      await DB.delVoice(key); A.overrides.delete(key); renderRec();
    });
    if (b.classList.contains('recgo')) parentGate(() => startRec());
  };
  async function startRec() {
    stopAllSong();
    let stream;
    try { stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } }); } catch (e) { alert('Không mở được micro: ' + e.message); return; }
    if (!alive) { stream.getTracks().forEach((t) => t.stop()); return; }
    const chunks = []; let keep = false;
    let mr; try { mr = new MediaRecorder(stream, { audioBitsPerSecond: 48000 }); } catch (e) { mr = new MediaRecorder(stream); }
    mr.ondataavailable = (ev) => ev.data && ev.data.size && chunks.push(ev.data);
    mr.onstop = () => {
      stream.getTracks().forEach((t) => t.stop());
      if (!keep || !chunks.length) return renderRec();
      const r = new FileReader();
      r.onload = async () => {
        try { await DB.putVoice(key, r.result); A.overrides.set(key, r.result); localStorage.setItem('hce-songmine-' + s.id, '1'); A.sfx('ok'); bubble('Đã lưu giọng hát của bố mẹ'); } catch (e) { alert('Không lưu được bản thu: ' + e.message); }
        renderRec();
      };
      r.readAsDataURL(new Blob(chunks, { type: chunks[0].type || 'audio/webm' }));
    };
    const end = () => { if (mr.state === 'recording') mr.stop(); if (player) { player.stop(); player = null; } sc.classList.remove('playing'); mark(-1, -1); rec = null; };
    rec = { finish: () => { keep = true; end(); }, cancel: () => { keep = false; end(); } };
    renderRec();
    mr.start();
    run({}, () => setTimeout(() => rec && rec.finish(), 600));
  }
  A.say(s.en);
};

// ===== Truyện =====
SCREENS.stories = () => {
  header('Truyện');
  const g = document.createElement('div'); g.className = 'grid stories';
  g.innerHTML = STORIES.map((s, i) => `<button class="story" data-i="${i}">${storyCover(s, 110)}<b>${esc(s.en)}</b><small>${esc(s.vi)}</small></button>`).join('');
  g.onclick = (e) => { const b = e.target.closest('.story'); if (!b) return; A.sfx('tap'); show('read', STORIES[+b.dataset.i]); };
  app.appendChild(g);
};
// lật trang kiểu sách: chụp trang cũ đè lên rồi cho nó lật đi
function flipPage(pg, dir) {
  const r = pg.getBoundingClientRect();
  if (!r.width) return;
  const c = pg.cloneNode(true);
  c.classList.remove('pop', 'talking'); c.classList.add('flipper', dir < 0 ? 'back' : 'fwd');
  Object.assign(c.style, { left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', height: r.height + 'px' });
  document.body.appendChild(c);
  setTimeout(() => c.remove(), 900);
}
SCREENS.read = (st) => {
  header(esc(st.en));
  let i = -1, alive = true, seq = 0;
  if (S.autoPage === undefined) S.autoPage = true;
  let autoTimer = null;
  const stopAuto = () => { clearTimeout(autoTimer); autoTimer = null; };
  cleanup = () => { alive = false; stopAuto(); document.querySelectorAll('.flipper').forEach((x) => x.remove()); };
  const pg = document.createElement('div'); pg.className = 'page'; app.appendChild(pg);
  const nav = document.createElement('div'); nav.className = 'nav';
  nav.innerHTML = `<button class="round big prev">${noto('left-arrow', 44)}</button><span class="count"></span><button class="round big again">${noto('speaker-high-volume', 44)}</button><button class="round big next">${noto('right-arrow', 44)}</button>`;
  app.appendChild(nav);
  const ab = document.createElement('div'); ab.className = 'autobar';
  const drawAuto = () => { ab.innerHTML = `<button class="pill autoflip ${S.autoPage ? 'on' : ''}">${noto('open-book', 26)} Tự lật trang: ${S.autoPage ? 'Bật' : 'Tắt'}</button>`; };
  drawAuto(); app.appendChild(ab);
  A.preload(st.pages.map((p) => p[0]));
  // đọc xong thì chờ bé xem tranh một lúc rồi tự lật sang trang sau
  const scheduleNext = (my, ms) => {
    stopAuto();
    if (!S.autoPage || !alive || my !== seq || i >= st.pages.length) return;
    autoTimer = setTimeout(() => { if (alive && my === seq && S.autoPage) go(1); }, ms);
  };
  // tiêu đề: đọc tên tiếng Anh, rồi tên tiếng Việt bằng giọng máy chậm, ấm
  const readTitle = async (my) => {
    await A.say(st.en);
    await wait(400);
    if (alive && i < 0 && my === seq) await A.sayVi(st.vi, null, null, { warm: true });
    scheduleNext(my, 1500);
  };
  const readPage = async (my) => {
    const txt = $('.text b', pg); if (!txt) return;
    txt.classList.add('reading'); pg.classList.add('talking');
    await A.say(st.pages[i][0]);
    if (my !== seq) return;
    txt.classList.remove('reading'); pg.classList.remove('talking');
    scheduleNext(my, 2200);
  };
  const render = async (dir = 0) => {
    const my = ++seq; stopAuto();
    if (dir) flipPage(pg, dir);
    if (i < 0) {
      pg.innerHTML = `<div class="illus">${storyCover(st, 200)}</div><div class="text title"><b>${esc(st.en)}</b>${S.showVi ? `<small>${esc(st.vi)}</small>` : ''}</div>`;
      $('.count', nav).textContent = '';
      return readTitle(my);
    }
    if (i >= st.pages.length) {
      pg.innerHTML = `<div class="illus end">${noto('party-popper', 120)}</div><div class="text title"><b>The End</b>${S.showVi ? '<small>Hết truyện</small>' : ''}</div>`;
      $('.count', nav).textContent = '';
      A.sfx('win'); confetti(); return;
    }
    const p = st.pages[i];
    pg.innerHTML = `<div class="illus">${sceneSvg(p, st.pages[i - 1])}</div><div class="text"><b>${esc(p[0])}</b>${S.showVi ? `<small>${esc(p[1])}</small>` : ''}</div>`;
    $('.count', nav).textContent = `${i + 1} / ${st.pages.length}`;
    if (!dir) { pg.classList.remove('pop'); void pg.offsetWidth; pg.classList.add('pop'); }
    return readPage(my);
  };
  const go = (d) => {
    if (d < 0 && i > -1) { i--; A.sfx('page'); render(-1); }
    else if (d > 0 && i < st.pages.length) { i++; A.sfx('page'); render(1); }
    else if (d > 0) back();
  };
  $('.prev', nav).onclick = () => go(-1);
  $('.next', nav).onclick = () => go(1);
  $('.again', nav).onclick = () => { const my = ++seq; stopAuto(); if (i >= 0 && i < st.pages.length) readPage(my); else if (i < 0) readTitle(my); };
  pg.onclick = () => $('.again', nav).click();
  ab.onclick = () => {
    S.autoPage = !S.autoPage; saveS(); A.sfx('tap'); drawAuto();
    if (S.autoPage) scheduleNext(seq, 2500); else stopAuto();
  };
  render();
};

// ===== Người lớn =====
function parentGate(ok) {
  const o = document.createElement('div'); o.className = 'overlay';
  const a = 2 + Math.floor(Math.random() * 6), b = 2 + Math.floor(Math.random() * 6);
  const opts = shuffle([a + b, a + b + 1, a + b - 1 > 0 ? a + b - 2 : a + b + 2]);
  o.innerHTML = `<div class="sheet"><h3>Dành cho người lớn</h3><p>${a} + ${b} = ?</p><div class="row3">${opts.map((x) => `<button class="pill" data-v="${x}">${x}</button>`).join('')}</div><button class="link close">Đóng</button></div>`;
  o.onclick = (e) => {
    if (e.target === o || e.target.classList.contains('close')) return o.remove();
    const v = e.target.dataset && e.target.dataset.v; if (!v) return;
    if (+v === a + b) { o.remove(); ok(); } else { o.remove(); }
  };
  document.body.appendChild(o);
}
SCREENS.parent = () => {
  header('Cài đặt cho người lớn');
  const box = document.createElement('div'); box.className = 'form';
  const viState = A.nativeTtsState('vi-VN');
  const seg = (key, opts) => `<div class="seg" data-k="${key}">${opts.map(([v, l]) => `<button data-v="${v}" class="${String(S[key]) === String(v) ? 'sel' : ''}">${l}</button>`).join('')}</div>`;
  box.innerHTML = `
    <label>Giọng đọc tiếng Anh</label>${seg('voice', [['g', 'Cô giáo'], ['b', 'Thầy giáo']])}
    <label>Tốc độ đọc</label>${seg('speed', SPEEDS.map(([v, ic, l]) => [v, `${noto(ic, 24)} ${l}`]))}
    <label>Lời khen khi bé trả lời đúng</label>${seg('praise', [['vi', 'Tiếng Việt'], ['en', 'Tiếng Anh']])}
    <p class="hint">${viState === 'ready' ? 'Máy có giọng đọc tiếng Việt.' : 'Máy chưa có giọng đọc tiếng Việt, app sẽ khen bằng tiếng Anh và hiện chữ tiếng Việt. Có thể cài thêm trong Cài đặt Android › Chuyển văn bản thành giọng nói.'}</p>
    <button class="pill testvi">${noto('speaker-high-volume', 26)} Nghe thử lời khen</button>
    <label>Số hình để bé chọn</label>${seg('choices', [[2, '2 hình'], [3, '3 hình'], [4, '4 hình']])}
    <label>Hiện nghĩa tiếng Việt</label>${seg('showVi', [[true, 'Có'], [false, 'Không']])}
    <label>Thời gian học mỗi lần</label>${seg('minutes', [[10, '10 phút'], [15, '15 phút'], [20, '20 phút'], [30, '30 phút']])}
    <label>Nghỉ sau khi hết giờ (khóa app)</label>${seg('rest', [[0, 'Không khóa'], [15, '15 phút'], [30, '30 phút'], [60, '60 phút']])}
    <p class="hint">Đã học ${Math.floor((Date.now() - session.start) / 60000)} phút trong lần này.</p>
    <button class="pill wide addw">${noto('plus', 26)} Thêm từ vựng</button>
    <button class="pill wide voices">${noto('studio-microphone', 26)} Ghi giọng bố mẹ cho từ có sẵn</button>
    <button class="pill wide about">${noto('frog', 26)} Giới thiệu app</button>`;
  box.onclick = (e) => {
    const b = e.target.closest('.seg button'); if (!b) return;
    const k = b.parentNode.dataset.k; let v = b.dataset.v;
    if (v === 'true' || v === 'false') v = v === 'true'; else if (/^\d+(\.\d+)?$/.test(v)) v = +v;
    S[k] = v; saveS();
    b.parentNode.querySelectorAll('button').forEach((x) => x.classList.toggle('sel', x === b));
    if (k === 'voice' || k === 'speed') A.say('My name is Froggy.');
  };
  $('.testvi', box).onclick = () => praise();
  $('.addw', box).onclick = () => show('words');
  $('.voices', box).onclick = () => show('voices');
  $('.about', box).onclick = () => show('about');
  app.appendChild(box);
};

SCREENS.about = () => {
  header('Giới thiệu');
  const box = document.createElement('div'); box.className = 'about';
  box.innerHTML = `<div class="logo">${logoSvg({ round: true })}</div>
    <h2>Học cùng ếch cốm</h2><p class="ver">Phiên bản ${VERSION}</p>
    <p>App học tiếng Anh cho bé 3–5 tuổi: bảng chữ cái ABC, tên con vật, từ vựng theo 6 chủ đề khác, bài hát, truyện có tranh, ếch hỏi bé đáp.</p>
    <div class="author"><b>Tác giả: Thiều Quang Thắng</b><br>Email: quangthangthieu@gmail.com</div>
    <h4>Cam kết</h4><p>Không quảng cáo, không thu thập dữ liệu, chạy không cần mạng. Từ vựng người lớn thêm và giọng đọc, giọng hát bố mẹ thu chỉ lưu trên máy này.</p>
    <h4>Nguồn</h4><ul>
      ${CREDITS.length ? `<li>Giọng người thật: ${CREDITS.length} từ và câu ngắn dùng bản ghi giọng người bản xứ từ Wikimedia Commons (commons.wikimedia.org), giữ nguyên giấy phép của từng bản ghi, danh sách ở cuối trang. App cắt khoảng lặng, chỉnh âm lượng và làm chậm để bé nghe rõ.</li>` : ''}
      <li>Giọng đọc tiếng Anh${CREDITS.length ? ' cho các câu và từ còn lại' : ''}: tạo bằng Kokoro TTS (giấy phép Apache 2.0), là giọng máy AI, dựng sẵn ở 3 tốc độ đọc. Bố mẹ có thể ghi giọng mình thay cho từng từ trong Cài đặt người lớn.</li>
      <li>Lời khen tiếng Việt: giọng đọc có sẵn trên điện thoại.</li>
      <li>Hình emoji: Noto Emoji của Google (Apache 2.0).</li>
      <li>Chữ: Baloo 2 (SIL Open Font License). Đồ họa 3D: three.js (MIT).</li>
      <li>Bài hát: các bài hát thiếu nhi dân gian thuộc phạm vi công cộng; nhạc nền và hoạt cảnh do app tự tạo. Bố mẹ có thể thu giọng hát của mình cho từng bài.</li>
      <li>Truyện, tranh truyện, chú ếch và các hình vẽ khác: làm riêng cho app. Truyện Hoàng tử ếch kể lại theo truyện cổ của anh em Grimm (phạm vi công cộng); truyện Chú sâu nhỏ, Từ trứng thành ếch và Mười chú ếch con do app tự viết.</li></ul>
    ${CREDITS.length ? `<h4>Bản ghi giọng người thật (Wikimedia Commons)</h4><ul class="credits">${CREDITS.map((c) => `<li><b>${esc(c.word)}</b>: ${esc(c.title)}, ${c.artist ? 'người ghi ' + esc(c.artist) : 'không ghi tên người ghi'}, ${esc(c.license)}</li>`).join('')}</ul>` : ''}`;
  app.appendChild(box);
};

// ===== Ghi âm (dùng chung) =====
// Bấm lần 1 bắt đầu ghi, bấm lần 2 (hoặc sau 5 giây) dừng; trả về dataURL
let recNow = null;
async function recordClip(btn) {
  if (recNow) { recNow.stop(); return null; }
  let stream;
  try { stream = await navigator.mediaDevices.getUserMedia({ audio: true }); } catch (e) { alert('Không mở được micro: ' + e.message); return null; }
  return new Promise((res) => {
    const chunks = []; const rec = new MediaRecorder(stream); recNow = rec;
    rec.ondataavailable = (e) => chunks.push(e.data);
    rec.onstop = () => {
      stream.getTracks().forEach((t) => t.stop()); recNow = null; btn.classList.remove('on');
      if (!chunks.length) return res(null);
      const r = new FileReader(); r.onload = () => res(r.result); r.readAsDataURL(new Blob(chunks, { type: chunks[0].type || 'audio/webm' }));
    };
    A.stopAll(); rec.start(); btn.classList.add('on');
    setTimeout(() => rec.state === 'recording' && rec.stop(), 5000);
  });
}

// ===== Giọng bố mẹ thay cho từ có sẵn =====
SCREENS.voices = (tid) => {
  header('Ghi giọng bố mẹ');
  const box = document.createElement('div'); box.className = 'form';
  const list = TOPICS;
  const cur = list.find((t) => t.id === tid) || list[0];
  box.innerHTML = `<p class="hint">Bố mẹ đọc từng từ bằng giọng của mình. Từ nào đã ghi thì app phát giọng bố mẹ thay cho giọng máy. Bấm micro để ghi, bấm lại để dừng (tối đa 5 giây).</p>
    <label>Chủ đề</label><select class="tp">${list.map((t) => `<option value="${t.id}" ${t.id === cur.id ? 'selected' : ''}>${esc(t.vi)}</option>`).join('')}</select>
    <div class="vlist"></div>`;
  app.appendChild(box);
  $('.tp', box).onchange = (e) => show('voices', e.target.value, false);
  const words = cur.words.map((w) => ({ ...w, key: w.say || w.en }));
  const vl = $('.vlist', box);
  const render = () => {
    vl.innerHTML = words.map((w, i) => {
      const has = A.overrides.has(w.key);
      return `<div class="vw">${pic(w.img, 44)}<span><b>${esc(w.key)}</b><small>${esc(w.vi)}${has ? ' · giọng bố mẹ' : ''}</small></span>
        <button class="round rec ${has ? 'has' : ''}" data-i="${i}" aria-label="Ghi âm">${noto('studio-microphone', 26)}</button>
        <button class="round play" data-i="${i}" aria-label="Nghe">${noto('speaker-high-volume', 26)}</button>
        ${has ? `<button class="round del" data-i="${i}" aria-label="Xóa">${noto('wastebasket', 24)}</button>` : ''}</div>`;
    }).join('');
  };
  render();
  vl.onclick = async (e) => {
    const b = e.target.closest('button'); if (!b) return;
    const w = words[+b.dataset.i];
    if (b.classList.contains('rec')) {
      const d = await recordClip(b);
      if (d) { await DB.putVoice(w.key, d); A.overrides.set(w.key, d); A.sfx('ok'); render(); A.say(w.key); }
    } else if (b.classList.contains('play')) { A.say(w.key); }
    else if (b.classList.contains('del')) { if (!confirm('Xóa giọng bố mẹ của từ này?')) return; await DB.delVoice(w.key); A.overrides.delete(w.key); render(); }
  };
  cleanup = () => { if (recNow) recNow.stop(); };
};

// ===== Thêm từ vựng =====
SCREENS.words = () => {
  header('Thêm từ vựng');
  const box = document.createElement('div'); box.className = 'form';
  const topics = [...TOPICS.filter((t) => t.id !== 'letters').map((t) => [t.id, t.vi]), ['mine', 'Từ của bé (chủ đề mới)']];
  box.innerHTML = `
    <label>Từ tiếng Anh</label><input class="en" placeholder="ví dụ: duck" maxlength="40" autocapitalize="none">
    <label>Nghĩa tiếng Việt</label><input class="vi" placeholder="ví dụ: con vịt" maxlength="60">
    <label>Chủ đề</label><select class="tp">${topics.map(([v, l]) => `<option value="${v}">${esc(l)}</option>`).join('')}</select>
    <label>Hình</label><div class="imgrow"><div class="preview">${noto('framed-picture', 70)}</div>
      <div><button class="pill cam">${noto('camera', 24)} Chụp ảnh</button><button class="pill gal">${noto('framed-picture', 24)} Chọn ảnh</button></div></div>
    <input type="file" accept="image/*" class="file" hidden>
    <label>Giọng đọc</label><div class="rec"><button class="pill recb">${noto('studio-microphone', 24)} Ghi âm</button><button class="pill play" disabled>${noto('speaker-high-volume', 24)} Nghe</button></div>
    <p class="hint">Không ghi âm thì app dùng giọng đọc tiếng Anh của điện thoại.</p>
    <button class="pill wide save">${noto('check-mark-button', 26)} Lưu từ</button>
    <h4>Từ đã thêm</h4><div class="mine"></div>`;
  app.appendChild(box);
  let img = null, audio = null;
  const prev = $('.preview', box);
  const setImg = (d) => { img = d; prev.innerHTML = `<img src="${d}">`; };
  $('.gal', box).onclick = () => $('.file', box).click();
  $('.file', box).onchange = (e) => { const f = e.target.files[0]; if (f) shrinkImage(f).then(setImg); };
  $('.cam', box).onclick = () => cameraShot().then((d) => d && setImg(d));
  let rec = null;
  $('.recb', box).onclick = async () => {
    const b = $('.recb', box);
    if (rec) { rec.stop(); return; }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const chunks = []; rec = new MediaRecorder(stream);
      rec.ondataavailable = (e) => chunks.push(e.data);
      rec.onstop = () => {
        stream.getTracks().forEach((t) => t.stop()); rec = null; b.classList.remove('on'); b.lastChild.textContent = ' Ghi âm lại';
        const r = new FileReader(); r.onload = () => { audio = r.result; $('.play', box).disabled = false; }; r.readAsDataURL(new Blob(chunks, { type: chunks[0] ? chunks[0].type : 'audio/webm' }));
      };
      rec.start(); b.classList.add('on'); b.lastChild.textContent = ' Dừng ghi';
      setTimeout(() => rec && rec.state === 'recording' && rec.stop(), 5000);
    } catch (e) { alert('Không mở được micro: ' + e.message); }
  };
  $('.play', box).onclick = () => A.say($('.en', box).value, null, audio);
  $('.save', box).onclick = async () => {
    const en = $('.en', box).value.trim(), vi = $('.vi', box).value.trim();
    if (!en) return alert('Nhập từ tiếng Anh trước nhé.');
    if (!img) return alert('Chọn hoặc chụp một hình cho từ này nhé.');
    await DB.put({ id: Date.now(), topic: $('.tp', box).value, en, vi, img, audio, created: Date.now() });
    await loadUserWords();
    $('.en', box).value = ''; $('.vi', box).value = ''; img = null; audio = null; prev.innerHTML = noto('framed-picture', 70); $('.play', box).disabled = true;
    A.sfx('ok'); listMine();
  };
  const listMine = () => {
    const m = $('.mine', box);
    m.innerHTML = userWords.length ? userWords.map((u) => `<div class="mw"><img src="${u.img}"><span><b>${esc(u.en)}</b><small>${esc(u.vi)} · ${esc((topics.find((t) => t[0] === u.topic) || [])[1] || '')}</small></span><button class="round del" data-id="${u.id}">${noto('wastebasket', 26)}</button></div>`).join('') : '<p class="hint">Chưa có từ nào.</p>';
    m.onclick = async (e) => { const b = e.target.closest('.del'); if (!b) return; if (!confirm('Xóa từ này?')) return; await DB.del(+b.dataset.id); await loadUserWords(); listMine(); };
  };
  listMine();
};
function shrinkImage(file) {
  return new Promise((res) => {
    const r = new FileReader();
    r.onload = () => { const im = new Image(); im.onload = () => res(toSquare(im, im.width, im.height)); im.src = r.result; };
    r.readAsDataURL(file);
  });
}
function toSquare(src, w, h) {
  const c = document.createElement('canvas'); c.width = c.height = 360;
  const s = Math.min(w, h), g = c.getContext('2d');
  g.fillStyle = '#fff'; g.fillRect(0, 0, 360, 360);
  g.drawImage(src, (w - s) / 2, (h - s) / 2, s, s, 0, 0, 360, 360);
  return c.toDataURL('image/jpeg', 0.82);
}
function cameraShot() {
  return new Promise(async (res) => {
    const o = document.createElement('div'); o.className = 'overlay cam';
    o.innerHTML = `<div class="sheet"><video autoplay playsinline muted></video><div class="row3"><button class="pill shot">${noto('camera', 26)} Chụp</button><button class="pill close">Đóng</button></div></div>`;
    document.body.appendChild(o);
    let stream;
    const end = (d) => { stream && stream.getTracks().forEach((t) => t.stop()); o.remove(); res(d); };
    try { stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' }, audio: false }); $('video', o).srcObject = stream; }
    catch (e) { alert('Không mở được camera: ' + e.message); return end(null); }
    $('.close', o).onclick = () => end(null);
    $('.shot', o).onclick = () => { const v = $('video', o); end(toSquare(v, v.videoWidth, v.videoHeight)); };
  });
}

// ===== Giờ học =====
const session = { start: Date.now(), warned: false, extra: 0 };
function checkLockAtStart() {
  const until = +localStorage.getItem('hce-rest-until') || 0;
  if (until > Date.now()) { timeUp(true); return true; }
  return false;
}
let hiddenAt = 0;
document.addEventListener('visibilitychange', () => {
  if (document.hidden) hiddenAt = Date.now();
  else if (hiddenAt && Date.now() - hiddenAt > 30 * 60000 && !$('.overlay.locked')) { session.start = Date.now(); session.warned = false; session.extra = 0; }
});
setInterval(() => {
  if ($('.overlay.locked')) return;
  const used = (Date.now() - session.start) / 60000, lim = S.minutes + session.extra;
  if (!session.warned && used >= lim - 5 && lim >= 10) { session.warned = true; talkVi(LINES_VI.fiveLeft); }
  if (used >= lim) timeUp(false);
}, 5000);
async function timeUp(already) {
  if ($('.overlay.locked')) return;
  A.stopAll();
  if (!already && S.rest > 0) localStorage.setItem('hce-rest-until', String(Date.now() + S.rest * 60000));
  const o = document.createElement('div'); o.className = 'overlay locked';
  o.innerHTML = `<div class="sheet timeup"><div class="tstage"></div><h2>Hết giờ học rồi!</h2><p>Bé tắt máy, ra ngoài chơi thôi nào!</p><p class="en">Time's up! Let's go outside and play!</p>
    <button class="pill wide bye">${noto('waving-hand', 30)} Tạm biệt ếch</button>
    <button class="link more">Người lớn: cho học thêm 10 phút</button></div>`;
  document.body.appendChild(o);
  bubbleEl = null;
  frog.wander = true; frog.mount($('.tstage', o)); frog.happy();
  await A.sayVi(LINES_VI.timeUp, LINES.timeUpEn, (d) => frog.talk(d));
  $('.bye', o).onclick = async () => {
    await A.sayVi(LINES_VI.bye, LINES.bye, (d) => frog.talk(d));
    if (window.EchApp && window.EchApp.exit) window.EchApp.exit(); else o.querySelector('h2').textContent = 'Tạm biệt!';
  };
  $('.more', o).onclick = () => parentGate(() => {
    localStorage.removeItem('hce-rest-until');
    session.extra = (Date.now() - session.start) / 60000 - S.minutes + 10; session.warned = false;
    o.remove();
    const [n, a] = stack[stack.length - 1] || ['home'];
    show(n, a, false);
  });
}

// ===== Khởi động =====
async function start() {
  await loadUserWords();
  const unlock = () => { A.ac(); document.removeEventListener('pointerdown', unlock); };
  document.addEventListener('pointerdown', unlock);
  show('home');
  checkLockAtStart();
  // giọng tiếng Việt cần thời gian khởi tạo trên một số máy
  if (window.speechSynthesis) speechSynthesis.getVoices();
}
window.__app = { show, matches, S, session, timeUp, TOPICS, SONGS, STORIES };
start();
