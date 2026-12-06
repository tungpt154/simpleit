// check_clusters.mjs — tâm nét mực của CỤM: khối code (9 dòng), cụm 5 thanh nhịp 7 (nhãn+thanh+giá trị), vòng khoanh/thanh không đo ở đây. In ra số đo.
import path from 'path'; import { fileURLToPath } from 'url';
const LIB = process.env.LIB || '/Users/tungpt/lemo-opuscar';
const { openDemo, closeServer } = await import(LIB + '/core/render/page.mjs');
const here = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const { browser, page } = await openDemo(here, { w: 1080, h: 1920, q: 'nopen=1', gl: false });
const r = await page.evaluate(() => {
  const o = {};
  window.render(40); const t1 = window.TEXTS(0.0).filter(b => b.grp === 'code'); 
  const c = window.TEXTS(20.0 - 0.0).filter(b => b.grp === 'code');
  const bb = a => a.length ? [Math.min(...a.map(b => b.x0)), Math.max(...a.map(b => b.x1))] : null;
  const code = window.TEXTS(19.9).filter(b => b.grp === 'code'); o.code = bb(code);
  const bars = window.TEXTS(52.0 - 0).filter(b => b.id.startsWith('bl') || b.id.startsWith('bv')); o.bars = bb(bars);
  const bars2 = window.TEXTS(53.4).filter(b => b.id.startsWith('bl') || b.id.startsWith('bv')); o.bars_full = bb(bars2);
  return o;
});
let bad = 0;
for (const [k, v] of Object.entries(r)) { if (!v) { console.log(k, 'không có'); continue; } const c = (v[0] + v[1]) / 2; console.log(`${k}: x ${v[0].toFixed(1)}–${v[1].toFixed(1)}, tâm ${c.toFixed(2)} (lệch ${(c - 540).toFixed(2)})`); if (k !== 'bars' && Math.abs(c - 540) > 1) bad++; }
await browser.close(); closeServer(); process.exit(bad ? 1 : 0);
