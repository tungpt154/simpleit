// Front sheets (the village prints) of ds07 "Hai con dao cho một đơn hàng". Each scene = { id, bg(k), dyn(k, t, P), cam(t), tags(c, t)? }.
//   bg  : drawn once into raw colour blocks (cached); dyn: drawn every 8 fps step over a copy of bg.   t is already quantised to 1/8 s; P = step % 3.
//   tags: drawn onto the finished sheet every frame (12 fps water / rain, and the few numbers written on the paper).
// Sheets: A hook (anvil, two knives) · B the market (the rule) · G1 forge yard (one order, two knives) · K granary · R rain eave · S village yard (the head of the village sets the rule)
//         · G2 forge yard (the ledger) · L closing (one knife, the ledger) · N the broken bamboo bridge (teaser).
import { lerp, clamp, ss, eio } from '/core/lib.js';
import { LW, LT, ell, q } from './kit.js';
import { FR, PAL, fontB } from './print.js';
import { CAST, drawCourier } from './cast.js';
import { Q, TXT } from './story.js';
import { topBand, bottomBands, bamboo, letterBox, cloud } from './common.js';
import { reveal, anvil, sparks, checkMark } from './props.js';
import { GROUND, STALL, ground5, lane5, stall5, basket5, sack5, sunArc, sunDisc, hourMark, forgeSmall, orderSheet } from './props5.js';
import { thietFigure, thietHand, loc, stampMark, flatLetter, dottedRect, wallPanel, knife, coolWisp } from './props6.js';
import { bigAnvil, stump, hammerLying, hoeAt, knifeAt, pairOf, ledgerOpen, pageTurn, numberSlip, table, granary7, barrow, banyanInk, pole, lashing, dotRow } from './props7.js';
import { rainStrokes } from './props4.js';

const rev = (t, [a, b]) => clamp((t - a) / (b - a));
const push = (a, b, s0, s1, fx = 540, fy = 960, fy1 = fy, fx1 = fx) => t => { const u = eio(clamp((t - a) / (b - a))); return { s: lerp(s0, s1, u), fx: lerp(fx, fx1, u), fy: lerp(fy, fy1, u) }; };
const MONO = s => `700 ${s}px NotoSansMono`;
// text written on the print (a left-to-right reveal, rv 0..1), drawn onto the finished sheet
function inkText(c, text, cx, cy, font, rv = 1, alpha = .94) {
  if (rv <= 0) return 0;
  c.save(); c.font = font; c.textAlign = 'left'; c.textBaseline = 'middle';
  const w = c.measureText(text).width, x0 = cx - w / 2;
  c.beginPath(); c.rect(x0 - 6, cy - 60, (w + 12) * rv, 120); c.clip();
  c.fillStyle = PAL.K; c.globalAlpha = alpha; c.fillText(text, x0, cy + 3); c.restore(); return w;
}
function fly(k, t, [t0, t1], a, b, fn, arc = 60) {
  const u = rev(t, [t0, t1]); if (u <= 0 || u >= 1) return;
  fn(lerp(a[0], b[0], u), lerp(a[1], b[1], u) - Math.sin(u * Math.PI) * arc, u);
}
function sky(k, P, u, { mark = null } = {}) { sunArc(k); sunDisc(k, u, P); if (mark !== null) hourMark(k, mark); }
const dayBase = (k, seed) => {
  topBand(k); bottomBands(k); ground5(k, seed);
  bamboo(k, 1012, 1000, 650, -12, 18, 61); bamboo(k, 66, 1000, 690, 16, 18, 62);
  lane5(k); stall5(k, STALL.cx, STALL.by, 1, 'back');
};
const yardBase = (k, seed) => { topBand(k); bottomBands(k); ground5(k, seed); bamboo(k, 1012, 1000, 650, -12, 18, 63); bamboo(k, 66, 1000, 690, 16, 18, 64); };

// ───────────────────────────── A: the hook — one order between two identical knives on the anvil (B1) ─────────────────────────────
const KN = { y: 953, s: 1.9, x1: 290, x2: 730 };
export const A = {
  id: 'A',
  bg(k) {
    topBand(k); bottomBands(k); ground5(k, 12);
    bamboo(k, 1012, 1000, 650, -12, 18, 61); bamboo(k, 66, 1000, 690, 16, 18, 62);
    thietFigure(k, 815, 1130, 1.0, -1, { front: 'rest', P: 0 });      // behind the anvil, looking down at it
    stump(k, 360, 680, 1120, 1192);
    bigAnvil(k, 140, 880, 975, 146);
  },
  dyn(k, t, P) {
    forgeSmall(k, 150, 1000, .5, P, { fire: true });
    knife(k, KN.x1, KN.y, KN.s);
    reveal(k, [KN.x2 - 160, KN.y - 50, KN.x2 + 140, KN.y + 50], rev(t, Q.knife2), () => knife(k, KN.x2, KN.y, KN.s));   // the second one, drawn by the very same call
    // the order (tờ đơn): one sheet standing between them, one red dot
    orderSheet(k, 497, 880, 1.55);
    k.dot('R', 497, 868, 9);
  },
  cam: push(0, 1.9, 1.12, 1.08, 560, 940),
};

// ───────────────────────────── B: the market — the village rule; a letter is handed to Cam (B2) ─────────────────────────────
const BAHAI = { x: 540, by: GROUND + 4, s: 1.05 };
const baHai = (k, P, o = {}) => { k.opt = o.shade ? { shade: true } : {}; CAST.baHai.draw(k, BAHAI.x, BAHAI.by + [0, -2, 0][P % 3], BAHAI.s, 1); k.opt = {}; };
const counter = (k, { basket = true, sack = true } = {}) => { stall5(k, STALL.cx, STALL.by, 1, 'front'); if (basket) basket5(k, 420, 986, 1); if (sack) sack5(k, 676, 986, .85); };
export const B = {
  id: 'B',
  bg(k) { dayBase(k, 15); },
  dyn(k, t, P) {
    const u = t < Q.sunPass[0] ? .5 : lerp(.5, .6, eio(rev(t, Q.sunPass)));
    sky(k, P, u, { mark: .5 });
    baHai(k, P);
    counter(k, { basket: false });
    // the old receipt on the counter (the round red seal of ep. 6), left of her; in front of her hands there is nothing new
    flatLetter(k, 410, 990, 1.0, false); stampMark(k, 410, 972, 12);
    if (t >= Q.dotted && ((P + Math.floor(t * 8)) % 2 === 0 || t < Q.chip[0])) dottedRect(k, 556, 936, 628, 982, 13, 2.8, 0);
    lane5(k);
    const go = rev(t, Q.camGo), x = go > 0 ? lerp(845, 1180, eio(go)) : 845, moving = go > 0;
    drawCourier('cam', k, x, GROUND - 6 + (moving ? [0, -3, -1][P % 3] : [0, -2, 0][P % 3]), 1.28, moving ? 1 : -1, moving ? 'run' : 'hold');
    fly(k, t, Q.handLetter, [575, 985], [826, 1010], (lx, ly) => letterBox(k, lx, ly, -.1, 1.3), 50);
  },
  cam: push(1.9, 6.64, 1.0, 1.03),
};

// ───────────────────────────── G1: the forge yard — she asked for one knife, the second letter makes two (B3) ─────────────────────────────
const G1 = { thiet: { cx: 840, by: 1190, s: 1.0 }, anv: { cx: 625, by: 1190, s: 2.6 } };
export const G1S = {
  id: 'G1',
  bg(k) { yardBase(k, 41); },
  dyn(k, t, P) {
    forgeSmall(k, 150, 1190, 1.0, P, { fire: true });
    reveal(k, [200, 700, 520, 1200], rev(t, Q.baHaiIn), () => { k.opt = {}; CAST.baHai.draw(k, 380, 1190 + [0, -2, 0][P % 3], .95, 1); });
    const up = t >= Q.knivesUp[0];
    thietFigure(k, G1.thiet.cx, G1.thiet.by, G1.thiet.s, -1, { front: up ? 'chest' : 'rest', P });
    anvil(k, G1.anv.cx, G1.anv.by, G1.anv.s);
    reveal(k, [500, 1000, 640, 1070], rev(t, Q.order1), () => flatLetter(k, 570, 1054, 1.5));
    reveal(k, [630, 1000, 780, 1070], rev(t, Q.order2), () => flatLetter(k, 690, 1054, 1.5));
    if (up) { const [hx, hy] = loc(G1.thiet.cx, G1.thiet.by, G1.thiet.s, -1, thietHand('chest')); knife(k, hx - 20, hy - 26, .85); knife(k, hx - 20, hy + 20, .85); }
  },
  cam: push(6.9, 10.54, 1.0, 1.03),
};

// ───────────────────────────── K: the granary — two letters, rice goes out twice (B4) ─────────────────────────────
const KG = { granary: { cx: 290, by: 1180, s: .92 }, tao: { cx: 610, by: 1190 }, b1: { cx: 820, by: 1150, s: .85 }, b2: { cx: 760, by: 1268, s: .85 } };
export const K = {
  id: 'K',
  bg(k) {
    topBand(k); bottomBands(k); ground5(k, 31);
    bamboo(k, 66, 1000, 690, 16, 18, 65); bamboo(k, 1012, 1000, 650, -12, 18, 66);
    granary7(k, KG.granary.cx, KG.granary.by, KG.granary.s);
  },
  dyn(k, t, P) {
    // the little table before the door and the two identical letters
    table(k, 360, 500, 1090);
    reveal(k, [365, 1040, 430, 1095], rev(t, Q.mail1), () => flatLetter(k, 397, 1086, .65));
    reveal(k, [430, 1040, 500, 1095], rev(t, Q.mail2), () => flatLetter(k, 463, 1086, .65));
    // the wheelbarrows and their loads
    const n1 = t >= Q.load1 ? 3 : 0, n2 = t >= Q.load2 ? 3 : 0;
    barrow(k, KG.b1.cx, KG.b1.by, KG.b1.s, n1); barrow(k, KG.b2.cx, KG.b2.by, KG.b2.s, n2);
    // chú Tào beside the door, scratching his head, the sack at his side
    CAST.chuTao.draw(k, KG.tao.cx, KG.tao.by + [0, -2, 0][P % 3], 1.0, 1);
    // sacks go out: arcs from the door's side to the barrows
    fly(k, t, Q.sack1, [700, 1150], [KG.b1.cx - 20, KG.b1.by - 80], (x, y) => sack5(k, x, y + 30, .4), 70);
    fly(k, t, Q.sack2, [700, 1150], [KG.b2.cx - 20, KG.b2.by - 80], (x, y) => sack5(k, x, y + 30, .4), 70);
    // the store ledger on the ground: two rows, each struck through when the rice has gone out
    k.rect(110, 1218, 430, 1300, null, { w: LT + 2 });
    [1245, 1280].forEach((y, i) => { k.dot('K', 140, y, 6); k.rect(170, y - 8, 400, y + 8, null, { w: LT, seed: i + 2 }); });
    const s1 = rev(t, Q.strike1), s2 = rev(t, Q.strike2);
    if (s1 > 0) k.stroke([[160, 1245], [lerp(160, 410, s1), 1245]], LT + 4);
    if (s2 > 0) k.stroke([[160, 1280], [lerp(160, 410, s2), 1280]], LT + 4);
  },
  cam: push(10.82, 14.43, 1.0, 1.03),
};

// ───────────────────────────── R: the rainy season — pairs of identical things pile up in the corner of the forge (B5) ─────────────────────────────
const TIERS = [{ y: 1180, fn: knifeAt, win: Q.tier1 }, { y: 1030, fn: hoeAt, win: Q.tier2 }, { y: 880, fn: knifeAt, win: Q.tier3 }];
export const R = {
  id: 'R',
  bg(k) {
    topBand(k); bottomBands(k); ground5(k, 22);
    // the eave: two posts, a teal roof with ink tiles; planks behind (ink strokes only)
    for (let i = 0; i < 17; i++) k.stroke([[110 + i * 47, 646], [110 + i * 47, 1186]], LT - 1.8);
    k.rect(88, 640, 112, 1190, 'K', { w: LT + 2 }); k.rect(888, 640, 912, 1190, 'K', { w: LT + 2 });
    k.shape([[60, 640], [160, 452], [840, 452], [940, 640]], 'G', { w: LW, sharp: true });
    for (let r = 0; r < 5; r++) for (let i = 0; i < 14; i++) { const x = 130 + i * 56 + (r % 2) * 28 + r * 4, y = 478 + r * 31; if (x > 880 - r * 22 || x < 160 - r * 8) continue; k.cut('G', q([x - 16, y + 7], [x, y - 8], [x + 16, y + 7], 4), 2.8); }
    k.rect(54, 636, 946, 652, 'K', { w: LT });
    TIERS.forEach(tr => k.rect(120, tr.y, 580, tr.y + 12, 'K', { w: LT }));
  },
  dyn(k, t, P) {
    TIERS.forEach(tr => { const r = rev(t, tr.win); reveal(k, [110, tr.y - 190, 600, tr.y + 2], r, () => [195, 350, 505].forEach(x => pairOf(k, tr.fn, x, tr.y - 58, 46))); });
    // bác Thiết, smaller, scratching his head; a small table at his right for the letters
    thietFigure(k, 735, 1190, .88, -1, { front: 'rest', back: t >= Q.scratch[0] ? 'scratch' : 'rest', P });
    table(k, 818, 900, 1100);
    const nl = [0, 1, 2].filter(i => t >= Q.lettersIn[0] + .25 * i + .42).length;
    for (let i = 0; i < nl; i++) k.shape([[836 + i * 14 - 20, 1096 - i * 11 - 8], [836 + i * 14 + 20, 1096 - i * 11 - 8], [836 + i * 14 + 20, 1096 - i * 11], [836 + i * 14 - 20, 1096 - i * 11]], null, { w: LT, sharp: true });
    for (let i = 0; i < 3; i++) fly(k, t, [Q.lettersIn[0] + .25 * i, Q.lettersIn[0] + .25 * i + .42], [1010, 650], [850, 1088 - i * 11], (x, y) => letterBox(k, x, y, -.2, 1.3), 60);
  },
  tags(c, t) {
    const st = Math.floor(t * 12 + 1e-6), r = rev(t, Q.rainIn);
    if (r <= 0) return;
    rainStrokes(c, t, { x0: 40, y0: 452, x1: 1040, y1: 1180, n: 70, len: 58, slant: .3, alpha: .55 * r, stopBoxes: [[100, 440, 900, 1200]], seed: 7 });
    c.save(); c.strokeStyle = PAL.K; c.lineCap = 'round'; c.lineWidth = 3.4; c.globalAlpha = .6 * r;       // the drip curtain along the eave
    for (let i = 0; i < 15; i++) { const x = 130 + i * 52 + (i % 3) * 5, ph = (st + i * 2) % 5, len = 26 + (i % 4) * 8; c.beginPath(); c.moveTo(x, 660 + ph * 12); c.lineTo(x - 5, 660 + ph * 12 + len); c.stroke(); }
    c.restore();
  },
  cam: push(14.72, 18.02, 1.0, 1.03),
};

// ───────────────────────────── S: the village yard — cụ Bá sets the rule: one number per order, with the sender's name (B6A) ─────────────────────────────
export const S = {
  id: 'S',
  bg(k) {
    topBand(k); bottomBands(k); ground5(k, 33);
    bamboo(k, 1012, 1000, 650, -12, 18, 67);
    banyanInk(k, 140, 1190, .8);
  },
  dyn(k, t, P) {
    reveal(k, [150, 760, 400, 1200], rev(t, Q.baHai6), () => { k.opt = {}; CAST.baHai.draw(k, 270, 1190 + [0, -2, 0][P % 3], .95, 1); });
    reveal(k, [380, 700, 900, 1200], rev(t, Q.cuBaIn), () => {
      k.opt = { point: true, stroke: 0 };
      CAST.cuBa.draw(k, 480, 1190, .95, 1); k.opt = {};
      // the big order sheet in his raised hand
      k.rect(655, 720, 890, 1000, null, { w: LT + 3 });
      for (let i = 0; i < 2; i++) k.stroke([[685, 756 + i * 26], [860 - i * 60, 756 + i * 26]], LT - 1.5);
      for (let i = 0; i < 2; i++) k.stroke([[685, 930 + i * 26], [810 - i * 40, 930 + i * 26]], LT - 1.5);
      k.at(480, 1190, .95, 1, () => { k.limb([[118, -238], [176, -250]], [38, 28], 'G'); k.hand(184, -252, 14); });
    });
    // a dotted line from the name part of the number to her
    if (t >= Q.pointLine[0]) { const n = Math.floor(rev(t, Q.pointLine) * 22); for (let i = 0; i < n; i++) { const u = i / 22, x = lerp(710, 290, u), y = lerp(790, 780, u) - Math.sin(u * Math.PI) * 190; k.dot('K', x, y, 3.8); } }
  },
  tags(c, t) { const r = rev(t, Q.orderWrite); if (t >= Q.cuBaIn[0] + .3) inkText(c, TXT.order_no, 772, 845, MONO(56), r); },
  cam: push(18.28, 22.12, 1.0, 1.02),
};

// ───────────────────────────── G2: the forge yard — the ledger of numbers; the new number is worked, the old one is only answered (B6B–D) ─────────────────────────────
const G2 = { thiet: { cx: 600, by: 1190, s: .95 }, led: { x0: 120, y0: 790, x1: 510, y1: 1000, rows: 3 }, anv: { cx: 800, by: 1190, s: 1.4 }, slip: { cx: 235, cy: 706, w: 230, h: 78 } };
const rowCy = i => G2.led.y0 + 12 + (i + .5) * ((G2.led.y1 - G2.led.y0 - 24) / G2.led.rows);
const reachTo = (X, Y) => [(G2.thiet.cx - X) / G2.thiet.s, (Y - G2.thiet.by) / G2.thiet.s];
// which slip is on the table, and where: { text, x, y, a }
function slipState(t) {
  const fl = (a, b, from, to) => { const u = rev(t, [a, b]); return lerp(from, to, eio(u)); };
  if (t >= Q.slipNew[0] && t < Q.newOut[1]) { const x = t < Q.newOut[0] ? fl(Q.slipNew[0], Q.slipNew[1] + .1, -230, G2.slip.cx) : fl(Q.newOut[0], Q.newOut[1], G2.slip.cx, -260); return { text: TXT.order_no_new, x }; }
  if (t >= Q.slipOld[0] && t < Q.oldOut[1]) { const x = t < Q.oldOut[0] ? fl(Q.slipOld[0], Q.slipOld[1], -230, G2.slip.cx) : fl(Q.oldOut[0], Q.oldOut[1], G2.slip.cx, -260); return { text: TXT.order_no, x, seal: t >= Q.receiptGo[0] }; }
  return null;
}
export const G2S = {
  id: 'G2',
  bg(k) { yardBase(k, 43); bigAnvil(k, 740, 900, 1118, 70); },
  dyn(k, t, P) {
    const L = G2.led, Th = G2.thiet;
    table(k, 100, 530, 1010);
    const info = ledgerOpen(k, L.x0, L.y0, L.x1, L.y1, { rows: L.rows, oldRows: 3 });
    // marks on the right page: a dot at the end of each entry that has been written
    const dotX = L.x1 - 26;
    if (t >= Q.mark1) k.dot('K', dotX, rowCy(0), 6);
    if (t >= Q.newLine[1]) k.dot('K', dotX, rowCy(1), 6);
    const turned = t >= Q.flip1 + .3;
    if (turned) for (let i = 0; i < 3; i++) { const yc = rowCy(i); k.stroke([[340, yc], [340 + [120, 90, 130][i], yc]], LT + 1, { taper: [.2, .2] }); }
    // the second ledger, closed, on the ground at the left (6D: one more book)
    const b2 = rev(t, Q.book2);
    reveal(k, [60, 1100, 300, 1196], b2, () => { k.rect(70, 1130, 260, 1190, 'K', { w: LT + 2 }); k.rect(80, 1138, 252, 1182, null, { w: LT, seed: 4 }); k.stroke([[100, 1152], [220, 1152]], LT - 1.5); k.stroke([[100, 1168], [190, 1168]], LT - 1.5); });
    // page turns (6D)
    [Q.flip1, Q.flip2, Q.flip3].forEach(a => { if (t >= a && t < a + .3) pageTurn(k, L.x0, L.y0, L.x1, L.y1, (t - a) / .3); });
    // bác Thiết
    let dir = -1, front = 'reach', hp = null, hammerDown = false;
    const brushing = (t >= Q.bookOpen[0] && t < Q.lineWrite[1] + .1) || (t >= Q.newLine[0] && t < Q.newLine[1] + .1);
    const strike = t >= Q.hammerHit - .2 && t < Q.hammerHit + .3;
    if (strike) { dir = 1; front = t < Q.hammerHit ? 'up' : 'down'; hammerDown = true; }
    else if (t < Q.bookOpen[0]) hp = reachTo(300, 940);
    else if (brushing) {
      const w = t < Q.lineWrite[1] ? rev(t, Q.lineWrite) : rev(t, Q.newLine), row = t < Q.lineWrite[1] ? 0 : 1;
      hp = reachTo(lerp(335, 480, w) , rowCy(row) + 24);
    } else if (t >= Q.scanNew[0] && t < Q.scanNew[1]) {
      const u = rev(t, Q.scanNew), row = Math.min(2, Math.floor(u * 3)), w = (u * 3) % 1; hp = reachTo(lerp(335, 490, w), rowCy(row) + 26);
    } else if (t >= Q.scanOld[0] && t < Q.scanOld[1]) hp = reachTo(lerp(335, 480, rev(t, Q.scanOld)), rowCy(0) + 26);
    else if (t >= Q.scanOld[1] && t < Q.oldOut[1]) hp = reachTo(484, rowCy(0) + 26);
    else if (t >= Q.book2[0]) { const n = [Q.flip1, Q.flip2, Q.flip3].filter(a => t >= a - .2).length, u = rev(t, [Q.book2[0] + .2, Q.flip3 + .3]); hp = reachTo(lerp(335, 490, (u * 4) % 1), rowCy(Math.min(2, n)) + 26); }
    else hp = reachTo(300, 960);
    const frown = t >= Q.book2[0];
    thietFigure(k, Th.cx, Th.by, Th.s, dir, { front, hp: dir === -1 ? hp : null, brush: brushing && dir === -1, frown, P });
    // hammer on the anvil / knife made
    if (!hammerDown) hammerLying(k, 790, 1110, 1.0);
    if (t >= Q.knifeOk[0] && t < Q.knifeOk[1] + 1.6) { reveal(k, [740, 1060, 890, 1118], rev(t, Q.knifeOk), () => knife(k, 815, 1104, .95)); }
    if (t >= Q.knifeOk[0] + .05 && t < Q.knifeOk[1] + 1.6) reveal(k, [740, 960, 890, 1060], rev(t, Q.knifeOk), () => checkMark(k, 815, 1010, 22));
    if (hammerDown && t >= Q.hammerHit) sparks(k, 800, 1100, P, 5);
    // the slip of paper on the table (its number is written in tags)
    const sl = slipState(t);
    if (sl) { const S2 = G2.slip; numberSlip(k, sl.x - S2.w / 2, S2.cy - S2.h / 2, sl.x + S2.w / 2, S2.cy + S2.h / 2); if (sl.seal) stampMark(k, sl.x + 78, S2.cy + 26, 17); }
    // the dot at the end of the matched row blinks while the finger rests on it
    if (t >= Q.stopOld && t < Q.oldOut[1] && (P + Math.floor(t * 8)) % 2 === 0) k.cutDot('K', dotX, rowCy(0), 7);
  },
  tags(c, t) {
    const L = G2.led;
    const sl = slipState(t); if (sl) inkText(c, sl.text, sl.x - 6, G2.slip.cy, MONO(44), 1);
    const turned = t >= Q.flip1 + .3, inFlip = [Q.flip1, Q.flip2, Q.flip3].some(a => t >= a && t < a + .3);
    if (!turned && !inFlip) {
      inkText(c, TXT.order_no, 414, rowCy(0) + 2, MONO(44), rev(t, Q.lineWrite));
      inkText(c, TXT.order_no_new, 414, rowCy(1) + 2, MONO(44), rev(t, Q.newLine));
    }
  },
  cam: t => t < Q.flipA[0] ? push(22.5, 31.3, 1.0, 1.03, 540, 960)(t) : { s: 1.03, fx: 540, fy: 960 },
};

// ───────────────────────────── L: closing — one knife on the anvil, the ledger open beside it (B13) ─────────────────────────────
export const L = {
  id: 'L',
  bg(k) {
    yardBase(k, 29);
    stump(k, 230, 440, 1050, 1192);
    bigAnvil(k, 120, 560, 925, 126);
    table(k, 610, 900, 960);
  },
  dyn(k, t, P) {
    forgeSmall(k, 80, 960, .5, P, { fire: true });
    knife(k, 330, 903, 1.9);
    ledgerOpen(k, 630, 770, 890, 950, { rows: 3, oldRows: 3 });
  },
  cam: () => ({ s: 1, fx: 540, fy: 960 }),
};

// ───────────────────────────── N: teaser — the bamboo bridge to xóm Chợ is broken; both banks crowd the ends (B14) ─────────────────────────────
// The bridge runs high in the picture (rail y 680, deck beams y 770-815) so that the crowd in front of it does not hide the break; the water band is below.
const DECK = 772, RAIL = 684, WATER = 1010;
const GAP = [452, 600];
function bridgeBroken(k) {
  const beams = [DECK, DECK + 24];
  beams.forEach((y, j) => {
    // left half ends in a tilted, jagged break; right half the same, mirrored
    k.shape([[40, y - 11], [GAP[0] - 70, y - 11], [GAP[0] - 14 + j * 6, y + 30 + j * 4], [GAP[0] + 4 + j * 8, y + 38 + j * 4], [GAP[0] - 8 + j * 6, y + 52 + j * 4], [GAP[0] - 56, y + 12], [40, y + 12]], 'G', { w: LT + 1, sharp: true });
    k.shape([[GAP[1] + 70, y - 11], [1000, y - 11], [1000, y + 12], [GAP[1] + 56, y + 12], [GAP[1] + 8 - j * 6, y + 52 + j * 4], [GAP[1] - 4 - j * 8, y + 38 + j * 4], [GAP[1] + 14 - j * 6, y + 30 + j * 4]], 'G', { w: LT + 1, sharp: true });
  });
  for (let x = 90; x < GAP[0] - 80; x += 86) { k.stroke([[x, DECK - 11], [x, DECK + 12]], LT + 1.5); k.stroke([[x + 8, DECK + 13], [x + 8, DECK + 36]], LT + 1.5); }
  for (let x = GAP[1] + 100; x < 1000; x += 86) { k.stroke([[x, DECK - 11], [x, DECK + 12]], LT + 1.5); k.stroke([[x + 8, DECK + 13], [x + 8, DECK + 36]], LT + 1.5); }
  // hand-rail: the left one snaps and hangs down, the right one ends in a jagged stump
  pole(k, 40, RAIL, GAP[0] - 70, RAIL, 16, 'G'); pole(k, GAP[0] - 70, RAIL, GAP[0] - 6, RAIL + 66, 16, 'G');
  pole(k, GAP[1] + 96, RAIL, 1000, RAIL, 16, 'G');
  k.shape([[GAP[1] + 96, RAIL - 8], [GAP[1] + 62, RAIL - 20], [GAP[1] + 74, RAIL + 2], [GAP[1] + 46, RAIL + 14], [GAP[1] + 96, RAIL + 8]], 'G', { w: LT, sharp: true });
  [100, 210, 320].forEach(x => pole(k, x, RAIL + 8, x, DECK - 12, 14, 'G'));
  [GAP[1] + 130, GAP[1] + 250, GAP[1] + 370].forEach(x => pole(k, x, RAIL + 8, x, DECK - 12, 14, 'G'));
  // supports under the deck: crossed poles down to the water; the middle one has fallen over
  [80, 200, 320].forEach(x => { pole(k, x - 40, DECK + 50, x + 40, WATER, 12, 'G'); pole(k, x + 40, DECK + 50, x - 40, WATER, 12, 'G'); lashing(k, x, (DECK + 50 + WATER) / 2 + 4); });
  [GAP[1] + 70, GAP[1] + 200, GAP[1] + 330].forEach(x => { pole(k, x - 40, DECK + 50, x + 40, WATER, 12, 'G'); pole(k, x + 40, DECK + 50, x - 40, WATER, 12, 'G'); lashing(k, x, (DECK + 50 + WATER) / 2 + 4); });
  pole(k, 468, DECK + 56, 540, WATER + 50, 12, 'G'); pole(k, 592, DECK + 60, 520, WATER + 30, 12, 'G');
}
export const N = {
  id: 'N',
  bg(k) {
    topBand(k); bottomBands(k);
    cloud(k, 280, 560, 1.1); cloud(k, 780, 520, .95);
    bridgeBroken(k);
    // the river: the horizon line of the water, the bank-to-bank band, and the strip that runs through the gap down to the front
    k.stroke(q([FR.x0 + 4, WATER], [540, WATER - 12], [FR.x1 - 4, WATER], 20), LW - 1, { taper: [0, 0] });
    k.stroke(q([FR.x0 + 4, 1190], [540, 1180], [FR.x1 - 4, 1190], 20), LW - 1, { taper: [0, 0] });
    // the banks (narrow strips of yellow earth, the water between them)
    k.shape([[FR.x0, 1190], [380, 1190], [410, 1230], [392, 1290], [FR.x0, 1290]], 'Y', { w: LW });
    k.shape([[FR.x1, 1190], [660, 1190], [630, 1232], [650, 1290], [FR.x1, 1290]], 'Y', { w: LW });
    // a teal thicket behind the right group so that Na's white scarf reads
    wallPanel(k, 800, 868, 930, 1040);
  },
  dyn(k, t, P) {
    // broken bamboo floating in the gap (stepped)
    pole(k, 462, 1150 + [0, 2, -1][P % 3], 540, 1172, 12, null); pole(k, 552, 1226, 606, 1210 + [0, -2, 1][P % 3], 12, null); pole(k, 440, 1262, 504, 1272, 12, null);
    // the repair: two new spans slide in (3 steps at 8 fps), the rail follows; the new bamboo is plain paper with a heavier ink line
    const pt = clamp((t - Q.patch[0]) / (Q.patch[1] - Q.patch[0])), step = t < Q.patch[0] ? 0 : pt < .34 ? 1 : pt < .67 ? 2 : 3;
    if (step > 0) {
      const off = [0, 90, 45, 0][step];
      [DECK - 4, DECK + 20].forEach(y => { pole(k, GAP[0] - 22 - off, y + 6, GAP[0] + 96 - off * .2, y + 6, 20, null); pole(k, GAP[0] + 46 + off * .2, y + 6, GAP[1] + 28 + off, y + 6, 20, null); });
      if (step >= 3) { pole(k, GAP[0] - 30, RAIL + 4, GAP[1] + 44, RAIL + 4, 16, null); lashing(k, GAP[0] - 18, DECK + 8, 46); lashing(k, GAP[1] + 24, DECK + 8, 46); lashing(k, 526, DECK + 8, 46); }
    }
    // the people: Cam in front, big, the red scarf against bare paper
    const lift = t >= Q.lift[0];
    const po = (id, x, by, s, dir) => drawCourier(id, k, x, by + [0, -2, 0][(P + Math.round(x / 70)) % 3], s, dir, lift ? 'wave' : (id === 'mit' ? 'hold' : id === 'quyt' ? 'hips' : id === 'dua' ? 'wave' : 'stand'));
    po('mit', 105, 1232, 1.0, 1); po('quyt', 345, 1232, 1.0, 1); po('dua', 705, 1232, 1.0, -1);
    CAST.danNonLa.draw(k, 965, 1222, .8, -1);
    drawCourier('cam', k, 230, 1262, 1.33, 1, lift ? 'wave' : 'hold');
    drawCourier('na', k, 860, 1250, 1.2, -1, lift ? 'wave' : 'stand');
    // letters raised: the same letter in every hand, Cam's the highest
    if (lift) {
      const hand = (id, cx, by, s, dir, extra = 0) => { const sc = s * ({ cam: .82, mit: .9, quyt: .86, dua: .8, na: .78 })[id]; letterBox(k, cx + dir * 92 * sc, by - 330 * sc - 24 - extra, .12 * dir, 1.5); };
      hand('cam', 230, 1262, 1.33, 1, 12); hand('mit', 105, 1232, 1.0, 1); hand('quyt', 345, 1232, 1.0, 1); hand('dua', 705, 1232, 1.0, -1); hand('na', 860, 1250, 1.2, -1);
      // a few more letters, identical, fly up over the group
      [[290, 900], [420, 880], [640, 890], [790, 880]].forEach(([x, y], i) => fly(k, t, [Q.lift[0] + .12 * i, Q.lift[0] + .12 * i + .75], [x, y + 90], [x + (i % 2 ? 14 : -14), y - 60], (lx, ly) => letterBox(k, lx, ly, (i % 2 ? .3 : -.3), 1.3), 40));
    }
  },
  tags(c, t) {   // water ripples (12 fps) only in the gap, where nobody stands
    const st = Math.floor(t * 12 + 1e-6);
    c.save(); c.strokeStyle = PAL.G; c.lineWidth = 3.8; c.lineCap = 'round'; c.globalAlpha = .95;
    for (let r = 0; r < 9; r++) for (let i = 0; i < 4; i++) {
      const ph = (st + r * 3 + i) % 9, x = 420 + i * 62 + ((st + r * 4) % 9) * 3 + (r % 2) * 22, y = 1040 + r * 28;
      if (x + 30 > 640 || (y > 1190 && x < 425)) continue;
      c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 14, y - 5 - (ph % 3), x + 30, y); c.stroke();
    }
    c.restore();
  },
  cam: t => { const u = eio(clamp((t - Q.nextPlaque[0]) / 2.2)); return { s: lerp(1.0, 1.04, u), fx: lerp(540, 525, u), fy: lerp(960, 1000, u) }; },
};

export const FRONT = { A, B, G1: G1S, K, R, S, G2: G2S, L, N };
