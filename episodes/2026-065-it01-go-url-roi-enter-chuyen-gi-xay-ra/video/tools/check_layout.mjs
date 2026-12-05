// check_layout.mjs — kiểm bố cục theo hộp chữ đã đăng ký (window.TEXTS) và các tấm (window.__plates: đồng hồ, phụ đề + bóng).
// Chạy: node tools/check_layout.mjs [bước=0.2] [t0 t1]   (cần LIB=~/lemo-opuscar; dùng page.mjs của thư viện)
// Lỗi: chữ ra ngoài x 180–900 / y 250–1470; hai khối chữ khác nhóm cách nhau < 14 px; chữ cách tấm đồng hồ/phụ đề < 14 px.
import path from 'path'; import { fileURLToPath } from 'url';
const LIB = process.env.LIB || path.join(process.env.HOME, 'lemo-opuscar');
const { openDemo, closeServer } = await import(path.join(LIB, 'core/render/page.mjs'));
const HERE = path.dirname(fileURLToPath(import.meta.url)), DIR = path.dirname(HERE);
const STEP = +(process.argv[2] || 0.2), T0 = +(process.argv[3] || 0), T1 = +(process.argv[4] || 1e9), GAP = 14;
const { browser, page } = await openDemo(DIR, { w: 1080, h: 1920, q: '', gl: true });
const res = await page.evaluate(({ STEP, T0, T1, GAP }) => {
  const out = [], grp = id => id.replace(/^(r\d|cart|end|st|sub|counter|stamp|r8).*/, '$1');
  const T = Math.min(window.DUR, T1);
  for (let t = T0; t <= T; t += STEP) {
    window.render(t);
    const B = (window.TEXTS() || []).filter(b => !/^sub-/.test(b.id)), P = window.__plates || [];
    for (const b of B) if (b.x0 < 180 - 1 || b.x1 > 900 + 1 || b.y0 < 250 - 1 || b.y1 > 1470 + 1) out.push({ t, k: 'safe', a: b.id, box: [b.x0, b.y0, b.x1, b.y1].map(Math.round) });
    const gap = (a, b) => Math.max(a.x0 - b.x1, b.x0 - a.x1, a.y0 - b.y1, b.y0 - a.y1);
    for (let i = 0; i < B.length; i++) for (let j = i + 1; j < B.length; j++) {
      const a = B[i], b = B[j]; if (grp(a.id) === grp(b.id) && !/^st/.test(a.id)) continue;
      if (a.id === b.id) continue; const g = gap(a, b); if (g < GAP) out.push({ t, k: 'gap', a: a.id, b: b.id, g: Math.round(g) });
    }
    for (const b of B) for (const p of P) { if (/^counter/.test(b.id) && p.id === 'counter') continue; const g = gap(b, p); if (g < GAP) out.push({ t, k: 'plate', a: b.id, b: p.id, g: Math.round(g) }); }
  }
  return out;
}, { STEP, T0, T1, GAP });
await browser.close(); closeServer();
const key = r => r.k + ' ' + r.a + ' ' + (r.b || ''), by = {};
for (const r of res) (by[key(r)] ||= []).push(r);
for (const [k, v] of Object.entries(by)) console.log(k.padEnd(34), 't', v[0].t.toFixed(1), '→', v[v.length - 1].t.toFixed(1), `(${v.length})`, v[0].g ?? JSON.stringify(v[0].box));
console.log(res.length ? `LỖI: ${res.length} mẫu` : 'SẠCH');
process.exit(res.length ? 1 : 0);
