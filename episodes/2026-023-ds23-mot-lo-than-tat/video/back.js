// The back of the sheet (B7-B12) of ds23 "Một lò than tắt, cả làng đứng chờ": plain paper, black line and teal, vermilion only as thin frames / rings on what the voice is talking about.
//   B7 the chain of four boxes, red frames spread from the first one · B8 caller and slow part, three resources held (cells fill), the red frame, the unrelated part cracks ·
//   B9 the knife switch itself, then the state cards CLOSED and OPEN · B10 HALF-OPEN, the lantern probes, the two ways back (tick / cross) · B11 fail fast and fallback ·
//   B12 nobody stands guard; the switch counts by itself against a threshold; a wrong setting trips for nothing / reopens too soon.
// Parts: { id, bbox, t:[a,b] print-in, out:[a,b] wash-out, dyn:[a,b] (rebuilt every 8 fps inside this window), draw(k, t, P) }.
// Text lives in main.js (backTags): the plaques, labels and chips.   No digits on the diagrams except the words of the script. No units, no product names.
// What is drawn is exactly what the script says: a failure in one part makes the next parts fail (cascading); a caller waiting for a slow part keeps threads / connections / memory until they run out,
// and then an unrelated part fails too; circuit breaker = closed (calls pass, errors are counted) -> open (calls refused at once) -> half-open (a few trial calls) -> closed or open again;
// fail fast = the error comes early and cheap instead of waiting for the timeout; fallback = a substitute answer instead of the error; the switch is automatic, set by thresholds that can be wrong.
import { clamp } from '/core/lib.js';
import { LW, LT, ell, q } from './kit.js';
import { thickPoly } from './props4.js';
import { dashedInk } from './props9.js';
import { redRing13 } from './props13.js';
import { arrow10, hourglass, redArrow } from './props10.js';
import { thietIcon } from './props11.js';
import { clockIcon, bigCross, lantern } from './props4.js';
import { checkMark, crossMark } from './props.js';
import { stall5 } from './props5.js';
import { anvil } from './props.js';
import { CAST } from './cast.js';
import { Q } from './story.js';
import { icon20, frame20, cauDao23, cells23, tagPlank23 } from './props23.js';

const rev = (t, [a, b]) => clamp((t - a) / (b - a));
const bb = (x0, y0, x1, y1, m = 18) => [Math.floor(x0 - m), Math.floor(y0 - m), Math.ceil(x1 + m), Math.ceil(y1 + m)];
export const PARTS = [];
const part = p => PARTS.push(p);
const IN = (t, d = .25) => [t, t + d];
const OUT = (t, d = .26) => [t, t + d];
const cnt = (t, arr) => arr.filter(w => t >= w).length;
const redFrame = (k, x0, y0, x1, y1, w = 13) => { const m = 12; thickPoly(k, [[x0 - m, y0 - m], [x1 + m, y0 - m], [x1 + m, y1 + m], [x0 - m, y1 + m], [x0 - m, y0 - m - 4]], w, 'R'); };   // a red frame standing 15 px outside the ink frame, so the mis-registration never hides it
const card = (k, x0, y0, x1, y1) => frame20(k, x0, y0, x1, y1, LW + 1);

// ───────────── geometry shared with main.js (the words are set there) ─────────────
export const GB = {
  CH: { x0: 150, x1: 850, y0: [540, 730, 920, 1110], h: 120 },                      // B7 chain: four boxes
  B8: { call: [110, 520, 390, 660], slow: [610, 520, 890, 660], rowsX: 120, rowsY: [780, 890, 1000], cellX: 520, rows: [100, 725, 850, 1045], unrel: [300, 1130, 700, 1270] },
  ST: { x0: 110, x1: 770, y: [[500, 680], [810, 990], [1120, 1300]], loopX: 840 },  // B9-B10: CLOSED / OPEN / HALF-OPEN cards
  B11: { tag: [500, 470, 500, 160], chip: [500, 690], chip2: [500, 980] },
  B12: { chipY: 520, thiet: [300, 1130], cells: [110, 1050], pitch: 62, dao: [650, 1130, 1.7], clock: [830, 880] },
};
const ST = GB.ST, SY = i => (ST.y[i][0] + ST.y[i][1]) / 2;
const CLX = 380;   // x of the little switch inside a state card

// ───────────── B7: the chain; red frames spread box by box ─────────────
const ICONS7 = ['coal', 'anvil', 'wheel', 'stall'];
function box7(k, i) {
  const { x0, x1, y0, h } = GB.CH, y = y0[i];
  card(k, x0, y, x1, y + h);
  const cy = y + h / 2;
  if (ICONS7[i] === 'stall') stall5(k, 262, y + h - 10, .17); else if (ICONS7[i] === 'anvil') anvil(k, 262, y + h - 22, .95); else icon20(k, ICONS7[i], 262, cy + (ICONS7[i] === 'coal' ? 10 : 0), ICONS7[i] === 'wheel' ? .86 : .7);
}
[0, 1, 2, 3].forEach(i => {
  const { x0, x1, y0, h } = GB.CH;
  part({ id: 'b7_' + i, bbox: bb(x0, y0[i], x1, y0[i] + h, 24), t: IN(Q.box7[i], .25), out: OUT(Q.out8), draw(k) { box7(k, i); } });
  part({ id: 'r7_' + i, bbox: bb(x0, y0[i], x1, y0[i] + h, 40), t: IN(Q.red7[i], .25), out: OUT(Q.out8), draw(k) { redFrame(k, x0, y0[i], x1, y0[i] + h); } });
  if (i < 3) part({ id: 'a7_' + i, bbox: bb(480, y0[i] + h, 520, y0[i + 1], 14), t: IN(Q.box7[i + 1] + .1, .2), out: OUT(Q.out8), draw(k) { arrow10(k, 500, y0[i] + h + 17, 500, y0[i + 1] - 15, 9); } });
});

// ───────────── B8: the caller waits for the slow part and keeps its resources; they run out; an unrelated part fails ─────────────
const B8 = GB.B8;
part({ id: 'call8', bbox: bb(...B8.call, 24), t: IN(Q.callBox[0], .25), out: OUT(Q.out9), draw(k) { card(k, ...B8.call); anvil(k, 172, 636, .8); } });
part({ id: 'slow8', bbox: bb(...B8.slow, 24), t: IN(Q.slowBox[0], .25), out: OUT(Q.out9), draw(k) { card(k, ...B8.slow); icon20(k, 'coal', 668, 604, .55); } });
part({ id: 'arr8', bbox: bb(390, 560, 610, 620, 24), t: IN(Q.callArr[0], .25), out: OUT(Q.out9), draw(k) { arrow10(k, 405, 590, 595, 590, 10); } });
part({ id: 'hg8', bbox: bb(700, 400, 800, 510, 12), t: IN(Q.hg8[0], .25), out: OUT(Q.out9), draw(k) { hourglass(k, 750, 455, .6, 2); } });
part({ id: 'hgbig8', bbox: bb(400, 700, 600, 960, 14), t: IN(Q.hg8[0] + .15, .3), out: OUT(Q.res8[0] - .1), draw(k) { hourglass(k, 500, 830, 1.7, 2); } });
part({ id: 'hold8', bbox: bb(250, 660, 250, 725, 30), t: IN(Q.callArr[1], .25), out: OUT(Q.out9), draw(k) { arrow10(k, 250, 668, 250, 722, 10); } });
[0, 1, 2].forEach(i => part({
  id: 'res8_' + i, bbox: bb(B8.cellX - 8, B8.rowsY[i] - 32, B8.cellX + 5 * 56, B8.rowsY[i] + 32, 10), t: [Q.res8[i], Q.res8[i] + .05], out: OUT(Q.out9), dyn: [Q.res8[i], Q.fill8[4] + .1],
  draw(k, t) { cells23(k, B8.cellX, B8.rowsY[i], 5, Math.min(5, 1 + cnt(t, Q.fill8.slice(0, 4))), 46, 10); },
}));
part({ id: 'redRes8', bbox: bb(B8.rows[0], B8.rows[1], B8.rows[2], B8.rows[3], 40), t: IN(Q.redRes8[0], .3), out: OUT(Q.out9), draw(k) { redFrame(k, B8.rows[0], B8.rows[1], B8.rows[2], B8.rows[3], 11); } });
part({ id: 'dn8', bbox: bb(480, 1055, 520, 1128, 22), t: IN(Q.unrel8[0] - .15, .25), out: OUT(Q.out9), draw(k) { redArrow(k, 500, 1058, 500, 1124, 9); } });
part({ id: 'unrel8', bbox: bb(...B8.unrel, 40), t: IN(Q.unrel8[0], .3), out: OUT(Q.out9), draw(k) { card(k, ...B8.unrel); stall5(k, 500, 1262, .2); } });
part({
  id: 'crack8', bbox: bb(...B8.unrel, 40), t: IN(Q.crack8[0], .3), out: OUT(Q.out9),
  draw(k) { thickPoly(k, [[470, 1128], [494, 1178], [462, 1212], [506, 1272]], 11, 'R'); redFrame(k, ...B8.unrel, 11); },
});

// ───────────── B9: the knife switch itself, then the cards CLOSED / OPEN ─────────────
part({ id: 'bigdao', bbox: bb(380, 600, 700, 1100, 20), t: IN(Q.bigDao[0], .3), out: OUT(Q.bigDaoOff), draw(k) { cauDao23(k, 540, 1090, 2.4, { open: false }); } });
part({ id: 'cardC', bbox: bb(ST.x0, ST.y[0][0], ST.x1, ST.y[0][1], 24), t: IN(Q.r1[0], .3), out: OUT(Q.out11), draw(k) { card(k, ST.x0, ST.y[0][0], ST.x1, ST.y[0][1]); } });
part({ id: 'daoC', bbox: bb(CLX - 70, ST.y[0][0] + 4, CLX + 80, ST.y[0][1] - 4, 10), t: IN(Q.dao1[0], .25), out: OUT(Q.out11), draw(k) { cauDao23(k, CLX, ST.y[0][1] - 14, .8, { open: false }); } });
part({
  id: 'cntC', bbox: bb(480, SY(0) - 26, 740, SY(0) + 26, 8), t: [Q.cnt9[0] - .3, Q.cnt9[0] - .25], out: OUT(Q.out11), dyn: [Q.cnt9[0] - .3, Q.cnt9[2] + .1],
  draw(k, t) { cells23(k, 490, SY(0), 5, cnt(t, Q.cnt9), 40, 10); },
});
part({ id: 'arrCO', bbox: bb(280, ST.y[0][1], 320, ST.y[1][0], 14), t: IN(Q.arr12[0], .25), out: OUT(Q.out11), draw(k) { arrow10(k, 300, ST.y[0][1] + 16, 300, ST.y[1][0] - 14, 10); } });
part({ id: 'cardO', bbox: bb(ST.x0, ST.y[1][0], ST.x1, ST.y[1][1], 24), t: IN(Q.r2[0], .3), out: OUT(Q.out11), draw(k) { card(k, ST.x0, ST.y[1][0], ST.x1, ST.y[1][1]); } });
part({ id: 'daoO', bbox: bb(CLX - 70, ST.y[1][0] + 4, CLX + 110, ST.y[1][1] - 4, 10), t: IN(Q.dao2[0], .25), out: OUT(Q.out11), draw(k) { cauDao23(k, CLX, ST.y[1][1] - 14, .8, { open: true }); } });
part({ id: 'redO', bbox: bb(ST.x0, ST.y[1][0], ST.x1, ST.y[1][1], 40), t: IN(Q.redOpen[0], .3), out: OUT(Q.redOpenOut[0], .2), draw(k) { redFrame(k, ST.x0, ST.y[1][0], ST.x1, ST.y[1][1], 11); } });
part({ id: 'stop9', bbox: bb(500, ST.y[1][0] + 10, 730, ST.y[1][1] - 10, 8), t: IN(Q.stopArr[0], .25), out: OUT(Q.out11), draw(k) { arrow10(k, 520, SY(1) + 36, 700, SY(1) + 36, 7); k.stroke([[706, SY(1) + 12], [706, SY(1) + 60]], LT + 5); } });

// the request flow under the cards (Rèn -> switch -> Than): the switch is closed and calls pass; when it opens the call stops at the switch
const FL = { y: 1200, box: [[110, 1130, 330, 1270], [670, 1130, 890, 1270]], sw: [500, 1250, .75] };
GB.FL = FL;
part({
  id: 'flowbox', bbox: bb(110, 1120, 890, 1280, 16), t: IN(Q.flow9[0], .3), out: OUT(Q.flowOut),
  draw(k) { FL.box.forEach(b => card(k, ...b)); k.stroke([[330, FL.y], [FL.sw[0] - 34 * FL.sw[2], FL.y]], LT + 3, { taper: [0, 0] }); k.stroke([[FL.sw[0] + 34 * FL.sw[2], FL.y], [670, FL.y]], LT + 3, { taper: [0, 0] }); },
});
part({
  id: 'flowsw', bbox: bb(380, 1100, 640, 1280, 14), t: [Q.flow9[1], Q.flow9[1] + .05], out: OUT(Q.flowOut), dyn: [Q.flowOpen - .05, Q.flowOpen + .1],
  draw(k, t) {
    const open = t >= Q.flowOpen;
    cauDao23(k, FL.sw[0], FL.sw[1] + 4, FL.sw[2], { open });
    arrow10(k, 345, FL.y - 24, 420, FL.y - 24, 7);
    if (!open) arrow10(k, 580, FL.y - 24, 655, FL.y - 24, 7); else k.stroke([[438, FL.y - 44], [438, FL.y - 4]], LT + 6);
  },
});

// ───────────── B10: HALF-OPEN, the lantern, the two ways back ─────────────
part({ id: 'arrOH', bbox: bb(280, ST.y[1][1], 320, ST.y[2][0], 14), t: IN(Q.arr23[0], .25), out: OUT(Q.out11), draw(k) { arrow10(k, 300, ST.y[1][1] + 16, 300, ST.y[2][0] - 14, 10); } });
part({ id: 'cardH', bbox: bb(ST.x0, ST.y[2][0], ST.x1, ST.y[2][1], 24), t: IN(Q.r3[0], .3), out: OUT(Q.out11), draw(k) { card(k, ST.x0, ST.y[2][0], ST.x1, ST.y[2][1]); } });
part({ id: 'redH', bbox: bb(ST.x0, ST.y[2][0], ST.x1, ST.y[2][1], 40), t: IN(Q.redHalf[0], .3), out: OUT(Q.redHalfOut, .2), draw(k) { redFrame(k, ST.x0, ST.y[2][0], ST.x1, ST.y[2][1], 11); } });
part({ id: 'redC2', bbox: bb(ST.x0, ST.y[0][0], ST.x1, ST.y[0][1], 40), t: IN(Q.redClosed[0], .3), out: OUT(Q.redClosedOut, .2), draw(k) { redFrame(k, ST.x0, ST.y[0][0], ST.x1, ST.y[0][1], 11); } });
part({ id: 'redO2', bbox: bb(ST.x0, ST.y[1][0], ST.x1, ST.y[1][1], 40), t: IN(Q.redOpen2[0], .3), out: OUT(Q.out11), draw(k) { redFrame(k, ST.x0, ST.y[1][0], ST.x1, ST.y[1][1], 11); } });
part({
  id: 'probe10', bbox: bb(440, ST.y[2][0] + 4, 756, ST.y[2][1] - 4, 8), t: IN(Q.lamp10[0], .3), out: OUT(Q.out11), dyn: [Q.lamp10[0], Q.probe10[2] + .1],
  draw(k, t, P) {
    k.opt = {}; CAST.danNonLa.draw(k, 500, ST.y[2][1] - 12, .33, 1);
    lantern(k, 548, ST.y[2][0] + 26, 8, .45);
    const n = cnt(t, Q.probe10);
    for (let i = 0; i < n; i++) arrow10(k, 600 + i * 50 - 30, SY(2) + 6, 600 + i * 50 + 12, SY(2) + 6, 6);
  },
});
// the way back: success -> CLOSED (up the right side, with a tick); failure -> OPEN (short arrow up, with a cross)
part({
  id: 'ok10', bbox: bb(ST.x1, ST.y[0][0] + 20, ST.loopX + 60, SY(2) + 20, 22), t: IN(Q.okArr[0], .3), out: OUT(Q.out11),
  draw(k) {
    k.stroke([[ST.x1, SY(2)], [ST.loopX, SY(2)], [ST.loopX, SY(0)], [ST.x1 + 24, SY(0)]], LT + 4, { taper: [0, 0] });
    k.shape([[ST.x1 + 4, SY(0)], [ST.x1 + 36, SY(0) - 16], [ST.x1 + 36, SY(0) + 16]], 'K', { w: LT, sharp: true });
    checkMark(k, ST.loopX, (SY(0) + SY(2)) / 2, 30);
  },
});
part({
  id: 'fail10', bbox: bb(640, ST.y[1][1], 780, ST.y[2][0], 14), t: IN(Q.failArr[0], .3), out: OUT(Q.out11),
  draw(k) { arrow10(k, 650, ST.y[2][0] - 14, 650, ST.y[1][1] + 16, 10); crossMark(k, 730, (ST.y[1][1] + ST.y[2][0]) / 2, 26); },
});

// ───────────── B11: fail fast / fallback ─────────────
const B11 = GB.B11;
part({ id: 'tag11', bbox: bb(B11.tag[0] - 280, B11.tag[1] - 150, B11.tag[0] + 280, B11.tag[1] + 110, 14), t: IN(Q.tag11[0], .3), out: OUT(Q.out12), draw(k) { tagPlank23(k, B11.tag[0], B11.tag[1], B11.tag[2], B11.tag[3], B11.tag[1] - 120); } });
part({ id: 'ffarr', bbox: bb(480, 560, 520, 610, 14), t: IN(Q.ffArr[0], .25), out: OUT(Q.out12), draw(k) { arrow10(k, 500, 556, 500, 606, 9); } });
part({
  id: 'fast11', bbox: bb(120, 760, 400, 820, 14), t: IN(Q.fastBar[0], .25), out: OUT(Q.out12),
  draw(k) { k.stroke([[130, 790], [250, 790]], LT + 10, { taper: [.05, .05] }); k.dot('K', 256, 790, 12); },
});
part({
  id: 'slow11', bbox: bb(120, 830, 780, 890, 14), t: IN(Q.slowBar[0], .25), out: OUT(Q.out12),
  draw(k) { dashedInk(k, 130, 860, 720, 860, 8, 26, 14); },
});
part({ id: 'hg11', bbox: bb(740, 800, 860, 920, 10), t: IN(Q.hg11[0], .25), out: OUT(Q.out12), draw(k) { hourglass(k, 800, 858, .65, 1); } });
part({
  id: 'knife11', bbox: bb(100, 1040, 500, 1290, 16), t: IN(Q.knife11[0], .3), out: OUT(Q.out12),
  draw(k) {
    k.rect(110, 1215, 470, 1237, null, { w: LW - 1 }); k.stroke([[110, 1237], [110, 1215]], LW - 1.5, { taper: [0, 0] }); k.rect(140, 1237, 160, 1280, 'K', { w: LT }); k.rect(420, 1237, 440, 1280, 'K', { w: LT });
    icon20(k, 'knife', 290, 1168, 1.8);
  },
});
part({
  id: 'err11', bbox: bb(540, 1060, 840, 1240, 12), t: IN(Q.errTag11[0], .25), out: OUT(Q.out12),
  draw(k) { tagPlank23(k, 690, 1170, 230, 96, 1090); bigCross(k, 690, 1170, 36); },
});
part({ id: 'fbarr', bbox: bb(500, 1130, 580, 1200, 12), t: IN(Q.fbArr[0], .25), out: OUT(Q.out12), draw(k) { arrow10(k, 568, 1168, 500, 1168, 9); } });

// ───────────── B12: nobody stands guard; the switch counts by itself against a threshold; a wrong threshold trips for nothing; reopening too soon ─────────────
// ONE scene that changes: the counter (cells), the threshold flag and the switch. Closed 68.18 -> counts 1,2,3 -> the flag after 3 -> opens 70.30 (automatic) ->
// 71.15 the setting is wrong (flag after 1, one failure is enough) -> opens for nothing (red ring) -> 72.35 closes again too soon (clock, red ring).
const B12 = GB.B12;
const open12 = t => (t >= Q.trip12 && t < Q.reset12) || (t >= Q.mis12[1] && t < Q.hasty12[0]);
const cells12 = t => (t < Q.reset12 ? cnt(t, Q.cnt12) : 1);
const flagX = n => B12.cells[0] + n * B12.pitch - 5;
part({ id: 'thiet12', bbox: bb(150, 760, 460, 1130, 18), t: IN(Q.thiet12[0], .3), out: OUT(Q.thietOut), draw(k) { thietIcon(k, B12.thiet[0], B12.thiet[1], .95, 1); } });
part({ id: 'x12', bbox: bb(150, 760, 460, 1130, 18), t: IN(Q.x12[0], .3), out: OUT(Q.thietOut), draw(k) { bigCross(k, B12.thiet[0], B12.thiet[1] - 170, 100); } });
part({
  id: 'dao12', bbox: bb(B12.dao[0] - 130, B12.dao[1] - 330, B12.dao[0] + 130, B12.dao[1] + 6, 14), t: [Q.dao12[0], Q.dao12[0] + .25], out: OUT(Q.flipB[0], .2), dyn: [Q.dao12[0], Q.hasty12[0] + .15],
  draw(k, t) { cauDao23(k, B12.dao[0], B12.dao[1], B12.dao[2], { open: open12(t) }); },
});
part({
  id: 'cnt12', bbox: bb(B12.cells[0] - 6, B12.cells[1] - 40, B12.cells[0] + 5 * B12.pitch, B12.cells[1] + 40, 8), t: [Q.cnt12[0], Q.cnt12[0] + .05], out: OUT(Q.flipB[0], .2), dyn: [Q.cnt12[0], Q.reset12 + .15],
  draw(k, t) { cells23(k, B12.cells[0], B12.cells[1], 5, cells12(t), B12.pitch - 10, 10); },
});
part({ id: 'carr12', bbox: bb(B12.cells[0] + 5 * B12.pitch, B12.cells[1] - 30, B12.dao[0] - 120, B12.cells[1] + 30, 12), t: IN(Q.cnt12[0], .25), out: OUT(Q.flipB[0], .2), draw(k) { arrow10(k, B12.cells[0] + 5 * B12.pitch + 8, B12.cells[1], B12.dao[0] - 118, B12.cells[1], 8); } });
part({
  id: 'thr12', bbox: bb(B12.cells[0], B12.cells[1] - 100, B12.cells[0] + 5 * B12.pitch, B12.cells[1] + 56, 20), t: [Q.thresh12[0], Q.thresh12[0] + .05], out: OUT(Q.flipB[0], .2), dyn: [Q.thresh12[0], Q.reset12 + .15],
  draw(k, t) {
    const x = flagX(t < Q.reset12 ? 3 : 1), y = B12.cells[1];
    dashedInk(k, x, y - 66, x, y + 46, 6, 14, 8); k.shape([[x, y - 70], [x + 38, y - 56], [x, y - 42]], 'K', { w: LT, sharp: true });
  },
});
part({
  id: 'ring12', bbox: bb(B12.dao[0] - 150, B12.dao[1] - 330, B12.dao[0] + 150, B12.dao[1] + 10, 14), t: [Q.ring12[0], Q.ring12[0] + .05], out: OUT(Q.hasty12[0] - .02, .12), dyn: [Q.ring12[0], Q.ring12[1] + .05],
  draw(k, t) { redRing13(k, B12.dao[0], B12.dao[1] - 150, 112, 175, clamp((t - Q.ring12[0]) / .3), 9); },
});
part({ id: 'hasty12', bbox: bb(B12.clock[0] - 70, B12.clock[1] - 70, B12.clock[0] + 70, B12.clock[1] + 70, 14), t: IN(Q.hasty12[0], .3), out: OUT(Q.flipB[0], .2), draw(k) { clockIcon(k, B12.clock[0], B12.clock[1], 46, 0.5); } });
part({
  id: 'ring12b', bbox: bb(B12.clock[0] - 90, B12.clock[1] - 90, B12.clock[0] + 90, B12.clock[1] + 90, 14), t: [Q.ring12b[0], Q.ring12b[0] + .05], out: OUT(Q.flipB[0], .2), dyn: [Q.ring12b[0], Q.ring12b[1] + .05],
  draw(k, t) { redRing13(k, B12.clock[0], B12.clock[1], 68, 68, clamp((t - Q.ring12b[0]) / .3), 9); },
});
