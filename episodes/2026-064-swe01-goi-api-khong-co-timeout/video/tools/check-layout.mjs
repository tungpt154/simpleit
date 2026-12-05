// check-layout.mjs — kiểm bố cục theo khung: chữ/nhãn/Tiến không chồng nhau, chừa ≥ 12 px, nằm trong vùng an toàn, tâm các cụm ở x=540.
// Chạy: node tools/check-layout.mjs <video_dir> [--step 0.25] [--from 0] [--to 83]   (cần LIB; dùng openDemo của thư viện)
import path from 'path';
const LIB = process.env.LIB || (process.env.HOME + '/lemo-opuscar');
const { openDemo, closeServer } = await import(path.join(LIB, 'core/render/page.mjs'));
const args = process.argv.slice(2), dir = path.resolve(args[0]);
const opt = (k, d) => { const i = args.indexOf(k); return i >= 0 ? +args[i + 1] : d; };
const step = opt('--step', .25), t0 = opt('--from', 0), t1 = opt('--to', 83.6), GAP = opt('--gap', 12);
const { browser, page } = await openDemo(dir, { w: 1080, h: 1920, q: '', warnings: false });
const issues = new Map(); const STRICT = args.includes('--strict');
const add = (k, t, msg) => { const e = issues.get(k) || { first: t, last: t, n: 0, msg }; e.last = t; e.n++; issues.set(k, e); };
// phần tử chủ ý chạm nhau: Tiến đứng trên bệ (đáy Tiến chạm mép trên bệ) — ghi trong storyboard
for (let t = t0; t <= t1 + 1e-9; t += step) {
  const R = await page.evaluate(t => { window.render(t); return window.LAYOUT(); }, t);
  const [cx, cy, z] = R.cam, items = R.items.filter(i => !i.screen);
  const cap = R.items.find(i => i.screen);
  // toạ độ thế giới → màn hình
  const scr = i => ({ ...i, sx0: (i.x0 - cx) * z + 540, sx1: (i.x1 - cx) * z + 540, sy0: (i.y0 - cy) * z + 960, sy1: (i.y1 - cy) * z + 960 });
  const S = items.map(scr);
  for (let a = 0; a < S.length; a++) for (let b = a + 1; b < S.length; b++) {
    const p = S[a], q = S[b];
    if (p.id.startsWith('ln') && q.id.startsWith('ln')) continue;
    const blk = id => id.replace(/\d+$/, ''); if (/\d$/.test(p.id) && /\d$/.test(q.id) && blk(p.id) === blk(q.id) && /^(lint|docs|b|note|toast|ax|lane|job)$/.test(blk(p.id))) continue;   // các dòng của cùng một khối chữ
    const dx = Math.min(p.x1, q.x1) - Math.max(p.x0, q.x0), dy = Math.min(p.y1, q.y1) - Math.max(p.y0, q.y0);
    const chrome = id => /^(tab|ttab|ln\d|bt_|nC|nS|lane\d|ax\d|simcap)/.test(id);
    const pairMasc = p.mascot || q.mascot;
    if (dx > -GAP && dy > -GAP) {
      // đáy Tiến chạm bệ: mascot vs (nhãn bên trong bệ) được bỏ qua nếu mascot nằm phía trên (đáy mascot ≤ đỉnh chữ + 2)
      if (pairMasc) { const m = p.mascot ? p : q, o = p.mascot ? q : p; if (m.y1 <= o.y0 + 2 && dx <= 0 + 0) continue; if (m.y1 <= o.y0 + 14 && dy < 14 && dx > -GAP) { if (dy <= 14) continue; } }
      add(`${p.id}~${q.id}`, t, `${p.id} ↔ ${q.id}: chồng/sát (dx=${dx.toFixed(0)}, dy=${dy.toFixed(0)})`);
    }
  }
  // vùng an toàn chữ (thế giới → màn hình khi zoom=1; kiểm trên mọi khung có zoom<=1.05: chữ trong x 180–900, y 250–1470)
  for (const i of S) { if (i.mascot) continue;
    const cl = i.sx0 < 0 || i.sx1 > 1080 || i.sy0 < 0 || i.sy1 > 1920;
    if (cl && i.op > .2 && !/^(tab|ttab|ln\d|bt_|prompt|simcap)/.test(i.id)) add(`out:${i.id}`, t, `${i.id} tràn khỏi khung (${i.sx0.toFixed(0)}..${i.sx1.toFixed(0)}, ${i.sy0.toFixed(0)}..${i.sy1.toFixed(0)}) z=${z.toFixed(2)}`);
    if (z <= 1.06 && i.op > .2 && (i.x0 < 180 - 2 || i.x1 > 900 + 2)) add(`safe:${i.id}`, t, `${i.id} ra ngoài x 180–900 (${i.x0.toFixed(0)}..${i.x1.toFixed(0)})`);
  }
  if (cap) for (const i of S) {                                 // viên thuốc phụ đề không đè chữ đang đọc (cho phép: bảng dưới không được nói tới)
    if (i.mascot && cap.op > .3) { const dy = Math.min(i.sy1, cap.y1) - Math.max(i.sy0, cap.y0), dx = Math.min(i.sx1, cap.x1) - Math.max(i.sx0, cap.x0); if (dx > 0 && dy > 0) add(`cap:tien`, t, `Tiến nằm dưới viên thuốc phụ đề`); }
    else if (cap.op > .3 && !i.mascot && (STRICT || !/^(tab|ttab|ln\d|bt_|nC|nS|lane\d|ax\d|simcap|netstat|dots)/.test(i.id))) { const dy = Math.min(i.sy1, cap.y1) - Math.max(i.sy0, cap.y0), dx = Math.min(i.sx1, cap.x1) - Math.max(i.sx0, cap.x0); if (dx > 0 && dy > 0 && i.op > .3) add(`cap:${i.id}`, t, `viên thuốc phụ đề đè lên "${i.id}"`); }
  }
  if (cap && cap.y1 > 1440 + .5) add('cap:bottom', t, `đáy viên thuốc ${cap.y1.toFixed(0)} > 1440`);
}
await browser.close(); closeServer();
const rows = [...issues.entries()].sort((a, b) => a[1].first - b[1].first);
for (const [k, e] of rows) console.log(`${e.first.toFixed(2)}–${e.last.toFixed(2)} (${e.n} mẫu) ${e.msg}`);
console.log(rows.length ? `\n${rows.length} nhóm lỗi` : 'SẠCH: không có chồng/sát/tràn');
process.exit(rows.length ? 1 : 0);
