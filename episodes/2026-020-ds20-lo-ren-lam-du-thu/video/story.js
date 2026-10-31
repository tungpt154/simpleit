// ds20 "Lò rèn làm đủ thứ" — timeline (single source of truth for picture, subtitles, SRT and sound events).
//
// HOW THE TIMES WERE FIXED (same method as ds05-ds16):
//  1. Beat starts/durations: assets/audio/vo.vi/vo.json (symlinked as ./vo.json), TTS of script v2.1 (VieNeu-TTS v3 Turbo, Thanh Bình).
//     The VO is placed at 0.00 s and never cut or stretched. Beat 16 is the fixed series outro ("Follow kênh và ấn thích để không bỏ lỡ video mới!"),
//     kind "outro", 79.44-81.76 s. The picture ends at 2024 frames = 84.333 s (tail 2.57 s after the outro).
//  2. Inside a beat the storyboard only had syllable-proportional estimates. They were replaced by measurements on the real audio:
//     `ffmpeg silencedetect=noise=-38dB:d=0.1` on each beat_XX.wav gives every real pause, and tools/align.py (faster-whisper word timestamps; the words it
//     hears are NOT used - it mishears Vietnamese - only the times) places the words between the pauses. Values below are absolute seconds on the final
//     timeline: measurements of this one TTS take; regenerate the VO -> redo them.
//  3. Nothing here was checked by ear; a human listen is still required (QA). "monolith", "coupling", "deploy", "scale", "build", "code", "Fowler",
//     "modular monolith", "Follow" are English words in a Vietnamese voice: not judged here ("scale" alone is NOT in series/dinh-sinh/pronunciation.tsv).

export const FPS = 24;
export const DUR = 2024 / 24;       // 84.333 s = 2024 frames; VO ends 81.76, the tail after the outro is 2.57 s
export const VO_END = 81.76;
export const q8 = t => Math.floor(t * 8 + 1e-6) / 8;
export const q12 = t => Math.floor(t * 12 + 1e-6) / 12;

const VO = await (await fetch('vo.json')).json();
export const BEAT = {};            // BEAT[n] = {t0, t1, text}
for (const b of VO.beats) BEAT[b.beat] = { t0: b.start, t1: +(b.start + b.duration).toFixed(3), text: b.text };

// Subtitles: text copied from vo.json (chunks cut at punctuation or in a real pause), boundaries sit in the measured pauses. [t0, t1]
const sub = (id, beat, a, b, text) => ({ id, beat, t0: a, t1: b, text });
export const SUBS = [
  sub('sub_b1', 1, 0.00, 2.30, 'Một mẻ nồi hỏng… cả lò rèn phải tắt.'),
  sub('sub_b2a', 2, 2.54, 4.84, 'Làng Đình Sinh, năm ấy đã sáu nghìn người.'),
  sub('sub_b2b', 2, 4.94, 7.80, 'Lò bác Thiết làm đủ thứ: dao, cuốc, nồi, bản lề.'),
  sub('sub_b3', 3, 8.04, 9.94, 'Lúc đầu, chung một lò là nhanh nhất.'),
  sub('sub_b4a', 4, 10.18, 11.20, 'Làng lớn dần.'),
  sub('sub_b4b', 4, 11.38, 13.60, 'Muốn thêm lửa cho nồi, phải nhóm to cả lò.'),
  sub('sub_b4c', 4, 13.76, 15.62, 'Sửa khuôn bản lề, mẻ dao lại hỏng.'),
  sub('sub_b5a', 5, 15.84, 18.50, 'Một mẻ nồi hỏng: muốn sửa, phải tắt cả lò.'),
  sub('sub_b5b', 5, 18.70, 20.06, 'Thợ mới phải học hết mọi thứ.'),
  sub('sub_b6a', 6, 20.30, 22.60, 'Bác Thiết chia xưởng thành từng gian, vách rõ ràng,'),
  sub('sub_b6b', 6, 22.64, 24.10, 'muốn nhờ gian khác thì đi qua cửa.'),
  sub('sub_b6c', 6, 24.56, 26.32, 'Nhưng vẫn chung một xưởng, chung một lò —'),
  sub('sub_b6d', 6, 26.34, 27.84, 'sửa gian nào vẫn phải tắt lò.'),
  sub('sub_b6e', 6, 27.90, 30.30, 'Chỉ gian nồi, cần lửa riêng, mới dựng lò riêng.'),
  sub('sub_b6f', 6, 30.50, 32.20, 'Cái giá: tốn công giữ vách.'),
  sub('sub_b7a', 7, 32.44, 34.68, 'Trong hệ thống, cái lò ấy gọi là monolith —'),
  sub('sub_b7b', 7, 34.74, 37.00, 'mọi chức năng chung một khối, triển khai cùng nhau.'),
  sub('sub_b8a', 8, 37.22, 40.14, 'Monolith không xấu: một chỗ code, một đường triển khai,'),
  sub('sub_b8b', 8, 40.20, 42.10, 'gọi nhau trực tiếp, không qua mạng.'),
  sub('sub_b8c', 8, 42.14, 43.40, 'Martin Fowler từng viết:'),
  sub('sub_b8d', 8, 43.40, 45.46, 'phần lớn hệ thống nên là một monolith.'),
  sub('sub_b9a', 9, 45.68, 48.62, 'Cái khó đến khi nó lớn: các phần dính chặt — coupling.'),
  sub('sub_b9b', 9, 48.84, 50.90, 'Sửa một chỗ, vỡ chỗ không liên quan.'),
  sub('sub_b10a', 10, 51.10, 54.40, 'Đổi một phần nhỏ cũng phải build và deploy lại cả khối.'),
  sub('sub_b10b', 10, 54.64, 56.96, 'Cần thêm sức cho một phần, phải nhân cả khối lên.'),
  sub('sub_b11a', 11, 57.16, 59.30, 'Cách bác Thiết làm là modular monolith:'),
  sub('sub_b11b', 11, 59.38, 60.62, 'vẫn triển khai một khối,'),
  sub('sub_b11c', 11, 60.74, 62.54, 'nhưng ranh giới giữa các phần được giữ nghiêm,'),
  sub('sub_b11d', 11, 62.56, 63.60, 'mỗi phần có cửa riêng.'),
  sub('sub_b12a', 12, 63.78, 66.14, 'Phần nào thật sự cần triển khai hay scale riêng,'),
  sub('sub_b12b', 12, 66.18, 66.76, 'mới tách ra.'),
  sub('sub_b13a', 13, 66.96, 70.00, 'Khác với làng ở chỗ: vách trong phần mềm là vách vô hình.'),
  sub('sub_b13b', 13, 70.04, 72.42, 'Không có công cụ kiểm tra, rất dễ bị khoét.'),
  // beat 14 is shown as the vermilion cartouche (closing_line) instead of a subtitle slip: 72.70-76.44
  sub('sub_b15', 15, 76.76, 78.92, 'Nhưng rồi… cả làng thi nhau tách phường.'),
  sub('sub_outro', 16, 79.44, 81.86, 'Follow kênh và ấn thích để không bỏ lỡ video mới!'),
];

// On-screen text variables (VI). Copied from the script column "On-screen" (only the pieces the script gives).
export const TXT = {
  hook_text: 'Một mẻ hỏng — cả lò tắt',
  village_head: 'Làng Đình Sinh · 6.000 người',
  first_head: 'Lúc đầu: chung là nhanh',
  grow_head: 'Thêm lửa cho nồi = nhóm to cả lò',
  stop_head: 'Sửa một mẻ — dừng cả lò',
  split_head: 'Chia gian · có cửa',
  split_shared: 'chung một xưởng, chung một lò',
  split_cost: 'cái giá: phải giữ vách',
  mono_head: 'MONOLITH',
  notbad_head: 'Monolith ≠ xấu',
  chip_repo: 'một repo',
  chip_pipe: 'một pipeline',
  chip_direct: 'gọi trực tiếp',
  fowler_a: 'Martin Fowler —',
  fowler_b: 'MicroservicePremium (2015)',
  coupling_head: 'coupling · sửa A → vỡ B',
  lbl_a: 'A',
  lbl_b: 'B',
  deploy_row: 'đổi nhỏ → deploy cả khối',
  scale_row: 'scale cả khối',
  modular_head: 'modular monolith',
  chip_bound: 'ranh giới rõ',
  chip_once: 'vẫn 1 lần triển khai',
  lbl_api: 'public API',
  split_when: 'tách khi có lý do',
  ind_deploy: 'independent deploy',
  ind_scale: 'independent scale',
  differs_head: 'KHÁC VỚI LÀNG',
  differs_a: 'ranh giới trong code',
  differs_b: 'không tự đứng vững',
  closing_line: 'Làm chung một lò không có lỗi. Lỗi là khi một mẻ hỏng làm tắt cả lò.',
  next_ep: 'Tập sau: Bảy phường cho một cái đinh',
  outro_line: 'Follow kênh và ấn thích để không bỏ lỡ video mới!',
  disclaimer_fiction: 'Làng Đình Sinh là làng hư cấu.',
  disclaimer_tts: 'Giọng đọc được tạo bằng TTS.',
};
// the closing cartouche is one variable printed in three lines (cut after "lỗi." and after "mẻ hỏng")
TXT.closing_1 = 'Làm chung một lò không có lỗi.'; TXT.closing_2 = 'Lỗi là khi một mẻ hỏng'; TXT.closing_3 = 'làm tắt cả lò.';

// Cue times (absolute seconds on the final timeline). Comment: what it is pinned to (word times from align.py / pauses from silencedetect).
export const Q = {
  // sheet changes, all inside the 0.30 s gaps between beats (H -> S -> V -> N -> C -> G are slides)
  slide12: [2.26, 2.52], slide23: [7.76, 8.02], slide34: [9.90, 10.16], slide45: [15.56, 15.82], slide56: [20.02, 20.28],
  flipA: [32.08, 32.58], flipAmid: 32.26, mo1: 32.26,            // collapse 32.08-32.26 (gap 32.14-32.44), the one mõ at 32.26, open 32.28-32.58
  flipB: [72.26, 72.76], flipBmid: 72.44,                         // collapse 72.26-72.44, open 72.46-72.76
  slide1415: [76.48, 76.74], rinse: [78.90, 79.38],
  // B1 (0-2.24): "Một mẻ nồi hỏng…" 0-1.14 ; "cả lò rèn phải tắt." 1.26-2.12
  printY: [0.0, 0.35], printR: [0.2, 0.55], printG: [0.35, 0.7],
  hookPlaque: [0.15, 0.45], hookStamp: [0.45, 0.70], hookOff: 2.24, crack1: [0.55, 0.85],
  // B2 (2.54-7.74): "Làng Đình Sinh," 2.66-3.32 ; "năm ấy đã sáu nghìn người," 3.48-4.68 ; "Lò bác Thiết làm đủ thứ:" 4.98-6.12 ; "dao," 6.38 "cuốc," 6.52 "nồi," 7.06 "bản lề." 7.20-7.64
  villagePlaque: [2.66, 2.96], villageOff: 7.76, popIn: [3.80, 4.10], forge2: [3.00, 3.35], thiet2: [3.40, 3.70], heap2: [6.40, 6.65, 7.05, 7.30], strike2: [5.30, 5.75],
  // B3 (8.04-9.88): "Lúc đầu," 8.04-8.54 ; "chung một lò là nhanh nhất." 8.90-9.74
  firstPlaque: [8.14, 8.44], firstOff: 9.92, forge3: [8.10, 8.45], crew3: [8.35, 8.65], bar3: [8.90, 9.25, 9.55],
  // B4 (10.18-15.54): "Làng lớn dần." 10.18-11.08 ; "Muốn thêm lửa cho nồi," 11.44-12.38 ; "phải nhóm to cả lò," 12.54-13.44 ; "Sửa khuôn bản lề," 13.84-14.66 ; "mẻ dao lại hỏng." 14.82-15.48
  growPlaque: [10.30, 10.60], growOff: 15.56, forge4: [10.30, 10.65], roofs4: [10.35, 10.70, 11.05], items4: [11.05, 11.35], up4: [11.80, 12.10], big4: [12.54, 12.84],
  heat4: [12.95, 13.25], mold4: [13.90, 14.20], link4: [14.55, 14.85], crack4: [14.90, 15.15],
  // B5 (15.84-20.00): "Một mẻ nồi hỏng:" 15.84-16.74 ; "muốn sửa," 16.90-17.66 ; "phải tắt cả lò." 17.76-18.40 ; "Thợ mới phải học hết mọi thứ." 18.78-19.82
  stopPlaque: [15.92, 16.22], stopOff: 20.02, panels5: [15.90, 16.20], forge5: [15.95, 16.25], thiet5: [16.10, 16.40], pot5: [16.30, 16.55], hai5: [17.00, 17.30], bub5: [17.45, 17.70],
  hg5: [17.80, 18.05, 18.30, 18.55], wall5: [18.80, 19.00, 19.20, 19.40], new5: [19.00, 19.30], qm5: [19.60, 19.85],
  // B6 (20.30-32.14): "Bác Thiết chia xưởng thành từng gian," 20.30-21.62 ; "vách rõ ràng," 21.90-22.52 ; "muốn nhờ gian khác thì đi qua cửa," 22.68-23.80 ;
  //   "Nhưng vẫn chung một xưởng," 24.62-25.50 ; "chung một lò —" 25.64-26.18 ; "sửa gian nào vẫn phải tắt lò," 26.38-27.74 ; "Chỉ gian nồi," 27.94-28.50 ;
  //   "cần lửa riêng," 28.68-29.42 ; "mới dựng lò riêng." 29.52-30.44 ; "Cái giá: tốn công giữ vách." 30.60-31.78
  splitPlaque: [20.40, 20.70], splitOff: 32.08, costIn: [30.60, 30.90], shell6: [20.38, 20.72], thiet6: [20.45, 20.75], walls6: [21.10, 21.40], signs6: [21.95, 22.15, 22.35],
  items6: [22.45, 22.65], doors6: [22.70, 22.95], worker6: [22.55, 22.85], walk6: [23.10, 23.35, 23.60, 23.85, 24.10],
  hearth6: [24.65, 24.95], sharedSlip: [25.30, 25.60], slipOff: 28.00, mallet6: [26.40, 26.65], fireOff6: 27.02, fireOn6: 27.96, seam6: [28.20, 28.45], own6: [28.70, 29.00], chim6: [29.55, 29.85],
  thietWalk6: [30.30, 30.50, 30.70], lash6: [30.80, 31.05, 31.30, 31.55],
  // B7 (32.44-36.92): "Trong hệ thống," 32.44-33.20 ; "cái lò ấy gọi là" 33.34-34.12 ; "monolith" 34.12-34.60 ; "mọi chức năng chung một khối," 34.60-35.98 ; "triển khai cùng nhau." 35.98-36.82
  ghostOff: [32.46, 33.60], monoPlaque: [32.76, 33.06], blockIn: [33.36, 33.66], redFrame7: [34.12, 34.42], icons7: [34.62, 34.88, 35.14, 35.40], ship7: [36.00, 36.28], out8: 37.18,
  // B8 (37.22-45.38): "Monolith không xấu," 37.38-38.44 ; "một chỗ code," 38.66-39.06 ; "một đường triển khai," 39.32-40.02 ; "gọi nhau trực tiếp," 40.24-41.02 ; "không qua mạng." 41.22-42.00 ; "Martin Fowler từng viết:" 42.18-43.34 ; "phần lớn hệ thống nên là một monolith." 43.42-45.32
  notbadPlaque: [37.40, 37.70], repo8: [38.66, 38.96], pipe8: [39.32, 39.62], direct8: [40.24, 40.54], arr8: [40.30, 40.55, 40.80], fowler8: [42.18, 42.48], out9: 45.58,
  // B9 (45.68-50.80): "Cái khó đến khi nó lớn," 45.68-47.04 ; "các phần dính chặt —" 47.18-47.90 ; "coupling." 48.06-48.52 ; "Sửa một chỗ," 48.92-49.74 ; "vỡ chỗ không liên quan." 49.84-50.62
  wires9: [46.15, 46.45, 46.75, 47.10, 47.45, 47.80], couplePlaque: [47.20, 47.50], ab9: [48.92, 49.12], ringA: [49.14, 49.44], redWire: [49.50, 49.80], ringB: [49.84, 50.14], out10: 50.95,
  // B10 (51.10-56.86): "Đổi một phần nhỏ" 51.10-52.00 ; "cũng phải build và deploy lại cả khối," 52.00-54.30 ; "Cần thêm sức cho một phần," 54.70-55.74 ; "phải nhân cả khối lên." 55.74-56.70
  mark10: [51.45, 51.75], red10: [52.40, 52.70], deploy10: [53.22, 53.52], down10: [53.62, 53.87], out10a: [54.50, 54.66], up10: [54.85, 55.15], blk2: [55.96, 56.30], scale10: [56.32, 56.62], out11: 57.02,
  // B11 (57.16-63.48): "Cách bác Thiết làm là" 57.16-58.18 ; "modular monolith:" 58.18-59.04 ; "vẫn triển khai một khối," 59.42-60.30 ; "nhưng ranh giới giữa các phần được giữ nghiêm," 60.80-62.52 ; "mỗi phần có cửa riêng." 62.58-63.40
  modPlaque: [58.20, 58.50], once11: [59.45, 59.75], zones11: [60.90, 61.10, 61.30, 61.50], bound11: [61.65, 61.95], doors11: [62.62, 62.82, 63.02, 63.22], api11: [63.10, 63.40], out12: 63.62,
  // B12 (63.78-66.66): "Phần nào thật sự cần" 63.78-64.54 ; "triển khai hay scale riêng," 64.54-66.06 ; "mới tách ra." 66.14-66.58
  whenPlaque: [63.90, 64.20], ind1: [64.62, 64.92], ind2: [65.12, 65.42], split12: [66.16, 66.44], pot12: [66.40, 66.70], chim12: [66.62, 66.90], out13: 66.80,
  // B13 (66.96-72.32): "Khác với làng ở chỗ:" 66.96-68.12 ; "vách trong phần mềm là vách vô hình." 68.36-69.80 ; "Không có công cụ kiểm tra," 70.06-71.26 ; "rất dễ bị khoét." 71.26-72.12
  diffPlaque: [67.05, 67.35], box13: [67.40, 67.70], wall13: [67.60, 67.90], chipA13: [68.36, 68.66], vo13: [69.05, 69.35], chipB13: [70.06, 70.36], hole13: [71.30, 71.60], thru13: [71.62, 71.92],
  // B14 (72.62-76.46): "Làm chung một lò không có lỗi." 72.62-73.84 ; "Lỗi là khi một mẻ hỏng làm tắt cả lò." 74.40-76.36
  closing1: [72.70, 72.98], closing2: [74.42, 74.70], closing3: [75.20, 75.48], closingOff: 76.44, seal14: [75.80, 76.00],
  // B15 (76.76-78.84): "Nhưng rồi…" 76.76-77.28 ; "cả làng thi nhau tách phường." 77.62-78.66
  nextPlaque: [76.90, 77.20], nextOff: 78.84, tease: [76.90, 77.20], signs15: [77.55, 77.72, 77.90, 78.06, 78.22, 78.38, 78.52], walk15: [76.95, 77.20, 77.45, 77.70, 77.95, 78.20, 78.45, 78.70],
  // wash to paper in the silence 78.84-79.44 ; then the outro beat 79.44-81.76 with the seal and both disclaimers
  sealEnd: [79.44, 79.64], disclaim: [79.44, 79.79], subOutroOff: 81.86,
};

// ---- sound events (foley + cues), exported through window.EV for mix.py ----
export function events() {
  const E = [], add = (t, type, o = {}) => { if (t != null && isFinite(t)) E.push({ t: +t.toFixed(3), type, ...o }); };
  // B1: silence for 0.1 s, then a zither note (mix.py); paper as the colours land; the plaque; steam (wash, soft); the crack
  add(0.05, 'baren', { d: .45, v: .7 }); add(0.35, 'block', { v: .4 });
  add(Q.hookPlaque[0], 'slip', { v: .8 }); add(Q.hookStamp[0], 'seal', { v: .9 });
  add(0.3, 'wind', { d: 2.0, v: .18 }); add(0.5, 'wash', { d: 1.6, v: .16 }); add(Q.crack1[0], 'snap', { v: .35 });
  // B2: the forge is lit, the village cartouche, the hammer on the anvil, four heaps
  add(Q.slide12[0], 'scroll', { d: .26, v: .45 });
  add(2.9, 'fire', { d: 4.6, v: .5 }); add(Q.villagePlaque[0], 'slip', { v: .7 }); add(Q.villagePlaque[1] + .1, 'seal', { v: .6 });
  add(Q.forge2[0], 'block', { v: .5 }); add(Q.thiet2[0], 'paper', { v: .3 });
  Q.strike2.forEach(t => add(t, 'anvil', { v: .45 }));
  Q.heap2.forEach(t => add(t, 'block', { v: .45 }));
  // B3: the crew close together, a bar goes from hand to hand
  add(Q.slide23[0], 'scroll', { d: .26, v: .45 });
  add(Q.firstPlaque[0], 'slip', { v: .7 }); add(8.1, 'fire', { d: 1.9, v: .4 }); add(Q.crew3[0], 'paper', { v: .3 }); Q.bar3.forEach(t => add(t, 'tach', { v: .4 }));
  // B4: the village grows (roofs), more fire for the pot, the whole forge burns, the mold, the knife cracks
  add(Q.slide34[0], 'scroll', { d: .26, v: .45 });
  add(Q.growPlaque[0], 'slip', { v: .7 }); add(10.3, 'fire', { d: 2.3, v: .35 });
  Q.roofs4.forEach(t => add(t, 'block', { v: .35 })); add(Q.items4[0], 'paper', { v: .35 }); add(Q.up4[0], 'tach', { v: .45 });
  add(12.4, 'fire', { d: 3.2, v: .6 }); add(Q.big4[0], 'dull', { v: .6 }); add(Q.heat4[0], 'wash', { d: .5, v: .2 });
  add(Q.mold4[0], 'block', { v: .45 }); add(14.1, 'anvil', { v: .4 }); add(Q.link4[0], 'pen', { d: .3, v: .3 }); add(Q.crack4[0], 'snap', { v: .6 });
  // B5: the forge goes cold, the wait, the wall of molds
  add(Q.slide45[0], 'scroll', { d: .26, v: .45 });
  add(Q.stopPlaque[0], 'slip', { v: .7 }); add(Q.panels5[0], 'dull', { v: .45 }); add(16.4, 'wash', { d: 1.4, v: .22 }); add(Q.thiet5[0], 'paper', { v: .3 });
  add(Q.hai5[0], 'block', { v: .35 }); add(Q.bub5[0], 'tach', { v: .35 }); Q.hg5.forEach(t => add(t, 'tach', { v: .22 }));
  Q.wall5.forEach(t => add(t, 'block', { v: .35 })); add(Q.new5[0], 'paper', { v: .3 }); add(Q.qm5[0], 'tach', { v: .35 });
  // B6: the workshop in section
  add(Q.slide56[0], 'scroll', { d: .26, v: .45 });
  add(Q.splitPlaque[0], 'slip', { v: .7 }); add(Q.shell6[0], 'block', { v: .45 }); add(Q.thiet6[0], 'paper', { v: .3 });
  Q.walls6.forEach(t => add(t, 'creak', { v: .5 })); Q.signs6.forEach(t => add(t, 'tach', { v: .35 })); add(Q.items6[0], 'paper', { v: .3 });
  Q.doors6.forEach(t => add(t, 'lock', { v: .5 })); add(Q.worker6[0], 'paper', { v: .3 }); Q.walk6.slice(0, 4).forEach(t => add(t, 'steps', { d: .2, v: .12 }));
  add(Q.hearth6[0], 'block', { v: .45 }); add(24.95, 'fire', { d: 2.2, v: .5 }); add(Q.sharedSlip[0], 'slip', { v: .55 });
  add(Q.mallet6[0], 'anvil', { v: .45 }); add(Q.fireOff6, 'wash', { d: .8, v: .38 }); add(Q.fireOff6 + .1, 'drip', { v: .3 });
  add(Q.fireOn6, 'fire', { d: 2.0, v: .5 }); add(Q.seam6[0], 'block', { v: .45 }); add(Q.own6[0], 'dull', { v: .55 }); add(Q.chim6[0], 'paper', { v: .4 });
  add(Q.costIn[0], 'slip', { v: .5 }); Q.thietWalk6.forEach(t => add(t, 'steps', { d: .2, v: .1 })); Q.lash6.forEach(t => { add(t, 'anvil', { v: .3 }); add(t + .02, 'pen', { d: .2, v: .25 }); });
  // B6 -> B7: the one mõ, then the paper is turned
  add(Q.flipA[0], 'flip', { d: .75, v: .8 }); add(Q.mo1, 'mo', { v: 1 });
  // B7
  add(Q.monoPlaque[0], 'slip', { v: .8 }); add(Q.monoPlaque[1] + .1, 'seal', { v: .9 });
  add(Q.blockIn[0], 'pen', { d: .5, v: .3 }); add(Q.redFrame7[0], 'dull', { v: .7 }); Q.icons7.forEach(t => add(t, 'tach', { v: .45 })); add(Q.ship7[0], 'pen', { d: .3, v: .3 });
  // B8
  add(Q.notbadPlaque[0], 'slip', { v: .6 }); add(Q.repo8[0], 'slip', { v: .45 }); add(Q.repo8[0] + .26, 'tach', { v: .4 }); add(Q.pipe8[0], 'slip', { v: .45 }); add(Q.pipe8[0] + .26, 'tach', { v: .4 });
  add(Q.direct8[0], 'slip', { v: .45 }); add(Q.direct8[0] + .26, 'tach', { v: .4 }); Q.arr8.forEach(t => add(t, 'tach', { v: .25 })); add(Q.fowler8[0], 'slip', { v: .45 });
  // B9
  add(Q.out9, 'wash', { d: .3, v: .35 });
  Q.wires9.forEach(t => add(t, 'pen', { d: .3, v: .3 })); add(Q.couplePlaque[0], 'slip', { v: .7 }); add(Q.ab9[0], 'tach', { v: .35 });
  add(Q.ringA[0], 'dull', { v: .6 }); add(Q.redWire[0], 'pen', { d: .3, v: .4 }); add(Q.ringB[0], 'dull', { v: .7 }); add(Q.ringB[0] + .1, 'snap', { v: .45 });
  // B10
  add(Q.out10, 'wash', { d: .3, v: .35 });
  add(Q.mark10[0], 'anvil', { v: .4 }); add(Q.red10[0], 'dull', { v: .65 }); add(Q.deploy10[0], 'slip', { v: .5 }); add(Q.down10[0], 'tach', { v: .45 });
  add(Q.up10[0], 'tach', { v: .45 }); add(Q.blk2[0], 'paper', { v: .5 }); add(Q.blk2[0] + .08, 'dull', { v: .5 }); add(Q.scale10[0], 'slip', { v: .5 });
  // B11
  add(Q.out11, 'wash', { d: .3, v: .35 });
  add(Q.modPlaque[0], 'slip', { v: .7 }); add(Q.once11[0], 'slip', { v: .45 }); Q.zones11.forEach(t => add(t, 'dull', { v: .55 })); add(Q.bound11[0], 'slip', { v: .45 });
  Q.doors11.forEach(t => add(t, 'lock', { v: .45 })); add(Q.api11[0], 'slip', { v: .45 });
  // B12
  add(Q.out12, 'wash', { d: .25, v: .3 });
  add(Q.whenPlaque[0], 'slip', { v: .7 }); add(Q.ind1[0], 'slip', { v: .45 }); add(Q.ind2[0], 'slip', { v: .45 });
  add(Q.split12[0], 'paper', { v: .5 }); add(Q.pot12[0], 'dull', { v: .55 }); add(Q.chim12[0], 'tach', { v: .4 });
  // B13
  add(Q.out13, 'wash', { d: .25, v: .3 });
  add(Q.diffPlaque[0], 'slip', { v: .7 }); add(Q.box13[0], 'tach', { v: .4 }); add(Q.wall13[0], 'creak', { v: .4 }); add(Q.chipA13[0], 'slip', { v: .45 });
  add(Q.vo13[0], 'wash', { d: .4, v: .25 }); add(Q.chipB13[0], 'slip', { v: .45 }); add(Q.hole13[0], 'snap', { v: .55 }); add(Q.thru13[0], 'pen', { d: .35, v: .4 });
  // B14: the sheet is turned back, the cartouche, the seal
  add(Q.flipB[0], 'flip', { d: .75, v: .8 });
  add(Q.closing1[0], 'slip', { v: .6 }); add(Q.closing2[0], 'slip', { v: .5 }); add(Q.closing3[0], 'slip', { v: .5 }); add(73.2, 'fire', { d: 2.8, v: .3 });
  add(Q.seal14[0], 'seal', { v: 1.1 });
  // B15: slide to the teaser, the bearers cross, the signs sprout
  add(Q.slide1415[0], 'scroll', { d: .26, v: .5 }); add(Q.nextPlaque[0], 'slip', { v: .7 }); add(Q.tease[0], 'paper', { v: .5 });
  Q.walk15.filter((_, i) => i % 2 === 0).forEach(t => add(t, 'steps', { d: .3, v: .12 })); Q.signs15.forEach(t => add(t, 'block', { v: .4 }));
  // outro: the blank sheet, the seal and the two lines
  add(Q.rinse[0], 'wash', { d: .6, v: .6 }); add(Q.sealEnd[0], 'seal', { v: 1.25 }); add(Q.disclaim[0], 'slip', { v: .6 });
  return E;
}
