// The back of the sheet (B7-B12) of ds07: plain paper, black line and teal, ONE red accent at a time:
//   B7 the two "=" signs · B8 the underline of the key, then the round seal on the way back · B9 the frame round the two operations · B10 the ✗ of "+ 10"
//   B11 the single result · B12 the second result.
// Parts: { id, bbox, t:[a,b] print-in, out:[a,b] wash-out, dyn:[a,b] (rebuilt every 8 fps inside this window), draw(k, t, P) }. Parts never overlap another part's ink.
// Text lives in main.js (backTags): the block `key_header` + `key_note` is ONE slip, printed in one reveal.
import { lerp, clamp, ss } from '/core/lib.js';
import { LW, LT, ell, q } from './kit.js';
import { Q, TXT } from './story.js';
import { arrow } from './common.js';
import { checkMark } from './props.js';
import { thickPoly } from './props4.js';
import { baHaiIcon, resBar } from './props5.js';
import { thietFigure, stampMark, machine, resultBox, dashedArrow, dottedRect, knife } from './props6.js';
import { letterBlk } from './props.js';
import { ledgerOpen, hammerLying } from './props7.js';

const rev = (t, [a, b]) => clamp((t - a) / (b - a));
const bb = (x0, y0, x1, y1, m = 18) => [Math.floor(x0 - m), Math.floor(y0 - m), Math.ceil(x1 + m), Math.ceil(y1 + m)];
export const PARTS = [];
const part = p => PARTS.push(p);
const box = (k, x0, y0, x1, y1, w = LW) => k.rect(x0, y0, x1, y1, null, { w });
const IN = (w, d = .25) => [w[0], w[0] + d];
const O7 = Q.out7, O8 = Q.out8, O9 = Q.out9, O10 = Q.out10, O11 = Q.out11;
// a red bar made of a thick polygon: a frame side
const redLine = (k, a, b, w = 7) => thickPoly(k, [a, b], w, 'R');

// ───────────── B7: idempotency — three identical knives, "=" between them (the two red signs) ─────────────
export const KN7 = [{ cx: 190, lab: 'x1' }, { cx: 500, lab: 'x2' }, { cx: 810, lab: 'x3' }], KN7Y = 790, KN7S = 1.7;
[Q.knifeA, Q.knifeB, Q.knifeC].forEach((w, i) => part({ id: 'kn7' + i, bbox: bb(KN7[i].cx - 140, KN7Y - 50, KN7[i].cx + 110, KN7Y + 50, 14), t: w, out: O7, draw(k) { knife(k, KN7[i].cx, KN7Y, KN7S); } }));
[[Q.eq1, 332], [Q.eq2, 642]].forEach(([w, x], i) => part({ id: 'eq7' + i, bbox: bb(x - 34, KN7Y - 32, x + 34, KN7Y + 32, 8), t: w, out: O7, draw(k) { redLine(k, [x - 28, KN7Y - 12], [x + 28, KN7Y - 12], 11); redLine(k, [x - 28, KN7Y + 14], [x + 28, KN7Y + 14], 11); } }));

// ───────────── B8: idempotency key — the same number goes twice; the second is stopped at the ledger and the old receipt comes back ─────────────
const D8 = 44;                                            // the diagram sits below the key block (y 456-672)
const WHO = { x: 178, by: 952 + D8, s: .62 };
const who = k => { box(k, 100, 700 + D8, 260, 960 + D8); baHaiIcon(k, WHO.x, WHO.by, WHO.s, 1, { finger: false }); };
const RECV = { x0: 640, x1: 860 };
const recv = k => { box(k, RECV.x0, 700 + D8, RECV.x1, 960 + D8); ledgerOpen(k, 664, 864 + D8, 750, 934 + D8, { rows: 2, oldRows: 2 }); thietFigure(k, 806, 952 + D8, .4, -1, { mono: true }); };
part({ id: 'who8', bbox: bb(100, 700 + D8, 260, 960 + D8), t: Q.who8, out: O8, draw(k) { who(k); } });
part({ id: 'recv8', bbox: bb(640, 700 + D8, 860, 960 + D8), t: Q.recv8, out: O8, draw(k) { recv(k); } });
part({ id: 'fwd8', bbox: bb(270, 760 + D8, 632, 826 + D8), t: Q.arrow1, out: O8, draw(k) { arrow(k, 276, 790 + D8, 626, 790 + D8, 16, 'G'); } });
part({
  id: 'l1', bbox: bb(280, 730 + D8, 640, 780 + D8, 14), t: [Q.letter1[0], Q.letter1[0] + .1], out: [Q.letter1[1] - .05, Q.letter1[1] + .12], dyn: [Q.letter1[0], Q.letter1[1]],
  draw(k, t) { letterBlk(k, lerp(310, 590, ss(rev(t, Q.letter1))), 748 + D8, 0, 1.4); },
});
part({ id: 'ink8', bbox: bb(690, 880 + D8, 740, 930 + D8, 8), t: IN([Q.inkLedger, 0], .15), out: O8, draw(k) { k.dot('K', 724, 902 + D8, 5); k.stroke([[676, 902 + D8], [706, 902 + D8]], LT + 1); } });
part({
  id: 'dash8', bbox: bb(270, 840 + D8, 632, 906 + D8), t: [Q.arrow2[0], Q.arrow2[0] + .1], out: O8, dyn: [Q.arrow2[0], Q.arrow2[1] + .1],
  draw(k, t) { const x1 = lerp(330, 560, ss(rev(t, Q.arrow2))); dashedArrow(k, 276, Math.max(x1, 380), 872 + D8, 16, 0, 'G'); },
});
part({
  id: 'l2', bbox: bb(280, 820 + D8, 640, 870 + D8, 14), t: [Q.letter2[0], Q.letter2[0] + .1], out: O8, dyn: [Q.letter2[0], Q.letter2[1]],
  draw(k, t) { letterBlk(k, lerp(310, 540, ss(rev(t, Q.letter2))), 828 + D8, 0, 1.4); },
});
part({ id: 'stop8', bbox: bb(588, 800 + D8, 608, 900 + D8, 8), t: IN([Q.letter2[1] - .05, 0], .12), out: O8, draw(k) { k.rect(590, 806 + D8, 604, 894 + D8, 'K', { w: LT }); } });
part({ id: 'ring8', bbox: bb(660, 876 + D8, 760, 928 + D8, 8), t: IN([Q.finger8, 0], .15), out: O8, draw(k) { dottedRect(k, 660, 882 + D8, 756, 922 + D8, 12, 2.8, 0); } });
part({ id: 'back8', bbox: bb(270, 920 + D8, 632, 986 + D8), t: Q.receiptBack, out: O8, draw(k) { arrow(k, 626, 952 + D8, 276, 952 + D8, 16, null); } });
part({ id: 'seal8', bbox: bb(410, 910 + D8, 490, 996 + D8), t: IN([Q.seal8, 0], .2), out: O8, draw(k) { stampMark(k, 450, 952 + D8, 34); } });

// ───────────── B9: deduplication — the second copy is dropped at the ledger; the work and the note of the number are ONE step (the red frame) ─────────────
const L9 = { x0: 420, x1: 560, y0: 500, y1: 640 };
part({ id: 'ledger9', bbox: bb(400, 486, 576, 654, 14), t: Q.ledger9, out: O9, draw(k) { ledgerOpen(k, L9.x0, L9.y0, L9.x1, L9.y1, { rows: 3, oldRows: 2 }); } });
part({ id: 'recv9', bbox: bb(690, 480, 860, 650), t: Q.recv9, out: O9, draw(k) { box(k, 700, 490, 860, 650); thietFigure(k, 800, 642, .36, -1, { mono: true }); } });
part({ id: 'fwd9', bbox: bb(220, 604, 690, 668), t: Q.arrow9, out: O9, draw(k) { arrow(k, 226, 636, 686, 636, 14, 'G'); } });
part({
  id: 'pile9', bbox: bb(120, 520, 260, 600, 12), t: Q.pair9, out: O9, dyn: [Q.pair9[0], Q.pass9[0]],
  draw(k, t) { letterBlk(k, 170, 566, 0, 1.5); if (t < Q.pass9[0] + .05) letterBlk(k, 224, 566, 0, 1.5); },
});
part({
  id: 'run9', bbox: bb(200, 520, 800, 600, 16), t: [Q.pass9[0], Q.pass9[0] + .08], out: O9, dyn: [Q.pass9[0], Q.stop9[1] + .1],
  draw(k, t) {
    const a = ss(rev(t, Q.pass9));                                                 // the first copy goes on to the receiver
    letterBlk(k, lerp(224, 760, a), 566, 0, 1.5);
    const b = ss(rev(t, [Q.pass9[1] + .05, Q.stop9[0] + .1]));                      // the second stops in front of the ledger
    if (t >= Q.pass9[1]) letterBlk(k, lerp(170, 350, b), 566, 0, 1.5);
  },
});
part({ id: 'stop9', bbox: bb(374, 506, 394, 626, 8), t: Q.stop9, out: O9, draw(k) { k.rect(378, 512, 392, 620, 'K', { w: LT }); } });
// the two operations: hammer (work) and brush (writing the number); they slide together and the red frame closes round them
const OPS = s => ({ h: [lerp(140, 240, s), 780, lerp(140, 240, s) + 160, 910], b: [lerp(480, 420, s), 780, lerp(480, 420, s) + 160, 910] });
const bru = (k, x, y) => { k.stroke([[x - 30, y + 30], [x + 34, y - 36]], LT + 3); k.shape([[x + 28, y - 30], [x + 44, y - 46], [x + 50, y - 26]], 'K', { w: LT - 1, sharp: true }); k.stroke([[x - 36, y + 40], [x - 18, y + 40]], LT + 1); };
part({
  id: 'ops9', bbox: bb(120, 740, 660, 950, 18), t: Q.op1, out: O9, dyn: [Q.op1[0], Q.frame9[1] + .1],
  draw(k, t) {
    const s = ss(rev(t, Q.slide9)), o = OPS(s), a = rev(t, Q.op1) > 0, b = rev(t, Q.op2) > 0;
    box(k, ...o.h); hammerLying(k, (o.h[0] + o.h[2]) / 2 + 4, 846, 1.3);
    if (b) { box(k, ...o.b); bru(k, (o.b[0] + o.b[2]) / 2, 846); }
    if (t >= Q.frame9[0]) { const f = rev(t, Q.frame9), x0 = 224, x1 = 596, y0 = 760, y1 = 930; redLine(k, [x0, y0], [lerp(x0, x1, ss(clamp(f * 2))), y0], 7); redLine(k, [x1, y0], [x1, lerp(y0, y1, ss(clamp(f * 2 - 1)))], 7); redLine(k, [x1, y1], [lerp(x1, x0, ss(clamp(f * 2))), y1], 7); redLine(k, [x0, y1], [x0, lerp(y1, y0, ss(clamp(f * 2 - 1)))], 7); }
  },
});
part({
  id: 'ghost9', bbox: bb(224, 950, 600, 1086, 18), t: Q.ghost9, out: O9, dyn: [Q.ghost9[0], Q.ghostOk[1] + .1],
  draw(k, t) { dottedRect(k, 240, 966, 400, 1066, 14, 2.8, 0); dottedRect(k, 420, 966, 580, 1066, 14, 2.8, 0); if (t >= Q.ghostOk[0]) checkMark(k, 320, 1016, 24); },
});

// ───────────── B10: some things are idempotent by themselves — "= 10" stays 10; "+ 10" climbs ─────────────
const AY = 660, BY = 900;                                   // centre lines of the two rows
const BX = [395, 545, 695];                                  // value boxes
[[AY, 'a', [Q.a1, Q.a2, Q.a3], Q.rowA], [BY, 'b', [Q.b1, Q.b2, Q.b3], Q.rowB]].forEach(([y, id, ts, rowIn]) => {
  part({ id: 'lab10' + id, bbox: bb(110, y - 50, 300, y + 50, 14), t: rowIn, out: O10, draw(k) { box(k, 112, y - 46, 296, y + 46, LW); } });
  ts.forEach((tt, i) => part({ id: `v10${id}${i}`, bbox: bb(BX[i] - 70, y - 64, BX[i] + 70, y + 46, 12), t: IN([tt, 0], .18), out: O10, draw(k) { k.dot('K', BX[i], y - 56, 6); box(k, BX[i] - 62, y - 40, BX[i] + 62, y + 40, LW); } }));
});
part({ id: 'ok10', bbox: bb(790, AY - 45, 870, AY + 45, 14), t: Q.okA, out: O10, draw(k) { checkMark(k, 830, AY, 32); } });
part({ id: 'bad10', bbox: bb(790, BY - 45, 870, BY + 45, 14), t: Q.badB, out: O10, draw(k) { k.shape(ell(830, BY, 34, 34, 16), null, { w: LT + 2 }); redLine(k, [812, BY - 18], [848, BY + 18], 9); redLine(k, [848, BY - 18], [812, BY + 18], 9); } });

// ───────────── B11: "exactly once" is not free — two copies in, the ledger drops the repeat, one result ─────────────
const R11 = { y1: 570, y2: 800, y3: 1020 };
part({ id: 'msgs11', bbox: bb(120, R11.y1 - 60, 350, R11.y1 + 60, 14), t: Q.msg1, out: O11, dyn: [Q.msg1[0], Q.msg2[1]], draw(k, t) { letterBlk(k, 180, R11.y1, 0, 2.0); if (t >= Q.msg2[0]) letterBlk(k, 285, R11.y1, 0, 2.0); } });
part({ id: 'arr11a', bbox: bb(190, 650, 240, 730, 10), t: Q.msg2, out: O11, draw(k) { arrow(k, 215, 652, 215, 726, 14, 'G'); } });
part({ id: 'led11', bbox: bb(120, R11.y2 - 72, 320, R11.y2 + 72, 14), t: Q.filter11, out: O11, draw(k) { ledgerOpen(k, 135, R11.y2 - 64, 305, R11.y2 + 64, { rows: 3, oldRows: 2 }); } });
part({ id: 'stop11', bbox: bb(330, R11.y2 - 60, 440, R11.y2 + 60, 8), t: Q.stop11, out: O11, draw(k) { k.rect(336, R11.y2 - 54, 350, R11.y2 + 54, 'K', { w: LT }); letterBlk(k, 392, R11.y2, 0, 1.7); } });
part({ id: 'arr11b', bbox: bb(190, 880, 240, 960, 10), t: Q.result11, out: O11, draw(k) { arrow(k, 215, 884, 215, 956, 14, 'G'); } });
part({ id: 'res11', bbox: bb(150, R11.y3 - 30, 290, R11.y3 + 80, 14), t: Q.result11, out: O11, draw(k) { resultBox(k, 165, R11.y3 - 30, true); } });

// ───────────── B12: different from the village — the village keeps its ledger for ever; the machine forgets numbers, and a late repeat is done again ─────────────
const V12 = { led: [250, 760, 410, 910] }, M12 = { led: [530, 860, 860, 1010], mach: [540, 540, 170, 250] };
part({
  id: 'village12', bbox: bb(100, 560, 430, 960, 18), t: Q.villageHalf, out: [Q.flipB[0] - .01, Q.flipB[0] + .2], dyn: [Q.villageHalf[0], Q.turnPage[1] + .1],
  draw(k, t) {
    box(k, 100, 560, 430, 960);
    thietFigure(k, 190, 930, .62, 1, { mono: true });
    const [x0, y0, x1, y1] = V12.led; ledgerOpen(k, x0, y0, x1, y1, { rows: 4, oldRows: 4 });
    for (let i = 0; i < 4; i++) k.stroke([[x0 - 10 + i * 2, y1 + 14 + i * 7], [x1 + 10 - i * 2, y1 + 14 + i * 7]], LT);            // a thick book: many pages
  },
});
part({ id: 'machine12', bbox: bb(530, 530, 720, 800, 18), t: Q.machineHalf, out: [Q.flipB[0] - .01, Q.flipB[0] + .2], draw(k) { machine(k, ...M12.mach); } });
const FADE = [Q.fade1, Q.fade2, Q.fade3];
part({
  id: 'led12', bbox: bb(520, 846, 870, 1024, 18), t: [Q.machineHalf[0] + .15, Q.machineHalf[1] + .3], out: [Q.flipB[0] - .01, Q.flipB[0] + .2], dyn: [Q.machineHalf[0], Q.fade3[1] + .2],
  draw(k, t) {
    const [x0, y0, x1, y1] = M12.led, mx = (x0 + x1) / 2;
    k.rect(x0 - 14, y0 - 12, x1 + 14, y1 + 14, 'K', { w: LT + 2 }); k.rect(x0, y0, mx - 3, y1, null, { w: LT + 1 }); k.rect(mx + 3, y0, x1, y1, null, { w: LT + 1 }); k.rect(mx - 3, y0 - 6, mx + 3, y1 + 6, 'K', { w: LT - 1 });
    const rh = (y1 - y0 - 24) / 4;
    for (let i = 0; i < 4; i++) {
      const yc = y0 + 12 + (i + .5) * rh, f = i < 3 ? rev(t, FADE[2 - i]) : 0;                  // the oldest rows (the top) fade first
      const step = Math.min(3, Math.floor(f * 3.99));                                           // 4 steps: full, thinner, dotted, gone
      const lw = [LT + 1, LT - 1, LT - 2, 0][step];
      for (const [a, b] of [[x0 + 28, x0 + 28 + [96, 70, 110, 84][i]], [mx + 28, mx + 28 + [80, 112, 64, 92][i]]]) {
        if (step === 3) continue;
        if (step === 2) { for (let x = a; x < b; x += 16) k.dot('K', x, yc, 2.2); } else k.stroke([[a, yc], [b, yc]], lw, { taper: [.2, .2] });
      }
      if (step < 3) k.dot('K', mx - 34, yc, step === 2 ? 2.4 : 4.4);
    }
  },
});
part({
  id: 'late12', bbox: bb(690, 600, 900, 690, 14), t: [Q.lateMsg[0], Q.lateMsg[0] + .1], out: [Q.result12[1], Q.result12[1] + .25], dyn: [Q.lateMsg[0], Q.lateMsg[1] + .1],
  draw(k, t) { letterBlk(k, lerp(880, 740, ss(rev(t, Q.lateMsg))), 640, 0, 1.5); if (t >= Q.lateMsg[1]) { k.stroke([[720, 640], [700, 640]], LT + 1); } },
});
part({ id: 'res12', bbox: bb(760, 700, 880, 800, 14), t: Q.result12, out: [Q.flipB[0] - .01, Q.flipB[0] + .2], draw(k) { resultBox(k, 770, 710, true); } });
