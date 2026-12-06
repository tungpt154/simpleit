// check_clusters.mjs — tâm CỤM: khối code B1/B5 (hợp nét mực các dòng), cặp thẻ hook (hai khung 190–530 / 550–890), cụm 5 cột dải, bảng, dải 16 ô, hàng 20 ô, hàng 13 ô, mảng 8 ô (khung theo rec2), tại thời điểm cụm đã đủ.
import path from 'path'; import { fileURLToPath } from 'url';
const LIB = process.env.LIB || '/Users/tungpt/lemo-opuscar';
const { openDemo, closeServer } = await import(LIB + '/core/render/page.mjs');
const here = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const { browser, page } = await openDemo(here, { w: 1080, h: 1920, q: '', gl: false });
const r = await page.evaluate(() => {
  const o = {}, un = (t, f) => { const a = window.TEXTS(t).filter(f); return a.length ? [Math.min(...a.map(b => b.x0)), Math.max(...a.map(b => b.x1))] : null; };
  o['code B1 (t=3)'] = un(3, b => b.id.startsWith('code') && b.grp === 'code');
  o['code B5 (t=31)'] = un(31, b => b.id.startsWith('c5') && b.grp === 'code');
  o['thẻ hook B1 (t=3)'] = un(3, b => b.id === 'card_seq' || b.id === 'card_bin');
  o['thẻ hook B9 (t=68)'] = un(67.9, b => b.id === 'fc_seq' || b.id === 'fc_bin');
  o['dải mini B5'] = un(31, b => b.id === 'mini_strip'); o['dải mini B8'] = un(60.6, b => b.id === 'bis_strip');
  o['hàng 20 ô B6'] = un(45, b => b.id === 'cnt20'); o['hàng 13 ô B4'] = un(25.5, b => b.id === 'seqrow'); o['mảng 8 ô B7'] = un(55.6, b => b.id === 'arr_row');
  o['hàng 3 ô B2'] = un(10.4, b => b.id === 'cmp_row'); o['cặp ô B8'] = un(60, b => b.id === 'ins_pair');
  o['bảng B6 (3 cột)'] = un(45, b => b.id.startsWith('th') && b.grp === 'frame');
  return o;
});
let bad = 0;
for (const [k, v] of Object.entries(r)) { if (!v) { console.log(k, 'không có'); bad++; continue; } const c = (v[0] + v[1]) / 2; console.log(`${k}: x ${v[0].toFixed(1)}–${v[1].toFixed(1)}, tâm ${c.toFixed(2)} (lệch ${(c - 540).toFixed(2)})`); if (Math.abs(c - 540) > 1.01) bad++; }
await browser.close(); closeServer(); process.exit(bad ? 1 : 0);
