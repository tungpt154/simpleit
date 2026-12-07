// check-layout.mjs — kiểm bố cục theo khung: chữ/khung không chồng nhau (khác nhóm, chừa ≥ GAP), nằm trong vùng an toàn, khung căn tâm x=540,
// phụ đề y ≥ 1310, mọi thứ khác đáy ≤ 1290. Chạy: node tools/check-layout.mjs <video_dir> [--step 0.25] [--gap 10]
import path from 'path';
const LIB = process.env.LIB || (process.env.HOME + '/lemo-opuscar');
const { openDemo, closeServer } = await import(path.join(LIB, 'core/render/page.mjs'));
const args = process.argv.slice(2), dir = path.resolve(args[0]);
const opt = (k, d) => { const i = args.indexOf(k); return i >= 0 ? +args[i + 1] : d; };
const step = opt('--step', .25), GAP = opt('--gap', 10);
const { browser, page } = await openDemo(dir, { w: 1080, h: 1920, gl: false });
const dur = await page.evaluate(() => window.DUR);
import fs from 'fs';
const REW = JSON.parse(fs.readFileSync(path.join(dir, 'timeline.json'))).segs.filter(s => s.glyph === 'rew');
const inRew = t => REW.some(s => t >= s.t0 && t <= s.t1);   // rung ngang khi tua là chủ ý
const issues = new Map(); let maxC = 0;
const add = (k, t, msg) => { const e = issues.get(k) || { first: t, last: t, n: 0, msg }; e.last = t; e.n++; issues.set(k, e); };
for (let t = 0; t < dur; t += step) {
  const boxes = await page.evaluate(t => window.inspectLayout(t), t);
  for (const b of boxes) {
    const name = b.text || b.kind + ':' + b.g;
    if (![b.left, b.right, b.top, b.bottom].every(Number.isFinite)) { add('nan' + name, t, `toạ độ NaN: ${name}`); continue; }
    if (b.left < 179 || b.right > 901 || b.top < 250 || b.bottom > 1440) add('safe' + name, t, `ngoài vùng an toàn: ${name} (${b.left.toFixed(0)}..${b.right.toFixed(0)}, ${b.top.toFixed(0)}..${b.bottom.toFixed(0)})`);
    if (b.kind === 'caption') { if (b.top < 1309.5) add('capTop', t, `phụ đề top ${b.top.toFixed(0)} < 1310`); }
    else if (b.bottom > 1290.5 && b.g !== 'caption') add('low' + name, t, `đè vùng phụ đề: ${name} bottom ${b.bottom.toFixed(0)}`);
    if (b.kind === 'frame' || b.kind === 'caption') { const c = (b.left + b.right) / 2, d = Math.abs(c - 540); maxC = Math.max(maxC, d); if (d > 1 && !inRew(t)) add('ctr' + b.g, t, `lệch tâm ${b.kind}:${b.g} ${c.toFixed(1)}`); }
  }
  for (let i = 0; i < boxes.length; i++) for (let j = i + 1; j < boxes.length; j++) {
    const p = boxes[i], q = boxes[j]; if (p.g === q.g) continue;
    const dx = Math.min(p.right, q.right) - Math.max(p.left, q.left), dy = Math.min(p.bottom, q.bottom) - Math.max(p.top, q.top);
    if (dx > -GAP && dy > -GAP) add(`ov${p.g}~${q.g}`, t, `chồng/sát: ${p.text || p.g} ↔ ${q.text || q.g} (dx=${dx.toFixed(0)}, dy=${dy.toFixed(0)})`);
  }
}
await browser.close(); closeServer();
const rows = [...issues.values()].sort((a, b) => a.first - b.first);
for (const e of rows) console.log(`${e.first.toFixed(2)}–${e.last.toFixed(2)} (${e.n}) ${e.msg}`);
console.log(`lệch tâm tối đa của khung: ${maxC.toFixed(2)} px`);
console.log(rows.length ? `${rows.length} nhóm lỗi` : 'SẠCH');
process.exit(rows.length ? 1 : 0);
