// SWE-13 · pip-simulation. render(t) depends on t only. Two Pips (the two threads) act out the steps of onscreen.json on a paper board.
// Every step (who, what, which value) comes from research/code/onscreen_pip.py via timeline.json; only the staging is written here.
import * as THREE from 'three';
import { makeStage, decal, rr, W, H, BOARD } from './stage.js';
import { Pip } from './blob.js';
import { PAL, groundOf, mix } from './palette.js';
import { clamp, lerp, seg, ss, eio, eo, back } from '/core/lib.js';

const CX = W / 2;
export async function build(T, canvas, ov) {
  const { K, cues, dur: DUR, steps: ST } = T;
  const ctx = ov.getContext('2d');
  const { renderer, scene, camera } = makeStage(canvas);
  const SY = 175;                                                    // the picture is shifted up by this many px (clean ground for the type below)
  camera.setViewOffset(W, H, 0, SY, W, H);

  // ---------------- cast ----------------
  const COL = { A: PAL.cobalt, B: PAL.rose };
  const pip = { A: new Pip(COL.A), B: new Pip(COL.B) };
  const SIDE = { A: -1, B: 1 }, STAND = { A: [-1.9, .15], B: [1.9, .15] };
  scene.add(pip.A.root, pip.B.root);

  // the counter tile: a printed card on the board, its digit is the one big number of the frame
  const TS = 1.9;
  const tile = decal(TS, TS, 220, (g, w, h, val, st = {}) => {
    g.fillStyle = groundOf(PAL.butter); rr(g, 6, 6, w - 12, h - 12, 46); g.fill();
    g.lineWidth = 6; g.strokeStyle = PAL.ink; g.globalAlpha = .55; rr(g, 6, 6, w - 12, h - 12, 46); g.stroke(); g.globalAlpha = 1;
    g.fillStyle = PAL.ink; g.textAlign = 'left'; g.globalAlpha = .75; g.font = '600 80px Fredoka'; let m = g.measureText('Bộ đếm'); g.fillText('Bộ đếm', w / 2 - (m.actualBoundingBoxRight - m.actualBoundingBoxLeft) / 2, 104); g.globalAlpha = 1;
    g.font = '600 270px Fredoka'; g.textBaseline = 'alphabetic'; m = g.measureText(String(val)); g.fillText(String(val), w / 2 - (m.actualBoundingBoxRight - m.actualBoundingBoxLeft) / 2, h * .86);
    if (st.under) { g.fillStyle = PAL.mint; rr(g, w * .3, h * .86, w * .4, 14, 7); g.fill(); }
  });
  scene.add(tile.mesh);
  // printed station rings under the Pips, and the printed letter plates in front of them
  const station = (L) => { const d = decal(1.45, 1.45, 140, (g, w, h) => { g.strokeStyle = COL[L]; g.globalAlpha = .55; g.lineWidth = 7; g.setLineDash([22, 16]); g.beginPath(); g.arc(w / 2, h / 2, w / 2 - 10, 0, 7); g.stroke(); }); d.repaint(); d.mesh.position.set(STAND[L][0], .011, STAND[L][1]); scene.add(d.mesh); return d; };
  station('A'); station('B');
  const plate = (L) => { const d = decal(.85, .85, 180, (g, w, h) => { g.fillStyle = groundOf(COL[L]); rr(g, 8, 8, w - 16, h - 16, 40); g.fill(); g.fillStyle = PAL.ink; g.font = '600 120px Fredoka'; g.textAlign = 'left'; const m = g.measureText(L); g.fillText(L, w / 2 - (m.actualBoundingBoxRight - m.actualBoundingBoxLeft) / 2, h * .68); }); d.repaint(); d.mesh.position.set(STAND[L][0], .013, STAND[L][1] + 1.4); scene.add(d.mesh); return d; };
  plate('A'); plate('B');

  // cards: what a thread holds in its hand (its private copy)
  const cardTexCache = {};
  const cardTex = (L, v) => { const k = L + v; if (cardTexCache[k]) return cardTexCache[k]; const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d');
    g.fillStyle = PAL.board; rr(g, 12, 12, 232, 232, 44); g.fill(); g.lineWidth = 12; g.strokeStyle = COL[L]; rr(g, 12, 12, 232, 232, 44); g.stroke();
    g.fillStyle = PAL.ink; g.font = '600 170px Fredoka'; g.textAlign = 'left'; const m = g.measureText(String(v)); g.fillText(String(v), 128 - (m.actualBoundingBoxRight - m.actualBoundingBoxLeft) / 2, 178);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return (cardTexCache[k] = t); };
  const card = {};
  for (const L of ['A', 'B']) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: cardTex(L, 0), transparent: true, depthTest: false })); s.renderOrder = 10; s.scale.setScalar(.01); scene.add(s); card[L] = s; }
  // the lock (mint: the one thing to watch)
  const lock = new THREE.Group(); { const mat = new THREE.MeshStandardMaterial({ color: PAL.mint, roughness: .6 });
    const b = new THREE.Mesh(new THREE.BoxGeometry(.62, .46, .3), mat); b.castShadow = true; lock.add(b);
    const sh = new THREE.Mesh(new THREE.TorusGeometry(.19, .055, 10, 24, Math.PI), mat); sh.position.y = .23; lock.add(sh);
    const kh = new THREE.Mesh(new THREE.CylinderGeometry(.045, .045, .32, 10).rotateX(Math.PI / 2), new THREE.MeshStandardMaterial({ color: PAL.ink })); kh.position.set(0, 0, .0); lock.add(kh); lock.scale.setScalar(1.15); scene.add(lock); }
  const win = decal(2.1, 2.1, 160, (g, w, h) => { g.strokeStyle = PAL.mint; g.lineWidth = 10; rr(g, 8, 8, w - 16, h - 16, 40); g.stroke(); }); win.repaint(); win.mesh.position.y = .02; win.mesh.material.opacity = 0; scene.add(win.mesh);

  // ---------------- data: steps come from the checked demo (never typed) ----------------
  const stp = (s) => { const [who, what, val] = s.split(' '); return { who, what, val: val === undefined ? undefined : +val }; };
  const IL = ST.interleaved.map(stp), LK = ST.locked.map(stp);
  const have = (a, who, what) => a.find(s => s.who === who && s.what === what);
  const R = { A: { read: have(IL, 'A', 'read').val, write: have(IL, 'A', 'write').val }, B: { read: have(IL, 'B', 'read').val, write: have(IL, 'B', 'write').val } };
  const finalBad = T.results.interleaved, finalOk = T.results.locked, NEED = T.expected;

  // ---------------- schedules ----------------
  const k = n => { if (!(n in K)) throw new Error('missing mark ' + n); return K[n]; };
  const tileKeys = [[-1, 0], [k('b2_ghi'), 1], [k('b3_gio') + .15, 0], [k('b3_Aghi'), R.A.write], [k('b3_Bghi'), R.B.write], [k('b5_giu') - .2, 0], [k('b5_A_write'), 1], [k('b5_B_write'), finalOk],
    [k('b6_db') - .3, 0], [k('b6_update1'), 1], [k('b6_update2'), 2]];
  const tileVal = t => { let v = 0; for (const [a, b] of tileKeys) if (t >= a) v = b; return v; };
  const tileChange = t => Math.min(...tileKeys.map(([a]) => Math.abs(t - a)).filter((_, i) => tileKeys[i][0] > 0), 9);
  // cards: key = arrive at 'at' ('off' | 'tile' | 'head') at time t with value val, travelling for d seconds before t
  const cardKeys = {
    A: [[-1, 'off', 0, 0], [k('b2_doc'), 'head', 0, .7], [k('b2_cong'), 'head', 1, 0], [k('b2_ghi'), 'tile', 1, .7], [k('b2_ghi') + .5, 'off', 1, 0],
        [k('b3_Adoc'), 'head', R.A.read, .7], [k('b3_Aghi') - .9, 'head', R.A.read + 1, 0], [k('b3_Aghi'), 'tile', R.A.write, .7], [k('b3_Aghi') + .55, 'off', 0, 0],
        [k('b5_A_read'), 'head', 0, .6], [k('b5_A_add'), 'head', 1, 0], [k('b5_A_write'), 'tile', 1, .6], [k('b5_A_write') + .5, 'off', 0, 0]],
    B: [[-1, 'off', 0, 0], [k('b3_Bdoc'), 'head', R.B.read, .7], [k('b3_Bcong'), 'head', R.B.read + 1, 0], [k('b3_Bghi'), 'tile', R.B.write, .7], [k('b3_Bghi') + .55, 'off', 0, 0],
        [k('b5_B_read'), 'head', 1, .6], [k('b5_B_add'), 'head', 2, 0], [k('b5_B_write'), 'tile', 2, .6], [k('b5_B_write') + .5, 'off', 0, 0]],
  };
  const headAt = L => { const p = pipPos(L); return [p.x, 1.95, p.z]; };
  const tileAt = L => [SIDE[L] * .45, .3, 1.95];
  const where = (L, at) => at === 'head' ? headAt(L) : tileAt(L);
  function cardState(L, t) {
    const ks = cardKeys[L]; let i = 0; while (i + 1 < ks.length && ks[i + 1][0] <= t + 1e-9) i++;
    const p = ks[i], n = ks[i + 1];
    let at = p[1], val = p[3 - 1], pos = p[1] === 'off' ? null : where(L, p[1]), vis = p[1] === 'off' ? 0 : 1, since = t - p[0], pop = 0;
    if (n) { const tr = n[0] - n[3]; if (t >= tr && n[3] > 0) { const e = eio(seg(t, tr, n[0])); const a = p[1] === 'off' ? where(L, n[1] === 'head' ? 'tile' : 'head') : where(L, p[1]), b = n[1] === 'off' ? where(L, 'tile') : where(L, n[1]);
        pos = [lerp(a[0], b[0], e), lerp(a[1], b[1], e) + Math.sin(Math.PI * e) * .9, lerp(a[2], b[2], e)]; vis = p[1] === 'off' ? ss(seg(t, tr, tr + .15)) : 1; val = e < .5 ? p[2] : n[2]; if (n[1] === 'off') vis = 0; if (p[1] === 'off') val = n[2]; }
      else if (n[3] === 0 && n[1] === p[1] && t >= n[0]) { /* handled by next loop turn */ } }
    if (p[1] !== 'off') val = p[2];
    if (n && n[3] > 0 && t >= n[0] - n[3] && p[1] === 'off') val = n[2];
    if (p[3] === 0 && p[1] !== 'off' && i > 0 && ks[i - 1][1] === p[1]) pop = back(seg(t, p[0], p[0] + .3));   // value changed in place: a pop
    return { pos, vis, val, pop, since };
  }
  // Pip acting: yaw keys (0 = facing the camera, +π/2 = facing +x), expression keys, hops
  const face = L => SIDE[L] * -1 * .4;                      // facing the tile
  const tilt = L => SIDE[L] * -1 * .2;                              // three-quarter: toward the tile and the viewer
  const yawKeys = {
    A: [[-1, tilt('A')], [k('b2_doc') - .3, face('A')], [k('b3_gio'), face('A')], [k('b4_race'), tilt('A')], [k('b5_giu') - .3, face('A')], [k('b6_cach2'), tilt('A')], [k('b7_race'), 0]],
    B: [[-1, tilt('B')], [k('b3_Bdoc') - .4, face('B')], [k('b4_race'), tilt('B')], [k('b5_giu') - .3, face('B')], [k('b6_cach2'), tilt('B')], [k('b7_race'), 0]],
  };
  const keyVal = (ks, t, f = x => x) => { let i = 0; while (i + 1 < ks.length && ks[i + 1][0] <= t) i++; const p = ks[i], n = ks[i + 1]; if (!n) return p[1]; return lerp(p[1], n[1], ss(seg(t, n[0] - .45, n[0]))); };
  const exprKeys = {
    A: [[-1, 'neutral'], [k('b1_cong'), 'happy'], [k('b2_doc'), 'neutral'], [k('b3_hai'), 'sad'], [k('b4_race'), 'surprised'], [k('b5_giu'), 'neutral'], [k('b5_kq2'), 'happy'], [k('b7_race'), 'neutral']],
    B: [[-1, 'neutral'], [k('b1_cong'), 'happy'], [k('b2_doc'), 'neutral'], [k('b3_Bdoc'), 'neutral'], [k('b3_hai'), 'surprised'], [k('b4_race'), 'surprised'], [k('b5_cho'), 'sleepy'], [k('b5_Bcho'), 'sleepy'], [k('b5_B_read'), 'neutral'], [k('b5_kq2'), 'happy'], [k('b7_race'), 'neutral']],
  };
  const exprAt = (L, t) => { let e = 'neutral'; for (const [a, b] of exprKeys[L]) if (t >= a) e = b; return e; };
  const hops = { A: [k('b1_cong'), k('b3_Aghi'), k('b5_A_write'), k('b6_update1')], B: [k('b1_cong'), k('b3_Bghi'), k('b5_B_write'), k('b6_update2')] };
  const hopAt = (L, t) => Math.max(0, ...hops[L].map(h => (t >= h && t < h + .42) ? Math.sin(Math.PI * (t - h) / .42) : 0));
  const blinkAt = (L, t) => { const per = 3.1 + (L === 'B') * .7, ph = (t + (L === 'B') * 1.3) % per; return ph < .15 ? Math.sin(Math.PI * ph / .15) : 0; };
  const sepAt = t => 0;
  // positions: they stay at their stations (they act at a distance by sending cards), except a lean toward the tile when acting
  function pipPos(L) { return { x: STAND[L][0], z: STAND[L][1] }; }
  // lock keys: 'free' | 'A' | 'B'
  const lockKeys = [[-1, 'free', 0], [k('b5_giu'), 'A', .7], [k('b5_nha') + .6, 'B', .9], [k('b5_B_unlock'), 'free', .8]];
  const lockHome = { free: [0, .4, -1.55], A: [-1.0, .5, -1.55], B: [1.0, .5, -1.55] };
  function lockState(t) {
    let i = 0; while (i + 1 < lockKeys.length && lockKeys[i + 1][0] <= t) i++;
    const p = lockKeys[i], n = lockKeys[i + 1]; let a = lockHome[p[1]], pos = a, vis = t >= lockKeys[1][0] - .7 ? 1 : 0;
    if (t < k('b5_giu') - 1.1 || t > k('b5_B_unlock') + 1.0) vis = 0; else vis = Math.min(ss(seg(t, k('b5_giu') - 1.1, k('b5_giu') - .6)), 1 - ss(seg(t, k('b5_B_unlock') + .5, k('b5_B_unlock') + 1.0)));
    if (n && t >= n[0] - n[2]) { const e = eio(seg(t, n[0] - n[2], n[0])), b = lockHome[n[1]]; pos = [lerp(a[0], b[0], e), lerp(a[1], b[1], e) + Math.sin(Math.PI * e) * .8, lerp(a[2], b[2], e)]; }
    return { pos, vis, held: p[1] };
  }

  // ---------------- camera: one continuous move, keys eased; the opening shows the whole board and both Pips ----------------
  const CK = [   // t, camera position, look target, fov
    [0, [0, 15.8, 13.0], [0, 0, .5], 38], [k('b2_doc') - .6, [0, 15.8, 13.0], [0, 0, .5], 38], [k('b2_ghi') + 1, [0, 15.8, 13.0], [0, 0, .5], 38],
    [k('b3_gio') + .6, [0, 15.8, 13.0], [0, 0, .5], 38], [k('b3_Aghi') - 1, [0, 15.8, 13.0], [0, 0, .5], 38], [k('b4_race') + .4, [0, 16.6, 13.4], [0, 0, .5], 38],
    [k('b5_giu') - .4, [0, 15.8, 13.0], [0, 0, .5], 38], [k('b5_B_read') + .2, [0, 15.8, 13.0], [0, 0, .5], 38], [k('b5_kq2') + .4, [0, 15.8, 13.0], [0, 0, .5], 38],
    [k('b6_cach2'), [0, 15.8, 13.0], [0, 0, .5], 38], [k('b7_race'), [0, 15.8, 13.0], [0, 0, .5], 38], [DUR, [0, 16.8, 13.6], [0, 0, .5], 38],
  ];
  function setCam(t) {
    let i = 0; while (i + 1 < CK.length && CK[i + 1][0] <= t) i++; const a = CK[i], b = CK[i + 1] || a, e = b === a ? 0 : eio(seg(t, a[0], b[0]));
    const P = [0, 1, 2].map(j => lerp(a[1][j], b[1][j], e)), G = [0, 1, 2].map(j => lerp(a[2][j], b[2][j], e));
    const dr = Math.sin(t * .35) * .0;     // no drift: the camera is exactly symmetric about x = 540 whenever it looks at x = 0
    camera.position.set(P[0] + dr, P[1], P[2]); camera.lookAt(G[0], G[1], G[2]); camera.fov = lerp(a[3], b[3], e); camera.updateProjectionMatrix(); camera.setViewOffset(W, H, 0, SY, W, H);
  }
  const toScreen = (v) => { const p = new THREE.Vector3(v[0], v[1], v[2]).project(camera); return [(p.x * .5 + .5) * W, (1 - (p.y * .5 + .5)) * H]; };

  // ---------------- 2D layer ----------------
  const INK = PAL.ink, ink = a => `rgba(38,42,59,${a})`;
  const a01 = (t, t0, d = .3) => ss(seg(t, t0, t0 + d)), out = (t, t1, d = .25) => 1 - ss(seg(t, t1, t1 + d));
  function ctext(s, cx, y, font, color, al = 1, ls = '0px') {   // ink-centred on cx (actualBoundingBox), not advance-centred
    ctx.save(); ctx.font = font; ctx.letterSpacing = ls; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic'; const m = ctx.measureText(s);
    ctx.fillStyle = color; ctx.globalAlpha = al; ctx.fillText(s, cx - (m.actualBoundingBoxRight - m.actualBoundingBoxLeft) / 2, y); ctx.restore(); return m;
  }
  const plate2 = (x, y, w, h, al = .86, fill = PAL.board) => { ctx.save(); ctx.globalAlpha = al; ctx.fillStyle = fill; rr(ctx, x, y, w, h, 30); ctx.fill(); ctx.globalAlpha = al * .8; ctx.lineWidth = 3; ctx.strokeStyle = PAL.gridHeavy; rr(ctx, x, y, w, h, 30); ctx.stroke(); ctx.restore(); };
  const badge = (t) => {   // fixed through beats 1-6 (fact-check: the "assumed example / simulation" flag stays for the whole demo)
    const al = a01(t, -1, .01) * out(t, k('beat7') - .3); if (al <= 0) { return; }
    const s = 'Ví dụ giả định · mô phỏng', f = '600 34px Inter'; ctx.font = f; const w = ctx.measureText(s).width + 70;
    plate2(CX - w / 2, 262, w, 62, .9 * al, groundOf(PAL.butter)); ctext(s, CX, 304, f, ink(.95), al);
  };
  const badge7 = (t) => { const al = a01(t, k('beat7')); if (al <= 0) return; const s = 'Chỉ là mô phỏng', f = '600 34px Inter'; ctx.font = f; const w = ctx.measureText(s).width + 70; plate2(CX - w / 2, 262, w, 62, .9 * al, groundOf(PAL.butter)); ctext(s, CX, 304, f, ink(.95), al); };

  const MONO = '500 38px JetBrains', ROW = 46;
  // panel rows are (text, color, alpha) at y; the panel lives in y 1000..1290 (above the subtitle zone)
  const PX = 180, PW = 720, PY = 980, PH = 274;
  const dotRow = (L, s, y, al, gx = PX + 52) => { ctx.save(); ctx.globalAlpha = al; ctx.fillStyle = COL[L]; ctx.beginPath(); ctx.arc(gx, y - 12, 14, 0, 7); ctx.fill(); ctx.restore(); ctx.save(); ctx.font = '600 38px Inter'; ctx.textAlign = 'left'; ctx.fillStyle = INK; ctx.globalAlpha = al; ctx.fillText(s, gx + 34, y); ctx.restore(); };

  function layer(t) {
    ctx.clearRect(0, 0, W, H);
    badge(t); badge7(t);
    // beat 1: the headline (all of it in frame from the first frame)
    const b1 = out(t, k('beat2') - .1);
    if (b1 > 0) { const a = Math.min(1, a01(t, -1, .01)) * b1;
      plate2(CX - 330, 352, 660, 208, .8 * a);
      ctext('2 luồng, mỗi luồng +1', CX, 428, '600 54px Fredoka', ink(.95), a);
      ctext('Kết quả: 1 hay 2?', CX, 512, '600 70px Fredoka', ink(.98), a); }
    // beat 2: three steps + the code of one thread
    const b2 = a01(t, k('beat2') + .05) * out(t, k('beat3') - .15);
    if (b2 > 0) {
      ctext('3 bước: đọc · cộng · ghi', CX, 440, '600 56px Fredoka', ink(.95), b2);
      plate2(PX, PY, PW, 232, .88 * b2);
      const L = T.code, hot = t < k('b2_cong') ? 0 : t < k('b2_ghi') ? 1 : 2;
      for (let i = 0; i < 3; i++) { const y = PY + 84 + i * 66; if (hot === i) { ctx.save(); ctx.globalAlpha = .28 * b2; ctx.fillStyle = PAL.butter; rr(ctx, PX + 20, y - 44, PW - 40, 58, 14); ctx.fill(); ctx.restore(); }
        ctx.save(); ctx.font = MONO; ctx.letterSpacing = '0.5px'; ctx.fillStyle = INK; ctx.globalAlpha = b2 * (hot === i ? 1 : .6); ctx.textAlign = 'left'; ctx.fillText(L[i], PX + 40, y); ctx.restore(); }
    }
    // beat 3 + 4: the step log, in the order the scheduler ran them (rows appear as each step happens)
    const b3 = a01(t, k('b3_Adoc') - .35) * out(t, k('beat5') - .15);
    if (b3 > 0) {
      plate2(PX, PY, PW, PH, .88 * b3);
      const rows = [['A', 'A read ' + R.A.read, k('b3_Adoc')], ['B', 'B read ' + R.B.read, k('b3_Bdoc')], ['A', 'A write ' + R.A.write, k('b3_Aghi')], ['B', 'B write ' + R.B.write, k('b3_Bghi')]];
      ctx.font = '600 38px Inter'; const mw = Math.max(...rows.map(r => ctx.measureText(r[1]).width)), gx = CX - (48 + mw) / 2 + 14;   // block (dot + text) centred on x = 540
      rows.forEach(([L, s, tt], i) => dotRow(L, s, PY + 52 + i * ROW, a01(t, tt - .15, .25) * b3, gx));
      const ar = a01(t, k('b3_hai') + .2); ctx.save(); ctx.globalAlpha = ar * b3; ctext(`Kết quả: ${finalBad} (cần ${NEED})`, CX, PY + 52 + 4 * ROW + 20, '600 42px Inter', INK, ar * b3); ctx.restore();
      // beat 4: the window, as a bracket from A's read to A's write (what B can slip into)
      const w4 = a01(t, k('b4_khoang') - .3, .5) * out(t, k('beat5') - .3, .2) * b3;
      if (w4 > 0) { const y0 = PY + 52 - 30, y1 = PY + 52 + 2 * ROW + 12; ctx.save(); ctx.globalAlpha = w4; ctx.strokeStyle = PAL.mint; ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.beginPath(); const bx = gx + 34 + mw + 40; ctx.moveTo(bx - 20, y0); ctx.lineTo(bx, y0); ctx.lineTo(bx, y1); ctx.lineTo(bx - 20, y1); ctx.stroke(); ctx.restore(); }
    }
    const h4 = a01(t, k('b4_race')) * out(t, k('beat5') - .15);
    if (h4 > 0) { plate2(CX - 345, 352, 690, lerp(136, 214, a01(t, k('b4_cwe') - .1)), .85 * h4); ctext('Race condition', CX, 438, '600 76px Fredoka', ink(.98), h4); ctext('CWE-362: khoảng thời gian bị chen vào', CX, 510, '600 34px Inter', ink(.92), a01(t, k('b4_cwe')) * h4); }
    // beat 5: lock
    const b5 = a01(t, k('beat5') + .1) * out(t, k('beat6') + .6);
    if (b5 > 0) {
      plate2(PX, PY, PW, 232, .88 * b5);
      ctx.save(); ctx.font = MONO; ctx.letterSpacing = '0.5px'; ctx.fillStyle = INK; ctx.globalAlpha = b5; ctx.textAlign = 'left'; ctx.fillText('with lock:', PX + 40, PY + 84); ctx.restore();
      const a2 = a01(t, k('b5_chay')) * b5; ctext('B chờ → kết quả ' + finalOk + ' (cùng lịch)', CX, PY + 170, '600 40px Inter', INK, a2);
    }
    // beat 6: two cards, the second flagged as an opinion
    const b6 = a01(t, k('beat6') + .1) * out(t, k('beat7') - .15);
    if (b6 > 0) {
      const a1 = a01(t, k('b6_giam')) * b6; plate2(CX - 330, 352, 660, 120, .86 * a1); ctext('Giảm dùng chung dữ liệu', CX, 430, '600 52px Fredoka', ink(.96), a1);
      const a2 = a01(t, k('b6_theo')) * b6; plate2(PX, PY, PW, 206, .9 * a2, groundOf(PAL.butter));
      ctext('Theo mình: một lệnh UPDATE', CX, PY + 84, '600 44px Inter', ink(.97), a2); ctext('(PostgreSQL, Read Committed)', CX, PY + 148, '500 38px Inter', ink(.88), a2);
    }
    // beat 7
    const b7 = a01(t, k('beat7') + .1) * out(t, k('beat8') - .1);
    if (b7 > 0) { plate2(CX - 345, 352, 690, 120, .86 * b7); ctext('Khó bắt khi khung thời gian hẹp', CX, 428, '600 46px Fredoka', ink(.96), b7); }
    // outro: the end card
    const b8 = a01(t, k('beat8') + .05, .5);
    if (b8 > 0) { plate2(CX - 330, 1010, 660, 270, .94 * b8); ctext('Follow kênh và ấn thích', CX, 1110, '600 60px Fredoka', ink(.97), b8); ctext('để không bỏ lỡ video mới!', CX, 1184, '500 40px Inter', ink(.88), b8); ctext('Giọng đọc tạo bằng TTS (AI)', CX, 1250, '500 34px Inter', ink(.7), b8); }
    // subtitles
    if (!new URLSearchParams(location.search).has('nosub')) {
      const c = cues.find(c => t >= c.t0 && t < c.t1 && c.burn !== false);
      if (c) { const al = (c.t0 <= 0 ? 1 : a01(t, c.t0, .15)) * out(t, c.t1 - .15, .15), lines = c.text.split('\n'); const h = 30 + lines.length * 54; plate2(PX, 1436 - h, PW, h, .88 * al);
        lines.forEach((ln, i) => ctext(ln, CX, 1436 - h + 22 + (i + 1) * 54 - 14, '600 40px Inter', ink(.97), al)); }
    }
  }

  // ---------------- audio events (the sound comes from the same schedule) ----------------
  const EV = [];
  const ev = (t, type, o = {}) => EV.push({ t: +t.toFixed(3), type, ...o });
  for (const L of ['A', 'B']) { for (const [t, at, v, d] of cardKeys[L]) if (at !== 'off' && t > 0) ev(t, d > 0 ? 'land' : 'pop', { L, v }); for (const h of hops[L]) ev(h, 'hop', { L }); }
  for (const [t, v] of tileKeys) if (t > 0) ev(t, 'tile', { v });
  for (const [t, who] of lockKeys) if (t > 0) ev(t, 'lock', { who });
  ev(k('b4_race'), 'verdict'); ev(k('b5_kq2'), 'good'); ev(k('b3_hai'), 'bad'); ev(k('beat8'), 'end');

  // ---------------- render(t) ----------------
  function render(t) {
    setCam(t);
    for (const L of ['A', 'B']) {
      const p = pipPos(L), yaw = keyVal(yawKeys[L], t), sq = L === 'A' && t >= k('b2_doc') ? 0 : 0;
      pip[L].set({ x: p.x, z: p.z, yaw, hop: hopAt(L, t), ph: t * 2.1 + (L === 'B') * 1.7, expr: exprAt(L, t), blink: blinkAt(L, t), squash: hopAt(L, t) > 0 ? -.05 : 0 });
      const c = cardState(L, t), s = card[L];
      if (c.pos && c.vis > 0) { s.position.set(c.pos[0], c.pos[1], c.pos[2]); s.scale.setScalar(.95 * (1 + .14 * (c.pop ? Math.sin(Math.PI * clamp(c.pop)) : 0)) * c.vis); s.material.map = cardTex(L, c.val); s.visible = true; }
      else s.visible = false;
    }
    const lk = lockState(t); lock.visible = lk.vis > .01; lock.position.set(lk.pos[0], lk.pos[1], lk.pos[2]); lock.scale.setScalar(1.15 * lk.vis); lock.rotation.y = Math.sin(t * 1.3) * .3;
    // tile: repaint only when its shown value or underline changes
    const v = tileVal(t), under = (t >= k('b5_kq2') && t < k('beat6')) || t >= k('b6_update2') + .4 && t < k('beat7') ? 1 : 0, key = v + ':' + under;
    if (render.tk !== key) { render.tk = key; tile.repaint(v, { under }); }
    const dt = tileChange(t); tile.mesh.scale.setScalar(1 + (dt > 0 && dt < .35 ? .07 * Math.sin(Math.PI * dt / .35) : 0));
    // the window highlight (beat 4): a mint ring on the board around the tile
    win.mesh.material.opacity = .85 * a01(t, k('b4_khoang') - .3, .4) * out(t, k('beat5') - .3, .3) * (.6 + .4 * Math.sin(t * 5));
    renderer.render(scene, camera);
    layer(t);
  }
  const G = { render, dur: DUR, ev: EV, toScreen, camera, pip, tile, card, lock };
  return G;
}
