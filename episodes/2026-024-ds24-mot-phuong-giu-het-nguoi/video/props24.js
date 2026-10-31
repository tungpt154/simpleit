// New props for ds24 "Một phường giữ hết người khuân vác" (everything is drawn with the kit; the only lettering is set by main.js as text on the print).
// Colour rules of the storyboard: paper is the ground; yellow ONLY in the narrow strip of earth, the cast colours (cast.js) and the core of a flame (never a wide fill).
// Porters: paper tunic (shared team) or a team colour (red = coal, teal = granary, black = forge); nón lá paper with ink ribs. The back of the sheet is ink + teal + ONE thin vermilion accent at a time.
// Counts are pictures, never digits. No product names; the only words are set by main.js.
import { lerp, clamp, TAU } from '/core/lib.js';
import { LW, LT, ell, q } from './kit.js';
import { thickPoly } from './props4.js';
import { dashedInk } from './props9.js';
import { hourglass } from './props10.js';
import { forgeSmall } from './props5.js';

// a double ink frame; the engine leaves the closing (left) edge of a rect open, so it is stroked by hand
export function frame24(k, x0, y0, x1, y1, w = LW) {
  k.rect(x0, y0, x1, y1, null, { w }); k.rect(x0 + 9, y0 + 9, x1 - 9, y1 - 9, null, { w: LT - 1.4 });
  k.stroke([[x0, y1], [x0, y0]], w - .5, { taper: [0, 0] }); k.stroke([[x0 + 9, y1 - 9], [x0 + 9, y0 + 9]], LT - 1, { taper: [0, 0] });
}

// ───────────── 1. the rice sack (bao gạo): woven body, black tie, an ear of rice on its face (so it cannot be read as a bag of money) ─────────────
export function sack24(k, cx, by, s = 1, { ghost = false } = {}) {
  k.at(cx, by, s, 1, () => {
    const body = [[-44, 0], [-54, -56], [-38, -98], [-14, -112], [14, -112], [38, -98], [54, -56], [44, 0]];
    if (ghost) { for (let i = 0; i < body.length; i++) dashedInk(k, body[i][0], body[i][1], body[(i + 1) % body.length][0], body[(i + 1) % body.length][1], 5, 12, 9); return; }
    k.shape(body, null, { w: LT + 2.4 });
    k.rect(-20, -112, 20, -96, 'K', { w: LT - 1 });                       // the tie
    for (let j = 0; j < 3; j++) k.stroke([[-40 + j * 4, -30 - j * 20], [40 - j * 4, -30 - j * 20]], LT - 1.8, { taper: [.3, .3] });
    k.stroke([[0, -18], [0, -80]], LT);                                   // ear of rice: stalk + grains
    for (let j = 0; j < 4; j++) { const y = -78 + j * 14; k.shape(ell(-9, y, 8, 4.5, 8, -.6), 'K', { w: 1, line: false }); k.shape(ell(9, y, 8, 4.5, 8, .6), 'K', { w: 1, line: false }); }
  });
}
// a pile of sacks seen from the side: rows of 3-2-1 (n = how many are shown, bottom row first)
export function sackPile24(k, cx, by, s, n = 6) {
  const spots = [[-86, 0], [0, 0], [86, 0], [-43, -92], [43, -92], [0, -184]];
  spots.slice(0, n).forEach(([dx, dy]) => sack24(k, cx + dx * s, by + dy * s, s * .9));
}

// ───────────── 2. the porter (người khuân vác). Local frame as cast.js: feet at (0,0), up = negative; a standing adult is ~420 tall with the hat ─────────────
// opts: dir (+1 right), pose 'stand' | 'walk' | 'sit', team null | 'R' | 'G' | 'K' (tunic colour), load 'none' | 'sack' | 'coal', pole (draw the carrying pole), P (animation phase), fan (swing angle, sit only)
export function porter24(k, cx, by, s, { dir = 1, pose = 'stand', team = null, load = 'none', pole = true, P = 0, fan = null } = {}) {
  const sit = pose === 'sit', st = [0, 1, -1][P % 3];
  k.at(cx, by, s, dir, () => {
    const hy = sit ? -226 : -292, sh = sit ? -176 : -236;
    if (!sit) {
      const sw = pose === 'walk' ? (P % 2 ? 16 : -16) : 0;
      k.stroke([[-18, -118], [-22 + sw, -10]], LT + 5); k.stroke([[18, -118], [24 - sw, -10]], LT + 5);
      k.foot(-22 + sw, -8); k.foot(26 - sw, -8);
    } else {
      k.shape(ell(0, -26, 84, 30, 14), null, { w: LW - 1 });
      k.stroke([[-34, -30], [34, -22]], LT);
    }
    // the carrying pole (đòn gánh) with two baskets: behind the tunic when sitting (lying on the ground)
    if (pole) {
      if (sit) k.stroke([[-120, -4], [120, -8]], LT + 5, { taper: [.1, .1] });
      else {
        const by0 = sh - 14 + st;
        k.stroke([[-124, by0 + 8], [128, by0 - 6]], LT + 6, { taper: [.1, .1] });
        [[-118, by0 + 8], [122, by0 - 6]].forEach(([x, y], i) => {
          k.stroke([[x - 22, y + 2], [x - 30, y + 84]], LT - 1); k.stroke([[x + 22, y - 2], [x + 30, y + 84]], LT - 1);
          if (load === 'sack') sack24(k, cx + x * s * dir, by + (y + 100) * s, .5 * s);
          else if (load === 'coal') { k.shape(ell(x, y + 92, 40, 14, 10), null, { w: LT + 1 }); [[-14, 76], [8, 70], [20, 78]].forEach(([dx, dy]) => k.shape(ell(x + dx, y + dy, 11, 9, 8), 'K', { w: 1, line: false })); }
          else k.shape(ell(x, y + 92, 40, 14, 10), null, { w: LT + 1 });
        });
      }
    }
    // tunic
    const tun = sit ? [[-54, -170], [-60, -62], [60, -62], [54, -170], [26, -190], [-26, -190]] : [[-56, -236], [-52, -118], [52, -118], [58, -236], [28, -254], [-28, -254]];
    k.shape(tun, team, { w: LW });
    k.stroke([[0, sh - 14], [2, sit ? -64 : -120]], LT);
    k.shape([[-54, sit ? -90 : -150], [54, sit ? -90 : -150], [54, sit ? -72 : -132], [-54, sit ? -72 : -132]], 'K', { w: LT, sharp: true });   // the belt
    // arms
    if (sit) { k.limb([[-50, -164], [-76, -120], [-52, -66]], [30, 26, 22], team); k.hand(-50, -62, 13); k.limb([[50, -164], [78, -120], [56, -66]], [30, 26, 22], team); k.hand(54, -62, 13); }
    else if (!pole) { k.limb([[52, sh + 6], [72, sh + 64], [62, sh + 124]], [30, 26, 22], team); k.hand(62, sh + 128, 13); k.limb([[-52, sh + 6], [-72, sh + 64], [-62, sh + 124]], [30, 26, 22], team); k.hand(-62, sh + 128, 13); }
    else { k.limb([[52, sh + 6], [88, sh + 8], [112, sh - 6]], [30, 26, 22], team); k.hand(112, sh - 8, 13); k.limb([[-52, sh + 6], [-84, sh + 4], [-112, sh - 12]], [30, 26, 22], team); k.hand(-112, sh - 14, 13); }
    k.face(0, hy, 48, 1);
    // nón lá: paper cone with ink ribs and a chin strap
    k.shape([[0, hy - 128], [-84, hy - 30], [-40, hy - 42], [0, hy - 46], [40, hy - 42], [84, hy - 30]], null, { w: LW });
    for (let i = 1; i < 4; i++) k.stroke(q([-(72 - i * 14), hy - 34 - i * 12], [0, hy - 40 - i * 14], [72 - i * 14, hy - 34 - i * 12], 6), LT - 1.6, { taper: [.3, .3] });
    k.stroke([[-30, hy - 40], [-34, hy - 4]], LT - 1); k.stroke([[30, hy - 40], [34, hy - 4]], LT - 1);
    if (fan !== null) { const ax = 78, ay = -92; k.stroke([[ax, ay], [ax + Math.sin(fan) * 70, ay - Math.cos(fan) * 70]], LT + 2, { taper: [.1, .1] }); k.shape(ell(ax + Math.sin(fan) * 74, ay - Math.cos(fan) * 74, 30, 14, 10, fan), null, { w: LT }); }
  });
}
// the same porter as a dashed outline only: "should be here, is not"
export function ghostPorter24(k, cx, by, s) {
  k.at(cx, by, s, 1, () => {
    const pts = [[0, -420], [-84, -322], [-40, -336], [-44, -250], [-56, -236], [-52, -10], [52, -10], [58, -236], [44, -250], [40, -336], [84, -322]];
    for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i + 1) % pts.length]; dashedInk(k, a[0], a[1], b[0], b[1], 6, 18, 12); }
  });
}

// ───────────── 3. the coal kiln (lò than): a black dome with brick joints, a mouth that glows or is dull, a chimney, a heap of coal ─────────────
export function loThan24(k, cx, by, s, { P = 0, glow = true, smoke = 1 } = {}) {
  k.at(cx, by, s, 1, () => {
    const dome = []; for (let i = 0; i <= 16; i++) { const a = Math.PI * i / 16; dome.push([-170 * Math.cos(a), -190 * Math.sin(a)]); }
    k.shape([...dome, [170, 0]], 'K', { w: LW });
    for (let r = 1; r < 5; r++) k.cut('K', Array.from({ length: 13 }, (_, i) => { const a = Math.PI * (i / 12), rr = 1 - r * .17; return [-170 * rr * Math.cos(a), -190 * rr * Math.sin(a)]; }), 2.6);
    for (let i = 1; i < 6; i++) { const a = Math.PI * i / 6; k.cut('K', [[-60 * Math.cos(a), -40 * Math.sin(a) - 8], [-168 * Math.cos(a), -188 * Math.sin(a)]], 2.4); }
    k.shape([[-46, 0], [-46, -72], [-22, -108], [22, -108], [46, -72], [46, 0]], glow ? 'R' : null, { w: LT + 2 });
    if (glow) k.shape([[-18, 0], [-6, -46 + [0, 6, -4][P % 3]], [8, -30], [18, 0]], 'Y', { w: LT, sharp: true });
    k.rect(80, -262, 116, -150, 'K', { w: LT + 1 }); k.rect(72, -272, 124, -258, 'K', { w: LT });
    for (let i = 0; i < smoke; i++) k.stroke(q([98, -280 - i * 34], [98 + [0, 10, -8][(P + i) % 3], -300 - i * 34], [98, -318 - i * 34], 5), LT, { taper: [0, .7] });
    [[196, -14, 34, 20], [230, -12, 24, 15], [190, -40, 22, 16]].forEach(([x, y, rx, ry], i) => k.shape(ell(x, y, rx, ry, 9), 'K', { w: LT, seed: i }));
  });
}

// ───────────── 4. a boat in section with bulkheads (the compartment idea). x0..x1 = deck line, y0 = deck, y1 = keel ─────────────
// parts = x positions of the partitions; flood = index of a flooded compartment (-1 none) with level 0..1; line = the water line outside
const hullX = (x0, x1, y0, y1, y, side) => side < 0 ? lerp(x0, x0 + 70, (y - y0) / (y1 - y0)) : lerp(x1, x1 - 70, (y - y0) / (y1 - y0));
export function hull24(k, x0, y0, x1, y1, { parts = [], flood = -1, level = 0, P = 0, partFill = 'G', hole = false } = {}) {
  k.shape([[x0 - 10, y0 - 46], [x0 + 40, y0], [x1 - 40, y0], [x1 + 10, y0 - 46], [x1 - 70, y1], [x0 + 70, y1]], null, { w: LW + 1, sharp: true });
  k.stroke([[x0 + 70, y1], [x0 - 10, y0 - 46]], LW + 1, { taper: [0, 0] });
  const xs = [null, ...parts, null];
  if (flood >= 0 && level > 0) {
    const a = xs[flood] ?? null, b = xs[flood + 1] ?? null, yTop = lerp(y1 - 6, y0 + (y1 - y0) * .22, level);
    const xl = a ?? hullX(x0, x1, y0, y1, yTop, -1) + 4, xr = b ?? hullX(x0, x1, y0, y1, yTop, 1) - 4;
    k.shape([[xl + 8, yTop], [xr - 8, yTop], [xr - 8, y1 - 8], [xl + 8, y1 - 8]], 'G', { w: LT - 1, sharp: true, line: false });
    for (let r = 0; r < 3; r++) { const y = yTop + 12 + r * 26; if (y < y1 - 14) k.cut('G', Array.from({ length: 9 }, (_, i) => [lerp(xl + 14, xr - 14, i / 8), y + (i % 2 ? 5 : -5) * [1, -1, 1][(P + r) % 3]]), 2.6); }
  }
  parts.forEach(x => { k.rect(x - 8, y0, x + 8, y1 - 6, partFill, { w: LT + 1 }); for (let j = 1; j < 5; j++) if (partFill) k.cut(partFill, [[x - 7, y0 + j * (y1 - y0) / 5], [x + 7, y0 + j * (y1 - y0) / 5]], 2.2); });
  if (hole && flood >= 0) { const a = xs[flood], b = xs[flood + 1]; const hx = (a ?? x0 + 120) + ((b ?? x1 - 120) - (a ?? x0 + 120)) / 2, hy = y1 - 40; k.shape(ell(hx, hy, 16, 12, 8), 'K', { w: LT }); k.stroke([[hx - 26, hy - 20], [hx - 8, hy - 8]], LT); k.stroke([[hx + 26, hy - 20], [hx + 8, hy - 8]], LT); }
}
// waves along a water line (ink), from x0 to x1 at height y, phase P
export function waves24(k, x0, x1, y, P = 0, rows = 2) {
  for (let r = 0; r < rows; r++) {
    const pts = []; for (let x = x0; x <= x1; x += 14) pts.push([x, y + r * 30 + Math.sin(x / 24 + P * 1.1 + r * 1.7) * 7]);
    k.stroke(pts, LT, { taper: [.4, .4] });
  }
}

// ───────────── 5. the back of the sheet: cells, services, switch, coins ─────────────
// a tiny porter head (hat + head + shoulders) centred at (cx, cy) in a circle of radius r. mode: 'free' (outline), 'busy' (black disc, white lines), 'ghost' (dashed circle)
export function cell24(k, cx, cy, r, mode = 'free') {
  if (mode === 'ghost') { const n = 14; for (let i = 0; i < n; i += 1) if (i % 2 === 0) k.stroke([[cx + Math.cos(i / n * TAU) * r, cy + Math.sin(i / n * TAU) * r], [cx + Math.cos((i + 1) / n * TAU) * r, cy + Math.sin((i + 1) / n * TAU) * r]], LT - .6, { taper: [0, 0] }); return; }
  const busy = mode === 'busy';
  k.shape(ell(cx, cy, r, r, 16), busy ? 'K' : null, { w: LT + 1.5 });
  const hat = [[cx, cy - r * .86], [cx - r * .7, cy - r * .12], [cx + r * .7, cy - r * .12]];
  if (busy) { k.cut('K', [...hat, hat[0]], 2.6, true); k.cut('K', ell(cx, cy + r * .22, r * .3, r * .3, 10), 2.6, true); k.cut('K', q([cx - r * .55, cy + r * .78], [cx, cy + r * .42], [cx + r * .55, cy + r * .78], 5), 2.6); }
  else { k.shape(hat, null, { w: LT - .4, sharp: true }); k.shape(ell(cx, cy + r * .22, r * .3, r * .3, 10), null, { w: LT - .6 }); k.stroke(q([cx - r * .55, cy + r * .78], [cx, cy + r * .42], [cx + r * .55, cy + r * .78], 5), LT - .6); }
}
// a service (dịch vụ): double frame + a small rack of three drawers with two lamps; slow = an hourglass in the corner
export function svc24(k, x0, y0, x1, y1, { slow = false, sand = 2, icon = true } = {}) {
  frame24(k, x0, y0, x1, y1, LW);
  if (icon) {
    const ix = x0 + 62, iy = (y0 + y1) / 2;
    k.rect(ix - 34, iy - 42, ix + 34, iy + 42, null, { w: LT + 1 });
    [-22, 0, 22].forEach(y => k.stroke([[ix - 28, iy + y], [ix + 10, iy + y]], LT - .6)); k.dot('K', ix + 22, iy - 22, 4); k.dot('K', ix + 22, iy, 4);
  }
  if (slow) hourglass(k, x1 - 56, (y0 + y1) / 2, .42, sand);
}
// a cầu dao (knife switch) in ink: base plate, two posts, a lever blade (open = raised), a handle; tag = a small red tag hanging (the "TẠM HẾT" tag of ds23, no lettering here)
export function cauDao24(k, cx, cy, s = 1, { open = true, tag = false } = {}) {
  k.at(cx, cy, s, 1, () => {
    k.rect(-70, -56, 70, 56, null, { w: LW }); k.stroke([[-70, 56], [-70, -56]], LW - .5, { taper: [0, 0] });
    k.shape(ell(-44, 30, 12, 12, 10), 'K', { w: LT }); k.shape(ell(44, 30, 12, 12, 10), 'K', { w: LT });
    k.rect(-56, 22, -32, 40, 'K', { w: LT - 1 });
    const ex = open ? 40 : 44, ey = open ? -34 : 30;
    k.stroke([[-44, 30], [ex, ey]], LT + 5, { taper: [.1, .1] });
    k.shape(ell(ex, ey, 11, 11, 8), 'K', { w: LT });
    k.stroke([[ex, ey], [ex + (open ? 10 : 0), ey - (open ? 22 : 0)]], LT + 2);
    if (tag) { k.stroke([[50, 56], [50, 74]], LT - 1); k.rect(30, 74, 70, 112, 'R', { w: LT, sharp: true }); k.cut('R', [[38, 90], [62, 90]], 2.6); }
  });
}
// a coin (round with a square hole), stack of n coins: (cx, by) = bottom centre
export function coin24(k, cx, by, n, s = 1) {
  for (let i = 0; i < n; i++) {
    const y = by - 14 * s - i * 24 * s;
    k.shape(ell(cx, y, 46 * s, 15 * s, 14), null, { w: LT + 1.5 });
    k.stroke([[cx - 46 * s, y], [cx - 46 * s, y + 18 * s]], LT + 1); k.stroke([[cx + 46 * s, y], [cx + 46 * s, y + 18 * s]], LT + 1);
    k.rect(cx - 7 * s, y - 4 * s, cx + 7 * s, y + 4 * s, 'K', { w: 1, line: false });
  }
}
// a wall (vách) of a given thickness, standing between y0 and y1: teal with bamboo-like joints
export function wall24(k, x, y0, y1, th) {
  k.rect(x - th / 2, y0, x + th / 2, y1, 'G', { w: LT + 1 });
  for (let j = 1; j < 5; j++) k.cut('G', [[x - th / 2 + 1, y0 + j * (y1 - y0) / 5], [x + th / 2 - 1, y0 + j * (y1 - y0) / 5]], 2.2);
}

// ───────────── 6. teaser: pennant poles (cờ phướn), the market gate ─────────────
const FLAG_FILL = ['R', 'G', 'K', 'R', 'G', 'K', 'R', 'G', 'K', 'R'];
export function flag24(k, cx, by, topY, i, sway = 0) {
  k.stroke([[cx, by], [cx, topY]], LT + 3); k.dot('K', cx, topY - 4, 6);
  k.stroke([[cx, topY + 10], [cx + 56, topY + 10 + sway]], LT + 1);
  const x0 = cx + 6, x1 = cx + 56, y0 = topY + 12, y1 = topY + 150, f = FLAG_FILL[i % 10];
  k.shape([[x0, y0], [x1, y0 + sway], [x1, y1], [(x0 + x1) / 2, y1 - 22], [x0, y1]], f, { w: LT + 1, sharp: true });
  const pat = i % 4;
  if (pat === 0) for (let j = 0; j < 3; j++) k.cut(f, [[x0 + 4, y0 + 24 + j * 30], [x1 - 4, y0 + 24 + j * 30]], 3);
  else if (pat === 1) for (let j = 0; j < 4; j++) k.cutDot(f, (x0 + x1) / 2, y0 + 22 + j * 26, 6);
  else if (pat === 2) k.cut(f, Array.from({ length: 9 }, (_, j) => [(x0 + x1) / 2 + (j % 2 ? 12 : -12), y0 + 14 + j * 14]), 3);
  else { k.cut(f, [[x0 + 4, y0 + 10], [x1 - 4, y0 + 60]], 3); k.cut(f, [[x1 - 4, y0 + 10], [x0 + 4, y0 + 60]], 3); }
}
export function marketGate24(k, cx, by, s = 1) {
  k.at(cx, by, s, 1, () => {
    [-200, 160].forEach(x => { k.rect(x, -330, x + 40, 0, 'R', { w: LW }); for (let j = 0; j < 5; j++) k.cut('R', [[x + 6, -300 + j * 60], [x + 34, -300 + j * 60]], 2.6); k.rect(x - 10, -8, x + 50, 6, 'K', { w: LT }); });
    k.shape([[-250, -330], [-190, -392], [190, -392], [250, -330], [220, -318], [-220, -318]], 'G', { w: LW, sharp: true });
    for (let r = 0; r < 2; r++) for (let i = 0; i < 8; i++) { const x = -190 + i * 54 + r * 27; k.cut('G', q([x - 18, -352 + r * 20], [x, -366 + r * 20], [x + 18, -352 + r * 20], 4), 2.6); }
    k.rect(-250, -404, 250, -390, 'K', { w: LT });
    k.rect(-130, -300, 130, -214, null, { w: LW - 1 }); k.rect(-122, -292, 122, -222, 'R', { w: 1, line: false });
    [-200, 200].forEach(x => { k.stroke([[x, -330], [x, -350]], LT); k.shape(ell(x, -320, 18, 24, 10), 'R', { w: LT }); });
  });
}

// ───────────── 7. a speech bubble: super-ellipse, thick ink line, paper, tail pointing at (tx, ty) ─────────────
const se = (cx, cy, rx, ry, n = 36, e = .5) => Array.from({ length: n }, (_, i) => { const a = i / n * TAU, c = Math.cos(a), s = Math.sin(a); return [cx + rx * Math.sign(c) * Math.abs(c) ** e, cy + ry * Math.sign(s) * Math.abs(s) ** e]; });
export function bubble24(k, cx, cy, w, h, tx, ty) {
  const bot = cy + h / 2, bx = clamp(tx, cx - w / 2 + 34, cx + w / 2 - 34), tw = Math.min(15, h * .2);
  k.shape(se(cx, cy, w / 2, h / 2), null, { w: LW - 1 });
  k.shape([[bx - tw, bot - 7], [bx + tw, bot - 7], [tx, ty]], null, { w: LT, line: false, sharp: true });
  k.stroke([[bx - tw, bot - 1], [tx, ty]], LW - 2, { taper: [0, .2] }); k.stroke([[bx + tw, bot - 1], [tx, ty]], LW - 2, { taper: [0, .2] });
}
// dashed ellipse (a "should be here" heap or outline)
export function dashedEll24(k, cx, cy, rx, ry, n = 20) { for (let i = 0; i < n; i += 2) k.stroke([[cx + Math.cos(i / n * TAU) * rx, cy + Math.sin(i / n * TAU) * ry], [cx + Math.cos((i + 1) / n * TAU) * rx, cy + Math.sin((i + 1) / n * TAU) * ry]], LT, { taper: [0, 0] }); }
// small stall for the market (bà Hai's) is props5.stall5; a forge is props5.forgeSmall (re-exported so front.js imports from one place)
export { forgeSmall };

// ───────────── 8. pieces of the boat, separately (the back of the sheet prints them one at a time) ─────────────
export function hullShell24(k, x0, y0, x1, y1) { k.shape([[x0 - 10, y0 - 46], [x0 + 40, y0], [x1 - 40, y0], [x1 + 10, y0 - 46], [x1 - 70, y1], [x0 + 70, y1]], null, { w: LW + 1, sharp: true }); k.stroke([[x0 + 70, y1], [x0 - 10, y0 - 46]], LW + 1, { taper: [0, 0] }); }
export function bulk24(k, x, y0, y1, w = 16) { k.rect(x - w / 2, y0, x + w / 2, y1 - 6, 'G', { w: LT + 1 }); for (let j = 1; j < 5; j++) k.cut('G', [[x - w / 2 + 1, y0 + j * (y1 - y0) / 5], [x + w / 2 - 1, y0 + j * (y1 - y0) / 5]], 2.2); }
export function floodComp24(k, xl, xr, y0, y1, level, P = 0) {
  const yTop = lerp(y1 - 6, y0 + (y1 - y0) * .22, level);
  k.shape([[xl, yTop], [xr, yTop], [xr, y1 - 8], [xl, y1 - 8]], 'G', { w: LT - 1, sharp: true, line: false });
  for (let r = 0; r < 4; r++) { const y = yTop + 12 + r * 28; if (y < y1 - 14) k.cut('G', Array.from({ length: 9 }, (_, i) => [lerp(xl + 12, xr - 12, i / 8), y + (i % 2 ? 5 : -5) * [1, -1, 1][(P + r) % 3]]), 2.6); }
}
