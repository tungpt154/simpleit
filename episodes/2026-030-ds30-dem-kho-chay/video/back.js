// The back of the sheet (B7-B12) of ds30 "Đêm kho lương cháy": plain paper, black line and teal, ONE red accent at a time:
//   B7 the red lightning on the database · B8 the red crosses on the deleted line, then the red ring of fire round both · B9 the red fire on the village side only ·
//   B10 the red flame (the disaster) on the timeline · B11 the red check mark on the restored database · B12 the red damaged moment.
// Parts: { id, bbox, t:[a,b] print-in, out:[a,b] wash-out, dyn:[a,b] (rebuilt every 8 fps inside this window), draw(k, t, P) }.
// Text lives in main.js (backTags): the plaques, labels and chips.   No digits on the diagrams. No units, no product names.
// What is drawn is exactly what the script says: backup = a copy; disaster recovery = coming back after a disaster; a replica follows the main book (a deleted line is deleted in the replica too);
// a backup is a point-in-time copy kept far away (offsite); RPO = how much data may be lost, counted from the last copy; RTO = how long the stop may last; test the restore;
// machines can back up almost continuously, but damaged or deleted data means going back to an earlier moment, and recovery always takes time. The intervals and the counts of ticks/lines are pictures, not figures.
import { clamp, lerp } from '/core/lib.js';
import { LW, LT, ell, q } from './kit.js';
import { thickPoly, lightning } from './props4.js';
import { slimArrow } from './props8.js';
import { arrow10, hourglass, miniRoof10 } from './props10.js';
import { khoLuong13, songNuoc13 } from './props13.js';
import { qMark } from './props.js';
import { Q } from './story.js';
import { syncLink25, snap30, db30, redFlame30, axis30, bracket30, bigCheck30, strip30, hom30, elbow30, bridge30 } from './props30.js';
import { slotY } from './props9.js';

const rev = (t, [a, b]) => clamp((t - a) / (b - a));
const bb = (x0, y0, x1, y1, m = 18) => [Math.floor(x0 - m), Math.floor(y0 - m), Math.ceil(x1 + m), Math.ceil(y1 + m)];
export const PARTS = [];
const part = p => PARTS.push(p);
const IN = (t, d = .25) => [t, t + d];
const OUT = (t, d = .26) => [t, t + d];
const redX = (k, x, y, r = 30) => { thickPoly(k, [[x - r, y - r], [x + r, y + r]], 10, 'R'); thickPoly(k, [[x + r, y - r], [x - r, y + r]], 10, 'R'); };

// ───────────── B7: the database (the village book) is copied; lightning strikes it; the copy brings it back ─────────────
const DB7 = { x0: 100, y0: 650, x1: 400, y1: 1090 };
const SN7 = [700, 880, 1060], SNX = 790;
part({
  id: 'db7', bbox: bb(DB7.x0, DB7.y0, DB7.x1, DB7.y1 + 10, 24), t: IN(Q.db7[0], .3), out: OUT(Q.out8), dyn: [Q.ghostDb7[0] - .1, Q.db7b[0] + .4],
  draw(k, t) { const st = t >= Q.db7b[0] ? 'lit' : t >= Q.ghostDb7[0] ? 'ghost' : 'normal'; db30(k, DB7.x0, DB7.y0, DB7.x1, DB7.y1, { state: st, mask: [1, 1, 1, 1, 1] }); },
});
SN7.forEach((cy, i) => {
  part({ id: 'snap7' + i, bbox: bb(SNX - 80, cy - 90, SNX + 80, cy + 90, 10), t: IN(Q.copy7[i], .25), out: OUT(Q.out8), draw(k) { snap30(k, SNX, cy, [.5, 2.1, 4.0][i], 1.35); } });
  part({ id: 'arr7' + i, bbox: bb(412, cy - 30, SNX - 80, cy + 30, 8), t: IN(Q.arr7[i], .2), out: OUT(Q.out8), draw(k) { arrow10(k, 420, cy, SNX - 92, cy, 9); } });
});
part({ id: 'bolt7', bbox: bb(300, 550, 450, 900, 20), t: IN(Q.bolt7[0], .3), out: OUT(Q.arrBack7[0] - .1), draw(k) { lightning(k, 330, 570, 1.05); } });
part({ id: 'back7', bbox: bb(230, 1100, SNX + 20, 1260, 24), t: IN(Q.arrBack7[0], .35), out: OUT(Q.out8), draw(k) { elbow30(k, [[SNX, 1160], [SNX, 1236], [250, 1236], [250, 1112]], 9); } });

// ───────────── B8: a replica follows the main book — a deleted line is deleted in the replica too; one ring of fire round both ─────────────
const M8 = { x0: 100, y0: 670, x1: 340, y1: 1080 }, R8 = { x0: 640, y0: 670, x1: 880, y1: 1080 };
const maskAt = (t, tg) => [1, 1, t >= tg ? 0 : 1, 1, 1];
part({ id: 'main8', bbox: bb(M8.x0, M8.y0, M8.x1, M8.y1 + 10, 24), t: IN(Q.main8[0], .3), out: OUT(Q.out9), dyn: [Q.gone8a - .1, Q.gone8a + .3], draw(k, t) { db30(k, M8.x0, M8.y0, M8.x1, M8.y1, { mask: maskAt(t, Q.gone8a) }); } });
part({ id: 'rep8', bbox: bb(R8.x0, R8.y0, R8.x1, R8.y1 + 10, 24), t: IN(Q.rep8[0], .3), out: OUT(Q.out9), dyn: [Q.gone8b - .1, Q.gone8b + .3], draw(k, t) { db30(k, R8.x0, R8.y0, R8.x1, R8.y1, { mask: maskAt(t, Q.gone8b) }); } });
part({ id: 'din8', bbox: bb(670, 500, 850, 640, 14), t: IN(Q.din8[0], .25), out: OUT(Q.out9), draw(k) { miniRoof10(k, 760, 536, 170, 'dinh'); } });
part({ id: 'link8', bbox: bb(350, 840, 632, 900, 16), t: IN(Q.link8[0], .3), out: OUT(Q.out9), draw(k) { syncLink25(k, 354, 870, 626, 870); } });
part({ id: 'xa8', bbox: bb(150, slotY(M8.y1, 2) - 30, 290, slotY(M8.y1, 2) + 30, 10), t: IN(Q.x8a[0], .25), out: OUT(Q.x8b[0] - .1), draw(k) { redX(k, 220, slotY(M8.y1, 2), 22); } });
part({ id: 'flow8', bbox: bb(350, 1010, 632, 1070, 12), t: IN(Q.flow8[0], .3), out: OUT(Q.out9), draw(k) { arrow10(k, 354, 1040, 626, 1040, 9); } });
part({ id: 'xb8', bbox: bb(690, slotY(R8.y1, 2) - 30, 830, slotY(R8.y1, 2) + 30, 10), t: IN(Q.x8b[0], .25), out: OUT(Q.ring8[0] - .1), draw(k) { redX(k, 760, slotY(R8.y1, 2), 22); } });
part({ id: 'glass8', bbox: bb(430, 920, 550, 1000, 10), t: IN(Q.glass8[0], .25), out: OUT(Q.out9), draw(k) { hourglass(k, 490, 950, .56, 2); } });
part({
  id: 'ring8', bbox: bb(60, 540, 900, 1140, 24), t: IN(Q.ring8[0], .3), out: OUT(Q.out9),
  draw(k) {
    thickPoly(k, [[72, 630], [890, 630]], 10, 'R'); thickPoly(k, [[890, 630], [890, 1136]], 10, 'R'); thickPoly(k, [[890, 1136], [72, 1136]], 10, 'R'); thickPoly(k, [[72, 1136], [72, 630]], 10, 'R');
    [150, 300, 460, 600].forEach((x, i) => redFlame30(k, x, 630, .55, i));
  },
});

// ───────────── B9: point-in-time copies, far away: a chest on the other bank (offsite); the fire stays on the village side ─────────────
part({ id: 'dbv9', bbox: bb(80, 760, 340, 1090, 24), t: IN(Q.db9[0], .3), out: OUT(Q.out10), draw(k) { db30(k, 90, 770, 330, 1090, { mask: [1, 1, 1, 1, 1] }); } });
[0, 1, 2].forEach(i => part({ id: 'snap9' + i, bbox: bb(230 + i * 220 - 90, 430, 230 + i * 220 + 90, 630, 10), t: IN(Q.snaps9[i], .25), out: OUT(Q.out10), draw(k) { snap30(k, 230 + i * 220, 530, [.4, 1.7, 3.3][i], 1.45); } }));
part({ id: 'river9', bbox: bb(300, 1040, 640, 1280, 12), t: IN(Q.bridge9[0], .3), out: OUT(Q.out10), draw(k) { songNuoc13(k, 350, 590, 1100, 1270, 0, 0); bridge30(k, 310, 630, 1080); } });
part({ id: 'chest9', bbox: bb(650, 860, 900, 1100, 20), t: IN(Q.chest9[0], .3), out: OUT(Q.out10), draw(k) { hom30(k, 770, 1090, 1.15, { open: true, book: false }); snap30(k, 770, 960, 1.6, .7); } });
part({ id: 'fire9', bbox: bb(70, 620, 340, 800, 20), t: IN(Q.fire9[0], .3), out: OUT(Q.out10), draw(k) { [140, 250].forEach((x, i) => redFlame30(k, x, 774, .95, i)); } });

// ───────────── B10: the timeline: last copy → disaster → store open again. RPO = the first interval, RTO = the second ─────────────
const AX = 860, X_COPY = 300, X_FIRE = 570, X_OPEN = 790;
part({ id: 'axis10', bbox: bb(80, AX - 30, 900, AX + 30, 8), t: IN(Q.axis10[0], .3), out: OUT(Q.out11), draw(k) { axis30(k, 90, 880, AX); } });
part({ id: 'boom10', bbox: bb(490, 640, 650, AX + 20, 14), t: IN(Q.boom10[0], .3), out: OUT(Q.out11), draw(k) { redFlame30(k, X_FIRE, AX - 8, 1.15, 0); } });
part({
  id: 'last10', bbox: bb(60, 560, 400, AX + 20, 16), t: IN(Q.last10[0], .3), out: OUT(Q.out11), dyn: [Q.sparse10[0], Q.sparse10[1]],
  draw(k, t) { const x = lerp(X_COPY, 160, clamp((t - Q.sparse10[0]) / .9)); snap30(k, x, 700, 1.2, 1.35); k.stroke([[x, 790], [x, AX]], LT + 2, { taper: [0, 0] }); },
});
part({
  id: 'rpoBr10', bbox: bb(110, AX + 20, 620, AX + 100, 12), t: IN(Q.rpoBr[0], .3), out: OUT(Q.out11), dyn: [Q.sparse10[0], Q.sparse10[1]],
  draw(k, t) { const x = lerp(X_COPY, 160, clamp((t - Q.sparse10[0]) / .9)); bracket30(k, x, X_FIRE - 12, AX + 62, 8); },
});
part({ id: 'open10', bbox: bb(690, 700, 890, AX + 20, 14), t: IN(Q.rto10[0], .3), out: OUT(Q.out11), draw(k) { khoLuong13(k, X_OPEN + 20, AX - 6, .32); } });
part({ id: 'rtoBr10', bbox: bb(550, AX + 20, 830, AX + 100, 12), t: IN(Q.rtoBr[0], .3), out: OUT(Q.out11), draw(k) { bracket30(k, X_FIRE + 12, X_OPEN + 20, AX + 62, 8); } });

// ───────────── B11: test the restore: the chest of the copy → open it again → the database is whole and lit ─────────────
part({ id: 'chest11', bbox: bb(60, 820, 420, 1100, 20), t: IN(Q.chest11[0], .3), out: OUT(Q.out12), draw(k) { hom30(k, 240, 1090, 1.7, { open: false }); } });
part({ id: 'arrR11', bbox: bb(400, 870, 560, 950, 10), t: IN(Q.arrR11[0], .25), out: OUT(Q.out12), draw(k) { arrow10(k, 408, 910, 548, 910, 11); } });
part({
  id: 'db11', bbox: bb(560, 650, 880, 1110, 24), t: IN(Q.db11[0], .3), out: OUT(Q.out12), dyn: [Q.lit11, Q.lit11 + .3],
  draw(k, t) { db30(k, 580, 670, 880, 1110, { state: t >= Q.lit11 ? 'lit' : 'normal', mask: [1, 1, 1, 1, 1] }); },
});
part({ id: 'qm11', bbox: bb(130, 680, 350, 860, 10), t: IN(Q.qm11[0], .25), out: OUT(Q.lit11 - .1), draw(k) { qMark(k, 240, 810, 1.9); } });
part({ id: 'tick11', bbox: bb(610, 600, 850, 800, 20), t: IN(Q.tick11[0], .3), out: OUT(Q.out12), draw(k) { bigCheck30(k, 730, 720, 80, 'R'); } });

// ───────────── B12: a machine can back up almost all the time; damaged data → go back to an earlier moment; recovery takes time ─────────────
const SX0 = 110, SX1 = 870, SY = 700, SN = 40, BAD = 31, GOOD = 22;
const tickX = i => lerp(SX0, SX1, i / (SN - 1));
part({
  id: 'strip12', bbox: bb(SX0 - 20, SY - 40, SX1 + 20, SY + 60, 10), t: IN(Q.coarse12[0], .15), out: OUT(Q.flipB[0], .2), dyn: [Q.coarse12[0], Q.strip12[1]],
  draw(k, t) {   // first the village's way (a few far-apart copies), then the machine's: ticks fill the gaps from left to right
    const u = clamp((t - Q.strip12[0]) / (Q.strip12[1] - Q.strip12[0]));
    for (let i = 0; i < SN; i++) {
      const coarse = i % 10 === 0, x = tickX(i);
      if (coarse) k.stroke([[x, SY - 30], [x, SY + 30]], LT + 5, { taper: [.1, .1] });
      else if (i / (SN - 1) <= u) k.stroke([[x, SY - 25], [x, SY + 25]], LT + 1, { taper: [.1, .1] });
    }
    k.stroke([[SX0 - 14, SY + 33], [SX1 + 14, SY + 33]], LT + 2);
  },
});
part({ id: 'bad12', bbox: bb(tickX(BAD) - 40, SY - 70, tickX(BAD) + 40, SY + 40, 14), t: IN(Q.bad12[0], .25), out: OUT(Q.flipB[0], .2), draw(k) { thickPoly(k, [[tickX(BAD), SY - 34], [tickX(BAD), SY + 34]], 12, 'R'); redX(k, tickX(BAD), SY - 62, 18); } });
part({ id: 'back12', bbox: bb(tickX(GOOD) - 30, SY + 40, tickX(BAD) + 30, SY + 150, 14), t: IN(Q.back12[0], .4), out: OUT(Q.flipB[0], .2), draw(k) { elbow30(k, [[tickX(BAD), SY + 50], [tickX(BAD), SY + 112], [tickX(GOOD), SY + 112], [tickX(GOOD), SY + 52]], 8); } });
part({ id: 'good12', bbox: bb(tickX(GOOD) - 40, SY - 70, tickX(GOOD) + 40, SY + 40, 14), t: IN(Q.good12[0], .25), out: OUT(Q.flipB[0], .2), draw(k) { thickPoly(k, [[tickX(GOOD), SY - 34], [tickX(GOOD), SY + 34]], 12, 'G'); k.shape(ell(tickX(GOOD), SY - 58, 19, 19, 14), null, { w: LT + 1 }); k.stroke([[tickX(GOOD) - 9, SY - 58], [tickX(GOOD) - 2, SY - 50], [tickX(GOOD) + 11, SY - 67]], LT + 2); } });
part({ id: 'glass12', bbox: bb(470, 970, 610, 1110, 10), t: IN(Q.glass12[0], .25), out: OUT(Q.flipB[0], .2), draw(k) { hourglass(k, 540, 1040, .8, 2); } });
