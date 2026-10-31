// The back of the sheet (B7-B12) of ds22 "Phiếu mới, phường cũ": plain paper, black line and teal, ONE red accent at a time:
//   B7 the red frame of the contract (the form between service and clients) · B8 none (the lamp is teal) · B9 the dashed new box (red) · B10 the red crack in the link ·
//   B11 the red ring on the day (sunset) · B12 the red ring on the strange field.
// Parts: { id, bbox, t:[a,b] print-in, out:[a,b] wash-out, dyn:[a,b] (rebuilt every 8 fps inside this window), draw(k, t, P) }.
// Text lives in main.js (backTags): the plaques, labels and chips.   No digits on the diagrams. No units, no product names.
// What is drawn is exactly what the script says: an API contract = the form between a service and the clients that call it; backward compatibility = an old client still works with a new service;
// adding an optional field is safe (the old behaviour is the default); deleting / renaming / changing the meaning of a field breaks the old client; a new version runs next to the old one,
// the old one marked "deprecated" (still works) and a date announced when it goes dark; unlike the village, a machine does not ask: an unknown field may be silently ignored.
import { clamp } from '/core/lib.js';
import { LW, LT, ell, q } from './kit.js';
import { thickPoly } from './props4.js';
import { forgeSmall, baHaiIcon } from './props5.js';
import { thietIcon } from './props11.js';
import { arrow10 } from './props10.js';
import { redRing13 } from './props13.js';
import { plusMark } from './props9.js';
import { qMark } from './props.js';
import { Q } from './story.js';
import { frame20, icon20, formCard22, miniCard22, dashedBox22, kiln22, lamp22, calendar22, machine22, tickCircle22, rowBox22, zig22, picto22 } from './props22.js';

const bb = (x0, y0, x1, y1, m = 18) => [Math.floor(x0 - m), Math.floor(y0 - m), Math.ceil(x1 + m), Math.ceil(y1 + m)];
export const PARTS = [];
const part = p => PARTS.push(p);
const IN = (t, d = .25) => [t, t + d];
const OUT = (t, d = .26) => [t, t + d];
const ROWS3 = [{ kind: 'id' }, { kind: 'item' }, { kind: 'size' }];
const noP = () => {};

// geometry shared with main.js (labels, chips)
export const GB = {
  SVC7: { x0: 110, y0: 700, x1: 390, y1: 1100 }, SLIP7: { x0: 450, y0: 700, x1: 640, y1: 1060 },
  CLI7: [{ y0: 570, y1: 760 }, { y0: 790, y1: 980 }, { y0: 1010, y1: 1200 }], CLI7X: { x0: 700, x1: 884 },
  OLD8: { x0: 110, y0: 580, x1: 400, y1: 1020 }, NEW8: { x0: 600, y0: 580, x1: 884, y1: 1020 },
  CARD9: { x0: 110, y0: 520, x1: 440, y1: 1010, slots: 4, hh: 52 },
  CARD10: { x0: 110, y0: 520, x1: 440, y1: 940, slots: 3, hh: 56 },
  V1: { x0: 110, y0: 520, x1: 420, y1: 980 }, V2: { x0: 580, y0: 520, x1: 884, y1: 980 }, CAL: { x0: 110, y0: 540, x1: 470, y1: 1000 },
  L12: { x0: 110, y0: 520, x1: 480, y1: 1000 }, R12: { x0: 520, y0: 520, x1: 884, y1: 1000 },
};
const G7 = GB.SVC7, S7 = GB.SLIP7, C7 = GB.CLI7, C7X = GB.CLI7X, O8 = GB.OLD8, N8 = GB.NEW8, K9 = GB.CARD9, K10 = GB.CARD10, V1 = GB.V1, V2 = GB.V2, CAL = GB.CAL, L12 = GB.L12, R12 = GB.R12;
const clientIcon = (k, i, cx, by) => { if (i === 0) baHaiIcon(k, cx, by, .42); else if (i === 1) kiln22(k, cx, by, .78, { weak: false, smoke: false }); else icon20(k, 'pot', cx, by - 56, 1.7); };

// ───────────── B7: API contract: the service (forge), three clients (Bà Hai, the kiln, the pot-maker), joined by ONE form. The form turns red at the words "API contract" ─────────────
part({ id: 'svc7', bbox: bb(G7.x0, G7.y0, G7.x1, G7.y1, 24), t: IN(Q.svc7[0], .3), out: OUT(Q.out8), draw(k) { frame20(k, G7.x0, G7.y0, G7.x1, G7.y1, LW + 1); forgeSmall(k, 250, 1070, 1.05, 0, { fire: false, smoke: false }); } });
part({ id: 'slip7', bbox: bb(S7.x0, S7.y0, S7.x1, S7.y1, 20), t: IN(Q.slip7[0], .3), out: OUT(Q.out8), draw(k) { formCard22(k, S7.x0, S7.y0, S7.x1, S7.y1, ROWS3, { hh: 44, line: false }); } });
part({
  id: 'lines7', bbox: bb(380, 560, 710, 1210, 20), t: IN(Q.lines7[0], .3), out: OUT(Q.out8),
  draw(k) {
    const ys = (S7.y0 + S7.y1) / 2, yc = C7.map(c => (c.y0 + c.y1) / 2);
    k.stroke([[G7.x1, ys], [S7.x0 - 14, ys]], LT + 2, { taper: [0, 0] });
    k.stroke([[S7.x1 + 8, ys], [668, ys]], LT + 2, { taper: [0, 0] }); k.stroke([[668, yc[0]], [668, yc[2]]], LT + 2, { taper: [0, 0] });
    yc.forEach(y => k.stroke([[668, y], [C7X.x0 - 4, y]], LT + 2, { taper: [0, 0] }));
  },
});
[0, 1, 2].forEach(i => part({
  id: 'cli7_' + i, bbox: bb(C7X.x0, C7[i].y0, C7X.x1, C7[i].y1, 20), t: IN(Q.cli7[i], .25), out: OUT(Q.out8),
  draw(k) { frame20(k, C7X.x0, C7[i].y0, C7X.x1, C7[i].y1, LW); clientIcon(k, i, 795, C7[i].y1 - 16); },
}));
part({ id: 'red7', bbox: bb(S7.x0 - 20, S7.y0 - 20, S7.x1 + 20, S7.y1 + 20, 24), t: IN(Q.red7[0], .3), out: OUT(Q.out8), draw(k) { const p = 20; thickPoly(k, [[S7.x0 - p, S7.y0 - p], [S7.x1 + p, S7.y0 - p], [S7.x1 + p, S7.y1 + p], [S7.x0 - p, S7.y1 + p], [S7.x0 - p, S7.y0 - p - 4]], 13, 'R'); } });
part({ id: 'arr7', bbox: bb(380, 840, 460, 920, 14), t: IN(Q.arr7[0], .28), out: OUT(Q.out8), draw(k) { arrow10(k, 394, 880, 450, 880, 10); } });
[0, 1, 2].forEach(i => part({
  id: 'call7_' + i, bbox: bb(C7X.x0 - 60, (C7[i].y0 + C7[i].y1) / 2 - 30, C7X.x0, (C7[i].y0 + C7[i].y1) / 2 + 30, 14), t: IN(Q.call7[i], .22), out: OUT(Q.out8),
  draw(k) { const y = (C7[i].y0 + C7[i].y1) / 2; arrow10(k, C7X.x0 - 2, y, C7X.x0 - 44, y, 6); },
}));

// ───────────── B8: backward compatibility: an OLD client (Bà Hai with the old form) still works with the NEW service (a lamp lights, an arrow up = new version) ─────────────
part({ id: 'old8', bbox: bb(O8.x0, O8.y0, O8.x1, O8.y1, 24), t: IN(Q.cli8[0], .3), out: OUT(Q.out9), draw(k) { frame20(k, O8.x0, O8.y0, O8.x1, O8.y1, LW + 1); baHaiIcon(k, 200, 990, .8); } });
part({ id: 'form8', bbox: bb(260, 640, 395, 880, 14), t: IN(Q.form8[0], .25), out: OUT(Q.out9), draw(k) { miniCard22(k, 330, 770, 1.9, 'old'); } });
part({ id: 'new8', bbox: bb(N8.x0, N8.y0, N8.x1, N8.y1, 24), t: IN(Q.svc8[0], .3), out: OUT(Q.out9), draw(k) { frame20(k, N8.x0, N8.y0, N8.x1, N8.y1, LW + 1); forgeSmall(k, 750, 990, 1.2, 0, { fire: false, smoke: false }); } });
part({ id: 'arr8', bbox: bb(400, 760, 600, 850, 14), t: IN(Q.arr8[0], .3), out: OUT(Q.out9), draw(k) { arrow10(k, 416, 800, 584, 800, 16); } });
part({ id: 'lamp8', bbox: bb(790, 600, 880, 700, 30), t: IN(Q.lamp8[0], .25), out: OUT(Q.out9), draw(k) { lamp22(k, 836, 650, 26, true); } });
part({ id: 'lampOld8', bbox: bb(120, 600, 200, 700, 30), t: IN(Q.lamp8[0] - .05, .25), out: OUT(Q.out9), draw(k) { lamp22(k, 156, 650, 26, true); } });
part({ id: 'up8', bbox: bb(610, 600, 670, 980, 14), t: IN(Q.up8[0], .28), out: OUT(Q.out9), draw(k) { arrow10(k, 640, 960, 640, 700, 10); } });

// ───────────── B9: adding a field is safe if it is optional: a new dashed (red) box, a tick; the old client that omits it still works (lamp) ─────────────
const nrow9 = (t) => t >= Q.newrow9[0] ? 4 : 3;
part({ id: 'card9', bbox: bb(K9.x0, K9.y0, K9.x1, K9.y1, 24), t: IN(Q.card9[0], .3), out: OUT(Q.out10), draw(k) { formCard22(k, K9.x0, K9.y0, K9.x1, K9.y1, ROWS3, { n: 3, slots: K9.slots, hh: K9.hh }); } });
part({
  id: 'new9', bbox: bb(K9.x0 + 12, rowBox22(K9.y0, K9.y1, K9.hh, K9.slots, 3)[0] - 8, K9.x1, rowBox22(K9.y0, K9.y1, K9.hh, K9.slots, 3)[1] + 8, 18), t: IN(Q.newrow9[0], .3), out: OUT(Q.out10),
  draw(k) { const [a, b] = rowBox22(K9.y0, K9.y1, K9.hh, K9.slots, 3), bx0 = K9.x0 + 24; dashedBox22(k, bx0, a, bx0 + 118, b, 'R', 6); picto22(k, 'new', bx0 + 59, (a + b) / 2, 1); k.stroke([[bx0 + 132, (a + b) / 2 + 8], [K9.x1 - 22, (a + b) / 2 + 6]], LT - .6); },
});
part({ id: 'tick9', bbox: bb(450, 880, 530, 960, 20), t: IN(Q.tick9[0], .25), out: OUT(Q.out10), draw(k) { const [a, b] = rowBox22(K9.y0, K9.y1, K9.hh, K9.slots, 3); tickCircle22(k, K9.x1 + 34, (a + b) / 2, 26); } });
part({ id: 'cli9', bbox: bb(110, 1070, 330, 1270, 20), t: IN(Q.cli9[0], .3), out: OUT(Q.out10), draw(k) { frame20(k, 110, 1080, 330, 1262, LW); baHaiIcon(k, 190, 1250, .42); miniCard22(k, 280, 1170, .95, 'old'); } });
part({ id: 'arr9', bbox: bb(340, 1130, 560, 1210, 14), t: IN(Q.arr9[0], .3), out: OUT(Q.out10), draw(k) { arrow10(k, 350, 1170, 548, 1170, 12); } });
part({ id: 'svc9', bbox: bb(560, 1070, 780, 1270, 20), t: IN(Q.svc9[0], .3), out: OUT(Q.out10), draw(k) { frame20(k, 560, 1080, 780, 1262, LW); forgeSmall(k, 670, 1244, .62, 0, { fire: false, smoke: false }); } });
part({ id: 'lamp9', bbox: bb(790, 1120, 880, 1220, 30), t: IN(Q.lamp9[0], .25), out: OUT(Q.out10), draw(k) { lamp22(k, 836, 1170, 24, true); } });

// ───────────── B10: delete / rename / change the meaning of a field: breaking change; the old client's call to the service is cut (red crack) ─────────────
part({ id: 'card10', bbox: bb(K10.x0, K10.y0, K10.x1, K10.y1, 24), t: IN(Q.card10[0], .3), out: OUT(Q.out11), draw(k) { formCard22(k, K10.x0, K10.y0, K10.x1, K10.y1, ROWS3, { slots: K10.slots, hh: K10.hh }); } });
const rowCy10 = i => { const [a, b] = rowBox22(K10.y0, K10.y1, K10.hh, K10.slots, i); return [a, b]; };
part({ id: 'x1', bbox: bb(K10.x0, rowCy10(0)[0], K10.x1, rowCy10(0)[1], 20), t: IN(Q.x1[0], .25), out: OUT(Q.out11), draw(k) { const [a, b] = rowCy10(0); thickPoly(k, [[K10.x0 + 22, b + 2], [K10.x1 - 22, a - 2]], 10, 'K'); } });
part({
  id: 'x2', bbox: bb(K10.x0, rowCy10(1)[0], K10.x1, rowCy10(1)[1], 20), t: IN(Q.x2[0], .25), out: OUT(Q.out11),
  draw(k) { const [a, b] = rowCy10(1), cy = (a + b) / 2, x = K10.x0 + 24 + 118 + 14; const pts = []; for (let i = 0; i <= 16; i++) pts.push([x + i * (K10.x1 - 24 - x) / 16, cy + 6 + (i % 2 ? -9 : 9)]); k.stroke(pts, LT + 2.5, { taper: [0, 0] }); },
});
part({
  id: 'x3', bbox: bb(K10.x0, rowCy10(2)[0], K10.x1, rowCy10(2)[1], 20), t: IN(Q.x3[0], .25), out: OUT(Q.out11),
  draw(k) { const [a, b] = rowCy10(2), bx0 = K10.x0 + 24; k.rect(bx0, a, bx0 + 118, b, null, { w: LT + 1.5 }); picto22(k, 'wide', bx0 + 59, (a + b) / 2, .9); k.stroke(q([bx0 + 6, a - 16], [bx0 + 59, a - 40], [bx0 + 112, a - 16], 8), LT + 2); k.stroke([[bx0 + 98, a - 34], [bx0 + 112, a - 16], [bx0 + 90, a - 12]], LT + 2); },
});
part({ id: 'cli10', bbox: bb(110, 1100, 320, 1270, 20), t: IN(Q.card10[0] + .05, .25), out: OUT(Q.out11), draw(k) { frame20(k, 110, 1110, 320, 1262, LW); baHaiIcon(k, 215, 1250, .36); } });
part({ id: 'svc10', bbox: bb(680, 1100, 890, 1270, 20), t: IN(Q.card10[0] + .1, .25), out: OUT(Q.out11), draw(k) { frame20(k, 680, 1110, 890, 1262, LW); forgeSmall(k, 785, 1246, .5, 0, { fire: false, smoke: false }); } });
part({ id: 'link10', bbox: bb(330, 1130, 670, 1250, 14), t: IN(Q.card10[0] + .15, .25), out: OUT(Q.out11), draw(k) { k.stroke([[332, 1186], [668, 1186]], LT + 3, { taper: [0, 0] }); } });
part({ id: 'cut10', bbox: bb(440, 1120, 560, 1250, 14), t: IN(Q.cut10[0], .25), out: OUT(Q.out11), draw(k) { zig22(k, 450, 550, 1186, 40); } });

// ───────────── B11: a new version beside the old: v1 (marked "sắp bỏ", its lamp still lit) and v2; then the date is announced (a calendar, a red ring) ─────────────
const CUT11 = Q.cal11[0] - .06;   // the two boxes give way to the calendar
part({ id: 'v1_11', bbox: bb(V1.x0, V1.y0, V1.x1, V1.y1, 24), t: IN(Q.v1_11[0], .3), out: OUT(CUT11, .2), draw(k) { frame20(k, V1.x0, V1.y0, V1.x1, V1.y1, LW + 1); forgeSmall(k, 235, 945, 1.4, 0, { fire: false, smoke: false }); } });
part({ id: 'v2_11', bbox: bb(V2.x0, V2.y0, V2.x1, V2.y1, 24), t: IN(Q.v2_11[0], .3), out: OUT(CUT11, .2), draw(k) { frame20(k, V2.x0, V2.y0, V2.x1, V2.y1, LW + 1); forgeSmall(k, 705, 945, 1.4, 0, { fire: false, smoke: false }); } });
part({ id: 'lampV1', bbox: bb(340, 530, 410, 610, 30), t: IN(Q.lampV1[0], .25), out: OUT(CUT11, .2), draw(k) { lamp22(k, 385, 590, 24, true); } });
part({ id: 'lampV2', bbox: bb(810, 530, 880, 610, 30), t: IN(Q.lampV2[0], .25), out: OUT(CUT11, .2), draw(k) { lamp22(k, 845, 590, 24, true); } });
part({ id: 'par11', bbox: bb(430, 660, 570, 760, 14), t: IN(Q.par11[0], .3), out: OUT(CUT11, .2), draw(k) { k.stroke([[430, 700], [570, 700]], LT + 3, { taper: [0, 0] }); k.stroke([[430, 750], [570, 750]], LT + 3, { taper: [0, 0] }); } });
part({ id: 'cal11', bbox: bb(CAL.x0, CAL.y0, CAL.x1, CAL.y1, 20), t: IN(Q.cal11[0], .3), out: OUT(Q.out12), draw(k) { calendar22(k, CAL.x0, CAL.y0, CAL.x1, CAL.y1); } });
part({
  id: 'ring11', bbox: bb(CAL.x0 + 100, CAL.y0 + 100, CAL.x1, CAL.y1, 30), t: [Q.ring11[0], Q.ring11[0] + .05], out: OUT(Q.out12), dyn: [Q.ring11[0], Q.ring11[1] + .05],
  draw(k, t) { const cw = (CAL.x1 - CAL.x0 - 40) / 5, ch = (CAL.y1 - 20 - CAL.y0 - 70) / 4, cx = CAL.x0 + 20 + 3.5 * cw, cy = CAL.y0 + 70 + 2.5 * ch; redRing13(k, cx, cy, cw * .6, ch * .6, clamp((t - Q.ring11[0]) / .3), 9); },
});

// ───────────── B12: unlike the village: a person asks about a strange field; a machine does not — it silently ignores it ─────────────
part({ id: 'pan12', bbox: bb(L12.x0, L12.y0, R12.x1, L12.y1, 24), t: IN(Q.split12[0], .3), out: OUT(Q.out13), draw(k) { frame20(k, L12.x0, L12.y0, L12.x1, L12.y1, LW); frame20(k, R12.x0, R12.y0, R12.x1, R12.y1, LW); } });
part({ id: 'worker12', bbox: bb(110, 560, 330, 990, 20), t: IN(Q.worker12[0], .3), out: OUT(Q.out13), draw(k) { thietIcon(k, 235, 975, 1.0, 1); } });
const LF = { x0: 305, y0: 570, x1: 460, y1: 960, slots: 3, hh: 44 }, RF = { x0: 720, y0: 570, x1: 868, y1: 960, slots: 3, hh: 44 };
const strange = (k, f) => { const [a, b] = rowBox22(f.y0, f.y1, f.hh, f.slots, 2), bx0 = f.x0 + 24; dashedBox22(k, bx0, a, bx0 + 66, b, 'K', 5); k.stroke(q([bx0 + 14, a + 16], [bx0 + 33, a + 2], [bx0 + 52, a + 16], 6).concat(q([bx0 + 52, a + 16], [bx0 + 40, (a + b) / 2 + 2], [bx0 + 33, b - 22], 5)), LT + 1); k.dot('K', bx0 + 33, b - 8, 3.4); };
part({ id: 'qm12', bbox: bb(120, 540, 260, 640, 14), t: IN(Q.qm12[0], .25), out: OUT(Q.out13), draw(k) { qMark(k, 185, 612, 1.5); } });
part({ id: 'formL12', bbox: bb(LF.x0, LF.y0, LF.x1, LF.y1, 20), t: IN(Q.formL12[0], .3), out: OUT(Q.out13), draw(k) { formCard22(k, LF.x0, LF.y0, LF.x1, LF.y1, [{ kind: 'id' }, { kind: 'item' }, { kind: 'new', mode: 'ghost' }], { slots: LF.slots, hh: LF.hh, line: false }); strange(k, LF); } });
part({ id: 'mach12', bbox: bb(520, 560, 720, 990, 20), t: IN(Q.mach12[0], .3), out: OUT(Q.out13), draw(k) { machine22(k, 605, 975, 1.15); } });
part({
  id: 'formR12', bbox: bb(RF.x0, RF.y0, RF.x1, RF.y1, 20), t: IN(Q.formR12[0], .3), out: OUT(Q.out13), dyn: [Q.fade12[0], Q.fade12[0] + .05],
  draw(k, t) { formCard22(k, RF.x0, RF.y0, RF.x1, RF.y1, [{ kind: 'id' }, { kind: 'item' }, { kind: 'new', mode: 'ghost' }], { slots: RF.slots, hh: RF.hh, line: false }); if (t < Q.fade12[0]) strange(k, RF); },
});
part({
  id: 'ring12', bbox: bb(RF.x0 + 10, rowBox22(RF.y0, RF.y1, RF.hh, RF.slots, 2)[0] - 20, RF.x0 + 130, rowBox22(RF.y0, RF.y1, RF.hh, RF.slots, 2)[1] + 20, 24), t: [Q.ring12[0], Q.ring12[0] + .05], out: OUT(Q.fade12[0] + .1, .2), dyn: [Q.ring12[0], Q.ring12[1] + .05],
  draw(k, t) { const [a, b] = rowBox22(RF.y0, RF.y1, RF.hh, RF.slots, 2); redRing13(k, RF.x0 + 57, (a + b) / 2, 48, 64, clamp((t - Q.ring12[0]) / .3), 8); },
});
