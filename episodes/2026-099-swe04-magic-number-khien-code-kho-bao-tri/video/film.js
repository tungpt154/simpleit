// film.js — SWE-04: trình tự thời gian. Mọi mốc lấy từ timeline.json (K, cues) do tools/prepare.py tính từ lời đọc thật; mọi chuỗi số/code từ onscreen.json.
import { clamp, lerp, seg, ss, eio, eo, ei, hash } from '/core/lib.js';
import { G, wrap } from './ui.js';

let TL = null, K = null, ON = null;
export const BPM = 100, BEAT = 60 / BPM;
export const EV = [];
const ev = (t, type, o = {}) => EV.push({ t: +t.toFixed(3), type, ...o });
export const setTimeline = (tl, on) => { TL = tl; K = tl.K; ON = on; build(); };
export const dur = () => TL.dur;
export const subs = () => TL.cues.map(c => ({ t0: c.t0, t1: c.t1, text: c.text.replace(/ /g, ' ') }));
const sn = (a, b, t) => clamp((t - a) / Math.max(1e-6, b - a));
const inw = (t, a, b) => t >= a && t < b;
const fade = (t, a, b, f = .2) => Math.min(ss(sn(a, a + f, t)), 1 - ss(sn(b - f, b, t)));
const pulse = (t, a, b, fi = .15, fo = .2) => Math.min(ss(sn(a, a + fi, t)), 1 - ss(sn(b - fo, b, t)));
const blink = t => Math.floor(t * 2.2) % 2 === 0 ? 1 : 0;
const CMD_A = 'python3 demo.py', CMD_F = 'python3 final_runtime.py';
const P = G.P;

// ───────── mốc dùng nhiều lần
let T = {};
const times = (t0, n, dt, seed) => Array.from({ length: n }, (_, i) => t0 + i * dt + hash(i * 3.1 + seed) * dt * .35);
const count = (t, arr) => { let n = 0; while (n < arr.length && arr[n] <= t) n++; return n; };
function marks() {
  T = {
    wipe0: K.beat2 - .36, swap: K.beat2 + .02, wipe1: K.beat2 + .38,
    e1click: K.b1_sua - .06, e1val: K.b1_sua + .26, e2click: K.b1_hai + .30, e2val: K.b1_hai + .70, chipAfter: K.b1_hai + .85, sot: K.b1_sot,
    h0: K.b2_dk - .05, h1: K.b2_tb - .05, h2: K.b2_han - .05, hend: K.b2_sotran - .05, glow0: K.b2_magic, glow1: K.b2_phaitim + .5,
    run1: K.b2_phaitim - .18, run2: K.b2_phaitim + .3, down: K.beat2_end + .02,
    // nhịp 3
    cmdA: times(K.beat3 + .5, CMD_A.length, .05, 1), enterA: K.b3_19 - .02, outA: K.b3_19 + .12,
    hiCan: K.b3_phep - .05, hiTb: K.b3_30 - .5, hiHan: K.b3_han - .05, red: K.b3_daqua, freeze: K.b3_mot - .35, freeze1: K.beat3_end - .05,
    // nhịp 4
    constT: times(K.b4_dat + .05, 23, .042, 2), cmdB: times(K.b4_chay - .5, CMD_A.length, .028, 3), enterB: K.b4_chay - .03, outB: K.b4_chay + .08, okB: K.b4_het + .02,
    rep: [K.b4_ten + .42, K.b4_ten + .78, K.b4_30 + .15], arr: [K.b4_ba - .18, K.b4_ba + .02, K.b4_ba + .22], whip: K.b4_doc + .45,
    // nhịp 5
    p5: [K.beat5 + .06, K.b5_hoa0 + .02, K.b5_final + .0, K.b5_chay - .02],
    l2T: times(K.b5_final + 1.0, 23, .045, 4), cmdF: times(K.b5_chay - .45, CMD_F.length, .04, 5), enterF: K.b5_chay + .55, outF: K.b5_chay + .67,
    // nhịp 6
    // nhịp 7
    sel7: K.b7_go - .22, val7: K.b7_go + .12, cmd7: times(K.b7_go + .5, CMD_A.length, .045, 6), enter7: K.b7_van - .02, out7: K.b7_van + .12,
    // nhịp 8
    r1: K.beat8 + .3, n1: K.b8_bo, n2: K.b8_quyuoc - .05, r2: K.b8_bat - .2, wav: K.b8_bat + .15, r3: K.b8_khongbat + .15,
    // nhịp 9 + outro
    sleep: K.b9_sua + .78, dim0: K.b9_sua + .7, outro: K.beat10 + .1,
  };
  T.fx = T.freeze;     // thời điểm vào đóng băng
}
// ───────── camera (không bao giờ lộ ra ngoài màn hình: zoom ≥ 1; đỉnh cửa sổ ≥ y 340 trên màn hình để không đè pill)
const CAM0 = [540, 960, 1], ZMAX = 1.03;
const EASE = { eio, ss, eo, whip: x => { x = clamp(x); return x < .5 ? 16 * x ** 5 : 1 - (-2 * x + 2) ** 5 / 2; } };
let MOVES = [];
const cam = (t0, d, to, e = 'eio') => MOVES.push({ t0, d, to, e });
function camMoves() {
  MOVES = [];
  cam(.05, 5.6, [540, 960, 1.03], 'ss');                                         // N1: trôi chậm, thấy trọn cửa sổ
  cam(K.b2_dk - .4, 1.0, [540, 900, 1.07]);                                      // N2: đẩy nhẹ, ba dòng
  cam(T.run1 - .15, .9, [540, 880, 1.09]);                                       // theo Nhãn chạy dọc ba dòng
  cam(K.beat2_end - .2, .7, [540, 960, 1.0]);
  cam(K.beat3 + .5, 1.1, [540, 860, 1.07], 'ss');                                // N3: đẩy tới terminal
  cam(T.freeze - .2, .9, [540, 882, 1.2]);                                       // đóng băng: đẩy vào hai dòng đỏ
  cam(K.beat3_end - .15, .8, [540, 900, 1.0]);                                   // thả ra
  cam(K.beat4 + .35, 1.2, [540, 790, 1.05], 'ss');                               // N4: editor
  cam(T.whip, .55, [540, 968, 1.1], 'whip');                                     // whip xuống terminal ở "chạy lại"
  cam(K.beat4_end - .1, .9, [540, 900, 1.0]);                                    // N5
  cam(K.beat5 + .6, 8.0, [540, 880, 1.035], 'ss');
  cam(K.beat6 - .1, .9, [540, 780, 1.1]);                                        // N6: đẩy tới hai dòng
  cam(K.beat7 - .15, .9, [540, 860, 1.03]);                                      // N7: trôi trong im lặng
  cam(K.beat8 - .1, .9, [540, 905, 1.06]);                                       // N8: ba hàng
  cam(T.r2 - .2, .9, [540, 905, 1.13]);                                          // đẩy tới hàng bị cờ
  cam(K.beat9 - .15, 1.1, [540, 960, 1.0]);                                      // N9: lùi cả cửa sổ
  cam(K.beat9_end, 4.0, [540, 960, 1.03], 'ss');
}
export function camAt(t) {
  let v = [CAM0[0], CAM0[1], Math.log(CAM0[2])];
  for (const m of MOVES) { if (t <= m.t0) break; const p = EASE[m.e](sn(m.t0, m.t0 + m.d, t));
    v = [lerp(v[0], m.to[0], p), lerp(v[1], m.to[1], p), lerp(v[2], Math.log(m.to[2]), p)]; }
  v[0] += Math.sin(t * .7) * 1.1; v[1] += Math.sin(t * .53 + 1) * .9;
  const z = Math.min(Math.exp(v[2]), ZMAX);                          // QA v1: zoom ≤ 1,03 để cửa sổ không bị phụ đề đè
  // đỉnh cửa sổ (world y=420) ≥ 394 trên màn hình (dưới chip y 338–382 + 12 px), đáy cửa sổ (world y=1290) ≤ 1290 trên màn hình (trên phụ đề y 1310+)
  const lo = 1290 - 330 / z, hi = 420 + 566 / z;
  const cy = clamp(v[1], Math.min(lo, hi), Math.max(lo, hi));
  return [clamp(v[0], 540 / z, 1080 - 540 / z), cy, z];
}

// ───────── chiều cao vùng soạn code
function ehAt(t) {
  let e = 560;
  e = lerp(e, 0, ss(sn(K.beat2_end + .12, K.beat3 + .5, t)));
  e = lerp(e, 438, ss(sn(K.beat3_end + .0, K.beat4 + .38, t)));
  e = lerp(e, 300, ss(sn(K.beat5 + .6, K.beat5 + 1.0, t)));   // QA v1: giữ kết quả 'hết mâu thuẫn' đứng yên >= 1,2 s
  e = lerp(e, 640, ss(sn(K.beat8 - .3, K.beat8 + .3, t)));
  return e;
}

// ───────── dữ liệu dòng (từ onscreen.json)
function lines() {
  return { before: ON.before, a: ON.after, b2: ON.b.map(l => wrap(l, 36)), fin: ON.fin_code,
    ruff: ON.ruff };
}
// ───────── các cảnh vùng soạn code
function b3State(t) {
  const val = ['14', '14', '14'], st = ['', '', ''], band = [[0, '#FFC107'], [0, '#FFC107'], [0, '#FFC107']], lab = [0, 0, 0];
  let chip, sot = 0;
  if (t < T.swap) {
    chip = t < T.chipAfter ? { text: 'Trước khi sửa', kind: 'before' } : { text: 'Sau khi sửa: 2 trong 3 chỗ', kind: 'after' };
    if (t >= T.e1click) st[0] = 'sel'; if (t >= T.e1val) { val[0] = '30'; st[0] = t < T.e1val + .55 ? 'ok' : ''; }
    if (t >= T.e2click) st[1] = 'sel'; if (t >= T.e2val) { val[1] = '30'; st[1] = t < T.e2val + .55 ? 'ok' : ''; }
    if (t >= T.sot) { const k = ss(sn(T.sot, T.sot + .25, t)); st[2] = 'err'; band[2] = [.22 * k, '#D1242F']; sot = k; }
  } else {
    chip = { text: 'Trước khi sửa: 14 ở 3 chỗ', kind: 'before' };
    const hl = (i, a, b) => { const k = pulse(t, a, b, .12, .25); band[i] = [.24 * k, '#FFC107']; if (t >= a) lab[i] = 1; };
    hl(0, T.h0, T.h1 - .02); hl(1, T.h1, T.h2 - .02); hl(2, T.h2, T.hend);
    if (t >= T.h0) lab[0] = 1; if (t >= T.h1) lab[1] = 1; if (t >= T.h2) lab[2] = 1;
    if (inw(t, T.glow0, T.glow1 + .2)) { const k = Math.floor((t - T.glow0) * 3) % 2; for (let i = 0; i < 3; i++) st[i] = 'glow'; void k; }
  }
  return { op: 1 - 0, val, st, band, lab, chip: { ...chip, op: 1 }, sot };
}
function rnState(t) {
  const n = count(t, T.constT), text = 'RETURN_WINDOW_DAYS = 30'.slice(0, n);
  const done = n >= 23;
  const caret = n > 0 && n < 23 ? { col: n, on: 1 } : (done && t < T.constT[22] + 1.4 ? { col: 23, on: blink(t) } : null);
  const slots = [0, 1, 2].map(i => ({ rep: ss(sn(T.rep[i] - .05, T.rep[i] + .05, t)) > .5 ? 1 : 0, glow: pulse(t, T.rep[i], T.rep[i] + 1.1, .08, .7) * (t >= T.rep[i] ? 1 : 0) }));
  return { op: 1, constText: text.length ? text : ' ', caret, constBand: done ? pulse(t, T.constT[22], T.constT[22] + 1.0, .1, .6) : 0, slots,
    arr: [0, 1, 2].map(i => sn(T.arr[i], T.arr[i] + .38, t)) };
}
function frState(t) {
  const n = count(t, T.l2T), L2 = ON.fin_code[1], l2 = n > 0 ? 1 : 0;
  return { op: 1, hl1: pulse(t, K.b5_final, K.b5_final + 1.6, .1, .3), finalGlow: pulse(t, K.b5_final - .02, K.b5_final + 1.6, .1, .3), l2, l2n: n,
    caret: n > 0 && n < 23 || (n >= 23 && t < T.l2T[22] + 1.2) ? { col: n, on: 1 } : null };
}
function opState(t) {
  return { op: 1, b1: pulse(t, K.b6_lydo - .1, K.b6_return + .5, .2, .4) * 1, b2: pulse(t, K.b6_14 - .5, K.beat6_end, .2, .3),
    l1: ss(sn(K.b6_lydo + .05, K.b6_lydo + .3, t)), l2: ss(sn(K.b6_noi - .02, K.b6_noi + .2, t)), q: t > K.b6_14 - .2 ? 1 : 0,
    r2op: ss(sn(K.b6_tot - .08, K.b6_tot + .15, t)), x2: ss(sn(K.b6_tot + .2, K.b6_tot + .4, t)), mh: ss(sn(K.b6_tot + .2, K.b6_tot + .4, t)) };
}
function tyState(t) {
  const sel = t >= T.sel7 && t < T.val7, typed = t >= T.val7;
  const text = typed ? 'RETURN_WINDOW_DAYS = 3' : 'RETURN_WINDOW_DAYS = 30';
  return { op: 1, text, sel, band: pulse(t, T.sel7 - .3, T.out7 + 1.4, .2, .4), caret: typed && t < T.val7 + 1.2 ? { col: 22, on: 1 } : null };
}
function rfState(t) {
  const mk = (a, b, chipAt) => ({ op: ss(sn(a, a + .25, t)), band: pulse(t, a, b, .2, .3), chip: ss(sn(chipAt, chipAt + .22, t)) });
  return { op: 1, r1: mk(T.r1, T.r2 - .2, T.n1 + .2), g1: pulse(t, K.b8_0 - .12, K.b8_am1 + .5, .12, .3), n1: ss(sn(T.n1, T.n1 + .25, t)), n2: ss(sn(T.n2, T.n2 + .25, t)),
    r2: mk(T.r2, T.r3 - .1, T.wav + .5), wav: t >= T.wav ? 1 : 0, tag: ss(sn(T.wav, T.wav + .25, t)), r3: mk(T.r3, K.beat8_end, T.r3 + .55) };
}
function cdState(t) { return { op: 1 }; }
function editorState(t) {
  const sc = (k, a, b, f, fn) => { const op = fade(t, a, b, f); return op > .004 ? { ...fn(t), op } : { op: 0 }; };
  return {
    b3: sc('b3', -1, K.beat2_end + .1, .22, b3State),
    rn: sc('rn', K.beat4 + .5, K.beat4_end + .1, .22, rnState),
    fr: sc('fr', K.beat4_end + .15, K.beat6 - .1, .22, frState),
    op: sc('op', K.beat6 - .08, K.beat7 - .04, .22, opState),
    ty: sc('ty', K.beat7 - .02, K.beat8 - .3, .22, tyState),
    rf: sc('rf', K.beat8 - .05, K.beat8_end + .12, .22, rfState),
    cd: sc('cd', K.beat8_end + .15, 1e9, .25, cdState),
  };
}
// ───────── terminal
const wA = () => [{ k: 'hdr', s: ON.out_a[0] }, { k: 'can', s: ON.out_a[1] }, ...wrap(ON.out_a[2], 40).map(s => ({ k: 'tb', s })), { k: 'han', s: ON.out_a[3] }, ...wrap(ON.out_a[4], 40).map((s, i) => ({ k: i ? 'mt2' : 'mt', s }))];
const wB = () => [{ k: 'hdr', s: ON.out_b[0] }, { k: 'can', s: ON.out_b[1] }, ...wrap(ON.out_b[2], 40).map(s => ({ k: 'tb', s })), { k: 'han', s: ON.out_b[3] }, ...wrap(ON.out_b[4], 40).map((s, i) => ({ k: i ? 'mt2' : 'mt', s }))];
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const prompt = (typed, op, caretOn, id) => ({ html: `<span style="color:#8C93A8">$</span> ${esc(typed)}`, op, id, caret: caretOn ? { col: 2 + typed.length, on: 1 } : null });
function termState(t) {
  const ty = P + ehAt(t); const lines = [];
  const per = (a, b, f = .14) => fade(t, a, b, f);
  let n = 0; const push = L => lines.push({ id: 'tl' + (n++), ...L });
  // A: nhịp 1–2 và N3 đầu (chưa chạy)
  const pa = per(-1, K.beat3 - .08);
  if (pa > .01) push(prompt('', pa, true));
  // B: nhịp 3
  const pb = per(K.beat3 - .08, K.beat3_end + .12);
  if (pb > .01) {
    const o = pb * ss(sn(K.beat3 + .35, K.beat3 + .65, t));
    push({ html: ON.strip, op: o, inter: 1, h: 54, col: '#C9CFE0', hi: 0, id: 'tl_ctx' });
    const nc = count(t, T.cmdA), done = t >= T.enterA;
    push({ ...prompt(CMD_A.slice(0, nc), o, !done, 'tl_tcmdA') });
    if (t >= T.outA) {
      const ok = ss(sn(T.outA, T.outA + .18, t));
      wA().forEach((L, i) => {
        const hi = { can: pulse(t, T.hiCan, T.hiTb - .1, .12, .25), tb: pulse(t, T.hiTb, T.hiHan - .1, .12, .25), han: pulse(t, T.hiHan, T.red, .12, .1) }[L.k] || 0;
        const red = (L.k === 'han' || L.k === 'mt' || L.k === 'mt2') ? ss(sn(L.k === 'han' ? T.red : T.freeze - .15, (L.k === 'han' ? T.red : T.freeze - .15) + .3, t)) : 0;
        const first = L.k === 'tb' && wA().findIndex(x => x.k === 'tb') !== i;
        push({ html: esc(L.s), op: ok * pb, hi: first ? 0 : hi, band: red, a: L.k === 'han' ? 'tred' : L.k === 'mt2' ? 'tred2' : undefined, col: L.k === 'hdr' ? '#8C93A8' : undefined,
          mark: (L.k === 'han' || L.k === 'mt') && red > .5 ? { ch: '✗', op: red } : null });
      });
    }
  }
  // C: nhịp 4
  const pc = per(K.beat3_end + .12, K.beat5 + .5);
  if (pc > .01) {
    const nc = count(t, T.cmdB), done = t >= T.enterB;
    push({ ...prompt(CMD_A.slice(0, nc), pc, !done, 'tl_tcmdB') });
    if (t >= T.outB) {
      const ok = ss(sn(T.outB, T.outB + .15, t)), good = ss(sn(T.okB, T.okB + .25, t));
      wB().forEach(L => push({ html: esc(L.s), op: ok * pc, col: L.k === 'hdr' ? '#8C93A8' : undefined, ok: L.k === 'mt' ? good : 0, mark: L.k === 'mt' && good > .1 ? { ch: '✓', op: good } : null }));
    }
  }
  // D: nhịp 5
  const pd = per(K.beat5 + .5, K.beat6 - .1);
  if (pd > .01) {
    const nc = count(t, T.cmdF), done = t >= T.enterF;
    push({ ...prompt(CMD_F.slice(0, nc), pd, !done, 'tl_tcmdF') });
    if (t >= T.outF) {
      const out = [ON.fin_out[0], ON.fin_out[1], ON.fin_out[2], ...wrap(ON.fin_out[3], 40)];
      out.forEach((s, i) => { const ti = T.outF + i * .12; const o = ss(sn(ti, ti + .12, t)); push({ html: esc(s), op: o * pd, ok: i === 2 ? pulse(t, ti, ti + 1.1, .1, .5) : 0 }); });
    }
  }
  // E: nhịp 6
  const pe = per(K.beat6 - .1, K.beat7 - .04);
  if (pe > .01) push(prompt('', pe, true));
  // F: nhịp 7
  const pf = per(K.beat7 - .04, K.beat8 - .3);
  if (pf > .01) {
    const nc = count(t, T.cmd7), done = t >= T.enter7;
    push({ ...prompt(CMD_A.slice(0, nc), pf, !done, 'tl_tcmd7') });
    if (t >= T.out7) {
      const o = ss(sn(T.out7, T.out7 + .2, t)) * pf;
      push({ html: '⋮', op: o, col: '#8C93A8' });
      wrap(ON.note, 40).forEach(s => push({ html: esc(s), op: o }));
    }
  }
  return { ty, lines };
}

// ───────── Nhãn (mascot)
class Actor {
  constructor() { this.segs = []; this.jumps = []; this.cache = new Map(); }
  add(s) { this.segs.push(s); return this; }
  stand(t0, t1, at, o = {}) { return this.add({ k: 'stand', t0, t1, at, ...o }); }
  jump(t0, t1, from, to, h = 120, o = {}) { this.jumps.push({ t0, t1, big: o.big }); ev(t0 - .02, 'jump'); ev(t1, 'land', { v: o.big ? 1 : .6 }); return this.add({ k: 'jump', t0, t1, from, to, h, ...o }); }
  seg(t) { let s = null; for (const x of this.segs) { if (x.t0 <= t && t < x.t1) return x; if (x.t0 <= t) s = x; } return s; }
  eval(t, A) {
    const s = this.seg(t); if (!s) return null;
    const At = a => { const p = A(a.key, a.fx == null ? .5 : a.fx, 0); const ck = a.key + '|' + (a.fx == null ? .5 : a.fx);
      if (p) { const r = { x: p.x + (a.dx || 0), y: p.y }; this.cache.set(ck, r); return r; } return this.cache.get(ck) || null; };
    let pos, legs = s.legs || 'stand', sq = 0, flip = !!s.flip, arms = s.arms || 'down', mouth = s.mouth || 'n', eyes = 'n';
    if (s.k === 'stand') { pos = At(s.at); if (!pos) return null; }
    else {
      const b = At(s.to), a = At(s.from) || b; if (!b) return null; const p = sn(s.t0, s.t1, t);
      pos = { x: lerp(a.x, b.x, p), y: lerp(a.y, b.y, p) - 4 * s.h * p * (1 - p) };
      legs = 'tuck'; arms = 'up'; sq = -.2 * Math.sin(Math.PI * p); flip = b.x < a.x - 3 ? true : b.x > a.x + 3 ? false : flip; mouth = 'open';
    }
    for (const j of this.jumps) {
      if (t >= j.t0 - .14 && t < j.t0) sq = Math.max(sq, .3 * ss(sn(j.t0 - .14, j.t0, t)));
      if (t >= j.t1 && t < j.t1 + .26) { const k = sn(j.t1, j.t1 + .26, t); sq = .34 * (1 - k) * Math.cos(k * 7); }
    }
    if (s.k === 'stand' && !s.still) { const bp = ((t % BEAT) + BEAT) % BEAT; if (bp < .13) sq += .05 * Math.sin(bp / .13 * Math.PI); }
    if (s.look) eyes = s.look(t, A, pos) || 'n';
    if (s.eyes) { const e = typeof s.eyes === 'function' ? s.eyes(t) : s.eyes; if (e) eyes = e; }
    if (s.k === 'stand' && t > .6 && !s.noblink && eyes !== 'shut' && eyes !== 'happy') { const i = Math.floor(t * .65 + s.t0), ph = (t * .65 + s.t0) % 1; if (ph < .09 && hash(i * 5.3) > .4) eyes = 'blink'; }
    if (s.k === 'stand' && s.tap) legs = Math.floor(t * 3.2) % 2 ? 'tap' : 'stand';
    if (s.legsFn) legs = s.legsFn(t);
    if (s.mouthFn) mouth = s.mouthFn(t);
    if (s.armsFn) arms = s.armsFn(t);
    return { x: Math.round(pos.x / 5) * 5, y: Math.round(pos.y / 5) * 5, sq: Math.round(sq * 40) / 40, flip, legs, arms, mouth, eyes, tip: s.tip === undefined ? 1 : s.tip, op: 1 };
  }
}
let ACT = null;
const MX = .731;   // (x≈704 trên dải 192–892)     // x ≈ 700 trên dải dòng (x 194–886): Nhãn đứng ở nửa phải, phía trên dòng, chỗ chưa có chữ
function actor() {
  const a = new Actor();
  const lk = (key, fx = .5) => (t, A, pos) => { const p = A(key, fx, .5); if (!p) return 'n'; const dx = p.x - pos.x, dy = p.y - (pos.y - 40);
    const h = dx > 50 ? 'r' : dx < -50 ? 'l' : '', v = dy > 50 ? 'd' : dy < -50 ? 'u' : ''; return v && h ? v + h : v || h || 'n'; };
  const on = (key, fx = MX) => ({ key, fx });
  // nhịp 1: đứng trên dòng 3 (dòng sẽ bị sót), nhìn lên rồi nhìn xuống khi "sót"
  a.stand(0, T.swap, on('l2'), { eyes: t => t < K.b1_sua ? 'n' : t < K.b1_sot ? 'u' : t < K.b1_sot + .3 ? 'wide' : 'd', mouthFn: t => t > K.b1_sot ? 'open' : 'n', look: null });
  // nhịp 2 (QA v1): Nhãn ở yên làn trên mép dòng 1 — không bao giờ đi ngang dòng có chữ. Dịch chỗ xảy ra khi pixel wipe phủ kín màn hình; hop tại chỗ + mắt nhìn theo dòng đang sáng.
  const lk3 = t => t < K.b2_tb - .05 ? 'd' : t < K.b2_han - .05 ? 'd' : 'd';
  a.stand(T.swap, K.b2_dk - .3, on('l0'), { eyes: 'n' });
  a.jump(K.b2_dk - .3, K.b2_dk + .12, on('l0'), on('l0'), 9, { big: true });
  a.stand(K.b2_dk + .12, K.b2_tb - .3, on('l0'), { eyes: 'd' });
  a.jump(K.b2_tb - .3, K.b2_tb + .12, on('l0'), on('l0'), 9);
  a.stand(K.b2_tb + .12, K.b2_han - .3, on('l0'), { eyes: 'dl' });
  a.jump(K.b2_han - .3, K.b2_han + .12, on('l0'), on('l0'), 9);
  a.stand(K.b2_han + .12, T.run1, on('l0'), { eyes: t => t > K.b2_magic ? 'wide' : 'dl' });
  a.jump(T.run1, T.run1 + .38, on('l0'), on('l0'), 9);
  a.jump(T.run1 + .4, T.run1 + .78, on('l0'), on('l0'), 9);
  a.stand(T.run1 + .78, K.beat2_end + .14, on('l0'), { eyes: 'n', mouth: 'smile' });
  // nhịp 3: sang mép trên thanh terminal, nhìn xuống hai dòng đỏ
  a.jump(K.beat2_end + .14, K.beat3 + .6, on('l0'), { key: 'tstrip', fx: .85 }, 150, { big: true });
  a.stand(K.beat3 + .6, K.beat4 + .1, { key: 'tstrip', fx: .85 }, { eyes: t => t < T.red ? 'd' : t < T.freeze ? 'wide' : 'dl', mouthFn: t => t > T.red ? 'open' : 'n' });
  // nhịp 4: lên mép dòng hằng, nhìn xuống rồi xuống terminal; ✓ thì mừng
  a.jump(K.beat4 + .1, K.beat4 + .6, { key: 'tstrip', fx: .85 }, on('cst', .79), 120, { big: true });   // QA v1: nhảy lên trước khi các dòng của nhịp 4 hiện
  a.stand(K.beat4 + .6, T.okB - .05, on('cst', .79), { eyes: t => t < T.rep[0] ? 'd' : t < T.whip ? 'dl' : 'd', mouth: 'n' });
  a.stand(T.okB - .05, K.beat4_end + .2, on('cst', .79), { eyes: 'happy', mouth: 'smile', armsFn: () => 'up' });
  // nhịp 5: mép dòng 1 rồi dòng 2
  a.jump(K.beat4_end + .22, K.beat5 + .35, on('cst', .79), on('f1', .85), 90);
  a.stand(K.beat5 + .35, T.l2T[0] - .2, on('f1', .85), { eyes: t => t > K.b5_final ? 'dl' : 'n' });
  a.jump(T.l2T[0] - .2, T.l2T[0] + .3, on('f1', .85), on('f2', .85), 90);
  a.stand(T.l2T[0] + .3, T.outF + .3, on('f2', .85), { eyes: 'd' });
  a.stand(T.outF + .3, K.beat6 - .02, on('f2', .85), { eyes: 'happy', mouth: 'smile' });
  // nhịp 6 (QA v1): nhảy thẳng tới làn trên dòng FOURTEEN, không đi ngang dòng 1 khi nhãn '✓ nói lý do' đã hiện
  a.jump(K.beat6 - .02, K.beat6 + .45, on('f2', .85), on('o2', .85), 100);
  a.stand(K.beat6 + .45, K.beat7 - .02, on('o2', .85), { eyes: t => t < K.b6_tot ? 'u' : 'dl', mouthFn: t => t > K.b6_14 ? 'flat' : 'n' });
  // nhịp 7: gõ nhầm — Nhãn nhìn dòng, rồi nhìn terminal; không có gì báo lỗi
  a.jump(K.beat7 + .02, K.beat7 + .5, on('o2', .85), on('ty1', .85), 100);
  a.stand(K.beat7 - .02, K.beat7 + .02, on('o2', .85), {});
  a.stand(K.beat7 + .5, T.val7 - .1, on('ty1', .85), { eyes: 'd' });
  a.stand(T.val7 - .1, T.out7 + .8, on('ty1', .85), { eyes: t => t < T.out7 ? 'wide' : 'd', mouthFn: t => t > T.val7 ? 'open' : 'n' });
  a.stand(T.out7 + .8, K.beat8 - .05, on('ty1', .85), { eyes: 'u', mouth: 'flat' });
  // nhịp 8: lên mép hàng 1, sang hàng bị cờ
  // QA v1: Nhãn xuống làn của hàng bị cờ ngay khi chưa có chữ nào ở đó, rồi đứng yên (không đi ngang hàng có chữ)
  a.jump(K.beat8 - .05, K.beat8 + .4, on('ty1', .85), on('r2', .85), 100, { big: true });
  a.stand(K.beat8 + .4, T.r2 - .05, on('r2', .85), { eyes: t => t < T.r1 ? 'n' : t < T.r2 ? 'u' : 'd' });
  a.stand(T.r2 - .05, T.r3 + .1, on('r2', .85), { eyes: 'd', mouth: 'smile', armsFn: t => t > T.r2 + .1 ? 'up' : 'down' });
  a.stand(T.r3 + .1, K.beat8_end + .2, on('r2', .85), { eyes: 'dr', mouth: 'flat' });
  // nhịp 9: ngồi trên dòng hằng ở thẻ chốt rồi ngủ
  a.jump(K.beat8_end + .22, K.beat9 + .35, on('r2', .85), on('cd', .82), 130, { big: true });
  a.stand(K.beat9 + .35, T.sleep, on('cd', .82), { eyes: t => t < K.b9_dat ? 'd' : t < K.b9_khi ? 'happy' : 'n', mouthFn: t => t > K.b9_dat && t < K.b9_khi ? 'smile' : 'n' });
  a.stand(T.sleep, 1e9, on('cd', .82), { eyes: 'shut', legsFn: () => 'sit', mouth: 'n', tip: 0, noblink: true });
  return a;
}

// ───────── con trỏ (người dùng): không có bàn tay
function cursorAt(t, A) {
  const n0 = A('n0', .5, .5), n1 = A('n1', .5, .5), n7 = A('tynum', .5, .5);
  const park = { x: 840, y: 590 };
  const mv = (a, b, t0, t1, k) => { const p = eio(sn(t0, t1, k)); return { x: lerp(a.x, b.x, p), y: lerp(a.y, b.y, p) - Math.sin(p * Math.PI) * 18 }; };
  let x, y, op = 1, ring = 0, sc = 1;
  if (inw(t, T.e1click - .75, T.e2val + 1.1) && n0 && n1) {
    const a1 = T.e1click - .75, a2 = T.e1val + .05, a3 = T.e2click - .05;
    if (t < T.e1click) ({ x, y } = mv(park, n0, a1, T.e1click, t)); else if (t < a2) ({ x, y } = n0);
    else if (t < T.e2click) ({ x, y } = mv(n0, n1, a2, a3, t)); else if (t < T.e2val + .1) ({ x, y } = n1);
    else ({ x, y } = mv(n1, { x: 780, y: 640 }, T.e2val + .1, T.e2val + .9, t));
    op = ss(sn(a1, a1 + .15, t)) * (1 - ss(sn(T.e2val + .6, T.e2val + 1.1, t)));
    for (const c of [T.e1click, T.e2click]) if (inw(t, c, c + .25)) { ring = sn(c, c + .25, t); sc = 1 - .12 * Math.sin(ring * Math.PI); }
    return { x: x + 6, y: y + 8, ring, sc, op };
  }
  if (inw(t, T.sel7 - .8, T.val7 + .7) && n7) {
    const a1 = T.sel7 - .8;
    if (t < T.sel7) ({ x, y } = mv(park, n7, a1, T.sel7, t)); else ({ x, y } = n7);
    op = ss(sn(a1, a1 + .15, t)) * (1 - ss(sn(T.val7 + .3, T.val7 + .7, t)));
    if (inw(t, T.sel7, T.sel7 + .25)) { ring = sn(T.sel7, T.sel7 + .25, t); sc = 1 - .12 * Math.sin(ring * Math.PI); }
    return { x: x + 6, y: y + 8, ring, sc, op };
  }
  return null;
}

// ───────── sự kiện âm thanh (độc lập với render)
function build() {
  EV.length = 0; marks(); camMoves(); ACT = actor();
  // nhịp 1: click, gõ số, pop chip, nốt "sót"
  ev(T.e1click, 'click'); ev(T.e1val - .12, 'key', { v: .8 }); ev(T.e1val, 'key', { v: .9 }); ev(T.e2click, 'click'); ev(T.e2val - .12, 'key', { v: .8 }); ev(T.e2val, 'key', { v: .9 });
  ev(T.chipAfter, 'pop'); ev(T.sot, 'warn');
  // nhịp 2: tua lại + sáng từng dòng
  ev(T.wipe0 + .02, 'rewind'); ev(T.h0, 'pop'); ev(T.h1, 'pop'); ev(T.h2, 'pop'); [T.h0, T.h1, T.h2].forEach((t, i) => ev(t + .02, 'chip', { n: i })); ev(T.glow0, 'magic'); ev(T.glow0 + .05, 'pop');
  // nhịp 3: gõ lệnh, enter, output, đỏ, đóng băng
  T.cmdA.forEach((t, i) => ev(t, 'key', { v: .5 + hash(i * 1.7) * .4 })); ev(T.enterA, 'enter'); ev(T.outA, 'out');
  ev(T.hiCan, 'tick', { v: .5 }); ev(T.hiTb, 'tick', { v: .5 }); ev(T.hiHan, 'tick', { v: .5 }); ev(T.red, 'bad'); ev(T.freeze - .1, 'freeze');
  // nhịp 4: gõ tên, thay số, mũi tên, whip, chạy lại, ✓
  T.constT.forEach((t, i) => ev(t, 'key', { v: .5 + hash(i * 2.1) * .4 })); T.rep.forEach((t, i) => ev(t, 'swap', { i })); T.arr.forEach((t, i) => ev(t, 'arrow', { i }));
  ev(T.whip - .05, 'whoosh'); T.cmdB.forEach((t, i) => ev(t, 'key', { v: .5 + hash(i * 1.3) * .4 })); ev(T.enterB, 'enter'); ev(T.outB, 'out'); ev(T.okB, 'good');
  // nhịp 5
  T.p5.forEach(t => ev(t, 'pop')); T.l2T.forEach((t, i) => ev(t, 'key', { v: .5 + hash(i * 1.9) * .4 })); T.cmdF.forEach((t, i) => ev(t, 'key', { v: .5 + hash(i * 1.1) * .4 }));
  ev(T.enterF, 'enter'); ev(T.outF, 'out'); ev(T.outF + .24, 'chime');
  // nhịp 6
  ev(K.beat6 + .02, 'pop'); ev(K.b6_lydo + .05, 'ok'); ev(K.b6_tot, 'pop'); ev(K.b6_14 - .2, 'qmark'); ev(K.b6_noi, 'hmm');
  // nhịp 7 (gần im lặng: chỉ gõ phím)
  ev(T.sel7, 'click'); ev(T.val7, 'key', { v: .8 }); T.cmd7.forEach((t, i) => ev(t, 'key', { v: .45 + hash(i * 1.4) * .35 })); ev(T.enter7, 'enter'); ev(T.out7, 'out');
  // nhịp 8
  ev(K.beat8 + .02, 'pop'); ev(T.r1, 'pop'); ev(T.n1, 'tick', { v: .6 }); ev(T.n2, 'tick', { v: .6 }); ev(T.r2, 'pop'); ev(T.wav, 'ting'); ev(T.r3, 'pop'); ev(T.r3 + .5, 'thud');
  // nhịp 9, outro
  ev(K.beat9 + .02, 'pop'); ev(K.b9_dat, 'tick', { v: .5 }); ev(K.b9_khi, 'tick', { v: .5 }); ev(T.sleep, 'sleep'); ev(T.outro, 'outro');
  EV.sort((a, b) => a.t - b.t);
}

// ───────── khung hình
const PILLS = () => [
  [0, K.b2_magic, 'Đổi trả 14 → 30 ngày'],
  [K.b2_magic, K.b3_mot - .4, 'magic number'],
  [K.b3_mot - .4, K.beat4 + .55, 'Một hệ thống, hai câu trả lời'],
  [K.beat4 + .55, K.beat5 + .02, 'Đặt tên một lần'],
  [K.beat5 + .02, K.b5_hoa0 - .02, 'Python: không có <span class="mk">const</span>'],
  [K.b5_hoa0 - .02, K.b5_final - .02, 'HOA = quy ước (PEP 8)'],
  [K.b5_final - .02, K.b5_chay - .02, '<span class="mk">Final</span>: chỉ type checker'],
  [K.b5_chay - .02, K.beat6 - .02, 'chạy thử (Python 3.9.6): 14 → 30, không lỗi'],
  [K.beat6 - .02, K.beat7 + .02, 'Theo mình: tên nói lý do nghiệp vụ'],
  [K.beat7 + .02, K.b7_ten - .1, 'Gõ nhầm → vẫn chạy'],
  [K.b7_ten - .1, K.beat8 + .02, 'ý nghĩa + một nơi sửa'],
  [K.beat8 + .02, K.beat9 + .02, 'Không đặt tên mọi số'],
  [K.beat9 + .02, K.b9_khi - .1, 'Phải đoán nghĩa → đặt tên'],
  [K.b9_khi - .1, K.beat10 - .05, 'Đổi giá trị → sửa một chỗ'],
];
const CHIPS = () => [
  [K.b2_magic + .1, K.beat3 - .05, 'số trần, không nói nghĩa', 'rule'],
  [K.beat6 + .1, K.beat7 + .02, 'Quan điểm', 'quote'],
  [K.beat8 + .2, K.beat9 + .02, 'khi bật rule <span class="mk">PLR2004</span>', 'rule'],
];
export function frame(t) {
  const L = lines();
  const S = { title: 'Ví dụ giả định', tabActive: t > K.beat5 - .1 && t < K.beat6 - .05 ? 1 : 0, tab2: ss(sn(K.beat4_end + .1, K.beat4_end + .35, t)) * (1 - ss(sn(K.beat6 - .08, K.beat6 + .12, t))),
    ed: editorState(t), term: termState(t), blur: { ed: 0, term: 0 }, dim: 0, lines: L, rule: ON.ruff_rule, outro: null };
  // rack focus: khi nhìn terminal ở nhịp 4 làm mờ nhẹ vùng code (không phải chữ đang đọc)
  S.blur.ed = 2.6 * Math.min(ss(sn(T.whip + .15, T.whip + .5, t)), 1 - ss(sn(K.beat5 + .15, K.beat5 + .5, t)));
  S.dim = ss(sn(T.dim0, T.dim0 + 1.5, t)) * .75; S.hideTerm = S.dim > .25;
  const o = ss(sn(T.outro, T.outro + .35, t));
  if (o > 0) S.outro = { op: o };
  return { S, cam: camAt(t), actor: ACT, hud: hud(t) };
}
function hud(t) {
  const H = { cap: null, spot: null, pill: null, chip: null, wipe: 0 };
  { const P_ = PILLS(); P_.forEach(([a, b, text], i) => { if (t < a || t >= b) return; const last = i === P_.length - 1, first = i === 0;
      const op = (first ? 1 : .4 + .6 * ss(sn(a, a + .16, t))) * (last ? 1 - ss(sn(b - .18, b, t)) : 1); if (op > .01) H.pill = { text, op }; }); }   // QA v1: pill đổi chữ không bao giờ trống
  for (const [a, b, text, kind] of CHIPS()) { const op = Math.min(ss(sn(a, a + .18, t)), 1 - ss(sn(b - .18, b, t))); if (op > .01) H.chip = { text, op, kind }; }
  for (const c of TL.cues) if (c.burn !== false && t >= c.t0 - .08 && t < c.t1 + .1) {
    const op = Math.min(c.t0 < .2 ? 1 : ss(sn(c.t0 - .08, c.t0 + .1, t)), 1 - ss(sn(c.t1 - .08, c.t1 + .1, t)));
    H.cap = { text: c.text, op }; break;
  }
  if (t >= T.freeze - .3 && t < T.freeze1 + .4) H.spot = { op: Math.min(ss(sn(T.freeze - .3, T.freeze + .25, t)), 1 - ss(sn(T.freeze1 - .15, T.freeze1 + .4, t))) };
  H.wipe = t < T.swap ? sn(T.wipe0, T.swap, t) : 1 - sn(T.swap, T.wipe1, t);
  if (t < T.wipe0 || t > T.wipe1) H.wipe = 0;
  return H;
}
export { T as marksRef };
export const getT = () => T;
export const getK = () => K;
export const frameCursor = (t, A) => cursorAt(t, A);
