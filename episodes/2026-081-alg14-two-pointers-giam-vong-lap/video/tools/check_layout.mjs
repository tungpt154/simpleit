// check_layout.mjs — ALG-14: hộp nét mực giữa các phần tử (nhóm gộp `g` bỏ qua nhau), vùng an toàn, tâm 540 ± 1 của mọi khối khai ctr; mọi khung bước 0,05 s. node tools/check_layout.mjs [--step 0.05] [--gap 12]
// Thoát != 0 nếu chồng (gap<0), ra ngoài vùng an toàn (x 180–900, y 250–1470; phụ đề đáy ≤ 1440) hoặc lệch tâm > 1 px. Khung đang quét chuyển màn (MOV) được bỏ qua.
import path from 'path'; import { fileURLToPath } from 'url';
const LIB = process.env.LIB || '/Users/tungpt/lemo-opuscar';
const { openDemo, closeServer } = await import(LIB + '/core/render/page.mjs');
const here = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const a = process.argv.slice(2), opt = (k, d) => { const i = a.indexOf(k); return i >= 0 ? +a[i + 1] : d; };
const STEP = opt('--step', 0.05), GAP = opt('--gap', 12);
const { browser, page } = await openDemo(here, { w: 1080, h: 1920, q: '', gl: false });
const res = await page.evaluate(({ STEP, GAP }) => {
  const out = { overlap: {}, tight: {}, outside: {}, center: {}, n: 0, mov: 0 };
  const mk = (o, k, t, v) => { const e = o[k] = o[k] || { t0: t, t1: t, ...v }; e.t1 = t; if (v.gap != null && v.gap < e.gap) e.gap = v.gap; };
  for (let t = 0; t <= window.DUR; t += STEP) {
    const mv = window.MOVING(t); const B = window.TEXTS(t).filter(b => b.x1 > b.x0 && b.a > .5 && b.y1 > 0 && b.y0 < 1920); out.n++; if (mv) { out.mov++; continue; }
    for (const b of B) {
      const bad = b.sub ? (b.y1 > 1440 || b.x0 < 150 || b.x1 > 930) : (b.x0 < 179.5 || b.x1 > 900.5 || b.y0 < 250 || b.y1 > 1470);
      if (bad) mk(out.outside, b.id, t, { box: [b.x0, b.y0, b.x1, b.y1].map(Math.round), text: b.text });
      if (b.ctr === 540 && b.done && !b.inv) { const d = (b.x0 + b.x1) / 2 - 540; if (Math.abs(d) > 1.01) mk(out.center, b.id, t, { d: +d.toFixed(2), text: b.text }); }
    }
    for (let i = 0; i < B.length; i++) for (let j = i + 1; j < B.length; j++) {
      const p = B[i], q = B[j]; if (p.g === q.g) continue;
      const gx = Math.max(q.x0 - p.x1, p.x0 - q.x1), gy = Math.max(q.y0 - p.y1, p.y0 - q.y1), gap = Math.max(gx, gy), key = [p.id, q.id].sort().join(' | ');
      if (gap < 0) mk(out.overlap, key, t, { gap: Math.round(gap) }); else if (gap < GAP) mk(out.tight, key, t, { gap: Math.round(gap) });
    }
  }
  return out;
}, { STEP, GAP });
console.log(`frames ${res.n} (bỏ qua ${res.mov} khung chuyển màn)`);
for (const k of ['overlap', 'tight', 'outside', 'center']) { const e = Object.entries(res[k]); console.log(`${k}: ${e.length}`); e.forEach(([n, v]) => console.log('  ', n, JSON.stringify(v))); }
await browser.close(); closeServer(); process.exit(Object.keys(res.overlap).length + Object.keys(res.outside).length + Object.keys(res.center).length ? 1 : 0);
