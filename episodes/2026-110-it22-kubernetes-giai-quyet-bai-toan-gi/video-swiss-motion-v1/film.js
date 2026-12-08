// IT-22 · Kubernetes giải quyết bài toán gì? — Swiss Motion Graphics, dọc 1080×1920, 24 fps.
// Bảy "trang" xếp dọc (mỗi trang 1920 px thế giới); máy quay chỉ hard pan / đẩy vào một modul / cuộn dọc dài.
// Mọi mốc lấy từ timeline.json (K = mốc theo từ, làm tròn về lưới 1/16 nốt = 0,125 s = 3 khung). Chữ đúng bảng "Chữ trên màn hình" ở storyboard.md.
import * as E from './engine/engine.js';
const { C, snap, lin, ease, clamp, lerp, text, rect, line, fit, measure, S16, CX, VW, VH, REG, resetReg, reg } = E;

const NX = [308, 540, 772], NW = 208, NH = 300, PW = 160, PH = 72;     // 3 thẻ node đối xứng quanh x=540; Pod 160×72
const GREYTXT = '#5E5B52';
const PAGE = 1920;

export async function build(TLJ) {
  const K = TLJ.K, DUR = TLJ.dur, CUES = TLJ.cues;
  const T = n => { if (!(n in K)) throw new Error('no anchor ' + n); return K[n]; };
  const ev = [];
  const at = (t, type, o = {}) => { if (t >= 0) ev.push({ t: +t.toFixed(3), type, ...o }); };
  const rise = (t, n = 1) => { for (let i = 0; i < n; i++) at(t + i * S16, 'clack', { v: i ? .7 : 1 }); };

  // ───────── mốc (tất cả bội của 0,125 s)
  const PANS = [[14.375, 15.125], [22.5, 23.25], [38.375, 39.125], [43.625, 44.375], [49.75, 50.5], [55.875, 56.625], [60.875, 61.875]];   // trang 0→1→…→6, rồi cuộn về 0
  const ZOOM = [[T('b3_dong') - S16 * 0 , 21.125], [21.125, 21.875], [21.875, 22.25]];
  const tPod = T('b4_pod'), tCut = T('b5_thieu'), tPend = T('b5_tao'), tMove = T('b6_phuhop'), tLand = tMove + .375, tFull = T('b6_khong'), tGone2 = 43.5;
  const tFlagIn = T('b2_kub'), tFlagOut = T('b8_kub');
  const tFinal = PANS[6][1];

  // ───────── máy quay
  const moves = [[PANS[0][0], PANS[0][1], 960, 960 + PAGE], [PANS[1][0], PANS[1][1], 960 + PAGE, 960 + 2 * PAGE], [PANS[2][0], PANS[2][1], 960 + 2 * PAGE, 960 + 3 * PAGE],
    [PANS[3][0], PANS[3][1], 960 + 3 * PAGE, 960 + 4 * PAGE], [PANS[4][0], PANS[4][1], 960 + 4 * PAGE, 960 + 5 * PAGE], [PANS[5][0], PANS[5][1], 960 + 5 * PAGE, 960 + 6 * PAGE], [PANS[6][0], PANS[6][1], 960 + 6 * PAGE, 960]];
  const SY = 860, WY = PAGE + SY;   // trục đẩy vào (màn hình y=860 của trang 1)
  const zooms = [[ZOOM[0][0], ZOOM[0][1], 1, 1.25, SY, WY], [ZOOM[1][0], ZOOM[1][1], 1.25, 1.25, SY, WY], [ZOOM[2][0], ZOOM[2][1], 1.25, 1, SY, WY]];
  const cam = new E.Cam(moves, zooms);
  PANS.forEach(([a, b], i) => at(a, 'slide', { d: +(b - a).toFixed(3), v: i === 6 ? 1 : .8 }));
  at(ZOOM[0][0], 'push', { d: .5 }); at(ZOOM[2][0], 'push', { d: .375, back: 1 });

  // ───────── hàm vẽ dùng chung
  const TXT = (ctx, id, str, cy, by, size, w, color, tin, o = {}) => {   // chữ trồi lên đúng mốc tin, đi lên ở tout
    const u = o.pre ? 1 : snap(ctx.__t, tin, o.dur || .25), v = o.tout != null ? snap(ctx.__t, o.tout, .125) : 0;
    text(ctx, str, cy, by, size, w, color, { u, v, id, on: o.on, k: o.k });
  };
  const wipeRect = (ctx, x, y, w, h, u, fill, o = {}) => { if (u <= 0) return; rect(ctx, x, y, w * u, h, { fill, id: o.id, parent: o.parent, deco: o.deco }); };

  // lưới modul 60 px mọc ra khi trang vào (xếp theo khoảng cách từ tâm)
  const gridLines = (ctx, tp) => {
    for (let k = 0; k <= 12; k++) {
      const u = tp < 0 ? 1 : lin(ctx.__t, tp + Math.abs(k - 6) / 24, .375); if (u <= 0) continue;
      line(ctx, 180 + 60 * k, 330, 180 + 60 * k, 330 + 960 * u, C.g3, 1);
    }
  };
  [PANS[0][1], PANS[1][1], PANS[2][1], PANS[3][1], PANS[4][1], PANS[5][1]].forEach(t => at(t, 'gridtick'));

  // ───────── cụm node + Pod (trạng thái chung của ba trang; mọi thứ theo t)
  const ghostDrift = t => { const t0 = T('b1_mat'); return -(lin(t, t0, 1.25) * 8 + lin(t, t0 + 1.375, 1.125) * 8); };   // ngoại lệ: trôi tuyến tính, dừng một nốt giữa chừng
  const ord = i => (i === 1 ? 0 : 1);   // từ tâm ra: cụm luôn đối xứng quanh x=540
  const knifeOf = (t, tk) => ({ kn: lin(t, tk, S16), k: snap(t, tk + S16, .25) });
  at(tCut, 'snick'); at(tCut + S16, 'fold'); at(tPend, 'thunk', { v: .8 }); at(tLand, 'thunk', { v: 1 }); at(tFull, 'tick');
  at(tFull + S16 * 2, 'thunk', { v: .5 }); at(tGone2, 'snick');

  function pod(ctx, id, parent, x, y, o = {}) {
    const k = o.k || 0, u = o.u ?? 1; if (u <= 0 || k >= 1) return;
    const h = PH * (1 - k), yy = y + PH * k / 2, dy = u < 1 ? (1 - u) * (PH + 10) : 0, lw = o.lw || 3;
    ctx.save();
    if (u < 1) { ctx.beginPath(); ctx.rect(x - 2, y - 2, PW + 4, PH + 4); ctx.clip(); ctx.translate(0, dy); }
    if (o.fill) { ctx.fillStyle = o.fill; ctx.fillRect(x, yy, PW, h); }
    if (o.stroke) { ctx.strokeStyle = o.stroke; ctx.lineWidth = lw; ctx.setLineDash(o.dash || []); ctx.strokeRect(x + lw / 2, yy + lw / 2, PW - lw, Math.max(0, h - lw)); }
    ctx.restore();
    const y0 = Math.max(y, yy + dy), y1 = Math.min(y + PH, yy + h + dy);
    if (y1 - y0 > 1) reg(ctx, id, 'shape', x, y0, x + PW, y1, { parent });
    if (o.label) text(ctx, 'Pod', x + PW / 2, y + PH / 2 + 11, 32, 700, o.labelColor || '#fff', { u: o.lu ?? 1, k, id: id + ':label', on: id });
    if (o.kn) { const hw = (PW + 12) * o.kn / 2; line(ctx, x + PW / 2 - hw, y + PH / 2, x + PW / 2 + hw, y + PH / 2, C.ink, 2); }
  }

  function cluster(ctx, t, y0, o = {}) {
    const lt = o.labelT ?? -1;   // thời điểm nhãn "node"
    for (let i = 0; i < 3; i++) {
      const x = NX[i] - NW / 2;
      rect(ctx, x, y0, NW, NH, { fill: C.white, stroke: C.g2, lw: 2, id: 'card:' + i });
      text(ctx, 'node', NX[i], y0 + 46, 32, 700, C.ink, { u: lt < 0 ? 1 : snap(t, lt + ord(i) * S16, .25), id: 'nodelabel:' + i, on: 'card:' + i });
      for (const s of [0, 1]) {   // ô trống (khe Pod)
        const sy = y0 + 84 + s * 100, occupied = (s === 0) || false;
        const hasPod = s === 0 && (i < 2 || t < tCut + .375 || t >= tLand);   // Pod hiện diện (kể cả bóng)
        if (!hasPod) rect(ctx, NX[i] - PW / 2, sy, PW, PH, { stroke: C.g1, lw: 2, id: `slot:${i}:${s}`, parent: 'card:' + i, deco: 1 });
      }
    }
    const lu = i => t >= tPod ? snap(t, tPod + ord(i) * S16, .25) : 0;
    const showL = o.allLabels ? i => 1 : lu;
    const sx = i => NX[i] - PW / 2, s1 = y0 + 84;
    // Pod 0, 1: mực, suốt phim
    for (const i of [0, 1]) pod(ctx, 'pod:' + i, 'card:' + i, sx(i), s1, { fill: C.ink, label: true, lu: showL(i) });
    // Pod 2: bóng (ngoại lệ) → nhát cắt → ô trống → Pod mới vào chỗ → mực
    if (t < tCut + .375) {
      const { kn, k } = knifeOf(t, tCut), dy = ghostDrift(t), x = sx(2), y = s1 + dy;
      pod(ctx, 'pod:2', 'card:2', x, y, { stroke: C.g2, dash: [12, 9], k: t >= tCut ? k : 0, lw: 3 });
      if (kn > 0 && kn < 1 && t < tCut + S16) line(ctx, x + PW / 2 - (PW + 12) * kn / 2, y + PH / 2, x + PW / 2 + (PW + 12) * kn / 2, y + PH / 2, C.ink, 2);
      // dấu cắt màu tín hiệu (hai nét chéo) — hiện cho tới nhát cắt
      if (t < tCut + S16) { const cx = x + PW / 2, cyy = y + PH / 2, r = 22; line(ctx, cx - r, cyy - r, cx + r, cyy + r, C.sig, 5); line(ctx, cx - r, cyy + r, cx + r, cyy - r, C.sig, 5); }
    } else if (t >= tLand) {
      pod(ctx, 'pod:2', 'card:2', sx(2), s1, { fill: t < tFull ? C.sig : C.ink, label: true, lu: 1 });
    }
    // Pod mới (đang chờ, rồi trượt vào node 3)
    if (o.pend && t >= tPend && t < tLand) {
      const y = lerp(y0 + 330, s1, snap(t, tMove, .375));
      pod(ctx, 'pod:new', 'card:2', sx(2), y, { fill: C.sig, label: true, lu: snap(t, tPend + S16, .25), u: snap(t, tPend, .25) });
    }
    // node đầy (gạch chéo ở khe 2) và Pod thứ hai chờ ở ngoài
    if (o.pend && t >= tFull) {
      for (let i = 0; i < 3; i++) {
        const u = snap(t, tFull + ord(i) * S16, .25); if (u <= 0) continue;
        const x = NX[i] - PW / 2, y = y0 + 184;
        ctx.save(); ctx.beginPath(); ctx.rect(x, y, PW, PH * u); ctx.clip();
        ctx.strokeStyle = C.g2; ctx.lineWidth = 1.5; for (let q = -PH; q < PW; q += 16) { ctx.beginPath(); ctx.moveTo(x + q, y + PH); ctx.lineTo(x + q + PH, y); ctx.stroke(); }
        ctx.restore(); rect(ctx, x, y, PW, PH, { stroke: C.g2, lw: 2, id: `full:${i}`, parent: 'card:' + i, deco: 1 });
      }
      if (t < tGone2 + .375) {
        const { kn, k } = t >= tGone2 ? knifeOf(t, tGone2) : { kn: 0, k: 0 };
        pod(ctx, 'pod:wait', null, NX[1] - PW / 2, y0 + 330, { stroke: C.sig, dash: [12, 9], lw: 4, u: snap(t, tFull + S16 * 4, .25), k, label: true, labelColor: C.sig, lu: snap(t, tFull + S16 * 5, .25), kn: kn > 0 && kn < 1 ? kn : 0 });
      }
    }
  }
  at(tFull + S16 * 4, 'thunk', { v: .6 });

  // ───────── trang 0 (nhịp 1–2 và cảnh cuối)
  const H1 = 'Ví dụ giả định', SUB = '3 máy · 3 bản sao · 1 bản biến mất', Q1 = 'Ai tạo bản thay thế?';
  const LIST = [['mã nguồn mở', T('b2_ma')], ['tự động triển khai', T('b2_tu')], ['mở rộng', T('b2_morong')], ['quản lý container', T('b2_quan')]];
  const tOut1 = T('b2_kub') - S16, tListOut = 59.875, tTTS = tFinal + .125;
  rise(T('b2_kub')); LIST.forEach(([, t]) => rise(t)); rise(T('b2_moi')); rise(T('b2_node'), 2); rise(tTTS); at(tOut1, 'swipe', { v: .5 });
  at(T('b1_kub'), 'rule');
  function page0(ctx, t) {
    gridLines(ctx, -1);
    cluster(ctx, t, 520, { labelT: T('b2_node') });
    const s1 = fit(H1, 84, 800, 700);
    TXT(ctx, 'h1', H1, CX, 420, s1, 800, C.ink, 0, { pre: 1, tout: tOut1 });
    // dòng phụ: chữ + dấu ✗ vẽ bằng nét (không có glyph)
    const m = measure(SUB, 36, 600), gap = 18, xw = 24, shift = (gap + xw) / 2, cx = CX - shift;
    TXT(ctx, 'sub', SUB, cx, 920, 36, 600, C.ink, 0, { pre: 1, tout: tOut1 });
    if (t < tOut1 + .125) { const v = snap(t, tOut1, .125), xl = cx + m.w / 2 + gap, yc = 920 - 13; ctx.save(); ctx.beginPath(); ctx.rect(xl - 4, 880, xw + 8, 60); ctx.clip(); ctx.translate(0, -v * 52); line(ctx, xl, yc - 12, xl + xw, yc + 12, C.sig, 4); line(ctx, xl, yc + 12, xl + xw, yc - 12, C.sig, 4); ctx.restore(); if (v < .6) reg(ctx, 'subx', 'shape', xl, yc - 12, xl + xw, yc + 12, { parent: 'sub' }); }
    const sq = fit(Q1, 72, 800, 700), mq = measure(Q1, sq, 800);
    TXT(ctx, 'q', Q1, CX, 1040, sq, 800, C.ink, 0, { pre: 1, tout: tOut1 });
    const ul = lin(t, T('b1_kub'), .5) * (1 - lin(t, tOut1, .125));
    if (ul > 0 && t < tOut1 + .125) { const x0 = CX - mq.w * ul / 2; line(ctx, x0, 1070, x0 + mq.w * ul, 1070, C.ink, 4); reg(ctx, 'q:ul', 'shape', x0, 1068, x0 + mq.w * ul, 1072, { deco: 1 }); }
    // nhịp 2
    TXT(ctx, 'kub', 'Kubernetes', CX, 440, fit('Kubernetes', 100, 800, 700), 800, C.ink, T('b2_kub'));
    LIST.forEach(([s, tt], i) => TXT(ctx, 'li' + i, s, CX, 924 + 58 * i, 40, 600, C.ink, tt, { tout: tListOut }));
    TXT(ctx, 'nodeeq', 'node = máy trong cụm', CX, 1196, 44, 800, C.ink, T('b2_moi'), { tout: tListOut });
    if (t >= tTTS - .01) TXT(ctx, 'tts', 'Giọng đọc tạo bằng TTS (AI)', CX, 1000, 32, 600, GREYTXT, tTTS);
  }

  // ───────── trang 1 (nhịp 3): desired state + YAML
  const D1 = 'desired state:', D3 = '3', DB = 'bản sao', Y1 = 'kind: Deployment', Y2 = '…', Y3 = 'replicas: 3', YC = 'trích 2 dòng từ tài liệu Kubernetes';
  const tDes = T('b3_des'), t3 = T('b3_3'), tCard = T('b3_trong'), tRep = T('b3_rep'), tHOut = T('b3_dong') - S16;
  rise(tDes); rise(t3, 2); rise(tCard + .375, 4); at(tRep, 'clack', { v: 1.2 }); at(tHOut, 'swipe', { v: .5 }); at(tCard, 'swipe', { v: .7 });
  function page1(ctx, t) {
    gridLines(ctx, PANS[0][1]);
    TXT(ctx, 'd1', D1, CX, 400, 48, 700, C.ink, tDes, { tout: tHOut - S16 });
    const m3 = measure(D3, 300, 800), mb = measure(DB, 72, 700), gap = 36, tot = m3.w + gap + mb.w, x0 = CX - tot / 2;
    TXT(ctx, 'd3', D3, x0 + m3.w / 2, 660, 300, 800, C.ink, t3, { tout: tHOut, dur: .5 });
    TXT(ctx, 'dbs', DB, x0 + m3.w + gap + mb.w / 2, 660, 72, 700, C.ink, t3 + S16, { tout: tHOut });
    // thẻ YAML (paper appears by wipe)
    const u = snap(t, tCard, .375), cy0 = 720, ch = 280;
    if (u > 0) {
      ctx.save(); ctx.beginPath(); ctx.rect(150, cy0 - 2, 780, (ch + 4) * u); ctx.clip();
      rect(ctx, 180, cy0, 720, ch, { fill: C.white, stroke: C.g1, lw: 2, id: 'yaml' }); ctx.restore();
    }
    const w1 = measure(Y1, 44, 600).w, x1 = CX - w1 / 2, tr = tCard + .375;
    const bu = lin(t, tRep, .25);
    if (bu > 0) rect(ctx, CX - 336 * bu, 898, 672 * bu, 78, { fill: C.ink, id: 'yaml:bar', parent: 'yaml' });
    TXT(ctx, 'y1', Y1, x1 + measure(Y1, 44, 600).w / 2, 810, 44, 600, C.ink, tr, { on: 'yaml' });
    TXT(ctx, 'y2', Y2, x1 + measure(Y2, 44, 600).w / 2, 880, 44, 600, C.g2, tr, { on: 'yaml' });
    TXT(ctx, 'y3', Y3, x1 + measure(Y3, 44, 600).w / 2, 950, 44, 600, t >= tRep + S16 ? '#fff' : C.ink, tr, { on: 'yaml' });
    TXT(ctx, 'yc', YC, CX, 1064, 30, 600, GREYTXT, tr);
  }

  // ───────── trang 2 (nhịp 4–5): Pod, Deployment, controller
  const tDep = T('b4_dep'), tGiu = T('b4_giu'), tCtrl = T('b5_ctrl'), tVong = T('b5_vong');
  const DEPL = 'Deployment → giữ số bản sao', R1 = 'hiện tại 2 ≠ mong muốn 3', R2 = 'như bộ điều nhiệt (docs)', R3 = '→ tạo Pod mới';
  rise(tPod, 1); rise(T('b4_don')); rise(tPod, 3); at(tDep, 'swipe', { v: .8 }); at(tGiu, 'rule'); rise(tCtrl); rise(tVong); rise(T('b5_hientai')); rise(T('b5_nhu')); rise(tPend);
  function page2(ctx, t) {
    gridLines(ctx, PANS[1][1]);
    cluster(ctx, t, 560, { labelT: -1, pend: true });
    TXT(ctx, 'pod', 'POD', CX, 440, 96, 800, C.ink, tPod, { tout: tCtrl - S16 });
    TXT(ctx, 'podeq', '= đơn vị triển khai nhỏ nhất', CX, 496, 40, 600, C.ink, T('b4_don'), { tout: tCtrl - S16 });
    // thanh Deployment + 3 nét nối
    const cu = lin(t, tGiu, .375);
    for (let i = 0; i < 3; i++) {
      if (cu <= 0) break;
      const yTop = 1000 - 140 * cu, yBot = 1000;
      const pend = i === 2 && t >= tPend && t < tLand;
      const top = pend ? Math.max(yTop, 962 + 0) : yTop;
      if (t >= tCut && i === 2 && !pend) { /* nối thẳng tới node */ }
      if (!(pend && top >= yBot)) line(ctx, NX[i], top, NX[i], yBot, C.g2, 3);
    }
    const bu = snap(t, tDep, .375);
    if (bu > 0) { rect(ctx, CX - 336 * bu, 1000, 672 * bu, 70, { fill: C.ink, id: 'depbar' }); }
    TXT(ctx, 'depl', DEPL, CX, 1046, 36, 600, '#fff', tDep + .25, { on: 'depbar' });
    // khung vòng lặp (nét đứt chạy tuyến tính)
    const fu = snap(t, tVong, .5);
    if (fu > 0) { ctx.save(); ctx.beginPath(); ctx.rect(170, 530, 740, 570 * fu); ctx.clip(); rect(ctx, 180, 536, 720, 558, { stroke: C.ink, lw: 3, dash: fu < 1 ? [] : [18, 12], off: -(t - tVong) * 90, id: 'loopframe', deco: 1 }); ctx.restore(); }
    TXT(ctx, 'ctrl', 'CONTROLLER:', CX, 440, 84, 800, C.ink, tCtrl);
    TXT(ctx, 'loop', 'vòng lặp', CX, 496, 44, 600, C.ink, tVong);
    TXT(ctx, 'r1', R1, CX, 1160, 44, 800, C.ink, T('b5_hientai'));
    TXT(ctx, 'r2', R2, CX, 1214, 32, 600, GREYTXT, T('b5_nhu'));
    TXT(ctx, 'r3', R3, CX, 1268, 44, 800, C.ink, tPend);
  }

  // ───────── trang 3 (nhịp 6): Scheduler
  const tSch = T('b6_sch'), tCho = T('b6_cho');
  rise(tSch); rise(T('b6_chon')); rise(tFull); rise(tCho); [0, 1, 2].forEach(i => at(T('b6_chon') + i * S16, 'tick'));
  function page3(ctx, t) {
    gridLines(ctx, PANS[2][1]);
    cluster(ctx, t, 560, { labelT: -1, pend: true });
    TXT(ctx, 'sch', 'SCHEDULER:', CX, 440, 84, 800, C.ink, tSch);
    TXT(ctx, 'schsub', 'chọn node cho Pod', CX, 496, 44, 600, C.ink, T('b6_chon'));
    // dải chọn quét 3 node rồi dừng ở node 3
    const ts = T('b6_chon');
    if (t >= ts && t < tLand) { const i = Math.min(2, Math.floor((t - ts) / S16 + 1e-6)); rect(ctx, NX[i] - NW / 2, 560, NW, NH, { stroke: C.ink, lw: 6, id: 'sel', deco: 1 }); }
    TXT(ctx, 'nofit', 'không có node phù hợp', CX, 1100, 44, 800, C.ink, tFull);
    TXT(ctx, 'wait', '→ Pod chờ', CX, 1156, 44, 800, C.ink, tCho);
  }

  // ───────── trang 4 (nhịp 7): Pod tạm thời, Service
  const tTam = T('b7_tam'), tSvc = T('b7_svc'), tTim = T('b7_tim');
  const SW = [T('b7_thay'), T('b7_du'), T('b7_doi')];   // lúc từng Pod bị thay
  rise(tTam); rise(tSvc, 2); at(tSvc, 'swipe', { v: .8 }); at(tTim, 'rule'); SW.forEach(t => { at(t, 'snick'); at(t + S16, 'fold'); at(t + .375, 'thunk', { v: .7 }); });
  function page4(ctx, t) {
    gridLines(ctx, PANS[3][1]);
    TXT(ctx, 'tam', 'POD: tạm thời', CX, 450, fit('POD: tạm thời', 80, 800, 700), 800, C.ink, tTam);
    const su = snap(t, tSvc, .375);
    if (su > 0) rect(ctx, CX - 336 * su, 640, 672 * su, 120, { fill: C.ink, id: 'svc' });
    TXT(ctx, 'svc1', 'SERVICE', CX, 696, 44, 800, '#fff', tSvc + .25, { on: 'svc' });
    TXT(ctx, 'svc2', '→ một điểm truy cập không đổi', CX, 740, 34, 600, '#fff', tSvc + .375, { on: 'svc' });
    const cu = lin(t, tTim, .375);
    if (cu > 0) for (let i = 0; i < 3; i++) line(ctx, NX[i], 760 + 140 * (1 - cu) * 0 , NX[i], 760 + 140 * cu, C.g2, 3);
    for (let i = 0; i < 3; i++) {
      const x = NX[i] - PW / 2, y = 900, ts = SW[i], tl = tTam + i * S16;
      const { kn, k } = knifeOf(t, ts);
      if (t < ts + .375) pod(ctx, 'sp:old:' + i, null, x, y, { fill: C.ink, label: true, lu: snap(t, tl, .25), k: t >= ts ? k : 0, kn: t >= ts && kn < 1 ? kn : 0 });
      if (t >= ts + .25) {
        const nxt = SW[i + 1] ?? PANS[4][0];
        pod(ctx, 'sp:new:' + i, null, x, y, { fill: t < (i < 2 ? SW[i + 1] : PANS[4][0]) ? C.sig : C.ink, label: true, lu: snap(t, ts + .375, .25), u: snap(t, ts + .25, .25) });
      }
    }
  }

  // ───────── trang 5 (nhịp 8): điều phối trên container runtime
  const tK8 = PANS[4][1], tDieu = T('b8_dieu'), tRun = T('b8_runtime');
  rise(tK8); rise(tDieu, 2); rise(tRun); at(tDieu, 'swipe', { v: .7 }); [0, 1].forEach(i => at(tRun + i * S16, 'thunk', { v: .5 }));
  function page5(ctx, t) {
    gridLines(ctx, PANS[4][1]);
    TXT(ctx, 'k8', 'Kubernetes', CX, 440, fit('Kubernetes', 96, 800, 700), 800, C.ink, tK8);
    TXT(ctx, 'dp', 'điều phối container', CX, 496, 44, 600, C.ink, tDieu);
    const ou = snap(t, tDieu, .375);
    if (ou > 0) { rect(ctx, CX - 336 * ou, 560, 672 * ou, 24, { fill: C.ink, id: 'orch' }); if (ou > .98) for (let i = 0; i < 3; i++) line(ctx, NX[i], 584, NX[i], 620, C.ink, 3); }
    cluster(ctx, t, 620, { labelT: -1, allLabels: 1 });
    for (let i = 0; i < 3; i++) { const u = snap(t, tRun + ord(i) * S16, .375); if (u > 0) rect(ctx, NX[i] - NW * u / 2, 940, NW * u, 60, { fill: C.g1, id: 'rt:' + i }); }
    TXT(ctx, 'rtlabel', 'cần container runtime ở mỗi node', CX, 1084, 38, 800, C.ink, tRun);
  }

  // ───────── trang 6 (nhịp 9): mong muốn / thực tế
  const tKhai = T('b9_khai'), tMong = T('b9_mong'), tKub = T('b9_kub'), tKeo = T('b9_keo');
  rise(tKhai); rise(tKeo); at(tMong, 'swipe', { v: .8 }); at(tKub, 'swipe', { v: .8 }); at(PANS[6][0], 'thunk', { v: 1 });
  function page6(ctx, t) {
    gridLines(ctx, PANS[5][1]);
    TXT(ctx, 'kb', 'KHAI BÁO mong muốn', CX, 440, fit('KHAI BÁO mong muốn', 64, 800, 700), 800, C.ink, tKhai);
    TXT(ctx, 'ke', '→ kéo thực tế về GẦN đó', CX, 522, fit('→ kéo thực tế về GẦN đó', 52, 700, 700), 700, C.ink, tKeo);
    const u1 = snap(t, tMong, .375); if (u1 > 0) rect(ctx, CX - 336 * u1, 660, 672 * u1, 80, { fill: C.ink, id: 'b1' });
    TXT(ctx, 'l1', 'mong muốn', CX, 712, 36, 700, '#fff', tMong + .25, { on: 'b1' });
    const wd = lerp(420, 648, lin(t, tKeo, PANS[6][0] - tKeo)), u2 = snap(t, tKub, .375);
    if (u2 > 0) { ctx.save(); ctx.beginPath(); ctx.rect(CX - wd * u2 / 2 - 1, 770, wd * u2 + 2, 100); ctx.clip(); rect(ctx, CX - wd / 2, 780, wd, 80, { fill: t < PANS[6][0] ? C.sig : C.ink, id: 'b2' }); ctx.restore(); }
    TXT(ctx, 'l2', 'thực tế', CX, 832, 36, 700, '#fff', tKub + .25, { on: 'b2' });
    if (u1 > .9) { line(ctx, 204, 744, 204, 884, C.g2, 1); line(ctx, 876, 744, 876, 884, C.g2, 1); }
  }

  const PAGES = [page0, page1, page2, page3, page4, page5, page6];

  // ───────── phụ đề (dải đáy: giấy phẳng, vạch 1 px; Archivo 500 40 px, căn giữa từng dòng, ≤ 2 dòng × 30 ký tự)
  const subs = CUES.filter(c => c.burn).map(c => ({ t0: c.t0, t1: c.t1, rows: c.text.replace(/\u00a0/g, ' ').split('\n') }));
  function drawSubs(ctx, t) {
    const s = subs.find(s => t >= s.t0 && t < s.t1); if (!s) return;
    const u = s.t0 < 1e-6 ? 1 : snap(t, s.t0, .25), v = snap(t, s.t1 - .125, .125), n = s.rows.length;
    const fr = u * (1 - v);
    s.rows.forEach((r, i) => {
      const by = n === 1 ? 1398 : 1366 + 58 * i;
      const m = measure(r, 40, 500), x = CX - (m.r - m.l) / 2, cw = (m.w + 24) * fr;
      if (cw < 1) return;
      ctx.save(); ctx.beginPath(); ctx.rect(CX - cw / 2, 1330, cw, 110); ctx.clip();   // mở từ tâm ra hai bên: tâm nét mực không lệch khi đang vào/ra
      ctx.font = `500 40px ${E.FONT}`; ctx.letterSpacing = '0.02px'; ctx.fillStyle = C.ink; ctx.textAlign = 'left'; ctx.fillText(r, x, by);
      ctx.restore();
      reg(ctx, 'sub:' + i, 'sub', Math.max(x - m.l, CX - cw / 2), by - m.a, Math.min(x + m.r, CX + cw / 2), Math.min(by + m.d, 1440), { str: r, size: 40 });
    });
  }

  const flagS = 'Ví dụ giả định';
  function drawBands(ctx, t) {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = C.paper; ctx.fillRect(0, 0, VW, 306); ctx.fillRect(0, 1318, VW, VH - 1318);
    line(ctx, 180, 1318.5, 900, 1318.5, C.g1, 1);
    // cờ "ví dụ giả định": suốt phần ví dụ ba bản sao (nhịp 2–7); nhịp 1 là tiêu đề lớn
    const fu = snap(t, tFlagIn, .25), fk = snap(t, tFlagOut, .25);
    if (t >= tFlagIn && fk < 1) {
      text(ctx, flagS, CX, 288, 32, 700, C.ink, { u: fu, k: fk, id: 'flag' });
      const w = 720 * (1 - fk) * snap(t, tFlagIn + .125, .375); if (w > 1) { line(ctx, CX - w / 2, 300, CX + w / 2, 300, C.g2, 2); reg(ctx, 'flag:rule', 'shape', CX - w / 2, 299, CX + w / 2, 301, { deco: 1 }); }
    }
    drawSubs(ctx, t);
  }
  at(tFlagIn, 'clack'); at(tFlagOut, 'snick');

  function render(ctx, t) {
    resetReg(); ctx.__t = t;
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = C.paper; ctx.fillRect(0, 0, VW, VH);
    const cm = cam.at(t);
    PAGES.forEach((fn, p) => {
      const top = cm.sy + (p * PAGE - cm.wy) * cm.s, bot = top + PAGE * cm.s; if (bot < -50 || top > VH + 50) return;
      ctx.save(); E.apply(ctx, cm); ctx.translate(0, p * PAGE); ctx.__t = t; fn(ctx, t); ctx.restore();
    });
    drawBands(ctx, t);
  }
  const labelsOf = t => REG.slice();
  ev.sort((a, b) => a.t - b.t);
  return { dur: DUR, render, ev, subs, cam, labelsOf, K, PANS, ZOOM, tFinal };
}
