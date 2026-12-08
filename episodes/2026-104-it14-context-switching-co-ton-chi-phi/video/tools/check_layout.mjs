// check_layout.mjs — bounding box chữ (nét mực) giữa các phần tử + vùng an toàn, mọi khung bước 0,05 s. node tools/check_layout.mjs [--step 0.05] [--gap 12]
// Thoát != 0 nếu chồng chéo (gap<0) hoặc ra ngoài vùng an toàn (x 180–900, y 250–1470; phụ đề đáy ≤ 1440). Khung đang chuyển máy (cuộn/đẩy) được bỏ qua; ngoại lệ ghi ở BUILD-NOTES.md.
import path from 'path'; import { fileURLToPath } from 'url';
const LIB = process.env.LIB || '/Users/tungpt/lemo-opuscar';
const { openDemo, closeServer } = await import(LIB + '/core/render/page.mjs');
const here = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const a = process.argv.slice(2), opt = (k, d) => { const i = a.indexOf(k); return i >= 0 ? +a[i + 1] : d; };
const STEP = opt('--step', 0.05), GAP = opt('--gap', 12);
const { browser, page } = await openDemo(here, { w: 1080, h: 1920, q: 'nosmear=1', gl: false });
const res = await page.evaluate(({ STEP, GAP }) => {
  const out = { overlap: {}, tight: {}, outside: {}, n: 0 };
  const mk = (o, k, t, v) => { const e = o[k] = o[k] || { t0: t, t1: t, ...v }; e.t1 = t; };
  for (let t = 0; t <= window.DUR; t += STEP) {
    const B = (window.TEXTS(t) || []).filter(b => !b.u && b.x1 > b.x0 && b.a > .5 && b.done && b.y1 > 0 && b.y0 < 1920); out.n++; if (window.MOVING(t)) { out.mov = (out.mov || 0) + 1; continue; }
    for (const b of B) { const bad = b.grp === 'sub' || b.grp === 'tab' ? (b.y1 > 1440 || b.y0 < 250 || b.x0 < 150 || b.x1 > 930) : (b.x0 < 180 - .5 || b.x1 > 900 + .5 || b.y0 < 250 || b.y1 > 1470);
      if (bad) mk(out.outside, b.id, t, { box: [b.x0, b.y0, b.x1, b.y1].map(Math.round), text: b.text }); }
    for (let i = 0; i < B.length; i++) for (let j = i + 1; j < B.length; j++) {
      const p = B[i], q = B[j]; if (p.grp && p.grp === q.grp && ['sub'].includes(p.grp)) continue; if (p.grp === 'wire' && q.grp === 'wire') continue; const inside = (t, pl) => t.x0 >= pl.x0 + 10 && t.x1 <= pl.x1 - 10 && t.y0 >= pl.y0 + 6 && t.y1 <= pl.y1 - 6; if ((p.grp === 'plate' && q.grp !== 'plate' && inside(q, p)) || (q.grp === 'plate' && p.grp !== 'plate' && inside(p, q))) continue; if ((p.grp === 'subbox' && q.grp === 'sub') || (q.grp === 'subbox' && p.grp === 'sub')) continue;
      const gx = Math.max(q.x0 - p.x1, p.x0 - q.x1), gy = Math.max(q.y0 - p.y1, p.y0 - q.y1), gap = Math.max(gx, gy), key = [p.id + ':' + p.text.slice(0, 14), q.id + ':' + q.text.slice(0, 14)].sort().join(' | ');
      if (gap < 0) mk(out.overlap, key, t, { gap: Math.round(gap) }); else if (gap < GAP) mk(out.tight, key, t, { gap: Math.round(gap) });
    }
  }
  return out;
}, { STEP, GAP });
console.log(`frames ${res.n} (bỏ qua ${res.mov} khung đang chuyển máy)`);
for (const k of ['overlap', 'tight', 'outside']) { const e = Object.entries(res[k]); console.log(`${k}: ${e.length}`); e.forEach(([n, v]) => console.log('  ', n, JSON.stringify(v))); }
await browser.close(); closeServer(); process.exit(Object.keys(res.overlap).length + Object.keys(res.outside).length ? 1 : 0);
