// check_group.mjs — tâm của CỤM HÌNH CHÍNH (hộp bao của mọi gạch, khay, thẻ, chữ trừ phụ đề/huy hiệu) so với x=540,
// đo ở cuối mỗi nhịp (khi cảnh đã dựng đủ, trước khi whip) và giữa nhịp. Báo lệch; thoát != 0 nếu lệch > 8 px ở cuối nhịp.
import path from 'path'; import { fileURLToPath } from 'url'; import fs from 'fs';
const LIB = process.env.LIB || '/Users/tungpt/lemo-opuscar';
const { openDemo, closeServer } = await import(LIB + '/core/render/page.mjs');
const here = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const TL = JSON.parse(fs.readFileSync(path.join(here, 'timeline.json'), 'utf8')), K = TL.K;
const { browser, page } = await openDemo(here, { w: 1080, h: 1920, q: 'nosmear=1', gl: false });
let bad = 0;
for (let b = 1; b <= 9; b++) {
  const out = [];
  for (const t of [(K['beat' + b] + K['beat' + b + '_end']) / 2, K['beat' + b + '_end'] - .05]) {
    const r = await page.evaluate(t => { const B = (window.TEXTS(t) || []).filter(x => x.x1 > x.x0 && x.a > .5 && x.grp !== 'sub' && x.grp !== 'badge' && x.x1 - x.x0 < 1000);
      if (!B.length) return null; const F = B.filter(x => x.id === 'fig'), r = { x0: Math.min(...B.map(x => x.x0)), x1: Math.max(...B.map(x => x.x1)), n: B.length };
      if (F.length) { r.f0 = Math.min(...F.map(x => x.x0)); r.f1 = Math.max(...F.map(x => x.x1)); } return r; }, t);
    out.push(r ? { t: +t.toFixed(2), x0: Math.round(r.x0), x1: Math.round(r.x1), c: +((r.x0 + r.x1) / 2).toFixed(1), figC: r.f0 === undefined ? null : +((r.f0 + r.f1) / 2).toFixed(1) } : null);
  }
  const e = out[1]; const flag = e && Math.abs(e.c - 540) > 8; if (flag) bad++;
  console.log(`nhịp ${b}: giữa ${JSON.stringify(out[0])}  cuối ${JSON.stringify(out[1])} ${flag ? ' <-- LỆCH' : ''}`);
}
await browser.close(); closeServer(); process.exit(bad ? 1 : 0);
