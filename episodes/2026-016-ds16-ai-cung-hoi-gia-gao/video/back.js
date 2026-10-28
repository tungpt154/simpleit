// The back of the sheet (B7-B12) of ds16 "Ai cũng hỏi giá gạo": plain paper, black line and teal, ONE red accent at a time:
//   B7 the red frame of the Cache box · B8 the short red lane App-Cache · B9 the red reply arrow, then the red "write" arrow · B10 the red brush on the "ghi" pan, then the red miss row
//   B11 the red ≠ · B12 the red ring round the 5th (pale) line.
// Parts: { id, bbox, t:[a,b] print-in, out:[a,b] wash-out, dyn:[a,b] (rebuilt every 8 fps inside this window), draw(k, t, P) }.
// Text lives in main.js (backTags): the labels and chips.   No digits on the diagrams: every "number" is a picture (tally strokes). No units, no product names, no pattern names.
// What is drawn is exactly what the script says (storyboard "Ghi chú cho motion-producer"): App asks the Cache FIRST, then the Database; a hit is found in the Cache;
// a miss is a line that is not there yet (the line that is there stays); the App fetches from the Database and writes into the Cache; the Cache is a copy (it can be stale) and has limited room.
import { lerp, clamp, ss, TAU } from '/core/lib.js';
import { LW, LT, ell, q } from './kit.js';
import { Q } from './story.js';
import { thickPoly } from './props4.js';
import { checkMark, qMark, tally, dots3 } from './props.js';
import { dashedGhostArrow, dashedInk } from './props9.js';
import { redRing13, baoGao13, doiChieu13 } from './props13.js';
import { hopSoDo16, hopRowPos, lan16, canDocGhi16, vongMiss16, slotBang16, slotDb16, bangGia16, tallyFaint16, tallyW, frame16, copyArrow16 } from './props16.js';

const rev = (t, [a, b]) => clamp((t - a) / (b - a));
const bb = (x0, y0, x1, y1, m = 18) => [Math.floor(x0 - m), Math.floor(y0 - m), Math.ceil(x1 + m), Math.ceil(y1 + m)];
export const PARTS = [];
const part = p => PARTS.push(p);
const IN = (t, d = .25) => [t, t + d];
const cnt = (t, arr) => arr.filter(w => t >= w).length;

// geometry of the diagrams (shared with main.js, which sets the labels and chips)
export const GB = {
  APP: { x0: 190, y0: 470, x1: 560, y1: 640 }, CACHE: { x0: 190, y0: 740, x1: 560, y1: 910 }, DB: { x0: 190, y0: 1110, x1: 560, y1: 1290 },
  DOWN: [[300, 642], [300, 738]], UP: [[420, 738], [420, 642]],                                  // the short lane App <-> Cache
  LOOP_DOWN: [[190, 600], [140, 600], [140, 1180], [190, 1180]], LOOP_UP: [[190, 1230], [95, 1230], [95, 560], [190, 560]],   // the long lane App <-> Database
  C11: { x0: 90, y0: 620, x1: 410, y1: 900 }, D11: { x0: 570, y0: 620, x1: 890, y1: 900 },
  SC12: { x0: 100, y0: 760, x1: 400, y1: 1060 }, SD12: { x0: 460, y0: 700, x1: 860, y1: 1140 },
  CAN: { cx: 500, by: 970 }, ROW10: { y: 1140, xs: [30, 165, 300, 435, 570, 705, 840], hit: 3, dots: 975 },
};
const { APP, CACHE, DB, DOWN, UP, LOOP_DOWN, LOOP_UP, C11, D11, SC12, SD12, CAN, ROW10 } = GB;

// ───────────── B7: the three boxes, the two lanes; the Cache box turns red when the word "cache" is said ─────────────
part({
  id: 'app', bbox: bb(APP.x0, APP.y0, APP.x1, APP.y1, 22), t: IN(Q.appBox[0], .3), out: Q.out9, dyn: [Q.loopUp9[1], Q.loopUp9[1] + .05],
  draw(k, t) { hopSoDo16(k, APP.x0, APP.y0, APP.x1, APP.y1, { kind: 'app', rows: t >= Q.loopUp9[1] ? [{ n: 3 }] : [] }); },
});
part({
  id: 'cache', bbox: bb(CACHE.x0, CACHE.y0, CACHE.x1, CACHE.y1, 24), t: IN(Q.cacheBox[0], .3), out: Q.out9, dyn: [Q.red7[0], Q.nep9[1] + .1],
  draw(k, t) {
    const state = t >= Q.red7[0] && t < 39.06 ? 'red' : 'normal';
    const rows = t < Q.copy8[0] ? [] : t < Q.rows9[0] ? [{ n: 4 }] : t < Q.nep9[0] ? [{ n: 4 }, { dashed: true }] : [{ n: 4 }, { n: 3 }];
    hopSoDo16(k, CACHE.x0, CACHE.y0, CACHE.x1, CACHE.y1, { kind: 'cache', state, rows });
  },
});
part({
  id: 'db', bbox: bb(DB.x0, DB.y0, DB.x1, DB.y1, 24), t: IN(Q.dbBox[0], .3), out: Q.out9, dyn: [Q.rows9[0], Q.rows9[0] + .05],
  draw(k, t) { hopSoDo16(k, DB.x0, DB.y0, DB.x1, DB.y1, { kind: 'db', rows: t >= Q.rows9[0] ? [{ n: 4 }, { n: 3 }] : [{ n: 4 }] }); },
});
part({ id: 'midN', bbox: bb(280, 636, 440, 744, 30), t: IN(Q.laneMid[0], .25), out: [Q.midRed8[0], Q.midRed8[0] + .05], draw(k) { lan16(k, DOWN, { w: 7 }); lan16(k, UP, { w: 7 }); } });
part({
  id: 'loop', bbox: bb(80, 540, 200, 1250, 24), t: IN(Q.laneLoop[0], .35), out: Q.out9, dyn: [Q.thin8[0] - .02, Q.thin8[2] + .1],
  draw(k, t) { const th = cnt(t, Q.thin8); lan16(k, LOOP_DOWN, { w: 8, thin: th }); lan16(k, LOOP_UP, { w: 8, thin: th }); },
});

// ───────────── B8: the Cache copies the Database lines (dashed), the short lane turns red and pulses ─────────────
part({ id: 'copy8', bbox: bb(300, 790, 520, 1110, 14), t: [Q.copyArr8[0], Q.copyArr8[0] + .05], out: [Q.rows9[0] - .1, Q.rows9[0]], draw(k) { copyArrow16(k, 420, 1100, 420, 925); } });
part({
  id: 'midR', bbox: bb(280, 636, 440, 744, 30), t: IN(Q.midRed8[0], .3), out: [Q.rows9[0] - .1, Q.rows9[0]], dyn: [Q.midRed8[0], Q.pulse8[3] + .3],
  draw(k, t) { const w = cnt(t, Q.pulse8) % 2 === 1 ? 13 : 9; lan16(k, DOWN, { w, red: true }); lan16(k, UP, { w, red: true }); },
});

// ───────────── B9: hit (found in the Cache) and miss (not there yet: the App fetches from the Database and writes it into the Cache) ─────────────
part({ id: 'ask9a', bbox: bb(280, 636, 330, 744, 24), t: IN(Q.ask9a[0], .25), out: Q.clear9, draw(k) { lan16(k, DOWN, { w: 10 }); } });
part({ id: 'reply9', bbox: bb(400, 636, 440, 744, 24), t: IN(Q.reply9[0], .25), out: Q.clear9, draw(k) { lan16(k, UP, { w: 10, red: true }); } });
part({ id: 'hit9', bbox: bb(556, 755, 612, 815, 14), t: IN(Q.hit9[0], .2), out: Q.clear9, draw(k) { checkMark(k, 584, 785, 24); } });
part({ id: 'ask9b', bbox: bb(280, 636, 330, 744, 24), t: IN(Q.ask9b[0], .25), out: [Q.write9[0], Q.write9[0] + .05], draw(k) { lan16(k, DOWN, { w: 10 }); } });
part({ id: 'qm9', bbox: bb(465, 830, 535, 900, 12), t: IN(Q.qm9[0], .2), out: [Q.nep9[0], Q.nep9[0] + .05], draw(k) { qMark(k, 500, 856, 1); } });
part({ id: 'loopD9', bbox: bb(80, 540, 200, 1250, 24), t: IN(Q.loopDown9[0], .25), out: Q.out9, draw(k) { lan16(k, LOOP_DOWN, { w: 12 }); } });
part({ id: 'loopU9', bbox: bb(80, 540, 200, 1250, 24), t: IN(Q.loopUp9[0], .25), out: Q.out9, draw(k) { lan16(k, LOOP_UP, { w: 12 }); } });
part({ id: 'write9', bbox: bb(280, 636, 330, 744, 24), t: IN(Q.write9[0], .25), out: Q.out9, draw(k) { lan16(k, DOWN, { w: 13, red: true }); } });

// ───────────── B10: the level scale tilts to "đọc", the pen on "ghi" (red), the rows of misses ─────────────
part({
  id: 'can10', bbox: bb(40, 440, 960, 990, 14), t: Q.can10, out: Q.out10, dyn: [Q.can10[0], Q.penOff + .2],
  draw(k, t) { canDocGhi16(k, CAN.cx, CAN.by, [0, .05, .11, .16][cnt(t, Q.tilt10)], { redPen: t >= Q.pen10[0] && t < Q.penOff }); },
});
part({
  id: 'bd10', bbox: bb(340, 790, 480, 910, 14), t: Q.bd10, out: Q.out10,
  draw(k) { bangGia16(k, 346, 800, 474, 900, { rows: [{ cy: 850, n: 4, tx: 382, s: .9 }] }); },
});
part({
  id: 'row10', bbox: [0, 1030, 1080, 1260], t: [Q.miss10[0], Q.miss10[0] + .05], out: Q.out10, dyn: [Q.miss10[0], Q.pulse10[2] + .3],
  draw(k, t) {
    const n = Math.min(ROW10.xs.length + 1, Math.floor((t - Q.miss10[0]) / .16) + 1), dy = t >= Q.pulse10[0] && Math.floor((t - Q.pulse10[0]) * 8) % 2 ? -7 : 0;
    ROW10.xs.forEach((x, i) => { if (i < n) vongMiss16(k, x, ROW10.y + dy, .8, i === ROW10.hit ? 'hit' : 'miss'); });
    if (n > ROW10.xs.length) dots3(k, ROW10.dots, ROW10.y + 40 + dy, 24, 3, 6);
  },
});

// ───────────── B11: two boxes, one row each: the Cache keeps 4 strokes, the Database row changes 4 -> 7 ─────────────
const rowXY = (b) => ({ tx: b.x0 + 150, cy: b.y0 + 186, bag: b.x0 + 76 });
function box11(k, b, n, strike, faint) {
  frame16(k, b.x0, b.y0, b.x1, b.y1);
  const { tx, cy, bag } = rowXY(b);
  baoGao13(k, bag, cy + 44, 1.1);
  if (n > 0) (faint ? tallyFaint16 : tally)(k, tx, cy, n, 1.5);
  if (strike) k.stroke([[tx - 10, cy + 34], [tx + tallyW(4, 1.5) + 12, cy - 34]], LT + 6, { taper: [.1, .1] });
}
part({ id: 'c11', bbox: bb(C11.x0, C11.y0, C11.x1, C11.y1, 20), t: IN(Q.boxes11[0], .3), out: Q.out11, dyn: [Q.faint11, Q.faint11 + .05], draw(k, t) { box11(k, C11, 4, false, t >= Q.faint11); } });
part({
  id: 'd11', bbox: bb(D11.x0, D11.y0, D11.x1, D11.y1, 20), t: IN(Q.boxes11[0] + .05, .3), out: Q.out11, dyn: [Q.strike11[0], Q.write11[2] + .1],
  draw(k, t) { const st = t < Q.strike11[0] ? 0 : t < Q.write11[0] ? 1 : t < Q.write11[1] ? 2 : t < Q.write11[2] ? 3 : 4; box11(k, D11, [4, 4, 2, 5, 7][st], st === 1, false); },
});
part({ id: 'dash11', bbox: bb(410, 700, 570, 780, 12), t: [Q.dash11[0], Q.dash11[0] + .05], out: Q.out11, draw(k) { copyArrow16(k, 560, 740, 420, 740); } });
part({
  id: 'neq11', bbox: bb(430, 770, 550, 880, 14), t: IN(Q.neq11[0], .3), out: Q.out11,
  draw(k) { thickPoly(k, [[436, 800], [544, 800]], 12, 'R'); thickPoly(k, [[436, 842], [544, 842]], 12, 'R'); thickPoly(k, [[522, 770], [458, 872]], 12, 'R'); },
});

// ───────────── B12: the Cache has limited room (5 lines, the 5th pale); the Database is a bit bigger; the pale line is ringed in red, then wiped ─────────────
part({
  id: 'slot12', bbox: bb(SC12.x0, SC12.y0, SC12.x1, SC12.y1, 20), t: IN(Q.slot12[0] - .1, .1), dyn: [Q.slot12[0], Q.erase12[2] + .1],
  draw(k, t) { slotBang16(k, SC12.x0, SC12.y0, SC12.x1, SC12.y1, { n: cnt(t, Q.slot12), fade: true, erase: [0, .4, .5, .8][cnt(t, Q.erase12)] }); },
});
part({ id: 'db12', bbox: bb(SD12.x0, SD12.y0, SD12.x1, SD12.y1, 20), t: IN(Q.db12[0], .3), draw(k) { slotDb16(k, SD12.x0, SD12.y0, SD12.x1, SD12.y1); } });
part({
  id: 'ring12', bbox: bb(70, 960, 430, 1100, 14), t: [Q.ring12[0], Q.ring12[0] + .05], out: [Q.ringOff, Q.ringOff + .15], dyn: [Q.ring12[0], Q.ringOff],
  draw(k, t) { redRing13(k, 250, 1027, 156, 38, rev(t, [Q.ring12[0], Q.ring12[0] + .3]), 8); },
});
