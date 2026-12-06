// main.js — ALG-11 (risograph): trang phim. ?nogl=1 bỏ qua bước in WebGL (dùng cho check_center/check_layout, chỉ cần TEXTS).
import { makeRiso } from './riso.js';
import { plate } from './draw.js';
import { init, frame, DUR, EVL, TEXTS_, MOVING_, SUBS } from './film.js';
const out = document.getElementById('c'), Q = new URLSearchParams(location.search), NOGL = Q.has('nogl');
const print = NOGL ? null : makeRiso(out, 1080, 1920);
await Promise.all(['400 40px BVP', '600 40px BVP', '700 40px BVP', '500 40px JBM'].map(f => document.fonts.load(f, 'Aàấđ0')));
await init();
window.DUR = DUR(); window.SUBS = SUBS(); window.EV = EVL;
window.TEXTS = t => { frame(t); return TEXTS_(); }; window.MOVING = t => { frame(t); return MOVING_(); };
window.render = t => { const o = frame(t); if (print) print(plate, o); };
window.render(0); window.READY = true;
