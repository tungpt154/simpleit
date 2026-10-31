// New props and poses for ds06 "Thư lạc hay chỉ đến chậm?" (everything drawn with the kit; no lettering inside the pictures).
// cast.js is a symlink shared with other episodes and is NOT edited: the poses bác Thiết needs here (hands free, taking a letter, stamping, holding two letters and scratching his head)
// are drawn by thietFigure() below, with the very same body, headband, brows and apron as CAST.bacThiet (copied line for line from cast.js; only the arms differ).
import { PAL } from './print.js';
import { lerp, clamp, mulberry, TAU } from '/core/lib.js';
import { LW, LT, ell, q } from './kit.js';
import { thickPoly } from './props4.js';

// local → sheet, same mapping as k.at(): x = cx + lx * s * dir, y = by + ly * s
export const loc = (cx, by, s, dir, [lx, ly]) => [cx + lx * s * dir, by + ly * s];

// ───────── bác Thiết ─────────
// front arm (the +x side): 'rest' | 'reach' | 'chest' | 'stamp' | 'up' (hammer raised) | 'down' (hammer striking). back arm: 'rest' | 'scratch'.
// o: { mono (ink + teal icon: no cheeks, no yellow, black headband), hold: 0|1|2 letters in the front hand, press 0..1 (stamp), P (8 fps phase), frown (icon: brows knitted), hammer (default: only with 'up'/'down') }
export const FRONT_HAND = { rest: [126, -142], reach: [178, -214], chest: [150, -268], stamp: [100, -196], up: [112, -294], down: [150, -168] };
export function thietHand(front, o = {}) { const h = FRONT_HAND[front] || FRONT_HAND.rest; return front === 'stamp' ? [h[0], h[1] + 40 * (o.press || 0)] : h; }
export function thietFigure(k, cx, by, s, dir = 1, o = {}) {
  const { shape, stroke, cut, dot, face, hand, foot, limb } = k;
  const mono = !!o.mono, ROB = 'G', APR = mono ? null : 'Y', BAND = mono ? 'K' : 'R', front = o.front || 'rest', back = o.back || 'rest', P = o.P || 0;
  k.at(cx, by, s, dir, () => {
    shape([[-40, -128], [-2, -128], [-8, -16], [-42, -16]], 'K', { w: LT + 2 }); shape([[2, -128], [40, -128], [42, -16], [8, -16]], 'K', { w: LT + 2 });
    cut('K', [[-40, -64], [-8, -64]], 3); cut('K', [[8, -64], [40, -64]], 3);
    foot(-26, -8, 1.1); foot(28, -8, 1.1);
    shape([[-86, -240], [-78, -120], [78, -120], [88, -240], [40, -262], [-40, -262]], ROB, { w: LW });
    shape([[-24, -260], [24, -260], [0, -208]], null, { w: LT + 1 });
    shape([[-34, -208], [34, -208], [46, -70], [-46, -70]], APR, { w: LW - 1 }); if (APR) { cut('Y', [[-26, -160], [26, -160]], 3); cut('Y', [[-34, -112], [34, -112]], 3); }
    stroke([[-30, -208], [-56, -250]], LT + 2); stroke([[30, -208], [56, -250]], LT + 2);
    // back arm at rest (the scratching arm is drawn after the head)
    if (back === 'rest') { limb([[-80, -238], [-110, -196]], [48, 42], ROB); limb([[-110, -196], [-98, -132]], [40, 32], null); hand(-98, -124, 17); }
    // front arm
    const [hx, hy] = o.hp || thietHand(front, o);   // ds07: o.hp = [lx, ly] puts the front hand anywhere (a finger following a row of the ledger)
    limb([[82, -238], [118, -222]], [48, 42], ROB);
    if (front === 'up') {
      limb([[118, -222], [112, -286]], [40, 32], null); hand(112, -294, 17);
      shape([[106, -306], [120, -306], [118, -372], [108, -372]], mono ? null : 'Y', { w: LT + 1, sharp: true });
      shape([[74, -400], [154, -400], [154, -366], [74, -366]], 'K', { w: LW - 2, sharp: true }); cut('K', [[86, -390], [142, -390]], 3);
    } else if (front === 'down') {
      limb([[118, -222], [hx, hy]], [40, 32], null);
      // handle from the hand toward the lower right, the head across its end
      const ex = hx + 70, ey = hy + 62;
      shape([[hx - 6, hy - 8], [hx + 8, hy - 12], [ex + 6, ey - 10], [ex - 8, ey + 4]], mono ? null : 'Y', { w: LT + 1, sharp: true });
      shape([[ex - 16, ey - 32], [ex + 30, ey - 6], [ex + 8, ey + 28], [ex - 36, ey + 2]], 'K', { w: LW - 2, sharp: true });
      hand(hx, hy, 17);
    } else {
      limb([[118, -222], [hx, hy]], [40, 32], null); hand(hx, hy, 17);
    }
    if (o.brush) { stroke([[hx, hy], [hx + 26, hy - 78]], LT + 2); shape([[hx - 4, hy - 4], [hx + 8, hy - 6], [hx + 2, hy + 18]], 'K', { w: LT - 1, sharp: true }); }   // ds07: a writing brush in the hand
    if (o.hold) {
      for (let i = 0; i < o.hold; i++) k.letter(hx + 20 + i * 44, hy - 24 - (i ? 0 : 0), 1.15, -.1);
    }
    if (front === 'stamp') {   // a wooden stamp: handle above the hand, round base under it
      shape([[hx - 8, hy - 52], [hx + 8, hy - 52], [hx + 8, hy - 4], [hx - 8, hy - 4]], mono ? null : 'Y', { w: LT + 1, sharp: true });
      shape([[hx - 22, hy + 10], [hx + 22, hy + 10], [hx + 22, hy + 24], [hx - 22, hy + 24]], 'K', { w: LT, sharp: true });
    }
    face(0, -306, 56, 1, { brow: o.frown ? 1.2 : 1.7, cheek: !mono });
    if (o.frown) { stroke([[-44, -334], [-12, -322]], LT + 3, { taper: [.1, .5] }); stroke([[44, -334], [12, -322]], LT + 3, { taper: [.1, .5] }); stroke([[-6, -330], [-6, -318]], LT + 1); }
    shape([[-56, -322], [56, -322], [56, -304], [-56, -304]], BAND, { w: LT + 1, sharp: true }); shape([[-58, -320], [-86, -334], [-74, -310]], BAND, { w: LT, sharp: true });
    shape([[-54, -322], [-44, -358], [0, -368], [44, -358], [54, -322]], 'K', { w: LW - 3 });
    dot('K', -20, -286, 2); dot('K', -6, -282, 2); dot('K', 8, -284, 2);
    stroke(q([-48, -310], [-52, -292], [-46, -286], 4), LT - 1);
    if (back === 'scratch') {   // the hand on the head
      const w = [0, 7, -6][P % 3];
      limb([[-80, -238], [-116, -262]], [48, 42], ROB);
      limb([[-116, -262], [-100, -330], [-56 + w, -362]], [40, 32, 28], null); hand(-50 + w, -366 + w * .4, 17);
    }
  });
}

// ───────── marks ─────────
// the receipt stamp: a round red seal (ring + centre dot), not the square roof-seal of the series
export function stampMark(k, cx, cy, r) {
  k.shape(ell(cx, cy, r, r, 22), 'R', { w: LT + 1 });
  k.cutDot('R', cx, cy, r * .66); k.dot('R', cx, cy, r * .3);
}
// a big question mark in ink, h px tall (stroke weight grows with h)
export function qBig(k, cx, cy, h) {
  const u = h / 100, w = LT + 3 + h / 28;
  k.stroke(q([cx - 34 * u, cy - 28 * u], [cx - 30 * u, cy - 52 * u], [cx, cy - 52 * u], 8).concat(q([cx, cy - 52 * u], [cx + 36 * u, cy - 52 * u], [cx + 34 * u, cy - 22 * u], 8), q([cx + 34 * u, cy - 22 * u], [cx + 30 * u, cy - 4 * u], [cx, cy + 6 * u], 8), [[cx, cy + 6 * u], [cx, cy + 16 * u]]), w);
  k.dot('K', cx, cy + 42 * u, 7 * u + 2);
}
// a dotted rectangle outline (a thing that has not arrived yet)
export function dottedRect(k, x0, y0, x1, y1, step = 14, r = 2.8, ph = 0) {
  const per = [[x0, y0, x1, y0], [x1, y0, x1, y1], [x1, y1, x0, y1], [x0, y1, x0, y0]];
  per.forEach(([a, b, c, d]) => { const n = Math.max(2, Math.round(Math.hypot(c - a, d - b) / step)); for (let i = 0; i <= n; i++) if ((i + ph) % 2 === 0 || ph < 0) k.dot('K', lerp(a, c, i / n), lerp(b, d, i / n), r); });
}
// a flat letter lying on a surface (anvil), no lettering: both letters of the pair are drawn by the same call so they are identical
export function flatLetter(k, x, y, s = 1, red = true) {
  k.shape([[x - 44 * s, y - 28 * s], [x + 44 * s, y - 28 * s], [x + 44 * s, y + 4 * s], [x - 44 * s, y + 4 * s]], null, { w: LT + 1, sharp: true });
  k.stroke([[x - 44 * s, y - 28 * s], [x, y - 8 * s], [x + 44 * s, y - 28 * s]], LT - 1);
  if (red) k.dot('R', x, y - 11 * s, 5 * s);
}

// ───────── the forge yard (sân lò) ─────────
// the forge is at the far left; the anvil in the middle (black), its top at y 1052; bamboo at the edges
export const YARD = { forge: { cx: 235, by: 1190, s: 1.35 }, anvil: { cx: 640, by: 1180, s: 2 }, top: 1052 };
// a shelf for the knives (left of the anvil)
export function knifeRack(k) {
  const { rect, stroke } = k;
  [376, 504].forEach(x => rect(x - 7, 1060, x + 7, 1190, 'K', { w: LT + 1 }));
  rect(364, 1104, 516, 1116, 'K', { w: LT }); rect(364, 1160, 516, 1172, 'K', { w: LT });
}
export function knife(k, cx, cy, s = 1) {
  k.at(cx, cy, s, 1, () => {
    k.shape([[-40, -4], [24, -12], [48, 0], [24, 8], [-40, 6]], null, { w: LT + 1, sharp: true });
    k.stroke([[-30, 0], [34, -2]], LT - 1.5);
    k.rect(-64, -8, -40, 8, 'G', { w: LT });
  });
}
// cooling wisps over a knife (8 fps)
export function coolWisp(k, x, y, P) {
  for (let i = 0; i < 2; i++) { const sw = [0, 5, -4][(P + i) % 3]; k.stroke(q([x + i * 26, y], [x + i * 26 + sw, y - 20], [x + i * 26 - sw, y - 40 - P % 3 * 3], 6), LT - .5, { taper: [0, .7] }); }
}

// ───────── river cell (B3 cell 1) ─────────
export function riverCell(k, c, t, P, { fall = 0 } = {}) {
  const { x0, y0, x1, y1 } = c;
  // left bank with reeds, bridge deck over the river, water as a paper strip with teal ripples drawn at 12 fps on top (tags)
  k.shape([[x0 + 8, y1 - 8], [x0 + 8, y0 + 150], [x0 + 60, y0 + 138], [x0 + 130, y0 + 168], [x0 + 190, y0 + 190], [x0 + 190, y1 - 8]], null, { w: LT + 1 });
  for (let i = 0; i < 6; i++) { const x = x0 + 22 + i * 18; k.stroke(q([x, y0 + 160 + (i % 3) * 6], [x + (i % 2 ? 9 : -7), y0 + 112 - (i % 4) * 8], [x + (i % 2 ? 20 : -12), y0 + 74 - (i % 3) * 10], 5), LT, { taper: [.1, .6] }); }
  // the bridge: plank deck on two posts
  k.rect(x0 + 190, y0 + 150, x0 + 560, y0 + 168, null, { w: LT + 2 });
  for (let i = 1; i < 8; i++) k.stroke([[x0 + 190 + i * 46, y0 + 152], [x0 + 190 + i * 46, y0 + 166]], LT - 1.2);
  [x0 + 250, x0 + 500].forEach(x => k.rect(x - 7, y0 + 168, x + 7, y1 - 40, 'K', { w: LT }));
  k.rect(x0 + 8, y1 - 52, x1 - 8, y1 - 8, null, { w: LT + 1 });   // the water strip
  // the letter falls from the deck into the water (fall 0..1), then floats
  const lx = lerp(x0 + 330, x0 + 440, fall), ly = fall < 1 ? lerp(y0 + 120, y1 - 46, fall * fall) : y1 - 46 + [0, 2, -1][P % 3];
  const rot = fall < 1 ? fall * 1.8 : 1.8 + [0, .05, -.04][P % 3];
  const c0 = Math.cos(rot), s0 = Math.sin(rot);
  const pts = [[-24, -17], [24, -17], [24, 17], [-24, 17]].map(([a, b]) => [lx + a * c0 - b * s0, ly + a * s0 + b * c0]);
  k.shape(pts, null, { w: LT + 1, sharp: true }); k.stroke([pts[0], pts[2]], LT - 1); k.stroke([pts[1], pts[3]], LT - 1); k.dot('R', lx, ly, 5);
}
// 12 fps ripples on the river strip (screen-space, onto the finished sheet)
export function riverRipples(c, t, cell, drop = null) {
  const st = Math.floor(t * 12 + 1e-6), { x0, y1 } = cell;
  c.save(); c.strokeStyle = PAL.G; c.lineWidth = 3.6; c.lineCap = 'round'; c.globalAlpha = .9;
  for (let r = 0; r < 2; r++) for (let i = 0; i < 9; i++) {
    const ph = (st + r * 3 + i) % 9, x = x0 + 40 + i * 84 + ((st + r * 4) % 9) * 3 + r * 24, y = y1 - 38 + r * 16;
    if (x < x0 + 20 || x + 30 > cell.x1 - 14) continue;
    c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 14, y - 5 - (ph % 3), x + 30, y); c.stroke();
  }
  if (drop) for (let i = 0; i < 3; i++) { const a = ((st - drop.st) % 12 + 12) % 12, rr = 14 + i * 12 + a * 2; if (a < 9) { c.globalAlpha = .8 * (1 - a / 9); c.beginPath(); c.ellipse(drop.x, drop.y, rr, rr * .28, 0, 0, TAU); c.stroke(); } }
  c.restore();
}

// ───────── the machine (B10): a plain rack of three drawers and two lamps — no eye, no filter ─────────
export function machine(k, x0, y0, w = 220, h = 300) {
  k.rect(x0, y0, x0 + w, y0 + h, 'G', { w: LW });
  for (let i = 0; i < 3; i++) { const y = y0 + 22 + i * 90; k.rect(x0 + 20, y, x0 + w - 20, y + 70, null, { w: LT + 1 }); k.rect(x0 + 40, y + 24, x0 + w - 90, y + 46, null, { w: LT }); k.dot('K', x0 + w - 56, y + 35, 9); }
  k.rect(x0 - 12, y0 + h, x0 + w + 12, y0 + h + 12, 'K', { w: LT });
}
// a result box: a little parcel (box + cross strap); red = the second one
export function resultBox(k, x0, y0, red = false) {
  k.rect(x0, y0, x0 + 100, y0 + 80, red ? 'R' : null, { w: LT + 2 });
  k.stroke([[x0 + 50, y0], [x0 + 50, y0 + 80]], LT); k.stroke([[x0, y0 + 36], [x0 + 100, y0 + 36]], LT);
}
// bridge-of-ink helpers for the back
export const dashedArrow = (k, x0, x1, y, w = 16, phase = 0, fill = 'G') => {
  const dash = 40, gap = 22;
  for (let x = x0 + (phase % (dash + gap)); x < x1 - 60; x += dash + gap) thickPoly(k, [[Math.max(x0, x), y], [Math.min(x1 - 60, x + dash), y]], w, fill);
  const hl = 34; k.shape([[x1 - hl - 6, y - w * 1.7], [x1, y], [x1 - hl - 6, y + w * 1.7]], fill, { w: LT + 1, sharp: true });
};
// the same seal lying flat on a surface (seen from the side: an ellipse)
export function stampFlat(k, cx, cy, rx, ry) {
  k.shape(ell(cx, cy, rx, ry, 22), 'R', { w: LT, seed: 3 });
  k.shape(ell(cx, cy, rx * .66, ry * .62, 18), null, { w: LT - 1.2 }); k.dot('R', cx, cy, ry * .34);
}
// a teal wall panel (lean-to of the forge / hedge of the lane): a flat teal block with carved rows, so a white scarf in front of it reads
export function wallPanel(k, x0, y0, x1, y1) {
  k.rect(x0, y0, x1, y1, 'G', { w: LW });
  for (let r = 0; r < Math.floor((y1 - y0) / 38); r++) for (let i = 0; i < Math.floor((x1 - x0) / 40); i++) k.cut('G', [[x0 + 14 + i * 40 + (r % 2) * 20, y0 + 22 + r * 38], [x0 + 38 + i * 40 + (r % 2) * 20, y0 + 22 + r * 38]], 2.6);
}
