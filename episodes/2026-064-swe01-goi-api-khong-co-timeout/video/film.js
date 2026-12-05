// film.js — SWE-01: trình tự thời gian. Mọi mốc lấy từ timeline.json (K, cues) do tools/prepare.py tính từ lời đọc thật.
import { clamp, lerp, seg, ss, eio, eo, ei, hash } from '/core/lib.js';
import { G } from './ui.js';

let TL = null, K = null;
export const BPM = 112, BEAT = 60 / BPM;
export const EV = [];
const ev = (t, type, o = {}) => EV.push({ t: +t.toFixed(3), type, ...o });
export const setTimeline = tl => { TL = tl; K = tl.K; build(); };
export const dur = () => TL.dur;
export const subs = () => TL.cues.map(c => ({ t0: c.t0, t1: c.t1, text: c.text.replace(/ /g, ' ') }));
const sn = (a, b, t) => clamp((t - a) / Math.max(1e-6, b - a));        // 0→1 tuyến tính giữa a,b
const inw = (t, a, b) => t >= a && t < b;
const pulse = (t, a, b, fi = .25, fo = .25) => Math.min(ss(sn(a, a + fi, t)), 1 - ss(sn(b - fo, b, t)));

// ───────── mốc dùng nhiều lần (tính từ K, nên đổi lời đọc thì hình đi theo)
let T = {};
function marks() {
  const RT = K.b7_rt, S8 = K.b8_tinh - .16;
  T = {
    rt: RT, click: K.click, run7: K.click, rate7: 5 / (RT - K.click),
    s5: K.b5_two - 2.0, s8: S8, rate8: 10 / (K.b8_muoi - S8),
    lint: K.b2_timeout - .12, docs: K.beat3 + .3, whip: K.beat4 - .25,
    typeClick: K.b6_cach + .2,
  };
  // gõ phím: thời điểm từng ký tự (theo nhịp người; mốc cứng bám lời đọc: "3" = b6_ba, "5" = b6_nam)
  const word = 'timeout=(3, 5';
  const tk = [];
  for (let i = 0; i < 9; i++) tk.push(K.b6_cach + 1.2 + i * .082 + hash(i * 3.1) * .03);
  tk.push(K.b6_ba - .02, K.b6_ba + .14, K.b6_ba + .24, K.b6_nam - .04);
  T.word = word; T.tk = tk; T.comma = K.b6_cach + .7; T.enter = K.b6_cach + 1.0; T.close = K.b6_nam + .2;
  T.fixOn = T.close + .12;
}
// ───────── camera
const CAM0 = [540, 960, 1];
const EASE = { eio, ss, eo, whip: x => { x = clamp(x); return x < .5 ? 16 * x ** 5 : 1 - (-2 * x + 2) ** 5 / 2; } };
let MOVES = [];
const cam = (t0, d, to, e = 'eio') => MOVES.push({ t0, d, to, e });
function camMoves() {
  MOVES = [];
  cam(0.05, 5.4, [540, 960, 1.035], 'ss');
  cam(K.b2_goi - .5, .9, [540, 1130, 1.2]);                     // nhịp 2: tới bảng Mạng (cause)
  cam(K.b2_con - .2, .9, [540, 960, 1.0]);                       // lùi cả cửa sổ cho gợi ý lint (effect)
  cam(K.beat3 + .1, .9, [540, 738, 1.3]);                        // nhịp 3: đẩy vào thẻ tài liệu (thẻ đã hiện đủ)
  cam(T.whip, .55, [540, 1158, 1.26], 'whip');                   // nhịp 4: whip xuống bảng Luồng
  cam(K.beat5 - .1, 1.2, [540, 1158, 1.3]);                      // nhịp 5: theo Tiến
  cam(K.beat6 - .75, 1.0, [540, 960, 1.0]);                      // khoảng lặng #1: lùi cả cửa sổ
  cam(K.beat6 + .1, .8, [540, 775, 1.3]);                        // đẩy tới chỗ gõ
  cam(K.click - 1.0, 1.0, [540, 870, 1.15]);
  cam(K.beat7 + .6, 1.6, [540, 900, 1.2], 'ss');
  cam(T.rt - .8, .8, [585, 900, 1.42]);                           // spotlight freeze
  cam(K.b7_thayvi - .2, 1.0, [540, 900, 1.15]);
  cam(K.beat8 - .15, .8, [540, 1100, 1.25]);
  cam(K.beat9 - .3, 1.3, [540, 960, 1.0]);
  cam(K.b9_dung, 3.6, [540, 960, 1.04], 'ss');
}
export function camAt(t) {
  let v = [CAM0[0], CAM0[1], Math.log(CAM0[2])];
  for (const m of MOVES) { if (t <= m.t0) break; const p = EASE[m.e](sn(m.t0, m.t0 + m.d, t));
    v = [lerp(v[0], m.to[0], p), lerp(v[1], m.to[1], p), lerp(v[2], Math.log(m.to[2]), p)]; }
  v[0] += Math.sin(t * .7) * 1.1; v[1] += Math.sin(t * .53 + 1) * .9;
  const z = Math.exp(v[2]);
  // không bao giờ lộ ra ngoài màn hình (zoom ≥ 1)
  return [clamp(v[0], 540 / z, 1080 - 540 / z), clamp(v[1], 960 / z, 1920 - 960 / z), z];
}

// ───────── trạng thái giao diện theo t
const ang = t => (Math.floor(t * 14) % 12) * 30;
function codeState(t) {
  const c = { l4: 'requests.get(url)', l5: null, ghost: 0, caret: null, lint: 0, docs: 0, sig: 0, sigHl: 0, note: 0, dig: { three: 0, five: 0 } };
  // gõ ở nhịp 6
  let fix = 0;
  if (t >= T.typeClick) {
    const blink = Math.floor(t * 2) % 2 === 0 ? 1 : 0;
    if (t < T.comma) { c.caret = { line: 4, col: 16, on: blink }; }
    else if (t < T.enter) { c.l4 = 'requests.get(url,)'; c.caret = { line: 4, col: 17, on: 1 }; }
    else {
      c.l4 = 'requests.get(url,';
      let n = 0; while (n < T.tk.length && T.tk[n] <= t) n++;
      const typed = T.word.slice(0, n); const closed = t >= T.close;
      const inParen = n >= 9 && !closed;
      const body = typed + (closed ? ')' : '');
      c.l5 = '    ' + body + (inParen ? '))' : ')');
      c.caret = { line: 5, col: 4 + body.length, on: t < T.close + .6 ? 1 : blink };
      if (t > T.close + 1.4) c.caret = null;
      fix = ss(sn(T.fixOn, T.fixOn + .4, t));
    }
  }
  if (t >= T.fixOn) fix = ss(sn(T.fixOn, T.fixOn + .4, t));
  c.fixv = fix;
  // gợi ý lint (nhịp 2), tài liệu (nhịp 3), gợi ý tham số (nhịp 6), ghi chú (nhịp 9), dòng ghost (nhịp 8)
  c.lint = pulse(t, T.lint, K.beat3 + .3, .25, .3);
  c.docs = pulse(t, T.docs, K.beat4 + .2, .35, .35);
  c.sig = pulse(t, K.b6_sodau - .1, K.click - .15, .25, .3); c.sigHl = t < K.b6_sosau ? 1 : 2;
  c.dig.three = pulse(t, K.b6_sodau, K.b6_sosau, .15, .15) * (.6 + .4 * (Math.floor(t * 4) % 2));
  c.dig.five = pulse(t, K.b6_sosau, K.b6_tinh + .4, .15, .15) * (.6 + .4 * (Math.floor(t * 4) % 2));
  c.ghost = pulse(t, K.b8_none - .05, K.beat9 + 1.4, .3, .5);
  c.note = pulse(t, K.b9_giatri, 1e9, .3, .1);
  return { code: c, fix, run: inw(t, K.click - .12, K.click + .5) };
}
function termState(t) {
  const m = { mode: 'wait', secs: 8, ang: ang(t), status: 'Sau 8 giây: vẫn chờ', statusKind: 'n', label: 'server cục bộ · mô phỏng', spinOp: 1, statusOp: 1, labelOp: 1 };
  const dimWait = pulse(t, 14.2, 1e9, .0001, 1) && 0;
  if (t < T.run7) {
    const f = ss(sn(K.beat3 + .6, K.beat3 + 3.6, t));
    m.spinOp = 1 - .6 * f; m.statusOp = 1 - .45 * f; m.labelOp = 1 - .45 * f;
    if (t > K.beat6 - .4) { m.spinOp = .35; }
    if (t < 0.01) { m.spinOp = 1; }
  } else if (t < T.rt) {
    const sim = (t - T.run7) * T.rate7;
    Object.assign(m, { mode: 'run', secs: Math.min(4, Math.floor(sim)), status: null, label: null });
  } else if (t < K.beat8 - .3) {
    const k = t - T.rt;
    Object.assign(m, { mode: 'err', secs: 5, shatter: sn(0, .7, k), status: 'ReadTimeout sau ~5 giây', statusKind: 'err', statusOp: ss(sn(.15, .5, k)),
      label: 'đo trên một máy', labelOp: ss(sn(.9, 1.3, k)), spinOp: 0 });
  } else if (t < T.s8 - .2) {
    Object.assign(m, { mode: 'none' });
  } else {
    const sim = Math.min(10, (t - T.s8) * T.rate8);
    const done = sim >= 10;
    Object.assign(m, { mode: 'run', secs: Math.floor(sim), status: done ? '10 giây mà không lỗi' : null, statusKind: 'ok', statusOp: done ? ss(sn(0, .3, t - (T.s8 + 10 / T.rate8))) : 1, label: null, spinOp: 1 });
    if (done) { m.secs = 10; m.done = true; }
  }
  // thẻ ▶▶ 2× của nhịp 8
  if (inw(t, T.s8 - .1, K.b8_none)) m.tag = { op: Math.min(1, sn(T.s8 - .1, T.s8 + .2, t)) * (Math.floor(t * 3) % 2 ? 1 : .55) };
  return m;
}
function bottomState(t) {
  const b = { tab: 'net', ang: ang(t), dots: 0, s1: 0, cap: false, capOp: 1 };
  if (t < T.whip + .27) {
    b.tab = 'net';
    if (t > K.b2_khongtra - .05) { b.s1 = ss(sn(K.b2_khongtra - .05, K.b2_khongtra + .3, t)); b.dots = 1 + Math.floor(t * 2.5) % 3; }
  } else if (t < K.beat5 - .02) {
    b.tab = 'thr'; b.mode = 'sock';
    const fill = [K.b4_request + .5, K.b4_nhieu + .1, K.b4_nhieu + .45, K.b4_nhieu + .8, K.b4_nhieu + 1.15, K.b4_can - .2, K.b4_can + .2, K.b4_can + .6];
    b.sock = fill.map(f => t >= f ? 1 : 0);
    b.press = fill.map(f => (t >= f && t < f + .18) ? 1 - sn(f, f + .18, t) : 0);
    b.h1 = ss(sn(K.b4_giu - .1, K.b4_giu + .25, t));
    b.b1 = ss(sn(K.b4_can - .05, K.b4_can + .3, t));
    b.b2 = ss(sn(K.b4_loi - .05, K.b4_loi + .3, t));
  } else if (t < K.beat6 + .2) {
    b.tab = 'thr'; b.mode = 'lane'; b.cap = true; b.capOp = ss(sn(K.b5_luong3 - .1, K.b5_luong3 + .3, t)) * (1 - ss(sn(K.beat6 - .9, K.beat6 - .45, t)));
    const sim = clamp(t - T.s5, 0, 2.4), lanesOp = ss(sn(K.b5_luong3 - .05, K.b5_luong3 + .3, t));
    const L = { sec: Math.min(2, Math.floor(Math.max(0, t - T.s5))), clockOp: ss(sn(K.b5_luong3, K.b5_luong3 + .3, t)), ang: ang(t), lanesOp,
      lane: [0, 1, 2].map(i => ss(sn(T.s5 + i * .12, T.s5 + i * .12 + .3, t))), lbl1: ss(sn(K.b5_luong3b, K.b5_luong3b + .3, t)), lbl2: ss(sn(K.b5_viec3, K.b5_viec3 + .3, t)),
      q: [0, 1, 2].map(i => ss(sn(K.b5_viec6 + i * .1, K.b5_viec6 + i * .1 + .3, t))), wob: null };
    if (t > K.b5_viec3 && t < K.b5_docach) L.wob = [0, 1, 2].map(i => Math.sin(t * 22 + i * 2) * 3 * (1 - sn(K.b5_viec3, K.b5_docach, t)));
    b.lane = L; void sim;
  } else if (t < K.beat8 - .2) {
    b.tab = 'thr'; b.mode = 'idle';
  } else {
    b.tab = 'byte'; b.cap = true; b.capOp = ss(sn(K.beat8 + .2, K.beat8 + .6, t)) * (1 - ss(sn(K.beat9 + .2, K.beat9 + .6, t)));
    const sim = clamp((t - T.s8) * T.rate8, 0, 10);
    const bs = [2, 4, 6, 8, 10].map(s => { const tb = T.s8 + s / T.rate8; return { s, op: t >= tb - .3 ? 1 : 0, drop: t >= tb ? 0 : Math.max(0, (tb - t) / .3) * 46 }; });
    const last = [0, 2, 4, 6, 8, 10].filter(s => s <= sim).pop();
    const rem = 5 - (sim - last);
    b.byte = { h: ss(sn(K.b8_khongphai, K.b8_khongphai + .3, t)) * (1 - ss(sn(K.beat9 + .1, K.beat9 + .5, t))), axis: ss(sn(K.b8_thoigian - .2, K.b8_thoigian + .3, t)) * (1 - ss(sn(K.beat9 + .1, K.beat9 + .6, t))),
      bytes: bs, sim, segs: t < T.s8 ? 5 : Math.ceil(clamp(rem, 0, 5) - 1e-6) };
  }
  return b;
}
function toastState(t) {
  const a = pulse(t, K.b9_con - .1, K.beat10 - .1, .3, .3);
  const o = ss(sn(K.beat10 - .05, K.beat10 + .3, t));
  if (o > 0) {
    return { op: o, h: 168, dot: '#8AB4F8', lines: [{ html: 'Follow kênh và ấn thích để', fs: 36 }, { html: 'không bỏ lỡ video mới!', fs: 36 }, { html: 'Giọng đọc tạo bằng TTS (AI)', fs: 30, w: 500, col: '#AEB5C9' }] };
  }
  if (a <= 0) return null;
  const acc = ss(sn(K.b9_timeout - .05, K.b9_timeout + .3, t));
  const ac = acc > .5 ? '#7EE787' : '#F2F4FA';
  return { op: a, h: 88, dot: '#7EE787', lines: [{ html: `Lời gọi mạng cần <span style="color:${ac}">timeout</span>`, fs: 38 }] };
}

// ───────── Tiến
const SQ = x => x;
class Actor {
  constructor() { this.segs = []; this.jumps = []; }
  add(s) { this.segs.push(s); return this; }
  stand(t0, t1, at, o = {}) { return this.add({ k: 'stand', t0, t1, at, ...o }); }
  jump(t0, t1, from, to, h = 130, o = {}) { this.jumps.push({ t0, t1, big: o.big }); ev(t0 - .02, 'jump'); ev(t1, 'land', { v: o.big ? 1 : .6 }); return this.add({ k: 'jump', t0, t1, from, to, h, ...o }); }
  seg(t) { let s = null; for (const x of this.segs) { if (x.t0 <= t && t < x.t1) return x; if (x.t0 <= t) s = x; } return s; }
  eval(t, A) {
    const s = this.seg(t); if (!s) return null;
    const P = f => typeof f === 'function' ? f(A, t) : f;
    const At = a => { const p = A(a.key, a.fx == null ? .5 : a.fx, 0); return p ? { x: p.x + (a.dx || 0), y: p.y } : null; };
    let pos, legs = s.legs || 'stand', sq = 0, flip = !!s.flip, arms = s.arms || 'down', mouth = s.mouth || 'n', eyes = 'n';
    if (s.k === 'stand') { pos = At(s.at); if (!pos) return null; }
    else {
      const a = At(s.from), b = At(s.to); if (!a || !b) return null; const p = sn(s.t0, s.t1, t);
      pos = { x: lerp(a.x, b.x, p), y: lerp(a.y, b.y, p) - 4 * s.h * p * (1 - p) };
      legs = 'tuck'; arms = 'up'; sq = -.2 * Math.sin(Math.PI * p); flip = b.x < a.x - 3 ? true : b.x > a.x + 3 ? false : flip; mouth = 'open';
    }
    for (const j of this.jumps) {
      if (t >= j.t0 - .14 && t < j.t0) sq = Math.max(sq, .3 * ss(sn(j.t0 - .14, j.t0, t)));
      if (t >= j.t1 && t < j.t1 + .26) { const k = sn(j.t1, j.t1 + .26, t); sq = .34 * (1 - k) * Math.cos(k * 7); }
    }
    if (s.k === 'stand' && !s.still) { const bp = ((t % BEAT) + BEAT) % BEAT; if (bp < .13) sq += .05 * Math.sin(bp / .13 * Math.PI); }
    // mắt
    if (s.look) eyes = s.look(t, A, pos) || 'n';
    if (s.eyes) { const e = typeof s.eyes === 'function' ? s.eyes(t) : s.eyes; if (e) eyes = e; }
    if (s.k === 'stand' && t > .6 && !(s.noblink) && eyes !== 'shut' && eyes !== 'happy') { const i = Math.floor(t * .65 + s.t0), ph = (t * .65 + s.t0) % 1; if (ph < .09 && hash(i * 5.3) > .4) eyes = 'blink'; }
    if (s.k === 'stand' && s.tap) { legs = Math.floor(t * 3.2) % 2 ? 'tap' : 'stand'; }
    if (s.legsFn) legs = s.legsFn(t);
    if (s.mouthFn) mouth = s.mouthFn(t);
    // làm tròn về nửa điểm lưới (5 px): chuyển động bậc thang
    return { x: Math.round(pos.x / 5) * 5, y: Math.round(pos.y / 5) * 5, sq: Math.round(sq * 40) / 40, flip, legs, arms, mouth, eyes, tip: s.tip === undefined ? 1 : s.tip, op: 1 };
  }
}
const lookAt = (A, me, key, fx = .5) => (t) => {
  const p = A(key, fx, .5), m = me(t); if (!p || !m) return 'n'; const dx = p.x - m.x, dy = p.y - (m.y - 70);
  const h = dx > 50 ? 'r' : dx < -50 ? 'l' : '', v = dy > 60 ? 'd' : dy < -60 ? 'u' : '';
  return v && h ? v + h : v || h || 'n';
};
let ACT = null;
function actor() {
  const a = new Actor();
  const lk = (key, fx = .5) => (t, A, pos) => { const p = A(key, fx, .5); if (!p) return 'n'; const dx = p.x - pos.x, dy = p.y - (pos.y - 70);
    const h = dx > 50 ? 'r' : dx < -50 ? 'l' : '', v = dy > 60 ? 'd' : dy < -60 ? 'u' : ''; return v && h ? v + h : v || h || 'n'; };
  // nhịp 1: đứng chờ trên dòng 4, gõ chân, mắt liếc vòng quay / đồng hồ
  a.stand(0, K.b2_goi - .2, { key: 'ln4', fx: .8 }, { tap: true, look: lk('spin'), eyes: t => t > K.b1_chuyen ? 'wide' : undefined, mouth: 'flat' });
  // nhịp 2: nhảy xuống bảng Mạng, ném gói tin, quay về ngồi chờ
  a.jump(K.b2_goi - .2, K.b2_goi + .35, { key: 'ln4', fx: .8 }, { key: 'nodeC', fx: .5 }, 190, { big: true });
  a.stand(K.b2_goi + .35, K.b2_khongtra + 1.0, { key: 'nodeC', fx: .5 }, { look: lk('nodeS'), arms: 'half', mouth: 'n' });
  a.jump(K.b2_con - .05, K.b2_con + .4, { key: 'nodeC', fx: .5 }, { key: 'tstrip', fx: .88 }, 150);
  a.jump(K.b2_con + .45, K.b2_con + .85, { key: 'tstrip', fx: .88 }, { key: 'ln4', fx: .8 }, 100);
  a.stand(K.b2_con + .85, K.beat3 + .25, { key: 'ln4', fx: .8 }, { legsFn: t => t > K.b2_cho ? 'sit' : 'stand', look: lk('lint'), mouth: 'flat' });
  // nhịp 3: đứng trên mép thẻ tài liệu, mắt chạy theo dòng trích
  a.jump(K.beat3 + .25, K.beat3 + .75, { key: 'ln4', fx: .8 }, { key: 'docs', fx: .88 }, 90);
  a.stand(K.beat3 + .75, T.whip + .27, { key: 'docs', fx: .88 }, { eyes: t => t < K.b3_gannhu ? 'dl' : t < K.b3_treo ? 'l' : 'wide', mouth: 'n' });
  // nhịp 4: whip xuống, đứng trên ổ cắm 7
  a.jump(T.whip + .27, K.beat4 + .6, { key: 'docs', fx: .88 }, { key: 'sock8', fx: .5 }, 160, { big: true });
  a.stand(K.beat4 + .6, K.beat5 - .2, { key: 'sock8', fx: .5 }, { look: lk('sock3'), mouthFn: t => t > K.b4_loi ? 'open' : 'flat' });
  // nhịp 5: nhảy sang đầu hàng đợi (việc 5)
  a.jump(K.beat5 - .2, K.beat5 + .25, { key: 'sock8', fx: .5 }, { key: 'chip5', fx: .5 }, 70);
  a.stand(K.beat5 + .25, K.beat6 - .65, { key: 'chip5', fx: .5 }, { look: lk('lane2'), mouth: 'flat', eyes: t => t > K.b5_viec3 ? 'wide' : undefined });
  // nhịp 6: lên mép trên tab terminal, rồi sang thẻ gợi ý
  a.jump(K.beat6 - .6, K.beat6 - .05, { key: 'chip5', fx: .5 }, { key: 'tstrip', fx: .88 }, 190, { big: true });
  a.stand(K.beat6 - .05, K.b6_sodau - .1, { key: 'tstrip', fx: .88 }, { look: lk('code5'), mouth: 'n' });
  a.jump(K.b6_sodau - .1, K.b6_sodau + .4, { key: 'tstrip', fx: .88 }, { key: 'sig', fx: .5 }, 90);
  a.stand(K.b6_sodau + .4, K.click + .1, { key: 'sig', fx: .5 }, { eyes: t => t < K.b6_sosau ? 'l' : 'ul', mouth: 'smile' });
  // nhịp 7: nhảy về mép tab terminal, giơ đồng hồ báo; reo ở ReadTimeout rồi mừng
  a.jump(K.click + .1, K.click + .55, { key: 'sig', fx: .5 }, { key: 'tstrip', fx: .88 }, 70);
  a.stand(K.click + .55, T.rt + .05, { key: 'tstrip', fx: .88 }, { arms: 'up', look: lk('spin'), mouthFn: t => t > T.rt - 1.6 ? 'open' : 'flat', eyes: t => t > T.rt - 1.5 ? 'wide' : undefined });
  a.jump(T.rt + .12, T.rt + .62, { key: 'tstrip', fx: .88 }, { key: 'tstrip', fx: .88 }, 90, { big: true });
  a.stand(T.rt + .62, K.beat8 + .3, { key: 'tstrip', fx: .88 }, { eyes: 'happy', mouth: 'smile', arms: 'up' });
  // nhịp 8: giơ đồng hồ, mỗi byte làm đồng hồ đầy lại; "None" thì ngồi xuống
  a.stand(K.beat8 + .3, K.b8_none - .05, { key: 'tstrip', fx: .88 }, { arms: 'up', look: lk('abox', .5), mouth: 'n' });
  a.stand(K.b8_none - .05, K.beat9 + .05, { key: 'tstrip', fx: .88 }, { legsFn: () => 'sit', eyes: 'd', mouth: 'flat', arms: 'down' });
  // nhịp 9: lên thẻ ghi chú, rồi ngủ
  a.jump(K.b9_giatri - .3, K.b9_giatri + .2, { key: 'tstrip', fx: .88 }, { key: 'note', fx: .5 }, 110);
  a.stand(K.b9_giatri + .2, K.b9_dat - .1, { key: 'note', fx: .5 }, { eyes: 'happy', mouth: 'smile' });
  a.stand(K.b9_dat - .1, K.b9_dung + .2, { key: 'note', fx: .5 }, { mouth: 'n', look: lk('toast') });
  a.stand(K.b9_dung + .2, 1e9, { key: 'note', fx: .5 }, { eyes: 'shut', legsFn: () => 'sit', mouth: 'n', tip: 0, noblink: true, still: false });
  return a;
}
const LAST = { A: null, me: null };

// ───────── con trỏ (người dùng)
function cursorAt(t, A) {
  const p0 = K.b6_cach - .3, p1 = T.typeClick, p2 = K.click - .75, p3 = K.click, p4 = K.click + .8;
  if (t < p0 || t > p4 + .5) return null;
  const code = A('code4', 0, .5), run = A('run', .5, .5); if (!code || !run) return null;
  const end = { x: code.x + 16 * G.CW, y: code.y + 24 }, park = { x: 880, y: 430 }, start = { x: 960, y: 760 };
  let x, y, op = 1, ring = 0, sc = 1;
  if (t < p1) { const k = eio(sn(p0, p1, t)); x = lerp(start.x, end.x, k); y = lerp(start.y, end.y, k) - Math.sin(k * Math.PI) * 24; op = ss(sn(p0, p0 + .15, t)); }
  else if (t < p2) { const k = ss(sn(p1 + .25, p1 + .9, t)); x = lerp(end.x, park.x, k); y = lerp(end.y, park.y, k); }
  else if (t < p3) { const k = eio(sn(p2, p3 - .08, t)); x = lerp(park.x, run.x, k); y = lerp(park.y, run.y, k) - Math.sin(k * Math.PI) * 18; }
  else { const k = ss(sn(p3 + .2, p4, t)); x = lerp(run.x, run.x + 20, k); y = lerp(run.y, run.y + 30, k); op = 1 - ss(sn(p4 - .3, p4 + .5, t)); }
  if (inw(t, p1, p1 + .25)) { ring = sn(p1, p1 + .25, t); sc = 1 - .12 * Math.sin(ring * Math.PI); }
  if (inw(t, p3, p3 + .25)) { ring = sn(p3, p3 + .25, t); sc = 1 - .14 * Math.sin(ring * Math.PI); }
  return { x, y, ring, sc, op };
}

// ───────── sự kiện âm thanh (độc lập với render)
function build() {
  EV.length = 0; marks(); camMoves(); ACT = actor();
  // chân gõ nhịp 1, tick vòng quay (rất nhỏ), pop UI
  for (let t = .5; t < K.b2_goi - .3; t += 1 / 3.2) ev(t, 'tap', { v: .35 });
  ev(K.b1_chuyen, 'qmark');
  ev(K.b2_goi + .5, 'throw'); ev(K.b2_goi + 1.4, 'recv'); ev(K.b2_khongtra, 'pop'); ev(T.lint + .05, 'pop');
  ev(T.docs + .1, 'pop'); for (let k = 0; k < 4; k++) ev(K.b3_req + .6 + k * 1.1, 'glance');
  ev(T.whip, 'whoosh'); ev(K.b4_giu, 'pop');
  [K.b4_request + .5, K.b4_nhieu + .1, K.b4_nhieu + .45, K.b4_nhieu + .8, K.b4_nhieu + 1.15, K.b4_can - .2, K.b4_can + .2, K.b4_can + .6].forEach((f, i) => ev(f, 'socket', { i }));
  ev(K.b4_loi, 'warn'); ev(K.b4_lanra, 'sweat');
  [0, 1, 2].forEach(i => ev(T.s5 + i * .12, 'job', { i })); for (let s = 1; s <= 2; s++) ev(T.s5 + s, 'tick', { v: .5 });
  ev(K.b5_luong3b, 'pop'); ev(K.b5_viec3, 'pop');
  ev(K.beat6 - .6, 'jump2');
  ev(T.typeClick, 'click'); ev(T.comma, 'key', { v: .8 }); ev(T.enter, 'enter');
  T.tk.forEach((t, i) => ev(t, 'key', { v: .6 + hash(i * 1.7) * .4 })); ev(T.close, 'key', { v: .9 }); ev(T.fixOn, 'accent');
  ev(K.b6_sodau, 'pop'); ev(K.b6_sodau + .05, 'blip', { n: 0 }); ev(K.b6_sosau + .05, 'blip', { n: 1 });
  ev(K.click, 'click', { big: 1 });
  for (let s = 1; s <= 4; s++) ev(K.click + s * (T.rt - K.click) / 5, 'tick', { v: .6 });
  ev(T.rt, 'timeout'); ev(T.rt + .05, 'shatter'); ev(T.rt + .12, 'alarm'); ev(T.rt + .62, 'land', { v: 1 }); ev(T.rt + 1.0, 'chord');
  ev(K.beat8 - .1, 'whoosh');
  [2, 4, 6, 8, 10].forEach(s => ev(T.s8 + s / T.rate8, 'byte', { s }));
  ev(T.s8 + 10 / T.rate8 + .05, 'ding');
  ev(K.b8_none, 'ghost'); ev(K.b9_giatri, 'pop'); ev(K.b9_con, 'ding');
  ev(K.b9_dung + .2, 'sleep'); ev(K.beat10 - .05, 'ding');
  ev(K.beat10, 'outro');
  EV.sort((a, b) => a.t - b.t);
}

// ───────── khung hình
export function frame(t) {
  const st = codeState(t);
  const S = { ...st, term: termState(t), bp: bottomState(t), blur: { ed: 0, term: 0, bp: 0 }, dim: 0, toast: toastState(t) };
  // rack focus (chỉ làm mờ bảng không được nói tới, không bao giờ làm mờ chữ đang cần đọc)
  const rb = (a, b, t0, t1, px) => px * Math.min(ss(sn(a, a + .35, t)), 1 - ss(sn(b - .35, b, t))) * (t > a && t < b ? 1 : 0);
  S.blur.ed = rb(K.b2_goi + .1, K.b2_con - .1, 0, 0, 3.2) + rb(K.beat8 + .2, K.b8_none - .6, 0, 0, 3.2);
  S.blur.term = rb(K.b2_goi + .1, K.b2_con - .1, 0, 0, 3.2);
  S.blur.bp = rb(K.beat3 + .05, T.whip + .45, 0, 0, 3.2);   // nhịp 3: bảng dưới không được nói tới, mờ để viên thuốc phụ đề không đè chữ nét
  S.dim = ss(sn(K.b9_dung, K.b9_dung + 1.4, t)) * .75 + ss(sn(K.beat10 - .2, K.beat10 + .8, t)) * .25;
  const camv = camAt(t);
  return { S, cam: camv, actor: ACT, cursor: t, hud: hud(t) };
}
function hud(t) {
  const H = { cap: null, spot: null };
  for (const c of TL.cues) if (c.burn !== false && t >= c.t0 - .08 && t < c.t1 + .1) {
    const op = Math.min(c.t0 < .2 ? 1 : ss(sn(c.t0 - .08, c.t0 + .1, t)), 1 - ss(sn(c.t1 - .08, c.t1 + .1, t)));
    H.cap = { text: c.text, op }; break;
  }
  if (t >= T.rt - .35 && t < T.rt + 3.2) H.spot = { op: Math.min(ss(sn(T.rt - .35, T.rt + .1, t)), 1 - ss(sn(T.rt + 2.4, T.rt + 3.2, t))) };
  return H;
}
export { T as marksRef };
export const getT = () => T;
export const getK = () => K;
export const frameCursor = (t, A) => cursorAt(t, A);
export const lastRef = LAST;
