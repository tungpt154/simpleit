// ds29 "Làng ốm mà không ai biết": props. The first block (gate, stall, sacks, trays, boxes, arrows) is reused from ds25; the new ones follow at the end.
// Colour rules: yellow ONLY in the narrow strip of earth, the cast colours and the small core of a flame; roofs red/teal; back of the sheet ink + teal + ONE red accent at a time.
import { lerp, clamp, TAU } from '/core/lib.js';
import { LW, LT, ell, q } from './kit.js';
import { CAST } from './cast.js';
import { thickPoly } from './props4.js';
import { dashedInk } from './props9.js';
import { arrow10 } from './props10.js';

export const put = (k, who, cx, by, s, dir = 1) => { k.opt = {}; CAST[who].draw(k, cx, by, s, dir); };
const rotP = (pts, cx, cy, a) => pts.map(([x, y]) => { const dx = x - cx, dy = y - cy; return [cx + dx * Math.cos(a) - dy * Math.sin(a), cy + dx * Math.sin(a) + dy * Math.cos(a)]; });

// ───────────── 1. the market gate (cổng chợ): two brick posts, a red roof, a teal pennant board without lettering. ~540 px wide at s = 1, 470 tall ─────────────
export function gateCho25(k, cx, by, s) {
  k.at(cx, by, s, 1, () => {
    [-1, 1].forEach(sd => {
      const x = sd * 190;
      k.rect(x - 34, -330, x + 34, 0, null, { w: LW });
      for (let r = 0; r < 7; r++) k.stroke([[x - 34, -44 - r * 40], [x + 34, -44 - r * 40]], LT - .6);
      k.rect(x - 46, -354, x + 46, -330, 'K', { w: LT + 1 });
    });
    k.rect(-232, -388, 232, -354, null, { w: LW - 1 });
    k.shape([[-276, -382], [-206, -482], [206, -482], [276, -382]], 'R', { w: LW, sharp: true });
    for (let r = 0; r < 2; r++) for (let i = 0; i < 9; i++) { const x = -190 + i * 47 + r * 22; k.cut('R', q([x - 15, -410 - r * 30], [x, -426 - r * 30], [x + 15, -410 - r * 30], 4), 2.6); }
    k.rect(-70, -352, 70, -330, 'G', { w: LT, sharp: true });    // a teal board under the beam, no lettering
  });
}
// a pennant (cờ phướn) on a pole: foot (x, by), top at topY; fill colour R or G; flutters with P
export function phuon25(k, x, by, topY, fill = 'R', P = 0, dir = 1) {
  const sw = [0, 7, -5][P % 3];
  k.stroke([[x, by], [x, topY]], LT + 2, { taper: [.1, .3] });
  k.dot('K', x, topY - 4, 6);
  const L = 70, H = 36;
  k.shape([[x + 2, topY + 2], ...q([x + 2, topY + 2], [x + dir * L * .6 + sw, topY + 4 + sw], [x + dir * L, topY + H * .5], 5).slice(1), [x + dir * (L - 18), topY + H * .5 + 8], [x + dir * L, topY + H], ...q([x + dir * L, topY + H], [x + dir * L * .6 - sw, topY + H + 4 - sw], [x + 2, topY + H - 2], 5).slice(1)], fill, { w: LT + 1, sharp: true });
}

// ───────────── 2. a clear rice sack (bao gạo): tied neck with two ears and a red cord, woven body, stitched seam, a few grains spilled ─────────────
export function sack25(k, cx, by, s = 1, rot = 0, spill = true) {
  const R = pts => rot ? rotP(pts, 0, -50, rot) : pts;
  k.at(cx, by, s, 1, () => {
    k.shape(R([[-46, 0], [-54, -46], [-46, -84], [-20, -98], [20, -98], [46, -84], [54, -46], [46, 0]]), null, { w: LT + 3 });
    k.shape(R([[-15, -98], [-19, -116], [19, -116], [15, -98]]), null, { w: LT + 1.5, sharp: true });
    k.shape(R([[-19, -116], [-34, -140], [-8, -124]]), null, { w: LT + 1, sharp: true }); k.shape(R([[19, -116], [34, -140], [8, -124]]), null, { w: LT + 1, sharp: true });
    k.shape(R([[-21, -112], [21, -112], [21, -102], [-21, -102]]), 'R', { w: LT - 1, sharp: true });
    [-30, -52, -74].forEach(y => k.stroke(R([[-46, y], [46, y]]), LT - 1.4));
    for (let i = -2; i <= 2; i++) [[-30, -52], [-52, -74]].forEach(([a, b], j) => k.stroke(R([[i * 17 + (j % 2) * 8, a], [i * 17 + (j % 2) * 8, b]]), LT - 1.8));
    k.stroke(R(q([0, -96], [4, -50], [0, -4], 6)), LT);
    if (spill) [[62, -4], [78, 2], [94, -6], [70, 8]].forEach(([x, y], i) => k.shape(ell(x, y, 8, 4, 8, i * .6), null, { w: LT - 1 }));
  });
}
// a rice basket (thúng) with a heap of grains
export function thung25(k, cx, by, s = 1) {
  k.at(cx, by, s, 1, () => {
    k.shape([[-62, -2], [62, -2], [52, -44], [-52, -44]], 'G', { w: LT + 2, sharp: true });
    for (let i = 0; i < 5; i++) k.cut('G', [[-48 + i * 24, -8], [-42 + i * 21, -40]], 2.2);
    k.shape(q([-54, -44], [0, -100], [54, -44], 8), null, { w: LT + 1 });
    for (let i = 0; i < 7; i++) k.dot('K', -32 + i * 10, -56 - (i % 3) * 8 + (i > 3 ? 4 : 0), 2.3);
  });
}

// ───────────── 3. the rice stall of bà Hai (quầy gạo), tiltable about its feet. ~520 wide, 540 tall at s = 1 ─────────────
export function stall25(k, cx, by, s, ang = 0) {
  const T = pts => rotP(pts, 0, 0, ang);
  k.at(cx, by, s, 1, () => {
    [-218, 200].forEach(x => k.shape(T([[x, -436], [x + 18, -436], [x + 18, 0], [x, 0]]), 'G', { w: LT + 2, sharp: true }));
    k.shape(T([[-262, -430], [-214, -552], [214, -552], [262, -430]]), 'G', { w: LW, sharp: true });
    for (let r = 0; r < 4; r++) {
      const y = -524 + r * 26, x0 = -208 - r * 12, x1 = 208 + r * 12;
      k.cut('G', T([[x0, y], [x1, y]]), 3);
      for (let i = 0; i < 12; i++) { const x = lerp(x0 + 14, x1 - 14, i / 11) + (r % 2) * 14; k.cut('G', T([[x, y], [x - 6, y + 22]]), 2.2); }
    }
    k.shape(T([[-266, -440], [266, -440], [266, -428], [-266, -428]]), 'K', { w: LT, sharp: true });
    k.shape(T([[-215, -190], [215, -190], [215, 0], [-215, 0]]), null, { w: LW, sharp: true });
    for (let i = 1; i < 10; i++) k.stroke(T([[-215 + i * 43, -184], [-215 + i * 43, -6]]), LT - 1.5);
    k.shape(T([[-230, -206], [230, -206], [230, -186], [-230, -186]]), null, { w: LW - 1, sharp: true });
    k.shape(T([[-226, -186], [226, -186], [226, -178], [-226, -178]]), 'R', { w: LT - 1, sharp: true });
  });
}
// a counter top position in sheet coordinates for things standing on the stall (so sacks follow the tilt)
export const counterPt = (cx, by, s, ang, lx) => { const [[x, y]] = rotP([[lx, -208]], 0, 0, ang); return [cx + x * s, by + y * s]; };

// ───────────── 4. a villager with a shoulder pole and two baskets (gánh); ang tilts the pole (the poles of the crowd get tangled) ─────────────
export function ganh25(k, cx, by, s, dir = 1, ang = 0, who = 'danQuaiThao') {
  put(k, who, cx, by, s, dir);
  k.at(cx, by, s, dir, () => {
    const y0 = -246, A = [-150 * Math.cos(ang), y0 - 150 * Math.sin(ang)], B = [150 * Math.cos(ang), y0 + 150 * Math.sin(ang)];
    k.stroke([A, B], LT + 4, { taper: [.1, .1] });
    [A, B].forEach(([x, y]) => {
      k.stroke([[x - 20, y], [x - 24, y + 70]], LT - 1); k.stroke([[x + 20, y], [x + 24, y + 70]], LT - 1);
      k.shape([[x - 40, y + 70], [x + 40, y + 70], [x + 28, y + 108], [x - 28, y + 108]], 'G', { w: LT + 2, sharp: true });
      k.shape(q([x - 38, y + 70], [x, y + 36], [x + 38, y + 70], 6), null, { w: LT });
    });
  });
}

// ───────────── 5. the bamboo tube of tokens (ống tre): body teal, two nodes, a cutaway window showing the tokens inside as rows. rows 0..N ─────────────
// local frame: feet at 0, 300 tall, 72 wide. notch = a red marker at the rim (the "30" line); ink = no fill (back of the sheet keeps teal, so ink only for ghost)
export function tube25(k, cx, by, s, { rows = 0, N = 12, notch = false, red = false, ghost = false } = {}) {
  k.at(cx, by, s, 1, () => {
    if (ghost) {
      for (let y = -300; y < -8; y += 34) { k.stroke([[-36, y], [-36, Math.min(y + 20, 0)]], LT + 1); k.stroke([[36, y], [36, Math.min(y + 20, 0)]], LT + 1); }
      for (let x = -36; x < 30; x += 30) { k.stroke([[x, 0], [x + 18, 0]], LT + 1); k.stroke([[x, -300], [x + 18, -300]], LT + 1); }
      return;
    }
    k.shape([[-36, -300], [36, -300], [36, 0], [-36, 0]], 'G', { w: LW, sharp: true });
    [-100, -200].forEach(y => k.rect(-41, y - 6, 41, y + 6, 'K', { w: LT, sharp: true }));
    k.rect(-22, -288, 22, -14, null, { w: LT + 1 });
    const h = 270 / N;
    for (let i = 0; i < rows; i++) { const y1 = -16 - i * h; k.rect(-17, y1 - h + 4, 17, y1, red && i === rows - 1 ? 'R' : null, { w: LT - .6 }); }
    k.shape(ell(0, -300, 36, 9, 16), null, { w: LT + 2 });
    if (notch) { k.shape([[36, -283], [64, -297], [64, -269]], 'R', { w: LT, sharp: true }); k.stroke([[-36, -283], [36, -283]], LT + 1); }
  });
}
// one token (thẻ tre): a small tag with a hole and a red tassel; s scales it
export function tok25(k, cx, cy, s = 1, rot = 0) {
  const R = pts => rot ? rotP(pts, 0, 0, rot) : pts;
  k.at(cx, cy, s, 1, () => {
    k.shape(R([[-24, -13], [24, -13], [24, 13], [-24, 13]]), null, { w: LT + 2, sharp: true });
    k.cutDot('K', -14, 0, 0); k.shape(ell(-14, 0, 4, 4, 8), 'K', { w: 1, line: false });
    k.stroke(R([[24, 0], [38, 6], [34, 22]]), LT - .5); k.dot('R', 34, 22, 5);
  });
}

// ───────────── 6. the count board (bảng đếm thẻ) of the villages: rows of ten boxes. filled[i] = boxes filled in row i. x0, y0 = top-left; width 392 ─────────────
export function board25(k, x0, y0, filled = [0, 0, 0], dim = false) {
  const rows = filled.length, w = 392, h = 38 + rows * 54;
  k.rect(x0, y0, x0 + w, y0 + h, null, { w: LW });
  k.rect(x0 + 8, y0 + 8, x0 + w - 8, y0 + h - 8, null, { w: LT - 1.4 });
  [x0 + 40, x0 + w - 40].forEach(x => k.rect(x - 9, y0 + h, x + 9, y0 + h + 70, 'G', { w: LT, sharp: true }));
  for (let r = 0; r < rows; r++) for (let i = 0; i < 10; i++) {
    const bx = x0 + 22 + i * 35, by = y0 + 22 + r * 54;
    k.rect(bx, by, bx + 28, by + 34, i < filled[r] ? 'K' : null, { w: LT - .4, sharp: true });
  }
  k.rect(x0 + 22 + 10 * 35 - 8, y0 + 14, x0 + 22 + 10 * 35 - 3, y0 + h - 14, 'R', { w: 1, sharp: true });    // the limit edge after the tenth box
}

// ───────────── 7. the courtyard of the teaser: a tray with food (mâm cỗ), the big empty rice pot on a hearth ─────────────
export function mam25(k, cx, by, s) {
  k.at(cx, by, s, 1, () => {
    k.shape([[-40, 0], [-30, -34], [30, -34], [40, 0]], 'G', { w: LT + 1, sharp: true });
    k.shape(ell(0, -44, 110, 30, 22), null, { w: LW });
    k.shape(ell(0, -44, 92, 22, 22), null, { w: LT - .6 });
    [[-48, -46, 'R'], [0, -52, 'K'], [48, -46, 'R'], [-20, -36, 'K'], [26, -38, 'R']].forEach(([x, y, f]) => k.shape(ell(x, y, 18, 8, 10), f, { w: LT - .4 }));
  });
}
export function noiCom25(k, cx, by, s, P = 0, { steam = true, fire = true } = {}) {
  k.at(cx, by, s, 1, () => {
    [-90, 90].forEach(x => k.shape([[x - 28, 0], [x + 28, 0], [x + 22, -48], [x - 22, -48]], 'G', { w: LT + 2, sharp: true }));
    if (fire) { const f = [0, 6, -5][P % 3]; k.shape([[-50, -4], [-44, -44 + f], [-18, -70], [0, -40 - f], [22, -76 + f], [50, -4]], 'R', { w: LT + 1, sharp: true }); k.shape([[-16, -4], [0, -34], [18, -4]], 'Y', { w: LT, sharp: true }); }
    k.shape([[-128, -70], ...q([-128, -70], [-150, -200], [-96, -250], 8).slice(1), ...q([-96, -250], [0, -270], [96, -250], 8).slice(1), ...q([96, -250], [150, -200], [128, -70], 8).slice(1)], 'K', { w: LW + 1 });
    k.shape(ell(0, -250, 100, 22, 22), null, { w: LW });                                // the open mouth: bare paper inside
    k.shape(ell(0, -240, 74, 10, 16), null, { w: LT - .6 });
    for (let i = 0; i < 5; i++) k.dot('K', -40 + i * 20, -236 + (i % 2) * 5, 2.6);    // the last few grains
    k.shape([[-136, -230], [-126, -250], [-110, -244], [-122, -222]], 'K', { w: LT, sharp: true });
    k.stroke(q([60, -330], [20, -280], [8, -244], 6), LT + 3);                          // the ladle
    k.shape(ell(8, -240, 16, 8, 10), 'K', { w: LT });
    if (steam) for (let i = 0; i < 2; i++) { const sw = [0, 6, -5][(P + i) % 3]; k.stroke(q([-30 + i * 60, -290], [-34 + i * 60 + sw, -330], [-26 + i * 60 - sw, -380 - (P % 3) * 4], 6), LT, { taper: [0, .7] }); }
  });
}

// ───────────── 8. back of the sheet: ink + teal ─────────────
// a user (người dùng): a round blank head on shoulders
export function user25(k, cx, cy, r = 30) {
  k.shape(ell(cx, cy - r * .9, r * .62, r * .62, 14), null, { w: LT + 2 });
  k.shape([[cx - r, cy + r * .9], [cx - r * .86, cy + r * .1], [cx + r * .86, cy + r * .1], [cx + r, cy + r * .9]], 'G', { w: LT + 2, sharp: true });
}
// the limiter (bộ giới hạn): a thick vertical wall with one slit; the slit sits at slitY0..slitY1. red = the one accent
export function wall25(k, cx, y0, y1, slitY0, slitY1, { red = false } = {}) {
  const f = red ? 'R' : null;
  k.rect(cx - 20, y0, cx + 20, slitY0, f, { w: LW, sharp: true });
  k.rect(cx - 20, slitY1, cx + 20, y1, f, { w: LW, sharp: true });
  [y0, y1].forEach(y => k.rect(cx - 30, y - (y === y0 ? 12 : 0), cx + 30, y + (y === y0 ? 0 : 12), 'K', { w: LT, sharp: true }));
}
// an arrow that stops at a wall: shaft with a short head, and a bar at the tip
export function stopArrow25(k, x0, y, x1, w = 8) {
  k.stroke([[x0, y], [x1, y]], w + 1, { taper: [0, 0] });
  k.stroke([[x1 + 1, y - 17], [x1 + 1, y + 17]], w + 3, { taper: [.1, .1] });
}
// a small machine (máy) with a counter window; tally = strokes written in the window; red = red frame on the counter
export function machine25(k, x0, y0, x1, y1, tally = 0, { red = false, cnt = true } = {}) {
  k.rect(x0, y0, x1, y1, null, { w: LW });
  k.rect(x0 + 10, y0 + 10, x1 - 10, y0 + 40, 'G', { w: LT, sharp: true });
  [0, 1].forEach(i => k.stroke([[x0 + 20 + i * 24, y0 + 25], [x0 + 32 + i * 24, y0 + 25]], LT - 1));
  k.dot('K', x1 - 26, y0 + 25, 6);
  if (cnt) {
    k.rect(x0 + 18, y0 + 58, x1 - 18, y1 - 18, red ? null : null, { w: LT + 1 });
    for (let i = 0; i < tally; i++) k.stroke([[x0 + 40 + i * 20, y0 + 74], [x0 + 42 + i * 20, y1 - 34]], LT + 3, { taper: [.1, .1] });
  }
  k.rect(x0 - 8, y1, x1 + 8, y1 + 10, 'K', { w: LT, sharp: true });
}
// a double-headed dashed link between two points (synchronising)
export function syncLink25(k, x0, y0, x1, y1) {
  dashedInk(k, x0, y0, x1, y1, 6, 20, 14);
  [[x0, y0, x1, y1], [x1, y1, x0, y0]].forEach(([a, b, c, d]) => { const m = Math.hypot(c - a, d - b), ux = (c - a) / m, uy = (d - b) / m; k.shape([[a, b], [a + ux * 26 - uy * 12, b + uy * 26 + ux * 12], [a + ux * 26 + uy * 12, b + uy * 26 - ux * 12]], 'K', { w: LT - 1, sharp: true }); });
}

// ═════════════════════════ ds29 additions ═════════════════════════
import { thinBook } from './props9.js';
import { penIcon, hourglass } from './props10.js';
import { lantern } from './props4.js';
import { checkMark, tally as tallyMarks } from './props.js';
const rotL = (pts, a) => pts.map(([x, y]) => [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)]);

// a letter tied with an indigo-teal ribbon (dải vải chàm): the ribbon wraps the letter and a tail hangs below. ~64 x 100 at s = 1
export function letterRibbon29(k, x, y, s = 1, rot = 0) {
  k.at(x, y, s, 1, () => {
    const R = pts => rotL(pts, rot);
    k.shape(R([[-34, -24], [34, -24], [34, 24], [-34, 24]]), null, { w: LT + 2, sharp: true });
    k.stroke(R([[-34, -24], [0, 4], [34, -24]]), LT - .5);
    k.shape(R([[-8, -24], [8, -24], [8, 24], [-8, 24]]), 'G', { w: LT - .4, sharp: true });
    k.shape(R([[-8, 24], [8, 24], [14, 62], [0, 50], [-14, 62]]), 'G', { w: LT - .4, sharp: true });
    k.dot('R', rotL([[0, -2]], rot)[0][0], rotL([[0, -2]], rot)[0][1], 5);
  });
}
// the same letter without the ribbon (plain)
export function letterPlain29(k, x, y, s = 1, rot = 0) {
  k.at(x, y, s, 1, () => {
    const R = pts => rotL(pts, rot);
    k.shape(R([[-34, -24], [34, -24], [34, 24], [-34, 24]]), null, { w: LT + 2, sharp: true });
    k.stroke(R([[-34, -24], [0, 4], [34, -24]]), LT - .5); k.dot('R', 0, 4, 5);
  });
}
// a station (trạm): a small hut with a teal roof, a counter, optionally a duty book (sổ trực), a count board and a pen. ~230 wide x 250 tall at s = 1
export function booth29(k, cx, by, s, { book = 0, board = 0, pen = 0, lamp = false, P = 0 } = {}) {
  k.at(cx, by, s, 1, () => {
    [-84, 84].forEach(x => k.rect(x - 7, -200, x + 7, 0, 'K', { w: LT, sharp: true }));
    k.shape([[-118, -196], [-84, -250], [84, -250], [118, -196]], 'G', { w: LW, sharp: true });
    for (let i = 0; i < 5; i++) k.cut('G', [[-76 + i * 38, -240], [-84 + i * 42, -204]], 2.4);
    k.rect(-98, -78, 98, -58, null, { w: LW - 1, sharp: true });
    k.rect(-84, -58, 84, 0, null, { w: LT + 1, sharp: true });
    for (let i = 1; i < 5; i++) k.stroke([[-84 + i * 33.6, -54], [-84 + i * 33.6, -4]], LT - 1.6);
    if (board) { k.rect(22, -190, 92, -100, null, { w: LT + 1.5, sharp: true }); tallyMarks(k, 34, -146, Math.min(board, 4), .62); }
    if (book) {
      k.rect(-72, -134, 6, -80, null, { w: LT + 1.5, sharp: true });
      k.rect(-72, -134, -56, -80, 'R', { w: LT - 1, sharp: true });
      for (let i = 0; i < Math.min(book, 4); i++) k.stroke([[-46, -122 + i * 11], [-4, -122 + i * 11]], LT - 1.4);
    }
    if (pen) penIcon(k, 44, -132, .5, -.5);
    if (lamp) lantern(k, 0, -200, 14, .55);
  });
}
// the village in miniature (bản đồ làng): a board on two legs with tiny roofs, a path and a river
export function mapBoard29(k, x0, y0, x1, y1, { lit = -1 } = {}) {
  k.rect(x0, y0, x1, y1, null, { w: LW });
  k.rect(x0 + 8, y0 + 8, x1 - 8, y1 - 8, null, { w: LT - 1.4 });
  [x0 + 36, x1 - 36].forEach(x => k.rect(x - 8, y1, x + 8, y1 + 120, 'G', { w: LT, sharp: true }));
  const w = x1 - x0, h = y1 - y0;
  k.stroke(q([x0 + 20, y0 + h * .78], [x0 + w * .5, y0 + h * .55], [x1 - 20, y0 + h * .8], 10), LT + 3, { taper: [.1, .1] });
  [[.2, .3], [.5, .26], [.78, .32], [.34, .6], [.66, .62]].forEach(([fx, fy], i) => {
    const cx = x0 + w * fx, cy = y0 + h * fy;
    k.rect(cx - 17, cy, cx + 17, cy + 22, null, { w: LT - .5, sharp: true });
    k.shape([[cx - 24, cy], [cx - 10, cy - 20], [cx + 10, cy - 20], [cx + 24, cy]], i === lit ? 'R' : 'G', { w: LT - .5, sharp: true });
  });
}
// a pulse trace (nhịp mạch): a flat line with n spikes
export function ecg29(k, x0, y, w, n = 3, amp = 36) {
  const pts = [[x0, y]], step = w / n;
  for (let i = 0; i < n; i++) { const a = x0 + i * step; pts.push([a + step * .25, y], [a + step * .38, y - amp], [a + step * .52, y + amp * .6], [a + step * .64, y], [a + step, y]); }
  k.stroke(pts, LT + 1.5);
}
// the ferry boat (đò): black hull with a paper band, a cabin roof; oars: 1 working oar + 1 broken, or 2 working. load = letters in the boat
export function boat29(k, cx, by, s, { oars = 1, load = 0, P = 0 } = {}) {
  k.at(cx, by, s, 1, () => {
    k.shape([[-170, -78], [170, -78], [136, 0], [-136, 0]], 'K', { w: LW, sharp: true });
    k.stroke([[-160, -62], [160, -62]], LT, {}); k.cut('K', [[-146, -46], [146, -46]], 2.6);
    k.shape([[-176, -78], [-190, -104], [-170, -92]], 'K', { w: LT, sharp: true }); k.shape([[176, -78], [190, -104], [170, -92]], 'K', { w: LT, sharp: true });
    for (let i = 0; i < load; i++) letterRibbon29(k, -90 + i * 62, -118, .62, (i % 2 ? .12 : -.1));
    // working oar (right side)
    k.stroke([[70, -84], [140, 30]], LT + 4, { taper: [.1, .1] }); k.shape([[126, 18], [160, 30], [150, 54], [118, 40]], 'G', { w: LT, sharp: true });
    if (oars >= 2) { k.stroke([[-70, -84], [-140, 30]], LT + 4, { taper: [.1, .1] }); k.shape([[-126, 18], [-160, 30], [-150, 54], [-118, 40]], 'G', { w: LT, sharp: true }); }
    else {   // the broken oar: a short stub with a jagged end, the blade floating beside the boat
      k.stroke([[-70, -84], [-92, -48]], LT + 4, { taper: [.1, .1] });
      k.shape([[-100, -50], [-90, -40], [-84, -52], [-76, -38]], 'K', { w: LT - 1, sharp: true });
      k.shape(rotL([[-34, -14], [34, -14], [34, 14], [-34, 14]], .5).map(([x, y]) => [x - 150, y + 6]), 'G', { w: LT, sharp: true });
    }
  });
}
// water: wavy ink lines
export function waves29(k, x0, x1, y0, rows = 3, gap = 26, P = 0) {
  for (let r = 0; r < rows; r++) {
    const y = y0 + r * gap, off = ((P + r) % 3) * 6;
    for (let x = x0 + 10 + (r % 2) * 30 + off; x < x1 - 40; x += 120) k.stroke(q([x, y], [x + 30, y - 12], [x + 60, y], 6).concat(q([x + 60, y], [x + 90, y + 12], [x + 120, y], 6).slice(1)), LT - .6, { taper: [.2, .2] });
  }
}
// the drum (trống): red barrel on a stand, skin on top, studs, two sticks (raised when hit = 0, down when hit = 1); ~180 wide x 230 tall
export function trong29(k, cx, by, s, { hit = 0, waves = 0 } = {}) {
  k.at(cx, by, s, 1, () => {
    k.stroke([[-62, -70], [-104, 0]], LW, {}); k.stroke([[62, -70], [104, 0]], LW, {}); k.stroke([[-84, -32], [84, -32]], LT + 1, {});
    k.shape([[-84, -196], [-96, -130], [-84, -70], [84, -70], [96, -130], [84, -196]], 'R', { w: LW, sharp: true });
    for (let i = 0; i < 6; i++) k.cut('R', q([-68 + i * 27, -190], [-74 + i * 29, -130], [-68 + i * 27, -76], 6), 2.2);
    k.stroke(q([-90, -140], [0, -128], [90, -140], 8), LT + 1.5, {}); k.stroke(q([-88, -96], [0, -84], [88, -96], 8), LT + 1.5, {});
    k.shape(ell(0, -196, 84, 24, 18), null, { w: LW });
    k.shape(ell(0, -196, 60, 15, 16), null, { w: LT - .6 });
    for (let i = 0; i < 9; i++) { const a = Math.PI * i / 8; k.dot('K', Math.cos(a) * 84, -196 + Math.sin(a) * 24, 3.4); }
    const ang = hit ? .2 : -.55;
    [-1, 1].forEach(sd => { const bx = sd * 34, sx = bx + Math.sin(ang * sd) * 90 * sd, sy = -214 - Math.cos(ang) * 90 + (hit ? 70 : 0); k.stroke([[bx, -206], [bx + sd * (hit ? 14 : 40), hit ? -214 : -300]], LT + 3, { taper: [.1, .1] }); });
    for (let i = 0; i < waves; i++) { const r = 130 + i * 34; k.stroke(q([r * .55, -196 - r * .45], [r * .85, -196], [r * .55, -196 + r * .45], 8), LT - .4, { taper: [.2, .2] }); k.stroke(q([-r * .55, -196 - r * .45], [-r * .85, -196], [-r * .55, -196 + r * .45], 8), LT - .4, { taper: [.2, .2] }); }
  });
}
// the granary on fire (kho lương cháy): plank walls (bare paper), red roof, black door, flames on the roof. s = 1: ~470 wide
export function khoCay29(k, cx, by, s, P = 0, { fire = true } = {}) {
  k.at(cx, by, s, 1, () => {
    k.rect(-190, -230, 190, 0, null, { w: LW });
    for (let i = 0; i < 11; i++) k.stroke([[-174 + i * 34.8, -222], [-174 + i * 34.8, -8]], LT - 1.2);
    k.shape([[-236, -226], [-170, -330], [170, -330], [236, -226], [208, -212], [-208, -212]], 'R', { w: LW, sharp: true });
    for (let r = 0; r < 3; r++) for (let i = 0; i < 10; i++) { const x = -176 + i * 38 + (r % 2) * 19; k.cut('R', q([x - 13, -260 + r * 14], [x, -272 + r * 14], [x + 13, -260 + r * 14], 4), 2.4); }
    k.rect(-60, -170, 60, 0, 'K', { w: LT + 2 }); k.stroke([[0, -170], [0, 0]], LT + 2);
    if (fire) {
      const f = [0, 10, -8][P % 3];
      [[-130, 110, 0], [-30, 160, 1], [80, 140, 2], [170, 100, 1]].forEach(([x, hh, j], i) => {
        const g = [0, 10, -8][(P + i) % 3], y0 = -320 + (Math.abs(x) > 100 ? 70 : 0);
        k.shape([[x - 50, y0], [x - 44, y0 - hh * .45 + g], [x - 20, y0 - hh * .8], [x - 6, y0 - hh * .55 + g], [x + 8, y0 - hh - g], [x + 30, y0 - hh * .6], [x + 46, y0 - hh * .5 + g], [x + 54, y0]], 'R', { w: LT + 1, sharp: false });
        k.shape([[x - 20, y0], [x - 6, y0 - hh * .5 + g], [x + 8, y0 - hh * .68], [x + 24, y0 - hh * .35], [x + 30, y0]], 'Y', { w: LT - .5, sharp: false });
      });
      for (let i = 0; i < 3; i++) k.stroke(q([-50 + i * 60, -490], [-60 + i * 60 + [0, 12, -9][(P + i) % 3], -520], [-44 + i * 60, -545 - i * 8], 6), LT, { taper: [0, .8] });
      k.shape([[-40, -2], [0, -26 + f], [40, -2]], 'R', { w: LT, sharp: true });   // a flame at the door
    }
  });
}
// an indigo-ink gauge (saturation: how full): a tall bar filled to f
export function gauge29(k, x0, y0, x1, y1, f = .9) {
  k.rect(x0, y0, x1, y1, null, { w: LW, sharp: true });
  const yy = y1 - (y1 - y0 - 12) * f;
  k.rect(x0 + 8, yy, x1 - 8, y1 - 6, 'G', { w: LT - .6, sharp: true });
}
// a tiny line chart (no axes values): a rising line
export function sparkline29(k, x0, y0, x1, y1) {
  k.stroke([[x0, y1], [x0, y0]], LT + 2, {}); k.stroke([[x0, y1], [x1, y1]], LT + 2, {});
  k.stroke([[x0 + 12, y1 - 20], [x0 + (x1 - x0) * .25, y1 - (y1 - y0) * .45], [x0 + (x1 - x0) * .45, y1 - (y1 - y0) * .3], [x0 + (x1 - x0) * .65, y1 - (y1 - y0) * .72], [x1 - 6, y1 - (y1 - y0) * .55]], LT + 3, {});
}
// log lines: n short ruled lines, each with a small clock mark at the left (event + time)
export function logLines29(k, x0, y0, n, w = 260, gap = 52) {
  for (let i = 0; i < n; i++) {
    const y = y0 + i * gap;
    k.shape(ell(x0 + 18, y, 15, 15, 12), null, { w: LT }); k.stroke([[x0 + 18, y], [x0 + 18, y - 9]], LT - 1); k.stroke([[x0 + 18, y], [x0 + 26, y + 3]], LT - 1);
    k.stroke([[x0 + 52, y], [x0 + 52 + w * (i % 2 ? .78 : 1)- 52, y]], LT + 1.5);
  }
}
// a request tag (the shared trace_id): a small flag hung on an arrow
export function tag29(k, x, y, s = 1) {
  k.at(x, y, s, 1, () => { k.stroke([[0, 0], [0, 26]], LT - .5, {}); k.shape([[-20, 26], [20, 26], [20, 54], [0, 64], [-20, 54]], 'G', { w: LT, sharp: true }); k.dot('K', 0, 38, 4); });
}
