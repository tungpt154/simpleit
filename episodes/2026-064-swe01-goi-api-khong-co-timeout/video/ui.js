// ui.js — giao diện vẽ lại bằng HTML/CSS (một trình soạn code + terminal chung, không tên sản phẩm). Toạ độ thế giới = toạ độ khung 1080×1920.
export const G = {
  win: { x: 130, y: 262, w: 820, h: 1034 }, title: { y: 262, h: 52 },
  ed: { y: 314, h: 394, tab: 50, ln0: 366, lh: 48, cx: 232, gut: 204 },
  term: { y: 708, h: 276, tab: 46 },
  bp: { y: 984, h: 312, tab: 46, plat: 1224 },
  CW: 20.4,                                   // JetBrains Mono 34 px: bề rộng ký tự = 0,6 em
  col: { bg: '#1B1F2A', bg2: '#171B25', term: '#12151D', line: '#2A3045', txt: '#E6E9F2', mut: '#8C93A8', dim: '#5A627A',
    acc: '#3FB950', accHi: '#7EE787', err: '#F47067', warn: '#E5B567', blue: '#8AB4F8' },
};
const C = G.col;
const lineY = n => G.ed.ln0 + (n - 1) * G.ed.lh;
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
// khối chữ/khung tuyệt đối. attrs: data-a (neo cho Tiến), data-t (hộp chữ cho bộ kiểm bố cục)
export const box = (x, y, w, h, st, inner = '', at = '') => `<div ${at} style="position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${h}px;${st}">${inner}</div>`;
const txt = (x, y, w, h, st, s, id, extra = '') => box(x, y, w, h, `line-height:${h}px;white-space:nowrap;${st}`, s, `data-t="${id}" ${extra}`);
const INTER = 'font-family:Inter,sans-serif;font-weight:500;';
const MONO = 'font-family:JBMono,monospace;font-variant-ligatures:none;font-feature-settings:&quot;liga&quot; 0,&quot;calt&quot; 0;letter-spacing:.01px;font-weight:500;';

// ───── tô màu code (rất nhỏ): chỉ đủ cho các dòng trong script
function hl(s, o = {}) {
  const out = []; const re = /(#.*$)|(\bNone\b)|(\btimeout\b)(?==)|(\b[A-Za-z_]\w*\b)(?=\()|(\brequests\b)|(\burl\b)|(\d+)|(\s+)|(.)/g; let m;
  const acc = o.acc || 0;
  while ((m = re.exec(s))) {
    const t = m[0];
    let c = '#C9D1E8', id = '';
    if (m[1]) c = C.dim; else if (m[2]) c = '#C792EA'; else if (m[3]) c = acc > .5 ? C.accHi : '#9AA5CE'; else if (m[4]) c = '#7DC4E4'; else if (m[5]) c = '#8AB4F8'; else if (m[6]) c = '#E5C890';
    else if (m[7]) { c = acc > .5 ? C.accHi : '#F5A97F'; id = o.digit ? o.digit(m.index, t) : ''; } else if (m[9]) c = '#9AA5CE';
    out.push(`<span ${id} style="color:${c}">${esc(t)}</span>`);
  }
  return out.join('');
}
// ───── vòng quay
function spinner(cx, cy, d, ang, op = 1, col = C.blue) {
  const r = d / 2 - 6, L = 2 * Math.PI * r;
  return `<svg style="position:absolute;left:${cx - d / 2}px;top:${cy - d / 2}px;opacity:${op}" width="${d}" height="${d}" viewBox="0 0 ${d} ${d}"><circle cx="${d / 2}" cy="${d / 2}" r="${r}" fill="none" stroke="#2D3447" stroke-width="${d > 50 ? 9 : 5}"/><circle cx="${d / 2}" cy="${d / 2}" r="${r}" fill="none" stroke="${col}" stroke-width="${d > 50 ? 9 : 5}" stroke-linecap="butt" stroke-dasharray="${L * .27} ${L}" transform="rotate(${ang} ${d / 2} ${d / 2})"/></svg>`;
}
export { spinner };

export function wallpaper() {
  return box(0, 0, 1080, 1920, 'background:linear-gradient(165deg,#0E2A38 0%,#1B2646 52%,#2E1F47 100%)') +
    box(-200, 1250, 900, 900, 'border-radius:50%;background:radial-gradient(circle,rgba(92,124,250,.28),transparent 66%)') +
    box(520, -260, 900, 900, 'border-radius:50%;background:radial-gradient(circle,rgba(60,190,200,.22),transparent 66%)');
}

export function windowFrame() {
  const w = G.win;
  return box(w.x, w.y, w.w, w.h, `background:${C.bg};border-radius:22px;border:2px solid #323A52;box-sizing:border-box;box-shadow:0 44px 100px rgba(0,0,0,.55),0 6px 18px rgba(0,0,0,.35)`) +
    box(w.x + 2, w.y + 2, w.w - 4, 50, `background:${C.bg2};border-radius:20px 20px 0 0`) +
    [0, 1, 2].map(i => box(w.x + 28 + i * 30, w.y + 18, 18, 18, `border-radius:50%;background:#3A4259`)).join('') +
    box(w.x + 2, G.term.y - 2, w.w - 4, 2, `background:${C.line}`) + box(w.x + 2, G.bp.y - 2, w.w - 4, 2, `background:${C.line}`);
}

// ───── bảng soạn code
export function editor(S) {
  const e = G.ed, c = S.code; let h = '';
  h += box(130 + 2, e.y, 816, e.tab, `background:${C.bg2}`);
  h += box(166, e.y + 6, 148, e.tab - 6, `background:${C.bg};border-radius:10px 10px 0 0;border-top:3px solid ${C.blue};box-sizing:border-box`);
  h += txt(186, e.y + 6, 110, e.tab - 6, INTER + `font-size:30px;color:${C.txt};text-align:left`, 'app.py', 'tab');
  // nút chạy (hình tam giác, không chữ)
  const hot = S.run;
  h += box(872, e.y + 8, 52, 36, `border-radius:9px;background:${hot ? '#2E3A57' : '#232838'};border:2px solid ${hot ? '#6C86C8' : '#323A52'};box-sizing:border-box`, `<svg width="48" height="32" viewBox="0 0 48 32" style="position:absolute;left:0;top:0"><path d="M19 8 L19 24 L33 16 Z" fill="${hot ? '#FFFFFF' : '#C9D1E8'}"/></svg>`, 'data-a="run"');
  // cột số dòng + vùng code
  h += box(132, e.ln0 - 2, 84, 7 * e.lh + 2, `background:#171B25`);
  const live = (n) => (n === 4 && c.l4 != null) || (n === 5 && c.l5 != null) || (n === 7 && c.ghost > 0);
  for (let n = 1; n <= 7; n++) h += txt(146, lineY(n), 58, e.lh, INTER + `font-size:30px;color:${C.dim};text-align:right`, String(n), 'ln' + n);
  // dải nền của dòng 4 (bệ cho Tiến, neo 'ln4') và dòng 5 khi đã sửa
  h += box(218, lineY(4), 726, e.lh, `background:${S.fix > 0 ? `rgba(63,185,80,${.13 * S.fix})` : 'rgba(138,180,248,.07)'}`, '', 'data-a="ln4"');
  if (c.l5 != null) h += box(218, lineY(5), 726, e.lh, `background:rgba(63,185,80,${.16 * S.fix})`, '', 'data-a="ln5"');
  if (S.fix > 0) h += box(218, lineY(4), 5, e.lh * (c.l5 != null ? 2 : 1), `background:${C.acc};opacity:${S.fix}`);
  if (c.l4 != null) h += txt(e.cx, lineY(4), 560, e.lh, MONO + 'font-size:34px', hl(c.l4, { digit: () => '' }), 'code4', 'data-a="code4"');
  if (c.l5 != null) {
    const dig = (i, t) => (i === 13 ? 'data-a="d3"' : i === 16 ? 'data-a="d5"' : '');
    h += txt(e.cx, lineY(5), 600, e.lh, MONO + 'font-size:34px', hl(c.l5, { acc: S.fix, digit: dig }), 'code5', 'data-a="code5"');
  }
  if (c.ghost > 0) h += txt(e.cx, lineY(7), 560, e.lh, MONO + `font-size:34px;color:${C.dim};text-decoration:line-through;text-decoration-thickness:3px;opacity:${c.ghost}`, 'timeout=None  # = chờ mãi', 'ghost');
  // gạch chân nhấn số 3 / 5 khi lời đọc nhắc tới
  for (const [k, key] of [['three', 'd3'], ['five', 'd5']]) if (c.dig && c.dig[k] > 0 && c.l5 != null) {
    const col = k === 'three' ? 13 : 16;
    h += box(e.cx + col * G.CW - 2, lineY(5) + e.lh - 8, G.CW + 4, 5, `background:${C.accHi};opacity:${c.dig[k]}`);
  }
  // con trỏ gõ
  if (c.caret) h += box(e.cx + c.caret.col * G.CW - 1, lineY(c.caret.line) + 6, 3, e.lh - 12, `background:#E6E9F2;opacity:${c.caret.on ? 1 : 0}`);
  // gợi ý lint (nhịp 2): hai dòng, nằm hàng 5–6
  if (true) {
    const y = lineY(5) + 12;
    h += box(232, y, 350, 86, `background:#2A2618;border:2px solid #6B5A2A;border-radius:12px;box-sizing:border-box;opacity:${c.lint}`, '', 'data-a="lint"') +
      box(244, y + 12, 12, 12, `background:${C.warn};opacity:${c.lint}`) +
      txt(266, y + 6, 310, 38, INTER + `font-size:32px;color:#F3DDA5;opacity:${c.lint}`, 'Không timeout =', 'lint1') +
      txt(266, y + 42, 310, 38, INTER + `font-size:32px;color:#F3DDA5;opacity:${c.lint}`, 'có thể chờ rất lâu', 'lint2');
  }
  // thẻ tài liệu (nhịp 3): hover docs dưới dòng 4
  if (true) {
    const y = lineY(5) + 8, o = c.docs;
    h += box(216, y, 684, 138, `background:#222839;border:2px solid #3B4565;border-radius:14px;box-sizing:border-box;opacity:${o};box-shadow:0 14px 30px rgba(0,0,0,.4)`, '', 'data-a="docs"') +
      txt(236, y + 6, 650, 34, INTER + `font-size:30px;font-weight:600;color:${C.blue};opacity:${o}`, 'Tài liệu requests (Quickstart)', 'docs1') +
      txt(236, y + 42, 650, 40, INTER + `font-size:30px;color:#D5DAEA;opacity:${o}`, '…Failure to do so can cause your program', 'docs2') +
      txt(236, y + 84, 650, 40, INTER + `font-size:30px;color:#D5DAEA;opacity:${o}`, 'to hang indefinitely', 'docs3');
  }
  // gợi ý tham số (nhịp 6): (kết nối, đọc)
  if (true) {
    const y = lineY(6) + 8, o = c.sig;
    h += box(640, y, 260, 74, `background:#222839;border:2px solid #3B4565;border-radius:12px;box-sizing:border-box;opacity:${o};box-shadow:0 12px 26px rgba(0,0,0,.4)`, '', 'data-a="sig"') +
      txt(660, y + 17, 220, 40, INTER + `font-size:32px;color:#C9D1E8;opacity:${o}`,
        `(<span style="color:${c.sigHl === 1 ? C.accHi : '#C9D1E8'};font-weight:${c.sigHl === 1 ? 700 : 500}">kết nối</span>, <span style="color:${c.sigHl === 2 ? C.accHi : '#C9D1E8'};font-weight:${c.sigHl === 2 ? 700 : 500}">đọc</span>)`, 'sig');
  }
  // thẻ ghi chú (nhịp 9)
  if (true) {
    const y = lineY(5) + 6, o = c.note;
    h += box(640, y, 260, 78, `background:#222839;border:2px solid #3B4565;border-radius:12px;box-sizing:border-box;opacity:${o}`, '', 'data-a="note"') +
      txt(656, y + 6, 236, 34, INTER + `font-size:30px;color:#D5DAEA;opacity:${o}`, 'Giá trị:', 'note1') +
      txt(656, y + 38, 236, 34, INTER + `font-size:30px;color:#D5DAEA;opacity:${o}`, 'tuỳ dịch vụ', 'note2');
  }
  return h;
}

// ───── terminal
export function terminal(S) {
  const t = G.term, m = S.term; let h = '';
  h += box(132, t.y, 816, t.tab, `background:${C.bg2}`);
  h += box(166, t.y + 6, 190, t.tab - 6, `background:${C.term};border-radius:10px 10px 0 0;border-top:3px solid #6C7A9C;box-sizing:border-box`);
  h += txt(188, t.y + 6, 150, t.tab - 6, INTER + `font-size:30px;color:${C.txt}`, 'Terminal', 'ttab', 'data-a="ttab"');
  h += box(132, t.y + t.tab, 816, t.h - t.tab, `background:${C.term}`);
  if (m.tag) h += txt(700, t.y + 4, 210, t.tab - 6, INTER + `font-size:30px;font-weight:700;color:#FFFFFF;text-align:right;opacity:${m.tag.op}`, '▶▶ 2×', 'tag');
  h += box(132, t.y, 816, 4, `background:transparent`, '', 'data-a="tstrip"');
  if (m.mode === 'none') return h;
  const y0 = t.y + t.tab;
  h += txt(204, y0 + 8, 520, 40, MONO + 'font-size:34px;color:#C5CAD8', `<span style="color:${C.dim}">$</span> python app.py`, 'prompt');
  const cyS = y0 + 40 + 6 + 40, secs = m.secs;
  const sp = m.spinOp == null ? 1 : m.spinOp;
  const red = m.mode === 'err';
  // cụm vòng quay + đồng hồ, căn giữa trục 540 bằng flex
  h += `<div data-a="cluster" style="position:absolute;left:132px;top:${cyS - 40}px;width:816px;height:80px;display:flex;justify-content:center;align-items:center;gap:28px">` +
    `<div style="width:80px;height:80px;position:relative;flex:none" data-a="spin">${m.shatter > 0 ? '' : m.done ? checkIcon() : spinner(40, 40, 80, m.ang || 0, sp, C.blue)}${red ? crossIcon(m) : ''}</div>` +
    `<div data-t="clock" style="white-space:nowrap;line-height:80px;color:${red ? C.err : '#F2F4FA'}"><span style="${MONO}font-size:76px;font-weight:700">${secs}</span><span style="${INTER}font-size:40px;color:${red ? '#F0A09B' : '#AEB5C9'}"> giây</span></div></div>`;
  if (m.status) h += txt(180, cyS + 48, 720, 40, INTER + `font-size:34px;text-align:center;color:${m.statusKind === 'err' ? C.err : m.statusKind === 'ok' ? '#C5E8C9' : '#DDE1EE'};opacity:${m.statusOp == null ? 1 : m.statusOp}`, m.status, 'status', 'data-a="status"');
  if (m.label) h += txt(180, cyS + 98, 720, 34, INTER + `font-size:30px;text-align:center;color:${C.mut};opacity:${m.labelOp == null ? 1 : m.labelOp}`, m.label, 'label');
  return h;
}
const checkIcon = () => `<svg style="position:absolute;left:0;top:0" width="80" height="80" viewBox="0 0 80 80"><circle cx="40" cy="40" r="34" fill="none" stroke="#9ED9A6" stroke-width="9"/><path d="M24 41 L36 53 L57 28" fill="none" stroke="#9ED9A6" stroke-width="9" stroke-linecap="butt"/></svg>`;
const crossIcon = m => `<svg style="position:absolute;left:0;top:0" width="80" height="80" viewBox="0 0 80 80"><circle cx="40" cy="40" r="34" fill="none" stroke="${C.err}" stroke-width="9"/><path d="M26 26 L54 54 M54 26 L26 54" stroke="${C.err}" stroke-width="9" stroke-linecap="butt"/></svg>`;

// ───── bảng dưới: Mạng / Luồng / Byte
export function bottom(S) {
  const b = G.bp, p = S.bp; let h = '';
  h += box(132, b.y, 816, b.tab, `background:${C.bg2}`);
  [['net', 'Mạng', 166, 118], ['thr', 'Luồng', 292, 128], ['byte', 'Byte', 428, 110]].forEach(([k, name, x, w]) => {
    const on = p.tab === k;
    h += box(x, b.y + 6, w, b.tab - 6, `background:${on ? C.bg : 'transparent'};border-radius:10px 10px 0 0;border-top:3px solid ${on ? C.blue : 'transparent'};box-sizing:border-box`) +
      txt(x, b.y + 6, w, b.tab - 6, INTER + `font-size:30px;text-align:center;color:${on ? C.txt : C.mut}`, name, 'bt_' + k);
  });
  if (p.cap) h += txt(528, b.y + 6, 372, b.tab - 6, INTER + `font-size:30px;text-align:right;color:${C.mut};opacity:${p.capOp}`, 'mô phỏng, đo trên một máy', 'simcap');
  const Y = b.plat;
  if (p.tab === 'net') {
    // Code (bên phải, bệ của Tiến) gọi Server (bên trái); gói tin bay từ phải sang trái
    h += box(710, Y, 190, 62, `background:#232B40;border:2px solid #3F4B70;border-radius:10px;box-sizing:border-box`, '', 'data-a="nodeC"') + txt(710, Y, 190, 62, INTER + 'font-size:30px;text-align:center;color:#D5DAEA', 'Code', 'nC');
    h += box(180, Y, 170, 62, `background:#232B40;border:2px solid #3F4B70;border-radius:10px;box-sizing:border-box`, '', 'data-a="nodeS"') + txt(180, Y, 170, 62, INTER + 'font-size:30px;text-align:left;padding-left:18px;color:#D5DAEA;box-sizing:border-box', `Server<span style="color:#8C93A8;font-weight:700;letter-spacing:1px">${'.'.repeat(p.dots || 0)}</span>`, 'nS');
    h += box(362, Y + 29, 336, 4, `background:repeating-linear-gradient(90deg,#4A5680 0 14px,transparent 14px 26px)`);
    h += `<svg style="position:absolute;left:350px;top:${Y + 20}px" width="16" height="22" viewBox="0 0 16 22"><path d="M14 2 L3 11 L14 20" fill="none" stroke="#6C7BB0" stroke-width="4"/></svg>`;
    if (p.s1 > 0) h += txt(366, 1090, 330, 80, INTER + `font-size:32px;color:#DDE1EE;line-height:40px;white-space:normal;opacity:${p.s1}`, 'Server im.<br>Code đứng yên.', 'netstat');
  }
  if (p.tab === 'thr' && p.mode === 'sock') {
    if (p.h1 > 0) h += txt(180, 1038, 520, 40, INTER + `font-size:34px;font-weight:600;color:#DDE1EE;opacity:${p.h1}`, 'Chờ lâu = giữ luồng', 'h1');
    for (let i = 0; i < 8; i++) {
      const x = 180 + i * 90, on = p.sock[i] || 0, press = p.press && p.press[i] ? 4 * p.press[i] : 0;
      h += box(x, Y + press, 78, 62 - press, `background:${on > .5 ? '#2A3350' : '#1E2434'};border:2px solid ${on > .5 ? '#5A6CA6' : '#2F374E'};border-radius:12px 12px 8px 8px;box-sizing:border-box`, on > .5 ? spinner(39, 31, 40, (p.ang || 0) + i * 40, 1, C.blue).replace('position:absolute;left:19px;top:11px', 'position:absolute;left:17px;top:7px') : '', `data-a="sock${i + 1}"`);
    }
    for (let k = 0; k < 3; k++) h += box(708 + k * 64, Y, 56, 56, 'opacity:0', '', `data-a="chip${k + 4}"`);
    if (p.b1 > 0) h += txt(180, 1100, 420, 40, INTER + `font-size:34px;font-weight:600;color:#F3DDA5;opacity:${p.b1}`, 'Cạn luồng →', 'b1');
    if (p.b2 > 0) h += txt(180, 1142, 440, 40, INTER + `font-size:34px;font-weight:600;color:#F3DDA5;opacity:${p.b2}`, 'lỗi có thể lan ra', 'b2');
  }
  if (p.tab === 'thr' && p.mode === 'lane') {
    const L = p.lane;
    h += txt(180, 1036, 150, 40, INTER + `font-size:34px;font-weight:600;color:#DDE1EE;opacity:${L.clockOp}`, `giây ${L.sec}`, 'simclock');
    if (L.lbl1 > 0) h += txt(350, 1036, 340, 40, INTER + `font-size:34px;font-weight:600;color:#F3DDA5;opacity:${L.lbl1}`, '3 luồng bị giữ', 'lbl1');
    for (let i = 0; i < 3; i++) {
      const y = 1084 + i * 44, on = L.lane[i];
      h += txt(180, y, 112, 38, INTER + `font-size:30px;color:${C.mut};opacity:${L.lanesOp}`, `Luồng ${i + 1}`, 'lane' + (i + 1));
      h += box(300, y, 390, 38, `background:#1E2434;border:2px solid #2F374E;border-radius:10px;box-sizing:border-box;opacity:${L.lanesOp}`, '', `data-a="lane${i + 1}"`);
      if (on > 0) {
        h += box(306 + (1 - on) * 6, y + 4, 60, 30, `background:#2A3350;border:2px solid #5A6CA6;border-radius:8px;box-sizing:border-box;opacity:${on}`) +
          txt(306, y + 4, 60, 30, INTER + `font-size:30px;font-weight:600;text-align:center;color:#E6E9F2;opacity:${on}`, String(i + 1), 'job' + (i + 1)) +
          spinner(404, y + 19, 30, (L.ang || 0) + i * 50, on, C.blue);
      }
    }
    if (L.lbl2 > 0) h += txt(180, 1224 + 10, 520, 40, INTER + `font-size:30px;font-weight:600;color:#F3DDA5;opacity:${L.lbl2}`, '3 việc xếp hàng', 'lbl2');
    for (let k = 0; k < 3; k++) {
      const n = k + 4, x = 708 + k * 64, wob = L.wob && L.wob[k] ? Math.round(L.wob[k]) : 0;
      h += box(x + wob, Y, 56, 56, `background:#2A2F42;border:2px solid #444D6E;border-radius:10px;box-sizing:border-box;opacity:${L.q[k]}`, '', `data-a="chip${n}"`) +
        txt(x + wob, Y, 56, 56, INTER + `font-size:30px;font-weight:600;text-align:center;color:#C9D1E8;opacity:${L.q[k]}`, String(n), 'job' + n);
    }
  }
  if (p.tab === 'byte') {
    const B = p.byte;
    h += txt(180, 1036, 520, 40, INTER + `font-size:34px;font-weight:600;color:#DDE1EE;opacity:${B.h}`, 'Không phải tổng thời gian', 'bh');
    // trục thời gian 0…10 (giây mô phỏng): x = 200 + s*48
    const ax = 1170;
    h += box(196, ax, 490, 4, `background:#4A5680;opacity:${B.axis}`);
    for (let s = 0; s <= 10; s += 2) h += box(198 + s * 48, ax - 10, 4, 24, `background:#4A5680;opacity:${B.axis}`) + txt(198 + s * 48 - 30, ax + 14, 64, 34, INTER + `font-size:30px;text-align:center;color:${C.mut};opacity:${B.axis}`, String(s), 'ax' + s);
    for (let i = 0; i < B.bytes.length; i++) {
      const bt = B.bytes[i]; if (bt.op <= 0) continue;
      h += box(200 + bt.s * 48 - 12, ax - 14 - bt.drop, 24, 24, `background:#E5C890;border:2px solid #7A6A40;border-radius:5px;box-sizing:border-box;opacity:${bt.op * B.axis}`);
    }
    h += box(200 + B.sim * 48 - 2, ax - 54, 4, 62, `background:#FFFFFF;opacity:${B.axis * .7}`);
    // hộp báo thức: bệ của Tiến, 5 vạch = 5 giây đọc còn lại
    h += box(710, Y, 190, 62, `background:#232B40;border:2px solid #3F4B70;border-radius:10px;box-sizing:border-box;opacity:${B.axis}`, '', 'data-a="abox"');
    for (let i = 0; i < 5; i++) h += box(724 + i * 33, Y + 14, 27, 34, `background:${i < B.segs ? '#FFC857' : '#2F374E'};border-radius:5px;opacity:${B.axis}`);
  }
  return h;
}

// ───── thông báo hệ thống nổi (nhịp 9, outro)
export function toast(S) {
  const k = S.toast; if (!k || k.op <= 0) return '';
  const y = 1096 + (1 - k.op) * 16;
  let h = box(180, y, 720, k.h, `background:#262D42;border:2px solid #475286;border-radius:18px;box-sizing:border-box;opacity:${k.op};box-shadow:0 20px 50px rgba(0,0,0,.5)`, '', 'data-a="toast"');
  h += box(204, y + 28, 14, 14, `background:${k.dot};opacity:${k.op}`);
  k.lines.forEach((ln, i) => { h += txt(236, y + 12 + i * 46, 640, 46, INTER + `font-size:${ln.fs || 36}px;font-weight:${ln.w || 600};color:${ln.col || '#F2F4FA'};opacity:${k.op}`, ln.html, 'toast' + i); });
  return h;
}

export function world(S) {
  const blur = (px, s) => px > .05 ? `filter:blur(${px}px);` : '';
  const pane = (px, inner, id) => `<div id="${id}" style="position:absolute;left:0;top:0;width:1080px;height:1920px;${blur(px)}">${inner}</div>`;
  return wallpaper() + windowFrame() + pane(S.blur.ed, editor(S), 'ed') + pane(S.blur.term, terminal(S), 'term') + pane(S.blur.bp, bottom(S), 'bp') +
    (S.dim > 0 ? box(0, 0, 1080, 1920, `background:rgba(6,8,16,${.62 * S.dim})`) : '') + toast(S);
}
