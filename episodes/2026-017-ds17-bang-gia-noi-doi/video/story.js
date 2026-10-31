// ds17 "Bảng giá nói dối" — timeline (single source of truth for picture, subtitles, SRT and sound events).
//
// HOW THE TIMES WERE FIXED (same method as ds05-ds16):
//  1. Beat starts/durations: assets/audio/vo.vi/vo.json (symlinked as ./vo.json), TTS of script v2.1 (VieNeu-TTS v3 Turbo, Thanh Bình).
//     The VO is placed at 0.00 s and never cut or stretched. Beat 15 is the fixed series outro, kind "outro", 77.30-79.62 s.
//     The picture ends at 1973 frames = 82.208 s (tail 2.59 s after the outro).
//  2. Inside a beat: `ffmpeg silencedetect=noise=-38dB:d=0.1` on each beat_XX.wav gives the real pauses; tools/align.py (faster-whisper word times, the heard
//     words are NOT used) places the words between the pauses. Measurements of this one TTS take; regenerate the VO -> redo them.
//  3. Nothing here was checked by ear; a human listen is still required (QA). English terms in a Vietnamese voice (cache invalidation, stale data, TTL,
//     invalidate on write, write-through, Phil Karlton, Follow) are not judged here.

export const FPS = 24;
export const DUR = 1973 / 24;       // 82.208 s = 1973 frames; VO ends 79.62, the tail after the outro is 2.59 s
export const VO_END = 79.62;
export const q8 = t => Math.floor(t * 8 + 1e-6) / 8;

const VO = await (await fetch('vo.json')).json();
export const BEAT = {};            // BEAT[n] = {t0, t1, text}
for (const b of VO.beats) BEAT[b.beat] = { t0: b.start, t1: +(b.start + b.duration).toFixed(3), text: b.text };

const sub = (id, beat, a, b, text) => ({ id, beat, t0: a, t1: b, text });
export const SUBS = [
  sub('sub_b1', 1, 0.00, 2.52, 'Bà Hai bán đúng giá trên bảng… mà vẫn lỗ.'),
  sub('sub_b2a', 2, 2.70, 4.66, 'Làng Đình Sinh, năm ấy có năm nghìn người.'),
  sub('sub_b2b', 2, 5.02, 6.52, 'Từ hôm có tấm bảng ở cổng chợ,'),
  sub('sub_b2c', 2, 6.66, 8.30, 'chẳng ai phải vào kho hỏi giá nữa.'),
  sub('sub_b3a', 3, 8.52, 10.00, 'Lúc giá cả tháng mới đổi một lần:'),
  sub('sub_b3b', 3, 10.10, 11.58, 'bảng sai cũng chẳng mấy khi.'),
  sub('sub_b4a', 4, 11.78, 13.14, 'Rồi giá đổi trong một buổi sáng.'),
  sub('sub_b4b', 4, 13.34, 15.04, 'Kho tăng giá gạo, sổ kho đã sửa.'),
  sub('sub_b4c', 4, 15.38, 17.56, 'Ngoài cổng chợ, bảng vẫn con số hôm qua.'),
  sub('sub_b5a', 5, 17.76, 19.14, 'Bà Hai lấy gạo ở kho, ghi nợ,'),
  sub('sub_b5b', 5, 19.46, 20.40, 'cuối tháng mới tính.'),
  sub('sub_b5c', 5, 20.68, 21.84, 'Bà bán theo giá bảng cũ.'),
  sub('sub_b5d', 5, 21.92, 23.30, 'Cuối tháng cộng sổ: lỗ.'),
  sub('sub_b6a', 6, 23.50, 24.34, 'Làng bàn ra hai cách.'),
  sub('sub_b6b', 6, 24.76, 26.36, 'Mỗi sáng xoá bảng, chép lại từ kho.'),
  sub('sub_b6c', 6, 26.74, 29.04, 'Kho đổi giá thì cử người chạy ra xoá dòng ấy ngay.'),
  sub('sub_b6d', 6, 29.48, 31.28, 'Góc bảng ghi thêm giờ chép cho người xem biết.'),
  sub('sub_b6e', 6, 31.52, 33.50, 'Bảng càng tươi, người càng phải chạy nhiều.'),
  sub('sub_b7a', 7, 33.80, 35.94, 'Trong hệ thống, đây là cache invalidation —'),
  sub('sub_b7b', 7, 36.30, 38.70, 'làm cho bản sao trong cache khỏi nói chuyện cũ.'),
  sub('sub_b8a', 8, 38.90, 41.16, 'Câu đùa nổi tiếng, thường được cho là của Phil Karlton,'),
  sub('sub_b8b', 8, 41.32, 43.30, 'xếp nó vào hai việc khó nhất của ngành.'),
  sub('sub_b9', 9, 43.52, 46.80, 'Dữ liệu đã cũ mà vẫn được trả ra gọi là stale data.'),
  sub('sub_b10a', 10, 47.02, 49.98, 'Cách thứ nhất là TTL: hết hạn sau một khoảng thời gian.'),
  sub('sub_b10b', 10, 50.26, 51.78, 'Ngắn quá thì cứ phải vào kho;'),
  sub('sub_b10c', 10, 51.84, 53.40, 'dài quá thì bảng cũ lâu.'),
  sub('sub_b11a', 11, 53.64, 55.12, 'Cách thứ hai: ghi vào kho trước,'),
  sub('sub_b11b', 11, 55.20, 56.46, 'rồi xoá mục trong cache —'),
  sub('sub_b11c', 11, 56.52, 57.64, 'invalidate on write.'),
  sub('sub_b11d', 11, 57.92, 59.94, 'Nếu muốn ghi kho và sửa bảng trong cùng một lần,'),
  sub('sub_b11e', 11, 60.10, 61.22, 'đó là write-through:'),
  sub('sub_b11f', 11, 61.30, 61.92, 'tươi ngay,'),
  sub('sub_b11g', 11, 62.02, 63.30, 'nhưng ghi chậm hơn.'),
  sub('sub_b12a', 12, 63.46, 64.32, 'Khác với làng ở chỗ:'),
  sub('sub_b12b', 12, 64.44, 65.74, 'máy làm rất nhiều việc cùng lúc,'),
  sub('sub_b12c', 12, 65.94, 67.14, 'nên thứ tự cũng quan trọng.'),
  sub('sub_b12d', 12, 67.56, 69.06, 'Xoá bảng trước khi sửa kho,'),
  sub('sub_b12e', 12, 69.14, 70.90, 'giá cũ có thể bị chép lại ngay.'),
  // beat 13 is shown as the vermilion cartouche (closing_line) instead of a subtitle slip: 71.14-74.06
  sub('sub_b14', 14, 74.38, 76.82, 'Nhưng rồi… bảng bị xoá đúng lúc chợ đông nhất.'),
  sub('sub_outro', 15, 77.30, 79.72, 'Follow kênh và ấn thích để không bỏ lỡ video mới!'),
];

// On-screen text variables (VI). Copied from the script column "On-screen" (+ Visual column where it names a label).
export const TXT = {
  hook_text: 'Bán đúng giá bảng — vẫn lỗ',
  village_head: 'Làng Đình Sinh · 5.000 người',
  calm_head: 'Giá ít đổi — bảng gần như luôn đúng',
  lbl_kho_new: 'Kho: giá mới',
  lbl_board_old: 'Bảng: giá cũ',
  debt_head: 'Kho tính giá mới — bà bán giá cũ',
  way1: '1. Xoá theo giờ',
  way2: '2. Kho đổi → xoá ngay',
  corner_time: 'chép giờ Thìn',
  cost_run: 'cái giá: chạy nhiều hơn',
  inval_head: 'CACHE INVALIDATION',
  quote_en: 'There are only two hard things in Computer Science: cache invalidation and naming things.',
  quote_by: '— thường được cho là của Phil Karlton',
  quote_src: 'Martin Fowler, TwoHardThings',
  stale_head: 'stale data',
  stale_sub: '= dữ liệu cũ',
  ttl_head: 'TTL',
  lbl_short: 'ngắn',
  lbl_long: 'dài',
  lbl_cache: 'Cache',
  lbl_db: 'Database',
  lbl_inval_w: 'invalidate on write',
  lbl_wthru: 'write-through',
  differs_head: 'KHÁC VỚI LÀNG',
  differs_chip: 'sửa kho trước, xoá cache sau',
  closing_line: 'Bảng giá nhanh hơn kho. Nhưng kho mới là nơi nói thật.',
  next_ep: 'Tập sau: Bảng vừa xoá, cả chợ ùa vào kho',
  outro_line: 'Follow kênh và ấn thích để không bỏ lỡ video mới!',
  disclaimer_fiction: 'Làng Đình Sinh là làng hư cấu.',
  disclaimer_tts: 'Giọng đọc được tạo bằng TTS.',
};
TXT.closing_1 = 'Bảng giá nhanh hơn kho.'; TXT.closing_2 = 'Nhưng kho mới là nơi nói thật.';

export const Q = {
  // sheet changes, all inside the 0.30 s gaps between beats (H -> S -> V -> D -> C -> G are slides)
  slide12: [2.42, 2.68], slide23: [8.24, 8.50], slide34: [11.50, 11.76], slide45: [17.48, 17.74], slide56: [23.22, 23.48],
  flipA: [33.44, 33.94], flipAmid: 33.62, mo1: 33.62,            // collapse 33.44-33.62 (gap 33.50-33.80), the one mõ at 33.62, open 33.64-33.94
  flipB: [70.76, 71.26], flipBmid: 70.94,                         // collapse 70.76-70.94 (gap 70.82-71.12), open 70.96-71.26
  slide1314: [74.10, 74.36], rinse: [76.76, 77.24],
  // B1 (0-2.40): "Bà Hai bán đúng giá trên bảng" 0-1.35 ; pause (the "…") ; "mà vẫn lỗ." 1.74-2.28
  printY: [0.0, 0.35], printR: [0.2, 0.55], printG: [0.35, 0.7],
  hookPlaque: [0.15, 0.45], hookStamp: [0.45, 0.70], hookOff: 2.42, coins1: [0.55, 0.85], arrow1: [1.90, 2.15],
  // B2 (2.70-8.22): "Làng Đình Sinh," 2.70-3.22 ; "năm ấy có năm nghìn người." 3.63-4.57 ; "Từ hôm có tấm bảng ở cổng chợ," 5.06-6.46 ; "chẳng ai phải vào kho hỏi giá nữa." 6.71-8.06
  villagePlaque: [2.82, 3.12], villageOff: 8.24, popIn: [3.80, 4.10],
  kho2: [3.40, 3.75], chu2: [3.65, 3.95], board2: [5.35, 5.65], view2: [5.95, 6.15, 6.35, 6.55, 6.75], chuStep2: [7.2, 7.6],
  // B3 (8.52-11.48): "Lúc giá cả tháng mới đổi một lần:" 8.52-9.90 ; "bảng sai cũng chẳng mấy khi." 10.14-11.36
  calmPlaque: [8.62, 8.92], calmOff: 11.52, cal3: [8.62, 8.92], flips3: [8.85, 9.30, 9.75, 10.20, 10.65, 11.10], board3: [8.90, 9.20],
  // B4 (11.78-17.46): "Rồi giá đổi trong một buổi sáng." 11.78-13.08 ; "Kho tăng giá gạo, sổ kho đã sửa." 13.39-14.98 ; "Ngoài cổng chợ, bảng vẫn con số hôm qua." 15.43-17.31
  panels4: [11.88, 12.18], sun4: [11.95, 12.25], kho4: [12.35, 12.65], chu4: [12.55, 12.85], book4: [13.40, 13.70], strike4: [13.90], new4: [14.10, 14.30, 14.50], lab4L: [14.25, 14.55],
  board4: [15.50, 15.80], lab4R: [16.20, 16.50], out4: 17.52,
  // B5 (17.76-23.20): "Bà Hai lấy gạo ở kho, ghi nợ," 17.76-19.07 ; "cuối tháng mới tính." 19.52-20.29 ; "Bà bán theo giá bảng cũ." 20.73-21.76 ; "Cuối tháng cộng sổ: lỗ." 21.96-23.07
  debtPlaque: [17.86, 18.16], panels5: [17.84, 18.14], kho5: [18.0, 18.3], tao5: [18.1, 18.4], bahai5: [18.2, 18.5], bag5: [18.55, 18.85], book5: [18.80, 19.10], cal5: [19.65, 19.95],
  stall5: [18.70, 19.00], board5: [18.40, 18.70], bahaiMove: 20.55, cust5: [21.00, 21.25], coin5: [21.35, 21.55, 21.75], down5: [22.60, 22.90], coinLess: 22.30,
  // B6 (23.50-33.50): "Làng bàn ra hai cách." 23.50-24.24 ; "Mỗi sáng xoá bảng, chép lại từ kho." 24.80-26.29 ; "Kho đổi giá thì cử người chạy ra xoá dòng ấy ngay." 26.80-28.96 ; "Góc bảng ghi thêm giờ chép cho người xem biết." 29.54-31.20 ; "Bảng càng tươi, người càng phải chạy nhiều." 31.58-33.30
  cell1: [23.55, 23.85], roo6: [24.90, 25.20], sun6: [24.95, 25.25], board6a: [25.00, 25.30], wipe6: [25.35, 25.52, 25.70, 25.88], kho6a: [25.95, 26.20], arr6a: [26.20, 26.45], redo6: [26.20, 26.40],
  cell2: [24.00, 24.30], kho6: [25.45, 25.75], board6: [26.95, 27.25], run6: [27.45, 27.62, 27.79, 27.96, 28.13, 28.30], rm6: [28.50, 28.75], corner6: [29.55, 29.85],
  cost6: [31.55, 31.85], run6b: [31.90, 32.10, 32.30, 32.50, 32.70, 32.90, 33.10],
  // B7 (33.80-38.60): "Trong hệ thống," 33.80-34.28 ; "đây là cache invalidation" 34.63-35.84 ; "— làm cho bản sao trong cache khỏi nói chuyện cũ." 36.37-38.45
  invalPlaque: [34.05, 34.35], cacheBox7: [34.40, 34.70], dbBox7: [34.65, 34.95], rows7: [34.95, 35.20], copy7: [35.25, 35.55], x7: [37.20, 37.55], ghostOff: [33.70, 36.20], out7: 38.60,
  // B8 (38.90-43.22): "Câu đùa nổi tiếng, thường được cho là của Phil Karlton," 38.90-41.08 ; "xếp nó vào hai việc khó nhất của ngành." 41.37-43.06
  quote8: [39.10, 39.45], by8: [40.05, 40.35], src8: [41.55, 41.85], out8: 43.22, invalOff: 45.62,
  // B9 (43.52-46.72): "Dữ liệu đã cũ mà vẫn được trả ra gọi là" 43.52-45.64 ; "stale data." 45.78-46.53
  boxes9: [43.62, 43.92], rows9: [43.95, 44.20], copy9: [44.25, 44.55], yellow9: [44.50, 44.85], out9arrow: [45.00, 45.30], stalePlaque: [45.70, 46.00], ring9: [45.85, 46.15], out9: 46.72, staleOff: 47.02,
  // B10 (47.02-53.34): "Cách thứ nhất là TTL:" 47.02-48.23 ; "hết hạn sau một khoảng thời gian." 48.60-49.91 ; "Ngắn quá thì cứ phải vào kho;" 50.32-51.71 ; "dài quá thì bảng cũ lâu." 51.85-52.98
  ttlPlaque: [47.50, 47.80], cache10: [47.20, 47.50], hg10: [47.40, 47.70], sand10: [48.70, 49.00, 49.30, 49.60], faint10: 49.65, slider10: [49.95, 50.25], short10: [50.35, 50.65], arr10: [50.40, 50.58, 50.76, 50.94, 51.12], long10: [51.88, 52.18], knob10: [51.84, 52.12], board10: [52.05, 52.35], yel10: [52.35, 52.65], out10: 53.34,
  // B11 (53.64-63.16): (a) 53.64-57.51 ; (b) 58.02-62.75
  a11: [53.70, 54.00], win11: [54.55, 54.85], strike11: 54.95, new11: [55.10, 55.28, 55.46], x11: [55.55, 55.85], lblA: [56.65, 56.95], aRed: 58.00,
  b11: [58.10, 58.40], stem11: [58.70, 59.00], branch11: [59.05, 59.35], rows11: [59.45, 59.75], lblB: [60.40, 60.70], hg11: [61.95, 62.15, 62.35, 62.55], out11: 63.16,
  // B12 (63.46-70.82): "Khác với làng ở chỗ:" 63.46-64.21 ; "máy làm rất nhiều việc cùng lúc," 64.49-65.63 ; "nên thứ tự cũng quan trọng." 66.02-67.04 ; "Xoá bảng trước khi sửa kho," 67.64-68.97 ; "giá cũ có thể bị chép lại ngay." 69.19-70.65
  diffPlaque: [63.55, 63.85], boxes12: [64.20, 64.50], two12: [64.62, 64.90], chip12: [66.05, 66.35], two12off: 67.55, wipe12: [67.70, 67.95], copy12: [68.45, 68.75], old12: [68.85, 69.15], new12: [69.40, 69.58, 69.76], strike12: [70.05, 70.35],
  // B13 (71.12-74.08): "Bảng giá nhanh hơn kho." 71.12-72.09 ; "Nhưng kho mới là nơi nói thật." 72.72-73.91
  closing1: [71.14, 71.42], closing2: [72.74, 73.02], closingOff: 74.06, seal13: [73.15, 73.35], run13: [71.30, 71.47, 71.64, 71.81, 71.98, 72.15],
  // B14 (74.38-76.70): "Nhưng rồi…" 74.38-74.78 ; "bảng bị xoá đúng lúc chợ đông nhất." 75.24-76.57
  nextPlaque: [74.50, 74.80], nextOff: 76.72, tease: [74.45, 74.75], board14: [74.60, 74.90], crowd14: [75.25, 75.40, 75.55, 75.70, 75.85, 76.00], wipe14: [75.30, 75.48, 75.66, 75.84, 76.02, 76.20], rush14: [76.15, 76.45],
  // wash to paper in the silence 76.70-77.30 ; then the outro beat 77.30-79.62 with the seal and both disclaimers
  sealEnd: [77.30, 77.50], disclaim: [77.30, 77.65], subOutroOff: 79.72,
};

// ---- sound events (foley + cues), exported through window.EV for mix.py ----
export function events() {
  const E = [], add = (t, type, o = {}) => { if (t != null && isFinite(t)) E.push({ t: +t.toFixed(3), type, ...o }); };
  add(0.05, 'baren', { d: .45, v: .7 }); add(0.35, 'block', { v: .4 });
  add(Q.hookPlaque[0], 'slip', { v: .8 }); add(Q.hookStamp[0], 'seal', { v: .9 });
  add(0.3, 'wind', { d: 2.0, v: .2 }); add(0.5, 'crowd', { d: 1.8, v: .22 });
  add(Q.coins1[0], 'clink', { v: .5 }); add(Q.arrow1[0], 'dull', { v: .6 });
  // B2
  add(Q.slide12[0], 'scroll', { d: .26, v: .45 });
  add(3.0, 'wind', { d: 4.0, v: .22 }); add(Q.villagePlaque[0], 'slip', { v: .7 }); add(Q.popIn[0], 'seal', { v: .6 });
  add(Q.kho2[0], 'block', { v: .5 }); add(Q.chu2[0], 'paper', { v: .3 }); add(Q.board2[0], 'block', { v: .5 });
  Q.view2.forEach(t => add(t, 'steps', { d: .2, v: .1 })); Q.chuStep2.forEach(t => add(t, 'steps', { d: .2, v: .1 }));
  // B3: calm; slats turned
  add(Q.slide23[0], 'scroll', { d: .26, v: .45 }); add(Q.calmPlaque[0], 'slip', { v: .7 }); add(Q.board3[0], 'block', { v: .4 });
  Q.flips3.forEach(t => add(t, 'tach', { v: .4 }));
  // B4
  add(Q.slide34[0], 'scroll', { d: .26, v: .45 }); add(Q.panels4[0], 'dull', { v: .45 }); add(Q.sun4[0], 'tach', { v: .3 });
  add(Q.kho4[0], 'block', { v: .4 }); add(Q.chu4[0], 'paper', { v: .3 }); add(Q.book4[0], 'paper', { v: .4 });
  add(Q.strike4[0], 'pen', { d: .25, v: .35 }); Q.new4.forEach(t => add(t, 'pen', { d: .2, v: .3 })); add(Q.lab4L[0], 'slip', { v: .45 });
  add(Q.board4[0], 'block', { v: .45 }); add(Q.lab4R[0], 'slip', { v: .45 });
  // B5
  add(Q.slide45[0], 'scroll', { d: .26, v: .45 }); add(Q.debtPlaque[0], 'slip', { v: .7 }); add(Q.panels5[0], 'dull', { v: .4 });
  add(Q.kho5[0], 'block', { v: .35 }); add(Q.bahai5[0], 'paper', { v: .3 }); add(Q.bag5[0], 'block', { v: .4 }); add(Q.book5[0], 'pen', { d: .5, v: .3 });
  add(Q.board5[0], 'block', { v: .35 }); add(Q.stall5[0], 'block', { v: .35 }); add(Q.cal5[0], 'tach', { v: .4 });
  add(Q.bahaiMove, 'steps', { d: .3, v: .1 }); add(Q.cust5[0], 'steps', { d: .3, v: .1 }); Q.coin5.forEach(t => add(t, 'clink', { v: .35 }));
  add(Q.coinLess, 'clink', { v: .3 }); add(Q.down5[0], 'dull', { v: .7 });
  // B6
  add(Q.slide56[0], 'scroll', { d: .26, v: .45 }); add(Q.cell1[0], 'dull', { v: .4 }); add(Q.roo6[0], 'tach', { v: .4 }); add(Q.board6a[0], 'block', { v: .4 });
  Q.wipe6.forEach(t => add(t, 'paper', { v: .35 })); add(Q.kho6a[0], 'block', { v: .3 }); add(Q.arr6a[0], 'tach', { v: .4 }); add(Q.redo6[0], 'pen', { d: .3, v: .3 });
  add(Q.cell2[0], 'dull', { v: .4 }); add(Q.kho6[0], 'block', { v: .4 }); add(Q.board6[0], 'block', { v: .4 });
  add(Q.run6[0], 'steps', { d: 1.0, v: .14 }); add(Q.rm6[0], 'pen', { d: .3, v: .35 }); add(Q.corner6[0], 'slip', { v: .5 });
  add(Q.cost6[0], 'slip', { v: .5 }); add(Q.run6b[0], 'steps', { d: 1.3, v: .12 });
  // B6 -> B7: the one mõ, then the paper is turned
  add(Q.flipA[0], 'flip', { d: .75, v: .8 }); add(Q.mo1, 'mo', { v: 1 });
  // B7
  add(Q.invalPlaque[0], 'slip', { v: .8 }); add(Q.invalPlaque[1] + .1, 'seal', { v: .9 });
  add(Q.cacheBox7[0], 'tach', { v: .45 }); add(Q.dbBox7[0], 'tach', { v: .45 }); add(Q.rows7[0], 'pen', { d: .3, v: .3 }); add(Q.copy7[0], 'tach', { v: .4 }); add(Q.x7[0], 'dull', { v: .7 });
  // B8
  add(Q.out7, 'wash', { d: .3, v: .4 }); add(Q.quote8[0], 'paper', { v: .4 }); add(Q.by8[0], 'slip', { v: .4 }); add(Q.src8[0], 'slip', { v: .4 });
  // B9
  add(Q.out8, 'wash', { d: .3, v: .4 }); add(Q.boxes9[0], 'tach', { v: .4 }); add(Q.rows9[0], 'pen', { d: .3, v: .3 }); add(Q.copy9[0], 'tach', { v: .4 });
  add(Q.yellow9[0], 'drip', { v: .3 }); add(Q.out9arrow[0], 'paper', { v: .35 }); add(Q.stalePlaque[0], 'slip', { v: .6 }); add(Q.ring9[0], 'dull', { v: .65 });
  // B10
  add(Q.out9, 'wash', { d: .3, v: .4 }); add(Q.cache10[0], 'tach', { v: .4 }); add(Q.hg10[0], 'paper', { v: .35 }); add(Ttl(), 'slip', { v: .6 });
  Q.sand10.forEach(t => add(t, 'drip', { v: .22 })); add(Q.faint10, 'pen', { d: .2, v: .3 }); add(Q.slider10[0], 'pen', { d: .4, v: .3 }); add(Q.short10[0], 'slip', { v: .45 });
  Q.arr10.forEach(t => add(t, 'tach', { v: .25 })); add(Q.long10[0], 'slip', { v: .45 }); add(Q.knob10[0], 'paper', { v: .4 }); add(Q.board10[0], 'block', { v: .35 }); add(Q.yel10[0], 'drip', { v: .3 });
  // B11
  add(Q.out10, 'wash', { d: .3, v: .4 }); add(Q.a11[0], 'tach', { v: .4 }); add(Q.win11[0], 'tach', { v: .4 }); add(Q.strike11, 'pen', { d: .2, v: .3 });
  Q.new11.forEach(t => add(t, 'tach', { v: .3 })); add(Q.x11[0], 'dull', { v: .7 }); add(Q.lblA[0], 'slip', { v: .45 });
  add(Q.b11[0], 'tach', { v: .4 }); add(Q.stem11[0], 'pen', { d: .3, v: .3 }); add(Q.branch11[0], 'tach', { v: .4 }); add(Q.rows11[0], 'dull', { v: .5 }); add(Q.lblB[0], 'slip', { v: .45 });
  Q.hg11.forEach(t => add(t, 'drip', { v: .22 }));
  // B12
  add(Q.out11, 'wash', { d: .3, v: .4 }); add(Q.diffPlaque[0], 'slip', { v: .7 }); add(Q.boxes12[0], 'tach', { v: .4 }); add(Q.two12[0], 'tach', { v: .35 }); add(Q.chip12[0], 'slip', { v: .45 });
  add(Q.wipe12[0], 'pen', { d: .3, v: .35 }); add(Q.copy12[0], 'tach', { v: .4 }); add(Q.old12[0], 'paper', { v: .35 }); Q.new12.forEach(t => add(t, 'tach', { v: .3 })); add(Q.strike12[0], 'dull', { v: .7 });
  // B13
  add(Q.flipB[0], 'flip', { d: .75, v: .8 }); add(Q.closing1[0], 'slip', { v: .6 }); add(Q.closing2[0], 'slip', { v: .5 }); add(Q.run13[0], 'steps', { d: 1.0, v: .12 }); add(Q.seal13[0], 'seal', { v: 1.1 });
  // B14
  add(Q.slide1314[0], 'scroll', { d: .26, v: .5 }); add(Q.nextPlaque[0], 'slip', { v: .7 }); add(Q.tease[0], 'paper', { v: .5 }); add(Q.board14[0], 'block', { v: .4 });
  Q.crowd14.forEach(t => add(t, 'steps', { d: .2, v: .1 })); add(Q.wipe14[0], 'paper', { v: .5 }); add(Q.wipe14[2], 'paper', { v: .5 }); add(Q.rush14[0], 'dull', { v: .7 });
  add(Q.rinse[0], 'wash', { d: .6, v: .6 }); add(Q.sealEnd[0], 'seal', { v: 1.25 }); add(Q.disclaim[0], 'slip', { v: .6 });
  return E;
}
function Ttl() { return Q.ttlPlaque[0]; }
