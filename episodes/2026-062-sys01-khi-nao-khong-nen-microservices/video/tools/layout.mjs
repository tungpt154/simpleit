// layout.mjs — kiểm bố cục: chữ trong vùng an toàn, không chồng/chạm nhau (hở ≥ 12 px giữa hộp chữ/hình; ≥ 14 px khi tính cả viền + bóng cứng của tấm telop/phụ đề — kind 'shadow'), tâm các cụm ở x=540.
// Chạy: node tools/layout.mjs [--step 0.125]   (cần LIB; dùng page.mjs của thư viện). Thoát 1 nếu có lỗi.
import path from 'path'; import { fileURLToPath } from 'url';
const LIB = process.env.LIB || path.join(process.env.HOME, 'lemo-opuscar'), HERE = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const { openDemo, closeServer } = await import(path.join(LIB, 'core/render/page.mjs'));
const si = process.argv.indexOf('--step'), step = si > 0 ? +process.argv[si + 1] : .125;
const { browser, page } = await openDemo(HERE, { w: 1080, h: 1920, q: 'np=1', gl: false });
const res = await page.evaluate(({ step }) => {
  const GAP = 12, GAPS = 14, out = { safe: {}, ov: {}, centre: {} };
  const scenesAt = []; const N = Math.floor(window.DUR / step);
  for (let i = 0; i <= N; i++) {
    const t = i * step; window.render(t); const L = window.LAYOUT();
    for (const b of L) {
      if (b.kind === 'text' && b.grp !== 'sub' && !(b.x0 >= 180 - 1 && b.x1 <= 900 + 1 && b.y0 >= 250 - 1 && b.y1 <= 1470)) { const k = b.id; (out.safe[k] ??= { t, b: [b.x0 | 0, b.y0 | 0, b.x1 | 0, b.y1 | 0] }); }
      if ((b.kind === 'sub' || b.kind === 'shadow' && b.grp === 'sub') && (b.y1 > 1440 + 1 || b.x0 < 180 - 1 || b.x1 > 900 + 1)) out.safe['SUB ' + b.id] ??= { t, b: [b.x0 | 0, b.y0 | 0, b.x1 | 0, b.y1 | 0] };
    }
    for (let a = 0; a < L.length; a++) for (let c = a + 1; c < L.length; c++) {
      const A = L[a], B = L[c]; if (A.grp === B.grp) continue;
      const GP = A.kind === 'shadow' || B.kind === 'shadow' ? GAPS : GAP;
      if (A.x0 < B.x1 + GP && B.x0 < A.x1 + GP && A.y0 < B.y1 + GP && B.y0 < A.y1 + GP) { const k = [A.id, B.id].sort().join(' × '); const o = out.ov[k] ??= { t0: t, t1: t, A: [A.x0 | 0, A.y0 | 0, A.x1 | 0, A.y1 | 0], B: [B.x0 | 0, B.y0 | 0, B.x1 | 0, B.y1 | 0] }; o.t1 = t; }
    }
    const grp = {}; for (const b of L) if (b.kind !== 'shadow' && (b.kind !== 'art' || b.grp === 'tracker')) { const g = (grp[b.grp] ??= { x0: 1e9, x1: -1e9 }); g.x0 = Math.min(g.x0, b.x0); g.x1 = Math.max(g.x1, b.x1); }
    for (const k of ['tracker', 'sub', 'board', 'fin:c', 'outro', 'verdict', 'card', 'r1', 'r2', 'r3', 'r4', 'bonus', 'tile0', 'tile1', 'hook:q']) if (grp[k]) { const c = (grp[k].x0 + grp[k].x1) / 2; const o = out.centre[k] ??= { min: 1e9, max: -1e9 }; o.min = Math.min(o.min, c); o.max = Math.max(o.max, c); }
  }
  return out;
}, { step });
await browser.close(); closeServer();
let bad = 0;
for (const [k, v] of Object.entries(res.safe)) { bad++; console.log('NGOÀI VÙNG AN TOÀN', k, 'từ', v.t.toFixed(2), v.b.join(',')); }
for (const [k, v] of Object.entries(res.ov)) { bad++; console.log(`CHỒNG/CHẠM ${k}  ${v.t0.toFixed(2)}–${v.t1.toFixed(2)}  A[${v.A}] B[${v.B}]`); }
for (const [k, v] of Object.entries(res.centre)) console.log(`tâm ${k.padEnd(8)} ${v.min.toFixed(1)} … ${v.max.toFixed(1)}`);
console.log(bad ? `${bad} lỗi` : 'sạch'); process.exit(bad ? 1 : 0);
