// The back of the sheet (B7-B12): a flat diagram in black line and teal with ONE red accent: the box everything passes through (the load balancer).
// Built from independent parts so each element can print in (and wash out) at its own moment. A part = { id, bbox, t:[a,b] print-in, out:[a,b] wash-out, dyn:[a,b] (rebuild every 8 fps inside this window), draw(k, t, P) }.
// No part overlaps another one's ink (carving only works inside a part), so arrows stop at the edge of what they point to.
//
// Layout (1080 wide; safe x 100-900, y 450-1130 for the diagram):  clients x~170 | LB box x 330-530, y 620-860 (red) | letter columns x 636 | marks x 686 | five server cells x 730-880, y 480+115 i (100 tall)
import { lerp, clamp } from '/core/lib.js';
import { LW, LT, ell, q } from './kit.js';
import { CAST } from './cast.js';
import { Q } from './story.js';
import { arrow } from './common.js';
import { letterBlk, stackAt, heavyLetter, deskSet, quytIll, checkMark, crossMark, pulseHand, tally, dottedRing, dots3, qMark, thoughtBubble } from './props.js';

const rev = (t, [a, b]) => clamp((t - a) / (b - a));
const bb = (x0, y0, x1, y1, m = 18) => [Math.floor(x0 - m), Math.floor(y0 - m), Math.ceil(x1 + m), Math.ceil(y1 + m)];
const BX0 = 330, BX1 = 530, BY0 = 620, BY1 = 860;
const SX0 = 730, SX1 = 880, CY0 = i => 480 + 115 * i, CELLC = i => CY0(i) + 50, ARY = i => CY0(i) + 30;
const ROWC = [630, 740, 850], CLX = 170, COLX = 636, MARKX = 686;
const LSY = [660, 700, 740, 780, 820];       // where the five arrows leave the box (right edge), top to bottom
const WHEN_OUT = [Q.clear12[0], Q.clear12[1]];

export const PARTS = [];
const part = p => PARTS.push(p);
const bandOf = i => ['K', 'K', 'Y', 'K', null][i];   // only the cell of the one who falls ill (Quýt, the middle one) keeps a colour: his yellow scarf

// ── the red box (a small sorting desk inside, a clerk behind it) ──
function lbDraw(k, t, pulse) {
  const { rect } = k, e = pulse ? 7 : 0;
  rect(BX0 - e, BY0 - e, BX1 + e, BY1 + e, 'R', { w: LW + 1 });
  rect(BX0 + 22, BY0 + 22, BX1 - 22, BY1 - 22, null, { w: LT + 2 });
  CAST.danNonLa.draw(k, 430, 762, .3, 1);
  deskSet(k, 430, 815, .33, { n: [2, 2, 3, 2, 2], bands: true, red: false });
}
const pulsing = (t, a) => t >= a && t < a + .3 && Math.floor(t * 8) % 2 === 0;
part({ id: 'lb', bbox: bb(BX0 - 8, BY0 - 8, BX1 + 8, BY1 + 8), t: Q.lbBox, out: WHEN_OUT, dyn: [Q.lbPulse[0] - .05, 60.82], draw: (k, t) => lbDraw(k, t, pulsing(t, Q.lbPulse[0]) || pulsing(t, Q.boxPulse)) });

// ── B7: clients (three small villagers) and their arrows into the box; thick in B11 ──
[0, 1, 2].forEach(i => {
  const t0 = Q.clientsIn[0] + i * .22;
  part({ id: 'client' + i, bbox: bb(CLX - 56, ROWC[i] - 60, CLX + 56, ROWC[i] + 56), t: [t0, t0 + .3], out: WHEN_OUT, draw(k) { CAST[['danNonLa', 'beHaiBui', 'danNonLa'][i]].draw(k, CLX, ROWC[i] + 48, [.23, .34, .23][i], 1); } });
});
part({
  id: 'cin', bbox: bb(232, ROWC[0] - 34, BX0, ROWC[2] + 34), t: [Q.clientsIn[0] + .3, Q.clientsIn[1] + .1], out: WHEN_OUT, dyn: [Q.thick[0] - .05, Q.thick[1] + .3],
  draw(k, t) { const w = lerp(12, 26, rev(t, Q.thick)); ROWC.forEach(y => arrow(k, 236, y, BX0 - 4, y, w, 'G')); },
});

// ── B7: the five arrows out of the box (fan) ──
const fanStart = i => [BX1 + 4, LSY[i]], fanEnd = i => [SX0 - 8, ARY(i)];
part({
  id: 'fan', bbox: bb(BX1, CY0(0), SX0, CY0(4) + 100), t: [Q.serversIn[0], Q.serversIn[1]], out: [Q.rrHop[0] - .3, Q.rrHop[0]],
  draw(k) { for (let i = 0; i < 5; i++) { const a = fanStart(i), b = fanEnd(i); arrow(k, a[0], a[1], b[0], b[1], 9, 'G'); } },
});

// ── server cells ──
const GRAY = t => rev(t, [Q.grayOn[0], Q.grayOn[1]]) * (1 - rev(t, [Q.grayOff[0], Q.grayOff[1]]));
function head(k, cx, cy, i) {
  k.shape(ell(cx, cy, 21, 22, 12), null, { w: LT + 1 });
  [-1, 1].forEach(sd => k.dot('K', cx + sd * 8, cy + 2, 2.6));
  k.stroke(q([cx - 7, cy + 11], [cx, cy + 16], [cx + 7, cy + 11], 4), LT - 1);
  const b = bandOf(i);
  if (b) k.rect(cx - 21, cy - 14, cx + 21, cy - 5, b, { w: LT - 1 });
  else k.stroke([[cx - 21, cy - 10], [cx + 21, cy - 10]], LT - 1);
}
// state of cell i at time t. v = 'main' | 'b12'
function cellDraw(k, i, t, v) {
  const { rect, dot } = k, y0 = CY0(i), y1 = y0 + 100;
  let gray, bulge = 0, mark = null;
  if (v === 'main') {
    gray = i === 2 ? GRAY(t) : 0;
    if (i === 3 && t >= Q.heavy[2] && t < 46.42) bulge = 22 * rev(t, [Q.heavy[2], Q.heavy[2] + .25]);
    if (i === 2 && t >= Q.bad) mark = t < Q.grayOff[1] ? 'bad' : 'ok';
    else if (i !== 2) { const j = [0, 1, 3, 4].indexOf(i); if (t >= Q.oks[j]) mark = 'ok'; }
  } else {
    gray = i === 2 && t >= Q.grayEnd ? 1 : 0;
    const order = i, th = Q.tap[0] + order * .25 + .12; if (i !== 2 && t >= th) mark = 'ok';
  }
  const x0 = SX0 - bulge, grey = gray >= .5;
  if (grey) {
    rect(x0, y0, SX1, y1, null, { w: LW - 1 });
    for (let x = x0 - 100; x < SX1; x += 14) {   // diagonal hatch (the sleeping cell is "grey"), clipped to the cell
      let ax = x, ay = y1, bx = x + 100, by = y0;
      if (ax < x0) { ay -= x0 - ax; ax = x0; } if (bx > SX1) { by += bx - SX1; bx = SX1; }
      if (bx > ax) k.stroke([[ax, ay], [bx, by]], LT - 2.4);
    }
  } else rect(x0, y0, SX1, y1, 'G', { w: LW });
  rect(x0 + 14, y0 + 14, SX1 - 14, y1 - 14, null, { w: LT + 1 });
  if (grey) quytIll(k, x0 + 92, y1 - 26, .19, { blanket: true });
  else { head(k, x0 + 46, y0 + 50, i); dot('Y', SX1 - 52, y0 + 50, 11); dot('Y', SX1 - 24 - 6, y0 + 50, 11); }
  if (grey) { dot('K', SX1 - 52, y0 + 50, 4); dot('K', SX1 - 30, y0 + 50, 4); }
  if (mark === 'ok') checkMark(k, MARKX, y0 + 74, 19); else if (mark === 'bad') crossMark(k, MARKX, y0 + 74, 19);
}
for (let i = 0; i < 5; i++) {
  const t0 = Q.serversIn[0] + i * .15;
  part({ id: 'cell' + i, bbox: bb(655, CY0(i), 905, CY0(i) + 100), t: [t0, t0 + .3], out: WHEN_OUT, dyn: [Q.heavy[2] - .05, Q.grayOff[1] + .3], draw: (k, t) => cellDraw(k, i, t, 'main') });
}

// ── B7: the big selector arrow (one arrow, "which one is next") ──
const SELT = [[Q.rrHop[0], 0], [Q.rrHop[0] + .24, 1], [Q.rrHop[0] + .48, 2], [Q.rrHop[0] + .72, 3], [Q.rrHop[0] + .96, 4], [42.47, 0], [42.72, 1], [43.42, 2], [44.17, 3],
  [46.40, 1], [Q.pickLow, 1], [49.67, 0], [49.87, 2], [50.07, 4], [50.27, 3], [50.52, 1],
  [53.97, 0], [54.27, 1], [54.57, 3], [54.87, 4], [55.17, 0], [55.47, 1], [55.77, 3], [56.07, 4], [56.37, 0], [56.67, 1], [56.97, 3], [Q.reconnect, 2]];
function selAt(t) { let cur = null, th = 0; for (const [ts, c] of SELT) if (ts <= t) { cur = c; th = ts; } else break; return cur === null ? null : { i: cur, th }; }
part({
  id: 'sel', bbox: bb(BX1, CY0(0) - 10, SX0, CY0(4) + 120), t: [Q.rrHop[0], Q.rrHop[0] + .25], out: WHEN_OUT, dyn: [Q.rrHop[0] - .05, Q.reconnect + .6],
  draw(k, t) {
    const s = selAt(t); if (!s) return;
    const a = fanStart(s.i), b = fanEnd(s.i);
    arrow(k, a[0], a[1], b[0], b[1], 12, 'G');
    // a letter rides the arrow a moment after each hop (B10: the ones that pass the sleeper)
    if (t >= 53.92 && t < Q.reconnect) { const u = rev(t, [s.th + .05, s.th + .22]); if (u > 0 && u < 1) letterBlk(k, lerp(a[0] + 14, b[0] - 30, u), lerp(a[1], b[1], u), 0, .55); }
    // while Quýt is ill: a short stub toward his cell ending in a bar (nothing gets through)
    if (t >= Q.grayOn[1] && t < Q.reconnect) {
      const a2 = fanStart(2), b2 = [SX0 - 56, ARY(2)];
      for (let j = 0; j <= 8; j++) k.dot('K', lerp(a2[0], b2[0], j / 8), lerp(a2[1], b2[1], j / 8), 3.4);
      k.rect(b2[0] + 2, b2[1] - 22, b2[0] + 12, b2[1] + 22, 'K', { w: LT - 1 });
    }
  },
});

// ── B8: the heavy letter drops into the fourth cell ──
part({
  id: 'heavy', bbox: bb(540, 640, 730, 930), t: [Q.heavy[0], Q.heavy[0] + .2], out: [Q.heavy[2] - .05, Q.heavy[2] + .1], dyn: [Q.heavy[0] - .05, Q.heavy[2]],
  draw(k, t) {
    const u = rev(t, [Q.heavy[1] - .1, Q.heavy[2] - .1]), x = lerp(590, 706, u), y = lerp(700, ARY(3) + 30, u) - (1 - Math.abs(u * 2 - 1)) * 30;
    heavyLetter(k, x, y, 1.0);
  },
});

// ── B9: letter columns left of the cells: what each server is working on ──
const COLN = [3, 1, 3, 5, 3];
function colN(i, t) {
  let n = COLN[i];
  if (i === 3 && t >= Q.doneFly[0] + .3) n -= 1;
  if (i === 4 && t >= Q.doneFly[0] + .42) n -= 1;
  if (i === 1 && t >= Q.lowDrop + .15) n += 1;
  return n;
}
for (let i = 0; i < 5; i++) {
  const t0 = i === 3 ? Q.heavy[2] : Q.colsIn[0] + i * .2;
  part({
    id: 'col' + i, bbox: bb(COLX - 40, CY0(i) + 10, COLX + 40, CY0(i) + 100), t: [t0, t0 + .25], out: [52.32, 52.62], dyn: [Q.doneFly[0] - .05, Q.lowDrop + .4],
    draw(k, t) {
      const y1 = CY0(i) + 92;
      stackAt(k, COLX, y1, colN(i, t), 50, 10);
      // a finished letter flies off the top of two columns
      if ((i === 3 || i === 4) && t >= Q.doneFly[0] + (i === 4 ? .12 : 0)) { const u = rev(t, [Q.doneFly[0] + (i === 4 ? .12 : 0), Q.doneFly[0] + (i === 4 ? .12 : 0) + .4]); if (u < 1) letterBlk(k, COLX + u * 8, y1 - colN(i, t) * 10 - 14 - u * 40, u * .6, .7); }
      if (i === 1 && t >= Q.lowDrop - .25 && t < Q.lowDrop + .15) { const u = rev(t, [Q.lowDrop - .25, Q.lowDrop + .1]); letterBlk(k, COLX, lerp(y1 - 70, y1 - 24, u), 0, .6); }
    },
  });
}

// ── B11: the copy (dotted) under the box ──
const dotLine = (k, x0, y0, x1, y1) => { const n = Math.max(4, Math.floor(Math.hypot(x1 - x0, y1 - y0) / 18)); for (let j = 0; j <= n; j++) k.dot('K', lerp(x0, x1, j / n), lerp(y0, y1, j / n), 3.2); const a = Math.atan2(y1 - y0, x1 - x0); [-.5, .5].forEach(d => k.stroke([[x1, y1], [x1 - Math.cos(a + d) * 22, y1 - Math.sin(a + d) * 22]], LT + 1)); };
part({
  id: 'copy', bbox: bb(236, 880, SX0, 1042), t: [Q.copyIn[0], Q.copyIn[1]], out: WHEN_OUT,
  draw(k) {
    const x0 = BX0, x1 = BX1, y0 = 886, y1 = 1038;
    for (let i = 0; i <= 20; i++) { const u = i / 20; k.dot('K', lerp(x0, x1, u), y0, 3.4); k.dot('K', lerp(x0, x1, u), y1, 3.4); }
    for (let j = 0; j <= 9; j++) { const u = j / 9; k.dot('K', x0, lerp(y0, y1, u), 3.4); k.dot('K', x1, lerp(y0, y1, u), 3.4); }
    CAST.danNonLa.draw(k, 430, 975, .24, 1); deskSet(k, 430, 1018, .27, { n: [2, 2, 3, 2, 2], bands: true, red: false });
    dotLine(k, 238, 962, x0 - 6, 962); dotLine(k, x1 + 6, 962, SX0 - 10, CY0(4) + 50);
  },
});

// ── B12a: two small pictures, one above the other ──
function frame(k, x0, y0, x1, y1) { k.rect(x0, y0, x1, y1, null, { w: LW }); k.rect(x0 + 10, y0 + 10, x1 - 10, y1 - 10, null, { w: LT - 1 }); }
const P12 = [Q.panel1[0], Q.wash12[0]];
part({
  id: 'p1', bbox: bb(100, 440, 900, 760), t: Q.panel1, out: [Q.wash12[0], Q.wash12[1]], dyn: [Q.panel1[1], Q.wash12[0]],
  draw(k, t, P) {
    const d = -28;   // panels sit 28 px higher so the label plaque below clears the subtitle
    frame(k, 110, 470 + d, 890, 780 + d - 8);
    // Quýt lying on his bed, blanket to the chest, eyes shut
    k.rect(470, 700 + d, 850, 734 + d, 'Y', { w: LW - 1 }); [490, 810].forEach(x => k.rect(x, 734 + d, x + 24, 772 + d - 8, 'Y', { w: LT + 1 }));
    quytIll(k, 660, 700 + d, .82, { sweat: P + 1 });
    // the villager knocks gently on the bed; a thought bubble holds a tiny picture of Quýt under a blanket
    const kn = t >= Q.knock && t < Q.knock + 1.2 && P === 1 ? 10 : 0;
    CAST.danNonLa.draw(k, 250 + kn, 764 + d, .44, 1);
    if (t >= Q.thinkBub) { thoughtBubble(k, 330, 540 + d, 96, 52, 280, 590 + d); quytIll(k, 330, 562 + d, .3, { blanket: true }); }
  },
});
part({
  id: 'p2', bbox: bb(100, 750, 900, 1070), t: Q.panel2, out: [Q.wash12[0], Q.wash12[1]], dyn: [Q.panel2[1], Q.wash12[0]],
  draw(k, t, P) {
    const d = -42;
    frame(k, 110, 800 + d - 8, 890, 1084 + d);
    // the machine: a rack of three drawers, two lamps, nothing on its face
    const x0 = 200, x1 = 380;
    [0, 1, 2].forEach(i => { const y = 840 + d + i * 74 - 6; k.rect(x0, y, x1, y + 66, 'G', { w: LW - 1 }); k.rect(x0 + 12, y + 12, x1 - 36, y + 54, null, { w: LT }); k.dot('Y', x1 - 20, y + 33, 8); });
    k.rect(x0 - 12, 1066 + d - 6, x1 + 12, 1076 + d - 6, 'K', { w: LT });
    // a dotted speech bubble that only holds three dots
    const bx = 470, by = 900 + d;
    dottedRing(k, bx, by, 66, 38, 22); k.dot('K', 408, 936 + d, 4); k.dot('K', 392, 950 + d, 3);
    if (t >= Q.machineBub) dots3(k, bx, by, 24, 1 + ((Math.floor(t * 4)) % 3), 5);
    // the load balancer, red, small, with a question mark
    k.rect(660, 880 + d, 820, 1020 + d, 'R', { w: LW }); k.rect(676, 896 + d, 804, 1004 + d, null, { w: LT + 1 });
    CAST.danNonLa.draw(k, 740, 975 + d, .2, 1); deskSet(k, 740, 1000 + d, .2, { n: [1, 1, 1, 1, 1], bands: true, red: false });
    qMark(k, 850, 880 + d, 1.1);
  },
});

// ── B12b: the box, the five cells, the two-finger hand, the failure counter ──
part({ id: 'lb12', bbox: bb(BX0 - 8, BY0 - 8, BX1 + 8, BY1 + 8), t: Q.diag12, draw: (k, t) => lbDraw(k, t, false) });
for (let i = 0; i < 5; i++) {
  part({ id: 'cellb' + i, bbox: bb(655, CY0(i), 905, CY0(i) + 100), t: [Q.diag12[0] + i * .08, Q.diag12[0] + i * .08 + .3], dyn: [Q.tap[0] - .05, Q.grayEnd + .4], draw: (k, t) => cellDraw(k, i, t, 'b12') });
}
part({
  id: 'pulse', bbox: bb(540, 470, 730, 1040), t: [Q.tap[0] - .2, Q.tap[0]], out: [Q.tap[1] + .15, Q.tap[1] + .45], dyn: [Q.tap[0] - .05, Q.tap[1] + .2],
  draw(k, t) {
    const i = Math.min(4, Math.max(0, Math.floor((t - Q.tap[0]) / .25))), within = (t - Q.tap[0]) / .25 - i;
    const nudge = within > .35 && within < .75 ? 8 : 0;
    pulseHand(k, 612 + nudge, CELLC(i), 1);
  },
});
part({
  id: 'miss', bbox: bb(536, 690, 735, 830), t: [Q.miss[0] - .05, Q.miss[0]], dyn: [Q.miss[0] - .05, Q.grayEnd + .6],
  draw(k, t) {
    const y = CELLC(2), n = Q.miss.filter(tm => t >= tm + .3).length;
    tally(k, 618, y, n, 1);
    Q.miss.forEach(tm => {
      const u = rev(t, [tm, tm + .28]); if (u <= 0 || t >= tm + .5) return;
      const x = lerp(550, 700, Math.min(1, u)); letterBlk(k, x, y, 0, .6);
      if (u >= 1) { k.stroke([[x - 14, y - 10], [x + 14, y + 10]], LT + 2); k.stroke([[x + 14, y - 10], [x - 14, y + 10]], LT + 2); }
    });
  },
});
