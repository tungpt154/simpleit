// check-layout.mjs — kiểm bố cục theo hộp bao do film.js ghi (window.layoutAt): chữ/nhãn/khung/mũi tên không đè nhau, cách nhau ≥ 12 px,
// nằm trong vùng an toàn x 180–900 / y 250–1470, tâm nét mực của phần tử căn giữa = 540 ± 1 px. Công cụ KHÔNG thay mắt người.
// Chạy: node ~/lemo-opuscar/... (xem build.sh)  node tools/check-layout.mjs [bước=0.25] [t0 t1]
import path from 'path'; import { fileURLToPath } from 'url';
const LIB = process.env.LIB || path.join(process.env.HOME, 'lemo-opuscar');
const { openDemo, closeServer } = await import(path.join(LIB, 'core/render/page.mjs'));
const HERE = path.dirname(fileURLToPath(import.meta.url)), DIR = path.resolve(HERE, '..');
const step = +process.argv[2] || .25, A = +process.argv[3] || 0;
const GAP = 12, SAFE = { x0: 180, x1: 900, y0: 250, y1: 1470 }, TOL = 1;
const { browser, page } = await openDemo(DIR, { w: 1080, h: 1920, q: '', gl: false });
const dur = await page.evaluate(() => window.DUR), starts = await page.evaluate(() => { const T = window.__SC; return T || null; });
const B = +process.argv[4] || dur;
const tl = JSON.parse((await import('fs')).readFileSync(path.join(DIR, 'timeline.json'), 'utf8')), K = tl.K;
const sc = [0, K.beat2, K.beat3, K.beat4, K.beat5, K.beat6, K.beat7, K.beat8, K.beat9, K.beat10, K.beat11];
const inTransition = t => sc.slice(1).some(s => t > s - .08 && t < s + .34);   // cảnh nở ra: chủ ý chồng; kiểm trước và sau
const containers = new Set(['card', 'toast']);
const inside = (a, b) => a.x0 >= b.x0 - 1 && a.x1 <= b.x1 + 1 && a.y0 >= b.y0 - 1 && a.y1 <= b.y1 + 1;
const hit = (a, b, g) => a.x0 < b.x1 + g && b.x0 < a.x1 + g && a.y0 < b.y1 + g && b.y0 < a.y1 + g;
const errs = new Map(); let frames = 0, maxDev = 0, devName = '';
const note = (k, t, m) => { const e = errs.get(k) || { n: 0, t0: t, t1: t, m }; e.n++; e.t1 = t; errs.set(k, e); };
for (let t = A; t < B; t += step) {
  if (inTransition(t)) continue; frames++;
  const L = (await page.evaluate(t => window.layoutAt(t), +t.toFixed(3))).filter(b => b.a >= .5);
  for (const b of L) {
    if (b.kind !== 'toast' && (b.x0 < SAFE.x0 - TOL || b.x1 > SAFE.x1 + TOL || b.y0 < SAFE.y0 - TOL || b.y1 > SAFE.y1 + TOL)) note(`vùng an toàn · ${b.kind} "${b.name}" [${b.x0 | 0},${b.y0 | 0},${b.x1 | 0},${b.y1 | 0}]`, t, 'ngoài x180–900/y250–1470');
    if (b.want != null && Math.abs(b.want - 540) < .5) { const d = (b.x0 + b.x1) / 2 - 540; if (Math.abs(d) > maxDev) { maxDev = Math.abs(d); devName = `${b.name}@${t.toFixed(2)}`; } if (Math.abs(d) > TOL) note(`lệch tâm · "${b.name}" ${d.toFixed(1)} px`, t, ''); }
  }
  for (let i = 0; i < L.length; i++) for (let j = i + 1; j < L.length; j++) {
    const a = L[i], b = L[j]; if (a.grp && a.grp === b.grp) continue;
    const ca = containers.has(a.kind), cb = containers.has(b.kind);
    let bad = null;
    if (!ca && !cb) { if (hit(a, b, GAP)) bad = 'chồng/sát (<12px)'; }
    else if (ca && cb) { if (!(inside(a, b) || inside(b, a)) && hit(a, b, GAP)) bad = 'thẻ chồng/sát thẻ'; }
    else { const [c, x] = ca ? [a, b] : [b, a]; if (!inside(x, c) && hit(x, c, GAP)) bad = 'phần tử cắt/sát viền thẻ'; }
    if (bad) note(`${bad} · "${a.name}" × "${b.name}"`, t, '');
  }
}
console.log(`khung kiểm: ${frames} (bước ${step}s, bỏ ${sc.length - 1} cửa sổ chuyển cảnh) · lệch tâm tối đa ${maxDev.toFixed(2)} px (${devName})`);
for (const [k, e] of errs) console.log(`✗ ${k}  ×${e.n}  t=${e.t0.toFixed(2)}–${e.t1.toFixed(2)}`);
console.log(errs.size ? `${errs.size} loại lỗi` : 'SẠCH: không chồng, không sát, trong vùng an toàn');
await browser.close(); closeServer(); process.exit(errs.size ? 1 : 0);
