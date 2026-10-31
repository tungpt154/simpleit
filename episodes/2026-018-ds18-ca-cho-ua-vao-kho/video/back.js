// The back of the sheet (B7-B12) of ds18 "Bảng vừa xoá, cả chợ ùa vào kho": plain paper, black line and teal, ONE red accent at a time:
//   B7 the red frame of the empty Cache box · B8 the red frame of the Cache when the item has expired, then the red frame of the Database · B9 the red single arrow (the one request that goes)
//   B10 the red refresh arrow · B11 the red random extensions of the expiry times · B12 the red single arrow after the funnel.
// Parts: { id, bbox, t:[a,b] print-in, out:[a,b] wash-out, dyn:[a,b] (rebuilt every 8 fps inside this window), draw(k, t, P) }.
// Text lives in main.js (backTags): the labels and chips.   No digits on the diagrams: every "number" is a picture (tally strokes, a row of identical bubbles). No units, no product names.
// What is drawn is exactly what the script says: a Cache that holds a copy and then expires (the item goes), many requests that all miss and all go to the Database (the source),
// the Database slows down (red) and still more requests pile on; request coalescing = many requests -> ONE goes, the others wait for its result; refresh-ahead = the refresh mark lies
// BEFORE the expiry mark on a time bar; jitter = a random extra time added to each expiry, so the expiries are scattered; the requests do not see each other: a funnel has to be built in.
import { lerp, clamp } from '/core/lib.js';
import { LW, LT, ell, q } from './kit.js';
import { Q } from './story.js';
import { thickPoly } from './props4.js';
import { dots3 } from './props.js';
import { bongThoai18, hopSoDo18, lan18, copyArrow18, phau18, tally18, frame18 } from './props18.js';

const rev = (t, [a, b]) => clamp((t - a) / (b - a));
const bb = (x0, y0, x1, y1, m = 18) => [Math.floor(x0 - m), Math.floor(y0 - m), Math.ceil(x1 + m), Math.ceil(y1 + m)];
export const PARTS = [];
const part = p => PARTS.push(p);
const IN = (t, d = .25) => [t, t + d];

// geometry of the diagrams (shared with main.js, which sets the labels and chips)
export const GB = {
  CACHE: { x0: 90, y0: 650, x1: 470, y1: 810 }, DB: { x0: 90, y0: 1060, x1: 470, y1: 1290 }, DB12: { x0: 90, y0: 1124, x1: 470, y1: 1290 },
  REQ_X: [130, 205, 280, 355, 430], REQ_Y: 520, REQ12_Y: 690, ROW11: { ys: [580, 680, 780, 880, 980], x0: 110, base: 700, add: [20, 110, 60, 150, 90] },
  BAR: { y: 930, x0: 110, x1: 850, mark: 540, end: 830 },
};
const { CACHE, DB, DB12, REQ_X, REQ_Y, REQ12_Y, ROW11, BAR } = GB;
const rq = (k, X, y) => bongThoai18(k, X, y, 62, 40, X, y + 36, { pic: true });
const OUT_B = Q.arrOut8, OUT_C = Q.arrOut9;

// ───────────── B7-B9: the Cache box (empty, red when named), the Database box, the row of requests ─────────────
part({
  id: 'cache', bbox: bb(CACHE.x0, CACHE.y0, CACHE.x1, CACHE.y1, 24), t: IN(Q.boxCache, .3), out: Q.clear10, dyn: [Q.boxCache, Q.c8red[1] + .1],
  draw(k, t) {
    const red = (t >= Q.c7red[0] && t < Q.c7red[1]) || (t >= Q.c8red[0] && t < Q.c8red[1]);
    const row = t >= Q.c8row && t < Q.c8faint ? 'tally' : t >= Q.c8faint && t < Q.c8gone ? 'faint' : 'dashed';
    hopSoDo18(k, CACHE.x0, CACHE.y0, CACHE.x1, CACHE.y1, { kind: 'cache', state: red ? 'red' : 'normal', row, n: 4 });
  },
});
part({
  id: 'db', bbox: bb(DB.x0, DB.y0, DB.x1, DB.y1, 24), t: IN(Q.boxDb, .3), out: Q.clear10, dyn: [Q.db8red[0] - .02, Q.db8red[1] + .1],
  draw(k, t) { hopSoDo18(k, DB.x0, DB.y0, DB.x1, DB.y1, { kind: 'db', state: t >= Q.db8red[0] && t < Q.db8red[1] ? 'red' : 'normal', row: 'tally', n: 4 }); },
});
REQ_X.forEach((X, i) => part({ id: 'rq' + i, bbox: bb(X - 36, REQ_Y - 24, X + 36, REQ_Y + 44, 10), t: IN(Q.reqIn + i * .08, .2), out: Q.clear10, draw(k) { rq(k, X, REQ_Y); } }));

// B7: all the requests miss and rush into the Database
REQ_X.forEach((X, i) => {
  part({ id: 'a7' + i, bbox: bb(X - 20, 560, X + 20, 650, 14), t: IN(Q.arrA7[i], .2), out: OUT_B, draw(k) { lan18(k, [[X, 566], [X, 644]], { w: 7 }); } });
  part({ id: 'b7' + i, bbox: bb(X - 20, 810, X + 20, 1060, 14), t: IN(Q.arrB7[i], .25), out: OUT_B, draw(k) { lan18(k, [[X, 816], [X, 1054]], { w: 7 }); } });
});
// B8: the item has expired, then many requests, all missing, all asking the Database; then still more pile on
REQ_X.forEach((X, i) => {
  part({ id: 'a8' + i, bbox: bb(X - 20, 560, X + 20, 650, 14), t: IN(Q.arrA8[i], .2), out: OUT_C, draw(k) { lan18(k, [[X, 566], [X, 644]], { w: 7 }); } });
  part({ id: 'b8' + i, bbox: bb(X - 20, 810, X + 20, 1060, 14), t: IN(Q.arrB8[i], .25), out: OUT_C, draw(k) { lan18(k, [[X, 816], [X, 1054]], { w: 7 }); } });
  const x2 = X - 37;
  part({ id: 'rq2' + i, bbox: bb(x2 - 36, 440, x2 + 36, 510, 10), t: IN(Q.more8[i], .2), out: OUT_C, draw(k) { bongThoai18(k, x2, 462, 62, 40, x2, 507, { pic: true }); } });
  part({ id: 'a82' + i, bbox: bb(x2 - 20, 500, x2 + 20, 650, 14), t: IN(Q.more8[i] + .08, .2), out: OUT_C, draw(k) { lan18(k, [[x2, 508], [x2, 644]], { w: 7 }); } });
  part({ id: 'b82' + i, bbox: bb(x2 - 20, 810, x2 + 20, 1060, 14), t: IN(Q.more8[i] + .14, .25), out: OUT_C, draw(k) { lan18(k, [[x2, 816], [x2, 1054]], { w: 7 }); } });
});

// B9: request coalescing: many requests, ONE goes (red), the others wait
REQ_X.forEach((X, i) => part({ id: 'a9' + i, bbox: bb(X - 20, 560, X + 20, 650, 14), t: IN(Q.arrA9[i], .2), out: Q.clear10, draw(k) { lan18(k, [[X, 566], [X, 644]], { w: 7 }); } }));
part({ id: 'phau9', bbox: bb(100, 806, 460, 950, 20), t: IN(Q.funnel9, .3), out: Q.clear10, draw(k) { phau18(k, 280, 812, 340, 940, 56); } });
part({ id: 'one9', bbox: bb(250, 930, 310, 1064, 16), t: IN(Q.one9, .3), out: Q.clear10, draw(k) { lan18(k, [[280, 944], [280, 1054]], { w: 12, red: true }); } });
part({ id: 'wait9', bbox: bb(100, 462, 460, 500, 12), t: IN(Q.wait9, .3), out: Q.clear10, draw(k) { [1, 2, 3, 4].forEach(i => dots3(k, REQ_X[i], REQ_Y - 40, 16, 3, 4.5)); } });
part({ id: 'reply9', bbox: bb(390, 810, 430, 1060, 16), t: IN(Q.reply9, .35), out: Q.clear10, draw(k) { copyArrow18(k, 410, 1050, 410, 826); } });

// ───────────── B10: refresh-ahead. A time bar; the "refresh" mark lies before the "expiry" mark; a red arrow refreshes the Cache ─────────────
part({
  id: 'cache10', bbox: bb(CACHE.x0, CACHE.y0, CACHE.x1, CACHE.y1, 24), t: IN(Q.cache10, .3), out: Q.out11,
  draw(k) { hopSoDo18(k, CACHE.x0, CACHE.y0, CACHE.x1, CACHE.y1, { kind: 'cache', row: 'tally', n: 4 }); },
});
part({
  id: 'bar10', bbox: bb(BAR.x0 - 10, BAR.y - 20, BAR.x1 + 10, BAR.y + 20, 16), t: IN(Q.bar10[0] - .1, .1), out: Q.out11, dyn: [Q.bar10[0], Q.bar10[1] + .05],
  draw(k, t) {
    const u = rev(t, Q.bar10), xe = lerp(BAR.x0, BAR.mark, u);
    k.rect(BAR.x0, BAR.y - 12, BAR.x1, BAR.y + 12, null, { w: LW - 1 });
    if (u > 0) k.rect(BAR.x0 + 3, BAR.y - 9, xe, BAR.y + 9, 'G', { w: LT - 1.5 });
  },
});
part({ id: 'mark10', bbox: bb(BAR.mark - 20, BAR.y - 50, BAR.mark + 20, BAR.y + 50, 12), t: IN(Q.mark10, .2), out: Q.out11, draw(k) { k.stroke([[BAR.mark, BAR.y - 44], [BAR.mark, BAR.y + 44]], LT + 5, { taper: [.1, .1] }); } });
part({ id: 'end10', bbox: bb(BAR.end - 20, BAR.y - 50, BAR.end + 20, BAR.y + 50, 12), t: IN(Q.tick10, .2), out: Q.out11, draw(k) { k.stroke([[BAR.end, BAR.y - 44], [BAR.end, BAR.y + 44]], LT + 5, { taper: [.1, .1] }); } });
part({ id: 'ref10', bbox: bb(470, 700, 620, 900, 16), t: IN(Q.refresh10 + .1, .35), out: Q.out11, draw(k) { lan18(k, [[BAR.mark, BAR.y - 52], [BAR.mark, 730], [484, 730]], { w: 10, red: true }); } });

// ───────────── B11: TTL + a random extra time. Five keys expire at the same moment; each gets a different random addition (red) ─────────────
ROW11.ys.forEach((y, i) => part({
  id: 'k11' + i, bbox: bb(100, y - 40, 880, y + 40, 12), t: IN(Q.row11[i], .25), out: Q.out12, dyn: [Q.rand11[i] - .02, Q.rand11[i] + .3],
  draw(k, t) {
    frame18(k, ROW11.x0, y - 32, ROW11.x0 + 80, y + 32, LW - 2); tally18(k, ROW11.x0 + 20, y, 3, .55);
    k.stroke([[ROW11.x0 + 100, y], [ROW11.base, y]], 8, { taper: [0, 0] });
    const r = rev(t, [Q.rand11[i], Q.rand11[i] + .25]), x1 = ROW11.base + ROW11.add[i] * r;
    if (r > 0) { thickPoly(k, [[ROW11.base, y], [x1, y]], 9, 'R'); k.stroke([[x1, y - 26], [x1, y + 26]], LT + 5, { taper: [.1, .1] }); }
    else k.stroke([[ROW11.base, y - 26], [ROW11.base, y + 26]], LT + 5, { taper: [.1, .1] });
  },
}));

// ───────────── B12: the requests do not see each other: identical arrows; a funnel has to be built in ─────────────
REQ_X.forEach((X, i) => {
  part({ id: 'rq12' + i, bbox: bb(X - 36, REQ12_Y - 24, X + 36, REQ12_Y + 44, 10), t: IN(Q.req12 + i * .06, .2), draw(k) { rq(k, X, REQ12_Y); } });
  part({ id: 'a12' + i, bbox: bb(X - 20, 730, X + 20, 940, 14), t: IN(Q.arr12, .25), draw(k) { lan18(k, [[X, 734], [X, 930]], { w: 7 }); } });
});
part({ id: 'db12', bbox: bb(DB12.x0, DB12.y0, DB12.x1, DB12.y1, 24), t: IN(Q.dbIn12, .3), draw(k) { hopSoDo18(k, DB12.x0, DB12.y0, DB12.x1, DB12.y1, { kind: 'db', row: 'tally', n: 4 }); } });
part({ id: 'phau12', bbox: bb(100, 930, 460, 1040, 20), t: IN(Q.funnel12, .3), draw(k) { phau18(k, 280, 936, 340, 1030, 56); } });
part({ id: 'one12', bbox: bb(250, 1020, 310, 1126, 16), t: IN(Q.one12, .3), draw(k) { lan18(k, [[280, 1034], [280, 1118]], { w: 12, red: true }); } });
