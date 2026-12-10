// film.js — EXP-06 "Một log debug làm đầy ổ cứng" (style dataviz = Data Storytelling, Canvas 2D, 1080×1920, 24 fps).
// Một tờ giấy; mỗi nhịp là một "trang" xếp dọc trên tờ giấy, máy quay (pedestal) trượt từ trang này sang trang kế trong khe lặng giữa hai nhịp.
// Mọi hình là phép toán biểu đồ: cột lớn lên, ngưỡng hạ xuống, đường dốc lên tới trần, giấy rách, chấm lấp đầy, gạch bỏ, viết lại.
// render(t) thuần theo t; mọi mốc lấy từ timeline.json (K) — không có số thời gian gõ tay ngoài các độ lệch ngắn quanh mốc.
import * as E from './engine.js';
import { clamp, lerp, seg, eio, eo, ss, hash } from '/core/lib.js';
const { P, W, H } = E;
const PAGE = 1700;                       // khoảng cách dọc giữa hai trang trên tờ giấy (trang kế nằm ngoài khung khi máy dừng)
const ACC = '#D4521C';                   // một màu nhấn: cột DEBUG (mức gây hại)
const PALE = '#E8E1D2';                  // mực nhạt: INFO, bản bị giới hạn, ô trống
const BLUE = P.blue, RED = P.red, INK = P.ink, SOFT = P.inkSoft;

export async function build(TLJ, ONS) {
  const K = TLJ.K, DUR = TLJ.dur, k = n => { if (!(n in K)) throw new Error('thiếu mốc ' + n); return K[n]; };
  const BOXES = [], EV = [], ev = (t, type, o = {}) => EV.push({ t: +t.toFixed(3), type, ...o });
  let TIP = null;                         // đầu bút chì (toạ độ màn hình) của nét đang vẽ trong khung hiện tại

  // ───────── chữ in (đo mực, ghi hộp để kiểm bố cục) và chữ viết tay
  const FAM = { mono: ['IBM Plex Mono', 500, 0.5], serif: ['Newsreader', 400, 0], bold: ['Newsreader', 600, 0] };
  function reg(g, id, text, x0, y0, x1, y1, px, a) {
    const M = g.getTransform(), p = (x, y) => [M.a * x + M.c * y + M.e, M.b * x + M.d * y + M.f];
    const [ax, ay] = p(x0, y0), [bx, by] = p(x1, y1);
    BOXES.push({ id: id || text, text, box: [Math.min(ax, bx), Math.min(ay, by), Math.max(ax, bx), Math.max(ay, by)], a, px: px * M.a });
  }
  // T(g, str, x, y(baseline), {f:'mono'|'serif'|'bold', px, color, a, align:'c'|'l'|'r', prog, italic, id, sub})
  function T(g, s, x, y, o = {}) {
    const { f = 'serif', px = 34, color = INK, a = 1, align = 'c', prog = 1, italic = false, id = null, ls = null, rise = 0 } = o;
    if (a <= 0.01 || prog <= 0) return 0;
    const [fam, wt, ls0] = FAM[f];
    g.save(); g.font = `${italic ? 'italic ' : ''}${wt} ${px}px "${fam}"`; g.letterSpacing = (ls ?? ls0) + 'px';
    g.textBaseline = 'alphabetic'; g.textAlign = 'left'; g.fillStyle = color; g.globalAlpha *= a;
    const m = g.measureText(s), abl = m.actualBoundingBoxLeft, abr = m.actualBoundingBoxRight;
    const x0 = align === 'c' ? x - (abr - abl) / 2 : align === 'l' ? x + abl : x - abr, yy = y + (1 - ss(a)) * rise;
    if (prog < 1) { g.beginPath(); g.rect(x0 - abl - 2, yy - px * 1.1, (abr + abl) * prog + 4, px * 1.6); g.clip(); }
    g.fillText(s, x0, yy);
    if (!o.noreg) reg(g, id, s, x0 - abl, yy - m.actualBoundingBoxAscent, x0 + abr, yy + m.actualBoundingBoxDescent, px, g.globalAlpha);
    g.restore(); return abr + abl;
  }
  // chữ viết tay (bút chì xanh/đỏ); align 'c' căn theo bề rộng đo được
  function Hd(g, s, x, y, o = {}) {
    const { size = 44, color = BLUE, a = 1, prog = 1, align = 'c', id = null } = o;
    if (a <= .01 || prog <= 0) return null;
    g.save(); g.globalAlpha *= a;
    const r = E.handText(g, s, x, y, { size, color, progress: prog, align: align === 'c' ? 'center' : align === 'l' ? 'left' : 'right', font: 'PatrickHand', weight: 400 });
    g.restore();
    reg(g, id, s, r.left, y - size * .72, r.left + r.w * (prog >= 1 ? 1 : prog), y + size * .25, size, a);
    if (prog < 1) setTip(g, r.tip[0], r.tip[1]);
    return r;
  }
  function setTip(g, x, y) { const M = g.getTransform(); TIP = [M.a * x + M.c * y + M.e, M.b * x + M.d * y + M.f]; }
  function stroke(g, pts, o = {}) {              // nét bút chì; ghi đầu bút khi đang vẽ
    const tip = E.pencilStroke(g, pts, o);
    if (o.progress != null && o.progress > 0 && o.progress < 1 && tip) setTip(g, tip[0], tip[1]);
    return tip;
  }
  const rect = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
  function block(g, x0, y0, x1, y1, o = {}) {    // hình chữ nhật mực: nền phẳng + gạch chéo + viền bút chì
    if (y1 - y0 < 1 || x1 - x0 < 1) return;
    E.inkShape(g, rect(x0, y0, x1, y1), { fill: o.fill ?? PALE, hatch: o.hatch ?? .45, seed: o.seed ?? 3, width: o.width ?? 1.8, stroke: o.stroke ?? INK, progress: o.progress ?? 1 });
  }
  function dashV(g, x, y0, y1, o = {}) { E.dashedCell(g, x - .01, y0, x + .01, y1, { color: o.color ?? INK, dash: o.dash ?? 12, gap: o.gap ?? 8, width: o.width ?? 2, progress: o.progress ?? 1 }); }
  function dashH(g, x0, x1, y, o = {}) {         // đường ngang đứt nét (ngưỡng, trần)
    const dash = o.dash ?? 14, gap = o.gap ?? 9, pr = clamp(o.progress ?? 1), end = x0 + (x1 - x0) * pr;
    g.save(); g.strokeStyle = o.color ?? INK; g.lineWidth = o.width ?? 2.2; g.lineCap = 'round'; g.globalAlpha *= o.a ?? 1;
    for (let x = x0; x < end; x += dash + gap) { g.beginPath(); g.moveTo(x, y); g.lineTo(Math.min(end, x + dash), y); g.stroke(); }
    g.restore();
  }
  const tipOf = (arr, pr) => arr[Math.min(arr.length - 1, Math.floor(clamp(pr) * (arr.length - 1)))];

  // ───────── trang: mốc thời gian và chỉ số
  const B = i => k('beat' + i), BE = i => k('beat' + i + '_end');
  const PG = { 1: 0, 2: 1, 3: 1, 4: 1, 5: 2, 6: 2, 7: 3, 8: 4, 9: 5, 10: 6, 11: 7, 12: 8, 13: 9, 14: 10, 15: 11 };
  const pageStart = p => B(Object.keys(PG).find(b => PG[b] === p));
  const PANS = []; for (let p = 1; p <= 11; p++) { const s = pageStart(p); PANS.push([+(s - .33).toFixed(3), +(s + .27).toFixed(3)]); ev(s - .33, 'pan', { d: .6 }); }
  const camP = t => { let p = 0; for (let i = 0; i < PANS.length; i++) { const [a, b] = PANS[i]; if (t >= b) p = i + 1; else if (t >= a) p = i + eio(seg(t, a, b)); } return p; };
  const inPan = t => PANS.some(([a, b]) => t >= a && t < b);
  const Y = (p, y) => p * PAGE + y;

  // ───────── dữ liệu (từ onscreen.json do research/code/onscreen_log.py tính, có assert)
  const O = ONS;
  const fr = { dbg: 1, inf: O.inf_frac, rot: O.rot_frac, cap: O.cap_frac };

  // ═════════ TRANG 0 — nhịp 1: móc câu. Tiêu đề, thanh ổ 10 GB đầy dần, app.log ghi mỗi request
  const REQ_T = Array.from({ length: 16 }, (_, i) => 1.15 + i * .3);           // thời điểm mỗi "request" (chấm) chạy vào app.log (giây từ đầu phim)
  const LOG_ROWS = Array.from({ length: 9 }, (_, i) => 1.4 + i * .42);
  function page0(g, t) {
    const p = 0, y = y_ => Y(p, y_);
    T(g, 'Một log debug', 540, y(468), { f: 'bold', px: 64, id: 'title1' });
    T(g, 'làm đầy ổ cứng', 540, y(556), { f: 'bold', px: 64, id: 'title2' });
    // thanh ổ
    T(g, 'ổ 10 GB', 180, y(655), { f: 'mono', px: 32, align: 'l', color: SOFT, id: 'disk' });
    const fillU = eo(seg(t, .5, k('b1_day') + .2));
    const bx0 = 180, bx1 = 900, by0 = y(690), by1 = y(764);
    if (fillU > 0) E.inkShape(g, rect(bx0, by0, bx0 + (bx1 - bx0) * fillU, by1), { fill: ACC, hatch: .5, seed: 5, width: 1.4, stroke: 'rgba(0,0,0,0)' });
    E.inkShape(g, rect(bx0, by0, bx1, by1), { fill: null, stroke: INK, width: 2.4, seed: 2, progress: seg(t, 0, .6) });
    // ghi chú tay + app.log
    Hd(g, 'ghi mỗi request', 540, y(850), { size: 46, prog: seg(t, .6, 1.9), id: 'note1' });
    const fx0 = 440, fx1 = 640, fy0 = y(890), fy1 = y(1150);
    E.inkShape(g, [[fx0, fy0], [fx1 - 40, fy0], [fx1, fy0 + 40], [fx1, fy1], [fx0, fy1]], { fill: '#FBF9F3', hatch: 0, width: 2.2, stroke: INK, seed: 4, progress: seg(t, .3, 1.1) });
    LOG_ROWS.forEach((tr, i) => {
      const u = seg(t, tr, tr + .3); if (u <= 0) return;
      const len = 100 + hash(i * 3.1) * 60, ry = fy0 + 56 + i * 24;
      stroke(g, [[fx0 + 24, ry], [fx0 + 24 + len, ry]], { color: i === LOG_ROWS.length - 1 ? ACC : SOFT, width: 3, progress: u, seed: i + 7, wobble: .4, passes: 1 });
    });
    T(g, 'app.log', 540, y(1205), { f: 'mono', px: 36, id: 'applog' });
    REQ_T.forEach((tr, i) => {                                                // request = chấm xanh chạy từ trái vào file
      const u = (t - tr) / .45; if (u < 0 || u > 1) return;
      const sx = 200 + (i % 3) * 20, sy = y(1010 + (i % 4) * 22), ex = fx0, ey = fy0 + 60 + (i % 7) * 24;
      E.dataDot(g, lerp(sx, ex, eo(u)), lerp(sy, ey, eo(u)), 8, BLUE, { alpha: 1 - seg(u, .8, 1), ripple: 0 });
    });
  }

  // ═════════ TRANG 1 — nhịp 2–4: mức log → ngưỡng WARNING → setLevel(DEBUG) → hai cột theo byte
  const LV = [['DEBUG', 10], ['INFO', 20], ['WARNING', 30], ['ERROR', 40]];
  const LB = [190, 380, 570, 760], LW = 130, BASE = 1130, UNIT = 12;
  function page1(g, t) {
    const p = 1, y = y_ => Y(p, y_);
    const tA = B(2), tT = B(3) + .05, tBat = k('b3_bat'), tM = B(4) + .35, tM1 = tM + 1.0;
    const mU = ss(seg(t, tM, tM1));                                               // morph bốn cột → hai cột theo byte
    const thr = (() => { const s = ss(seg(t, tBat - .1, tBat + .55)); return lerp(30, 10, Math.round(s * 3) / 3); })();   // ngưỡng hạ từng nấc (ratchet)
    const thrU = seg(t, tT, tT + .5), thrOff = seg(t, tBat + .7, tBat + 1.1);
    LV.forEach(([name, v], i) => {
      const grow = eo(seg(t, tA + .05 + i * .14, tA + .75 + i * .14)); if (grow <= 0) return;
      // vị trí/kích thước: bản bốn cột → bản hai cột (DEBUG, INFO)
      const x0a = LB[i], x1a = LB[i] + LW, hA = v * UNIT;
      let x0 = x0a, x1 = x1a, h = hA, alpha = 1;
      if (i === 0) { x0 = lerp(x0a, 300, mU); x1 = lerp(x1a, 500, mU); h = lerp(hA, 500, mU); }
      else if (i === 1) { x0 = lerp(x0a, 580, mU); x1 = lerp(x1a, 780, mU); h = lerp(hA, 500 * fr.inf, mU); }
      else { h = hA * (1 - mU); alpha = 1 - seg(mU, 0, .6); }
      h *= grow; if (h < 1) return;
      const emitted = !(t >= tT && t < tBat + .9 && v < thr);
      g.save(); g.globalAlpha *= alpha;
      block(g, x0, y(BASE) - h, x1, y(BASE), { fill: !emitted ? 'rgba(232,225,210,0)' : (i === 0 ? ACC : PALE), hatch: emitted ? .5 : 0, seed: i + 1, stroke: emitted ? INK : SOFT });
      if (!emitted) E.dashedCell(g, x0, y(BASE) - h, x1, y(BASE), { color: SOFT, progress: 1 });
      g.restore();
      // nhãn: tên dưới cột, giá trị trên cột
      if (i < 2 || mU < .15) {
        const cx = (x0 + x1) / 2, a = i < 2 ? 1 : alpha;
        T(g, name, cx, y(BASE) + 52, { f: 'mono', px: 32, a: a * grow, id: 'nm' + i, color: i === 0 ? INK : SOFT });
        if (mU < .5) T(g, String(v), cx, y(BASE) - h - 22, { f: 'mono', px: 32, a: a * grow * (1 - seg(mU, 0, .4)), id: 'val' + i });
      }
    });
    // ngưỡng WARNING (nhịp 3)
    if (thrU > 0 && thrOff < 1) {
      const ty = y(BASE) - thr * UNIT;
      dashH(g, 170, 910, ty, { progress: thrU, color: BLUE, width: 2.6, a: 1 - thrOff * .6 });
      Hd(g, 'Mặc định: WARNING', 190, y(BASE) - 30 * UNIT - 38, { size: 46, align: 'l', prog: seg(t, tT + .25, tT + 1.2), a: 1 - seg(t, tBat - .5, tBat - .1), id: 'dflt' });
    }
    const codeU = seg(t, tBat - .3, tBat + .5);
    if (codeU > 0) T(g, 'setLevel(DEBUG)', 540, y(640), { f: 'mono', px: 40, prog: codeU, a: 1 - seg(t, tM - .6, tM), id: 'setlevel' });
    // hai cột theo byte (nhịp 4)
    if (mU > 0) {
      const a = seg(mU, .5, 1);
      T(g, 'Mô phỏng: 10000 request', 540, y(470), { f: 'bold', px: 44, a: a, id: 'sim' });
      T(g, '4 MB', 400, y(BASE - 500) - 62, { f: 'mono', px: 40, a, id: 'mb1', color: ACC });
      T(g, O.dbg_b, 400, y(BASE - 500) - 20, { f: 'mono', px: 32, a, id: 'b1' });
      const yi = y(BASE - 500 * fr.inf);
      T(g, O.inf_mb, 680, yi - 62, { f: 'mono', px: 40, a: a * seg(t, k('b4_inf') - .8, k('b4_inf') - .3), id: 'mb2', color: SOFT });
      T(g, O.inf_b, 680, yi - 20, { f: 'mono', px: 32, a: a * seg(t, k('b4_inf') - .8, k('b4_inf') - .3), id: 'b2' });
    }
  }

  // ═════════ TRANG 2 — nhịp 5–6: đường dung lượng theo ngày tới trần 10 GB; giấy rách ở trần (ENOSPC)
  const AX0 = 250, AX1 = 870, AY0 = 1130, GB = 54, DAYPX = (AX1 - AX0) / 30, SLOPE = O.bpr * 1e6 / 1e9;   // GB mỗi ngày = 400,5 MB
  const dayX = d => AX0 + d * DAYPX, gbY = gb => AY0 - gb * GB;
  const CEIL_Y = gbY(10), D_FULL = O.days_exact;
  function page2(g, t) {
    const p = 2, y = y_ => Y(p, y_), t5 = B(5), tBreak = k('b6_enospc') - .15;
    const axU = seg(t, t5 + .1, t5 + .9);
    if (axU > 0) {
      stroke(g, [[AX0, y(AY0)], [AX1 + 12, y(AY0)]], { color: INK, width: 2.4, progress: axU, seed: 21, passes: 1, wobble: .3 });
      stroke(g, [[AX0, y(AY0)], [AX0, y(CEIL_Y) - 30]], { color: INK, width: 2.4, progress: axU, seed: 22, passes: 1, wobble: .3 });
      [0, 10, 20, 30].forEach((d, i) => T(g, String(d), dayX(d), y(AY0) + 48, { f: 'mono', px: 30, color: SOFT, a: seg(axU, .5 + i * .1, 1), id: 'tk' + d }));
      T(g, 'ngày', 540, y(AY0) + 104, { f: 'mono', px: 30, color: SOFT, a: axU, id: 'axn' });
    }
    // trần 10 GB
    dashH(g, AX0, AX1, y(CEIL_Y), { progress: seg(t, t5 + .5, t5 + 1.3), color: INK, width: 2.4 });
    T(g, 'ổ 10 GB', AX0 + 10, y(CEIL_Y) - 30, { f: 'mono', px: 32, align: 'l', a: seg(t, t5 + .6, t5 + 1.2), id: 'ceil' });
    // đường dốc: vẽ theo giờ; chạm trần đúng lúc VO nói "25"
    const t0 = k('b5_trieu') - .3, tHit = k('b5_25') + .25;
    const L = eio(seg(t, t0, tHit)), dayNow = L * D_FULL;
    const pts = n => Array.from({ length: n + 1 }, (_, i) => [dayX(dayNow * i / n), y(gbY(SLOPE * dayNow * i / n))]);
    if (L > 0) {
      const over = ss(seg(t, tBreak, tBreak + .5));                             // sau trần: đường vượt lên (khung bị phá)
      const pa = pts(40);
      stroke(g, pa, { color: INK, width: 3.2, progress: 1, seed: 31, passes: 2, wobble: .5 });
      if (L < 1) { const [lx, ly] = pa[pa.length - 1]; setTip(g, lx, ly); }
      if (over > 0) stroke(g, [[dayX(D_FULL), y(CEIL_Y)], [dayX(D_FULL + 2.2 * over), y(CEIL_Y) - 2.2 * over * SLOPE * GB]], { color: RED, width: 3.6, seed: 32, passes: 1 });
    }
    // ghi chú tay
    const n0 = k('b5_trieu') - .4;
    Hd(g, 'Giả định: 1.000.000', 540, y(930), { size: 42, align: 'l', prog: seg(t, n0, n0 + 1.2), id: 'n1' });
    Hd(g, 'request/ngày, ổ 10 GB', 540, y(988), { size: 42, align: 'l', prog: seg(t, n0 + 1.1, n0 + 2.4), id: 'n2' });
    const u3 = seg(t, k('b5_25') - .5, k('b5_25') + .2);
    if (u3 > 0) {
      stroke(g, [[544, y(1042)], [602, y(1042)]], { color: BLUE, width: 3, progress: seg(u3, 0, .5), seed: 41, passes: 1 });
      stroke(g, [[580, y(1028)], [602, y(1042)], [580, y(1056)]], { color: BLUE, width: 3, progress: seg(u3, .3, .8), seed: 42, passes: 1 });
      Hd(g, '~25 ngày', 616, y(1056), { size: 42, align: 'l', prog: seg(u3, .5, 1), id: 'n3' });
    }
    Hd(g, 'Chỉ tính log ứng dụng', 540, y(1112), { size: 42, align: 'l', prog: seg(t, k('b5_do') - 1.0, k('b5_do') + .2), id: 'n4' });
    // vòng khoanh tại điểm chạm trần
    const ru = seg(t, tHit, tHit + .5); if (ru > 0 && t < tBreak + 1.5) stroke(g, E.ringPath(dayX(D_FULL), y(CEIL_Y), 26, 3), { color: BLUE, width: 2.6, progress: ru, seed: 51, passes: 1, wobble: .3 });
    // giấy rách + ENOSPC (nhịp 6)
    const bu = seg(t, tBreak, tBreak + .35);
    if (bu > 0) {
      const tear = [], x0 = dayX(D_FULL) - 90, x1 = dayX(D_FULL) + 100;
      for (let i = 0; i <= 18; i++) { const u = i / 18; tear.push([lerp(x0, x1, u), y(CEIL_Y) + (i % 2 ? -1 : 1) * (6 + hash(i * 2.3) * 12) * bu - 2]); }
      stroke(g, tear, { color: RED, width: 3.4, progress: bu, seed: 61, passes: 2, wobble: .2 });
      T(g, 'ENOSPC', 540, y(452), { f: 'mono', px: 70, color: RED, a: seg(bu, .1, .8), id: 'enospc' });
      T(g, 'No space left on device', 540, y(506), { f: 'serif', px: 40, italic: true, color: RED, a: seg(t, tBreak + .3, tBreak + .9), id: 'nsl' });
    }
  }

  // ═════════ TRANG 3 — nhịp 7: 100 chấm × 100 request, 10000/10000, dải stderr
  const GRID = Array.from({ length: 100 }, (_, i) => [297 + (i % 10) * 54, 660 + Math.floor(i / 10) * 52]);
  function page3(g, t) {
    const p = 3, y = y_ => Y(p, y_), a0 = B(7) + .35, a1 = k('b7_xong') + .05;
    const n = Math.floor(clamp((t - a0) / (a1 - a0)) * 100 + 1e-6);
    T(g, 'Mô phỏng: 10000/10000', 540, y(458), { f: 'bold', px: 44, id: 'h7a' });
    T(g, 'request chạy hết', 540, y(518), { f: 'bold', px: 44, id: 'h7b' });
    T(g, `${n * 100}/10000`, 540, y(610), { f: 'mono', px: 40, color: n >= 100 ? INK : SOFT, id: 'cnt' });
    GRID.forEach(([gx, gy], i) => { const f = (t - (a0 + (a1 - a0) * i / 100)); E.dataDot(g, gx, y(gy), 15, i < n ? BLUE : '#00000000', { fresh: f, ring: i < n ? INK : 'rgba(43,39,35,.25)', ringW: i < n ? 1.5 : 1, ripple: 0 }); });
    const su = seg(t, k('b7_stderr') - .3, k('b7_stderr') + .5);
    if (su > 0) {
      T(g, 'Logging error → stderr', 540, y(1235), { f: 'mono', px: 32, color: RED, a: su, id: 'logerr' });
      stroke(g, [[270, y(1255)], [810, y(1255)]], { color: RED, width: 2.4, progress: su, seed: 71, passes: 1, wobble: .5 });
    }
  }

  // ═════════ TRANG 4 — nhịp 8: ổ đầy; các lần ghi khác cũng gặp ENOSPC (giả định)
  function page4(g, t) {
    const p = 4, y = y_ => Y(p, y_), t8 = B(8);
    T(g, 'Ghi file / ghi dữ liệu khác', 540, y(458), { f: 'bold', px: 42, id: 'h8a' });
    T(g, 'trên cùng ổ → ENOSPC', 540, y(518), { f: 'bold', px: 42, id: 'h8b' });
    block(g, 300, y(930), 780, y(1180), { fill: ACC, hatch: .5, seed: 8, width: 2.2 });
    T(g, 'ổ 10 GB', 540, y(1066), { f: 'mono', px: 34, id: 'd8' });
    const A = [[330, 'ghi file', k('b8_file') - .2], [750, 'ghi dữ liệu khác', k('b8_dl') - .2]];
    A.forEach(([ax, lab, ta], i) => {
      const u = seg(t, ta, ta + .55), tipY = y(900), startY = y(680);
      T(g, lab, ax, y(640), { f: 'serif', px: 36, a: seg(u, 0, .5), id: 'ar' + i });
      stroke(g, [[ax, y(668)], [ax, tipY - 12]], { color: INK, width: 3.4, progress: u, seed: 81 + i, passes: 1, wobble: .3 });
      stroke(g, [[ax - 20, tipY - 36], [ax, tipY - 8], [ax + 20, tipY - 36]], { color: INK, width: 3.4, progress: seg(u, .75, 1), seed: 91 + i, passes: 1, wobble: .2 });
      const hu = seg(t, k('b8_en') - .15 + i * .12, k('b8_en') + .25 + i * .12);
      if (hu > 0) {
        stroke(g, [[ax - 18, tipY + 6], [ax + 18, tipY + 42]], { color: RED, width: 3.6, progress: hu, seed: 101 + i, passes: 1 });
        stroke(g, [[ax + 18, tipY + 6], [ax - 18, tipY + 42]], { color: RED, width: 3.6, progress: seg(hu, .3, 1), seed: 111 + i, passes: 1 });
        T(g, 'ENOSPC', ax, y(790), { f: 'mono', px: 32, color: RED, a: hu, id: 'en8' + i });
      }
    });
    Hd(g, '(giả định)', 540, y(1250), { size: 46, prog: seg(t, k('b8_gd') - .2, k('b8_gd') + .8), id: 'gd8' });
  }

  // ═════════ TRANG 5 — nhịp 9: bước ngoặt. Hai nguyên nhân gộp thành một file phình ra
  function page5(g, t) {
    const p = 5, y = y_ => Y(p, y_), t9 = B(9);
    const c1 = seg(t, k('b9_prod') - .5, k('b9_prod') + .3), c2 = seg(t, k('b9_xoay') - .5, k('b9_xoay') + .3), mg = ss(seg(t, k('b9_xoay') + .5, k('b9_xoay') + 1.3));
    E.inkShape(g, rect(210, y(430), 870, y(520)), { fill: '#F3E9DD', hatch: .3, seed: 9, stroke: INK, progress: c1, width: 2 });
    T(g, 'DEBUG ở production', 540, y(488), { f: 'bold', px: 42, a: seg(c1, .3, 1), id: 'c1' });
    T(g, '+', 540, y(582), { f: 'bold', px: 50, a: c2, id: 'plus' });
    E.inkShape(g, rect(210, y(612), 870, y(702)), { fill: '#F3E9DD', hatch: .3, seed: 10, stroke: INK, progress: c2, width: 2 });
    T(g, 'không xoay vòng', 540, y(670), { f: 'bold', px: 42, a: seg(c2, .3, 1), id: 'c2' });
    // file phình ra
    const s = 1 + .2 * seg(t, k('b9_xoay') + 1.0, k('b9_docs') + .4), fa = mg;
    if (fa > 0) {
      const fx = 540, w = 150 * s, h = 190 * s, top = y(800);
      E.inkShape(g, [[fx - w / 2, top], [fx + w / 2 - 28, top], [fx + w / 2, top + 28], [fx + w / 2, top + h], [fx - w / 2, top + h]], { fill: '#FBF9F3', hatch: 0, width: 2.4, seed: 12, progress: fa });
      for (let i = 0; i < 6; i++) { const ry = top + 40 + i * 26 * s; if (ry < top + h - 14) stroke(g, [[fx - w / 2 + 20, ry], [fx - w / 2 + 20 + (60 + hash(i + 9) * 50) * s, ry]], { color: SOFT, width: 3, seed: i + 120, passes: 1, wobble: .3 }); }
      // mũi tên nở ra hai bên
      const ex = seg(t, k('b9_xoay') + 1.0, k('b9_docs')); if (ex > 0) { stroke(g, [[fx + w / 2 + 22, top + h / 2 - 20], [fx + w / 2 + 70, top + h / 2 - 20]], { color: ACC, width: 3.2, progress: ex, seed: 131, passes: 1 }); stroke(g, [[fx - w / 2 - 22, top + h / 2 - 20], [fx - w / 2 - 70, top + h / 2 - 20]], { color: ACC, width: 3.2, progress: ex, seed: 132, passes: 1 }); }
    }
    const qu = seg(t, k('b9_docs') - .1, k('b9_docs') + 1.3);
    T(g, 'By default, the file grows indefinitely', 540, y(1150), { f: 'serif', px: 38, italic: true, prog: qu, id: 'quote', a: qu > 0 ? 1 : 0 });
    T(g, '(docs RotatingFileHandler)', 540, y(1202), { f: 'mono', px: 30, color: SOFT, a: seg(t, k('b9_docs') + 1.0, k('b9_docs') + 1.5), id: 'qsrc' });
  }

  // ═════════ TRANG 6 — nhịp 10: RotatingFileHandler(path, maxBytes=200_000, backupCount=3)
  const CODE = ['RotatingFileHandler(', '    path,', '    maxBytes=200_000,', '    backupCount=3)'];
  const CX0 = 250, CHW = 21.4;                         // tâm mono 36 px ≈ 21,6 px/ký tự (đo lại bằng measure)
  function page6(g, t) {
    const p = 6, y = y_ => Y(p, y_), t10 = B(10);
    block(g, 180, y(450), 900, y(790), { fill: '#FBF9F3', hatch: 0, seed: 13, width: 2.2, progress: seg(t, t10 + .4, t10 + .9) });
    const cu = [seg(t, k('b10_rot') - .3, k('b10_rot') + .8), seg(t, k('b10_rot') + .5, k('b10_rot') + .9), seg(t, k('b10_max') - .1, k('b10_max') + .7), seg(t, k('b10_backup') - .1, k('b10_backup') + .7)];
    CODE.forEach((ln, i) => { if (cu[i] > 0) T(g, ln, 220, y(530 + i * 66), { f: 'mono', px: 36, align: 'l', prog: cu[i], id: 'code' + i }); });
    const mw = s_ => { g.save(); g.font = '500 36px "IBM Plex Mono"'; g.letterSpacing = '.5px'; const w = g.measureText(s_).width; g.restore(); return w; };
    const rm = seg(t, k('b10_max') + .3, k('b10_max') + 1.0), rb = seg(t, k('b10_backup') + .3, k('b10_backup') + 1.0);
    const ind = mw('    ');
    if (rm > 0) stroke(g, [[220 + ind, y(530 + 2 * 66) + 14], [220 + mw('    maxBytes=200_000'), y(530 + 2 * 66) + 14]], { color: BLUE, width: 3.4, progress: rm, seed: 141, passes: 1, wobble: .3 });
    if (rb > 0) stroke(g, [[220 + ind, y(530 + 3 * 66) + 14], [220 + mw('    backupCount=3'), y(530 + 3 * 66) + 14]], { color: BLUE, width: 3.4, progress: rb, seed: 142, passes: 1, wobble: .3 });
    const ru = seg(t, k('b10_bang') - .6, k('b10_bang') + .5), ru2 = seg(t, k('b10_xoay') - .2, k('b10_xoay') + .6);
    T(g, 'maxBytes hoặc backupCount = 0', 540, y(900), { f: 'bold', px: 38, a: ru, id: 'r1' });
    T(g, '→ không xoay vòng', 540, y(962), { f: 'mono', px: 36, color: ACC, a: ru2, id: 'r2' });
  }

  // ═════════ TRANG 7 — nhịp 11: bốn file bị chặn ở 800.000 B so với 4.005.046 B
  function page7(g, t) {
    const p = 7, y = y_ => Y(p, y_), t11 = B(11), BS = 1150, H0 = 500;
    const u1 = eo(seg(t, t11 + .1, t11 + .9)), u2 = eo(seg(t, k('b11_06') - .5, k('b11_06') + .5));
    block(g, 250, y(BS) - H0 * u1, 450, y(BS), { fill: ACC, hatch: .5, seed: 15 });
    T(g, O.dbg_b, 350, y(BS) - H0 * u1 - 22, { f: 'mono', px: 32, a: u1, id: 'o1' });
    // bốn ô app.log, .1, .2, .3 xếp chồng, tổng 605.728 B
    const H1 = H0 * fr.rot, seglist = [.4, .22, .21, .17];
    let acc = 0;
    seglist.forEach((s, i) => { const h = H1 * s * u2; block(g, 590, y(BS) - acc - h, 830, y(BS) - acc, { fill: i === 0 ? '#EFE2CF' : PALE, hatch: .3, seed: 16 + i, width: 1.6 }); acc += h; });
    const capY = y(BS) - H0 * fr.cap * u2;
    dashH(g, 560, 860, capY, { color: BLUE, width: 2.6, progress: u2 });
    T(g, `${O.rot_b} ≤ ${O.cap_b}`, 700, capY - 24, { f: 'mono', px: 30, a: u2, id: 'cap' });
    Hd(g, '0,6 MB', 700, y(BS) - 190, { size: 54, prog: seg(t, k('b11_06') - .2, k('b11_06') + .6), id: 'mb06' });
    T(g, 'app.log, .1, .2, .3', 700, y(BS) + 56, { f: 'mono', px: 30, a: u2, id: 'files' });
    T(g, '4 MB', 350, y(BS) + 56, { f: 'mono', px: 36, a: u1, id: 'mb4', color: ACC });
  }

  // ═════════ TRANG 8 — nhịp 12: cảnh báo trước khi ổ đầy
  function page8(g, t) {
    const p = 8, y = y_ => Y(p, y_), t12 = B(12);
    T(g, 'Cảnh báo khi', 540, y(470), { f: 'bold', px: 44, a: seg(t, t12 + .1, t12 + .5), id: 'w1' });
    T(g, 'dung lượng sắp hết', 540, y(528), { f: 'bold', px: 44, a: seg(t, t12 + .1, t12 + .5), id: 'w2' });
    const fillU = .78 * eo(seg(t, t12 + .1, t12 + 1.3)), bx0 = 180, bx1 = 900, by0 = y(700), by1 = y(774);
    E.inkShape(g, rect(bx0, by0, bx0 + (bx1 - bx0) * fillU, by1), { fill: ACC, hatch: .5, seed: 6, width: 1.4, stroke: 'rgba(0,0,0,0)' });
    E.inkShape(g, rect(bx0, by0, bx1, by1), { fill: null, stroke: INK, width: 2.4, seed: 2 });
    const mx = bx0 + (bx1 - bx0) * .78, mu = seg(t, t12 + .9, t12 + 1.4);
    if (mu > 0) { stroke(g, [[mx, by0 - 36], [mx, by1 + 36]], { color: RED, width: 3.6, progress: mu, seed: 151, passes: 1 }); stroke(g, [[mx - 22, by0 - 62], [mx, by0 - 30], [mx + 22, by0 - 62], [mx - 22, by0 - 62]], { color: RED, width: 3, progress: mu, seed: 152, passes: 1 }); }
    T(g, 'ổ 10 GB', 180, y(670), { f: 'mono', px: 30, align: 'l', color: SOFT, id: 'd12' });
    T(g, 'WARNING: disk space low', 540, y(900), { f: 'mono', px: 32, color: RED, a: seg(t, t12 + 1.1, t12 + 1.7), id: 'w3' });
    T(g, '(ví dụ trong docs Python)', 540, y(952), { f: 'serif', px: 36, italic: true, a: seg(t, t12 + 1.3, t12 + 1.9), id: 'w4' });
  }

  // ═════════ TRANG 9 — nhịp 13: không ghi thẳng dữ liệu nhạy cảm; log ở partition tách khỏi hệ điều hành
  function page9(g, t) {
    const p = 9, y = y_ => Y(p, y_), t13 = B(13);
    T(g, 'Không ghi thẳng:', 540, y(450), { f: 'bold', px: 44, a: seg(t, t13 + .2, t13 + .7), id: 'n0' });
    [['mật khẩu', 'b13_matkhau'], ['token', 'b13_token'], ['dữ liệu cá nhân', 'b13_dl']].forEach(([s, kk], i) => {
      const ta = k(kk) - .15, a = seg(t, ta, ta + .35), st = seg(t, ta + .35, ta + .85), yy = y(540 + i * 70);
      const w = T(g, s, 540, yy, { f: 'serif', px: 48, a, id: 'it' + i });
      if (st > 0) stroke(g, [[540 - w / 2 - 14, yy - 14], [540 + w / 2 + 14, yy - 14]], { color: BLUE, width: 3.4, progress: st, seed: 161 + i, passes: 1, wobble: .5 });
    });
    const pu = seg(t, k('b13_part') - 1.0, k('b13_part') + .4);
    const D0 = [190, 600, 'hệ điều hành'], D1 = [510, 900, 'log'];
    [[200, 470, 'hệ điều hành', PALE], [610, 880, 'log', ACC]].forEach(([x0, x1, name, col], i) => {
      const u = seg(pu, i * .3, .7 + i * .3); if (u <= 0) return;
      block(g, x0, y(840), x1, y(1010), { fill: col, hatch: .4, seed: 17 + i, progress: u });
      T(g, name, (x0 + x1) / 2, y(938), { f: 'mono', px: 32, a: u, id: 'part' + i });
    });
    if (pu > .5) dashV(g, 540, y(820), y(1030), { color: BLUE, progress: 1, width: 2.4 });
    T(g, 'Log ở partition tách', 540, y(1100), { f: 'serif', px: 38, a: seg(t, k('b13_owasp') - .2, k('b13_owasp') + .6), id: 'ow1' });
    T(g, 'khỏi hệ điều hành (OWASP)', 540, y(1158), { f: 'serif', px: 38, a: seg(t, k('b13_owasp') - .2, k('b13_owasp') + .6), id: 'ow2' });
  }

  // ═════════ TRANG 10 — nhịp 14: tiêu đề bị gạch, viết lại
  function page10(g, t) {
    const p = 10, y = y_ => Y(p, y_), t14 = B(14);
    const l1 = 'Một log debug', l2 = 'làm đầy ổ cứng', sk = seg(t, t14 + .3, t14 + 1.2);
    const w1 = T(g, l1, 540, y(470), { f: 'bold', px: 64, id: 'ot1', color: lerpColor(INK, '#B9B1A2', sk) });
    const w2 = T(g, l2, 540, y(558), { f: 'bold', px: 64, id: 'ot2', color: lerpColor(INK, '#B9B1A2', sk) });
    if (sk > 0) { stroke(g, [[540 - w1 / 2 - 16, y(448)], [540 + w1 / 2 + 16, y(448)]], { color: BLUE, width: 4, progress: seg(sk, 0, .5), seed: 171, passes: 1 }); stroke(g, [[540 - w2 / 2 - 16, y(524)], [540 + w2 / 2 + 16, y(524)]], { color: BLUE, width: 4, progress: seg(sk, .4, 1), seed: 172, passes: 1 }); }
    Hd(g, 'Log cần giới hạn', 540, y(740), { size: 100, prog: seg(t, k('b14_hay') - .2, k('b14_gioihan') + .7), id: 'newtitle' });
    T(g, 'Tình huống giả định, số liệu từ mô phỏng', 540, y(880), { f: 'serif', px: 34, italic: true, a: seg(t, k('b14_gioihan') + .5, k('b14_gioihan') + 1.1), id: 'foot' });
    const su = seg(t, k('b14_gioihan') + .8, k('b14_gioihan') + 1.4);
    T(g, 'docs Python: logging', 540, y(1000), { f: 'mono', px: 30, color: SOFT, a: su, id: 's1' });
    T(g, 'docs Python: logging.handlers', 540, y(1050), { f: 'mono', px: 30, color: SOFT, a: su, id: 's2' });
    T(g, 'OWASP Logging Cheat Sheet', 540, y(1100), { f: 'mono', px: 30, color: SOFT, a: su, id: 's3' });
  }
  function lerpColor(a, b, u) { const h = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16)); const A = h(a), Bc = h(b); return `rgb(${A.map((v, i) => Math.round(lerp(v, Bc[i], u))).join(',')})`; }

  // ═════════ TRANG 11 — outro
  function page11(g, t) {
    const p = 11, y = y_ => Y(p, y_), o = B(15);
    const a = seg(t, o - .1, o + .5);
    ['Follow kênh và ấn thích', 'để không bỏ lỡ video mới!'].forEach((s, i) => T(g, s, 540, y(740 + i * 70), { f: 'bold', px: 52, a, id: 'out' + i }));
    T(g, 'Giọng đọc tạo bằng TTS (AI)', 540, y(980), { f: 'mono', px: 30, color: SOFT, a: seg(t, o + .3, o + .9), id: 'tts' });
  }
  const PAGES = [page0, page1, page2, page3, page4, page5, page6, page7, page8, page9, page10, page11];

  // ───────── khung cố định trên màn hình: cờ giả định, dòng nguồn, phụ đề
  function flagAndSource(g, t) {
    g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
    const s = 'Tình huống giả định / mô phỏng';
    g.font = '600 34px "Newsreader"'; g.letterSpacing = '0px';
    const w = g.measureText(s).width + 56;
    E.pencilStroke(g, [[540 - w / 2, 258], [540 + w / 2, 258], [540 + w / 2, 312], [540 - w / 2, 312], [540 - w / 2, 258]], { color: BLUE, width: 2.6, seed: 201, passes: 1, wobble: .3, taper: false });
    T(g, s, 540, 296, { f: 'bold', px: 34, color: BLUE, id: 'flag' });
    if (t < k('beat15_end') + .01) T(g, 'Số liệu: mô phỏng log_growth_sim.py', 540, 362, { f: 'serif', px: 30, italic: true, color: SOFT, a: .9 * (1 - seg(t, B(15) - .3, B(15))), id: 'source' });
    g.restore();
  }
  const NB = ' ';
  function subs(g, t) {
    const c = TLJ.cues.find(q => q.burn && t >= q.t0 && t < q.t1 + .3); if (!c) return;
    const inn = seg(t, c.t0, c.t0 + .15), out = seg(t, c.t1, c.t1 + .3);
    g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = inn * (1 - out);
    const lines = c.text.split('\n').map(s => s.replaceAll(NB, ' ')), n = lines.length, ly = n === 2 ? [1362, 1422] : [1390];
    g.fillStyle = 'rgba(246,243,236,.94)'; g.fillRect(190, 1318, 700, 122);
    g.strokeStyle = INK; g.lineWidth = 1.2; g.beginPath(); g.moveTo(190, 1318); g.lineTo(190 + 700 * clamp(inn * 1.3), 1318); g.stroke();
    lines.forEach((s, i) => T(g, s, 540, ly[i], { f: 'serif', px: 40, id: 'sub' + i }));
    g.restore();
  }

  // ───────── dựng khung hình
  function render(g, t, opt = {}) {
    BOXES.length = 0; TIP = null;
    const cp = camP(t), cam = { x: 540, y: 960 + cp * PAGE, zoom: 1, roll: 0, sx: 0, sy: 0 };
    const shake = seg(t, k('b6_enospc') - .15, k('b6_enospc') + .1) * (1 - seg(t, k('b6_enospc') + .1, k('b6_enospc') + .5));
    if (shake > 0) { cam.sx = Math.sin(t * 90) * 7 * shake; cam.sy = Math.cos(t * 77) * 7 * shake; }
    E.drawPaper(g, cam); E.applyCam(g, cam);
    PAGES.forEach((fn, i) => { if (Math.abs(i - cp) < 1.02) { g.save(); fn(g, t); g.restore(); } });
    g.setTransform(1, 0, 0, 1, 0, 0);
    flagAndSource(g, t);
    if (!opt.nosub) subs(g, t);
    if (TIP && !opt.nopencil) E.drawPencil(g, { tip: TIP, s: .38, lift: .1, ang: -0.55, flip: seg(t, k('b9_xoay') - .3, k('b9_xoay') + .3) > 0 && t < B(10) ? 1 : 0, alpha: 1, focus: 1 });
  }

  // ───────── sự kiện âm thanh (đủ để mix.py dựng foley + sonification)
  LOG_ROWS.forEach((tr, i) => ev(tr, 'row', { i }));
  REQ_T.forEach((tr, i) => ev(tr + .4, 'tap', { v: .2 + .05 * i }));
  ev(.5, 'fill', { d: k('b1_day') - .3 });
  LV.forEach(([n, v], i) => ev(B(2) + .05 + i * .14, 'plonk', { v: v / 40 }));
  ev(B(3) + .05, 'rule'); [0, 1, 2].forEach(i => ev(k('b3_bat') - .1 + .18 * i + .2, 'ratchet', { i }));
  ev(B(4) + .35, 'morph', { d: 1 });
  ev(k('b4_4mb'), 'plonk', { v: 1 }); ev(k('b4_inf'), 'plonk', { v: .2 });
  { const t0 = k('b5_trieu') - .3, t1 = k('b5_25') + .25; for (let i = 0; i < 25; i++) ev(lerp(t0, t1, eio(i / 25)), 'plonk', { v: .1 + .5 * i / 25, soft: 1 }); ev(t1, 'hit'); }
  ev(k('b6_enospc') - .15, 'tear'); ev(k('b6_enospc') + .1, 'impact');
  { const a0 = B(7) + .35, a1 = k('b7_xong') + .05; for (let i = 0; i < 100; i += 1) ev(a0 + (a1 - a0) * i / 100, 'tick', { i }); ev(k('b7_stderr'), 'err'); }
  ev(k('b8_file') - .2 + .5, 'bump'); ev(k('b8_dl') - .2 + .5, 'bump'); ev(k('b8_en') - .15, 'cross'); ev(k('b8_en') - .03, 'cross');
  ev(k('b9_prod'), 'stamp'); ev(k('b9_xoay'), 'stamp'); ev(k('b9_xoay') + .6, 'merge'); ev(k('b9_xoay') - .3, 'flip');
  ev(k('b10_max'), 'ring'); ev(k('b10_backup'), 'ring'); ev(k('b10_bang'), 'stamp');
  ev(k('b11_06'), 'cap'); ev(B(12) + 1.0, 'warn'); ev(B(13) + .5, 'strike'); ev(k('b13_token'), 'strike'); ev(k('b13_dl'), 'strike'); ev(k('b13_part'), 'split');
  ev(k('b14_hay'), 'write'); ev(DUR - 1.2, 'standby');
  ev(0, 'cues', { S1: [+(k('b6_enospc') - .6).toFixed(3), +(k('b6_enospc') - .13).toFixed(3)], S2: [+(B(14) - .5).toFixed(3), +(B(14) - .05).toFixed(3)] });

  return { dur: DUR, render, ev: EV.sort((a, b) => a.t - b.t), boxes: BOXES, pans: PANS, inPan };
}
