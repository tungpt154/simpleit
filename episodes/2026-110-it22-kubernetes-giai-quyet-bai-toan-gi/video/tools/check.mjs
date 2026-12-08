// check.mjs — kiểm bố cục mọi khung (24 fps): chữ ra ngoài vùng an toàn (x 180–900, y ≥ 250, phụ đề ≤ 1440), chữ chạm/chồng chữ (khe < 12 px).
// Trong cú cuộn trang (PANS) chữ bị cắt bởi vùng cuộn: chỉ kiểm tràn vùng, không kiểm khe. Chạy: cd ~/lemo-opuscar && node /đường/dẫn/video/tools/check.mjs /đường/dẫn/video
import { openDemo, closeServer } from '/Users/tungpt/lemo-opuscar/core/render/page.mjs';
const dir = process.argv[2]; const { browser, page } = await openDemo(dir, { w: 1080, h: 1920 });
const info = await page.evaluate(() => ({ dur: window.DUR, pans: window.F.PANS.map(p => [p[0], p[1]]) }));
const dur = info.dur, bad = new Map(); let n = 0; const GAP = 12;
for (let f = 0; f < dur * 24; f++) {
  const t = f / 24, inPan = info.pans.some(([a, b]) => t >= a - .01 && t <= b + .01);
  const R = await page.evaluate(t => { window.render(t); return window.LABELS(); }, t);
  const tx = R.filter(r => r.kind === 'text' || r.kind === 'sub');
  const note = (k, m) => { if (!bad.has(k)) bad.set(k, { first: t, last: t, m, n: 0 }); const b = bad.get(k); b.last = t; b.n++; };
  for (const a of tx) {
    const [x0, y0, x1, y1] = a.box;
    if (x0 < 179 || x1 > 901 || y0 < 249 || (a.kind === 'sub' && y1 > 1440.5) || (a.kind === 'text' && y1 > 1471)) note('out:' + a.id, `${a.id} ${x0 | 0}-${x1 | 0} ${y0 | 0}-${y1 | 0}`);
  }
  for (let i = 0; i < tx.length; i++) for (let j = i + 1; j < tx.length; j++) {
    const a = tx[i], b = tx[j]; if (a.grp && a.grp === b.grp) continue; if (inPan && !(a.kind === 'sub' || b.kind === 'sub')) { if (!(a.id.startsWith('rn') || b.id.startsWith('rn'))) { } else continue; }
    const dx = Math.max(a.box[0] - b.box[2], b.box[0] - a.box[2]), dy = Math.max(a.box[1] - b.box[3], b.box[1] - a.box[3]);
    if (dx < GAP && dy < GAP && !(inPan && !(a.kind === 'sub' || b.kind === 'sub') && false)) note('tt:' + a.id + '|' + b.id, `${a.id} x ${b.id} dx${dx | 0} dy${dy | 0}`);
  }
  n++;
}
console.log('frames', n);
for (const [k, b] of bad) console.log(k, b.first.toFixed(2), '-', b.last.toFixed(2), 'n=' + b.n, b.m);
if (!bad.size) console.log('CLEAN');
await browser.close(); closeServer();
