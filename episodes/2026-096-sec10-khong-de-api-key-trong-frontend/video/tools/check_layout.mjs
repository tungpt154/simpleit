// check_layout.mjs — SEC-10: hộp bao CHỮ (nét mực) + hộp bao VẬT VẼ (do film.js ghi nhận khi vẽ) trên mọi khung bước 0,1 s.
// Quy tắc: chữ–chữ, chữ–vật không chồng/khoảng hở >= GAP (12 px); chữ trong vòng/thẻ (cont) bỏ qua (đo riêng bán kính); vật–vật bỏ qua (cố ý liền kề); phụ đề ≤ y 1440; chữ trong x 180–900, y 250–1470.
import path from 'path'; import { fileURLToPath } from 'url';
const LIB = process.env.LIB || '/Users/tungpt/lemo-opuscar';
const { openDemo, closeServer } = await import(LIB + '/core/render/page.mjs');
const here = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const a = process.argv.slice(2), opt = (k, d) => { const i = a.indexOf(k); return i >= 0 ? +a[i + 1] : d; };
const STEP = opt('--step', 0.1), GAP = opt('--gap', 12);
const { browser, page } = await openDemo(here, { w: 1080, h: 1920, q: '', gl: false });
const res = await page.evaluate(({ STEP, GAP }) => {
  const out = { overlap: {}, tight: {}, outside: {}, n: 0, mov: 0 };
  const mk = (o, k, t, v) => { const e = o[k] = o[k] || { t0: t, t1: t, ...v }; e.t1 = t; if (v.gap < e.gap) e.gap = v.gap; };
  for (let t = 0; t <= window.DUR; t += STEP) {
    out.n++; if (window.MOVING(t)) { out.mov++; continue; }
    const B = (window.TEXTS(t) || []).filter(b => b.x1 > b.x0 && b.a > .3 && b.y1 > 0 && b.y0 < 1920 && b.id !== 'subbed');
    const txt = b => !b.obj && !b.cont && b.grp !== 'sub';
    for (const b of B) if (txt(b) || b.grp === 'sub') { const bad = b.grp === 'sub' ? (b.y1 > 1440 || b.x0 < 150 || b.x1 > 930) : (b.x0 < 179.5 || b.x1 > 900.5 || b.y0 < 250 || b.y1 > 1470); if (bad && (b.done || b.grp === 'sub')) mk(out.outside, b.id, t, { box: [b.x0, b.y0, b.x1, b.y1].map(Math.round), text: b.text, gap: 0 }); }
    const bed = (window.TEXTS(t) || []).find(b => b.id === 'subbed');
    for (let i = 0; i < B.length; i++) for (let j = i + 1; j < B.length; j++) {
      const p = B[i], q = B[j]; if (p.grp === 'sub' && q.grp === 'sub') continue;
      const tp = txt(p), tq = txt(q), sp = p.grp === 'sub', sq = q.grp === 'sub'; if (!(tp || sp || tq || sq)) continue; if (!(tp || sp) && !(tq || sq)) continue;
      const other = (tp || sp) ? q : p, me = (tp || sp) ? p : q;
      if (other.cont && me.x0 >= other.x0 - 1 && me.x1 <= other.x1 + 1 && me.y0 >= other.y0 - 1 && me.y1 <= other.y1 + 1) continue;
      if (other.obj && !other.cont && false) continue;
      const gx = Math.max(q.x0 - p.x1, p.x0 - q.x1), gy = Math.max(q.y0 - p.y1, p.y0 - q.y1), gap = Math.max(gx, gy), key = [p.id, q.id].sort().join(' | ');
      if (gap < 0) mk(out.overlap, key, t, { gap: Math.round(gap) }); else if (gap < GAP) mk(out.tight, key, t, { gap: Math.round(gap) });
    }
    if (bed) for (const b of B) { if (b.grp === 'sub') continue; const gap = bed.y0 - b.y1; if (b.y1 > bed.y0 - 12 && b.y0 < bed.y1 && b.x1 > bed.x0 && b.x0 < bed.x1) mk(out.tight, b.id + ' | subbed', t, { gap: Math.round(gap) }); }
  }
  return out;
}, { STEP, GAP });
console.log(`frames ${res.n} (bỏ qua ${res.mov} khung đang chuyển máy)`);
for (const k of ['overlap', 'tight', 'outside']) { const e = Object.entries(res[k]); console.log(`${k}: ${e.length}`); e.forEach(([n, v]) => console.log('  ', n, JSON.stringify(v))); }
await browser.close(); closeServer(); process.exit(Object.keys(res.overlap).length + Object.keys(res.outside).length ? 1 : 0);
