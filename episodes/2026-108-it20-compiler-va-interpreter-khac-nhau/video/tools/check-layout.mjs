// check-layout.mjs — hộp chữ (toạ độ trang) đè nhau hoặc cách nhau < 12 px, và chữ ngoài x 180–900 ở zoom 1. Chạy: node tools/check-layout.mjs  (LIB=~/lemo-opuscar)
import path from 'path'; import { fileURLToPath } from 'url';
const LIB = process.env.LIB || path.join(process.env.HOME, 'lemo-opuscar');
const { openDemo, closeServer } = await import(path.join(LIB, 'core/render/page.mjs'));
const V = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const { browser, page } = await openDemo(V, { w: 1080, h: 1920, gl: false });
const R = await page.evaluate(() => window.F.PAGE_TEXTS.map(({ T }) => ({ s: T.s, x0: T.x0, x1: T.x1, y0: T.y - T.size * 0.78, y1: T.y + T.size * 0.24, size: T.size })));
let bad = 0;
for (let i = 0; i < R.length; i++) {
  const a = R[i]; if (a.x0 < 180 - 14 || a.x1 > 900 + 14) { console.log('NGOÀI vùng x', a.s, a.x0.toFixed(0), a.x1.toFixed(0)); bad++; }
  for (let j = i + 1; j < R.length; j++) { const b = R[j];
    const gx = Math.max(a.x0 - b.x1, b.x0 - a.x1), gy = Math.max(a.y0 - b.y1, b.y0 - a.y1), g = Math.max(gx, gy);
    if (g < 12 && Math.abs(a.y0 - b.y0) < 2000) { console.log('GẦN/ĐÈ', JSON.stringify(a.s), JSON.stringify(b.s), 'khe', g.toFixed(1)); bad++; } } }
console.log(bad ? `${bad} vấn đề` : `OK ${R.length} chữ`);
await browser.close(); closeServer();
