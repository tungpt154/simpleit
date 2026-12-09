// check_layout.mjs — bounding box chữ giữa các phần tử + vùng an toàn. Chạy: node tools/check_layout.mjs [--step 0.1] [--gap 12]
// Dùng openDemo của thư viện Lemo. Thoát != 0 nếu có chồng chéo (gap<0) hoặc ra ngoài vùng an toàn.
import path from 'path'; import { fileURLToPath } from 'url';
const LIB = process.env.LIB || '/Users/tungpt/lemo-opuscar';
const { openDemo, closeServer } = await import(LIB + '/core/render/page.mjs');
const here = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const a = process.argv.slice(2), opt = (k, d) => { const i = a.indexOf(k); return i >= 0 ? +a[i + 1] : d; };
const STEP = opt('--step', 0.1), GAP = opt('--gap', 12);
const { browser, page } = await openDemo(here, { w: 1080, h: 1920, q: '', gl: false });
const res = await page.evaluate(({ STEP, GAP }) => {
  const out = { overlap: {}, tight: {}, outside: {}, n: 0 };
  for (let t = 0; t <= window.DUR; t += STEP) {
    window.render(t); const B = (window.TEXTS(t) || []).filter(b => b.x1 > b.x0); out.n++;
    for (const b of B) { const bad = b.grp === 'sub' ? (b.y1 > 1440 || b.x0 < 180 || b.x1 > 900) : (b.x0 < 180 - .5 || b.x1 > 900 + .5 || b.y0 < 250 || b.y1 > 1470);
      if (bad) { const k = b.id; (out.outside[k] = out.outside[k] || { t0: t, t1: t, box: [b.x0, b.y0, b.x1, b.y1].map(Math.round), text: b.text }).t1 = t; } }
    for (let i = 0; i < B.length; i++) for (let j = i + 1; j < B.length; j++) {
      const p = B[i], q = B[j]; if (p.grp && p.grp === q.grp && p.grp !== 'ro') continue;
      const gx = Math.max(q.x0 - p.x1, p.x0 - q.x1), gy = Math.max(q.y0 - p.y1, p.y0 - q.y1), gap = Math.max(gx, gy);
      const key = [p.id, q.id].sort().join(' | ');
      if (gap < 0) (out.overlap[key] = out.overlap[key] || { t0: t, t1: t, gap }).t1 = t;
      else if (gap < GAP) (out.tight[key] = out.tight[key] || { t0: t, t1: t, gap: Math.round(gap) }).t1 = t;
    }
  }
  return out;
}, { STEP, GAP });
console.log(`frames ${res.n}`);
for (const k of ['overlap', 'tight', 'outside']) { const e = Object.entries(res[k]); console.log(`${k}: ${e.length}`); e.forEach(([n, v]) => console.log('  ', n, JSON.stringify(v))); }
await browser.close(); closeServer(); process.exit(Object.keys(res.overlap).length + Object.keys(res.outside).length ? 1 : 0);
