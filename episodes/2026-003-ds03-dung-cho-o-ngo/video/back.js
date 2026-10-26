// The back of the sheet (B7-B12) of ds03: plain paper, black line and teal, ONE red accent at a time: the waiting frame (B7-B8), the letter-box (B9-B11); none in B12.
// Parts: { id, bbox, t:[a,b] print-in, out:[a,b] wash-out, dyn:[a,b] (rebuilt every 8 fps inside this window), draw(k, t, P) }. Parts never overlap another part's ink.
// Layout (safe x 100-900): caller x100-250 | waiting frame x340-650 | processor x740-880 (B7-B8);  sender x100-250 | box x402-538 | receiver x740-880 (B9-B11).
import { lerp, clamp, ss } from '/core/lib.js';
import { LW, LT, ell, q } from './kit.js';
import { Q } from './story.js';
import { arrow } from './common.js';
import { letterBlk, mailbox, padlock, camIcon, forgeIcon, rackIcon, crossMark, dots3 } from './props.js';

const rev = (t, [a, b]) => clamp((t - a) / (b - a));
const bb = (x0, y0, x1, y1, m = 18) => [Math.floor(x0 - m), Math.floor(y0 - m), Math.ceil(x1 + m), Math.ceil(y1 + m)];
export const PARTS = [];
const part = p => PARTS.push(p);
const box = (k, x0, y0, x1, y1, w = LW) => k.rect(x0, y0, x1, y1, null, { w });
const bob = (P, i = 0) => [0, -2, 0][(P + i) % 3];
const OUT1 = Q.out1, OUT2 = Q.out2;

// an arrow along a polyline, ending in a head (thick stroke + filled head)
function pathArrow(k, pts, w = 10, fill = 'G') {
  const n = pts.length, a = pts[n - 2], b = pts[n - 1], dx = b[0] - a[0], dy = b[1] - a[1], m = Math.hypot(dx, dy), ux = dx / m, uy = dy / m, hl = Math.max(26, w * 2.4), hw = w * 1.7;
  const bx = b[0] - ux * hl, by = b[1] - uy * hl, body = pts.slice(0, n - 1).concat([[bx, by]]);
  // thick polyline as ONE polygon (mitred offsets), then the head
  const L = [], R = [], h = w / 2;
  body.forEach((p, i) => {
    const p0 = body[Math.max(0, i - 1)], p1 = body[Math.min(body.length - 1, i + 1)];
    const d0 = i > 0 ? [p[0] - p0[0], p[1] - p0[1]] : [p1[0] - p[0], p1[1] - p[1]], d1 = i < body.length - 1 ? [p1[0] - p[0], p1[1] - p[1]] : d0;
    const n0 = (() => { const l = Math.hypot(...d0); return [-d0[1] / l, d0[0] / l]; })(), n1 = (() => { const l = Math.hypot(...d1); return [-d1[1] / l, d1[0] / l]; })();
    let mx = n0[0] + n1[0], my = n0[1] + n1[1]; const ml = Math.hypot(mx, my) || 1; mx /= ml; my /= ml;
    const k2 = h / Math.max(.5, mx * n0[0] + my * n0[1]);
    L.push([p[0] + mx * k2, p[1] + my * k2]); R.push([p[0] - mx * k2, p[1] - my * k2]);
  });
  k.shape([...L, ...R.reverse()], fill, { w: LT + 1.5, sharp: true });
  k.shape([[bx - uy * hw, by + ux * hw], [b[0], b[1]], [bx + uy * hw, by - ux * hw]], fill, { w: LT + 1.5, sharp: true });
}
const dotsLine = (k, x0, y0, x1, y1, step = 20, r = 3.6) => { const n = Math.max(2, Math.floor(Math.hypot(x1 - x0, y1 - y0) / step)); for (let j = 0; j <= n; j++) k.dot('K', lerp(x0, x1, j / n), lerp(y0, y1, j / n), r); };
const cross = (k, x, y, r = 24) => { k.stroke([[x - r, y - r], [x + r, y + r]], LT + 4); k.stroke([[x + r, y - r], [x - r, y + r]], LT + 4); };

// ───────────── B7-B8: synchronous ─────────────
part({ id: 'sy_caller', bbox: bb(100, 700, 250, 880), t: Q.callerBox, out: OUT1, draw(k) { box(k, 100, 700, 250, 880); camIcon(k, 175, 868, .5); } });
part({ id: 'sy_req', bbox: bb(250, 740, 345, 800), t: Q.reqArrow, out: OUT1, draw(k) { arrow(k, 256, 770, 336, 770, 12, 'G'); } });
part({
  id: 'sy_wait', bbox: bb(340, 700, 650, 880), t: Q.waitFrame, out: OUT1, dyn: [Q.waitFrame[1], OUT1[0]],
  draw(k, t, P) { k.rect(340, 700, 650, 880, 'R', { w: LW }); k.rect(362, 722, 628, 858, null, { w: LT + 2 }); camIcon(k, 495, 850 + bob(P), .5, { pose: 'stand' }); },
});
part({ id: 'sy_dots', bbox: bb(650, 740, 745, 800), t: Q.waitDots, out: OUT1, draw(k) { [664, 686, 708].forEach(x => k.dot('K', x, 770, 5)); k.stroke([[722, 756], [736, 770], [722, 784]], LT + 3); } });
part({ id: 'sy_proc', bbox: bb(740, 700, 880, 880), t: Q.procBox, out: OUT1, draw(k) { box(k, 740, 700, 880, 880); forgeIcon(k, 810, 868, .52); } });
part({ id: 'sy_resp', bbox: bb(180, 880, 820, 975), t: Q.respArrow, out: Q.respDim, draw(k) { pathArrow(k, [[810, 886], [810, 940], [190, 940], [190, 888]], 10, 'G'); } });
part({
  id: 'sy_respdim', bbox: bb(180, 880, 820, 975), t: Q.respDim, out: OUT1,    // "đang chờ": the response has not come, only a dotted trace
  draw(k) { dotsLine(k, 810, 886, 810, 940, 16); dotsLine(k, 810, 940, 190, 940, 22); dotsLine(k, 190, 940, 190, 900, 14); k.stroke([[176, 912], [190, 890], [204, 912]], LT + 2); },
});
part({ id: 'sy_lock', bbox: bb(265, 700, 330, 765), t: Q.lock, out: OUT1, draw(k) { padlock(k, 297, 738, .78); } });
part({
  id: 'sy_other', bbox: bb(100, 880, 190, 1085), t: Q.other, out: OUT1,
  draw(k) { dotsLine(k, 128, 892, 128, 1004, 16); k.stroke([[114, 990], [128, 1010], [142, 990]], LT + 2); letterBlk(k, 128, 1050, 0, 1.0); },
});
part({ id: 'sy_x', bbox: bb(90, 1010, 170, 1090), t: Q.otherX, out: OUT1, draw(k) { cross(k, 128, 1050, 28); } });

// ───────────── B9-B11: the letter-box (message queue) ─────────────
const BOXX = 470, BOXBY = 822;
const SLOT = [BOXX, 672];       // where the letters go in
const nIn = t => (t >= Q.fly1[1] - .1 ? 1 : 0) - (t >= Q.out9[0] + .12 ? 1 : 0) + (t >= Q.fly2[1] - .05 ? 1 : 0) + (t >= Q.fly3[1] - .05 ? 1 : 0);
part({ id: 'q_sender', bbox: bb(100, 640, 250, 990), t: Q.senderIn, out: OUT2, dyn: [Q.cam9[0] - .05, Q.cam9[1] + .05],
  draw(k, t, P) {
    box(k, 100, 640, 250, 990);
    const u = ss(rev(t, Q.cam9)), moving = u > 0 && u < 1;
    camIcon(k, lerp(175, 160, u), lerp(812, 962, u) + (moving ? bob(P) : 0), .5, { pose: moving ? 'run' : 'stand' });
  },
});
part({ id: 'q_l2', bbox: bb(190, 920, 260, 970), t: Q.l2In, out: [Q.fly2[0], Q.fly2[0] + .08], draw(k) { letterBlk(k, 218, 950, -.12, 1.1); } });
part({
  id: 'q_box', bbox: bb(BOXX - 80, 560, BOXX + 80, BOXBY + 10), t: Q.boxIn9, out: OUT2, dyn: [Q.fly1[1] - .15, Q.decoupLabel[0] + 5],
  draw(k, t) {
    const pulse = t >= Q.boxPulse[0] && t < Q.boxPulse[1] && Math.floor(t * 8) % 2 === 0 ? 3 : 0;
    mailbox(k, BOXX, BOXBY - pulse, 1.05, { fill: 'R', roof: 'K', ink: true, n: Math.min(3, Math.max(0, nIn(t))) });
  },
});
part({ id: 'q_recv', bbox: bb(740, 640, 880, 820), t: Q.recvIn, out: OUT2, dyn: [Q.dim[0] - .05, Q.undim + .1],
  draw(k, t, P) {
    const dim = t >= Q.dim[0] && t < Q.undim, hit = t >= Q.tap[0] && t < Q.tap[1] && P !== 1 ? 1 : 0;
    box(k, 740, 640, 880, 820, dim ? LT + 2 : LW); forgeIcon(k, 810, 806, .5, hit, dim);
  } });
part({
  id: 'q_a1', bbox: bb(252, 690, 400, 770), t: Q.a1In, out: OUT2, dyn: [Q.thick[0] - .05, Q.thick[1] + .1],
  draw(k, t) { arrow(k, 256, 730, 398, 730, lerp(12, 26, rev(t, Q.thick)), 'G'); },
});
part({
  id: 'q_a2', bbox: bb(540, 690, 740, 770), t: Q.a2In, out: OUT2, dyn: [Q.thick[0] - .05, Q.thick[1] + .1],
  draw(k, t) { arrow(k, 544, 730, 736, 730, lerp(12, 26, rev(t, Q.thick)), 'G'); },
});
// letters travelling: each is its own part that is only there while it flies
const fly = (id, win, from, to, arc = 0, kind = 0) => part({
  id, bbox: bb(Math.min(from[0], to[0]) - 20, Math.min(from[1], to[1]) - 70, Math.max(from[0], to[0]) + 20, Math.max(from[1], to[1]) + 40), t: [win[0], win[0] + .06], out: [win[1] - .02, win[1] + .06], dyn: [win[0] - .05, win[1] + .1],
  draw(k, t) { const u = ss(rev(t, win)); letterBlk(k, lerp(from[0], to[0], u), lerp(from[1], to[1], u) - Math.sin(u * Math.PI) * arc, u * .6, 1.0); },
});
fly('q_fly1', Q.fly1, [250, 730], [BOXX - 10, 686], 40);
fly('q_fly2', Q.fly2, [218, 950], [BOXX - 10, 686], 140);
fly('q_fly3', Q.fly3, [250, 730], [BOXX - 10, 686], 40);
fly('q_out', Q.out9, [BOXX + 20, 700], [742, 730], 24);
part({  // B11: the way back through the box is cut — dotted pieces and a cross
  id: 'q_rev', bbox: bb(250, 770, 740, 810), t: Q.rev, out: OUT2,
  draw(k) { dotsLine(k, 736, 792, 546, 792, 20); dotsLine(k, 394, 792, 258, 792, 20); k.stroke([[262, 780], [250, 792], [262, 804]], LT + 3); },
});
part({ id: 'q_revx', bbox: bb(560, 750, 640, 830), t: Q.revX, out: OUT2, draw(k) { cross(k, 596, 792, 26); } });
part({ id: 'q_box2', bbox: bb(BOXX - 80, 870, BOXX + 80, 1050), t: Q.box2, out: OUT2, draw(k) { mailbox(k, BOXX, 1040, .78, { fill: null, roof: null, ink: true }); } });
part({
  id: 'q_detour', bbox: bb(250, 820, 830, 1000), t: Q.detour, out: OUT2,
  draw(k) { pathArrow(k, [[810, 826], [810, 985], [570, 985]], 9, 'G'); pathArrow(k, [[372, 985], [258, 985]], 9, 'G'); },
});
part({
  id: 'q_reply', bbox: bb(250, 920, 830, 1030), t: [Q.reply[0], Q.reply[0] + .06], out: [Q.reply[1] - .02, Q.reply[1] + .08], dyn: [Q.reply[0] - .05, Q.reply[1] + .1],
  draw(k, t) {
    const u = rev(t, Q.reply), pts = [[810, 840], [810, 985], [470, 985], [262, 985]], L = [145, 340, 208], tot = 693; let d = u * tot, x = pts[0][0], y = pts[0][1];
    for (let i = 0; i < 3; i++) { const l = L[i]; if (d <= l) { x = lerp(pts[i][0], pts[i + 1][0], d / l); y = lerp(pts[i][1], pts[i + 1][1], d / l); break; } d -= l; x = pts[i + 1][0]; y = pts[i + 1][1]; }
    letterBlk(k, x, y - 18, 0, 1.0);
  },
});

// ───────────── B12: two lanes — the machine waits and works, Cam only waits ─────────────
const LX0 = 270, LX1 = 840;
part({ id: 'l1', bbox: bb(100, 480, 900, 730), t: Q.lane1, out: [70, 71], draw(k) { box(k, 100, 480, 900, 730, LT + 2); rackIcon(k, 188, 706, .5); } });
part({ id: 'l1_send', bbox: bb(LX0, 515, LX1, 565), t: Q.send12, out: [70, 71], draw(k) { arrow(k, LX0, 540, LX1, 540, 9, 'G'); } });
[0, 1, 2, 3].forEach(i => part({
  id: 'l1_blk' + i, bbox: bb(350 + i * 108, 575, 430 + i * 108, 640), t: [Q.blocks[i], Q.blocks[i] + .25], out: [70, 71],
  draw(k) { const x = 350 + i * 108; k.rect(x, 580, x + 80, 636, 'G', { w: LW - 2 }); k.cut('G', [[x + 14, 600], [x + 66, 600]], 3); k.cut('G', [[x + 14, 616], [x + 48, 616]], 3); },
}));
part({ id: 'l1_reply', bbox: bb(LX0, 650, LX1, 700), t: Q.reply12, out: [70, 71], draw(k) { arrow(k, LX1, 676, LX0, 676, 9, 'G'); } });
part({ id: 'l2', bbox: bb(100, 760, 900, 1010), t: Q.lane2, out: [70, 71], dyn: [Q.lane2[1], Q.x12[0]], draw(k, t, P) { box(k, 100, 760, 900, 1010, LT + 2); camIcon(k, 188, 990 + bob(P), .5, { pose: 'stand' }); } });
part({
  id: 'l2_arrows', bbox: bb(LX0, 795, LX1, 960), t: Q.lane2, out: [70, 71],
  draw(k) { arrow(k, LX0, 820, LX1, 820, 9, 'G'); arrow(k, LX1, 940, LX0, 940, 9, 'G'); dotsLine(k, LX0 + 40, 880, LX1 - 40, 880, 26, 3); },
});
part({ id: 'l2_x', bbox: bb(130, 840, 250, 970), t: Q.x12, out: [70, 71], draw(k) { cross(k, 188, 900, 52); } });
