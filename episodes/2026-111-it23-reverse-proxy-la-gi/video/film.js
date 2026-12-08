// IT-23 · Reverse Proxy là gì? — Lemo-Opuscar `pictogram-motion`, dọc 1080×1920, 24 fps, Canvas2D phẳng.
// Mốc hình lấy từ timeline.json (K = mốc theo từ trong lời đọc, làm tròn lưới 1/16 ở 96 BPM). Mọi cảnh là hàm thuần của t.
// Khung: thanh vạch tiến độ y 262–290 · cờ "giả định" y 304–392 · tấm nền x 180–900 · phụ đề đáy ≤ y 1440. Tâm x = 540.
import * as E from './engine/engine.js';
const { W, H, CELL, ROWS, CREAM, INK, WARN, OK, OPIN, HUES, eo, eio, back, seg, clamp, text, runs, inkW, font, panel, rr, figure, gate, server, pill, arrow, poly, polyAt, cross, power, icons, ticks, disc, line, pairShift, reg, REG } = E;

const Q = new URLSearchParams(location.search);
const BEATS = 9;
const HUE_OF = { 1: 'teal', 2: 'teal', 3: 'violet', 4: 'green', 5: 'gold', 6: 'violet', 7: 'night', 8: 'night', 9: 'teal', 10: 'night' };
const TAGGED = new Set([1, 2, 3, 4, 6, 7, 8]);                 // nhịp có cờ "giả định · minh hoạ · Python 3.9.6"
const MONO = { mono: true, w: 500 };

export async function build(TLJ) {
  const K = TLJ.K, DUR = TLJ.dur, CUES = TLJ.cues, T = n => { if (!(n in K)) throw new Error('thiếu mốc ' + n); return K[n]; };
  const start = n => K['beat' + n], endOf = n => K['beat' + n + '_end'];
  const TR0 = -0.05, TR1 = 0.65;                              // cửa sổ chuyển cảnh so với cuối nhịp trước
  const ev = [];                                              // sự kiện âm thanh
  const E_ = (t, type, o = {}) => ev.push({ t: +t.toFixed(3), type, ...o });

  const pats = {}; for (let n = 1; n <= 10; n++) pats[n] = E.buildPattern(HUE_OF[n], 2310 + n * 17);
  const JUMPS = { 1: [T('b1_ai')], 2: [T('b2_rev')], 3: [T('b3_fwd') - .1, T('b3_rev')], 4: [T('b4_A') - .1, T('b4_B')], 5: [T('b5_load')], 6: [T('b6_header')], 7: [T('b7_client'), T('b7_chi')], 8: [T('b8_502')], 9: [T('b9_rev')], 10: [] };
  const rowOffs = (n, t) => { const o = new Array(ROWS).fill(0); for (const tj of JUMPS[n]) { const e = eio(seg(t, tj, tj + .4)); for (let r = 0; r < ROWS; r++) o[r] += (r % 2 ? 1 : -1) * CELL * e; } return o; };
  const A = (t, a, d = .28) => eo(seg(t, a, a + d));           // độ hiện 0..1
  const rev = (ctx, y, size, p, fn) => { if (p <= .01) return; ctx.save(); ctx.beginPath(); ctx.rect(0, y - size * 1.15, W, size * 1.55); ctx.clip(); ctx.translate(0, size * 1.3 * (1 - eo(p))); fn(); ctx.restore(); };
  const fit = (ctx, s, cap, maxW, o) => { const w = inkW(ctx, s, { ...o, size: cap }); return Math.min(cap, cap * maxW / w); };

  // ───────── khung chung của mọi cảnh
  function frame(ctx, n, t, th) {
    E.drawPattern(ctx, pats[n], rowOffs(n, t));
    ticks(ctx, BEATS, Math.min(n - 1, BEATS), CREAM);
    if (TAGGED.has(n)) {
      const l1 = 'Ví dụ giả định · minh hoạ,', l2 = 'không phải production · Python 3.9.6', o = { size: 30, mono: true, w: 500 };
      font(ctx, o); const w = Math.max(inkW(ctx, l1, o), inkW(ctx, l2, o)) + 44;
      panel(ctx, 540 - w / 2, 304, w, 90, th.t[0], { r: 22, id: 'cờ' });
      REG.group = 'cờ'; text(ctx, l1, 540, 340, { ...o, fill: CREAM, id: 'cờ-1' }); text(ctx, l2, 540, 378, { ...o, fill: CREAM, id: 'cờ-2' }); REG.group = null;
    }
  }
  const plate = (ctx, th, y0 = 412, id = 'tấm', y1 = 1246) => panel(ctx, 180, y0, 720, y1 - y0, th.t[0], { r: 40, id });
  const card = (ctx, th, x, y, w, h, a = 1, o = {}) => panel(ctx, x, y, w, h, o.fill || th.t[1], { r: 28, alpha: a, id: o.id || 'thẻ', ...o });

  // ───────── dùng chung: bản đồ nhỏ client → cổng → A/B (tâm x=540, A/B đối xứng 352/728)
  const AX = 352, BX = 728;
  const mini = (ctx, th, o) => {
    const { yc, yg, ys, hc, hg, hs, wg = 110, ws = 210 } = o;
    figure(ctx, 540, yc, hc, CREAM, { alpha: o.aClient ?? 1 });
    gate(ctx, 540, yg, wg, hg, CREAM, { lit: o.lit || 0, litCol: th.t[2], k: o.k || 1, slot: o.slot, alpha: o.aGate ?? 1 });
    server(ctx, AX, ys, ws, hs, 'A', { alpha: o.aA ?? 1, off: o.offA }); server(ctx, BX, ys, ws, hs, 'B', { alpha: o.aB ?? 1, off: o.offB });
  };
  const ROUTES = (yc, hc, yg, hg, ys, hs, dk = 0) => {   // đường gấp khúc client→cổng và cổng→A/B; dk>0: cổng có vòng sáng (bán kính .78·hg·dk) → mũi tên/thanh nối dừng ngoài vòng ≥ 12 px (16 px tới điểm cuối + 4 px nét tròn đầu)
    const a = yc + hc + 14, b = dk ? yg - .73 * hg * dk - 16 : yg - hg / 2 - 12, c = dk ? yg + .83 * hg * dk + 16 : yg + hg / 2 + 12, d = ys - hs / 2 - 12, m = (c + d) / 2;
    return { up: [[540, a], [540, b]], toA: [[540, c], [540, m], [AX, m], [AX, d]], toB: [[540, c], [540, m], [BX, m], [BX, d]] };
  };
  const halo = (ctx, cx, cy, h, k, id) => reg(id, cx - .78 * h * k, cy + .05 * h * k - .78 * h * k, cx + .78 * h * k, cy + .05 * h * k + .78 * h * k, 'pic');   // đăng ký vòng sáng của cổng (gate() chỉ đăng ký thân cổng)
  const travel = (ctx, pts, t, t0, t1, col, o = {}) => {   // viên request chạy dọc đường; trả về tiến độ
    const p = seg(t, t0, t1); if (p <= 0 || p >= 1) return p;
    const [x, y] = polyAt(pts, o.ease === false ? p : eio(p)); pill(ctx, x, y, o.w || 56, o.h || 26, col, { noreg: true, alpha: o.alpha }); return p;
  };

  // ═════════ nhịp 1 — hook: bản đồ đủ từ frame 0
  function s1(ctx, t, th) {
    plate(ctx, th); const oy = 24;
    figure(ctx, 540, 436 + oy, 150, CREAM, { id: 'client' });
    const R = ROUTES(436 + oy, 150, 690 + oy, 100, 915 + oy, 150);
    arrow(ctx, 540, 598 + oy, 540, 624 + oy, CREAM, { lw: 8, head: 16, id: 'mũi-tên-1', alpha: .9 });
    // ô "?" chưa có tên, viền đứt chạy nhẹ
    const pulse = 1 + .07 * Math.sin(clamp(seg(t, T('b1_ai') - .3, T('b1_ai') + .9)) * Math.PI * 2) * (t > T('b1_ai') - .3 && t < T('b1_ai') + .9 ? 1 : 0);
    ctx.save(); ctx.translate(540, 690 + oy); ctx.scale(pulse, pulse); ctx.translate(-540, -(690 + oy));
    panel(ctx, 470, 640 + oy, 140, 100, th.t[1], { r: 26, stroke: CREAM, lw: 6, dash: [14, 12], id: 'ô-?' });
    text(ctx, '?', 540, 640 + oy + 76, { size: 84, w: 900, fill: OPIN, id: '?' });
    ctx.restore();
    poly(ctx, [[540, 746 + oy], [540, 790 + oy], [AX, 790 + oy], [AX, 840 + oy]], CREAM, { lw: 8, alpha: .85 }); poly(ctx, [[540, 746 + oy], [540, 790 + oy], [BX, 790 + oy], [BX, 840 + oy]], CREAM, { lw: 8, alpha: .85 });
    reg('nhánh', AX - 4, 746 + oy, BX + 4, 842 + oy, 'line');
    server(ctx, AX, 915 + oy, 240, 150, 'A', { id: 'backend-A' }); server(ctx, BX, 915 + oy, 240, 150, 'B', { id: 'backend-B' });
    // viên request chạy hai nhánh (lặp), chỉ sau 1,2 s
    for (const [pts, ph] of [[[[540, 764 + oy], [540, 790 + oy], [AX, 790 + oy], [AX, 840 + oy]], 0], [[[540, 764 + oy], [540, 790 + oy], [BX, 790 + oy], [BX, 840 + oy]], 1.3]]) { const u = ((t - 1.3 - ph) % 2.6) / 1.5; if (t > 1.3 + ph && u >= 0 && u <= 1) { const [x, y] = polyAt(pts, eio(u)); pill(ctx, x, y, 52, 24, th.req, { noreg: true, alpha: clamp(u / .12) }); } }   // viên ra từ đáy ô "?" (không đè viền ô)
    // ba dòng dưới mỗi hộp
    const so = { size: 30, w: 500 }, mo = { size: 30, mono: true, w: 500 };
    const r1 = pairShift(ctx, AX, 'GET /app/home?x=1', BX, 'GET /api/users', mo), r3 = pairShift(ctx, AX, '/home?x=1', BX, '/users', mo), r2 = pairShift(ctx, AX, '→ backend A thấy', BX, '→ backend B thấy', so);
    text(ctx, 'GET /app/home?x=1', AX + r1, 1070 + oy - 8, { ...mo, fill: th.req, id: 'A-get' }); text(ctx, 'GET /api/users', BX + r1, 1070 + oy - 8, { ...mo, fill: th.req, id: 'B-get' });
    text(ctx, '→ backend A thấy', AX + r2, 1118 + oy - 8, { ...so, fill: CREAM, id: 'A-thấy' }); text(ctx, '→ backend B thấy', BX + r2, 1118 + oy - 8, { ...so, fill: CREAM, id: 'B-thấy' });
    text(ctx, '/home?x=1', AX + r3, 1166 + oy - 8, { ...mo, fill: th.req, id: 'A-path' }); text(ctx, '/users', BX + r3, 1166 + oy - 8, { ...mo, fill: th.req, id: 'B-path' });
  }

  // ═════════ nhịp 2 — định nghĩa
  function s2(ctx, t, th) {
    plate(ctx, th);
    const o = { w: 900, ls: -2 }, size = fit(ctx, 'REVERSE', 114, 560, o);
    const p1 = A(t, start(2) + .3, .3), p2 = A(t, start(2) + .45, .3);
    rev(ctx, 536, size, p1, () => text(ctx, 'REVERSE', 540, 536, { ...o, size, id: 'REVERSE' })); rev(ctx, 642, size, p2, () => text(ctx, 'PROXY', 540, 642, { ...o, size, id: 'PROXY' }));
    const yc = 696, hc = 90, yg = 884, hg = 100, ys = 1036, hs = 76;
    const lit = A(t, T('b2_dung'), .4), kg = back(seg(t, T('b2_rev') - .1, T('b2_rev') + .45));
    figure(ctx, 540, yc, hc, CREAM, { id: 'client' });
    gate(ctx, 540, yg, 110, hg, CREAM, { lit, litCol: th.t[2], k: .25 + .75 * kg, alpha: clamp(kg * 3), id: 'proxy' });
    server(ctx, AX, ys, 210, hs, 'A', { id: 'A' }); server(ctx, BX, ys, 210, hs, 'B', { id: 'B' });
    // đường: yêu cầu vào (trái, xuống) / phản hồi ra (phải, lên)
    const x1 = 516, x2 = 564, g0 = yc + hc + 10, g1 = yg - hg / 2 - 8, s0 = yg + hg / 2 + 12, s1_ = ys - hs / 2 - 10, m = (s0 + s1_) / 2;
    const stA = A(t, T('b2_nhan'), .2), stB = A(t, T('b2_chuyen'), .2), stC = A(t, T('b2_tra'), .2);
    arrow(ctx, x1, g0, x1, g1, CREAM, { lw: 7, head: 14, alpha: .16, noreg: true }); arrow(ctx, x2, g1, x2, g0, th.req, { lw: 7, head: 14, alpha: .16, dash: [18, 12], noreg: true });   // hai làn mờ sẵn: hình đối xứng quanh 540 ngay cả khi mới sáng một làn
    arrow(ctx, x1, g0, x1, g1, CREAM, { lw: 7, head: 14, p: seg(t, T('b2_nhan'), T('b2_nhan') + .35), id: 'vào', alpha: .95 });
    poly(ctx, [[AX - 12, s1_], [AX - 12, m], [x1, m], [x1, s0]], CREAM, { lw: 7, p: seg(t, T('b2_chuyen'), T('b2_chuyen') + .5), alpha: .0 });
    poly(ctx, [[x1, s0], [x1, m], [AX - 12, m], [AX - 12, s1_]], CREAM, { lw: 7, p: seg(t, T('b2_chuyen'), T('b2_chuyen') + .5), alpha: .95 });
    poly(ctx, [[BX + 12, s1_], [BX + 12, m], [x2, m], [x2, s0]], th.req, { lw: 7, p: seg(t, T('b2_tra'), T('b2_tra') + .55), alpha: .95, dash: [18, 12] });
    arrow(ctx, x2, g1, x2, g0, th.req, { lw: 7, head: 14, p: seg(t, T('b2_tra') + .5, T('b2_tra') + .85), id: 'ra', dash: [18, 12] });
    reg('đường-vào/ra', AX - 20, g0, BX + 20, s1_, 'line');
    const ys2 = [1130, 1180, 1230], lab = ['nhận request', '→ chuyển tới backend', '→ trả response'], al = [stA, stB, stC];
    lab.forEach((s, i) => rev(ctx, ys2[i], 32, Math.max(.0001, A(t, [start(2) + .75, start(2) + .9, start(2) + 1.05][i], .3)), () => text(ctx, s, 540, ys2[i], { size: 32, w: 700, fill: CREAM, alpha: .45 + .55 * al[i], id: 'bước-' + i })));
    // viên request đi theo từng bước
    travel(ctx, [[x1, g0], [x1, g1]], t, T('b2_nhan'), T('b2_nhan') + .4, th.req, { ease: false });
    travel(ctx, [[x1, s0], [x1, m], [AX - 12, m], [AX - 12, s1_]], t, T('b2_chuyen'), T('b2_chuyen') + .6, th.req);
  }

  // ═════════ nhịp 3 — forward vs reverse
  function s3(ctx, t, th) {
    plate(ctx, th);   // y 412 như các cảnh có cờ giả định
    const cx = 540, xs = 204, wC = 672, DX = -12.75;   // DX: dời cụm sơ đồ để tâm nét mực = 540 (figure trái 261,5 / server phải 844 → 249/831)
    const hF = 1 - .62 * A(t, T('b3_rev') - .15, .35), hR = .38 + .62 * A(t, T('b3_rev') - .15, .35);   // F sáng trước rồi mờ dần, R sáng sau
    const fa = t < T('b3_rev') - .15 ? 1 : .6, ra = t < T('b3_fwd') - .5 ? .5 : (t < T('b3_rev') - .15 ? .5 : 1);
    for (const [k, y0] of [['F', 440], ['R', 840]]) {
      const a = k === 'F' ? fa : ra, th2 = th;
      card(ctx, th, xs, y0, wC, 372, 1, { id: 'thẻ-' + k, fill: th.t[1] });
      ctx.save(); ctx.globalAlpha = a;
      REG.group = 'thẻ-' + k;
      text(ctx, k === 'F' ? 'FORWARD PROXY' : 'REVERSE PROXY', 540, y0 + 66, { size: 50, w: 900, ls: -.5, fill: CREAM, id: 'tiêu-' + k });
      if (k === 'F') text(ctx, 'phía client, client chọn', 540, y0 + 118, { size: 34, w: 500, fill: CREAM, id: 'phụ-F' });
      else { text(ctx, 'phía server, client có thể', 540, y0 + 114, { size: 34, w: 500, fill: CREAM, id: 'phụ-R1' }); text(ctx, 'không thấy backend', 540, y0 + 154, { size: 34, w: 500, fill: CREAM, id: 'phụ-R2' }); }
      const cy = y0 + 262, cl = 292 + DX, sv = 778 + DX, gF = 420 + DX, gR = 590 + DX;
      figure(ctx, cl, cy - 50, 100, CREAM, { id: 'cl-' + k });
      if (k === 'F') {   // cổng sát client; client chọn → mũi tên đậm vào cổng
        const lit = A(t, T('b3_chon') - .3, .4); gate(ctx, gF, cy, 92, 96, CREAM, { lit, litCol: th.t[3], id: 'cổng-F' });
        arrow(ctx, cl + 40, cy, gF - 62, cy, th.req, { lw: 8, head: 16, p: seg(t, T('b3_chon') - .3, T('b3_chon') + .3), id: 'chọn' });
        arrow(ctx, gF + 62, cy, sv - 92, cy, CREAM, { lw: 7, head: 14, alpha: .8, id: 'ra-F' });
      } else {            // cổng sát server; backend mờ
        gate(ctx, gR, cy, 92, 96, CREAM, { lit: A(t, T('b3_rev'), .4), litCol: th.t[3], id: 'cổng-R' });
        arrow(ctx, cl + 40, cy, gR - 62, cy, CREAM, { lw: 7, head: 16, alpha: .9, id: 'vào-R' });
        arrow(ctx, gR + 62, cy, sv - 92, cy, CREAM, { lw: 7, head: 14, alpha: .5, dash: [14, 12], id: 'ra-R' });
      }
      const dim = k === 'R' ? 1 - .62 * A(t, T('b3_khong') - .3, .5) : 1;
      server(ctx, sv, cy - 41, 132, 72, 'A', { alpha: dim, id: 'A-' + k }); server(ctx, sv, cy + 41, 132, 72, 'B', { alpha: dim, id: 'B-' + k });
      REG.group = null; ctx.restore();
    }
  }

  // ═════════ nhịp 4 — cắt tiền tố
  function s4(ctx, t, th) {
    plate(ctx, th); const yc = 430, hc = 90, yg = 656, hg = 96, ys = 854, hs = 100;
    const R = ROUTES(yc, hc, yg, hg, ys, hs, 1);
    figure(ctx, 540, yc, hc, CREAM, { id: 'client' }); arrow(ctx, 540, yc + hc + 12, 540, R.up[1][1], CREAM, { lw: 7, head: 14, alpha: .85, id: 'xuống' });
    REG.group = 'cổng-4'; gate(ctx, 540, yg, 110, hg, CREAM, { lit: .9, litCol: th.t[2], id: 'cổng' }); halo(ctx, 540, yg, hg, 1, 'vòng-4'); REG.group = null;
    poly(ctx, R.toA, CREAM, { lw: 7, alpha: .8 }); poly(ctx, R.toB, CREAM, { lw: 7, alpha: .8 }); reg('nhánh', AX - 4, R.toA[0][1], BX + 4, ys - hs / 2, 'line');
    server(ctx, AX, ys, 220, hs, 'A', { id: 'A' }); server(ctx, BX, ys, 220, hs, 'B', { id: 'B' });
    const down = [[540, yc + hc + 12], [540, R.up[1][1]]];
    const run = (t0, toX, route) => {   // viên vào cổng, tiền tố rơi ra, thân đi tiếp
      const p = seg(t, t0, t0 + .45); if (p > 0 && p < 1) { const [x, y] = polyAt(down, eio(p)); pill(ctx, x, y, 56, 26, th.req, { noreg: true }); }
      const q = seg(t, t0 + .45, t0 + 1.05); if (q > 0) { const dx = toX < 540 ? -1 : 1, f = eo(seg(t, t0 + .45, t0 + .95)); pill(ctx, 540 + dx * (70 + 60 * f) , yg - 20 + 90 * f * f, 30, 20, th.t[3], { noreg: true, alpha: 1 - f }); }
      if (q > 0 && q < 1) { const [x, y] = polyAt(route, eio(q)); pill(ctx, x, y, 44, 24, th.req, { noreg: true }); }
    };
    run(T('b4_req'), AX, R.toA); run(T('b4_req2'), BX, R.toB);
    const so = { size: 30, w: 500 }, mo = { size: 30, mono: true, w: 500 }, ya = 972;
    const r1 = pairShift(ctx, AX, '/app/home?x=1', BX, '/api/users', mo), r3 = pairShift(ctx, AX, '/home?x=1', BX, '/users', mo), r2 = pairShift(ctx, AX, '→ A thấy', BX, '→ B thấy', so);
    const a1 = A(t, T('b4_req') - .1), a2 = A(t, T('b4_A') - .1), b1 = A(t, T('b4_req2') - .1), b2 = A(t, T('b4_B') - .1);
    rev(ctx, ya, 30, a1, () => text(ctx, '/app/home?x=1', AX + r1, ya, { ...mo, fill: th.req, id: 'A-1' })); rev(ctx, ya, 30, b1, () => text(ctx, '/api/users', BX + r1, ya, { ...mo, fill: th.req, id: 'B-1' }));
    rev(ctx, ya + 46, 30, a2, () => text(ctx, '→ A thấy', AX + r2, ya + 46, { ...so, id: 'A-2' })); rev(ctx, ya + 46, 30, b2, () => text(ctx, '→ B thấy', BX + r2, ya + 46, { ...so, id: 'B-2' }));
    rev(ctx, ya + 92, 30, a2, () => text(ctx, '/home?x=1', AX + r3, ya + 92, { ...mo, fill: th.req, id: 'A-3' })); rev(ctx, ya + 92, 30, b2, () => text(ctx, '/users', BX + r3, ya + 92, { ...mo, fill: th.req, id: 'B-3' }));
    const nt = A(t, T('b4_cat') - .1, .3);
    rev(ctx, 1166, 34, nt, () => text(ctx, 'Cắt tiền tố: lựa chọn của demo,', 540, 1166, { size: 34, w: 700, fill: OPIN, id: 'ghi-chú-1' })); rev(ctx, 1218, 34, A(t, T('b4_cat') + .1, .3), () => text(ctx, 'không phải mọi proxy', 540, 1218, { size: 34, w: 700, fill: OPIN, id: 'ghi-chú-2' }));
  }

  // ═════════ nhịp 5 — công dụng thường gặp
  function s5(ctx, t, th) {
    plate(ctx, th, 322);
    const o = { w: 900, ls: -1.5 }, size = fit(ctx, 'THƯỜNG GẶP', 112, 600, o);
    rev(ctx, 442, size, A(t, start(5) + .3, .3), () => text(ctx, 'CÔNG DỤNG', 540, 442, { ...o, size, id: 'CÔNG DỤNG' })); rev(ctx, 442 + size * 1.34, size, A(t, start(5) + .45, .3), () => text(ctx, 'THƯỜNG GẶP', 540, 442 + size * 1.34, { ...o, size, id: 'THƯỜNG GẶP' }));
    const items = [
      { ic: 'fork', ls: ['theo đường dẫn', 'theo tên host'], t0: T('b5_chon') - .15, t1: T('b5_load') - .1 }, { ic: 'balance', ls: ['load balancing'], t0: T('b5_load') - .15, t1: T('b5_cache') - .1 },
      { ic: 'stack', ls: ['cache'], t0: T('b5_cache') - .15, t1: T('b5_giu') - .1 }, { ic: 'lock', ls: ['giữ chứng chỉ TLS', 'cho HTTPS'], t0: T('b5_giu') - .15, t1: 1e9 }];
    const x0 = [204, 555], y0 = [604, 896], wC = 321, hC = 270;
    items.forEach((it, i) => {
      const x = x0[i % 2], y = y0[Math.floor(i / 2)], on = A(t, it.t0, .3), off = it.t1 < 1e8 ? A(t, it.t1, .5) : 0, lit = on * (1 - .55 * off), k = 1;   // không phóng ô được chọn: ô sáng không tràn ô thường, tâm cụm giữ 540
      ctx.save(); ctx.translate(x + wC / 2, y + hC / 2); ctx.scale(k, k); ctx.translate(-(x + wC / 2), -(y + hC / 2));
      const a = .62 + .38 * lit;
      card(ctx, th, x, y, wC, hC, 1, { fill: lit > .5 ? th.t[2] : th.t[1], id: 'thẻ-' + i }); REG.group = 'thẻ-' + i;
      ctx.globalAlpha = a; icons[it.ic](ctx, x + wC / 2, y + 82, 96, it.ic === 'stack' || it.ic === 'lock' || true ? (lit > .5 ? th.req : CREAM) : CREAM); reg('icon-' + i, x + wC / 2 - 50, y + 32, x + wC / 2 + 50, y + 132, 'pic');
      const ys = it.ls.length === 1 ? [y + 214] : [y + 196, y + 238];
      it.ls.forEach((s, j) => text(ctx, s, x + wC / 2, ys[j], { size: 30, w: 700, fill: CREAM, id: `c${i}-${j}` }));
      REG.group = null; ctx.restore();
    });
  }

  // ═════════ nhịp 6 — backend thấy gì
  function s6(ctx, t, th) {
    plate(ctx, th);
    const yg = 520, hg = 110, xs = 204, wC = 672;
    gate(ctx, 540, yg, 110, hg, CREAM, { lit: A(t, T('b6_proxy') - .3, .4), litCol: th.t[3], id: 'cổng' });
    const pp = seg(t, T('b6_ket') - .2, T('b6_ket') + .55); const py = 676;
    arrow(ctx, 540, yg + hg / 2 + 14, 540, 786 - 16, CREAM, { lw: 7, head: 14, alpha: .85, id: 'xuống' });
    // viên request + thẻ header dán thêm
    const [px, py2] = polyAt([[540, yg + hg / 2 + 62], [540, py]], eio(clamp(pp * 1.4)));
    pill(ctx, px, py2, 150, 50, th.req, { id: 'viên', alpha: A(t, T('b6_ket') - .25, .2) });
    const tg = back(seg(t, T('b6_header') - .1, T('b6_header') + .4)); if (tg > .02) { ctx.save(); ctx.translate(540, py2); ctx.scale(tg, tg); ctx.translate(-540, -py2); ctx.fillStyle = CREAM; rr(ctx, 540 - 30, py2 - 16, 60, 32, 10); ctx.fill(); for (const dx of [-14, 0, 14]) line(ctx, 540 + dx, py2 - 6, 540 + dx, py2 + 6, 5, th.t[0]); ctx.restore(); }
    card(ctx, th, xs, 786, wC, 436, 1, { fill: th.t[1], id: 'thẻ-backend' }); REG.group = 'thẻ-backend';
    const rw = (y, p, fn) => rev(ctx, y, 34, p, fn);
    rw(846, A(t, T('b6_ket') - .35), () => text(ctx, 'backend thấy:', 540, 846, { size: 34, w: 800, fill: CREAM, id: 'thấy' }));
    rw(910, A(t, T('b6_ket') + .5), () => runs(ctx, [{ s: '127.0.0.1', mono: true, w: 600, size: 34, fill: th.req }, { s: ' (proxy)', size: 30, w: 600, fill: CREAM }], 540, 910, { id: '127' }));
    rev(ctx, 954, 30, A(t, T('b6_proxy') + .5), () => text(ctx, 'địa chỉ trong demo: localhost', 540, 954, { size: 30, w: 500, fill: CREAM, alpha: .85, id: 'localhost' }));
    rw(1030, A(t, T('b6_fwded') - .1), () => runs(ctx, [{ s: 'Forwarded', mono: true, w: 600, size: 34, fill: th.req }, { s: ' (RFC 7239)', size: 30, w: 600, fill: CREAM }], 540, 1030, { id: 'Forwarded' }));
    rw(1092, A(t, T('b6_x') - .1), () => text(ctx, 'X-Forwarded-For', 540, 1092, { size: 34, mono: true, w: 600, fill: th.req, id: 'XFF' }));
    rev(ctx, 1146, 30, A(t, T('b6_pho') - .1), () => text(ctx, '(de-facto, không thuộc spec hiện hành)', 540, 1146, { size: 30, w: 500, fill: CREAM, id: 'de-facto' }));
    REG.group = null;
  }

  // ═════════ nhịp 7 — header có thể bị giả
  function s7(ctx, t, th) {
    plate(ctx, th); const hx = 204, hy = 448, hw = 672, hh = 250, mo = { size: 34, mono: true, w: 600 };
    card(ctx, th, hx, hy, hw, hh, 1, { fill: th.t[1], id: 'thẻ-header' }); REG.group = 'thẻ-header';
    text(ctx, 'X-Forwarded-For:', 540, hy + 70, { ...mo, fill: CREAM, id: 'khoá' });
    font(ctx, mo); const w1 = inkW(ctx, '203.0.113.9', mo) + 40, w2 = inkW(ctx, '127.0.0.1', mo) + 40, gap = 46, tot = w1 + gap + w2;
    const c1 = 540 - tot / 2 + w1 / 2, c2 = 540 + tot / 2 - w2 / 2, cy = hy + 170, ch = 68;
    const p1 = back(seg(t, T('b7_client') + .25, T('b7_client') + .7)), p2 = back(seg(t, T('b7_noi') - .1, T('b7_noi') + .45));
    const chip = (cx, w, s, col, p, id) => { if (p <= .02) return; ctx.save(); ctx.translate(cx, cy); ctx.scale(p, p); ctx.translate(-cx, -cy); panel(ctx, cx - w / 2, cy - ch / 2, w, ch, th.t[0], { r: 18, stroke: col, lw: 6, id: id + '-khung' }); text(ctx, s, cx, cy + 12, { ...mo, fill: CREAM, id }); ctx.restore(); };
    chip(c1, w1, '203.0.113.9', WARN, p1, '203'); if (p2 > .02) text(ctx, ',', (c1 + w1 / 2 + c2 - w2 / 2) / 2, cy + 22, { ...mo, fill: CREAM, alpha: clamp(p2), id: 'phẩy' }); chip(c2, w2, '127.0.0.1', OK, p2, '127');
    REG.group = null;
    // actors dưới header: client (gửi giả, viền cảnh báo) → kết nối → cổng (nối thêm, viền xanh); mỗi bên đứng trên một đĩa cùng cỡ, đối xứng quanh 540
    const ay = 780, hcl = 112, cxl = 390, cxg = 690, rd = 76, acy = ay + hcl / 2;
    disc(ctx, cxl, acy, rd, th.t[2]); disc(ctx, cxg, acy, rd, A(t, T('b7_proxy') - .3, .4) > .5 ? th.t[3] : th.t[2]); reg('đĩa-client', cxl - rd, acy - rd, cxl + rd, acy + rd, 'pic', 'actor-c'); reg('đĩa-cổng', cxg - rd, acy - rd, cxg + rd, acy + rd, 'pic', 'actor-g');
    REG.group = 'actor-c'; figure(ctx, cxl, ay, hcl, CREAM, { id: 'client' }); REG.group = 'actor-g'; gate(ctx, cxg, acy, 90, 104, CREAM, { id: 'cổng' }); REG.group = null;
    arrow(ctx, cxl, acy - rd - 8, cxl, cy + ch / 2 + 14, WARN, { lw: 8, head: 16, p: seg(t, T('b7_client'), T('b7_client') + .4), id: 'client-gửi' });
    arrow(ctx, cxg, acy - rd - 8, cxg, cy + ch / 2 + 14, OK, { lw: 8, head: 16, p: seg(t, T('b7_noi') - .2, T('b7_noi') + .35), id: 'proxy-nối' });
    arrow(ctx, cxl + rd + 10, acy, cxg - rd - 10, acy, CREAM, { lw: 7, head: 14, alpha: .9, p: seg(t, T('b7_proxy') - .3, T('b7_proxy') + .15), id: 'kết-nối' });
    // chú thích (ba dòng nhỏ + dòng kết); 127.0.0.1 = bên vừa kết nối tới proxy (không phải địa chỉ của chính proxy)
    const n1 = A(t, T('b7_client') + .75), n3 = A(t, T('b7_noi') + .45), n4 = A(t, T('b7_noi') + .6), n2 = A(t, T('b7_chi') - .1);
    rev(ctx, 984, 30, n1, () => runs(ctx, [{ s: '203.0.113.9', mono: true, w: 600, size: 30, fill: WARN }, { s: ': địa chỉ dùng cho tài liệu', size: 30, w: 500, fill: CREAM }], 540, 984, { id: 'ghi-203' }));
    rev(ctx, 1034, 30, n3, () => runs(ctx, [{ s: '127.0.0.1', mono: true, w: 600, size: 30, fill: OK }, { s: ': bên vừa kết nối tới proxy', size: 30, w: 500, fill: CREAM }], 540, 1034, { id: 'ghi-127-1' }));
    rev(ctx, 1076, 30, n4, () => text(ctx, '(demo: localhost)', 540, 1076, { size: 30, w: 500, fill: CREAM, alpha: .9, id: 'ghi-127-2' }));
    rev(ctx, 1166, 36, n2, () => text(ctx, 'chỉ tin IP do proxy tin cậy thêm', 540, 1166, { size: 36, w: 800, fill: OK, id: 'chỉ-tin' }));
  }

  // ═════════ nhịp 8 — backend B tắt, 502, ý kiến riêng
  function s8(ctx, t, th) {
    plate(ctx, th, 412, 'tấm', 1284); const yc = 436, hc = 82, yg = 594, hg = 84, ys = 744, hs = 74;
    const tat = T('b8_tat'), dead = A(t, tat, .35);
    figure(ctx, 540, yc, hc, CREAM, { id: 'client' }); gate(ctx, 540, yg, 96, hg, CREAM, { id: 'cổng', lit: .0 });
    const R = ROUTES(yc, hc, yg, hg, ys, hs);
    arrow(ctx, 540, yc + hc + 10, 540, yg - hg / 2 - 10, CREAM, { lw: 7, head: 12, alpha: .85, id: 'xuống' });
    poly(ctx, R.toA, CREAM, { lw: 7, alpha: .85 }); poly(ctx, R.toB, dead > .5 ? '#6C7686' : CREAM, { lw: 7, alpha: .85, p: 1 - .25 * dead, dash: dead > .5 ? [10, 12] : null }); reg('nhánh', AX - 4, yg + hg / 2, BX + 4, ys - hs / 2, 'line');
    server(ctx, AX, ys, 210, hs, 'A', { id: 'A' }); server(ctx, BX, ys, 210, hs, 'B', { off: dead > .5, id: 'B' });
    // viên tới B bị chặn
    const q = seg(t, tat + .2, tat + .75); if (q > 0 && q < 1) { const [x, y] = polyAt(R.toB.slice(0, 4).map(p => p), Math.min(.45, eio(q) * .45)); pill(ctx, x, y, 44, 24, th.req, { noreg: true }); }
    if (q >= 1) { const [x, y] = polyAt(R.toB, .45); cross(ctx, x, y, 16, WARN, 9, A(t, tat + .75, .15)); }
    rev(ctx, 828, 30, A(t, tat - .1), () => text(ctx, 'backend B tắt → demo trả', 540, 828, { size: 30, w: 600, fill: CREAM, id: 'tắt-trả' }));
    const p5 = back(seg(t, T('b8_502') - .05, T('b8_502') + .45));
    if (p5 > .02) { ctx.save(); ctx.translate(540, 950); ctx.scale(p5, p5); ctx.translate(-540, -950); text(ctx, '502', 540, 1000, { size: 210, w: 900, ls: -3, fill: WARN, id: '502' }); ctx.restore(); }
    rev(ctx, 1052, 30, A(t, T('b8_la') - .1), () => text(ctx, '502: lựa chọn của demo', 540, 1052, { size: 30, w: 500, fill: CREAM, id: '502-ghi' }));
    // ý kiến riêng: thẻ viền đứt khác màu, tách khỏi phần sự thật
    const ox = A(t, T('b8_theo') - .15, .35), oy = 1092;
    if (ox > .02) {
      ctx.save(); ctx.globalAlpha = ox; ctx.translate(0, 26 * (1 - eo(ox)));
      panel(ctx, 204, oy, 672, 166, th.t[1], { r: 22, stroke: OPIN, lw: 5, dash: [16, 12], id: 'thẻ-ý-kiến' }); REG.group = 'thẻ-ý-kiến';
      panel(ctx, 228, oy + 18, 178, 44, OPIN, { r: 22, id: 'nhãn-ý-kiến' });
      text(ctx, 'Theo mình', 228 + 89, oy + 18 + 31, { size: 30, w: 800, fill: INK, id: 'Theo mình' });
      text(ctx, 'một proxy duy nhất', 540, oy + 98, { size: 30, w: 600, fill: CREAM, id: 'ý-1' }); text(ctx, '= điểm đơn lẻ có thể hỏng', 540, oy + 136, { size: 30, w: 600, fill: CREAM, id: 'ý-2' });
      REG.group = null; ctx.restore();
    }
  }

  // ═════════ nhịp 9 — nhắc lại
  function s9(ctx, t, th) {
    plate(ctx, th, 322);
    const o = { w: 900, ls: -2 }, size = fit(ctx, 'REVERSE', 124, 560, o);
    rev(ctx, 448, size, A(t, start(9) + .3, .3), () => text(ctx, 'REVERSE', 540, 448, { ...o, size, id: 'REVERSE' })); rev(ctx, 448 + size * 1.04, size, A(t, start(9) + .45, .3), () => text(ctx, 'PROXY', 540, 448 + size * 1.04, { ...o, size, id: 'PROXY' }));
    rev(ctx, 690, 36, A(t, T('b9_dung') - .1, .3), () => text(ctx, 'đứng trước backend,', 540, 690, { size: 36, w: 700, fill: CREAM, id: 'đứng-trước' }));
    rev(ctx, 738, 36, A(t, T('b9_nhan') - .1, .3), () => text(ctx, 'nhận request thay chúng', 540, 738, { size: 36, w: 700, fill: CREAM, id: 'nhận-thay' }));
    const yc = 776, hc = 80, yg = 1000, hg = 88, ys = 1190, hs = 76; const R = ROUTES(yc, hc, yg, hg, ys, hs, 1.12);   // dk 1.12: vòng sáng phóng tối đa ×1,12 vẫn cách mũi tên/thanh nối ≥ 12 px
    const lit = A(t, T('b9_rev') - .1, .4), k = 1 + .12 * Math.sin(clamp(seg(t, T('b9_rev'), T('b9_rev') + .5)) * Math.PI);
    figure(ctx, 540, yc, hc, CREAM, { id: 'client' }); REG.group = 'cổng-9'; gate(ctx, 540, yg, 110, hg, CREAM, { lit, litCol: th.t[2], k, id: 'cổng' }); halo(ctx, 540, yg, hg, k * (lit > .02 ? 1 : 0), 'vòng-9'); REG.group = null;
    arrow(ctx, 540, yc + hc + 12, 540, R.up[1][1], CREAM, { lw: 7, head: 14, alpha: .9, id: 'xuống' }); poly(ctx, R.toA, CREAM, { lw: 7, alpha: .85 }); poly(ctx, R.toB, CREAM, { lw: 7, alpha: .85 }); reg('nhánh', AX - 4, R.toA[0][1], BX + 4, ys - hs / 2, 'line');
    server(ctx, AX, ys, 210, hs, 'A', { id: 'A' }); server(ctx, BX, ys, 210, hs, 'B', { id: 'B' });
    travel(ctx, [[540, yc + hc + 12], [540, R.up[1][1]]], t, T('b9_nhan'), T('b9_nhan') + .4, th.req, { ease: false });
    travel(ctx, R.toA, t, T('b9_chuyen'), T('b9_chuyen') + .55, th.req); travel(ctx, R.toB, t, T('b9_chuyen') + .12, T('b9_chuyen') + .67, th.req);
  }

  // ═════════ thẻ outro
  function s10(ctx, t, th) {
    panel(ctx, 180, 520, 720, 640, th.t[0], { r: 44, id: 'tấm' });
    const k = 1 + .06 * Math.sin(clamp(seg(t, start(10), start(10) + .8)) * Math.PI);
    gate(ctx, 540, 676, 130, 140, CREAM, { lit: 1, litCol: th.t[3], k, id: 'cổng' });
    const o = { size: 56, w: 800 };
    rev(ctx, 858, 56, A(t, start(10) + .1, .35), () => text(ctx, 'Follow kênh và ấn thích', 540, 858, { ...o, fill: CREAM, id: 'follow-1' }));
    rev(ctx, 926, 56, A(t, start(10) + .3, .35), () => text(ctx, 'để không bỏ lỡ video mới!', 540, 926, { ...o, fill: CREAM, id: 'follow-2' }));
    rev(ctx, 1076, 30, A(t, start(10) + .6, .35), () => text(ctx, 'Giọng đọc tạo bằng TTS (AI)', 540, 1076, { size: 30, w: 500, fill: CREAM, alpha: .9, id: 'TTS' }));
  }

  const SCENES = [null, s1, s2, s3, s4, s5, s6, s7, s8, s9, s10];
  const scene = (ctx, n, t) => { const th = HUES[HUE_OF[n]]; if (n <= 9) frame(ctx, n, t, th); else { E.drawPattern(ctx, pats[10], rowOffs(10, t)); } SCENES[n](ctx, t, th); };
  // cảnh đang hiện và cửa sổ chuyển
  const trans = []; for (let n = 1; n <= 9; n++) trans.push({ a: endOf(n) + TR0, b: endOf(n) + TR1, from: n, to: n + 1 });
  const cur = t => { let n = 1; for (const tr of trans) if (t >= tr.b) n = tr.to; return n; };
  const offA = new OffscreenCanvas(W, H), offB = new OffscreenCanvas(W, H), cA = offA.getContext('2d'), cB = offB.getContext('2d');

  // ───────── phụ đề: dải màu tối nhất của chương, chữ kem 40 px, ≤ 2 dòng × 30 ký tự, đáy ≤ 1440, tâm x=540
  const subs = CUES.filter(c => c.burn).map(c => ({ t0: c.t0, t1: c.t1, text: c.text.replace(/ /g, ' ') }));
  function drawSub(ctx, t, n) {
    const s = subs.find(s => t >= s.t0 && t < s.t1); if (!s || Q.has('nosub')) return;
    const th = HUES[HUE_OF[n]], a = s.t0 < .01 ? 1 : Math.min(1, (t - s.t0) / .1), rows = s.text.split('\n'), o = { size: 40, w: 600 };
    const ws = rows.map(r => inkW(ctx, r, o)), wd = Math.max(...ws) + 56, h = 28 + rows.length * 50 + 6, y0 = 1440 - h;
    ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = th.t[0]; rr(ctx, 540 - wd / 2, y0, wd, h, 20); ctx.fill(); ctx.fillStyle = th.t[3]; ctx.fillRect(540 - 22, y0 + h - 8, 44, 4);
    reg('phụ-đề', 540 - wd / 2, y0, 540 + wd / 2, 1440, 'box', 'sub');
    rows.forEach((r, i) => { REG.group = 'sub'; text(ctx, r, 540, y0 + 14 + 40 + i * 50, { ...o, fill: CREAM, id: 'sub-' + i }); REG.group = null; });
    ctx.restore();
  }

  function render(ctx, t) {
    ctx.save(); ctx.clearRect(0, 0, W, H);
    const tr = trans.find(x => t >= x.a && t < x.b);
    if (!tr) { const n = cur(t); scene(ctx, n, t); drawSub(ctx, t, n); ctx.restore(); return; }
    cA.clearRect(0, 0, W, H); cB.clearRect(0, 0, W, H); const keep = REG.on; REG.on = false;
    scene(cA, tr.from, t); scene(cB, tr.to, t); REG.on = keep;
    const dur = .5, stag = (tr.b - tr.a - dur) / (ROWS - 1);
    for (let r = 0; r < ROWS; r++) {
      const p = eio(seg(t, tr.a + r * stag, tr.a + r * stag + dur)), dir = r % 2 ? 1 : -1, y = r * CELL, hh = Math.min(CELL, H - y);
      ctx.drawImage(offA, 0, y, W, hh, -dir * p * W, y, W, hh); ctx.drawImage(offB, 0, y, W, hh, dir * (1 - p) * W, y, W, hh);
    }
    drawSub(ctx, t, tr.to); ctx.restore();
  }

  // ───────── sự kiện âm thanh (khớp hình)
  for (const tr of trans) { E_(tr.a + .02, 'whoosh', { d: tr.b - tr.a }); for (let r = 0; r < ROWS; r++) E_(tr.a + r * ((tr.b - tr.a - .5) / (ROWS - 1)) + .25, 'rowtick', { r }); E_(tr.a + .3, 'drum', { v: 1 }); }
  for (let n = 1; n <= 9; n++) for (const tj of JUMPS[n]) { E_(tj, 'drum', { v: .6 }); }
  E_(T('b1_ai'), 'q'); E_(T('b2_rev'), 'pop'); E_(T('b2_nhan'), 'pill'); E_(T('b2_chuyen'), 'pill'); E_(T('b2_tra'), 'pill', { back: 1 });
  E_(T('b3_chon'), 'chime', { n: 0 }); E_(T('b3_rev'), 'chime', { n: 1 }); E_(T('b3_khong') - .2, 'fade');
  E_(T('b4_req'), 'pill'); E_(T('b4_req') + .45, 'snip'); E_(T('b4_req2'), 'pill'); E_(T('b4_req2') + .45, 'snip');
  [['b5_chon', 0], ['b5_load', 1], ['b5_cache', 2], ['b5_giu', 3]].forEach(([k, i]) => E_(T(k) - .15, 'chime', { n: i + 2 }));
  E_(T('b6_ket') - .2, 'pill'); E_(T('b6_header') - .1, 'click'); E_(T('b6_fwded') - .1, 'tick'); E_(T('b6_x') - .1, 'tick');
  E_(T('b7_client') + .25, 'warn'); E_(T('b7_noi') - .1, 'click'); E_(T('b7_chi') - .1, 'chime', { n: 6 });
  E_(T('b8_tat'), 'off'); E_(T('b8_502') - .05, 'thud'); E_(T('b8_theo') - .15, 'pop');
  E_(T('b9_rev') - .1, 'chime', { n: 7 }); E_(T('b9_nhan'), 'pill'); E_(T('b9_chuyen'), 'pill'); E_(start(10) + .05, 'chime', { n: 8 });
  ev.push({ t: 0, type: 'cues', S1: [47.5, 48.22], S2: [endOf(9) + .02, start(10) - .03] });
  ev.sort((a, b) => a.t - b.t);

  // dùng cho kiểm bố cục
  const boxesAt = t => { const n = cur(t); REG.on = true; REG.list = []; render(new OffscreenCanvas(W, H).getContext('2d'), t); REG.on = false; return { scene: n, boxes: REG.list.slice() }; };
  return { dur: DUR, render, ev, subs, boxesAt, cur, trans };
}
