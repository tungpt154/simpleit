// dump_texts.mjs — mọi chữ nhìn thấy theo từng cảnh (đọc từ khung thật qua window.TEXTS) → JSON. Dùng viết bảng "Chữ trên màn hình" trong storyboard.md.
import path from 'path'; import { fileURLToPath } from 'url'; import fs from 'fs';
const LIB = process.env.LIB || '/Users/tungpt/lemo-opuscar';
const { openDemo, closeServer } = await import(LIB + '/core/render/page.mjs');
const here = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const TL = JSON.parse(fs.readFileSync(path.join(here, 'timeline.json'), 'utf8')), K = TL.K;
const SC = [['S1', 0, K.beat2], ['S2', K.beat2, K.beat3], ['S3', K.beat3, K.beat4], ['S4', K.beat4, K.beat5], ['S5', K.beat5, K.beat6], ['S6', K.beat6, K.beat7], ['S7', K.beat7, K.stop], ['STOP', K.stop, K.run], ['S8', K.run, K.beat9], ['S9', K.beat9, K.beat10], ['S10', K.beat10, TL.dur - .05]];
const { browser, page } = await openDemo(here, { w: 1080, h: 1920, q: 'nosub=1', gl: false });
const res = await page.evaluate(SC => SC.map(([n, a, b]) => { const seen = new Map(); for (let t = a; t < b; t += .1) { window.render(t); for (const r of window.TEXTS(t) || []) { if (r.grp === 'grid' || r.grp === 'hud' || r.grp === 'lab') { const k = r.grp + ':' + r.text; if (!seen.has(k)) seen.set(k, [r.grp, r.text, +t.toFixed(1)]); continue; } if (!r.text) continue; const k = r.id + ':' + r.text; if (!seen.has(k)) seen.set(k, [r.grp || r.id, r.text, +t.toFixed(1)]); } } return { n, a, b, items: [...seen.values()] }; }), SC);
fs.writeFileSync(path.join(here, 'out', 'texts.json'), JSON.stringify(res, null, 1)); console.log('ok', res.map(r => r.n + ':' + r.items.length).join(' '));
await browser.close(); closeServer();
