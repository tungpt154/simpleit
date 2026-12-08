// IT-22 · Kubernetes giải quyết bài toán gì? — Spreadsheet Film, dọc 1080×1920, 24 fps.
// Cả phim là MỘT bảng tính: ô là điểm ảnh, thanh công thức "nói" lời, máy quay là cuộn/zoom của bảng. Bảy "trang" 11 hàng xếp dọc trong cùng một sheet.
// Mọi mốc lấy từ timeline.json (K = mốc theo từ, lưới 1/16 nốt = 0,125 s). Chữ đúng bảng "Chữ trên màn hình" ở storyboard.md.
import * as E from './engine/engine.js';
const { C, snap, lin, ease, clamp, lerp, text, rect, line, fit, measure, S16, CX, VW, VH, REG, resetReg, reg, setClip } = E;

const COLX = c => 240 + 200 * c;                 // 3 cột = 3 node, mỗi cột 200 px, vùng ô x 240–840 (tâm 540)
const COLC = [340, 540, 740];
const ROWH = 80, PAGE = 880;                     // 11 hàng / trang
const Y0 = 460, Y1 = 1300;                       // vùng cuộn (dưới hàng đóng băng y 400–460)
const rowY = (p, r) => p * PAGE + r * ROWH;
const ZY = 700;                                  // tâm zoom (màn hình)
const MAXW = 540;                                // bề rộng chữ tối đa trong ô gộp
const TXT_GREY = C.grey;

export async function build(TLJ) {
  const K = TLJ.K, DUR = TLJ.dur, CUES = TLJ.cues;
  const T = n => { if (!(n in K)) throw new Error('no anchor ' + n); return K[n]; };
  const ev = [];
  const at = (t, type, o = {}) => { if (t >= 0 && t < DUR) ev.push({ t: +t.toFixed(3), type, ...o }); };

  // ───────── mốc
  const PANS = [[14.375, 15.125, 'glide'], [22.5, 22.875, 'whip'], [38.375, 39.125, 'glide'], [43.625, 44.0, 'whip'], [49.75, 50.5, 'glide'], [55.875, 56.25, 'whip'], [60.875, 61.875, 'long']];
  const tFinal = PANS[6][1];
  const tPod = T('b4_pod'), tCut = T('b5_thieu'), tPend = T('b5_tao'), tMove = T('b6_phuhop'), tLand = tMove + 2 * S16, tFull = T('b6_khong'), tWaitIn = tFull + 4 * S16, tGone2 = 43.5;
  const tFlagOut = T('b8_kub'), tHookOut = T('b2_kub') - S16, tListOut = 59.875, tGiu = T('b4_giu'), tDep = T('b4_dep');
  const SW = [T('b7_thay'), T('b7_du'), T('b7_doi')];                // Pod bị thay (nhịp 7)
  const tTim = T('b7_tim'), tRun = T('b8_runtime'), tDieu = T('b8_dieu'), tVong = T('b5_vong'), tRep = T('b3_rep'), tCardIn = T('b3_trong');
  const tMong = T('b9_mong'), tKub9 = T('b9_kub'), tKeo = T('b9_keo');

  // ───────── máy quay: cuộn bảng theo trang; trang 0 có một cú đẩy nhẹ (zoom 1,04) rồi lùi lại
  const camAt = t => {
    let wy = 0;
    PANS.forEach(([a, b], i) => { const from = i === 6 ? 6 * PAGE : i * PAGE, to = i === 6 ? 0 : (i + 1) * PAGE; if (t >= b) wy = to; else if (t > a && t < b) wy = lerp(from, to, ease((t - a) / (b - a))); });
    const s = 1 + .04 * (snap(t, .5, 5.5) * (1 - snap(t, T('b1_kub'), .75)));
    return { wy, s };
  };
  PANS.forEach(([a, b, k], i) => at(a, 'slide', { d: +(b - a).toFixed(3), v: k === 'whip' ? 1 : k === 'long' ? 1.1 : .8 }));
  at(.5, 'push', { d: 5.5 }); at(T('b1_kub'), 'push', { d: .75, back: 1 });

  // ───────── bảng chữ gõ qua thanh công thức (một thanh duy nhất ⇒ xếp hàng theo thời gian, ngắt khi tới mốc kế)
  const COUNT = '3 máy · 3 bản sao · 1 bản biến mất', QUES = 'Ai tạo bản thay thế?', FLAG = 'Ví dụ giả định';
  const Y1T = 'kind: Deployment', Y2T = '…', Y3T = 'replicas: 3';
  // it: {id,p,r,rs,c0,c1,t,d,text,size,w,color,bg?,rich?,multi?,pre?,clear?}   (r = hàng đầu, rs = số hàng; c0..c1 = cột)
  const ITEMS = [
    { id: 'hook1', p: 0, r: 1, rs: 1, text: COUNT, size: 32, w: 600, pre: 1, clear: tHookOut, cross: 1 },
    { id: 'hook2', p: 0, r: 6, rs: 1, text: QUES, size: 64, w: 800, pre: 1, clear: tHookOut },
    { id: 'kub', p: 0, r: 1, rs: 1, text: 'Kubernetes', size: 72, w: 800, t: T('b2_kub'), d: .42 },
    { id: 'li0', p: 0, r: 6, rs: 1, text: 'mã nguồn mở', size: 44, w: 600, t: T('b2_ma'), d: .55, clear: tListOut },
    { id: 'li1', p: 0, r: 7, rs: 1, text: 'tự động triển khai', size: 44, w: 600, t: T('b2_tu'), d: .72, clear: tListOut },
    { id: 'li2', p: 0, r: 8, rs: 1, text: 'mở rộng', size: 44, w: 600, t: T('b2_morong'), d: .4, clear: tListOut },
    { id: 'li3', p: 0, r: 9, rs: 1, text: 'quản lý container', size: 44, w: 600, t: T('b2_quan'), d: .7, clear: tListOut },
    { id: 'nodeeq', p: 0, r: 10, rs: 1, text: 'node = máy trong cụm', size: 44, w: 800, t: T('b2_moi'), d: .8, clear: tListOut },
    { id: 'nodes0', p: 0, r: 2, rs: 1, text: 'node', size: 32, w: 700, t: T('b2_node'), d: .3, multi: 1, bg: C.shell3 },
    // trang 1
    { id: 'des', p: 1, r: 1, rs: 1, text: 'desired state:', size: 56, w: 800, t: T('b3_des'), d: .6 },
    { id: 'three', p: 1, r: 2, rs: 3, text: '3 bản sao', size: 72, w: 700, t: T('b3_3'), d: .45, rich: 1 },
    { id: 'y1', p: 1, r: 6, rs: 1, text: Y1T, size: 44, w: 600, t: tCardIn, d: .64 },
    { id: 'y2', p: 1, r: 7, rs: 1, text: Y2T, size: 44, w: 600, t: tCardIn + .64 + .0, d: .25, color: C.mid },
    { id: 'y3', p: 1, r: 8, rs: 1, text: Y3T, size: 44, w: 600, t: tCardIn + .89, d: .55 },
    { id: 'yc', p: 1, r: 9, rs: 1, text: 'trích 2 dòng từ tài liệu Kubernetes', size: 32, w: 600, t: 21.0, d: 1.2, color: TXT_GREY },
    // trang 2
    { id: 'pod', p: 2, r: 1, rs: 1, text: 'POD', size: 80, w: 800, t: tPod, d: .3, clear: T('b5_ctrl') - S16 },
    { id: 'podeq', p: 2, r: 2, rs: 1, text: '= đơn vị triển khai nhỏ nhất', size: 44, w: 600, t: tPod + .3, d: 1.0, clear: T('b5_ctrl') - S16 },
    { id: 'dep', p: 2, r: 7, rs: 1, text: 'Deployment → giữ số bản sao', size: 36, w: 600, t: tDep, d: .9, color: '#fff' },
    { id: 'ctrl', p: 2, r: 1, rs: 1, text: 'CONTROLLER:', size: 72, w: 800, t: T('b5_ctrl'), d: .55 },
    { id: 'loop', p: 2, r: 2, rs: 1, text: 'vòng lặp', size: 48, w: 600, t: tVong, d: .4 },
    { id: 'r1', p: 2, r: 8, rs: 1, text: 'hiện tại 2 ≠ mong muốn 3', size: 44, w: 800, t: T('b5_hientai'), d: 1.0 },
    { id: 'r2', p: 2, r: 9, rs: 1, text: 'như bộ điều nhiệt (docs)', size: 36, w: 600, t: T('b5_nhu'), d: .9, color: TXT_GREY },
    { id: 'r3', p: 2, r: 10, rs: 1, text: '→ tạo Pod mới', size: 44, w: 800, t: tPend, d: .6 },
    // trang 3
    { id: 'sch', p: 3, r: 1, rs: 1, text: 'SCHEDULER:', size: 72, w: 800, t: T('b6_sch'), d: .5 },
    { id: 'schsub', p: 3, r: 2, rs: 1, text: 'chọn node cho Pod', size: 48, w: 600, t: T('b6_chon'), d: .7 },
    { id: 'nofit', p: 3, r: 8, rs: 1, text: 'không có node phù hợp', size: 44, w: 800, t: tFull, d: .9 },
    { id: 'wait', p: 3, r: 9, rs: 1, text: '→ Pod chờ', size: 44, w: 800, t: T('b6_cho'), d: .45 },
    // trang 4
    { id: 'tam', p: 4, r: 1, rs: 1, text: 'POD: tạm thời', size: 72, w: 800, t: T('b7_tam'), d: .6 },
    { id: 'svc1', p: 4, r: 3, rs: 1, text: 'SERVICE', size: 44, w: 800, t: T('b7_svc'), d: .35, color: '#fff' },
    { id: 'svc2', p: 4, r: 4, rs: 1, text: '→ một điểm truy cập không đổi', size: 34, w: 600, t: T('b7_svc') + .375, d: 1.1, color: '#fff' },
    // trang 5
    { id: 'k8', p: 5, r: 1, rs: 1, text: 'Kubernetes', size: 72, w: 800, t: PANS[4][1], d: .5 },
    { id: 'dp', p: 5, r: 2, rs: 1, text: 'điều phối container', size: 48, w: 600, t: tDieu, d: .7 },
    { id: 'rtl', p: 5, r: 8, rs: 1, text: 'cần container runtime ở mỗi node', size: 40, w: 800, t: tRun, d: 1.1 },
    // trang 6
    { id: 'kb', p: 6, r: 1, rs: 1, text: 'KHAI BÁO mong muốn', size: 64, w: 800, t: T('b9_khai'), d: .6 },
    { id: 'mm', p: 6, r: 4, rs: 1, text: 'mong muốn', size: 36, w: 700, t: tMong, d: .35, color: '#fff' },
    { id: 'tt', p: 6, r: 5, rs: 1, text: 'thực tế', size: 36, w: 700, t: tKub9, d: .3 },
    { id: 'ke', p: 6, r: 2, rs: 1, text: '→ kéo thực tế về GẦN đó', size: 56, w: 700, t: tKeo, d: .9 },
    // cảnh cuối
    { id: 'tts', p: 0, r: 6, rs: 1, text: 'Giọng đọc tạo bằng TTS (AI)', size: 36, w: 600, t: tFinal + .025, d: .8, color: TXT_GREY },
  ];
  for (const it of ITEMS) {
    it.c0 = 0; it.c1 = 2; it.size = fit(it.text, it.size, it.w, MAXW - (it.cross ? 50 : 0));
    if (it.pre) { it.tEnter = -1; it.t = -1; it.d = 0; }
    else { it.tEnter = +(it.t + it.d).toFixed(4); }
    it.tc = it.clear == null ? 1e9 : it.clear;
  }
  const FLAGIT = { id: 'flag', text: FLAG, tc: tFlagOut };
  // kiểm: các lần gõ không chồng nhau, không gõ khi máy quay chạy
  const typed = ITEMS.filter(i => !i.pre).sort((a, b) => a.t - b.t);
  for (let i = 0; i < typed.length; i++) {
    const a = typed[i], n = typed[i + 1];
    if (n && a.tEnter > n.t + 1e-6) throw new Error(`gõ chồng: ${a.id} (${a.t}→${a.tEnter}) và ${n.id} (${n.t})`);
    for (const [p0, p1] of PANS) if (a.t < p1 && a.tEnter > p0) throw new Error(`gõ khi máy quay chạy: ${a.id}`);
    const cps = a.text.length / a.d; if (cps > 38 || (a.text.length > 3 && cps < 8)) throw new Error(`tốc độ gõ ${a.id}: ${cps.toFixed(1)} ký tự/s`);
    for (let k = 0; k < a.text.length; k++) at(a.t + (k + .5) * a.d / a.text.length, 'key');
    at(a.tEnter, 'enter', { v: a.rs > 1 || a.size >= 60 ? 1 : .8 });
  }
  const ringE = [{ t: 0, it: ITEMS.find(i => i.id === 'hook2'), bar: QUES }];
  for (const a of typed) { ringE.push({ t: a.t, it: a, type: 1 }); at(a.t, 'hop'); }
  ringE.sort((a, b) => a.t - b.t);
  at(tHookOut, 'del'); at(tFlagOut, 'del'); at(tListOut, 'del'); at(T('b5_ctrl') - S16, 'del');

  // ───────── hình vẽ cơ bản trong hệ toạ độ thế giới (đã qua phép biến đổi máy quay)
  const gridLines = (ctx, p) => {
    for (let r = 0; r <= 11; r++) line(ctx, 240, rowY(p, r), 840, rowY(p, r), C.grid, 1);
    for (let c = 0; c <= 3; c++) line(ctx, COLX(c), rowY(p, 0), COLX(c), rowY(p, 11), C.grid, 1);
  };
  const cell = (ctx, p, r, c0, c1, fill, o = {}) => {                 // ô (hoặc dải ô) tô màu; u = tiến độ tô theo chiều ngang từ tâm ra (0..1)
    const x0 = COLX(c0) + (o.padx || 0), x1 = COLX(c1 + 1) - (o.padx || 0), y = rowY(p, r) + (o.pad || 0), h = (o.rs || 1) * ROWH - 2 * (o.pad || 0), u = o.u ?? 1; if (u <= 0) return;
    const w = (x1 - x0) * u, x = (x0 + x1) / 2 - w / 2;
    ctx.save(); ctx.fillStyle = fill; ctx.fillRect(x, y, w, h);
    if (!o.noline) { ctx.strokeStyle = 'rgba(6,4,18,.42)'; ctx.lineWidth = 1; ctx.strokeRect(x + .5, y + .5, w - 1, h - 1); }
    ctx.restore();
  };
  const hatch = (ctx, x, y, w, h, color, u) => {
    ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h * u); ctx.clip(); ctx.strokeStyle = color; ctx.lineWidth = 1.5;
    for (let q = -h; q < w; q += 14) { ctx.beginPath(); ctx.moveTo(x + q, y + h); ctx.lineTo(x + q + h, y); ctx.stroke(); } ctx.restore();
  };
  const cross = (ctx, cx, cy, r, color, lw, u = 1) => { line(ctx, cx - r, cy - r, cx - r + 2 * r * u, cy - r + 2 * r * u, color, lw); if (u >= 1) line(ctx, cx - r, cy + r, cx + r, cy - r, color, lw); };
  const ord = i => (i === 1 ? 0 : 1);
  const baseY = (m, cy) => cy + (m.a - m.d) / 2;       // đường cơ sở để mực căn giữa theo chiều dọc

  const labelPod = (ctx, p, r, c, fg, u, id) => { if (u <= 0) return; const m = measure('Pod', 32, 700); text(ctx, 'Pod', COLC[c], baseY(m, rowY(p, r) + ROWH / 2), 32, 700, fg, { id, on: id + ':c' }); };
  const podCell = (ctx, p, r, c, kind, lu, id) => {                      // kind: indigo | lime | ghost | dashed
    const x = COLX(c), y = rowY(p, r);
    if (kind === 'indigo') cell(ctx, p, r, c, c, C.indigo, { pad: 3, padx: 3 }), labelPod(ctx, p, r, c, '#fff', lu, id);
    else if (kind === 'lime') cell(ctx, p, r, c, c, C.lime, { pad: 3, padx: 3 }), labelPod(ctx, p, r, c, C.limeInk, lu, id);
    reg(ctx, id + ':c', 'shape', x, y, x + 200, y + ROWH, { deco: 1 });
  };
  const slotMark = (ctx, p, r, c) => rect(ctx, COLX(c) + 3, rowY(p, r) + 3, 194, ROWH - 6, { stroke: C.grid, lw: 2, dash: [8, 6] });

  // trạng thái Pod 3 (cột C) theo thời gian
  const podC = t => t < tCut ? 'ghost' : t < tPend ? 'none' : t < tLand ? 'pend' : t < tFull ? 'lime' : 'indigo';
  const labelU = (t, i) => t >= tPod ? snap(t, tPod + ord(i) * S16, .25) : 0;

  // cụm node + Pod của trang p; R = {node, s1, s2?, pend?}
  function cluster(ctx, t, p, R, o = {}) {
    gridLines(ctx, p);
    // hàng node: ô trống rồi nhãn "node" (multi item vẽ chữ); nền xám nhạt khi đã điền
    const nu = o.nodeAlways ? 1 : 0;
    for (let i = 0; i < 3; i++) {
      const u = o.nodeAlways ? 1 : (t >= T('b2_node') ? snap(t, T('b2_node') + ord(i) * S16, .25) : 0);
      if (u > 0) cell(ctx, p, R.node, i, i, C.shell3, {});
      if (o.nodeAlways && p !== 0) { const m = measure('node', 32, 700); text(ctx, 'node', COLC[i], baseY(m, rowY(p, R.node) + ROWH / 2), 32, 700, C.ink, { id: `node:${p}:${i}` }); }
    }
    const showL = i => o.labelsAlways ? 1 : labelU(t, i);
    for (const i of [0, 1]) podCell(ctx, p, R.s1, i, 'indigo', showL(i), `pod:${p}:${i}`);
    const s = podC(t);
    if (s === 'ghost') {
      const x = COLX(2), y = rowY(p, R.s1), fired = t >= T('b1_mat') ? snap(t, T('b1_mat'), .25) : 0;
      if (fired > 0) { ctx.save(); ctx.globalAlpha = fired; cell(ctx, p, R.s1, 2, 2, C.redPale, { noline: 1, pad: 3, padx: 3 }); ctx.restore(); }
      rect(ctx, x + 3, y + 3, 194, ROWH - 6, { stroke: C.red, lw: 3, dash: [10, 7] });
      cross(ctx, x + 100, y + ROWH / 2, 15, C.red, 4);
      reg(ctx, `ghost:${p}`, 'shape', x, y, x + 200, y + ROWH, { deco: 1 });
    } else if (s === 'none' || (s === 'pend' && o.pend)) {
      slotMark(ctx, p, R.s1, 2);
    }
    if (s === 'lime' || s === 'indigo') podCell(ctx, p, R.s1, 2, s, showL(2) || (o.labelsAlways ? 1 : 1), `pod:${p}:2`);
    if (s === 'pend' && !o.pend) slotMark(ctx, p, R.s1, 2);
    if (o.pend) {
      // Pod mới: chờ ở hàng pend, rồi nhảy từng ô lên chỗ trống (ô di chuyển trên lưới)
      if (t >= tPend && t < tLand) {
        const hop = t < tMove ? 0 : t < tMove + S16 ? 1 : 2, r = R.pend - Math.min(hop, R.pend - R.s1);
        podCell(ctx, p, r, 2, 'lime', 1, `pod:${p}:new`);
      }
      if (o.full && t >= tFull) {
        for (let i = 0; i < 3; i++) {
          const u = snap(t, tFull + ord(i) * S16, .25); if (u <= 0) continue;
          hatch(ctx, COLX(i) + 4, rowY(p, R.s2) + 4, 192, ROWH - 8, C.mid, u);
          rect(ctx, COLX(i) + 4, rowY(p, R.s2) + 4, 192, ROWH - 8, { stroke: C.mid, lw: 2 });
        }
        if (t >= tWaitIn && t < tGone2) {
          const u = snap(t, tWaitIn, .25);
          ctx.save(); ctx.globalAlpha = u; rect(ctx, COLX(1) + 4, rowY(p, R.pend) + 4, 192, ROWH - 8, { stroke: C.ink, lw: 3, dash: [10, 7] }); ctx.restore();
          if (u > .5) labelPod(ctx, p, R.pend, 1, C.ink, 1, `pod:${p}:wait`);
          reg(ctx, `pod:${p}:wait:c`, 'shape', COLX(1), rowY(p, R.pend), COLX(1) + 200, rowY(p, R.pend) + ROWH, { deco: 1 });
        }
      }
    }
  }
  at(tPod, 'paint'); at(tCut, 'del'); at(tPend, 'thunk', { v: .8 }); at(tMove, 'hop'); at(tMove + S16, 'hop'); at(tLand, 'thunk', { v: 1 });
  at(tFull, 'paint'); at(tWaitIn, 'thunk', { v: .5 }); at(tGone2, 'del'); at(T('b1_mat'), 'paint'); at(T('b2_node'), 'paint');
  SW.forEach(t => { at(t, 'del'); at(t + .25, 'thunk', { v: .7 }); });
  [tDep, T('b7_svc'), tDieu, tMong, tKub9].forEach(t => at(t, 'paint'));
  at(tRep, 'paint'); at(tRun, 'paint'); at(tGiu, 'tick'); at(tTim, 'tick'); at(tVong, 'tick'); at(T('b6_chon'), 'tick'); at(T('b6_chon') + S16, 'tick'); at(T('b6_chon') + 2 * S16, 'tick');
  at(tFull, 'tick');

  // ───────── vẽ chữ trong ô (mục ITEMS): hiện từ lúc Enter; mọi chữ căn tâm nét mực theo cột/ô gộp
  const drawItem = (ctx, t, it) => {
    if (t < it.tEnter || t >= it.tc) return;
    const x0 = COLX(it.c0), x1 = COLX(it.c1 + 1), cx = (x0 + x1) / 2, cy = rowY(it.p, it.r) + it.rs * ROWH / 2, col = it.color || C.ink;
    if (it.multi) { for (let i = 0; i < 3; i++) { const u = snap(t, it.tEnter + ord(i) * S16, .125); if (u > 0) { const m = measure(it.text, it.size, it.w); text(ctx, it.text, COLC[i], baseY(m, cy), it.size, it.w, col, { id: `${it.id}:${i}` }); } } return; }
    if (it.rich) {                                              // "3" khổng lồ + "bản sao": một cụm, căn giữa như một khối
      const m3 = measure('3', 240, 800), mb = measure('bản sao', 72, 700), gap = 30, tot = m3.w + gap + mb.w, xl = cx - tot / 2;
      text(ctx, '3', xl + m3.w / 2, baseY(m3, cy), 240, 800, col, { id: it.id + ':3', grp: it.id });
      text(ctx, 'bản sao', xl + m3.w + gap + mb.w / 2, baseY(m3, cy), 72, 700, col, { id: it.id + ':bs', grp: it.id });
      return;
    }
    const m = measure(it.text, it.size, it.w);
    if (it.cross) {                                             // dấu ✗ vẽ bằng nét, đứng sau chữ; cả cụm căn giữa
      const gap = 18, xw = 24, shift = (gap + xw) / 2, tx = cx - shift;
      text(ctx, it.text, tx, baseY(m, cy), it.size, it.w, col, { id: it.id, grp: it.id });
      const xl = tx + (m.r - m.l) / 2 + gap, yc = cy;
      line(ctx, xl, yc - 12, xl + xw, yc + 12, C.red, 4); line(ctx, xl, yc + 12, xl + xw, yc - 12, C.red, 4);
      reg(ctx, it.id + ':x', 'shape', xl, yc - 12, xl + xw, yc + 12, { parent: it.id, deco: 1 });
      return;
    }
    text(ctx, it.text, cx, baseY(m, cy), it.size, it.w, col, { id: it.id });
  };

  // ───────── các trang
  const gB = (ctx, p, r, rs, fill, u, o = {}) => cell(ctx, p, r, 0, 2, fill, { rs, u, noline: 1, ...o });   // dải gộp A:C
  function page0(ctx, t) {
    cluster(ctx, t, 0, { node: 2, s1: 3, s2: 4 });
  }
  function page1(ctx, t) {
    gridLines(ctx, 1);
    // thẻ YAML: khung dày quanh A7:C9, hiện từ giữa ra hai bên
    const u = snap(t, tCardIn, .375);
    if (u > 0) { const w = 600 * u; rect(ctx, 540 - w / 2, rowY(1, 6), w, 3 * ROWH, { stroke: C.ink, lw: 4 }); }
    if (t >= tRep) {                                             // quét định dạng có điều kiện: ô giữa trước, rồi hai bên
      for (let i = 0; i < 3; i++) { const uu = snap(t, tRep + ord(i) * S16 * .5, .1875); if (uu > 0) cell(ctx, 1, 8, i, i, C.amber, { u: uu, noline: 1, pad: 2 }); }
    }
  }
  const connectors = (ctx, t, p, yTop, yBot, tIn, hideC) => {
    const u = lin(t, tIn, .375); if (u <= 0) return;
    for (let i = 0; i < 3; i++) { if (i === 2 && hideC) continue; line(ctx, COLC[i], yBot - (yBot - yTop) * u, COLC[i], yBot, C.mid, 3); }
  };
  function page2(ctx, t) {
    cluster(ctx, t, 2, { node: 3, s1: 4, s2: 5, pend: 6 }, { pend: 1, nodeAlways: 1, labelsAlways: 0 });
    const hideC = t >= tCut && t < tLand + .25;
    connectors(ctx, t, 2, rowY(2, 5), rowY(2, 7), tGiu, hideC);
    const bu = snap(t, tDep, .375); if (bu > 0) gB(ctx, 2, 7, 1, C.ink, bu, { pad: 4 });
    // khung vòng lặp (tham chiếu xanh, kiến chạy) quanh cụm
    const fu = snap(t, tVong, .5);
    if (fu > 0) { ctx.save(); ctx.beginPath(); ctx.rect(240, rowY(2, 3), 600, 4 * ROWH * fu); ctx.clip(); rect(ctx, 244, rowY(2, 3) + 4, 592, 4 * ROWH - 8, { stroke: C.blue, lw: 4, dash: fu < 1 ? undefined : [16, 10], off: -(t - tVong) * 70 }); ctx.restore(); }
  }
  function page3(ctx, t) {
    cluster(ctx, t, 3, { node: 3, s1: 4, s2: 5, pend: 6 }, { pend: 1, nodeAlways: 1, full: 1 });
    // Scheduler xét lần lượt từng node (ô node sáng amber), rồi dừng ở node 3
    const ts = T('b6_chon');
    if (t >= ts && t < tLand + S16) { const i = Math.min(2, Math.floor((t - ts) / S16 + 1e-6)); cell(ctx, 3, 3, i, i, C.amber, { noline: 1, pad: 3, padx: 3 }); }
  }
  function page4(ctx, t) {
    gridLines(ctx, 4);
    const su = snap(t, T('b7_svc'), .375); if (su > 0) gB(ctx, 4, 3, 2, C.ink, su, { pad: 4 });
    connectors(ctx, t, 4, rowY(4, 5), rowY(4, 7), tTim, false);
    for (let i = 0; i < 3; i++) {
      const ts = SW[i], tn = i < 2 ? SW[i + 1] : PANS[4][0], lu = t >= T('b7_tam') ? 1 : 0;
      if (t < ts) podCell(ctx, 4, 7, i, 'indigo', lu, `pod:4:${i}`);
      else if (t >= ts + .25) podCell(ctx, 4, 7, i, t < tn ? 'lime' : 'indigo', 1, `pod:4:${i}`);
      else slotMark(ctx, 4, 7, i);
    }
  }
  function page5(ctx, t) {
    cluster(ctx, t, 5, { node: 4, s1: 5 }, { nodeAlways: 1, labelsAlways: 1 });
    const ou = snap(t, tDieu, .375); if (ou > 0) gB(ctx, 5, 3, 1, C.ink, ou, { pad: 4 });
    if (ou > .98) for (let i = 0; i < 3; i++) line(ctx, COLC[i], rowY(5, 4), COLC[i], rowY(5, 4) - 8, C.ink, 3);
    for (let i = 0; i < 3; i++) { const u = snap(t, tRun + ord(i) * S16, .25); if (u > 0) cell(ctx, 5, 6, i, i, C.shell, { u }); }
  }
  function page6(ctx, t) {
    gridLines(ctx, 6);
    const u1 = snap(t, tMong, .375); if (u1 > 0) gB(ctx, 6, 4, 1, C.ink, u1, { pad: 4 });
    const wd = lerp(420, 576, lin(t, tKeo, PANS[6][0] - tKeo)), u2 = snap(t, tKub9, .375);
    if (u2 > 0) { const w = wd * u2; ctx.save(); ctx.fillStyle = C.amber; ctx.fillRect(540 - w / 2, rowY(6, 5) + 4, w, ROWH - 8); ctx.restore(); }
  }
  const PAGES = [page0, page1, page2, page3, page4, page5, page6];
  at(PANS[6][0], 'thunk', { v: 1 });

  // ───────── hàng đóng băng (cờ), thanh công thức, vỏ phần mềm (không có chữ ngoài cờ, thanh công thức, tiêu đề cột, số hàng, phụ đề)
  const ringAt = t => { let e = ringE[0]; for (const x of ringE) if (x.t <= t) e = x; return e; };
  const barState = t => {
    const e = ringAt(t), it = e.it;
    if (e.type) { const p = clamp((t - it.t) / it.d); return { text: it.text, chars: Math.floor(p * it.text.length + 1e-6), typing: p < 1 }; }
    return { text: e.bar, chars: e.bar.length, typing: false };
  };
  const typing = typed.map(a => [a.t, a.tEnter]);

  function drawShell(ctx, t, cam) {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = C.shell; ctx.fillRect(0, 0, VW, VH);
    // barra de título (chỉ hình)
    ctx.fillStyle = '#C9C8C1'; ctx.fillRect(0, 0, VW, 96);
    [[56, '#E8382D'], [100, '#FFB21F'], [144, '#7BC043']].forEach(([x, c]) => { ctx.fillStyle = c; ctx.beginPath(); ctx.arc(x, 48, 12, 0, 7); ctx.fill(); });
    ctx.fillStyle = C.shell2; ctx.beginPath(); ctx.roundRect(300, 28, 480, 40, 20); ctx.fill();
    // thanh công cụ (chỉ biểu tượng)
    ctx.fillStyle = C.shell2; ctx.fillRect(0, 96, VW, 154);
    for (let g = 0; g < 4; g++) for (let k = 0; k < 4; k++) { ctx.fillStyle = (g === 1 && k === 2) ? '#B8B6AC' : '#D6D4CB'; ctx.beginPath(); ctx.roundRect(60 + g * 250 + k * 56, 130, 44, 44, 8); ctx.fill(); }
    for (let k = 0; k < 9; k++) { ctx.fillStyle = '#E3E1D9'; ctx.beginPath(); ctx.roundRect(60 + k * 108, 190, 88, 34, 8); ctx.fill(); }
    // vùng thanh công thức
    ctx.fillStyle = C.shell3; ctx.fillRect(0, 250, VW, 90); line(ctx, 0, 250.5, VW, 250.5, '#C9C8C1', 1);
    rect(ctx, 180, 262, 720, 68, { fill: '#fff', stroke: '#B8B6AC', lw: 2 });
    const bs = barState(t);
    if (bs.text) {
      const sz = fit(bs.text, 32, 500, 680), m = measure(bs.text, sz, 500), left = 540 - (m.r - m.l) / 2, by = 296 + (m.a - m.d) / 2 - 0;
      text(ctx, bs.text, 0, by, sz, 500, C.ink, { id: 'bar', left, chars: bs.chars, grp: 'bar' });
      if (bs.typing || (t * 4) % 1 < .5 && false) { const adv = measure(bs.text.slice(0, bs.chars), sz, 500).adv; ctx.fillStyle = C.ink; ctx.fillRect(left + adv + 2, 276, 2, 40); }
    }
    // tiêu đề cột
    ctx.fillStyle = C.shell; ctx.fillRect(0, 340, VW, 60);
    const e = ringAt(t), selC = e.it ? [e.it.c0, e.it.c1] : [0, 2];
    for (let c = 0; c < 3; c++) {
      const on = c >= selC[0] && c <= selC[1];
      ctx.fillStyle = on ? '#C3C1B7' : C.shell3; ctx.fillRect(COLX(c), 340, 200, 60); ctx.strokeStyle = '#B8B6AC'; ctx.lineWidth = 1; ctx.strokeRect(COLX(c) + .5, 340.5, 199, 59);
      const m = measure('ABC'[c], 34, 700); text(ctx, 'ABC'[c], COLC[c], 370 + (m.a - m.d) / 2, 34, 700, C.ink, { id: 'col:' + c });
    }
    ctx.fillStyle = C.shell3; ctx.fillRect(180, 340, 60, 60); ctx.strokeStyle = '#B8B6AC'; ctx.strokeRect(180.5, 340.5, 59, 59);
    ctx.fillStyle = C.shell3; ctx.fillRect(840, 340, 60, 60); ctx.strokeRect(840.5, 340.5, 59, 59);
    // hàng đóng băng: cờ "Ví dụ giả định" (hàng 1), kéo dài suốt phần ví dụ
    ctx.fillStyle = '#fff'; ctx.fillRect(240, 400, 600, 60);
    const fo = t >= FLAGIT.tc;
    if (!fo) { ctx.fillStyle = C.amberPale; ctx.fillRect(240, 400, 600, 60); }
    ctx.strokeStyle = C.grid; ctx.lineWidth = 1; ctx.strokeRect(240.5, 400.5, 599, 59);
    if (!fo) { const m = measure(FLAG, 36, 800); text(ctx, FLAG, CX, 430 + (m.a - m.d) / 2, 36, 800, C.ink, { id: 'flag' }); }
    // phần xám hai bên (không chữ)
    ctx.fillStyle = C.shell3; ctx.fillRect(180, 400, 60, 60); ctx.strokeStyle = '#B8B6AC'; ctx.strokeRect(180.5, 400.5, 59, 59);
    const mm = measure('1', 30, 600); text(ctx, '1', 210, 430 + (mm.a - mm.d) / 2, 30, 600, C.grey, { id: 'rn1' });
    ctx.fillStyle = C.shell3; ctx.fillRect(840, 400, 60, 60);
    line(ctx, 180, 460.5, 900, 460.5, '#8C897F', 2);
  }
  function drawScrollArea(ctx, t, cam) {
    const s = cam.s, f = ZY * (1 - s) + s * (Y0 - cam.wy);
    // 1) ô của bảng (nền trắng + trang), cắt theo vùng nhìn thấy; phần tràn ra do zoom bị gutter/thanh cuộn che đi
    setClip([240, Y0, 840, Y1]);
    ctx.save(); ctx.beginPath(); ctx.rect(180, Y0, 720, Y1 - Y0); ctx.clip();
    ctx.fillStyle = '#fff'; ctx.fillRect(240, Y0, 600, Y1 - Y0);
    ctx.setTransform(s, 0, 0, s, CX * (1 - s), f);
    PAGES.forEach((fn, p) => {
      const top = f + s * rowY(p, 0), bot = top + PAGE * s; if (bot < Y0 - 10 || top > Y1 + 10) return;
      ctx.save(); ctx.__t = t; fn(ctx, t);
      for (const it of ITEMS) if (it.p === p) drawItem(ctx, t, it);
      // vòng chọn (hero): viền mực dày + kiến chạy
      const e = ringAt(t);
      if (e.it && e.it.p === p && t >= 0 && !(t >= e.it.tc)) {
        const it = e.it, x = COLX(it.c0), y = rowY(it.p, it.r), w = COLX(it.c1 + 1) - x, h = it.rs * ROWH;
        rect(ctx, x + 2, y + 2, w - 4, h - 4, { stroke: C.ink, lw: 5 }); ctx.save(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ctx.setLineDash([10, 10]); ctx.lineDashOffset = -t * 40; ctx.strokeRect(x + 4.5, y + 4.5, w - 9, h - 9); ctx.restore();
      }
      ctx.restore();
    });
    ctx.restore();
    // 2) gutter số hàng + thanh cuộn (đứng yên theo x, không co giãn theo zoom)
    ctx.save(); ctx.beginPath(); ctx.rect(180, Y0, 720, Y1 - Y0); ctx.clip();
    ctx.fillStyle = C.shell3; ctx.fillRect(180, Y0, 60, Y1 - Y0); ctx.fillRect(840, Y0, 60, Y1 - Y0);
    ctx.fillStyle = '#B8B6AC'; ctx.fillRect(852, Y0 + 20 + (cam.wy / (6 * PAGE)) * 560, 36, 180);
    setClip([180, Y0, 240, Y1]);
    for (let n = 0; n < 77; n++) {
      const yTop = s * (Y0 + n * ROWH - cam.wy) + ZY * (1 - s), yb = yTop + ROWH * s; if (yb < Y0 - 2 || yTop > Y1 + 2) continue;
      ctx.strokeStyle = '#B8B6AC'; ctx.lineWidth = 1; ctx.strokeRect(180.5, yTop + .5, 59, ROWH * s - 1);
      const m = measure(String(n + 2), 30, 600); text(ctx, String(n + 2), 210, yTop + ROWH * s / 2 + (m.a - m.d) / 2, 30, 600, C.grey, { id: 'rn' + (n + 2) });
    }
    ctx.restore();
    setClip(null);
  }

  // ───────── phụ đề: "ghi chú ô" vàng nhạt, viền mực, tam giác đỏ góc trên phải; ≤ 2 dòng × 30 ký tự, Inter 500 40 px, mỗi dòng căn giữa theo mực
  const subs = CUES.filter(c => c.burn).map(c => ({ t0: c.t0, t1: c.t1, rows: c.text.replace(/ /g, ' ').split('\n') }));
  function drawSubs(ctx, t) {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = C.shell2; ctx.fillRect(0, 1300, VW, VH - 1300); line(ctx, 0, 1300.5, VW, 1300.5, '#B8B6AC', 2);
    for (let k = 0; k < 3; k++) { ctx.fillStyle = k === 0 ? '#fff' : C.shell3; ctx.beginPath(); ctx.roundRect(180 + k * 120, 1486, 108, 36, 8); ctx.fill(); }
    const si = subs.findIndex(s => t >= s.t0 && t < s.t1); if (si < 0) return; const s = subs[si];
    const pc = si > 0 && Math.abs(subs[si - 1].t1 - s.t0) < .03, nc = si + 1 < subs.length && Math.abs(subs[si + 1].t0 - s.t1) < .03;   // cụm liền nhau: ghi chú giữ nguyên, chỉ đổi chữ
    const open = (s.t0 < 1e-6 || pc) ? 1 : snap(t, s.t0, .125), shut = nc ? 0 : snap(t, s.t1 - .0625, .0625), v = open * (1 - shut), n = s.rows.length;
    if (v <= 0.01) return;
    const hh = 132 * v, y0 = 1384 - hh / 2;
    ctx.fillStyle = C.note; ctx.fillRect(170, y0, 740, hh); ctx.strokeStyle = C.ink; ctx.lineWidth = 2; ctx.strokeRect(171, y0 + 1, 738, hh - 2);
    if (v > .98) { ctx.fillStyle = C.red; ctx.beginPath(); ctx.moveTo(884, 1318); ctx.lineTo(908, 1318); ctx.lineTo(908, 1342); ctx.closePath(); ctx.fill(); }
    if (v < .98) return;
    s.rows.forEach((r, i) => {
      const by = n === 1 ? 1398 : 1366 + 58 * i, m = measure(r, 40, 500), x = CX - (m.r - m.l) / 2;
      ctx.save(); ctx.font = `500 40px ${E.FONT}`; ctx.letterSpacing = '0.02px'; ctx.fillStyle = C.ink; ctx.textAlign = 'left'; ctx.fillText(r, x, by); ctx.restore();
      reg(ctx, 'sub:' + i, 'sub', x - m.l, by - m.a, x + m.r, Math.min(by + m.d, 1440), { str: r, size: 40 });
    });
  }

  function render(ctx, t) {
    resetReg(); ctx.__t = t;
    const cam = camAt(t);
    drawShell(ctx, t, cam);
    drawScrollArea(ctx, t, cam);
    drawSubs(ctx, t);
  }
  const labelsOf = () => REG.slice();
  at(0, 'tick'); at(tFinal + .025, 'tick');
  ev.sort((a, b) => a.t - b.t);
  return { dur: DUR, render, ev, subs, camAt, labelsOf, K, PANS, typing, tFinal, ITEMS };
}
