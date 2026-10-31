// The back of the sheet (B7-B11) of ds26 "Hội làng không đủ cơm": plain paper, black line and teal, ONE red accent at a time:
//   B7 the red frame round the core tile · B8 the red X on the two nonessential tiles · B9 the red X on the low-priority requests · B10 (none: the hump, the late machine, the capacity line are ink) ·
//   B11 the red cross on "phụ" in the ledger.
// Parts: { id, bbox, t:[a,b] print-in, out:[a,b] wash-out, dyn:[a,b] (rebuilt every 8 fps inside this window), draw(k, t, P) }.
// Text lives in main.js (backTags): the plaques, labels and chips.   No digits on the diagrams. No units, no product names.
// What is drawn is exactly what the script says: graceful degradation = the nonessential features go off, the core stays, the answer may be less complete but it runs;
// load shedding = near overload some requests are dropped by priority so that the accepted ones stay fast; autoscaling = a new machine takes time to start, the surge may pass first,
// capacity must still be planned; the machine does not know what is "cơm canh" - people choose beforehand and rehearse.
import { clamp } from '/core/lib.js';
import { LW, LT, ell, q } from './kit.js';
import { thickPoly } from './props4.js';
import { redRing13 } from './props13.js';
import { arrow10, hourglass } from './props10.js';
import { slimArrow } from './props8.js';
import { plusMark } from './props9.js';
import { axis5 } from './props5.js';
import { qMark, checkMark } from './props.js';
import { Q } from './story.js';
import { box26, server26, book26, appWin26, tile26, doc26, person26, serverGhost26, hump26, dashPoly26 } from './props26.js';

const bb = (x0, y0, x1, y1, m = 18) => [Math.floor(x0 - m), Math.floor(y0 - m), Math.ceil(x1 + m), Math.ceil(y1 + m)];
export const PARTS = [];
const ONLY = new URLSearchParams(location.search).get('only'); const part = p => { if (!ONLY || ONLY.split(',').includes(p.id)) PARTS.push(p); };   // ?only=id1,id2 renders just those parts (debug)
const IN = (t, d = .25) => [t, t + d];
const OUT = (t, d = .26) => [t, t + d];
const redX = (k, x, y, r = 30, w = 10) => { thickPoly(k, [[x - r, y - r], [x + r, y + r]], w, 'R'); thickPoly(k, [[x + r, y - r], [x - r, y + r]], w, 'R'); };
const redRect = (k, x0, y0, x1, y1, w = 9) => { [[[x0 - w / 2, y0], [x1 + w / 2, y0]], [[x1, y0], [x1, y1]], [[x1 + w / 2, y1], [x0 - w / 2, y1]], [[x0, y1], [x0, y0]]].forEach(seg => thickPoly(k, seg, w, 'R')); };

export const GB = {
  WIN: { x0: 130, y0: 480, x1: 870, y1: 1086 },
  TILE: { a: { x0: 160, x1: 490, y0: 550, y1: 710, cy: 630 }, b: { x0: 510, x1: 840, y0: 550, y1: 710, cy: 630 }, c: { x0: 160, x1: 840, y0: 810, y1: 985, cy: 897 }, chipY1: 760, chipY2: 1030 },
  LED: { x0: 620, y0: 880, x1: 880, y1: 1100 },
};
const T = GB.TILE, W = GB.WIN;
const O9 = Q.out9;

// ───────────── B7: an application in indigo ink: a window with three tiles. The two side tiles go pale (dashed) and the core tile stays, framed in red ─────────────
part({ id: 'win7', bbox: bb(W.x0, W.y0, W.x1, W.y1, 22), t: IN(Q.app7[0], .3), out: OUT(O9), draw(k) { appWin26(k, W.x0, W.y0, W.x1, W.y1); } });
[['a', 'gio', Q.tile1], ['b', 'nem', Q.tile2]].forEach(([id, kind, win]) => {
  const g = T[id];
  part({ id: 'tile7' + id, bbox: bb(g.x0, g.y0, g.x1, g.y1, 14), t: IN(win[0], .25), out: OUT(Q.dim7[0], .25), draw(k) { tile26(k, g.x0, g.y0, g.x1, g.y1, kind, { on: true }); } });
  part({ id: 'ghost7' + id, bbox: bb(g.x0, g.y0, g.x1, g.y1, 14), t: IN(Q.dim7[0], .25), out: OUT(O9), draw(k) { tile26(k, g.x0, g.y0, g.x1, g.y1, kind, { on: false }); } });
});
part({ id: 'core7', bbox: bb(T.c.x0, T.c.y0, T.c.x1, T.c.y1, 14), t: IN(Q.tile3[0], .3), out: OUT(O9), draw(k) { tile26(k, T.c.x0, T.c.y0, T.c.x1, T.c.y1, 'com', { on: true, core: true }); } });
part({ id: 'red7', bbox: bb(T.c.x0 - 14, T.c.y0 - 14, T.c.x1 + 14, T.c.y1 + 14, 16), t: IN(Q.red7[0], .3), out: OUT(Q.chipNon[0] - .1, .15), draw(k) { redRect(k, T.c.x0 - 14, T.c.y0 - 14, T.c.x1 + 14, T.c.y1 + 14, 9); } });

// ───────────── B8: the two nonessential tiles are crossed out (red), the core tile gets a tick; the answer is less complete but it runs ─────────────
[['a', Q.x1], ['b', Q.x2]].forEach(([id, win]) => { const g = T[id]; part({ id: 'x8' + id, bbox: bb(g.x1 - 64, g.y0 + 2, g.x1 - 12, g.y0 + 62, 18), t: IN(win[0], .22), out: OUT(O9), draw(k) { redX(k, g.x1 - 38, g.y0 + 32, 19, 8); } }); });
part({ id: 'tick8', bbox: bb(T.c.x1 - 90, T.c.cy - 40, T.c.x1 - 20, T.c.cy + 40, 14), t: IN(Q.tick8[0], .25), out: OUT(O9), draw(k) { checkMark(k, T.c.x1 - 55, T.c.cy, 32); } });
part({ id: 'arrow8', bbox: bb(330, 1078, 392, 1136, 10), t: IN(Q.reply8[0], .25), out: OUT(O9), draw(k) { slimArrow(k, 360, 1096, 360, 1136, 8); } });
part({ id: 'doc8', bbox: bb(250, 1138, 470, 1262, 14), t: IN(Q.reply8[0] + .1, .3), out: OUT(O9), draw(k) { doc26(k, 250, 1140, 470, 1260, 4, 2); } });
part({ id: 'run8', bbox: bb(560, 1150, 700, 1250, 14), t: IN(Q.run8[0], .25), out: OUT(O9), draw(k) { checkMark(k, 640, 1200, 42); } });

// ───────────── B9: load shedding. The system is nearly full (the bar); the thick requests (important) go in, the thin ones are dropped (red X) ─────────────
const SV = { x0: 700, y0: 630, x1: 870, y1: 1230 };
const RY = [660, 765, 870, 975, 1080, 1185];
const CRIT = [true, false, true, false, true, false];
part({ id: 'sys9', bbox: bb(SV.x0, SV.y0, SV.x1, SV.y1, 22), t: IN(Q.sys9[0], .3), out: OUT(Q.out10), draw(k) { server26(k, SV.x0, SV.y0, SV.x1, SV.y1); } });
part({
  id: 'gauge9', bbox: bb(230, 520, 870, 590, 30), t: IN(Q.gauge9[0], .3), out: OUT(Q.out10), draw(k) {
    box26(k, 230, 530, 870, 580, null, { w: LW });
    box26(k, 238, 538, 238 + (870 - 238 - 8) * .92, 572, 'G', { w: LT - 1, sharp: true });
    dashPoly26(k, [[230 + 640 * .84, 512], [230 + 640 * .84, 598]], 5, 12, 8);
  },
});
RY.forEach((y, i) => {
  const crit = CRIT[i], win = Q.reqs9[i];
  part({ id: 'who9' + i, bbox: bb(110, y - 50, 190, y + 50, 12), t: IN(win, .2), out: OUT(Q.out10), draw(k) { person26(k, 150, y + 6, 30, crit ? 'elder' : 'hat'); } });
  part({ id: 'req9' + i, bbox: bb(210, y - 30, crit ? 690 : 470, y + 30, 8), t: IN(win + .06, .2), out: OUT(Q.out10), draw(k) { if (crit) arrow10(k, 215, y, 690, y, 15); else arrow10(k, 215, y, 440, y, 6); } });
});
CRIT.forEach((crit, i) => { if (crit) return; const n = (i - 1) / 2; part({ id: 'x9' + n, bbox: bb(440, RY[i] - 40, 520, RY[i] + 40, 14), t: IN(Q.x9[n], .22), out: OUT(Q.out10), draw(k) { redX(k, 480, RY[i], 28, 10); } }); });
CRIT.forEach((crit, i) => { if (!crit) return; const n = i / 2; [0, 1, 2].forEach(j => part({ id: 'fast9' + n + '_' + j, bbox: bb(480, RY[i] - 62 + j * 14, 610, RY[i] - 42 + j * 14, 6), t: IN(Q.fast9[n] + j * .05, .15), out: OUT(Q.out10), draw(k) { const yy = RY[i] - 50 + j * 13; k.stroke([[500 + j * 12, yy], [590 + j * 12, yy]], LT + 2, { taper: [.3, .1] }); } })); });

// ───────────── B10: autoscaling is not instant. Two machines, a third appears dashed (not ready) with an hourglass; the surge (hump) is over before it is ready; capacity is planned in advance ─────────────
const MX = [{ x0: 110, x1: 290 }, { x0: 320, x1: 500 }, { x0: 530, x1: 710 }];
const MY = { y0: 500, y1: 740 };
const AX = { y: 1200, top: 860 };
[0, 1].forEach(i => part({ id: 'mach10' + i, bbox: bb(MX[i].x0, MY.y0, MX[i].x1, MY.y1, 22), t: IN(Q.mach10[i], .3), out: OUT(Q.out11), draw(k) { server26(k, MX[i].x0, MY.y0, MX[i].x1, MY.y1); } }));
part({ id: 'plus10', bbox: bb(590, 450, 650, 510, 10), t: IN(Q.plus10[0], .25), out: OUT(Q.out11), draw(k) { plusMark(k, 620, 478, 22); } });
part({ id: 'ghostM', bbox: bb(MX[2].x0, MY.y0, MX[2].x1, MY.y1, 22), t: IN(Q.ghostM[0], .3), out: OUT(Q.ready10[0], .2), draw(k) { serverGhost26(k, MX[2].x0, MY.y0, MX[2].x1, MY.y1); } });
part({ id: 'glass10', bbox: bb(750, 540, 860, 700, 10), t: IN(Q.glass10[0], .3), out: OUT(Q.ready10[0], .2), draw(k) { hourglass(k, 805, 620, 1.0, 2); } });
part({ id: 'axes10', bbox: bb(120, AX.top - 20, 880, AX.y + 20, 24), t: IN(Q.axes10[0], .3), out: OUT(Q.out11), draw(k) { axis5(k, 130, 870, AX.y); k.stroke([[130, AX.y], [130, AX.top]], LT + 3); k.stroke([[130, AX.top + 20], [116, AX.top + 46]], LT + 3); k.stroke([[130, AX.top + 20], [144, AX.top + 46]], LT + 3); } });
part({
  id: 'hump10', bbox: bb(150, AX.top + 30, 880, AX.y + 10, 20), t: [Q.hump10[0], Q.hump10[0] + .04], out: OUT(Q.out11), dyn: [Q.hump10[0], Q.hump10[1] + .1],
  draw(k, t) { const f = clamp((t - Q.hump10[0]) / (Q.hump10[1] - Q.hump10[0])); hump26(k, 160, 540, AX.y, 280, f); },
});
part({ id: 'ready10', bbox: bb(MX[2].x0, MY.y0, MX[2].x1, MY.y1, 22), t: IN(Q.ready10[0], .3), out: OUT(Q.out11), draw(k) { server26(k, MX[2].x0, MY.y0, MX[2].x1, MY.y1); } });
part({ id: 'mark10', bbox: bb(670, AX.top + 20, 730, AX.y + 5, 14), t: IN(Q.ready10[0], .3), out: OUT(Q.out11), draw(k) { dashPoly26(k, [[700, AX.top + 30], [700, AX.y - 10]], 6, 18, 12); k.stroke([[700, AX.y - 10], [700, AX.y - 80]], LT + 3); k.shape([[700, AX.y - 92], [686, AX.y - 66], [714, AX.y - 66]], 'K', { w: LT - 1, sharp: true }); } });
part({ id: 'cap10', bbox: bb(120, 880, 880, 920, 14), t: IN(Q.cap10[0], .3), out: OUT(Q.out11), draw(k) { dashPoly26(k, [[130, 900], [870, 900]], 6, 26, 14); } });
part({ id: 'book10', bbox: bb(735, 1040, 865, 1120, 18), t: IN(Q.book10[0], .3), out: OUT(Q.out11), draw(k) { book26(k, 735, 1040, 865, 1120); } });

// ───────────── B11: the machine does not know which is "cơm canh"; the person decides beforehand (a ledger: chính / phụ) and rehearses ─────────────
const AP = { x0: 110, y0: 700, x1: 560, y1: 1150 };
const TA = { x0: 135, y0: 790, x1: 330, y1: 1120 }, TB = { x0: 340, y0: 790, x1: 535, y1: 1120 };
part({ id: 'app11', bbox: bb(AP.x0, AP.y0, AP.x1, AP.y1, 22), t: IN(Q.app11[0], .3), out: OUT(Q.flipB[0], .2), draw(k) { appWin26(k, AP.x0, AP.y0, AP.x1, AP.y1); } });
part({ id: 'tile11a', bbox: bb(TA.x0, TA.y0, TA.x1, TA.y1, 12), t: IN(Q.app11[0] + .1, .25), out: OUT(Q.flipB[0], .2), draw(k) { tile26(k, TA.x0, TA.y0, TA.x1, TA.y1, 'com', { on: true, ix: (TA.x0 + TA.x1) / 2, sc: 1.2 }); } });
part({ id: 'tile11b', bbox: bb(TB.x0, TB.y0, TB.x1, TB.y1, 12), t: IN(Q.app11[0] + .2, .25), out: OUT(Q.loop11[0], .2), draw(k) { tile26(k, TB.x0, TB.y0, TB.x1, TB.y1, 'gio', { on: true, ix: (TB.x0 + TB.x1) / 2, sc: 1.2 }); } });
part({ id: 'tile11g', bbox: bb(TB.x0, TB.y0, TB.x1, TB.y1, 12), t: IN(Q.loop11[0], .25), out: OUT(Q.flipB[0], .2), draw(k) { tile26(k, TB.x0, TB.y0, TB.x1, TB.y1, 'gio', { on: false, ix: (TB.x0 + TB.x1) / 2, sc: 1.2 }); } });
part({ id: 'q11', bbox: bb(590, 800, 730, 1020, 14), t: IN(Q.q11[0], .3), out: OUT(Q.person11[0], .25), draw(k) { qMark(k, 660, 920, 3.0); } });
part({ id: 'person11', bbox: bb(680, 690, 820, 830, 14), t: IN(Q.person11[0], .3), out: OUT(Q.flipB[0], .2), draw(k) { person26(k, 750, 765, 54); } });
part({
  id: 'ledger11', bbox: bb(GB.LED.x0, GB.LED.y0, GB.LED.x1, GB.LED.y1, 18), t: IN(Q.ledger11[0], .3), out: OUT(Q.flipB[0], .2), draw(k) {
    const L = GB.LED; box26(k, L.x0, L.y0, L.x1, L.y1, null, { w: LW }); box26(k, L.x0 + 8, L.y0 + 8, L.x1 - 8, L.y1 - 8, null, { w: LT - 1.4 }); k.stroke([[L.x0 + 8, (L.y0 + L.y1) / 2], [L.x1 - 8, (L.y0 + L.y1) / 2]], LT + 1);
  },
});
part({ id: 'tickL', bbox: bb(L11x(), GB.LED.y0 + 18, L11x() + 60, GB.LED.y0 + 84, 12), t: IN(Q.ledger11[0] + .15, .25), out: OUT(Q.flipB[0], .2), draw(k) { checkMark(k, L11x() + 30, GB.LED.y0 + 50, 24); } });
part({ id: 'crossL', bbox: bb(L11x(), GB.LED.y0 + 116, L11x() + 60, GB.LED.y0 + 182, 14), t: IN(Q.mark11[0], .25), out: OUT(Q.flipB[0], .2), draw(k) { redX(k, L11x() + 30, GB.LED.y0 + 148, 18, 8); } });
part({ id: 'link11', bbox: bb(515, 940, 625, 1050, 14), t: IN(Q.link11[0], .3), out: OUT(Q.flipB[0], .2), draw(k) { dashPoly26(k, [[GB.LED.x0 - 8, 1040], [575, 1010], [544, 985]], 6, 14, 9); k.shape([[530, 968], [560, 970], [548, 998]], 'K', { w: LT - 1, sharp: true }); } });
part({
  id: 'loop11', bbox: bb(210, 1170, 380, 1300, 14), t: IN(Q.loop11[0], .3), out: OUT(Q.flipB[0], .2), draw(k) {
    const pts = Array.from({ length: 31 }, (_, i) => { const a = 0.5 + i / 30 * Math.PI * 1.55; return [330 + Math.cos(a) * 56, 1235 + Math.sin(a) * 56]; });
    k.stroke(pts, LT + 4, { taper: [0, 0] });
    const [ex, ey] = pts[30], [px, py] = pts[28], d = Math.hypot(ex - px, ey - py) || 1, ux = (ex - px) / d, uy = (ey - py) / d;
    k.shape([[ex + ux * 18, ey + uy * 18], [ex - uy * 16, ey + ux * 16], [ex + uy * 16, ey - ux * 16]], 'K', { w: LT - 1, sharp: true });
  },
});
part({ id: 'tick11', bbox: bb(440, 1190, 540, 1280, 14), t: IN(Q.tick11[0], .25), out: OUT(Q.flipB[0], .2), draw(k) { checkMark(k, 490, 1235, 40); } });
function L11x() { return GB.LED.x1 - 90; }
