// layout.mjs — kiểm bố cục (ascii-crt): render nhiều thời điểm, lấy hộp chữ (toạ độ màn hình) của mọi chuỗi; báo
//  - chữ ra ngoài vùng an toàn x 180–900, y 250–1470; chữ < 30 px (cỡ chữ = 2,5 × cỡ ô);
//  - hai hộp thuộc nhóm KHÁC nhau chồng/chạm (khe < 12 px). Cùng nhóm (grp) thì bỏ qua (bảng, đoạn code, hai dòng một câu).
// Khung đang đẩy/thu camera hoặc cắt điện (PANS) được bỏ qua với chữ nội dung (cờ và phụ đề vẫn kiểm).
// Chạy: node tools/layout.mjs --step 0.1   (LIB mặc định ~/lemo-opuscar). Thoát ≠ 0 nếu có lỗi.
import path from 'path'; import { fileURLToPath } from 'url';
const LIB = process.env.LIB || path.join(process.env.HOME, 'lemo-opuscar');
const { openDemo, closeServer } = await import(path.join(LIB, 'core/render/page.mjs'));
const dir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const a = process.argv.slice(2), opt = (k, d) => { const i = a.indexOf(k); return i >= 0 ? +a[i + 1] : d; };
const step = opt('--step', .1), t0 = opt('--from', 0), t1 = opt('--to', 88), GAP = 12;
const { browser, page } = await openDemo(dir, { w: 1080, h: 1920 });
const SAFE = [180, 250, 900, 1470];
const PANS = await page.evaluate(() => window.PANS || []), DUR = await page.evaluate(() => window.DUR);
const bad = new Map(); let n = 0;
const note = (k, t, msg) => { if (!bad.has(k)) bad.set(k, { t0: t, t1: t, msg }); else bad.get(k).t1 = t; };
for (let t = t0; t <= Math.min(t1, DUR) + 1e-9; t += step) {
  await page.evaluate(tt => window.render(tt), t);
  const panning = PANS.some(([x, y]) => t >= x && t < y);
  const B = (await page.evaluate(() => window.BOXES())).filter(b => b.a > .5 && b.box[3] > 0 && b.box[1] < 1920);
  n++;
  for (const b of B) {
    const [x0, y0, x1, y1] = b.box, fixed = /^(flag|sub)/.test(b.id);
    if (b.px < 29.5) note('small:' + b.id, t, `chữ nhỏ ${b.px.toFixed(1)}px "${b.text}"`);
    if (panning && !fixed) continue;
    if (x0 < SAFE[0] - 1 || x1 > SAFE[2] + 1 || y0 < SAFE[1] - 1 || y1 > SAFE[3]) note('safe:' + b.id, t, `ra ngoài vùng an toàn ${b.box.map(Math.round)} "${b.text}"`);
    if (/^sub/.test(b.id) && y1 > 1440) note('subpos:' + b.id, t, `phụ đề thấp hơn y 1440 ${b.box.map(Math.round)}`);
  }
  if (!panning) for (let i = 0; i < B.length; i++) for (let j = i + 1; j < B.length; j++) {
    if (B[i].grp && B[i].grp === B[j].grp) continue;
    if (/^(sub)/.test(B[i].id) && /^(sub)/.test(B[j].id)) continue;
    const p = B[i].box, q = B[j].box;
    const dx = Math.max(q[0] - p[2], p[0] - q[2]), dy = Math.max(q[1] - p[3], p[1] - q[3]);
    if (Math.max(dx, dy) < GAP) note(`ov:${B[i].id}|${B[j].id}`, t, `chồng/chạm (khe ${Math.max(dx, dy).toFixed(1)}px) "${B[i].text}" ~ "${B[j].text}"`);
  }
}
console.log(`đã kiểm ${n} khung`);
for (const [k, v] of bad) console.log(`${v.t0.toFixed(2)}–${v.t1.toFixed(2)}  ${v.msg}`);
if (!bad.size) console.log('SẠCH: không chữ ra ngoài vùng an toàn, không chồng/chạm (< 12 px), không chữ < 30 px');
await browser.close(); closeServer(); process.exit(bad.size ? 1 : 0);
