// film.js — SEC-06 "Hashing và Encryption có giống nhau?" (Lemo-Opuscar · glass-product · 1080×1920 · 24 fps)
// Vật thuỷ tinh (three.js) + lớp chữ 2D phủ trên. render(t) thuần theo t; mốc từ timeline.json (K, Whisper); chuỗi/số từ onscreen.json (research/code/onscreen_sec06.py, có assert).
// Vật được ĐẶT THEO TOẠ ĐỘ MÀN HÌNH (px) trong không gian camera (put), camera luôn trôi (orbit/dolly) nên vật xoay so với dải đèn; chữ ở lớp 2D, không trôi.
import * as THREE from 'three';
import { makePost } from '/core/three/post.js';
import { clamp, lerp, seg, ss, eio, eo, ei, hash } from '/core/lib.js';
import { makeStudio } from './studio.js';
import { makeHash, makeEnc, makeKey, makePlate, makeOrb, makeBar, setPulses, AURA_A, AURA_B } from './objs.js';
const W = 1080, H = 1920, CX = 540;
const QS = new URLSearchParams(location.search), NOSUB = QS.has('nosub');
const [TL, ON] = await Promise.all([fetch('timeline.json').then(r => r.json()), fetch('onscreen.json').then(r => r.json())]);
const K = TL.K, DUR = TL.dur;
await Promise.all(['200 64px IT', '300 40px IT', '400 36px IT', '500 30px IT', '400 34px JBM', '500 34px JBM'].map(f => document.fonts.load(f, 'Aáắằẳẵặâấầẩẫậđêếềểễệôốồổỗộơớờởỡợưứừửữự→✓✗⚠≠↔↓·')));
// ───────────────────────── three.js ─────────────────────────
const renderer = new THREE.WebGLRenderer({ antialias: false, preserveDrawingBuffer: true });
renderer.setPixelRatio(2); renderer.setSize(W, H);
renderer.toneMapping = THREE.NeutralToneMapping; renderer.toneMappingExposure = 1.1;
document.getElementById('stage').appendChild(renderer.domElement);
const scene = new THREE.Scene(); scene.background = new THREE.Color('#000000');
const camera = new THREE.PerspectiveCamera(26, W / H, 1, 4000);
const post = makePost(renderer, scene, camera, W, H, { ssaa: 2, ao: false });
post.bloom.strength = .2; post.bloom.threshold = 1.1; post.bloom.radius = .4; post.vig.uniforms.amt.value = .22; post.vig.uniforms.contrast.value = .12; post.vig.uniforms.sat.value = 1.0;
post.dof.maxCoc = 0; post.dof.focus = 500; post.dof.aper = 100;
const studio = makeStudio(renderer, scene);
const OB = { h1: makeHash(), e1: makeEnc(), e2: makeEnc(), pl: makePlate(), kA: makeKey([10, 15, 8]), kB: makeKey([16, 7, 13]) };
for (const k in OB) scene.add(OB[k].root);
const orbs = Array.from({ length: 12 }, () => { const o = makeOrb(1); scene.add(o); return o; });
const barO = makeBar(); scene.add(barO);
// ───────────────────────── trạng thái khung ─────────────────────────
let NOW = 0, BOX = [], HUD = [], CAM, ENV, SWEEP, AURA, BLACK, MOVE;
let camPos = new THREE.Vector3(), camF = new THREE.Vector3(), camR = new THREE.Vector3(), camU = new THREE.Vector3(), MM = .1;
function setCam(c) {
  CAM = c; const { D, az, el, fov } = c, cp = Math.cos(el);
  camPos.set(Math.sin(az) * cp * D, Math.sin(el) * D, Math.cos(az) * cp * D); camera.position.copy(camPos); camera.fov = fov; camera.updateProjectionMatrix(); camera.lookAt(0, 0, 0); camera.updateMatrixWorld();
  camF.set(0, 0, 0).sub(camPos).normalize(); camR.crossVectors(camF, new THREE.Vector3(0, 1, 0)).normalize(); camU.crossVectors(camR, camF).normalize();
  MM = 2 * D * Math.tan(fov * Math.PI / 360) / H;
}
const scr = (sx, sy, dz = 0) => camPos.clone().addScaledVector(camF, CAM.D + dz).addScaledVector(camR, (sx - CX) * MM).addScaledVector(camU, (H / 2 - sy) * MM);
function put(o, sx, sy, px, rot = [0, 0, 0], dz = 0) { o.root.visible = true; o.root.scale.setScalar(px * MM / o.W0); o.root.position.copy(scr(sx, sy, dz)); o.root.rotation.set(rot[0], rot[1], rot[2]); }
function orb(sx, sy, r, h = 0, a = 1, dz = 40) { if (a <= .003 || r <= 0) return; const o = orbs[orbN++]; if (!o) return; o.visible = true; o.position.copy(scr(sx, sy, dz)); o.scale.setScalar(r * MM); o.material.color.copy(AURA_A).lerp(AURA_B, clamp(h)).multiplyScalar(1.6).add(new THREE.Color(1.1, 1.1, 1.1)).multiplyScalar(a); }
let orbN = 0;
const arc = (P, Q, u, h = 0) => [lerp(P[0], Q[0], u), lerp(P[1], Q[1], u) - h * Math.sin(Math.PI * u)];
function comet(P, Q, t0, t1, r, h, h2 = 0, tail = 4, a = 1) {   // viên sáng đi từ P đến Q trong [t0,t1], có đuôi
  for (let i = 0; i < tail; i++) { const u = seg(NOW - i * .04, t0, t1); if (u <= 0 || u >= 1) continue; const p = arc(P, Q, eio(u), h2); orb(p[0], p[1], r * (1 - i * .2), h + u * .3, a * (1 - i * .24)); }
}
// ───────────────────────── 2D: chữ đo bằng nét mực, tấm kính mờ ─────────────────────────
const ov = document.getElementById('ov'), g = ov.getContext('2d');
const blurC = document.createElement('canvas'); blurC.width = 540; blurC.height = 960; const bg = blurC.getContext('2d');
const fontOf = o => `${o.w || 300} ${o.size}px ${o.mono ? 'JBM' : 'IT'}`;
function inkM(s, font, ls = 0, adv = false) { g.font = font; g.letterSpacing = ls + 'px'; g.textAlign = 'left'; g.textBaseline = 'alphabetic'; const m = g.measureText(s); if (adv) return { abl: 0, asc: m.actualBoundingBoxAscent, desc: m.actualBoundingBoxDescent, w: m.width - ls }; return { abl: m.actualBoundingBoxLeft, asc: m.actualBoundingBoxAscent, desc: m.actualBoundingBoxDescent, w: m.actualBoundingBoxLeft + m.actualBoundingBoxRight }; }
const fade = (t, t0, t1, d = .25) => (t0 == null ? 1 : ss(seg(t, t0, t0 + d))) * (t1 == null ? 1 : 1 - ss(seg(t, t1 - d, t1)));
function T(o) {   // s,x,y(baseline),size,w,mono,al('c'|'l'|'r'),ls,col,t0,t1,d,id,grp,a,u,hl
  const k = fade(NOW, o.t0, o.t1, o.d ?? .25) * (o.a ?? 1); if (k <= .004) return null;
  const font = fontOf(o), ls = o.ls ?? (o.mono ? .5 : .6), m = inkM(o.s, font, ls, !!o.adv), al = o.al || 'c', left = al === 'l' ? o.x : al === 'r' ? o.x - m.w : o.x - m.w / 2;
  const rise = o.t0 != null ? (1 - ss(seg(NOW, o.t0, o.t0 + (o.d ?? .25)))) * 8 : 0, y = o.y + rise;
  BOX.push({ id: o.id || o.s.slice(0, 14), text: o.s, x0: left, x1: left + m.w, y0: y - m.asc, y1: y + m.desc, a: k, done: k > .995, grp: o.grp || 'txt', ctr: al === 'c' ? o.x : null, u: !!o.u, size: o.size });
  if (o.nodraw) return { left, ...m, k };
  g.save(); g.globalAlpha = clamp(k); g.font = font; g.letterSpacing = ls + 'px'; g.textAlign = 'left'; g.textBaseline = 'alphabetic';
  g.fillStyle = o.col || 'rgba(244,247,250,.96)'; g.fillText(o.s, o.raw ? left : left + m.abl, y); g.restore(); return { left, ...m, k };
}
const lines = (arr, o) => arr.forEach((s, i) => T({ ...o, s, y: o.y + i * (o.pitch || o.size * 1.45), id: (o.id || 'l') + i }));
function slab(x, y, w, h, o = {}) {
  const k = o.k ?? fade(NOW, o.t0, o.t1, o.d ?? .3); if (k <= .004) return; g.save(); g.globalAlpha = clamp(k);
  g.beginPath(); g.roundRect(x, y, w, h, o.r ?? 28); g.save(); g.clip();
  g.globalCompositeOperation = 'lighten'; g.drawImage(blurC, 0, 0, W, H); g.globalCompositeOperation = 'source-over';   // 'lighten': vật 3D nét ở lớp dưới vẫn thấy, quầng mờ sáng quanh nó
  const gl = g.createLinearGradient(0, y, 0, y + h); gl.addColorStop(0, 'rgba(225,235,248,.10)'); gl.addColorStop(1, 'rgba(225,235,248,.035)'); g.fillStyle = gl; g.fillRect(x, y, w, h); g.restore();
  const eg = g.createLinearGradient(x, y, x + w, y + h); eg.addColorStop(0, 'rgba(255,255,255,.55)'); eg.addColorStop(.5, 'rgba(255,255,255,.12)'); eg.addColorStop(1, 'rgba(255,255,255,.35)');
  g.strokeStyle = eg; g.lineWidth = 1.4; if (o.dash) g.setLineDash([12, 9]); g.beginPath(); g.roundRect(x + .5, y + .5, w - 1, h - 1, o.r ?? 28); g.stroke(); g.setLineDash([]);
  if (!o.noAccent) { g.lineWidth = 1.6; g.strokeStyle = 'rgba(98,220,255,.4)'; g.beginPath(); g.moveTo(x + (o.r ?? 28), y + 1.6); g.lineTo(x + w * .5, y + 1.6); g.stroke(); g.strokeStyle = 'rgba(169,139,255,.36)'; g.beginPath(); g.moveTo(x + w * .5, y + 1.6); g.lineTo(x + w - (o.r ?? 28), y + 1.6); g.stroke(); }
  g.restore();
}
const col = (v, a = 1) => { const c = AURA_A.clone().lerp(AURA_B, v); return `rgba(${Math.round(c.r * 255)},${Math.round(c.g * 255)},${Math.round(c.b * 255)},${a})`; };
function line2(x0, y0, x1, y1, a = .8, w = 3, dash = null, c = '255,255,255') { g.save(); g.globalAlpha = clamp(a); g.strokeStyle = `rgb(${c})`; g.lineWidth = w; g.lineCap = 'round'; if (dash) g.setLineDash(dash); g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); g.restore(); }
function arrowHead(x, y, dir, a = .8, s = 12) { g.save(); g.globalAlpha = clamp(a); g.strokeStyle = '#fff'; g.lineWidth = 3; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); if (dir === 'd') { g.moveTo(x - s, y - s); g.lineTo(x, y); g.lineTo(x + s, y - s); } else if (dir === 'u') { g.moveTo(x - s, y + s); g.lineTo(x, y); g.lineTo(x + s, y + s); } else if (dir === 'r') { g.moveTo(x - s, y - s); g.lineTo(x, y); g.lineTo(x - s, y + s); } g.stroke(); g.restore(); }
// lưới 8×8 = 64 ô (mỗi ô một ký tự hex của digest; ô trừu tượng, không đọc được). tLit = thời điểm ô đầu sáng; ô i sáng sau i·.014 s. mark = {i, ring}
function grid8(cx, cy, cell, gap, hex, tLit, o = {}) {
  const tot = 8 * cell + 7 * gap, x0 = cx - tot / 2, y0 = cy - tot / 2, kv = fade(NOW, o.t0, o.t1, .25); if (kv <= .004) return;
  BOX.push({ id: o.id || 'grid', text: 'grid', x0, x1: x0 + tot, y0, y1: y0 + tot, a: kv, done: kv > .99, grp: 'grid', ctr: o.ctr ? cx : null, u: true });
  g.save(); g.globalAlpha = kv;
  for (let i = 0; i < 64; i++) {
    const r = Math.floor(i / 8), c = i % 8, x = x0 + c * (cell + gap), y = y0 + r * (cell + gap), v = parseInt(hex[i], 16) / 15, lit = tLit == null ? 0 : ss(seg(NOW - i * .014, tLit, tLit + .18));
    g.beginPath(); g.roundRect(x, y, cell, cell, 4); g.fillStyle = `rgba(255,255,255,${.05 + .0 * lit})`; g.fill();
    if (lit > 0) { g.fillStyle = col(v, lit * (.28 + .62 * (.25 + .75 * v))); g.fill(); g.strokeStyle = `rgba(255,255,255,${.1 + .35 * lit * (o.edge ?? 1)})`; g.lineWidth = 1; g.stroke(); }
    else { g.strokeStyle = 'rgba(255,255,255,.16)'; g.lineWidth = 1; g.stroke(); }
    if (o.mark && o.mark.i === i && o.mark.k > 0) { g.beginPath(); g.roundRect(x - 3, y - 3, cell + 6, cell + 6, 6); g.strokeStyle = `rgba(255,255,255,${.95 * o.mark.k})`; g.lineWidth = 3; g.stroke(); g.beginPath(); g.roundRect(x, y, cell, cell, 4); g.fillStyle = `rgba(0,0,0,${.85 * o.mark.k})`; g.fill(); }
  }
  g.restore(); return { x0, y0, tot };
}
// khối code căn trái trong tấm kính; tâm = tâm nét mực của dòng dài nhất ở x=540
function codeBlock(arr, y0, pitch, size, o = {}) {
  const ms = arr.map(s => inkM(s, `400 ${size}px JBM`, .5, true)), mw = Math.max(...ms.map(m => m.w)), left = CX - mw / 2, k = fade(NOW, o.t0, o.t1, o.d ?? .3);
  if (k <= .004) return;
  BOX.push({ id: 'codeblk', text: 'code', x0: left, x1: left + mw, y0: y0 - size, y1: y0 + (arr.length - 1) * pitch + 10, a: k, done: k > .99, grp: 'codeblk', ctr: CX, u: true });
  (o.hl || []).forEach(h => { const a = fade(NOW, h.t0, h.t1, .15) * .22; if (a > .004) { g.save(); g.fillStyle = `rgba(160,225,255,${a})`; g.beginPath(); g.roundRect(left - 18, y0 + h.a * pitch - size + 2, mw + 36, (h.b - h.a + 1) * pitch - 6, 8); g.fill(); g.restore(); } });
  arr.forEach((s, i) => T({ s, x: left, y: y0 + i * pitch, size, mono: true, w: 400, al: 'l', t0: o.t0, t1: o.t1, d: o.d, id: 'code' + i, grp: 'code', u: false, raw: true, adv: true, a: s.startsWith('#') ? .72 : 1 }));
  return { left, mw };
}
// ───────────────────────── phụ đề (tấm kính mờ), tiêu đề, TTS ─────────────────────────
const NB = ' ';
function subtitle(t) {
  if (NOSUB) return; const c = TL.cues.find(c => c.burn && t >= c.t0 - .02 && t < c.t1 + .02); if (!c) return;
  const a = ss(seg(t, c.t0 - .02, c.t0 + .12)) * (1 - ss(seg(t, c.t1 - .1, c.t1 + .02))); if (a <= .004) return;
  const Ls = c.text.split('\n').map(s => s.replaceAll(NB, ' ')), size = 40, pitch = 48, ms = Ls.map(s => inkM(s, `300 ${size}px IT`, 1)), mw = Math.max(...ms.map(m => m.w));
  const ph = Ls.length * pitch + 28, pw = Math.min(W - 2 * 150, mw + 96), x = CX - pw / 2, y = 1440 - ph;
  slab(x, y, pw, ph, { k: a, r: ph > 80 ? 36 : 36, dim: .28 });
  Ls.forEach((s, i) => { const m = ms[i], yy = y + 14 + 36 + i * pitch - 2; g.save(); g.globalAlpha = a; g.font = `300 ${size}px IT`; g.letterSpacing = '1px'; g.textAlign = 'left'; g.textBaseline = 'alphabetic'; g.fillStyle = 'rgba(245,248,252,.97)'; const left = CX - m.w / 2; g.fillText(s, left + m.abl, yy); g.restore();
    BOX.push({ id: 'sub' + i, text: s, x0: left, x1: left + m.w, y0: yy - m.asc, y1: yy + m.desc, a, done: a > .99, grp: 'sub', ctr: CX, u: false, size }); });
}
// ───────────────────────── cảnh ─────────────────────────
const D3 = (a, b) => (a ?? 0) + (b ?? 0);
function baseEnv() { return { left: 1, right: 1, top: 1, front: 1, back: 1, key: 0 }; }
const camDrift = (t, t0, t1, c0, c1) => { const u = eio(seg(t, t0, t1)); return { D: lerp(c0.D, c1.D, u), az: lerp(c0.az, c1.az, u), el: lerp(c0.el, c1.el, u), fov: c0.fov ?? 26 }; };
const sweepAt = (t, a, b, o = {}) => { const u = seg(t, a, b); if (u > 0 && u < 1) SWEEP = { x: lerp(o.dir === -1 ? 1 : -1, o.dir === -1 ? -1 : 1, u), I: (o.I ?? 6) * Math.sin(u * Math.PI), tilt: o.tilt || 0, y: o.y || 0 }; };
const TITLE = ['Hashing và Encryption', 'có giống nhau?'];
const fitLS = (s, size, wt, max = 700) => { let ls = 8; for (; ls > 0; ls--) if (inkM(s, `${wt} ${size}px IT`, ls).w <= max) break; return ls; };
// —— B1 hook ——
function B1(t) {
  setCam(camDrift(t, 0, K.beat2, { D: 520, az: -.05, el: .06 }, { D: 506, az: .06, el: .03 })); ENV = baseEnv(); sweepAt(t, .3, 1.5, { I: 6 });
  const kick = T({ s: 'Demo · Python 3', x: CX, y: 285, size: 30, w: 500, ls: 5, col: 'rgba(207,216,224,.9)', id: 'kicker', grp: 'kick' });
  const ls = fitLS(TITLE[0], 64, 200), gl = ss(seg(t, .3, 1.6)) * 1;   // vệt sáng chéo chạy qua chữ cùng dải sáng
  TITLE.forEach((s, i) => { const o = { s, x: CX, y: 372 + i * 82, size: 64, w: 200, ls, id: 'title' + i, grp: 'title' }; const m = inkM(s, fontOf(o), ls); const gx = lerp(CX - 380, CX + 380, seg(t, .3, 1.5)); const gr = g.createLinearGradient(gx - 140, 0, gx + 140, 0); gr.addColorStop(0, 'rgba(236,242,248,.94)'); gr.addColorStop(.5, 'rgba(255,255,255,1)'); gr.addColorStop(1, 'rgba(236,242,248,.94)'); o.col = (t > .3 && t < 1.5) ? gr : 'rgba(236,242,248,.94)'; T(o); });
  const cards = [{ y0: 490, name: 'hash', obj: OB.h1, tag: ON.digest_short, back: ON.hash_no_back }, { y0: 890, name: 'encryption', obj: OB.e1, tag: ON.token_short, back: '✓ giải mã bằng key' }];
  const colTexts = ['"hello"', ON.digest_short, ON.token_short, 'đã rút gọn', ON.hash_no_back, '✓ giải mã bằng key'];
  const cw = Math.max(inkM('"hello"', '400 36px JBM', .5).w, inkM(ON.digest_short, '400 36px JBM', .5).w, inkM('đã rút gọn', '300 30px IT', .6).w, inkM(ON.hash_no_back, '400 32px IT', .6).w, inkM('✓ giải mã bằng key', '400 32px IT', .6).w);
  const OBJ = 170, GAP = 44, gw = OBJ + GAP + cw, gx0 = CX - gw / 2, ocx = gx0 + OBJ / 2, tx = gx0 + OBJ + GAP;
  cards.forEach((c, k) => {
    slab(180, c.y0, 720, 370, { k: 1 });
    T({ s: c.name, x: CX, y: c.y0 + 56, size: 34, w: 500, ls: 6, id: 'card_' + c.name, grp: 'cardh' });
    const yh = c.y0 + 122, yd = c.y0 + 224, ycy = c.y0 + 190;
    T({ s: '"hello"', x: tx, y: yh, size: 36, mono: true, w: 400, al: 'l', id: 'hello' + k, grp: 'col' });
    T({ s: '↓', x: tx + 8, y: c.y0 + 172, size: 34, w: 300, al: 'l', id: 'arr' + k, grp: 'col', a: .8 });
    T({ s: c.tag, x: tx, y: yd, size: 36, mono: true, w: 400, al: 'l', id: 'tag' + k, grp: 'col' });
    T({ s: 'đã rút gọn', x: tx, y: c.y0 + 270, size: 30, w: 300, al: 'l', id: 'trunc' + k, grp: 'col', col: 'rgba(207,216,224,.85)' });
    // ✗ / ✓ từ ≈4,3 s ("chỉ một trong hai")
    T({ s: c.back, x: tx, y: c.y0 + 328, size: 32, w: 400, al: 'l', id: 'back' + k, grp: 'col', t0: K.b1_chi + .2 });
    BOX.push({ id: 'cardgrp' + k, text: 'group', x0: gx0, x1: gx0 + gw, y0: c.y0 + 80, y1: c.y0 + 340, a: 1, done: true, grp: 'cardgrp', ctr: CX, u: true });
    // vật 3D + viên sáng
    const hp = [tx - 8, yh - 14], dp = [tx - 8, yd - 14], op = [ocx, ycy];
    const tIn = 1.8, tMid = 2.55, tOut = 3.05, tEnd = 3.65, pu = seg(t, tMid, tOut);
    if (k === 0) { put(OB.h1, ocx, ycy, OBJ, [.35, -.55, 0]); setPulses(OB.h1.guide, pu > 0 && pu < 1 ? [{ p: lerp(-.1, 1.1, pu), w: .07, a: 8, h: .1 }] : [], .02); }
    else { const bk = t > K.b1_chi + .1 && t < K.b1_chi + 1.2 ? seg(t, K.b1_chi + .1, K.b1_chi + .9) : 0; put(OB.e1, ocx, ycy, OBJ, [.3, -.5, 0]); OB.e1.set(clamp(bk * 1.0) * ss(1 - seg(t, K.b1_chi + 1.3, K.b1_chi + 1.9)), 1); setPulses(OB.e1.guide, pu > 0 && pu < 1 ? [{ p: lerp(-.1, 1.1, pu), w: .07, a: 8, h: .1 }] : [], .02); }
    comet(hp, op, tIn, tMid, 11, .0, 40, 4); comet([ocx + 70, ycy], dp, tOut, tEnd, 11, .35, -30, 4);
    // đường về ≈ 4,3 s: hộp → "hello" (đi tới nơi); khối → bị chặn tại mặt khối
    const tb = K.b1_chi + .2;
    if (k === 1) comet([ocx, ycy], hp, tb + .3, tb + 1.0, 11, .15, 40, 4); else { const u = seg(NOW, tb + .3, tb + .75); if (u > 0 && u < 1) { const p = arc(dp, [ocx + 85, ycy], eio(u), -20); orb(p[0], p[1], 11 * (1 - u), .1, 1 - ss(seg(u, .75, 1))); } }
  });
  return 'B1';
}
// —— B2: SHA-256, độ dài khác nhau → vẫn 64; cùng input → cùng output; đổi 1 ký tự → 63/64 ——
function B2(t) {
  const sub = t < K.b2_cung - .08 ? (t < K.b2_cung - .6 ? 'a' : 'a') : (t < K.b2_doi - .05 ? 'b' : 'c');
  const ofs = { a: [-.5, .5], b: [-.5, .5], c: [-.5, .5] };
  ENV = baseEnv();
  if (sub !== 'c') {
    setCam(camDrift(t, K.beat2, K.b2_doi, { D: 520, az: -.16, el: -.1 }, { D: 500, az: .12, el: .02 }));
    const BX = 540, BY = 560, BP = 260, gx = 810, gy = BY, cell = 20, gp = 2.5;
    slab(180, 470, 180, 180, { t0: K.beat2 + .2, t1: K.b2_cung + .3, r: 20 });
    T({ s: 'SHA-256', x: CX, y: 335, size: 36, w: 400, ls: 6, t0: K.b2_sha - .1, id: 'lbl_sha', grp: 'lbl' });
    // viên 5 byte (= "hello") rồi thanh 1.000.000 byte; mỗi lần lưới 64 ô sáng đủ
    const t5 = K.b2_5 - .1, tb = K.b2_1tr - .15, P = [270, BY], Q = [BX - 130, BY], gl = (t0) => seg(t, t0, t0 + .01) > 0;
    const runs = [{ t0: t5, hex: ON.hex_hello, dur: .55, bar: false }, { t0: tb, hex: ON.hex_long, dur: .85, bar: true }, { t0: K.b2_cung + .05, hex: ON.hex_hello, dur: .5, bar: false }, { t0: K.b2_cung + .65, hex: ON.hex_hello, dur: .5, bar: false }];
    let pulses = [], hex = ON.hex_hello, tLit = null;
    for (const r of runs) {
      if (t < r.t0 - .05) continue; const u0 = seg(t, r.t0, r.t0 + r.dur), u1 = seg(t, r.t0 + r.dur, r.t0 + r.dur + .75);
      if (u0 > 0 && u0 < 1) { if (r.bar) { const x = lerp(P[0], Q[0] + 10, eio(u0)); barO.visible = true; barO.position.copy(scr(x, BY, 40)); barO.scale.set(MM * 14, MM * 8, MM * 8); } else comet(P, Q, r.t0, r.t0 + r.dur, 9, .0, 0, 4); }
      if (u1 > 0 && u1 < 1) pulses = [{ p: lerp(-.1, 1.1, u1), w: r.bar ? .16 : .08, a: 8, h: .1 + .5 * u1 }];
      if (u1 >= 1 || (u1 > .55)) { tLit = r.t0 + r.dur + .5; hex = r.hex; }
    }
    put(OB.h1, BX, BY, BP, [.25, -.5 + .0, 0]); setPulses(OB.h1.guide, pulses, .02);
    grid8(gx - 0 + 0, gy, cell, gp, hex, tLit, { id: 'grid_out', ctr: false });
    const lbl5 = fade(t, t5 - .2, K.b2_1tr - .3, .2) + fade(t, K.b2_cung + .0, K.b2_doi - .1, .2);
    if (sub === 'b') T({ s: 'hello', x: 270, y: BY + 78, size: 30, mono: true, w: 400, id: 'hello_lbl', t0: K.b2_cung, t1: K.b2_doi - .05, grp: 'lbl2' });
    // tấm hai dòng kích thước (ra khi chuyển sang "Cùng input")
    const rt1 = K.b2_cung + .3;
    slab(CX - 270, 860, 540, 150, { t0: K.b2_5 - .05, t1: rt1, d: .3 }); T({ s: ON.size_rows[0], x: CX, y: 920, size: 36, w: 400, t0: K.b2_5, t1: rt1, id: 'row0', grp: 'rows' }); T({ s: ON.size_rows[1], x: CX, y: 976, size: 36, w: 400, t0: K.b2_1tr, t1: rt1, id: 'row1', grp: 'rows' });
    return 'B2' + sub;
  }
  // B2c: tấm code 6 dòng + hai lưới 8×8 (hello / hellp) + 63/64 + hedge
  setCam(camDrift(t, K.b2_doi, K.beat3, { D: 510, az: .08, el: .0 }, { D: 498, az: .03, el: .03 }));
  const t0 = K.b2_doi - .08, tEnd = K.beat3 - .05; ENV = baseEnv(); ENV.left = ENV.right = .6; ENV.top = .7;
  slab(180, 290, 720, 352, { t0, t1: tEnd });
  codeBlock(ON.code_hash, 340, 52, 34, { t0: t0 + .05, t1: tEnd, hl: [{ a: 2, b: 3, t0: K.b2_hello2 - .1, t1: K.b2_hellp - .25 }, { a: 4, b: 5, t0: K.b2_hellp - .2, t1: K.b2_63 }] });
  const lx = 360, rx = 720, gy = 812, cell = 25, gp = 3, mk = fade(t, K.b2_63 + .9, null, .3);
  T({ s: 'hello', x: lx, y: 690, size: 30, mono: true, w: 400, t0: K.b2_hello2, t1: tEnd, id: 'lblA', grp: 'lblr' }); T({ s: 'hellp', x: rx, y: 690, size: 30, mono: true, w: 400, t0: K.b2_hellp - .2, t1: tEnd, id: 'lblB', grp: 'lblr' });
  grid8(lx, gy, cell, gp, ON.hex_hello, K.b2_hello2, { id: 'gA', t0: K.b2_hello2 - .1, t1: tEnd }); grid8(rx, gy, cell, gp, ON.hex_hellp, K.b2_hellp, { id: 'gB', t0: K.b2_hellp - .3, t1: tEnd, mark: { i: ON.same_index, k: mk } });
  T({ s: ON.diff_label, x: CX, y: 986, size: 44, w: 400, t0: K.b2_63, t1: tEnd, id: 'diff63', grp: 'diff' }); T({ s: 'Kết quả của ví dụ này, không phải quy luật', x: CX, y: 1054, size: 30, w: 300, t0: K.b2_63 + .7, t1: tEnd, id: 'diffnote', grp: 'diffn', col: 'rgba(207,216,224,.9)' });
  put(OB.h1, CX, 1200, 150, [.3, -.4, 0]); setPulses(OB.h1.guide, [], .02);
  return 'B2c';
}
// —— B3: không có phép giải ngược / NIST / đoán thử / hash thuần ——
function B3(t) {
  ENV = baseEnv();
  if (t < K.b3_cach - .05) {   // a, b: sơ đồ dọc
    const dim = ss(seg(t, K.b3_theo - .1, K.b3_theo + .5)); ENV.left = ENV.right = lerp(1, .45, dim); ENV.top = lerp(1, .6, dim);
    setCam(camDrift(t, K.beat3, K.b3_cach, { D: 520, az: .04, el: .02 }, { D: 480, az: -.03, el: .03 }));
    const BY = 545, BP = 205, lx = 360, rx = 720;
    T({ s: '"hello"', x: CX, y: 330, size: 40, mono: true, w: 400, t0: K.beat3 + .05, id: 'hello_b3a', grp: 'dg' });
    T({ s: ON.digest_short, x: CX, y: 815, size: 40, mono: true, w: 400, t0: K.beat3 + .05, id: 'dig_b3a', grp: 'dg' });
    const down = seg(t, K.beat3 + .25, K.b3_nguoc - .25), pulses = down > 0 && down < 1 ? [{ p: lerp(-.1, 1.1, down), w: .08, a: 8, h: .15 }] : [];
    put(OB.h1, CX, BY, BP, [.15, -.35, -Math.PI / 2]); setPulses(OB.h1.guide, pulses, .02);
    // làn xuống (sáng) bên trái, làn lên (mờ, bị gạch ✗) bên phải
    const la = fade(t, K.beat3 + .1, null, .3); line2(lx, 372, lx, 738, .85 * la, 3); arrowHead(lx, 740, 'd', .85 * la);
    line2(rx, 372, rx, 740, .35 * la, 3, [8, 10]); arrowHead(rx, 372, 'u', .35 * la);
    const xk = fade(t, K.b3_nguoc - .5, null, .25); T({ s: '✗', x: rx, y: 575, size: 52, w: 500, id: 'x_up', grp: 'lane', a: xk, u: true });
    // xung thử đi ngược: tắt giữa chừng
    const ub = seg(t, K.b3_nguoc - .45, K.b3_nguoc + .25); if (ub > 0 && ub < 1) { const y = lerp(740, 590, eio(ub)); orb(rx, y, 10 * (1 - ss(seg(ub, .6, 1))), .2, 1 - ss(seg(ub, .7, 1))); }
    T({ s: 'Không có phép giải ngược', x: CX, y: 905, size: 42, w: 400, t0: K.beat3 + .1, id: 'no_rev', grp: 'nr' });
    if (t > K.b3_nist - .1) {
      T({ s: 'Không khả thi về mặt', x: CX, y: 985, size: 36, w: 300, t0: K.b3_nist, id: 'inf0', grp: 'inf' }); T({ s: 'tính toán (NIST)', x: CX, y: 1033, size: 36, w: 300, t0: K.b3_nist, id: 'inf1', grp: 'inf' });
      T({ s: 'Nguồn: NIST, FIPS 180-4', x: CX, y: 1097, size: 30, w: 300, t0: K.b3_tim + .1, id: 'src_nist', grp: 'src', col: 'rgba(207,216,224,.9)' });
    }
    return 'B3ab';
  }
  if (t < K.b3_thuan - .06) {   // c: chuỗi ba thẻ
    setCam(camDrift(t, K.b3_cach, K.b3_thuan, { D: 520, az: -.05, el: .12 }, { D: 500, az: .05, el: .06 }));
    const t0 = K.b3_cach - .05, t1 = K.b3_thuan - .05, cy = 575, cw = 200, ch = 130, xs = [280, 540, 800];
    T({ s: 'Cách thường gặp', x: CX, y: 485, size: 36, w: 400, t0, t1, id: 'common', grp: 'cw' });
    const so = ss(seg(t, K.b3_so, K.b3_so + .3));
    xs.forEach((x, i) => slab(x - cw / 2, cy - ch / 2, cw, ch, { t0: t0 + i * .1, t1, r: 22 }));
    // thẻ "so khớp" sáng khi một viên khớp
    if (so > 0) { g.save(); g.globalAlpha = so * fade(t, null, t1, .25); g.strokeStyle = col(.2, .95); g.lineWidth = 3; g.beginPath(); g.roundRect(xs[2] - cw / 2 - 3, cy - ch / 2 - 3, cw + 6, ch + 6, 24); g.stroke(); g.restore(); }
    T({ s: 'đoán thử', x: xs[0], y: cy + 11, size: 32, w: 400, t0: t0 + .1, t1, id: 'c0', grp: 'chain' }); T({ s: 'hash', x: xs[1], y: cy + 51, size: 30, w: 400, t0: t0 + .2, t1, id: 'c1', grp: 'chain' }); T({ s: 'so khớp', x: xs[2], y: cy + 11, size: 32, w: 400, t0: t0 + .3, t1, id: 'c2', grp: 'chain' });
    [[xs[0] + cw / 2 + 8, xs[1] - cw / 2 - 8], [xs[1] + cw / 2 + 8, xs[2] - cw / 2 - 8]].forEach(([a, b], i) => { const k = fade(t, t0 + .4 + i * .1, t1, .25); line2(a, cy, b - 10, cy, .8 * k, 3); arrowHead(b, cy, 'r', .8 * k); });
    // viên ứng viên rơi vào thẻ 1, đi qua thẻ hash (khối nhỏ), tới thẻ so khớp
    for (let i = 0; i < 6; i++) { const ts = K.b3_doan + i * .26; const u = seg(t, ts, ts + .5); if (u > 0 && u < 1) orb(lerp(xs[0] - 90, xs[0] - 80, u), lerp(cy - 160, cy - 52, eo(u)), 8, .1 + i * .08, 1 - ss(seg(u, .8, 1))); }
    const um = seg(t, K.b3_hash2 - .1, K.b3_so + .1); if (um > 0 && um < 1) comet([xs[0] + 100, cy - 50], [xs[2] - 30, cy - 50], K.b3_hash2 - .1, K.b3_so + .1, 9, .3, 30, 4);
    put(OB.h1, xs[1], cy - 18, 64, [.3, -.4, 0]); setPulses(OB.h1.guide, [], .02);
    T({ s: 'Nguồn: OWASP (đoán thử)', x: CX, y: 730, size: 30, w: 300, t0: K.b3_doan + .2, t1, id: 'src_owasp_g', grp: 'src', col: 'rgba(207,216,224,.9)' });
    return 'B3c';
  }
  // d: hash thuần — file = hash ; sửa file → ✗ không khớp ; sửa cả hai → OK
  setCam(camDrift(t, K.b3_thuan, K.beat4, { D: 520, az: .02, el: .04 }, { D: 480, az: -.04, el: .02 }));
  const t0 = K.b3_thuan - .05, e1 = K.b3_doi + .1, e2 = K.b3_file - .05, tEnd = K.beat4 - .05;
  lines(['Hash thuần: phát hiện thay đổi,', 'không chống giả mạo'], { x: CX, y: 345, size: 40, w: 400, t0, t1: tEnd, id: 'pure', pitch: 56, grp: 'pure' });
  const cy0 = 480, chh = 240, ky = 600;
  slab(190, cy0, 230, chh, { t0: t0 + .1, t1: tEnd, r: 24 }); slab(660, cy0, 230, chh, { t0: t0 + .15, t1: tEnd, r: 24 });
  T({ s: 'file', x: 305, y: cy0 + 48, size: 32, w: 400, mono: true, t0: t0 + .1, t1: tEnd, id: 'lblf', grp: 'fh' }); T({ s: 'hash', x: 775, y: cy0 + 48, size: 32, w: 400, mono: true, t0: t0 + .15, t1: tEnd, id: 'lblh', grp: 'fh' });
  T({ s: '=', x: CX, y: ky + 20, size: 56, w: 300, t0: t0 + .2, t1: tEnd, id: 'eq', grp: 'eq' });
  // file: 5 thanh; khi sửa, thanh thứ 3 lệch + nứt. hash: ô 4×4; khi sửa cả hai, mẫu ô đổi theo file
  const fm = fade(t, null, tEnd, .25), chg = ss(seg(t, e1, e1 + .25)), chg2 = ss(seg(t, e2, e2 + .25));
  g.save(); g.globalAlpha = fade(t, t0 + .2, tEnd, .3);
  for (let i = 0; i < 5; i++) { const w = [150, 120, 160, 90, 130][i], y = cy0 + 82 + i * 28, dx = i === 2 ? chg * 26 : 0; g.fillStyle = `rgba(255,255,255,${i === 2 && chg > 0 ? .85 : .5})`; g.beginPath(); g.roundRect(305 - w / 2 + dx, y, w - (i === 2 ? chg * 44 : 0), 12, 6); g.fill(); if (i === 2 && chg > .01) { g.strokeStyle = 'rgba(255,255,255,.9)'; g.lineWidth = 2; g.beginPath(); g.moveTo(305 + 6, y - 8); g.lineTo(305 + 14, y + 6); g.lineTo(305 + 4, y + 20); g.stroke(); } }
  const patA = ON.hex_hello, patB = ON.hex_hellp;
  for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) { const i = r * 4 + c, v = parseInt((chg2 > .5 ? patB : patA)[i], 16) / 15, x = 775 - 70 + c * 38, y = cy0 + 82 + r * 38; g.fillStyle = col(v, .3 + .6 * v); g.beginPath(); g.roundRect(x, y, 32, 32, 5); g.fill(); g.strokeStyle = 'rgba(255,255,255,.3)'; g.lineWidth = 1; g.stroke(); }
  g.restore();
  // kết quả
  if (t >= e1 && t < e2) T({ s: ON.res_bad, x: CX, y: 810, size: 44, w: 400, t0: e1, t1: e2 - .05, id: 'res_bad', grp: 'res' });
  if (t >= e2 - .02) T({ s: 'OK', x: CX, y: 810, size: 44, w: 500, t0: e2 + .1, t1: tEnd, id: 'res_ok', grp: 'res' });
  if (t >= e1 && t < e2) T({ s: 'phát hiện thay đổi', x: CX, y: 892, size: 36, w: 300, t0: e1 + .1, t1: e2 - .05, id: 'cap_det', grp: 'cap' });
  if (t >= e2 - .02) { T({ s: 'qua mặt được', x: CX, y: 892, size: 36, w: 300, t0: e2 + .1, t1: tEnd, id: 'cap_byp', grp: 'cap' }); T({ s: 'Phần giả mạo: suy ra từ định nghĩa', x: CX, y: 1000, size: 30, w: 300, t0: e2 + .1, t1: tEnd, id: 'forge', grp: 'forge', col: 'rgba(207,216,224,.9)' }); }
  put(OB.h1, CX, 1160, 170, [.3, -.45, 0]); const u = seg(t, e1 - .3, e1 + .5), u2 = seg(t, e2 - .3, e2 + .5); setPulses(OB.h1.guide, [u > 0 && u < 1 ? { p: lerp(-.1, 1.1, u), w: .08, a: 8, h: .2 } : null, u2 > 0 && u2 < 1 ? { p: lerp(-.1, 1.1, u2), w: .08, a: 8, h: .5 } : null].filter(Boolean), .02);
  return 'B3d';
}
// —— B4: SHA-256 chỉ minh hoạ; mật khẩu cần hàm chậm + salt ——
function B4(t) {
  ENV = baseEnv(); const reveal = ss(seg(t, K.b4_mk + .3, K.b4_ham + .2)), tEnd = K.beat5 - .05;
  setCam(camDrift(t, K.beat4, K.beat5, { D: 520, az: -.1, el: .06 }, { D: 440, az: .1, el: .04 }));
  lines(['⚠ SHA-256 ở đây:', 'chỉ minh hoạ hash'], { x: CX, y: 345, size: 40, w: 400, t0: K.b4_luu, t1: tEnd, id: 'warn', pitch: 56, grp: 'warn' });
  T({ s: 'Nguồn: Python hashlib docs', x: CX, y: 925, size: 30, w: 300, t0: K.b4_py, t1: tEnd, id: 'src_py', grp: 'src', col: 'rgba(207,216,224,.9)' });
  T({ s: 'Mật khẩu: hàm băm chậm + salt', x: CX, y: 1010, size: 38, w: 400, t0: K.b4_mk, t1: tEnd, id: 'pw_slow', grp: 'pws' });
  put(OB.h1, CX, 650, 340, [.3, -.5 + reveal * .3, 0]); const slow = seg(t, K.b4_ham + .1, K.b4_nhu + 1.2);
  setPulses(OB.h1.guide, slow > 0 && slow < 1 ? [{ p: lerp(-.1, 1.1, eo(slow)), w: .06, a: 8, h: .3 + .4 * slow }] : [], .02 + .0);
  OB.h1.glass.attenuationDistance = lerp(160, 700, reveal); OB.h1.glass.thickness = lerp(70, 28, reveal);
  return 'B4';
}
// —— B5: Fernet (cryptography), đúng key / sai key / hai token khác nhau ——
function B5(t) {
  ENV = baseEnv(); const tEnd = K.beat6 - .05;
  const sub = t < K.b5_tao - .05 ? 'a' : t < K.b5_dung - .05 ? 'b' : t < K.b5_sai - .05 ? 'c' : t < K.b5_cung - .05 ? 'd' : 'e';
  if (sub === 'a') {
    setCam(camDrift(t, K.beat5, K.b5_tao, { D: 520, az: -.12, el: .08 }, { D: 500, az: .08, el: .04 }));
    T({ s: 'thư viện bên thứ ba', x: CX, y: 462, size: 36, w: 400, t0: K.b5_thu, t1: K.b5_tao, id: 'third', grp: 'tp' });
    slab(CX - 300, 330, 600, 80, { t0: K.b5_thu + .2, t1: K.b5_tao, r: 40 }); T({ s: ON.code_pip, x: CX, y: 382, size: 34, mono: true, w: 400, t0: K.b5_thu + .25, t1: K.b5_tao, id: 'pip', grp: 'pip' });
    const gl = .5 + .5 * Math.sin(t * 3); OB.e1.set(0, .9 + .3 * gl); put(OB.e1, CX, 780, 340, [.3, -.5, 0]); setPulses(OB.e1.guide, [], .02);
    return 'B5a';
  }
  setCam(camDrift(t, K.b5_tao, K.beat6, { D: 520, az: -.06, el: .12 }, { D: 470, az: .08, el: .1 }));
  const cy = 990, BP = 280, tIn = K.b5_hello - .1, kA = K.b5_dung - .02;
  slab(180, 262, 720, 392, { t0: K.b5_tao - .1, t1: tEnd });
  codeBlock(ON.code_fernet, 312, 52, 34, { t0: K.b5_tao - .05, t1: tEnd, hl: [{ a: 5, b: 5, t0: K.b5_enc, t1: K.b5_dung - .05 }, { a: 6, b: 6, t0: K.b5_decrypt - .2, t1: K.b5_sai - .05 }] });
  if (sub === 'b' || sub === 'c' || sub === 'd') {
    // khoá/mở hộp
    const clearIn = sub === 'c' ? ss(seg(t, kA + .55, kA + 1.0)) * (1 - ss(seg(t, K.b5_sai - .2, K.b5_sai + .15))) : 0;
    OB.e1.set(clearIn, 1 - .5 * clearIn);
    put(OB.e1, CX, cy, BP, [.28, -.45, 0]);
    // viên hello rơi từ dòng encrypt vào hộp (47,55), ra thành token
    const pu = seg(t, K.b5_hello + .3, K.b5_cipher - .05); let pulses = [];
    if (pu > 0 && pu < 1) pulses = [{ p: lerp(-.1, 1.1, pu), w: .06, a: 8, h: .15 }];
    // giải mã: xung chạy ngược ra
    const up = seg(t, kA + .7, kA + 1.4); if (up > 0 && up < 1) pulses = [{ p: lerp(1.1, -.1, up), w: -.06, a: 8, h: .5 }];
    // sai key: xung nảy lại
    const wk = seg(t, K.b5_sai + .6, K.b5_sai + 1.0); if (wk > 0 && wk < 1) pulses = [{ p: lerp(.1, .6, Math.sin(wk * Math.PI)), w: .06, a: 6 * (1 - wk), h: .8 }];
    setPulses(OB.e1.guide, pulses, .02);
    comet([CX + 30, 700], [CX, cy - 120], K.b5_hello + .0, K.b5_hello + .45, 11, .1, 20, 4);
    if (sub === 'c') comet([CX, cy - 90], [CX - 40, 700], kA + 1.1, kA + 1.8, 10, .4, 20, 4);
    // chip token / b'hello' / InvalidToken
    const yc = 1222;
    if (sub === 'b') { T({ s: ON.token_short, x: CX, y: yc, size: 38, mono: true, w: 400, t0: K.b5_cipher, t1: kA, id: 'chip_tok', grp: 'chip' }); T({ s: 'token rút gọn: gAAAA...', x: CX, y: yc + 56, size: 30, w: 300, t0: K.b5_cipher + .15, t1: kA, id: 'tok_note', grp: 'note', col: 'rgba(207,216,224,.9)' }); }
    if (sub === 'c') { T({ s: "b'hello'", x: CX, y: yc, size: 38, mono: true, w: 500, t0: K.b5_hello2 - .15, t1: K.b5_sai, id: 'out_plain', grp: 'chip' }); T({ s: 'đúng key', x: CX, y: yc + 56, size: 32, w: 400, t0: kA + .1, t1: K.b5_sai, id: 'lbl_ok', grp: 'note' }); }
    if (sub === 'd') { T({ s: 'InvalidToken ✗', x: CX, y: yc, size: 38, mono: true, w: 500, t0: K.b5_invalid + .1, t1: K.b5_cung - .05, id: 'out_inv', grp: 'chip' }); T({ s: 'sai key', x: CX, y: yc + 56, size: 32, w: 400, t0: K.b5_sai + .05, t1: K.b5_cung - .05, id: 'lbl_bad', grp: 'note' }); }
    // key: đúng (cắm 49,07) · sai (51,13)
    const slotY = cy - BP * (46 / 110) * .0 - 0;   // đỉnh hộp
    const boxTop = cy - BP * (92 / 110) / 2, kh = 125;
    if (sub === 'c') { const u = eio(seg(t, kA, kA + .5)), out = eio(seg(t, K.b5_sai - .45, K.b5_sai - .05)); put(OB.kA, CX, lerp(boxTop - 60, boxTop + 8, u) - out * 55, kh, [0, -.5, 0], 60); }
    if (sub === 'd') { const u = eio(seg(t, K.b5_sai + .0, K.b5_sai + .5)), sh = (t > K.b5_sai + .5 && t < K.b5_sai + .8) ? (hash(Math.floor(t * 24)) - .5) * 5 : 0; put(OB.kB, CX + sh, lerp(boxTop - 60, boxTop - 12, u), kh, [0, -.5, 0], 60); }
    if (sub === 'b') { const u = eio(seg(t, K.b5_cipher + .3, K.b5_cipher + .9)); }
    return 'B5' + sub;
  }
  // e: hai hộp nhỏ, hai token thật khác nhau
  setCam(camDrift(t, K.b5_cung, K.beat6, { D: 480, az: -.08, el: .1 }, { D: 520, az: .08, el: .08 }));
  const bp = 240, by = 820;
  put(OB.e1, 330, by, bp, [.28, -.45, 0]); put(OB.e2, 750, by, bp, [.28, .45, 0]); OB.e1.set(0, 1); OB.e2.set(0, 1);
  const pu = seg(t, K.b5_enc2 - .1, K.b5_enc2 + .9);
  setPulses(OB.e1.guide, pu > 0 && pu < 1 ? [{ p: lerp(-.1, 1.1, pu), w: .07, a: 8, h: .1 }] : [], .02); setPulses(OB.e2.guide, pu > 0 && pu < 1 ? [{ p: lerp(-.1, 1.1, pu), w: .07, a: 8, h: .55 }] : [], .02);
  [330, 750].forEach((x, i) => comet([CX + (x < CX ? -40 : 40), 640], [x, by - 80], K.b5_enc2 - .1, K.b5_enc2 + .4, 10, .1 + i * .4, 20, 4));
  const ta = K.b5_cung + .35;
  const tokA = ON.tok_a, tokB = ON.tok_b, df = ON.tok_diff_from - 1;
  [[tokA, 1032, 'tokA'], [tokB, 1152, 'tokB']].forEach(([s, y, id], i) => {
    const m = inkM(s, '400 34px JBM', .5), left = CX - m.w / 2 + 3.5, k = fade(t, ta + i * .12, tEnd, .25); if (k <= .004) return;
    // 20 ký tự đầu: phần giống nhau mờ hơn, phần khác nhau (từ ký tự thứ df+1) sáng + gạch chân
    const pre = inkM(s.slice(0, df), '400 34px JBM', .5).w, rest = inkM(s.slice(df), '400 34px JBM', .5).w;
    BOX.push({ id, text: s, x0: left, x1: left + m.w, y0: y - m.asc, y1: y + m.desc + 10, a: k, done: k > .99, grp: 'tok', ctr: CX, u: false, size: 34 });
    g.save(); g.globalAlpha = k; g.font = '400 34px JBM'; g.letterSpacing = '.5px'; g.textAlign = 'left'; g.textBaseline = 'alphabetic';
    g.fillStyle = 'rgba(244,247,250,.6)'; g.fillText(s.slice(0, df), left + m.abl, y); g.fillStyle = 'rgba(255,255,255,1)'; g.fillText(s.slice(df), left + m.abl + pre + .0, y);
    g.fillStyle = col(.15 + i * .5, .9); g.fillRect(left + pre, y + 8, inkM(s.slice(df, 20), '400 34px JBM', .5).w, 3); g.restore();
  });
  T({ s: '≠', x: CX, y: 1096, size: 38, w: 500, t0: ta + .35, t1: tEnd, id: 'neq', grp: 'neq' });
  T({ s: 'encrypt 2 lần → 2 token khác nhau', x: CX, y: 1222, size: 34, w: 400, t0: ta + .4, t1: tEnd, id: 'cap_two', grp: 'cap' });
  T({ s: 'token rút gọn', x: CX, y: 1272, size: 30, w: 300, t0: ta + .4, t1: tEnd, id: 'tok_note2', grp: 'note', col: 'rgba(207,216,224,.9)' });
  return 'B5e';
}
// —— B6: Base64 = encoding, kính trong suốt, không cần key ——
function B6(t) {
  ENV = baseEnv(); const tEnd = K.beat7 - .05; ENV.back = 2.4; ENV.left = ENV.right = 1.8; ENV.top = 1.6;
  setCam(camDrift(t, K.beat6, K.beat7, { D: 520, az: -.18, el: .04 }, { D: 470, az: .18, el: .08 }));
  sweepAt(t, K.b6_rfc + .5, K.b6_rfc + 1.4, { I: 6, tilt: -.3 });
  put(OB.pl, CX, 600, 470, [.12, -.42 + .25 * Math.sin(t * .35), 0]);
  T({ s: 'hello', x: CX, y: 385, size: 44, mono: true, w: 400, t0: K.b6_b64, t1: tEnd, id: 'p_hello', grp: 'b64t' });
  T({ s: ON.b64, x: CX, y: 850, size: 44, mono: true, w: 400, t0: K.b6_b64 + .2, t1: tEnd, id: 'p_b64', grp: 'b64t' });
  T({ s: 'Nguồn: RFC 4648 §12', x: CX, y: 1160, size: 30, w: 300, t0: K.b6_rfc, t1: tEnd, id: 'src_rfc', grp: 'src', col: 'rgba(207,216,224,.9)' });
  // làn xuống (mã hoá, mờ) trái, làn lên (giải lại, sáng) phải: không có khoá
  const lane = fade(t, K.b6_giai - .1, tEnd, .3); line2(440, 770, 440, 800, .0, 3);
  if (lane > 0) { line2(660, 800, 660, 420, .8 * lane, 3); arrowHead(660, 420, 'u', .8 * lane); line2(420, 420, 420, 800, .35 * lane, 3, [8, 10]); arrowHead(420, 800, 'd', .35 * lane); }
  const u = seg(t, K.b6_giai, K.b6_giai + .9); if (u > 0 && u < 1) comet([660, 810], [660, 430], K.b6_giai, K.b6_giai + .9, 11, .3, 0, 4);
  T({ s: 'Không cần key', x: CX, y: 940, size: 40, w: 400, t0: K.b6_giai + .35, t1: tEnd, id: 'no_key', grp: 'nk' });
  T({ s: 'Base64 = encoding', x: CX, y: 1030, size: 40, w: 400, t0: K.b6_no + .1, t1: tEnd, id: 'b64_enc', grp: 'be' });
  T({ s: 'encoding ≠ encryption', x: CX, y: 1096, size: 40, w: 400, t0: K.b6_no + .55, t1: tEnd, id: 'enc_neq', grp: 'be' });
  return 'B6';
}
// —— B7: line-up, mật khẩu, ý kiến ——
function B7(t) {
  ENV = baseEnv(); const tEnd = K.beat8 - .05, dimV = ss(seg(t, K.b7_con - .15, K.b7_con + .35));
  setCam(camDrift(t, K.beat7, K.beat8, { D: 520, az: -.14, el: .12 }, { D: 500, az: .14, el: .1 }));
  const by = 530; ENV.left = ENV.right = lerp(1, .5, dimV); ENV.top = lerp(1, .6, dimV);
  put(OB.e1, 360, by, 230, [.3, -.5, 0]); OB.e1.set(.0, 1 - .3 * dimV); setPulses(OB.e1.guide, [], .02); put(OB.h1, 720, by, 220, [.3, -.5, 0]); setPulses(OB.h1.guide, [], .02);
  put(OB.kA, 360, 345, 100, [0, -.6, .5], 60);
  const ka = fade(t, null, null), sh = ss(seg(t, K.b7_enc - .2, K.b7_enc + .6)) * 1;
  lines(['Cần lấy lại →', 'encryption'], { x: 360, y: 700, size: 36, w: 400, t0: K.b7_lay - .1, t1: tEnd, id: 'col_enc', pitch: 50, grp: 'col' });
  lines(['Chỉ cần kiểm tra', 'khớp → hash'], { x: 720, y: 700, size: 36, w: 400, t0: K.b7_chi, t1: tEnd, id: 'col_hash', pitch: 50, grp: 'col' });
  lines(['Nên cất key tách', 'khỏi dữ liệu'], { x: 360, y: 830, size: 34, w: 300, t0: K.b7_nen - .05, t1: tEnd, id: 'key_apart', pitch: 48, grp: 'col2', col: 'rgba(207,216,224,.92)' });
  // pulse nhỏ qua khối khi nói "kiểm tra khớp"
  const hu = seg(t, K.b7_chi + .4, K.b7_chi + 1.3); if (hu > 0 && hu < 1) setPulses(OB.h1.guide, [{ p: lerp(-.1, 1.1, hu), w: .07, a: 8, h: .2 }], .02);
  const eu = seg(t, K.b7_lay + .6, K.b7_lay + 1.3); if (eu > 0 && eu < 1) { setPulses(OB.e1.guide, [{ p: lerp(-.1, 1.1, eu), w: .07, a: 8, h: .45 }], .02); }
  const pwk = K.b7_con - .05, pwEnd = K.b7_theo - .35;
  if (t >= pwk && t < pwEnd + .4) { const sl = 1 - eo(seg(t, pwk, pwk + .4)), out = ss(seg(t, pwEnd, pwEnd + .35)); const ofs = sl * 60 + out * 0;
    slab(180, 980 + ofs, 720, 196, { k: fade(t, pwk, pwEnd + .35, .3) }); lines(['Mật khẩu: không dùng', 'encryption đảo ngược;', 'dùng hash chậm + salt'], { x: CX, y: 1040 + ofs, size: 38, w: 400, t0: pwk + .1, t1: pwEnd + .35, id: 'pw', pitch: 52, grp: 'pw' });
    T({ s: 'Nguồn: OWASP', x: CX, y: 1226 + ofs, size: 30, w: 300, t0: K.b7_owasp - .1, t1: pwEnd + .35, id: 'src_owasp', grp: 'src', col: 'rgba(207,216,224,.9)' }); }
  if (t >= K.b7_theo - .1) { slab(180, 980, 720, 196, { t0: K.b7_theo - .05, t1: tEnd, dash: true }); lines(['Theo mình: có cần lấy lại', 'bản gốc không?'], { x: CX, y: 1050, size: 40, w: 400, t0: K.b7_theo + .1, t1: tEnd, id: 'opin', pitch: 54, grp: 'op' }); }
  if (t > K.b7_theo - .3 && t < K.b7_theo + .5) sweepAt(t, K.b7_theo - .3, K.b7_theo + .5, { I: 5, dir: 1 });
  return 'B7';
}
// —— B8: outro ——
function B8(t) {
  const cool = ss(seg(t, K.beat8 + .2, K.beat8 + 2.4)), tEnd = DUR;
  ENV = baseEnv(); ENV.left = ENV.right = lerp(.5, .35, cool); ENV.top = lerp(.6, .15, cool); ENV.back = lerp(1, 1.3, cool); ENV.front = 0;
  setCam(camDrift(t, K.beat8, DUR, { D: 500, az: .14, el: .1 }, { D: 560, az: .02, el: .06 }));
  put(OB.e1, 360, 530, 230, [.3, -.5, 0]); OB.e1.set(0, lerp(.7, .0, cool)); setPulses(OB.e1.guide, [], .0); put(OB.h1, 720, 530, 220, [.3, -.5, 0]); setPulses(OB.h1.guide, [], .0);
  put(OB.kA, 360, 345, 100, [0, -.6, .5], 60);
  T({ s: 'Giọng đọc tạo bằng TTS (AI)', x: CX, y: 1300, size: 30, w: 400, ls: 4, t0: K.beat8 + .2, id: 'tts', grp: 'tts', col: 'rgba(207,216,224,.9)' });
  return 'B8';
}
const SCENES = [[0, () => K.beat2, B1], [() => K.beat2, () => K.beat3, B2], [() => K.beat3, () => K.beat4, B3], [() => K.beat4, () => K.beat5, B4], [() => K.beat5, () => K.beat6, B5], [() => K.beat6, () => K.beat7, B6], [() => K.beat7, () => K.beat8, B7], [() => K.beat8, () => 1e9, B8]];
const CUTS = [K.beat2, K.beat3, K.beat4, K.beat5, K.beat6, K.beat7, K.beat8];
function frame(t) {
  NOW = t; BOX = []; orbN = 0; SWEEP = null; AURA = 0;
  for (const k in OB) OB[k].root.visible = false; orbs.forEach(o => o.visible = false); barO.visible = false;
  const sc = SCENES.find(([a, b]) => t >= (typeof a === 'function' ? a() : a) && t < b()); const name = sc[2](t);
  // dải sáng quét qua đen ở mỗi điểm cắt (±0,2 s); phủ đen giữa
  BLACK = 0; for (const c of CUTS) { const d = t - c; if (d > -.2 && d < .3) { sweepAt(t, c - .2, c + .3, { I: 7, tilt: .2, dir: 1 }); BLACK = Math.max(BLACK, ss(seg(t, c - .14, c - .02)) * (1 - ss(seg(t, c + .04, c + .24)))); } }
  MOVE = CUTS.some(c => Math.abs(t - c) < .35) || t < .5;
  const tail = ss(seg(t, DUR - .5, DUR)); BLACK = Math.max(BLACK, 0);
  return name;
}
function hud3d(t) {   // 3D: env + khối render
  scene.updateMatrixWorld(); camera.updateMatrixWorld();
  SWEEP && (SWEEP.az = Math.atan2(camPos.x, camPos.z) + Math.PI);
  studio.updateEnv(Object.assign({ ...ENV }, { sweep: SWEEP || { I: 0 }, aura: { I: 0, col: AURA_A } }));
  post.composer.render();
  bg.clearRect(0, 0, 540, 960); bg.filter = 'blur(7px) brightness(.62)'; bg.drawImage(renderer.domElement, 0, 0, 540, 960); bg.filter = 'none';
}
function hud2d(t) {
  g.clearRect(0, 0, W, H);
  // (các cảnh đã vẽ ở frame(); ở đây chỉ phủ đen + phụ đề + outro cuối) — xem render()
}
window.render = t => {
  g.clearRect(0, 0, W, H); NOW = t; BOX = [];
  const nm = frame(t); hud3d(t);
  // vẽ lại 2D theo thứ tự đúng (sau khi có blurC): chạy lại cảnh ở chế độ vẽ
  g.clearRect(0, 0, W, H); BOX = []; orbN = 0; sceneDraw(t);
};
// Cảnh vừa là "đặt vật 3D" vừa là "vẽ 2D": gọi hai lần (lần 1 đặt 3D + camera trước khi render, lần 2 vẽ chữ sau khi có blurC). 2D chỉ vẽ ở lần 2.
let DRAW2D = false;
const _T = T, _slab = slab;
function sceneDraw(t) {
  DRAW2D = true; NOW = t; orbN = 0; g.drawImage(renderer.domElement, 0, 0, W, H);   // lớp nền = khung 3D nét
  for (const k in OB) OB[k].root.visible = OB[k].root.visible;    // giữ nguyên
  const nm = SCENES.find(([a, b]) => t >= (typeof a === 'function' ? a() : a) && t < b())[2](t);
  if (BLACK > .003) { g.fillStyle = `rgba(0,0,0,${BLACK})`; g.fillRect(0, 0, W, H); }
  subtitle(t);
  const fo = ss(seg(t, DUR - .5, DUR)); if (fo > 0) { g.fillStyle = `rgba(0,0,0,${fo})`; g.fillRect(0, 0, W, H); }
  DRAW2D = false;
}
window.DUR = DUR; window.READY = true;
window.TEXTS = t => { g.clearRect(0, 0, W, H); NOW = t; BOX = []; frame(t); BOX = []; sceneDraw(t); return BOX; };
window.MOVING = t => MOVE_AT(t);
function MOVE_AT(t) { return CUTS.some(c => Math.abs(t - c) < .35) || t < .5; }
window.EV = [];
