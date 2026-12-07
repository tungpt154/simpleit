// film.js - SEC-02 "XSS: vì sao một đoạn text có thể nguy hiểm?" (Lemo-Opuscar · halftone-dossier · 1080×1920 · 30 fps)
// render(t) thuần theo t. Mốc từ timeline.json (Whisper + vo.json); chữ từ text.vi.json; code/terminal từ onscreen.json (research/code/onscreen_xss.py, có assert).
// Mọi chữ đưa vào DOM bằng textContent (không innerHTML): "<b>", "&lt;" hiện đúng nguyên văn.
import { W, H, CX, FPS, C, FF, clamp, seg, lerp, E, pop, el, tf, op, show, ink, ADV, MONO_LS, T, R, reg, chars, regChars, charsPop, charsDone, halftone, radial, edge, bg, rr, card, chip, stampEl, stampAnim, tick, cross, wrapMark, buildCue, buildPaper, drawFx, scene, scenes, makeWipe, collect } from './engine.js';
const [TL, ON, TX] = await Promise.all(['timeline.json', 'onscreen.json', 'text.vi.json'].map(f => fetch(f).then(r => r.json())));
const K = TL.K, DUR = TL.dur, CUTS = TL.cuts;
const SAMPLE = 'AaĂăÂâÊêÔôƠơƯưĐđÁáÀàẢảÃãẠạẮắẰằẲẳẴẵẶặẤấẦầẨẩẪẫẬậÉéÈèẺẻẼẽẸẹẾếỀềỂểỄễỆệÍíÌìỈỉĨĩỊịÓóÒòỎỏÕõỌọỐốỒồỔổỖỗỘộỚớỜờỞởỠỡỢợÚúÙùỦủŨũỤụỨứỪừỬửỮữỰựÝýỲỳỶỷỸỹỴỵ·:;,.?!<>&=(){}/_-0123456789 abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
const ALL = JSON.stringify([TX, ON, TL.cues.map(c => c.text)]) + SAMPLE;
await Promise.all(['700 30px BVP', '800 30px BVP', '900 30px BVP', '900 30px NSerif', '800 30px JBM'].map(f => document.fonts.load(f, ALL)));
await document.fonts.ready;
const $ = id => document.getElementById(id);
const world = $('world'), cam = $('cam'), subsL = $('subs'), wipeL = $('wipe'), flash = $('flash'), fade = $('fade'), boilT = $('boilT');
const EV = [], ev = (t, type, o = {}) => EV.push({ t: +t.toFixed(3), type, ...o });
const fit = (str, size, maxW, fam, w = 900) => Math.min(size, size * maxW / ink(str, size, fam, w).w);
const ANIM = [], anim = (a, d = 0.6) => ANIM.push([a - 0.02, a + d]);

// ───────── chấm bán sắc nền theo cảnh (căng ở S1/S3, thưa dần) ─────────
function dots(g, k, extra) {
  halftone(g, { color: C.cobalt, step: 22, angle: 15, f: edge(0.80, 1.5, 0.95 * k), maxK: 0.62 });
  halftone(g, { color: C.mustard, step: 24, angle: 45, f: edge(0.88, 1.6, 0.8 * k), maxK: 0.58 }).setAttribute('class', 'mul');
  if (extra) extra();
}
const pageBg = g => bg(g, C.paper);
// chip chương (pop sau wipe)
function chapter(g, str, t0) { anim(t0, 0.55); const c = chip(g, str, { y: 262, tdone: t0 + 0.4 }); return t => { const p = pop(t, t0, 0.4); op(c.g, t < t0 ? 0 : 1); c.g.setAttribute('transform', `translate(${CX} ${292 + (1 - E.out(p)) * 60}) scale(${lerp(.6, 1, p).toFixed(3)}) translate(${-CX} -292)`); }; }
// khối code/terminal: dòng mono 36 px, khối căn nét mực tại x=540 (theo dòng dài nhất), gõ dần, tô vàng theo cụm ký tự
function codeBlock(g, lines, o) {
  const size = o.size || 36, adv = ADV(size), pitch = o.pitch || 56, disp = lines.map(l => l.startsWith('↪') ? l.slice(1) : l);
  const ms = disp.map(s => { const tr = s.trimStart(), lead = s.length - tr.length, m = ink(tr, size, 'mono', 800, MONO_LS); return { s, tr, lead, m, l: lead * adv - m.abl, r: lead * adv + m.abr }; });
  const L = Math.min(...ms.map(q => q.l)), Rr = Math.max(...ms.map(q => q.r)), origin = CX - (L + Rr) / 2;
  const hlG = el('g', {}, g), txtG = el('g', {}, g), cps = o.cps || 45, t0 = o.t0 ?? -1e9, gap = o.gap ?? 0.08;
  let acc = t0; const lt = ms.map((q, i) => { const s0 = acc; acc += q.s.length / cps + gap; return s0; });
  const marks = [];
  const lineEls = disp.map((s, i) => {
    const y = o.y1 + i * pitch, e = el('text', { x: origin.toFixed(2), y, 'font-size': size, 'font-family': FF.mono, 'font-weight': 800, fill: o.fill || C.navy, 'letter-spacing': MONO_LS, style: 'white-space:pre;font-variant-ligatures:none;font-feature-settings:"liga" 0,"calt" 0,"clig" 0' }, txtG);
    e.setAttributeNS('http://www.w3.org/XML/1998/namespace', 'xml:space', 'preserve'); e.textContent = o.t0 === undefined ? s : '';
    if (lines[i].startsWith('↪')) { const mk = wrapMark(txtG, origin + 0.4 * adv, y, C.navy); mk.setAttribute('opacity', '.6'); marks.push([mk, i]); }
    const q = ms[i]; reg(e, { x0: origin + q.l, x1: origin + q.r, y0: y - q.m.asc, y1: y + q.m.desc, text: s }, { id: (o.id || 'code') + i, grp: 'code', ctr: false, tdone: o.t0 === undefined ? -1e9 : lt[i] + s.length / cps });
    return { e, y };
  });
  // tô vàng: mỗi mục {li, s (vị trí ký tự), n, t0, t1?}
  const hls = (o.hl || []).map(h => { const r = el('rect', { x: 0, y: -31, width: h.n * adv + 6, height: 44, rx: 5, fill: C.mustard }, hlG); return { ...h, r, x: origin + h.s * adv - 3, y: o.y1 + h.li * pitch }; });
  return {
    origin, adv, end: acc, lines: lineEls, disp,
    update(t) {
      if (o.t0 !== undefined) disp.forEach((s, i) => { const n = Math.floor(clamp((t - lt[i]) * cps, 0, s.length)); lineEls[i].e.textContent = t < lt[i] ? '' : (n >= s.length ? s : s.slice(0, n)); });
      marks.forEach(([mk, i]) => show(mk, o.t0 === undefined || t >= lt[i]));
      hls.forEach(h => { const p = h.t0 === undefined || t < h.t0 ? 0 : E.back(seg(t, h.t0, h.t0 + 0.3)); const f = h.t1 !== undefined ? 1 - seg(t, h.t1, h.t1 + 0.25) : 1; h.r.setAttribute('transform', `translate(${h.x} ${h.y}) scale(${Math.max(0.0001, p)} 1)`); h.r.setAttribute('opacity', (p > 0.01 ? f : 0).toFixed(3)); });
    },
  };
}
const findAll = (lines, tok) => { const out = []; lines.forEach((l, li) => { let i = -1; while ((i = l.indexOf(tok, i + 1)) >= 0) out.push({ li, s: i, n: tok.length }); }); return out; };
const arrowDown = (g, x, y0, y1, color = C.navy) => { const a = el('g', {}, g); el('path', { d: `M${x} ${y0}V${y1 - 14}`, stroke: color, 'stroke-width': 8, 'stroke-linecap': 'round', fill: 'none' }, a); el('path', { d: `M${x - 18} ${y1 - 24}L${x} ${y1}L${x + 18} ${y1 - 24}`, stroke: color, 'stroke-width': 8, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', fill: 'none' }, a); return a; };
const slideUp = (e, t, t0, d = 0.45, from = 700, x = 0, y = 0) => { const p = seg(t, t0, t0 + d); op(e, t < t0 ? 0 : 1); e.setAttribute('transform', `translate(${x} ${y + from * (1 - E.out(p))})`); return p; };
const rowIcon = (g, kind, str, o) => {         // ✓/✗ vẽ bằng nét + chữ; cả hàng căn tại cx, trái-căn theo left chung nếu o.left
  const m = ink(str, o.size, o.fam, o.w, o.fam === 'mono' ? MONO_LS : 0), iw = o.iw || 44, gap = 18, tot = iw + gap + m.w, left = o.left ?? (o.cx - tot / 2);
  const ic = kind === 'ok' ? tick(g, left + iw / 2, o.y - o.size * 0.32, iw * 0.9, C.teal) : cross(g, left + iw / 2, o.y - o.size * 0.32, iw * 0.8, C.navy);
  const t = T(g, str, { x: left + iw + gap, al: 'l', y: o.y, size: o.size, fam: o.fam, w: o.w, id: o.id, grp: 'row', tdone: o.tdone }); return { ic, t, tot, left };
};

// ───────── S1 hook 0–8,79 ─────────
const ZOOM = { x: CX, y: 960, t: 0 };
scene(world, 0, CUTS[0], g => {
  pageBg(g); dots(g, 1, () => halftone(g, { color: C.mustard, step: 24, angle: 30, f: radial(CX, 820, 500, 1.6, 0.8), maxK: 0.6 }).setAttribute('class', 'mul'));
  const ch = chip(g, TX.chip_demo, { y: 262, id: 'chip1', tdone: 0 });
  const tsz = fit(TX.title_hook, 130, 700, 'serif'), title = chars(g, TX.title_hook, { x: CX, y: 470, size: tsz, fam: 'serif', shadow: { fill: C.cobalt, dx: 8, dy: 8 }, id: 'title1', grp: 'title' }); regChars(title, 0);
  const cd = card(g, 180, 560, 720, 340, { bar: TX.tab_terminal });
  const sai = ON.t1_sai[0];
  const T0 = K.b1_the - 0.46;
  const hlTags = [['<p>', 0], ['<b>', 1], ['</b>', 2], ['</p>', 3]].map(([tk, i]) => ({ li: 1, s: sai.indexOf(tk, tk === '</p>' ? sai.indexOf('</b>') + 4 : 0), n: tk.length, t0: T0 + i * 0.15 }));
  const code = codeBlock(g, [ON.t1_in[0], ON.t1_sai[0]], { y1: 660, id: 'h', hl: hlTags });
  // chú giải: thẻ = màu vàng, chữ = giấy; đối xứng quanh x=540
  const lgY = 776, lg1 = chip(g, TX.legend_the, { cx: CX - 112, y: lgY, h: 58, size: 32, fill: C.mustard, color: C.navy, stroke: true, noShadow: true, grp: 'legend', id: 'lg1', tdone: K.b1_the + 0.7 });
  const lg2 = chip(g, TX.legend_chu, { cx: CX + 112, y: lgY, h: 58, size: 32, fill: C.card, color: C.navy, stroke: true, noShadow: true, grp: 'legend', id: 'lg2', tdone: K.b1_the + 0.95 });
  const st = stampEl(g, TX.stamp1, { size: 120, color: C.red, id: 'stamp1' });
  anim(K.b1_the + 0.3, 0.5); anim(K.b1_the + 0.55, 0.5); anim(K.stamp1 - 0.1, 0.55);
  ev(0.05, 'page'); ev(K.stamp1, 'stamp', { big: 1 }); [0, 1, 2, 3].forEach(i => ev(T0 + i * 0.15, 'ting', { p: 76 + i * 2 })); ev(K.b1_the + 0.3, 'pop', { p: 79 }); ev(K.b1_the + 0.55, 'pop', { p: 83 });
  [0, 1].forEach(i => ev(0.3 + i * 0.2, 'key'));
  return t => {
    code.update(t); const q = (t0, d = .4) => pop(t, t0, d);
    [[lg1, K.b1_the + 0.3], [lg2, K.b1_the + 0.55]].forEach(([l, t0]) => { const p = q(t0); op(l.g, t < t0 ? 0 : 1); l.g.setAttribute('transform', `translate(${CX} ${lgY + 29}) scale(${lerp(.5, 1, p).toFixed(3)}) translate(${-CX} ${-lgY - 29})`); });
    // chip "Demo · in ra terminal" nháy một lần (5,7 s)
    op(ch.g, t > 5.7 && t < 6.2 ? 0.4 : 1);
    stampAnim(st, t, K.stamp1, CX, 1085, -8);
  };
});
// ───────── S2 định nghĩa ─────────
scene(world, CUTS[0], CUTS[1], g => {
  const t0 = CUTS[0]; pageBg(g); dots(g, 0.9); const chp = chapter(g, TX.chip_def, t0 + 0.2);
  const title = chars(g, TX.title_xss, { x: CX, y: 490, size: 150, fam: 'serif', shadow: { fill: C.cobalt, dx: 8, dy: 8 }, id: 'title2', grp: 'title' }); const tT = K.beat2; regChars(title, charsDone(title, tT, 0.08));
  const A = el('g', {}, g), cA = card(A, 180, 560, 720, 180); T(A, TX.card_a, { x: CX, y: 650 + 19, size: fit(TX.card_a, 54, 620, 'sans'), id: 'cardA', grp: 'cardA', tdone: K.b2_kd + 0.5 });
  const arrow = arrowDown(g, CX, 744, 896);
  const lab = chip(g, TX.arrow_label, { cx: CX, y: 790, h: 60, size: 34, fill: C.card, color: C.navy, stroke: true, noShadow: true, grp: 'pill', id: 'lab2', tdone: K.b2_src + 0.5 });
  const B = el('g', {}, g), cB = card(B, 180, 900, 720, 180, { fill: C.navy, shadow: C.cobalt }); T(B, TX.card_b, { x: CX, y: 990 + 26, size: 72, fam: 'mono', w: 800, fill: C.card, id: 'cardB', grp: 'cardB', tdone: K.b2_code });
  const src = chip(g, TX.src_owasp, { cx: CX, y: 1160, h: 60, size: 32, fill: C.card, color: C.navy, stroke: true, noShadow: true, grp: 'src', id: 'src2', tdone: K.b2_code + 0.6 });
  const tA = K.b2_kd - 0.25, tAr = K.b2_src, tB = K.b2_code - 0.3, tS = K.b2_code + 0.1;
  [tT + 1, tA, tAr, tAr + 0.15, tB, tS].forEach(a => anim(a, 0.6));
  ev(tT, 'pop', { p: 72 }); ev(tT + 0.08, 'pop', { p: 74 }); ev(tT + 0.16, 'pop', { p: 77 }); ev(tA, 'page'); ev(tAr, 'whoosh'); ev(tB, 'thud'); ev(tS, 'ting', { p: 79 });
  return t => {
    chp(t); charsPop(title, t, tT, 0.08);
    slideUp(A, t, tA, 0.45, 800);
    const pa = seg(t, tAr, tAr + 0.35); op(arrow, pa > 0 ? 1 : 0); arrow.setAttribute('transform', `translate(0 ${-30 * (1 - E.out(pa))})`); arrow.setAttribute('opacity', pa);
    const pl = pop(t, tAr + 0.15, 0.35); op(lab.g, t < tAr + 0.15 ? 0 : 1); lab.g.setAttribute('transform', `translate(${CX} 820) scale(${lerp(.6, 1, pl).toFixed(3)}) translate(${-CX} -820)`);
    const pb = seg(t, tB, tB + 0.3), sq = 1 + 0.12 * Math.sin(pb * Math.PI) * (1 - pb); op(B, t < tB ? 0 : 1);
    B.setAttribute('transform', `translate(${CX} ${990}) scale(${(1 / sq).toFixed(3)} ${sq.toFixed(3)}) translate(${-CX} -990) translate(0 ${-500 * (1 - E.back(pb)) * (pb < 1 ? 1 : 0)})`);
    const ps = pop(t, tS, 0.4); op(src.g, t < tS ? 0 : 1); src.g.setAttribute('transform', `translate(${CX} 1190) scale(${lerp(.5, 1, ps).toFixed(3)}) translate(${-CX} -1190)`);
  };
});
// ───────── S3 code sai + B4 lật trang ─────────
const FLIP = K.flip;
scene(world, CUTS[1], CUTS[2], g => {
  const t0 = CUTS[1]; pageBg(g); dots(g, 1); const chp = chapter(g, TX.chip_sai, t0 + 0.2);
  // --- trang A (trước lật) ---
  const PA = el('g', {}, g), tCode = t0 + 0.15, tTerm = K.beat3 + 2.75;
  const ccd = card(PA, 180, 380, 720, 252, { bar: TX.tab_py });
  const code = codeBlock(PA, ON.code_sai, { y1: 380 + 44 + 18 + 40, t0: tCode + 0.35, cps: 50, id: 'cs', hl: [{ ...findAll(ON.code_sai, '{c}')[0], t0: K.b3_fstr, t1: tTerm }] });
  const ar = arrowDown(PA, CX, 640, 694);
  const TERM_Y = 700, term = el('g', {}, PA); card(term, 180, TERM_Y, 720, 230, { bar: TX.tab_terminal });
  const L1 = TERM_Y + 44 + 18 + 40, tin = tTerm + 0.35, tsai = tTerm + 0.95;
  const tcode = codeBlock(term, [ON.t1_in[0], ON.t1_sai[0]], { y1: L1, t0: tin, cps: 38, id: 'ts', gap: 0.25, hl: ['<b>', '</b>'].map((tk, i) => ({ li: 1, s: ON.t1_sai[0].indexOf(tk), n: tk.length, t0: K.b3_ng + i * 0.3 })) });
  // dấu ngoặc bao <b>hi</b> trong <p>…</p>
  const sai = ON.t1_sai[0], bs = sai.indexOf('<b>'), be = sai.indexOf('</b>') + 4, bx0 = tcode.origin + bs * tcode.adv - 2, bx1 = tcode.origin + be * tcode.adv + 2, by = L1 + 56 + 16, bm = (bx0 + bx1) / 2;
  const brace = el('path', { d: `M${bx0} ${by}q0 14 14 14H${bm - 14}q10 0 14 12q4 -12 14 -12H${bx1 - 14}q14 0 14 -14`, fill: 'none', stroke: C.navy, 'stroke-width': 5, 'stroke-linecap': 'round' }, term);
  const lab = chip(PA, TX.lab_part, { cx: CX, y: 990, h: 70, size: fit(TX.lab_part, 34, 640, 'sans'), fill: C.card, color: C.navy, stroke: true, noShadow: true, grp: 'pill', id: 'lab3', tdone: K.b3_du + 0.75 });
  // --- trang B (sau lật): code thu nhỏ mờ, terminal 4 dòng, nhãn "Ví dụ giả định" ---
  const PB = el('g', {}, g);
  const mini = el('g', { opacity: .5 }, PB); card(mini, 180, 380, 720, 64, {}); const mcode = codeBlock(mini, [ON.code_sai[2]], { y1: 380 + 41, id: 'mini' });
  const T2 = 480, term2 = el('g', {}, PB); card(term2, 180, T2, 720, 308, { bar: TX.tab_terminal });
  const lines2 = [ON.t2_in[0], ON.t2_in[1], ON.t2_sai[0], ON.t2_sai[1]], tt2 = FLIP + 0.75;
  const hl2 = [...findAll(lines2, '<script>'), ...findAll(lines2, '</script>')].map((h, i) => ({ ...h, t0: FLIP + 1.7 + i * 0.12 }));
  const code2 = codeBlock(term2, lines2, { y1: T2 + 44 + 18 + 40, t0: tt2, cps: 42, gap: 0.12, id: 't2', hl: hl2 });
  const LB = el('g', {}, PB), lbY = 850, lbH = 140; card(LB, 220, lbY, 640, lbH, { fill: C.card, r: 16 });
  T(LB, TX.lab_assume[0], { x: CX, y: lbY + 52, size: 38, id: 'lab4a', grp: 'pill', tdone: FLIP + 0.6 }); T(LB, TX.lab_assume[1], { x: CX, y: lbY + 108, size: 34, w: 800, id: 'lab4b', grp: 'pill', tdone: FLIP + 0.6 });
  const ul = el('rect', { x: CX - 150, y: lbY + 118, width: 300, height: 6, fill: C.mustard }, LB);
  [tCode, tTerm, K.b3_du + 0.3].forEach(a => anim(a, 0.6));
  ev(tCode + 0.35, 'key'); for (let i = 0; i < 8; i++) ev(tCode + 0.4 + i * 0.16, 'key'); ev(K.b3_fstr, 'ting', { p: 80 }); ev(tTerm, 'page'); for (let i = 0; i < 6; i++) ev(tin + i * 0.08, 'key'); for (let i = 0; i < 8; i++) ev(tsai + i * 0.07, 'key'); ev(K.b3_ng, 'ting', { p: 78 }); ev(K.b3_ng + 0.3, 'ting', { p: 81 }); ev(K.b3_du, 'whoosh'); ev(FLIP, 'flip'); ev(FLIP + 0.25, 'stamp', { big: 0 }); for (let i = 0; i < 12; i++) ev(tt2 + i * 0.2, 'key'); ev(FLIP + 1.7, 'ting', { p: 77 });
  return t => {
    chp(t); const flipping = t >= FLIP && t < FLIP + 0.35;
    show(PA, t < FLIP + 0.17); show(PB, t >= FLIP + 0.17);
    if (t < FLIP + 0.17) {
      const kf = seg(t, FLIP, FLIP + 0.17), sy = 1 - E.in(kf); PA.setAttribute('transform', `translate(0 380) scale(1 ${Math.max(0.001, sy).toFixed(4)}) translate(0 -380)`);
      slideUp(ccd.g, t, tCode, 0.45, 900); code.update(t);
      const pa = seg(t, tTerm - 0.4, tTerm - 0.05); op(ar, pa); const pt = pop(t, tTerm, 0.4); op(term, t < tTerm ? 0 : 1); term.setAttribute('transform', `translate(${CX} ${TERM_Y + 115}) scale(${lerp(.6, 1, pt).toFixed(3)}) translate(${-CX} ${-TERM_Y - 115})`);
      tcode.update(t); const pb = seg(t, K.b3_du - 0.05, K.b3_du + 0.3); op(brace, pb); const pl = pop(t, K.b3_du + 0.3, 0.35); op(lab.g, t < K.b3_du + 0.3 ? 0 : 1); lab.g.setAttribute('transform', `translate(${CX} 1025) scale(${lerp(.6, 1, pl).toFixed(3)}) translate(${-CX} -1025)`);
      // code highlight của mã sai chỉ giữ tới khi terminal vào (xử lý trong hl.t1)
    } else {
      const kb = seg(t, FLIP + 0.17, FLIP + 0.35), sy = E.out(kb); PB.setAttribute('transform', `translate(0 380) scale(1 ${Math.max(0.001, sy).toFixed(4)}) translate(0 -380)`);
      code2.update(t); const pl = pop(t, FLIP + 0.3, 0.3); op(LB, t < FLIP + 0.3 ? 0 : 1); LB.setAttribute('transform', `translate(${CX} ${lbY + 62}) rotate(${(-2 * (1 - pl)).toFixed(2)}) scale(${lerp(.7, 1, pl).toFixed(3)}) translate(${-CX} ${-lbY - 62})`);
      // nhãn nháy một lần ở "không chạy"
      const bl = seg(t, K.b4_khong - 0.1, K.b4_khong + 0.35); if (bl > 0 && bl < 1) LB.setAttribute('transform', `translate(${CX} ${lbY + 62}) scale(${(1 + 0.05 * Math.sin(bl * Math.PI)).toFixed(3)}) translate(${-CX} ${-lbY - 62})`);
      op(ul, t > K.b4_khong - 0.15 ? 1 : 0);
    }
  };
});
// ───────── S4 cách sửa ─────────
scene(world, CUTS[2], CUTS[3], g => {
  const t0 = CUTS[2]; pageBg(g); dots(g, 0.8); const chp = chapter(g, TX.chip_fix, t0 + 0.2);
  const code = el('g', {}, g), tc = t0 + 0.2; card(code, 180, 370, 720, 364, { bar: TX.tab_py });
  const hlTok = findAll(ON.code_dung.map(l => l.startsWith('↪') ? l.slice(1) : l), '{html.escape(c)}')[0], tTerm = K.b5_html + 0.9, tZoom = 35.6;
  const cb = codeBlock(code, ON.code_dung, { y1: 370 + 44 + 18 + 40, t0: tc + 0.5, cps: 50, gap: 0.05, id: 'cd', hl: [{ ...hlTok, t0: K.b5_html - 0.2, t1: K.b5_ky + 0.4 }] });
  const term = el('g', {}, g); card(term, 180, 756, 720, 252, { bar: TX.tab_terminal });
  const lines = [ON.t1_in[0], ...ON.t1_dung], tTy = tTerm + 0.5;
  const hl = [...findAll(lines, '&lt;'), ...findAll(lines, '&gt;')].sort((a, b) => a.li - b.li || a.s - b.s).map((h, i) => ({ ...h, t0: K.b5_ky + 0.5 + i * 0.1 }));
  const tb = codeBlock(term, lines, { y1: 756 + 44 + 18 + 40, t0: tTy, cps: 40, gap: 0.2, id: 'td', hl });
  // chú thích hai dòng, đối xứng quanh 540
  const n1 = el('g', {}, g), n2 = el('g', {}, g), mk = (parent, parts, y, id) => { const mm = parts.map((p, i) => ink(p, 32, i === 1 ? 'sans' : 'mono', i === 1 ? 800 : 800, i === 1 ? 0 : MONO_LS)); const w = mm.reduce((a, m) => a + m.adv, 0) + 64; rr(parent, CX - 255 + 6, y + 6, 510, 56, 12, { fill: C.cobalt, class: 'mul' }); rr(parent, CX - 255, y, 510, 56, 12, { fill: C.card, stroke: C.navy, 'stroke-width': 5 }); return R(parent, [{ s: parts[0], fam: 'mono' }, { s: parts[1], fam: 'sans', w: 800 }, { s: parts[2], fam: 'mono' }], { x: CX, y: y + 38, size: 32, id, grp: 'pill', ctr: true, tdone: 36.9 + 0.7 }); };
  const tN = 36.9; mk(n1, TX.note_lt, 1052, 'note1'); mk(n2, TX.note_gt, 1126, 'note2');
  [tc, tTerm, tN, tN + 0.2].forEach(a => anim(a, 0.6));
  ev(tc, 'page'); for (let i = 0; i < 12; i++) ev(tc + 0.55 + i * 0.17, 'key'); ev(K.b5_html - 0.2, 'ting', { p: 78 }); ev(tTerm, 'page'); for (let i = 0; i < 7; i++) ev(tTy + i * 0.2, 'key'); hl.forEach((h, i) => ev(h.t0, 'ting', { p: 74 + i })); ev(tZoom, 'whoosh'); ev(tN, 'pop', { p: 79 }); ev(tN + 0.2, 'pop', { p: 83 });
  // tâm snap zoom: &lt;b&gt; trên dòng DUNG thứ nhất
  const zl = 1, zx = tb.origin + (lines[1].indexOf('&lt;') + 9) * tb.adv, zy = 756 + 44 + 18 + 40 + 56 * 1 - 12; ZOOM.x = CX; ZOOM.y = zy; ZOOM.t = tZoom;
  return t => {
    chp(t); slideUp(code, t, tc, 0.45, 900); cb.update(t);
    const pt = pop(t, tTerm, 0.4); op(term, t < tTerm ? 0 : 1); term.setAttribute('transform', `translate(${CX} 882) scale(${lerp(.6, 1, pt).toFixed(3)}) translate(${-CX} -882)`); tb.update(t);
    [[n1, tN], [n2, tN + 0.2]].forEach(([n, a]) => { const p = pop(t, a, 0.4); op(n, t < a ? 0 : 1); n.setAttribute('transform', `translate(${CX} 1100) scale(${lerp(.6, 1, p).toFixed(3)}) translate(${-CX} -1100)`); });
  };
});
// ───────── S5 đúng ngữ cảnh ─────────
scene(world, CUTS[3], CUTS[4], g => {
  const t0 = CUTS[3]; pageBg(g); dots(g, 0.75); const chp = chapter(g, TX.chip_ctx, t0 + 0.2);
  const band = el('g', {}, g), tB = t0 + 0.25; card(band, 220, 380, 640, 90, { r: 14 });
  const row = rowIcon(band, 'no', TX.band_ctx, { cx: CX, y: 380 + 59, size: 34, fam: 'sans', w: 800, id: 'bandctx', tdone: tB + 0.5, iw: 40 });
  const strike = el('rect', { x: row.left + 52 - 4, y: 380 + 59 - 12, width: row.tot - 40 - 18 + 8, height: 5, fill: C.navy }, band); strike.remove();
  const cells = [[180, 540], [550, 540], [180, 750], [550, 750]], times = [K.b6_than, K.b6_tt, K.b6_js, K.b6_url].map(x => x - 0.1);
  const grid = TX.grid.map((s, i) => { const [x, y] = cells[i], cg = el('g', {}, g), tg = el('g', {}, g); card(cg, x, y, 350, 190, { r: 14 });
    const clip = 'cc' + i; const cp = el('clipPath', { id: clip }, cg); rr(cp, x + 3, y + 3, 344, 184, 12);
    const d = el('g', { 'clip-path': `url(#${clip})` }, cg); halftone(d, { x0: x, y0: y, w: 350, h: 190, step: 22, angle: [15, 30, 45, 70][i], color: [C.cobalt, C.mustard, C.teal, C.cobalt][i], f: radial(i % 2 ? x + 350 : x, i < 2 ? y : y + 190, 120, 1.2, 0.9), maxK: .62 });
    T(tg, s, { x: x + 175, y: y + 95 + 16, size: 44, id: 'cell' + i, grp: 'cell', tdone: times[i] + 0.4, ctr: false }); return { g: cg, t: tg, cx: x + 175, cy: y + 95 }; });
  const src = chip(g, TX.src_mitre, { cx: CX, y: 1010, h: 60, size: 32, fill: C.card, color: C.navy, stroke: true, noShadow: true, grp: 'src', id: 'src5', tdone: K.b6_mitre + 0.6 });
  const hiG = el('g', {}, g); const hi = rr(hiG, 168, 528, 744, 424, 20, { fill: 'none', stroke: C.mustard, 'stroke-width': 10 });
  [tB, ...times, K.b6_mitre + 0.1, K.b6_hq].forEach(a => anim(a, 0.6));
  ev(tB, 'whoosh'); ev(tB + 0.3, 'thud'); times.forEach((x, i) => ev(x + 0.1, 'pluck', { p: 72 + i * 3 })); ev(K.b6_mitre + 0.1, 'ting', { p: 79 }); ev(K.b6_hq, 'ting', { p: 84 });
  return t => {
    chp(t); const p = seg(t, tB, tB + 0.35); op(band, t < tB ? 0 : 1); band.setAttribute('transform', `translate(0 ${-140 * (1 - E.back(p)) * (p < 1 ? 1 : 0)})`);
    strike.setAttribute('transform', `translate(${row.left + 48} 0) scale(${E.out(seg(t, tB + 0.5, tB + 0.85)).toFixed(3) || 0.0001} 1) translate(${-(row.left + 48)} 0)`); op(strike, t > tB + 0.5 ? 1 : 0);
    const tg0 = tB + 0.35, pg = pop(t, tg0, 0.4); grid.forEach((c, i) => { op(c.g, t < tg0 ? 0 : 1); c.g.setAttribute('transform', `translate(${CX} 745) scale(${lerp(.5, 1, pg).toFixed(3)}) translate(${-CX} -745)`); const q = pop(t, times[i], 0.4); op(c.t, t < times[i] ? 0 : 1); c.t.setAttribute('transform', `translate(${c.cx} ${c.cy}) scale(${lerp(.4, 1, q).toFixed(3)}) translate(${-c.cx} ${-c.cy})`); });
    const ps = pop(t, K.b6_mitre + 0.1, 0.4); op(src.g, t < K.b6_mitre + 0.1 ? 0 : 1); src.g.setAttribute('transform', `translate(${CX} 1040) scale(${lerp(.5, 1, ps).toFixed(3)}) translate(${-CX} -1040)`);
    const fl = seg(t, K.b6_hq - 0.05, K.b6_hq + 0.35); op(hiG, fl > 0 && fl < 1 ? Math.sin(fl * Math.PI) : 0);
  };
});
// ───────── S6 công cụ ─────────
scene(world, CUTS[4], CUTS[5], g => {
  const t0 = CUTS[4]; pageBg(g); dots(g, 0.7); const chp = chapter(g, TX.chip_tool, t0 + 0.2);
  const A = el('g', {}, g), tA = t0 + 0.25; card(A, 180, 380, 720, 320);
  T(A, TX.j_name, { x: CX, y: 380 + 95, size: 64, id: 'jname', grp: 'cardA', tdone: tA + 0.5 });
  T(A, TX.j_code, { x: CX, y: 380 + 175, size: 48, fam: 'mono', w: 800, id: 'jcode', grp: 'cardA', tdone: K.b7_auto + 0.5 });
  const tag = el('g', {}, A); const tm = ink(TX.j_tag, 36, 'sans', 900); const tw = tm.w + 60; rr(tag, CX - tw / 2 + 5, 600 + 5, tw, 62, 12, { fill: C.navy, opacity: .35 }); rr(tag, CX - tw / 2, 600, tw, 62, 12, { fill: C.mustard, stroke: C.navy, 'stroke-width': 5 }); T(tag, TX.j_tag, { x: CX, y: 600 + 44, size: 36, id: 'jtag', grp: 'cardA', tdone: K.b7_bat + 0.6 });
  const B = el('g', {}, g), tBt = K.b7_js - 0.6; card(B, 180, 740, 720, 380);
  T(B, TX.js_name, { x: CX, y: 740 + 95, size: 64, id: 'jsname', grp: 'cardB', tdone: tBt + 0.5 });
  T(B, TX.js_cond, { x: CX, y: 740 + 162, size: 34, w: 800, id: 'jscond', grp: 'cardB', tdone: tBt + 0.5 });
  const rm = Math.max(ink(TX.js_ok, 44, 'mono', 800, MONO_LS).w, ink(TX.js_bad, 44, 'mono', 800, MONO_LS).w), left = CX - (44 + 18 + rm) / 2;
  const okG = el('g', {}, B), badG = el('g', {}, B);
  const ok = rowIcon(okG, 'ok', TX.js_ok, { left, y: 740 + 235, size: 44, fam: 'mono', w: 800, id: 'jsok', tdone: K.b7_tc + 0.5 });
  const bad = rowIcon(badG, 'no', TX.js_bad, { left, y: 740 + 315, size: 44, fam: 'mono', w: 800, id: 'jsbad', tdone: K.b7_ih + 0.5 });
  const bm = ink(TX.js_bad, 44, 'mono', 800, MONO_LS), strike = el('rect', { x: left + 62 - 4, y: 740 + 315 - 14, width: bm.w + 8, height: 5, fill: C.navy }, badG);
  [tA, tBt, K.b7_bat, K.b7_tc, K.b7_ih, K.b7_ih + 0.4].forEach(a => anim(a, 0.6));
  ev(tA, 'whoosh'); ev(tA + 0.3, 'thud'); ev(K.b7_auto, 'key'); ev(K.b7_bat + 0.1, 'stamp', { big: 0 }); ev(tBt, 'whoosh'); ev(tBt + 0.35, 'thud'); ev(K.b7_tc, 'pop', { p: 79 }); ev(K.b7_ih, 'pop', { p: 70 });
  return t => {
    chp(t); slideUp(A, t, tA, 0.45, 800);
    const pt = pop(t, K.b7_bat + 0.1, 0.3); op(tag, t < K.b7_bat + 0.1 ? 0 : 1); tag.setAttribute('transform', `translate(${CX} 631) rotate(${(-4 * (t > K.b7_bat + 0.4 ? 1 : pt)).toFixed(2)}) scale(${lerp(2, 1, E.in(seg(t, K.b7_bat, K.b7_bat + .1))).toFixed(3)}) translate(${-CX} -631)`);
    slideUp(B, t, tBt, 0.45, 900);
    const po = pop(t, K.b7_tc, 0.35); op(okG, t < K.b7_tc ? 0 : 1); okG.setAttribute('transform', `translate(${CX} ${740 + 235}) scale(${lerp(.6, 1, po).toFixed(3)}) translate(${-CX} ${-740 - 235})`);
    const pb = pop(t, K.b7_ih, 0.35); op(badG, t < K.b7_ih ? 0 : 1); badG.setAttribute('transform', `translate(${CX} ${740 + 315}) scale(${lerp(.6, 1, pb).toFixed(3)}) translate(${-CX} ${-740 - 315})`);
    strike.setAttribute('transform', `translate(${left + 58} 0) scale(${Math.max(0.0001, E.out(seg(t, K.b7_ih + 0.4, K.b7_ih + 0.7))).toFixed(3)} 1) translate(${-(left + 58)} 0)`);
  };
});
// ───────── S7 lọc input ─────────
scene(world, CUTS[5], CUTS[6], g => {
  const t0 = CUTS[5]; pageBg(g); dots(g, 0.55, () => halftone(g, { color: C.mustard, step: 24, angle: 30, f: radial(CX, 1120, 380, 1.3, 0.65), maxK: 0.6 }).setAttribute('class', 'mul'));
  const chp = chapter(g, TX.chip_filter, t0 + 0.2);
  const ts = Math.min(...TX.t_filter.map(s => fit(s, 104, 700, 'serif')));
  const h1 = chars(g, TX.t_filter[0], { x: CX, y: 490, size: ts, fam: 'serif', shadow: { fill: C.cobalt, dx: 8, dy: 8 }, id: 'tf1', grp: 'title' }), h2 = chars(g, TX.t_filter[1], { x: CX, y: 610, size: ts, fam: 'serif', shadow: { fill: C.cobalt, dx: 8, dy: 8 }, id: 'tf2', grp: 'title' });
  const tH = t0 + 0.15; regChars(h1, charsDone(h1, tH, 0.05)); regChars(h2, charsDone(h2, tH + h1.items.length * 0.05, 0.05));
  const band = el('g', {}, g), tB = K.b8_kdd - 0.2; card(band, 240, 700, 600, 90); const row = rowIcon(band, 'no', TX.band_filter, { cx: CX, y: 700 + 59, size: 34, fam: 'sans', w: 800, id: 'bandf', tdone: tB + 0.5, iw: 40 });
  const strike = el('rect', { x: row.left + 52 - 4, y: 700 + 59 - 12, width: row.tot - 40 - 18 + 8, height: 5, fill: C.navy }, band); strike.remove();
  const src = chip(g, TX.src_owasp_mitre, { cx: CX, y: 860, h: 60, size: 32, fill: C.card, color: C.navy, stroke: true, noShadow: true, grp: 'src', id: 'src7', tdone: K.b8_sc + 0.5 });
  anim(tH, 1.6); [tB, K.b8_sc - 0.1].forEach(a => anim(a, 0.9));
  ev(tH, 'thud'); ev(tB, 'whoosh'); ev(tB + 0.3, 'stamp', { big: 0 }); ev(K.b8_sc - 0.2, 'ting', { p: 72 });
  return t => {
    chp(t); charsPop(h1, t, tH, 0.05); charsPop(h2, t, tH + h1.items.length * 0.05, 0.05);
    const p = seg(t, tB, tB + 0.35); op(band, t < tB ? 0 : 1); band.setAttribute('transform', `translate(0 ${-120 * (1 - E.back(p)) * (p < 1 ? 1 : 0)})`);
    strike.setAttribute('transform', `translate(${row.left + 48} 0) scale(${Math.max(0.0001, E.out(seg(t, tB + 0.5, tB + 0.85))).toFixed(3)} 1) translate(${-(row.left + 48)} 0)`);
    const ps = pop(t, K.b8_sc - 0.1, 0.4); op(src.g, t < K.b8_sc - 0.1 ? 0 : 1); src.g.setAttribute('transform', `translate(${CX} 890) scale(${lerp(.5, 1, ps).toFixed(3)}) translate(${-CX} -890)`);
  };
});
// ───────── S8 hai lớp ─────────
scene(world, CUTS[6], CUTS[7], g => {
  const t0 = CUTS[6]; pageBg(g); dots(g, 0.55); const chp = chapter(g, TX.chip_layer, t0 + 0.2);
  const L2 = el('g', {}, g), tL2 = K.b9_csp - 0.2; card(L2, 180, 700, 720, 200, { fill: C.shade, dash: true });
  T(L2, TX.layer2, { x: CX, y: 700 + 118, size: 44, id: 'l2', grp: 'slab2', tdone: tL2 + 0.5 });
  const hi = rr(L2, 180, 700, 720, 200, 14, { fill: 'none', stroke: C.mustard, 'stroke-width': 12 });
  const L1 = el('g', {}, g), tL1 = t0 + 0.2; card(L1, 180, 420, 720, 220); T(L1, TX.layer1[0], { x: CX, y: 420 + 92, size: 44, id: 'l1a', grp: 'slab1', tdone: tL1 + 0.5 }); T(L1, TX.layer1[1], { x: CX, y: 420 + 160, size: 44, id: 'l1b', grp: 'slab1', tdone: tL1 + 0.5 });
  const crack = el('path', { d: 'M868 424L840 478L866 520L836 572L858 636', fill: 'none', stroke: C.navy, 'stroke-width': 6, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, L1);
  const NT = el('g', {}, g), tN = K.b9_ck - 0.1; const l0 = TX.httponly[0] + ' ·', l1 = TX.httponly[1].replace(/^· /, ''), s = Math.min(34, 34 * 700 / ink(l0, 34, 'sans', 800).w);
  T(NT, l0, { x: CX, y: 1010, size: s, w: 800, id: 'ho1', grp: 'note', tdone: tN + 0.5 }); const r2 = T(NT, l1, { x: CX, y: 1070, size: s, w: 800, id: 'ho2', grp: 'note', tdone: K.b9_kn + 0.5 });
  const pre = l1.slice(0, l1.indexOf(TX.httponly_ul)), pm = ink(pre, s, 'sans', 800), um = ink(TX.httponly_ul, s, 'sans', 800), ux = r2.origin + pm.adv - um.abl * 0, uline = el('rect', { x: ux, y: 1080, width: um.adv, height: 7, fill: C.mustard }, NT);
  [tL1, tL2, tN, K.b9_tb, K.b9_kn].forEach(a => anim(a, 0.6));
  ev(tL1, 'thud'); ev(tL2, 'whoosh'); ev(tL2 + 0.3, 'pluck', { p: 67 }); ev(K.b9_tb, 'crack'); ev(K.b9_tb + 0.2, 'pluck', { p: 74 }); ev(tN, 'pop', { p: 79 }); ev(K.b9_kn, 'ting', { p: 72 });
  return t => {
    chp(t); const p1 = seg(t, tL1, tL1 + 0.4); op(L1, t < tL1 ? 0 : 1); L1.setAttribute('transform', `translate(0 ${-500 * (1 - E.back(p1)) * (p1 < 1 ? 1 : 0)})`);
    slideUp(L2, t, tL2, 0.45, 800); op(hi, seg(t, K.b9_tb, K.b9_tb + 0.25));
    const kc = seg(t, K.b9_tb, K.b9_tb + 0.4); crack.setAttribute('stroke-dasharray', '400'); crack.setAttribute('stroke-dashoffset', (400 * (1 - E.out(kc))).toFixed(1)); op(crack, kc > 0 ? 1 : 0);
    const pn = pop(t, tN, 0.4); op(NT, t < tN ? 0 : 1); NT.setAttribute('transform', `translate(${CX} 1040) scale(${lerp(.7, 1, pn).toFixed(3)}) translate(${-CX} -1040)`);
    const pu = seg(t, K.b9_kn, K.b9_kn + 0.35); uline.setAttribute('transform', `translate(${ux} 0) scale(${Math.max(0.0001, E.out(pu)).toFixed(3)} 1) translate(${-ux} 0)`);
  };
});
// ───────── S9 phán quyết ─────────
scene(world, CUTS[7], CUTS[8], g => {
  const t0 = CUTS[7]; pageBg(g); dots(g, 0.5); const chp = chapter(g, TX.chip_verdict, t0 + 0.2);
  const vs = fit(TX.verdict, 52, 640, 'sans'), vm = ink(TX.verdict, vs, 'sans', 900);
  const vline = el('g', {}, g); const tV = K.beat10 + 0.1;
  const vt = T(vline, TX.verdict, { x: CX, y: 460, size: vs, id: 'verdict', grp: 'verdict', tdone: tV + 0.9 });
  const st = stampEl(g, TX.stamp2, { size: 120, color: C.teal, id: 'stamp2' });
  const fr = el('g', {}, g), tF = K.b10_esc + 0.9, fm = ink(TX.esc_call, 56, 'mono', 800, MONO_LS), fw = fm.w + 110;
  rr(fr, CX - fw / 2 + 8, 760 + 8, fw, 120, 14, { fill: C.cobalt, class: 'mul' }); rr(fr, CX - fw / 2, 760, fw, 120, 14, { fill: C.card, stroke: C.navy, 'stroke-width': 7 }); rr(fr, CX - fw / 2 + 12, 772, fw - 24, 96, 8, { fill: 'none', stroke: C.navy, 'stroke-width': 3 });
  T(fr, TX.esc_call, { x: CX, y: 760 + 79, size: 56, fam: 'mono', w: 800, id: 'esc', grp: 'frame', tdone: tF + 0.5 });
  const nt = el('g', {}, g), tNt = K.b10_theo + 0.6; const NY = 1050, nw = 640, nh = 215;
  const sheet = el('g', { filter: 'url(#boil)' }, nt); rr(sheet, CX - nw / 2 + 8, NY - nh / 2 + 8, nw, nh, 6, { fill: C.navy, opacity: 0.28 }); rr(sheet, CX - nw / 2, NY - nh / 2, nw, nh, 6, { fill: C.mustard, stroke: C.navy, 'stroke-width': 5 });
  const ns = Math.min(38, 38 * 590 / ink(TX.note[1], 38, 'sans', 800).w); T(nt, TX.note[0], { x: CX, y: NY - 28, size: 42, id: 'note1', grp: 'noteS', tdone: tNt + 0.5 }); T(nt, TX.note[1], { x: CX, y: NY + 56, size: ns, w: 800, id: 'note2', grp: 'noteS', tdone: tNt + 0.5 });
  [K.stamp2 - 0.1, tF, tNt].forEach(a => anim(a, 0.6)); anim(tV, 1.0);
  ev(tV, 'key'); for (let i = 0; i < 10; i++) ev(tV + i * 0.08, 'key'); ev(K.stamp2, 'stamp', { big: 1 }); ev(tF, 'thud'); ev(tNt, 'page'); ev(tNt + 0.3, 'ting', { p: 81 });
  return t => {
    chp(t); const n = Math.floor(clamp((t - tV) / 0.9) * [...TX.verdict].length); vt.e.textContent = [...TX.verdict].slice(0, n).join('');
    stampAnim(st, t, K.stamp2, CX, 625, -6);
    const pf = pop(t, tF, 0.4); op(fr, t < tF ? 0 : 1); fr.setAttribute('transform', `translate(${CX} 820) scale(${lerp(.6, 1, pf).toFixed(3)}) translate(${-CX} -820)`);
    const pn = seg(t, tNt, tNt + 0.45); op(nt, t < tNt ? 0 : 1); nt.setAttribute('transform', `translate(${CX} ${NY}) rotate(${(3 * E.out(pn)).toFixed(2)}) translate(${-CX} ${-NY}) translate(0 ${400 * (1 - E.back(pn)) * (pn < 1 ? 1 : 0)})`);
  };
});
// ───────── S10 outro: hồ sơ vào ngăn kéo ─────────
scene(world, CUTS[8], DUR, g => {
  const t0 = CUTS[8]; pageBg(g); dots(g, 0.4);
  const DX = 200, DW = 680, tIn = K.beat11 + 0.2, tClose = K.beat11 + 1.6;
  const back = el('g', {}, g); card(back, DX, 640, DW, 480, { fill: C.shade });
  const folders = el('g', {}, g);
  const mk = (parent, x, y, fill) => { const fg = el('g', {}, parent); rr(fg, x, y, 118, 330, 8, { fill, stroke: C.navy, 'stroke-width': 5 }); rr(fg, x + 18 + (x % 3) * 12, y - 22, 50, 26, 6, { fill, stroke: C.navy, 'stroke-width': 5 }); return fg; };
  for (let i = 1; i < 7; i++) mk(folders, DX + 24 + i * 86 - 40, 700, C.card);
  const nf = el('g', {}, g); const nfi = mk(nf, DX + 24 + 0 * 86 - 40 + 40, 700, C.card); el('circle', { cx: DX + 24 + 40 + 59, cy: 760, r: 18, fill: 'none', stroke: C.teal, 'stroke-width': 7 }, nfi);
  const front = el('g', {}, g); card(front, DX, 800, DW, 320, { fill: C.card }); rr(front, CX - 90, 840, 180, 36, 18, { fill: C.shade, stroke: C.navy, 'stroke-width': 5 }); rr(front, CX - 130, 920, 260, 80, 8, { fill: C.paper, stroke: C.navy, 'stroke-width': 4 });
  T(g, TX.tts, { x: CX, y: 1262, size: 34, w: 800, id: 'tts', grp: 'tts', tdone: K.beat11 + 0.7 });
  [tIn, tClose].forEach(a => anim(a, 0.7));
  ev(t0 + 0.2, 'whoosh'); ev(tIn, 'drawer'); ev(tClose, 'drawer'); ev(tClose + 0.35, 'bell');
  return t => {
    const pn = seg(t, tIn, tIn + 0.55); op(nf, t < tIn ? 0 : 1); nf.setAttribute('transform', `translate(0 ${-600 * (1 - E.back(pn)) * (pn < 1 ? 1 : 0)})`);
    const pc = seg(t, tClose, tClose + 0.5); front.setAttribute('transform', `translate(0 ${(60 * (1 - E.back(pc))).toFixed(2)})`);
  };
});
// ───────── HUD/phụ đề/flash/camera ─────────
const CUES = TL.cues.filter(c => c.burn).map(c => buildCue(subsL, c)); CUES.forEach(c => show(c.g, false));
const WIPES = CUTS.map((c, i) => [c, [C.cobalt, C.mustard, C.teal, C.cobalt, C.mustard, C.cobalt, C.teal, C.mustard, C.navy][i]]); CUTS.forEach(c => ev(c - 0.3, 'whoosh'));
const wipeUpdate = makeWipe(wipeL, WIPES);
const SHAKES = [[K.stamp1, 16, 0.3], [K.stamp2, 14, 0.3], [K.b2_code - 0.3, 5, 0.2], [FLIP + 0.25, 6, 0.2], [CUTS[4] + 0.7, 4, 0.2]];
const BEAT = 60 / 96;
function render(t) {
  const frame = Math.round(t * FPS); boilT.setAttribute('seed', 1 + (Math.floor(t * 10) % 40));
  for (const s of scenes) { const on = t >= s.t0 && t < s.t1 || (s === scenes[scenes.length - 1] && t >= s.t0); show(s.g, on); if (on) s.update(t); }
  // phụ đề: giữ cụm thêm 0,12 s để không có khung rỗng ở ranh giới cụm
  const cue = CUES.filter(c => t >= c.c.t0 && t <= c.c.t1 + 0.12).pop();
  CUES.forEach(c => { const on = c === cue; show(c.g, on); if (on) { const p = pop(t, c.c.t0, 0.25); c.body.setAttribute('transform', `translate(${CX} 1430) scale(${lerp(.85, 1, Math.min(1.05, p)).toFixed(3)}) translate(${-CX} -1430)`); op(c.g, seg(t, c.c.t0, c.c.t0 + 0.08)); } });
  // camera: rung + nhịp đập + snap zoom
  let dx = 0, dy = 0; for (const [s0, a, d] of SHAKES) if (t >= s0 && t < s0 + d) { const k = 1 - (t - s0) / d; dx += a * k * k * Math.sin(t * 91 + s0); dy += a * k * k * Math.cos(t * 77 + s0 * 3); }
  const pulse = (t < K.sil1_a || t > K.sil1_b + 0.3) && t < CUTS[8] ? 1 + 0.006 * Math.exp(-((t % BEAT) / 0.07)) : 1;
  let zs = 1, zfx = 0, zfy = 0; const zt = ZOOM.t; const zin = seg(t, zt, zt + 0.25), zout = seg(t, zt + 1.05, zt + 1.35), zp = E.out(zin) * (1 - E.io(zout));
  let pull = t >= CUTS[8] ? 1 + 0.03 * (1 - E.out(seg(t, CUTS[8] + 0.2, CUTS[8] + 2.2))) : 1;
  const sz = 1 + 0.3 * zp, fx = lerp(ZOOM.x, CX, zp), fy = lerp(ZOOM.y, 960, zp), sp = pull * pulse;
  cam.setAttribute('transform', `translate(${dx.toFixed(2)} ${dy.toFixed(2)}) translate(${CX} 960) scale(${sp.toFixed(4)}) translate(${-CX} -960) translate(${(fx - sz * ZOOM.x).toFixed(2)} ${(fy - sz * ZOOM.y).toFixed(2)}) scale(${sz.toFixed(4)})`);
  let fl = 0; for (const [f0, a] of [[K.stamp1, 0.5], [K.stamp2, 0.4]]) if (t >= f0 && t < f0 + 0.14) fl = Math.max(fl, a * (1 - (t - f0) / 0.14)); op(flash, fl);
  op(fade, seg(t, DUR - 0.5, DUR)); wipeUpdate(t); drawFx(frame);
}
window.DUR = DUR; window.CUTS = CUTS; window.EV = EV; window.render = render;
window.TEXTS = t => { render(t); return collect(t); };
window.MOVING = t => ANIM.some(([a, b]) => t >= a && t < b) || CUTS.some(c => Math.abs(t - c) < 0.3) || (t >= FLIP - 0.02 && t < FLIP + 0.45) || (t >= ZOOM.t - 0.05 && t < ZOOM.t + 1.5) || (t > CUTS[8] && t < CUTS[8] + 2.4) || SHAKES.some(([s0, , d]) => t >= s0 && t < s0 + d + 0.05);
buildPaper(); render(parseFloat(new URLSearchParams(location.search).get('t') || '0')); window.READY = true;
