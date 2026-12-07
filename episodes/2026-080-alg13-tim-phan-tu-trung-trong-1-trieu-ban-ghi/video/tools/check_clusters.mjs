// check_clusters.mjs — tâm CỤM: khối code B1/B5 (hợp nét mực các dòng), cặp thẻ hook (hai khung 190–530 / 550–890), cụm 5 cột dải, bảng, dải 16 ô, hàng 20 ô, hàng 13 ô, mảng 8 ô (khung theo rec2), tại thời điểm cụm đã đủ.
import path from 'path'; import { fileURLToPath } from 'url';
const LIB = process.env.LIB || '/Users/tungpt/lemo-opuscar';
const { openDemo, closeServer } = await import(LIB + '/core/render/page.mjs');
const here = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const { browser, page } = await openDemo(here, { w: 1080, h: 1920, q: '', gl: false });
const r = await page.evaluate(() => {
  const o = {}, un = (t, f) => { const a = window.TEXTS(t).filter(f); return a.length ? [Math.min(...a.map(b => b.x0)), Math.max(...a.map(b => b.x1))] : null; };
  o['khung code S1'] = un(8, b => b.id === 'c1_frame'); o['khung code S4'] = un(26, b => b.id === 'c2_frame'); o['khung code S6'] = un(38, b => b.id === 'c6_frame');
  o['thẻ hook'] = un(3, b => b.id === 'card_cs' || b.id === 'card_cb'); o['ma trận'] = un(11.5, b => b.id === 'mx_frame'); o['bảng n (cuối)'] = un(16, b => b.id === 'tbl_all' || b.id.startsWith('tl'));
  o['hàng quét S6'] = un(41, b => b.id === 'scan_row'); o['hàng A→B S8'] = un(61, b => b.id === 'sa_all'); o['hàng ne S8'] = un(62, b => b.id === 'ne_row'); o['cặp kết quả S1'] = un(10, b => b.id === 'r1_pair');
  return o;
});
let bad = 0;
for (const [k, v] of Object.entries(r)) { if (!v) { console.log(k, 'không có'); bad++; continue; } const c = (v[0] + v[1]) / 2; console.log(`${k}: x ${v[0].toFixed(1)}–${v[1].toFixed(1)}, tâm ${c.toFixed(2)} (lệch ${(c - 540).toFixed(2)})`); if (Math.abs(c - 540) > 1.01) bad++; }
await browser.close(); closeServer(); process.exit(bad ? 1 : 0);
