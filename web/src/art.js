// Hình vẽ: emoji Noto (Apache 2.0) + hình tự vẽ bằng SVG.
import NOTO from './noto-subset.json';
import { COLORS } from './content.js';

export const EXTRA_ICONS = ['owl', 'basket', 'duck', 'frog', 'red-heart', 'bed', 'soap', 'toothbrush', 'open-book', 'school', 'star',
  'crescent-moon', 'sun-with-face', 'glowing-star', 'sparkles', 'party-popper', 'musical-notes', 'books', 'speaker-high-volume',
  'studio-microphone', 'gear', 'tulip', 'deciduous-tree', 'evergreen-tree', 'cloud', 'sunflower', 'butterfly', 'hibiscus', 'rainbow',
  'trophy', 'balloon', 'alarm-clock', 'red-apple', 'banana', 'grapes', 'lady-beetle', 'house-with-garden', 'teddy-bear', 'camera',
  'framed-picture', 'wastebasket', 'plus', 'pencil', 'speech-balloon', 'zzz', 'thinking-face', 'cherry-blossom', 'herb',
  'left-arrow', 'right-arrow', 'backhand-index-pointing-up', 'counterclockwise-arrows-button', 'stop-button', 'check-mark-button',
  'waving-hand', 'owl', 'leaf-fluttering-in-wind', 'princess', 'prince', 'crown', 'castle', 'birthday-cake', 'droplet', 'water-wave',
  'musical-note', 'sheaf-of-rice', 'cow', 'canoe', 'bell', 'ewe', 'fish', 'cloud'];

let uid = 0;
export function noto(name, size = 100) {
  const ic = NOTO[name];
  if (!ic) return `<svg viewBox="0 0 128 128" width="${size}" height="${size}"><circle cx="64" cy="64" r="50" fill="#ddd"/></svg>`;
  // đổi id trong gradient để nhiều hình trên một trang không đè nhau
  const p = 'n' + (uid++) + '_';
  const body = ic.body.replace(/id="([^"]+)"/g, `id="${p}$1"`).replace(/url\(#([^)]+)\)/g, `url(#${p}$1)`).replace(/href="#([^"]+)"/g, `href="#${p}$1"`);
  return `<svg viewBox="0 0 ${ic.width || 128} ${ic.height || 128}" width="${size}" height="${size}" class="ico">${body}</svg>`;
}
function notoInner(name, x, y, s) {
  const ic = NOTO[name];
  if (!ic) return '';
  const p = 'n' + (uid++) + '_';
  const body = ic.body.replace(/id="([^"]+)"/g, `id="${p}$1"`).replace(/url\(#([^)]+)\)/g, `url(#${p}$1)`).replace(/href="#([^"]+)"/g, `href="#${p}$1"`);
  return `<svg x="${x}" y="${y}" width="${s}" height="${s}" viewBox="0 0 ${ic.width || 128} ${ic.height || 128}">${body}</svg>`;
}

// ===== Trái cây tự vẽ =====
const DRAW = {
  pomelo: () => `<svg viewBox="0 0 128 128">
    <path d="M64 22 C70 8 86 6 96 10 C88 18 78 24 64 26Z" fill="#43a047" stroke="#2e7d32" stroke-width="3"/>
    <rect x="61" y="14" width="6" height="14" rx="3" fill="#6d4c41"/>
    <ellipse cx="64" cy="74" rx="52" ry="48" fill="#c5e15a" stroke="#7cb342" stroke-width="4"/>
    <ellipse cx="46" cy="58" rx="14" ry="9" fill="#fff" opacity=".45" transform="rotate(-30 46 58)"/>
    ${[[40, 90], [60, 100], [84, 92], [92, 70], [70, 80], [50, 74], [78, 56]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2" fill="#9ccc65"/>`).join('')}
  </svg>`,
  lychee: () => `<svg viewBox="0 0 128 128">
    <path d="M64 10 Q60 30 44 44 M64 10 Q70 34 86 46 M64 10 Q66 40 62 60" stroke="#6d4c41" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M64 12 C74 2 92 4 98 10 C88 16 76 18 64 14Z" fill="#66bb6a"/>
    ${[[42, 70], [86, 72], [62, 92]].map(([x, y]) => `<g><circle cx="${x}" cy="${y}" r="26" fill="#d32f2f" stroke="#8e1b1b" stroke-width="3"/>
      ${[[-10, -8], [6, -12], [12, 4], [-4, 6], [-12, 10], [4, 16], [16, -4], [-16, -2]].map(([a, b]) => `<circle cx="${x + a}" cy="${y + b}" r="3" fill="#b71c1c"/>`).join('')}
      <ellipse cx="${x - 9}" cy="${y - 10}" rx="7" ry="4" fill="#fff" opacity=".4"/></g>`).join('')}
  </svg>`,
  papaya: () => `<svg viewBox="0 0 128 128">
    <g transform="rotate(-25 64 64)">
      <ellipse cx="64" cy="64" rx="30" ry="54" fill="#ff9800" stroke="#ef6c00" stroke-width="4"/>
      <ellipse cx="64" cy="66" rx="16" ry="34" fill="#ffb74d"/>
      ${[...Array(14)].map((_, i) => `<circle cx="${58 + (i % 3) * 6}" cy="${40 + Math.floor(i / 3) * 11}" r="3.6" fill="#212121"/>`).join('')}
      <ellipse cx="50" cy="40" rx="5" ry="12" fill="#fff" opacity=".35"/>
    </g>
  </svg>`,
  dragonfruit: () => `<svg viewBox="0 0 128 128">
    <ellipse cx="64" cy="70" rx="42" ry="50" fill="#e91e63" stroke="#ad1457" stroke-width="4"/>
    ${[[30, 50, -40], [98, 50, 40], [26, 88, -70], [102, 88, 70], [50, 24, -15], [78, 24, 15], [64, 112, 180], [40, 112, -140], [88, 112, 140]].map(([x, y, r]) =>
      `<path d="M0 0 Q6 -14 0 -26 Q-6 -14 0 0Z" fill="#8bc34a" stroke="#558b2f" stroke-width="2" transform="translate(${x} ${y}) rotate(${r})"/>`).join('')}
    <ellipse cx="64" cy="72" rx="28" ry="34" fill="#fafafa"/>
    ${[...Array(22)].map((_, i) => `<circle cx="${46 + (i * 37) % 36}" cy="${48 + (i * 13) % 48}" r="1.8" fill="#212121"/>`).join('')}
  </svg>`,
  palette: () => `<svg viewBox="0 0 128 128">
    <path d="M64 12 C28 12 8 40 10 66 C12 96 38 116 62 116 C74 116 76 106 70 98 C64 90 70 82 80 82 L96 82 C112 82 120 70 118 56 C114 30 92 12 64 12Z" fill="#ffe0b2" stroke="#a1887f" stroke-width="4"/>
    <circle cx="36" cy="58" r="11" fill="#e53935"/><circle cx="56" cy="36" r="11" fill="#fdd835"/>
    <circle cx="84" cy="36" r="11" fill="#43a047"/><circle cx="100" cy="58" r="10" fill="#1e88e5"/>
    <circle cx="38" cy="88" r="10" fill="#8e24aa"/>
  </svg>`,
  kid: () => kidSvg(null, 128),
};

export function drawn(name, size = 100) {
  const f = DRAW[name];
  return f ? f().replace('<svg ', `<svg width="${size}" height="${size}" class="ico" `) : noto('frog', size);
}

// Vệt màu
export function colorBlob(name, size = 100) {
  const c = COLORS[name] ? COLORS[name].hex : name;
  const stroke = name === 'white' ? '#bdbdbd' : 'rgba(0,0,0,.18)';
  return `<svg viewBox="0 0 128 128" width="${size}" height="${size}" class="ico">
    <path d="M64 10 C86 8 98 24 112 30 C124 44 116 62 120 78 C124 100 102 118 80 116 C62 122 44 120 30 108 C12 96 6 78 12 60 C16 40 30 14 64 10Z" fill="${c}" stroke="${stroke}" stroke-width="4"/>
    <ellipse cx="44" cy="40" rx="14" ry="8" fill="#fff" opacity="${name === 'white' ? 0 : 0.35}" transform="rotate(-30 44 40)"/>
  </svg>`;
}

// Hình khối có mặt cười
export function shapeSvg(shape, color, size = 100, face = true) {
  const c = COLORS[color] ? COLORS[color].hex : color;
  const st = color === 'white' || color === 'yellow' ? '#8d6e00' : 'rgba(0,0,0,.35)';
  let d;
  switch (shape) {
    case 'circle': d = `<circle cx="64" cy="64" r="50"/>`; break;
    case 'square': d = `<rect x="16" y="16" width="96" height="96" rx="8"/>`; break;
    case 'rectangle': d = `<rect x="6" y="32" width="116" height="66" rx="8"/>`; break;
    case 'triangle': d = `<path d="M64 10 L120 112 L8 112Z" stroke-linejoin="round"/>`; break;
    case 'star': d = `<path d="M64 6 L80 44 L122 46 L89 72 L100 114 L64 90 L28 114 L39 72 L6 46 L48 44Z" stroke-linejoin="round"/>`; break;
    case 'heart': d = `<path d="M64 114 C30 88 6 70 8 42 C10 20 30 10 46 14 C56 16 62 24 64 30 C66 24 72 16 82 14 C98 10 118 20 120 42 C122 70 98 88 64 114Z"/>`; break;
    case 'oval': d = `<ellipse cx="64" cy="64" rx="56" ry="38"/>`; break;
    case 'diamond': d = `<path d="M64 6 L116 64 L64 122 L12 64Z" stroke-linejoin="round"/>`; break;
    default: d = `<circle cx="64" cy="64" r="50"/>`;
  }
  const fy = shape === 'triangle' ? 80 : shape === 'heart' ? 56 : 64;
  const f = face ? `<g fill="#222"><circle cx="52" cy="${fy - 6}" r="5"/><circle cx="76" cy="${fy - 6}" r="5"/></g>
    <circle cx="53.5" cy="${fy - 7.5}" r="1.6" fill="#fff"/><circle cx="77.5" cy="${fy - 7.5}" r="1.6" fill="#fff"/>
    <path d="M54 ${fy + 6} Q64 ${fy + 14} 74 ${fy + 6}" stroke="#222" stroke-width="3.5" fill="none" stroke-linecap="round"/>` : '';
  return `<svg viewBox="0 0 128 128" width="${size}" height="${size}" class="ico"><g fill="${c}" stroke="${st}" stroke-width="5">${d}</g>${f}</svg>`;
}

// ===== Bé (dạy bộ phận cơ thể) =====
export const BODY_SPOTS = {
  hair: [[100, 30, 30]], head: [[100, 66, 44]],
  eyes: [[83, 68, 10], [117, 68, 10]], ears: [[54, 72, 11], [146, 72, 11]],
  nose: [[100, 82, 8]], mouth: [[100, 96, 10]],
  shoulders: [[66, 130, 12], [134, 130, 12]], arms: [[50, 158, 12], [150, 158, 12]],
  hands: [[40, 192, 12], [160, 192, 12]], tummy: [[100, 168, 20]],
  legs: [[84, 228, 11], [116, 228, 11]], knees: [[84, 248, 9], [116, 248, 9]],
  feet: [[82, 278, 13], [118, 278, 13]], toes: [[70, 284, 8], [130, 284, 8]],
};
export function kidSvg(highlight, size = 200, opts = {}) {
  const skin = '#ffd1a9', line = '#8d5a3b';
  const hl = highlight && BODY_SPOTS[highlight] ? BODY_SPOTS[highlight].map(([x, y, r]) =>
    `<circle cx="${x}" cy="${y}" r="${r + 6}" fill="#fff59d" opacity=".55" stroke="#ff6f00" stroke-width="4" class="pulse"/>`).join('') : '';
  return `<svg viewBox="0 0 200 300" width="${size}" height="${size * 1.5}" class="ico kid" ${opts.id ? `id="${opts.id}"` : ''}>
    <g stroke="${line}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">
      <path d="M58 132 Q44 150 40 186" fill="none" stroke="${skin}" stroke-width="16"/>
      <path d="M142 132 Q156 150 160 186" fill="none" stroke="${skin}" stroke-width="16"/>
      <circle cx="40" cy="193" r="11" fill="${skin}"/><circle cx="160" cy="193" r="11" fill="${skin}"/>
      <rect x="76" y="214" width="16" height="58" rx="7" fill="${skin}"/><rect x="108" y="214" width="16" height="58" rx="7" fill="${skin}"/>
      <ellipse cx="80" cy="280" rx="17" ry="9" fill="${skin}"/><ellipse cx="120" cy="280" rx="17" ry="9" fill="${skin}"/>
      <path d="M62 126 Q100 112 138 126 L146 146 L130 150 L128 204 L72 204 L70 150 L54 146Z" fill="#4fc3f7"/>
      <path d="M70 200 L130 200 L132 226 L104 226 L100 214 L96 226 L68 226Z" fill="#1565c0"/>
      <rect x="92" y="106" width="16" height="16" fill="${skin}" stroke="none"/>
      <circle cx="54" cy="72" r="10" fill="${skin}"/><circle cx="146" cy="72" r="10" fill="${skin}"/>
      <circle cx="100" cy="68" r="44" fill="${skin}"/>
      <path d="M56 64 Q56 22 100 22 Q146 22 144 64 Q132 44 112 46 Q100 34 86 46 Q68 42 56 64Z" fill="#6d4c41"/>
    </g>
    <circle cx="83" cy="68" r="6" fill="#3e2723"/><circle cx="117" cy="68" r="6" fill="#3e2723"/>
    <circle cx="85" cy="66" r="2" fill="#fff"/><circle cx="119" cy="66" r="2" fill="#fff"/>
    <path d="M97 79 Q100 86 103 79" stroke="${line}" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M88 93 Q100 104 112 93" stroke="#c62828" stroke-width="4" fill="#ef9a9a" stroke-linecap="round"/>
    <ellipse cx="72" cy="86" rx="8" ry="5" fill="#ff8a80" opacity=".6"/><ellipse cx="128" cy="86" rx="8" ry="5" fill="#ff8a80" opacity=".6"/>
    <circle cx="100" cy="170" r="3" fill="#0d47a1" opacity=".5"/>
    <path d="M84 244 q0 6 0 8 M116 244 q0 6 0 8" stroke="${line}" stroke-width="2" opacity=".5"/>
    ${[66, 71, 76].map((x) => `<circle cx="${x}" cy="285" r="3" fill="#ffb98a" stroke="${line}" stroke-width="1.2"/>`).join('')}
    ${[124, 129, 134].map((x) => `<circle cx="${x}" cy="285" r="3" fill="#ffb98a" stroke="${line}" stroke-width="1.2"/>`).join('')}
    ${hl}
  </svg>`;
}

// Hình cho một mục: chuỗi 'noto:x', 'draw:x', 'color:x', 'shape:s:c', 'body:p', 'user:<dataurl>' hoặc mảng
// Ô chữ cái: chữ hoa + chữ thường, màu theo thứ tự chữ
const LETTER_COLORS = ['#e53935', '#1e88e5', '#fb8c00', '#43a047', '#8e24aa', '#00897b', '#d81b60'];
export function letterTile(L, size = 100) {
  const c = LETTER_COLORS[(L.charCodeAt(0) - 65) % LETTER_COLORS.length];
  return `<svg class="ico letter" width="${size}" height="${size}" viewBox="0 0 100 100"><rect x="4" y="4" width="92" height="92" rx="22" fill="${c}"/><rect x="11" y="11" width="78" height="78" rx="17" fill="#fff"/>` +
    `<text x="50" y="74" text-anchor="middle" font-family="'Baloo 2', sans-serif" font-weight="700" font-size="62" fill="${c}">${L}<tspan font-size="44" dx="2">${L.toLowerCase()}</tspan></text></svg>`;
}

export function pic(img, size = 100) {
  if (Array.isArray(img)) {
    return `<span class="combo" style="width:${size}px;height:${size}px">${pic(img[0], size * 0.78)}<span class="combo2">${pic(img[1], size * 0.5)}</span></span>`;
  }
  if (!img) return noto('frog', size);
  const [k, a, b] = img.split(':');
  if (k === 'noto') return noto(a, size);
  if (k === 'draw') return drawn(a, size);
  if (k === 'color') return colorBlob(a, size);
  if (k === 'shape') return shapeSvg(a, b, size);
  if (k === 'body') return kidSvg(a, size * 0.66);
  if (k === 'letter') return letterTile(a, size);
  if (k === 'user') return `<img src="${img.slice(5)}" width="${size}" height="${size}" class="ico userimg" alt="">`;
  return noto('frog', size);
}

// ===== Ếch 2D (cùng kiểu logo Xoay rubik cùng Ếch cốm) =====
export function frog2d(cx, cy, s = 1, pose = 'stand', opt = {}) {
  const k = '#3f8a0e';
  const body = opt.mom ? '#92dc3c' : '#7fd226', dark = opt.mom ? '#7ccb2c' : '#6cc01c';
  const air = pose === 'hop' ? -20 : 0;
  const closed = pose === 'happy' || pose === 'sleep';
  const eye = (x) => closed
    ? `<path d="M ${x - 16} ${-58} Q ${x} ${pose === 'sleep' ? -48 : -72} ${x + 16} ${-58}" fill="none" stroke="${k}" stroke-width="7" stroke-linecap="round"/>`
    : `<circle cx="${x}" cy="-60" r="30" fill="#fff"/><circle cx="${x + 8}" cy="${pose === 'think' ? -68 : -56}" r="19" fill="#2a1618"/><circle cx="${x + 13}" cy="${pose === 'think' ? -74 : -62}" r="5" fill="#fff"/>`;
  const arm = pose === 'wave'
    ? `<path d="M 80 30 Q 120 0 128 -40" fill="none" stroke="${k}" stroke-width="30" stroke-linecap="round"/><path d="M 80 30 Q 120 0 128 -40" fill="none" stroke="${dark}" stroke-width="18" stroke-linecap="round"/>
       <circle cx="128" cy="-46" r="16" fill="${dark}" stroke="${k}" stroke-width="6"/>`
    : pose === 'think'
      ? `<path d="M 60 50 Q 60 30 40 24" fill="none" stroke="${k}" stroke-width="28" stroke-linecap="round"/><path d="M 60 50 Q 60 30 40 24" fill="none" stroke="${dark}" stroke-width="16" stroke-linecap="round"/>`
      : '';
  const mouth = pose === 'happy' || pose === 'hop'
    ? `<path d="M -50 4 Q 0 60 50 4 Z" fill="#e53935" stroke="${k}" stroke-width="7" stroke-linejoin="round"/><path d="M -24 30 Q 0 46 24 30" fill="#ff8a80"/>`
    : pose === 'sleep' ? `<path d="M -20 14 Q 0 24 20 14" fill="none" stroke="${k}" stroke-width="7" stroke-linecap="round"/>`
      : `<path d="M -46 4 Q 0 46 46 4" fill="none" stroke="${k}" stroke-width="8" stroke-linecap="round"/>`;
  const legs = pose === 'hop'
    ? `<g fill="${dark}" stroke="${k}" stroke-width="6" stroke-linejoin="round"><ellipse cx="-70" cy="116" rx="22" ry="42" transform="rotate(25 -70 116)"/><ellipse cx="70" cy="116" rx="22" ry="42" transform="rotate(-25 70 116)"/></g>`
    : `<g stroke="${k}" stroke-width="7" stroke-linejoin="round"><ellipse cx="-86" cy="92" rx="40" ry="22" fill="${dark}"/><ellipse cx="86" cy="92" rx="40" ry="22" fill="${dark}"/></g>
       <g fill="${dark}" stroke="${k}" stroke-width="6" stroke-linejoin="round">
       <path d="M -70 96 q -14 26 -36 30 q 10 6 22 2 q 0 10 12 12 q 4 -10 2 -18 q 8 6 16 2 z"/>
       <path d="M 70 96 q 14 26 36 30 q -10 6 -22 2 q 0 10 -12 12 q -4 -10 -2 -18 q -8 6 -16 2 z"/></g>`;
  const bow = opt.mom ? `<g transform="translate(64 -104) rotate(15)"><path d="M0 0 L-26 -16 L-26 16Z M0 0 L26 -16 L26 16Z" fill="#ec407a" stroke="#ad1457" stroke-width="4" stroke-linejoin="round"/><circle r="8" fill="#f48fb1" stroke="#ad1457" stroke-width="4"/></g>` : '';
  const flip = opt.flip ? -1 : 1;
  return `<g transform="translate(${cx} ${cy + air * s}) scale(${s * flip} ${s})">
    ${pose !== 'hop' ? `<ellipse cx="0" cy="${118 - air}" rx="110" ry="14" fill="#000" opacity=".12"/>` : ''}
    ${legs}
    <g stroke="${k}" stroke-width="7" stroke-linejoin="round" stroke-linecap="round">
      <ellipse cx="0" cy="62" rx="92" ry="56" fill="${dark}"/>
      <ellipse cx="0" cy="0" rx="118" ry="72" fill="${body}"/>
      <circle cx="-62" cy="-58" r="44" fill="${body}"/><circle cx="62" cy="-58" r="44" fill="${body}"/>
    </g>
    <ellipse cx="0" cy="74" rx="58" ry="34" fill="#f2f55a"/>
    <ellipse cx="0" cy="10" rx="104" ry="58" fill="${body}"/>
    ${eye(-62)}${eye(62)}
    <ellipse cx="-76" cy="14" rx="17" ry="10" fill="#ff8fb0" opacity="0.85"/><ellipse cx="76" cy="14" rx="17" ry="10" fill="#ff8fb0" opacity="0.85"/>
    ${mouth}
    <circle cx="-12" cy="-22" r="3.5" fill="${k}"/><circle cx="12" cy="-22" r="3.5" fill="${k}"/>
    ${arm}${bow}
    ${pose === 'sleep' ? `<text x="90" y="-100" font-size="44" font-weight="800" fill="#5c6bc0" transform="scale(${flip} 1)">Z z z</text>` : ''}
    ${pose === 'think' ? `<text x="${flip > 0 ? 100 : -150}" y="-90" font-size="70" font-weight="800" fill="#ff7043" transform="scale(${flip} 1)">?</text>` : ''}
  </g>`;
}

// ===== Tranh truyện =====
const BG = {
  garden: () => `<rect width="400" height="260" fill="url(#sky)"/><circle class="a-pulse" cx="340" cy="44" r="26" fill="#ffeb3b"/>
    <path d="M0 170 Q100 140 200 165 T400 160 V260 H0Z" fill="#7cd36a"/><path d="M0 200 Q120 180 240 200 T400 195 V260 H0Z" fill="#5cb85c"/>
    ${notoInner('deciduous-tree', 14, 90, 90)}${notoInner('tulip', 120, 200, 34)}${notoInner('sunflower', 350, 190, 40)}<g class="a-flutter">${notoInner('butterfly', 230, 40, 30)}</g>`,
  house: () => `<rect width="400" height="260" fill="#fff3e0"/><rect y="200" width="400" height="60" fill="#d7a86e"/>
    <rect x="270" y="30" width="100" height="80" rx="6" fill="#bbdefb" stroke="#8d6e63" stroke-width="6"/><path d="M320 30 V110 M270 70 H370" stroke="#8d6e63" stroke-width="5"/>
    ${notoInner('framed-picture', 40, 30, 60)}`,
  morning: () => `<rect width="400" height="260" fill="url(#dawn)"/><path d="M0 180 Q80 120 170 170 Q260 110 400 170 V260 H0Z" fill="#8bc34a"/>
    <g class="a-drift">${notoInner('cloud', 40, 30, 60)}${notoInner('cloud', 200, 50, 46)}</g>`,
  road: () => `<rect width="400" height="260" fill="url(#sky)"/><path d="M0 160 H400 V260 H0Z" fill="#7cd36a"/>
    <path d="M150 260 L190 160 H230 L300 260Z" fill="#e0c097"/>${notoInner('evergreen-tree', 20, 100, 70)}<g class="a-drift">${notoInner('cloud', 60, 20, 50)}</g>`,
  pond: () => `<rect width="400" height="260" fill="url(#sky)"/><path d="M0 150 H400 V260 H0Z" fill="#7cd36a"/>
    <ellipse cx="200" cy="215" rx="190" ry="42" fill="#4fc3f7"/><ellipse cx="90" cy="214" rx="26" ry="8" fill="#43a047"/><ellipse cx="320" cy="226" rx="22" ry="7" fill="#43a047"/>
    ${notoInner('herb', 350, 120, 46)}${notoInner('cherry-blossom', 20, 130, 30)}`,
  class: () => `<rect width="400" height="260" fill="#fff8e1"/><rect y="210" width="400" height="50" fill="#bcaaa4"/>
    <rect x="120" y="24" width="180" height="92" rx="6" fill="#2e7d32" stroke="#8d6e63" stroke-width="8"/>
    <text x="210" y="88" font-size="44" text-anchor="middle" fill="#fff" font-family="Baloo 2, sans-serif" font-weight="700">A B C</text>`,
  room: () => `<rect width="400" height="260" fill="#e1f5fe"/><rect y="196" width="400" height="64" fill="#ffcc80"/>
    <ellipse cx="200" cy="232" rx="150" ry="22" fill="#f48fb1" opacity=".6"/>${notoInner('teddy-bear', 330, 140, 56)}`,
  night: () => `<rect width="400" height="260" fill="url(#nightsky)"/>${[[30, 30], [90, 70], [150, 24], [250, 60], [330, 100], [380, 30], [60, 120], [200, 110]].map(([x, y]) => `<circle class="a-twinkle" style="animation-delay:${(x % 7) / 4}s" cx="${x}" cy="${y}" r="2.5" fill="#fff9c4"/>`).join('')}
    <path d="M0 200 Q120 170 220 196 T400 190 V260 H0Z" fill="#2e5d3a"/>`,
  bath: () => `<rect width="400" height="260" fill="#e0f7fa"/>${[...Array(10)].map((_, i) => `<path d="M${i * 40} 0 V200" stroke="#b2ebf2" stroke-width="2"/>`).join('')}
    <rect y="200" width="400" height="60" fill="#80deea"/><rect x="250" y="120" width="120" height="30" rx="12" fill="#fff" stroke="#90a4ae" stroke-width="4"/>`,
  leafy: () => `<rect width="400" height="260" fill="url(#sky)"/><g class="a-drift">${notoInner('cloud', 30, 20, 60)}</g>
    <path d="M0 30 Q140 50 260 20 T400 36" stroke="#6d4c41" stroke-width="12" fill="none" stroke-linecap="round"/>
    ${[[40, 30], [120, 44], [200, 30], [330, 26]].map(([x, y], k) => `<ellipse cx="${x}" cy="${y + 18}" rx="22" ry="12" fill="${k % 2 ? '#66bb6a' : '#43a047'}" transform="rotate(${k * 30 - 30} ${x} ${y + 18})"/>`).join('')}
    <path d="M0 196 Q100 176 200 194 T400 190 V260 H0Z" fill="#7cd36a"/>
    <path d="M60 260 Q200 150 380 236" stroke="#558b2f" stroke-width="10" fill="none"/>
    ${[[110, 210], [170, 190], [250, 190], [320, 208]].map(([x, y], k) => `<ellipse cx="${x}" cy="${y}" rx="34" ry="16" fill="#8bc34a" stroke="#558b2f" stroke-width="3" transform="rotate(${k * 18 - 20} ${x} ${y})"/>`).join('')}`,
  castle: () => `<rect width="400" height="260" fill="url(#sky)"/><g class="a-drift">${notoInner('cloud', 250, 14, 60)}</g>
    ${notoInner('castle', 10, 20, 140)}<path d="M0 190 Q120 170 230 188 T400 182 V260 H0Z" fill="#81c784"/>
    <path d="M0 220 Q140 205 260 222 T400 218 V260 H0Z" fill="#66bb6a"/>${notoInner('tulip', 360, 196, 30)}${notoInner('hibiscus', 200, 214, 26)}`,
  party: () => `<rect width="400" height="260" fill="#fff8e1"/>
    ${[...Array(9)].map((_, k) => `<path d="M${k * 50} 0 l25 30 l25 -30" fill="${['#ef5350', '#ffca28', '#42a5f5', '#66bb6a'][k % 4]}"/>`).join('')}
    <path d="M0 0 Q200 40 400 0" stroke="#8d6e63" stroke-width="3" fill="none"/>
    <rect y="200" width="400" height="60" fill="#a5d6a7"/>
    <g class="a-bob">${notoInner('balloon', 20, 40, 56)}${notoInner('balloon', 340, 50, 48)}</g>`,
  bedroom: () => `<rect width="400" height="260" fill="#ede7f6"/><rect y="206" width="400" height="54" fill="#b39ddb"/>
    <rect x="40" y="30" width="90" height="70" rx="6" fill="#283593" stroke="#7e57c2" stroke-width="6"/>${notoInner('crescent-moon', 70, 40, 34)}`,
};
const ITEM_POS = {
  basket: [300, 150, 90], 'red-apple': [295, 120, 44], banana: [330, 112, 44], grapes: [312, 92, 44],
  'red-heart': [290, 50, 60], 'sun-with-face': [300, 20, 70], school: [280, 80, 100], 'crescent-moon': [310, 20, 60],
  star: [240, 40, 40], soap: [270, 80, 50], toothbrush: [280, 70, 60], 'open-book': [280, 120, 70], bed: [260, 120, 120],
  'leaf-fluttering-in-wind': [300, 70, 56], herb: [330, 150, 50], sparkles: [250, 30, 70], crown: [175, 20, 56],
  balloon: [320, 20, 60], 'birthday-cake': [300, 150, 70], 'party-popper': [40, 30, 56], 'musical-notes': [260, 30, 50],
  butterfly: [250, 60, 60], 'droplet': [300, 60, 34], 'water-wave': [40, 200, 50],
};
// chú sâu tự vẽ: các đốt tròn xanh, mặt cười, râu
function caterpillar(x, y, s = 1, sleep = false) {
  const seg = [0, 1, 2, 3, 4].map((i) => `<circle class="seg" style="animation-delay:${(i * 0.12).toFixed(2)}s" cx="${-i * 30}" cy="0" r="${22 - i * 1.5}" fill="${i % 2 ? '#9ccc65' : '#7cb342'}" stroke="#33691e" stroke-width="4"/>`).reverse().join('');
  const eyes = sleep
    ? '<path d="M6 -8 q6 5 12 0 M20 -8 q6 5 12 0" stroke="#1b2a10" stroke-width="3.5" fill="none" stroke-linecap="round"/>'
    : '<circle cx="12" cy="-8" r="6" fill="#fff"/><circle cx="26" cy="-8" r="6" fill="#fff"/><circle cx="14" cy="-7" r="3.4" fill="#1b2a10"/><circle cx="28" cy="-7" r="3.4" fill="#1b2a10"/>';
  return `<g transform="translate(${x} ${y}) scale(${s})" class="a-cat${sleep ? ' sleep' : ''}">
    ${seg}
    <g class="seg" style="animation-delay:-.12s"><circle cx="20" cy="0" r="25" fill="#aed581" stroke="#33691e" stroke-width="4"/>
    <path d="M12 -22 q-6 -18 -14 -22 M28 -22 q6 -18 14 -22" stroke="#33691e" stroke-width="4" fill="none" stroke-linecap="round"/>
    <circle cx="-2" cy="-44" r="5" fill="#ff7043"/><circle cx="42" cy="-44" r="5" fill="#ff7043"/>
    ${eyes}<path d="M10 6 q10 10 20 0" stroke="#1b2a10" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    <circle cx="6" cy="4" r="4" fill="#ff8fb0" opacity=".8"/><circle cx="34" cy="4" r="4" fill="#ff8fb0" opacity=".8"/></g>
    ${[0, 1, 2, 3].map((i) => `<path d="M${-i * 30 - 6} 18 v10 M${-i * 30 + 6} 18 v10" stroke="#33691e" stroke-width="4" stroke-linecap="round"/>`).join('')}
    ${sleep ? '<text x="40" y="-40" font-size="22" font-weight="800" fill="#5c6bc0">z z</text>' : ''}
  </g>`;
}
// nòng nọc: đầu tròn sẫm, đuôi uốn; legs = 0, 2, 4
function tadpole(x, y, s = 1, legs = 0) {
  const tail = legs === 4 ? 'M-18 0 q-14 -4 -22 2' : 'M-18 0 q-20 -14 -38 0 t-34 0';
  const lg = (legs >= 2 ? '<path d="M-14 12 l-10 14 M-4 14 l-4 16" stroke="#33421c" stroke-width="4" stroke-linecap="round"/>' : '')
    + (legs >= 4 ? '<path d="M10 12 l10 14 M16 8 l16 8" stroke="#33421c" stroke-width="4" stroke-linecap="round"/>' : '');
  const body = legs === 4 ? '#7cb342' : '#4e5b31';
  return `<g transform="translate(${x} ${y}) scale(${s})"><g class="a-swim">
    <path d="${tail}" stroke="${body}" stroke-width="${legs === 4 ? 8 : 9}" fill="none" stroke-linecap="round" class="tail"/>
    ${lg}<ellipse cx="0" cy="0" rx="24" ry="19" fill="${body}" stroke="#2c3518" stroke-width="3"/>
    <circle cx="10" cy="-6" r="6" fill="#fff"/><circle cx="12" cy="-6" r="3.2" fill="#111"/>
    <path d="M8 8 q6 4 12 0" stroke="#111" stroke-width="2.5" fill="none" stroke-linecap="round"/></g></g>`;
}
function item(name, i) {
  if (name === 'ball') return `<g transform="translate(${i ? 300 : 280} ${i ? 150 : 180})"><circle r="26" fill="#e53935" stroke="#b71c1c" stroke-width="4"/><path d="M-26 0 Q0 14 26 0" stroke="#fff" stroke-width="5" fill="none"/><ellipse cx="-9" cy="-11" rx="7" ry="4" fill="#fff" opacity=".5"/></g>`;
  if (name === 'goldball') return `<g transform="translate(${i ? 250 : 255} ${i ? 165 : 120})"><circle r="20" fill="#ffca28" stroke="#ef8f00" stroke-width="4"/><ellipse cx="-7" cy="-8" rx="6" ry="4" fill="#fff" opacity=".7"/><path d="M-20 0 Q0 10 20 0" stroke="#ef8f00" stroke-width="3" fill="none"/></g>`;
  if (name === 'well') return `<g transform="translate(320 150)"><ellipse cx="0" cy="0" rx="52" ry="14" fill="#37474f"/><path d="M-52 0 V60 Q0 76 52 60 V0" fill="#a1887f" stroke="#5d4037" stroke-width="5"/>${[0, 1, 2].map((r) => `<path d="M-52 ${r * 20 + 18} Q0 ${r * 20 + 32} 52 ${r * 20 + 18}" stroke="#795548" stroke-width="3" fill="none"/>`).join('')}<path d="M-46 0 V-70 M46 0 V-70 M-56 -70 L0 -100 L56 -70Z" stroke="#5d4037" stroke-width="7" fill="#e57373" stroke-linejoin="round"/></g>`;
  if (name === 'cocoon') return `<g transform="translate(300 40)"><path d="M0 0 V26" stroke="#6d4c41" stroke-width="4"/><g class="a-sway"><ellipse cx="0" cy="66" rx="24" ry="44" fill="#a1887f" stroke="#5d4037" stroke-width="5"/>${[0, 1, 2, 3].map((k) => `<path d="M-22 ${40 + k * 14} Q0 ${48 + k * 14} 22 ${40 + k * 14}" stroke="#6d4c41" stroke-width="3" fill="none"/>`).join('')}</g></g>`;
  if (name === 'eggs') return `<g transform="translate(250 200)">${[[0, 0], [22, -6], [44, 2], [12, 14], [34, 16], [56, 14], [-12, 12], [24, 30]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="11" fill="#e8f5e9" stroke="#90a4ae" stroke-width="3" opacity=".95"/><circle cx="${x}" cy="${y}" r="4.5" fill="#263238"/>`).join('')}</g>`;
  if (name === 'tadpole') return tadpole(270, 205, 0.9, 0);
  if (name === 'tadpole2') return tadpole(270, 205, 0.95, 2);
  if (name === 'froglet') return tadpole(270, 200, 1, 4);
  if (name === 'bluebox') return `<g transform="translate(280 130)"><rect width="90" height="66" rx="6" fill="#1e88e5" stroke="#0d47a1" stroke-width="5"/><path d="M-6 0 H96 L86 -16 H4Z" fill="#42a5f5" stroke="#0d47a1" stroke-width="5" stroke-linejoin="round"/></g>`;
  if (name === 'bed' ) return `<g transform="translate(250 130)"><rect x="0" y="20" width="130" height="50" rx="8" fill="#43a047" stroke="#1b5e20" stroke-width="5"/><rect x="0" y="0" width="16" height="80" rx="4" fill="#2e7d32"/><rect x="114" y="10" width="16" height="70" rx="4" fill="#2e7d32"/><rect x="18" y="8" width="40" height="18" rx="8" fill="#fff"/></g>`;
  if (name === 'bigstar') return `<g transform="translate(320 140)">${shapeSvg('star', 'yellow', 110, true).replace('<svg ', '<svg x="-55" y="-55" ')}</g>`;
  const p = ITEM_POS[name] || [250 + i * 40, 60, 50];
  return notoInner(name, p[0], p[1], p[2]);
}
// nhiều ếch con xếp hàng (truyện đếm số)
function frogCrowd(n) {
  const out = []; const per = n > 5 ? 5 : n;
  for (let k = 0; k < n; k++) {
    const row = k < per ? 0 : 1, col = row ? k - per : k, cnt = row ? n - per : per;
    const x = 200 + (col - (cnt - 1) / 2) * 62 + (row ? 0 : 0), y = row ? 222 : 168;
    out.push(`<g class="a-frog a-hopper" style="animation-delay:${(k * 0.17).toFixed(2)}s">${frog2d(x, y, 0.2, k === n - 1 ? 'wave' : 'happy', { flip: k % 2 === 1 })}</g>`);
  }
  return out.join('');
}
export function sceneSvg(page, prev) {
  const sc = page[2];
  const bg = (BG[sc.bg] || BG.garden)();
  let friend = '';
  const f = sc.friend;
  if (f === 'mom') friend = frog2d(300, 150, 0.42, 'happy', { mom: true, flip: true });
  else if (f === 'duck') friend = notoInner('duck', 250, 110, 100);
  else if (f === 'teacher') friend = notoInner('owl', 270, 100, 110);
  else if (f === 'cat') friend = caterpillar(sc.frog === 'none' ? 230 : 300, 205, 1.1);
  else if (f === 'cat-sleep') friend = caterpillar(290, 205, 1.1, true);
  else if (f === 'bfly') friend = `<g class="a-flutter">${notoInner('butterfly', 250, 40, 100)}</g>`;
  else if (f === 'princess') friend = notoInner('princess', 60, 90, 110);
  else if (f === 'prince') friend = notoInner('prince', 145, 80, 120);
  else if (f === 'royal') friend = notoInner('princess', 90, 90, 110) + notoInner('prince', 210, 80, 120);
  if (f && !['mom', 'bfly', 'cat', 'cat-sleep'].includes(f)) friend = `<g class="a-sway">${friend}</g>`;
  const old = new Set(prev && prev[2] && prev[2].items || []);
  const items = (sc.items || []).map((n, i) => `<g class="a-item${old.has(n) ? '' : ' new'}" style="animation-delay:${(i * 0.12).toFixed(2)}s,${(i * 0.4).toFixed(2)}s">${item(n, i)}</g>`).join('');
  const frogX = sc.frogX || (f === 'princess' ? 230 : f || (sc.items && sc.items.length) ? 130 : 200);
  const pose = sc.frog || 'stand';
  const hero = sc.frogs ? frogCrowd(sc.frogs) : pose === 'none' ? '' : `<g class="a-frog a-${pose}">${frog2d(frogX, pose === 'hop' ? 160 : 170, sc.frogS || 0.45, pose)}</g>`;
  return `<svg viewBox="0 0 400 260" class="scene" preserveAspectRatio="xMidYMid slice">
    <defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#81d4fa"/><stop offset="1" stop-color="#e1f5fe"/></linearGradient>
    <linearGradient id="dawn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffcc80"/><stop offset="1" stop-color="#fff3e0"/></linearGradient>
    <linearGradient id="nightsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a237e"/><stop offset="1" stop-color="#3949ab"/></linearGradient></defs>
    ${bg}${friend}${items}${hero}
  </svg>`;
}

export function storyCover(st, size = 140) {
  const ci = typeof st.cover === 'number' ? st.cover : st.cover === 'night' ? 5 : st.cover === 'ball' ? 0 : st.cover === 'hello' ? 2 : 4;
  return sceneSvg(st.pages[ci]).replace('class="scene"', `class="scene cover" width="${size * 1.54}" height="${size}"`);
}

// Ếch bóng kiểu hoạt hình 3D (tự vẽ, dùng cho logo): ếch xanh ngồi, mắt to long lanh, bụng vàng
export function glossyFrog(id = 'gf') {
  const G = (n) => `${id}${n}`;
  const leg = (sx) => `
    <g transform="translate(256 0) scale(${sx} 1)">
      <ellipse cx="-150" cy="392" rx="92" ry="66" fill="url(#${G('dk')})"/>
      <ellipse cx="-170" cy="372" rx="44" ry="20" fill="#fff" opacity=".22"/>
      <path d="M-120 446 C-170 448 -205 452 -226 452" stroke="url(#${G('dk')})" stroke-width="30" stroke-linecap="round" fill="none"/>
      <ellipse cx="-232" cy="452" rx="24" ry="14" fill="#6cc020"/>
      <ellipse cx="-196" cy="460" rx="20" ry="12" fill="#6cc020"/>
      <path d="M-62 300 C-74 350 -80 400 -84 438" stroke="#58ac18" stroke-width="46" stroke-linecap="round" fill="none"/>
      <path d="M-62 300 C-74 350 -80 400 -84 438" stroke="url(#${G('arm')})" stroke-width="38" stroke-linecap="round" fill="none"/>
      <path d="M-70 312 C-78 350 -82 380 -84 404" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".35" fill="none"/>
      <ellipse cx="-122" cy="456" rx="22" ry="12" fill="#6cc020" transform="rotate(-18 -122 456)"/>
      <ellipse cx="-88" cy="462" rx="20" ry="12" fill="#6cc020"/>
      <ellipse cx="-56" cy="458" rx="19" ry="11" fill="#6cc020" transform="rotate(18 -56 458)"/>
      <ellipse cx="-88" cy="446" rx="30" ry="16" fill="#6cc020"/>
    </g>`;
  const eye = (x) => `
    <circle cx="${x}" cy="128" r="76" fill="url(#${G('g')})"/>
    <circle cx="${x}" cy="134" r="60" fill="#fff"/>
    <circle cx="${x}" cy="134" r="60" fill="url(#${G('ew')})"/>
    <circle cx="${x}" cy="136" r="43" fill="url(#${G('pu')})"/>
    <circle cx="${x + 13}" cy="118" r="14" fill="#fff"/>
    <circle cx="${x - 16}" cy="154" r="6" fill="#fff" opacity=".85"/>
    <path d="M${x - 58} 112 A 66 66 0 0 1 ${x + 40} 70" stroke="#fff" stroke-width="7" stroke-linecap="round" fill="none" opacity=".35"/>`;
  return `<defs>
      <radialGradient id="${G('g')}" cx=".36" cy=".3" r=".8"><stop offset="0" stop-color="#b8f25a"/><stop offset=".55" stop-color="#7bcf22"/><stop offset="1" stop-color="#4c9a10"/></radialGradient>
      <radialGradient id="${G('dk')}" cx=".4" cy=".3" r=".85"><stop offset="0" stop-color="#9fe43c"/><stop offset=".6" stop-color="#6cbf1c"/><stop offset="1" stop-color="#438a0c"/></radialGradient>
      <linearGradient id="${G('arm')}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#9be63a"/><stop offset="1" stop-color="#6cbf1c"/></linearGradient>
      <radialGradient id="${G('bel')}" cx=".4" cy=".35" r=".75"><stop offset="0" stop-color="#fbffb0"/><stop offset=".6" stop-color="#e6ef4c"/><stop offset="1" stop-color="#c3cf1c"/></radialGradient>
      <radialGradient id="${G('pu')}" cx=".45" cy=".4" r=".7"><stop offset="0" stop-color="#5a3c40"/><stop offset=".7" stop-color="#241517"/><stop offset="1" stop-color="#0c0607"/></radialGradient>
      <radialGradient id="${G('ew')}" cx=".5" cy=".4" r=".62"><stop offset=".75" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#cfd8c8"/></radialGradient>
    </defs>
    ${leg(1)}${leg(-1)}
    <ellipse cx="256" cy="350" rx="118" ry="122" fill="url(#${G('g')})"/>
    <ellipse cx="256" cy="388" rx="68" ry="76" fill="url(#${G('bel')})"/>
    <ellipse cx="236" cy="350" rx="26" ry="14" fill="#fff" opacity=".35"/>
    ${leg(1).replace(/<ellipse cx="-150"[^>]*>|<ellipse cx="-170"[^>]*>|<path d="M-120[^>]*>|<ellipse cx="-232"[^>]*>|<ellipse cx="-196"[^>]*>/g, '')}${leg(-1).replace(/<ellipse cx="-150"[^>]*>|<ellipse cx="-170"[^>]*>|<path d="M-120[^>]*>|<ellipse cx="-232"[^>]*>|<ellipse cx="-196"[^>]*>/g, '')}
    <ellipse cx="256" cy="214" rx="178" ry="104" fill="url(#${G('g')})"/>
    <ellipse cx="196" cy="168" rx="70" ry="22" fill="#fff" opacity=".28" transform="rotate(-8 196 168)"/>
    ${eye(162)}${eye(350)}
    <ellipse cx="236" cy="196" rx="9" ry="6" fill="#3f8a0e"/><ellipse cx="276" cy="196" rx="9" ry="6" fill="#3f8a0e"/>
    <path d="M128 226 Q142 244 162 240 Q256 272 350 240 Q370 244 384 226" stroke="#2f6e08" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;
}

// Logo: ếch bóng ngồi trên nền xanh trời
export function logoSvg(opts = {}) {
  const bg = opts.bg !== false;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
    ${bg ? `<defs><linearGradient id="lg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bff0ff"/><stop offset="1" stop-color="#fff6c2"/></linearGradient></defs><rect width="512" height="512" rx="${opts.round ? 110 : 0}" fill="url(#lg)"/>` : ''}
    <g transform="translate(256 262) scale(${(opts.scale || 1) * 0.86}) translate(-256 -270)">
      <ellipse cx="256" cy="470" rx="200" ry="18" fill="#000" opacity=".1"/>
      ${glossyFrog(opts.id || 'lf')}
    </g>
  </svg>`;
}

// ===== Hoạt cảnh bài hát (tự vẽ) =====
const SKY_DEFS = `<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#81d4fa"/><stop offset="1" stop-color="#e1f5fe"/></linearGradient>
    <linearGradient id="dawn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffcc80"/><stop offset="1" stop-color="#fff3e0"/></linearGradient>
    <linearGradient id="nightsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a237e"/><stop offset="1" stop-color="#3949ab"/></linearGradient></defs>`;
function dancer(x, y, s, idle = 'stand') {
  return `<g class="dancer"><g class="pose-idle">${frog2d(x, y, s, idle)}</g><g class="pose-sing">${frog2d(x, y, s, idle === 'sleep' ? 'sleep' : 'happy')}</g></g>`;
}
export function songKid(part) {
  return kidSvg(part, 150).replace('<svg ', '<svg x="220" y="14" ');
}
export function songScene(id) {
  let body = '';
  if (id === 'twinkle') body = BG.night() + `<g class="a-star">${notoInner('glowing-star', 220, 14, 110)}</g>` + dancer(110, 175, 0.42);
  else if (id === 'head') body = BG.room() + `<g class="kidwrap">${songKid(null)}</g>` + dancer(110, 175, 0.42);
  else if (id === 'macdonald') body = BG.road() + notoInner('house-with-garden', 290, 70, 90) + notoInner('sheaf-of-rice', 350, 170, 40)
    + `<g class="a-sway beat-sway">${notoInner('cow', 200, 120, 96)}</g>` + dancer(95, 178, 0.38);
  else if (id === 'rowboat') body = BG.pond() + `<g class="a-rock">${dancer(200, 158, 0.3)}${notoInner('canoe', 108, 100, 180)}</g>`
    + `<g class="a-swim">${notoInner('fish', 300, 200, 40)}</g>`;
  else if (id === 'sleeping') body = BG.bedroom() + `<g class="a-ring">${notoInner('bell', 170, 16, 80)}</g>` + item('bed', 0) + dancer(318, 132, 0.26, 'sleep');
  else if (id === 'lamb') body = BG.garden() + `<g class="a-walk">${notoInner('ewe', 220, 120, 96)}</g>` + dancer(100, 178, 0.4);
  else body = BG.garden() + dancer(200, 175, 0.45);
  const notes = [[70, 120, 0], [300, 90, 0.7], [180, 60, 1.4]].map(([x, y, d]) => `<g class="a-note" style="animation-delay:${d}s">${notoInner('musical-note', x, y, 34)}</g>`).join('');
  return `<svg viewBox="0 0 400 260" class="scene songscene-svg" preserveAspectRatio="xMidYMid slice">${SKY_DEFS}${body}${notes}</svg>`;
}
