// check_layout.mjs — ALG-08: bounding box chữ (nét mực) + bảng (plate) mọi khung bước 0,05 s; vùng an toàn x 180–900, y 250–1470 (phụ đề đáy ≤ 1440).
// Chồng chéo: chữ–chữ, chữ–bảng khác, bảng–bảng (gap<0). Sát: gap < --gap (mặc định 8 px giữa bảng khác nhau). Khung đang quét (sweep) bỏ qua.
import path from 'path'; import { fileURLToPath } from 'url';
const LIB = process.env.LIB || '/Users/tungpt/lemo-opuscar';
const { openDemo, closeServer } = await import(LIB + '/core/render/page.mjs');
const here = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const a = process.argv.slice(2), opt = (k, d) => { const i = a.indexOf(k); return i >= 0 ? +a[i + 1] : d; };
const STEP = opt('--step', 0.05), GAP = opt('--gap', 8);
const { browser, page } = await openDemo(here, { w: 1080, h: 1920, q: '', gl: false });
const res = await page.evaluate(({ STEP, GAP }) => {
  const out = { overlap: {}, tight: {}, outside: {}, n: 0, mov: 0 };
  const mk = (o, k, t, v) => { const e = o[k] = o[k] || { t0: t, t1: t, ...v }; e.t1 = t; };
  for (let t = 0; t <= window.DUR; t += STEP) {
    out.n++; if (window.MOVING(t)) { out.mov++; continue; }
    const B = (window.TEXTS(t) || []).filter(b => b.x1 > b.x0 && b.a > .5 && b.grp !== 'cluster');
    for (const b of B) { const sub = b.grp === 'sub' || b.plate === 'sub_plate'; const bad = sub ? (b.y1 > 1440 || b.x0 < 180 - .5 || b.x1 > 900 + .5) : (b.x0 < 180 - .5 || b.x1 > 900 + .5 || b.y0 < 250 || b.y1 > 1470);
      if (bad) mk(out.outside, b.id, t, { box: [b.x0, b.y0, b.x1, b.y1].map(Math.round) }); }
    for (let i = 0; i < B.length; i++) for (let j = i + 1; j < B.length; j++) {
      const p = B[i], q = B[j], pl = p.grp === 'plate', ql = q.grp === 'plate';
      if (!pl && !ql && p.plate && p.plate === q.plate) { /* cùng bảng: chỉ cấm chồng */ }
      else if ((pl && !ql && q.plate === p.plate) || (ql && !pl && p.plate === q.plate)) continue;
      const gx = Math.max(q.x0 - p.x1, p.x0 - q.x1), gy = Math.max(q.y0 - p.y1, p.y0 - q.y1), gap = Math.max(gx, gy), key = [p.id, q.id].sort().join(' | ');
      const same = !pl && !ql && p.plate && p.plate === q.plate; const lim = same ? 0 : (pl && ql ? GAP : 0);
      if (gap < 0) mk(out.overlap, key, t, { gap: Math.round(gap) }); else if (gap < lim) mk(out.tight, key, t, { gap: Math.round(gap) });
    }
  }
  return out;
}, { STEP, GAP });
console.log(`frames ${res.n} (bỏ qua ${res.mov} khung đang quét)`);
for (const k of ['overlap', 'tight', 'outside']) { const e = Object.entries(res[k]); console.log(`${k}: ${e.length}`); e.forEach(([n, v]) => console.log('  ', n, JSON.stringify(v))); }
await browser.close(); closeServer(); process.exit(Object.keys(res.overlap).length + Object.keys(res.outside).length ? 1 : 0);
