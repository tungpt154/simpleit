// text_center.mjs — tâm ngang của cụm chữ (hộp chữ đã đăng ký, không tính đồng hồ/phụ đề) tại các khung nghỉ; gợi ý chỉnh x camera (G).
// Dùng: node tools/text_center.mjs [t ...]
import path from 'path'; import fs from 'fs'; import { fileURLToPath } from 'url';
const LIB = process.env.LIB || path.join(process.env.HOME, 'lemo-opuscar');
const { openDemo, closeServer } = await import(path.join(LIB, 'core/render/page.mjs'));
const DIR = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const K = JSON.parse(fs.readFileSync(path.join(DIR, 'timeline.json'))).K;
const REST = [1.0, 9.0, K.beat2 + 7.0, K.beat3 + 9.0, K.beat4 + 7.5, K.b5_mahoa + 1.2, K.beat6 + 7.0, K.b7_chu + 1.0, K.beat8 + 5.0, 89.3];
const ts = process.argv.slice(2).map(Number); if (!ts.length) ts.push(...REST);
const { browser, page } = await openDemo(DIR, { w: 1080, h: 1920, q: 'nosub=1', gl: true });
for (const t of ts) {
  const r = await page.evaluate(t => { window.render(t); const B = [...(window.TEXTS() || []).filter(b => !/^counter/.test(b.id)), ...(window.__cards || [])]; if (!B.length) return null;
    return { x0: Math.min(...B.map(b => b.x0)), x1: Math.max(...B.map(b => b.x1)), y0: Math.min(...B.map(b => b.y0)), y1: Math.max(...B.map(b => b.y1)), n: B.length }; }, t);
  if (!r) { console.log('t', t.toFixed(2), 'không có chữ'); continue; }
  const c = (r.x0 + r.x1) / 2; console.log('t', t.toFixed(2).padStart(6), 'x', Math.round(r.x0), '–', Math.round(r.x1), 'tâm', c.toFixed(1), 'lệch', (c - 540).toFixed(1), 'y', Math.round(r.y0), '–', Math.round(r.y1), 'n', r.n);
}
await browser.close(); closeServer();
