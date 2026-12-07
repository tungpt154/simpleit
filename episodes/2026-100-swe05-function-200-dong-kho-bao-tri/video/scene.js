// SWE-05 · the plant: one building cut open in elevation (world coordinates, 1 unit = 1 px at camera z=1).
// A single hall with three stations (before) → floors drop in and the hall becomes three rooms (after).
// Everything is a pure function of t and the key-times K (timeline.json). Colour = legend:  ochre = tên · teal = số món · red = báo cáo.

const GY = 1052;                              // ground line
const LVY = [266, 516, 766], LH = 220;        // room tops, room height
const FL = LVY.map(y => y + LH - 14 - 22);    // floor tops: 450, 700, 950
const HX = 110, HW = 500;                     // hall / room x and width
const LIFT = 90;                              // the floors rise a little in the silence, then drop
const SPOT = () => [C.sun, C.teal, C.red];
const SPOTD = () => [C.sunD, C.tealD, C.redD];
const SPOTL = () => [C.sunL, C.tealL, C.redL];
const MXC = [510, 330, 520];                  // machine centres per level
const PORTY = [425, 675];                     // right-hand ports of R1, R2 (pipes)
const TASKS = ['Làm sạch tên', 'Tính số món', 'Trình bày'];
let MINI = false;                             // miniature draw (the before/after pair): no text, no small detail

const lamp2 = (x, y, col, on, r = 11) => { shape(E(x, y, r), on ? col : C.wallD, 2.4); if (on) out(`<circle cx="${x}" cy="${y}" r="${r + 6}" fill="${col}" opacity=".28"/>`); };
const cyc = (t, t0, per) => t < t0 ? -1 : ((t - t0) % per) / per;      // phase 0..1 of a repeating machine, -1 before it starts
const cycN = (t, t0, per) => Math.floor((t - t0) / per);

function chainSign(x, y, w, h, lines, dropT, o = {}) {
  // sign hanging on two chains from the gantry beam at y=44: drops from above and bounces once
  const q = clamp(dropT, 0, 3), s = q <= 0 ? 0 : clamp(1 - Math.exp(-6 * q) * Math.cos(13 * q), 0, 1.12);
  const dy = (1 - s) * -230;
  if (q <= 0) return;
  const top = 46;
  out(`<g transform="translate(0 ${f1(dy)})">`);
  for (const cx of [x + 34, x + w - 34]) line([[cx, top], [cx, y + 4]], 3);
  shadow(R(x, y, w, h, 6), 10, 8);
  shape(R(x, y, w, h, 6), o.bg || C.cream, 3.4);
  for (const [cx, cy] of [[x + 14, y + 14], [x + w - 14, y + 14], [x + 14, y + h - 14], [x + w - 14, y + h - 14]]) out(`<circle cx="${cx}" cy="${cy}" r="3.6" fill="${C.ink}"/>`);
  const n = lines.length, fs = o.size || 56, lh = fs * 1.08, y0 = y + h / 2 - (n - 1) * lh / 2 + fs * 0.34;
  lines.forEach((L, i) => txt(x + w / 2, y0 + i * lh, L, fs, { fam: FONT.en, w: 900, anchor: 'middle', ls: 1, fill: C.ink, always: true }));
  out('</g>');
}

function drawGantry(t) {
  // two posts on the roof, a beam; the slot below holds one sign at a time
  for (const px of [163, 557]) { shape(R(px - 8, 40, 16, 164), C.sun, 2.8); }   // centred on the building axis x=360 (screen 540)
  shape(R(151, 36, 418, 16, 3), C.sun, 2.8);
}

function slab2(x0, x1, y, dy = 0) {
  const w = Math.max(0, x1 - x0); if (w < 2) return;
  shape(R(x0, y + dy, w, 30), C.blush, 3);
  fillOnly(R(x0 + 2, y + dy + 21, w - 4, 7), C.blushD);
  for (let xx = x0 + 14; xx < x1 - 6; xx += 40) out(`<circle cx="${xx}" cy="${y + dy + 9}" r="2.6" fill="${C.ink}"/>`);
}

function ladder(x, y0, y1) {
  line([[x - 14, y0], [x - 14, y1]], 4); line([[x + 14, y0], [x + 14, y1]], 4);
  for (let y = y0 + 14; y < y1; y += 20) line([[x - 14, y], [x + 14, y]], 3);
}

function beltRun(x0, x1, y, t, dirn = 1) {
  belt([x0, y], [x1, y]);
  if (MINI) return;
  // moving chevrons: the belt never stops
  const off = ((t * 60 * dirn) % 64 + 64) % 64;
  for (let x = x0 + 12 + off; x < x1 - 8; x += 64) chev(x, y - 1, dirn > 0 ? -90 : 90, C.wallD, .6, .6);
}

// ---------- parcels ----------
function tagChip(x, y, col, pad = 1, fall = 0) {
  // a name tag (ochre strip, 64×22) with pale padding blocks at both ends that are cut off by the trimmer
  shape(R(x - 32, y - 22, 64, 22, 3), col, 2.4);
  if (pad > 0) { shape(R(x - 44, y - 22, 12, 22, 2), C.cream, 2); shape(R(x + 32, y - 22, 12, 22, 2), C.cream, 2); }
}
function ball(x, y, col = C.teal, r = 9) { shape(E(x, y, r), col, 2.4); out(`<circle cx="${f1(x - r * .3)}" cy="${f1(y - r * .3)}" r="${r * .28}" fill="${C.tealL}"/>`); }

// ---------- machines (base y = floor, centre x) ----------
function machTrimmer(cx, fl, t, t0, lit) {
  const per = 1.0, col = C.sun;
  const ph = cyc(t, t0, per), n = cycN(t, t0, per);
  const head = ph < 0 ? 0 : (ph < .16 ? eo(ph / .16) : ph < .5 ? 1 - ss((ph - .16) / .34) : 0);
  // frame + base
  shape(R(cx - 62, fl - 52, 124, 40, 5), col, 3);
  shape(R(cx - 62, fl - 14, 124, 14, 3), C.groundL, 2.6);
  shape(R(cx - 58, fl - 132, 14, 82, 3), C.wallD, 2.6); shape(R(cx + 44, fl - 132, 14, 82, 3), C.wallD, 2.6);
  shape(R(cx - 60, fl - 132, 120, 16, 3), C.wallD, 2.6);
  // head with blade, moves down on a cut
  const hy = fl - 114 + head * 34;
  shape(R(cx - 40, hy, 80, 26, 3), C.sunD, 2.6);
  shape(`M${cx - 38} ${hy + 26}L${cx + 38} ${hy + 26}L${cx + 30} ${hy + 36}L${cx - 30} ${hy + 36}Z`, C.cream, 2.4);
  // tags
  for (let k = n - 1; k <= n + 1; k++) {
    if (k < 0 && t0 > 0 && false) continue;
    const s = t - (t0 + k * per);                   // time relative to this tag's cut
    if (s < -.75 || s > 1.15) continue;
    if (t0 > 0 && t < t0 - .75) continue;
    let x, pad = 1;
    if (s < 0) x = lerp(cx - 26, cx, eio((s + .75) / .75));
    else { x = cx + 140 * eo(s / 1.0); pad = 0; }
    const op = s < -.55 ? ss((s + .75) / .2) : s > .8 ? 1 - ss((s - .8) / .35) : 1;
    out(`<g opacity="${f1(op * 100) / 100}">`);
    tagChip(x, fl - 52, col, pad);
    out('</g>');
    if (s >= 0 && s < .6) {          // two pale ends fall off
      const fy = 260 * s * s, fo = 1 - ss(s / .6);
      out(`<g opacity="${f1(fo * 100) / 100}"><g transform="rotate(${f1(s * 120)} ${cx - 38} ${fl - 40 + fy})">${''}`);
      shape(R(cx - 44, fl - 22 - 18 + fy, 12, 22, 2), C.cream, 2);
      out('</g>');
      out(`<g transform="rotate(${f1(-s * 140)} ${cx + 38} ${fl - 40 + fy})">`);
      shape(R(cx + 32, fl - 22 - 18 + fy, 12, 22, 2), C.cream, 2);
      out('</g></g>');
    }
  }
}
function machCounter(cx, fl, t, t0, lit, per = 1.8, sp = .25) {
  const s = t < t0 ? -1 : (t - t0) % per;
  // hopper (left), counter box (right) with five pips; balls fall from the hopper, one every sp seconds, five per cycle
  shape(R(cx - 60, fl - 58, 120, 46, 5), C.teal, 3);
  shape(R(cx - 60, fl - 14, 120, 14, 3), C.groundL, 2.6);
  shape(`M${cx - 52} ${fl - 132}L${cx - 12} ${fl - 132}L${cx - 22} ${fl - 90}L${cx - 42} ${fl - 90}Z`, C.wallD, 2.6);
  shape(R(cx - 36, fl - 92, 14, 38, 2), C.wallD, 2.4);
  let count = 0;
  if (s >= 0) for (let k = 0; k < 5; k++) {
    const sk = s - k * sp;
    if (sk >= .16) count++;
    else if (sk >= 0) ball(cx - 29, fl - 90 + 34 * eo(sk / .16), C.teal, 9);
  }
  shape(R(cx + 4, fl - 126, 56, 70, 4), C.cream, 2.8);
  for (let k = 0; k < 5; k++) lamp2(cx + 32, fl - 112 + k * 12, C.teal, count > k, 5);
  return count;
}
function machPress(cx, fl, t, t0, lit) {
  const per = 1.0, ph = cyc(t, t0, per), n = cycN(t, t0, per);
  const head = ph < 0 ? 0 : (ph < .14 ? eo(ph / .14) : ph < .5 ? 1 - ss((ph - .14) / .36) : 0);
  shape(R(cx - 64, fl - 46, 128, 34, 5), C.red, 3);
  shape(R(cx - 64, fl - 14, 128, 14, 3), C.groundL, 2.6);
  shape(R(cx - 58, fl - 132, 14, 86, 3), C.wallD, 2.6); shape(R(cx + 44, fl - 132, 14, 86, 3), C.wallD, 2.6);
  shape(R(cx - 60, fl - 132, 120, 16, 3), C.wallD, 2.6);
  const hy = fl - 112 + head * 40;
  line([[cx, fl - 116], [cx, hy]], 7);
  shape(R(cx - 36, hy, 72, 22, 3), C.redD, 2.6);
  // tickets: slide in, get stamped on the press, slide out to the right
  for (let k = n - 1; k <= n + 1; k++) {
    const s = t - (t0 + k * per);
    if (s < -.7 || s > 1.5) continue;
    if (t0 > 0 && t < t0 - .7) continue;
    const x = s < 0 ? lerp(cx - 100, cx, eio((s + .7) / .7)) : cx + 200 * eo(s / 1.5);
    const op = s < -.5 ? ss((s + .7) / .2) : s > 1.2 ? 1 - ss((s - 1.2) / .3) : 1;
    out(`<g opacity="${f1(op * 100) / 100}">`);
    shape(R(x - 42, fl - 70, 84, 24, 2), C.cream, 2.4);
    if (s >= .05 || s > 0) fillOnly(R(x - 42, fl - 70, 12, 24, 2), C.red);
    if (s >= .02) { line([[x - 22, fl - 62], [x + 30, fl - 62]], 2.4); line([[x - 22, fl - 54], [x + 14, fl - 54]], 2.4); }
    out('</g>');
  }
}
const CT = t => t < K.b5_goi ? [K.b2_tinh, 1.8, .25] : t < K.b7_chay ? [K.b5_goi, 1000, .2] : [K.b7_chay, 1000, .2];   // counter: the test runs are single shots
const MACH = (i, t, lit) => i === 1 ? machCounter(MXC[1], FL[1], t, ...[CT(t)[0]], lit, CT(t)[1], CT(t)[2]) : [machTrimmer, machCounter, machPress][i](MXC[i], FL[i], t, [K.b2_sach, K.b2_tinh, K.b2_ghep][i], lit);

// ---------- workers ----------
function readerAt(x, y, t, o = {}) {
  const w = o.walk ? Math.sin(t * 22) * 5 : 0;
  worker(x, y, { s: 1.45, cap: C.ink, walk: Math.abs(w), lean: o.lean || 0, flip: o.flip, front: o.front || [60, 20], back: o.back,
    prop: o.crate ? (h => { const px = h ? h[0] : 10, py = h ? h[1] : -30; shape(R(px - 4, py - 20, 40, 26, 2), C.sun, 2.2); line([[px - 4, py - 8], [px + 36, py - 8]], 1.6); }) : null });
}

// reader's run through the hall (before): path in world coordinates, constant speed per segment
function readerPos(t) {
  const t0 = K.b3_muon + .25, t1 = K.b3_kia - .05;
  const pts = [[140, FL[0]], [575, FL[0]], [575, FL[1]], [145, FL[1]], [145, FL[2]], [405, FL[2]]];
  const seg = []; let L = 0;
  for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]) * (pts[i][0] === pts[i - 1][0] ? .55 : 1); seg.push([L, L + d]); L += d; }
  const u = eio(seg2(t, t0, t1)) * L;
  let i = 0; while (i < seg.length - 1 && u > seg[i][1]) i++;
  const v = clamp((u - seg[i][0]) / (seg[i][1] - seg[i][0]));
  const a = pts[i], b = pts[i + 1];
  return { x: lerp(a[0], b[0], v), y: lerp(a[1], b[1], v), vert: a[0] === b[0], dir: b[0] >= a[0] ? 1 : -1, done: t >= t1, started: t >= t0, pts, prog: u / L, trail: u };
}
const seg2 = (t, a, b) => clamp((t - a) / (b - a));

// ---------- the whole plant ----------
function drawPlant(t, o = {}) {
  MINI = !!o.mini;
  const mode = o.forceAfter;                                           // true | false | undefined (by time)
  const dropA = t - K.b4_tach;
  const A = mode === true ? { ext: 1, dy1: 0, dy2: 0, rOp: 1, pOp: 1, open: [1, 1, 1], lad: 0 }
    : mode === false ? { ext: 0, dy1: 0, dy2: 0, rOp: 0, pOp: 0, open: [1, 0, 0], lad: 1 }
    : {
      ext: t >= K.b4_tach ? clamp(spring(Math.max(0, dropA) * 1.6, 7, .4), 0, 1) : 0,
      dy1: t < K.b4_tach ? -LIFT * ss(seg(t, K.b4_tach - .7, K.b4_tach - .05)) : (1 - clamp(spring(Math.max(0, dropA) * 1.8, 7, .38), 0, 1.1)) * -LIFT,
      dy2: t < K.b4_tach ? -LIFT * ss(seg(t, K.b4_tach - .7, K.b4_tach - .05)) : t >= K.b4_tach + .12 ? (1 - clamp(spring(Math.max(0, dropA - .12) * 1.8, 7, .38), 0, 1.1)) * -LIFT : (t >= K.b4_tach ? -LIFT : 0),
      rOp: ss(seg2(t, K.b4_tach + .3, K.b4_tach + .6)), pOp: ss(seg2(t, K.b4_tach + .6, K.b4_tach + 1.2)),
      open: [1, ss(seg2(t, K.b4_tach + .35, K.b4_tach + 1.1)), ss(seg2(t, K.b4_tach + .5, K.b4_tach + 1.25))],
      lad: 1 - ss(seg2(t, K.b4_tach, K.b4_tach + .4)),
    };
  const lit = o.lit || [1, 1, 1];
  fillOnly(R(-3000, GY, 6000, 700), C.paperD);
  out(`<path d="M-3000 ${GY}H3000" stroke="${C.ink}" stroke-width="${f1(3 * KS)}"/>`);
  shadow(R(30, 200, 660, GY - 200), 16, 14, C.shade);
  shape(R(30, 200, 660, GY - 200), C.blush, 3.4);
  shape(R(66, 236, 588, 780), C.ground, 3);
  for (let y = 258; y < 1000; y += 46) fillOnly(R(70, y, 580, 2), C.groundL, 'opacity=".35"');
  if (!MINI) for (let y = 222; y < GY - 10; y += 70) { out(`<circle cx="48" cy="${y}" r="3" fill="${C.ink}"/>`); out(`<circle cx="672" cy="${y}" r="3" fill="${C.ink}"/>`); }
  shadow(R(HX, LVY[0], HW, LVY[2] + LH - LVY[0]), 12, 10, C.groundD);
  shape(R(HX, LVY[0], HW, LVY[2] + LH - LVY[0]), C.blush, 3);
  shape(R(HX + 14, LVY[0] + 14, HW - 28, LVY[2] + LH - LVY[0] - 28), C.wall, 2.2);
  for (let i = 0; i < 3; i++) {
    const fl = FL[i];
    shape(R(30, fl - 104, 98, 104), C.wallD, 3);
    fillOnly(R(34, fl - 12, 92, 8), C.wallS);
    const hh = 104 * (1 - A.open[i]);
    if (hh > 1) { shape(R(34, fl - 104, 90, hh, 2), C.blush, 2.6); for (let yy = fl - 104 + 14; yy < fl - 104 + hh - 4; yy += 14) line([[36, yy], [122, yy]], 1.8, C.ink, 'opacity=".55"'); }
  }
  shape(R(590, FL[2] - 104, 100, 104), C.wallD, 3);
  fillOnly(R(594, FL[2] - 12, 92, 8), C.wallS);
  for (let i = 0; i < 3; i++) beltRun(i === 0 ? 40 : 128, i === 2 ? 680 : 596, FL[i] - 12, t, i === 1 ? -1 : 1);
  slab2(HX, lerp(540, 610, A.ext), 486, A.dy1);
  slab2(lerp(180, 110, A.ext), 610, 736, A.dy2);
  if (A.lad > .01 && !MINI) { out(`<g opacity="${f1(A.lad * 100) / 100}">`); ladder(575, 516, 700); ladder(145, 766, 950); out('</g>'); }
  if (A.rOp > .01) for (let i = 0; i < 3; i++) {
    out(`<g opacity="${f1(A.rOp * 100) / 100}">`);
    shape(R(HX, LVY[i], HW, LH), SPOT()[i], 3.4);
    shape(R(HX + 14, LVY[i] + 14, HW - 28, LH - 28), C.wall, 2.2);
    shape(R(HX + 14, FL[i], HW - 28, 22), C.wallD, 2.2);
    out('</g>');
  }
  if (A.rOp < 1) for (let i = 0; i < 3; i++) { out(`<g opacity="${f1((1 - A.rOp) * 100) / 100}">`); shape(R(HX + 14, FL[i], HW - 28, 22), C.wallD, 2.2); out('</g>'); }
  if (A.pOp > .01) {
    const P1 = [[610, PORTY[0]], [644, PORTY[0]], [644, 885], [586, 885]], P2 = [[610, PORTY[1]], [626, PORTY[1]], [626, 862], [586, 862]];
    out(`<g opacity="${f1(A.pOp * 100) / 100}">`);
    pipe(P1, 12, C.sun, C.sunL, { d: rpoly(P1, 10) }); pipe(P2, 12, C.teal, C.tealL, { d: rpoly(P2, 10) });
    if (!MINI) for (const [pts, ph0] of [[P1, 0], [P2, .5]]) out(`<path d="${rpoly(pts, 10)}" fill="none" stroke="${C.cream}" stroke-width="3.4" stroke-linecap="round" stroke-dasharray="2 26" stroke-dashoffset="${f1(-(t + ph0) * 70)}" opacity=".9"/>`);
    out('</g>');
  }
  const cnt = [0, 0, 0];
  for (let i = 0; i < 3; i++) cnt[i] = MACH(i, t, lit[i]);
  if (o.dim) for (let i = 0; i < 3; i++) if (o.dim[i] > .01) out(`<rect x="${HX + 6}" y="${LVY[i] + 6}" width="${HW - 12}" height="${LH - 12}" fill="${C.ink}" opacity="${f1(o.dim[i] * .55 * 100) / 100}"/>`);
  if (o.glow) for (let i = 0; i < 3; i++) if (o.glow[i] > .01) out(`<path d="${R(HX - 5, LVY[i] - 5, HW + 10, LH + 10, 6)}" fill="none" stroke="${SPOT()[i]}" stroke-width="9" opacity="${f1(o.glow[i] * 100) / 100}"/>`);
  if (o.tangle) for (let i = 0; i < 3; i++) if (o.tangle[i] > .01) out(`<path d="${R(HX - 5, LVY[i] - 5, HW + 10, LH + 10, 6)}" fill="none" stroke="${SPOT()[i]}" stroke-width="9" opacity="${f1(o.tangle[i] * 100) / 100}"/>`);   // drawn before the plaques: the plaque sits on top, no colour line cuts through its label
  if (!MINI && !o.noText) drawPlaques(t, o);
  return cnt;
}

// plaque per level: task name (before) → function name (after), number circle fills when the station starts
function drawPlaques(t, o = {}) {
  const starts = [K.b2_sach, K.b2_tinh, K.b2_ghep];
  const swapT = [K.b4_ten - .5, K.b4_ten - .25, K.b4_ten];
  const fn = ONS.names;
  for (let i = 0; i < 3; i++) {
    const appear = seg2(t, starts[i] - .35, starts[i] - .05);
    if (appear <= 0) continue;
    const y = LVY[i] - 34 - (1 - eo(appear)) * 18;
    const after = t >= swapT[i];
    const flip = t >= swapT[i] - .12 && t < swapT[i] + .12 ? Math.abs((t - swapT[i]) / .12) : 1;   // vertical flip when the name changes
    const label = after ? fn[i] : TASKS[i];
    const on = t >= starts[i] ? seg2(t, starts[i], starts[i] + .3) : 0;
    const x = 176;
    const bump = 1 + .07 * pulse(t, K.b7_dat + i * .25, .35);
    out(`<g opacity="${f1(clamp(appear * 1.5) * 100) / 100}" transform="translate(${x} ${f1(y + 28)}) scale(${f1(bump * 1000) / 1000} ${f1(Math.max(.05, flip) * bump * 1000) / 1000}) translate(${-x} ${-f1(y + 28)})">`);
    plaque(x, y, label, { n: i + 1, size: after ? 40 : 42, mono: after, on, sh: C.shade });
    out('</g>');
  }
}
