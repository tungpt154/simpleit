// check_pixels.mjs — ALG-08: đo tâm nét mực TRÊN ẢNH ĐÃ VẼ (không dùng số đo của engine): với mỗi khối chữ khai ctr=540, quét điểm ảnh sáng trong hộp của nó,
// tìm mép trái/phải thật, so tâm với x=540. Mẫu: các thời điểm khoá chữ (không có hộp khoá/chớp). Thoát != 0 nếu lệch > 1,5 px (khử răng cưa).
import path from 'path'; import { fileURLToPath } from 'url';
const LIB = process.env.LIB || '/Users/tungpt/lemo-opuscar';
const { openDemo, closeServer } = await import(LIB + '/core/render/page.mjs');
const here = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const { browser, page } = await openDemo(here, { w: 1080, h: 1920, q: '', gl: false });
const TS = [0.3, 4.2, 8.0, 12.5, 15.0, 19.2, 22.0, 25.0, 28.0, 30.5, 36.5, 41.9, 44.5, 47.8, 50.0, 54.5, 58.0, 61.0, 64.5, 67.5, 70.5, 73.0, 74.8, 77.5, 79.0];
const r = await page.evaluate((TS) => {
  const cv = document.getElementById('c'), g = cv.getContext('2d'); const rows = []; let worst = 0;
  for (const t of TS) { window.render(t); const all = window.TEXTS(t), PL = Object.fromEntries(all.filter(b => b.grp === 'plate').map(b => [b.plate, b])); const boxes = all.filter(b => b.ctr === 540 && b.grp !== 'plate' && b.grp !== 'cluster' && b.a > .95 && b.text.trim()); window.render(t);
    for (const b of boxes) { const pl = PL[b.plate], pad = b.grp === 'sub' ? 70 : 6, x0 = Math.ceil(pl ? pl.x0 + pad : 185), w = Math.floor(pl ? pl.x1 - pad - x0 : 710), y0 = Math.max(0, Math.floor(b.y0)), h = Math.ceil(b.y1) - y0 + 1; const d = g.getImageData(x0, y0, w, h).data; let mn = 1e9, mx = -1;
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = (y * w + x) * 4, v = d[i]; if (v > 135) { if (x < mn) mn = x; if (x > mx) mx = x; } }
      if (mx < 0) continue; const c = x0 + (mn + mx) / 2 + .5, dev = c - 540; rows.push({ t, id: b.id, c: +c.toFixed(1), dev: +dev.toFixed(1) }); } }
  return rows;
}, TS);
let bad = 0, mx = 0; for (const x of r) { if (Math.abs(x.dev) > mx) mx = Math.abs(x.dev); if (Math.abs(x.dev) > 1.5) { bad++; console.log('lệch', JSON.stringify(x)); } }
console.log(`đã đo ${r.length} khối chữ trên ${TS.length} khung; lệch tối đa ${mx.toFixed(1)} px; vượt 1,5 px: ${bad}`);
await browser.close(); closeServer(); process.exit(bad ? 1 : 0);
