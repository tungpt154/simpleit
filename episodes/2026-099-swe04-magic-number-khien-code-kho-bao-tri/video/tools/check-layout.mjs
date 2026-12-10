// check-layout.mjs — kiểm bố cục theo khung: chữ/nhãn/Nhãn(mascot) không chồng nhau, chừa ≥ 12 px, nằm trong vùng an toàn, phụ đề không đè chữ đang đọc.
// Chạy: node tools/check-layout.mjs <video_dir> [--step 0.25] [--from 0] [--to 77.8] [--strict]   (cần LIB; dùng openDemo của thư viện)
import path from 'path';
const LIB = process.env.LIB || (process.env.HOME + '/lemo-opuscar');
const { openDemo, closeServer } = await import(path.join(LIB, 'core/render/page.mjs'));
const args = process.argv.slice(2), dir = path.resolve(args[0]);
const opt = (k, d) => { const i = args.indexOf(k); return i >= 0 ? +args[i + 1] : d; };
const step = opt('--step', .25), t0 = opt('--from', 0), t1 = opt('--to', 77.8), GAP = opt('--gap', 12);
const { browser, page } = await openDemo(dir, { w: 1080, h: 1920, q: '', warnings: false });
const issues = new Map();
const add = (k, t, msg) => { const e = issues.get(k) || { first: t, last: t, n: 0, msg }; e.last = t; e.n++; issues.set(k, e); };
const fam = id => id.replace(/[\d_].*$/, '');                       // các dòng cùng một khối (tl0, tl1… / sl0_0 … / code0 …) không tính chồng nhau
// chrome của cửa sổ (tiêu đề, tab, nhãn "Terminal") nằm trong lớp riêng, không đè lên chữ nội dung theo thiết kế
const CHROME = /^(wtitle|tab|ttab)/;
for (let t = t0; t <= t1 + 1e-9; t += step) {
  const R = await page.evaluate(t => { window.render(t); return window.LAYOUT(); }, t);
  const [cx, cy, z] = R.cam, world = R.items.filter(i => !i.screen), screen = R.items.filter(i => i.screen && i.op > .3);
  const scr = i => ({ ...i, sx0: (i.x0 - cx) * z + 540, sx1: (i.x1 - cx) * z + 540, sy0: (i.y0 - cy) * z + 960, sy1: (i.y1 - cy) * z + 960 });
  const S = world.map(scr);
  for (let a = 0; a < S.length; a++) for (let b = a + 1; b < S.length; b++) {
    const p = S[a], q = S[b];
    if (!p.mascot && !q.mascot && fam(p.id) === fam(q.id)) continue;
    // QA v1: không còn bỏ qua Nhãn đang nhảy — Nhãn không được đi ngang dòng có chữ
    const dx = Math.min(p.x1, q.x1) - Math.max(p.x0, q.x0), dy = Math.min(p.y1, q.y1) - Math.max(p.y0, q.y0);
    if (dx > -GAP && dy > -GAP) {
      if (p.mascot || q.mascot) { const m = p.mascot ? p : q, o = p.mascot ? q : p; if (m.y1 <= o.y0 + 14 && dx > -GAP && dy <= 14) continue; }   // chân Nhãn chạm mép trên dòng mà nó đứng
      add(`${p.id}~${q.id}`, t, `${p.id} ↔ ${q.id}: chồng/sát (dx=${dx.toFixed(0)}, dy=${dy.toFixed(0)})`);
    }
  }
  for (const i of S) { if (i.mascot) continue;
    const cl = i.sx0 < 0 || i.sx1 > 1080 || i.sy0 < 0 || i.sy1 > 1920;
    if (cl && i.op > .2) add(`out:${i.id}`, t, `${i.id} tràn khỏi khung (${i.sx0.toFixed(0)}..${i.sx1.toFixed(0)}, ${i.sy0.toFixed(0)}..${i.sy1.toFixed(0)}) z=${z.toFixed(2)}`);
    if (z <= 1.06 && i.op > .2 && (i.x0 < 180 - 2 || i.x1 > 900 + 2)) add(`safe:${i.id}`, t, `${i.id} ra ngoài x 180–900 (${i.x0.toFixed(0)}..${i.x1.toFixed(0)})`);
  }
  for (const c of screen) {                                          // phụ đề / pill / chip so với chữ và Nhãn (toạ độ màn hình)
    for (const i of S) {
      if (i.op < .25) continue;
      const dy = Math.min(i.sy1, c.y1) - Math.max(i.sy0, c.y0), dx = Math.min(i.sx1, c.x1) - Math.max(i.sx0, c.x0);
      if (dx > -GAP && dy > -GAP && (dx > 0 && dy > 0 || c.id !== 'caption')) add(`${c.id}:${i.id}`, t, `${c.id} đè/sát "${i.id}" (dx=${dx.toFixed(0)}, dy=${dy.toFixed(0)})`);
    }
    if (c.id === 'caption' && c.y1 > 1440 + .5) add('cap:bottom', t, `đáy phụ đề ${c.y1.toFixed(0)} > 1440`);
    const mid = (c.x0 + c.x1) / 2; if (Math.abs(mid - 540) > 1) add(`mid:${c.id}`, t, `${c.id} lệch tâm: ${mid.toFixed(1)}`);
  }
  for (let a = 0; a < screen.length; a++) for (let b = a + 1; b < screen.length; b++) {
    const p = screen[a], q = screen[b], dy = Math.min(p.y1, q.y1) - Math.max(p.y0, q.y0), dx = Math.min(p.x1, q.x1) - Math.max(p.x0, q.x0);
    if (dx > 0 && dy > -GAP + .5) add(`${p.id}~${q.id}`, t, `${p.id} ↔ ${q.id} sát/chồng (dy=${dy.toFixed(0)})`);
  }
}
await browser.close(); closeServer();
const rows = [...issues.entries()].sort((a, b) => a[1].first - b[1].first);
for (const [k, e] of rows) console.log(`${e.first.toFixed(2)}–${e.last.toFixed(2)} (${e.n} mẫu) ${e.msg}`);
console.log(rows.length ? `\n${rows.length} nhóm lỗi` : 'SẠCH: không có chồng/sát/tràn');
process.exit(rows.length ? 1 : 0);
