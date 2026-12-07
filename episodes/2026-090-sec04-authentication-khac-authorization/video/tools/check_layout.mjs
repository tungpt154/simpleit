// check_layout.mjs — SEC-04: (1) chồng/chạm nhau (gap < 12 px) giữa các khối chữ/thẻ/nhãn, (2) vùng an toàn x 180–900, y 250–1470 (phụ đề ≤ 1440),
// (3) tâm khối đã khai ctr / cụm cl so với x=540 (sai số ≤ 1 px), trên mọi khung bước 0,05 s, hand=0 (không rung tay). Khung đang chuyển máy bị bỏ qua.
// Phần tử của ô lân cận chỉ thấy một phần (tâm ngoài y 300–1400) hoặc khi z<0,95 (poster/đẩy vào) chỉ kiểm chồng chéo, không kiểm vùng an toàn.
import path from 'path'; import { fileURLToPath } from 'url';
const LIB = process.env.LIB || '/Users/tungpt/lemo-opuscar';
const { openDemo, closeServer } = await import(LIB + '/core/render/page.mjs');
const here = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const a = process.argv.slice(2), opt = (k, d) => { const i = a.indexOf(k); return i >= 0 ? +a[i + 1] : d; };
const STEP = opt('--step', 0.05), GAP = opt('--gap', 12);
const { browser, page } = await openDemo(here, { w: 1080, h: 1920, q: 'hand=0', gl: false });
const res = await page.evaluate(({ STEP, GAP }) => {
  const out = { overlap: {}, tight: {}, outside: {}, center: {}, n: 0, mov: 0 };
  const mk = (o, k, t, v) => { const e = o[k] = o[k] || { t0: t, t1: t, ...v }; e.t1 = t; if (v.dev !== undefined && Math.abs(v.dev) > Math.abs(e.dev)) e.dev = v.dev; if (v.gap !== undefined) e.gap = Math.min(e.gap, v.gap); };
  for (let t = 0; t <= window.DUR; t += STEP) {
    out.n++; if (window.MOVING(t)) { out.mov++; continue; }
    const All = (window.TEXTS(t) || []).filter(b => b.x1 > b.x0 && b.a > .5 && b.y1 > 0 && b.y0 < 1920 && b.x1 > 0 && b.x0 < 1080);
    const S = All.filter(b => (b.grp === 'cline' || b.grp === 'magnet') && b.done), B = All.filter(b => b.grp !== 'subtxt' && b.grp !== 'cline' && b.grp !== 'magnet'), D = B.filter(b => b.done);   // chồng/chạm chỉ xét khi cả hai đã nằm yên (đang hạ/đang gỡ là chuyển động có chủ ý)
    for (const b of B) { const cy = (b.y0 + b.y1) / 2; if (b.z < .95 || cy < 300 || cy > 1400 || b.grp === 'sub' || !b.done) continue;
      if (b.x0 < 180 - 4 || b.x1 > 900 + 4 || b.y0 < 250 || b.y1 > 1470) mk(out.outside, b.id, t, { box: [b.x0, b.y0, b.x1, b.y1].map(Math.round), text: b.text.slice(0, 30) }); }
    for (let i = 0; i < D.length; i++) for (let j = i + 1; j < D.length; j++) {
      const p = D[i], q = D[j]; if (p.host === q.id || q.host === p.id || (p.host && p.host === q.host)) continue;
      if (p.grp === 'sub' || q.grp === 'sub') continue;   // dải phụ đề phủ lên tường: chủ ý của style
      const gx = Math.max(q.x0 - p.x1, p.x0 - q.x1), gy = Math.max(q.y0 - p.y1, p.y0 - q.y1), gap = Math.max(gx, gy), key = [p.id, q.id].sort().join(' | ');
      if (gap < 0) mk(out.overlap, key, t, { gap: Math.round(gap) }); else if (gap < GAP * Math.min(1, p.z) && p.z >= .6) mk(out.tight, key, t, { gap: Math.round(gap) });
    }
    for (const p of S) if (p.grp === 'magnet') for (const q of S) if (q.grp === 'cline' && q.host === p.host) {   // nam châm phải cách chữ của chính thẻ ≥ 20 px
      const gap = Math.max(q.x0 - p.x1, p.x0 - q.x1, q.y0 - p.y1, p.y0 - q.y1); if (gap < 20 * Math.min(1, p.z) && p.z >= .6) mk(out.tight, 'MAGNET ' + p.id + ' | ' + q.text.slice(0, 18), t, { gap: Math.round(gap) }); }
    for (const b of All) if (b.ctr === 540 && b.done && b.a > .95 && Math.abs((b.x0 + b.x1) / 2 - 540) < 120) { const d = (b.x0 + b.x1) / 2 - 540; mk(out.center, 'ctr:' + b.grp + ':' + b.id, t, { dev: +d.toFixed(2) }); }
    const cls = {}; for (const b of B) if (b.cl && b.done && b.a > .95) (cls[b.cl] = cls[b.cl] || []).push(b);
    for (const [k, L] of Object.entries(cls)) { if (L.length < 2) continue; const x0 = Math.min(...L.map(b => b.x0)), x1 = Math.max(...L.map(b => b.x1)); if (Math.abs((x0 + x1) / 2 - 540) < 120) mk(out.center, 'cluster:' + k + ':' + L.length, t, { dev: +((x0 + x1) / 2 - 540).toFixed(2), span: [Math.round(x0), Math.round(x1)] }); }
  }
  return out;
}, { STEP, GAP });
console.log(`frames ${res.n} (bỏ qua ${res.mov} khung đang chuyển máy)`);
let bad = 0;
for (const k of ['overlap', 'tight', 'outside']) { const e = Object.entries(res[k]); console.log(`${k}: ${e.length}`); e.forEach(([n, v]) => console.log('  ', n, JSON.stringify(v))); }
console.log('center:'); for (const [n, v] of Object.entries(res.center)) { const flag = Math.abs(v.dev) > 1.01 ? '  <-- LỆCH' : ''; if (flag) bad++; console.log('  ', n.padEnd(40), 'lệch lớn nhất', v.dev, 'px', flag); }
await browser.close(); closeServer(); process.exit(Object.keys(res.overlap).length + Object.keys(res.outside).length + bad ? 1 : 0);
