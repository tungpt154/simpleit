// The only place colours are defined (pip-simulation STYLE.md §3). Everything on screen takes its colour from here.
export const PAL = {
  cobalt: '#4A6FE3', violet: '#8B67D6', rose: '#E0607E', tomato: '#F2604A', butter: '#F6BE45',
  mint: '#4FBF8F',            // the accent: the one thing to watch (a result underline, a lock ring). Never a team
  ink: '#262A3B', board: '#ECE6DA', gridFine: '#E0D7C7', gridHeavy: '#D3C6B1', edge: '#C4BFB6',
  haze: '#E9E2D5', hazeOpen: '#EFE8DC', floor: '#E2D9C9', spent: '#B9B2A6', cheek: '#FF9A8F', fluff: '#FFF7EA',
};
// derived colours follow the rules in STYLE.md and are never picked by hand
export const mix = (a, b, k) => { const p = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)); const A = p(a), B = p(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * k).toString(16).padStart(2, '0')).join(''); };
export const feet = c => mix(c, '#000000', 0.2);
export const cheekOf = c => mix(c, PAL.cheek, 0.3);
export const groundOf = c => mix(c, '#F4EEE3', 0.62);       // printed ground = team colour towards paper, 78%
export const inkA = a => `rgba(38,42,59,${a})`;
