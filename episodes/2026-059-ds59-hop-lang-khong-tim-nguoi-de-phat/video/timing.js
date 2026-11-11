// Plaque chunks per beat: overlays.json (text) + chunks.json (start offsets in seconds, written by tools/extend-pauses.py from the aligned speech).
export const OV = await fetch('overlays.json').then(r => r.json());
export const CH = await fetch('chunks.json').then(r => r.json());
export function plaqueOf(beat, seg) { const o = OV[beat]; if (!o) return null; let i = seg; while (i > 0 && o.c[i].hold) i--; return o.c[i].t; }
// local = seconds since the beat starts, dur = beat window length. Returns the plaque chunk (= art stage) active at `local`.
export function segInfo(beat, local, dur) {
  const o = OV[beat]; if (!o) return { seg: 0, f: local / dur, n: 1, plaque: null, small: [], t0: 0, t1: dur };
  const off = CH[beat], n = off.length; let seg = 0;
  for (let i = 0; i < n; i++) if (local >= off[i] - 1e-6) seg = i;
  const t0 = off[seg], t1 = seg + 1 < n ? off[seg + 1] : dur; let g = seg; while (g > 0 && o.c[g].hold) g--; const pt0 = off[g];
  return { pt0, seg, f: Math.min(1, Math.max(0, (local - t0) / Math.max(.001, t1 - t0))), n, t0, t1, plaque: plaqueOf(beat, seg),
    small: (o.small || []).filter(s => seg >= s.from && seg < s.to).map(s => s.t) };
}
export const stageSpan = (beat, seg, dur) => { const off = CH[beat], n = off.length; return [off[seg], seg + 1 < n ? off[seg + 1] : dur]; };
