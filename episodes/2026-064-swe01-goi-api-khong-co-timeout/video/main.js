import { clamp, lerp, seg, ss, eo, hash } from '/core/lib.js';
import * as FM from './film.js';
import * as UI from './ui.js';
import * as MS from './mascot.js';

const Q = new URLSearchParams(location.search), NOSUB = Q.has('nosub');
const world = document.getElementById('world'), spr = document.getElementById('spr'), cam = document.getElementById('cam'), hudEl = document.getElementById('hud');
const mbw = document.getElementById('mbw'), mbg = document.getElementById('mbg');
FM.setTimeline(await (await fetch('timeline.json')).json());
window.DUR = FM.dur(); window.EV = FM.EV.slice(); window.SUBS = FM.subs();
const K = () => FM.getT();

let LAST = null;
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
  // chuyển động mờ chỉ khi whip (đạo hàm máy), áp lên khung bọc không biến đổi
  const [px, py, pz] = FM.camAt(t - 1 / 30), vx = (cx - px) * z, vy = (cy - py) * z;
  const bx = Math.min(36, Math.max(0, Math.abs(vx) - 30) * .3), by = Math.min(36, Math.max(0, Math.abs(vy) - 30) * .3);
  mbg.setAttribute('stdDeviation', `${bx.toFixed(2)} ${by.toFixed(2)}`); mbw.style.filter = (bx > .6 || by > .6) ? 'url(#mb)' : '';
  spr.innerHTML = spot(F, A) + sprites(F, t, A, z);
  hud(F, t, A, z, cx, cy);
  LAST = { F, A, z, cx, cy };
}

function sprites(F, t, A, z) {
  const T = K(), KK = FM_K(); let h = '';
  const c = F.actor.eval(t, A);
  const prop = {};
  if (c) {
    const top = c.y - 130 * (1 - c.sq);
    h += MS.sprite({ ...c, px: 10 }).replace('<svg ', '<svg data-m="tien" ');
    prop.top = top; prop.c = c;
    const hx = c.x - 70;                 // mép trái đầu
    // ? ở nhịp 1
    if (t > KK.b1_chuyen && t < KK.b1_chuyen + 1.5) h += MS.QMARK(c.x - 120, top + 20, 8, ss(Math.min(1, (t - KK.b1_chuyen) / .1)) * (1 - ss(Math.max(0, (t - KK.b1_chuyen - 1.2) / .3))));
    // mồ hôi
    const sw = (a, b) => t > a && t < b ? ((Math.floor((t - a) * 3) % 2) * 14) : -1;
    for (const [a, b] of [[KK.b2_khongtra + .6, KK.b2_con + .4], [KK.b3_treo, KK.b3_vohan + 1.2], [KK.b4_lanra - .3, KK.beat5], [KK.b5_viec3, KK.b5_docach + 1.2], [T.rt - 1.4, T.rt]]) { const o = sw(a, b); if (o >= 0) h += MS.SWEAT(c.x + 78, top + 14 + o, 7); }
    if (t > KK.b4_loi && t < KK.b4_loi + 1.2) h += MS.BANG(c.x + 24, top - 110, 8, 1 - ss(Math.max(0, (t - KK.b4_loi - .9) / .3)));
    if (t > KK.b9_dung + .6) { const k = (t - KK.b9_dung - .6); const n = 1 + Math.floor(k * 1.2) % 2; h += MS.ZZZ(c.x + 60, top - 20 - (k * 30 % 60), 8, .9 - (k * 30 % 60) / 120, n); }
    // đồng hồ báo thức giơ trên đầu
    let al = null;
    if (t >= KK.click + .55 && t < T.rt + .95) { const sim = (t - T.click) * T.rate7; al = { frac: clamp(1 - sim / 5, 0, 1), ring: t >= T.rt + .12 ? 1 - ss((t - T.rt - .12) / .8) : 0 }; }
    else if (t >= KK.beat8 + .4 && t < KK.b8_none) { const B = F.S.bp.byte; al = { frac: B ? B.segs / 5 : 1, ring: 0 }; }
    if (al) h += MS.ALARM(c.x - 38, top - 86 + (c.sq * 20), 7, al.frac, al.ring);
  }
  // gói tin (nhịp 2)
  if (t > KK.b2_goi + .5 && t < KK.b2_goi + 1.5) {
    const a = A('nodeC', .5, 0), b = A('nodeS', .5, 0);
    if (a && b) { const p = (t - KK.b2_goi - .5) / 1.0; const x = lerp(a.x - 70, b.x + 40, p), y = lerp(a.y + 8, b.y + 8, p) - Math.sin(p * Math.PI) * 60; h += MS.PACKET(Math.round(x / 5) * 5, Math.round(y / 5) * 5, 7, 1 - ss(Math.max(0, (p - .9) / .1))); }
  }
  // vòng quay vỡ thành pixel (nhịp 7)
  if (t >= T.rt && t < T.rt + .9) {
    const sp = A('spin', .5, .5) || { x: 540, y: 850 }, k = (t - T.rt) / .9;
    for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2 + hash(i) * .3, r = (20 + hash(i * 3.7) * 70) * eo(k), s = 10;
      h += `<div class="pxd" style="left:${Math.round((sp.x + Math.cos(a) * r) / 5) * 5 - s / 2}px;top:${Math.round((sp.y + Math.sin(a) * r * .8 + 120 * k * k) / 5) * 5 - s / 2}px;width:${s}px;height:${s}px;background:${i % 3 ? '#8AB4F8' : '#F47067'};opacity:${1 - k}"></div>`; }
  }
  // bụi khi đáp
  for (const j of F.actor.jumps) if (t >= j.t1 && t < j.t1 + .4) { const L = F.actor.eval(j.t1 + .001, A); if (L) h += MS.dust(L.x, L.y, (t - j.t1) / .4, 8, 6, Math.round(j.t1 * 10)); }
  // con trỏ
  const cu = cursorAt(t, A);
  if (cu) {
    if (cu.ring > 0) h += `<div class="ring" style="left:${cu.x - 26 * cu.ring - 4}px;top:${cu.y - 26 * cu.ring - 4}px;width:${52 * cu.ring + 8}px;height:${52 * cu.ring + 8}px;opacity:${(1 - cu.ring) * .8};border-width:${3 / z}px"></div>`;
    h += cursorSvg(cu.x, cu.y, cu.sc, cu.op, z);
  }
  return h;
}
import { frameCursor } from './film.js';
const cursorAt = (t, A) => frameCursor(t, A);
const FM_K = () => FM.getK();
const cursorSvg = (x, y, sc, op, z) => { const s = 1.6 * sc / z;
  return `<svg style="position:absolute;left:${x - 2 * s}px;top:${y - 2 * s}px;opacity:${op};filter:drop-shadow(0 ${2 / z}px ${3 / z}px rgba(0,0,0,.3))" width="${22 * s}" height="${30 * s}" viewBox="0 0 22 30"><path d="M2 2 L2 24 L7.5 18.5 L11 27 L15 25.2 L11.6 17 L19 17 Z" fill="#000" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg>`; };

function spot(F, A) {
  const H = F.hud; if (!H.spot) return '';
  const q = A('cluster', .5, .5); if (!q) return '';
  const x = 540, y = q.y + 34;   // vầng tối nằm trong thế giới, dưới Tiến: tâm = cụm đồng hồ + dòng lỗi
  return `<div style="position:absolute;left:${x - 2500}px;top:${y - 2500}px;width:5000px;height:5000px;opacity:${H.spot.op};background:radial-gradient(ellipse 520px 250px at 2500px 2500px, transparent 55%, rgba(6,8,16,.58) 100%)"></div>`;
}
function hud(F, t, A, z, cx, cy) {
  const H = F.hud; let h = '';
  if (H.cap && !NOSUB) h += `<div class="cap" style="opacity:${H.cap.op}">${H.cap.text.replace(/\n/g, '<br>')}</div>`;
  hudEl.innerHTML = h;
}

// công cụ kiểm bố cục: hộp chữ (mực) + Tiến + viên thuốc phụ đề, toạ độ thế giới
window.LAYOUT = () => {
  const { z, cx, cy } = LAST, out = [];
  const w = (r) => ({ x0: (r.left - 540) / z + cx, y0: (r.top - 960) / z + cy, x1: (r.right - 540) / z + cx, y1: (r.bottom - 960) / z + cy });
  for (const el of world.querySelectorAll('[data-t]')) {
    let o = 1, n = el; while (n && n !== world) { o *= parseFloat(getComputedStyle(n).opacity || '1'); n = n.parentElement; }
    if (o < .08) continue;
    const rg = document.createRange(); rg.selectNodeContents(el); const rr = rg.getBoundingClientRect(); if (!rr.width) continue;
    const fs = parseFloat(getComputedStyle(el).fontSize) * z, mid = (rr.top + rr.bottom) / 2, hh = Math.min(rr.height, fs * 0.95);   // hộp mực ≈ 0,95 em quanh tâm dòng
    out.push({ id: el.dataset.t, op: o, ...w({ left: rr.left, right: rr.right, top: mid - hh / 2, bottom: mid + hh / 2 }) });
  }
  for (const el of spr.querySelectorAll('svg[data-m]')) { const r = el.getBoundingClientRect(); out.push({ id: 'tien', mascot: 1, op: 1, ...w(r) }); }
  const cap = hudEl.querySelector('.cap'); if (cap) { const r = cap.getBoundingClientRect(); out.push({ id: 'caption', screen: 1, op: parseFloat(cap.style.opacity), x0: r.left, y0: r.top, x1: r.right, y1: r.bottom }); }
  return { cam: [cx, cy, z], items: out };
};
window.render = render;
await Promise.all([400, 500, 600, 700].flatMap(wt => [`${wt} 40px Inter`, `${wt} 40px JBMono`]).map(f => document.fonts.load(f, 'Aàảãạăằẳẵặâầẩẫậđêềểễệôồổỗộơờởỡợưừửữự0123456789▶×…→')));
render(+(Q.get('t') || 0));
window.READY = true;
