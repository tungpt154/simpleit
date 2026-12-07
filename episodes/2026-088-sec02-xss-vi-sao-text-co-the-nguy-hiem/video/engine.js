// engine.js - SEC-02 XSS (halftone-dossier, 1080x1920, 30 fps).
// Phần dùng lại từ engine của style (styles/halftone-dossier/demo/index.html: el/txt/tf, chars+charsPop, halftone, caption, stampEl+stampAnim, scene, dot wipe, buildPaper/drawFx),
// viết lại cho khổ dọc và ES module; thêm: đo chữ theo NÉT MỰC (actualBoundingBox), sổ hộp chữ (REG) cho check_center/check_layout, nhận diện ✓ ✗ ↪ bằng nét vẽ (font không có glyph).
export const NS = 'http://www.w3.org/2000/svg';
export const W = 1080, H = 1920, CX = 540, FPS = 30;
export const C = { paper: '#F2E8D0', card: '#FFF9EA', shade: '#E9DDBF', navy: '#1B2A4A', cobalt: '#2F5BD0', mustard: '#F2B705', red: '#D8452F', teal: '#1F8A7A' };
export const FF = { serif: "NSerif, 'Noto Serif'", sans: 'BVP', mono: 'JBM' };
export const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const seg = (t, a, b) => clamp((t - a) / (b - a));
export const lerp = (a, b, p) => a + (b - a) * p;
export const E = {
  out: p => 1 - Math.pow(1 - p, 3), in: p => p * p * p,
  io: p => p < .5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2,
  back: p => { const c = 1.9; return 1 + (c + 1) * Math.pow(p - 1, 3) + c * Math.pow(p - 1, 2); },
};
export const pop = (t, t0, d = 0.35) => t < t0 ? 0 : E.back(seg(t, t0, t0 + d));
export function rng(seed) { return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
export function el(tag, attrs = {}, parent) { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); if (parent) parent.appendChild(e); return e; }
export function tf(e, x = 0, y = 0, s = 1, r = 0, sy) { e.setAttribute('transform', `translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${r.toFixed(2)}) scale(${s.toFixed(4)} ${(sy ?? s).toFixed(4)})`); }
export function op(e, o) { e.setAttribute('opacity', clamp(o).toFixed(3)); }
export function show(e, v) { e.style.display = v ? '' : 'none'; }

// ───────── đo chữ bằng nét mực ─────────
const mctx = document.createElement('canvas').getContext('2d');
export function ink(str, size, fam, weight = 900, ls = 0) {
  mctx.font = `${weight} ${size}px ${FF[fam] || fam}`; mctx.letterSpacing = ls + 'px'; mctx.textAlign = 'left'; mctx.textBaseline = 'alphabetic';
  const m = mctx.measureText(str);
  return { adv: m.width, abl: m.actualBoundingBoxLeft, abr: m.actualBoundingBoxRight, asc: m.actualBoundingBoxAscent, desc: m.actualBoundingBoxDescent, w: m.actualBoundingBoxLeft + m.actualBoundingBoxRight };
}
const NOLIG = 'font-variant-ligatures:none;font-feature-settings:"liga" 0,"calt" 0,"clig" 0';
export const MONO_LS = 0.2;
export const ADV = (size) => ink('M', size, 'mono', 800, MONO_LS).adv;     // bước ô mono
// sổ hộp chữ: mỗi mục {el, x0,x1,y0,y1 (toạ độ cục bộ của el), id, grp, ctr, tdone, u}
export const REG = [];
export function reg(e, m, o) { REG.push({ el: e, x0: m.x0, x1: m.x1, y0: m.y0, y1: m.y1, id: o.id || m.text || '', text: m.text || '', grp: o.grp || 'txt', ctr: o.ctr ? CX : null, tdone: o.tdone ?? -1e9, u: !!o.u }); }

// T: một đoạn chữ, nét mực căn tại x. o: {x, y, size, fam, w, fill, ls, al:'c'|'l'|'r', id, grp, ctr, tdone, u, anchorBox:false}
export function T(parent, str, o) {
  const fam = o.fam || 'sans', weight = o.w ?? (fam === 'mono' ? 800 : 900), ls = o.ls ?? (fam === 'mono' ? MONO_LS : 0), al = o.al || 'c';
  const m = ink(str, o.size, fam, weight, ls);
  const origin = al === 'c' ? o.x + (m.abl - m.abr) / 2 : al === 'l' ? o.x + m.abl : o.x - m.abr;
  const e = el('text', { x: origin.toFixed(2), y: o.y, 'font-size': o.size, 'font-family': FF[fam], 'font-weight': weight, fill: o.fill || C.navy, style: fam === 'mono' ? NOLIG : '' }, parent);
  if (ls) e.setAttribute('letter-spacing', ls);
  if (o.cls) e.setAttribute('class', o.cls);
  e.textContent = str;
  const box = { x0: origin - m.abl, x1: origin + m.abr, y0: o.y - m.asc, y1: o.y + m.desc, text: str, w: m.w, origin, m };
  if (!o.noreg) reg(e, box, { ...o, ctr: o.ctr ?? (al === 'c') });
  return { e, ...box };
}
// R: nhiều đoạn (font/màu khác nhau) trên một dòng; cả dòng căn nét mực tại x. parts: [{s, fam, w, fill, size, ls}]
export function R(parent, parts, o) {
  const g = el('g', {}, parent), ms = parts.map(p => { const fam = p.fam || o.fam || 'sans', size = p.size || o.size, w = p.w ?? (fam === 'mono' ? 800 : 900), ls = p.ls ?? (fam === 'mono' ? MONO_LS : 0); return { p, fam, size, w, ls, m: ink(p.s, size, fam, w, ls) }; });
  let acc = 0; const pos = ms.map(q => { const x = acc; acc += q.m.adv; return x; });
  const last = ms.length - 1, inkL = -ms[0].m.abl, inkR = pos[last] + ms[last].m.abr, al = o.al || 'c';
  const x0 = al === 'c' ? o.x - (inkL + inkR) / 2 : al === 'l' ? o.x - inkL : o.x - inkR;
  const parts_el = ms.map((q, i) => { const e = el('text', { x: (x0 + pos[i]).toFixed(2), y: o.y, 'font-size': q.size, 'font-family': FF[q.fam], 'font-weight': q.w, fill: q.p.fill || o.fill || C.navy, style: q.fam === 'mono' ? NOLIG : '' }, g); if (q.ls) e.setAttribute('letter-spacing', q.ls); e.textContent = q.p.s; return e; });
  const asc = Math.max(...ms.map(q => q.m.asc)), desc = Math.max(...ms.map(q => q.m.desc));
  const box = { x0: x0 + inkL, x1: x0 + inkR, y0: o.y - asc, y1: o.y + desc, text: parts.map(p => p.s).join('') };
  if (!o.noreg) reg(g, box, { ...o, ctr: o.ctr ?? (al === 'c') });
  return { g, parts: parts_el, ...box, x0r: x0, pos, ms };
}
// chars: chữ rơi từng ký tự (tiêu đề). o: {x,y,size,fam,w,fill,ls,shadow:{fill,dx,dy},id,grp,tdone(đặt khi gọi charsPop)}
export function chars(parent, str, o) {
  const fam = o.fam || 'serif', weight = o.w ?? 900, ls = o.ls ?? 0, g = el('g', {}, parent), arr = [...str];
  const ms = arr.map(c => ink(c, o.size, fam, weight, 0)), advs = ms.map(m => m.adv);
  const inkL = -ms[0].abl, total = advs.reduce((a, b) => a + b, 0) + ls * (arr.length - 1), inkR = total - advs[arr.length - 1] + ms[arr.length - 1].abr;
  const x0 = o.x - (inkL + inkR) / 2; let cx = x0;
  const items = arr.map((ch, i) => {
    const cg = el('g', {}, g), base = { x: 0, y: 0, 'font-size': o.size, 'font-family': FF[fam], 'font-weight': weight, 'text-anchor': 'middle' };
    if (o.shadow) { const s = el('text', { ...base, x: o.shadow.dx + (advs[i] / 2 - 0), y: o.shadow.dy, fill: o.shadow.fill, class: 'mul', 'text-anchor': 'middle' }, cg); s.textContent = ch; s.setAttribute('x', o.shadow.dx); }
    const t = el('text', { ...base, fill: o.fill || C.navy }, cg); t.textContent = ch;
    const it = { g: cg, x: cx + advs[i] / 2, y: o.y, w: advs[i], size: o.size }; cx += advs[i] + ls; tf(cg, it.x, it.y); return it;
  });
  const asc = Math.max(...ms.map(m => m.asc)), desc = Math.max(...ms.map(m => m.desc));
  // ô ký tự căn giữa theo advance; nét mực chữ đầu/cuối lệch so với ô: bù để NÉT MỰC căn tại o.x (đã tính ở inkL/inkR)
  const r = { g, items, total, x0, box: { x0: x0 + inkL, x1: x0 + inkR, y0: o.y - asc, y1: o.y + desc, text: str }, o };
  return r;
}
export function regChars(c, tdone, o2 = {}) { reg(c.g, c.box, { ...c.o, ...o2, tdone, ctr: true }); }
export function charsPop(c, t, t0, stagger = 0.05, d = 0.38, from = 60) {
  c.items.forEach((it, i) => {
    const s = t0 + i * stagger, p = seg(t, s, s + d), h = it.size * 0.35;
    if (t < s) { op(it.g, 0); return; }
    op(it.g, 1); const sc = E.back(p), sq = 1 + 0.25 * Math.sin(p * Math.PI) * (1 - p);
    it.g.setAttribute('transform', `translate(${it.x} ${it.y + from * (1 - E.out(p))}) translate(0 ${-h}) scale(${(sc / sq).toFixed(3)} ${(sc * sq).toFixed(3)}) translate(0 ${h})`);
  });
}
export const charsDone = (c, t0, stagger = 0.05, d = 0.38) => t0 + (c.items.length - 1) * stagger + d;

// ───────── chấm bán sắc ─────────
export function halftone(parent, { x0 = 0, y0 = 0, w = W, h = H, step = 22, angle = 15, color, f, maxK = 0.62 }) {
  const a = angle * Math.PI / 180, ca = Math.cos(a), sa = Math.sin(a), n = Math.ceil(Math.hypot(w, h) / step / 2) + 2; let d = '';
  for (let i = -n; i <= n; i++) for (let j = -n; j <= n; j++) {
    const u = i * step, v = j * step, x = x0 + w / 2 + u * ca - v * sa, y = y0 + h / 2 + u * sa + v * ca;
    if (x < x0 - step || x > x0 + w + step || y < y0 - step || y > y0 + h + step) continue;
    const s = clamp(f(x, y)); if (s < 0.05) continue; const r = s * step * maxK;
    d += `M${(x - r).toFixed(1)} ${y.toFixed(1)}a${r.toFixed(1)} ${r.toFixed(1)} 0 1 0 ${(2 * r).toFixed(1)} 0a${r.toFixed(1)} ${r.toFixed(1)} 0 1 0 ${(-2 * r).toFixed(1)} 0`;
  }
  return el('path', { d, fill: color }, parent);
}
export const radial = (cx, cy, R, pw = 1.2, k = 1) => (x, y) => k * Math.pow(clamp(1 - Math.hypot(x - cx, y - cy) / R), pw);
// chấm dày dần ở mép khung (ngoài vùng chữ), a = khoảng cách chuẩn hoá bắt đầu có chấm
export const edge = (a = 0.76, pw = 1.3, k = 1.1) => (x, y) => k * Math.pow(clamp((Math.max(Math.abs(x - CX) / 540, Math.abs(y - 960) / 960) - a) / (1 - a)), pw);
export const bg = (parent, color) => el('rect', { width: W, height: H, fill: color }, parent);

// ───────── thẻ, chip, pill, con dấu, ký hiệu nét vẽ ─────────
export function rr(parent, x, y, w, h, r, attrs = {}) { return el('rect', { x, y, width: w, height: h, rx: r, ...attrs }, parent); }
// thẻ giấy: bóng cobalt lệch +8/+8 (multiply), viền mực 6px, nền giấy đặc; bar (nếu có) = dải mực với nhãn kem ở giữa
let CLIPN = 0;
export function card(parent, x, y, w, h, o = {}) {
  const g = el('g', {}, parent), r = o.r ?? 14;
  rr(g, x + 8, y + 8, w, h, r, { fill: o.shadow || C.cobalt, class: 'mul' });
  rr(g, x, y, w, h, r, { fill: o.fill || C.card, stroke: C.navy, 'stroke-width': 6, ...(o.dash ? { 'stroke-dasharray': '18 12' } : {}) });
  let bar = null;
  if (o.bar) {
    const clip = 'clip' + (CLIPN++); const cp = el('clipPath', { id: clip }, g); rr(cp, x, y, w, h, r);
    const bg_ = el('g', { 'clip-path': `url(#${clip})` }, g); rr(bg_, x, y, w, 44, 0, { fill: C.navy });
    bar = T(g, o.bar, { x: CX, y: y + 31, size: 30, fam: 'sans', w: 800, fill: C.card, id: 'bar:' + o.bar, grp: 'tab', ctr: true });
    el('rect', { x, y, width: w, height: h, rx: r, fill: 'none', stroke: C.navy, 'stroke-width': 6 }, g);
  }
  return { g, x, y, w, h, bar };
}
// chip chương / pill nhãn: nền mực (hoặc màu khác), chữ kem, bóng cobalt lệch +6/+6. Căn tâm tại cx theo nét mực.
export function chip(parent, str, o = {}) {
  const size = o.size ?? 32, m = ink(str, size, 'sans', 900), padX = o.padX ?? 30, h = o.h ?? 60, w = m.w + padX * 2, cx = o.cx ?? CX, y = o.y ?? 262, g = el('g', {}, parent);
  const inner = el('g', {}, g);
  if (!o.noShadow) rr(inner, cx - w / 2 + 6, y + 6, w, h, o.r ?? 12, { fill: o.shadow || C.cobalt, class: 'mul' });
  rr(inner, cx - w / 2, y, w, h, o.r ?? 12, { fill: o.fill || C.navy, ...(o.stroke ? { stroke: C.navy, 'stroke-width': 5 } : {}) });
  const t = T(inner, str, { x: cx, y: y + h / 2 + size * 0.34, size, fam: 'sans', w: 900, fill: o.color || C.card, id: o.id || 'chip:' + str, grp: o.grp || 'chip', ctr: cx === CX, tdone: o.tdone });
  return { g, inner, w, h, cx, y, t };
}
export function stampEl(parent, str, { size = 200, color = C.red, fam = 'sans', padX = 50, padY = 26, border = 12, id = 'stamp' } = {}) {
  const g = el('g', {}, parent), inner = el('g', { filter: 'url(#stampInk)' }, g), m = ink(str, size, fam, 900);
  const w = m.w + padX * 2, h = size * 1.08 + padY * 2;
  rr(inner, -w / 2, -h / 2, w, h, 22, { fill: 'none', stroke: color, 'stroke-width': border });
  rr(inner, -w / 2 + border * 1.8, -h / 2 + border * 1.8, w - border * 3.6, h - border * 3.6, 12, { fill: 'none', stroke: color, 'stroke-width': border * 0.35 });
  const t = T(inner, str, { x: 0, y: size * 0.36, size, fam, w: 900, fill: color, noreg: true });
  // hộp đo của con dấu = khung ngoài, đối xứng quanh gốc nên tâm giữ nguyên sau khi xoay
  reg(g, { x0: -w / 2, x1: w / 2, y0: -h / 2, y1: h / 2, text: str }, { id, grp: 'stamp', ctr: true, u: false });
  return { g, w, h };
}
export function stampAnim(s, t, t0, x, y, rot) {
  if (t < t0 - 0.09) { op(s.g, 0); return; }
  const p = seg(t, t0 - 0.09, t0), after = Math.max(0, t - t0), bounce = 1 + 0.05 * Math.sin(after * 30) * Math.exp(-after * 9);
  op(s.g, p < 1 ? 0.3 + 0.7 * p : 0.93); tf(s.g, x, y, lerp(1.5, 1, E.in(p)) * bounce, rot);
}
// ký hiệu vẽ bằng nét (font không có ✓ ✗ ↪)
export function tick(parent, cx, cy, s, color) { return el('path', { d: `M${cx - s * 0.5} ${cy + s * 0.02}L${cx - s * 0.15} ${cy + s * 0.38}L${cx + s * 0.5} ${cy - s * 0.4}`, fill: 'none', stroke: color, 'stroke-width': Math.max(6, s * 0.16), 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, parent); }
export function cross(parent, cx, cy, s, color) { return el('path', { d: `M${cx - s * 0.4} ${cy - s * 0.4}L${cx + s * 0.4} ${cy + s * 0.4}M${cx + s * 0.4} ${cy - s * 0.4}L${cx - s * 0.4} ${cy + s * 0.4}`, fill: 'none', stroke: color, 'stroke-width': Math.max(6, s * 0.16), 'stroke-linecap': 'round' }, parent); }
export function wrapMark(parent, x, y, color) { return el('path', { d: `M${x} ${y - 24}V${y - 4}H${x + 22}M${x + 12} ${y - 14}L${x + 24} ${y - 4}L${x + 12} ${y + 6}`, fill: 'none', stroke: color, 'stroke-width': 4, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, parent); }

// ───────── phụ đề: pill mực, chữ kem, từ khoá vàng; bóng cobalt +6/+6 ─────────
export const SUBY1 = 1430, SUBPITCH = 52, SUBSIZE = 40;
export function buildCue(parent, c) {
  const g = el('g', {}, parent), lines = c.text.split('\n').map(l => l.replace(/ /g, ' ')), kws = (c.kw || []).map(k => k.replace(/ /g, ' '));
  const ms = lines.map(l => ink(l, SUBSIZE, 'sans', 800)), mw = Math.max(...ms.map(m => m.w)), h = lines.length * SUBPITCH + 30, y1 = SUBY1, y0 = y1 - h, w = mw + 68;
  const body = el('g', {}, g);
  rr(body, CX - w / 2 + 6, y0 + 6, w, h, 18, { fill: C.cobalt, class: 'mul' }); rr(body, CX - w / 2, y0, w, h, 18, { fill: C.navy });
  lines.forEach((l, i) => {
    // chia dòng thành đoạn thường / từ khoá (vàng)
    let parts = [{ s: l, fill: C.card }];
    for (const k of kws) { const nx = []; for (const p of parts) { if (p.k || !p.s.includes(k)) { nx.push(p); continue; } const j = p.s.indexOf(k); if (j > 0) nx.push({ s: p.s.slice(0, j), fill: C.card }); nx.push({ s: k, fill: C.mustard, k: 1 }); if (j + k.length < p.s.length) nx.push({ s: p.s.slice(j + k.length), fill: C.card }); } parts = nx; }
    R(body, parts.map(p => ({ s: p.s, fill: p.fill, w: 800 })), { x: CX, y: y0 + 15 + 38 + i * SUBPITCH, size: SUBSIZE, fam: 'sans', id: 'sub' + i, grp: 'sub', ctr: true, tdone: c.t0 + 0.3 });
  });
  return { g, body, c };
}

// ───────── giấy + bụi ─────────
export function buildPaper() {
  const cv = document.getElementById('paper'), ctx = cv.getContext('2d'), r = rng(3);
  const small = document.createElement('canvas'); small.width = 54; small.height = 96; const sctx = small.getContext('2d'), sim = sctx.createImageData(54, 96);
  for (let i = 0; i < sim.data.length; i += 4) { const v = 242 + r() * 13; sim.data[i] = sim.data[i + 1] = sim.data[i + 2] = v; sim.data[i + 3] = 255; }
  sctx.putImageData(sim, 0, 0); ctx.imageSmoothingEnabled = true; ctx.drawImage(small, 0, 0, W, H);
  const base = ctx.getImageData(0, 0, W, H);
  for (let i = 0; i < base.data.length; i += 4) { const n = (r() - 0.5) * 26; base.data[i] = clamp(base.data[i] + n, 0, 255); base.data[i + 1] = clamp(base.data[i + 1] + n, 0, 255); base.data[i + 2] = clamp(base.data[i + 2] + n - 4, 0, 255); }
  ctx.putImageData(base, 0, 0);
  const gr = ctx.createRadialGradient(540, 960, 500, 540, 960, 1250); gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(1, 'rgba(120,100,80,0.35)'); ctx.fillStyle = gr; ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = 'rgba(140,120,100,0.18)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(0, 960); ctx.lineTo(W, 962); ctx.stroke();   // nếp gấp ngang giữa trang
}
export function drawFx(frame) {
  const cv = document.getElementById('fx'), ctx = cv.getContext('2d'); ctx.clearRect(0, 0, W, H);
  const r = rng(1000 + Math.floor(frame / 2));
  ctx.fillStyle = 'rgba(255,248,235,0.75)'; for (let i = 0; i < 380; i++) { ctx.beginPath(); ctx.arc(r() * W, r() * H, 0.6 + r() * 1.8, 0, 7); ctx.fill(); }
  ctx.fillStyle = 'rgba(27,42,74,0.25)'; for (let i = 0; i < 70; i++) { ctx.beginPath(); ctx.arc(r() * W, r() * H, 0.6 + r() * 1.3, 0, 7); ctx.fill(); }
}

// ───────── cảnh + chuyển cảnh chấm ─────────
export const scenes = [];
export function scene(world, t0, t1, build) { const g = el('g', {}, world), s = { g, t0, t1 }; s.update = build(g, s); scenes.push(s); return s; }
export function makeWipe(wipeLayer, WIPES) {
  const dotsG = el('g', {}, wipeLayer), dots = [];
  for (let y = 0; y <= H + 80; y += 80) for (let x = 0; x <= W + 80; x += 80) dots.push({ e: el('circle', { cx: x, cy: y, r: 0 }, dotsG), x, y });
  return (t) => {
    const w = WIPES.find(([b]) => Math.abs(t - b) < 0.22); show(dotsG, !!w); if (!w) return;
    dotsG.setAttribute('fill', w[1]); const u = (t - w[0] + 0.22) / 0.44;
    dots.forEach(d => { const delay = (d.x / W * 0.4 + d.y / H * 0.6) * 0.35, p = clamp((u - delay) / 0.65); d.e.setAttribute('r', (clamp(Math.sin(p * Math.PI) * 1.5) * 62).toFixed(1)); });
  };
}
// hộp chữ đang hiện (cho check_center / check_layout): chuyển hộp cục bộ qua CTM của phần tử
export function collect(t) {
  const out = [];
  for (const b of REG) {
    let n = b.el, a = 1, vis = true; while (n && n.nodeType === 1 && n.tagName !== 'svg') { if (n.style && n.style.display === 'none') { vis = false; break; } const o = n.getAttribute && n.getAttribute('opacity'); if (o !== null && o !== undefined) a *= parseFloat(o); n = n.parentNode; }
    if (!vis || a <= 0.02) continue;
    const m = b.el.getCTM ? b.el.getCTM() : null; if (!m) continue;
    const pts = [[b.x0, b.y0], [b.x1, b.y0], [b.x0, b.y1], [b.x1, b.y1]].map(([x, y]) => [m.a * x + m.c * y + m.e, m.b * x + m.d * y + m.f]);
    out.push({ id: b.id, text: b.text, x0: Math.min(...pts.map(p => p[0])), x1: Math.max(...pts.map(p => p[0])), y0: Math.min(...pts.map(p => p[1])), y1: Math.max(...pts.map(p => p[1])), a, done: t >= b.tdone, grp: b.grp, ctr: b.ctr, u: b.u });
  }
  return out;
}
