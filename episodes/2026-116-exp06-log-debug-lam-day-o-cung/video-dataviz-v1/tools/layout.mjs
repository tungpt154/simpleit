// layout.mjs — kiểm bố cục: render nhiều thời điểm, lấy hộp mực của mọi chữ (toạ độ màn hình), báo chữ ra ngoài vùng an toàn, chữ chồng/chạm nhau (< 12 px), chữ < 30 px.
// Chạy: node tools/layout.mjs   (cwd bất kỳ; LIB mặc định ~/lemo-opuscar). Tham số: --step 0.1 --from 0 --to 69
import path from 'path'; import { fileURLToPath } from 'url';
const LIB = process.env.LIB || path.join(process.env.HOME, 'lemo-opuscar');
const { openDemo, closeServer } = await import(path.join(LIB, 'core/render/page.mjs'));
const dir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const a = process.argv.slice(2), opt = (k, d) => { const i = a.indexOf(k); return i >= 0 ? +a[i + 1] : d; };
const step = opt('--step', .1), t0 = opt('--from', 0), t1 = opt('--to', 88), GAP = 12;
const { browser, page } = await openDemo(dir, { w: 1080, h: 1920 });
const SAFE = [180, 250, 900, 1470];
const PANS = await page.evaluate(() => window.PANS || []);
const bad = new Map(); let n = 0;
const note = (k, t, msg) => { if (!bad.has(k)) bad.set(k, { t0: t, t1: t, msg }); else bad.get(k).t1 = t; };
for (let t = t0; t <= t1 + 1e-9; t += step) {
  await page.evaluate(tt => window.render(tt), t);
  const panning = PANS.some(([a, b]) => t >= a && t < b);                       // đang trượt giữa hai trang: chữ được phép ngoài vùng (ghi trong storyboard)
  const B = (await page.evaluate(() => window.BOXES())).filter(b => b.a > .15 && b.box[3] > 0 && b.box[1] < 1920);   // chữ ngoài khung hình (trang khác trên tờ giấy) không tính
  n++;
  for (const b of B) {
    const [x0, y0, x1, y1] = b.box;
    if (b.px < 29.5 && !/^sub/.test(b.id)) note('small:' + b.id, t, `chữ nhỏ ${b.px.toFixed(1)}px "${b.text}"`);
    if (panning && !/^(sub|flag|source)/.test(b.id)) continue;
    if (/^sub/.test(b.id)) { if (y1 > 1440 || x0 < 180 || x1 > 900) note('subpos:' + b.id, t, `phụ đề ngoài vùng ${b.box.map(Math.round)}`); }
    else if (x0 < SAFE[0] - 1 || x1 > SAFE[2] + 1 || y0 < SAFE[1] - 1 || y1 > SAFE[3]) note('safe:' + b.id, t, `ra ngoài vùng an toàn ${b.box.map(Math.round)} "${b.text}"`);
  }
  for (let i = 0; i < B.length; i++) for (let j = i + 1; j < B.length; j++) {
    if (panning && (/^(flag|source|sub)/.test(B[i].id) || /^(flag|source|sub)/.test(B[j].id))) continue;   // trang trượt qua cờ: chuyển cảnh, đã ghi trong storyboard
    const p = B[i].box, q = B[j].box;
    const dx = Math.max(q[0] - p[2], p[0] - q[2]), dy = Math.max(q[1] - p[3], p[1] - q[3]);
    if (Math.max(dx, dy) < GAP) note(`ov:${B[i].id}|${B[j].id}`, t, `chồng/chạm (khe ${Math.max(dx, dy).toFixed(1)}px) "${B[i].text}" ~ "${B[j].text}"`);
  }
}
console.log(`đã kiểm ${n} khung`);
for (const [k, v] of bad) console.log(`${v.t0.toFixed(2)}–${v.t1.toFixed(2)}  ${v.msg}`);
if (!bad.size) console.log('SẠCH: không chữ ra ngoài vùng, không chồng/chạm (< 12 px), không chữ < 30 px');
await browser.close(); closeServer(); process.exit(bad.size ? 1 : 0);
