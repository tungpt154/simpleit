// EXP-03 · Một câu query khiến database quá tải — Thermal Camera (Canvas 2D), dọc 1080×1920, 30 fps.
// Mọi mốc lấy từ timeline.json (K = mốc theo từ trong lời đọc); mọi chuỗi số/plan từ onscreen.json (sinh từ research/code/missing_index_demo.py + output.txt, có assert).
// "Nhiệt" = mức việc (số bước VM của SQLite), thang màu minh hoạ, KHÔNG phải °C. Mỗi ô lưới = một phần của bảng, không phải một dòng thật.
import { W, H, C, clamp, lerp, ease, ramp, BOXES, T, measure, rr, plate, ambient, overlayFX, gridWindow, WIN, cellXY, camMap, winBox, scanLine, crosshair, scaleBar, palCss } from './engine.js';

const Q = new URLSearchParams(location.search);
const CX = W / 2, ROWS = 15, COLS = 30;

export async function build(TLJ, ONS) {
  const K = TLJ.K, DUR = TLJ.dur, CUES = TLJ.cues;
  const k = n => { if (!(n in K)) throw new Error('no anchor ' + n); return K[n]; };
  const EV = [];
  const ev = (t, type, o = {}) => EV.push({ t: +t.toFixed(3), type, ...o });
  const vis = (t, a, b, f = .25) => ramp(t, a, a + f) * (1 - ramp(t, b - f, b));
  const R = ONS.rows;

  // ───────── mốc từng nhịp
  const B = i => k('beat' + i), BE = i => k('beat' + i + '_end');
  const tSearch = k('b6_search');                    // "SEARCH": máy ảnh chụp lại (màn chắn), chỉ còn vài ô ấm
  const tNuc = tSearch - .02;
  // ô khớp (tập con của bảng, vị trí do phim chọn, không mang nghĩa số dòng)
  const HITS = [[3, 7], [7, 21], [10, 4], [12, 15], [5, 26]];
  const TRK = HITS[1];                                // ô mà bộ theo dõi ghim vào
  const trkXY = cellXY(TRK[0], TRK[1]);

  // ───────── lịch vạch quét (vạch đi từ trên xuống dưới; mỗi hàng ô nóng lên khi vạch qua, rồi nguội theo hàm mũ)
  const SC = [];
  const scan = (t0, dur, amp, tau, o = {}) => { SC.push({ t0, dur, amp, tau, ...o }); ev(t0, 'scanOn', { d: +dur.toFixed(2) }); };
  scan(1.5, 1.7, .5, 3.0, { line: true });                       // mở đầu: vạch quét đưa lưới sang ảnh nhiệt
  scan(k('b1_qt') - .9, 1.3, 1.0, 3.5, { line: true });          // "quá tải"
  const rowT = [k('b3_1000'), k('b3_row2'), k('b3_row3'), k('b3_row4')];   // 4 hàng bảng số: mỗi hàng vào đúng lúc lời nói tới mức đó
  [.38, .52, .68, .85].forEach((a, i) => scan(rowT[i] + .15, .8, a, 1.1, { line: true }));
  const t4 = B(4) + .3; for (let i = 0; i < 5; i++) scan(t4 + i * .72, .62, .5, 2.2, { line: true });
  const t5 = k('b5_scan'); scan(t5 - .2, 3.0, 1.0, 3.5, { line: true });
  scan(B(7) + .35, .55, .34, 1.0, { line: true }); scan(B(7) + 1.4, .55, .34, 1.0, { line: true });
  const t9 = k('b9_lower'); const S9 = { t0: t9, dur: 1.5, amp: 1.0, tau: 99, cols: [0, 14], line: true }; SC.push(S9); ev(t9, 'scanOn', { d: 1.5 });
  const heatScans = (r, c, t) => {
    let h = 0;
    for (const s of SC) {
      if (s.cols && (c < s.cols[0] || c > s.cols[1])) continue;
      const tc = s.t0 + s.dur * (r + .5) / ROWS; if (t < tc) continue;
      const dt = t - tc; h += s.amp * Math.exp(-dt / s.tau) * clamp(dt / .12);
    }
    return h;
  };
  // sau "index": nhiệt cũ tụt nhanh (cùng truy vấn, nay chỉ vài bước)
  const coolM = t => t < tNuc ? 1 : Math.exp(-(t - tNuc) / .42);

  // ───────── phần bảng đang hiện (tỉ lệ ô theo quy mô bảng; chỉ để nói "bảng lớn dần")
  const FR = [.05, .22, .55, 1];                       // 1.000 → 1.000.000 (lưới cố định 30×15; ô không phải dòng)
  const keyOf = (r, c) => Math.max(r / ROWS, c / COLS) + (r * COLS + c) * 1e-6;
  const frac = t => {
    if (t < B(2)) return lerp(.03, 1, ease.io(clamp((t - .4) / (k('b1_qt') - .4 - .4))));
    if (t < B(3)) return 1;
    if (t < B(4)) { let f = FR[0]; for (let i = 1; i < 4; i++) f = lerp(f, FR[i], ease.io(clamp((t - rowT[i] + .1) / .6))); return f; }
    if (t < B(7)) return 1;
    if (t < B(8)) return FR[0];
    return 1;
  };
  const cellOn = (r, c, f) => clamp((Math.sqrt(f) + .02 - keyOf(r, c)) * 40);

  // ───────── hàm ô theo cảnh
  const E8 = { left: [4, 11], right: [18, 25], hL: 3324 / 4472 * 14, hR: 14 };    // tập tin: chiều cao ∝ KiB (đáy là 0)
  function cellFn(t) {
    const f = frac(t), m = coolM(t);
    if (t >= B(8) && t < B(9)) {   // hai cột tập tin
      const a = vis(t, B(8) + .1, B(9) + .1, .35);
      return (r, c) => {
        const row = ROWS - 1 - r;     // 0 = đáy
        const inL = c >= E8.left[0] && c <= E8.left[1], inR = c >= E8.right[0] && c <= E8.right[1];
        if (!inL && !inR) return null;
        const hh = inL ? E8.hL : E8.hR, grow = ease.out(clamp((t - B(8) - .3 - (inR ? .35 : 0)) / .8));
        const u = clamp(hh * grow - row, 0, 1); if (u <= 0) return null;
        return { v: .56, on: a * u };
      };
    }
    if (t >= B(9) && t < tEnd) {
      const f9 = 1 - ramp(t, B(10) - .2, tEnd);
      const split = t >= tSearch9();
      return (r, c) => {
        const o = cellOn(r, c, 1) * f9;
        if (c <= 14) {
          const hot = heatScans(r, c, t); const v = .2 + .8 * clamp(hot);
          return { v, on: o };
        }
        if (!split) return null;
        const hit = (r === TRK9[0] && c === TRK9[1]);
        const warm = hit ? .62 + .08 * Math.sin(t * 7) : 0;
        return { v: .2 + warm, on: o * ramp(t, tSearch9(), tSearch9() + .4) };
      };
    }
    return (r, c) => {
      const o = cellOn(r, c, f);
      if (o <= 0) return null;
      let h = t >= tEnd ? 0 : heatScans(r, c, t) * m;
      if (t >= tSearch) {                // ô khớp
        const j = HITS.findIndex(([a, b]) => a === r && b === c);
        if (j >= 0) {
          const u = ramp(t, tSearch + .15 + j * .1, tSearch + .55 + j * .1) * (t < B(7) ? 1 : t < B(8) ? 0 : 0);
          const endState = t >= tEnd ? ramp(t, tEnd, tEnd + .8) * (j === 1 ? 1 : 0) : 0;
          const st = t < B(7) ? u : t >= tEnd ? endState : 0;
          h = Math.max(h, (j === 1 ? .75 : .6) * st + .04 * st * Math.sin(t * 9 + j));
        }
      }
      return { v: .2 + .8 * clamp(h), on: o };
    };
  }
  const TRK9 = [7, 21];
  const tEnd = B(10) + .3;
  function tSearch9() { return k('b9_kh'); }

  // ───────── máy quay trong cửa sổ đo
  function camAt(t) {
    if (t >= B(5) && t < tSearch) { const z = 1 + .12 * ease.io(clamp((t - B(5)) / (tSearch - B(5)))); return { z, x: CX, y: WIN.y + WIN.h / 2 }; }
    if (t >= tSearch && t < B(7) + .8) {
      const a = ease.io(clamp((t - tSearch - .3) / .9)), b = ease.io(clamp((t - B(7)) / .8));
      const z0 = 1.12, z = lerp(z0, 1.65, a) * (1 - b) + 1 * b;
      return { z, x: lerp(CX, trkXY[0], a), y: lerp(WIN.y + WIN.h / 2, trkXY[1], a) };
    }
    return null;
  }

  // ───────── chữ phụ: hàm tiện ích
  const mono = (ctx, s, x, y, o = {}) => T(ctx, s, x, y, { kind: 'mono', px: 32, w: 600, ...o });
  function codeBlock(ctx, lines, y0, o = {}) {              // khối mono căn trái, cụm căn tâm x=540 theo dòng rộng nhất
    const px = o.px || 34, lh = o.lh || 46, a = o.a ?? 1;
    const ws = lines.map(l => measure(ctx, l.t, { kind: 'mono', px, w: 600 })), mw = Math.max(...ws), x0 = CX - mw / 2;
    lines.forEach((l, i) => mono(ctx, l.t, x0, y0 + i * lh, { px, align: 'l', a: a * (l.a ?? 1), color: l.color || C.text, id: l.id || ('code' + i) }));
    return { x0, mw };
  }
  function codePlate(ctx, h, a, y0 = 350) { plate(ctx, 190, y0, 700, h, { r: 14, fill: 'rgba(8,4,22,.78)', stroke: '#E8E4F0', lw: 2, a }); }
  function hbox(ctx, x, y, w, h, a = 1, pad = 6) { ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 3; ctx.shadowColor = C.halo; ctx.shadowBlur = 6; rr(ctx, x - pad, y - h / 2 - pad + 2, w + 2 * pad, h + 2 * pad - 4, 6); ctx.stroke(); ctx.restore(); }

  // ───────── cờ giả định (suốt phim), thang màu, đồng hồ minh hoạ, phụ đề
  function drawFlag(ctx, t) {
    const s = 'Tình huống giả định / mô phỏng', w = measure(ctx, s, { px: 32, w: 600 }) + 56, pu = ramp(t, k('b1_gd') - .1, k('b1_gd') + .2) * (1 - ramp(t, k('b1_gd') + 1.1, k('b1_gd') + 1.7));
    plate(ctx, CX - w / 2, 262, w, 52, { r: 12, fill: 'rgba(8,4,22,.85)', stroke: '#FFFFFF', lw: 2 + pu * 2, glow: 8 + 14 * pu });
    T(ctx, s, CX, 288, { px: 32, w: 600, id: 'flag' });
  }
  function drawLegend(ctx, t) {
    const a = ramp(t, .3, .8) * (1 - vis(t, B(8) + .1, B(9) - .1, .3) * 1);
    const cap = 'Thang màu minh hoạ: số bước VM, SQLite 3.54';
    const px = 30, wC = measure(ctx, cap, { px, w: 400 });
    T(ctx, cap, CX, 1176, { px, w: 400, a, id: 'legend-cap', color: C.dim });
    const wl = measure(ctx, 'ít', { px, w: 600 }), wr = measure(ctx, 'nhiều', { px, w: 600 }), bw = 400, gap = 22, tot = wl + gap + bw + gap + wr, x0 = CX - tot / 2;
    T(ctx, 'ít', x0, 1233, { px, w: 600, align: 'l', a, id: 'leg-lo' });
    scaleBar(ctx, x0 + wl + gap, 1222, bw, 22, a);
    T(ctx, 'nhiều', x0 + tot, 1233, { px, w: 600, align: 'r', a, id: 'leg-hi' });
  }
  function drawGauge(ctx, t, label, v, a) {
    if (a <= .01) return;
    T(ctx, label, CX, 1065, { px: 30, w: 600, a, id: 'gauge-l' });
    const x = 330, w = 420, y = 1092, h = 30;
    ctx.save(); ctx.globalAlpha *= a; rr(ctx, x, y, w, h, 6); ctx.fillStyle = 'rgba(8,4,22,.85)'; ctx.fill();
    ctx.save(); rr(ctx, x, y, w, h, 6); ctx.clip(); const g = ctx.createLinearGradient(x, 0, x + w, 0); g.addColorStop(0, palCss(.3)); g.addColorStop(.5, palCss(.62)); g.addColorStop(1, palCss(.9)); ctx.fillStyle = g; ctx.fillRect(x, y, w * clamp(v), h); ctx.restore();
    ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 2; rr(ctx, x, y, w, h, 6); ctx.stroke(); ctx.restore();
  }

  // ───────── bảng số 4 mức (nhịp 3, nhắc lại ở nhịp 7)
  const lg = x => Math.log10(x);
  function drawTable(ctx, t, a, focus = -1) {
    const px = 32, rh = 54, y0 = 372, wN = measure(ctx, R[3].n, { kind: 'mono', px, w: 600 }), wS = measure(ctx, R[3].steps, { kind: 'mono', px, w: 600 });
    const bw = 300, g1 = 22, g2 = 22, tot = wN + g1 + bw + g2 + wS, x0 = CX - tot / 2;
    R.forEach((r, i) => {
      const ti = rowT[i], u = ease.out(clamp((t - ti) / .7)), y = y0 + i * rh, dim = focus >= 0 && focus !== i ? .35 : 1;
      if (t < ti - .05) return;
      const al = a * dim * ramp(t, ti - .05, ti + .15);
      mono(ctx, r.n, x0 + wN, y, { px, align: 'r', a: al, id: 'tn' + i });
      const frac_ = clamp((lg(r.raw) - 3) / (lg(R[3].raw) - 3) * .86 + .14);       // thang log: mỗi ×10 một bậc đều nhau
      ctx.save(); ctx.globalAlpha *= al; const bx = x0 + wN + g1;
      rr(ctx, bx, y - 12, bw, 24, 4); ctx.fillStyle = 'rgba(8,4,22,.7)'; ctx.fill();
      rr(ctx, bx, y - 12, Math.max(6, bw * frac_ * u), 24, 4); ctx.fillStyle = palCss(.34 + .6 * (i / 3)); ctx.fill();
      ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 1.5; rr(ctx, bx, y - 12, bw, 24, 4); ctx.stroke(); ctx.restore();
      const shown = u >= 1 ? r.steps : Math.round(r.raw * u).toLocaleString('vi-VN');
      mono(ctx, shown, x0 + tot, y, { px, align: 'r', a: al, id: 'ts' + i });
    });
  }

  // ───────── cảnh theo nhịp (vùng trên y 345–585, vùng dưới y 1005–1180)
  function topHUD(ctx, t) {
    // nhịp 1: thẻ trang đơn hàng (ảnh thường, ánh sáng nhìn thấy)
    let a = vis(t, -1, B(2) - .12, .25);
    if (a > .01) {
      const slide = ease.in(clamp((t - (B(2) - .1)) / .35)) * -40;
      ctx.save(); ctx.globalAlpha *= a; ctx.translate(0, slide);
      rr(ctx, 270, 352, 540, 226, 14); ctx.fillStyle = C.vis; ctx.fill(); ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 2; ctx.stroke();
      T(ctx, 'Đơn hàng của khách', CX, 392, { px: 36, w: 700, color: C.visInk, halo: false, id: 'card-h' });
      for (let i = 0; i < 3; i++) { const y = 446 + i * 40; rr(ctx, 312, y - 10, 456, 22, 6); ctx.fillStyle = i % 2 ? '#D4D0C6' : '#C8C3B8'; ctx.fill(); }
      ctx.restore();
    }
    // nhịp 2: SQL
    a = vis(t, B(2) - .02, B(3) - .12, .25);
    if (a > .01) {
      const q = ONS.sql, y0 = 396, px = 34, mw = Math.max(...q.map(l => measure(ctx, l, { kind: 'mono', px, w: 600 })));
      codePlate(ctx, 226, a, 352);
      codeBlock(ctx, q.map((l, i) => ({ t: l, id: 'sql' + i })), y0 + 6, { px, lh: 52, a });
      const wPre = measure(ctx, 'WHERE ', { kind: 'mono', px, w: 600 }), wCid = measure(ctx, 'customer_id', { kind: 'mono', px, w: 600 }), x0 = CX - mw / 2;
      hbox(ctx, x0 + wPre, y0 + 6 + 2 * 52, wCid, 40, a * ramp(t, k('b2_cid') - .1, k('b2_cid') + .25), 8);
    }
    // nhịp 3 và 7: bảng số
    a = vis(t, B(3) - .02, B(4) - .12, .25); if (a > .01) drawTable(ctx, t, a);
    a = vis(t, B(7) - .02, B(8) - .12, .25); if (a > .01) drawTable(ctx, t, a, 0);
    // nhịp 4
    a = vis(t, B(4) - .02, B(5) - .12, .25);
    if (a > .01) {
      T(ctx, 'Mỗi lần gọi = 1 lần quét cả bảng', CX, 405, { px: 42, w: 700, a, id: 'n4a' });
      T(ctx, 'Gọi nhiều → chi phí cộng dồn', CX, 485, { px: 38, w: 600, a: a * ramp(t, k('b4_chi') - .5, k('b4_chi') - .1), id: 'n4b' });
    }
    // nhịp 5: plan
    a = vis(t, B(5) - .02, B(6) - .12, .25);
    if (a > .01) {
      codePlate(ctx, 190, a, 360);
      const L = [{ t: 'EXPLAIN QUERY PLAN ...', id: 'ex' }, { t: ONS.scan, id: 'sc', a: ramp(t, k('b5_scan') - .1, k('b5_scan') + .25) }];
      const { x0 } = codeBlock(ctx, L, 410, { px: 36, lh: 76, a });
      const w = measure(ctx, ONS.scan, { kind: 'mono', px: 36, w: 600 });
      hbox(ctx, x0, 410 + 76, w, 46, a * ramp(t, k('b5_scan') - .1, k('b5_scan') + .25), 8);
    }
    // nhịp 6: CREATE INDEX → SEARCH
    a = vis(t, B(6) - .02, B(7) - .12, .25);
    if (a > .01) {
      const a1 = a * (1 - ramp(t, tSearch - .3, tSearch)), a2 = a * ramp(t, tSearch, tSearch + .3);
      if (a1 > .01) { codePlate(ctx, 190, a1, 360); codeBlock(ctx, [{ t: 'CREATE INDEX idx_orders_customer', id: 'ci0' }, { t: 'ON orders(customer_id)', id: 'ci1' }], 420, { px: 34, lh: 72, a: a1 }); }
      if (a2 > .01) { codePlate(ctx, 236, a2, 350); codeBlock(ctx, [{ t: 'SEARCH orders', id: 'se0' }, { t: 'USING INDEX idx_orders_customer', id: 'se1' }, { t: '(customer_id=?)', id: 'se2' }], 405, { px: 34, lh: 62, a: a2 }); }
    }
    // nhịp 8
    a = vis(t, B(8) - .02, B(9) - .12, .25);
    if (a > .01) { T(ctx, 'Index: thêm việc khi ghi,', CX, 415, { px: 42, w: 700, a, id: 'n8a' }); T(ctx, 'thêm dung lượng', CX, 480, { px: 42, w: 700, a: a * ramp(t, k('b8_file') - .6, k('b8_file') - .2), id: 'n8b' }); }
    // nhịp 9: hai khung
    a = vis(t, B(9) - .02, B(10) - .12, .25);
    if (a > .01) {
      const a1 = a * (1 - ramp(t, k('b9_tao') - .3, k('b9_tao'))), a2 = a * ramp(t, k('b9_tao'), k('b9_tao') + .3);
      if (a1 > .01) {
        codePlate(ctx, 238, a1, 346);
        const L = [{ t: 'CREATE INDEX idx_email', id: 'p0' }, { t: 'ON orders(email)', id: 'p0b' }, { t: ONS.c_where, id: 'p1', a: ramp(t, k('b9_lower') - .2, k('b9_lower') + .1) }, { t: 'SCAN orders USING COVERING', id: 'p2', a: ramp(t, k('b9_scan') - .1, k('b9_scan') + .2) }, { t: 'INDEX idx_email', id: 'p3', a: ramp(t, k('b9_scan') - .1, k('b9_scan') + .2) }];
        codeBlock(ctx, L, 376, { px: 30, lh: 42, a: a1 });
      }
      if (a2 > .01) {
        codePlate(ctx, 238, a2, 346);
        const L = [{ t: 'CREATE INDEX idx_email_lower', id: 'q0' }, { t: 'ON orders(lower(email))', id: 'q1' }, { t: 'SEARCH orders USING COVERING', id: 'q2', a: ramp(t, tSearch9() - .1, tSearch9() + .25) }, { t: 'INDEX idx_email_lower (<expr>=?)', id: 'q3', a: ramp(t, tSearch9() - .1, tSearch9() + .25) }];
        codeBlock(ctx, L, 394, { px: 30, lh: 46, a: a2 });
      }
    }
    // nhịp 10: thẻ gợi ý (viền xanh nhạt: màu phán quyết)
    a = vis(t, B(10) - .02, B(11) - .12, .25);
    if (a > .01) {
      plate(ctx, 190, 352, 700, 226, { r: 16, fill: 'rgba(8,4,22,.88)', stroke: C.ok, lw: 3, a, glow: 10 });
      T(ctx, 'Gợi ý của mình', CX, 394, { px: 34, w: 700, color: C.ok, a, id: 'g0' });
      T(ctx, 'chậm dần theo dữ liệu', CX, 462, { px: 44, w: 700, a: a * ramp(t, k('b10_cham') - .3, k('b10_cham') + .1), id: 'g1' });
      T(ctx, '→ EXPLAIN trước', CX, 528, { px: 48, w: 700, a: a * ramp(t, k('b10_explain') - .2, k('b10_explain') + .2), id: 'g2' });
    }
    // nhịp 11 + outro
    a = vis(t, B(11) - .02, B(12) - .12, .25);
    if (a > .01) T(ctx, 'Bạn từng gặp chưa?', CX, 450, { px: 56, w: 700, a, id: 'q' });
    a = ramp(t, B(12) - .02, B(12) + .35);
    if (a > .01) {
      plate(ctx, 190, 352, 700, 226, { r: 16, fill: 'rgba(8,4,22,.85)', stroke: '#E8E4F0', lw: 2, a });
      T(ctx, 'Follow kênh và ấn thích', CX, 430, { px: 46, w: 700, a, id: 'o1' });
      T(ctx, 'để không bỏ lỡ video mới!', CX, 500, { px: 46, w: 700, a: a * ramp(t, B(12) + .9, B(12) + 1.3), id: 'o2' });
    }
  }
  function bottomHUD(ctx, t) {
    let a = vis(t, -1, B(2) - .12, .25);   // nhịp 1: nhãn bảng + đồng hồ tải
    if (a > .01) {
      const lab = frac(t) >= .995 ? `${R[3].n} dòng` : `${R[0].n} → ${R[3].n} dòng`;
      T(ctx, 'Bảng orders: ' + `${R[0].n} → ${R[3].n} dòng`, CX, 1015, { px: 32, w: 600, a, id: 'orders' });
      const v = lerp(.12, .97, ease.io(clamp((t - 1.6) / (k('b1_qt') + .6 - 1.6))));
      drawGauge(ctx, t, 'Đồng hồ tải: hình minh hoạ', v, a);
    }
    a = vis(t, B(2) - .02, B(3) - .12, .25);   // nhịp 2
    if (a > .01) T(ctx, 'customer_id: chưa có index', CX, 1040, { px: 36, w: 600, a: a * ramp(t, k('b2_chua') - .4, k('b2_chua') - .05), id: 'n2l' });
    a = vis(t, B(3) - .02, B(4) - .12, .25);   // nhịp 3
    if (a > .01) { T(ctx, 'Số bước VM của SQLite · mô phỏng', CX, 1030, { px: 34, w: 600, a: a * ramp(t, k('b3_dem') - .3, k('b3_dem') + .1), id: 'n3a' }); T(ctx, 'Thanh vẽ theo thang log', CX, 1085, { px: 32, w: 400, color: C.dim, a: a * ramp(t, k('b3_row2') - .2, k('b3_row2') + .1), id: 'n3b' }); }
    a = vis(t, B(4) - .02, B(5) - .12, .25);   // nhịp 4: đồng hồ minh hoạ
    if (a > .01) drawGauge(ctx, t, 'Chi phí cộng dồn: hình minh hoạ', lerp(.2, .98, ease.io(clamp((t - B(4) - .3) / 3.4))), a);
    a = vis(t, B(5) - .02, B(6) - .12, .25);   // nhịp 5
    if (a > .01) T(ctx, 'Quét toàn bộ bảng', CX, 1050, { px: 44, w: 700, a: a * ramp(t, k('b5_toan') - .2, k('b5_toan') + .15), id: 'n5' });
    a = vis(t, B(6) - .02, B(7) - .12, .25);   // nhịp 6
    if (a > .01) {
      const aN = a * ramp(t, k('b6_vai') - .5, k('b6_vai') - .15), u = ease.io(clamp((t - k('b6_vai') + .3) / .8));
      const nA = R[3].steps, nB = R[3].isteps + ' bước';
      const wA = measure(ctx, nA, { kind: 'mono', px: 44, w: 700 }), wArr = measure(ctx, '→', { kind: 'mono', px: 44, w: 700 }), wB = measure(ctx, nB, { kind: 'mono', px: 44, w: 700 }), gp = 24, tot = wA + gp + wArr + gp + wB, x0 = CX - tot / 2;
      mono(ctx, nA, x0, 1045, { px: 44, w: 700, align: 'l', a: aN, id: 'n6a' }); mono(ctx, '→', x0 + wA + gp, 1045, { px: 44, w: 700, align: 'l', a: aN, id: 'n6arr' }); mono(ctx, nB, x0 + wA + gp + wArr + gp, 1045, { px: 44, w: 700, align: 'l', a: aN * ramp(t, k('b6_vai') - .1, k('b6_vai') + .3), color: C.ok, id: 'n6b' });
      T(ctx, 'Kết quả hai cách giống nhau', CX, 1110, { px: 36, w: 600, a: a * ramp(t, k('b6_kq') - .2, k('b6_kq') + .15), id: 'n6c' });
    }
    a = vis(t, B(7) - .02, B(8) - .12, .25);   // nhịp 7
    if (a > .01) T(ctx, `N = ${R[0].n}: ${R[0].steps} bước · chấp nhận được`, CX, 1050, { px: 36, w: 600, a: a * ramp(t, B(7) + .2, B(7) + .6), id: 'n7' });
    a = vis(t, B(8) - .02, B(9) - .12, .25);   // nhịp 8: nhãn hai cột + số
    if (a > .01) {
      T(ctx, 'không index', 372, 1020, { px: 34, w: 600, a, id: 'c1' }); T(ctx, 'có index', 708, 1020, { px: 34, w: 600, a, id: 'c2' });
      T(ctx, `100.000 dòng: file ${ONS.kib[0]} → ${ONS.kib[1]} KiB`, CX, 1075, { px: 34, w: 600, a: a * ramp(t, k('b8_file') - .3, k('b8_file') + .1), id: 'n8a2' });
      T(ctx, '(một lần chạy, mô phỏng)', CX, 1125, { px: 32, w: 400, color: C.dim, a: a * ramp(t, k('b8_file') - .3, k('b8_file') + .1), id: 'n8b2' });
    }
    a = vis(t, B(9) - .02, B(10) - .12, .25);   // nhịp 9
    if (a > .01) {
      const aL = a * ramp(t, k('b9_scan') - .1, k('b9_scan') + .3), aR = a * ramp(t, tSearch9() + .1, tSearch9() + .5);
      mono(ctx, 'SCAN', 360, 1030, { px: 36, w: 700, a: aL, id: 'lab-scan' }); mono(ctx, 'SEARCH', 720, 1030, { px: 36, w: 700, a: aR, id: 'lab-search' });
      T(ctx, 'Ví dụ SQLite; engine khác có thể khác', CX, 1100, { px: 32, w: 600, a: a * ramp(t, k('b9_so') - .2, k('b9_so') + .2), id: 'n9' });
    }
    a = vis(t, B(11) - .02, 1e9, .25);       // nhịp 11 → hết: nhãn TTS
    if (a > .01) T(ctx, 'Giọng đọc tạo bằng TTS (AI)', CX, 1050, { px: 32, w: 600, color: C.dim, a, id: 'tts' });
  }

  // ───────── vạch quét + bộ theo dõi
  function overlayInstruments(ctx, t, cam) {
    for (const s of SC) {
      if (!s.line || t < s.t0 || t > s.t0 + s.dur + .05) continue;
      const rowsH = ROWS * WIN.pitch, y = WIN.y + 12 + rowsH * clamp((t - s.t0) / s.dur);
      const [, yy] = camMap(cam, CX, y);
      if (s.cols) { ctx.save(); ctx.beginPath(); ctx.rect(WIN.x, WIN.y, (s.cols[1] + 1) * WIN.pitch, WIN.h); ctx.clip(); scanLine(ctx, yy, 1); ctx.restore(); } else scanLine(ctx, yy, 1);
    }
    // bộ theo dõi: nhảy tới ô khớp (nhịp 6, ghim, giữ tới hết nhịp 7 rồi tắt, trở lại ở nhịp 10–hết)
    const a1 = ramp(t, tSearch + .55, tSearch + .75) * (1 - ramp(t, B(7) + .5, B(7) + .8));
    const a2 = ramp(t, tEnd + .5, tEnd + .8);
    const a3 = ramp(t, tSearch9() + .35, tSearch9() + .6) * (1 - ramp(t, B(10) - .2, B(10) + .1));
    const m = cam ? cam.z : 1;
    if (a1 > .01) { const [x, y] = camMap(cam, trkXY[0], trkXY[1]); const pop = 1 + (1 - ease.out(clamp((t - tSearch - .55) / .35))) * 1.6; crosshair(ctx, x, y, 30 * pop * Math.min(m, 1.5), a1); }
    if (a2 > .01) { const [x, y] = cellXY(TRK[0], TRK[1]); crosshair(ctx, x, y, 30, a2); }
    if (a3 > .01) { const [x, y] = cellXY(TRK9[0], TRK9[1]); crosshair(ctx, x, y, 30, a3); }
  }

  // ───────── phụ đề (đĩa tối cố định ở đáy, thanh trắng hai bên, ≤ 2 dòng × 30 ký tự, đáy ≤ y 1440)
  const subs = CUES.map(c => ({ t0: c.t0, t1: c.t1, text: c.text.replace(/ /g, ' '), burn: c.burn }));
  function drawSub(ctx, t) {
    const s = subs.find(s => s.burn && t >= s.t0 && t < s.t1); if (!s) return;
    const a = Math.min(1, (t - s.t0) / .12, (s.t1 - t) / .12), rows = s.text.split('\n');
    const wd = Math.max(...rows.map(r => measure(ctx, r, { px: 40, w: 600 }))) + 72, h = 36 + rows.length * 64, y0 = 1440 - h;
    ctx.save(); ctx.globalAlpha = a * .94; plate(ctx, CX - wd / 2, y0, wd, h, { r: 14, fill: '#06020F', stroke: '#6E6486', lw: 1.5 }); ctx.fillStyle = '#FFFFFF'; ctx.fillRect(CX - wd / 2 + 10, y0 + 12, 4, h - 24); ctx.fillRect(CX + wd / 2 - 14, y0 + 12, 4, h - 24); ctx.restore();
    rows.forEach((r, i) => T(ctx, r, CX, y0 + 18 + 32 + i * 64, { px: 40, w: 600, a, id: 'sub' + i, halo: false }));
  }

  // ───────── sự kiện âm thanh
  ev(k('b1_gd'), 'flag'); ev(k('b1_qt') + .1, 'alarm');
  rowT.forEach((x, i) => ev(x + .1, 'chip')); ev(k('b2_cid'), 'chip'); ev(k('b2_chua'), 'chip');
  for (let i = 0; i < 5; i++) ev(t4 + i * .72 + .1, 'chip'); ev(k('b4_chi'), 'alarm');
  ev(k('b5_ex'), 'chip'); ev(k('b5_scan'), 'lock'); ev(k('b5_toan'), 'chip');
  ev(tNuc, 'clack'); ev(tSearch + .55, 'lock'); for (let i = 0; i < 4; i++) ev(tSearch + .62 + i * .06, 'tick'); ev(k('b6_vai'), 'chip'); ev(k('b6_kq'), 'chip');
  ev(B(7) + .45, 'chip'); ev(B(7) + 1.5, 'chip'); ev(k('b7_chuyen'), 'chip');
  ev(k('b8_ghi'), 'chip'); ev(k('b8_file'), 'chip'); ev(k('b8_file') + 1.3, 'chip');
  ev(k('b9_so'), 'chip'); ev(k('b9_lower'), 'chip'); ev(k('b9_scan'), 'lock'); ev(k('b9_mot'), 'chip'); ev(tSearch9() - .1, 'clack'); ev(tSearch9() + .4, 'lock'); for (let i = 0; i < 3; i++) ev(tSearch9() + .45 + i * .06, 'tick');
  ev(k('b10_dung'), 'chip'); ev(k('b10_explain'), 'lock'); ev(B(11), 'chip'); ev(B(12) + .05, 'chip'); ev(DUR - 1.2, 'standby');
  ev(0, 'cues', { S1: [+(tSearch - .46).toFixed(3), +(tSearch - .01).toFixed(3)], S2: [+(B(9) - .35).toFixed(3), +(B(9) + .05).toFixed(3)] });
  ev(0, 'fan');

  // ───────── dựng khung
  function render(ctx, t) {
    BOXES.length = 0;
    ctx.save(); ctx.clearRect(0, 0, W, H);
    ambient(ctx, t, 1);
    const cam = camAt(t);
    // màn chắn (NUC): cửa sổ tối tức thì ~0,14 s ở hai chỗ đổi trạng thái
    const nuc = (x) => t >= x && t < x + .16 ? 1 : 0;
    const shut = Math.max(nuc(tNuc), nuc(tSearch9() - .1));
    const fn = cellFn(shut ? t - .2 : t);
    gridWindow(ctx, t, shut ? () => null : fn, cam);
    overlayInstruments(ctx, t, cam);
    winBox(ctx);
    ctx.restore();
    overlayFX(ctx, t);
    drawFlag(ctx, t); topHUD(ctx, t); bottomHUD(ctx, t); drawLegend(ctx, t);
    if (!Q.has('nosub')) drawSub(ctx, t);
  }
  return { dur: DUR, render, ev: EV.sort((a, b) => a.t - b.t), subs, boxes: BOXES };
}
