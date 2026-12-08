// IT-11 · Process và Thread — iso-infographic (1080x1920, 24 fps). render(t) depends on t only.
// Floors: each beat is one floating board; boards glide up/down like levels of a shaft (vertical conveyor).
import { Iso, PAL, tri, hex, mix, clamp, lerp, seg, ss, eo, eio, back, hash, cutLine, hatch, ring } from './engine.js';

const W = 1080, H = 1920, CX = 540, C30 = Math.cos(Math.PI / 6), TAU = Math.PI * 2;
const cv = document.getElementById('stage'); cv.width = W; cv.height = H;
const g = cv.getContext('2d');
const TLN = await fetch('timeline.json').then(r => r.json());
const { cuts: C, hits: Hx, cues } = TLN;
export const DUR = TLN.duration;
const CODE = TLN.code, OUTL = TLN.output;
const vi = 'Đđ Àà Ảả Ạạ Ắắ Ặặ Ấấ Ậậ Ếế Ệệ Ốố Ộộ Ớớ Ợợ Ứứ Ựự Ồồ Ổổ Ỗỗ → ≠';
await Promise.all([300, 400, 500, 600, 700].map(w => document.fonts.load(`${w} 40px Inter`, vi)).concat([document.fonts.load('700 100px Jost'), document.fonts.load('500 32px JetBrains', vi + ' "{}[]()=:,')]));
const Q = new URLSearchParams(location.search);
const iso = new Iso(g, W, H);

// ---------------- palette: one hue per meaning ----------------
const INK = '#2E2522', PAPER = '#FBF4E6', BG = '#F2E6D0';
const PROC = PAL.blue, THR = PAL.mustard, MEM = PAL.green, ERR = PAL.red, STONE = PAL.stone;
const PRIV = tri('#9A88C8');
const SHADOW = 'rgba(46,37,34,.13)';

let REG = [], TA = 1;
const wob = (t, f, a) => Math.sin(t * f * TAU) * a;
const popb = (t, t0, d = .5, s = 2.2) => back(seg(t, t0, t0 + d), s);   // 0 -> 1 with overshoot
const pulse = (t, t0, d = .5) => { const u = (t - t0) / d; return u < 0 || u > 1 ? 0 : Math.sin(u * Math.PI); };

// ---------------- text + plates (registered for the layout checker) ----------------
function txt(s, x, y, o = {}) {
  const a = (o.a ?? 1) * TA; if (a <= 0.01) return null;
  const size = o.size || 34, weight = o.weight || 600, font = o.font || 'Inter';
  g.save(); g.globalAlpha = clamp(a); g.font = `${weight} ${size}px ${font}`; g.textBaseline = 'alphabetic'; g.textAlign = 'left'; g.letterSpacing = (o.track || 0) + 'px';
  const m = g.measureText(s), abl = m.actualBoundingBoxLeft, abr = m.actualBoundingBoxRight, al = o.align || 'center';
  const x0 = al === 'center' ? x - (abr - abl) / 2 : al === 'left' ? x + abl : x - abr;
  if (o.halo !== false) { g.lineJoin = 'round'; g.strokeStyle = o.haloColor || 'rgba(242,230,208,.96)'; g.lineWidth = o.hw || 7; g.strokeText(s, x0, y); }
  g.fillStyle = o.color || INK; g.fillText(s, x0, y); g.restore();
  const b = { kind: o.kind || 'label', id: o.id || s, text: s, group: o.group || null, left: x0 - abl, right: x0 + abr, top: y - m.actualBoundingBoxAscent, bottom: y + m.actualBoundingBoxDescent };
  if (a >= .3 && !o.noreg) REG.push(b);
  return b;
}
function rr(l, t, w, h, r) { g.beginPath(); g.moveTo(l + r, t); g.arcTo(l + w, t, l + w, t + h, r); g.arcTo(l + w, t + h, l, t + h, r); g.arcTo(l, t + h, l, t, r); g.arcTo(l, t, l + w, t, r); g.closePath(); }
function plate(id, l, t, w, h, o = {}) {
  const a = (o.a ?? 1) * TA; if (a <= .01) return;
  const sc = o.scale ?? 1, cx = l + w / 2, cy = t + h / 2;
  g.save(); g.globalAlpha = clamp(a); g.translate(cx, cy); g.scale(sc, sc); g.translate(-cx, -cy);
  g.shadowColor = 'rgba(46,37,34,.16)'; g.shadowBlur = 0; g.shadowOffsetX = 5; g.shadowOffsetY = 7;
  rr(l, t, w, h, o.r ?? 16); g.fillStyle = o.fill || PAPER; g.fill(); g.shadowColor = 'transparent';
  g.strokeStyle = o.stroke || INK; g.lineWidth = o.lw || 2.5; if (o.dash) g.setLineDash(o.dash); g.stroke(); g.setLineDash([]); g.restore();
  if (a >= .3) REG.push({ kind: 'plate', id, group: id, left: l, right: l + w, top: t, bottom: t + h });
}
function regBlock(id, x, y, z, w, d, h, group) {
  let L = 1e9, R = -1e9, Tp = 1e9, B = -1e9;
  for (const X of [x, x + w]) for (const Y of [y, y + d]) for (const Z of [z, z + h]) { const p = iso.P(X, Y, Z); L = Math.min(L, p[0]); R = Math.max(R, p[0]); Tp = Math.min(Tp, p[1]); B = Math.max(B, p[1]); }
  REG.push({ kind: 'block', id, group: group || id, left: L, right: R, top: Tp, bottom: B });
}
// label pin: dot on the object -> vertical leader -> horizontal rule -> text.  a = reveal 0..1
function pinLabel(ax, ay, s, o = {}) {
  const a = (o.a ?? 1) * TA; if (a <= .01) return;
  const r = o.reveal ?? 1; if (r <= 0) return;
  const up = o.up ?? 110, len = o.len ?? 44, dir = o.dir ?? 1;
  const s1 = eo(seg(r, 0, .2)), s2 = eo(seg(r, .1, .45)), s3 = eo(seg(r, .35, .6)), s4 = seg(r, .5, 1);
  g.save(); g.globalAlpha = clamp(a); g.strokeStyle = INK; g.lineWidth = 2; g.lineCap = 'round';
  g.beginPath(); g.moveTo(ax, ay); g.lineTo(ax, ay - up * s2); if (s3 > 0) g.lineTo(ax + dir * len * s3, ay - up); g.stroke();
  const R = 7 * back(s1, 2.2); g.beginPath(); g.arc(ax, ay, Math.max(0, R), 0, TAU); g.fillStyle = PAPER; g.fill(); g.stroke();
  g.beginPath(); g.arc(ax, ay, Math.max(0, R * .42), 0, TAU); g.fillStyle = o.dot || INK; g.fill(); g.restore();
  if (s4 > 0) {
    const tx = ax + dir * (len + 12), ty = ay - up + 11;
    const m = (() => { g.save(); g.font = `${o.weight || 600} ${o.size || 34}px Inter`; const w = g.measureText(s).width; g.restore(); return w; })();
    g.save(); g.beginPath(); const wv = (m + 40) * ss(s4); if (dir > 0) g.rect(tx - 6, ty - 70, wv, 110); else g.rect(tx + 6 - wv, ty - 70, wv, 110); g.clip();
    txt(s, tx, ty, { size: o.size || 34, weight: o.weight || 600, align: dir > 0 ? 'left' : 'right', a: 1, id: o.id || s, group: o.group });
    g.restore();
  }
}
function leader(ax, ay, bx, by, a = 1, dot = true) {
  if (a <= 0) return;
  g.save(); g.globalAlpha = clamp(a * TA); g.strokeStyle = INK; g.lineWidth = 2; g.lineCap = 'round';
  g.beginPath(); g.moveTo(ax, ay); g.lineTo(lerp(ax, bx, eo(a)), lerp(ay, by, eo(a))); g.stroke();
  if (dot) { g.beginPath(); g.arc(ax, ay, 6, 0, TAU); g.fillStyle = PAPER; g.fill(); g.stroke(); g.beginPath(); g.arc(ax, ay, 2.5, 0, TAU); g.fillStyle = INK; g.fill(); }
  g.restore();
}

// ---------------- iso helpers ----------------
const cam = (k, Yc, dy, xo = 0) => { iso.cam = { x: 0, y: 0, z: (Yc + dy - 960) / k, k }; };
function plinth(hw, hd) {
  const sh = [[-hw, -hd], [hw, -hd], [hw, hd], [-hw, hd]].map(p => iso.P(p[0], p[1], -1.5));
  g.save(); g.fillStyle = SHADOW; g.filter = 'blur(6px)'; g.beginPath(); sh.forEach((p, i) => i ? g.lineTo(p[0] + 16, p[1] + 30) : g.moveTo(p[0] + 16, p[1] + 30)); g.closePath(); g.fill(); g.restore();
  iso.box(-hw, -hd, -.5, 2 * hw, 2 * hd, .5, tri('#F2E6CC', .25, .18), { bias: -500, cull: false });
  iso.box(-hw, -hd, -1.0, 2 * hw, 2 * hd, .5, tri('#D8C39E', .1, .2), { bias: -501, cull: false });
  iso.box(-hw, -hd, -1.5, 2 * hw, 2 * hd, .5, tri('#BDA57C', .1, .2), { bias: -502, cull: false });
  for (let i = -hw + 2; i < hw; i += 2) iso.line3([[i, -hd, 0], [i, hd, 0]], INK, 1.2, { a: .07, depth: -450, layer: 1 });
  for (let j = -hd + 2; j < hd; j += 2) iso.line3([[-hw, j, 0], [hw, j, 0]], INK, 1.2, { a: .07, depth: -450, layer: 1 });
  regBlock('board' + Math.round(hw * 10), -hw, -hd, -1.5, 2 * hw, 2 * hd, 1.5, 'board');
}
// process room with cutaway. open: 0 closed .. 1 fully open (skins gone, hatched rims)
function room(x, y, w, d, h, t3, open = 0, o = {}) {
  const b = o.bias || 0, fl = .5, X = x + w, Y = y + d;
  iso.box(x, y, 0, w, d, fl, t3, { bias: -100 + b, cull: false });
  const wall1 = hex(mix(t3[1], '#FFF7E6', .3)), wall2 = hex(mix(t3[2], '#FFF7E6', .2));
  const dep = (x + X) / 2 + (y + Y) / 2 + h / 2;
  iso.add(dep - 90 + b, () => { iso.face3([[x, y, fl], [X, y, fl], [X, y, h], [x, y, h]], t3, { both: true, color: wall1 }); iso.face3([[x, y, fl], [x, Y, fl], [x, Y, h], [x, y, h]], t3, { both: true, color: wall2 }); });
  const al = 1 - ss(seg(open, .1, .75));
  if (al > .01) {
    const A0 = iso.alpha, mv = open * 3.2; iso.alpha = A0 * al;
    iso.add(dep + 100 + b, () => { iso.face3([[x, Y + mv, fl], [X, Y + mv, fl], [X, Y + mv, h], [x, Y + mv, h]], t3, { both: true, color: t3[1] }); });
    iso.add(dep + 101 + b, () => { iso.face3([[X + mv, y, fl], [X + mv, Y, fl], [X + mv, Y, h], [X + mv, y, h]], t3, { both: true, color: t3[2] }); });
    iso.add(dep + 102 + b, () => { const z = h + open * 6; iso.face3([[x, y, z], [X, y, z], [X, Y, z], [x, Y, z]], t3, { both: true, color: t3[0] }); });
    iso.alpha = A0;
  }
  const hr = seg(open, .55, 1);
  if (hr > 0) iso.add(dep + 50 + b, () => {
    const q1 = [[x, Y, 0], [X, Y, 0], [X, Y, fl], [x, Y, fl]].map(p => iso.P(...p)), q2 = [[X, y, 0], [X, Y, 0], [X, Y, fl], [X, y, fl]].map(p => iso.P(...p));
    g.save(); g.globalAlpha = hr * iso.alpha; hatch(g, q1, { sp: 6, lw: 1 }); hatch(g, q2, { sp: 6, lw: 1 }); g.restore();
  });
  if (o.id) regBlock(o.id, x, y, 0, w, d, h, o.group || o.id);
}
function cutEdge(x, y, w, d, h, a) {   // dashed cut line along the roof edge, drawn before the skin leaves
  if (a <= 0 || a >= 1) return;
  const pts = [[x, y + d, h], [x + w, y + d, h], [x + w, y, h]].map(p => iso.P(...p));
  cutLine(g, pts, a, { lw: 2.5 });
}
function spool(x, y, z, s = 1, t3 = THR, o = {}) {
  const bz = o.bias || 0;
  iso.cyl(x, y, z, .95 * s, .3 * s, t3, { n: 16, bias: bz }); iso.cyl(x, y, z + .3 * s, .55 * s, 1.3 * s, t3, { n: 16, bias: bz }); iso.cyl(x, y, z + 1.6 * s, .95 * s, .3 * s, t3, { n: 16, bias: bz });
}
function mem(x, y, z, w, d, h, t3 = MEM, lit = 0, o = {}) {
  const T3 = lit > 0 ? [hex(mix(t3[0], '#FFF7E6', .35 * lit)), hex(mix(t3[1], '#FFF7E6', .25 * lit)), t3[2]] : t3;
  iso.box(x, y, z, w, d, h, T3, { bias: o.bias || 0 });
  const dep = x + w / 2 + y + d / 2 + z + h + .4 + (o.bias || 0);
  const n = 3; for (let i = 0; i < n; i++) {
    const u = (i + .5) / n, yy = y + d * (u - .09), hh = d * .18;
    iso.flat([[x + w * .12, yy], [x + w * .88, yy], [x + w * .88, yy + hh], [x + w * .12, yy + hh]], z + h, hex(mix(t3[2], '#231A2C', .1)), { depth: dep, layer: 1, a: .55 });
  }
}
function arrow(a, b, col, prog = 1, o = {}) {
  const A = iso.P(...a), B = iso.P(...b), dep = Math.max(a[0] + a[1] + a[2], b[0] + b[1] + b[2]) + (o.bias ?? 3);
  iso.add(dep, () => {
    g.save(); g.strokeStyle = iso.col(col); g.fillStyle = iso.col(col); g.lineWidth = o.lw || 6; g.lineCap = 'round';
    if (o.dash) g.setLineDash(o.dash);
    const X = lerp(A[0], B[0], prog), Y = lerp(A[1], B[1], prog); g.beginPath(); g.moveTo(A[0], A[1]); g.lineTo(X, Y); g.stroke(); g.setLineDash([]);
    if (prog > .97 && !o.nohead) { const an = Math.atan2(B[1] - A[1], B[0] - A[0]), s = o.head || 17; g.beginPath(); g.moveTo(B[0], B[1]); g.lineTo(B[0] - Math.cos(an - .45) * s, B[1] - Math.sin(an - .45) * s); g.lineTo(B[0] - Math.cos(an + .45) * s, B[1] - Math.sin(an + .45) * s); g.closePath(); g.fill(); }
    g.restore();
  });
}
function chip(x, y, z, s, t3, o = {}) { iso.box(x - s / 2, y - s / 2, z, s, s, s, t3, { bias: o.bias || 0 }); }   // iso token (Isotype "+1")
function stackTower(x, y, z, n = 3, w = 1.7) { for (let i = 0; i < n; i++) iso.box(x - w / 2, y - w / 2, z + i * .62, w, w, .5, PRIV); }
function regChips(x, y, z) { for (let i = 0; i < 3; i++) iso.box(x - .9 + i * .66, y - .3, z, .5, .6, .3, PRIV); }
function bolt(cx, cy, s, a) {   // error bolt (screen space)
  if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * TA); g.translate(cx, cy); g.scale(s, s); g.fillStyle = ERR[1]; g.strokeStyle = INK; g.lineWidth = 2 / s; g.lineJoin = 'round';
  g.beginPath(); g.moveTo(8, -34); g.lineTo(-14, 4); g.lineTo(0, 4); g.lineTo(-8, 34); g.lineTo(16, -8); g.lineTo(2, -8); g.closePath(); g.fill(); g.stroke(); g.restore();
}

// dashed ellipse drawn only on the given angle spans (radians, canvas angles), so it never crosses a label stick or a connector
function arcRing(cx, cy, rx, ry, spans, a, t, col, lw = 3) {
  if (a <= 0) return;
  g.save(); g.globalAlpha = clamp(a * TA); g.strokeStyle = col; g.lineWidth = lw; g.setLineDash([16, 11]); g.lineDashOffset = -t * 26; g.lineCap = 'butt';
  for (const [a0, a1] of spans) { g.beginPath(); g.ellipse(cx, cy, rx, ry, 0, a0, a1); g.stroke(); }
  g.restore();
}
const DEG = Math.PI / 180;
// the "ví dụ" flag: same plate in the hook and in the race beat (y = top edge of the plate)
function exampleFlag(top, dy) {
  const fw = tw('Ví dụ minh hoạ theo OSTEP', 34, 500) + 64;
  plate('flag', CX - fw / 2, top + dy, fw, 68, { dash: [10, 7], fill: PAPER });
  txt('Ví dụ minh hoạ theo OSTEP', CX, top + 45 + dy, { size: 34, weight: 500, group: 'flag', halo: false });
}

const EV = [];   // sound events (exported for mix.py)
const ev = (t, type, o = {}) => EV.push({ t: +t.toFixed(3), type, ...o });
const tw = (s, size, weight = 600, font = 'Inter') => { g.save(); g.font = `${weight} ${size}px ${font}`; g.letterSpacing = '0px'; const m = g.measureText(s); g.restore(); return m.actualBoundingBoxLeft + m.actualBoundingBoxRight; };

// ================= scene 0: the hook (counter 50, two threads, 52 expected / 51 possible) =================
function s0(t, dy) {
  const k = 28 * (1 + .01 * ss(seg(t, 0, C[1])));
  cam(k, 830, dy); plinth(7.2, 7.2);
  const land = Hx.h_plus + .95, sq = pulse(t, land, .38) * .12, fl = ss(seg(t, Hx.h_51, Hx.h_51 + .3));
  const bh = 2.4 * (1 - sq);
  const t3 = MEM.map((c, i) => hex(mix(c, ERR[i], fl)));
  iso.box(-2, -2, 0, 4, 4, bh, t3, { cull: false }); regBlock('cnt', -2, -2, 0, 4, 4, 2.4, 'cnt');
  iso.text3(t >= Hx.h_51 ? '51' : '50', .95, 0, bh + .02, { plane: 'xy', size: 2.6, weight: 700, align: 'center', extrude: .12, tri: PAL.cream, face: PAPER, depth: 9 });
  for (const [sx, sy, tag] of [[-6.5, 0, 'A'], [0, -6.5, 'B']]) {
    const dx = sx < 0 ? 1 : 0, dyy = sy < 0 ? 1 : 0, lift = pulse(t, Hx.h_plus - .12, .3) * .3;
    spool(sx, sy, lift, 1, THR); regBlock('sp' + tag, sx - 1, sy - 1, 0, 2, 2, 2.5, 'sp' + tag);
    arrow([sx + dx * 1.4, sy + dyy * 1.4, .55], [sx + dx * 4.0, sy + dyy * 4.0, .55], THR[1], 1, { lw: 5, dash: [12, 9], head: 15 });
    const p = seg(t, Hx.h_plus, land), e = eio(p), gone = t >= land + .02;
    if (!gone) { const px = lerp(sx + dx * 0, dx ? -1.3 : 0, e), py = lerp(sy + dyy * 0, dyy ? -1.3 : 0, e); chip(px, py, 2.7 + Math.sin(p * Math.PI) * 1.8 - e * (2.7 - bh - .05), .9, THR); }
    const top = iso.P(sx, sy, 2.7)[1], X = iso.P(sx, sy, 0)[0];
    if (!(Q.has('nolabel'))) { leader(X, top + 2, X, top - 40, 1, true); txt(`Thread ${tag}: +1`, X, top - 52 + dy * 0, { size: 36, id: 'th' + tag }); }
  }
  iso.flush();
  const P0 = iso.P(0, 0, 0);
  txt('counter = 50', CX, P0[1] + 112, { size: 34, weight: 500, font: 'JetBrains', id: 'cnt_lab', group: 'board', halo: true });
  // question ring (flat ellipse round the cube, dashes skip the two connectors) + process frame + thread rings
  const rq = seg(t, Hx.h_why, Hx.h_why + .5), rp = seg(t, Hx.h_proc, Hx.h_proc + .4), rt = seg(t, Hx.h_thr, Hx.h_thr + .4);
  if (rq > 0 && t < Hx.h_proc) { const w = 1 + .03 * wob(t, 1.2, 1), e = eo(rq); arcRing(P0[0], P0[1] - 38, 124 * w * e, 100 * w * e, [[217 * DEG, 323 * DEG], [347 * DEG, 553 * DEG]], 1, t, INK, 2.5); }
  const fa = eo(rp) * (1 - ss(seg(t, Hx.h_thr - .22, Hx.h_thr)));
  if (fa > 0) {   // process frame on the board rim; it stops short of both threads and hands over to the thread rings
    const E = 7.2, G = 3.2, edges = [[[-E, -E], [-G, -E]], [[G, -E], [E, -E]], [[E, -E], [E, E]], [[E, E], [-E, E]], [[-E, E], [-E, G]], [[-E, -G], [-E, -E]]];
    const len = edges.map(([a, b]) => Math.hypot(b[0] - a[0], b[1] - a[1])), tot = len.reduce((x, y) => x + y, 0);
    let rem = tot * eo(rp);
    g.save(); g.globalAlpha = fa * TA; g.strokeStyle = PROC[1]; g.lineWidth = 6; g.setLineDash([22, 14]); g.lineDashOffset = -t * 30;
    edges.forEach(([a, b], i) => { if (rem <= 0) return; const u = Math.min(1, rem / len[i]); rem -= len[i]; const A = iso.P(a[0], a[1], 0), B = iso.P(lerp(a[0], b[0], u), lerp(a[1], b[1], u), 0); g.beginPath(); g.moveTo(A[0], A[1]); g.lineTo(B[0], B[1]); g.stroke(); });
    g.restore();
  }
  if (rt > 0) [[-6.5, 0, [[298, 383], [53, 242]]], [0, -6.5, [[298, 487], [157, 242]]]].forEach(([sx, sy, sp]) => {   // gaps: label stick (top) and the connector side
    const q = iso.P(sx, sy, 1.2);
    arcRing(q[0], q[1] + 2, 56, 66, sp.map(([x, y]) => [x * DEG, y * DEG]), eo(rt), t, THR[2], 3.5);
  });
  exampleFlag(292, dy);
  const yp = 1150 + dy, pw = 340, ph = 100, kk = pulse(t, Hx.h_exp, .6), mm = Math.max(pulse(t, Hx.h_may, .6), pulse(t, Hx.h_51, .6)), on51 = t >= Hx.h_51;
  plate('kv', 180, yp, pw, ph, { scale: 1 + .05 * kk, stroke: INK });
  txt('Kỳ vọng: 52', 180 + pw / 2, yp + 65, { size: 44, group: 'kv', halo: false });
  plate('ra', 900 - pw, yp, pw, ph, { scale: 1 + .05 * mm, stroke: on51 ? ERR[2] : INK, lw: on51 ? 4 : 2.5, fill: on51 ? '#FBE6DD' : PAPER });
  txt('Có thể ra: 51', 900 - pw / 2, yp + 65, { size: 44, color: on51 ? ERR[2] : INK, group: 'ra', halo: false });
}


// ================= helpers shared by the scenes =================
function perim(pts, f) {      // partial closed polyline (world xy pts) up to fraction f of its length
  const n = pts.length, seg_ = [], out = [pts[0]]; let tot = 0;
  for (let i = 0; i < n; i++) { const a = pts[i], b = pts[(i + 1) % n], l = Math.hypot(b[0] - a[0], b[1] - a[1]); seg_.push(l); tot += l; }
  let rem = tot * clamp(f);
  for (let i = 0; i < n && rem > 0; i++) { const a = pts[i], b = pts[(i + 1) % n], l = seg_[i], u = Math.min(1, rem / l); out.push([lerp(a[0], b[0], u), lerp(a[1], b[1], u)]); rem -= l; }
  return out;
}
function dashedLoop(pts, z, f, col = INK, lw = 3) { if (f <= 0) return; const q = perim(pts, f).map(p => [p[0], p[1], z]); iso.line3(q, col, lw, { dash: [10, 8], depth: 40, layer: 1, a: .9 }); }
const tone = (t3, grey) => t3.map(c => hex(mix(c, '#CFC4AC', grey)));
function roomTopY(x, y, w, d, h) { let m = 1e9; for (const X of [x, x + w]) for (const Y of [y, y + d]) m = Math.min(m, iso.P(X, Y, h)[1]); return m; }
function check(cx, cy, s, a) {   // little green-free check mark on a paper disc (screen space)
  if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * TA); g.translate(cx, cy); g.scale(s, s);
  g.beginPath(); g.arc(0, 0, 20, 0, TAU); g.fillStyle = PAPER; g.fill(); g.strokeStyle = INK; g.lineWidth = 2.5; g.stroke();
  g.beginPath(); g.moveTo(-9, 1); g.lineTo(-2, 8); g.lineTo(10, -8); g.stroke(); g.restore();
}

// ================= scene 1: PROCESS =================
function s1(t, dy) {
  const k = 26 * (1 + .05 * ss(seg(t, Hx.p_addr, C[2])));
  cam(k, 840, dy); plinth(7.2, 7.2);
  const run = ss(seg(t, Hx.p_run, Hx.p_run + 1.0)), open = ss(seg(t, Hx.p_addr, Hx.p_addr + .9)), fa = popb(t, Hx.p_prog - .15, .55, 1.6);
  const grey = (1 - run) * .6;
  // program file (a flat sheet with text lines) drops in
  const fz = (1 - fa) * 5;
  iso.box(-4.6, 1.7, fz, 2.4, 3.4, .35, tone(STONE, grey * .5), { cull: false }); regBlock('file', -4.6, 1.7, 0, 2.4, 3.4, .4, 'file');
  for (let i = 0; i < 4; i++) iso.line3([[-4.1 + i * .55, 2.1, fz + .37], [-4.1 + i * .55, 4.7 - (i % 2) * .8, fz + .37]], INK, 2.5, { a: .5, depth: 1.2 + i * .01, layer: 1 });
  // the running process: blue room
  const pt = tone(PROC, grey);
  const rx = .3, ry = -6.5, rw = 6.2;
  cutEdge(rx, ry, rw, rw, 5, seg(t, Hx.p_addr - .45, Hx.p_addr) * (open > 0 ? 0 : 1));
  const pop = popb(t, Hx.p_proc - .1, .6, 1.4);
  room(rx, ry, rw, rw, 5, pt, open, { id: 'room', bias: 0 });
  const ch = 2 * eo(seg(open, .35, 1));
  if (ch > .02) mem(1.9, -4.9, .5, 3, 3, ch, MEM, pulse(t, Hx.p_mem, .7));
  dashedLoop([[1.1, -5.7], [5.7, -5.7], [5.7, -1.1], [1.1, -1.1]], .52, seg(t, Hx.p_addr + .3, Hx.p_addr + 1.3), INK, 3);
  arrow([-1.8, 1.8, .9], [-.2, .2, .9], PROC[1], seg(t, Hx.p_run, Hx.p_run + .6), { lw: 7, head: 20, dash: [14, 9] });
  iso.flush();
  const cell = iso.P(3.4, -3.4, 2.5);
  txt('PROCESS', CX, 340 + dy, { size: 78, weight: 600, track: 10, a: popb(t, Hx.p_proc - .05, .5, 1.2), id: 'title' });
  txt('Chương trình đang chạy', CX, 420 + dy, { size: 44, weight: 500, a: seg(t, Hx.p_prog, Hx.p_prog + .35), id: 'sub' });
  const la = seg(t, Hx.p_addr + .2, Hx.p_addr + 1.0);
  if (la > 0) { leader(cell[0] + 30, cell[1] + 128, cell[0] + 30, 1115 + dy, la); txt('Không gian địa chỉ riêng', CX, 1156 + dy, { size: 40, a: seg(la, .55, 1), id: 'addr' }); }
}

// ================= scene 2: fork -> two private memories; shared memory bridges them =================
function s2(t, dy) {
  cam(26, 850, dy); plinth(7.2, 7.2);
  const e = eio(seg(t, Hx.f_fork, Hx.f_fork + .8)), open = ss(seg(t, Hx.f_two, Hx.f_two + .9));
  const ca = lerp(0, -4.2, e), cb = lerp(0, 4.2, e), af = popb(t, Hx.f_linux - .05, .6, 1.4);
  const R = (cx, cy, id, who) => {
    const x = cx - 2.5, y = cy - 2.5;
    room(x, y, 5, 5, 4.4, PROC, open, { id, bias: who === 'b' ? 3 : 0 });
    return [x, y];
  };
  cutEdge(-2.5 + ca, -2.5 + cb, 5, 5, 4.4, seg(t, Hx.f_fork - .3, Hx.f_fork) * (t < Hx.f_fork ? 1 : 0));
  const pa = R(ca, cb, 'cha', 'a');
  if (t >= Hx.f_fork) R(-ca, -cb, 'con', 'b');
  // memory cells (appear when the rooms open)
  const ch = 1.5 * eo(seg(open, .4, 1));
  const wr = seg(t, Hx.f_write, Hx.f_write + .5), litA = ss(seg(t, Hx.f_write + .45, Hx.f_write + .75)), hold = pulse(t, Hx.f_other, .8);
  if (ch > .02) { mem(ca - 1, cb - 1, .5, 2, 2, ch, MEM, litA); if (t >= Hx.f_fork) mem(-ca - 1, -cb - 1, .5, 2, 2, ch, MEM, hold * .5); }
  if (wr > 0 && wr < 1.6) { const z = lerp(5.5, .5 + ch + .1, eo(clamp(wr))); if (t < Hx.f_write + .6) chip(ca, cb, z, .9, THR); else chip(ca, cb, .5 + ch + .02, .9, THR); }
  if (t >= Hx.f_write + .6) chip(ca, cb, .5 + ch + .02, .9, THR);
  // shared memory bridge (ghost until the last sentence)
  const sh = popb(t, Hx.f_shm - .1, .6, 1.6), ghost = seg(t, Hx.f_share, Hx.f_share + .6);
  const sz = (1 - sh) * 4;
  if (t < Hx.f_shm) { if (ghost > 0) dashedLoop([[-1.4, -1.4], [1.4, -1.4], [1.4, 1.4], [-1.4, 1.4]], .52, ghost, GN(), 3.5); }
  else { mem(-1.4, -1.4, .5 + sz, 2.8, 2.8, .9, MEM, 1); }
  if (t >= Hx.f_shm - .05 && ch > .02) {
    const q = clamp((t - Hx.f_shm) / .5);
    arrow([0, 0, 2.2], [ca - 0.4, cb + .4, 2.2], MEM[2], q, { lw: 6, head: 14 }); arrow([0, 0, 2.2], [-ca + .4, -cb - .4, 2.2], MEM[2], q, { lw: 6, head: 14 });
  }
  iso.flush();
  const pr = a => ({ a });
  txt('Linux: fork() → 2 vùng nhớ riêng', CX, 340 + dy, { size: 46, id: 'title', a: af });
  const lt = roomTopY(pa[0], pa[1], 5, 5, 4.4) - 28, aa = iso.P(ca, cb, 0)[0], bb = iso.P(-ca, -cb, 0)[0];
  txt('Process cha', aa, lt + dy * 0, { size: 36, a: seg(t, Hx.f_fork + .5, Hx.f_fork + .9), id: 'cha' });
  txt('Process con', bb, lt, { size: 36, a: seg(t, Hx.f_fork + .7, Hx.f_fork + 1.1), id: 'con' });
  const ck = iso.P(-ca, -cb, ch + .5 + 1.4);
  if (hold > 0 || t > Hx.f_other + .8) check(ck[0], ck[1] - 22, 1, seg(t, Hx.f_other, Hx.f_other + .3));
  txt('Ghi bên này, bên kia không đổi', CX, 1150 + dy, { size: 42, a: seg(t, Hx.f_write, Hx.f_write + .4), id: 'l2' });
  txt('Muốn chia sẻ: shared memory', CX, 1250 + dy, { size: 42, a: seg(t, Hx.f_share, Hx.f_share + .4), id: 'l3' });
}
function GN() { return MEM[2]; }

// ================= scene 3: THREAD =================
function s3(t, dy) {
  cam(26 * (1 + .05 * ss(seg(t, Hx.t_stack, C[4]))), 850, dy); plinth(7.2, 7.2);
  const open = ss(seg(t, Hx.t_thread + .15, Hx.t_thread + 1.0));
  const own = ss(seg(t, Hx.t_own, Hx.t_own + .5));
  room(-4, -4, 8, 8, 5, PROC, open, { id: 'room' });
  // shared data + heap (green) in the middle
  const sl = ss(seg(open, .4, 1)), lc = Math.max(pulse(t, Hx.t_common, .8), pulse(t, Hx.t_data, .7)), lh = Math.max(pulse(t, Hx.t_common, .8), pulse(t, Hx.t_heap, .7));
  iso.keep = false;
  if (sl > .02) {
    mem(-1.7, -1.7, .5, 1.7, 3.4, .7 * sl, MEM, lc);                                  // data (low slab)
    for (let i = 0; i < 3; i++) iso.box(.2 + (i % 2) * .9, -1.5 + i * 1.1, .5, .8, .8, (.7 + i * .5) * sl, tri(hex(mix(MEM[1], '#FFF7E6', .25 * lh))));
  }
  // A runs along +y from the left wall; B mirrors it (x <-> y)
  iso.desat = own * .88;
  { // thread A
    const sx = -3, sy = 2.6, hp = popb(t, Hx.t_same, .55, 1.8), z = (1 - hp) * 5;
    iso.keep = false; spool(sx, sy, .5 + z, 1, THR);
    iso.keep = true; const nst = Math.min(3, Math.floor(seg(t, Hx.t_stack, Hx.t_stack + .9) * 3.001)), cp = popb(t, Hx.t_reg, .5, 2);
    for (let i = 0; i < nst; i++) iso.box(sx - .85, .9 - .85, .5 + i * .62, 1.7, 1.7, .5, PRIV);
    if (cp > 0) for (let i = 0; i < 3; i++) iso.box(sx - .35 + (i - 1) * .0, -.8 - .3 + (i - 1) * .0 - .0 + (i - 1) * .0, .5 + 0, .5 + 0, .6, .3 * cp, PRIV);
    iso.keep = false;
  }
  { // thread B
    const sx = 2.6, sy = -3, hp = popb(t, Hx.t_same + .25, .55, 1.8), z = (1 - hp) * 5;
    iso.keep = false; spool(sx, sy, .5 + z, 1, THR);
    iso.keep = true; const nst = Math.min(3, Math.floor(seg(t, Hx.t_stack, Hx.t_stack + .9) * 3.001)), cp = popb(t, Hx.t_reg, .5, 2);
    for (let i = 0; i < nst; i++) iso.box(.9 - .85, sy - .85, .5 + i * .62, 1.7, 1.7, .5, PRIV);
    if (cp > 0) for (let i = 0; i < 3; i++) iso.box(-.8 - .3, sy - .35, .5, .6, .5, .3 * cp, PRIV);
    iso.keep = false;
  }
  const lk = seg(t, Hx.t_common, Hx.t_common + .5);
  if (lk > 0) { iso.keep = false; arrow([-3, 1.7, 1.5], [-1.2, .8, 1.5], MEM[2], lk, { lw: 5, head: 12 }); arrow([1.7, -3, 1.5], [.8, -1.2, 1.5], MEM[2], lk, { lw: 5, head: 12 }); }
  iso.flush(); iso.desat = 0;
  txt('THREAD = luồng trong process', CX, 340 + dy, { size: 47, id: 'title', a: popb(t, Hx.t_thread, .5, 1.2) });
  const top = iso.P(0, 0, 3.2);
  const la = seg(t, Hx.t_common, Hx.t_common + .7);
  if (la > 0) { leader(top[0], top[1] + 10, top[0], 560 + dy, la, true); txt('Chung: data + heap', CX, 520 + dy, { size: 42, a: seg(la, .5, 1), id: 'shared' }); }
  const lb = seg(t, Hx.t_own, Hx.t_own + .7);
  if (lb > 0) {
    const a1 = iso.P(-3, .9, .5), b1 = iso.P(.9, -3, .5);
    leader(a1[0], a1[1] + 24, a1[0], 1105 + dy, lb, true); leader(b1[0], b1[1] + 24, b1[0], 1105 + dy, lb, true);
    txt('Riêng: stack + thanh ghi', CX, 1160 + dy, { size: 42, a: seg(lb, .5, 1), id: 'private' });
  }
}

// ================= scene 4: the Python demo (code window + two tiny processes) =================
const HL = (lo, hi, col) => ({ lo, hi, col });
function s4(t, dy) {
  const LH = 40, WL = 180, WT = 380, WW = 720, WH = 10 * LH + 14;
  const sc = ss(seg(t, Hx.c_child - .5, Hx.c_child + .1)) * 8 * LH;
  const fw = tw('share_demo.py (rút gọn)', 36, 500, 'JetBrains') + 60;
  plate('file', CX - fw / 2, 296 + dy, fw, 62, { fill: PAPER });
  txt('share_demo.py (rút gọn)', CX, 338 + dy, { size: 36, weight: 500, font: 'JetBrains', group: 'file', halo: false });
  const wa = popb(t, C[4] + .1, .5, 1.2);
  plate('code', WL, WT + dy, WW, WH, { fill: '#FFFBF1', a: 1 });
  const bands = [];
  if (t >= Hx.c_thr) bands.push([6, 7, THR[0], Hx.c_thr]);
  if (t >= Hx.c_see) bands.push([8, 9, THR[0], Hx.c_see]);
  if (t >= Hx.c_child) bands.push([14, 15, PROC[0], Hx.c_child]);
  if (t >= Hx.c_own) bands.push([11, 13, PROC[0], Hx.c_own]);
  if (t >= Hx.c_old) bands.push([16, 17, PROC[0], Hx.c_old]);
  g.save(); g.beginPath(); g.rect(WL + 3, WT + dy + 3, WW - 6, WH - 12); g.clip(); g.globalAlpha = TA;
  const act = new Set(); for (const b of bands) if (t < b[3] + 2.4 || b[3] >= Hx.c_old) for (let i = b[0]; i <= b[1]; i++) act.add(i);
  for (const b of bands) { const on = (t - b[3]) < 2.6 || b[3] === Hx.c_old; if (!on) continue; const u = eo(seg(t, b[3], b[3] + .3)); g.fillStyle = hex(mix(BG, b[2], .55)); g.fillRect(WL + 6, WT + dy + 7 + b[0] * LH - sc, (WW - 12) * u, (b[1] - b[0] + 1) * LH); }
  g.font = '500 32px JetBrains'; g.letterSpacing = '0px'; g.textBaseline = 'alphabetic'; g.fillStyle = INK;
  const adv = g.measureText('M').width;   // monospace, drawn glyph by glyph so '==' stays two separate '=' (no ligature)
  CODE.forEach((l, i) => { for (let c = 0; c < l.length; c++) if (l[c] !== ' ') g.fillText(l[c], WL + 22 + c * adv, WT + dy + 7 + i * LH + 30 - sc); });
  g.restore();
  // output strip
  const oy = WT + WH + 22 + dy;
  plate('out', WL, oy, WW, 104, { fill: '#2E2522', stroke: INK });
  const o1 = seg(t, Hx.c_see + .3, Hx.c_see + .8), o2 = seg(t, Hx.c_old + .4, Hx.c_old + .9);
  g.save(); g.globalAlpha = TA; g.font = '500 34px JetBrains'; g.fillStyle = '#FBF4E6';
  [[OUTL[0], o1], [OUTL[1], o2]].forEach(([l, u], i) => { g.save(); g.beginPath(); g.rect(WL + 20, oy + 8 + i * 44, 600 * u, 44); g.clip(); g.fillText(l, WL + 24, oy + 44 + i * 44); g.restore(); });
  g.restore();
  REG.push({ kind: 'label', id: 'outtext', group: 'out', left: WL + 24, right: WL + 24 + 330, top: oy + 12, bottom: oy + 92 });
  // tiny diorama: parent process (thread writes) and child process (own memory)
  cam(24, 1065, dy); plinth(4.9, 4.9);
  const op = ss(seg(t, C[4] + .4, C[4] + 1.2)), cp = popb(t, Hx.c_child, .6, 1.6);
  const cell = 1.2 * eo(op);
  room(-4.6, .6, 4, 4, 3.4, PROC, op, { id: 'par' });
  if (cp > .02) room(.6, -4.6, 4, 4, 3.4, PROC, op, { id: 'chi', bias: 3 });
  const wth = seg(t, Hx.c_thr, Hx.c_thr + .6), litP = ss(seg(t, Hx.c_thr + .5, Hx.c_thr + .8)), litC = ss(seg(t, Hx.c_child + .5, Hx.c_child + .8));
  if (cell > .02) {
    mem(-3.6, 2.2, .5, 1.8, 1.8, cell, MEM, litP);
    spool(-1.7, 3.9, .5, .7, THR);
    if (cp > .02) mem(1.8, -3.6, .5, 1.8, 1.8, cell, MEM, litC);
  }
  if (wth > 0) { const z = wth < 1 ? lerp(4, .5 + cell + .1, eo(wth)) : .5 + cell + .02; chip(-2.7, 3.1, z, .8, THR); }
  if (t >= Hx.c_child + .3 && cp > .02) chip(2.7, -2.7, .5 + cell + .02, .8, THR);
  iso.flush();
  const pc = iso.P(2.7, -2.7, 3), pp = iso.P(-2.7, 3.1, 3);
  const rs = seg(t, Hx.c_see, Hx.c_see + .4); if (rs > 0 && t < Hx.c_child) ring(g, pp[0], pp[1] + 30, 42, eo(rs), t, null, { color: INK, lw: 2.5 });
  if (t >= Hx.c_old) ring(g, pp[0], pp[1] + 30, 42, eo(seg(t, Hx.c_old, Hx.c_old + .4)), t, null, { color: INK, lw: 2.5 });
  const la = seg(t, Hx.c_own, Hx.c_own + .8);
  if (la > 0) { const b = iso.P(2.7, -2.7, 0); leader(b[0], b[1] + 60, b[0], 1214 + dy, la, true); txt('Process con có vùng nhớ riêng', CX, 1260 + dy, { size: 34, a: seg(la, .5, 1), id: 'childlab' }); }
}

// ================= scene 5: race condition (the hook's counter, again) =================
function s5(t, dy) {
  cam(28.5, 830, dy); plinth(7.2, 7.2);
  const pipes = seg(t, Hx.r_easy, Hx.r_easy + .6), rd = seg(t, Hx.r_two, Hx.r_two + .5), wr = seg(t, Hx.r_time, Hx.r_time + .5);
  const clash = pulse(t, Hx.r_clash, .7);
  let val = '50', red = 0;
  if (t >= Hx.r_time + .5) { val = '51'; red = 1; }
  if (t >= Hx.r_vary) { const u = t - Hx.r_vary; if (u < 1.1) { const ph = Math.floor(u / .36); val = ph % 2 === 0 ? '52' : '51'; red = val === '51' ? 1 : 0; } else { val = '51'; red = 1; } }
  const fl = red * (t >= Hx.r_vary ? 1 : ss(seg(t, Hx.r_time + .5, Hx.r_time + .8)));
  const t3 = MEM.map((c, i) => hex(mix(c, ERR[i], fl)));
  const bh = 2.4 * (1 - .1 * clash);
  iso.box(-2, -2, 0, 4, 4, bh, t3, { cull: false }); regBlock('cnt', -2, -2, 0, 4, 4, 2.4, 'cnt');
  iso.text3(val, .95, 0, bh + .02, { plane: 'xy', size: 2.6, weight: 700, align: 'center', extrude: .12, tri: PAL.cream, face: PAPER, depth: 9 });
  for (const [sx, sy, tag] of [[-6.5, 0, 'A'], [0, -6.5, 'B']]) {
    const jolt = clash * .35 * (tag === 'A' ? 1 : -1);
    spool(sx, sy, 0, 1, THR); regBlock('sp' + tag, sx - 1, sy - 1, 0, 2, 2, 2.5, 'sp' + tag);
    const dx = sx < 0 ? 1 : 0, dd = sy < 0 ? 1 : 0;
    if (pipes > 0) arrow([sx + dx * 1.4, sy + dd * 1.4, .55], [sx + dx * 4.1, sy + dd * 4.1, .55], MEM[1], pipes, { lw: 6, nohead: true });
    if (rd > 0 && wr <= 0) arrow([sx + dx * 4.1, sy + dd * 4.1, 1.4], [sx + dx * 1.6, sy + dd * 1.6, 1.4], MEM[2], rd, { lw: 5, head: 13 });
    if (wr > 0) arrow([sx + dx * 1.6, sy + dd * 1.6, 1.4], [sx + dx * 4.1, sy + dd * 4.1, 1.4], THR[2], wr, { lw: 5, head: 13 });
  }
  iso.flush();
  txt('Chia sẻ dễ, dễ đụng nhau', CX, 340 + dy, { size: 52, id: 'title', a: popb(t, Hx.r_easy - .1, .5, 1.2) });
  for (const [sx, sy, tag] of [[-6.5, 0, 'A'], [0, -6.5, 'B']]) {
    const q = iso.P(sx, sy, 2.7), X = q[0];
    const lab = t >= Hx.r_time ? '51' : '50', ta = seg(t, Hx.r_two, Hx.r_two + .3);
    if (ta > 0) { plate('tag' + tag, X - 50, q[1] - 108, 100, 62, { r: 12, fill: t >= Hx.r_time ? '#FBE6DD' : PAPER, stroke: t >= Hx.r_time ? ERR[2] : INK, a: ta }); txt(lab, X, q[1] - 63, { size: 40, group: 'tag' + tag, halo: false, color: t >= Hx.r_time ? ERR[2] : INK, a: ta, id: 'tg' + tag }); }
  }
  exampleFlag(392, dy);
  const rc = popb(t, Hx.r_race, .5, 2.4);
  if (rc > 0) txt('race condition', CX, 1140 + dy, { size: 60, color: ERR[2], track: 3, a: Math.min(1, rc), id: 'race' });
  const ex = seg(t, Hx.r_51, Hx.r_51 + .4), ew = tw('ví dụ: 51, không phải 52', 42, 600) + 70;
  if (ex > 0) { plate('ex', CX - ew / 2, 1170 + dy, ew, 92, { a: ex }); txt('ví dụ: 51, không phải 52', CX, 1230 + dy, { size: 42, group: 'ex', halo: false, a: ex }); }
}

// ================= scene 6: SIGSEGV in a thread vs. isolated processes =================
function s6(t, dy) {
  const k = 26;
  // top: one process with two threads
  cam(k, 625, dy); plinth(4.8, 4.8);
  const dead = ss(seg(t, Hx.s_term, Hx.s_term + .6));
  room(-2.2, -2.2, 4.4, 4.4, 3.6, PROC, 1, { id: 'room1' });
  mem(-.9, -.9, .5, 1.8, 1.8, .9, MEM, 0);
  spool(-1.2, 1.1, .5, .75, THR); spool(1.1, -1.2, .5, .75, THR);
  iso.desat = dead * .9; iso.flush(); iso.desat = 0;
  const a1 = iso.P(-1.2, 1.1, 3), bs = seg(t, Hx.s_bad, Hx.s_bad + .3);
  bolt(a1[0], a1[1] - 30, 1.15, bs * (t < Hx.s_term + 1.6 ? 1 : .5));
  const sg = seg(t, Hx.s_sig, Hx.s_sig + .8); if (sg > 0 && sg < 1) ring(g, a1[0], a1[1] + 25, 90 * sg, 1 - sg, t, null, { color: ERR[1], lw: 4 });
  txt('Linux: SIGSEGV (truy cập bộ nhớ sai)', CX, 340 + dy, { size: 40, id: 'l1', a: seg(t, Hx.s_linux, Hx.s_linux + .3) });
  txt('Mặc định: kết thúc cả process', CX, 840 + dy, { size: 42, id: 'l2', a: seg(t, Hx.s_term, Hx.s_term + .4) });
  // bottom: two isolated processes
  const rise = eo(seg(t, Hx.s_iso - .1, Hx.s_iso + .6));
  cam(k, 1010 + (1 - rise) * 260, dy); if (rise > .01) plinth(5.2, 5.2);
  const bad = ss(seg(t, Hx.s_other, Hx.s_other + .6));
  if (rise > .01) { room(-4.6, .4, 4.2, 4.2, 3.4, PROC, 1, { id: 'r2a' }); mem(-3.6, 1.4, .5, 1.8, 1.8, 1, MEM, 0); spool(-1.8, 3.6, .5, .6, THR);
  iso.keep = true; room(.4, -4.6, 4.2, 4.2, 3.4, PROC, 1, { id: 'r2b', bias: 3 }); mem(1.4, -3.6, .5, 1.8, 1.8, 1, MEM, 0); spool(3.6, -1.8, .5, .6, THR); iso.keep = false; }
  iso.desat = bad * .9;
  iso.flush(); iso.desat = 0;
  const b2 = iso.P(-2.7, 2.6, 3); bolt(b2[0], b2[1] - 24, 1, seg(t, Hx.s_other, Hx.s_other + .3));
  txt('Process cách ly: thường không kéo nhau', CX, 1258 + dy, { size: 37, id: 'l3', a: seg(t, Hx.s_iso, Hx.s_iso + .4) });
}

// ================= scene 7: summary legend =================
function s7(t, dy) {
  const k = 26;
  const rise = eo(seg(t, C[7], C[7] + .45)), foc = ss(seg(t, Hx.e_proc, Hx.e_proc + .4)) * (1 - ss(seg(t, Hx.e_sum, Hx.e_sum + .4)));
  // board 1: two separate processes (blue), thin link
  cam(k, 560 + (1 - rise) * 200, dy); plinth(4.4, 4.4);
  room(-4, .4, 3.4, 3.4, 3, PROC, 1, { id: 'pa' }); mem(-3.2, 1.2, .5, 1.6, 1.6, 1, MEM, 0);
  room(.6, -4, 3.4, 3.4, 3, PROC, 1, { id: 'pb', bias: 3 }); mem(1.4, -3.2, .5, 1.6, 1.6, 1, MEM, 0);
  const th = 1 + pulse(t, Hx.e_less, .6) * 0;
  arrow([-.3, .3, .9], [.3, -.3, .9], STONE[2], 1, { lw: 2.5, dash: [5, 6], nohead: true });
  iso.flush();
  const aa = iso.P(0, 0, 0);
  const sepR = seg(t, Hx.e_sep, Hx.e_sep + .5); if (sepR > 0 && t < Hx.e_sum) ring(g, aa[0], aa[1] - 20, 135, eo(sepR), t, null, { color: PROC[2], lw: 3 });
  // board 2: threads share one memory
  cam(k, 975 + (1 - rise) * 200, dy); plinth(4.4, 4.4);
  room(-3.2, -3.2, 6.4, 6.4, 3.6, PROC, 1, { id: 'pc' });
  const p2 = pulse(t, Hx.e_easy, .8);
  mem(-1.1, -1.1, .5, 2.2, 2.2, .9, MEM, p2);
  spool(-2.2, 1.6, .5, .7, THR); spool(1.6, -2.2, .5, .7, THR);
  arrow([-2, 1.2, 1.4], [-.9, .4, 1.4], MEM[2], 1, { lw: 5, head: 11 }); arrow([1.2, -2, 1.4], [.4, -.9, 1.4], MEM[2], 1, { lw: 5, head: 11 });
  iso.desat = foc * .9; iso.flush(); iso.desat = 0;
  const y1 = seg(t, Hx.e_p, Hx.e_p + .4), y2 = seg(t, Hx.e_t, Hx.e_t + .4);
  txt('PROCESS: bộ nhớ riêng, cách ly', CX, 766 + dy, { size: 42, a: y1, id: 'sp' });
  txt('THREAD: chung bộ nhớ,', CX, 1196 + dy, { size: 42, a: y2, id: 'st1' });
  txt('dễ chia sẻ, dễ đụng nhau', CX, 1250 + dy, { size: 42, a: y2, id: 'st2' });
  txt('PROCESS', CX, 340 + dy, { size: 60, track: 8, a: seg(t, Hx.e_but, Hx.e_but + .3) * (1 - y1), id: 't1' });
}

// ================= scene 8: outro =================
function s8(t, dy) {
  cam(24, 640, dy); plinth(5, 5);
  const pop = popb(t, C[8] + .2, .6, 1.6);
  room(-2.4, -2.4, 4.8, 4.8, 3.8, PROC, 1, { id: 'o1' }); mem(-1, -1, .5, 2, 2, 1, MEM, 0); spool(-1.5, 1.4, .5, .7, THR); spool(1.4, -1.5, .5, .7, THR);
  iso.flush();
  const a = seg(t, C[8] + .15, C[8] + .6);
  plate('cta', 180, 930 + dy, 720, 210, { a });
  txt('Follow kênh và ấn thích', CX, 1015 + dy, { size: 54, group: 'cta', halo: false, a });
  txt('để không bỏ lỡ video mới!', CX, 1095 + dy, { size: 54, group: 'cta', halo: false, a });
  txt('Giọng đọc tạo bằng TTS (AI)', CX, 1210 + dy, { size: 34, weight: 500, id: 'tts', a });
}
// ================= driver =================
const SCENES = [s0, s1, s2, s3, s4, s5, s6, s7, s8];
const D = 1700, WH0 = .34, WH1 = .12;
const scrollAt = t => { let s = 0; for (let i = 1; i < C.length; i++) s += D * eio(seg(t, C[i] - WH0, C[i] + WH1)); return s; };
function bg(t) {
  g.fillStyle = BG; g.fillRect(0, 0, W, H);
  const s = scrollAt(t) * .35, sx = 62.35, sy = 36; g.fillStyle = 'rgba(46,37,34,.15)';
  for (let r = -2; r < H / sy + 3; r++) { const y = r * sy - (s % (sy * 2)), off = (r & 1) ? sx / 2 : 0; for (let x = -sx; x < W + sx; x += sx) { g.beginPath(); g.arc(x + off, y, 2, 0, TAU); g.fill(); } }
}
const CHIP = [MEM, PROC, PROC, THR, THR, MEM, ERR, PROC, PROC];
function beatAt(t) { let b = 0; for (let i = 0; i < C.length; i++) if (t >= C[i]) b = i; return b; }
function caption(t) {
  TA = 1;
  const c = cues.find(c => c.burn && t >= c.t0 && t < c.t1); if (!c) return;
  const lines = c.text.split('\n'); g.save(); g.font = '500 42px Inter'; g.letterSpacing = '0px';
  const ms = lines.map(l => g.measureText(l)); const mw = Math.max(...ms.map(m => m.actualBoundingBoxLeft + m.actualBoundingBoxRight));
  const lh = 54, px = 40, h = lines.length * lh + 30, w = mw + px * 2, left = CX - w / 2, top = 1368 - h / 2, u = t - c.t0;
  const first = c.t0 === 0, bd = first ? 1 : eo(seg(u, 0, .2)), wipe = first ? 1 : ss(seg(u, .12, .4)), fo = 1 - seg(c.t1 - t, .12, 0) * 0 - 0;
  const fade = clamp((c.t1 - t) / .1);
  g.globalAlpha = fade;
  g.shadowColor = 'rgba(46,37,34,.16)'; g.shadowOffsetX = 5; g.shadowOffsetY = 7; rr(left, top, w, h, 18); g.fillStyle = PAPER; g.globalAlpha = fade * bd; g.fill(); g.shadowColor = 'transparent'; g.globalAlpha = fade;
  const per = 2 * (w + h); g.setLineDash([per * bd, per]); g.lineDashOffset = 0; g.strokeStyle = INK; g.lineWidth = 2.5; rr(left, top, w, h, 18); g.stroke(); g.setLineDash([]);
  g.save(); g.beginPath(); g.rect(left, top, w * wipe, h); g.clip(); g.fillStyle = INK; g.textBaseline = 'alphabetic'; g.textAlign = 'left';
  lines.forEach((l, i) => { const m = ms[i]; g.fillText(l, CX - (m.actualBoundingBoxRight - m.actualBoundingBoxLeft) / 2, top + 15 + 38 + i * lh); }); g.restore();
  // legend chip: tiny iso cube centred on the top edge
  const cc = CHIP[beatAt(t)], cx = CX, cy = top, s = 15; const T3 = tri(typeof cc[0] === 'string' ? cc[1] : cc[1]);
  g.globalAlpha = fade * bd; const f = (pts, col) => { g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(cx + p[0], cy + p[1]) : g.moveTo(cx + p[0], cy + p[1])); g.closePath(); g.fillStyle = col; g.fill(); g.strokeStyle = INK; g.lineWidth = 1.5; g.stroke(); };
  f([[0, -s], [s * .866, -s * .5], [0, 0], [-s * .866, -s * .5]], cc[0]); f([[-s * .866, -s * .5], [0, 0], [0, s], [-s * .866, s * .5]], cc[1]); f([[s * .866, -s * .5], [0, 0], [0, s], [s * .866, s * .5]], cc[2]);
  g.restore();
  REG.push({ kind: 'plate', id: 'caption', group: 'caption', left, right: left + w, top: top - s, bottom: top + h });
}
function render(t) {
  g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; REG = []; iso.items = []; iso.T = null; iso.stack = []; iso.desat = 0; iso.keep = false; iso.alpha = 1;
  bg(t);
  const N = SCENES.length;
  for (let i = 0; i < N; i++) {
    const t0 = i === 0 ? -1 : C[i] - WH0, t1 = i === N - 1 ? DUR + 1 : C[i + 1] + WH1;
    if (t < t0 || t >= t1) continue;
    let dy = 0;
    if (i > 0 && t < C[i] + WH1) dy = D * (1 - eio(seg(t, C[i] - WH0, C[i] + WH1)));
    if (i < N - 1 && t > C[i + 1] - WH0) dy = -D * eio(seg(t, C[i + 1] - WH0, C[i + 1] + WH1));
    TA = i < N - 1 ? 1 - ss(seg(t, C[i + 1] - .62, C[i + 1] - .36)) : 1;
    if (i > 0) TA *= ss(seg(t, C[i] + .02, C[i] + .16));
    iso.desat = 0; iso.keep = false; iso.alpha = 1;
    SCENES[i](t, dy);
    iso.flush(); iso.desat = 0; iso.keep = false;
  }
  caption(t);
}
window.DUR = DUR; window.WHIPS = C.slice(1).map((c, i) => ({ t0: c - WH0, t1: c + WH1, k: i + 1 }));
window.render = async t => { render(t); };
window.LAYOUT = t => { render(t); return REG.map(r => ({ ...r })); };

// ---- sound events ----
for (let i = 1; i < C.length; i++) ev(C[i] - WH0, 'whip', { k: i });
for (let i = 0; i < C.length; i++) ev(C[i], 'beat', { k: i });
ev(Hx.h_plus + .95, 'land'); ev(Hx.h_plus + .97, 'land'); ev(Hx.h_exp, 'pop'); ev(Hx.h_51, 'flip');
ev(Hx.p_prog, 'drop'); ev(Hx.p_run, 'run'); ev(Hx.p_addr, 'open'); ev(Hx.p_mem, 'pop');
ev(Hx.f_fork, 'split'); ev(Hx.f_two, 'open'); ev(Hx.f_write, 'drop'); ev(Hx.f_other, 'pop'); ev(Hx.f_shm, 'bridge');
ev(Hx.t_thread, 'open'); ev(Hx.t_same, 'drop'); ev(Hx.t_same + .25, 'drop'); ev(Hx.t_common, 'bridge'); ev(Hx.t_stack, 'pop'); ev(Hx.t_reg, 'pop');
ev(Hx.c_thr, 'key'); ev(Hx.c_see, 'key'); ev(Hx.c_child, 'key'); ev(Hx.c_old, 'key');
ev(Hx.r_easy, 'bridge'); ev(Hx.r_clash, 'clash'); ev(Hx.r_two, 'pop'); ev(Hx.r_time, 'flip'); ev(Hx.r_vary, 'flicker'); ev(Hx.r_race, 'stamp'); ev(Hx.r_51, 'pop');
ev(Hx.s_bad, 'err'); ev(Hx.s_sig, 'err'); ev(Hx.s_term, 'dead'); ev(Hx.s_iso, 'drop'); ev(Hx.s_other, 'err');
ev(Hx.e_sep, 'pop'); ev(Hx.e_proc, 'pop'); ev(Hx.e_p, 'note'); ev(Hx.e_t, 'note'); ev(Hx.e_easy, 'pop'); ev(C[8] + .15, 'note');
window.EV = EV.sort((a, b) => a.t - b.t);
window.READY = true;
