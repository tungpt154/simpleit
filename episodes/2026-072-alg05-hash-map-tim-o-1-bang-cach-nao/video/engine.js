// engine.js — ALG-05 (blueprint): hàm dùng chung (khổ 1080×1920), dựng riêng theo STYLE.md §10 (bản gốc của style là WebGL2 ngang; ở đây vẽ Canvas 2D).
// Bảng màu: chỉ xanh Phổ + trắng; một màu ngoài xanh (dấu xác nhận) dùng đúng một lần.
export const W = 1080, H = 1920;
export const clamp = (x, a, b) => Math.max(a, Math.min(b, x)), lerp = (a, b, t) => a + (b - a) * t;
export const seg = (t, a, b) => clamp((t - a) / (b - a), 0, 1);
export const eio = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
export const eo = t => 1 - Math.pow(1 - t, 3);
export const ss = t => t * t * (3 - 2 * t);
export const hash = (i, j) => { let h = (i * 374761393 + j * 668265263) | 0; h = (h ^ (h >>> 13)) * 1274126177 | 0; return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const hexv = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
export const mix = (a, b, t) => { const A = hexv(a), B = hexv(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * clamp(t, 0, 1)).toString(16).padStart(2, '0')).join(''); };
export const UI = "'Inter','Noto Sans Math',sans-serif", MONO = "'IBM Plex Mono','Noto Sans Math',monospace", HAND = "'Patrick Hand','Inter',sans-serif";
// Blueprint: chỉ xanh và trắng. Một màu ngoài xanh (mực dấu xác nhận) dùng đúng một lần.
export const P = { blue0: '#17347a', blue1: '#244f98', ink: '#E7F0F9', deep: '#10265c', stamp: '#7BE0A6', white: '#ffffff' };
// chữ gõ dần: tiền tố theo thời gian (đếm theo ký tự Unicode)
export function typed(s, t, a, b) { if (t < a) return ''; if (t >= b) return s; const c = [...s]; return c.slice(0, Math.floor(seg(t, a, b) * c.length + 1e-6)).join(''); }
export const popK = (t, t0, d = 0.2, amt = 0.3) => t >= t0 && t < t0 + d ? 1 + amt * (1 - (t - t0) / d) : 1;
export const caretOn = t => Math.floor(t * 8) % 2 === 0;   // 4 Hz
export const colLetter = i => String.fromCharCode(65 + i);
