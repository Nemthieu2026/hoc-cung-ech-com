// Dựng bản web (PWA) cho iPhone/iPad: giọng đọc m4a, manifest, service worker
import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';
const W = '/home/user/hoc/web', OUT = '/home/user/hoc/webout', M4A = '/home/user/hoc/m4a';
const VERSION = /const VERSION = '([^']+)'/.exec(fs.readFileSync(W + '/src/main.js', 'utf8'))[1];
execSync(`node ${W}/build/build.mjs`, { stdio: 'inherit' });
execSync(`rm -rf ${OUT} && mkdir -p ${OUT} && cp -r ${W}/www/css ${W}/www/fonts ${W}/www/img ${W}/www/js ${OUT}/ && cp -r ${M4A} ${OUT}/audio`);
execSync(`python3 -c "
from PIL import Image
im=Image.open('/mnt/project-files/hoc-cung-ech-com/logo/logo-512.png').convert('RGBA')
bg=Image.new('RGBA',im.size,(255,255,255,255)); bg.alpha_composite(im); bg=bg.convert('RGB')
for n in (180,192,512): bg.resize((n,n),Image.LANCZOS).save('${OUT}/img/icon-%d.png'%n)
"`);
fs.writeFileSync(OUT + '/manifest.webmanifest', JSON.stringify({
  name: 'Học cùng ếch cốm', short_name: 'Ếch cốm', start_url: './', scope: './', display: 'standalone', orientation: 'portrait',
  background_color: '#e8f8e0', theme_color: '#2fbf5a', lang: 'vi',
  icons: [{ src: 'img/icon-192.png', sizes: '192x192', type: 'image/png' }, { src: 'img/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any maskable' }],
}, null, 1));
let html = fs.readFileSync(W + '/www/index.html', 'utf8');
html = html.replace('<link rel="icon" href="img/icon-192.png">', `<link rel="icon" href="img/icon-192.png">
<link rel="manifest" href="manifest.webmanifest">
<link rel="apple-touch-icon" href="img/icon-180.png">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="default">
<meta name="apple-mobile-web-app-title" content="Ếch cốm">
<script>window.__AUDIO_EXT = 'm4a';</script>`);
html = html.replace('<script src="js/app.js"></script>', `<script src="js/app.js?v=${VERSION}"></script>
<script>if ('serviceWorker' in navigator) window.addEventListener('load', function () { navigator.serviceWorker.register('sw.js'); });</script>`);
fs.writeFileSync(OUT + '/index.html', html);
// service worker: lưu sẵn phần chính; giọng đọc lưu dần khi nghe (chạy được khi không có mạng)
const core = ['./', 'index.html', `js/app.js?v=${VERSION}`, 'css/app.css', 'fonts/baloo-latin.woff2', 'fonts/baloo-vi.woff2', 'img/icon-192.png', 'img/icon-180.png', 'img/icon-512.png', 'manifest.webmanifest'];
fs.writeFileSync(OUT + '/sw.js', `const CACHE = 'hoc-cung-ech-com-${VERSION}';
const CORE = ${JSON.stringify(core)};
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(CORE)).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request).then((hit) => hit || fetch(e.request).then((r) => {
    if (r && r.ok && new URL(e.request.url).origin === location.origin) { const cp = r.clone(); caches.open(CACHE).then((c) => c.put(e.request, cp)); }
    return r;
  }).catch(() => caches.match('index.html'))));
});
`);
fs.writeFileSync(OUT + '/.nojekyll', '');
console.log('web', VERSION, execSync(`du -sh ${OUT}`).toString().trim(), execSync(`find ${OUT}/audio -name '*.m4a' | wc -l`).toString().trim(), 'm4a');
