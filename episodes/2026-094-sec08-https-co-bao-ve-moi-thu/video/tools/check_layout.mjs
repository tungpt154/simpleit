// check_layout.mjs - hộp chữ (window.TEXTS) theo từng khung (bước 0,1 s, bỏ khung whip): (1) hộp chữ chồng/sát nhau (< 12 px) giữa các khối chữ trên bo; (2) chữ ra ngoài x 180-900; (3) tâm khối đã khai ctr lệch 540 > 1 px.
// Không bắt nét vẽ (trace/pad/via/khung); phần đó xem frame bằng mắt. Thoát != 0 nếu có lỗi (chồng thật).
import path from 'path'; import { fileURLToPath } from 'url';
const LIB = process.env.LIB || '/Users/tungpt/lemo-opuscar';
const { openDemo, closeServer } = await import(LIB + '/core/render/page.mjs');
const here = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const { browser, page } = await openDemo(here, { w: 1080, h: 1920, q: '' });
const r = await page.evaluate(() => { const out = { ov: [], near: [], out: [], ctr: [], n: 0 }; const seen = new Set();
  for (let t = 0; t < window.DUR; t += 0.1) { if (window.MOVING(t) || window.MOVING(t - .15) || window.MOVING(t + .15)) continue; out.n++; const B = window.TEXTS(t).filter(b => b.a > .5 && b.p > .999);
    for (const b of B) { if (!b.sub && (b.x0 < 179 || b.x1 > 901) && b.cap < 100) { const k = 'o' + b.id; if (!seen.has(k)) { seen.add(k); out.out.push([t, b.id, Math.round(b.x0), Math.round(b.x1)]); } }
      if (b.ctr !== null && b.ctr !== undefined && Math.abs(b.ctr - 540) > 1.01 && Math.abs(b.ctr - 540) < 6) { const k = 'c' + b.id; if (!seen.has(k)) { seen.add(k); out.ctr.push([t, b.id, b.ctr]); } } }
    for (let i = 0; i < B.length; i++) for (let j = i + 1; j < B.length; j++) { const a = B[i], b = B[j]; const dx = Math.max(a.x0 - b.x1, b.x0 - a.x1), dy = Math.max(a.y0 - b.y1, b.y0 - a.y1); const k = a.id + '|' + b.id; if (seen.has(k)) continue;
      if (dx < 0 && dy < 0) { seen.add(k); out.ov.push([t, a.id, b.id]); } else if (Math.max(dx, dy) < 12) { seen.add(k); out.near.push([t, a.id, b.id, Math.round(Math.max(dx, dy))]); } } }
  return out; });
console.log('khung đã kiểm', r.n); console.log('CHỒNG', JSON.stringify(r.ov)); console.log('SÁT <12px', JSON.stringify(r.near)); console.log('NGOÀI x180-900', JSON.stringify(r.out)); console.log('TÂM lệch', JSON.stringify(r.ctr));
await browser.close(); closeServer(); process.exit(r.ov.length || r.ctr.length ? 1 : 0);
