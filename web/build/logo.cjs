var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// src/content.js
var COLORS = {
  red: { vi: "m\xE0u \u0111\u1ECF", hex: "#e53935" },
  blue: { vi: "m\xE0u xanh d\u01B0\u01A1ng", hex: "#1e88e5" },
  yellow: { vi: "m\xE0u v\xE0ng", hex: "#fdd835" },
  green: { vi: "m\xE0u xanh l\xE1", hex: "#43a047" },
  orange: { vi: "m\xE0u cam", hex: "#fb8c00" },
  purple: { vi: "m\xE0u t\xEDm", hex: "#8e24aa" },
  pink: { vi: "m\xE0u h\u1ED3ng", hex: "#f06292" },
  white: { vi: "m\xE0u tr\u1EAFng", hex: "#ffffff" },
  black: { vi: "m\xE0u \u0111en", hex: "#212121" },
  brown: { vi: "m\xE0u n\xE2u", hex: "#795548" }
};
var SHAPES = {
  circle: "h\xECnh tr\xF2n",
  square: "h\xECnh vu\xF4ng",
  triangle: "h\xECnh tam gi\xE1c",
  rectangle: "h\xECnh ch\u1EEF nh\u1EADt",
  star: "ng\xF4i sao",
  heart: "tr\xE1i tim",
  oval: "h\xECnh b\u1EA7u d\u1EE5c",
  diamond: "h\xECnh thoi"
};
var w = (en, vi, img, extra = {}) => ({ en, vi, img, ...extra });
var TOPICS = [
  {
    id: "letters",
    en: "ABC",
    vi: "Ch\u1EEF c\xE1i ABC",
    icon: "letter:A",
    color: "#f48fb1",
    words: [
      ["A", "ant", "con ki\u1EBFn", "noto:ant"],
      ["B", "bear", "con g\u1EA5u", "noto:bear"],
      ["C", "cat", "con m\xE8o", "noto:cat-face"],
      ["D", "dog", "con ch\xF3", "noto:dog-face"],
      ["E", "elephant", "con voi", "noto:elephant"],
      ["F", "frog", "con \u1EBFch", "noto:frog"],
      ["G", "giraffe", "h\u01B0\u01A1u cao c\u1ED5", "noto:giraffe"],
      ["H", "horse", "con ng\u1EF1a", "noto:horse-face"],
      ["I", "ice cream", "que kem", "noto:ice-cream"],
      ["J", "jellyfish", "con s\u1EE9a", "noto:jellyfish"],
      ["K", "kangaroo", "chu\u1ED9t t\xFAi", "noto:kangaroo"],
      ["L", "lion", "s\u01B0 t\u1EED", "noto:lion"],
      ["M", "monkey", "con kh\u1EC9", "noto:monkey-face"],
      ["N", "nest", "t\u1ED5 chim", "noto:nest-with-eggs"],
      ["O", "octopus", "b\u1EA1ch tu\u1ED9c", "noto:octopus"],
      ["P", "penguin", "chim c\xE1nh c\u1EE5t", "noto:penguin"],
      ["Q", "queen", "n\u1EEF ho\xE0ng", "noto:princess"],
      ["R", "rabbit", "con th\u1ECF", "noto:rabbit-face"],
      ["S", "shark", "c\xE1 m\u1EADp", "noto:shark"],
      ["T", "turtle", "con r\xF9a", "noto:turtle"],
      ["U", "umbrella", "c\xE1i \xF4", "noto:umbrella"],
      ["V", "violin", "\u0111\xE0n vi-\xF4-l\xF4ng", "noto:violin"],
      ["W", "whale", "c\xE1 voi", "noto:spouting-whale"],
      ["X", "fox", "con c\xE1o", "noto:fox"],
      ["Y", "yo-yo", "\u0111\u1ED3 ch\u01A1i yo-yo", "noto:yo-yo"],
      ["Z", "zebra", "ng\u1EF1a v\u1EB1n", "noto:zebra"]
    ].map(([L, en, vi, img]) => w(en, vi, img, {
      letter: L,
      say: `${L}. ${en[0].toUpperCase() + en.slice(1)}.`,
      q: `Find the letter ${L}.`,
      qvi: `T\xECm ch\u1EEF ${L}`,
      qimg: `letter:${L}`
    }))
  },
  {
    id: "animals",
    en: "Animals",
    vi: "Con v\u1EADt",
    icon: "noto:spouting-whale",
    color: "#90caf9",
    words: [
      w("shark", "c\xE1 m\u1EADp", "noto:shark"),
      w("whale", "c\xE1 voi", "noto:spouting-whale"),
      w("frog", "con \u1EBFch", "noto:frog"),
      w("crab", "con cua", "noto:crab"),
      w("dog", "con ch\xF3", "noto:dog-face"),
      w("cat", "con m\xE8o", "noto:cat-face"),
      w("elephant", "con voi", "noto:elephant"),
      w("fish", "con c\xE1", "noto:tropical-fish"),
      w("bird", "con chim", "noto:bird"),
      w("duck", "con v\u1ECBt", "noto:duck"),
      w("chicken", "con g\xE0", "noto:chicken"),
      w("cow", "con b\xF2", "noto:cow-face"),
      w("pig", "con l\u1EE3n", "noto:pig-face"),
      w("monkey", "con kh\u1EC9", "noto:monkey-face"),
      w("lion", "s\u01B0 t\u1EED", "noto:lion"),
      w("tiger", "con h\u1ED5", "noto:tiger-face"),
      w("rabbit", "con th\u1ECF", "noto:rabbit-face"),
      w("bear", "con g\u1EA5u", "noto:bear"),
      w("butterfly", "con b\u01B0\u1EDBm", "noto:butterfly"),
      w("turtle", "con r\xF9a", "noto:turtle")
    ]
  },
  {
    id: "fruits",
    en: "Fruits",
    vi: "Tr\xE1i c\xE2y",
    icon: "noto:red-apple",
    color: "#ff8a80",
    words: [
      w("apple", "qu\u1EA3 t\xE1o", "noto:red-apple"),
      w("pear", "qu\u1EA3 l\xEA", "noto:pear"),
      w("grapes", "ch\xF9m nho", "noto:grapes", { plural: true }),
      w("pomelo", "qu\u1EA3 b\u01B0\u1EDFi", "draw:pomelo"),
      w("lychee", "qu\u1EA3 v\u1EA3i", "draw:lychee"),
      w("mango", "qu\u1EA3 xo\xE0i", "noto:mango"),
      w("banana", "qu\u1EA3 chu\u1ED1i", "noto:banana"),
      w("orange", "qu\u1EA3 cam", "noto:tangerine"),
      w("watermelon", "qu\u1EA3 d\u01B0a h\u1EA5u", "noto:watermelon"),
      w("strawberry", "qu\u1EA3 d\xE2u t\xE2y", "noto:strawberry"),
      w("pineapple", "qu\u1EA3 d\u1EE9a", "noto:pineapple"),
      w("coconut", "qu\u1EA3 d\u1EEBa", "noto:coconut"),
      w("papaya", "qu\u1EA3 \u0111u \u0111\u1EE7", "draw:papaya"),
      w("dragon fruit", "qu\u1EA3 thanh long", "draw:dragonfruit"),
      w("lemon", "qu\u1EA3 chanh", "noto:lemon")
    ]
  },
  {
    id: "colors",
    en: "Colors",
    vi: "M\xE0u s\u1EAFc",
    icon: "draw:palette",
    color: "#ffd54f",
    words: Object.entries(COLORS).map(([en, c]) => w(en, c.vi, "color:" + en, { q: `Which one is ${en}?` }))
  },
  {
    id: "shapes",
    en: "Shapes",
    vi: "H\xECnh d\u1EA1ng",
    icon: "shape:star:yellow",
    color: "#81d4fa",
    words: [
      ...Object.entries(SHAPES).map(([en, vi]) => w(en, vi, `shape:${en}:${{ circle: "red", square: "blue", triangle: "green", rectangle: "orange", star: "yellow", heart: "pink", oval: "purple", diamond: "blue" }[en]}`)),
      ...[["red", "circle"], ["blue", "square"], ["yellow", "star"], ["green", "triangle"], ["pink", "heart"], ["purple", "oval"], ["orange", "rectangle"], ["brown", "diamond"]].map(([c, s]) => w(`${c} ${s}`, `${SHAPES[s]} ${COLORS[c].vi}`, `shape:${s}:${c}`, { combo: true }))
    ]
  },
  {
    id: "people",
    en: "Family & Friends",
    vi: "Gia \u0111\xECnh, b\u1EA1n b\xE8",
    icon: "noto:family-man-woman-girl-boy",
    color: "#ce93d8",
    words: [
      w("family", "gia \u0111\xECnh", "noto:family-man-woman-girl-boy", { q: "Where is the family?" }),
      w("father", "b\u1ED1", "noto:man", { q: "Where is Father?" }),
      w("mother", "m\u1EB9", "noto:woman", { q: "Where is Mother?" }),
      w("brother", "anh trai, em trai", "noto:boy", { q: "Where is the brother?" }),
      w("sister", "ch\u1ECB g\xE1i, em g\xE1i", "noto:girl", { q: "Where is the sister?" }),
      w("grandfather", "\xF4ng", "noto:old-man", { q: "Where is Grandfather?" }),
      w("grandmother", "b\xE0", "noto:old-woman", { q: "Where is Grandmother?" }),
      w("baby", "em b\xE9", "noto:baby", { q: "Where is the baby?" }),
      w("teacher", "c\xF4 gi\xE1o", "noto:woman-teacher", { q: "Where is the teacher?" }),
      w("friend", "b\u1EA1n", "noto:people-hugging", { q: "Where is my friend?" }),
      w("classmate", "b\u1EA1n c\xF9ng l\u1EDBp", "noto:student", { q: "Where is the classmate?" })
    ]
  },
  {
    id: "body",
    en: "My Body",
    vi: "C\u01A1 th\u1EC3 b\xE9",
    icon: "draw:kid",
    color: "#ffcc80",
    words: [
      w("hair", "t\xF3c", "body:hair"),
      w("head", "\u0111\u1EA7u", "body:head"),
      w("eyes", "m\u1EAFt", "body:eyes", { plural: true }),
      w("ears", "tai", "body:ears", { plural: true }),
      w("nose", "m\u0169i", "body:nose"),
      w("mouth", "mi\u1EC7ng", "body:mouth"),
      w("shoulders", "vai", "body:shoulders", { plural: true }),
      w("arms", "c\xE1nh tay", "body:arms", { plural: true }),
      w("hands", "b\xE0n tay", "body:hands", { plural: true }),
      w("tummy", "b\u1EE5ng", "body:tummy"),
      w("legs", "ch\xE2n", "body:legs", { plural: true }),
      w("knees", "\u0111\u1EA7u g\u1ED1i", "body:knees", { plural: true }),
      w("feet", "b\xE0n ch\xE2n", "body:feet", { plural: true }),
      w("toes", "ng\xF3n ch\xE2n", "body:toes", { plural: true })
    ].map((x) => ({ ...x, q: `Touch the ${x.en}!` }))
  },
  {
    id: "greetings",
    en: "Hello & Thank you",
    vi: "Ch\xE0o h\u1ECFi, c\u1EA3m \u01A1n",
    icon: "noto:waving-hand",
    color: "#a5d6a7",
    words: [
      w("Hello!", "Xin ch\xE0o!", "noto:waving-hand"),
      w("Good morning!", "Ch\xE0o bu\u1ED5i s\xE1ng!", "noto:sunrise"),
      w("Good afternoon!", "Ch\xE0o bu\u1ED5i chi\u1EC1u!", "noto:sun-with-face"),
      w("Good night!", "Ch\xFAc ng\u1EE7 ngon!", "noto:night-with-stars"),
      w("Goodbye!", "T\u1EA1m bi\u1EC7t!", ["noto:house", "noto:waving-hand"]),
      w("See you later!", "H\u1EB9n g\u1EB7p l\u1EA1i!", ["noto:school", "noto:smiling-face-with-smiling-eyes"]),
      w("Thank you!", "C\u1EA3m \u01A1n!", "noto:folded-hands"),
      w("You're welcome!", "Kh\xF4ng c\xF3 g\xEC!", "noto:smiling-face-with-open-hands"),
      w("I'm sorry.", "Con xin l\u1ED7i.", "noto:person-bowing"),
      w("Please.", "L\xE0m \u01A1n, vui l\xF2ng.", "noto:heart-hands"),
      w("How are you?", "B\u1EA1n c\xF3 kh\u1ECFe kh\xF4ng?", ["noto:speech-balloon", "noto:slightly-smiling-face"]),
      w("I'm fine, thank you.", "M\xECnh kh\u1ECFe, c\u1EA3m \u01A1n b\u1EA1n.", "noto:grinning-face"),
      w("What's your name?", "B\u1EA1n t\xEAn l\xE0 g\xEC?", ["noto:speech-balloon", "noto:identification-card"]),
      w("My name is Froggy.", "T\xEAn m\xECnh l\xE0 \u1EBEch C\u1ED1m.", "noto:frog")
    ].map((x) => ({ ...x, phrase: true, q: `Which one is "${x.en.replace(/[.!]$/, "")}"?`, qSay: `Which one means: ${x.en}` }))
  }
];

// src/art.js
function glossyFrog(id = "gf") {
  const G = (n) => `${id}${n}`;
  const leg = (sx) => `
    <g transform="translate(256 0) scale(${sx} 1)">
      <ellipse cx="-150" cy="392" rx="92" ry="66" fill="url(#${G("dk")})"/>
      <ellipse cx="-170" cy="372" rx="44" ry="20" fill="#fff" opacity=".22"/>
      <path d="M-120 446 C-170 448 -205 452 -226 452" stroke="url(#${G("dk")})" stroke-width="30" stroke-linecap="round" fill="none"/>
      <ellipse cx="-232" cy="452" rx="24" ry="14" fill="#6cc020"/>
      <ellipse cx="-196" cy="460" rx="20" ry="12" fill="#6cc020"/>
      <path d="M-62 300 C-74 350 -80 400 -84 438" stroke="#58ac18" stroke-width="46" stroke-linecap="round" fill="none"/>
      <path d="M-62 300 C-74 350 -80 400 -84 438" stroke="url(#${G("arm")})" stroke-width="38" stroke-linecap="round" fill="none"/>
      <path d="M-70 312 C-78 350 -82 380 -84 404" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".35" fill="none"/>
      <ellipse cx="-122" cy="456" rx="22" ry="12" fill="#6cc020" transform="rotate(-18 -122 456)"/>
      <ellipse cx="-88" cy="462" rx="20" ry="12" fill="#6cc020"/>
      <ellipse cx="-56" cy="458" rx="19" ry="11" fill="#6cc020" transform="rotate(18 -56 458)"/>
      <ellipse cx="-88" cy="446" rx="30" ry="16" fill="#6cc020"/>
    </g>`;
  const eye = (x) => `
    <circle cx="${x}" cy="128" r="76" fill="url(#${G("g")})"/>
    <circle cx="${x}" cy="134" r="60" fill="#fff"/>
    <circle cx="${x}" cy="134" r="60" fill="url(#${G("ew")})"/>
    <circle cx="${x}" cy="136" r="43" fill="url(#${G("pu")})"/>
    <circle cx="${x + 13}" cy="118" r="14" fill="#fff"/>
    <circle cx="${x - 16}" cy="154" r="6" fill="#fff" opacity=".85"/>
    <path d="M${x - 58} 112 A 66 66 0 0 1 ${x + 40} 70" stroke="#fff" stroke-width="7" stroke-linecap="round" fill="none" opacity=".35"/>`;
  return `<defs>
      <radialGradient id="${G("g")}" cx=".36" cy=".3" r=".8"><stop offset="0" stop-color="#b8f25a"/><stop offset=".55" stop-color="#7bcf22"/><stop offset="1" stop-color="#4c9a10"/></radialGradient>
      <radialGradient id="${G("dk")}" cx=".4" cy=".3" r=".85"><stop offset="0" stop-color="#9fe43c"/><stop offset=".6" stop-color="#6cbf1c"/><stop offset="1" stop-color="#438a0c"/></radialGradient>
      <linearGradient id="${G("arm")}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#9be63a"/><stop offset="1" stop-color="#6cbf1c"/></linearGradient>
      <radialGradient id="${G("bel")}" cx=".4" cy=".35" r=".75"><stop offset="0" stop-color="#fbffb0"/><stop offset=".6" stop-color="#e6ef4c"/><stop offset="1" stop-color="#c3cf1c"/></radialGradient>
      <radialGradient id="${G("pu")}" cx=".45" cy=".4" r=".7"><stop offset="0" stop-color="#5a3c40"/><stop offset=".7" stop-color="#241517"/><stop offset="1" stop-color="#0c0607"/></radialGradient>
      <radialGradient id="${G("ew")}" cx=".5" cy=".4" r=".62"><stop offset=".75" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#cfd8c8"/></radialGradient>
    </defs>
    ${leg(1)}${leg(-1)}
    <ellipse cx="256" cy="350" rx="118" ry="122" fill="url(#${G("g")})"/>
    <ellipse cx="256" cy="388" rx="68" ry="76" fill="url(#${G("bel")})"/>
    <ellipse cx="236" cy="350" rx="26" ry="14" fill="#fff" opacity=".35"/>
    ${leg(1).replace(/<ellipse cx="-150"[^>]*>|<ellipse cx="-170"[^>]*>|<path d="M-120[^>]*>|<ellipse cx="-232"[^>]*>|<ellipse cx="-196"[^>]*>/g, "")}${leg(-1).replace(/<ellipse cx="-150"[^>]*>|<ellipse cx="-170"[^>]*>|<path d="M-120[^>]*>|<ellipse cx="-232"[^>]*>|<ellipse cx="-196"[^>]*>/g, "")}
    <ellipse cx="256" cy="214" rx="178" ry="104" fill="url(#${G("g")})"/>
    <ellipse cx="196" cy="168" rx="70" ry="22" fill="#fff" opacity=".28" transform="rotate(-8 196 168)"/>
    ${eye(162)}${eye(350)}
    <ellipse cx="236" cy="196" rx="9" ry="6" fill="#3f8a0e"/><ellipse cx="276" cy="196" rx="9" ry="6" fill="#3f8a0e"/>
    <path d="M128 226 Q142 244 162 240 Q256 272 350 240 Q370 244 384 226" stroke="#2f6e08" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;
}
function logoSvg(opts = {}) {
  const bg = opts.bg !== false;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
    ${bg ? `<defs><linearGradient id="lg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bff0ff"/><stop offset="1" stop-color="#fff6c2"/></linearGradient></defs><rect width="512" height="512" rx="${opts.round ? 110 : 0}" fill="url(#lg)"/>` : ""}
    <g transform="translate(256 262) scale(${(opts.scale || 1) * 0.86}) translate(-256 -270)">
      <ellipse cx="256" cy="470" rx="200" ry="18" fill="#000" opacity=".1"/>
      ${glossyFrog(opts.id || "lf")}
    </g>
  </svg>`;
}

// build/logo-entry.js
var import_fs = __toESM(require("fs"));
var import_resvg_js = require("@resvg/resvg-js");
var out = process.argv[2];
var render = (svg, size, file) => {
  const r = new import_resvg_js.Resvg(svg, { fitTo: { mode: "width", value: size }, font: { loadSystemFonts: true } });
  import_fs.default.writeFileSync(file, r.render().asPng());
};
import_fs.default.mkdirSync(out, { recursive: true });
import_fs.default.writeFileSync(out + "/logo.svg", logoSvg({ round: true }));
render(logoSvg({ round: true }), 512, out + "/logo-512.png");
render(logoSvg({ round: true }), 192, out + "/icon-192.png");
var dens = { mdpi: 1, hdpi: 1.5, xhdpi: 2, xxhdpi: 3, xxxhdpi: 4 };
for (const [d, k] of Object.entries(dens)) {
  import_fs.default.mkdirSync(`${out}/res/mipmap-${d}`, { recursive: true });
  render(logoSvg({ round: false, scale: 1 }), Math.round(48 * k), `${out}/res/mipmap-${d}/ic_launcher.png`);
  render(logoSvg({ bg: false, scale: 0.74 }), Math.round(108 * k), `${out}/res/mipmap-${d}/ic_launcher_fg.png`);
}
console.log("ok");
