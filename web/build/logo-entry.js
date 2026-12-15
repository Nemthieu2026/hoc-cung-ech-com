import { logoSvg } from '../src/art.js';
import fs from 'fs';
import { Resvg } from '@resvg/resvg-js';
const out = process.argv[2];
const render = (svg, size, file) => {
  const r = new Resvg(svg, { fitTo: { mode: 'width', value: size }, font: { loadSystemFonts: true } });
  fs.writeFileSync(file, r.render().asPng());
};
fs.mkdirSync(out, { recursive: true });
fs.writeFileSync(out + '/logo.svg', logoSvg({ round: true }));
render(logoSvg({ round: true }), 512, out + '/logo-512.png');
render(logoSvg({ round: true }), 192, out + '/icon-192.png');
const dens = { mdpi: 1, hdpi: 1.5, xhdpi: 2, xxhdpi: 3, xxxhdpi: 4 };
for (const [d, k] of Object.entries(dens)) {
  fs.mkdirSync(`${out}/res/mipmap-${d}`, { recursive: true });
  render(logoSvg({ round: false, scale: 1 }), Math.round(48 * k), `${out}/res/mipmap-${d}/ic_launcher.png`);
  render(logoSvg({ bg: false, scale: 0.74 }), Math.round(108 * k), `${out}/res/mipmap-${d}/ic_launcher_fg.png`);
}
console.log('ok');
