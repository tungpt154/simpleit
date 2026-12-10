// engine.js — SWE-14 (dùng lại engine của ALG-06) (pen-plotter): hàm dùng chung, khổ 1080×1920. Thư viện Lemo không có demo/engine cho style này (chỉ STYLE.md, DEMO.md, style.json);
// engine dựng riêng cho canvas 2D: tờ giấy cuộn dưới máy vẽ cố định, nét bút là dữ liệu (đa tuyến) có động học, xem film.js.
export const W = 1080, H = 1920;
export const clamp = (x, a, b) => Math.max(a, Math.min(b, x)), lerp = (a, b, t) => a + (b - a) * t;
export const seg = (t, a, b) => clamp((t - a) / (b - a), 0, 1);
export const eio = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
export const eo = t => 1 - Math.pow(1 - t, 3);
export const hash = (i, j) => { let h = (i * 374761393 + j * 668265263) | 0; h = (h ^ (h >>> 13)) * 1274126177 | 0; return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
export const UI = "'Inter','Noto Sans Math',sans-serif", MONO = "'IBM Plex Mono','Noto Sans Math',monospace";
// bảng mực: đen (khung, chữ), chàm (dữ liệu), xám (lưới), đỏ son (phát hiện duy nhất: j về 0)
export const P = { paper: '#f1ecdf', black: '#16161c', grey: '#686662', indigo: '#2b4ea3', red: '#cf2e1b', desk: '#121016' };
export const PENS = [P.black, P.grey, P.indigo, P.red];
