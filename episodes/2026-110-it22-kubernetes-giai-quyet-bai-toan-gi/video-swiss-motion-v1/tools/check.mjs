// check.mjs — kiểm bố cục mọi khung (24 fps): chữ ra ngoài vùng, chữ chồng chữ (khe < 12 px), chữ đè hình không thuộc nó.
// Chạy: cd ~/lemo-opuscar && node /đường/dẫn/video/tools/check.mjs /đường/dẫn/video
import { openDemo, closeServer } from '/Users/tungpt/lemo-opuscar/core/render/page.mjs';
const dir = process.argv[2]; const { browser, page } = await openDemo(dir, { w: 1080, h: 1920 });
const dur = await page.evaluate(() => window.DUR); const bad = new Map(); let n = 0;
const GAP = 12;
for (let f = 0; f < dur * 24; f++) {
  const t = f / 24;
  const inPan = [[14.375,15.125],[22.5,23.25],[38.375,39.125],[43.625,44.375],[49.75,50.5],[55.875,56.625],[60.875,61.875]].some(([a,b]) => t >= a - .01 && t <= b + .01);
  let R = await page.evaluate(t => { window.render(t); return window.LABELS(); }, t);
  R = R.filter(r => r.kind === 'sub' || r.kind === 'flag' || (r.box[3] > 306 && r.box[1] < 1318) || r.id === 'flag' || r.id === 'flag:rule');
  const par = Object.fromEntries(R.filter(r => r.kind === 'shape').map(r => [r.id, r.parent]));
  const tx = R.filter(r => r.kind === 'text' || r.kind === 'sub'), sh = R.filter(r => r.kind === 'shape' && !r.deco);
  const note = (k, m) => { if (!bad.has(k)) bad.set(k, { first: t, last: t, m, n: 0 }); const b = bad.get(k); b.last = t; b.n++; };
  for (const a of tx) {
    const [x0, y0, x1, y1] = a.box;
    const inCam = a.kind === 'sub' ? true : (x0 >= 179 && x1 <= 901);
    if (a.kind === 'sub' ? (y1 > 1440.5 || x0 < 179 || x1 > 901) : (!inCam || (y0 < 249 && a.id !== 'flag' && !inPan))) { if (!(t >= 20.6 && t <= 22.3 && a.kind === 'text')) note('out:' + a.id, `${a.id} ${x0 | 0}-${x1 | 0} ${y0 | 0}-${y1 | 0}`); }
    if (a.kind === 'text' && !inPan && a.id !== 'flag' && (y1 > 1300 || y0 < 306 && a.id !== 'flag')) note('low:' + a.id, `${a.id} y ${y0 | 0}-${y1 | 0}`);
  }
  for (let i = 0; i < tx.length; i++) for (let j = i + 1; j < tx.length; j++) {
    const a = tx[i], b = tx[j]; if (inPan && (a.kind==='sub'||b.kind==='sub'||a.id==='flag'||b.id==='flag')) continue; if (a.grp && a.grp === b.grp) continue;
    const dx = Math.max(a.box[0] - b.box[2], b.box[0] - a.box[2]), dy = Math.max(a.box[1] - b.box[3], b.box[1] - a.box[3]);
    if (dx < GAP && dy < GAP) { if (a.on && a.on === b.on) { if (dx < 0 && dy < 0) note('tt:' + a.id + b.id, `${a.id} x ${b.id} overlap`); } else note('tt:' + a.id + '|' + b.id, `${a.id} x ${b.id} dx${dx | 0} dy${dy | 0}`); }
  }
  for (const a of tx) for (const s of sh) {
    if (inPan && (a.kind==='sub'||a.id==='flag')) continue;
    if (s.id === a.on || s.id === par[a.on] || s.id === a.on) continue;
    if (par[s.id] && par[s.id] === a.on) continue;
    const dx = Math.max(a.box[0] - s.box[2], s.box[0] - a.box[2]), dy = Math.max(a.box[1] - s.box[3], s.box[1] - a.box[3]);
    if (dx < 0 && dy < 0) note('ts:' + a.id + '|' + s.id, `${a.id} on shape ${s.id}`);
  }
  n++;
}
console.log('frames', n);
for (const [k, b] of bad) console.log(k, b.first.toFixed(2), '-', b.last.toFixed(2), 'n=' + b.n, b.m);
if (!bad.size) console.log('CLEAN');
await browser.close(); closeServer();
