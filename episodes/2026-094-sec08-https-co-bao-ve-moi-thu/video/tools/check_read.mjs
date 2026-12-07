// check_read.mjs - thời gian đọc của từng mảnh chữ trên bo (không tính phụ đề): từ lúc plot xong (p=1, a>=.95) tới lúc mờ/rời khung/whip. Cần: ký tự/15 + 1,5 s (STYLE §4/DIRECTOR §7); tối thiểu 1,5 s.
import path from 'path'; import { fileURLToPath } from 'url';
const LIB = process.env.LIB || '/Users/tungpt/lemo-opuscar';
const { openDemo, closeServer } = await import(LIB + '/core/render/page.mjs');
const here = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const { browser, page } = await openDemo(here, { w: 1080, h: 1920, q: '' });
const r = await page.evaluate(() => { const live = {}, res = []; const step = 1 / 30;
  for (let t = 0; t <= window.DUR; t += step) { const B = window.TEXTS(t).filter(b => !b.sub); const now = new Set();
    for (const b of B) { const k = b.id + '@' + Math.round(b.y0 / 40) + ':' + Math.round(b.x0 / 40); const ok = b.p > .999 && b.a >= .95 && b.y0 > 240 && b.y1 < 1470 && b.x0 > 100 && b.x1 < 980 && !window.MOVING(t); if (ok) { now.add(k); (live[k] = live[k] || { id: b.id, text: b.text, t0: t, n: b.text.replace(/[ \/]/g, '').length }).t1 = t; } }
    for (const k of Object.keys(live)) if (!now.has(k) && live[k].closed !== 1) { live[k].closed = 1; res.push(live[k]); } }
  for (const k of Object.keys(live)) if (!live[k].closed) res.push(live[k]); return res; });
let bad = 0; for (const x of r) { const dur = x.t1 - x.t0 + 1 / 30, need = x.n / 15 + 1.5, flag = dur < 1.5 ? 'DƯỚI 1,5 s' : dur < need ? 'dưới quy tắc' : 'ok'; if (flag !== 'ok') bad++; console.log(`${x.id.padEnd(12)} ${x.t0.toFixed(2).padStart(6)}-${x.t1.toFixed(2).padStart(6)}  ${dur.toFixed(2)} s  cần ${need.toFixed(2)}  ${flag}  ${x.text.slice(0, 40)}`); }
console.log('mảnh', r.length, 'chưa đạt quy tắc', bad); await browser.close(); closeServer();
