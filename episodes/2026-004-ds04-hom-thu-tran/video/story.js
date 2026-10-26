// ds04 "Hòm thư tràn" — timeline (single source of truth for picture, subtitles, SRT and sound events).
//
// HOW THE TIMES WERE FIXED (same method as ds02/ds03; see tools/align.py, words.json):
//  1. Beat starts/durations: assets/audio/vo.vi/vo.json (symlinked as ./vo.json). The VO is placed at 0.00 s and never cut or stretched.
//  2. Inside a beat the storyboard only had syllable-proportional estimates. They were replaced by measurements on the real audio:
//     a) `ffmpeg silencedetect=noise=-38dB:d=0.12` on each beat_XX.wav gives every real pause (commas, colons, full stops);
//     b) faster-whisper (medium, vi, word_timestamps) on each beat file gives word onsets -> words.json. Whisper mis-hears the TTS
//        ("Khao Luông", "Bao Địt Kiều", "Back Pressure"), so its TEXT is ignored; only the ONSET TIMES were used, and where the two disagreed the pauses win.
//        The first word of a beat is unreliable (0.5 s pad) and is never used.
//     Values below are absolute seconds on the final timeline: measurements of this one TTS take; regenerate the VO -> redo them.
//  3. Nothing here was checked by ear; a human listen is still required (QA). B7-B9 are spoken with `tts_text` ("kiu bách-lốc", "bounded kiu"): not judged here.

export const FPS = 24;
export const DUR = 82.86;           // 1989 frames; VO ends 78.86, silent tail 4.0 s
export const VO_END = 78.86;
export const q8 = t => Math.floor(t * 8 + 1e-6) / 8;
export const q12 = t => Math.floor(t * 12 + 1e-6) / 12;

const VO = await (await fetch('vo.json')).json();
export const BEAT = {};            // BEAT[n] = {t0, t1, text}
for (const b of VO.beats) BEAT[b.beat] = { t0: b.start, t1: +(b.start + b.duration).toFixed(3), text: b.text };

// Subtitles: text copied from vo.json (chunks cut at punctuation), boundaries sit in the measured pauses. [t0, t1]
const sub = (id, beat, a, b, text) => ({ id, beat, t0: a, t1: b, text });
export const SUBS = [
  sub('sub_b1a', 1, 0.00, 1.45, 'Hòm thư kho lương đầy ứ.'),
  sub('sub_b1b', 1, 1.45, 3.10, 'Thư rơi xuống đất, ướt mưa.'),
  sub('sub_b2a', 2, 3.18, 5.48, 'Làng Đình Sinh, năm ấy có một nghìn người.'),
  sub('sub_b2b', 2, 5.48, 6.95, 'Nhà nào cũng có hòm thư.'),
  sub('sub_b2c', 2, 6.95, 10.15, 'Thư xin gạo, đổi thóc của cả làng đều bỏ vào hòm kho lương.'),
  sub('sub_b2d', 2, 10.15, 11.52, 'Một mình chú Tào đọc.'),
  sub('sub_b3', 3, 11.56, 14.46, 'Ngày thường: thư đến bao nhiêu, chú đọc hết bấy nhiêu.'),
  sub('sub_b4a', 4, 14.50, 16.70, 'Mùa giáp hạt: thư đến nhanh hơn chú đọc.'),
  sub('sub_b4b', 4, 16.70, 19.78, 'Hòm đầy dần. Sáng nay vẫn còn thư từ hôm kia.'),
  sub('sub_b5a', 5, 19.84, 21.60, 'Phiên chợ: hòm tràn.'),
  sub('sub_b5b', 5, 21.60, 23.35, 'Thư rơi xuống đất, mưa làm nhoè mực.'),
  sub('sub_b5c', 5, 23.35, 26.00, 'Có lá, đến lượt đọc thì người gửi đã thôi cần.'),
  sub('sub_b6a', 6, 26.06, 29.08, 'Làng đóng hòm có ngăn đếm: đầy rồi thì treo biển "khoan đã",'),
  sub('sub_b6b', 6, 29.08, 30.90, 'người gửi giữ thư lại mai gửi.'),
  sub('sub_b6c', 6, 30.90, 32.90, 'Kho gọi thêm hai người cùng chú Tào đọc thư.'),
  sub('sub_b6d', 6, 32.90, 36.15, 'Cái giá: người gửi phải chậm lại, và kho tốn thêm người.'),
  sub('sub_b7a', 7, 36.28, 38.08, 'Trong hệ thống, hòm thư là hàng đợi.'),
  sub('sub_b7b', 7, 38.08, 41.10, 'Thư dồn trong hòm là queue backlog — phần việc tồn đọng.'),
  sub('sub_b8a', 8, 41.22, 42.46, 'Hàng đợi chỉ là chỗ chờ.'),
  sub('sub_b8b', 8, 42.46, 44.71, 'Nếu việc đến nhanh hơn việc được xử lý mãi,'),
  sub('sub_b8c', 8, 44.71, 47.61, 'backlog cứ dài ra, và thời gian chờ tăng theo.'),
  sub('sub_b9a', 9, 47.76, 49.71, 'Hòm có giới hạn là bounded queue:'),
  sub('sub_b9b', 9, 49.71, 53.11, 'đầy thì thường từ chối việc mới, thay vì để tồn đọng mãi.'),
  sub('sub_b10a', 10, 53.18, 55.91, 'Biển "khoan đã" là backpressure: bên nhận đẩy ngược lại,'),
  sub('sub_b10b', 10, 55.91, 58.21, 'để bên gửi chậm lại hoặc bị từ chối bớt.'),
  sub('sub_b11a', 11, 58.28, 60.85, 'Người gửi là producer, người đọc là consumer.'),
  sub('sub_b11b', 11, 60.85, 64.13, 'Thêm consumer cùng đọc một hàng đợi thì xử lý nhanh hơn —'),
  sub('sub_b11c', 11, 64.13, 66.00, 'miễn là chỗ phía sau chịu nổi.'),
  sub('sub_b12a', 12, 66.02, 68.58, 'Khác với làng ở chỗ: hàng đợi trong máy không ướt mưa.'),
  sub('sub_b12b', 12, 68.58, 72.31, 'Nhưng nếu không được lưu bền, máy sập vẫn có thể làm mất message.'),
  // beat 13 uses the vermilion cartouche (closing_line) instead of a subtitle slip
  sub('sub_b14', 14, 76.14, 79.06, 'Nhưng rồi… Cam đi xóm Bến, trời tối mà chưa về.'),
];

// On-screen text variables (VI). Copied from the storyboard "Bảng biến chữ". A " — " splits a plaque into title (Alfa Slab) + sub-line (Noto Serif).
export const TXT = {
  hook_text: 'Hòm thư tràn',
  village_name: 'Làng Đình Sinh', village_stats: '1.000 người · 1 người đọc thư',
  head_normal: 'Ngày thường — hòm vơi',
  head_gap: 'Giáp hạt — thư đến nhanh hơn đọc',
  head_overflow: 'Phiên chợ — hòm tràn, thư hỏng',
  head_box: 'Hòm có giới hạn — biển "khoan đã", thêm người đọc',
  old_letter_tag: 'hôm kia',
  sign_text: 'khoan đã',
  backlog_title: 'QUEUE BACKLOG — việc tồn đọng',
  rate_term: 'arrival rate > processing rate', rate_gloss: 'hàng đợi dài mãi',
  bounded_term: 'bounded queue', bounded_gloss: '= hàng đợi có giới hạn',
  bp_term: 'backpressure', bp_gloss: '= đẩy ngược để bên gửi chậm lại',
  sender_label: 'Bên gửi',
  producer_tag: 'producer', consumer_tag: 'consumer', consumer_count: '×3',
  differs_label: 'Khác với làng: không ướt mưa — nhưng vẫn có thể mất',
  closing_a: 'Hòm thư không làm việc thay ai.', closing_b: 'Nó chỉ cho việc một chỗ để chờ.',
  next_ep: 'Tập sau: Chờ đến bao giờ?',
  disclaimer_fiction: 'Làng Đình Sinh là làng hư cấu.',
  disclaimer_tts: 'Giọng đọc được tạo bằng TTS.',
};

// Cue times (absolute seconds). Comment after each: what it is pinned to (word onset from words.json / pause).
export const Q = {
  // B1 hook (0-2.88): "Hòm thư kho lương đầy ứ" 0.2-0.86 ; "Thư rơi" 1.48 ; "xuống đất" 1.86-2.06 ; "ướt mưa" 2.40
  printY: [0.0, 0.35], printR: [0.2, 0.55], printG: [0.35, 0.7],
  hookPlaque: [0.3, 0.6], hookStamp: [0.6, 0.85],
  drop1: [1.45, 1.95], drop2: [2.05, 2.55],
  slide12: [2.88, 3.13],
  // B2 (3.18-11.26)
  villagePlaque: [3.30, 3.60], statsLine: 4.55,                // "Đình Sinh" 3.48-3.66 ; "một nghìn" 4.66
  duaIn: [5.35, 6.55], quytIn: [6.95, 8.0], keepIn: [8.3, 9.8], flipHurry: [10.4, 11.2],   // "Nhà nào cũng có hòm thư" 5.82-6.62 ; "Thư xin gạo" 7.10 ; "đều bỏ vào hòm" 8.9-9.7 ; "Một mình chú Tào đọc" 10.44-11.26
  slide23: [11.26, 11.51],
  // B3 (11.56-14.2)
  headNormal: [11.65, 11.95], flips: [12.05, 12.9, 13.7], readOne: 13.85,
  slide34: [14.20, 14.45],
  // B4 (14.5-19.54)
  headGap: [14.60, 14.90], sun: [15.4, 16.6, 17.35], lvl: [15.45, 16.65, 17.4], tilt: [17.9, 18.7], oldTag: [18.60, 18.90],   // "thư đến nhanh hơn" 15.4 ; "Hòm đầy dần" 17.18-17.7 ; "Sáng nay vẫn còn thư" 18.08-18.7 ; "hôm kia" 19.0
  slide45: [19.54, 19.79],
  // B5 (19.84-25.76)
  headOver: [19.95, 20.25], rainOn: 20.0, poke: [20.4, 21.2], fall: [21.75, 22.3], blot: [22.55, 23.3], grandma: [23.45, 25.7],   // "hòm tràn" 20.38-20.9 ; "Thư rơi xuống đất" 21.75-22.33 ; "mưa làm nhoè mực" 22.55-23.2 ; "Có lá" 23.5 ... "thôi cần" 25.28
  slide56: [25.76, 26.01],
  // B6 (26.06-35.98)
  headBox: [26.15, 26.45], cellsIn: [26.4, 26.8], fillCells: [27.85, 28.45], signDrop: [28.45, 28.8], signText: 28.75, hold: [29.1, 30.5],   // "ngăn đếm" 27.0-27.2 ; "đầy rồi thì" 27.92 ; "treo biển" 28.32-28.46 ; "khoan đã" 28.6-28.82
  newIn: [31.0, 31.9], gold1: 33.85, gold2: 34.95,            // "Kho gọi thêm hai người" 31.0-31.7 ; "người gửi phải chậm lại" 33.85 ; "và kho tốn thêm người" 34.93
  // B6 -> B7: the mõ in the gap (35.98-36.28), the paper is turned over
  mo1: 36.03, flip1: [35.78, 36.53], flip1mid: 36.06,
  // B7 (36.28-40.76)  "Trong hệ thống" 36.3-36.7 ; "hòm thư là hàng đợi" 37.14-37.8 ; "Thư dồn trong hòm" 38.28-38.9 ; "queue backlog" 39.18-39.7 ; "phần việc tồn đọng" 40.0-40.76
  backTitle: [36.45, 36.75], boxIn7: [36.95, 37.45], pile7: [38.35, 39.55], bracket: [40.15, 40.45],
  // B8 (41.06-47.30)  "chỗ chờ" 41.64 ; "Nếu việc đến nhanh hơn" 42.44-43.3 ; "xử lý mãi" 43.88-44.3 ; "backlog" 44.74 ; "cứ dài ra" 45.04-45.5 ; "thời gian chờ tăng theo" 46.08-46.9
  pulse8: 41.66, arrIn: [42.96, 43.36], arrOut: [43.66, 44.01], rateLabel: [44.71, 45.01], grow: [45.06, 45.56, 46.06], clock: [45.91, 46.21],
  out8: [47.46, 47.76],
  // B9 (47.6-52.72)  "giới hạn" 48.02-48.3 ; "bounded queue" 48.66-49.16 ; "từ chối việc mới" 50.4-50.8 ; "để tồn đọng mãi" 51.88-52.7
  fullLine: [48.26, 48.56], boundedLabel: [48.76, 49.06], newFly: [50.11, 50.71], bounce: [50.71, 51.41], xMark: [51.31, 51.61],
  // B10 (53.02-57.82)  "Biển khoan đã" 52.92-53.7 ; "backpressure" 53.78-54.3 ; "đẩy ngược lại" 55.08-55.6 ; "chậm lại" 56.46-56.9 ; "bị từ chối bớt" 57.0-57.8
  signIn10: [53.31, 53.66], senderTag: 53.76, bpLabel: [53.96, 54.26], backArrow: [55.16, 55.66], retreat: [56.16, 57.46], third: [56.76, 57.36], xMark10: 57.41,
  out10: [57.98, 58.28],
  // B11 (58.12-65.56)  "producer" 58.76 ; "consumer" 60.04 ; "Thêm consumer" 60.98-61.5 ; "xử lý nhanh hơn" 63.04-63.7 ; "miễn là chỗ phía sau chịu nổi" 64.26-65.4
  producerIn: [58.66, 59.01], consumer1: [59.86, 60.21], consumer23: [61.26, 61.76], count: 61.71, lower: [63.06, 63.86], storeIn: [64.36, 64.71], shake: [64.86, 65.71],
  out11: [65.72, 66.02],
  // B12 (65.86-71.94)  "Khác với làng ở chỗ" 65.9-66.67 ; "không ướt mưa" 67.6-68.0 ; "máy sập" 70.24-70.7 ; "làm mất message" 71.04-71.9
  differsLabel: [66.16, 66.46], serverIn: [66.36, 66.86], rain12: [67.21, 68.86], bolt: [70.36, 70.61], melt: [70.96, 71.26, 71.56],
  // B12 -> B13: flip back
  flip2: [71.83, 72.63], flip2mid: 72.13,
  // B13 (72.24-75.68)
  closeA: [72.50, 72.80], closeB: [74.06, 74.36], seal13: [75.46, 75.66],
  // B13 -> B14 slide
  slide7: [75.72, 76.32],
  // B14 (75.98-78.70)
  nextPlaque: [76.32, 76.62], dark: [76.96, 77.86, 78.36],
  // B15 tail
  rinse: [78.86, 79.71], sealEnd: [79.71, 80.06], disclaim: [79.91, 80.21],
};

// ---- sound events (foley + cues), exported through window.EV for mix.py ----
export function events() {
  const E = [], add = (t, type, o = {}) => E.push({ t: +t.toFixed(3), type, ...o });
  // B1: silence for 0.15 s, then the zither note (mix.py); rain, paper, the seal, two drops in the puddle
  add(0.05, 'baren', { d: .45, v: .7 }); add(0.35, 'block', { v: .4 }); add(0.55, 'block', { v: .45 }); add(0.75, 'block', { v: .5 });
  add(Q.hookPlaque[0], 'slip', { v: .8 }); add(Q.hookStamp[0], 'seal', { v: .9 });
  add(0.2, 'rain', { d: 3.4, v: .5 });
  add(1.5, 'drip', { v: .8 }); add(2.1, 'drip', { v: .8 });
  add(Q.slide12[0], 'scroll', { d: .26, v: .6 });
  // B2: wind in the bamboo, letters into the box
  add(Q.villagePlaque[0], 'slip', { v: .7 }); add(Q.villagePlaque[1] + .1, 'seal', { v: .6 }); add(Q.statsLine, 'tach', { v: .8 });
  add(3.45, 'wind', { d: 7.5, v: .5 });
  add(5.9, 'steps', { d: .7, v: .4 }); add(6.5, 'paper', { v: .5 }); add(6.62, 'dull', { v: .5 });
  add(7.4, 'steps', { d: .6, v: .4 }); add(7.9, 'paper', { v: .5 }); add(8.0, 'dull', { v: .5 });
  [8.5, 9.0, 9.5].forEach(t => add(t, 'paper', { v: .45 }));
  [10.5, 10.9].forEach(t => add(t, 'paper', { v: .35 }));
  add(Q.slide23[0], 'scroll', { d: .26, v: .6 });
  // B3
  add(Q.headNormal[0], 'slip', { v: .7 });
  Q.flips.forEach(t => add(t, 'paper', { v: .5 }));
  add(Q.slide34[0], 'scroll', { d: .26, v: .6 });
  // B4: letters pile up faster, a woodblock for each step
  add(Q.headGap[0], 'slip', { v: .7 });
  Q.lvl.forEach(t => add(t, 'tach', { v: .7 }));
  for (let i = 0; i < 5; i++) add(15.9 + i * .55, 'paper', { v: .35 });
  add(Q.oldTag[0], 'tach', { v: .8 });
  add(Q.slide45[0], 'scroll', { d: .26, v: .6 });
  // B5: rain thickens; wet papers
  add(Q.headOver[0], 'slip', { v: .7 });
  add(Q.rainOn, 'rain', { d: 5.9, v: .8 });
  for (let t = Q.fall[0]; t < Q.fall[1] + .3; t += .22) add(t, 'tach', { v: .5 });
  [22.0, 22.3, 22.6].forEach(t => add(t, 'wet', { v: .6 }));
  add(Q.slide56[0], 'scroll', { d: .26, v: .6 });
  // B6: the box with cells, the bamboo sign "cạch", two people sit down
  add(Q.headBox[0], 'slip', { v: .7 });
  add(Q.cellsIn[0], 'tach', { v: .7 });
  for (let t = Q.fillCells[0]; t < Q.fillCells[1]; t += .15) add(t, 'paper', { v: .4 });
  add(28.4, 'dull', { v: .7 }); add(Q.signDrop[0] + .25, 'lock', { v: .9 });
  add(29.4, 'steps', { d: .9, v: .35 });
  add(31.1, 'steps', { d: .7, v: .4 }); add(31.8, 'dull', { v: .5 }); add(31.9, 'dull', { v: .5 });
  add(Q.gold1, 'tach', { v: .6 }); add(Q.gold2, 'tach', { v: .6 });
  // B6 -> B7: the one mõ, then the paper is turned
  add(Q.mo1, 'mo', { v: 1 }); add(Q.flip1[0], 'flip', { d: .75, v: .8 });
  // B7
  add(Q.backTitle[0], 'slip', { v: .8 }); add(Q.backTitle[1] + .1, 'seal', { v: .9 });
  add(Q.boxIn7[0], 'tach', { v: .7 });
  for (let t = Q.pile7[0]; t < Q.pile7[1]; t += .22) add(t, 'paper', { v: .45 });
  add(Q.bracket[0], 'tach', { v: .8 });
  // B8: even ticks, clock ticks speeding up
  add(Q.pulse8, 'dull', { v: .6 }); add(Q.arrIn[0], 'baren', { d: .3, v: .5 }); add(Q.arrOut[0], 'baren', { d: .25, v: .4 });
  add(Q.rateLabel[0], 'slip', { v: .7 }); Q.grow.forEach(t => add(t, 'tach', { v: .7 }));
  add(Q.clock[0], 'tick', { d: 1.4, v: .6 });
  // B9
  add(Q.out8[0], 'wash', { d: .35, v: .5 });
  add(Q.fullLine[0], 'tach', { v: .8 }); add(Q.boundedLabel[0], 'slip', { v: .8 });
  add(Q.newFly[1] - .05, 'dull', { v: .7 }); add(Q.xMark[0], 'dull', { v: .8 });
  // B10
  add(Q.signIn10[0], 'lock', { v: .9 }); add(Q.senderTag, 'tach', { v: .6 }); add(Q.bpLabel[0], 'slip', { v: .7 });
  add(Q.backArrow[0], 'scroll', { d: .3, v: .4 }); add(Q.xMark10, 'dull', { v: .8 });
  // B11
  add(Q.out10[0], 'wash', { d: .3, v: .4 });
  add(Q.producerIn[0], 'tach', { v: .7 }); add(Q.consumer1[0], 'tach', { v: .7 }); add(Q.consumer23[0], 'tach', { v: .7 }); add(Q.consumer23[1], 'tach', { v: .7 });
  for (let t = Q.lower[0]; t < Q.lower[1]; t += .2) add(t, 'paper', { v: .4 });
  add(Q.storeIn[0], 'tach', { v: .7 }); add(Q.shake[0] + .1, 'thud', { v: .35 }); add(Q.shake[0] + .5, 'thud', { v: .3 });
  // B12
  add(Q.out11[0], 'wash', { d: .35, v: .5 }); add(Q.differsLabel[0], 'slip', { v: .7 }); add(Q.serverIn[0], 'tach', { v: .6 });
  add(Q.rain12[0], 'rain', { d: 1.6, v: .35 });
  add(Q.bolt[0], 'thunder', { v: 1 });
  Q.melt.forEach(t => add(t, 'paper', { v: .35 }));
  // B13
  add(Q.flip2[0], 'flip', { d: .8, v: .8 });
  add(Q.closeA[0], 'slip', { v: .6 }); add(Q.closeB[0], 'slip', { v: .6 });
  add(Q.seal13[0], 'seal', { v: 1.1 });
  // B14: night, a few crickets
  add(Q.slide7[0], 'scroll', { d: .6, v: .6 }); add(Q.nextPlaque[0], 'slip', { v: .7 });
  add(76.36, 'cricket', { d: 2.6, v: .5 });
  Q.dark.forEach(t => add(t, 'thud', { v: .3 }));
  // B15
  add(Q.rinse[0], 'wash', { d: .7, v: .8 }); add(Q.sealEnd[0], 'seal', { v: 1.25 }); add(Q.disclaim[0], 'slip', { v: .6 });
  return E;
}
