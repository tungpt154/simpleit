// IT-21 · Docker khác Virtual Machine thế nào? — Swiss Motion, 1080×1920, 24 fps. render(t) is a pure function of t.
// One signal colour (ultramarine) is reserved for the KERNEL: where it is drawn once, the kernel is shared; drawn twice, each has its own.
// Nine pages stacked vertically; hard pans (precise ease) between them. Every time comes from timeline.json (Whisper word marks).
import { W, H, CX, clamp, lerp, seg, E, COL, REG, PG, run, text, rect, line, meas, capH, textWidth, setFont, cutState, reg } from './engine.js';

const Q = new URLSearchParams(location.search);
const TL = await (await fetch('timeline.json')).json();
const K = TL.K, DUR = TL.dur;
const T = n => { if (!(n in K)) throw new Error('no anchor ' + n); return K[n]; };
const cv = document.getElementById('c'), g = cv.getContext('2d');
await Promise.all([400, 500, 600, 700, 800].map(w => document.fonts.load(`${w} 40px Inter`, 'Đđ Àà Ảả Ạạ Ắắ Ặặ Ấấ Ậậ Ếế Ệệ Ốố Ộộ Ớớ Ợợ Ứứ Ựự Ồồ Ổổ Ỗỗ → ×')));

const EV = [], ev = (t, type, o = {}) => EV.push({ t: +t.toFixed(3), type, ...o });
const P = (t, t0, d = .3) => seg(t, t0, t0 + d);
const pulse = (t, t0, d = .8) => { const u = (t - t0) / d; return u < 0 || u > 1 ? 0 : Math.sin(u * Math.PI); };
const BLUE = COL.blue, INK = COL.ink;

// ───────── pans between pages (hard pan by one page; precise ease; lands before the next words)
const PAN = .45;
const TS = [9.40, 19.15, 27.08, 35.18, 41.22, 49.70, 59.35, 69.45];   // 35.18/41.22/69.45: hold ≥ 1,5 s (QA m4)
const LAST = new Array(9).fill(0);                     // last key label of each page finishes at → hold check below
const mark = (page, t) => { LAST[page] = Math.max(LAST[page], t); };
const pan = t => TS.reduce((a, ts) => a + E(seg(t, ts, ts + PAN)), 0);
TS.forEach(ts => ev(ts, 'pan'));

// ───────── common furniture
const hairs = () => { g.save(); g.strokeStyle = COL.hair; g.lineWidth = 2; for (const x of [180, 900]) { g.beginPath(); g.moveTo(x, 250); g.lineTo(x, 1290); g.stroke(); } g.restore(); };
const R = (id, x, y, w, h, o = {}) => rect(g, curT, { id, x, y, w, h, lpx: 34, ...o });
let curT = 0;
const frame = (id, x, y, w, h, u, o = {}) => R(id, x, y, w, h, { stroke: INK, lw: 4, u, mode: 'wipe', ...o });
const kern = (id, x, y, w, h, u, label = 'kernel', o = {}) => R(id, x, y, w, h, { fill: BLUE, label, lcol: COL.white, lwt: 700, u, mode: 'wipe', ...o });
const base = (id, label = 'máy chủ', u = 1, o = {}) => R(id, 180, o.y ?? 1048, 720, o.h ?? 112, { fill: COL.g2, label, lpx: 36, u, mode: 'wipe', ...o });
const cap = (id, str, cx, b, px, wt, col, u) => text(g, str, cx, b, px, wt, col, { u, id, center: cx === CX });
const head = (id, parts, b, px = 60) => run(g, parts, CX, b, px, { id, center: true });

// ═════════ PAGE 1 · hook (everything on screen from frame 0; only emphasis moves)
const t1 = { may: T('b1_may'), pm: T('b1_pm'), vm: T('b1_vm'), ct: T('b1_ct'), ker: T('b1_kernel') };
ev(t1.may, 'snap'); ev(t1.pm, 'snap'); ev(t1.vm, 'snap'); ev(t1.ct, 'snap'); ev(t1.ker, 'thunk', { v: 1 });
function page1(t) {
  const t0 = t;
  run(g, [{ s: 'VIRTUAL MACHINE', wt: 800 }], CX, 408, 66, { id: 'h1', center: true });
  run(g, [{ s: 'hay ', wt: 400, col: COL.g3 }, { s: 'CONTAINER?', wt: 800 }], CX, 494, 66, { id: 'h2', center: true });
  run(g, [{ s: 'khác biệt: ', wt: 500 }, { s: 'kernel', wt: 800, col: BLUE }], CX, 584, 46, { id: 'h3', center: true });
  const pm = pulse(t, t1.pm, .9), pv = pulse(t, t1.vm, .9), pc = pulse(t, t1.ct, .9), pk = pulse(t, t1.ker, .9);
  base('b1', 'máy chủ', 1, { y: 1076, h: 100, lw: 4, stroke: pulse(t, t1.may, .9) > 0 ? INK : null });
  // left column: VM stack (hypervisor + two VM cards, each with its own kernel)
  R('hyp', 180, 968, 348, 100, { fill: INK, label: 'hypervisor', lcol: COL.white, lpx: 32, lwt: 700 });
  for (const [i, x] of [[0, 180], [1, 358]]) {
    frame(`vm${i}`, x, 744, 170, 216, 1, { lw: 4 + 4 * pv });
    R(`vmapp${i}`, x + 7, 752, 156, 96, { fill: COL.paper, lines: ['phần', 'mềm'], lpx: 30, lwt: 600, parent: `vm${i}`, stroke: pm > 0 ? INK : null, lw: 2 + 4 * pm });
    kern(`vmk${i}`, x + 7, 856, 156, 96, 1, 'kernel', { lpx: 30, parent: `vm${i}`, stroke: pk > 0 ? INK : null, lw: 2 + 5 * pk });
  }
  // right column: container stack (two containers on ONE shared kernel)
  for (const [i, x] of [[0, 552], [1, 730]]) {
    frame(`ct${i}`, x, 848, 170, 112, 1, { lw: 4 + 4 * pc });
    R(`ctapp${i}`, x + 7, 856, 156, 96, { fill: COL.paper, lines: ['phần', 'mềm'], lpx: 30, lwt: 600, parent: `ct${i}`, stroke: pm > 0 ? INK : null, lw: 2 + 4 * pm });
  }
  kern('ctk', 552, 968, 348, 100, 1, 'kernel', { lpx: 30, stroke: pk > 0 ? INK : null, lw: 2 + 5 * pk });
  cap('l1', 'virtual machine', 354, 1240, 32, 700, INK, 1); cap('l2', 'container', 726, 1240, 32, 700, INK, 1);
}

// ═════════ PAGE 2 · virtual machine = virtual hardware + its own guest OS + its own kernel
const t2 = { mt: T('b2_mt'), hyp: T('b2_hyp'), pc: T('b2_pc'), gu: T('b2_guest'), va: T('b2_va') };
const reflow = { a: t2.hyp - .42, b: t2.hyp }, DY2 = -120;
ev(t2.mt, 'snap'); ev(t2.mt + .1, 'snap'); ev(reflow.a, 'slide'); ev(t2.hyp, 'snap', { v: 1 }); ev(t2.pc, 'snap'); ev(t2.pc + .1, 'snap'); ev(t2.gu, 'snap'); ev(t2.gu + .1, 'snap');
ev(t2.va - .05, 'thunk'); ev(t2.va + .1, 'thunk'); mark(1, t2.va - .05 + .3);
function page2(t) {
  head('p2h', [{ s: 'VIRTUAL MACHINE', wt: 800 }], 400);
  base('b2', 'máy chủ', 1, { y: 1064, h: 112 });
  const dy = DY2 * E(seg(t, reflow.a, reflow.b));
  R('hyp2', 180, 944, 720, 112, { fill: INK, label: 'hypervisor', lcol: COL.white, lpx: 40, lwt: 700, u: P(t, t2.hyp, .3), mode: 'wipe' });
  for (const [i, x] of [[0, 180], [1, 548]]) {
    const d = i * .1;
    const fy = 748 + dy;                                             // card frame y (before re-flow 748, after 628)
    frame(`vc${i}`, x, fy, 352, 308, P(t, t2.mt + d, .35));
    R(`vh${i}`, x + 10, fy + 194, 332, 104, { fill: COL.paper, label: 'phần cứng ảo', lpx: 34, lwt: 600, u: P(t, t2.pc + d, .3), mode: 'wipe', parent: `vc${i}` });
    R(`vg${i}`, x + 10, fy + 10, 332, 176, { fill: COL.g1, u: P(t, t2.gu + d, .3), mode: 'rise', parent: `vc${i}`, lparts: [{ s: 'guest OS', wt: 700 }], lpx: 34, lcx: x + 176, lbase: fy + 10 + 42 });
    kern(`vk${i}`, x + 20, fy + 76, 312, 100, P(t, t2.va - .05 + d, .3), 'kernel riêng', { parent: `vg${i}`, lpx: 36 });
  }
}

// ═════════ PAGE 3 · container = ordinary isolated process on the host's shared kernel (hedged: Linux containers)
const t3 = { pr: T('b3_proc'), cl: T('b3_cl'), lx: T('b3_linux'), dg: T('b3_dung'), kh: T('b3_khong'), he: T('b3_he') };
const cut3 = t3.he + .4;
ev(t3.pr - .3, 'tick'); ev(t3.pr, 'snap'); ev(t3.pr + .1, 'snap'); ev(t3.cl, 'snap'); ev(t3.cl + .1, 'snap'); ev(t3.lx, 'tick'); ev(t3.dg, 'thunk', { v: .8 });
ev(t3.kh, 'tick'); ev(t3.kh + .05, 'snap'); ev(cut3, 'knife'); ev(cut3 + .06, 'knife'); mark(2, t3.kh + .3);
function page3(t) {
  head('p3h', [{ s: 'CONTAINER', wt: 800 }], 400);
  cap('p3s', '= process chạy cô lập', CX, 456, 38, 600, COL.g3, P(t, t3.pr - .3, .35));
  base('b3', 'máy chủ', 1, { y: 1048, h: 112 });
  kern('ck', 180, 928, 720, 112, P(t, t3.dg, .3), 'kernel của host', { lpx: 38 });
  for (const [i, x] of [[0, 180], [1, 548]]) {
    const d = i * .1;
    frame(`cf${i}`, x, 656, 352, 264, P(t, t3.cl + d, .35));
    cap(`cl${i}`, 'container', x + 176, 696, 30, 600, INK, P(t, t3.cl + d + .1, .3));
    R(`cp${i}`, x + 10, 712, 332, 96, { fill: COL.g1, label: 'process', lpx: 36, lwt: 700, u: P(t, t3.pr + d, .3), mode: 'rise', parent: `cf${i}` });
    R(`cg${i}`, x + 10, 816, 332, 96, { stroke: COL.g3, lw: 3, dash: [12, 8], label: 'OS riêng', lcol: COL.g3, lpx: 34, lwt: 600, u: P(t, t3.kh + d, .25), mode: 'wipe', parent: `cf${i}`, ghost: true, cut: cut3 + d });
  }
  cap('p3a', 'container Linux thông thường', CX, 1212, 32, 600, INK, P(t, t3.lx, .35));
  cap('p3b', 'không boot OS riêng', CX, 1258, 32, 600, INK, P(t, t3.kh, .3));
}

// ═════════ PAGE 4 · the kernel offers two mechanisms: namespace (what is seen) and cgroups (how much is used)
const t4 = { ker: T('b4_kernel'), ns: T('b4_ns'), goc: T('b4_goc'), cg: T('b4_cg'), gh: T('b4_gh') };
ev(t4.ns, 'tick'); ev(t4.ns + .35, 'snap'); ev(t4.goc, 'snap'); ev(t4.cg, 'tick'); ev(t4.gh, 'tick'); ev(t4.gh + .5, 'slide'); ev(t4.gh + 1.1, 'snap', { v: 1 }); mark(3, t4.gh - .05 + .3);
function page4(t) {
  kern('p4k', 180, 290, 720, 96, 1, 'kernel', { lpx: 44 });
  R('p4c1', 180, 426, 720, 380, { fill: COL.paper });
  R('p4c2', 180, 842, 720, 380, { fill: COL.paper });
  cap('p4n', 'NAMESPACE', CX, 508, 54, 800, INK, P(t, t4.ns - .1, .35));
  cap('p4n2', '→ thấy gì', CX, 562, 38, 600, COL.g3, P(t, t4.goc - .1, .3));
  // five processes; the namespace window frames the three in the middle (a view of its own)
  const sqw = 96, gap = 24, x0 = CX - (5 * sqw + 4 * gap) / 2, ys = 616;
  for (let i = 0; i < 5; i++) {
    const inside = i >= 1 && i <= 3, k = P(t, t4.ns + .5 + i * .06, .25), on = inside ? P(t, t4.goc + .15, .2) : 0;
    R(`sq${i}`, x0 + i * (sqw + gap), ys, sqw, sqw, { fill: on > 0 ? INK : COL.g2, u: k, mode: 'rise', parent: 'p4c1' });
  }
  { const u = P(t, t4.goc, .35); const fx = x0 + (sqw + gap) - 14, fw = 3 * sqw + 2 * gap + 28;
    R('nswin', fx, ys - 14, fw, sqw + 28, { stroke: INK, lw: 4, dash: [16, 10], u, mode: 'wipe', ghost: true, parent: 'p4c1' }); }
  cap('p4g', 'CGROUPS', CX, 924, 54, 800, INK, P(t, t4.cg - .05, .3));
  cap('p4g2', '→ dùng được bao nhiêu', CX, 978, 38, 600, COL.g3, P(t, t4.gh - .05, .3));
  // gauge: usage grows linearly, clamped at the limit marker (a cgroup limit)
  const gx = 252, gw = 576, gy = 1056, gh = 96, lim = gx + gw * .64;
  R('gbar', gx, gy, gw, gh, { grp: 'gauge', stroke: INK, lw: 4, u: P(t, t4.gh - .05, .35), mode: 'wipe', parent: 'p4c2' });
  { const grow = clamp((t - (t4.gh + .15)) / .9); const fw2 = Math.min(grow * gw * .9, lim - gx - 4);
    if (grow > 0) R('gfill', gx + 4, gy + 4, fw2, gh - 8, { grp: 'gauge', fill: INK, parent: 'gbar' });
    if (grow > 0) R('glim', lim - 3, gy - 18, 6, gh + 36, { grp: 'gauge', fill: INK, u: P(t, t4.gh + .5, .2), mode: 'rise', parent: 'p4c2' }); }
}

// ═════════ PAGE 5 · Docker is one tool; container is the broader concept; OCI is a standard
const t5 = { dk: T('b5_docker'), cc: T('b5_cc'), c2: T('b5_c2'), ro: T('b5_rong'), oci: T('b5_oci') };
const zoomEnd = t5.c2 + .9;
ev(t5.dk - .05, 'snap', { v: 1 }); ev(t5.cc, 'tick'); ev(t5.c2, 'slide'); ev(t5.c2 + .45, 'snap'); ev(t5.ro, 'tick'); ev(t5.oci - .1, 'snap'); mark(4, t5.oci - .1 + .25);
function page5(t) {
  const u = P(t, t5.c2 - .1, .8);                                            // container outline grows outward from the Docker block
  const bx = lerp(CX - 150, 180, E(u)), by = lerp(640, 420, E(u)), bw = lerp(300, 720, E(u)), bh = lerp(120, 580, E(u));
  if (u > 0) R('p5big', bx, by, bw, bh, { grp: 'p5', fill: COL.paper, stroke: INK, lw: 4, parent: null });
  if (P(t, t5.c2 + .35, .3) > 0) { cap('p5c', 'container', CX, 508, 56, 800, INK, P(t, t5.c2 + .35, .3)); }
  cap('p5c2', 'khái niệm rộng', CX, 566, 38, 600, COL.g3, P(t, t5.ro - .15, .3));
  R('p5d', CX - 150, 630, 300, 150, { grp: 'p5', fill: INK, label: 'Docker', lcol: COL.white, lpx: 52, lwt: 800, lbase: 630 + 70, u: P(t, t5.dk - .1, .3), mode: 'wipe', parent: u > 0 ? 'p5big' : null });
  text(g, 'một công cụ', CX, 630 + 122, 30, 600, COL.white, { u: P(t, t5.cc - .1, .3), id: 'p5t', grp: 'p5', center: true });
  if (P(t, t5.oci - .1, .25) > 0) {
    line(g, CX, 1000, CX, 1056, INK, 4, P(t, t5.oci - .2, .15));
    R('p5oci', 360, 1056, 360, 100, { stroke: INK, lw: 4, label: 'chuẩn OCI', lpx: 44, lwt: 800, u: P(t, t5.oci - .1, .25), mode: 'wipe' });
  }
}

// ═════════ PAGE 6 · image = read-only layers (no kernel); a container adds a thin write layer; delete → it vanishes, image stays
const t6 = { img: T('b6_img'), ly: T('b6_layer'), ko: T('b6_ko'), ker: T('b6_kernel'), khi: T('b6_khi'), lop: T('b6_lop'), xoa: T('b6_xoa'), mat: T('b6_mat'), van: T('b6_van') };
const cutK6 = t6.ker + .1, cutW6 = t6.mat, pushA = t6.khi + .7, pushB = t6.khi + 1.2, pushC = t6.xoa - .6, pushD = t6.xoa - .1;
ev(t6.ly, 'tick'); for (let i = 0; i < 4; i++) ev(t6.ly + .3 + i * .1, 'snap'); ev(t6.ko, 'snap'); ev(cutK6, 'knife'); ev(t6.khi + .1, 'slide'); ev(t6.lop, 'snap', { v: 1 }); ev(t6.xoa, 'tick'); ev(cutW6, 'knife'); ev(t6.van, 'snap'); mark(5, t6.xoa + .3);
function page6(t) {
  head('p6h', [{ s: 'IMAGE', wt: 800 }], 398, 64);
  cap('p6s', 'layer chỉ đọc (minh hoạ)', CX, 452, 38, 600, COL.g3, P(t, t6.ly - .1, .35));
  // slot above the layers: ghost kernel first (cut away), later the thin write layer
  R('ghk', 280, 484, 520, 104, { stroke: BLUE, lw: 4, dash: [14, 9], label: 'kernel', lcol: BLUE, lpx: 38, lwt: 700, u: P(t, t6.ko - .05, .25), mode: 'wipe', ghost: true, cut: cutK6 });
  const lh = 92, lg = 8, ly0 = 620;
  for (let i = 0; i < 4; i++) R(`ly${i}`, 280, ly0 + i * (lh + lg), 520, lh, { fill: i % 2 ? COL.g1 : COL.g2, u: P(t, t6.ly + .3 + i * .1, .3), mode: 'rise' });
  R('wl', 280, 548, 520, 60, { fill: INK, label: 'lớp ghi mỏng của container', lcol: COL.white, lpx: 30, lwt: 700, u: P(t, t6.lop - .05, .3), mode: 'wipe', cut: cutW6 });
  cap('p6c', 'xoá container → lớp ghi mất', CX, 1110, 38, 600, INK, P(t, t6.xoa - .1, .35));
  const u = P(t, t6.van - .1, .4);
  if (u > 0) R('keep', 268, 608, 544, 4 * (lh + lg) - lg + 24, { stroke: INK, lw: 5, u, mode: 'wipe', ghost: true });
}

// ═════════ PAGE 7 · Linux containers need a Linux kernel → on Mac/Windows, Docker Desktop runs them inside a Linux VM
const t7 = { ct: T('b7_ct'), ker: T('b7_kernel'), ch: T('b7_chia'), mac: T('b7_mac'), dd: T('b7_dd'), ctl: T('b7_ctl'), ben: T('b7_ben'), vm: T('b7_vm') };
ev(t7.ker - .05, 'thunk'); ev(t7.ch, 'snap'); ev(t7.ch + .1, 'snap'); ev(t7.mac, 'snap'); ev(t7.dd, 'snap', { v: 1 }); ev(t7.ben - .1, 'slide'); ev(t7.ben + .2, 'snap'); mark(6, t7.ben - .05 + .3);
function page7(t) {
  run(g, [{ s: 'Container Linux', wt: 800 }], CX, 384, 56, { id: 'p7h1', center: true, u: 1 });
  run(g, [{ s: 'cần ', wt: 500 }, { s: 'kernel', wt: 800, col: BLUE }, { s: ' Linux', wt: 800 }], CX, 452, 56, { id: 'p7h2', center: true });
  kern('p7k', 204, 764, 672, 104, P(t, t7.ker - .05, .3), 'kernel Linux', { lpx: 40 });
  for (const [i, x] of [[0, 204], [1, 546]]) R(`p7c${i}`, x, 640, 330, 112, { fill: COL.paper, stroke: INK, lw: 4, label: 'container Linux', lpx: 32, lwt: 700, u: P(t, t7.ch + i * .1, .3), mode: 'rise' });
  const vu = P(t, t7.ben - .15, .4);
  frame('p7vm', 180, 560, 720, 332, vu);
  cap('p7vl', 'virtual machine Linux', CX, 604, 32, 700, INK, P(t, t7.ben - .05, .3));
  R('p7dd', 180, 908, 720, 96, { fill: INK, label: 'Docker Desktop', lcol: COL.white, lpx: 40, lwt: 700, u: P(t, t7.dd - .1, .3), mode: 'wipe' });
  R('p7os', 180, 1020, 720, 96, { fill: COL.g2, label: 'Mac hay Windows', lpx: 40, lwt: 700, u: P(t, t7.mac - .1, .3), mode: 'wipe' });
}

// ═════════ PAGE 8 · boundary relies on the shared kernel; Windows Hyper-V isolation = each container in a VM with its own kernel
const t8 = { dg: T('b8_dung'), ker: T('b8_kernel'), cn: T('b8_cn'), pt: T('b8_pt'), kd: T('b8_kd'), win: T('b8_win'), hv: T('b8_hv'), moi: T('b8_moi'), nam: T('b8_nam'), kr: T('b8_kr') };
const kr8 = t8.kr - .35;
ev(t8.ker - .05, 'thunk'); ev(t8.cn, 'snap'); ev(t8.cn + .1, 'snap'); ev(t8.kd, 'thunk', { v: 1 }); ev(t8.win, 'tick'); ev(t8.hv, 'tick'); ev(t8.moi, 'snap'); ev(t8.moi + .1, 'snap'); ev(t8.nam, 'slide'); ev(kr8, 'thunk'); ev(kr8 + .1, 'thunk'); mark(7, kr8 + .3);
function page8(t) {
  run(g, [{ s: 'ranh giới phụ thuộc', wt: 800 }], CX, 384, 52, { id: 'p8h1', center: true });
  run(g, [{ s: 'kernel', wt: 800, col: BLUE }, { s: ' dùng chung', wt: 800 }], CX, 450, 52, { id: 'p8h2', center: true });
  // both isolation labels sit UNDER the 'Windows' bar (fact-check: process isolation is a Windows mode); bar enters first, label with the word 'Windows'
  cap('p8l', 'process isolation', 350, 1210, 32, 700, INK, P(t, t8.win - .02, .3));
  cap('p8r', 'Hyper-V isolation', 730, 1210, 32, 700, INK, P(t, t8.hv - .05, .3));
  R('p8w', 180, 1048, 720, 100, { fill: COL.g2, label: 'Windows', lpx: 40, lwt: 700, u: P(t, t8.win - .1, .3), mode: 'wipe' });
  const pk = pulse(t, t8.kd, .9);
  kern('p8k', 180, 936, 340, 96, P(t, t8.ker - .05, .3), 'kernel', { lpx: 34, stroke: pk > 0 ? INK : null, lw: 2 + 5 * pk });
  for (const [i, x] of [[0, 180], [1, 356]]) R(`p8a${i}`, x, 808, 164, 120, { fill: COL.paper, stroke: INK, lw: 4 + 3 * pk, u: P(t, t8.cn + i * .1, .3), mode: 'rise' });
  // empty slot of the right column: faint placeholder so the pair stays symmetric from the start
  R('p8ph', 560, 800, 340, 240, { stroke: COL.g2, lw: 3, dash: [10, 8], u: 1, ghost: true, a: 1 - P(t, t8.moi - .05, .2) });
  for (const [i, x] of [[0, 560], [1, 736]]) {
    R(`p8b${i}`, x + 0, 808, 164, 120, { fill: COL.paper, stroke: INK, lw: 4, u: P(t, t8.moi + i * .1, .3), mode: 'rise', parent: `p8v${i}` });
    frame(`p8v${i}`, x, 800, 164, 240, P(t, t8.nam + i * .1, .35));
    kern(`p8q${i}`, x + 8, 936, 148, 96, P(t, kr8 + i * .1, .25), 'kernel', { lpx: 30, parent: `p8v${i}` });
  }
}

// ═════════ PAGE 9 · recap: containers share one kernel, VMs bring their own, and the two combine
const t9 = { ct: T('b9_ct'), k1: T('b9_k1'), vm: T('b9_vm'), k2: T('b9_k2'), hai: T('b9_hai'), kh: T('b9_kh') };
const cut9 = t9.hai + .05, slide9 = [t9.kh - .1, t9.kh + .35], DX9 = -190;
ev(t9.ct, 'snap'); ev(t9.ct + .1, 'snap'); ev(t9.k1 - .05, 'thunk'); ev(t9.vm, 'snap'); ev(t9.vm + .1, 'snap'); ev(t9.k2 - .05, 'thunk'); ev(t9.k2 + .05, 'thunk'); ev(cut9, 'knife'); ev(slide9[0], 'slide'); ev(t9.kh, 'snap', { v: 1 }); ev(t9.kh + .2, 'thunk', { v: 1 }); mark(8, t9.kh + .3);
function page9(t) {
  base('b9', 'máy chủ', 1, { y: 1048, h: 112 });
  const sl = E(seg(t, slide9[0], slide9[1])), dx = DX9 * sl;
  // left column: containers on one shared kernel
  R('p9k', 180, 928, 340, 104, { fill: BLUE, label: 'kernel', lcol: COL.white, lpx: 34, lwt: 700, u: P(t, t9.k1 - .1, .3), mode: 'wipe', cut: cut9 });
  for (const [i, x] of [[0, 180], [1, 356]]) R(`p9c${i}`, x, 808, 164, 112, { fill: COL.paper, stroke: INK, lw: 4, u: P(t, t9.ct + i * .1, .3), mode: 'rise', cut: cut9 + i * .04 });
  const lu = P(t, t9.ct + .1, .3);
  cap2('p9l', [[{ s: 'container:', wt: 700 }], [{ s: 'chung ', wt: 700 }, { s: 'kernel', wt: 700, col: BLUE }]], 350, 1226, lu, cut9);
  // right column: VM cards (app + own kernel); after the cut they slide to the axis and the apps become containers
  R('p9ph', 560 + dx, 792, 340, 248, { stroke: COL.g2, lw: 3, dash: [10, 8], u: 1, ghost: true, a: 1 - P(t, t9.vm - .05, .2) });   // placeholder of the right column (symmetry, no text)
  const sx0 = dx, sc = P(t, t9.kh + .1, .3);
  for (const [i, x] of [[0, 560], [1, 736]]) {
    frame(`p9v${i}`, x + sx0, 792, 164, 248, P(t, t9.vm + i * .1, .35));
    R(`p9a${i}`, x + 8 + sx0, 808, 148, 112, { fill: COL.paper, stroke: sc > 0 ? INK : null, lw: 4, u: P(t, t9.vm + .1 + i * .1, .3), mode: 'rise', parent: `p9v${i}` });
    R(`p9q${i}`, x + 8 + sx0, 928, 148, 104, { fill: BLUE, label: 'kernel', lcol: COL.white, lpx: 30, lwt: 700, u: P(t, t9.k2 - .1 + i * .1, .25), mode: 'wipe', parent: `p9v${i}` });
  }
  cap2('p9r', [[{ s: 'virtual machine:', wt: 700 }], [{ s: 'kernel', wt: 700, col: BLUE }, { s: ' riêng', wt: 700 }]], 730, 1226, P(t, t9.vm + .1, .3), cut9);
  cap('p9f', 'có thể kết hợp', CX, 1238, 44, 800, INK, P(t, t9.kh - .02, .3));
  cap('p9t', 'Giọng đọc tạo bằng TTS (AI)', CX, 330, 32, 600, COL.g3, P(t, TL.cues[TL.cues.length - 1].t0, .3));   // series AI-voice label, outro (75,32 → end)
}
// two-line caption (parts per line) centred on cx; `cutAt` knifes it away (collapse to midline)
function cap2(id, lines, cx, b, u, cutAt) {
  const cs = cutState(curT, cutAt); if (u <= 0 || cs.sy <= .002) return;
  g.save(); const cyc = b + 4; g.translate(0, cyc); g.scale(1, cs.sy); g.translate(0, -cyc);
  lines.forEach((parts, i) => run(g, parts, cx, b + i * 44, 32, { u, id: id + i, grp: id }));
  g.restore();
}

// ───────── render
const PAGES = [page1, page2, page3, page4, page5, page6, page7, page8, page9];
function drawPage(i, t) {
  const dy = (i - pan(t)) * H;
  if (dy < -H || dy > H) return;
  PG.dy = dy; PG.s = 1; PG.cy = 960; PG.id = 'p' + (i + 1);
  g.save(); g.translate(0, dy);
  hairs();
  // scale for push/pull is applied by the page itself through PG.s (set inside), so apply after the page set it: draw in two steps
  const pre = PAGE_ZOOM[i];
  if (pre) { const z = pre(t); PG.s = z.s; PG.cy = z.cy; g.translate(CX, z.cy); g.scale(z.s, z.s); g.translate(-CX, -z.cy); }
  PAGES[i](t);
  g.restore();
}
const PAGE_ZOOM = {
  4: t => ({ s: lerp(1.3, 1, E(seg(t, t5.c2 - .1, zoomEnd))), cy: 700 }),
  5: t => ({ s: 1 + .1 * E(seg(t, pushA, pushB)) - .1 * E(seg(t, pushC, pushD)), cy: 620 }),
};

// subtitles: fixed caption row (part of the layout), centred, ≤ 2 lines × 30, bottom ≤ y 1440
const CUES = TL.cues.filter(c => c.burn).map(c => ({ t0: c.t0, t1: c.t1, rows: c.text.replace(/ /g, ' ').split('\n') }));
function subs(t) {
  g.fillStyle = COL.page; g.fillRect(0, 1286, W, 260);
  g.fillStyle = COL.g2; g.fillRect(180, 1294, 720, 2);
  const c = CUES.find(c => t >= c.t0 && t < c.t1); if (!c || Q.has('nosub')) return;
  const u = seg(t, c.t0, c.t0 + .12);
  PG.dy = 0; PG.s = 1; PG.cy = 960; PG.id = 'sub';
  c.rows.forEach((r, i) => text(g, r, CX, 1352 + i * 52, 40, 600, INK, { u, id: 'sub' + i, grp: 'sub', center: true }));
}
// flag "Ví dụ giả định": fixed while the hypothetical example is on screen (pages 1–3), leaves upward at the pan to page 4
function flag(t) {
  const u = 1 - E(seg(t, TS[2] + .05, TS[2] + .3)); if (u <= 0.01) return;
  PG.dy = 0; PG.s = 1; PG.cy = 960; PG.id = 'flag';
  const s = 'Ví dụ giả định', w = textWidth(g, s, 30, 700) + 56, x = CX - w / 2;
  g.save(); g.beginPath(); g.rect(x - 6, 252, w + 12, 62 * u); g.clip();
  g.fillStyle = COL.paper; g.fillRect(x, 262, w, 46); g.strokeStyle = INK; g.lineWidth = 3; g.strokeRect(x + 1.5, 263.5, w - 3, 43);
  text(g, s, CX, 262 + 23 + capH(30) / 2, 30, 700, INK, { id: 'flagt', grp: 'flag', center: true, u: 1 });
  g.restore();
  reg('rect', 'flag', 'flag', x, 262, x + w, 308);
}

export function render(t) {
  curT = t; REG.length = 0;
  g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.fillStyle = COL.page; g.fillRect(0, 0, W, H);
  for (let i = 0; i < PAGES.length; i++) drawPage(i, t);
  g.setTransform(1, 0, 0, 1, 0, 0);
  subs(t); flag(t);
}

// hold check: every page's last key label stays at least 1.45 s before the next pan starts
const HOLD = TS.map((ts, i) => +(ts - LAST[i]).toFixed(2));
if (!Q.has('nocheck')) HOLD.forEach((h, i) => { if (i > 0 && h < 1.45) console.warn(`hold page ${i + 1}: ${h}s < 1.45`); });
window.HOLD = HOLD; window.TS = TS; window.PAN = PAN;
window.DUR = DUR; window.EV = EV.sort((a, b) => a.t - b.t);
window.render = t => render(t);
window.LAYOUT = t => { render(t); return REG.map(r => ({ ...r })); };
window.SUBS = CUES;
window.READY = true;
