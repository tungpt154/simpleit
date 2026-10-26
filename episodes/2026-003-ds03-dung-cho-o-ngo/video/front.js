// Front sheets (the village prints) of ds03 "Người đưa tin đứng chờ ở ngõ". Each scene = { id, bg(k), dyn(k, t, P), cam(t) }.
//   bg  : drawn once into raw colour blocks (cached); dyn: drawn every 8 fps step over a copy of bg.   t is already quantised to 1/8 s; P = step % 3.
import { lerp, clamp, mulberry, ss, eio } from '/core/lib.js';
import { LW, LT, ell, q } from './kit.js';
import { CAST, drawCourier } from './cast.js';
import { Q } from './story.js';
import { topBand, bottomBands, cloud, sun, bamboo, banyan, yardGround, letterBox, fence } from './common.js';
import { reveal, deskSet, stackAt, mailbox, gateHouse, forgeBuilding, anvil, sparks, hammerBubble, fieldPatch, waterPatch, stall, granaryHouse, thoughtBubble, dots3, CELL_X } from './props.js';

const NL = 'danNonLa';
const bob = (i, P) => [0, -3, -1][(P + i) % 3];
const rev = (t, [a, b]) => clamp((t - a) / (b - a));
const lin = (t, a, b, v0, v1) => lerp(v0, v1, clamp((t - a) / (b - a)));
const IDS = ['cam', 'dua', 'quyt', 'mit', 'na'];   // left → right, in the same order as the scarves on the sorting desk
const push = (a, b, s0, s1, fx = 540, fy = 960, fy1 = fy) => t => { const u = eio(clamp((t - a) / (b - a))); return { s: lerp(s0, s1, u), fx, fy: lerp(fy, fy1, u) }; };
const sunAt = (k, x, y, r, P, n = 20) => sun(k, x, y, r, P, n);

// ───────────────────────────── A: five gates, five yawning couriers (B1 hook) ─────────────────────────────
const GX = [160, 330, 500, 670, 840];
export const gates = {
  id: 'gates',
  bg(k) {
    topBand(k); bottomBands(k);
    yardGround(k, 1010, 1566, 12);
    cloud(k, 610, 520, .8); sunAt(k, 880, 560, 46, 0);       // the sun stands still: nothing moves in this waiting
    bamboo(k, 66, 1010, 600, 18, 20, 1); bamboo(k, 1014, 1010, 640, -14, 18, 2);
    fence(k, 900, 1010, 50, 1034, GX.map(x => [x - 92, x + 92]), 4);
    GX.forEach(x => gateHouse(k, x, 1010, .88));
  },
  dyn(k, t, P) {
    IDS.forEach((id, i) => {
      const u = (t + i * .62 + 2) % 3.1, yaw = u < 1.4;     // each one yawns for 1.4 s every 3.1 s, the five out of step
      drawCourier(id, k, GX[i], 1170 + (yaw ? 0 : bob(i, P)), 1.02, 1, 'stand', yaw ? { closed: true, yawn: true } : {});
    });
  },
  cam: push(.7, 3.2, 1, 1.05, 540, 960, 900),
};

// ───────────────────────────── B: the yard (đình) with the sorting desk → the lane to one gate (B2) ─────────────────────────────
const DK = { x: 430, by: 1120, s: .86 }, SORT = { x: 430, y: 990, s: .74 };
const GATE2 = { x: 790, by: 1030, s: 1.02 };
const cellTop = i => [DK.x + CELL_X[i] * DK.s, DK.by - 330 * DK.s];
export const yard = {
  id: 'yard',
  bg(k) {
    topBand(k); bottomBands(k);
    yardGround(k, 980, 1566, 15);
    cloud(k, 640, 520, .7); sunAt(k, 900, 540, 38, 0);
    bamboo(k, 1010, 980, 640, -10, 18, 62);
    banyan(k, 0, 0, 150, 1);
    fence(k, 880, 980, 640, 1034, [[GATE2.x - 90, GATE2.x + 90]], 6);
    gateHouse(k, GATE2.x, GATE2.by - 10, GATE2.s);
  },
  dyn(k, t, P) {
    const n = [0, 0, 0, 0, 0];
    Q.deskFill.forEach((tt, i) => { if (t >= tt + .22) n[i] = 1; });
    if (t >= Q.camGrab) n[0] = 0;
    reveal(k, [SORT.x - 100, 760, SORT.x + 100, 1100], 1, () => CAST[NL].draw(k, SORT.x, SORT.y + bob(1, P) * (t > Q.deskFill[0] - .3 && t < Q.deskFill[4] + .5 ? 1 : 0), SORT.s, 1));
    deskSet(k, DK.x, DK.by, DK.s, { n, bands: true, P });
    // the letters falling into the five cells (each one flies from the clerk's hand to its cell)
    Q.deskFill.forEach((tt, i) => { const u = rev(t, [tt, tt + .22]); if (u > 0 && u < 1) { const [cx, cy] = cellTop(i); letterBox(k, lerp(SORT.x + 40, cx, u), lerp(SORT.y - 120, cy - 20, u) - Math.sin(u * Math.PI) * 40, u, 1); } });
    // the dotted lane from the desk to the gate (it is the Cam's way)
    const lane = [[640, 1215], [700, 1215], [760, 1195], [790, 1150]];
    const dotsOn = rev(t, [Q.camGrab - .1, Q.camGrab + .8]);
    for (let j = 0; j <= 14; j++) { const u = j / 14; if (u > dotsOn) break; const a = lane[Math.min(2, Math.floor(u * 3))], b = lane[Math.min(3, Math.floor(u * 3) + 1)], f = u * 3 - Math.floor(u * 3); k.dot('K', lerp(a[0], b[0], f), lerp(a[1], b[1], f) - 4, 4); }
    // Cam: beside the desk with a letter, runs along the lane (8 fps), then stands outside the gate, facing it
    const run = rev(t, Q.camRun);
    const X0 = 620, Y0 = 1200, X1 = 700, Y1 = 1168;
    const cx = lerp(X0, X1, eio(run)), cy = lerp(Y0, Y1, eio(run));
    const moving = run > 0 && run < 1;
    const pose = moving ? 'run' : t < Q.camGrab ? 'hold' : 'stand';
    drawCourier('cam', k, cx, cy + (moving ? bob(0, P) : (t > Q.camRun[1] ? [0, -2, 0][P] : 0)), .98, 1, pose);
  },
  cam: push(3.4, 9.5, 1, 1.04),
};

// ───────────────────────────── C: the gate, close (B3: a short question gets an answer at once) ─────────────────────────────
export const gate = {
  id: 'gate',
  bg(k) {
    topBand(k); bottomBands(k);
    yardGround(k, 1000, 1566, 25);
    cloud(k, 340, 520, .7);
    bamboo(k, 66, 1000, 640, 16, 20, 71); bamboo(k, 1014, 1000, 700, -10, 18, 72);
    gateHouse(k, 700, 1150, 1.4);
  },
  dyn(k, t, P) {
    sunAt(k, 880 + (t - 9.9) * 2, 560, 44, P);                                   // almost still: a short wait
    // the neighbour behind the gate: writes two strokes with a brush on a small paper, hands it back
    const wr = rev(t, Q.write), back = rev(t, Q.handBack);
    CAST[NL].draw(k, 740, 1160 + [0, -2, 0][P], .7, -1);
    const px = lerp(612, 520, eio(back)), py = 1012;
    if (back < 1) {
      k.rect(px - 36, py - 28, px + 36, py + 28, null, { w: LT + 1 });
      if (wr > 0) k.stroke([[px - 24, py - 8], [px - 24 + 48 * clamp(wr * 2), py - 8]], LT + 3, { taper: [.1, .3] });
      if (wr > .5) k.stroke([[px - 24, py + 10], [px - 24 + 32 * clamp(wr * 2 - 1), py + 10]], LT + 3, { taper: [.1, .3] });
      if (wr > 0 && wr < 1) { const bx = px - 24 + (wr < .5 ? 48 * wr * 2 : 32 * (wr * 2 - 1)), by = py + (wr < .5 ? -8 : 10); k.stroke([[bx + 40, by - 70 + (P - 1) * 3], [bx, by]], LT + 3, { taper: [.2, .6] }); k.dot('K', bx, by, 4); }
    }
    // Cam: holds the letter out, takes the paper back, turns and runs off to the left
    const go = rev(t, Q.camGo);
    if (go <= 0) drawCourier('cam', k, 400, 1180 + [0, -2, 0][P], 1.12, 1, back > .3 ? 'stand' : 'hold');
    else if (go < 1) drawCourier('cam', k, lerp(400, -140, eio(go)), 1180 + bob(0, P), 1.12, -1, 'run');
  },
  cam: push(9.9, 12.8, 1, 1.03),
};

// ───────────────────────────── F: the forge — the long wait (B4) ─────────────────────────────
const SM = { x: 720, y: 1240, s: .82 };
export const forge = {
  id: 'forge',
  bg(k) {
    topBand(k); bottomBands(k);
    yardGround(k, 960, 1566, 31);
    cloud(k, 300, 540, .7);
    bamboo(k, 66, 960, 640, 18, 20, 71); bamboo(k, 540, 960, 720, -16, 14, 72);
  },
  dyn(k, t, P) {
    const u = rev(t, Q.sunDown);
    sunAt(k, lerp(860, 900, u), lerp(480, 770, u), 50, P);
    forgeBuilding(k, 790, 1190, 1.15, P);
    anvil(k, 620, 1255, 1.0);
    // Bác Thiết: hammers the lump of iron on the anvil in an even beat (8 fps: down on the first of every three steps), sparks fly
    const hitting = t >= Q.hammer[0] && t < Q.hammer[1], down = hitting && P === 0;
    CAST.bacThiet.draw(k, SM.x, SM.y + (down ? 6 : hitting ? -4 * (P === 1) : 0), SM.s, -1);
    if (down) sparks(k, 640, 1190, Math.floor(t * 8), 6);
    if (t >= Q.letterOn) letterBox(k, 580, 1198, -.2, 1.2);                       // the letter, laid on the anvil
    if (t >= Q.bubble[0] && t < Q.bubble[1]) hammerBubble(k, 470, 790, 590, 905);   // "Đợi rèn xong đã." — a hammer on an anvil, no lettering
    // Cam: runs in from the left with the letter, hands it over, then sits down in the lane
    const inn = rev(t, Q.camIn), sit = t >= Q.camSit, cx = lerp(-120, 290, eio(inn));
    const len = lerp(40, 230, rev(t, Q.sunDown));
    if (inn >= 1 || t > Q.camIn[0]) {
      if (sit) k.shape(ell(cx - len * .45, 1262, len * .6 + 40, 13, 14), 'G', { w: LT });   // the shadow grows as the sun goes down
      drawCourier('cam', k, cx, 1250 + (inn < 1 ? bob(0, P) : sit ? 0 : [0, -2, 0][P]), 1.0, 1, inn < 1 ? 'run' : sit ? 'sit' : 'hold');
    }
  },
  cam: push(13.06, 18.4, 1, 1.04),
};

// ───────────────────────────── G: five waiting places + the desk piling up (B5) ─────────────────────────────
const TOP = [[100, 440], [370, 440], [640, 440]], TW = 260, TH = 280;
const frameBox = (k, x0, y0, x1, y1) => { k.rect(x0, y0, x1, y1, null, { w: LW }); k.rect(x0 + 8, y0 + 8, x1 - 8, y1 - 8, null, { w: LT - 1 }); };
const cellBase = (k, x0, y0, x1, y1) => { frameBox(k, x0, y0, x1, y1); k.rect(x0 + 8, y1 - 52, x1 - 8, y1 - 8, 'Y', { line: false }); };
export const cells = {
  id: 'cells',
  bg(k) { topBand(k); bottomBands(k); yardGround(k, 1330, 1566, 5); },
  dyn(k, t, P) {
    const pr = (a, fn, box) => reveal(k, box, rev(t, [a, a + .3]), fn);
    // 1. Cam at the forge (he is there since B4)
    pr(Q.cellCam, () => {
      const [x0, y0] = TOP[0]; cellBase(k, x0, y0, x0 + TW, y0 + TH);
      sunAt(k, x0 + 214, y0 + 52, 20, P, 12);
      forgeBuilding(k, x0 + 178, y0 + TH - 20, .5, P);
      drawCourier('cam', k, x0 + 74, y0 + TH - 22, .84, 1, 'sit');
    }, [TOP[0][0], 430, TOP[0][0] + TW, 730]);
    // 2. Dừa and 3. Mít each at a gate
    [['dua', 1, Q.cellDua, .84], ['mit', 2, Q.cellMit, .76]].forEach(([id, n, a, sc]) => pr(a, () => {
      const [x0, y0] = TOP[n]; cellBase(k, x0, y0, x0 + TW, y0 + TH);
      sunAt(k, x0 + (n === 1 ? 54 : 206), y0 + (n === 1 ? 62 : 44), 18, P, 12);
      gateHouse(k, x0 + 180, y0 + TH - 22, .56);
      drawCourier(id, k, x0 + 86, y0 + TH - 22 + bob(n, P), sc, 1, 'hold');
    }, [TOP[n][0], 430, TOP[n][0] + TW, 730]));
    // 4. Quýt sits on the dyke by his rice field, 5. Na stands on the ferry landing
    pr(Q.cellQuyt, () => {
      cellBase(k, 100, 1050, 490, 1290); sunAt(k, 420, 1112, 22, P, 12);
      fieldPatch(k, 118, 1196, 480, 1276, P);
      drawCourier('quyt', k, 250, 1210, .64, 1, 'sit');
    }, [100, 1040, 490, 1300]);
    pr(Q.cellNa, () => {
      cellBase(k, 510, 1050, 900, 1290); sunAt(k, 800, 1108, 22, P, 12);
      waterPatch(k, 528, 1214, 892, 1280, P, Math.floor(t * 12));
      k.rect(528, 1186, 700, 1210, 'Y', { w: LT + 1 }); [548, 600, 680].forEach(x => k.rect(x - 7, 1210, x + 7, 1250, 'Y', { w: LT }));
      k.shape([[740, 1228], [850, 1228], [830, 1258], [760, 1258]], 'Y', { w: LT + 1, sharp: true });     // a small boat
      drawCourier('na', k, 620, 1188 + bob(4, P), .56, 1, 'stand');
    }, [510, 1040, 900, 1300]);
    // the desk at the dình: it was neat in B2, now it can't hold what arrives
    const grow = rev(t, Q.pile), extra = Math.floor(grow * 11), n = [4, 4, 5, 4, 4].map(v => v + Math.floor(grow * 4));
    reveal(k, [280, 700, 740, 1040], rev(t, [Q.cellCam + .6, Q.cellCam + .9]), () => {
      deskSet(k, 510, 1030, .6, { n, bands: true, P });
      if (extra > 0) { stackAt(k, 510, 1030 - 330 * .6 - 2, extra, 210, 7, true); stackAt(k, 480, 1030 - 330 * .6 - 2 - extra * 7, Math.max(0, extra - 5), 120, 7, true); }
      for (let i = 0; i < Math.floor(grow * 5); i++) { const a = (Math.floor(t * 8) + i * 2) * .9 + i; letterBox(k, 510 + (i - 2) * 58 + Math.cos(a) * 12, 1030 - 330 * .6 - 18 - extra * 7 - 34 - (i % 3) * 14 + Math.sin(a) * 8, a * .7, 1.1); }
      CAST[NL].draw(k, 676, 1030, .34, Math.floor(t * 2) % 2 ? 1 : -1);          // the small clerk, flustered
    });
  },
  cam: push(18.56, 24.7, 1, 1.02),
};

// ───────────────────────────── H: letter-boxes in front of the forge and two gates (B6, first three sentences) ─────────────────────────────
const MB = [[330, 1150, .8], [520, 1150, .8], [650, 1262, .9]];     // x, foot y, s of the three boxes: two gates, the forge
export const boxes = {
  id: 'boxes',
  bg(k) {
    topBand(k); bottomBands(k);
    yardGround(k, 960, 1566, 41);
    cloud(k, 600, 520, .7); sunAt(k, 880, 540, 44, 0);
    bamboo(k, 1014, 960, 640, -10, 18, 82);
    gateHouse(k, 330, 1060, .85); gateHouse(k, 520, 1060, .85);
  },
  dyn(k, t, P) {
    forgeBuilding(k, 800, 1210, 1.0, P);
    // cụ Bá points at where the boxes go, then strokes his beard
    const pointing = t >= Q.baPoint[0] && t < Q.baPoint[1];
    k.opt = pointing ? { point: true } : { stroke: [0, 1, 2, 1][Math.floor(t * 4) % 4], scroll: false };
    CAST.cuBa.draw(k, 150, 1250, .78, 1); k.opt = {};
    // the three boxes print in one after another (woodblock tick each)
    MB.forEach(([x, y, s], i) => {
      const r = rev(t, [Q.boxIn[i], Q.boxIn[i] + .3]);
      let n = 0;
      if (i === 2 && t >= Q.replyOut && t < Q.replyTake) n = 1;           // the answer pokes out of the slot
      reveal(k, [x - 80, y - 240 * s, x + 80, y + 20], r, () => mailbox(k, x, y, s, { n }));
    });
    // Bác Thiết: hammers, puts the hammer down, goes to the box, reads, goes back
    const hit = t >= Q.thietHammer[0] && t < Q.thietHammer[1], down = hit && P === 0;
    const walk = t < Q.thietHammer[1] ? 0 : t < Q.thietBack ? eio(rev(t, [Q.thietHammer[1], Q.thietHammer[1] + .4])) : 1 - eio(rev(t, [Q.thietBack, Q.thietBack + .4]));
    const tx = lerp(820, 730, walk);
    CAST.bacThiet.draw(k, tx, 1236 + (down ? 5 : 0), .8, -1);
    if (down) sparks(k, 760, 1180, Math.floor(t * 8), 4);
    if (t >= Q.thietRead[0] && t < Q.thietRead[1]) letterBox(k, tx - 70, 1236 - 150, -.2, 1.3);
    // Cam: runs in from the left, drops a letter through the slot, runs on (never stands still: the sun does not move)
    const inn = rev(t, Q.camInB), out = rev(t, Q.camOutB);
    if (inn > 0 && out < 1) {
      const dropU = rev(t, Q.camDropB);
      if (out > 0) drawCourier('cam', k, lerp(540, -140, eio(out)), 1290 + bob(0, P), .95, -1, 'run');
      else {
        const x = lerp(-120, 540, eio(inn));
        drawCourier('cam', k, x, 1290 + (inn < 1 ? bob(0, P) : [0, -2, 0][P]), .95, 1, inn < 1 ? 'run' : 'stand');
        if (dropU > 0 && dropU < 1) letterBox(k, lerp(x + 70, 640, dropU), lerp(1190, 1120, dropU), dropU * 2, 1.2);
      }
    }
    // the next trip: a small Cam (his shadow) runs to the box for the answer
    const g = rev(t, Q.ghostIn);
    if (g > 0 && t < Q.replyTake + .5) drawCourier('cam', k, lerp(-60, 560, eio(g)), 1300 + (g < 1 ? bob(0, P) : 0), .6, 1, g < 1 ? 'run' : 'stand');
  },
  cam: push(24.94, 31.9, 1, 1.03),
};

// ───────────────────────────── I: the market, bà Hai and her empty letter-box (B6, last sentence) ─────────────────────────────
export const market = {
  id: 'market',
  bg(k) {
    topBand(k); bottomBands(k);
    yardGround(k, 960, 1566, 55);
    cloud(k, 640, 520, .7); sunAt(k, 890, 540, 46, 0);
    bamboo(k, 66, 960, 600, 18, 20, 91);
  },
  dyn(k, t, P) {
    const shade = t >= Q.baShade;
    stall(k, 400, 1190, 1.3, 'back');
    k.opt = shade ? { shade: true } : {}; CAST.baHai.draw(k, 400, 1100 + bob(2, P) * (shade ? 0 : 1), .8, 1); k.opt = {};
    stall(k, 400, 1190, 1.3, 'front');
    mailbox(k, 790, 1230, .95, { n: 0 });                                    // her box: empty
    if (t >= Q.thinkOn) { thoughtBubble(k, 640, 700, 96, 54, 540, 790); dots3(k, 640, 700, 30, 1 + (Math.floor(t * 4) % 3), 7); }
  },
  cam: push(31.7, 34.1, 1, 1.03),
};

// ───────────────────────────── J: the lane with a box before every house (B13) ─────────────────────────────
const HX = [150, 400, 650, 890];
const RUN = [['cam', 230, 1040, 1, 140, 0], ['dua', 430, 1020, -1, 110, 1.3], ['quyt', 600, 1105, 1, 110, 2.2], ['mit', 790, 1060, -1, 90, 3.1], ['na', 340, 1115, 1, 150, 4.0]];
export const lane = {
  id: 'lane',
  bg(k) {
    topBand(k); bottomBands(k);
    yardGround(k, 880, 1566, 63);
    cloud(k, 330, 520, .7); sunAt(k, 880, 540, 44, 0);
    HX.forEach((x, i) => { gateHouse(k, x, 870, .74); });
    bamboo(k, 1030, 880, 640, -10, 16, 93);
  },
  dyn(k, t, P) {
    HX.forEach((x, i) => mailbox(k, x, 980, .74, { n: 2 + (i % 2) * 2, fall: i === 1 ? 1 : 0 }));
    RUN.forEach(([id, x0, y0, d0, A, ph], i) => {      // five couriers, each running its own way, nobody standing
      const w = (t - 69.9) * 1.7 + ph, x = clamp(x0 + A * Math.sin(w), 120, 900), dir = Math.cos(w) * d0 >= 0 ? 1 : -1;
      drawCourier(id, k, x, y0 + bob(i, P), .82, dir * 1, 'run');
    });
  },
  cam(t) { return { s: 1, fx: 540, fy: 960 }; },
};

// ───────────────────────────── K: the grain store, a box that overflows (B14 teaser) ─────────────────────────────
export const granary = {
  id: 'granary',
  bg(k) {
    topBand(k); bottomBands(k);
    yardGround(k, 960, 1566, 31);
    cloud(k, 320, 520, .7); sunAt(k, 880, 540, 46, 0);
    bamboo(k, 66, 960, 640, 18, 20, 71);
    granaryHouse(k, 600, 1090, 1.15);
  },
  dyn(k, t, P) {
    // Chú Tào scratches his head
    CAST.chuTao.draw(k, 250, 1250 + bob(3, P), .9, 1);
    // the box in front of the store: a new letter shows every 0.4 s until it spills
    const n = clamp(Math.floor((t - Q.boxFill[0]) / .4) + 1, 0, 9), fall = clamp(Math.floor((t - Q.boxFill[0] - 1.2) / .5), 0, 4);
    if (t >= Q.boxFill[0]) mailbox(k, 640, 1230, 1.55, { n: Math.min(n, 7), fall });
    else mailbox(k, 640, 1230, 1.55, { n: 0 });
  },
  cam: push(74.3, 76.5, 1, 1.03),
};

export const FRONT = { gates, yard, gate, forge, cells, boxes, market, lane, granary };
