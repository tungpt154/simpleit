// engine.js — ALG-03 (spreadsheet): hàm dùng chung (khổ 1080×1920). Viết theo bảng hàm của STYLE.md §10 (layout/camera/typedParts/addKeys/refBox/popK…);
// bản gốc của style là khổ ngang 1920×1080 nên engine này dựng riêng cho khổ dọc, sheet cuộn theo section.
export const W = 1080, H = 1920;
export const clamp = (x, a, b) => Math.max(a, Math.min(b, x)), lerp = (a, b, t) => a + (b - a) * t;
export const seg = (t, a, b) => clamp((t - a) / (b - a), 0, 1);
export const eio = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
export const eo = t => 1 - Math.pow(1 - t, 3);
export const ss = t => t * t * (3 - 2 * t);
export const hash = (i, j) => { let h = (i * 374761393 + j * 668265263) | 0; h = (h ^ (h >>> 13)) * 1274126177 | 0; return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const hexv = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
export const mix = (a, b, t) => { const A = hexv(a), B = hexv(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * clamp(t, 0, 1)).toString(16).padStart(2, '0')).join(''); };
export const UI = "'Inter','Noto Sans Math',sans-serif", MONO = "'IBM Plex Mono','Noto Sans Math',monospace";
export const P = {
  ink: '#17120a', amber: '#ffb21f', lime: '#b8f25a', limeInk: '#2c4a00', limePale: '#e4f6bd', indigo: '#2a2f6c', indigoPale: '#dfe3f6',
  red: '#e8382d', grey: '#e1e0da', greyInk: '#8f8e88', note: '#fff4c7', shell: '#dcdbd5', shell2: '#f1f0eb', shell3: '#ecebe6', line: '#dad9d3', white: '#ffffff',
};
// chữ gõ dần: tiền tố theo thời gian (đếm theo ký tự Unicode)
export function typed(s, t, a, b) { if (t < a) return ''; if (t >= b) return s; const c = [...s]; return c.slice(0, Math.floor(seg(t, a, b) * c.length + 1e-6)).join(''); }
export const popK = (t, t0, d = 0.2, amt = 0.3) => t >= t0 && t < t0 + d ? 1 + amt * (1 - (t - t0) / d) : 1;
export const caretOn = t => Math.floor(t * 8) % 2 === 0;   // 4 Hz
export const colLetter = i => String.fromCharCode(65 + i);
