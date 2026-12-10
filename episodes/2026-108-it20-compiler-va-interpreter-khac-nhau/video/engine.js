// engine.js — IT-20 (sketchnote, 1080×1920, 24 fps). Chép và chỉnh từ ~/lemo-opuscar/styles/sketchnote/demo/index.html
// (engine vẽ: bút fineliner, marker multiply, chữ viết tay theo xương nét glyph). Khác bản gốc:
//   • dạng module (createEngine), khung dọc 1080×1920;
//   • phông có tiếng Việt: MB = Mali Bold (tiêu đề/từ khoá), PH = Patrick Hand (ghi chú, code, phụ đề);
//   • căn giữa chữ theo tâm NÉT MỰC (actualBoundingBox), không theo ô ký tự;
//   • phụ đề: mảnh giấy dán băng dính, 2 dòng × ≤ 30 ký tự, căn giữa theo nét mực quanh x = 540.
export function createEngine(ctx, GLY, { W = 1080, H = 1920, FPS = 24 } = {}) {
  const OC = document.createElement('canvas'); OC.width = W; OC.height = H; const octx = OC.getContext('2d');
  // ---------- bảng màu: giấy, một bút fineliner, marker xám 3 độ đậm, một màu vàng ----------
  const PL = { paper: '#fbfaf6', ink: [30, 30, 34], ink2: '#5b5852', acc: [255, 205, 40], accA: 0.80, accD: [245, 170, 0], accS: [232, 140, 0],
    shd: [100, 100, 110], shd2: [80, 80, 92], shd3: [52, 52, 64], dot: [150, 144, 132] };
  const rgba = (c, a) => `rgba(${c.map(v => Math.round(v)).join(',')},${a})`;
  const hex = c => '#' + c.map(v => Math.round(v).toString(16).padStart(2, '0')).join('');
  const PAPER = PL.paper, DOT = rgba(PL.dot, 0.55);
  const INK = hex(PL.ink), INK2 = PL.ink2;
  const YEL = rgba(PL.acc, PL.accA), YELD = rgba(PL.accD, 0.95), YELS = rgba(PL.accS, 0.22);
  const GRYL = rgba(PL.shd, 0.075), GRY = rgba(PL.shd, 0.16), GRY2 = rgba(PL.shd2, 0.28), GRYD = rgba(PL.shd3, 0.45);
  const INKM = a => rgba(PL.ink, a);
  const TAU = Math.PI * 2;
  // ---------- ngẫu nhiên có hạt giống ----------
  let SEED = 1, BOIL = 0;
  const setSeed = s => { SEED = s; };
  function rnd() { SEED |= 0; SEED = SEED + 0x6D2B79F5 | 0; let t = Math.imul(SEED ^ SEED >>> 15, 1 | SEED); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }
  const rr = (a, b) => a + (b - a) * rnd();
  const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
  const lerp = (a, b, t) => a + (b - a) * t;
  const eio = t => { t = clamp(t); return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
  const eo = t => 1 - Math.pow(1 - clamp(t), 3);
  const BO = [0, 1, -0.8];
  // ---------- hình học ----------
  function resample(pts, step = 3) {
    const out = [pts[0].slice()];
    for (let i = 1; i < pts.length; i++) {
      const [x0, y0] = pts[i - 1], [x1, y1] = pts[i];
      const n = Math.max(1, Math.ceil(Math.hypot(x1 - x0, y1 - y0) / step));
      for (let k = 1; k <= n; k++) out.push([x0 + (x1 - x0) * k / n, y0 + (y1 - y0) * k / n]);
    }
    return out;
  }
  const plen = pts => { let s = 0; for (let i = 1; i < pts.length; i++) s += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); return s; };
  function noiseFn(amp) {
    const ks = [[amp, rr(0.003, 0.008), rr(0, TAU), rr(0.35, 0.7)], [amp * 0.5, rr(0.012, 0.022), rr(0, TAU), rr(0.35, 0.7)], [amp * 0.22, rr(0.035, 0.06), rr(0, TAU), rr(0.35, 0.7)]];
    const b = BO[BOIL];
    return s => ks.reduce((a, [A, f, p, d]) => a + A * Math.sin(f * s + p + d * b), 0);
  }
  function jitter(pts, amp) {
    const P = resample(pts, 3), n = noiseFn(amp), out = []; let s = 0;
    for (let i = 0; i < P.length; i++) {
      if (i) s += Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]);
      const a = P[Math.max(0, i - 1)], b = P[Math.min(P.length - 1, i + 1)];
      let tx = b[0] - a[0], ty = b[1] - a[1]; const L = Math.hypot(tx, ty) || 1; tx /= L; ty /= L;
      const d = n(s); out.push([P[i][0] - ty * d, P[i][1] + tx * d]);
    }
    return out;
  }
  const line = (x1, y1, x2, y2) => [[x1, y1], [x2, y2]];
  function ell(cx, cy, rx, ry, a0 = 0, a1 = TAU, n = 90, rot = 0) { const p = [], c = Math.cos(rot), s = Math.sin(rot); for (let i = 0; i <= n; i++) { const a = a0 + (a1 - a0) * i / n, x = rx * Math.cos(a), y = ry * Math.sin(a); p.push([cx + x * c - y * s, cy + x * s + y * c]); } return p; }
  function rrect(x, y, w, h, r) {
    const p = [];
    const arc = (cx, cy, a0) => { for (let i = 0; i <= 8; i++) { const a = a0 + Math.PI / 2 * i / 8; p.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]); } };
    arc(x + w - r, y + r, -Math.PI / 2); arc(x + w - r, y + h - r, 0); arc(x + r, y + h - r, Math.PI / 2); arc(x + r, y + r, Math.PI);
    return p;
  }
  function bez(p0, p1, p2, p3, n = 40) { const o = []; for (let i = 0; i <= n; i++) { const t = i / n, u = 1 - t; o.push([u * u * u * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t * t * t * p3[0], u * u * u * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t * t * t * p3[1]]); } return o; }
  const shift = (pts, dx, dy) => pts.map(([x, y]) => [x + dx, y + dy]);
  function pathOf(pts, close = true) { const p = new Path2D(); p.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) p.lineTo(pts[i][0], pts[i][1]); if (close) p.closePath(); return p; }
  function bbox(pts) { let a = 1e9, b = 1e9, c = -1e9, d = -1e9; for (const [x, y] of pts) { a = Math.min(a, x); b = Math.min(b, y); c = Math.max(c, x); d = Math.max(d, y); } return [a, b, c, d]; }
  // ---------- bút fineliner ----------
  function inkDraw(pts, o, prog) {
    let { w = 3, amp = 1.5, passes = 2, col = INK, closed = false, alpha = 1, dash = null } = o;
    w *= 1.2; let base;
    if (closed) {
      base = resample(pts.concat([pts[0]]), 3);
      const st = Math.floor(rr(0, base.length)); base = base.slice(st).concat(base.slice(1, st + 1));
      base = base.concat(base.slice(1, 2 + Math.floor(base.length * rr(0.02, 0.05))));
    } else base = resample(pts, 3);
    ctx.save(); ctx.strokeStyle = col; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    for (let p = 0; p < passes; p++) {
      const P = jitter(base, amp * (p ? 1.4 : 1)); const n = Math.max(2, Math.floor(P.length * prog));
      const wn = noiseFn(0.22); ctx.globalAlpha = alpha * (p ? 0.5 : 0.94);
      let s = 0;
      for (let i = 0; i < n - 1; i += 6) {
        let on = true;
        if (dash) on = (s % (dash[0] + dash[1])) < dash[0];
        const end = Math.min(n - 1, i + 6);
        for (let j = i + 1; j <= end; j++) s += Math.hypot(P[j][0] - P[j - 1][0], P[j][1] - P[j - 1][1]);
        if (!on) continue;
        ctx.beginPath(); ctx.moveTo(P[i][0], P[i][1]); for (let j = i + 1; j <= end; j++) ctx.lineTo(P[j][0], P[j][1]);
        ctx.lineWidth = w * (p ? 0.62 : 1) * (1 + wn(i * 3)); ctx.stroke();
      }
    }
    ctx.restore();
  }
  // ---------- marker (nửa trong suốt, multiply, vệt) ----------
  function markerDraw(clips, o, prog) {
    const { col = GRY, w = 18, ang = -0.55, gap = 0.62, amp = 2.2, edge = true, op = 'multiply' } = o;
    const region = jitter(clips[0].concat([clips[0][0]]), amp);
    const [x0, y0, x1, y1] = bbox(region), cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, R = Math.hypot(x1 - x0, y1 - y0) / 2 + w;
    const strokes = []; for (let o2 = -R; o2 < R; o2 += w * gap * rr(0.85, 1.15)) strokes.push([o2, w * rr(0.9, 1.08), rr(-4, 4), rr(-6, 6), rr(-6, 6), rr(-2, 2)]);
    ctx.save();
    ctx.clip(pathOf(region));
    if (clips.length > 1) { const p = pathOf(region); for (let i = 1; i < clips.length; i++) p.addPath(pathOf(clips[i])); ctx.clip(p, 'evenodd'); }
    ctx.globalCompositeOperation = op; ctx.strokeStyle = col; ctx.lineCap = 'round';
    ctx.translate(cx, cy); ctx.rotate(ang);
    const stop = -R + 2 * R * prog;
    for (const [o2, lw, bow, a, b, c] of strokes) {
      if (o2 >= stop) break;
      ctx.lineWidth = lw; ctx.beginPath(); ctx.moveTo(-R + a, o2); ctx.quadraticCurveTo(0, o2 + bow, R + b, o2 + c); ctx.stroke();
    }
    ctx.restore();
    if (edge && prog >= 1) { ctx.save(); ctx.clip(pathOf(region)); ctx.globalCompositeOperation = 'multiply'; ctx.strokeStyle = col; ctx.globalAlpha = 0.45; ctx.lineWidth = 4; ctx.stroke(pathOf(region)); ctx.restore(); }
  }
  function mstrokeDraw(pts, o, prog) {
    const { col = YEL, w = 8, amp = 1 } = o; const P = jitter(pts, amp); const n = Math.max(2, Math.ceil(P.length * prog));
    ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.stroke(pathOf(P.slice(0, n), false)); ctx.restore();
  }
  // ---------- chữ viết tay theo xương nét ----------
  // Căn giữa theo tâm nét mực: dịch ngang để [mép mực trái, mép mực phải] đối xứng quanh x.
  function textLayout(s, x, y, size, o = {}) {
    s = s.normalize('NFC');
    const { f = 'PH', align = 'left', jit = 1, sp = 0.98, rot = 0, inkc = true } = o;
    ctx.save(); ctx.font = `${size}px ${f}`;
    const ch = [...s], ws = ch.map(c => ctx.measureText(c).width * sp); ctx.restore();
    const tot = ws.reduce((a, b) => a + b, 0);
    // mép mực của ký tự đầu và cuối (không có jitter) để căn tâm
    ctx.save(); ctx.font = `${size}px ${f}`;
    const m0 = ctx.measureText(ch[0]), m1 = ctx.measureText(ch[ch.length - 1]); ctx.restore();
    const inkL = -m0.actualBoundingBoxLeft, inkR = tot - ws[ws.length - 1] + m1.actualBoundingBoxRight;
    const adv = align === 'center' ? -(inkL + inkR) / 2 : align === 'right' ? -inkR : 0;
    let cx = adv; if (align === 'left' && inkc) cx = -inkL;     // 'left': mép mực trái đúng ở x
    const G = GLY[f], chars = []; let L = 0;
    ch.forEach((c, i) => {
      const dy = rr(-1, 1) * jit * size * 0.03, r = rr(-1, 1) * jit * 0.045, k = rr(-1, 1);
      const sk = (G.g[c] || []).map(a => { const P = []; for (let j = 0; j < a.length; j += 2) P.push([a[j] * size, a[j + 1] * size]); return P; });
      const lens = sk.map(plen); const len = lens.reduce((a, b) => a + b, 0) + sk.length * size * 0.12;
      chars.push({ c, ox: cx, dy, r, sk, lens, len, L0: L }); L += len;
      cx += ws[i] * (1 + k * 0.02);
    });
    return { s, x, y, size, f, rot, chars, L, hw: G.hw * size, tot, inkL, inkR, w: inkR - inkL, x0: x + chars[0].ox + inkL, x1: x + chars[0].ox + inkR, col: o.col || INK, align };
  }
  function textDraw(T, prog) {
    const target = prog * T.L;
    ctx.save(); ctx.translate(T.x, T.y); ctx.rotate(T.rot);
    ctx.font = `${T.size}px ${T.f}`; ctx.fillStyle = T.col; ctx.textBaseline = 'alphabetic';
    for (const C of T.chars) {
      if (C.L0 >= target) break;
      const part = target - C.L0;
      ctx.save(); ctx.translate(C.ox, C.dy); ctx.rotate(C.r);
      if (part >= C.len || !C.sk.length) { ctx.fillText(C.c, 0, 0); ctx.restore(); continue; }
      const m = ctx.getTransform();
      octx.setTransform(1, 0, 0, 1, 0, 0); octx.clearRect(0, 0, W, H);
      octx.setTransform(m); octx.font = ctx.font; octx.fillStyle = T.col; octx.textBaseline = 'alphabetic';
      octx.fillText(C.c, 0, 0);
      octx.globalCompositeOperation = 'destination-in'; octx.lineCap = 'round'; octx.lineJoin = 'round'; octx.lineWidth = T.hw * 2.9 + 1.5; octx.strokeStyle = '#000';
      let left = part;
      octx.beginPath();
      for (let k = 0; k < C.sk.length && left > 0; k++) {
        const P = C.sk[k]; octx.moveTo(P[0][0], P[0][1]); if (P.length === 1) octx.lineTo(P[0][0] + 0.1, P[0][1]);
        for (let j = 1; j < P.length && left > 0; j++) {
          const d = Math.hypot(P[j][0] - P[j - 1][0], P[j][1] - P[j - 1][1]);
          if (d <= left) { octx.lineTo(P[j][0], P[j][1]); left -= d; }
          else { const u = left / d; octx.lineTo(P[j - 1][0] + (P[j][0] - P[j - 1][0]) * u, P[j - 1][1] + (P[j][1] - P[j - 1][1]) * u); left = 0; }
        }
        left -= T.size * 0.12;
      }
      octx.stroke(); octx.globalCompositeOperation = 'source-over';
      ctx.restore(); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.drawImage(OC, 0, 0); ctx.restore();
    }
    ctx.restore();
  }
  // ---------- dòng thời gian các nét ----------
  const EL = []; let BSEED = 1000, SCL = null;
  function addEl(t0, d, kind, draw, wx, wy) {
    if (SCL) { t0 = SCL.o + (t0 - SCL.o) * SCL.k; d = d * SCL.k; }
    EL.push({ t0, d: Math.max(d, 1 / FPS), kind, draw, seed: (BSEED += 7919), wx, wy }); return t0 + d;
  }
  function slow(o, k, fn) { const prev = SCL; SCL = { o, k }; const r = fn(); SCL = prev; return r; }
  const cen = pts => { const b = bbox(pts); return [(b[0] + b[2]) / 2, (b[1] + b[3]) / 2]; };
  const INK_ = (pts, o, t0, d) => addEl(t0, d, 'pen', p => inkDraw(pts, o, p), ...cen(pts));
  const MRK = (clips, o, t0, d) => addEl(t0, d, 'marker', p => markerDraw(clips, o, p), ...cen(clips[0]));
  const MST = (pts, o, t0, d) => addEl(t0, d, 'marker', p => mstrokeDraw(pts, o, p), ...cen(pts));
  const FILL = (pts, t0) => addEl(t0, 0, 'fill', () => { ctx.save(); ctx.fillStyle = PAPER; ctx.fill(pathOf(pts)); ctx.restore(); }, ...cen(pts));
  const PAGE_TEXTS = [];
  function TXT(s, x, y, size, o, t0, d) {
    const T = textLayout(s, x, y, size, o);
    const end = addEl(t0, d == null ? T.L / (o.cps || 2200) : d, 'write', p => textDraw(T, p), x, y);
    PAGE_TEXTS.push({ T, t0: EL[EL.length - 1].t0, d: EL[EL.length - 1].d });
    return end;
  }
  // ---------- bộ phận ghép ----------
  function dropShadow(pts, dx, dy, t0, d = 0.12, o = {}) { MRK([shift(pts, dx, dy), pts], { col: GRY2, w: 12, ...o }, t0, d); }
  // hộp bo góc; fill: màu marker phủ trong hộp (vàng = sợi chỉ "source code"; xám = tô nổi)
  function box(x, y, w, h, t0, d = 0.32, o = {}) {
    const p = rrect(x, y, w, h, o.r || 24);
    if (!o.noShadow) dropShadow(p, 9, 10, t0 + d * 0.9);
    if (o.fill) { FILL(p, t0); MRK([p], { col: o.fill, w: o.fw || 16 }, t0 + d * 0.5, d * 0.5); }
    return INK_(p, { closed: true, w: o.lw || 3.2, amp: o.amp == null ? 1.0 : o.amp, dash: o.dash || null, alpha: o.alpha == null ? 1 : o.alpha, passes: o.passes || 2 }, t0, d) + 0.1;
  }
  function ribbon(cx, cy, w, h, label, size, t0, o = {}) {
    const { fill = YEL, arc = 3, f = 'MB', d = 0.3 } = o;
    const dy = h * 0.34, tl = h * 0.95;
    for (const sd of [-1, 1]) {
      const xe = cx + sd * w / 2;
      const tp = [[xe - sd * h * 0.4, cy - h / 2 + dy], [xe + sd * tl, cy - h / 2 + dy], [xe + sd * (tl - h * 0.36), cy + dy], [xe + sd * tl, cy + h / 2 + dy], [xe - sd * h * 0.4, cy + h / 2 + dy]];
      FILL(tp, t0 + d * 0.5); MRK([tp], { col: GRY2, w: 14, ang: 0.9 }, t0 + d * 0.7, d * 0.3);
      INK_(tp, { closed: true, w: 2.8, amp: 0.7 }, t0 + d * 0.5, d * 0.35);
      const fold = [[xe, cy + h / 2 - 2], [xe, cy + h / 2 + dy], [xe - sd * h * 0.4, cy + h / 2 + dy]];
      MRK([fold], { col: GRYD, w: 8, edge: false }, t0 + d * 0.8, d * 0.2);
    }
    const body = []; const N = 40;
    for (let i = 0; i <= N; i++) { const u = i / N; body.push([cx - w / 2 + w * u, cy - h / 2 - arc * Math.sin(Math.PI * u)]); }
    for (let i = N; i >= 0; i--) { const u = i / N; body.push([cx - w / 2 + w * u, cy + h / 2 - arc * Math.sin(Math.PI * u)]); }
    FILL(body, t0);
    if (fill) MRK([body], { col: fill, w: 20 }, t0 + d * 0.55, d * 0.45);
    INK_(body, { closed: true, w: 3.2, amp: 0.7 }, t0, d * 0.6);
    let end = t0 + d;
    if (label) end = TXT(label, cx, cy + size * 0.36 - arc, size, { f, align: 'center', jit: 0.7 }, o.tt == null ? t0 + d * 0.8 : o.tt, o.td);
    return end;
  }
  // mũi tên đặc (marker vàng), ngang hoặc dọc
  function fatArrow(x1, y1, x2, y2, t0, o = {}) {
    const h = o.h || 30, hh = o.hh || 36, hl = o.hl || 36, d = o.d || 0.22;
    const L = Math.hypot(x2 - x1, y2 - y1), a = Math.atan2(y2 - y1, x2 - x1), c = Math.cos(a), s = Math.sin(a);
    const T = (u, v) => [x1 + c * u - s * v, y1 + s * u + c * v];
    const p = [T(0, -h / 2), T(L - hl, -h / 2 - 2), T(L - hl + 2, -hh), T(L, 0), T(L - hl + 2, hh), T(L - hl, h / 2 + 2), T(0, h / 2)];
    if (!o.noShadow) dropShadow(p, 5, 6, t0 + d, 0.08, { w: 10 });
    FILL(p, t0); MRK([p], { col: o.col || YEL, w: 14 }, t0 + d * 0.6, d * 0.5);
    return INK_(p, { closed: true, w: 3, amp: 0.7 }, t0, d * 0.7) + d * 0.4;
  }
  function arrowHead(x, y, ang, s, o, t0, d = 0.05) {
    return INK_([[x + Math.cos(ang + 2.6) * s, y + Math.sin(ang + 2.6) * s], [x, y], [x + Math.cos(ang - 2.6) * s, y + Math.sin(ang - 2.6) * s]], { w: 3, amp: 0.5, passes: 1, ...o }, t0, d);
  }
  function inkArrow(pts, o, t0, d) {
    const P = resample(pts, 3); const e = INK_(P, o, t0, d);
    const a = P[P.length - 1], b = P[Math.max(0, P.length - 6)];
    return arrowHead(a[0], a[1], Math.atan2(a[1] - b[1], a[0] - b[0]), o.head || 14, { w: o.w || 3 }, e);
  }
  function sparks(cx, cy, r1, r2, angs, t0, d = 0.12) {
    angs.forEach((a, i) => MST(line(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1, cx + Math.cos(a) * r2, cy + Math.sin(a) * r2), { w: 6, col: YELD }, t0 + i * d * 0.25, d * 0.5));
    return t0 + d;
  }
  // ---------- giấy ----------
  let GRAIN = null; const GS = 1.0;
  function makeGrain(w = 1280, h = 2200) {
    GRAIN = document.createElement('canvas'); GRAIN.width = Math.round(w * GS); GRAIN.height = Math.round(h * GS);
    const g = GRAIN.getContext('2d'); SEED = 9;
    for (let i = 0; i < 52000; i++) { g.fillStyle = `rgba(90,80,60,${rr(0.015, 0.05)})`; g.fillRect(rr(0, GRAIN.width), rr(0, GRAIN.height), rr(0.8, 2.6), rr(0.8, 2.6)); }
  }
  // giấy: hạt neo theo trang (lặp ô 1280×2200), chấm lưới 26 px vẽ trong toạ độ trang
  function paper(c) {
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = PAPER; ctx.fillRect(0, 0, W, H);
    ctx.setTransform(c.z, 0, 0, c.z, W / 2 - c.x * c.z, H / 2 - c.y * c.z);
    const x0 = c.x - W / 2 / c.z, x1 = c.x + W / 2 / c.z, y0 = c.y - H / 2 / c.z, y1 = c.y + H / 2 / c.z;
    const gw = GRAIN.width / GS, gh = GRAIN.height / GS;
    for (let gy = Math.floor(y0 / gh) * gh; gy < y1; gy += gh) for (let gx = Math.floor(x0 / gw) * gw; gx < x1; gx += gw) ctx.drawImage(GRAIN, gx, gy, gw, gh);
    ctx.fillStyle = DOT; const st = 26;
    for (let y = Math.floor((y0 - 13) / st) * st + 13; y < y1 + st; y += st) for (let x = Math.floor((x0 - 13) / st) * st + 13; x < x1 + st; x += st) { ctx.beginPath(); ctx.arc(x, y, 1.3, 0, TAU); ctx.fill(); }
  }
  // ---------- phụ đề: mảnh giấy dán băng dính, căn theo nét mực quanh x = W/2 ----------
  const SUB = { size: 42, lh: 50, bottom: 1440, pad: 38 };
  function subtitles(cues, t) {
    const L = cues.find(l => l.burn !== false && t >= l.t0 && t < l.t1); if (!L) return;
    const a = clamp(Math.min((t - L.t0) / 0.2, (L.t1 - t) / 0.2)), rise = (1 - eo(clamp((t - L.t0) / 0.3))) * 6;
    const lines = L.text.split('\n').map(s => s.replace(/ /g, ' '));
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.font = `${SUB.size}px PH`;
    const ms = lines.map(s => ctx.measureText(s)), ink = ms.map(m => [-m.actualBoundingBoxLeft, m.actualBoundingBoxRight]);
    const wmax = Math.max(...ms.map(m => m.actualBoundingBoxLeft + m.actualBoundingBoxRight));
    const cw = Math.max(wmax + SUB.pad * 2, 300), ch = SUB.pad * 0.5 + lines.length * SUB.lh + 22, x0 = W / 2 - cw / 2, y0 = SUB.bottom - ch + rise;
    ctx.globalAlpha = a; ctx.fillStyle = 'rgba(80,80,92,0.10)'; ctx.fill(pathOf(rrect(x0 + 4, y0 + 5, cw, ch, 10)));
    ctx.fillStyle = PAPER; ctx.globalAlpha = a * 0.97; ctx.fill(pathOf(rrect(x0, y0, cw, ch, 10)));
    ctx.globalAlpha = a; ctx.strokeStyle = 'rgba(30,30,34,0.0)';
    ctx.save(); ctx.translate(x0 + 30, y0 + 2); ctx.rotate(-0.16); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = rgba(PL.shd, 0.22); ctx.fillRect(-34, -11, 68, 22); ctx.restore();
    ctx.textBaseline = 'alphabetic'; ctx.textAlign = 'left'; ctx.fillStyle = INK; ctx.font = `${SUB.size}px PH`;
    lines.forEach((s, i) => { const [l, r] = ink[i]; ctx.fillText(s, W / 2 - (l + r) / 2, y0 + 17 + SUB.lh * (i + 1) - 8); });
    ctx.restore();
  }
  return { ctx, W, H, FPS, PL, PAPER, INK, INK2, YEL, YELD, YELS, GRYL, GRY, GRY2, GRYD, INKM, TAU, setSeed, rnd, rr, clamp, lerp, eio, eo, BO,
    setBoil: b => { BOIL = b; }, resample, plen, jitter, line, ell, rrect, bez, shift, pathOf, bbox, inkDraw, markerDraw, mstrokeDraw, textLayout, textDraw,
    EL, addEl, slow, INK_, MRK, MST, FILL, TXT, PAGE_TEXTS, dropShadow, box, ribbon, fatArrow, arrowHead, inkArrow, sparks, makeGrain, paper, subtitles, SUB };
}
