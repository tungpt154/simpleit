// The back of the sheet (B7-B12) of ds17 "Bảng giá nói dối": plain paper, black line and teal, ONE red accent at a time:
//   B7 the red X on the old line in the Cache · B9 the red ring round the stale line · B10 none (ink) · B11 (a) the red X on the Cache line, (b) the red write arrow · B12 the red strike on the line copied back.
// Parts: { id, bbox, t:[a,b] print-in, out:[a,b] wash-out, dyn:[a,b] (rebuilt every 8 fps inside this window), draw(k, t, P) }.
// Text lives in main.js (backTags): the labels, the quote card, the chip.   No digits on the diagrams: every "price" is a picture (tally strokes). No product names.
// What is drawn is exactly what the script says: the Cache holds a copy of a line of the Database (the store); when the Database line changes the old Cache line is removed (invalidated);
// stale = the copy no longer matches (yellowed); TTL = the copy expires after a time (short -> many trips to the Database, long -> stale for long);
// invalidate on write = write the Database first, then remove the Cache entry; write-through = one write updates both (fresh at once, slower write);
// order: update the Database BEFORE removing the Cache entry; the reverse order lets the old line be copied back.
import { lerp, clamp, ss } from '/core/lib.js';
import { LW, LT, ell, q } from './kit.js';
import { Q } from './story.js';
import { thickPoly } from './props4.js';
import { tally } from './props.js';
import { dashedInk } from './props9.js';
import { hourglass, arrow10 } from './props10.js';
import { bigXR13, bigX13, khoLuong13 } from './props13.js';
import { hopSoDo16, hopRowPos, tallyW, tallyFaint16, copyArrow16, frame16 } from './props16.js';
import { slider17, mui17 } from './props17.js';
import { slimArrow } from './props8.js';

const rev = (t, [a, b]) => clamp((t - a) / (b - a));
const bb = (x0, y0, x1, y1, m = 18) => [Math.floor(x0 - m), Math.floor(y0 - m), Math.ceil(x1 + m), Math.ceil(y1 + m)];
export const PARTS = [];
const part = p => PARTS.push(p);
const IN = (t, d = .25) => [t, t + d];
const cnt = (t, arr) => arr.filter(w => t >= w).length;

export const GB = {
  C7: { x0: 290, y0: 540, x1: 670, y1: 720 }, D7: { x0: 290, y0: 1000, x1: 670, y1: 1180 },
  C10: { x0: 130, y0: 500, x1: 520, y1: 680 }, HG10: { x: 710, y: 590 }, SL10: { x0: 130, x1: 880, y: 800 }, K10: { cx: 270, by: 1240 }, B10: { x0: 600, y0: 950, x1: 830, y1: 1130 },
  CA: { x0: 80, y0: 560, x1: 440, y1: 740 }, DA: { x0: 540, y0: 560, x1: 900, y1: 740 }, CB: { x0: 80, y0: 1030, x1: 440, y1: 1210 }, DBb: { x0: 540, y0: 1030, x1: 900, y1: 1210 },
  C12: { x0: 290, y0: 660, x1: 670, y1: 840 }, D12: { x0: 290, y0: 990, x1: 670, y1: 1170 },
};
const { C7, D7, C10, HG10, SL10, K10, B10, CA, DA, CB, DBb, C12, D12 } = GB;

// a labelled box (Cache / Database) with ONE price row of `n` strokes. yellow = a patch under the stale line, faint = pale (expired) line, dashed = an empty slot, none = no row yet
function box17(k, kind, b, { n = 4, row = true, yellow = false, faint = false, dashed = false } = {}) {
  hopSoDo16(k, b.x0, b.y0, b.x1, b.y1, { kind, rows: [] });
  if (!row) return;
  const { tx, cy } = hopRowPos(b.x0, b.y0, b.x1, b.y1, 0, 1), s = 1.0;
  if (dashed) { dashedInk(k, tx, cy + 20, tx + 120, cy + 20, 5, 12, 10); return; }
  if (yellow) k.shape([[tx - 22, cy - 34], [tx + tallyW(n, s) + 22, cy - 34], [tx + tallyW(n, s) + 22, cy + 34], [tx - 22, cy + 34]], 'Y', { line: false, sharp: true });
  (faint ? tallyFaint16 : tally)(k, tx, cy, n, s);
}
const rowC = (b, n) => { const { tx, cy } = hopRowPos(b.x0, b.y0, b.x1, b.y1, 0, 1); return { cx: tx + tallyW(n, 1.0) / 2, cy }; };

// ───────────── B7: Cache keeps the OLD line (4), Database has the NEW line (7); a red X on the old line ─────────────
part({ id: 'cache7', bbox: bb(C7.x0, C7.y0, C7.x1, C7.y1, 24), t: IN(Q.cacheBox7[0], .3), out: [Q.out7, Q.out7 + .26], dyn: [Q.rows7[0], Q.rows7[0] + .05], draw(k, t) { box17(k, 'cache', C7, { row: t >= Q.rows7[0] }); } });
part({ id: 'db7', bbox: bb(D7.x0, D7.y0, D7.x1, D7.y1, 24), t: IN(Q.dbBox7[0], .3), out: [Q.out7, Q.out7 + .26], dyn: [Q.rows7[0], Q.rows7[0] + .05], draw(k, t) { box17(k, 'db', D7, { n: 7, row: t >= Q.rows7[0] }); } });
part({ id: 'copy7', bbox: bb(440, 725, 520, 1000, 14), t: [Q.copy7[0], Q.copy7[0] + .05], out: [Q.out7, Q.out7 + .26], draw(k) { copyArrow16(k, 480, 990, 480, 730); } });
part({ id: 'x7', bbox: bb(400, 600, 520, 720, 14), t: IN(Q.x7[0], .3), out: [Q.out7, Q.out7 + .26], draw(k) { const c = rowC(C7, 4); bigXR13(k, c.cx - 36, c.cy - 36, c.cx + 36, c.cy + 36, 11); } });

// ───────────── B9: stale = the copy no longer matches: the Cache line is yellowed and is handed out; red ring ─────────────
part({ id: 'cache9', bbox: bb(C7.x0, C7.y0, C7.x1, C7.y1, 24), t: IN(Q.boxes9[0], .3), out: [Q.out9, Q.out9 + .26], dyn: [Q.rows9[0], Q.yellow9[1] + .05], draw(k, t) { box17(k, 'cache', C7, { row: t >= Q.rows9[0], yellow: t >= Q.yellow9[0] }); } });
part({ id: 'db9', bbox: bb(D7.x0, D7.y0, D7.x1, D7.y1, 24), t: IN(Q.boxes9[0] + .05, .3), out: [Q.out9, Q.out9 + .26], dyn: [Q.rows9[0], Q.rows9[0] + .05], draw(k, t) { box17(k, 'db', D7, { n: 7, row: t >= Q.rows9[0] }); } });
part({ id: 'copy9', bbox: bb(440, 725, 520, 1000, 14), t: [Q.copy9[0], Q.copy9[0] + .05], out: [Q.out9, Q.out9 + .26], draw(k) { copyArrow16(k, 480, 990, 480, 730); } });
part({ id: 'give9', bbox: bb(670, 590, 830, 670, 14), t: IN(Q.out9arrow[0], .3), out: [Q.out9, Q.out9 + .26], draw(k) { arrow10(k, 684, 630, 820, 630, 10); } });
part({ id: 'ring9', bbox: bb(380, 590, 540, 710, 14), t: [Q.ring9[0], Q.ring9[0] + .05], out: [Q.out9, Q.out9 + .26], dyn: [Q.ring9[0], Q.ring9[0] + .35],
  draw(k, t) { const c = rowC(C7, 4), f = rev(t, [Q.ring9[0], Q.ring9[0] + .3]), n = Math.round(f * 44); if (n < 2) return; thickPoly(k, Array.from({ length: n + 1 }, (_, i) => { const a = -Math.PI / 2 + i / 44 * Math.PI * 2; return [c.cx + Math.cos(a) * 78, c.cy + Math.sin(a) * 52]; }), 8, 'R'); } });

// ───────────── B10: TTL. The copy expires after a time (hourglass), then the slider: short -> many trips to the store, long -> the old number stays long ─────────────
part({ id: 'cache10', bbox: bb(C10.x0, C10.y0, C10.x1, C10.y1, 24), t: IN(Q.cache10[0], .3), out: [Q.out10, Q.out10 + .26], dyn: [Q.faint10, Q.faint10 + .05], draw(k, t) { box17(k, 'cache', C10, { faint: t >= Q.faint10 }); } });
part({ id: 'hg10', bbox: bb(HG10.x - 70, HG10.y - 100, HG10.x + 70, HG10.y + 100, 14), t: IN(Q.hg10[0], .3), out: [Q.out10, Q.out10 + .26], dyn: [Q.sand10[0] - .1, Q.sand10[3] + .1], draw(k, t) { hourglass(k, HG10.x, HG10.y, 1.0, Math.max(0, 3 - cnt(t, Q.sand10))); } });
part({ id: 'slider10', bbox: bb(SL10.x0, SL10.y - 50, SL10.x1, SL10.y + 50, 14), t: [Q.slider10[0], Q.slider10[0] + .05], out: [Q.out10, Q.out10 + .26], dyn: [Q.slider10[0], Q.knob10[1] + .1],
  draw(k, t) { slider17(k, SL10.x0, SL10.x1, SL10.y, rev(t, Q.knob10), { draw: rev(t, Q.slider10) }); } });
const AX = Array.from({ length: 11 }, (_, i) => 80 + i * 36);
part({ id: 'arr10', bbox: [40, 860, 480, 1110], t: [Q.arr10[0], Q.arr10[0] + .05], out: [Q.out10, Q.out10 + .26], dyn: [Q.arr10[0], Q.arr10[4] + .1], draw(k, t) { mui17(k, AX, 900, 1100, cnt(t, Q.arr10) * 2 + 1); } });
part({ id: 'kho10', bbox: bb(K10.cx - 100, K10.by - 110, K10.cx + 100, K10.by, 14), t: IN(Q.short10[0] + .1, .3), out: [Q.out10, Q.out10 + .26], draw(k) { khoLuong13(k, K10.cx, K10.by, .46); } });
part({ id: 'board10', bbox: bb(B10.x0, B10.y0, B10.x1 + 10, 1245, 14), t: IN(Q.board10[0], .3), out: [Q.out10, Q.out10 + .26], dyn: [Q.yel10[0], Q.yel10[0] + .05],
  draw(k, t) { [B10.x0 + 40, B10.x1 - 40].forEach(x => k.stroke([[x, B10.y1], [x, 1240]], LT + 2)); frame16(k, B10.x0, B10.y0, B10.x1, B10.y1, LW + 1); k.rect(B10.x0, B10.y0, B10.x0 + 13, B10.y1, 'G', { w: LW - 2 }); k.rect(B10.x1 - 13, B10.y0, B10.x1, B10.y1, 'G', { w: LW - 2 });
    const cx = (B10.x0 + B10.x1) / 2, cy = (B10.y0 + B10.y1) / 2, s = 1.3, w = tallyW(4, s); if (t >= Q.yel10[0]) k.shape([[cx - w / 2 - 24, cy - 44], [cx + w / 2 + 24, cy - 44], [cx + w / 2 + 24, cy + 44], [cx - w / 2 - 24, cy + 44]], 'Y', { line: false, sharp: true }); tally(k, cx - w / 2, cy, 4, s); } });

// ───────────── B11 (a): invalidate on write: write the Database first (4 -> 7), then remove the Cache entry ─────────────
part({ id: 'ca11', bbox: bb(CA.x0, CA.y0, CA.x1, CA.y1, 24), t: IN(Q.a11[0], .3), out: [Q.out11, Q.out11 + .26], dyn: [Q.x11[0], Q.x11[0] + .05], draw(k, t) { box17(k, 'cache', CA, { dashed: t >= Q.x11[0], row: true }); } });
part({ id: 'da11', bbox: bb(DA.x0, DA.y0, DA.x1, DA.y1, 24), t: IN(Q.a11[0] + .05, .3), out: [Q.out11, Q.out11 + .26], dyn: [Q.strike11, Q.new11[2] + .1],
  draw(k, t) { const st = t < Q.strike11 ? 0 : t < Q.new11[0] ? 1 : 2, { tx, cy } = hopRowPos(DA.x0, DA.y0, DA.x1, DA.y1, 0, 1);
    box17(k, 'db', DA, { n: st < 2 ? 4 : 7, row: true }); if (st === 1) k.stroke([[tx - 8, cy + 26], [tx + tallyW(4, 1.0) + 8, cy - 26]], LT + 4, { taper: [.1, .1] }); } });
part({ id: 'win11', bbox: bb(790, 440, 850, 560, 14), t: IN(Q.win11[0], .3), out: [Q.out11, Q.out11 + .26], draw(k) { arrow10(k, 820, 452, 820, 552, 11); } });
part({ id: 'x11red', bbox: bb(200, 600, 340, 740, 14), t: IN(Q.x11[0], .3), out: [Q.aRed, Q.aRed + .05], draw(k) { const c = rowC(CA, 4); bigXR13(k, c.cx - 36, c.cy - 36, c.cx + 36, c.cy + 36, 11); } });
part({ id: 'x11ink', bbox: bb(200, 600, 340, 740, 14), t: [Q.aRed, Q.aRed + .05], out: [Q.out11, Q.out11 + .26], draw(k) { const c = rowC(CA, 4); bigX13(k, c.cx - 36, c.cy - 36, c.cx + 36, c.cy + 36, 9); } });
// ───── (b) write-through: ONE write updates both, fresh at once; the write is slower (hourglass) ─────
part({ id: 'cb11', bbox: bb(CB.x0, CB.y0, CB.x1, CB.y1, 24), t: IN(Q.b11[0], .3), out: [Q.out11, Q.out11 + .26], dyn: [Q.rows11[0], Q.rows11[0] + .05], draw(k, t) { box17(k, 'cache', CB, { n: t >= Q.rows11[0] ? 7 : 4 }); } });
part({ id: 'db11', bbox: bb(DBb.x0, DBb.y0, DBb.x1, DBb.y1, 24), t: IN(Q.b11[0] + .05, .3), out: [Q.out11, Q.out11 + .26], dyn: [Q.rows11[0], Q.rows11[0] + .05], draw(k, t) { box17(k, 'db', DBb, { n: t >= Q.rows11[0] ? 7 : 4 }); } });
part({ id: 'stem11', bbox: bb(470, 920, 510, 1000, 14), t: IN(Q.stem11[0], .3), out: [Q.out11, Q.out11 + .26], draw(k) { thickPoly(k, [[490, 930], [490, 990]], 12, 'R'); } });
part({ id: 'branch11', bbox: bb(240, 975, 740, 1030, 18), t: IN(Q.branch11[0], .3), out: [Q.out11, Q.out11 + .26], draw(k) {
  thickPoly(k, [[490, 984], [260, 984], [260, 1002]], 12, 'R'); thickPoly(k, [[490, 984], [720, 984], [720, 1002]], 12, 'R');
  [260, 720].forEach(x => k.shape([[x, 1026], [x - 18, 1000], [x + 18, 1000]], 'R', { w: LT - 1.5, sharp: true })); } });
part({ id: 'hg11', bbox: bb(450, 1060, 530, 1190, 12), t: IN(Q.stem11[0] + .1, .3), out: [Q.out11, Q.out11 + .26], dyn: [Q.hg11[0] - .1, Q.hg11[3] + .1], draw(k, t) { hourglass(k, 490, 1118, .6, Math.max(0, 3 - cnt(t, Q.hg11))); } });

// ───────────── B12: wrong order. The Cache line is removed first, the Database is still old, the old line is copied back, then the Database changes: the Cache keeps the old line (red strike) ─────────────
part({ id: 'c12', bbox: bb(C12.x0, C12.y0, C12.x1, C12.y1, 24), t: IN(Q.boxes12[0], .3), out: [Q.flipB[0] - .1, Q.flipB[0]], dyn: [Q.wipe12[0], Q.old12[1] + .05],
  draw(k, t) { box17(k, 'cache', C12, { dashed: t >= Q.wipe12[0] && t < Q.old12[0] }); } });
part({ id: 'd12', bbox: bb(D12.x0, D12.y0, D12.x1, D12.y1, 24), t: IN(Q.boxes12[0] + .05, .3), out: [Q.flipB[0] - .1, Q.flipB[0]], dyn: [Q.new12[0], Q.new12[2] + .1],
  draw(k, t) { const n = cnt(t, Q.new12), { tx, cy } = hopRowPos(D12.x0, D12.y0, D12.x1, D12.y1, 0, 1); box17(k, 'db', D12, { n: [4, 4, 5, 7][n] }); if (n === 1) k.stroke([[tx - 8, cy + 26], [tx + tallyW(4, 1.0) + 8, cy - 26]], LT + 4, { taper: [.1, .1] }); } });
part({ id: 'two12', bbox: [60, 640, 300, 820], t: IN(Q.two12[0], .3), out: [Q.two12off, Q.two12off + .15], draw(k) { slimArrow(k, 90, 710, 280, 710, 10); slimArrow(k, 90, 780, 280, 780, 10); } });
part({ id: 'copy12', bbox: bb(440, 840, 520, 990, 14), t: [Q.copy12[0], Q.copy12[0] + .05], out: [Q.flipB[0] - .1, Q.flipB[0]], draw(k) { copyArrow16(k, 480, 980, 480, 848); } });
part({ id: 'strike12', bbox: bb(380, 730, 560, 800, 14), t: IN(Q.strike12[0], .3), out: [Q.flipB[0] - .1, Q.flipB[0]], draw(k) { const c = rowC(C12, 4); thickPoly(k, [[c.cx - 66, c.cy + 30], [c.cx + 66, c.cy - 30]], 11, 'R'); } });
