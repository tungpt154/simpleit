// IT-24 · Firewall bảo vệ hệ thống thế nào? — Security X-ray (Canvas 2D), dọc 1080×1920, 24 fps.
// Mọi mốc giờ lấy từ timeline.json (K = mốc theo từ trong lời đọc); mọi chuỗi dữ liệu từ onscreen.json (sinh từ research/code/first_match_demo.py).
import { W, H, C, clamp, lerp, ease, ramp, rgba, BOXES, T, measure, rr, plate, backdrop, overlayFX, belt, xrayPacket, packetCard, xrayServer, arrow, cross, tick, Cam } from './engine.js';

const Q = new URLSearchParams(location.search);
const CX = W / 2;

export async function build(TLJ, ONS) {
  const K = TLJ.K, DUR = TLJ.dur, CUES = TLJ.cues;
  const k = n => { if (!(n in K)) throw new Error('no anchor ' + n); return K[n]; };
  const EV = [];
  const ev = (t, type, o = {}) => EV.push({ t: +t.toFixed(3), type, ...o });

  // ───────── hình học của bảng điều khiển (toạ độ màn hình ở máy quay nghỉ)
  const PX = [290, 540, 790], LX = [291, 540, 798],   // LX: tâm nhãn IP/port; lệch +1/+8 px để hộp mực của cả cụm đối xứng quanh x=540 (nhãn 3 hẹp hơn 1 ký tự)
     PCY = 455, PW = 200, PH = 140;
  const TBL = { x: 220, w: 640, top: 650, bot: 985 }, rowY = s => 745 + 66 * s;
  const SRV = { cy: 1090, w: 420, h: 90 };
  const SA = 1186, SB = 1240;                               // hai dòng kết quả / chú thích
  const RULES = ONS.rules, PK = ONS.packets, ADD = ONS.added;

  // ───────── lịch kịch bản của bảng rule (mốc theo lời)
  const t_p1 = k('b4_g1'), t_p1m = k('b4_khop1'), t_p2 = k('b4_g2'), t_p2m = k('b4_khop2'), t_p2c = k('b4_chan');
  const t_ins = k('b4_them'), t_flip = k('b4_kq');
  const t_ret = k('beat5') + .45;                           // rule thêm vào được rút lại (27.57)
  const t_p3 = k('b5_g3'), t_def = k('b5_md'), t_dd = k('b5_dd'), t_nist = k('b5_nist');
  const t_end5 = k('beat5_end');
  const sc = [                                              // các lượt quét: gói, mốc bắt đầu, [thời điểm, hàng, kết quả]
    { p: 0, t0: t_p1 - .1, st: [[t_p1m - .2, 'r0', 0], [t_p1m, 'r1', 1]], end: t_p2 - .02 },
    { p: 1, t0: t_p2 - .1, st: [[t_p2m, 'r0', 1]], end: t_ins - .05 },
    { p: 1, t0: t_flip - .35, st: [[t_flip, 'ins', 1]], end: t_ret },
    { p: 2, t0: t_ret + .4, st: [[t_ret + .55, 'r0', 0], [t_ret + .85, 'r1', 0], [t_ret + 1.15, 'r2', 0], [t_def + .25, 'def', 1]], end: t_end5 },
  ];
  const actOf = ref => ref === 'ins' ? ADD.act : ref === 'def' ? 'CHẶN' : RULES[+ref[1]].act;
  for (const s of sc) { ev(s.t0, 'scanOn', { d: +(s.st[s.st.length - 1][0] - s.t0).toFixed(2) }); for (const [t, ref, m] of s.st) ev(t, m ? (actOf(ref) === 'CHO PHÉP' ? 'clear' : 'refuse') : 'miss'); }
  const insA = t => ramp(t, t_ins, t_ins + .5) * (1 - ramp(t, t_ret, t_ret + .45));
  const slotOf = (ref, t) => ref === 'ins' ? 0 : ref === 'def' ? 3 : +ref[1] + insA(t);
  const rowAct = i => RULES[i].act;
  const ACT = a => a === 'CHO PHÉP' ? C.clear : C.refuse;

  // trạng thái từng gói: [t, state]
  const pstate = [
    [[0, 'idle'], [t_p1, 'review'], [t_p1m + .1, 'allow']],
    [[0, 'idle'], [t_p2, 'review'], [t_p2m + .05, 'deny'], [t_flip - .35, 'review'], [t_flip + .05, 'allow'], [t_ret, 'deny']],
    [[0, 'review'], [k('beat2'), 'idle'], [t_p3, 'review'], [t_def + .35, 'deny']],
  ];
  const stateAt = (i, t) => { let s = pstate[i][0][1]; for (const [tt, v] of pstate[i]) if (t >= tt) s = v; return s; };

  // dòng kết quả A/B: [t0, t1, ô, các mảnh]
  const part = (txt, o = {}) => ({ txt, ...o }), arr = () => ({ arrow: true });
  const STAMPS = [
    [0, k('beat2'), 'Q'],
    [t_p1m - .06, t_p2 + .46, 'A', [arr(), part('CHO PHÉP (rule 2)', { color: C.clear })]],
    [t_p2c - .08, t_ins - .05, 'A', [arr(), part('CHẶN (rule 1)', { color: C.refuse })]],
    [t_ins + .05, t_ret, 'B', [part('rule thêm vào để minh hoạ', { color: C.amber, px: 30 })]],
    [t_flip - .09, t_ret + .02, 'A', [arr(), part('CHO PHÉP', { color: C.clear })]],
    [t_ret + 1.1, t_end5 - .3, 'A', [arr(), part('không rule nào khớp', { color: C.text })]],
    [k('b5_chan') - .05, t_end5 - .3, 'B', [arr(), part('CHẶN (mặc định)', { color: C.refuse })]],
  ];

  // ───────── helpers vẽ
  const fade = (t, a, b, c, d) => ramp(t, a, b) * (1 - ramp(t, c, d));
  function pieces(ctx, parts, cx, y, a, px = 32) {                       // chữ + mũi tên vẽ, căn theo tâm nét mực của cả dòng
    const wd = parts.map(p => p.arrow ? 46 : measure(ctx, p.txt, { px: p.px || px, w: 700 }));
    const gap = 14, tot = wd.reduce((s, v) => s + v, 0) + gap * (parts.length - 1);
    let x = cx - tot / 2;
    parts.forEach((p, i) => {
      if (p.arrow) arrow(ctx, x, y, x + 40, y, { color: p.color || C.text, lw: 5, head: 18, a });
      else T(ctx, p.txt, x, y, { px: p.px || px, w: 700, color: p.color || C.text, a, align: 'l', id: 'st:' + p.txt });
      x += wd[i] + gap;
    });
  }

  // ───────── CẢNH 1 · bảng điều khiển (nhịp 1–5)
  function row(ctx, i, yc, o) {
    const { r, lit, a = 1, dash = false, plus = false } = o;
    const col = ACT(r.act);
    ctx.save(); ctx.globalAlpha *= a;
    plate(ctx, TBL.x + 12, yc - 29, TBL.w - 24, 58, { r: 10, fill: lit ? rgba(lit === 'amber' ? [255, 178, 58] : r.act === 'CHO PHÉP' ? [96, 232, 140] : [255, 74, 64], .18) : '#0A1424', stroke: lit ? (lit === 'amber' ? C.amber : col) : '#22344F', lw: lit ? 3 : 1.5, glow: lit ? 14 : 0, dash: dash ? [8, 7] : null });
    T(ctx, plus ? '+' : String(r.n), 280, yc, { kind: 'mono', px: 30, w: 700, color: plus ? C.amber : C.dim, id: 'rn' + (plus ? 'p' : r.n) });
    T(ctx, r.act, 312, yc, { px: 30, w: 700, color: col, align: 'l', id: 'ra' + (plus ? 'p' : r.n) });
    T(ctx, r.src, 492, yc, { kind: 'mono', px: 30, w: 400, color: C.text, align: 'l', id: 'rs' + (plus ? 'p' : r.n) });
    T(ctx, r.port, 840, yc, { kind: 'mono', px: 30, w: 400, color: C.text, align: 'r', id: 'rp' + (plus ? 'p' : r.n) });
    ctx.restore();
  }
  function headerText(t) {
    const H1 = 'bộ rule', H2 = 'FIREWALL = bộ lọc lưu lượng', H3 = 'rule xét theo thứ tự';
    const a1 = 1 - ramp(t, k('b2_fw') - .16, k('b2_fw') - .02), a2 = ramp(t, k('b2_fw') + .02, k('b2_fw') + .16) * (1 - ramp(t, k('b4_mh') - .14, k('b4_mh') - .0)), a3 = ramp(t, k('b4_mh') + .02, k('b4_mh') + .16);   // đổi chữ tuần tự (cũ tắt rồi mới hiện mới)
    return [[H1, a1, 'h1'], [H2, a2, 'h2'], [H3, a3, 'h3']];
  }

  const anat = [  // thẻ "rule xét" (nhịp 3): [nhãn, cột, hàng, mốc sáng]
    ['IP nguồn', 0, 0, k('b3_ipn')], ['IP đích', 1, 0, k('b3_ipd')], ['giao thức', 0, 1, k('b3_gt')], ['port', 1, 1, k('b3_port')],
  ];
  const t_an0 = k('beat3') - .2, tb4 = k('beat4');   // thẻ giải phẫu: gói tin tắt trước, thẻ hiện sau; lúc ra: thẻ tắt trước, gói tin hiện sau (không chồng chữ giữa chừng)

  function drawConsole(ctx, t) {
    // vùng khay
    const off = t < 4 ? 40 * t : 160 + 80 * ease.out(clamp((t - 4) / 2));
    const hideP = Math.max(ramp(t, t_an0, t_an0 + .35) * (1 - ramp(t, tb4 + .26, tb4 + .56)), ramp(t, t_nist - .4, t_nist - .05));
    belt(ctx, 200, 345, 680, 285, off);
    const pa = 1 - hideP;
    for (let i = 0; i < 3; i++) {
      const st = stateAt(i, t), p = PK[i];
      const pulse = i === 2 && t < k('beat2') ? .5 + .5 * Math.sin(t * 6.3) : 0;
      packetCard(ctx, PX[i], PCY, PW, PH, { state: st, a: pa, seed: i + 2, pulse });
      if (pa > .02) {
        T(ctx, `Gói ${p.n}`, PX[i], 362, { px: 30, w: 700, color: st === 'idle' ? C.dim : st === 'review' ? C.amber : st === 'allow' ? C.clear : C.refuse, a: pa, id: 'g' + p.n });
        T(ctx, p.ip, LX[i], 565, { kind: 'mono', px: 30, w: 400, a: pa, id: 'pi' + p.n });
        T(ctx, '→ ' + p.port, LX[i], 603, { kind: 'mono', px: 30, w: 400, color: C.dim, a: pa, id: 'pp' + p.n });
      }
    }
    // dấu "?" nhấp nháy trên gói 3 (hook)
    if (t < k('beat2')) { const bl = t < 1.2 ? 1 : (Math.sin(t * 7) > -.2 ? 1 : .15); T(ctx, '?', PX[2], PCY + 2, { px: 76, w: 700, color: C.amber, a: bl * (1 - ramp(t, k('beat2') - .6, k('beat2'))), id: 'q3' }); }

    // thẻ giải phẫu rule (nhịp 3)
    const aa = ramp(t, t_an0 + .38, t_an0 + .68) * (1 - ramp(t, tb4 - .04, tb4 + .24));
    if (aa > .01) {
      ctx.save(); ctx.globalAlpha *= aa; ctx.translate(0, (1 - aa) * -16);
      plate(ctx, 220, 335, 640, 268, { r: 14, fill: '#070E1B', stroke: C.mach, lw: 2.5, glow: 10 });
      T(ctx, 'RULE xét:', 540, 366, { px: 30, w: 700, color: C.mach, id: 'an_t' });
      const lit = t0 => ramp(t, t0 - .05, t0 + .12), cc = [380, 700];
      for (const [lab, c, r, t0] of anat) {
        const l = lit(t0), y = 392 + r * 66;
        plate(ctx, cc[c] - 150, y, 300, 56, { r: 10, fill: rgba([124, 200, 255], .06 + .2 * l), stroke: l > .5 ? C.mach : '#2B4468', lw: 2 + l, glow: 10 * l });
        T(ctx, lab, cc[c], y + 28, { px: 30, w: 600, color: l > .5 ? '#FFFFFF' : '#C5D3EA', id: 'an_' + lab });
      }
      const l3 = lit(k('b3_chieu')), y3 = 524;
      plate(ctx, 230, y3, 620, 56, { r: 10, fill: rgba([124, 200, 255], .06 + .2 * l3), stroke: l3 > .5 ? C.mach : '#2B4468', lw: 2 + l3, glow: 10 * l3 });
      T(ctx, 'chiều', 372, y3 + 28, { px: 30, w: 600, color: l3 > .5 ? '#FFFFFF' : '#C5D3EA', id: 'an_c' });
      const lv = lit(k('b3_vao')), lr = lit(k('b3_ra'));
      arrow(ctx, 470, y3 + 12, 470, y3 + 44, { color: lv > .5 ? C.mach : '#4B6488', lw: 5, head: 16 });
      T(ctx, 'vào', 530, y3 + 28, { px: 30, w: 600, color: lv > .5 ? '#FFFFFF' : '#9FB2D0', id: 'an_v' });
      T(ctx, '/', 600, y3 + 28, { px: 30, w: 400, color: '#7C90B0', id: 'an_s' });
      arrow(ctx, 650, y3 + 44, 650, y3 + 12, { color: lr > .5 ? C.mach : '#4B6488', lw: 5, head: 16 });
      T(ctx, 'ra', 705, y3 + 28, { px: 30, w: 600, color: lr > .5 ? '#FFFFFF' : '#9FB2D0', id: 'an_r' });
      ctx.restore();
    }
    // thẻ NIST (nhịp 5)
    const na = ramp(t, t_nist, t_nist + .3);   // thẻ nguồn đứng tới hết cảnh
    if (na > .01) {
      ctx.save(); ctx.globalAlpha *= na; ctx.translate(0, (1 - na) * -16);
      plate(ctx, 220, 345, 640, 250, { r: 14, fill: '#070E1B', stroke: C.mach, lw: 2.5, glow: 10 });
      T(ctx, 'NIST SP 800-41 Rev.1 (2009):', 540, 405, { px: 34, w: 700, color: '#FFFFFF', id: 'nist1' });
      T(ctx, '"nói chung",', 540, 478, { px: 34, w: 700, color: C.amber, a: ramp(t, k('b5_nc') - .1, k('b5_nc') + .2), id: 'nist2' });
      T(ctx, 'chặn thứ chưa được cho phép rõ ràng', 540, 535, { px: 30, w: 600, color: C.text, a: ramp(t, k('b5_chan2') - .1, k('b5_chan2') + .2), id: 'nist3' });
      ctx.restore();
    }

    // bảng rule
    plate(ctx, TBL.x, TBL.top, TBL.w, TBL.bot - TBL.top, { r: 16, fill: '#070E1B', stroke: '#35507A', lw: 2.5 });
    ctx.save(); rr(ctx, TBL.x, TBL.top, TBL.w, 56, 16); ctx.clip(); ctx.fillStyle = 'rgba(124,200,255,.10)'; ctx.fillRect(TBL.x, TBL.top, TBL.w, 56); ctx.restore();
    for (const [s, a, id] of headerText(t)) if (a > .01) T(ctx, s, CX, 678, { px: 30, w: 700, color: id === 'h2' ? '#FFFFFF' : C.mach, a, id });
    // hàng
    const dim = t >= t_an0 + .1 && t < tb4 + .24 ? .45 : 1;
    const lits = t2 => { const L = {}; for (const s of sc) if (t2 >= s.t0 && t2 < s.end) for (const [tt, ref, m] of s.st) if (t2 >= tt && m) L[ref] = 1; return L; };
    const L = lits(t);
    const pulse2 = t >= k('b2_rule') - .1 && t < k('b2_rule') + 1.1 ? (j => Math.max(0, 1 - Math.abs(((t - (k('b2_rule') - .05)) / .3) - j) * 1.2))(0) : 0;
    for (let i = 0; i < 3; i++) {
      const s = slotOf('r' + i, t), p2 = t >= k('b2_rule') - .1 && t < k('b2_rule') + 1.4 ? Math.max(0, 1 - Math.abs(((t - (k('b2_rule') - .05)) / .35) - i - .5) * 1.3) : 0;
      row(ctx, i, rowY(s), { r: RULES[i], lit: L['r' + i] ? true : p2 > .5 ? 'amber' : false, a: dim });
    }
    if (insA(t) > .8) row(ctx, 0, rowY(0), { r: { ...ADD, n: '+' }, lit: L.ins ? true : 'amber', a: ramp(insA(t), .8, 1), plus: true });   // hàng chèn chỉ hiện khi các hàng dưới đã trượt xuống đủ khe (không chồng chữ giữa chừng)
    // hàng mặc định
    const da = ramp(t, t_def - .2, t_def + .2) * (t < t_end5 + 1 ? 1 : 0);
    if (da > .01 && t < t_end5 + .6) {
      const yc = rowY(3), lit = L.def ? true : false;
      ctx.save(); ctx.globalAlpha *= da;
      plate(ctx, TBL.x + 12, yc - 29, TBL.w - 24, 58, { r: 10, fill: lit ? 'rgba(255,74,64,.18)' : '#0A1424', stroke: lit ? C.refuse : '#4C6592', lw: lit ? 3 : 1.5, glow: lit ? 14 : 0, dash: lit ? null : [8, 7] });
      T(ctx, 'mặc định: chặn', 312, yc, { px: 30, w: 700, color: C.refuse, align: 'l', id: 'rdef' });
      T(ctx, 'DEFAULT DENY', 840, yc, { kind: 'mono', px: 30, w: 700, color: C.refuse, align: 'r', a: ramp(t, t_dd - .1, t_dd + .2), id: 'rdd' });
      ctx.restore();
    }
    // con trỏ + dấu ✗ ở lề trái
    for (const s of sc) {
      if (!(t >= s.t0 && t < s.end)) continue;
      const aa2 = ramp(t, s.t0, s.t0 + .12) * (1 - ramp(t, s.end - .15, s.end));
      let yp = rowY(slotOf(s.st[0][1] === 'ins' ? 'ins' : 'r0', t)) ;
      let cur = s.st.findIndex(x => t < x[0]); if (cur < 0) cur = s.st.length - 1;
      const ys = s.st.map(x => rowY(slotOf(x[1], t)));
      const prevT = cur ? s.st[cur - 1][0] : s.t0 + .0, prevY = cur ? ys[cur - 1] : ys[0] - 0;
      const u = ease.io(clamp((t - (cur ? s.st[cur - 1][0] : s.t0)) / Math.max(.08, s.st[cur][0] - (cur ? s.st[cur - 1][0] : s.t0 + .05) - .02)));
      const yy = cur ? lerp(prevY, ys[cur], u) : ys[0];
      s.st.forEach(([tt, ref, m], j) => { if (t >= tt && !m) cross(ctx, 244, ys[j], 9, '#8396B8', 4, aa2); if (t >= tt && m) tick(ctx, 244, ys[j], 10, '#FFFFFF', 5, aa2); });
      const last = s.st[s.st.length - 1];
      if (!(t >= last[0] && last[2])) { ctx.save(); ctx.globalAlpha *= aa2; ctx.fillStyle = C.amber; ctx.beginPath(); ctx.moveTo(236, yy - 11); ctx.lineTo(260, yy); ctx.lineTo(236, yy + 11); ctx.closePath(); ctx.fill(); ctx.restore(); }
    }
    // đường tới máy chủ + máy chủ
    const flow = (() => {
      let f = null;
      if (t >= t_p1m + .1 && t < t_p2) f = 'allow'; if (t >= t_p2c - .2 && t < t_ins) f = 'deny'; if (t >= t_flip + .1 && t < t_ret) f = 'allow'; if (t >= t_def + .35 && t < t_end5) f = 'deny';
      return f;
    })();
    const ca = f2 => f2 ? 1 : .55;
    arrow(ctx, CX, TBL.bot + 8, CX, SRV.cy - SRV.h / 2 - 8, { color: flow === 'allow' ? C.clear : flow === 'deny' ? '#5B2A2A' : '#4B6488', lw: 5, head: 18, dash: flow ? null : [6, 8] });
    if (flow === 'deny') cross(ctx, CX, (TBL.bot + SRV.cy - SRV.h / 2) / 2, 12, C.refuse, 6);
    if (flow === 'allow') { const u = (t * 2) % 1; ctx.save(); ctx.fillStyle = C.clear; ctx.shadowColor = C.clear; ctx.shadowBlur = 12; ctx.beginPath(); ctx.arc(CX, lerp(TBL.bot + 12, SRV.cy - SRV.h / 2 - 12, u), 6, 0, 7); ctx.fill(); ctx.restore(); }
    plate(ctx, CX - SRV.w / 2, SRV.cy - SRV.h / 2, SRV.w, SRV.h, { r: 14, fill: '#060C17', stroke: '#35507A', lw: 2.5 });
    xrayServer(ctx, CX - SRV.w / 2 + 62, SRV.cy, 64, 62);
    T(ctx, 'máy chủ', CX - SRV.w / 2 + 120, SRV.cy - 20, { px: 30, w: 600, color: C.dim, align: 'l', id: 'srv1' });
    T(ctx, ONS.server, CX - SRV.w / 2 + 120, SRV.cy + 22, { kind: 'mono', px: 30, w: 700, color: '#FFFFFF', align: 'l', id: 'srv2' });
    // chip hai kết quả (nhịp 2)
    const ca1 = fade(t, k('b2_cho') - .2, k('b2_cho') + .15, t_an0 - .1, t_an0 + .3), ca2 = fade(t, k('b2_chan') - .2, k('b2_chan') + .15, t_an0 - .1, t_an0 + .3);   // (chip ở y 1165, thẻ giải phẫu ở y 335–600: khác vùng)
    for (const [a, x, lab, col, ax] of [[ca1, 220, 'CHO PHÉP', C.clear, 300], [ca2, 570, 'CHẶN', C.refuse, 780]]) if (a > .01) {
      ctx.save(); ctx.globalAlpha *= a;
      arrow(ctx, ax, TBL.bot + 8, ax, 1150, { color: col, lw: 5, head: 16 });
      plate(ctx, x, 1165, 290, 58, { r: 12, fill: rgba(col === C.clear ? [96, 232, 140] : [255, 74, 64], .12), stroke: col, lw: 3, glow: 12 });
      T(ctx, lab, x + 145, 1194, { px: 32, w: 700, color: col, id: 'chip' + lab });
      ctx.restore();
    }
    // dòng kết quả
    for (const [a0, a1, slot, parts] of STAMPS) {
      const a = fade(t, a0, a0 + .18, a1 - .18, a1); if (a <= .01) continue;
      if (slot === 'Q') {
        const w1 = measure(ctx, '?', { px: 46, w: 700 }), w2 = measure(ctx, 'CHO QUA hay CHẶN', { px: 46, w: 700 }), gp = 16, xl = CX - (w1 + gp + w2) / 2;
        T(ctx, '?', xl, 1195, { px: 46, w: 700, color: C.amber, align: 'l', a, id: 'q1' }); T(ctx, 'CHO QUA hay CHẶN', xl + w1 + gp, 1195, { px: 46, w: 700, align: 'l', a, id: 'q2' });
      } else pieces(ctx, parts, CX, slot === 'A' ? SA : SB, a);
    }
  }

  // ───────── CẢNH 2 · stateless / stateful (nhịp 6)
  const S2 = { a: [220, 360, 640, 250], b: [220, 660, 640, 460] };
  function drawStates(ctx, t) {
    const t0 = k('beat6');
    const cam = ramp(t, t0 - .4, t0 + .9, ease.out), z = lerp(.95, 1, cam);
    ctx.save(); ctx.translate(CX, 760); ctx.scale(z, z); ctx.translate(-CX, -760);
    const hl = ramp(t, k('b6_mohinh') - .1, k('b6_mohinh') + .3);
    const aA = ramp(t, k('b6_hai') - .1, k('b6_hai') + .3), aB = ramp(t, k('b6_hai') + .1, k('b6_hai') + .5);
    // thẻ A
    ctx.save(); ctx.globalAlpha *= aA;
    plate(ctx, ...S2.a, { r: 16, fill: '#070E1B', stroke: hl > .5 ? C.mach : '#35507A', lw: 2.5 + 2 * hl, glow: 18 * hl });
    T(ctx, 'STATELESS', CX, 412, { px: 40, w: 700, color: '#FFFFFF', a: ramp(t, k('b6_sl') - .05, k('b6_sl') + .2), id: 's_t' });
    T(ctx, 'không theo dõi trạng thái luồng', CX, 468, { px: 30, w: 600, color: C.text, a: ramp(t, k('b6_sl') + .3, k('b6_sl') + .6), id: 's_l' });
    const da = ramp(t, k('b6_sl') + .9, k('b6_sl') + 1.3);
    ctx.save(); ctx.globalAlpha *= da;
    xrayPacket(ctx, 360, 545, 96, 64, { seed: 3 });
    arrow(ctx, 425, 545, 490, 545, { color: C.dim, lw: 4, head: 14 });
    for (const dy of [-22, 0, 22]) { ctx.fillStyle = '#35507A'; rr(ctx, 505, 545 + dy - 5, 70, 10, 5); ctx.fill(); }
    arrow(ctx, 590, 545, 655, 545, { color: C.dim, lw: 4, head: 14 });
    xrayPacket(ctx, 720, 545, 96, 64, { seed: 5 });
    ctx.restore(); ctx.restore();
    // thẻ B
    ctx.save(); ctx.globalAlpha *= aB * (1 - .55 * hl);
    plate(ctx, ...S2.b, { r: 16, fill: '#070E1B', stroke: '#35507A', lw: 2.5 });
    T(ctx, 'STATEFUL', CX, 712, { px: 40, w: 700, color: '#FFFFFF', a: ramp(t, k('b6_sf') - .05, k('b6_sf') + .2), id: 'f_t' });
    T(ctx, 'theo dõi kết nối,', CX, 768, { px: 30, w: 600, a: ramp(t, k('b6_sf') + .35, k('b6_sf') + .65), id: 'f_l1' });
    T(ctx, 'chặn gói lệch trạng thái', CX, 810, { px: 30, w: 600, a: ramp(t, k('b6_chan') - .1, k('b6_chan') + .2), id: 'f_l2' });
    // sơ đồ khái niệm: bảng trạng thái (3 dòng) + gói lệch bị chặn
    const dd = ramp(t, k('b6_sf') + 1.0, k('b6_sf') + 1.5);
    ctx.save(); ctx.globalAlpha *= dd;
    plate(ctx, 380, 850, 320, 150, { r: 12, fill: '#091426', stroke: '#2B4468', lw: 2 });
    for (let i = 0; i < 3; i++) {
      const y = 880 + i * 44; ctx.fillStyle = i === 1 ? C.mach : '#3A557E'; ctx.beginPath(); ctx.arc(420, y, 8, 0, 7); ctx.fill();
      ctx.strokeStyle = i === 1 ? C.mach : '#3A557E'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(445, y); ctx.lineTo(i === 1 ? 600 : 560, y); ctx.stroke();
      ctx.beginPath(); ctx.arc(660, y, 7, 0, 7); ctx.stroke();
    }
    ctx.restore();
    const ma = ramp(t, k('b6_chan') + .3, k('b6_chan') + .7);
    ctx.save(); ctx.globalAlpha *= ma;
    xrayPacket(ctx, 540, 1070, 96, 64, { seed: 7 });
    arrow(ctx, 540, 1030, 540, 1008, { color: C.amber, lw: 4, head: 12 }); cross(ctx, 540, 1022, 12, C.refuse, 5);
    ctx.restore();
    ctx.restore(); ctx.restore();
    T(ctx, 'Mô hình trong video: stateless', CX, 1190, { px: 34, w: 700, color: C.mach, a: hl, id: 's_cap' });
  }

  // ───────── CẢNH 3 · firewall trên máy (nhịp 7)
  const camB = new Cam([[0, 540, 700, 1.5, 'io'], [k('beat7') + 1.3, 540, 700, 1.5, 'l'], [k('b7_goi') - .1, 540, 700, 1.0, 'io']]);
  function drawHost(ctx, t) {
    const t0 = k('beat7');
    ctx.save(); camB.apply(ctx, t);
    belt(ctx, 380, 560, 320, 280, 0, 0);
    const sa = ramp(t, t0 + .1, t0 + .5);
    xrayServer(ctx, CX, 700, 240, 200, { a: sa });
    // vòng bên trong (host-based): xanh lục "đã qua"
    const ri = ramp(t, k('b7_may') - .1, k('b7_may') + .5, ease.out);
    ctx.save(); ctx.globalAlpha *= ri; rr(ctx, CX - 190, 700 - 160, 380, 320, 24); ctx.strokeStyle = C.clear; ctx.lineWidth = 6; ctx.shadowColor = C.clear; ctx.shadowBlur = 18; ctx.stroke(); ctx.restore();
    // vòng ngoài (firewall mạng): đứt nét xanh nhạt
    const ro = ramp(t, k('b7_goi') - .6, k('b7_goi') + .2);
    ctx.save(); ctx.globalAlpha *= ro; rr(ctx, CX - 300, 700 - 260, 600, 520, 34); ctx.setLineDash([22, 14]); ctx.strokeStyle = C.mach; ctx.lineWidth = 5; ctx.stroke(); ctx.restore();
    ctx.restore();
    const z = camB.at(t).z, ta = ramp(t, k('b7_hb') - .1, k('b7_hb') + .25), tb = ramp(t, k('b7_them') - .1, k('b7_them') + .25);
    T(ctx, 'FIREWALL TRÊN MÁY (host-based)', CX, 395, { px: 32, w: 700, color: C.clear, a: ta, id: 'h_t' });
    T(ctx, 'thêm một lớp bảo vệ', CX, 1030, { px: 36, w: 700, color: '#FFFFFF', a: tb, id: 'h_b' });
    if (tb > .01) { arrow(ctx, 330, 1000, 330, 970, { color: C.clear, lw: 0, head: 0, a: 0 }); }
  }

  // ───────── CẢNH 4 · giới hạn: dữ liệu mã hoá (nhịp 8)
  const camC = new Cam([[0, 540, 700, 1.0, 'io'], [k('beat8') + .5, 540, 700, 1.0, 'l'], [k('b8_dl') + 1.2, 540, 700, 1.12, 'io']]);
  function drawLimit(ctx, t) {
    const t0 = k('beat8'), pw = 440, ph = 300;
    ctx.save(); camC.apply(ctx, t);
    const sa = ramp(t, t0 + .1, t0 + .45);
    const scanY = lerp(700 - ph / 2 - 10, 700 + ph / 2 + 10, ramp(t, k('b8_nhung') + .4, k('b8_kt') + .2, ease.lin));
    const lock = ramp(t, k('b8_dl') - .1, k('b8_mh') + .5);
    ctx.save(); ctx.globalAlpha *= sa;
    plate(ctx, CX - pw / 2 - 20, 700 - ph / 2 - 20, pw + 40, ph + 40, { r: 18, fill: '#060C17', stroke: lock > .5 ? C.line : C.mach, lw: 3, glow: 8 });
    ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, scanY); ctx.clip(); xrayPacket(ctx, CX, 700, pw, ph, { lock, seed: 4 }); ctx.restore();
    ctx.save(); ctx.beginPath(); ctx.rect(0, scanY, W, H); ctx.clip(); xrayPacket(ctx, CX, 700, pw, ph, { mode: 'grey', seed: 4 }); ctx.restore();
    if (t < k('b8_kt') + .5) { ctx.fillStyle = 'rgba(160,220,255,.95)'; ctx.shadowColor = C.mach; ctx.shadowBlur = 14; ctx.fillRect(CX - pw / 2 - 20, scanY - 1.5, pw + 40, 3); }
    // ổ khoá (vẽ bằng nét) khi dữ liệu đã mã hoá
    if (lock > .02) { ctx.save(); ctx.globalAlpha *= lock; const lx = CX, ly = 735; ctx.fillStyle = '#9FB2D0'; rr(ctx, lx - 38, ly - 4, 76, 62, 8); ctx.fill(); ctx.strokeStyle = '#9FB2D0'; ctx.lineWidth = 9; ctx.beginPath(); ctx.arc(lx, ly - 4, 22, Math.PI, 0); ctx.stroke(); ctx.fillStyle = '#0A1220'; ctx.beginPath(); ctx.arc(lx, ly + 22, 8, 0, 7); ctx.fill(); ctx.restore(); }
    // dấu ✓ khi đầu gói kiểm tra được
    const ck = ramp(t, k('b8_kt') + .15, k('b8_kt') + .45);
    if (ck > .01) { const bx = CX + pw / 2 - 76, by = 700 - ph / 2 + 40; ctx.save(); ctx.globalAlpha *= ck; ctx.fillStyle = '#060C17'; ctx.strokeStyle = C.clear; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(bx, by, 28, 0, 7); ctx.fill(); ctx.stroke(); ctx.restore(); tick(ctx, bx, by, 13, C.clear, 6, ck); }   // huy hiệu ✓ nằm TRONG khung gói (không kéo tâm cụm, không chạm viền)
    ctx.restore(); ctx.restore();
    T(ctx, 'GIỚI HẠN:', CX, 375, { px: 36, w: 700, color: C.amber, a: ramp(t, k('b8_hq') - .5, k('b8_hq') - .2), id: 'l_t' });
    const la = ramp(t, k('b8_hq') - .15, k('b8_hq') + .2);
    T(ctx, 'chỉ hiệu quả với lưu lượng', CX, 430, { px: 32, w: 600, a: la, id: 'l_1' });
    T(ctx, 'kiểm tra được', CX, 484, { px: 32, w: 600, a: la, id: 'l_2' });
    const lb = ramp(t, k('b8_va') + .0, k('b8_va') + .35);
    T(ctx, 'không đọc được dữ liệu', CX, 985, { px: 32, w: 600, a: lb, id: 'l_3' });
    T(ctx, 'ứng dụng đã mã hoá', CX, 1040, { px: 32, w: 600, a: lb, id: 'l_4' });
  }

  // ───────── CẢNH 5 · ghi nhớ (nhịp 9 + outro)
  const camD = new Cam([[0, 540, 700, 1.0, 'io']]);
  function drawRecap(ctx, t) {
    const t0 = k('beat9'), zz = lerp(1.1, 1, ramp(t, t0 - .3, t0 + 1.2, ease.out));
    ctx.save(); ctx.translate(CX, 700); ctx.scale(zz, zz); ctx.translate(-CX, -700);
    const ys = [400, 620, 840], tt = [k('b9_nho') + .35, k('b9_khong') - .15, k('b9_lop') - .15];
    for (let i = 0; i < 3; i++) {
      const a0 = ramp(t, t0 + .2 + i * .15, t0 + .6 + i * .15), a = ramp(t, tt[i], tt[i] + .3);
      ctx.save(); ctx.globalAlpha *= a0;
      plate(ctx, 220, ys[i], 640, 160, { r: 16, fill: '#070E1B', stroke: a > .5 ? (i === 2 ? C.amber : C.mach) : '#243857', lw: 2.5 + a, glow: a > .5 ? 12 : 0 });
      if (i < 2) arrow(ctx, CX, ys[i] + 164, CX, ys[i] + 216, { color: '#4B6488', lw: 5, head: 16 });
      ctx.restore();
    }
    const L1 = [{ txt: 'RULE', color: C.mach }, { arrow: true, color: C.mach }, { txt: 'khớp thì theo rule' }];
    const L2 = [{ txt: 'không khớp' }, { arrow: true, color: C.mach }, { txt: 'mặc định' }];
    ctx.save(); ctx.globalAlpha *= ramp(t, tt[0], tt[0] + .3); pieces(ctx, L1, CX, ys[0] + 80, 1, 36); ctx.restore();
    ctx.save(); ctx.globalAlpha *= ramp(t, tt[1], tt[1] + .3); pieces(ctx, L2, CX, ys[1] + 80, 1, 36); ctx.restore();
    T(ctx, 'một lớp bảo vệ', CX, ys[2] + 80, { px: 38, w: 700, color: C.amber, a: ramp(t, tt[2], tt[2] + .3), id: 'r3' });
    ctx.restore();
    const o0 = k('beat10');
    T(ctx, 'Giọng đọc tạo bằng TTS (AI)', CX, 1130, { px: 30, w: 400, color: C.dim, a: ramp(t, o0 + .1, o0 + .5), id: 'tts' });
  }

  // ───────── phụ đề (đĩa tối cố định ở đáy khung, thanh trắng mép trái, ≤ 2 dòng × 30 ký tự, đáy ≤ y 1440)
  const subs = CUES.map(c => ({ t0: c.t0, t1: c.t1, text: c.text.replace(/ /g, ' ') }));
  function drawSub(ctx, t) {
    const s = subs.find(s => t >= s.t0 && t < s.t1); if (!s) return;
    const a = Math.min(1, (t - s.t0) / .12, (s.t1 - t) / .12), rows = s.text.split('\n');
    const wd = Math.max(...rows.map(r => measure(ctx, r, { px: 40, w: 600 }))) + 72, h = 36 + rows.length * 58, y0 = 1440 - h;
    ctx.save(); ctx.globalAlpha = a * .94; plate(ctx, CX - wd / 2, y0, wd, h, { r: 14, fill: '#050B16', stroke: '#2A3E5C', lw: 1.5 }); ctx.fillStyle = '#FFFFFF'; ctx.fillRect(CX - wd / 2 + 10, y0 + 12, 4, h - 24); ctx.fillRect(CX + wd / 2 - 14, y0 + 12, 4, h - 24); ctx.restore();   // thanh trắng hai bên: mực của đĩa đối xứng quanh x=540
    rows.forEach((r, i) => T(ctx, r, CX, y0 + 18 + 29 + i * 58, { px: 40, w: 600, a, id: 'sub' + i }));
  }
  function drawFlag(ctx, t) {
    const s = 'Ví dụ giả định, mô hình đơn giản', w = measure(ctx, s, { px: 30, w: 600 }) + 56, pu = ramp(t, k('b1_vd') - .1, k('b1_vd') + .2) * (1 - ramp(t, k('b1_vd') + .9, k('b1_vd') + 1.5));
    plate(ctx, CX - w / 2, 262, w, 52, { r: 12, fill: '#16100A', stroke: C.amber, lw: 2 + pu * 2, glow: 8 + 14 * pu });
    T(ctx, s, CX, 288, { px: 30, w: 600, color: C.amber, id: 'flag' });
  }

  // ───────── sự kiện âm thanh khác (mix.py đọc events.json)
  ev(k('b1_3306'), 'flag'); ev(t_ins, 'relay'); ev(t_ins + .35, 'relay'); ev(t_ret, 'relay');
  for (const [lab, , , t0] of anat) ev(t0, 'chip'); ev(k('b3_chieu'), 'chip'); ev(k('b3_vao'), 'chip'); ev(k('b3_ra'), 'chip');
  for (let i = 0; i < 3; i++) ev(k('b2_rule') - .05 + i * .35, 'beep', { i });
  ev(k('b2_cho'), 'chip'); ev(k('b2_chan'), 'chip');
  for (const [a0, , slot] of STAMPS) if (slot !== 'Q') ev(a0 + .05, 'stamp');
  ev(t_dd, 'alarm'); ev(t_nist, 'chip'); ev(k('b5_nc'), 'chip'); ev(k('b5_chan2'), 'chip');
  for (const n of ['b6_hai', 'b6_sl', 'b6_sf', 'b6_chan', 'b6_mohinh']) ev(k(n), 'chip');
  ev(k('b6_sl') + .9, 'chip'); ev(k('b6_sf') + 1.0, 'chip');
  ev(k('beat7') + 1.3, 'servo', { d: +(k('b7_goi') - .1 - (k('beat7') + 1.3)).toFixed(2) }); ev(k('b7_may'), 'chip'); ev(k('b7_goi') - .6, 'chip'); ev(k('b7_hb'), 'stamp'); ev(k('b7_them'), 'stamp');
  ev(k('beat8') + .5, 'servo', { d: 1.9 }); ev(k('b8_nhung') + .4, 'scanOn', { d: +(k('b8_kt') + .2 - (k('b8_nhung') + .4)).toFixed(2) }); ev(k('b8_hq'), 'stamp'); ev(k('b8_kt') + .15, 'clear'); ev(k('b8_dl') + .8, 'lock'); ev(k('b8_va'), 'stamp');
  for (let i = 0; i < 3; i++) ev(k('beat9') + .2 + i * .15, 'chip');
  ev(k('b9_nho') + .35, 'stamp'); ev(k('b9_khong') - .15, 'stamp'); ev(k('b9_lop') - .15, 'stamp'); ev(k('beat10') + .1, 'chip'); ev(DUR - 1.2, 'standby');
  ev(0, 'cues', { S1: [+(t_dd - .46).toFixed(3), +(t_dd - .01).toFixed(3)], S2: [+(k('b8_dl') - .13).toFixed(3), +(k('b8_dl') + .32).toFixed(3)] });

  // ───────── chuyển cảnh: đường quét X-quang chạy từ phải sang trái; cảnh cũ giữ nguyên bên trái, cảnh mới hiện sau đường quét
  const SCENES = [
    { a: 0, fn: drawConsole }, { a: k('beat6'), fn: drawStates }, { a: k('beat7'), fn: drawHost }, { a: k('beat8'), fn: drawLimit }, { a: k('beat9'), fn: drawRecap },
  ];
    // cửa sổ chuyển: [bắt đầu, kết thúc] quanh đầu mỗi nhịp 6..9
  const TW = [k('beat6'), k('beat7'), k('beat8'), k('beat9')].map(b => [b - .12, b + .28]);   // cảnh cũ đứng yên tại đầu cửa sổ; cảnh mới chạy theo giờ thật phía sau đường quét
  TW.forEach(([a, b], i) => { ev(a, 'sweep', { d: +(b - a).toFixed(2) }); });
  function sceneAt(t) { let i = 0; SCENES.forEach((s, j) => { if (t >= TW[j - 1]?.[0]) i = j; }); return i; }
  function inTW(t) { for (let i = 0; i < TW.length; i++) if (t >= TW[i][0] && t < TW[i][1]) return i; return -1; }
  const bgFX = (ctx, t) => backdrop(ctx, t);

  function render(ctx, t) {
    BOXES.length = 0;
    ctx.save(); ctx.clearRect(0, 0, W, H); bgFX(ctx, t);
    const w = inTW(t);
    if (w < 0) {
      let i = 0; for (let j = 0; j < SCENES.length; j++) if (t >= (j ? TW[j - 1][1] : 0)) i = j;
      SCENES[i].fn(ctx, t);
    } else {
      const u = ease.io((t - TW[w][0]) / (TW[w][1] - TW[w][0])), xs = W * (1 - u);
      const next = SCENES[w + 1].fn, prev = SCENES[w].fn;
      ctx.save(); ctx.beginPath(); ctx.rect(0, 0, xs, H); ctx.clip(); prev(ctx, TW[w][0] - .001); ctx.restore();
      ctx.save(); ctx.beginPath(); ctx.rect(xs, 0, W - xs, H); ctx.clip(); bgFX(ctx, t); next(ctx, t); ctx.restore();
      const g = ctx.createLinearGradient(xs, 0, xs + 90, 0); g.addColorStop(0, 'rgba(124,200,255,.35)'); g.addColorStop(1, 'rgba(124,200,255,0)');
      ctx.fillStyle = g; ctx.fillRect(xs, 0, 90, H); ctx.fillStyle = 'rgba(190,235,255,.95)'; ctx.shadowColor = C.mach; ctx.shadowBlur = 16; ctx.fillRect(xs - 1.5, 0, 3, H);
    }
    ctx.restore();
    overlayFX(ctx, t);
    drawFlag(ctx, t);
    if (!Q.has('nosub')) drawSub(ctx, t);
  }
  return { dur: DUR, render, ev: EV.sort((a, b) => a.t - b.t), subs, boxes: BOXES };
}
