// The back of the sheet (B7-B11) of ds24 "Một phường giữ hết người khuân vác": plain paper, black line and teal, ONE red accent at a time:
//   B7 the red bulkheads of the boat · B8 the red cross on the arrow to "the other service" · B9 the red frame of pool A · B10 the red cross on the dashed arrow from pool B to pool A ·
//   B11 the red ring round the tallest stack of coins.
// Parts: { id, bbox, t:[a,b] print-in, out:[a,b] wash-out, dyn:[a,b] (rebuilt every 8 fps inside this window), draw(k, t, P) }.
// Text lives in main.js (backTags): the plaques, labels and chips.   No digits on the diagrams. No units, no product names.
// What is drawn is exactly what the script says: a bulkhead = a partition between compartments, so one flooded compartment does not sink the boat; a caller that waits on a slow service keeps
// its connections (cells of a connection pool) and the pool runs dry, so another service cannot be called either; a bulkhead gives each service a pool of its own (A, B, C), so only
// the pool of the failing service runs dry; the price: resources are used less efficiently and there is more to manage, and a bulkhead goes with a circuit breaker;
// bulkheads come in sizes: thread pool, process, container, VM - the sturdier the isolation, the more it costs.
import { clamp } from '/core/lib.js';
import { LW, LT, ell, q } from './kit.js';
import { thickPoly } from './props4.js';
import { dashedGhostArrow } from './props9.js';
import { arrow10 } from './props10.js';
import { bigXR13, redRing13 } from './props13.js';
import { checkMark } from './props.js';
import { khoLuong13 } from './props13.js';
import { forgeSmall } from './props5.js';
import { Q } from './story.js';
import { loThan24, frame24, sack24, cell24, svc24, cauDao24, coin24, wall24, waves24, hullShell24, bulk24, floodComp24, hull24 } from './props24.js';

const rev = (t, [a, b]) => clamp((t - a) / (b - a));
const bb = (x0, y0, x1, y1, m = 18) => [Math.floor(x0 - m), Math.floor(y0 - m), Math.ceil(x1 + m), Math.ceil(y1 + m)];
export const PARTS = [];
const part = p => PARTS.push(p);
const IN = (t, d = .25) => [t, t + d];
const OUT = (t, d = .26) => [t, t + d];
const cnt = (t, arr) => arr.filter(w => t >= w).length;

// geometry shared with main.js
export const HULL7 = { x0: 110, x1: 890, y0: 660, y1: 1160, parts: [305, 500, 695] };
export const CALLER = { x0: 110, y0: 500, x1: 890, y1: 860 };
export const POOL8 = { x0: 150, y0: 570, x1: 850, y1: 800, cy: 722, label: 612 };
export const CELL8_X = i => 205 + i * 84;
export const SVC_OTHER = { x0: 110, y0: 950, x1: 340, y1: 1090 };
export const SVC_SLOW = { x0: 400, y0: 950, x1: 890, y1: 1090 };
export const POOL9 = i => ({ x0: 130 + i * 258, x1: 130 + i * 258 + 224, y0: 570, y1: 810, cy: 735, label: 610, cx: 130 + i * 258 + 112 });
export const ROW11 = i => 650 + 165 * i;
export const WALL11_X = 490, WALL11_TH = [22, 44, 68, 96], COIN11_X = 740;
export const GB = { HULL7, CALLER, POOL8, SVC_OTHER, SVC_SLOW, POOL9, ROW11, WALL11_X, COIN11_X };

// ───────────── B7: the boat in section; the partitions are printed one by one, one compartment is flooded, the partitions turn red at the word "bulkhead" ─────────────
const H7 = HULL7, comp7 = i => { const xs = [H7.x0 + 70, ...H7.parts, H7.x1 - 70]; return [xs[i], xs[i + 1]]; };
part({ id: 'hull7', bbox: bb(H7.x0 - 20, H7.y0 - 60, H7.x1 + 20, H7.y1 + 90, 20), t: IN(Q.hull7[0], .3), out: OUT(Q.out8), draw(k) { waves24(k, 70, 880, H7.y1 - 70, 0, 3); hullShell24(k, H7.x0, H7.y0, H7.x1, H7.y1); } });
[0, 1, 2].forEach(i => part({ id: 'bulk7_' + i, bbox: bb(H7.parts[i] - 12, H7.y0, H7.parts[i] + 12, H7.y1, 6), t: IN(Q.part7[i], .22), out: OUT(Q.red7[0] - .02, .1), draw(k) { bulk24(k, H7.parts[i], H7.y0, H7.y1, 16); } }));
[0, 2, 3].forEach(c => part({
  id: 'cargo7_' + c, bbox: bb(comp7(c)[0], H7.y1 - 130, comp7(c)[1], H7.y1, 6), t: IN(Q.cargo7[c], .22), out: OUT(Q.out8),
  draw(k) { const [a, b] = comp7(c), cx = (a + b) / 2; sack24(k, cx - 34, H7.y1 - 14, .7); sack24(k, cx + 38, H7.y1 - 14, .7); },
}));
part({
  id: 'water7', bbox: bb(comp7(1)[0], H7.y0, comp7(1)[1], H7.y1, 4), t: [Q.water7[0], Q.water7[0] + .05], out: OUT(Q.out8), dyn: [Q.water7[0], Q.water7[1] + .05],
  draw(k, t, P) { const [a, b] = comp7(1); floodComp24(k, a + 8, b - 8, H7.y0, H7.y1, clamp((t - Q.water7[0]) / (Q.water7[1] - Q.water7[0])), P); },
});
part({
  id: 'red7', bbox: bb(H7.parts[0] - 14, H7.y0 - 4, H7.parts[2] + 14, H7.y1, 6), t: IN(Q.red7[0], .3), out: OUT(Q.out8),
  draw(k) { H7.parts.forEach(x => thickPoly(k, [[x, H7.y0 - 2], [x, H7.y1 - 6]], 16, 'R')); },
});

// ───────────── B8: a caller (bên gọi) holds a pool of connections; they are drawn one by one to the slow service; the pool runs dry; the other service cannot be called ─────────────
const C8 = CALLER, P8 = POOL8;
part({ id: 'caller8', bbox: bb(C8.x0, C8.y0, C8.x1, C8.y1, 24), t: IN(Q.caller8[0], .3), out: OUT(Q.out9), draw(k) { frame24(k, C8.x0, C8.y0, C8.x1, C8.y1, LW + 1); } });
part({ id: 'pool8', bbox: bb(P8.x0, P8.y0, P8.x1, P8.y1, 20), t: IN(Q.pool8[0], .3), out: OUT(Q.out9), draw(k) { k.rect(P8.x0, P8.y0, P8.x1, P8.y1, null, { w: LW - 1 }); k.stroke([[P8.x0, P8.y1], [P8.x0, P8.y0]], LW - 1.5, { taper: [0, 0] }); } });
part({ id: 'svcSlow8', bbox: bb(SVC_SLOW.x0, SVC_SLOW.y0, SVC_SLOW.x1, SVC_SLOW.y1, 20), t: IN(Q.svcSlow8[0], .3), out: OUT(Q.out9), dyn: [Q.pull8[0], Q.pull8[7] + .4],
  draw(k, t) {
    const n = cnt(t, Q.pull8);
    svc24(k, SVC_SLOW.x0, SVC_SLOW.y0, SVC_SLOW.x1, SVC_SLOW.y1, { slow: true, sand: n >= 6 ? 0 : n >= 3 ? 1 : 2 });
    for (let i = 0; i < n; i++) cell24(k, 520 + i * 38, 1020, 16, 'busy');
  } });
part({ id: 'arrSlow8', bbox: bb(600, 800, 680, 950, 14), t: IN(Q.arrSlow8[0], .25), out: OUT(Q.out9), draw(k) { arrow10(k, 640, 810, 640, 944, 12); } });
[0, 1, 2, 3, 4, 5, 6, 7].forEach(i => part({
  id: 'cell8_' + i, bbox: bb(CELL8_X(i) - 40, P8.cy - 40, CELL8_X(i) + 40, P8.cy + 40, 6), t: IN(Q.cell8[i], .2), out: OUT(Q.out9), dyn: [Q.pull8[i], Q.pull8[i] + .05],
  draw(k, t) { cell24(k, CELL8_X(i), P8.cy, 34, t >= Q.pull8[i] ? 'ghost' : 'free'); },
}));
part({ id: 'svcOther8', bbox: bb(SVC_OTHER.x0, SVC_OTHER.y0, SVC_OTHER.x1, SVC_OTHER.y1, 20), t: IN(Q.svcOther8[0], .3), out: OUT(Q.out9), draw(k) { svc24(k, SVC_OTHER.x0, SVC_OTHER.y0, SVC_OTHER.x1, SVC_OTHER.y1); } });
part({ id: 'arrOther8', bbox: bb(185, 800, 265, 950, 14), t: IN(Q.arrOther8[0], .25), out: OUT(Q.out9), draw(k) { arrow10(k, 225, 810, 225, 944, 12); } });
part({ id: 'xOther8', bbox: bb(175, 850, 275, 940, 10), t: IN(Q.xOther8[0], .25), out: OUT(Q.out9), draw(k) { bigXR13(k, 188, 868, 262, 936, 12); } });

// ───────────── B9: three pools of their own (A, B, C), each with its service; service A is slow and only pool A runs dry (red frame) ─────────────
const PX = i => POOL9(i);
[0, 1, 2].forEach(i => {
  const p = PX(i);
  part({ id: 'team9_' + i, bbox: bb(p.x0, 1130, p.x1, 1290, 10), t: IN(Q.svc9[i] + .2, .3), out: OUT(Q.tradePlaque[0] - .06), draw(k) { if (i === 0) loThan24(k, p.cx, 1262, .42, { glow: false, smoke: 1 }); else if (i === 1) khoLuong13(k, p.cx, 1262, .34); else forgeSmall(k, p.cx, 1262, .62, 0, { fire: false, ink: true, smoke: false }); } });
  part({
    id: 'pool9_' + i, bbox: bb(p.x0, p.y0, p.x1, p.y1, 20), t: IN(Q.pool9[i], .3), out: OUT(Q.out11), dyn: i === 0 ? [Q.pullA9[0], Q.pullA9[2] + .05] : null,
    draw(k, t) {
      k.rect(p.x0, p.y0, p.x1, p.y1, null, { w: LW - 1 }); k.stroke([[p.x0, p.y1], [p.x0, p.y0]], LW - 1.5, { taper: [0, 0] });
      const n = i === 0 ? cnt(t, Q.pullA9) : 0;
      [-1, 0, 1].forEach((d, j) => cell24(k, p.cx + d * 68, p.cy, 28, j < n ? 'busy' : 'free'));
    },
  });
  part({ id: 'arr9_' + i, bbox: bb(p.cx - 30, 800, p.cx + 30, 950, 14), t: IN(Q.svc9[i] + .12, .25), out: OUT(Q.out11), draw(k) { arrow10(k, p.cx, 818, p.cx, 944, 11); } });
  part({
    id: 'svc9_' + i, bbox: bb(p.x0, SVC_OTHER.y0, p.x1, SVC_OTHER.y1, 20), t: IN(Q.svc9[i], .3), out: OUT(Q.out11), dyn: i === 0 ? [Q.slowA9, Q.slowA9 + .05] : null,
    draw(k, t) { svc24(k, p.x0, SVC_OTHER.y0, p.x1, SVC_OTHER.y1, { slow: i === 0 && t >= Q.slowA9, sand: 2 }); },
  });
});
part({ id: 'redA9', bbox: bb(PX(0).x0 - 8, PX(0).y0 - 8, PX(0).x1 + 8, PX(0).y1 + 8, 12), t: IN(Q.redA9[0], .3), out: OUT(Q.redOut9), draw(k) { const p = PX(0); thickPoly(k, [[p.x0 - 6, p.y1 + 6], [p.x1 + 6, p.y1 + 6], [p.x1 + 6, p.y0 - 6], [p.x0 - 6, p.y0 - 6], [p.x0 - 6, p.y1 + 2]], 9, 'R'); } });
[1, 2].forEach(i => part({ id: 'ok9_' + i, bbox: bb(PX(i).cx - 40, 505, PX(i).cx + 40, 565, 6), t: IN(Q.ok9[i - 1], .2), out: OUT(Q.out10x), draw(k) { checkMark(k, PX(i).cx, 538, 24); } }));

// ───────────── B10: the price: B and C cannot lend their free cells to A (dashed arrow, red cross); more to manage; and a bulkhead goes with a circuit breaker ─────────────
part({ id: 'lend10', bbox: bb(230, 515, 420, 580, 10), t: IN(Q.lend10[0], .25), out: OUT(Q.out11), draw(k) { dashedGhostArrow(k, 410, 550, 235, 550, 8); } });
part({ id: 'x10', bbox: bb(280, 505, 370, 595, 10), t: IN(Q.x10[0], .25), out: OUT(Q.out11), draw(k) { bigXR13(k, 298, 522, 352, 578, 11); } });
part({ id: 'hull10', bbox: bb(110, 1100, 410, 1240, 20), t: IN(Q.bul10[0], .3), out: OUT(Q.out11), draw(k) { hull24(k, 135, 1150, 385, 1225, { parts: [215, 305] }); } });
part({ id: 'plus10', bbox: bb(440, 1150, 520, 1230, 6), t: IN(Q.bul10[1], .22), out: OUT(Q.out11), draw(k) { k.stroke([[450, 1190], [500, 1190]], 14, { taper: [.1, .1] }); k.stroke([[475, 1165], [475, 1215]], 14, { taper: [.1, .1] }); } });
part({ id: 'cd10', bbox: bb(590, 1110, 760, 1260, 10), t: IN(Q.cd10[0], .3), out: OUT(Q.out11), draw(k) { cauDao24(k, 670, 1180, .95, { open: true }); } });

// ───────────── B11: bulkheads come in sizes: thread pool, process, container, VM; the wall gets thicker, the pile of coins higher ─────────────
[0, 1, 2, 3].forEach(i => {
  const y = ROW11(i);
  part({ id: 'wall11_' + i, bbox: bb(WALL11_X - 40, y - 75, WALL11_X + 40, y + 75, 10), t: IN(Q.wall11[i], .25), out: OUT(Q.flipB[0], .2), draw(k) { wall24(k, WALL11_X, y - 70, y + 70, WALL11_TH[i]); } });
  part({ id: 'coin11_' + i, bbox: bb(COIN11_X - 60, y - 60, COIN11_X + 60, y + 80, 6), t: IN(Q.coin11[i], .25), out: OUT(Q.flipB[0], .2), draw(k) { coin24(k, COIN11_X, y + 66, i + 1, 1.1); } });
});
part({
  id: 'ring11', bbox: bb(COIN11_X - 110, ROW11(3) - 90, COIN11_X + 110, ROW11(3) + 130, 12), t: [Q.ring11[0], Q.ring11[0] + .05], out: OUT(Q.flipB[0], .2), dyn: [Q.ring11[0], Q.ring11[1] + .05],
  draw(k, t) { redRing13(k, COIN11_X, ROW11(3) + 20, 100, 104, clamp((t - Q.ring11[0]) / .3), 8); },
});
