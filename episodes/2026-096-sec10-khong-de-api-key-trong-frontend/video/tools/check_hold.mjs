// check_hold.mjs — thời gian mỗi mảnh chữ hiện ĐỦ ĐẬM (không tính fade) ≥ 1,5 s; liệt kê mảnh ngắn hơn. node tools/check_hold.mjs
import path from 'path'; import { fileURLToPath } from 'url';
const LIB = process.env.LIB || '/Users/tungpt/lemo-opuscar';
const { openDemo, closeServer } = await import(LIB + '/core/render/page.mjs');
const here = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const { browser, page } = await openDemo(here, { w: 1080, h: 1920, q: '', gl: false });
const L = await page.evaluate(() => window.TXTINFO); let n = 0;
for (const e of L) { const hold = (e.t1 - e.t0) - e.fi * .5 - e.fo * .5; if (e.id.startsWith('stamp') || e.id === 'tts_label') continue; if (hold < 1.5) { n++; console.log(e.id.padEnd(18), 'hiện', e.t0.toFixed(2), '→', e.t1.toFixed(2), `giữ ≈ ${hold.toFixed(2)} s`); } }
console.log('mảnh chữ < 1,5 s:', n, '/', L.length); await browser.close(); closeServer();
