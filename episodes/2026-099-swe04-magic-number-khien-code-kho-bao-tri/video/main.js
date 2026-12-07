import { clamp, lerp, seg, ss, eo, hash } from '/core/lib.js';
import * as FM from './film.js';
import * as UI from './ui.js';
import * as MS from './mascot.js';

const Q = new URLSearchParams(location.search), NOSUB = Q.has('nosub');
const world = document.getElementById('world'), spr = document.getElementById('spr'), cam = document.getElementById('cam'), hudEl = document.getElementById('hud');
const mbw = document.getElementById('mbw'), mbg = document.getElementById('mbg');
FM.setTimeline(await (await fetch('timeline.json')).json(), await (await fetch('onscreen.json')).json());
window.DUR = FM.dur(); window.EV = FM.EV.slice(); window.SUBS = FM.subs();
const K = () => FM.getK(), T = () => FM.getT();

let LAST = null, AIR = false;
function render(t) {
  const F = FM.frame(t), [cx, cy, z] = F.cam;
  world.innerHTML = UI.world(F.S);
  cam.style.transform = `translate(540px,960px) scale(${z}) translate(${-cx}px,${-cy}px)`;
  const cache = {};
  const A = (key, fx = .5, fy = 0) => {
    const el = cache[key] !== undefined ? cache[key] : (cache[key] = world.querySelector(`[data-a="${key}"]`));
    if (!el) return null; const r = el.getBoundingClientRect();
    return { x: (r.left + r.width * fx - 540) / z + cx, y: (r.top + r.height * fy - 960) / z + cy, w: r.width / z, h: r.height / z };
  };
  const [px, py, pz] = FM.camAt(t - 1 / 30), vx = (cx - px) * z, vy = (cy - py) * z;
  const bx = Math.min(36, Math.max(0, Math.abs(vx) - 30) * .3), by = Math.min(36, Math.max(0, Math.abs(vy) - 30) * .3);
  mbg.setAttribute('stdDeviation', `${bx.toFixed(2)} ${by.toFixed(2)}`); mbw.style.filter = (bx > .6 || by > .6) ? 'url(#mb)' : '';
  spr.innerHTML = spot(F, A) + sprites(F, t, A, z);
  hud(F, t, A, z, cx, cy);
  LAST = { F, A, z, cx, cy };
}

function sprites(F, t, A, z) {
  const KK = K(), TT = T(); let h = '';
  const c = F.actor.eval(t, A); AIR = !!(c && c.legs === 'tuck');
  if (c) {
    const top = c.y - 78 * (1 - c.sq);
    h += MS.sprite({ ...c, px: 6 }).replace('<svg ', '<svg data-m="nhan" ');
    const sw = (a, b) => t > a && t < b ? ((Math.floor((t - a) * 3) % 2) * 8) : -1;
    if (t > KK.b1_sot && t < KK.b1_sot + 1.5) h += MS.BANG(c.x + 50, top + 14, 5, ss(Math.min(1, (t - KK.b1_sot) / .1)) * (1 - ss(Math.max(0, (t - KK.b1_sot - 1.2) / .3))));
    for (const [a, b] of [[KK.b3_daqua, TT.freeze1]]) { const o = sw(a, b); if (o >= 0) h += MS.SWEAT(c.x + 46, top + 8 + o, 5); }
    if (t > TT.okB && t < TT.okB + 1.2) h += MS.SPARK(c.x + 62, top + 6, 5, '#FFC857', 1 - ss((t - TT.okB - .7) / .5)) + MS.SPARK(c.x - 62, top + 20, 4, '#7EE787', 1 - ss((t - TT.okB - .7) / .5));
    if (t > KK.b6_14 - .2 && t < KK.beat6_end + .6) { const q = A('o2n', .5, 0); if (q) h += MS.QMARK(Math.round(q.x - 12), Math.round(q.y - 76), 5, ss(Math.min(1, (t - KK.b6_14 + .2) / .15)) * (1 - ss(Math.max(0, (t - KK.beat6_end + .1) / .5)))); }
    if (t > TT.sleep + .5) { const k = (t - TT.sleep - .5); const n = 1 + Math.floor(k * 1.2) % 2; h += MS.ZZZ(c.x + 46, top - 6 - (k * 24 % 48), 5, .9 - (k * 24 % 48) / 100, n); }
    for (const j of F.actor.jumps) if (t >= j.t1 && t < j.t1 + .4) { const L = F.actor.eval(j.t1 + .001, A); if (L) h += MS.dust(L.x, L.y, (t - j.t1) / .4, 5, 6, Math.round(j.t1 * 10)); }
  }
  const cu = FM.frameCursor(t, A);
  if (cu) {
    if (cu.ring > 0) h += `<div class="ring" style="left:${cu.x - 26 * cu.ring - 4}px;top:${cu.y - 26 * cu.ring - 4}px;width:${52 * cu.ring + 8}px;height:${52 * cu.ring + 8}px;opacity:${(1 - cu.ring) * .8};border-width:${3 / z}px"></div>`;
    h += cursorSvg(cu.x, cu.y, cu.sc, cu.op, z);
  }
  return h;
}
const cursorSvg = (x, y, sc, op, z) => { const s = 1.5 * sc / z;
  return `<svg style="position:absolute;left:${x - 2 * s}px;top:${y - 2 * s}px;opacity:${op};filter:drop-shadow(0 ${2 / z}px ${3 / z}px rgba(0,0,0,.35))" width="${22 * s}" height="${30 * s}" viewBox="0 0 22 30"><path d="M2 2 L2 24 L7.5 18.5 L11 27 L15 25.2 L11.6 17 L19 17 Z" fill="#000" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg>`; };

function spot(F, A) {
  const H = F.hud; if (!H.spot) return '';
  const a = A('tred', .5, .5), b = A('tred2', .5, .5); if (!a || !b) return '';
  const x = 540, y = (a.y + b.y) / 2 + 2;
  return `<div style="position:absolute;left:${x - 2500}px;top:${y - 2500}px;width:5000px;height:5000px;opacity:${H.spot.op};background:radial-gradient(ellipse 470px 150px at 2500px 2500px, transparent 62%, rgba(6,8,16,.62) 100%)"></div>`;
}
function hud(F, t, A, z, cx, cy) {
  const H = F.hud; let h = '';
  // span mã (.mk) có đệm 8 px mỗi bên làm nét mực lệch tâm: bù đệm ở phía đối diện để tâm NÉT MỰC = 540
  const skew = (s, base) => /^<span class="mk">/.test(s) ? `padding-right:${base + 12}px;` : /<\/span>$/.test(s) ? `padding-left:${base + 10}px;` : '';
  if (H.pill) h += `<div class="pill" style="opacity:${H.pill.op};${skew(H.pill.text, 28)}">${H.pill.text}</div>`;
  if (H.chip) h += `<div class="chip2" style="opacity:${H.chip.op};${skew(H.chip.text, 22)}">${H.chip.text}</div>`;
  if (H.cap && !NOSUB) h += `<div class="cap" style="opacity:${H.cap.op}">${H.cap.text.replace(/\n/g, '<br>')}</div>`;
  if (H.wipe > 0) {   // pixel wipe: lưới ô vuông 90 px, lớn dần theo đường chéo
    const cov = H.wipe; let cells = '';
    for (let r = 0; r < 22; r++) for (let c = 0; c < 12; c++) {
      const d = (c / 11 + r / 21) / 2, a = clamp(cov * 1.5 - d * .5, 0, 1); if (a <= 0) continue;
      const s = Math.min(90, Math.max(12, Math.round(90 * a / 6) * 6)) + (a >= 1 ? 1 : 0), x = c * 90 + (90 - s) / 2, y = r * 90 + (90 - s) / 2;
      cells += `<div style="position:absolute;left:${x}px;top:${y}px;width:${s}px;height:${s}px;background:#1B1F2A"></div>`;
    }
    h += `<div style="position:absolute;left:0;top:0;width:1080px;height:1920px">${cells}</div>`;
  }
  hudEl.innerHTML = h;
  for (const p of hudEl.querySelectorAll('.pill')) { let fs = 32; while (p.getBoundingClientRect().width > 720 && fs > 30) { fs -= 1; p.style.fontSize = fs + 'px'; } if (p.getBoundingClientRect().width > 720) p.style.padding = '0 18px'; }
}

// công cụ kiểm bố cục: hộp chữ (mực) + Nhãn + pill/chip/phụ đề (toạ độ màn hình), toạ độ thế giới cho phần còn lại
window.LAYOUT = () => {
  const { z, cx, cy } = LAST, out = [];
  const w = (r) => ({ x0: (r.left - 540) / z + cx, y0: (r.top - 960) / z + cy, x1: (r.right - 540) / z + cx, y1: (r.bottom - 960) / z + cy });
  for (const el of world.querySelectorAll('[data-t]')) {
    let o = 1, n = el; while (n && n !== world) { o *= parseFloat(getComputedStyle(n).opacity || '1'); n = n.parentElement; }
    if (o < .08) continue;
    const rg = document.createRange(); rg.selectNodeContents(el); const rr = rg.getBoundingClientRect(); if (!rr.width) continue;
    const fs = parseFloat(getComputedStyle(el).fontSize) * z, mid = (rr.top + rr.bottom) / 2, hh = Math.min(rr.height, fs * 0.95);
    out.push({ id: el.dataset.t, op: o, ...w({ left: rr.left, right: rr.right, top: mid - hh / 2, bottom: mid + hh / 2 }) });
  }
  for (const el of spr.querySelectorAll('svg[data-m]')) { const r = el.getBoundingClientRect(); out.push({ id: 'nhan', mascot: 1, air: AIR ? 1 : 0, op: 1, ...w(r) }); }
  for (const [sel, id] of [['.cap', 'caption'], ['.pill', 'pill'], ['.chip2', 'chip2']]) { const el = hudEl.querySelector(sel); if (el) { const r = el.getBoundingClientRect(); out.push({ id, screen: 1, op: parseFloat(el.style.opacity), x0: r.left, y0: r.top, x1: r.right, y1: r.bottom }); } }
  return { cam: [cx, cy, z], items: out };
};
window.render = render;
await Promise.all([400, 500, 600, 700, 800].flatMap(wt => [`${wt} 40px Inter`, `${wt} 40px JBMono`]).map(f => document.fonts.load(f, 'Aàảãạăằẳẵặâầẩẫậđêềểễệôồổỗộơờởỡợưừửữự0123456789▶×…→✓✗⋮·')));
render(+(Q.get('t') || 0));
window.READY = true;
