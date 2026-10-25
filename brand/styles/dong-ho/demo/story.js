// Timeline (single source of truth): printing, plaque and caption, camera, and the sound events derived from them.
export const DUR = 21.0;
export const q8 = t => Math.floor(t * 8) / 8;     // figures and nature: 8 fps

export const T = {
  // Printing, block by block: key line first, then each colour lands slightly off and snaps into register
  print: { K: [1.0, 1.6], Y: [2.1, 2.6], R: [2.9, 3.4], G: [3.7, 4.2] },
  plaque: [5.0, 5.4], stamp: [5.6, 5.85], plaqueOut: [17.0, 17.4],
  sub: [7.4, 7.9], subOut: [12.0, 12.4],
  push: [6.0, 13.0],       // very slow push toward the elder
  zoom: [13.0, 14.4],      // crash-zoom into the texture
  hold: [14.4, 16.4],      // look at the medium itself
  pull: [16.4, 17.9],      // pull back to the whole sheet
  wash: [17.9, 19.3],      // the print lifts off and the sheet goes back to paper
  endStamp: [19.5, 19.8],  // only the stamp remains
};
export const SUB = 'Muốn nhắn ai câu gì, phải nhờ cụ Bá chuyển giúp.';

// Sound events (foley and cues) — exported through window.EV for the mixer
export function events() {
  const E = [];
  const add = (t, type, o = {}) => E.push({ t, type, ...o });
  // printing: baren rub while each block takes the ink, a dull thud when it lands
  for (const [k, [a, b]] of Object.entries(T.print)) { add(a, 'baren', { d: b - a + .1, v: k === 'K' ? 1 : .8 }); add(b, 'block', { v: k === 'K' ? 1 : .75 }); }
  add(T.plaque[0], 'slip', { v: .8 }); add(T.stamp[0], 'seal', { v: 1 });
  add(T.sub[0], 'slip', { v: .6 }); add(T.subOut[0], 'slip', { v: .5 });
  add(T.zoom[0] - .05, 'whoosh', { d: 1.5, v: .9 });
  add(T.hold[0], 'texture', { d: T.hold[1] - T.hold[0] + .6, v: .8 });
  add(T.pull[0], 'scroll', { d: 1.6, v: .8 });
  add(T.wash[0], 'wash', { d: T.wash[1] - T.wash[0] + .3, v: .9 });
  add(T.endStamp[0], 'seal', { v: 1.25 });
  return E;
}
