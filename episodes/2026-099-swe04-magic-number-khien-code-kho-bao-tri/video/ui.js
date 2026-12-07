// ui.js — SWE-04: giao diện vẽ lại bằng HTML/CSS (trình soạn code + terminal chung, không tên sản phẩm). Toạ độ thế giới = toạ độ khung 1080×1920, trục x=540.
export const G = {
  win: { x: 180, y: 420, w: 720, h: 870 }, title: { y: 420, h: 52 }, tabs: { y: 472, h: 46 }, P: 518, bottom: 1290,
  CW: 16.8, LH: 46, TLH: 38, X0: 208, XR: 880,                       // JetBrains Mono 28 px: bề rộng ký tự = 0,6 em; mép phải chữ ≤ 886
  col: { ed: '#F8F9FC', ed2: '#E9ECF4', line: '#D3D9E8', txt: '#1F2430', mut: '#5B6479', dim: '#8A93A8', ok: '#1A7F37', okHi: '#2DA44E', err: '#D1242F', warn: '#9A6700', amber: '#FFC857',
    term: '#1B1F2A', term2: '#12151D', tt: '#E6E9F2', tm: '#8C93A8', tok: '#7EE787', terr: '#FF7B72', blue: '#0550AE' },
};
const C = G.col;
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
export const box = (x, y, w, h, st, inner = '', at = '') => `<div ${at} style="position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${h}px;${st}">${inner}</div>`;
const txt = (x, y, w, h, st, s, id, extra = '') => box(x, y, w, h, `line-height:${h}px;white-space:nowrap;${st}`, s, `data-t="${id}" ${extra}`);
const INTER = 'font-family:Inter,sans-serif;font-weight:500;';
const MONO = 'white-space:pre;font-family:JBMono,monospace;font-variant-ligatures:none;font-feature-settings:&quot;liga&quot; 0,&quot;calt&quot; 0;letter-spacing:.01px;font-weight:500;';

// ───── bọc chữ mềm (soft-wrap như trình soạn code thật): ngắt ở dấu cách, dòng nối thụt 0 (dùng padding), không cắt chữ
export function wrap(text, lim = 40) {
  const words = text.split(' '); const out = []; let cur = '';
  for (const w of words) { const t = cur ? cur + ' ' + w : w; if (t.length <= lim || !cur) cur = t; else { out.push(cur); cur = w; } }
  out.push(cur); if (out.join(' ') !== text) throw new Error('wrap mất chữ: ' + text); return out;
}
// ───── tô màu Python (đủ cho các dòng của tập): trả về [{s,e,c,b}]
const KW = /^(return|def|from|import|if|print)$/;
function tokenize(line, acc) {
  const T = []; const re = /(f?"[^"]*")|(\b\d+\b)|(\b[A-Z][A-Z0-9_]{3,}\b)|(\b[A-Za-z_]\w*\b)(?=\()|(\b[A-Za-z_]\w*\b)|(\s+)|(.)/g; let m;
  while ((m = re.exec(line))) {
    const s = m.index, e = s + m[0].length; let c = '#24292F', b = 0;
    if (m[1]) c = '#0A3069'; else if (m[2]) c = C.blue; else if (m[3]) { c = acc ? C.ok : '#953800'; b = acc ? 1 : 0; } else if (m[4]) c = '#6639BA'; else if (m[5]) c = KW.test(m[5]) ? '#CF222E' : /^(Final|timedelta)$/.test(m[5]) ? '#6639BA' : '#24292F'; else if (m[7]) c = '#57606A';
    T.push({ s, e, c, b });
  }
  return T;
}
// marks: [{i0,i1,st,id,rep}] — st: kiểu nền; rep: chữ thay thế cùng độ dài
const MST = {
  glow: 'background:rgba(255,193,7,.55);border-radius:6px;box-shadow:0 0 0 3px rgba(255,193,7,.55);',
  sel: 'background:#B6D4FE;border-radius:4px;box-shadow:0 0 0 2px #B6D4FE;',
  err: 'background:#FFD8D3;color:#CF222E;font-weight:700;border-radius:6px;box-shadow:0 0 0 3px #FFD8D3;',
  ok: 'background:rgba(45,164,78,.28);border-radius:6px;box-shadow:0 0 0 3px rgba(45,164,78,.28);',
  wavy: 'text-decoration:underline wavy #D4A72C;text-decoration-thickness:3px;text-underline-offset:6px;',
};
export function code(line, o = {}) {
  const T = tokenize(line, o.acc), M = (o.marks || []).filter(m => m.st !== null); let h = '';
  const cuts = new Set([0, line.length]); for (const m of M) { cuts.add(m.i0); cuts.add(m.i1); } for (const t of T) { cuts.add(t.s); cuts.add(t.e); }
  const xs = [...cuts].sort((a, b) => a - b);
  for (let i = 0; i < xs.length - 1; i++) {
    const a = xs[i], b = xs[i + 1], t = T.find(t => t.s <= a && a < t.e), m = M.find(m => m.i0 <= a && a < m.i1);
    let s = line.slice(a, b); if (m && m.rep != null) s = m.rep.slice(a - m.i0, b - m.i0);
    const st = `color:${t ? t.c : '#24292F'};${t && t.b ? 'font-weight:700;' : ''}${m && m.st ? (MST[m.st] || m.st) : ''}`;
    h += `<span ${m && m.id && a === m.i0 ? `data-a="${m.id}"` : ''} style="${st}">${esc(s)}</span>`;
  }
  return h;
}
const CODE = (x, y, w, st, html, id, extra = '') => txt(x, y, w, G.LH, MONO + 'font-size:28px;' + st, html, id, extra);

// ───── nền, cửa sổ, thanh tiêu đề, tab
export function wallpaper() {
  return box(0, 0, 1080, 1920, 'background:linear-gradient(170deg,#0F2A3F 0%,#1C3358 48%,#3A2C63 100%)') +
    box(-260, 1180, 980, 980, 'border-radius:50%;background:radial-gradient(circle,rgba(110,120,255,.30),transparent 66%)') +
    box(480, -300, 980, 980, 'border-radius:50%;background:radial-gradient(circle,rgba(70,200,210,.22),transparent 66%)');
}
export function windowFrame(S) {
  const w = G.win; let h = '';
  h += box(w.x, w.y, w.w, w.h, `background:${C.ed};border-radius:22px;border:2px solid #AAB3CC;box-sizing:border-box;box-shadow:0 44px 100px rgba(0,0,0,.55),0 6px 18px rgba(0,0,0,.35)`);
  h += box(w.x + 2, w.y + 2, w.w - 4, 50, `background:${C.ed2};border-radius:20px 20px 0 0;border-bottom:1px solid ${C.line};box-sizing:border-box`);
  h += [0, 1, 2].map(i => box(w.x + 24 + i * 28, w.y + 18, 16, 16, `border-radius:50%;background:${['#FF8A80', '#FFD166', '#7FD99A'][i]}`)).join('');
  h += txt(w.x + 120, w.y, w.w - 240, 52, INTER + `font-size:30px;font-weight:600;color:${C.mut};text-align:center`, S.title, 'wtitle');
  // thanh tab
  const t = G.tabs;
  h += box(w.x + 2, t.y, w.w - 4, t.h, `background:${C.ed2};border-bottom:1px solid ${C.line};box-sizing:border-box`);
  const on = S.tabActive, tabs = [['demo.py', 200, 150, 1], ['final_runtime.py', 358, 282, S.tab2]];
  tabs.forEach(([name, x, ww, op], i) => {
    if (!(op > 0)) return; const act = on === i;
    h += box(x, t.y + 6, ww, t.h - 6, `background:${act ? C.ed : 'transparent'};border-radius:10px 10px 0 0;border-top:3px solid ${act ? '#6E56CF' : 'transparent'};box-sizing:border-box;opacity:${op}`) +
      txt(x, t.y + 6, ww, t.h - 6, INTER + `font-size:30px;text-align:center;color:${act ? C.txt : C.mut};opacity:${op}`, name, 'tab' + i);
  });
  return h;
}
const chip = (text, kind, op, y) => {
  const st = { before: `background:#E4E8F2;color:#3B4560`, after: `background:#FFEFC2;color:#6B4A00`, quote: `background:#E9E3FF;color:#4A2FA3`, rule: `background:#E4E8F2;color:#3B4560` }[kind];
  return box(180, y, 720, 44, `display:flex;justify-content:center;align-items:center;opacity:${op}`, `<span data-t="chip" style="${INTER}font-size:30px;font-weight:600;line-height:44px;height:44px;padding:0 22px;border-radius:22px;white-space:nowrap;${st}">${text}</span>`);
};

// ───── vùng soạn code: các cảnh
function bandRow(y, a, col, anchor) { return box(192, y, 700, G.LH, `background:${col};opacity:${a};border-radius:8px`, '', anchor ? `data-a="${anchor}"` : ''); }
const P = G.P;
export function scene(S) {
  const e = S.ed; let h = '';
  const o = k => (e[k] || {}).op || 0;
  // ── nhịp 1–2: ba khối (nhãn + một dòng) ─────────────────────
  if (o('b3') > 0) {
    const b = e.b3, op = b.op, LABELS = ['điều kiện', 'thông báo', 'hạn'];
    h += `<div style="opacity:${op}">`;
    if (b.chip) h += chip(b.chip.text, b.chip.kind, b.chip.op, P + 14);
    const lines = S.lines.before;           // ba dòng "trước khi sửa" (14) — onscreen.json
    for (let i = 0; i < 3; i++) {
      const cd = P + 68 + i * 162, ly = cd + 8, cy = cd + 96, st = b.st[i];
      h += box(190, cd, 704, 150, `background:#EEF1F8;border:1px solid ${C.line};border-radius:14px;box-sizing:border-box`);
      h += txt(G.X0, ly, 300, 34, INTER + `font-size:30px;font-weight:600;color:${C.mut};opacity:${b.lab[i]}`, LABELS[i], 'lab' + i);
      h += bandRow(cy, b.band[i][0], b.band[i][1], 'l' + i);
      const text = lines[i], i0 = text.search(/14/), rep = b.val[i];
      h += CODE(G.X0, cy, 690, '', code(text, { marks: [{ i0, i1: i0 + 2, st, rep, id: 'n' + i }] }), 'code' + i);
    }
    if (b.sot > 0) h += txt(708, P + 68 + 2 * 162 + 8, 170, 34, INTER + `font-size:30px;font-weight:700;color:${C.err};text-align:right;opacity:${b.sot}`, '✗ sót', 'sot');
    h += `</div>`;
  }
  // ── nhịp 4: đặt tên, ba chỗ cùng đọc ────────────────────────
  if (o('rn') > 0) {
    const r = e.rn, op = r.op, y0 = P + 22, ys = i => P + 104 + i * 112;
    h += `<div style="opacity:${op}">`;
    // mũi tên vẽ trước (vật thể vẽ sau): thân ngang từ dòng hằng tới x=872, ba nhánh xuống ba chỗ dùng
    const arr = r.arr; let sv = `<svg style="position:absolute;left:0;top:0" width="1080" height="1920" viewBox="0 0 1080 1920" fill="none" stroke="${C.ok}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round">`;
    const ax = 872, cy0 = y0 + 23;
    if (arr[0] > 0) sv += `<path d="M${G.X0 + 24 * G.CW + 14} ${cy0} H${ax}" pathLength="1" stroke-dasharray="1" stroke-dashoffset="${1 - Math.min(1, arr[0] * 1.2)}" opacity="${arr[0] > 0 ? 1 : 0}"/>`;
    for (let i = 0; i < 3; i++) if (arr[i] > 0) {
      const yy = ys(i) + 23, p = arr[i];
      sv += `<path d="M${ax} ${i === 0 ? cy0 : ys(i - 1) + 23} V${yy} H838" pathLength="1" stroke-dasharray="1" stroke-dashoffset="${1 - p}"/>` + (p > .85 ? `<path d="M850 ${yy - 9} L838 ${yy} L850 ${yy + 9}"/>` : '');
    }
    h += sv + '</svg>';
    // dòng hằng
    const cs = r.constText;
    h += bandRow(y0, 0, 'transparent', 'cst');
    h += CODE(G.X0, y0, 520, '', code(cs, { acc: 1 }), 'const');
    if (r.caret) h += box(G.X0 + r.caret.col * G.CW - 1, y0 + 8, 3, G.LH - 16, `background:${C.txt};opacity:${r.caret.on}`);
    if (r.constBand > 0) h += box(192, y0, 700, G.LH, `background:rgba(45,164,78,${.16 * r.constBand});border-radius:8px;z-index:0`);
    for (let i = 0; i < 3; i++) {
      const s = r.slots[i], y = ys(i), name = s.rep >= .5, ls = name ? S.lines.b2[i] : [S.lines.a[i]];
      h += bandRow(y, name ? .0 : 0, 'transparent', 'sl' + i);
      if (s.glow > 0) h += box(192, y, 700, G.LH * ls.length, `background:rgba(45,164,78,${.16 * s.glow});border-radius:8px`);
      ls.forEach((L, k) => {
        const li = name ? L : L; const i0 = li.indexOf('RETURN_WINDOW_DAYS');
        const marks = []; if (i0 >= 0) marks.push({ i0, i1: i0 + 18, st: s.glow > 0 ? 'ok' : '', id: 'nm' + i });
        h += txt(G.X0 + (k ? 4 * G.CW : 0), y + k * G.LH, 690, G.LH, MONO + 'font-size:28px;', code(li, { acc: 1, marks }), `sl${i}_${k}`);
      });
    }
    h += `</div>`;
  }
  // ── nhịp 5: final_runtime.py ────────────────────────────────
  if (o('fr') > 0) {
    const f = e.fr, op = f.op, y1 = P + 54, y2 = y1 + 136;
    h += `<div style="opacity:${op}">`;
    h += bandRow(y1, f.hl1, 'rgba(255,193,7,.22)', 'f1');
    h += bandRow(y2, 0, 'transparent', 'f2');
    const L1 = S.lines.fin[0], L2 = S.lines.fin[1], i1 = L1.indexOf('Final');
    h += CODE(G.X0, y1, 690, '', code(L1, { marks: [{ i0: i1, i1: i1 + 5, st: f.finalGlow > 0 ? 'glow' : '', id: 'final' }] }), 'fcode1');
    if (f.l2 > 0) {
      h += box(192, y2, 700, G.LH, `background:#6E56CF;opacity:${f.l2 * .14};border-radius:8px`);
      h += CODE(G.X0, y2, 690, `opacity:${f.l2}`, code(L2.slice(0, f.l2n)), 'fcode2');
      if (f.caret) h += box(G.X0 + f.caret.col * G.CW - 1, y2 + 8, 3, G.LH - 16, `background:${C.txt};opacity:${f.caret.on}`);
    }
    h += `</div>`;
  }
  // ── nhịp 6: hai tên cạnh nhau ───────────────────────────────
  if (o('op') > 0) {
    const q = e.op, y1 = P + 54, y2 = y1 + 140, op = q.op;
    h += `<div style="opacity:${op}">`;
    h += bandRow(y1, q.b1 * .16, C.okHi, 'o1') + bandRow(y2, q.b2 * .16, C.err, 'o2');
    h += CODE(G.X0, y1, 460, '', code('RETURN_WINDOW_DAYS = 30', { acc: 1 }), 'ocode1');
    h += CODE(G.X0, y2, 460, '', code('FOURTEEN = 30', { acc: 0, marks: [{ i0: 11, i1: 13, st: q.q > 0 ? 'wavy' : '', id: 'o2n' }] }).replace('FOURTEEN', 'FOURTEEN'), 'ocode2');
    h += txt(536, y1, 320, G.LH, INTER + `font-size:30px;font-weight:700;color:${C.ok};text-align:right;opacity:${q.l1}`, '✓ nói lý do', 'ok1');
    h += txt(G.X0 + 14 * G.CW, y2, 40, G.LH, INTER + `font-size:30px;font-weight:800;color:${C.err};opacity:${q.x2}`, '✗', 'bad2x');
    h += txt(536, y2, 320, G.LH, INTER + `font-size:30px;font-weight:700;color:${C.err};text-align:right;opacity:${q.l2}`, 'nói dối', 'bad2');
    h += txt(G.X0, y2 + G.LH + 4, 300, 34, INTER + `font-size:30px;color:${C.mut};opacity:${q.mh}`, 'minh hoạ', 'mh2');
    h += `</div>`;
  }
  // ── nhịp 7: gõ nhầm ─────────────────────────────────────────
  if (o('ty') > 0) {
    const t = e.ty, y1 = P + 54;
    h += `<div style="opacity:${t.op}">`;
    h += bandRow(y1, t.band * .16, '#6E56CF', 'ty1');
    const txt3 = t.text, i0 = txt3.indexOf('=') + 2;
    h += CODE(G.X0, y1, 520, '', code(txt3, { acc: 1, marks: [{ i0, i1: txt3.length, st: t.sel ? 'sel' : '', id: 'tynum' }] }), 'tcode');
    if (t.caret) h += box(G.X0 + t.caret.col * G.CW - 1, y1 + 8, 3, G.LH - 16, `background:${C.txt};opacity:${t.caret.on}`);
    h += `</div>`;
  }
  // ── nhịp 8: ba hàng rule ruff ───────────────────────────────
  if (o('rf') > 0) {
    const r = e.rf, y0 = P + 110, y2 = y0 + 210, y3 = y2 + 46 + 50, R = S.lines.ruff;
    h += `<div style="opacity:${r.op}">`;
    // QA v1: nhịp 8 không dùng ✓/✗ (nhịp 6 đã dùng cho tốt/xấu); nhãn trung tính 'ruff cờ' / 'ruff không cờ'
    const rowc = (y, key, rr, mark, lab, cop, id) => {
      let s = bandRow(y, rr.band * .16, '#6E56CF', id);
      s += CODE(G.X0, y, 560, `opacity:${rr.op}`, code(R[key].code, { marks: mark }), 'rc_' + key);
      if (lab.below) s += txt(G.X0, y + G.LH, 400, 34, INTER + `font-size:30px;font-weight:700;text-align:left;opacity:${cop};` + lab.st, lab.t, 'rch_' + key);
      else s += txt(536, y, 320, G.LH, INTER + `font-size:30px;font-weight:700;text-align:right;opacity:${cop};` + lab.st, lab.t, 'rch_' + key);
      return s;
    };
    const c1 = R.le1.code, i1 = c1.lastIndexOf('1');
    h += rowc(y0, 'le1', r.r1, [{ i0: i1, i1: i1 + 1, st: r.g1 > .02 ? 'glow' : '', id: 'rn1d' }], { st: `color:${C.mut}`, t: 'ruff không cờ' }, r.r1.chip, 'r1');
    if (r.n1 > 0) h += txt(G.X0, y0 + 52, 640, 34, INTER + `font-size:30px;color:${C.mut};opacity:${r.n1}`, 'ruff bỏ qua 0, 1, -1', 'rn1');
    if (r.n2 > 0) h += txt(G.X0, y0 + 86, 640, 34, INTER + `font-size:30px;color:${C.mut};opacity:${r.n2}`, 'quy ước công cụ, không phải luật ngôn ngữ', 'rn2');
    // hàng 2: d <= 14 bị cờ (gạch sóng + mã rule)
    const c2 = R.le14.code, i14 = c2.indexOf('14');
    h += rowc(y2, 'le14', r.r2, [{ i0: i14, i1: i14 + 2, st: r.wav > 0 ? 'wavy' : '', id: 'rn14' }], { st: 'color:#7A5200', t: 'ruff cờ' }, r.r2.chip, 'r2');
    if (r.tag > 0) h += txt(G.X0 + (c2.length + 1) * G.CW + 14, y2 + 5, 160, 36, MONO + `font-size:26px;font-weight:700;color:#7A5200;background:#FFEFC2;border-radius:8px;text-align:center;opacity:${r.tag}`, S.rule, 'rtag');
    h += rowc(y3, 'td14', r.r3, [], { st: `color:${C.mut}`, t: 'ruff không cờ', below: 1 }, r.r3.chip, 'r3');
    h += `</div>`;
  }
  // ── nhịp 9: thẻ chốt ────────────────────────────────────────
  if (o('cd') > 0) {
    const c = e.cd, y = P + 340;
    h += `<div style="opacity:${c.op}">` + box(214, y - 6, 652, G.LH + 12, `background:rgba(45,164,78,.14);border-radius:10px`, '', 'data-a="cd"') +
      txt(180, y, 720, G.LH, MONO + 'font-size:34px;text-align:center', code('RETURN_WINDOW_DAYS = 30', { acc: 1 }), 'ccode') + '</div>';
  }
  return h;
}

// ───── terminal
export function terminal(S) {
  const T = S.term, ty = T.ty; let h = '';
  h += box(180, ty, 720, 44, `background:#262B3A;border-top:1px solid #3A4156;box-sizing:border-box`, '', 'data-a="tstrip"');
  if (!S.hideTerm) h += txt(214, ty, 200, 44, INTER + `font-size:30px;color:#C9CFE0`, 'Terminal', 'ttab');
  h += box(182, ty + 44, 716, G.bottom - 2 - (ty + 44), `background:${C.term};border-radius:0 0 20px 20px`);
  let y = ty + 44 + 14;
  for (const L of T.lines) {
    const hh = L.h || G.TLH;
    if (L.hi > 0) h += box(192, y, 700, hh, `background:rgba(255,255,255,${.11 * L.hi});border-radius:6px`);
    if (L.band > 0) h += box(192, y, 700, hh, `background:rgba(255,123,114,${.28 * L.band});border-radius:6px`);
    if (L.ok > 0) h += box(192, y, 700, hh, `background:rgba(126,231,135,${.2 * L.ok});border-radius:6px`);
    const col = L.col || C.tt, st = L.inter ? INTER + 'font-size:30px;' : MONO + 'font-size:28px;';
    if (L.op > 0) h += txt(G.X0 + (L.ind || 0), y, 640, hh, st + `color:${col};opacity:${L.op}`, L.html, L.id || 'tl', L.a ? `data-a="${L.a}"` : '');
    if (L.mark && L.mark.op > 0) h += txt(846, y, 40, hh, INTER + `font-size:30px;font-weight:800;color:${L.mark.ch === '✗' ? C.terr : C.tok};text-align:right;opacity:${L.mark.op}`, L.mark.ch, 'tmark');
    if (L.caret && L.caret.on) h += box(G.X0 + L.caret.col * G.CW - 1, y + 6, 11, G.TLH - 12, `background:#E6E9F2`);
    y += hh;
  }
  return h;
}

// ───── thẻ outro
export function outro(S) {
  const k = S.outro; if (!k || k.op <= 0) return '';
  const y = 990 + (1 - k.op) * 18;
  return box(180, y, 720, 240, `background:rgba(250,251,255,.96);border-radius:26px;box-sizing:border-box;opacity:${k.op};box-shadow:0 24px 60px rgba(0,0,0,.5)`, '', 'data-a="outro"') +
    txt(180, y + 34, 720, 56, INTER + `font-size:42px;font-weight:700;color:${C.txt};text-align:center;opacity:${k.op}`, 'Follow kênh và ấn thích để', 'o1') +
    txt(180, y + 94, 720, 56, INTER + `font-size:42px;font-weight:700;color:${C.txt};text-align:center;opacity:${k.op}`, 'không bỏ lỡ video mới!', 'o2') +
    txt(180, y + 172, 720, 40, INTER + `font-size:30px;font-weight:500;color:${C.mut};text-align:center;opacity:${k.op}`, 'Giọng đọc tạo bằng TTS (AI)', 'o3');
}

export function world(S) {
  const blur = px => px > .05 ? `filter:blur(${px}px);` : '';
  const pane = (px, inner, id) => `<div id="${id}" style="position:absolute;left:0;top:0;width:1080px;height:1920px;${blur(px)}">${inner}</div>`;
  const edBg = box(182, G.P, 716, S.term.ty - G.P, `background:${C.ed}`);
  return wallpaper() + windowFrame(S) + edBg + pane(S.blur.ed, scene(S), 'ed') + pane(S.blur.term, terminal(S), 'term') +
    (S.dim > 0 ? box(0, 0, 1080, 1920, `background:rgba(10,12,24,${.66 * S.dim})`) : '') + outro(S);
}
