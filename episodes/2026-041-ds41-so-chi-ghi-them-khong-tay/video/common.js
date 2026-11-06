// Shared drawing pieces for ds01 (village backdrop, decoration bands, props). Adapted from brand/styles/dong-ho/demo/scene.js (same carving rules).
import { FR, PAL, carve, dense } from './print.js';
import { mulberry, TAU, lerp } from '/core/lib.js';
import { LW, LT, ell, bumpy, q } from './kit.js';

// ───────── decoration in the platform-UI zones (top y<250, bottom y>1470): nothing important lives here ─────────
export function topBand(k) {
  const { shape, rect, cut, cutDot, dot } = k;
  const y0 = 86, y1 = 160;
  rect(FR.x0 - 6, y0, FR.x1 + 6, y1, null, { w: LW - 1 });
  for (let i = 0; i < 9; i++) {
    const cx = FR.x0 + 60 + i * 112, cy = (y0 + y1) / 2, sp = Array.from({ length: 22 }, (_, j) => { const a = j / 22 * TAU * 1.5, r = (1 - j / 28) * 28; return [cx + Math.cos(a) * r, cy + Math.sin(a) * r]; });
    shape(ell(cx, cy, 30, 30, 14), i % 2 ? 'G' : 'R', { w: LT }); cut(i % 2 ? 'G' : 'R', sp, 4);
  }
  rect(FR.x0 - 6, 176, FR.x1 + 6, 236, null, { w: LW - 1 });
  for (let i = 0; i < 12; i++) {
    const cx = FR.x0 + 40 + i * 86 + 20, cy = 206;
    shape([[cx, cy - 22], [cx + 30, cy], [cx, cy + 22], [cx - 30, cy]], i % 2 ? 'R' : 'Y', { w: LT + 1, sharp: true }); cutDot(i % 2 ? 'R' : 'Y', cx, cy, 6);
  }
}
export function bottomBands(k) {
  const { shape, rect, cut, cutDot, dot } = k;
  const y0 = 1596, y1 = 1676;
  rect(FR.x0 - 6, y0, FR.x1 + 6, y1, null, { w: LW - 1 });
  for (let i = 0; i < 9; i++) {
    const cx = FR.x0 + 60 + i * 112, cy = (y0 + y1) / 2, sp = Array.from({ length: 22 }, (_, j) => { const a = j / 22 * TAU * 1.5, r = (1 - j / 28) * 34; return [cx + Math.cos(a) * r, cy + Math.sin(a) * r]; });
    shape(ell(cx, cy, 36, 36, 14), i % 2 ? 'G' : 'R', { w: LT }); cut(i % 2 ? 'G' : 'R', sp, 4);
  }
  rect(FR.x0 - 6, 1700, FR.x1 + 6, 1866, null, { w: LW - 1 });
  for (let i = 0; i < 5; i++) for (let j = 0; j < 2; j++) {
    const cx = FR.x0 + 100 + i * 200 + (j % 2) * 100, cy = 1750 + j * 70;
    shape([[cx, cy - 48], [cx + 50, cy], [cx, cy + 48], [cx - 50, cy]], (i + j) % 2 ? 'R' : 'Y', { w: LT + 1, sharp: true });
    cutDot((i + j) % 2 ? 'R' : 'Y', cx, cy, 11); dot('G', cx, cy, 7);
  }
}

// ───────── sky ─────────
export function cloud(k, cx, cy, s) {
  const { shape, stroke } = k;
  shape(bumpy(cx, cy, 120 * s, 46 * s, 5, .5, 5), null, { w: LW * .8 });
  const sp = Array.from({ length: 26 }, (_, i) => { const a = i / 26 * TAU * 1.6, r = (1 - i / 30) * 30 * s; return [cx - 28 * s + Math.cos(a) * r, cy + Math.sin(a) * r * .9]; });
  stroke(sp, LT * s + 1); stroke(q([cx + 40 * s, cy + 4 * s], [cx + 66 * s, cy - 24 * s], [cx + 96 * s, cy + 2 * s], 8), LT * s + 1);
}
export function sun(k, cx, cy, r, P = 0, n = 20) {
  const { shape, stroke, dot, cutDot } = k;
  shape(ell(cx, cy, r, r, 20), 'Y');
  for (let i = 0; i < n; i++) { const a = i / n * TAU + .1 + P * .045, r1 = r * 1.25, r2 = r * ((i + P) % 2 ? 1.48 : 1.65); stroke([[cx + Math.cos(a) * r1, cy + Math.sin(a) * r1], [cx + Math.cos(a) * r2, cy + Math.sin(a) * r2]], LT + 1.5, { taper: [0, .5] }); }
  dot('R', cx, cy, r * .27); cutDot('R', cx, cy, r * .15);
}

// ───────── bamboo, banyan, communal house ─────────
export function bamboo(k, bx, by, top, lean, wd, seed, leaves = true) {
  const { shape, stroke } = k, R = mulberry(seed);
  const sp = dense([[bx, by], [bx + lean * .4, (by + top) / 2], [bx + lean, top]], 8);
  shape([...sp.map(([x, y]) => [x - wd / 2, y]), ...sp.map(([x, y]) => [x + wd / 2, y]).reverse()], 'Y', { w: LT + 1 });
  for (let i = 1; i < 6; i++) { const t = i / 6, p = sp[Math.floor(t * (sp.length - 1))]; stroke([[p[0] - wd / 2 - 2, p[1]], [p[0] + wd / 2 + 2, p[1] - 3]], LT + 2, { taper: [.1, .1] }); }
  if (!leaves) return;
  for (let g = 0; g < 4; g++) {
    const t = .55 + g * .14, p = sp[Math.floor(Math.min(.98, t) * (sp.length - 1))];
    for (let j = 0; j < 5; j++) {
      const a = -Math.PI / 2 + (j - 2) * .62 + (g % 2 ? .3 : -.3) + (R() - .5) * .2, len = 70 + R() * 36;
      const tx = p[0] + Math.cos(a) * len, ty = p[1] + Math.sin(a) * len * .8 + 20, mid = [(p[0] + tx) / 2 - Math.sin(a) * 10, (p[1] + ty) / 2 + Math.cos(a) * 10];
      shape([[p[0], p[1]], mid, [tx, ty], [mid[0] + Math.sin(a) * 18, mid[1] - Math.cos(a) * 18]], 'G', { w: LT + .5 });
    }
  }
}
export function banyan(k, P = 0, ox = 0, oy = 0, s = 1) {
  const { shape, stroke, cut } = k;
  const T = pts => pts.map(([x, y]) => [130 + (x - 130 + ox) * s + 0, 1056 + (y - 1056 + oy) * s]);
  const trunk = [[130, 1056], [168, 1010], [172, 930], [160, 860], [200, 800], [250, 810], [262, 870], [262, 940], [270, 1012], [316, 1056]];
  shape(T(trunk), 'Y', { w: LW + 1 });
  for (let i = 0; i < 7; i++) { const x0 = 176 + i * 14; stroke(T(q([x0, 1030], [x0 + (i % 2 ? 8 : -8), 940], [x0 + (i % 3 - 1) * 6, 840], 8)), LT, { taper: [.1, .5] }); }
  [[112, 830, -6], [150, 856, 5], [302, 862, -5], [338, 836, 6], [78, 800, -4]].forEach(([x0, y0, bend], i) => {
    const a = q([x0, y0], [x0 + bend * 2, (y0 + 1066) / 2], [x0 + bend, 1066], 10);
    shape(T([...a.map(([x, y], j) => [x - 7 * (1 - j / 14), y]), ...a.map(([x, y], j) => [x + 7 * (1 - j / 14), y]).reverse()]), 'Y', { w: LT + 1, seed: i, sharp: true });
  });
  shape(T(bumpy(215, 745, 190, 135, 9, .22, 3)), 'G');
  for (let r = 0; r < 9; r++) for (let c = 0; c < 14; c++) {
    const x = 60 + c * 28 + (r % 2) * 14, y = 640 + r * 24, dx = (x - 215) / 190, dy = (y - 745) / 135; if (dx * dx + dy * dy > .62) continue;
    const j = ((r + c + P) % 3) * 1.2 - 1.2; cut('G', T(q([x - 8, y + 3 + j], [x, y - 7 + j], [x + 8, y + 3 + j], 4)), 3.2);
  }
  stroke(T(q([88, 700], [215, 640], [350, 700], 12)), LT, { taper: [.3, .3] });
}
export function dinh(k) {
  const { shape, rect, stroke, cut, cutDot } = k;
  rect(436, 1010, 1004, 1066, null, { w: LW - 1 });
  for (let i = 0; i < 3; i++) stroke([[436 + i * 8, 1030 + i * 14], [1004 - i * 8, 1030 + i * 14]], LT);
  rect(466, 860, 974, 1010, 'K', { line: false });
  [[546, 928], [894, 928]].forEach(([x, y]) => { shape(ell(x, y, 22, 28, 12), 'Y', { w: LT }); stroke([[x, y - 28], [x, y - 52]], LT); stroke([[x, y + 28], [x - 4, y + 44]], LT); });
  [480, 600, 720, 840, 960].forEach(x => { rect(x - 13, 850, x + 13, 1010, 'R', { w: LT + 1 }); shape(ell(x, 1014, 22, 9, 10), null, { w: LT }); });
  rect(452, 846, 988, 880, 'Y', { w: LT + 2 });
  for (let i = 0; i < 12; i++) { const x = 464 + i * 43.5; rect(x, 852, x + 28, 874, 'R', { w: LT }); }
  const half = [[720, 668], [862, 668], [886, 660], [902, 634], [916, 648], [908, 678], ...q([908, 678], [956, 702], [1012, 746], 10).slice(1), [1046, 754], [1070, 728], [1090, 738], [1080, 778], [1054, 808], [1042, 828]];
  shape([...half, ...q([1042, 828], [720, 872], [398, 828], 18).slice(1), ...half.map(([x, y]) => [1440 - x, y]).reverse()], 'G', { w: LW + 1, sharp: true });
  for (let r = 0; r < 5; r++) {
    const y0 = 706 + r * 24, row = [];
    for (let i = 0; i <= 16; i++) { const t = i / 16; row.push([lerp(420 + r * 8, 1020 - r * 8, t), y0 + Math.pow(Math.abs(t - .5) * 2, 2) * (18 + r * 4)]); }
    cut('G', row, 3);
    for (let i = 0; i < 16; i++) { const t = (i + .5) / 16, x = lerp(420 + r * 8, 1020 - r * 8, t), y = y0 + Math.pow(Math.abs(t - .5) * 2, 2) * (18 + r * 4); cut('G', q([x - 12, y + 10], [x, y + 20], [x + 12, y + 10], 4), 2.6); }
  }
  rect(540, 676, 900, 700, 'R', { w: LT + 2 });
  for (let i = 0; i < 9; i++) cutDot('R', 566 + i * 40, 688, 4.5);
}

// ───────── ground ─────────
export function yardGround(k, top = 1070, bottom = 1566, seed = 2026) {
  const { shape, stroke, cut } = k, R = mulberry(seed);
  const gtop = q([FR.x0 - 6, top], [540, top - 18], [FR.x1 + 6, top], 20);
  shape([...gtop, [FR.x1 + 6, bottom], [FR.x0 - 6, bottom]], 'Y', { line: false, sharp: true });
  carve(k.L.K, gtop, LW - 1, { col: PAL.K, per: 1, taper: [0, 0] });
  const h = bottom - top;
  for (let i = 0; i < 70; i++) { const x = FR.x0 + 30 + R() * 900, y = top + 20 + R() * (h - 120); cut('Y', [[x, y], [x + 22 + R() * 30, y + (R() - .5) * 4]], 3.2); }
  for (let i = 0; i < 14; i++) { const x = FR.x0 + 50 + R() * 880, y = top + 40 + R() * (h - 150); for (let j = -1; j <= 1; j++) stroke(q([x, y], [x + j * 9, y - 12], [x + j * 16, y - 30 - Math.abs(j) * -6], 4), LT, { taper: [0, .6] }); }
}

// ───────── props ─────────
export function mat(k, cx = 710, y0 = 1196, y1 = 1306, wTop = 440, wBot = 600) {
  const { shape, cut } = k, hw = wTop / 2, hb = wBot / 2;
  shape([[cx - hw, y0], [cx + hw, y0], [cx + hb, y1], [cx - hb, y1]], 'R', { w: LW, sharp: true });
  const n = Math.round(wBot / 19);
  for (let i = 0; i < n; i++) { const t = (i + .5) / n; cut('R', [[lerp(cx - hw, cx + hw, t) + 8, y0 + 10], [lerp(cx - hb, cx + hb, t) - 12, y1 - 14]], 3); }
  for (let i = 0; i < 6; i++) cut('R', [[cx - hw + 18 - i * 10, y0 + 18 + i * 15], [cx + hw - 18 + i * 10, y0 + 18 + i * 15]], 2.4);
  shape([[cx - hb + 10, y1 - 12], [cx + hb - 10, y1 - 12], [cx + hb, y1], [cx - hb, y1]], 'Y', { w: LT + 1, sharp: true });
}
export function tray(k, x, y, P = 0, steam = true) {
  const { shape, stroke } = k;
  shape(ell(x, y, 62, 17, 14), 'G', { w: LT + 2 });
  shape([[x - 32, y - 36], [x + 16, y - 36], [x + 26, y - 10], [x - 42, y - 10]], null, { w: LT + 1 });
  shape([[x - 22, y - 46], [x + 6, y - 46], [x + 10, y - 36], [x - 26, y - 36]], 'R', { w: LT + 1 });
  stroke(q([x + 24, y - 30], [x + 50, y - 32], [x + 30, y - 12], 5), LT + 1); stroke(q([x - 42, y - 28], [x - 58, y - 38], [x - 40, y - 18], 5), LT + 1);
  shape(ell(x + 44, y + 4, 12, 7, 8), null, { w: LT }); shape(ell(x - 42, y + 6, 12, 7, 8), null, { w: LT });
  if (steam) for (let i = 0; i < 2; i++) { const sw = [0, 5, -4][P % 3] * (i ? -1 : 1); stroke(q([x - 14 + i * 14, y - 56], [x - 18 + i * 14 + sw, y - 76], [x - 10 + i * 14 - sw, y - 96 - P * 3], 6), LT, { taper: [0, .7] }); }
}
export function steamAt(k, x, y, P, s = 1) {   // steam from a cup, local to the sheet
  const { stroke } = k;
  for (let i = 0; i < 2; i++) { const sw = [0, 5, -4][P % 3] * (i ? -1 : 1) * s; stroke(q([x + i * 14 * s, y], [x + i * 14 * s + sw, y - 20 * s], [x + i * 14 * s - sw, y - (40 + P * 3) * s], 6), LT, { taper: [0, .7] }); }
}
// a rolled paper standing on its end (no lettering): pattern 'wave' (đê) or 'ear' (mùa), red ribbon; dusty = dots
export function scrollRoll(k, x, y, kind, dusty = false, P = 0) {
  const { shape, stroke, cut, dot } = k;
  shape([[x - 20, y - 120], [x + 20, y - 120], [x + 20, y], [x - 20, y]], null, { w: LT + 2, sharp: true });
  shape(ell(x, y - 120, 20, 8, 10), null, { w: LT + 1 }); shape(ell(x, y, 20, 8, 10), null, { w: LT + 1 });
  shape([[x - 22, y - 74], [x + 22, y - 74], [x + 22, y - 60], [x - 22, y - 60]], 'R', { w: LT, sharp: true });
  if (kind === 'wave') { for (let i = 0; i < 2; i++) stroke(q([x - 14, y - 104 + i * 14], [x - 6, y - 112 + i * 14], [x, y - 104 + i * 14], 6).concat(q([x, y - 104 + i * 14], [x + 6, y - 96 + i * 14], [x + 14, y - 104 + i * 14], 6)), LT - 1.2); }
  else { stroke([[x, y - 24], [x, y - 54]], LT - 1); for (let i = 0; i < 3; i++) { stroke([[x, y - 28 - i * 10], [x - 9, y - 38 - i * 10]], LT - 1.5); stroke([[x, y - 28 - i * 10], [x + 9, y - 38 - i * 10]], LT - 1.5); } }
  if (dusty) for (let i = 0; i < 9; i++) { const h = (i * 7 + P * 5) % 11; dot('K', x - 24 + (i * 13 + P * 4) % 52, y - 8 - ((i * 29 + P * 17) % 118), 1.7 + (h % 2)); }
}
export function letterBox(k, x, y, rot = 0, s = 1) {   // flat letter with a red dot, for diagrams/piles
  const { shape, stroke, dot } = k, c = Math.cos(rot), sn = Math.sin(rot);
  const p = [[-20, -14], [20, -14], [20, 14], [-20, 14]].map(([a, b]) => [x + (a * c - b * sn) * s, y + (a * sn + b * c) * s]);
  shape(p, null, { w: LT + .5 * s, sharp: true }); stroke([p[0], p[2]], LT - 1); stroke([p[1], p[3]], LT - 1); dot('R', x, y, 5 * s);
}
export function arrow(k, x0, y0, x1, y1, w = 16, fill = 'G') {
  const { shape } = k, dx = x1 - x0, dy = y1 - y0, m = Math.hypot(dx, dy), ux = dx / m, uy = dy / m, nx = -uy, ny = ux, hl = Math.max(26, w * 2.4), hw = w * 1.7;
  const bx = x1 - ux * hl, by = y1 - uy * hl;
  shape([[x0 + nx * w / 2, y0 + ny * w / 2], [bx + nx * w / 2, by + ny * w / 2], [bx + nx * hw, by + ny * hw], [x1, y1], [bx - nx * hw, by - ny * hw], [bx - nx * w / 2, by - ny * w / 2], [x0 - nx * w / 2, y0 - ny * w / 2]], fill, { w: LT + 1.5, sharp: true });
}

// bamboo palisade (luỹ tre): vertical stalks with pointed tops, two rails, a few teal leaf tufts; gaps = [[x0,x1],...] left open
export function fence(k, y0, y1, x0, x1, gaps = [], seed = 1) {
  const { shape, stroke } = k, R = mulberry(seed), inGap = x => gaps.some(([a, b]) => x > a - 12 && x < b + 12);
  for (let x = x0; x < x1; x += 24) {
    if (inGap(x)) continue;
    const top = y0 + R() * 16;
    shape([[x - 10, y1], [x - 10, top + 12], [x, top], [x + 10, top + 12], [x + 10, y1]], 'Y', { w: LT + .5, sharp: true });
    if (R() < .22) { shape([[x, top + 2], [x - 20, top - 22], [x - 4, top - 6]], 'G', { w: LT - 1, sharp: true }); shape([[x, top + 2], [x + 22, top - 24], [x + 6, top - 6]], 'G', { w: LT - 1, sharp: true }); }
  }
  [.3, .72].forEach(f => {
    let a = x0;
    const segs = []; for (let x = x0; x <= x1; x += 24) { if (inGap(x)) { if (x - a > 30) segs.push([a, x - 24]); a = x + 24; } }
    if (x1 - a > 30) segs.push([a, x1]);
    segs.forEach(([s, e]) => stroke([[s - 10, y0 + (y1 - y0) * f], [e + 10, y0 + (y1 - y0) * f]], LT + 1.5));
  });
}
