// check_layout.mjs — ALG-12: hộp nét mực giữa các phần tử (chữ, khung, node) + vùng an toàn, mọi khung bước 0,05 s. node tools/check_layout.mjs [--step 0.05] [--gap 12]
// Thoát != 0 nếu chồng chéo (gap<0) hoặc chữ ra ngoài vùng an toàn (x 180–900, y 250–1470; phụ đề ≤ 1440). Khung đang lướt bị bỏ qua. Cặp cùng nhóm (grp) hoặc chữ nằm trong khung của nó (inn) bị bỏ qua.
import path from 'path'; import { fileURLToPath } from 'url';
const LIB = process.env.LIB || '/Users/tungpt/lemo-opuscar';
const { openDemo, closeServer } = await import(LIB + '/core/render/page.mjs');
const here = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const a = process.argv.slice(2), opt = (k, d) => { const i = a.indexOf(k); return i >= 0 ? +a[i + 1] : d; };
const STEP = opt('--step', 0.05), GAP = opt('--gap', 12);
const { browser, page } = await openDemo(here, { w: 1080, h: 1920, q: '', gl: false });
const res = await page.evaluate(({ STEP, GAP }) => {
  const out = { overlap: {}, tight: {}, outside: {}, n: 0, mov: 0 };
  const mk = (o, k, t, v) => { const e = o[k] = o[k] || { t0: t, t1: t, ...v }; e.t1 = t; if (v.gap != null && v.gap < e.gap) e.gap = v.gap; };
  for (let t = 0; t <= window.DUR; t += STEP) {
    if (window.MOVING(t)) { out.mov++; continue; }
    const B = (window.TEXTS(t) || []).filter(b => !b.u && b.x1 > b.x0 && b.x1 > 0 && b.x0 < 1080 && b.y1 > 0 && b.y0 < 1920); out.n++;
    for (const b of B) { if (b.shape && b.grp !== 'sub') continue; const bad = b.grp === 'sub' ? (b.y1 > 1440 || b.x0 < 150 || b.x1 > 930) : (b.x0 < 180 - .5 || b.x1 > 900 + .5 || b.y0 < 250 || b.y1 > 1470);
      if (bad) mk(out.outside, b.id, t, { box: [b.x0, b.y0, b.x1, b.y1].map(Math.round), text: b.text }); }
    for (let i = 0; i < B.length; i++) for (let j = i + 1; j < B.length; j++) {
      const p = B[i], q = B[j]; if (p.grp === q.grp || p.inn === q.id || q.inn === p.id || (p.inn && p.inn === q.inn)) continue;
      const gx = Math.max(q.x0 - p.x1, p.x0 - q.x1), gy = Math.max(q.y0 - p.y1, p.y0 - q.y1), gap = Math.max(gx, gy), key = [p.id + ':' + p.text.slice(0, 14), q.id + ':' + q.text.slice(0, 14)].sort().join(' | ');
      if (gap < 0) mk(out.overlap, key, t, { gap: Math.round(gap) }); else if (gap < GAP) mk(out.tight, key, t, { gap: Math.round(gap) });
    }
  }
  return out;
}, { STEP, GAP });
console.log(`frames ${res.n} (bỏ qua ${res.mov} khung đang lướt)`);
for (const k of ['overlap', 'tight', 'outside']) { const e = Object.entries(res[k]); console.log(`${k}: ${e.length}`); e.forEach(([n, v]) => console.log('  ', n, JSON.stringify(v))); }
await browser.close(); closeServer(); process.exit(Object.keys(res.overlap).length + Object.keys(res.outside).length ? 1 : 0);
