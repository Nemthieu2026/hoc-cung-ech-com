// Dựng web app: lấy tập emoji cần dùng, chép giọng đọc, đóng gói JS
import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';
import * as esbuild from 'esbuild';
const W = path.resolve('.');
const AUDIO = process.env.AUDIO || '/home/user/hoc/audio';
const icons = JSON.parse(fs.readFileSync(W + '/node_modules/@iconify-json/noto/icons.json', 'utf8'));
const src = ['content.js', 'art.js', 'main.js'].map((f) => fs.readFileSync(W + '/src/' + f, 'utf8')).join('\n');
const names = new Set();
for (const m of src.matchAll(/noto[:(]['"]?([a-z0-9-]+)/g)) names.add(m[1]);
const extra = /EXTRA_ICONS = \[([\s\S]*?)\];/.exec(src)[1];
for (const m of extra.matchAll(/'([a-z0-9-]+)'/g)) names.add(m[1]);
// các món đồ trong truyện
for (const m of src.matchAll(/items: \[([^\]]*)\]/g)) for (const k of m[1].matchAll(/'([a-z0-9-]+)'/g)) names.add(k[1]);
const out = {}; const miss = [];
for (const n of names) {
  const real = icons.icons[n] ? n : icons.aliases && icons.aliases[n] ? icons.aliases[n].parent : null;
  if (!real) { miss.push(n); continue; }
  const ic = icons.icons[real];
  out[n] = { body: ic.body, width: ic.width || icons.width, height: ic.height || icons.height };
}
console.log('emoji:', Object.keys(out).length, 'thiếu:', miss.filter((x) => !['ball', 'bluebox', 'bigstar', 'x', 'name'].includes(x)).join(' '));
fs.writeFileSync(W + '/src/noto-subset.json', JSON.stringify(out));
fs.copyFileSync(AUDIO + '/manifest.json', W + '/src/audio-manifest.json');
const CRED = '/home/user/hoc/real/credits.json';
fs.writeFileSync(W + '/src/real-credits.json', fs.existsSync(CRED) && fs.existsSync(AUDIO + '/real.json') ? fs.readFileSync(CRED) : '[]');
fs.writeFileSync(W + '/src/real-manifest.json', fs.existsSync(AUDIO + '/real.json') ? fs.readFileSync(AUDIO + '/real.json') : '{}');
execSync(`rm -rf ${W}/www/audio && cp -r ${AUDIO} ${W}/www/audio && rm -f ${W}/www/audio/manifest.json ${W}/www/audio/real.json`);
await esbuild.build({ entryPoints: [W + '/src/main.js'], bundle: true, minify: true, format: 'iife', target: ['chrome80', 'safari15'], outfile: W + '/www/js/app.js', loader: { '.json': 'json' }, legalComments: 'none' });
console.log('app.js', (fs.statSync(W + '/www/js/app.js').size / 1024).toFixed(0), 'KB');
