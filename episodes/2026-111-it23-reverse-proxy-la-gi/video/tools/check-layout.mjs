// check-layout.mjs — kiểm bố cục theo hộp bao nét mực (film.js đăng ký hộp qua REG). Chạy: node tools/check-layout.mjs [bước s=0.25] [t0 t1]
// Luật: chữ/pictogram nằm trong x 180–900, y 250–1470 (phụ đề ≤ 1440); hai phần tử không chồng và cách nhau ≥ 12 px, trừ cùng nhóm hoặc nằm trọn trong một "hộp" (tấm/thẻ).
// Bỏ qua cửa sổ chuyển cảnh (được phép trượt, ghi trong storyboard).
import path from 'path'; import { fileURLToPath } from 'url';
const LIB = process.env.LIB || path.join(process.env.HOME, 'lemo-opuscar');
const { openDemo, closeServer } = await import(path.join(LIB, 'core/render/page.mjs'));
const V = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const step = parseFloat(process.argv[2] || '0.25'), T0 = parseFloat(process.argv[3] || '0'), T1 = parseFloat(process.argv[4] || '1e9');
const { browser, page } = await openDemo(V, { w: 1080, h: 1920, gl: false });
const dur = await page.evaluate(() => window.DUR), tr = await page.evaluate(() => window.F.trans.map(x => [x.a, x.b]));
const inside = (a, b, m = 1) => a[0] >= b[0] - m && a[1] >= b[1] - m && a[2] <= b[2] + m && a[3] <= b[3] + m;
const gap = (a, b) => { const dx = Math.max(a[0] - b[2], b[0] - a[2]), dy = Math.max(a[1] - b[3], b[1] - a[3]); return (dx < 0 && dy < 0) ? Math.max(dx, dy) : Math.hypot(Math.max(dx, 0), Math.max(dy, 0)); };
let bad = 0, n = 0; const seen = new Set();
for (let t = Math.max(0, T0); t < Math.min(dur, T1); t += step) {
  if (tr.some(([a, b]) => t >= a - .02 && t <= b + .02)) continue;
  const { scene, boxes } = await page.evaluate(t => window.F.boxesAt(t), t); n++;
  const flag = (msg, key) => { if (seen.has(key)) return; seen.add(key); bad++; console.log(`t=${t.toFixed(2)} cảnh ${scene}: ${msg}`); };
  for (const b of boxes) {
    const [x0, y0, x1, y1] = b.box;
    if (b.kind !== 'line' && b.id !== 'ticks' && b.id !== 'cờ' && (x0 < 179 || x1 > 901 || y0 < 249 || y1 > (b.group === 'sub' || b.id === 'phụ-đề' ? 1441 : 1471))) flag(`ra ngoài vùng an toàn: ${b.id} [${x0.toFixed(0)},${y0.toFixed(0)},${x1.toFixed(0)},${y1.toFixed(0)}]`, `oob${scene}${b.id}`);
  }
  for (let i = 0; i < boxes.length; i++) for (let j = i + 1; j < boxes.length; j++) {
    const a = boxes[i], b = boxes[j]; if (a.group && a.group === b.group) continue;
    if ((a.kind === 'box' && inside(b.box, a.box)) || (b.kind === 'box' && inside(a.box, b.box))) continue;
    if (a.kind === 'box' && b.kind === 'box') continue;
    if ((a.kind === 'line' && b.kind !== 'text') || (b.kind === 'line' && a.kind !== 'text')) continue;
    if (a.kind === 'line' && b.kind === 'line') continue;
    const g = gap(a.box, b.box); if (g < 12) flag(`${a.id} ↔ ${b.id}: ${g < 0 ? 'chồng ' + (-g).toFixed(0) : 'cách ' + g.toFixed(0)} px`, `${scene}|${a.id}|${b.id}`);
  }
}
console.log(`đã kiểm ${n} khung; ${bad} lỗi`); await browser.close(); closeServer(); process.exit(bad ? 1 : 0);
