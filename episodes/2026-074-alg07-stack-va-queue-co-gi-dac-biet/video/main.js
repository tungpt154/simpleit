// main.js — ALG-07 "Stack và Queue có gì đặc biệt?" (paper-popup, 1080×1920): cảnh 3D (sách pop-up trên bàn) + lớp chữ 2D (hud.js) + danh sách sự kiện âm thanh
import * as THREE from 'three';
import { RGBELoader } from 'three/addons/loaders/RGBELoader.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { clamp, lerp, seg, ss, eio, eo, back, TAU, mulberry, track } from './lib.js';
import * as A from './art.js';
import { cv } from './paper.js';
import { makeBook, coverCanvases, texOf, BW, BD, PG } from './book.js';
import { cutMesh, particles } from './cutmesh.js';
import { makePost } from './post.js';
import * as HUD from './hud.js';

const W = 1080, H = 1920;
const Q = new URLSearchParams(location.search);
const renderer = new THREE.WebGLRenderer({ antialias: false, preserveDrawingBuffer: true, powerPreference: 'high-performance' });
renderer.setSize(W, H); renderer.setPixelRatio(1);
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.NeutralToneMapping; renderer.toneMappingExposure = 1; renderer.outputColorSpace = THREE.SRGBColorSpace;
document.getElementById('stage').appendChild(renderer.domElement);
const ov = document.getElementById('ov'), OX = ov.getContext('2d');
const scratch = document.createElement('canvas'); scratch.width = W; scratch.height = H; const SX = scratch.getContext('2d');

const scene = new THREE.Scene();
const cam = new THREE.PerspectiveCamera(40, W / H, .004, 30);
const post = makePost(renderer, scene, cam, W, H);

// ---------- data + fonts ----------
await Promise.all(['500 40px "Baloo 2"', '600 40px "Baloo 2"', '700 40px "Baloo 2"', '800 40px "Baloo 2"', '400 36px "IBM Plex Mono"', '500 36px "IBM Plex Mono"'].map(f => document.fonts.load(f, 'Aàảãạăằẳẵặâầẩẫậđêềểễệôồổỗộơờởỡợưừửữựíìỉĩịúùủũụýỳỷỹỵ0123456789→·')));
await document.fonts.ready;
const TL = await (await fetch('timeline.json')).json(), ON = await (await fetch('onscreen.json')).json(), K = TL.K, DUR = TL.dur;
HUD.setData(TL, ON);
const nohud = Q.has('nohud'); HUD.OPT.nosub = Q.has('nosub');

// ---------- the room ----------
const hdr = await new RGBELoader().loadAsync('assets/lythwood_lounge_2k.hdr'); hdr.mapping = THREE.EquirectangularReflectionMapping;
scene.environment = hdr; scene.background = hdr; scene.backgroundBlurriness = .22;
const ENV_YAW = parseFloat(Q.get('yaw') || '2.3');
scene.backgroundRotation.set(0, ENV_YAW, 0); scene.environmentRotation.set(0, ENV_YAW, 0);
const tl = new THREE.TextureLoader();
const wt = n => { const t = tl.load(`assets/walnut_${n}.jpg`); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(2.2, 1.4); t.anisotropy = 12; return t; };
const wdiff = wt('diff'); wdiff.colorSpace = THREE.SRGBColorSpace;
const desk = new THREE.Mesh(new THREE.BoxGeometry(2.6, .04, 1.7), new THREE.MeshStandardMaterial({ map: wdiff, normalMap: wt('nor'), roughnessMap: wt('rough'), color: '#c9a88a', envMapIntensity: .8 }));
desk.position.set(0, -.02, .25); desk.receiveShadow = true; scene.add(desk);
const gl = new GLTFLoader();
async function prop(name, x, z, s, ry) {
  const m = (await gl.loadAsync(`assets/${name}/${name}.gltf`)).scene; m.position.set(x, 0, z); m.scale.setScalar(s); m.rotation.y = ry;
  m.traverse(o => { if (o.isMesh) { o.castShadow = name !== 'desk_lamp_arm_01'; o.receiveShadow = true; } }); scene.add(m); return m;
}
const lamp = await prop('desk_lamp_arm_01', -.25, .30, .55, -.76);
lamp.traverse(o => { if (o.isMesh && o.material.name.includes('light')) { o.material = o.material.clone(); o.material.emissive = new THREE.Color('#ffd9a0'); o.material.emissiveIntensity = 6; } });
const tea = await prop('tea_set_01', 0, 0, 1, 0);
{ const keep = { tea_set_01_teapot_01: [.27, .56, .5], tea_set_01_teapot_01_lid: [.27, .56, .5], tea_set_01_cup_small_01: [.20, .44, 2.2], tea_set_01_saucer_circular_04: [.20, .44, 0] }; const dead = [];
  tea.traverse(o => { if (!o.name.startsWith('tea_set_01_')) return; const k = keep[o.name]; if (!k) dead.push(o); else { o.position.x = k[0]; o.position.z = k[1]; o.rotation.y = k[2]; } });
  dead.forEach(o => o.parent.remove(o)); }

{ // pencil in front of the book (procedural)
  const g = new THREE.Group();
  const body = new THREE.Mesh(new THREE.CylinderGeometry(.0038, .0038, .15, 6), new THREE.MeshStandardMaterial({ color: '#f2b632', roughness: .5 }));
  const wood = new THREE.Mesh(new THREE.CylinderGeometry(.0038, .0008, .018, 6), new THREE.MeshStandardMaterial({ color: '#e8c79a', roughness: .8 }));
  const lead = new THREE.Mesh(new THREE.CylinderGeometry(.0008, .0001, .004, 6), new THREE.MeshStandardMaterial({ color: '#333', roughness: .4 }));
  const ferr = new THREE.Mesh(new THREE.CylinderGeometry(.004, .004, .012, 12), new THREE.MeshStandardMaterial({ color: '#c9c2b0', metalness: 1, roughness: .3 }));
  const eras = new THREE.Mesh(new THREE.CylinderGeometry(.0039, .0039, .01, 12), new THREE.MeshStandardMaterial({ color: '#e88a8a', roughness: .9 }));
  wood.position.y = .084; lead.position.y = .095; ferr.position.y = -.081; eras.position.y = -.092;
  g.add(body, wood, lead, ferr, eras); g.traverse(o => { if (o.isMesh) o.castShadow = o.receiveShadow = true; });
  g.rotation.set(0, .35, Math.PI / 2); g.position.set(-.04, .0038, .52); scene.add(g);
}
// ---------- the book ----------
const book = makeBook(coverCanvases());
scene.add(book.root);
const PG_ = A.pages(BW, BD), PT = {}; for (const k in PG_) PT[k] = texOf(PG_[k]);
const SPREAD = [{ sky: PT.sky0, ground: PT.ground0 }, { sky: PT.sky1, ground: PT.ground1 }, { sky: PT.sky2, ground: PT.ground2 }, { sky: PT.sky3, ground: PT.ground3 }];
const TURNS = [[K.turn1_0, K.turn1_1], [K.turn2_0, K.turn2_1], [K.turn3_0, K.turn3_1]];
const S = book.stage;

// ---------- pop-up pieces ----------
const POPS = [];
function popper(item, x, z, o = {}) {
  const g = new THREE.Group(); g.position.set(x, o.y ?? 0, z);
  const m = cutMesh(item, { backCol: o.backCol, shadow: o.shadow }); g.add(m); (o.parent || S).add(g);
  const r = { g, m, t0: o.t0, tf: o.tf, z, dir: o.dir ?? (z > .18 ? -1 : 1), sway: o.sway || 0, ph: o.ph ?? x * 40, d: o.d ?? Math.max(0, (BD - z) * .9) };
  POPS.push(r); return r;
}
function riseOf(r, t) {
  const t0 = r.t0 + r.d, tf = r.tf + Math.max(0, (BD - r.z)) * .5;
  return Math.min(back(seg(t, t0, t0 + .55), 1.7), 1 - ss(seg(t, tf, tf + .4)));
}
function updatePops(t) {
  for (const r of POPS) {
    const k = riseOf(r, t); r.g.visible = k > .002; if (!r.g.visible) continue;
    r.g.rotation.x = r.dir * (Math.PI / 2) * (1 - k);
    if (r.sway) r.m.rotation.z = Math.sin(t * 1.6 + r.ph) * r.sway * clamp(k);
  }
}
globalThis.__p = popper;
// scenery per spread
const R0 = mulberry(5);
function scenery(t0, tf, pal, seed) {
  const [hc1, hc2, tc1, tc2, fcols] = pal; const popper = (it, x, z, o) => globalThis.__p(it, x, z, { ...o, shadow: false });
  popper(A.hill(.20, .07, hc1, hc2, seed + 1, 2), -.075, .035, { t0, tf });
  popper(A.hill(.20, .06, hc1, hc2, seed + 2, 3), .09, .045, { t0, tf });
  popper(A.roundTree(.09, tc1, tc2, seed + 3), -.125, .07, { t0, tf, sway: .03 });
  popper(A.roundTree(.075, tc1, tc2, seed + 4), .125, .08, { t0, tf, sway: .03 });
  for (let i = 0; i < 6; i++) { const x = (i < 3 ? -1 : 1) * (.108 + (i % 3) * .018); popper(A.flower(.022 + R0() * .006, fcols[i % fcols.length], seed + 10 + i), x, .30 + (i % 2) * .02, { t0, tf, sway: .08 }); }
}
scenery(-3, K.turn1_0 - .25, ['#b5e39a', '#93cc78', '#5cbf4a', '#3f9934', ['#ff7aa8', '#ffd23f', '#ffffff']], 100);
scenery(K.turn1_1 - .25, K.turn2_0 - .25, ['#f8d18a', '#e2ac5c', '#e07f3c', '#b95c20', ['#fff6c8', '#ff7a5c', '#ffffff']], 200);
scenery(K.turn2_1 - .1, K.turn3_0 - .25, ['#cdbbf0', '#aa94dc', '#9b7fd6', '#7a5cb8', ['#ffffff', '#ffb8e0', '#ffe066']], 300);
scenery(K.turn3_1 - .1, K.piecesFold, ['#bfe6da', '#8fcfbf', '#58b09c', '#3d8f7c', ['#ffffff', '#ffd23f', '#ff7a5c']], 400);
// mechanisms
const ZB = .16;                                      // depth of the working row
const box = popper(A.stackBox(), 0, ZB, { t0: K.boxRise, tf: K.stackFold0, sway: 0, d: 0 });
const tun = popper(A.tunnel(), 0, ZB, { t0: K.tunRise, tf: K.tunFold0, d: 0 });
const NSLOT = 4, RACK_L = .215, SLOT_P = .053;
const slotX = i => (i - (NSLOT - 1) / 2) * SLOT_P;
const lrack = popper(A.rack('#4fa3c7', '#2f7fa6', RACK_L, .052), 0, .05, { t0: K.rackRise, tf: K.turn2_0 - .25, d: 0 });
const drack = popper(A.rack('#e8a05a', '#c07a3a', .17, .052), 0, .13, { t0: K.dqRise, tf: K.turn2_0 - .25, d: 0 });
const GS = .17;
const graph = popper(A.graphCard(GS), 0, .06, { t0: K.graphRise, tf: K.turn3_0 - .15, d: 0 });
const bxL = popper(A.bigBox('list', '#e8a05a', '#c07a3a'), -.075, .16, { t0: K.boxesRise, tf: K.piecesFold, d: 0 });
const bxD = popper(A.bigBox('deque', '#4fa3c7', '#2f7fa6'), .075, .16, { t0: K.boxesRise, tf: K.piecesFold, d: .1 });

// ---------- tokens ----------
const TOKS = [];
const TCOL = { 1: '#e8554a', 2: '#ffd23f', 3: '#5aa9e6', 4: '#7ec850', 5: '#b98be8', x: '#c9c2b4' };
const tokItems = {}; const tokItem = n => tokItems[n] ??= A.token(n);
// segs: [t0, t1, from[x,y,z], to[x,y,z], arcHeight]; token exists from first t0 until `die`
function addTok(n, segs, die = 1e9, o = {}) { const g = new THREE.Group(); const m = cutMesh(tokItem(n), { backCol: o.back }); g.add(m); S.add(g); TOKS.push({ g, m, n, segs, die, ph: Math.random() }); return TOKS[TOKS.length - 1]; }
const posOf = (tk, t) => {
  let p = null;
  for (const [a, b, f, to, h = 0, ez] of tk.segs) {
    if (t < a) { if (!p) return null; break; }
    const k = clamp((t - a) / (b - a)), e = ez === 'lin' ? k : ez === 'bk' ? back(k, 1.2) : ss(k);
    p = [lerp(f[0], to[0], e), lerp(f[1], to[1], e) + 4 * h * k * (1 - k), lerp(f[2], to[2], e), k];
  }
  return p;
};
function updateToks(t) {
  for (const tk of TOKS) {
    const p = posOf(tk, t), life = 1 - ss(seg(t, tk.die, tk.die + .3));
    if (!p || life <= .002) { tk.g.visible = false; continue; }
    tk.g.visible = true; tk.g.position.set(p[0], p[1], p[2]);
    tk.g.scale.setScalar(life); tk.g.rotation.x = (1 - life) * 1.2; tk.m.rotation.z = Math.sin(t * 5 + tk.ph * 6) * .01;
  }
}
const SY = [.027, .063, .099];                       // slots of the stack box
const zT = ZB + .009;                                // tokens stand a hair in front of the box art
const SHELF_Z = .285, SHELF_X = [-.05, 0, .05];
const shelf = i => [SHELF_X[i], .021, SHELF_Z];
const stackIn = (n, t0, k) => [t0, t0 + .32, [0, .17, zT], [0, SY[k], zT], 0, 'bk'];
const stackOut = (t0, k, slot) => [t0, t0 + .55, [0, SY[k], zT], shelf(slot), .13];
// B2 demo 1: 1, 2, 3 in; 3, 2, 1 out
addTok(1, [stackIn(1, K.s_in1, 0), stackOut(K.s_out1, 0, 2)], K.shelfClear1);
addTok(2, [stackIn(2, K.s_in2, 1), stackOut(K.s_out2, 1, 1)], K.shelfClear1);
addTok(3, [stackIn(3, K.s_in3, 2), stackOut(K.s_out3, 2, 0)], K.shelfClear1);
// B2 demo 2: the dish on top comes out first
addTok(1, [stackIn(1, K.s2_in1, 0)], K.stackFold0 + .1);
addTok(2, [stackIn(2, K.s2_in2, 1)], K.stackFold0 + .1);
addTok(3, [stackIn(3, K.s2_in3, 2), stackOut(K.s2_out, 2, 0)], K.clear2);
// B2: x in (append), x out (pop)
addTok('x', [stackIn('x', K.sx_in, 2), stackOut(K.sx_out, 2, 1)], K.stackFold0 + .1);
// queue
const LY = .030, QX = [-.092, -.052, -.012];        // lane height and the three waiting places (front = left)
const ENTRY = .112;
const qIn = (t0, k, front = k) => [[t0, t0 + .26, [ENTRY, .12, zT], [ENTRY, LY, zT], 0, 'bk'], [t0 + .26, t0 + .72, [ENTRY, LY, zT], [QX[front], LY, zT], 0, 'lin']];
const qOutSegs = (t0, from, slot) => [[t0, t0 + .3, [QX[from], LY, zT], [-.155, LY, zT], 0], [t0 + .3, t0 + .85, [-.155, LY, zT], shelf(slot), .10]];
const shiftQ = (t0, a, b) => [t0, t0 + .32, [QX[a], LY, zT], [QX[b], LY, zT], 0];
{ // demo 1: 1 2 3 in, 1 2 3 out
  addTok(1, [...qIn(K.q_in1, 0), ...qOutSegs(K.q_out1, 0, 0)], K.clearQ1);
  addTok(2, [...qIn(K.q_in2, 1), shiftQ(K.q_out1 + .35, 1, 0), ...qOutSegs(K.q_out2, 0, 1)], K.clearQ1);
  addTok(3, [...qIn(K.q_in3, 2), shiftQ(K.q_out1 + .35, 2, 1), shiftQ(K.q_out2 + .35, 1, 0), ...qOutSegs(K.q_out3, 0, 2)], K.clearQ1);
  // demo 2 (hàng chờ): token 1 leaves first, then x joins the back and popleft takes the front one
  addTok(1, [...qIn(K.q2_in1, 0), ...qOutSegs(K.q2_out, 0, 0)], K.clearQ2);
  addTok(2, [...qIn(K.q2_in2, 1), shiftQ(K.q2_out + .35, 1, 0), ...qOutSegs(K.qx_out, 0, 0)], K.tunFold1 + .2);
  addTok(3, [...qIn(K.q2_in3, 2), shiftQ(K.q2_out + .35, 2, 1)], K.tunFold1 + .2);
  addTok('x', [[K.qx_in, K.qx_in + .26, [ENTRY, .12, zT], [ENTRY, LY, zT], 0, 'bk'], [K.qx_in + .26, K.qx_in + .72, [ENTRY, LY, zT], [QX[2], LY, zT], 0, 'lin'], shiftQ(K.qx_out + .35, 2, 1)], K.tunFold1 + .2);
}
// list rack (B4–B5): a tiny simulation of list.pop(0) with the others shifting one place left
const LZ = .05 + .008, LYr = .026, DZ = .13 + .008;
{
  const T = K;
  const ops = [['push', T.rackRise + .35], ['push', T.rackRise + .5], ['push', T.rackRise + .65], ['pop', T.l_pop, T.l_shift0],
    ['push', 40.30], ['pop', 40.9, 41.1], ['push', 41.5], ['pop', 42.0, 42.2]];
  const TOKS_L = []; let slots = [], nid = 1;      // each token: {id, segs, slot}
  for (const [op, a, b] of ops) {
    if (op === 'push') { const n = nid++; const s = slots.length; const num = n <= 3 ? n : (n - 1) % 5 + 1; const o = { n: num, segs: [[a, a + .3, [slotX(s), .2, LZ], [slotX(s), LYr, LZ], 0, 'bk']], slot: s, die: 1e9 }; slots.push(o); TOKS_L.push(o); }
    else {
      const o = slots.shift(); o.segs.push([a, a + .45, [slotX(o.slot), LYr, LZ], [slotX(o.slot), .08, LZ], 0]); o.die = a + .7;
      slots.forEach((q, i) => { q.segs.push([b, b + .4, [slotX(q.slot), LYr, LZ], [slotX(i), LYr, LZ], 0]); q.slot = i; });
    }
  }
  for (const o of TOKS_L) addTok(o.n, o.segs, Math.min(o.die, K.b5_doi + .05));
}
// the deque rail (B4 end – B5): popping the front leaves the others where they are
const dX = i => (i - 1) * .053;
for (let i = 0; i < 3; i++) addTok(i + 1, [[K.dqRise + .35 + i * .12, K.dqRise + .65 + i * .12, [dX(i), .2, DZ], [dX(i), LYr, DZ], 0, 'bk'], ...(i === 0 ? [[K.dq_pop, K.dq_pop + .45, [dX(0), LYr, DZ], [dX(0), .08, DZ], 0]] : i === 1 ? [[45.5, 45.95, [dX(1), LYr, DZ], [dX(1), .08, DZ], 0]] : [])], i === 0 ? K.dq_pop + 1.0 : i === 1 ? 46.5 : K.turn2_0 - .2);
// graph badges
const badgeItems = {};
const bItem = (n, c) => badgeItems[n + c] ??= A.badge(n, c);
const NOD = { A: A.GNODE.A, B: A.GNODE.B, C: A.GNODE.C, D: A.GNODE.D, E: A.GNODE.E };
const GZ = .06 + .006;
const badges = [];
function addBadges(order, col, t0, die, dx) {
  order.forEach((k, i) => {
    const [fx, fy] = NOD[k], g = new THREE.Group(), m = cutMesh(bItem(i + 1, col)); g.add(m); S.add(g);
    badges.push({ g, p: [(fx - .5) * GS + dx, (1 - fy) * GS + .0145, GZ + (col === '#ffd23f' ? .0 : .002)], t0: t0 + i * K.badgeStep, die });
  });
}
addBadges('ABCDE'.split(''), '#ffd23f', K.bfs_n0, K.bfsFold, -.0175);
addBadges('ABDCE'.split(''), '#5dc4b0', K.dfs_n0, K.turn3_0 - .15, .0175);
function updateBadges(t) { for (const b of badges) { const k = back(seg(t, b.t0, b.t0 + .3), 2.2) * (1 - ss(seg(t, b.die, b.die + .3))); b.g.visible = k > .01; if (!b.g.visible) continue; b.g.position.set(b.p[0], b.p[1], b.p[2]); b.g.scale.setScalar(Math.max(k, .001)); } }
// hats on the two boxes (B7–B8): flip = scale.x passes through 0 (STYLE §5)
const hatItems = { stack: A.wordCard('stack', '#ffe9a8'), queue: A.wordCard('queue', '#cfe8f7') };
function mkHat(s, x) { const g = new THREE.Group(), m = cutMesh(hatItems[s]); g.add(m); S.add(g); g.position.set(x, .104, .16 + .004); return g; }
const hats = { L: { stack: mkHat('stack', -.075), queue: mkHat('queue', -.075) }, D: { stack: mkHat('stack', .075), queue: mkHat('queue', .075) } };
const FL = .36;
function hatScale(box, kind, t) {
  // list: stack → queue (flip0) → stack (flip1); deque: queue → stack (flip0) → queue (flip1). (flip0 = list takes queue, deque takes stack)
  const f0 = K.flip0 + (box === 'D' ? .18 : 0), f1 = K.flip1 + (box === 'D' ? .18 : 0);
  const first = box === 'L' ? 'stack' : 'queue', second = first === 'stack' ? 'queue' : 'stack';
  const v = kind === first ? 1 : 0;   // fixed roles: list = stack, deque = queue (matches the closing line)
  return v;
}
function updateHats(t) {
  for (const box of ['L', 'D']) {
    const r = box === 'L' ? bxL : bxD, k = riseOf(r, t), s = clamp(back(seg(t, r.t0 + r.d + .45, r.t0 + r.d + .85), 1.6)) * (1 - ss(seg(t, K.piecesFold, K.piecesFold + .3)));
    for (const kind of ['stack', 'queue']) { const h = hats[box][kind], v = hatScale(box, kind, t); h.visible = v > .01 && s > .01; h.scale.set(Math.max(v, .001), Math.max(s, .001), 1); }
  }
}

// ---------- lights ----------
const lampHead = new THREE.Vector3(-.22, .375, .30);
const spot = new THREE.SpotLight('#fff0dc', 0, 3, .75, .55, 2); spot.position.copy(lampHead); spot.target.position.set(.0, 0, .17);
spot.castShadow = true; spot.shadow.mapSize.set(4096, 4096); spot.shadow.bias = -.00006; spot.shadow.normalBias = .0004; spot.shadow.radius = 5; spot.shadow.camera.near = .05; spot.shadow.camera.far = 2;
scene.add(spot, spot.target);
const bulb = new THREE.PointLight('#ffcf94', 0, .6, 2); bulb.position.copy(lampHead).add(new THREE.Vector3(0, -.02, 0)); scene.add(bulb);
const sun = new THREE.DirectionalLight('#fff9f0', 0); sun.castShadow = true; sun.shadow.mapSize.set(4096, 4096); sun.shadow.bias = -.00008; sun.shadow.normalBias = .0003; sun.shadow.radius = 4;
Object.assign(sun.shadow.camera, { left: -.3, right: .3, top: .3, bottom: -.3, near: .1, far: 3 }); sun.target.position.set(0, .05, .17); scene.add(sun, sun.target);
const hemi = new THREE.HemisphereLight('#cfe6ff', '#caa27a', 0); scene.add(hemi);

// sparkle + dust
function spriteTex(fn, n = 64) { const c = cv(n, n), x = c.getContext('2d'); fn(x, n); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; }
const glowTex = spriteTex((x, n) => { const g = x.createRadialGradient(n / 2, n / 2, 0, n / 2, n / 2, n / 2); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(.3, 'rgba(255,255,255,.5)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, n, n); });
const quad = new THREE.PlaneGeometry(1, 1), camQ = new THREE.Quaternion();
const dust = particles(quad, new THREE.MeshBasicMaterial({ map: glowTex, color: new THREE.Color(1.2, 1.0, .75), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide }), 70, (i, t) => {
  const R = mulberry(i * 7 + 1), u = R(), v = R(), w = R(), sp = .004 + R() * .006, e = new THREE.Euler().setFromQuaternion(camQ);
  return { x: lerp(-.3, .1, u) + Math.sin(t * .3 + i) * .02, y: .03 + ((v * .35 + t * sp) % .35), z: lerp(.0, .5, w) + Math.cos(t * .23 + i) * .02, s: (.0016 + R() * .0022) * (.5 + .5 * Math.sin(t * 1.3 + i * 2)), rx: e.x, ry: e.y, rz: e.z };
});
scene.add(dust);

// ---------- camera ----------
// [t, px,py,pz, tx,ty,tz, fov, aper]
const B0 = [0, .40, .92, 0, -.02, .14, 40, 6];
const SH = [
  [0.0, ...B0], [5.9, 0, .39, .90, 0, -.02, .14, 40, 6], [6.6, 0, .39, .90, 0, -.02, .14, 40, 6], [26.0, 0, .39, .91, 0, -.02, .14, 40, 6],
  [27.6, 0, .50, .70, 0, .0, .17, 42, 6], [36.0, 0, .50, .70, 0, .0, .17, 42, 6],
  [39.4, 0, .46, .75, 0, .0, .17, 42, 6], [47.6, 0, .40, .80, 0, .02, .17, 42, 6],
  [49.2, 0, .32, .87, 0, -.025, .06, 40, 6], [59.0, 0, .32, .87, 0, -.025, .06, 40, 6],
  [60.6, 0, .40, .90, 0, -.01, .14, 40, 6], [63.0, 0, .40, .90, 0, -.01, .14, 40, 6],
  [64.0, 0, .40, .90, 0, -.01, .14, 40, 6], [69.0, 0, .40, .90, 0, -.01, .14, 40, 6], [71.0, 0, .52, 1.0, 0, .02, .20, 38, 4], [74.0, 0, .60, 1.1, 0, .0, .20, 36, 3],
];
const camF = track(SH.map(k => [k[0], k.slice(1)]));
function camAt(t) { const v = camF(t); return { pos: new THREE.Vector3(v[0], v[1], v[2]), tgt: new THREE.Vector3(v[3], v[4], v[5]), fov: v[6], aper: v[7] }; }

function lightsAt(t) {
  const real = seg(t, K.bookClose0, K.bookClose1 + .6);
  return { sunI: 2.0 * (1 - real * .85), lampI: lerp(.18, 1.0, real), hemiI: lerp(.85, .3, real), envI: lerp(.38, .5, real), exposure: 1 };
}

// ---------- sound events ----------
const EV = [];
EV.push({ t: 0.0, type: 'room' });
for (const r of POPS) { const t0 = r.t0 + r.d; if (t0 > -1) EV.push({ t: t0 + .12, type: 'pop', big: r === box || r === tun || r === graph || r === lrack || r === drack || r === bxL || r === bxD }); }
for (const tk of TOKS) { const s = tk.segs; EV.push({ t: s[0][0] + .22, type: 'tokin' }); for (const sg of s.slice(1)) { if (sg[4] > .05) EV.push({ t: sg[1] - .03, type: 'tokland' }); else if (sg[2][1] !== sg[3][1] || Math.abs(sg[2][0] - sg[3][0]) > .02) EV.push({ t: sg[0] + .05, type: 'slide', d: sg[1] - sg[0] }); } }
for (const [a, b] of TURNS) EV.push({ t: a - .2, type: 'page', d: b - a });
EV.push({ t: K.hookFold0, type: 'fold' }, { t: K.piecesFold, type: 'fold' }, { t: K.bookClose0, type: 'close', d: K.bookClose1 - K.bookClose0 }, { t: K.bookClose1 - .05, type: 'thump' });
for (const t of [K.flip0, K.flip0 + .18, K.flip1, K.flip1 + .18]) EV.push({ t: t + .18, type: 'clack' });
for (const t of [K.lbl_lifo, K.lbl_fifo, K.sign]) EV.push({ t: t + .35, type: 'sign' });
for (const t of [K.lbl_vd, K.lbl_vdq, K.code_s0, K.code_s1, K.src_s, K.code_q0, K.code_q1, K.src_q, K.code_l, K.cap_l, K.tab_hdr, K.row1, K.row2, K.row3, K.form, K.big, K.cards + .85, K.cards + 1.9, K.bfs_line, K.dfs_line, K.note, K.undo, K.beat7 + .15, K.idx_err, K.tk1, K.tk2, K.tk3, K.beat8 + .1, K.tts, K.graphRise + .5]) EV.push({ t: t + .1, type: 'card' });
for (let i = 0; i < 5; i++) { EV.push({ t: K.bfs_n0 + i * K.badgeStep + .1, type: 'badge', i }); EV.push({ t: K.dfs_n0 + i * K.badgeStep + .1, type: 'badge', i }); }
EV.sort((a, b) => a.t - b.t);

// ---------- render ----------
function renderFrame(t) {
  // book open / close + page turns
  const th = Math.PI / 2 * (1 - eio(seg(t, K.bookClose0, K.bookClose1)));
  book.setOpen(th + Math.sin(seg(t, K.bookClose1 - .1, K.bookClose1 + .4) * Math.PI) * -.01);
  let spread = 0; for (let i = 0; i < 3; i++) if (t >= TURNS[i][0] + .45) spread = i + 1;
  let turning = -1; for (let i = 0; i < 3; i++) if (t >= TURNS[i][0] + .45 && t < TURNS[i][1] - .3) turning = i;
  book.groundMat.map = SPREAD[spread].ground; book.groundMat.needsUpdate = true;
  book.backMat.map = SPREAD[turning >= 0 ? turning : spread].sky; book.backMat.needsUpdate = true;
  if (turning >= 0) {
    const a = TURNS[turning][0] + .45, b = TURNS[turning][1] - .3;
    book.leafFront.material.map = SPREAD[turning].ground; book.leafBack.material.map = SPREAD[turning + 1].sky;
    book.leafFront.material.emissiveMap = book.leafFront.material.map; book.leafBack.material.emissiveMap = book.leafBack.material.map;
    book.leafFront.material.needsUpdate = book.leafBack.material.needsUpdate = true;
    book.setLeaf(eio(seg(t, a, b)));
  } else book.setLeaf(0);
  updatePops(t); updateToks(t); updateBadges(t); updateHats(t);
  const closed = seg(t, K.bookClose0, K.bookClose1);
  // lights
  const Lt = lightsAt(t);
  sun.intensity = Lt.sunI; sun.position.set(-.30, .55, .75); spot.intensity = Lt.lampI * 2.2; bulb.intensity = Lt.lampI * .35; hemi.intensity = Lt.hemiI;
  scene.environmentIntensity = Lt.envI; scene.backgroundIntensity = .6 + Lt.envI * .4; renderer.toneMappingExposure = Lt.exposure;
  // camera
  const C = camAt(t);
  cam.position.copy(C.pos); cam.fov = C.fov; cam.lookAt(C.tgt); cam.updateProjectionMatrix(); cam.updateMatrixWorld(); camQ.copy(cam.quaternion);
  post.dof.focus = C.pos.distanceTo(new THREE.Vector3(0, .05, ZB)); post.dof.aper = C.aper; post.dof.maxCoc = 12;
  post.vig.uniforms.fade.value = 1; post.vig.uniforms.warm.value = .12; post.bloom.strength = .2;
  dust.userData.update(t);
  scene.updateMatrixWorld(true);
  post.composer.render();
  OX.clearRect(0, 0, W, H);
  if (!nohud) HUD.drawHUD(OX, t);
}
window.render = t => renderFrame(t);
window.DUR = DUR; window.EV = EV;
window.TEXTS = t => HUD.textsAt(SX, t);
window.MOVING = HUD.moving;
window.SUBS = HUD.subsList();
window.READY = true;
