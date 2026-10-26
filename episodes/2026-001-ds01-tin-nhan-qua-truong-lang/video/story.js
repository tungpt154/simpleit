// ds01 "Tin nhắn phải đi qua trưởng làng" — timeline (single source of truth for picture, subtitles, SRT and sound events).
//
// HOW THE TIMES WERE FIXED (see also tools/align.py, words.json):
//  1. Beat starts/durations: assets/audio/vo.vi/vo.json (symlinked as ./vo.json). The VO is placed at 0.00 s and never cut or stretched.
//  2. Inside a beat the storyboard only had syllable-proportional estimates. They were replaced by measurements on the real audio:
//     a) `ffmpeg silencedetect=noise=-38dB:d=0.12` on each beat_XX.wav gives every real pause (commas, dashes, full stops) -> PAUSES below;
//     b) faster-whisper (medium, vi, word_timestamps) on each beat file gives word onsets -> words.json. Whisper often mis-spells the
//        TTS ("Lạng Đình Sinh", "cụ bá Trường Lạng"), so its TEXT is ignored; only the word ONSET TIMES were used, and only where they agree
//        with the pauses from (a) (monotonic, inside the voiced run). Where the two disagreed, (a) wins.
//     Values below are absolute seconds on the final timeline. They are measurements of this one TTS take: regenerate the VO -> redo them.
//  3. Nothing here was checked by ear except through the rendered frames/waveform; a human listen is still required (QA).

export const FPS = 24;
// v2 (2026-10-26): the voice-over of beat 3 was re-recorded ("uống trà", +0.24 s). All cue times below were measured on v1 ("old time");
// warp() maps old time -> the current VO timeline and unwarp() the other way. Beats 1-2 are unchanged, B3 is stretched between measured
// anchors (re-measured with silencedetect on the new beat_03.wav: pauses 10.12-10.33 and 10.96-11.43, end 13.05), from B4 on everything is +0.24 s.
const A_OLD = [0, 9.48, 11.07, 11.37, 12.69, 13.14], A_NEW = [0, 9.48, 10.963, 11.431, 13.05, 13.38], SHIFT = 0.24;
const pw = (t, X, Y) => { if (t >= X[X.length - 1]) return Y[Y.length - 1] + (t - X[X.length - 1]); if (t <= 0) return t; let i = 0; while (t > X[i + 1]) i++; return Y[i] + (t - X[i]) * (Y[i + 1] - Y[i]) / (X[i + 1] - X[i]); };
export const warp = t => pw(t, A_OLD, A_NEW);
export const unwarp = t => pw(t, A_NEW, A_OLD);
export const DUR = 79.25;           // 1902 frames; VO ends 75.18 (+0.24 vs v1), silent tail 4.0 s to 79.18
export const VO_END = 75.18;
export const q8 = t => Math.floor(t * 8 + 1e-6) / 8;      // figures and nature: 8 fps
export const q12 = t => Math.floor(t * 12 + 1e-6) / 12;   // sun / clock: 12 fps

const VO = await (await fetch('vo.json')).json();
export const BEAT = {};            // BEAT[n] = {t0, t1, text}
for (const b of VO.beats) BEAT[b.beat] = { t0: b.start, t1: +(b.start + b.duration).toFixed(3), text: b.text };

// real pauses (s), from silencedetect, [start, end] absolute
export const PAUSES = {
  1: [[.73, 1.15]], 2: [[3.11, 3.50], [4.58, 5.02], [5.89, 6.16], [7.04, 7.35]], 3: [[10.13, 10.42], [11.07, 11.37]],
  4: [[13.89, 14.27], [15.79, 16.25]], 5: [[18.56, 18.86], [19.50, 19.99], [22.48, 23.00], [23.83, 24.12]],
  6: [[27.01, 27.25], [27.83, 28.28], [29.35, 29.56], [30.08, 30.21], [30.66, 31.38]], 7: [[33.47, 33.71], [34.91, 35.38]],
  8: [[38.17, 38.47], [39.28, 39.69]], 9: [[42.98, 43.20], [43.60, 43.98], [44.50, 45.06], [47.65, 47.97], [48.62, 48.80]],
  10: [[50.65, 50.94], [52.06, 52.45]], 11: [[55.67, 55.95], [56.77, 57.12]], 12: [[59.80, 60.27], [61.59, 62.07], [64.22, 64.48], [65.04, 65.39], [66.20, 66.40]],
  13: [[69.09, 69.67]], 14: [[72.82, 73.19], [73.86, 74.17]],
};

// Subtitles: text copied from vo.json (unchanged); chunk boundaries sit in the measured pauses. [t0, t1]
const sub = (id, beat, a, b, text) => ({ id, beat, t0: a, t1: b, text });
export const SUBS = [
  sub('sub_b1a', 1, 0.00, 2.45, VO.beats[0].text),
  sub('sub_b2a', 2, 2.46, 4.95, 'Làng Đình Sinh, năm ấy có năm mươi người.'),
  sub('sub_b2b', 2, 5.00, 7.30, 'Luật làng có một điều: muốn nhắn ai câu gì,'),
  sub('sub_b2c', 2, 7.30, 9.60, 'phải nhờ cụ Bá — trưởng làng — chuyển giúp.'),
  sub('sub_b3a', 3, 9.48, 11.30, 'Lúc năm mươi người: không vấn đề gì.'),
  sub('sub_b3b', 3, 11.30, 13.10, 'Cụ vừa chuyển tin, vừa uống trà.'),
  sub('sub_b4a', 4, 13.14, 16.15, 'Lúc hai trăm người: cụ không làm gì khác ngoài chuyển tin.'),
  sub('sub_b4b', 4, 16.15, 17.60, 'Việc làng đành để đấy.'),
  sub('sub_b5a', 5, 17.68, 19.70, 'Lúc một nghìn người: cả làng chờ cụ.'),
  sub('sub_b5b', 5, 19.70, 22.95, 'Bà Hai muốn hỏi bác Thiết một câu, đứng đợi từ sáng tới trưa.'),
  sub('sub_b5c', 5, 22.95, 25.30, 'Bác Thiết rảnh tay — chỉ là tin chưa tới.'),
  sub('sub_b6a', 6, 25.34, 28.25, 'Cụ Bá vuốt râu: "Việc chuyển tin, giao cho người khác."'),
  sub('sub_b6b', 6, 28.25, 31.30, 'Làng lập một đội đưa tin — năm người, chạy cùng lúc.'),
  sub('sub_b6c', 6, 31.30, 32.90, 'Cụ chỉ giữ lại việc quyết định.'),
  sub('sub_b7', 7, 32.92, 36.50, 'Trong hệ thống, cụ Bá có tên: bottleneck — nút thắt cổ chai.'),
  sub('sub_b8a', 8, 36.66, 39.50, 'Khi mọi yêu cầu phải đi qua một chỗ — điều phối tập trung —'),
  sub('sub_b8b', 8, 39.50, 41.90, 'cả hệ thống chỉ chạy nhanh bằng chỗ đó.'),
  sub('sub_b9a', 9, 42.00, 44.85, 'Số việc xong mỗi giờ — throughput — bị chặn lại.'),
  sub('sub_b9b', 9, 44.85, 47.80, 'Việc đến nhiều hơn sức xử lý thì phải xếp hàng,'),
  sub('sub_b9c', 9, 47.80, 49.50, 'nên thời gian chờ — latency — tăng lên.'),
  sub('sub_b10a', 10, 49.58, 52.35, 'Ai cũng phải đứng đợi tin đi rồi về mới làm tiếp —'),
  sub('sub_b10b', 10, 52.35, 54.15, 'gọi là giao tiếp đồng bộ.'),
  sub('sub_b11a', 11, 54.20, 57.00, 'Cách làng làm gọi là scale out: thêm người làm song song,'),
  sub('sub_b11b', 11, 57.00, 58.90, 'thay vì bắt một người làm nhanh hơn.'),
  sub('sub_b12a', 12, 58.98, 61.85, 'Khác với làng ở chỗ: máy không biết mệt như cụ Bá.'),
  sub('sub_b12b', 12, 61.85, 64.35, 'Nhưng mỗi máy vẫn chỉ xử lý được chừng ấy việc mỗi giây —'),
  sub('sub_b12c', 12, 64.35, 67.30, 'quá mức đó, việc phải xếp hàng, hoặc bị bỏ.'),
  // beat 13 uses the red cartouche (closing_line) instead of a subtitle slip
  sub('sub_b14', 14, 72.46, 75.00, VO.beats[13].text),
];

// On-screen text variables (VI). Copied from storyboard "Bảng biến chữ" / script.
export const TXT = {
  hook_text: ['Cả làng xếp hàng —', 'để nhắn một câu'],
  title_village: ['Làng Đình Sinh', '· 50 người'],
  diag_a: 'Người A', diag_chief: 'Trưởng làng', diag_b: 'Người B',
  head_50: ['50 người —', 'không vấn đề'],
  head_200: ['200 người —', 'cụ chỉ còn chuyển tin'],
  scroll_dike: 'Việc đê', scroll_harvest: 'Việc mùa',
  head_1000: ['1.000 người —', 'cả làng chờ'],
  head_team: ['Đội đưa tin:', '5 người'],
  eng_title: 'BOTTLENECK', eng_sub: 'nút thắt cổ chai',
  eng_server: 'Server trung tâm',
  centralized_coordination: 'centralized coordination',
  eng_many_in: 'mọi yêu cầu',
  throughput_label: 'throughput = việc xong / giờ',
  latency_label: 'latency = thời gian chờ',
  sync_label: 'synchronous communication',
  sync_note: 'đợi xong mới làm tiếp',
  scale_out_label: 'scale out',
  scale_out_note: 'thêm người, không phải ép một người',
  differs_label: 'Khác với làng: máy không mệt — nhưng vẫn có giới hạn',
  closing_a: 'Hệ thống không chậm vì người trong làng làm việc chậm.',
  closing_b: 'Nó chậm vì tất cả đều phải đi qua cùng một người.',
  next_ep: ['Tập sau:', 'Năm người đưa tin, một hàng dài'],
  disclaimer_fiction: 'Làng Đình Sinh là làng hư cấu.',
  disclaimer_tts: 'Giọng đọc được tạo bằng TTS.',
};

// Cue times (absolute seconds). Tag after each: what it is pinned to.
export const Q = {
  // B1 hook
  printY: [0.0, 0.35], printR: [0.2, 0.55], printG: [0.4, 0.75],
  hookPlaque: [0.3, 0.6], hookStamp: [0.6, 0.85],
  // B1 -> B2 slide in the 0.30 s gap
  slide12: [2.16, 2.46],
  // B2
  villagePlaque: [2.70, 3.05],     // "Làng Đình Sinh" onset 2.74 (whisper)
  diagA: 6.30, diagChief: 7.78, diagB: 8.74,     // "muốn nhắn" 6.24 / "cụ Bá" 7.78 / "chuyển giúp" 8.74
  whisperA: [3.2, 6.9],            // villager A whispers into the ear (after the pause at 3.11-3.50 -> during "năm ấy có năm mươi người" + "Luật làng...")
  turnToB: 7.35,                   // chief turns to B at "phải nhờ cụ Bá" (end of pause)
  // B3 / B4
  head50: [9.50, 9.85],
  head200: [13.20, 13.55],
  scrolls: 16.25,                  // "Việc làng đành để đấy" starts after the pause 15.79-16.25
  scrollLabels: 16.55,
  // B4 -> B5 : wash out in the gap, B5 prints in
  wash45: [17.15, 17.55],
  head1000: [17.85, 18.2],
  crowdTurn: 18.9,                 // "cả làng chờ cụ" 18.86
  sunRise: [21.2, 22.5],           // "đứng đợi từ sáng tới trưa" 21.34 -> 22.48
  thietAttn: 23.0,                 // "Bác Thiết" after pause 22.48-23.00
  letterBlink: [24.3, 24.95],      // "chỉ là tin chưa tới" 24.12-24.92
  // B5 -> B6
  wash56: [25.00, 25.34],
  stroke: [25.5, 27.0],            // "vuốt râu" / "Việc chuyển tin"
  headTeam: [29.56, 29.9],         // "năm người" (after pause 29.35-29.56)
  couriersIn: 29.56,
  couriersRun: [30.2, 31.2],       // "chạy cùng lúc" 30.21-30.66
  // B6 -> B7 : paper turned over
  mo1: 32.65,                      // first mõ strike, inside the gap 32.62-32.92
  flip1: [32.72, 33.60],
  engPlaque: [34.30, 34.62], engStamp: [34.55, 34.80],   // "bottleneck" onset ~34.50, ends ~34.91
  serverBox: [35.0, 35.35], serverTag: 35.45, boxPulse: [35.5, 35.95],   // "nút thắt cổ chai" 35.38-36.18
  // B8
  arrowsIn: [36.75, 38.25],        // "Khi mọi yêu cầu phải đi qua một chỗ" 36.66-38.17 ; five arrows 0.3 s apart
  manyInTag: 36.9,
  coordLabel: [38.47, 38.8],       // "điều phối tập trung" 38.47-39.28
  arrowOut: [39.7, 40.1],          // "cả hệ thống chỉ chạy..." 39.69
  // B9
  throughputLabel: [43.20, 43.5],  // "throughput" 43.20-43.60
  doneTicks: 43.2,
  queueGrow: [45.1, 47.0],         // "Việc đến nhiều hơn sức xử lý thì phải xếp hàng" 45.06-46.8
  latencyLabel: [47.97, 48.3],     // "latency" 47.97-48.62
  clockFast: [47.97, 49.4],
  // B10
  returnArrow: 49.62,
  letterLoop: [49.7, 52.3],        // "Ai cũng phải đứng đợi tin đi, rồi về mới làm tiếp"
  syncLabel: [52.45, 52.8],        // "gọi là giao tiếp đồng bộ" 52.45-53.70
  syncNote: 53.2,
  // B11
  boxShake: [54.45, 54.7], boxSplit: [54.7, 55.2],
  scaleLabel: [55.15, 55.5],       // "scale out" onset ~55.15 (whisper) ends 55.67
  cellsRun: [55.95, 57.0],         // "thêm người làm song song" 55.95-56.77
  scaleNote: 56.2,
  // B12
  clear12: [58.70, 59.00],
  differsLabel: [59.05, 59.4],
  noteNeq: 59.3,
  limitBar: [62.1, 62.5],          // "Nhưng mỗi máy vẫn chỉ xử lý được" 62.07
  lettersPile: [65.4, 66.2],       // "việc phải xếp hàng" 65.39-66.20
  lettersDrop: 66.4,               // "hoặc bị bỏ" 66.40-66.92
  // B12 -> B13 : flip back
  mo2: 66.85,
  flip2: [67.00, 67.85],
  closeA: [67.55, 67.9], closeB: [69.67, 70.0],    // second sentence after the pause 69.09-69.67
  seal13: [71.3, 71.5],
  // B13 -> B14 slide
  slide3: [72.16, 72.46],
  nextPlaque: [72.6, 72.95],
  lettersFall: [72.8, 74.9],
  // B15 tail
  rinse: [74.94, 75.6], sealEnd: [75.6, 75.85], disclaim: [76.0, 76.35],
};

// ---- sound events (foley + cues), exported through window.EV for mix.py ----
export function events() {
  const E = [], add = (t, type, o = {}) => E.push({ t: +t.toFixed(3), type, ...o });
  // B1: print-in
  add(0.05, 'baren', { d: .45, v: .7 }); add(0.35, 'block', { v: .5 }); add(0.55, 'block', { v: .55 }); add(0.75, 'block', { v: .6 });
  add(Q.hookPlaque[0], 'slip', { v: .8 }); add(Q.hookStamp[0], 'seal', { v: .9 });
  add(Q.slide12[0], 'scroll', { d: .36, v: .6 });
  // B2
  add(Q.villagePlaque[0], 'slip', { v: .7 }); add(Q.villagePlaque[1] + .1, 'seal', { v: .6 });
  for (const t of [Q.diagA, Q.diagChief, Q.diagB]) add(t, 'tach', { v: .8 });
  // B3 / B4
  add(Q.head50[0], 'slip', { v: .7 }); add(Q.head200[0], 'slip', { v: .7 }); add(Q.scrolls, 'slip', { v: .5 });
  add(Q.head1000[0], 'slip', { v: .7 });
  add(Q.wash45[0], 'wash', { d: .5, v: .6 });
  // B5
  add(17.8, 'crowd', { d: 7.0, v: .8 });
  add(23.0, 'clink', { v: .5 });
  add(Q.wash56[0], 'wash', { d: .45, v: .6 });
  // B6
  add(Q.headTeam[0], 'slip', { v: .7 }); add(Q.headTeam[0] + .25, 'seal', { v: .6 });
  add(Q.couriersRun[0], 'steps', { d: 1.1, v: .8 });
  // B7: mõ then the sheet is turned
  add(Q.mo1, 'mo', { v: 1 }); add(Q.flip1[0], 'flip', { d: .9, v: .8 });
  add(Q.engPlaque[0], 'slip', { v: .8 }); add(Q.engStamp[0], 'seal', { v: .9 });
  add(Q.serverBox[0], 'baren', { d: .35, v: .6 }); add(Q.serverTag, 'tach', { v: .7 });
  // B8: five arrows
  for (let i = 0; i < 5; i++) add(Q.arrowsIn[0] + i * .3, 'tach', { v: .7 });
  add(Q.manyInTag, 'slip', { v: .4 }); add(Q.coordLabel[0], 'slip', { v: .7 }); add(Q.arrowOut[0], 'tach', { v: .7 });
  // B9
  add(Q.throughputLabel[0], 'slip', { v: .7 });
  for (let i = 0; i < 6; i++) add(Q.queueGrow[0] + i * .38, 'paper', { v: .5 });
  add(Q.latencyLabel[0], 'slip', { v: .7 });
  add(Q.clockFast[0], 'tick', { d: Q.clockFast[1] - Q.clockFast[0], v: .7 });
  // B10
  add(Q.returnArrow, 'tach', { v: .6 }); add(Q.syncLabel[0], 'slip', { v: .7 }); add(Q.syncNote, 'slip', { v: .5 });
  // B11
  add(Q.boxShake[0], 'rip', { d: .5, v: .7 }); add(Q.scaleLabel[0], 'slip', { v: .7 }); add(Q.scaleNote, 'slip', { v: .5 });
  for (let i = 0; i < 5; i++) add(Q.cellsRun[0] + i * .15, 'tach', { v: .6 });
  // B12
  add(Q.clear12[0], 'wash', { d: .35, v: .5 }); add(Q.differsLabel[0], 'slip', { v: .7 });
  add(Q.limitBar[0], 'mo', { v: .5 });
  for (let i = 0; i < 4; i++) add(Q.lettersPile[0] + i * .2, 'paper', { v: .5 });
  add(Q.lettersDrop, 'fall', { v: .7 });
  // B13
  add(Q.mo2, 'mo', { v: .8 }); add(Q.flip2[0], 'flip', { d: .85, v: .8 });
  add(Q.closeA[0], 'slip', { v: .6 }); add(Q.closeB[0], 'slip', { v: .6 });
  add(Q.seal13[0], 'seal', { v: 1.1 });
  // B14
  add(Q.slide3[0], 'scroll', { d: .3, v: .6 }); add(Q.nextPlaque[0], 'slip', { v: .7 });
  for (let i = 0; i < 9; i++) add(Q.lettersFall[0] + i * .22, 'paper', { v: .5 });
  // B15
  add(Q.rinse[0], 'wash', { d: .75, v: .8 }); add(Q.sealEnd[0], 'seal', { v: 1.25 }); add(Q.disclaim[0], 'slip', { v: .6 });
  return E;
}
