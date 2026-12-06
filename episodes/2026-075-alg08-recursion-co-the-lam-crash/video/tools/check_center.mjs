// check_center.mjs — ALG-08: tâm NÉT MỰC (actualBoundingBox) của mọi chữ/bảng đã khai ctr=540, mọi khung (bước 0,05 s) so với x=540. Thoát != 0 nếu lệch > 1 px.
// Chữ đang gõ/cuộn số dở không khai ctr (chỉ đo chuỗi đủ). Hộp code: không đo từng dòng; đo hợp nét mực (check_clusters).
import path from 'path'; import { fileURLToPath } from 'url';
const LIB = process.env.LIB || '/Users/tungpt/lemo-opuscar';
const { openDemo, closeServer } = await import(LIB + '/core/render/page.mjs');
const here = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const { browser, page } = await openDemo(here, { w: 1080, h: 1920, q: '', gl: false });
const r = await page.evaluate(() => {
  const W = {}; let n = 0, code = { max: 0, at: 0 };
  for (let t = 0; t <= window.DUR; t += 0.05) { n++; if (window.MOVING(t)) continue; const all = window.TEXTS(t) || [];
    for (const b of all) { if (b.ctr !== 540 || b.x1 <= b.x0 || b.a < .95) continue;
      const kind = b.grp, d = (b.x0 + b.x1) / 2 - 540, w = W[kind] = W[kind] || { max: 0, at: 0, id: '', n: 0 }; w.n++; if (Math.abs(d) > Math.abs(w.max)) { w.max = d; w.at = t; w.id = b.id; } }
    const byPlate = {}; for (const b of all) if (b.grp === 'code' && b.a > .95 && b.text.trim()) (byPlate[b.plate] = byPlate[b.plate] || []).push(b);
    for (const arr of Object.values(byPlate)) { const d = (Math.min(...arr.map(b => b.x0)) + Math.max(...arr.map(b => b.x1))) / 2 - 540; if (Math.abs(d) > Math.abs(code.max)) code = { max: d, at: t }; } }
  return { W, n, code };
});
let bad = 0; console.log('frames', r.n);
for (const [g, w] of Object.entries(r.W)) { console.log(`${g.padEnd(6)} lệch lớn nhất ${w.max.toFixed(2)} px (id ${w.id} @ ${w.at.toFixed(2)}s, ${w.n} mẫu)`); if (Math.abs(w.max) > 1.01) bad++; }
console.log(`hợp nét mực khối code: lệch lớn nhất ${r.code.max.toFixed(2)} px @ ${r.code.at?.toFixed?.(2)}s`); if (Math.abs(r.code.max) > 1.01) bad++;
await browser.close(); closeServer(); process.exit(bad ? 1 : 0);
