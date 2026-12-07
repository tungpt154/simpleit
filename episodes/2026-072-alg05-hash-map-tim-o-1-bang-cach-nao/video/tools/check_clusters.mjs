// check_clusters.mjs — ALG-05: tâm CỤM (hợp nét mực) tại thời điểm cụm đã đủ: dải 8 bóng số, khối code, bảng, hàng đếm, ô outro.
import path from 'path'; import { fileURLToPath } from 'url';
const LIB = process.env.LIB || '/Users/tungpt/lemo-opuscar';
const { openDemo, closeServer } = await import(LIB + '/core/render/page.mjs');
const here = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const { browser, page } = await openDemo(here, { w: 1080, h: 1920, q: '', gl: false });
const r = await page.evaluate(() => {
  const o = {}, un = (t, f) => { const a = window.TEXTS(t).filter(f); return a.length ? [Math.min(...a.map(b => b.x0)), Math.max(...a.map(b => b.x1))] : null; };
  o['bóng số 0–7 (FIG.2, t=13)'] = un(13, b => b.id.startsWith('bal'));
  o['bóng số 0–7 (FIG.7, t=48)'] = un(48, b => b.id.startsWith('bal'));
  o['hàng đếm 6 khoá (FIG.4, t=28.5)'] = un(28.5, b => /^ck\d$/.test(b.id));
  o['khối code (FIG.5, t=31) hợp nét mực'] = un(31, b => b.id.startsWith('c5_'));
  o['khung code (FIG.5, t=31)'] = un(31, b => b.id === 'codebox');
  o['bảng (FIG.6, t=40)'] = un(40, b => b.id === 'thead');
  o['thẻ hook (t=3)'] = un(3, b => b.id === 'card_l' || b.id === 'card_r');
  o['thẻ tóm lại (t=67.5)'] = un(67.5, b => b.id === 'fc_l' || b.id === 'fc_r');
  o['hai thẻ FIG.8 (t=61)'] = un(61, b => b.id === 'card_d' || b.id === 'card_m');
  o['ô outro (t=72)'] = un(72, b => b.id === 'onote');
  return o;
});
let bad = 0;
for (const [k, v] of Object.entries(r)) { if (!v) { console.log(k, 'không có'); bad++; continue; } const c = (v[0] + v[1]) / 2; console.log(`${k}: x ${v[0].toFixed(1)}–${v[1].toFixed(1)}, tâm ${c.toFixed(2)} (lệch ${(c - 540).toFixed(2)})`); if (Math.abs(c - 540) > 1.01) bad++; }
await browser.close(); closeServer(); process.exit(bad ? 1 : 0);
