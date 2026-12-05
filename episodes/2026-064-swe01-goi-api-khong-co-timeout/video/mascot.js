// "Tiến" (tiến trình = process): nhân vật pixel gốc, lưới 14×13 điểm vuông. Mọi đạo cụ (?, !, mồ hôi, z, đồng hồ báo, gói tin, bụi, tia) dùng cùng lưới.
export const BODY = '#FF4FA3', SHADE = '#D63384', HI = '#FF8CC6', INK = '#4A1038', EYEW = '#FFFFFF', PUP = '#3A0F2E', TIP = '#FFE08A';

const BASE = [
  '......aa......',
  '......oo......',
  '..oooooooooo..',
  '.obbbbbbbbbbo.',
  '.obhbbbbbbbbo.',
  '.obbbbbbbbbbo.',
  '.obbbbbbbbbbo.',
  '.obbbbbbbbbbo.',
  '.obbbbbbbbbbo.',
  '.osssssssssso.',
  '..oooooooooo..',
];
// mắt: trắng 2×4 (cột 3–4 và 9–10, hàng 4–7); con ngươi 1×2.  Trái nhìn vào trong, phải nhìn vào trong khi "n".
const EYE_L = [3, 4], EYE_R = [9, 10];

export function grid({ eyes = 'n', arms = 'down', legs = 'stand', mouth = 'n', tip = 1 } = {}) {
  const P = new Map(), put = (c, r, k) => P.set(c + ',' + r, k);
  BASE.forEach((row, r) => [...row].forEach((ch, c) => { if (ch !== '.') put(c, r, ch); }));
  if (!tip) put(6, 0, 'o'), put(7, 0, 'o'); // đèn ăng-ten tắt khi ngủ
  const eyePix = (cols, side) => {
    const [c0, c1] = cols; const dark = (c, r) => put(c, r, 'p');
    const white = () => { for (const c of cols) for (let r = 4; r <= 7; r++) put(c, r, 'e'); };
    const pup = (dx, dy) => { put(c0 + dx, 4 + dy, 'p'); put(c0 + dx, 5 + dy, 'p'); };
    const inner = side === 'L' ? 1 : 0;           // phía trong (về giữa mặt)
    if (eyes === 'happy') { side === 'L' ? (dark(c0, 6), dark(c1, 5)) : (dark(c0, 5), dark(c1, 6)); return; }
    if (eyes === 'shut' || eyes === 'blink') { dark(c0, 6); dark(c1, 6); return; }
    white();
    if (eyes === 'wide') { put(c0 + inner, 5, 'p'); put(c0 + inner, 6, 'p'); return; }
    const m = { n: [inner, 1], l: [0, 1], r: [1, 1], u: [inner, 0], d: [inner, 2], dl: [0, 2], dr: [1, 2], ul: [0, 0], ur: [1, 0] }[eyes] || [inner, 1];
    pup(m[0], m[1]);
  };
  eyePix(EYE_L, 'L'); eyePix(EYE_R, 'R');
  // miệng (hàng 9 = hàng bóng)
  if (mouth === 'n') { put(6, 9, 'o'); put(7, 9, 'o'); }
  else if (mouth === 'smile') { put(5, 8, 'o'); put(8, 8, 'o'); put(6, 9, 'o'); put(7, 9, 'o'); }
  else if (mouth === 'open') { for (const r of [8, 9]) for (const c of [6, 7]) put(c, r, 'o'); }
  else if (mouth === 'flat') { put(6, 9, 'o'); put(7, 9, 'o'); put(5, 9, 'o'); put(8, 9, 'o'); }
  // tay
  if (arms === 'up') for (const r of [1, 2, 3, 4]) { put(0, r, 'b'); put(13, r, 'b'); }
  else if (arms === 'half') for (const r of [4, 5, 6]) { put(0, r, 'b'); put(13, r, 'b'); }
  else for (const r of [7, 8]) { put(0, r, 'b'); put(13, r, 'b'); }
  // chân
  const L = { stand: [[3, 2], [4, 2], [9, 2], [10, 2]], tap: [[3, 2], [4, 2], [9, 1], [10, 1]], tuck: [[3, 1], [4, 1], [9, 1], [10, 1]],
    walkA: [[3, 2], [4, 2], [9, 1], [10, 1]], walkB: [[3, 1], [4, 1], [9, 2], [10, 2]], sit: [], }[legs] || [];
  for (const [c, h] of L) for (let r = 11; r < 11 + h; r++) put(c, r, 'f');
  return [...P].map(([k, v]) => { const [c, r] = k.split(',').map(Number); return [c, r, v]; });
}
const COL = { b: BODY, s: SHADE, h: HI, o: INK, f: INK, e: EYEW, p: PUP, a: TIP };
export const W = 14, H = 13;
// x = giữa bàn chân, y = mặt sàn (đáy chân), px = cạnh một điểm; sq>0 bẹp, sq<0 vươn; flip quay mặt; op độ mờ
export function sprite({ x, y, px = 10, flip = false, sq = 0, op = 1, ...pose }) {
  const G = grid(pose); let s = '';
  const hh = pose.legs === 'sit' ? 11 : H;                     // ngồi: thân hạ xuống sàn
  for (let [c, r, k] of G) { if (flip) c = W - 1 - c; s += `<rect x="${c}" y="${r}" width="1.03" height="1.03" fill="${COL[k]}"/>`; }
  const sy = 1 - sq, sx = 1 + sq * .7, w = W * px * sx, h = hh * px * sy;
  return `<svg class="px" viewBox="0 0 ${W} ${hh}" width="${w}" height="${h}" style="left:${x - w / 2}px;top:${y - h}px;opacity:${op}" shape-rendering="crispEdges">${s}</svg>`;
}
export function pixart(rows, { x, y, px = 10, pal, op = 1, cls = 'px' }) {
  let s = ''; rows.forEach((row, r) => [...row].forEach((ch, c) => { if (pal[ch]) s += `<rect x="${c}" y="${r}" width="1.03" height="1.03" fill="${pal[ch]}"/>`; }));
  const w = rows[0].length, h = rows.length;
  return `<svg class="${cls}" viewBox="0 0 ${w} ${h}" width="${w * px}" height="${h * px}" style="left:${x}px;top:${y}px;opacity:${op}" shape-rendering="crispEdges">${s}</svg>`;
}
const K = INK, WH = '#FFFFFF';
export const QMARK = (x, y, px = 8, op = 1) => pixart(['.kkk.', 'kwwwk', 'kwkwk', '..kwk', '.kwwk', '.kwk.', '.kwk.', '..k..', '.kwk.', '.kkk.'], { x, y, px, op, pal: { w: WH, k: K } });
export const BANG = (x, y, px = 8, op = 1) => pixart(['.kkk.', 'kwwwk', 'kwwwk', 'kwwwk', 'kwwwk', '.kwk.', '.kwk.', '..k..', '.kkk.', 'kwwwk', '.kkk.'], { x, y, px, op, pal: { w: WH, k: K } });
export const SWEAT = (x, y, px = 7, op = 1) => pixart(['.b.', 'bbb', 'bbb', '.b.'], { x, y, px, op, pal: { b: '#7FB6E8' } });
export const ZZZ = (x, y, px = 7, op = 1, n = 1) => pixart(n === 1 ? ['zzz', '.z.', 'zzz'] : ['zzzz', '..z.', '.z..', 'zzzz'], { x, y, px, op, pal: { z: '#CFD6FF' } });
export const SPARK = (x, y, px = 7, col = '#FFE08A', op = 1) => pixart(['..y..', '..y..', 'yy.yy', '..y..', '..y..'], { x: x - 2.5 * px, y: y - 2.5 * px, px, op, pal: { y: col } });
export const PACKET = (x, y, px = 7, op = 1) => pixart(['kkkkkk', 'kwkkwk', 'kkwwkk', 'kwwwwk', 'kkkkkk'], { x, y, px, op, pal: { k: K, w: WH } });
export const CROSS = (x, y, px = 7, col = '#F47067', op = 1) => pixart(['r...r', '.r.r.', '..r..', '.r.r.', 'r...r'], { x, y, px, op, pal: { r: col } });
// đồng hồ báo thức 11×11: frac = phần còn lại (1 → 0) của 5 giây; ring = rung khi reo
export function ALARM(x, y, px = 7, frac = 1, ring = 0, op = 1) {
  const R = 4.6, cx = 5, cy = 6, rows = [];
  for (let r = 0; r < 11; r++) { let row = ''; for (let c = 0; c < 11; c++) {
    const d = Math.hypot(c - cx, r - cy); let ch = '.';
    if (r <= 1 && (c === 1 || c === 2 || c === 8 || c === 9) && !(r === 1 && (c === 1 || c === 9))) ch = 'y';
    if (r === 2 && (c === 2 || c === 8)) ch = 'y';
    if (d <= R + .45 && d > R - .6) ch = 'y'; else if (d <= R - .6) ch = 'w';
    if (r >= 10 && (c === 2 || c === 8)) ch = 'k';
    row += ch; }
    rows.push(row); }
  const g = rows.map(s => s.split(''));
  g[cy][cx] = 'k';
  // kim: một vạch 3 điểm quay theo phần còn lại (đầy = chỉ lên 12 giờ, hết = quay đủ vòng 5 s)
  const a = (1 - frac) * Math.PI * 2 - Math.PI / 2;
  for (const k of [1, 2, 3]) { const c = Math.round(cx + Math.cos(a) * k), r = Math.round(cy + Math.sin(a) * k); if (g[r] && g[r][c] === 'w') g[r][c] = 'k'; }
  const sh = ring ? (Math.floor(ring * 14) % 2 ? px : -px) : 0;
  return pixart(g.map(r => r.join('')), { x: x + sh, y, px, op, pal: { y: '#FFC857', w: WH, k: K } });
}
export function dust(x, y, t, px = 7, n = 6, seed = 1) {
  if (t <= 0 || t >= 1) return ''; let s = '';
  for (let i = 0; i < n; i++) {
    const side = i % 2 ? 1 : -1, k = (i >> 1) + 1, e = 1 - Math.pow(1 - t, 2);
    const dx = side * (20 + k * 18 + ((seed * 7 + i * 13) % 9)) * e, dy = -(8 + k * 6) * Math.sin(Math.PI * t * .9);
    const sz = Math.max(4, Math.round(px * (1 - t * .6) / 2) * 2);
    s += `<div class="pxd" style="left:${Math.round(x + dx - sz / 2)}px;top:${Math.round(y + dy - sz)}px;width:${sz}px;height:${sz}px;background:#C9CCE0;opacity:${1 - t}"></div>`;
  }
  return s;
}
