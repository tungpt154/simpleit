// New props for ds05 "Chờ đến bao giờ?" (everything drawn with the kit; no lettering inside the pictures).
// Colour rules of the storyboard: paper is the ground; yellow only in the narrow strip of earth, the sun, lamp / forge light, small halos;
// props are teal + paper + a thin vermilion edge; figures keep their own locked colours (cast.js).
// Coordinates: absolute on the sheet unless a function says "local" (k.at: feet at (0,0), y up = negative).
import { PAL, FR, carve } from './print.js';
import { lerp, clamp, mulberry, TAU, hash } from '/core/lib.js';
import { LW, LT, ell, bumpy, q } from './kit.js';
import { letterBox } from './common.js';
import { thickPoly } from './props4.js';

export const GROUND = 1190;            // the foot of the stall and of the figures behind the queue line
export const STALL = { cx: 545, by: 1190 };   // stall centre: counter x 330-760, roof x 300-790

// ───────── ground: bare paper, hand-drawn horizon, one narrow strip of yellow earth (y 1190-1290) ─────────
export function ground5(k, seed = 2026) {
  const R = mulberry(seed), top = 1190, bot = 1290;
  const gtop = q([FR.x0 - 6, top], [540, top - 14], [FR.x1 + 6, top], 20), gbot = q([FR.x1 + 6, bot], [540, bot + 10], [FR.x0 - 6, bot], 20);
  k.shape([...gtop, ...gbot], 'Y', { line: false, sharp: true });
  carve(k.L.K, gtop, LW - 1, { col: PAL.K, per: 1, taper: [0, 0] });
  for (let i = 0; i < 60; i++) { const x = FR.x0 + 30 + R() * 900, y = bot + 30 + R() * 200; k.stroke([[x, y], [x + 18 + R() * 28, y + (R() - .5) * 4]], LT - 1.2, { taper: [.2, .2] }); }
  for (let i = 0; i < 12; i++) { const x = FR.x0 + 50 + R() * 880, y = bot + 50 + R() * 190; for (let j = -1; j <= 1; j++) k.stroke(q([x, y], [x + j * 9, y - 12], [x + j * 16, y - 30 - Math.abs(j) * -6], 4), LT, { taper: [0, .6] }); }
  for (let i = 0; i < 26; i++) { const x = FR.x0 + 20 + R() * 940, y = top + 14 + R() * 70; k.cut('Y', [[x, y], [x + 16 + R() * 22, y + (R() - .5) * 3]], 3); }
}
// the lane to the ferry (ngõ): two ink edges running to the right, down to the strip of earth
export function lane5(k) {
  [[[790, 1030], [815, 1100], [850, 1190]], [[905, 1010], [930, 1100], [975, 1190]]].forEach(p => k.stroke(q(p[0], p[1], p[2], 8), LT + 1, { taper: [.1, .3] }));
}

// ───────── the stall (quầy gạo): part 'back' = posts + thatched roof, part 'front' = the counter. local: feet at 0, counter top y = -190, roof y -552..-430 ─────────
export function stall5(k, cx, by, s, part = 'all', { roofFill = 'G' } = {}) {
  const { rect, shape, cut, stroke } = k;
  k.at(cx, by, s, 1, () => {
    if (part !== 'front') {
      [-232, 214].forEach(x => rect(x, -436, x + 18, 0, 'G', { w: LT + 2 }));
      shape([[-262, -430], [-214, -552], [214, -552], [262, -430]], roofFill, { w: LW, sharp: true });
      for (let r = 0; r < 4; r++) {
        const y = -524 + r * 26, x0 = -208 - r * 12, x1 = 208 + r * 12;
        if (roofFill) cut(roofFill, [[x0, y], [x1, y]], 3); else stroke([[x0, y], [x1, y]], LT - .5);
        for (let i = 0; i < 12; i++) { const x = lerp(x0 + 14, x1 - 14, i / 11) + (r % 2) * 14; if (roofFill) cut(roofFill, [[x, y], [x - 6, y + 22]], 2.2); else stroke([[x, y], [x - 6, y + 22]], LT - 1.5); }
      }
      rect(-266, -440, 266, -428, 'K', { w: LT });
    }
    if (part !== 'back') {
      rect(-215, -190, 215, 0, null, { w: LW });
      for (let i = 1; i < 10; i++) stroke([[-215 + i * 43, -184], [-215 + i * 43, -6]], LT - 1.5);
      [[-190, -60], [60, 190]].forEach(([a, b]) => { rect(a, -150, b, -34, 'G', { w: LT + 1 }); for (let j = 0; j < 3; j++) cut('G', [[a + 14 + j * 40, -134], [a + 34 + j * 40, -92], [a + 14 + j * 40, -50], [a - 6 + j * 40, -92]], 2.4, true); });
      rect(-230, -206, 230, -186, null, { w: LW - 1 });
      rect(-226, -186, 226, -178, 'R', { w: LT - 1 });                    // the thin vermilion edge
    }
  });
}
// things standing on the counter, same local frame as the stall: the rice basket (thúng), the tied sack (bao gạo)
export function basket5(k, cx, by, s = 1, { heap = true } = {}) {
  k.at(cx, by, s, 1, () => {
    k.shape([[-62, -2], [62, -2], [52, -44], [-52, -44]], 'G', { w: LT + 2, sharp: true });
    for (let i = 0; i < 5; i++) k.cut('G', [[-48 + i * 24, -8], [-42 + i * 21, -40]], 2.2);
    k.cut('G', [[-56, -22], [56, -22]], 2.2);
    if (heap) { k.shape(q([-54, -44], [0, -100], [54, -44], 8), null, { w: LT + 1 }); for (let i = 0; i < 6; i++) k.dot('K', -30 + i * 12, -56 - (i % 3) * 8 + (i > 2 ? 4 : 0), 2.3); }
  });
}
export function sack5(k, cx, by, s = 1) {
  k.at(cx, by, s, 1, () => {
    k.shape([[-40, 0], [-46, -60], [-30, -98], [-12, -108], [12, -108], [30, -98], [46, -60], [40, 0]], null, { w: LT + 2 });
    k.rect(-36, -90, 36, -80, 'R', { w: LT - 1 });                       // the red cord
    k.stroke([[-8, -80], [-14, -62]], LT); k.stroke([[8, -80], [14, -62]], LT);
    k.stroke(q([-30, -30], [0, -22], [30, -30], 5), LT - 1);
  });
}
// the water clock (đồng hồ nước): two vessels, a pipe, a drop; marks without numbers. level lo 0..1 = water in the lower vessel; the upper one empties as it fills.
export function waterClock(k, cx, by, s, { lo = 0, drip = false, phase = 0 } = {}) {
  k.at(cx, by, s, 1, () => {
    const hi = 1 - lo;
    k.shape([[-30, -108], [30, -108], [24, -62], [-24, -62]], null, { w: LT + 2, sharp: true });
    if (hi > .04) k.shape([[-27 + 6 * (1 - hi), -108 + (1 - hi) * 40 + 3], [27 - 6 * (1 - hi), -108 + (1 - hi) * 40 + 3], [23, -66], [-23, -66]], 'G', { line: false, sharp: true });
    k.stroke([[0, -62], [0, -44]], LT);
    k.shape([[-24, -44], [24, -44], [30, -2], [-30, -2]], null, { w: LT + 2, sharp: true });
    if (lo > .02) { const y = -4 - lo * 38; k.shape([[-29 + 5 * (1 - lo), y], [29 - 5 * (1 - lo), y], [29, -5], [-29, -5]], 'G', { line: false, sharp: true }); }
    for (let i = 1; i <= 4; i++) k.stroke([[-40, -2 - i * 9.5], [-30 + i * 1.4, -2 - i * 9.5]], LT - 1);
    if (drip) k.dot('G', 0, -42 + (phase % 4) * 9, 4.5);
  });
}

// ───────── sky: the arc of the sun, the sun, the red hour mark ─────────
export const ARC = { x0: 170, x1: 870, yB: 604, yT: 486 };
export const arcPt = u => [lerp(ARC.x0, ARC.x1, u), ARC.yB - (ARC.yB - ARC.yT) * (1 - Math.pow(2 * u - 1, 2))];
export function sunArc(k, { from = 0, to = 1 } = {}) {
  const n = 30;
  for (let i = 0; i <= n; i++) { const u = i / n; if (u < from || u > to) continue; const [x, y] = arcPt(u); k.dot('K', x, y, 3.2); }
}
export function sunDisc(k, u, P = 0, r = 34) {
  const [x, y] = arcPt(u), n = 14;
  k.shape(ell(x, y, r, r, 18), 'Y', { w: LT + 1 });
  for (let i = 0; i < n; i++) { const a = i / n * TAU + P * .05, r1 = r * 1.3, r2 = r * ((i + P) % 2 ? 1.5 : 1.7); k.stroke([[x + Math.cos(a) * r1, y + Math.sin(a) * r1], [x + Math.cos(a) * r2, y + Math.sin(a) * r2]], LT, { taper: [0, .5] }); }
}
export function hourMark(k, u, len = 30) {   // a short thick red notch across the arc
  const [x, y] = arcPt(u), [x2, y2] = arcPt(Math.min(1, u + .01)), [x1, y1] = arcPt(Math.max(0, u - .01));
  let tx = x2 - x1, ty = y2 - y1; const m = Math.hypot(tx, ty); tx /= m; ty /= m;
  thickPoly(k, [[x - ty * len, y + tx * len], [x + ty * len, y - tx * len]], 12, 'R');
}
export function dotsArc(k, u0, u1) { const n = Math.round(Math.abs(u1 - u0) * 40); for (let i = 1; i < n; i++) { const [x, y] = arcPt(lerp(u0, u1, i / n)); k.dot('K', x, y + 20, 3.4); } }

// ───────── thought bubble (double line, tail of two small circles toward `tail`) ─────────
export function bubble5(k, cx, cy, rx, ry, tail) {
  const mx = lerp(cx, tail[0], .62), my = lerp(cy + ry * .8, tail[1], .55);
  k.shape(ell(mx, my, 12, 10, 8), null, { w: LT }); k.shape(ell(lerp(cx, tail[0], .82), lerp(cy + ry * .8, tail[1], .8), 7, 6, 8), null, { w: LT - .5 });
  k.shape(ell(cx, cy, rx, ry, 22), null, { w: LT + 2 });
  k.stroke(ell(cx, cy, rx - 9, ry - 9, 22), LT - 1.5, { closed: true, taper: [0, 0] });
}
// "…" (three dots), n = how many are on
export function dots3k(k, cx, cy, n = 3, gap = 24, r = 5) { for (let i = 0; i < n; i++) k.dot('K', cx + (i - 1) * gap, cy, r); }
export function knifeIcon(k, cx, cy, s = 1) {   // a small knife (blade + handle), no lettering
  k.at(cx, cy, s, 1, () => {
    k.shape([[-40, -4], [24, -12], [48, 0], [24, 8], [-40, 6]], null, { w: LT + 1, sharp: true });
    k.stroke([[-30, 0], [34, -2]], LT - 1.5);
    k.rect(-64, -8, -40, 8, 'G', { w: LT });
  });
}

// ───────── the order sheet (tờ đơn): a paper with a few lines; cross 0..1 = the red stroke swept across it ─────────
export function orderSheet(k, cx, cy, s = 1, { cross = 0, tilt = 0, folded = false, big = false, flat = false } = {}) {
  const c = Math.cos(tilt), sn = Math.sin(tilt), R = (x, y) => [cx + (x * c - y * sn) * s, cy + (x * sn + y * c) * s];
  if (folded) {
    k.shape([[-34, -12], [34, -12], [34, 18], [-34, 18]].map(([x, y]) => R(x, y)), null, { w: LT + 1, sharp: true }); k.stroke([R(-34, 3), R(34, 3)], LT - 1.5);
    if (cross > 0) thickPoly(k, [R(-30, -16), R(30, 22)], 10, 'R');
    return;
  }
  const hw = flat ? 112 : 42, hh = flat ? 26 : 52;
  k.shape([[-hw, -hh], [hw, -hh], [hw, hh], [-hw, hh]].map(([x, y]) => R(x, y)), null, { w: LT + 2, sharp: true });
  if (flat) for (let i = 0; i < 3; i++) k.stroke([R(-90, -14 + i * 14), R(90 - (i === 2 ? 50 : 0), -14 + i * 14)], LT - 1.2);
  else for (let i = 0; i < 4; i++) k.stroke([R(-28, -30 + i * 20), R(28 - (i === 3 ? 18 : 0), -30 + i * 20)], LT - 1.2);
  if (cross > 0) {
    const a = R(-hw - 10, -hh - 8), b = R(hw + 10, hh + 8), w = big ? 18 : 12;
    thickPoly(k, [a, [lerp(a[0], b[0], cross), lerp(a[1], b[1], cross)]], w, 'R');
  }
}

// ───────── Cam's breath and a drop of sweat (6C): drawn in the local frame of the courier, same transform as drawCourier ─────────
export function pantingCam(k, cx, by, s, dir, P) {
  const sc = s * .82;
  k.at(cx, by, sc, dir, () => {
    const f = [0, 5, -4][P % 3];
    k.stroke(q([66, -286], [92 + f, -290], [116, -282 + f], 5), LT + 1, { taper: [0, .6] });
    k.stroke(q([66, -268], [94 - f, -266], [112, -256 + f], 5), LT + 1, { taper: [0, .6] });
    k.dot('G', -46, -334 + (P % 3) * 8, 6); k.dot('G', -58, -318 + ((P + 1) % 3) * 7, 4.5);
  });
}

// ───────── a mono-colour copy of a kit: fills are remapped (e.g. { R: 'G', Y: null }) so cast figures can be drawn as ink + teal icons ─────────
// (figures with cheek dots are NOT drawn through this: face() uses the kit's own dot)
export function monoKit(k, map) {
  const m = c => (c in map ? map[c] : c), nul = c => c === null || c === undefined;
  return Object.assign(Object.create(k), {
    shape: (p, f, o) => k.shape(p, nul(f) ? f : m(f), o), rect: (a, b, c, d, f, o) => k.rect(a, b, c, d, nul(f) ? f : m(f), o),
    limb: (p, w, f, o) => k.limb(p, w, nul(f) ? f : m(f), o),
    cut: (c, ...r) => { const t = m(c); if (t) k.cut(t, ...r); }, dot: (c, ...r) => { const t = m(c); if (t) k.dot(t, ...r); }, cutDot: (c, ...r) => { const t = m(c); if (t) k.cutDot(t, ...r); },
  });
}

// ───────── the night ferry landing (Tờ E, lower cell). Cell x 100-900, y 860-1300 ─────────
export const CELL_B = { x0: 100, y0: 860, x1: 900, y1: 1300 };
export const PIER_Y = 1196, WATER_Y = 1222;
export function ferryCell(k, t, P, { tilt = -14, oarBroken = true, lampOn = 1, show = 1 } = {}) {
  const { shape, rect, stroke, cut, dot } = k;
  const R = mulberry(77);
  // stars: bare-paper dots in the teal sky
  for (let i = 0; i < 14; i++) k.cutDot('G', 130 + R() * 740, 892 + R() * 110, 2.5 + R() * 2);
  // the left bank with reeds (cỏ lau), ink only
  shape([[108, WATER_Y], [108, 1150], [150, 1140], [214, 1170], [250, PIER_Y], [250, WATER_Y]], null, { w: LT + 1 });
  for (let i = 0; i < 7; i++) { const x = 118 + i * 17; stroke(q([x, 1150 + (i % 3) * 8], [x + (i % 2 ? 9 : -7), 1100 - (i % 4) * 8], [x + (i % 2 ? 22 : -14), 1058 - (i % 3) * 10], 5), LT, { taper: [.1, .6] }); }
  // the plank pier on three posts
  [180, 400, 560].forEach(x => rect(x - 9, PIER_Y + 26, x + 9, 1266, 'K', { w: LT }));
  rect(108, PIER_Y, 620, PIER_Y + 26, null, { w: LT + 3 });
  for (let i = 1; i < 11; i++) stroke([[108 + i * 46.5, PIER_Y + 2], [108 + i * 46.5, PIER_Y + 24]], LT - 1.2);
  // the water: bare paper with an ink edge (ripples are drawn on top at 12 fps)
  rect(108, WATER_Y + 26, 892, 1292, null, { w: LT });
  // lantern post at the pier end, a red lantern, a small warm halo
  rect(612, 1010, 628, PIER_Y, 'K', { w: LT });
  const lf = lampOn ? [1, .92, 1.06][P % 3] : 0;
  shape(ell(620, 1062, 64 * lf, 64 * lf, 20), 'Y', { line: false });
  stroke([[620, 1010], [620, 1022]], LT);
  k.at(620, 1022, .62, 1, () => {
    rect(-16, 0, 16, 10, 'K', { w: LT });
    shape(ell(0, 48, 40, 46, 16), 'R', { w: LW - 2 });
    for (let i = -1; i <= 1; i++) cut('R', q([i * 12, 6], [i * 30, 48], [i * 12, 92], 6), 2.4);
    rect(-16, 90, 16, 100, 'K', { w: LT });
  });
  // the boat: tilted, red hull, right side sunk below the waterline; a broken oar; a plank sprung from the side
  const bx = 735, by = 1262, a = tilt * Math.PI / 180, ca = Math.cos(a), sa = Math.sin(a), Rt = (x, y) => [bx + x * ca - y * sa, by + x * sa + y * ca];
  shape([[-120, -22], [120, -22], [92, 22], [-92, 22]].map(([x, y]) => Rt(x, y)), 'R', { w: LW - 1, sharp: true });
  for (let i = 0; i < 5; i++) cut('R', [Rt(-92 + i * 46, -16), Rt(-84 + i * 42, 16)], 2.4);
  stroke([Rt(-120, -22), Rt(-136, -42)], LT + 2); stroke([Rt(120, -22), Rt(138, -36)], LT + 2);
  if (oarBroken) {
    stroke([[470, 1238], [548, 1252]], LT + 4); stroke([[548, 1252], [556, 1240], [566, 1248], [560, 1258]], LT);
    stroke([[826, 1262], [880, 1252]], LT + 4); stroke([[826, 1262], [820, 1252], [812, 1260]], LT);
  }
  shape([[640, 1232], [676, 1224], [680, 1232], [644, 1240]], null, { w: LT, sharp: true });   // the plank off the side
}
// ripples of the ferry water, drawn at 12 fps straight onto the sheet (plain strokes), avoiding the boat
export function ferryRipples(c, t) {
  const st = Math.floor(t * 12 + 1e-6);
  c.save(); c.strokeStyle = PAL.G; c.lineWidth = 3.6; c.lineCap = 'round'; c.globalAlpha = .9;
  for (let r = 0; r < 3; r++) for (let i = 0; i < 6; i++) {
    const ph = (st + r * 3 + i) % 9, x = 140 + i * 128 + ((st + r * 4) % 9) * 3 + r * 22, y = 1240 + r * 22;
    if (x > 600 && x < 880 && y > 1210) continue;
    if (x > 400 && x < 580 && y < 1262) continue;
    c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 14, y - 5 - (ph % 3), x + 30, y); c.stroke();
  }
  c.restore();
}

// ───────── crescent moon ─────────
export function moon5(k, cx, cy, r) {
  k.shape(ell(cx, cy, r, r, 24), 'Y', { w: LT + 1 });
  k.shape(ell(cx + r * .55, cy - r * .2, r * .92, r * .92, 24), 'G', { line: false });
}
// ───────── the forge (lò rèn), small: teal walls, a black doorway, fire in it. ink = line only (diagram icon) ─────────
export function forgeSmall(k, cx, by, s, P = 0, { fire = false, ink = false, smoke = true } = {}) {
  const { shape, rect, cut, stroke } = k;
  k.at(cx, by, s, 1, () => {
    shape([[-100, 0], [-100, -150], [-52, -202], [52, -202], [100, -150], [100, 0]], ink ? null : 'G', { w: LW, sharp: true });
    if (!ink) for (let r = 0; r < 3; r++) for (let i = 0; i < 4; i++) cut('G', [[-80 + i * 40 + (r % 2) * 20, -170 + r * 38], [-54 + i * 40 + (r % 2) * 20, -170 + r * 38]], 2.6);
    shape([[-50, 0], [-50, -92], [-24, -124], [24, -124], [50, -92], [50, 0]], 'K', { w: LT + 2, sharp: true });
    rect(56, -254, 90, -196, ink ? null : 'G', { w: LT + 2 });
    if (fire) {
      const f = [0, 8, -6][P % 3];
      shape([[-36, 0], [-30, -34 + f], [-10, -66], [4, -38 - f], [16, -72 + f], [34, 0]], 'R', { w: LT + 1, sharp: true });
      shape([[-10, 0], [0, -30 - f], [12, 0]], 'Y', { w: LT, sharp: true });
    }
    if (smoke && fire) for (let i = 0; i < 3; i++) stroke(q([73, -262 - i * 30], [73 + [0, 10, -8][(P + i) % 3], -280 - i * 30], [73, -298 - i * 30], 4), LT, { taper: [.1, .5] });
  });
}

// ───────── the back of the sheet: icons and diagram pieces (ink + teal; ONE red accent at a time) ─────────
// Bà Hai, small, ink + teal, no cheeks (the red accent of the diagram must stay unique)
export function baHaiIcon(k, cx, by, s, dir = 1, { finger = true } = {}) {
  const { shape, stroke, cut, hand, foot, limb, face } = k;
  k.at(cx, by, s, dir, () => {
    shape([[-100, -22], [-60, -170], [60, -170], [100, -22], [60, -8], [-60, -8]], 'K', { w: LW });
    for (let i = 0; i < 4; i++) cut('K', q([-70 + i * 6, -60 - i * 26], [0, -50 - i * 30], [70 - i * 6, -60 - i * 26], 6), 2.4);
    foot(-28, -6); foot(30, -6);
    shape([[-54, -236], [-50, -160], [50, -160], [56, -236], [26, -252], [-26, -252]], 'G', { w: LW });
    stroke([[-24, -240], [-28, -170]], LT - 1); stroke([[24, -240], [28, -170]], LT - 1);
    limb([[-54, -230], [-90, -186], [-64, -138]], [32, 28, 22], 'G'); hand(-62, -134, 14);
    if (finger) { limb([[56, -232], [98, -214], [92, -290]], [32, 28, 22], 'G'); hand(92, -298, 14); shape([[86, -312], [98, -312], [97, -342], [87, -342]], null, { w: LT, sharp: true }); }
    else { limb([[56, -232], [92, -200], [70, -150]], [32, 28, 22], 'G'); hand(68, -144, 14); }
    face(0, -292, 50, 1, { brow: 1.2, open: false, cheek: false });
    shape([[-54, -300], [-52, -346], [-14, -378], [34, -372], [66, -346], [104, -362], [84, -330], [58, -318], [40, -332], [0, -340], [-34, -332]], 'K', { w: LW - 2 });
    cut('K', q([-40, -350], [0, -366], [44, -350], 6), 2.6);
  });
}
// a plain clock face: no numbers, no ticks. hand = angle (rad, 0 = twelve, clockwise); sector = [a0, a1] red fan (null = none); rays = sun rays still on (0..1)
export function clockFace(k, cx, cy, r, { hand = 0, sector = null, rays = 0, hands = true } = {}) {
  if (rays > 0) for (let i = 0; i < 14; i++) { const a = i / 14 * TAU, r1 = r * 1.18, r2 = r * (1.18 + .3 * rays * (i % 2 ? .7 : 1)); k.stroke([[cx + Math.cos(a) * r1, cy + Math.sin(a) * r1], [cx + Math.cos(a) * r2, cy + Math.sin(a) * r2]], LT, { taper: [0, .5] }); }
  k.shape(ell(cx, cy, r, r, 24), null, { w: LW });
  if (sector && sector[1] > sector[0] + .02) {
    const pts = [[cx, cy]]; const n = Math.max(3, Math.round((sector[1] - sector[0]) / .15));
    for (let i = 0; i <= n; i++) { const a = lerp(sector[0], sector[1], i / n); pts.push([cx + Math.sin(a) * (r - 8), cy - Math.cos(a) * (r - 8)]); }
    k.shape(pts, 'R', { w: LT, sharp: true });
  }
  k.stroke(ell(cx, cy, r - 11, r - 11, 22), LT - 1.5, { closed: true, taper: [0, 0] });
  if (hands) {
    k.stroke([[cx, cy], [cx + Math.sin(hand) * r * .76, cy - Math.cos(hand) * r * .76]], LT + 3);
    k.stroke([[cx, cy], [cx + Math.sin(hand / 12) * r * .5, cy - Math.cos(hand / 12) * r * .5]], LT + 4);
    k.dot('K', cx, cy, 6);
  }
}
// request arrow pieces: teal thick arrow; hanging arrow (head wobbles, never arrives): from (x0,y) toward (x1,y) with `wob` offset on the head
export function hangArrow(k, x0, y, x1, wob = 0, w = 16) {
  const hx = x1, hy = y + wob;
  k.shape([[x0, y - w / 2], [hx - 30, y - w / 2 + wob * .5], [hx - 30, y - w * 1.6 + wob], [hx + 6, hy], [hx - 30, y + w * 1.6 + wob], [hx - 30, y + w / 2 + wob * .5], [x0, y + w / 2]], 'G', { w: LT + 1.5, sharp: true });
}
// resource bar (thanh tài nguyên): a tall frame with fill from the bottom; `red` = fill colour R
export function resBar(k, x0, y0, x1, y1, level, red = false) {
  k.rect(x0, y0, x1, y1, null, { w: LW });
  const h = (y1 - y0 - 14) * clamp(level);
  if (h > 2) k.rect(x0 + 7, y1 - 7 - h, x1 - 7, y1 - 7, red ? 'R' : 'G', { w: LT });
  for (let i = 1; i < 5; i++) k.stroke([[x0 - 14, y0 + i * (y1 - y0) / 5], [x0, y0 + i * (y1 - y0) / 5]], LT - .5);
}
// a hand squeezing from the left (dir 1) or right (dir -1): palm + three fingers + thumb, ink only
export function clampHand(k, x, y, dir) {
  k.at(x, y, 1, dir, () => {
    k.shape([[-46, -26], [10, -30], [30, -24], [30, 24], [10, 30], [-46, 26]], null, { w: LT + 1 });
    for (let i = 0; i < 3; i++) k.shape(ell(30, -20 + i * 20, 14, 8, 8), null, { w: LT });
    k.shape(ell(-6, -36, 12, 8, 8, .5), null, { w: LT });
    k.stroke([[-46, -10], [-80, -10]], LT + 6);
  });
}
// the slider (thanh trượt) and its red knob
export function sliderTrack(k, x0, x1, y) {
  k.rect(x0, y - 10, x1, y + 10, null, { w: LT + 2 });
  [x0, x1].forEach(x => k.stroke([[x, y - 28], [x, y + 28]], LT + 3));
}
export function knob(k, x, y) { k.shape(ell(x, y, 26, 26, 16), 'R', { w: LW - 1 }); k.cutDot('R', x, y, 7); }

// histogram of a response-time distribution: a long right tail. Illustration only, no values. Returns the x of every column.
export const HIST = { x0: 130, w: 41, step: 47, base: 760, h: [60, 140, 240, 296, 322, 296, 236, 176, 126, 88, 60, 40, 26, 16, 10, 6], cut: 13 };
export function histCols(k, upto) {   // upto = number of columns drawn (can be fractional)
  const n = HIST.h.length;
  for (let i = 0; i < n; i++) {
    const f = clamp(upto - i); if (f <= 0) continue;
    const x = HIST.x0 + i * HIST.step, h = HIST.h[i] * f;
    k.rect(x, HIST.base - h, x + HIST.w, HIST.base, i >= HIST.cut && upto >= n + .5 ? 'R' : 'G', { w: LT });
  }
}
export const HIST_CUTX = HIST.x0 + HIST.cut * HIST.step - 6;
// axis with a drawn arrowhead
export function axis5(k, x0, x1, y) { k.stroke([[x0, y], [x1, y]], LT + 3); k.stroke([[x1 - 22, y - 14], [x1, y], [x1 - 22, y + 14]], LT + 3); }
export function tickX(k, x, y, r = 24) { k.stroke([[x - r, y - r], [x + r, y + r]], LT + 4); k.stroke([[x + r, y - r], [x - r, y + r]], LT + 4); }
