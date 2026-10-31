// ds19 "Mười bao gạo đi nửa đường" — timeline (single source of truth for picture, subtitles, SRT and sound events).
//
// HOW THE TIMES WERE FIXED (same method as ds05-ds16):
//  1. Beat starts/durations: assets/audio/vo.vi/vo.json (symlinked as ./vo.json), TTS of script v2.1 (VieNeu-TTS v3 Turbo, Thanh Bình).
//     The VO is placed at 0.00 s and never cut or stretched. Beat 15 is the fixed series outro ("Follow kênh và ấn thích để không bỏ lỡ video mới!"),
//     kind "outro", 85.78-88.10 s. The picture ends at 2148 frames = 89.500 s (tail 1.40 s after the outro).
//  2. Inside a beat the storyboard only had syllable-proportional estimates. They were replaced by measurements on the real audio:
//     `ffmpeg silencedetect=noise=-38dB:d=0.1` on each beat_XX.wav gives every real pause (commas, colons, dashes, full stops), and tools/align.py
//     (faster-whisper word timestamps; the words it hears are NOT used, only the times) places the words between the pauses.
//     Values below are absolute seconds on the final timeline: measurements of this one TTS take; regenerate the VO -> redo them.
//  3. Nothing here was checked by ear; a human listen is still required (QA). "distributed transaction", "transaction", "atomicity", "saga", "compensating action",
//     "two-phase commit", "database", "Follow" are English words in a Vietnamese voice: not judged here.

export const FPS = 24;
export const DUR = 2148 / 24;       // 89.500 s = 2148 frames; VO ends 88.10, the tail after the outro is 1.40 s
export const VO_END = 88.10;
export const q8 = t => Math.floor(t * 8 + 1e-6) / 8;
export const q12 = t => Math.floor(t * 12 + 1e-6) / 12;

const VO = await (await fetch('vo.json')).json();
export const BEAT = {};            // BEAT[n] = {t0, t1, text}
for (const b of VO.beats) BEAT[b.beat] = { t0: b.start, t1: +(b.start + b.duration).toFixed(3), text: b.text };

// Subtitles: text copied from vo.json (chunks cut at punctuation or in a real pause), boundaries sit in the measured pauses. [t0, t1]
const sub = (id, beat, a, b, text) => ({ id, beat, t0: a, t1: b, text });
export const SUBS = [
  sub('sub_b1', 1, 0.00, 1.72, 'Mười bao gạo… biến mất trên giấy.'),
  sub('sub_b2a', 2, 2.00, 4.40, 'Làng Đình Sinh, năm ấy có năm nghìn người.'),
  sub('sub_b2b', 2, 4.48, 5.62, 'Mỗi xóm một cuốn sổ.'),
  sub('sub_b2c', 2, 5.70, 6.64, 'Xóm Đông thừa gạo,'),
  sub('sub_b2d', 2, 6.64, 7.46, 'xóm Đoài thiếu.'),
  sub('sub_b3a', 3, 7.82, 9.70, 'Hồi chỉ có một cuốn sổ: trừ bên này,'),
  sub('sub_b3b', 3, 9.74, 11.40, 'cộng bên kia, cùng một trang.'),
  sub('sub_b3c', 3, 11.70, 12.28, 'Xong.'),
  sub('sub_b4a', 4, 12.60, 14.10, 'Giờ là hai cuốn sổ.'),
  sub('sub_b4b', 4, 14.20, 15.90, 'Xóm Đông trừ mười bao, xe lên đường.'),
  sub('sub_b4c', 4, 16.04, 18.10, 'Giữa đường, xe gãy trục, phải quay về.'),
  sub('sub_b4d', 4, 18.20, 19.70, 'Sổ xóm Đoài chưa cộng gì.'),
  sub('sub_b5a', 5, 20.02, 22.10, 'Ai tra sổ lúc ấy cũng thấy hụt mười bao.'),
  sub('sub_b5b', 5, 22.34, 24.24, 'Gạo không mất — sổ chỉ đang ghi dở.'),
  sub('sub_b6a', 6, 24.56, 27.05, 'Cách một: chia từng bước, bước nào cũng có cách gỡ.'),
  sub('sub_b6b', 6, 27.15, 28.95, 'Xóm Đoài không nhận được thì gạo quay về,'),
  sub('sub_b6c', 6, 29.04, 30.86, 'xóm Đông ghi thêm dòng "hoàn mười bao".'),
  sub('sub_b7a', 7, 31.18, 33.55, 'Cách hai: hai sổ cùng viết bút chì "giữ chỗ",'),
  sub('sub_b7b', 7, 33.62, 35.60, 'chờ chú Tào hô "ghi" thì cùng tô mực.'),
  sub('sub_b7c', 7, 35.80, 36.98, 'Chắc hơn, nhưng chậm —'),
  sub('sub_b7d', 7, 37.08, 38.92, 'chú Tào vắng thì cả hai sổ treo đó.'),
  sub('sub_b8a', 8, 39.24, 41.95, 'Trong hệ thống, đây là distributed transaction —'),
  sub('sub_b8b', 8, 42.15, 44.02, 'một lần ghi trải qua nhiều database.'),
  sub('sub_b9a', 9, 44.34, 47.25, 'Trong một database, transaction có atomicity:'),
  sub('sub_b9b', 9, 47.36, 49.85, 'hoặc mọi thao tác thành công, hoặc không gì cả.'),
  sub('sub_b9c', 9, 50.20, 52.48, 'Qua nhiều database, điều đó không tự có.'),
  sub('sub_b10a', 10, 52.80, 55.05, 'Cách một là saga: chuỗi giao dịch nhỏ,'),
  sub('sub_b10b', 10, 55.22, 57.50, 'mỗi bước có compensating action để gỡ.'),
  sub('sub_b10c', 10, 57.70, 59.80, 'Nhưng gỡ là ghi thêm, không phải xoá sạch.'),
  sub('sub_b10d', 10, 59.90, 61.74, 'Và lúc đang dở, người khác vẫn thấy.'),
  sub('sub_b11a', 11, 62.06, 63.62, 'Cách hai là two-phase commit:'),
  sub('sub_b11b', 11, 63.70, 66.30, 'các bên chuẩn bị, giữ khoá, chờ lệnh điều phối.'),
  sub('sub_b11c', 11, 66.52, 68.45, 'Điều phối hỏng lúc các bên đang giữ chỗ,'),
  sub('sub_b11d', 11, 68.60, 69.65, 'cả nhóm bị treo.'),
  sub('sub_b12a', 12, 69.96, 72.50, 'Khác với làng ở chỗ: xe gãy thì ai cũng thấy.'),
  sub('sub_b12b', 12, 72.64, 75.40, 'Trên mạng, thường không biết bước kia hỏng hay chỉ chậm —'),
  sub('sub_b12c', 12, 75.52, 77.46, 'nên mỗi bước phải làm lại được mà không trùng.'),
  // beat 13 is shown as the vermilion cartouche (closing_line) instead of a subtitle slip: 77.80-82.44
  sub('sub_b14', 14, 82.48, 85.30, 'Nhưng rồi… lò rèn bác Thiết nhận làm đủ mọi thứ.'),
  sub('sub_outro', 15, 85.78, 88.20, 'Follow kênh và ấn thích để không bỏ lỡ video mới!'),
];

// On-screen text variables (VI). Copied from the storyboard "Bảng biến chữ" (= script column "On-screen").
export const TXT = {
  hook_text: '10 bao gạo — biến mất trên giấy',
  village_head: 'Làng Đình Sinh · 5.000 người',
  one_head: 'Một cuốn sổ — ghi là xong',
  two_head: 'Hai cuốn sổ — hai lần ghi',
  lost_head: 'Không mất gạo — sổ ghi dở',
  way1_head: 'Cách 1: từng bước · có cách gỡ',
  way2_head: 'Cách 2: cùng giữ chỗ — chờ một tiếng hô',
  way2_cost: 'cái giá: chậm, người hô vắng thì treo',
  lbl_dong: 'Xóm Đông',
  lbl_doai: 'Xóm Đoài',
  say_ghi: 'Ghi!',
  neg10: '−10',
  pos10: '+10',
  pos10_hoan: '+10 (hoàn)',
  dong_line: 'Đông −10 · Đoài +10',
  dt_head: 'DISTRIBUTED TRANSACTION',
  lbl_dba: 'Database A',
  lbl_dbb: 'Database B',
  atom_head: 'atomicity',
  atom_sub: 'tất cả hoặc không gì',
  saga_head: 'saga',
  chip_comp: 'compensating action',
  chip_warn: 'trạng thái dở dang bị nhìn thấy',
  tpc_head: 'two-phase commit (2PC)',
  chip_prepare: 'prepare',
  chip_commit: 'commit',
  lbl_coord: 'coordinator',
  chip_coord_a: 'coordinator hỏng giữa chừng',
  chip_coord_b: '= treo',
  differs_head: 'KHÁC VỚI LÀNG',
  differs_a: 'không thấy xe gãy —',
  differs_b: 'chỉ thấy im lặng',
  closing_1: 'Trong một cuốn sổ, ghi là xong.',
  closing_2: 'Giữa hai cuốn sổ, phải tính cả',
  closing_3: 'lúc đang đi nửa đường.',
  next_ep: 'Tập sau: Lò rèn làm đủ thứ',
  outro_line: 'Follow kênh và ấn thích để không bỏ lỡ video mới!',
  disclaimer_fiction: 'Làng Đình Sinh là làng hư cấu.',
  disclaimer_tts: 'Giọng đọc được tạo bằng TTS.',
};
TXT.closing_line = [TXT.closing_1, TXT.closing_2, TXT.closing_3].join(' ');

// Cue times (absolute seconds on the final timeline). Comment: what it is pinned to (pause from silencedetect / word times from align.py).
export const Q = {
  // sheet changes, all inside the 0.30 s gaps between beats (H -> S -> U -> W -> X -> Y -> Z are slides)
  slide12: [1.70, 1.96], slide23: [7.52, 7.78], slide34: [12.30, 12.56], slide45: [19.72, 19.98], slide56: [24.26, 24.52], slide67: [30.88, 31.14],
  flipA: [38.86, 39.36], flipAmid: 39.04, mo1: 39.04,            // collapse 38.86-39.04 (gap 38.92-39.22), the one mõ at 39.04, open 39.06-39.36
  flipB: [77.40, 77.90], flipBmid: 77.58,                         // collapse 77.40-77.58 (gap 77.46-77.76), open 77.60-77.90
  slide1314: [82.18, 82.44], rinse: [85.24, 85.72],
  // B1 (0-1.68): "Mười bao gạo…" 0.00-0.50 ; pause ; "biến mất trên giấy." 0.87-1.56
  printY: [0.0, 0.35], printR: [0.2, 0.55], printG: [0.35, 0.7],
  hookPlaque: [0.15, 0.45], hookStamp: [0.45, 0.70], hookOff: 1.70, rowDong1: [0.25, 0.5], rowDoai1: [0.95, 1.2],
  // B2 (1.98-7.50): "Làng Đình Sinh," 1.98-2.71 ; "năm ấy có năm nghìn người." 2.94-3.97 ; "Mỗi xóm một cuốn sổ." 4.54-5.46 ; "Xóm Đông thừa gạo," 5.76-6.55 ; "xóm Đoài thiếu." 6.69-7.31
  villagePlaque: [2.10, 2.40], villageOff: 7.52, popIn: [3.05, 3.35], roofs2: [2.30, 2.70, 3.10, 3.50],
  desk2: [4.60, 4.78, 4.96, 5.14, 5.32], khoDong2: [5.80, 6.10], bagsDong2: [6.05, 6.20, 6.35, 6.50, 6.65, 6.80], khoDoai2: [6.72, 7.02], bagDoai2: 7.15,
  // B3 (7.80-12.28): "Hồi chỉ có một cuốn sổ: trừ bên này," 7.80-9.59 ; "cộng bên kia," 9.78-10.42 ; "cùng một trang." 10.67-11.10 ; "Xong." 11.79-12.15
  onePlaque: [7.92, 8.22], oneOff: 12.30, lanh3: [7.95, 8.25], book3: [8.05, 8.35], text3a: [8.95, 9.30], text3b: [9.85, 10.20], under3: [10.70, 11.00], check3: [11.80, 12.05],
  // B4 (12.58-19.70): "Giờ là hai cuốn sổ." 12.58-13.76 ; "Xóm Đông trừ mười bao, xe lên đường." 14.24-15.67 ; "Giữa đường, xe gãy trục," 16.09-17.00 ; "phải quay về." 17.28-17.89 ; "Sổ xóm Đoài chưa cộng gì." 18.24-19.54
  twoPlaque: [12.68, 12.98], twoOff: 19.72, bookL4: [12.70, 12.95], bookR4: [12.88, 13.13], scene4: [13.10, 13.45], rowL4: [14.55, 14.85],
  cart4: [14.95, 15.2], go4: [15.30, 15.55, 15.80, 16.05], stop4: 16.10, snap4: 16.70, back4: [17.40, 17.62, 17.84, 18.06, 18.28], dash4: [18.30, 18.55], qm4: [18.95, 19.20],
  // B5 (20.00-24.24): "Ai tra sổ lúc ấy cũng thấy hụt mười bao." 20.00-21.73 ; "Gạo không mất" 22.39-22.80 ; "sổ chỉ đang ghi dở." 23.08-24.07
  lostPlaque: [22.40, 22.70], lostOff: 24.26, baHai5: [20.05, 20.35], books5: [20.12, 20.42], arrows5: [20.80, 21.05], sum5: [21.30, 21.60], qm5: [21.62, 21.88], cart5: [22.42, 22.70], check5: [22.80, 23.05], pen5: [23.12, 23.40], dash5: [23.40, 23.70],
  // B6 (24.54-30.86): "Cách một:" 24.54-24.88 ; "chia từng bước," 25.17-25.61 ; "bước nào cũng có cách gỡ." 25.85-26.85 ; "Xóm Đoài không nhận được thì gạo quay về," 27.22-28.79 ; "xóm Đông ghi thêm dòng hoàn mười bao." 29.10-30.66
  way1Plaque: [24.62, 24.92], way1Off: 30.88, book6: [24.66, 24.96], stones6: [25.20, 25.36, 25.52], ret6: [25.95, 26.20, 26.45], cart6: [27.20, 27.45], back6: [27.70, 27.95, 28.20, 28.45, 28.70], bags6: [28.20, 28.45, 28.70], row2_6: [29.55, 30.05],
  // B7 (31.16-38.92): "Cách hai:" 31.16-31.63 ; "hai sổ cùng viết bút chì giữ chỗ" 32.04-34.53 ; "chờ chú Tào hô ghi" ~33.6-34.5 ; "thì cùng tô mực." 34.85-35.39 ; "Chắc hơn," 35.86-36.23 ; "nhưng chậm —" 36.44-36.87 ; "chú Tào vắng thì cả hai sổ treo đó." 37.15-38.73
  way2Plaque: [31.25, 31.55], way2Off: 38.92, costIn: [36.40, 36.70], keep7: [31.50, 31.75], books7: [31.60, 31.90], pencilL: [32.55, 32.85], pencilR: [32.95, 33.25], tao7: [33.30, 33.60], say7: [34.30, 34.60], say7off: 35.10, ink7: [34.95, 35.30], ok7: [35.90, 36.15], glass7: [36.50, 36.80], taoOut: [37.15, 37.50], rewind7: [37.00, 37.14], hold7: [37.60, 38.00],
  // BACK. B8 (39.22-44.02): "Trong hệ thống," 39.22-39.76 ; "đây là distributed transaction —" 40.18-41.74 ; "một lần ghi trải qua nhiều database." 42.31-43.91
  ghostOff: [39.10, 41.20], dtPlaque: [39.80, 40.10], boxA: [40.20, 40.50], boxB: [40.60, 40.90], lbl8: [40.35, 40.75], wArrow: [42.35, 42.80], out8: [44.08, 44.30],
  // B9 (44.32-52.48): "Trong một database," 44.32-45.27 ; "transaction có atomicity:" 45.61-47.07 ; "hoặc mọi thao tác thành công," 47.41-48.61 ; "hoặc không gì cả." 49.02-49.59 ; "Qua nhiều database," 50.34-51.26 ; "điều đó không tự có." 51.41-52.33
  one9: [44.40, 44.70], ops9: [44.90, 45.10], lockIn: [45.30, 45.55], atomPlaque: [45.70, 46.00], tick9: [47.60, 48.00], gone9: [49.10, 49.30], two9: [50.40, 50.70], lockHalves: [50.85, 51.10], crack9: [51.50, 51.80], out9: [52.52, 52.76],
  // B10 (52.78-61.74): "Cách một là saga:" 52.78-53.90 ; "chuỗi giao dịch nhỏ," 54.12-54.90 ; "mỗi bước có compensating action để gỡ." 55.30-57.32 ; "Nhưng gỡ là ghi thêm," 57.77-58.63 ; "không phải xoá sạch." 58.85-59.54 ; "Và lúc đang dở," 59.96-60.57 ; "người khác vẫn thấy." 60.84-61.56
  sagaPlaque: [52.84, 53.14], step10: [54.14, 54.44, 54.74], fwd10: [54.34, 54.64], rev10: [55.70, 56.00, 56.30], compChip: [55.95, 56.25], led10: [57.85, 58.15], row2_10: [58.25, 58.55], ring10: [58.95, 59.25], half10: [60.00, 60.25], eye10: [60.86, 61.12], warn10: [60.95, 61.25], out10: [61.78, 62.00],
  // B11 (62.04-69.64): "Cách hai là two-phase commit:" 62.04-63.43 ; "các bên chuẩn bị," 63.76-64.41 ; "giữ khoá," 64.71-65.28 ; "chờ lệnh điều phối." 65.39-66.15 ; "Điều phối hỏng lúc các bên đang giữ chỗ," 66.63-68.21 ; "cả nhóm bị treo." 68.66-69.45
  tpcPlaque: [62.10, 62.40], coord11: [62.55, 62.85], part11: [63.60, 63.90], prep11: [63.85, 64.15], hands11: [64.25, 64.50], lock11: [64.80, 65.05], commit11: [65.45, 65.75], chipPC: [65.40, 65.70], fail11: [66.70, 67.00], ring11: [67.05, 67.35], freeze11: [68.70, 68.95], chipTreo: [68.75, 69.05], out11: [69.66, 69.88],
  // B12 (69.94-77.46): "Khác với làng ở chỗ:" 69.94-70.67 ; "xe gãy thì ai cũng thấy." 71.08-72.26 ; "Trên mạng, thường không biết bước kia hỏng" 72.72-74.30 ; "hay chỉ chậm," 74.59-75.17 ; "nên mỗi bước phải làm lại được mà không trùng." 75.62-77.34
  diffPlaque: [69.98, 70.28], cartSee12: [70.55, 70.85], fog12: [72.70, 73.30], chipA: [72.85, 73.15], dots12: [74.00, 74.30, 74.60], chipB: [74.65, 74.95], retry12: [75.65, 75.95], tag12: [75.75, 76.05], one12: [76.50, 76.80],
  // B13 (77.76-82.16): "Trong một cuốn sổ," 77.76-78.45 ; "ghi là xong." 78.64-79.07 ; "Giữa hai cuốn sổ," 79.45-80.22 ; "phải tính cả lúc đang đi nửa đường." 80.56-81.99
  closing1: [77.82, 78.10], closing2: [79.45, 79.73], closing3: [80.95, 81.23], closingOff: 82.44, seal13: [81.50, 81.70], cart13: [78.00, 78.30], go13: [78.40, 78.70, 79.00, 79.30, 79.60], bags13: [79.80, 80.05, 80.30], rows13: [78.20, 78.50],
  // B14 (82.46-85.18): "Nhưng rồi…" 82.46-82.83 ; "lò rèn bác Thiết nhận làm đủ mọi thứ." 83.26-84.98
  nextPlaque: [82.60, 82.90], nextOff: 85.20, tease: [82.60, 82.90], items14: [83.45, 83.75, 84.05, 84.35], fire14: [83.00, 83.30],
  // wash to paper in the silence 85.18-85.78 ; then the outro beat 85.78-88.10 with the seal and both disclaimers
  sealEnd: [85.78, 85.98], disclaim: [85.72, 85.92], subOutroOff: 88.20,
};

// ---- sound events (foley + cues), exported through window.EV for mix.py ----
export function events() {
  const E = [], add = (t, type, o = {}) => { if (t != null && isFinite(t)) E.push({ t: +t.toFixed(3), type, ...o }); };
  // B1: silence for 0.1 s, then a zither note (mix.py); paper as the colours land; the plaque; the pen on the first row
  add(0.05, 'baren', { d: .45, v: .7 }); add(0.35, 'block', { v: .4 });
  add(Q.hookPlaque[0], 'slip', { v: .8 }); add(Q.hookStamp[0], 'seal', { v: .9 });
  add(0.3, 'wind', { d: 1.6, v: .2 }); add(Q.rowDong1[0], 'pen', { d: .3, v: .3 }); add(Q.rowDoai1[0], 'pen', { d: .25, v: .25 });
  // B2: village, five desks, two stores
  add(Q.slide12[0], 'scroll', { d: .26, v: .45 });
  add(2.2, 'wind', { d: 3.0, v: .22 }); add(Q.villagePlaque[0], 'slip', { v: .7 }); add(Q.villagePlaque[1] + .1, 'seal', { v: .6 });
  Q.roofs2.forEach(t => add(t, 'block', { v: .3 })); Q.desk2.forEach(t => add(t, 'block', { v: .4 }));
  add(Q.khoDong2[0], 'block', { v: .5 }); Q.bagsDong2.forEach(t => add(t, 'block', { v: .35 })); add(Q.khoDoai2[0], 'block', { v: .5 }); add(Q.bagDoai2, 'block', { v: .3 });
  // B3: one book, one line
  add(Q.slide23[0], 'scroll', { d: .26, v: .45 });
  add(Q.onePlaque[0], 'slip', { v: .7 }); add(Q.lanh3[0], 'paper', { v: .3 }); add(Q.book3[0], 'block', { v: .4 });
  add(Q.text3a[0], 'pen', { d: .35, v: .35 }); add(Q.text3b[0], 'pen', { d: .35, v: .35 }); add(Q.under3[0], 'pen', { d: .3, v: .3 }); add(Q.check3[0], 'dull', { v: .6 });
  // B4: two books, the cart goes out and comes back
  add(Q.slide34[0], 'scroll', { d: .26, v: .45 });
  add(Q.twoPlaque[0], 'slip', { v: .7 }); add(Q.bookL4[0], 'block', { v: .4 }); add(Q.bookR4[0], 'block', { v: .4 }); add(Q.scene4[0], 'paper', { v: .35 });
  add(Q.rowL4[0], 'pen', { d: .35, v: .35 }); add(Q.cart4[0], 'block', { v: .4 });
  Q.go4.forEach(t => add(t, 'steps', { d: .22, v: .18 })); add(Q.snap4, 'snap', { v: .75 });
  Q.back4.forEach(t => add(t, 'steps', { d: .2, v: .14 })); add(Q.dash4[0], 'pen', { d: .3, v: .22 }); add(Q.qm4[0], 'tach', { v: .35 });
  // B5: bà Hai adds the two books
  add(Q.slide45[0], 'scroll', { d: .26, v: .45 });
  add(Q.baHai5[0], 'block', { v: .35 }); add(Q.books5[0], 'block', { v: .4 }); add(Q.arrows5[0], 'tach', { v: .4 }); add(Q.sum5[0], 'dull', { v: .65 }); add(Q.qm5[0], 'tach', { v: .35 });
  add(Q.lostPlaque[0], 'slip', { v: .7 }); add(Q.cart5[0], 'block', { v: .35 }); add(Q.check5[0], 'tach', { v: .4 }); add(Q.pen5[0], 'pen', { d: .3, v: .3 });
  // B6: way one, step by step, with the way back
  add(Q.slide56[0], 'scroll', { d: .26, v: .45 });
  add(Q.way1Plaque[0], 'slip', { v: .7 }); add(Q.book6[0], 'block', { v: .4 }); Q.stones6.forEach(t => add(t, 'tach', { v: .35 })); Q.ret6.forEach(t => add(t, 'pen', { d: .25, v: .3 }));
  add(Q.cart6[0], 'block', { v: .35 }); Q.back6.slice(0, 4).forEach(t => add(t, 'steps', { d: .2, v: .14 })); Q.bags6.forEach(t => add(t, 'block', { v: .3 })); add(Q.row2_6[0], 'pen', { d: .5, v: .35 });
  // B7: way two, pencil then ink; the call; the empty stool
  add(Q.slide67[0], 'scroll', { d: .26, v: .45 });
  add(Q.way2Plaque[0], 'slip', { v: .7 }); add(Q.keep7[0], 'paper', { v: .3 }); add(Q.books7[0], 'block', { v: .4 });
  add(Q.pencilL[0], 'pen', { d: .3, v: .25 }); add(Q.pencilR[0], 'pen', { d: .3, v: .25 }); add(Q.tao7[0], 'steps', { d: .3, v: .12 }); add(Q.say7[0], 'tach', { v: .45 });
  add(Q.ink7[0], 'pen', { d: .5, v: .4 }); add(Q.ok7[0], 'dull', { v: .5 }); add(Q.costIn[0], 'slip', { v: .5 }); add(Q.glass7[0], 'tach', { v: .35 }); add(Q.taoOut[0], 'steps', { d: .3, v: .1 });
  // B7 -> B8: the one mõ, then the paper is turned
  add(Q.flipA[0], 'flip', { d: .75, v: .8 }); add(Q.mo1, 'mo', { v: 1 });
  // B8
  add(Q.dtPlaque[0], 'slip', { v: .8 }); add(Q.dtPlaque[1] + .1, 'seal', { v: .9 });
  add(Q.boxA[0], 'tach', { v: .45 }); add(Q.boxB[0], 'tach', { v: .45 }); add(Q.wArrow[0], 'dull', { v: .7 });
  // B9
  add(Q.out8[0], 'wash', { d: .28, v: .35 });
  add(Q.one9[0], 'tach', { v: .45 }); add(Q.ops9[0], 'pen', { d: .3, v: .3 }); add(Q.lockIn[0], 'lock', { v: .55 }); add(Q.atomPlaque[0], 'slip', { v: .7 });
  add(Q.tick9[0], 'tach', { v: .4 }); add(Q.tick9[1], 'tach', { v: .4 }); add(Q.gone9[0], 'wet', { v: .3 });
  add(Q.two9[0], 'tach', { v: .45 }); add(Q.lockHalves[0], 'paper', { v: .3 }); add(Q.crack9[0], 'snap', { v: .55 });
  // B10
  add(Q.out9[0], 'wash', { d: .3, v: .4 });
  add(Q.sagaPlaque[0], 'slip', { v: .7 }); Q.step10.forEach(t => add(t, 'tach', { v: .4 })); Q.fwd10.forEach(t => add(t, 'pen', { d: .2, v: .25 }));
  Q.rev10.forEach(t => add(t, 'dull', { v: .5 })); add(Q.compChip[0], 'slip', { v: .45 }); add(Q.led10[0], 'paper', { v: .35 }); add(Q.row2_10[0], 'pen', { d: .3, v: .3 });
  add(Q.ring10[0], 'dull', { v: .55 }); add(Q.half10[0], 'tach', { v: .3 }); add(Q.eye10[0], 'tach', { v: .4 }); add(Q.warn10[0], 'slip', { v: .5 });
  // B11
  add(Q.out10[0], 'wash', { d: .28, v: .35 });
  add(Q.tpcPlaque[0], 'slip', { v: .7 }); add(Q.coord11[0], 'tach', { v: .45 }); add(Q.part11[0], 'tach', { v: .45 }); add(Q.prep11[0], 'pen', { d: .3, v: .3 });
  add(Q.hands11[0], 'tach', { v: .4 }); add(Q.lock11[0], 'lock', { v: .5 }); add(Q.commit11[0], 'pen', { d: .3, v: .25 }); add(Q.chipPC[0], 'slip', { v: .45 });
  add(Q.fail11[0], 'dull', { v: .6 }); add(Q.ring11[0], 'dull', { v: .6 }); add(Q.freeze11[0], 'tach', { v: .3 }); add(Q.chipTreo[0], 'slip', { v: .5 });
  // B12
  add(Q.out11[0], 'wash', { d: .28, v: .35 });
  add(Q.diffPlaque[0], 'slip', { v: .7 }); add(Q.cartSee12[0], 'tach', { v: .4 }); add(Q.chipA[0], 'slip', { v: .45 }); add(Q.fog12[0], 'wash', { d: .5, v: .25 });
  Q.dots12.forEach(t => add(t, 'tach', { v: .25 })); add(Q.chipB[0], 'slip', { v: .45 }); add(Q.retry12[0], 'pen', { d: .3, v: .3 }); add(Q.tag12[0], 'tach', { v: .4 }); add(Q.one12[0], 'dull', { v: .55 });
  // B13: the sheet is turned back, the cartouche, the seal
  add(Q.flipB[0], 'flip', { d: .75, v: .8 });
  add(Q.closing1[0], 'slip', { v: .6 }); add(Q.closing2[0], 'slip', { v: .5 }); add(Q.closing3[0], 'slip', { v: .5 });
  add(Q.cart13[0], 'block', { v: .35 }); Q.go13.forEach(t => add(t, 'steps', { d: .2, v: .12 })); Q.bags13.forEach(t => add(t, 'block', { v: .35 })); add(Q.seal13[0], 'seal', { v: 1.1 });
  // B14: slide to the teaser, the forge, the things around the smith
  add(Q.slide1314[0], 'scroll', { d: .26, v: .5 }); add(Q.nextPlaque[0], 'slip', { v: .7 }); add(Q.tease[0], 'paper', { v: .5 });
  add(Q.fire14[0], 'fire', { d: 2.2, v: .35 }); Q.items14.forEach(t => add(t, 'anvil', { v: .3 }));
  // outro: the blank sheet, the seal and the two lines
  add(Q.rinse[0], 'wash', { d: .6, v: .6 }); add(Q.sealEnd[0], 'seal', { v: 1.25 }); add(Q.disclaim[0], 'slip', { v: .6 });
  return E;
}
