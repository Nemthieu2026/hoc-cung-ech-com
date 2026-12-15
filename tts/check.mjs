import { SONGS, TOPICS, STORIES, allEnglishTexts } from '/home/user/hoc/web/src/content.js';
import icons from '/home/user/hoc/web/node_modules/@iconify-json/noto/icons.json' with { type: 'json' };
const has = (n) => n in icons.icons || n in (icons.aliases || {});
for (const so of SONGS) for (const [ly, notes] of so.lines) {
  const syl = ly.replace(/[,.?!]/g, '').split(/[\s-]+/).filter(Boolean).length;
  const n = notes.split(' ').filter((t) => !t.startsWith('~')).length;
  if (syl !== n) console.log('MISMATCH', so.id, ly, syl, n);
}
const imgs = [];
for (const t of TOPICS) { imgs.push(t.icon); for (const x of t.words) [].concat(x.img).forEach((i) => imgs.push(i)); }
for (const so of SONGS) imgs.push(so.icon);
for (const st of STORIES) for (const p of st.pages) for (const it of p[2].items || []) imgs.push('noto:' + it);
for (const i of imgs) if (i.startsWith('noto:') && !has(i.slice(5))) console.log('missing', i);
console.log(allEnglishTexts().length, 'texts');
