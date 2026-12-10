// SWE-05 · Hàm 200 dòng như một nhà máy cắt dọc — full film (1080×1920, 24 fps, axis x=540)
// Layout: V (sơ đồ, viền mực, cắt xén) y 250 → vb ; P (khung code / kết quả) vb+24 → 1290 ; phiếu phụ đề y 1316–1436.
let TL, K, ONS;
let ZL = 1, VB = [0, 0, 1080, 1920];
window.DUR = 52.04;
const VX = 180, VW = 720, VY = 250, VBMAX = 1290;

// ---------- layout over time: top of the code panel (1400 = off screen) ----------
const PT = t => steps([[0, 1400], [K.b2_ban - .3, 1400], [K.b2_ban + .45, 852], [K.b4_ten - .8, 852], [K.b4_ten - .15, 940], [K.b5_goi - .02, 940], [K.b5_goi + .5, 1090],
  [K.beat6 + .0, 1090], [K.beat6 + .5, 800], [K.beat7 - .5, 800], [K.beat7 + .3, 1400]], t);
const layout = t => { const pt = PT(t); return { pt, vb: Math.min(VBMAX, pt - 24) }; };

// ---------- camera (world → V). cx=360 puts the building's axis on x=540 ----------
const mixc = (a, b, u) => ({ x: lerp(a.x, b.x, u), y: lerp(a.y, b.y, u), z: Math.exp(lerp(Math.log(a.z), Math.log(b.z), u)) });
const hallCam = vh => ({ x: 360, y: 600, z: vh / 780 });
function camera(t, vh) {
  const HALL = hallCam(vh);
  const whole = { x: 360, y: 540, z: 1.0 };
  if (t < K.b2_ban - .9) return whole;                       // ① locked-off, a hair of push
  const door = { x: 78, y: 392, z: 3.3 };
  if (t < K.beat2) return mixc(whole, door, ei(seg(t, K.b2_ban - .9, K.beat2 - .02)) * .0 + eio(seg(t, K.b2_ban - .9, K.beat2 - .02)));   // ② push through the door
  if (t < K.b3_muon) return mixc(door, HALL, eo(seg(t, K.beat2, K.beat2 + 1.5)));    // ③ out of the door, into the hall
  if (t < K.b4_tach - .1) return HALL;
  const hall2 = HALL, booth = { x: 440, y: 360, z: .95 };
  if (t < K.b4_ham - .4) return hall2;
  if (t < K.b4_goi) return mixc(hall2, booth, eio(seg(t, K.b4_ham - .4, K.b4_ham + .5)));            // ④ tilt up to the dispatcher
  if (t < K.beat5) return mixc(booth, hall2, eio(seg(t, K.b4_goi + .1, K.b4_goi + 1.1)));            //   and down the call order 1→2→3
  const r3 = { x: 360, y: 790, z: 1.08 }, r2 = { x: 360, y: 700, z: 1.08 };
  if (t < K.b5_sua - .1) return hall2;
  if (t < K.b5_kiem - .3) return mixc(hall2, r3, eio(seg(t, K.b5_sua - .1, K.b5_tim + .6)));          // ⑤ follow the red into room 3
  if (t < K.beat6) return mixc(r3, r2, eio(seg(t, K.b5_kiem - .3, K.b5_kiem + .6)));                  //   then across to room 2
  return null;                                                                                         // ⑥/⑦: the pair, then the whole (own path)
}
const MINIL = { x: 743, y: 534, z: .47 }, MINIR = { x: -23, y: 534, z: .47 };
const camR = t => {                                                                                    // right plant (after) in the pair → whole in the finale
  if (t < K.beat6 + .8) return mixc(camera(K.beat6 - .01, 836), MINIR, eio(seg(t, K.beat6, K.beat6 + .8)));
  if (t < K.beat7 - .5) return MINIR;
  return mixc(MINIR, { x: 360, y: 540, z: 1.0 }, eio(seg(t, K.beat7 - .5, K.beat7 + .6)));
};

// ---------- timelines of the little things ----------
const sign1 = t => ({ lines: ['Hàm 200 dòng,', 'sửa ở đâu?'], size: 50, h: 112 });
function signAt(t) {   // one sign at a time in the gantry slot: {lines,size,h,drop}
  const out_ = (t0) => 1 - ss(seg(t, t0, t0 + .3));      // retract
  if (t < K.b4_tach) return { lines: ['Hàm 200 dòng,', 'sửa ở đâu?'], size: 50, h: 120, y: 74, drop: 9, ret: 0 };
  if (t < K.b4_tach + .4) return { lines: ['Hàm 200 dòng,', 'sửa ở đâu?'], size: 50, h: 120, y: 74, drop: 9, ret: ss(seg(t, K.b4_tach, K.b4_tach + .35)) };
  if (t < K.b7_theo) return { drop: 0 };
  if (t < K.b7_tach - .3) return { lines: ['Theo mình'], size: 60, h: 84, y: 104, drop: t - K.b7_theo, ret: 0 };
  if (t < K.b7_tach) return { lines: ['Theo mình'], size: 60, h: 84, y: 104, drop: 9, ret: ss(seg(t, K.b7_tach - .3, K.b7_tach)) };
  if (t < K.b7_chay - .3) return { lines: ['Tách theo', 'công việc'], size: 52, h: 120, y: 74, drop: t - K.b7_tach, ret: 0 };
  if (t < K.b7_chay) return { lines: ['Tách theo', 'công việc'], size: 52, h: 120, y: 74, drop: 9, ret: ss(seg(t, K.b7_chay - .3, K.b7_chay)) };
  return { lines: ['Chạy lại', 'ca kiểm tra'], size: 52, h: 120, y: 74, drop: t - K.b7_chay, ret: 0 };
}
const lampAt = (t, k) => [K.b4_goi, K.b4_goi + .3, K.b4_goi + .6][k];
// rooms glow in the call order and in the finale
function glow(t) {
  const g = [0, 0, 0];
  [K.b4_goi, K.b4_goi + .3, K.b4_goi + .6].forEach((a, i) => g[i] = Math.max(g[i], pulse(t, a, .55)));
  [K.b7_phan, K.b7_phan + .5, K.b7_phan + 1.0].forEach((a, i) => g[i] = Math.max(g[i], t >= a ? (t < K.b7_dat - .3 ? 1 : 0) * ss(seg(t, a, a + .2)) : 0));
  if (t >= K.b7_chay) for (let i = 0; i < 3; i++) g[i] = Math.max(g[i], .0);
  if (t >= K.b3_hay && t < K.b3_tron + 1.0) { const k = ((t - K.b3_hay) / .55) | 0; g[(k % 3 + 3) % 3] = 0; }     // (tangle uses its own marks)
  return g;
}
function dimAt(t) {
  const d = [0, 0, 0];
  const a = ss(seg(t, K.b5_sua - .1, K.b5_sua + .3)) * (1 - ss(seg(t, K.b5_kiem - .35, K.b5_kiem)));        // only room 3 works (change the look)
  d[0] += a; d[1] += a;
  const b = ss(seg(t, K.b5_kiem - .1, K.b5_goi - .2)) * (1 - ss(seg(t, K.beat6, K.beat6 + .4)));           // only room 2 works (test the count)
  d[0] += b; d[2] += b;
  const c = ss(seg(t, K.b7_chay - .1, K.b7_chay + .3)); d[0] = Math.max(d[0], c * .0);
  return d.map(v => Math.min(1, v));
}
// station number for the work ticket stub (0 → clock)
function stn(t) {
  if (t < K.b2_sach) return 0;
  if (t < K.b2_tinh) return 1;
  if (t < K.b2_ghep) return 2;
  if (t < K.b3_muon) return 3;
  if (t < K.b3_kia) { const r = readerPos(t); return r.y < 575 ? 1 : r.y < 825 ? 2 : 3; }
  if (t < K.b3_theo) return 3;
  if (t < K.b4_goi) return 0;
  if (t < K.b4_goi + .3) return 1;
  if (t < K.b4_goi + .6) return 2;
  if (t < K.b5_kiem) return 3;
  if (t < K.beat6) return 2;
  if (t < K.b7_phan) return 0;
  if (t < K.b7_phan + .5) return 1;
  if (t < K.b7_phan + 1.0) return 2;
  if (t < K.b7_phan + 1.8) return 3;
  return 0;
}

// gantry (centred on x=360 → screen 540) + the hanging sign; the gantry lifts away while the dispatcher booth is on the roof
const gantryRet = t => t < K.beat6 ? ss(seg(t, K.b4_tach + .1, K.b4_tach + .5)) : 1 - ss(seg(t, K.beat7 - .35, K.beat7 + .05));
function drawRoof(t) {
  const gr = gantryRet(t);
  if (gr >= .999) return;
  out(`<g transform="translate(0 ${f1(-gr * 260)})">`);
  drawGantry(t);
  const sg = signAt(t);
  if (sg.drop > 0) { out(`<g transform="translate(0 ${f1(-sg.ret * 240)})">`); chainSign(180, sg.y, 360, sg.h, sg.lines, Math.min(3, sg.drop), { size: sg.size }); out('</g>'); }
  out('</g>');
}

const CART_X = 196, CART_X3 = 120;
let CART_W = 240, CART_PW = 214, CART_WB = 170;     // set in boot() from the measured text widths

// ---------- extras that live in the world (not the plant itself) ----------
function drawExtras(t, noText) {
  if (noText) { drawGantry(t); return; }
  drawRoof(t);
  // parked cart: rack with the request crate on top (one line), the "Ví dụ giả định" plate hung below it with a 12 px gap
  let cartX = CART_X, cartOp = 1, cartY = FL[0];
  if (t >= K.b4_tach + .05 && t < K.b5_sua - .3) { cartX = lerp(CART_X, -330, eio(seg(t, K.b4_tach + .05, K.b4_tach + .85))); cartOp = t < K.b4_tach + .9 ? 1 : 0; }
  else if (t >= K.b5_sua - .3) { cartY = FL[2]; cartX = t < K.b5_kiem - .35 ? lerp(-330, CART_X3, eo(seg(t, K.b5_sua - .3, K.b5_sua + .6))) : lerp(CART_X3, -330, eio(seg(t, K.b5_kiem - .35, K.b5_kiem + .35))); cartOp = t < K.b5_kiem + .4 ? 1 : 0; }
  if (cartOp > 0) {
    const x0 = cartX, fl = cartY;
    out(`<g>`);
    if (t < K.beat2 + .05) {
      // hook layout (camera z≥1, text 30 px): one-line crate, uprights, the 'Ví dụ giả định' plate hung 12 px below it
      const cw = CART_W, pw = CART_PW;
      for (const wx of [x0 + 40, x0 + cw - 40]) { shape(E(wx, fl - 32, 10), C.ink, 0); shape(E(wx, fl - 32, 4), C.wallD, 1.6); }
      for (const px of [x0, x0 + cw - 10]) shape(R(px, fl - 104, 10, 52, 2), C.wallD, 2.4);
      shape(R(x0, fl - 52, cw, 10, 2), C.wallD, 2.4);
      shadow(R(x0 + (cw - pw) / 2, fl - 92, pw, 40), 5, 4);
      shape(R(x0 + (cw - pw) / 2, fl - 92, pw, 40, 3), C.cream, 2.8);
      txt(x0 + cw / 2, fl - 92 + 29, 'Ví dụ giả định', 30, { fam: FONT.en, w: 800, anchor: 'middle', ls: .8, always: true });
      shape(R(x0, fl - 146, cw, 42, 4), C.sunL, 2.8);
      txt(x0 + cw / 2, fl - 146 + 30, 'Đổi cách trình bày', 30, { fam: FONT.en, w: 800, anchor: 'middle', ls: .8, always: true });
    } else {
      // zoomed-out layout (camera z≈0.75): two-line crate, 41 px so it reads ≥ 30 px on screen; the stamp moved to the code window's chip
      const cw = CART_WB;
      for (const wx of [x0 + 34, x0 + cw - 34]) { shape(E(wx, fl - 32, 10), C.ink, 0); shape(E(wx, fl - 32, 4), C.wallD, 1.6); }
      shape(R(x0, fl - 52, cw, 10, 2), C.wallD, 2.4);
      shape(R(x0, fl - 146, cw, 94, 4), C.sunL, 2.8);
      line([[x0 + 6, fl - 136], [x0 + cw - 6, fl - 136]], 1.6, C.ink, 'opacity=".4"');
      txt(x0 + cw / 2, fl - 146 + 37, 'Đổi cách', 40, { fam: FONT.en, w: 800, anchor: 'middle', ls: .8, always: true });
      txt(x0 + cw / 2, fl - 146 + 80, 'trình bày', 40, { fam: FONT.en, w: 800, anchor: 'middle', ls: .8, always: true });
    }
    out('</g>');
  }
  // route trail + the reader
  const r = readerPos(t);
  if (r.started) {
    const pts = r.pts, trailEnd = r.trail, a = []; let L = 0;
    a.push(pts[0]);
    for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]) * (pts[i][0] === pts[i - 1][0] ? .55 : 1); if (L + d >= trailEnd) { const v = (trailEnd - L) / d; a.push([lerp(pts[i - 1][0], pts[i][0], v), lerp(pts[i - 1][1], pts[i][1], v)]); break; } L += d; a.push(pts[i]); }
    const fade = 1 - ss(seg(t, K.b4_tach - .5, K.b4_tach));
    if (fade > .01 && a.length > 1) out(`<path d="${PL(a.map(p => [p[0], p[1] - 30]))}" fill="none" stroke="${C.ink}" stroke-width="${f1(3.4 * KS)}" stroke-dasharray="3 10" stroke-linecap="round" opacity="${f1(fade * .7 * 100) / 100}"/>`);
  }
  const rp = r.started ? r : { x: 140, y: FL[0], vert: false, dir: 1 };
  const run = r.started && !r.done;
  readerAt(rp.x, rp.y, t, { walk: run, flip: rp.dir < 0 && !rp.vert, lean: run && !rp.vert ? 8 * rp.dir : 0, front: run ? [rp.vert ? 175 : 70, 10] : (r.done ? [140, 10] : [30, 20]), back: run ? [-40, 0] : undefined });
  // staff of the three rooms (after the split): one worker per room, each doing its own thing
  const staffA = ss(seg(t, K.b4_tach + .9, K.b4_tach + 1.4));
  if (staffA > .01) {
    out(`<g opacity="${f1(staffA * 100) / 100}">`);
    const bob = Math.sin(t * 7);
    worker(280, FL[0], { s: 1.45, cap: C.sun, front: [60 + 18 * bob, 10] });
    worker(480, FL[1], { s: 1.45, cap: C.teal, flip: true, front: [60 - 18 * bob, 10] });
    out('</g>');
  }
  // booth on the roof (after): "hàm xuất", three lamps, a foreman
  const bq = ss(seg(t, K.b4_ham - .3, K.b4_ham + .25)) * (1 - ss(seg(t, K.beat6 - .5, K.beat6 - .1)));
  if (bq > .01) {
    out(`<g transform="translate(570 200) scale(1 ${f1(bq * 100) / 100}) translate(-570 -200)">`);
    shadow(R(480, 124, 180, 76), 8, 6);
    shape(R(480, 124, 180, 76, 4), C.cream, 3);
    shape(R(494, 136, 152, 22), C.ground, 2.4);
    for (let k = 0; k < 3; k++) lamp2(528 + k * 44, 147, SPOT()[k], t >= lampAt(t, k) && t < lampAt(t, k) + .6, 8);
    worker(560, 200, { s: 1.0, cap: C.ink, front: [100 + 20 * Math.sin(t * 8), 0] });
    out('</g>');
    const pq = seg(t, K.b4_ham, K.b4_ham + .3);
    if (pq > 0) { out(`<g opacity="${f1(pq * 100) / 100}">`); plaque(476, 56 - (1 - eo(pq)) * 16, 'after()', { mono: true, size: 40, on: 0 }); out('</g>'); }
  }
  // test crate for the count room (before ⑤ call): a teal-capped worker brings a teal crate to room 2
  const wq = seg(t, K.b5_goi - .55, K.b5_goi + .15);
  if (t >= K.b5_goi - .6 && t < K.beat6 + .2) {
    const x = lerp(46, 232, eio(wq)), fo = 1 - ss(seg(t, K.b5_goi + .2, K.b5_goi + .5));
    out(`<g opacity="${f1(fo * 100) / 100}">`);
    worker(x, FL[1], { s: 1.45, cap: C.teal, walk: wq < 1 ? Math.abs(Math.sin(t * 22)) * 5 : 0, front: [70, 10], prop: h => { const px = h ? h[0] : 10, py = h ? h[1] : -30; shape(R(px - 4, py - 20, 40, 26, 2), C.teal, 2.2); } });
    out('</g>');
  }
}
// tangle: three colours pulse together over the one hall (beat 3 end); drawn inside drawPlant, under the plaques
function tangleAt(t) {
  const a = [0, 0, 0];
  if (t >= K.b3_hay && t < K.b4_tach) for (let i = 0; i < 3; i++) a[i] = clamp(Math.sin(Math.PI * clamp((t - (K.b3_viec + i * .22)) / 1.2))) * .9;
  return a;
}

function drawWorld(t, cam, vh, extra = {}) {
  ZL = cam.z; KS = cam.z < 1 ? Math.pow(cam.z, -0.6) : Math.pow(cam.z, -0.75);
  const shk = (!extra.mini && t > K.b4_tach + .12 && t < K.b4_tach + .6) ? Math.sin((t - K.b4_tach - .12) * 55) * 11 * (1 - (t - K.b4_tach - .12) / .48) : 0;   // thud when the floors land
  out(`<g transform="translate(540 ${f1(VY + vh / 2 + shk)}) scale(${cam.z.toFixed(5)}) translate(${(-cam.x).toFixed(2)} ${(-cam.y).toFixed(2)})"data-world="${extra.id || 'main'}">`);
  const o = { lit: [1, 1, 1], dim: dimAt(t), glow: glow(t), tangle: extra.mini ? null : tangleAt(t), mini: !!extra.mini, noText: t > K.beat8 - .25, ...(extra.plant || {}) };
  drawPlant(t, o);
  if (!extra.mini) drawExtras(t, o.noText);
  else if (extra.fin && !o.noText) drawRoof(t);
  out('</g>');
}

// ---------- panel (screen space) ----------
function panelFrame(top, header, chipText) {
  const h = VBMAX - top;
  out(`<path d="${R(VX + 8, top + 8, VW, h, 8)}" fill="${C.shade}"/>`);
  shape(R(VX, top, VW, h, 8), C.ground, 3.4);
  fillOnly(R(VX + 2, top + 2, VW - 4, 50, 6), C.ink);
  for (let k = 0; k < 3; k++) out(`<circle cx="${VX + 26 + k * 24}" cy="${top + 27}" r="7" fill="${[C.red, C.sun, C.teal][k]}" opacity=".9"/>`);
  if (header) out(`<text x="${VX + 120}" y="${top + 38}" font-family="${FONT.sans}" font-size="30" font-weight="700" fill="${C.cream}" letter-spacing=".3">${header}</text>`);
  if (chipText) {
    const w = tw(chipText, 30, 700, FONT.sans) + 28, x = VX + VW - 14 - w;
    shape(R(x, top + 9, w, 34, 4), C.cream, 2.4);
    out(`<text x="${f1(x + w / 2)}" y="${top + 33}" font-family="${FONT.sans}" font-size="30" font-weight="700" fill="${C.ink}" text-anchor="middle">${chipText}</text>`);
  }
  return { x: VX, y: top + 52, w: VW, h: h - 52 };
}
const CODE_FS = 36, CODE_LH = 44;
function codeLines(lines, top, zoneOf, tint, nowLine) {
  lines.forEach((ln, i) => {
    const y = top + 14 + i * CODE_LH;
    const z = zoneOf(i);
    if (z >= 0 && tint[z] > .01) {
      out(`<rect x="${VX + 6}" y="${y}" width="${VW - 12}" height="${CODE_LH}" fill="${SPOT()[z]}" opacity="${f1(tint[z] * .38 * 100) / 100}"/>`);
      out(`<rect x="${VX + 6}" y="${y}" width="10" height="${CODE_LH}" fill="${SPOT()[z]}" opacity="${f1(Math.min(1, tint[z] * 1.4) * 100) / 100}"/>`);
    }
    out(`<text x="${VX + 22}" y="${y + 33}" xml:space="preserve" font-family="${FONT.mono}" font-size="${CODE_FS}" font-weight="500" fill="${C.cream}" style="font-variant-ligatures:none;font-feature-settings:'liga' 0,'calt' 0" letter-spacing=".01" data-code="1">${ln.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</text>`);
  });
}
function drawPanel(t, pt) {
  if (pt >= VBMAX - 4) return;
  const pop = ss(seg(t, K.b2_ban + .0, K.b2_ban + .4)) * (1 - ss(seg(t, K.beat7 - .05, K.beat7 + .3)));   // panel (with the 'Khớp' card) stays while the VO finishes 'tách có đổi hành vi không'
  if (pop < .01) return;
  out(`<clipPath id="pclip"><rect x="${VX - 2}" y="${pt - 2}" width="${VW + 14}" height="${VBMAX - pt + 2}"/></clipPath><g clip-path="url(#pclip)" opacity="${f1(pop * 100) / 100}">`);
  drawPanel2(t, pt);
  out('</g>');
}
function drawPanel2(t, pt) {
  const zoneBefore = i => i >= 1 && i <= 3 ? 0 : i === 4 ? 1 : i >= 5 ? 2 : -1;
  const zoneAfter = i => i === 1 ? 0 : i === 2 ? 1 : i >= 3 ? 2 : -1;
  const mode = t < K.b4_ten - .5 ? 'before' : t < K.b5_goi ? 'after' : t < K.beat6 + .2 ? 'call' : 'cards';
  const fade = (a, b) => ss(seg(t, a, b));
  if (mode === 'before') {
    const header = t < K.b3_muon ? 'Bản rút gọn' : 'Sửa câu chữ ở đâu?';
    const f = panelFrame(pt, header, t >= K.b3_theo ? 'Theo mình' : 'Ví dụ giả định');   // the stamp moves here once the camera leaves the hook
    const tint = [0, 0, 0];
    tint[0] = pulseHold(t, K.b2_sach, K.b2_tinh, .15);
    tint[1] = pulseHold(t, K.b2_tinh, K.b2_ghep, .15);
    tint[2] = pulseHold(t, K.b2_ghep, K.b3_muon, .15);
    const retA = fade(K.b3_trinh, K.b3_trinh + .3);
    const zf = i => i === 7 ? 2 : zoneBefore(i);
    if (t >= K.b3_muon) { tint[0] = tint[1] = 0; tint[2] = retA; }
    if (t >= K.b3_hay) { tint[0] = fade(K.b3_viec, K.b3_viec + .2); tint[1] = fade(K.b3_viec + .2, K.b3_viec + .4); tint[2] = 1; }
    // in beat 3 only the `return` row is tinted until "việc đang bị trộn": then all three zones
    const before = ONS.before;
    before.forEach((ln, i) => {
      const y = f.y + 14 + i * CODE_LH;
      let z = zoneBefore(i), a = tint[z] || 0;
      if (t >= K.b3_muon && t < K.b3_hay) { z = i === 7 ? 2 : -1; a = i === 7 ? retA : 0; }
      if (z >= 0 && a > .01) {
        out(`<rect x="${VX + 6}" y="${y}" width="${VW - 12}" height="${CODE_LH}" fill="${SPOT()[z]}" opacity="${f1(a * .38 * 100) / 100}"/>`);
        out(`<rect x="${VX + 6}" y="${y}" width="10" height="${CODE_LH}" fill="${SPOT()[z]}" opacity="${f1(Math.min(1, a * 1.4) * 100) / 100}"/>`);
      }
      out(`<text x="${VX + 24}" y="${y + 33}" xml:space="preserve" font-family="${FONT.mono}" font-size="${CODE_FS}" font-weight="500" fill="${C.cream}" style="font-variant-ligatures:none;font-feature-settings:'liga' 0,'calt' 0" letter-spacing=".01" data-code="1">${ln.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</text>`);
    });
  } else if (mode === 'after') {
    const f = panelFrame(pt, 'Sau khi tách', null);
    const call = [K.b4_goi, K.b4_goi + .3, K.b4_goi + .6];
    const tint = [0, 1, 2].map(i => fade(call[i], call[i] + .2) * (1 - fade(K.beat5 + .2, K.beat5 + .5)));
    const fmt = fade(K.b5_tim, K.b5_tim + .3), a2 = Math.max(0, fade(K.b5_tim, K.b5_tim + .3));
    ONS.after.forEach((ln, i) => {
      const y = f.y + 14 + i * CODE_LH, z = zoneAfter(i);
      let a = z >= 0 ? tint[z] : 0;
      if (z === 2 && t >= K.b5_tim) a = Math.max(a, fmt * (1 - fade(K.b5_kiem - .2, K.b5_kiem + .1)));
      if (z === 0 && t >= K.b5_kiem) a = Math.max(a, 0);
      if (z >= 0 && a > .01) {
        out(`<rect x="${VX + 6}" y="${y}" width="${VW - 12}" height="${CODE_LH}" fill="${SPOT()[z]}" opacity="${f1(a * .38 * 100) / 100}"/>`);
        out(`<rect x="${VX + 6}" y="${y}" width="10" height="${CODE_LH}" fill="${SPOT()[z]}" opacity="${f1(Math.min(1, a * 1.4) * 100) / 100}"/>`);
      }
      out(`<text x="${VX + 24}" y="${y + 33}" xml:space="preserve" font-family="${FONT.mono}" font-size="${CODE_FS}" font-weight="500" fill="${C.cream}" style="font-variant-ligatures:none;font-feature-settings:'liga' 0,'calt' 0" letter-spacing=".01" data-code="1">${ln.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</text>`);
    });
  } else if (mode === 'call') {
    const f = panelFrame(pt, 'Kiểm tra riêng phép tính', null);
    const a = fade(K.b5_goi + .15, K.b5_goi + .4), v = fade(K.b5_goi + 1.05, K.b5_goi + 1.25);
    out(`<rect x="${VX + 6}" y="${f.y + 14}" width="${VW - 12}" height="${CODE_LH}" fill="${C.teal}" opacity="${f1(a * .38 * 100) / 100}"/>`);
    out(`<rect x="${VX + 6}" y="${f.y + 14}" width="10" height="${CODE_LH}" fill="${C.teal}" opacity="${f1(a * 100) / 100}"/>`);
    out(`<text x="${VX + 24}" y="${f.y + 47}" font-family="${FONT.mono}" font-size="${CODE_FS}" font-weight="500" fill="${C.cream}" opacity="${f1(a * 100) / 100}" style="font-variant-ligatures:none;font-feature-settings:'liga' 0,'calt' 0" letter-spacing=".01" data-code="1">${ONS.call}</text>`);
    const vs = 1 + .12 * Math.sin(Math.PI * clamp((t - K.b5_goi - 1.05) / .35));
    out(`<g opacity="${f1(v * 100) / 100}" transform="translate(${VX + 24} ${f.y + 120}) scale(${f1(vs * 100) / 100})">`);
    out(`<text x="0" y="0" font-family="${FONT.mono}" font-size="56" font-weight="700" fill="${C.cream}" style="font-variant-ligatures:none" data-code="1">→ <tspan fill="${C.tealL}">${ONS.value}</tspan></text>`);
    out('</g>');
  } else {
    const f = panelFrame(pt, 'Cùng dữ liệu thử', null);
    const rows = [['Trước', C.sun, K.b6_nhung - .4], ['Sau', C.teal, K.b6_nhung - .1]];
    rows.forEach(([lab, col, t0], i) => {
      const q = ss(seg(t, t0, t0 + .3)), pa = ss(seg(t, K.beat6 + .5, K.beat6 + .9));
      const y = f.y + 18 + i * 128;
      // empty tray (dashed) with its label, waiting for the printed result
      out(`<g opacity="${f1(pa * (1 - q) * 100) / 100}">`);
      const pl = pulse(t, i === 0 ? K.b6_chay + .4 : K.b6_chay + .93, .5);       // lights up on the spoken word 'trước' / 'sau'
      out(`<rect x="${VX + 16}" y="${y}" width="${VW - 32}" height="108" rx="6" fill="${col}" fill-opacity="${f1(pl * .35 * 100) / 100}" stroke="${pl > .05 ? col : C.cream}" stroke-width="${f1(3 + 3 * pl)}" stroke-dasharray="10 9" stroke-dashoffset="${f1(-t * 24)}" opacity="${f1((.6 + .4 * pl) * 100) / 100}"/>`);
      out(`<text x="${VX + 52}" y="${y + 68}" font-family="${FONT.en}" font-size="50" font-weight="900" fill="${C.cream}" opacity=".75" letter-spacing="1">${lab}</text>`);
      out('</g>');
      if (q <= 0) return;
      const yy = y + (1 - q) * 22;
      out(`<g opacity="${f1(q * 100) / 100}">`);
      shadow(R(VX + 16, yy, VW - 32, 108, 6), 7, 6, C.groundD);
      shape(R(VX + 16, yy, VW - 32, 108, 6), C.cream, 3);
      fillOnly(R(VX + 18, yy + 2, 14, 104, 4), col);
      out(`<text x="${VX + 52}" y="${yy + 68}" font-family="${FONT.en}" font-size="50" font-weight="900" fill="${C.ink}" letter-spacing="1">${lab}</text>`);
      out(`<text x="${VX + 190}" y="${yy + 66}" xml:space="preserve" font-family="${FONT.mono}" font-size="36" font-weight="600" fill="${C.ink}" style="font-variant-ligatures:none;font-feature-settings:'liga' 0,'calt' 0" letter-spacing=".01" data-code="1">${ONS.result}</text>`);
      out('</g>');
    });
    const sq = seg(t, K.b6_dau + .1, K.b6_dau + .5);
    if (sq > 0) {
      const y = f.y + 18 + 2 * 128 + 4, sc = backE(sq, 2.2);
      out(`<g opacity="${f1(clamp(sq * 3) * 100) / 100}" transform="translate(540 ${f1(y + 40)}) scale(${f1(sc * 100) / 100}) translate(-540 ${f1(-(y + 40))})">`);
      shadow(R(VX + 16, y, VW - 32, 80, 6), 7, 6, C.groundD);
      shape(R(VX + 16, y, VW - 32, 80, 6), C.cream, 3);
      // check mark drawn as a path (the fonts have no ✓), plus the words
      const tw_ = tw('Khớp trong các ca đã thử', 40, 900, FONT.en) + 24 * 1.2;
      const x0 = 540 - (50 + tw_) / 2;
      out(`<path d="M${f1(x0)} ${y + 42}L${f1(x0 + 15)} ${y + 58}L${f1(x0 + 42)} ${y + 22}" fill="none" stroke="${C.teal}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>`);
      out(`<text x="${f1(x0 + 62)}" y="${y + 55}" font-family="${FONT.en}" font-size="42" font-weight="900" fill="${C.ink}" letter-spacing="1.2">Khớp trong các ca đã thử</text>`);
      out('</g>');
    }
  }
}
const pulseHold = (t, a, b, ramp) => ss(seg(t, a, a + ramp)) * (1 - ss(seg(t, b - ramp, b)));

// ---------- work-ticket subtitles ----------
function subtitles(t) {
  const cues = TL.cues;
  for (let ci = 0; ci < cues.length; ci++) {
    const s = cues[ci];
    if (!s.burn || t < s.t0 - 1e-6 || t >= s.t1 - 1e-6) continue;
    // the ticket stays up between back-to-back cues; only the text changes (no blink)
    const prev = cues[ci - 1], next = cues[ci + 1];
    const hasPrev = prev && prev.burn && s.t0 - prev.t1 < .25, hasNext = next && next.burn && next.t0 - s.t1 < .25;
    const pin = s.t0 < .05 || hasPrev ? 1 : eo(seg(t, s.t0, s.t0 + .18)), pout = hasNext ? 0 : ei(seg(t, s.t1 - .12, s.t1));
    const op = Math.min(pin, 1 - pout);
    const lines = s.text.replace(/ /g, ' ').split('\n');
    let fs = 40; const maxW = 566;
    while (fs > 34 && Math.max(...lines.map(l => tw(l, fs, 600, FONT.sans))) > maxW) fs -= 1;
    const x = 180, w = 720, y = 1312 + (1 - pin) * 24 + pout * 20, h = 104, stub = 66;
    const n = stn(t);
    out(`<g data-sub="1" opacity="${f1(op * 100) / 100}">`);
    out(`<path d="${R(x, y, w, h, 5)}" fill="${C.ground}" opacity=".28" transform="translate(7 6)"/>`);
    shape(R(x, y, w, h, 5), C.cream, 3);
    fillOnly(R(x + 2, y + 2, stub - 2, h - 4, 4), n ? SPOT()[(n - 1) % 3] : C.paperD);
    out(`<path d="M${x + stub} ${y + 8}V${y + h - 8}" stroke="${C.ink}" stroke-width="2.4" stroke-dasharray="5 6"/>`);
    shape(E(x + stub / 2, y + h / 2, 22), C.cream, 2.6);
    if (n) txt(x + stub / 2, y + h / 2 + 11, String(n), 32, { fam: FONT.en, w: 900, anchor: 'middle', always: true });
    else { line([[x + stub / 2, y + h / 2], [x + stub / 2, y + h / 2 - 15]], 3.2); line([[x + stub / 2, y + h / 2], [x + stub / 2 + 11, y + h / 2 + 5]], 3.2); }
    shape(R(x, y, w, h, 5), null, 3);
    const cx = 540, lh = fs * 1.2, y0 = y + h / 2 - (lines.length - 1) * lh / 2 + fs * 0.34;
    lines.forEach((l, i) => out(`<text x="${f1(cx)}" y="${f1(y0 + i * lh)}" font-family="${FONT.sans}" font-size="${fs}" font-weight="600" fill="${C.ink}" text-anchor="middle" data-sub-text="1">${l}</text>`));
    out('</g>');
  }
}

// ---------- end card: the factory goes dark, a nameplate stands on the ground line ----------
function endCard(t, vb) {
  const t0 = K.beat8;
  const vq = ss(seg(t, t0 - .5, t0 + .2));
  if (vq > .01) out(`<rect x="${VX}" y="${VY}" width="${VW}" height="${vb - VY}" fill="${C.paper}" opacity="${f1(vq * .95 * 100) / 100}"/>`);
  if (t < t0 - .02) return;
  const q = t - t0, s = clamp(1 - Math.exp(-7 * q) * Math.cos(12 * q), 0, 1.1);
  const w = 680, h = 330, x = 540 - w / 2, gy = 1130, y = gy - 40 - h, dy = (1 - s) * -220;
  out(`<path d="M${VX} ${gy}H${VX + VW}" stroke="${C.ink}" stroke-width="3.4"/>`);
  out(`<g opacity="${f1(clamp(q * 8) * 100) / 100}" transform="translate(0 ${f1(dy)})">`);
  for (const px of [x + 110, x + w - 110]) shape(R(px - 10, y + h - 4, 20, 44 - dy, 2), C.sun, 2.8);
  shadow(R(x, y, w, h, 6), 14, 10);
  shape(R(x, y, w, h, 6), C.cream, 4);
  out(`<path d="${R(x + 12, y + 12, w - 24, h - 24, 3)}" fill="none" stroke="${C.ink}" stroke-width="1.6" opacity=".5"/>`);
  for (const [cx, cy] of [[x + 24, y + 24], [x + w - 24, y + 24], [x + 24, y + h - 24], [x + w - 24, y + h - 24]]) out(`<circle cx="${cx}" cy="${cy}" r="5" fill="${C.ink}"/>`);
  const L = TL.outro, ix = L.indexOf(' để ');
  const l1 = L.slice(0, ix), l2 = L.slice(ix + 1);
  out(`<text x="540" y="${y + 106}" font-family="${FONT.en}" font-size="54" font-weight="900" fill="${C.ink}" text-anchor="middle" letter-spacing="1" data-outro="1">${l1}</text>`);
  out(`<text x="540" y="${y + 178}" font-family="${FONT.en}" font-size="54" font-weight="900" fill="${C.ink}" text-anchor="middle" letter-spacing="1" data-outro="1">${l2}</text>`);
  fillOnly(R(x + 60, y + 214, w - 120, 5, 2), C.red);
  out(`<text x="540" y="${y + 276}" font-family="${FONT.sans}" font-size="34" font-weight="700" fill="${C.ink}" text-anchor="middle" data-outro="1">Giọng đọc tạo bằng TTS (AI)</text>`);
  out('</g>');
}

// ---------- the two small plants (before | after) in beat 6 ----------
function drawPair(t, vh, vb) {
  const k = ss(seg(t, K.beat6 + .35, K.beat6 + .95)) * (1 - ss(seg(t, K.beat7 - .5, K.beat7 - .1)));   // left plant fades in (and out)
  out(`<g opacity="${f1(k * 100) / 100}">`);
  drawWorld(t, MINIL, vh, { mini: true, plant: { forceAfter: false, dim: [0, 0, 0], glow: [0, 0, 0] }, id: 'L' });
  out('</g>');
}

// ---------- 'Ví dụ giả định' flag: fixed strip under the subtitle ticket, centred on x=540, from 16.25 s to the end card ----------
function flagChip(t) {
  const a = ss(seg(t, K.b3_theo - .12, K.b3_theo)) * (1 - ss(seg(t, K.beat8 - .5, K.beat8 - .25)));
  if (a < .01) return;
  const txt_ = 'Ví dụ giả định', w = Math.round(tw(txt_, 30, 700, FONT.sans) + 28), x = 540 - w / 2, y = 1431;
  out(`<g data-flag="1" opacity="${f1(a * 100) / 100}">`);
  shape(R(x, y, w, 34, 4), C.cream, 2.4);
  out(`<text x="540" y="${y + 25}" font-family="${FONT.sans}" font-size="30" font-weight="700" fill="${C.ink}" text-anchor="middle">${txt_}</text>`);
  out('</g>');
}

// ---------- one frame ----------
function frame(t) {
  S.length = 0; UID = 0;
  out(`<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1920" viewBox="0 0 1080 1920">`);
  out(`<rect width="1080" height="1920" fill="${C.paper}"/>`);
  const { pt, vb } = layout(t), vh = vb - VY;
  const clipId = 'vclip';
  out(`<clipPath id="${clipId}"><rect x="${VX}" y="${VY}" width="${VW}" height="${f1(vh)}"/></clipPath>`);
  out(`<path d="${R(VX, VY, VW, vh, 6)}" fill="${C.shade}" transform="translate(9 8)"/>`);
  out(`<rect x="${VX}" y="${VY}" width="${VW}" height="${f1(vh)}" fill="${C.paper}"/>`);
  out(`<g clip-path="url(#${clipId})">`);
  const cam = camera(t, vh);
  if (cam) drawWorld(t, cam, vh);
  else {
    const cr = camR(t);
    if (t < K.beat7 - .2 || t > K.beat6) {
      if (t < K.beat7 - .5) { /* pair */ drawPair(t, vh, vb); drawWorld(t, cr, vh, { mini: true, plant: { forceAfter: true }, id: 'R' }); }
      else drawWorld(t, cr, vh, { mini: cr.z < .8, fin: true });
    }
    if (t >= K.beat7 - .5 && t < K.beat7 + .2) drawPair(t, vh, vb);
  }
  // fixed labels over the two plants
  if (t >= K.beat6 + .5 && t < K.beat7 - .4) {
    const la = ss(seg(t, K.beat6 + .5, K.beat6 + .9)) * (1 - ss(seg(t, K.beat7 - .8, K.beat7 - .5)));
    out(`<g opacity="${f1(la * 100) / 100}">`);
    for (const [lab, cx] of [['Trước', 360], ['Sau', 720]]) {
      const w = tw(lab, 46, 900, FONT.en) + 56;
      shadow(R(cx - w / 2, VY + 16, w, 64, 4), 6, 5);
      shape(R(cx - w / 2, VY + 16, w, 64, 4), C.cream, 2.8);
      out(`<text x="${cx}" y="${VY + 62}" font-family="${FONT.en}" font-size="46" font-weight="900" fill="${C.ink}" text-anchor="middle" letter-spacing="1.2">${lab}</text>`);
    }
    out('</g>');
  }
  out('</g>');
  KS = 1; ZL = 1;
  out(`<rect x="${VX}" y="${VY}" width="${VW}" height="${f1(vh)}" fill="none" stroke="${C.ink}" stroke-width="4" rx="6"/>`);
  endCard(t, vb);
  drawPanel(t, pt);
  if (!new URLSearchParams(location.search).get('nosub')) subtitles(t);
  flagChip(t);
  out('</svg>');
  return S.join('\n');
}

function makeGrain() {
  const cv = document.createElement('canvas'); cv.width = 1080; cv.height = 1920;
  const g = cv.getContext('2d'), im = g.createImageData(1080, 1920), d = im.data;
  let s = 7; const rnd = () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
  for (let i = 0; i < d.length; i += 4) { const v = 255 - rnd() * 30; d[i] = v; d[i + 1] = v - 2; d[i + 2] = v - 5; d[i + 3] = 255; }
  g.putImageData(im, 0, 0);
  g.globalAlpha = .05; g.strokeStyle = '#6B5A40';
  for (let i = 0; i < 900; i++) { const x = rnd() * 1080, y = rnd() * 1920, l = 20 + rnd() * 80; g.lineWidth = .6 + rnd(); g.beginPath(); g.moveTo(x, y); g.lineTo(x + l, y + (rnd() - .5) * 4); g.stroke(); }
  cv.id = 'grain'; document.body.appendChild(cv);
}

// ---------- sound events (read by events.mjs → mix.py) ----------
function buildEvents() {
  const ev = [];
  const E_ = (t, type, o = {}) => ev.push({ t: +t.toFixed(3), type, ...o });
  E_(0, 'start');
  for (const [k, ty] of [['b1_ham', 'sign'], ['b4_ham', 'booth'], ['b7_theo', 'sign'], ['b7_tach', 'sign'], ['b7_chay', 'sign']]) E_(K[k], ty);
  // machines: every cycle
  const m1 = K.b2_sach, m2 = K.b2_tinh, m3 = K.b2_ghep;
  for (let t = m1; t < K.beat8; t += 1.0) E_(t, 'cut');
  for (let t = m3; t < K.beat8; t += 1.0) E_(t, 'stamp');
  for (let t = K.b2_tinh; t < K.b5_goi; t += 1.8) for (let k = 0; k < 5; k++) if (t + k * .25 + .16 < K.b5_goi) E_(t + k * .25 + .12, 'ball', { k });
  for (const t0 of [K.b5_goi, K.b7_chay]) for (let k = 0; k < 5; k++) E_(t0 + k * .2 + .12, 'ball', { k });
  E_(K.b2_sach, 'start1'); E_(K.b2_tinh, 'start2'); E_(K.b2_ghep, 'start3');
  E_(K.b3_muon + .25, 'run'); E_(K.b3_kia - .05, 'arrive');
  E_(K.b3_theo, 'chip');
  E_(K.b4_tach, 'floors'); E_(K.b4_tach + .12, 'floors2');
  E_(K.b4_tach + .35, 'shutter'); E_(K.b4_tach + .5, 'shutter');
  [K.b4_ten - .5, K.b4_ten - .25, K.b4_ten].forEach((t, i) => E_(t, 'plaque', { i }));
  [K.b2_sach, K.b2_tinh, K.b2_ghep].forEach((t, i) => E_(t, 'plaque', { i }));
  [K.b4_goi, K.b4_goi + .3, K.b4_goi + .6].forEach((t, i) => E_(t, 'lamp', { i }));
  E_(K.b5_sua, 'whoosh'); E_(K.b5_kiem, 'whoosh'); E_(K.b5_goi - .4, 'walk');
  E_(K.b5_goi + 1.2, 'result');
  E_(K.beat6, 'pull'); E_(K.b6_nhung, 'card'); E_(K.b6_nhung + .3, 'card'); E_(K.b6_dau + .1, 'match');
  E_(K.beat7, 'pull'); [K.b7_phan, K.b7_phan + .5, K.b7_phan + 1.0].forEach((t, i) => E_(t, 'lamp', { i }));
  E_(K.beat8, 'plate');
  return ev.sort((a, b) => a.t - b.t);
}

async function boot() {
  TL = await (await fetch('timeline.json')).json();
  ONS = await (await fetch('onscreen.json')).json();
  K = TL.K;
  window.DUR = TL.dur; window.EV = buildEvents();
  const vi = 'Đđ Àà Ảả Ạạ Ắắ Ặặ Ấấ Ậậ Ếế Ệệ Ốố Ộộ Ớớ Ợợ Ứứ Ựự';
  await Promise.all([
    document.fonts.load('900 40px BSD', vi), document.fonts.load('800 40px BSD', vi),
    document.fonts.load('700 40px ARC', vi), document.fonts.load('600 40px ARC', vi),
    document.fonts.load('500 36px JBM', vi), document.fonts.load('600 36px JBM', vi), document.fonts.load('700 56px JBM', vi),
  ]);
  await document.fonts.ready;
  CART_W = Math.ceil(tw('Đổi cách trình bày', 30, 800, FONT.en) + 18 * .8 + 20);
  CART_PW = Math.ceil(tw('Ví dụ giả định', 30, 800, FONT.en) + 14 * .8 + 20);
  CART_WB = Math.ceil(tw('trình bày', 40, 800, FONT.en) + 9 * .8 + 24);
  makeGrain();
  window.render = t => { document.getElementById('stage').innerHTML = frame(Math.min(t, window.DUR - .001)); };
  window.render(0);
  window.READY = true;
}
boot();
