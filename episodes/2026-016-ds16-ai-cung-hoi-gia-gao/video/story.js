// ds16 "Ai cũng hỏi giá gạo" — timeline (single source of truth for picture, subtitles, SRT and sound events).
//
// HOW THE TIMES WERE FIXED (same method as ds05-ds13):
//  1. Beat starts/durations: assets/audio/vo.vi/vo.json (symlinked as ./vo.json), TTS of script v2.1 (VieNeu-TTS v3 Turbo, Thanh Bình).
//     The VO is placed at 0.00 s and never cut or stretched. Beat 15 is the fixed series outro ("Follow kênh và ấn thích để không bỏ lỡ video mới!"),
//     kind "outro", 76.10-78.42 s. The picture ends at 1944 frames = 81.000 s (tail 2.58 s after the outro).
//  2. Inside a beat the storyboard only had syllable-proportional estimates. They were replaced by measurements on the real audio:
//     `ffmpeg silencedetect=noise=-38dB:d=0.1` on each beat_XX.wav gives every real pause (commas, colons, dashes, full stops), and tools/align.py
//     (faster-whisper word timestamps; the words it hears are NOT used, only the times) places the words between the pauses.
//     Values below are absolute seconds on the final timeline: measurements of this one TTS take; regenerate the VO -> redo them.
//  3. Nothing here was checked by ear; a human listen is still required (QA). "cache", "cache hit", "cache miss", "latency", "read-heavy", "database", "Follow"
//     are English words in a Vietnamese voice: not judged here.

export const FPS = 24;
export const DUR = 1944 / 24;       // 81.000 s = 1944 frames; VO ends 78.42, the tail after the outro is 2.58 s
export const VO_END = 78.42;
export const q8 = t => Math.floor(t * 8 + 1e-6) / 8;
export const q12 = t => Math.floor(t * 12 + 1e-6) / 12;

const VO = await (await fetch('vo.json')).json();
export const BEAT = {};            // BEAT[n] = {t0, t1, text}
for (const b of VO.beats) BEAT[b.beat] = { t0: b.start, t1: +(b.start + b.duration).toFixed(3), text: b.text };

// Subtitles: text copied from vo.json (chunks cut at punctuation or in a real pause), boundaries sit in the measured pauses. [t0, t1]
const sub = (id, beat, a, b, text) => ({ id, beat, t0: a, t1: b, text });
export const SUBS = [
  sub('sub_b1', 1, 0.00, 2.62, 'Một câu hỏi. Chú Tào trả lời từ sáng đến tối.'),
  sub('sub_b2a', 2, 2.78, 4.94, 'Làng Đình Sinh, năm ấy có năm nghìn người.'),
  sub('sub_b2b', 2, 5.02, 6.36, 'Sổ đã chia về từng xóm.'),
  sub('sub_b2c', 2, 6.42, 8.50, 'Nhưng giá gạo hôm nay thì chỉ kho lương biết.'),
  sub('sub_b3a', 3, 8.60, 10.46, 'Lúc chợ vắng: vài người ghé hỏi.'),
  sub('sub_b3b', 3, 10.56, 12.10, 'Chú Tào vừa đong gạo vừa trả lời.'),
  sub('sub_b4a', 4, 12.34, 14.66, 'Lúc chợ đông: ai mua bán cũng chạy vào kho.'),
  sub('sub_b4b', 4, 14.80, 16.12, '"Giá gạo hôm nay bao nhiêu?"'),
  sub('sub_b4c', 4, 16.22, 18.60, 'Cùng một câu, cùng một con số, trả lời trăm lần.'),
  sub('sub_b5a', 5, 18.96, 21.40, 'Bà Hai chạy đi chạy về, khách đứng chờ ở quầy.'),
  sub('sub_b5b', 5, 21.50, 23.18, 'Trong kho, gạo cần xuất thì nằm đó —'),
  sub('sub_b5c', 5, 23.26, 24.40, 'chú Tào còn bận trả lời.'),
  sub('sub_b6a', 6, 24.70, 27.66, 'Chú Tào nghĩ ra một cách: viết giá lên tấm bảng ở cổng chợ.'),
  sub('sub_b6b', 6, 28.24, 29.22, 'Ai cần thì nhìn bảng.'),
  sub('sub_b6c', 6, 29.46, 31.52, 'Bảng chưa có thứ mình cần thì mới vào kho hỏi,'),
  sub('sub_b6d', 6, 31.60, 32.86, 'rồi chép lên cho người sau.'),
  sub('sub_b6e', 6, 33.04, 35.50, 'Cái giá phải trả: bảng chỉ đúng khi giá chưa đổi.'),
  sub('sub_b7', 7, 35.88, 38.84, 'Trong hệ thống, tấm bảng ấy gọi là cache — bộ nhớ đệm.'),
  sub('sub_b8a', 8, 39.06, 41.56, 'Cache giữ tạm bản sao của dữ liệu hay được hỏi,'),
  sub('sub_b8b', 8, 41.64, 42.94, 'ở chỗ gần hơn nơi gốc.'),
  sub('sub_b8c', 8, 43.02, 45.26, 'Nhờ vậy trả lời nhanh hơn — latency giảm —'),
  sub('sub_b8d', 8, 45.34, 46.74, 'và nơi gốc đỡ phải gánh.'),
  sub('sub_b9a', 9, 46.96, 48.60, 'Nhìn bảng thấy ngay: cache hit.'),
  sub('sub_b9b', 9, 48.68, 50.90, 'Bảng chưa có: cache miss — phải vào kho,'),
  sub('sub_b9c', 9, 50.98, 52.48, 'rồi ghi lên bảng cho lần sau.'),
  sub('sub_b10a', 10, 52.70, 54.84, 'Cache hợp với dữ liệu đọc nhiều, ít đổi —'),
  sub('sub_b10b', 10, 54.90, 56.52, 'read-heavy — như giá gạo.'),
  sub('sub_b10c', 10, 56.60, 59.26, 'Nếu hầu như lần nào cũng miss, cái bảng chỉ thêm việc.'),
  sub('sub_b11', 11, 59.48, 62.84, 'Và vì là bản sao, dữ liệu trong cache có thể cũ hơn nơi gốc.'),
  sub('sub_b12a', 12, 63.06, 65.16, 'Khác với làng ở chỗ: chỗ trong cache có hạn,'),
  sub('sub_b12b', 12, 65.24, 66.40, 'thường nhỏ hơn nơi gốc.'),
  sub('sub_b12c', 12, 66.72, 67.90, 'Đầy rồi thì phải xoá bớt —'),
  sub('sub_b12d', 12, 67.98, 69.52, 'thường là thứ lâu rồi không ai hỏi.'),
  // beat 13 is shown as the vermilion cartouche (closing_line) instead of a subtitle slip: 69.80-72.46
  sub('sub_b14', 14, 72.78, 75.58, 'Nhưng rồi… giá gạo tăng sáng nay, bảng vẫn ghi giá cũ.'),
  sub('sub_outro', 15, 76.10, 78.52, 'Follow kênh và ấn thích để không bỏ lỡ video mới!'),
];

// On-screen text variables (VI). Copied from the storyboard "Bảng biến chữ" (= script column "On-screen").
export const TXT = {
  hook_text: 'Một câu hỏi — trả lời cả ngày',
  bubble_q: 'Giá gạo?',
  village_head: 'Làng Đình Sinh · 5.000 người',
  quiet_head: 'Chợ vắng — không sao',
  busy_head: 'Chợ đông — một câu, trăm lần',
  wait_head: 'Ai cũng chờ — kho đứng việc',
  board_head: 'Bảng giá ở cổng chợ',
  board_cost: 'cái giá: bảng có thể sai',
  row_tea: 'Gạo tẻ:',
  row_nep: 'Gạo nếp:',
  cache_head: 'CACHE · bộ nhớ đệm',
  lbl_app: 'App',
  lbl_cache: 'Cache',
  lbl_db: 'Database',
  chip_latency: 'latency',
  chip_load: 'tải lên database',
  chip_hit: 'cache hit',
  chip_miss: 'cache miss',
  chip_miss_db: 'database',
  chip_miss_write: 'ghi vào cache',
  rh_head: 'read-heavy · đọc ≫ ghi',
  lbl_read: 'đọc',
  lbl_write: 'ghi',
  copy_a: 'Bản sao',
  copy_b: 'có thể cũ',
  differs_head: 'KHÁC VỚI LÀNG',
  differs_a: 'cache có chỗ hạn chế —',
  differs_b: 'đầy thì xoá bớt —',
  differs_c: 'thường là thứ lâu không ai hỏi',
  closing_line: 'Câu hỏi giống nhau không cần đi tận kho để trả lời.',
  next_ep: 'Tập sau: Bảng giá nói dối',
  outro_line: 'Follow kênh và ấn thích để không bỏ lỡ video mới!',
  disclaimer_fiction: 'Làng Đình Sinh là làng hư cấu.',
  disclaimer_tts: 'Giọng đọc được tạo bằng TTS.',
};
// the closing cartouche is one variable printed in two lines (cut after "không cần")
TXT.closing_1 = 'Câu hỏi giống nhau không cần'; TXT.closing_2 = 'đi tận kho để trả lời.';

// Cue times (absolute seconds on the final timeline). Comment: what it is pinned to (pause from silencedetect / word times from align.py).
export const Q = {
  // sheet changes, all inside the 0.30 s gaps between beats (H -> S -> V -> N -> C -> G are slides)
  slide12: [2.50, 2.76], slide23: [8.32, 8.58], slide34: [12.06, 12.32], slide45: [18.68, 18.94], slide56: [24.42, 24.68],
  flipA: [35.52, 36.02], flipAmid: 35.70, mo1: 35.70,            // collapse 35.52-35.70 (gap 35.58-35.88), the one mõ at 35.70, open 35.72-36.02
  flipB: [69.40, 69.90], flipBmid: 69.58,                         // collapse 69.40-69.58, open 69.60-69.90
  slide1314: [72.50, 72.76], rinse: [75.56, 76.04],
  // B1 (0-2.48): "Một câu hỏi." 0-0.47 ; pause ; "Chú Tào trả lời từ sáng đến tối." 0.80-2.34
  printY: [0.0, 0.35], printR: [0.2, 0.55], printG: [0.35, 0.7],
  hookPlaque: [0.15, 0.45], hookStamp: [0.45, 0.70], hookOff: 2.48, bub1: [0.50, 0.75, 1.00, 1.25],
  // B2 (2.78-8.30): "Làng Đình Sinh," 2.78-3.37 ; "năm ấy có năm nghìn người." 3.62-4.62 ; "Sổ đã chia về từng xóm." 5.08-6.20 ; "Nhưng giá gạo hôm nay thì chỉ kho lương biết." 6.45-8.17
  villagePlaque: [2.90, 3.20], villageOff: 8.32, popIn: [3.95, 4.25],
  kho2: [3.30, 3.65], chu2: [3.85, 4.15], bc2: [4.25, 4.55], desk2: [5.10, 5.35, 5.60, 5.85, 6.10], bar2: [6.50, 7.00], arr2: [7.00, 7.40], tal2: [7.66, 7.96],
  // B3 (8.60-12.04): "Lúc chợ vắng:" 8.60-9.19 ; "vài người ghé hỏi." 9.53-10.21 ; "Chú Tào vừa đong gạo vừa trả lời." 10.69-11.92
  quietPlaque: [8.70, 9.00], quietOff: 12.06, kho3: [8.74, 9.10], cust1: [9.55, 10.05], bub3: [10.12, 10.42], bub3off: 11.62, rice3: [10.80, 11.05, 11.30], cust2: [11.20, 11.70],
  // B4 (12.34-18.66): "Lúc chợ đông:" 12.34-12.81 ; "ai mua bán cũng chạy vào kho." 13.17-14.42 ; "Giá gạo hôm nay bao nhiêu?" 14.97-15.89 ; "Cùng một câu," 16.33-16.98 ; "cùng một con số, trả lời trăm lần." 17.09-18.46
  busyPlaque: [12.45, 12.75], busyOff: 18.68, kho4: [12.50, 12.85], queue4: [13.25, 13.50, 13.75, 14.00], q4in: [12.60, 12.95], bub4: [14.97, 15.30, 15.60], cot4: [16.30, 16.60, 16.90, 17.20, 17.50, 17.80, 18.10], cot4in: [12.70, 13.00],
  // B5 (18.96-24.40): "Bà Hai chạy đi chạy về," 18.96-19.99 ; "khách đứng chờ ở quầy." 20.44-21.31 ; "Trong kho, gạo cần xuất thì nằm đó" 21.67-23.16 ; "chú Tào còn bận trả lời." 23.28-24.25
  waitPlaque: [19.05, 19.35], waitOff: 24.42, panels5: [19.10, 19.40], baHai5: [19.15, 19.45], dc5: [19.40, 20.40], run5: [19.45, 19.62, 19.78, 19.94, 20.10], guests5: [20.60, 20.80, 21.00], hg5: [21.00, 21.25, 21.50],
  bags5: [21.80, 22.00, 22.20, 22.40, 22.60, 22.80], chu5: [23.00, 23.25], bub5: [23.30, 23.80],
  // B6 (24.70-35.58): "Chú Tào nghĩ ra một cách:" 24.70-25.55 ; "viết giá lên tấm bảng ở cổng chợ." 26.13-27.45 ; "Ai cần thì nhìn bảng." 28.35-29.09 ; "Bảng chưa có thứ mình cần thì mới vào kho hỏi," 29.55-31.41 ; "rồi chép lên cho người sau." 31.65-32.73 ; "Cái giá phải trả: bảng chỉ đúng khi giá chưa đổi." 33.12-35.40
  boardPlaque: [24.80, 25.10], boardOff: 35.50, costIn: [33.04, 33.34], kho6: [25.00, 25.35], chu6: [25.25, 25.55], gate6: [25.60, 25.90, 26.20], row1: [26.45, 27.30], tag6: 26.40,
  custA: [27.85, 28.05, 28.25], turnA: 29.00, leaveA: [29.05, 29.25, 29.45], outA: [29.50, 29.80],
  custB: [29.10, 29.30, 29.50], qm6: [30.05, 30.30], toKho: [30.80, 31.05], bub6: [31.30, 31.60], offB: 31.62, backB: [31.75, 32.00], row2: [32.15, 32.75], qm6b: [34.20, 34.45],
  // B7 (35.88-38.76): "Trong hệ thống," 35.88-36.42 ; "tấm bảng ấy gọi là" 36.71-37.43 ; "cache" 37.55-37.83 ; "bộ nhớ đệm." 38.08-38.60
  cachePlaque: [36.20, 36.50], appBox: [36.35, 36.65], cacheBox: [36.80, 37.10], dbBox: [37.05, 37.35], laneMid: [37.20, 37.45], laneLoop: [37.35, 37.70], red7: [37.55, 37.85], ghostOff: [35.90, 38.50],
  // B8 (39.06-46.66): "Cache" 39.06-39.37 ; "giữ tạm bản sao của dữ liệu hay được hỏi," 39.52-41.42 ; "ở chỗ gần hơn nơi gốc." 41.77-42.71 ; "Nhờ vậy trả lời nhanh hơn" 43.12-44.09 ; "latency giảm" 44.31-44.98 ; "và nơi gốc đỡ phải gánh." 45.45-46.51
  copy8: [39.90, 40.20], copyArr8: [40.40, 40.70], midRed8: [41.70, 42.00], pulse8: [43.10, 43.40, 43.70, 44.00], latency8: [44.40, 44.70], latArrow8: [44.85, 45.10], thin8: [45.55, 45.90, 46.25], load8: [45.60, 45.90], loadArrow8: [46.05, 46.30],
  // B9 (46.96-52.40): "Nhìn bảng thấy ngay:" 46.96-47.68 ; "cache hit." 48.00-48.30 ; "Bảng chưa có:" 48.76-49.39 ; "cache miss" 49.56-49.99 ; "phải vào kho," 50.16-50.78 ; "rồi ghi lên bảng cho lần sau." 51.02-52.25
  rows9: [46.96, 47.20], ask9a: [47.20, 47.45], reply9: [47.85, 48.10], hit9: [48.00, 48.30], clear9: [48.70, 48.85], ask9b: [48.95, 49.20], qm9: [49.20, 49.45], miss9: [49.56, 49.86],
  loopDown9: [50.20, 50.45], loopUp9: [50.50, 50.75], dbChip9: [50.30, 50.60], write9: [51.05, 51.30], wchip9: [51.15, 51.45], nep9: [51.55, 51.85], out9: [52.40, 52.66],
  // B10 (52.70-59.18): "Cache hợp với dữ liệu đọc nhiều," 52.70-53.98 ; "ít đổi" 54.34-54.72 ; "read-heavy" 54.92-55.40 ; "như giá gạo." 55.64-56.15 ; "Nếu hầu như lần nào cũng miss," 56.70-58.09 ; "cái bảng chỉ thêm việc." 58.24-59.05
  can10: [52.90, 53.30], tilt10: [53.50, 53.72, 53.94], pen10: [54.40, 54.70], penOff: 56.90, rhPlaque: [54.90, 55.20], bd10: [55.70, 56.00], miss10: [56.90, 57.10, 57.30, 57.50, 57.70, 57.90, 58.10, 58.30], lbl10: [53.98, 54.28], pulse10: [58.50, 58.75, 59.00], out10: [59.18, 59.46],
  // B11 (59.48-62.76): "Và vì là bản sao," 59.48-60.38 ; "dữ liệu trong cache có thể cũ hơn nơi gốc." 60.75-62.62
  copyPlaque: [59.60, 59.90], boxes11: [59.90, 60.20], dash11: [60.30, 60.60], strike11: [61.55, 61.80], write11: [61.85, 62.00, 62.15], neq11: [62.20, 62.50], faint11: 62.40, out11: [62.76, 63.04],
  // B12 (63.06-69.46): "Khác với làng ở chỗ:" 63.06-64.0 ; "chỗ trong cache có hạn," 64.06-64.88 ; "thường nhỏ hơn nơi gốc." 65.30-66.25 ; "Đầy rồi thì phải xoá bớt —" 66.83-67.78 ; "thường là thứ lâu rồi không ai hỏi." 68.00-69.29
  diffPlaque: [63.15, 63.45], chipA: [64.10, 64.40], slot12: [64.20, 64.40, 64.60, 64.80, 65.00], db12: [65.45, 65.75], chipB: [66.85, 67.15], ring12: [66.90, 67.20], erase12: [67.30, 67.50, 67.70], ringOff: 67.95, chipC: [68.02, 68.32],
  // B13 (69.76-72.48): "Câu hỏi giống nhau không cần" 69.76-70.78 ; "đi tận kho để trả lời." 70.78-71.78
  closing1: [69.80, 70.08], closing2: [70.85, 71.13], closingOff: 72.46, seal13: [71.60, 71.80], cust13: [70.30, 70.55], bags13: [70.60, 70.90, 71.20],
  // B14 (72.78-75.50): "Nhưng rồi… giá gạo tăng sáng nay," 72.78-74.02 ; "bảng vẫn ghi giá cũ." 74.43-75.33
  nextPlaque: [72.95, 73.25], nextOff: 75.50, tease: [73.00, 73.30], boardIn14: [73.20, 73.50], strike14: [73.60, 73.90, 74.20], ring14: [74.55, 74.85],
  // wash to paper in the silence 75.50-76.10 ; then the outro beat 76.10-78.42 with the seal and both disclaimers
  sealEnd: [76.10, 76.30], disclaim: [76.10, 76.45], subOutroOff: 78.52,
};

// ---- sound events (foley + cues), exported through window.EV for mix.py ----
export function events() {
  const E = [], add = (t, type, o = {}) => { if (t != null && isFinite(t)) E.push({ t: +t.toFixed(3), type, ...o }); };
  // B1: silence for 0.1 s, then a zither note (mix.py); paper as the colours land; the plaque; four bubbles (woodblock ticks, not mõ); the market murmur
  add(0.05, 'baren', { d: .45, v: .7 }); add(0.35, 'block', { v: .4 });
  add(Q.hookPlaque[0], 'slip', { v: .8 }); add(Q.hookStamp[0], 'seal', { v: .9 });
  add(0.3, 'wind', { d: 2.2, v: .2 }); add(0.5, 'crowd', { d: 2.2, v: .3 });
  Q.bub1.forEach(t => add(t, 'tach', { v: .3 }));
  // B2: wind in the bamboo; the village cartouche; five desks, the bar and arrow, the board
  add(Q.slide12[0], 'scroll', { d: .26, v: .45 });
  add(3.0, 'wind', { d: 4.0, v: .25 }); add(Q.villagePlaque[0], 'slip', { v: .7 }); add(Q.villagePlaque[1] + .1, 'seal', { v: .6 });
  add(Q.kho2[0], 'block', { v: .5 }); add(Q.kho2[0] + .12, 'paper', { v: .4 }); add(Q.chu2[0], 'paper', { v: .3 }); add(Q.bc2[0], 'tach', { v: .35 });
  Q.desk2.forEach(t => add(t, 'block', { v: .45 })); add(Q.bar2[0], 'pen', { d: .5, v: .25 }); add(Q.arr2[0], 'tach', { v: .5 }); add(Q.tal2[0], 'pen', { d: .3, v: .3 });
  // B3: quiet market; grains fall into the measure
  add(Q.slide23[0], 'scroll', { d: .26, v: .45 });
  add(Q.quietPlaque[0], 'slip', { v: .7 }); add(Q.cust1[0], 'steps', { d: .5, v: .1 }); add(Q.bub3[0], 'tach', { v: .35 });
  Q.rice3.forEach(t => add(t, 'rice', { v: .45 })); add(Q.cust2[0], 'steps', { d: .4, v: .1 });
  // B4: a crowd builds up; tally strokes (chalk) on the post
  add(Q.slide34[0], 'scroll', { d: .26, v: .45 });
  add(Q.busyPlaque[0], 'slip', { v: .7 }); add(12.9, 'crowd', { d: 5.2, v: .5 });
  Q.queue4.forEach(t => { add(t, 'steps', { d: .2, v: .14 }); add(t + .05, 'tach', { v: .25 }); });
  Q.bub4.forEach(t => add(t, 'tach', { v: .3 })); Q.cot4.forEach(t => add(t, 'pen', { d: .25, v: .22 }));
  // B5: the two halves
  add(Q.slide45[0], 'scroll', { d: .26, v: .45 });
  add(Q.waitPlaque[0], 'slip', { v: .7 }); add(Q.panels5[0], 'dull', { v: .45 }); add(Q.baHai5[0], 'block', { v: .35 }); add(Q.dc5[0], 'tach', { v: .4 });
  Q.run5.slice(0, 3).forEach(t => add(t, 'steps', { d: .2, v: .12 })); Q.guests5.forEach(t => add(t, 'tach', { v: .3 })); Q.hg5.forEach(t => add(t, 'tach', { v: .22 }));
  Q.bags5.forEach(t => add(t, 'block', { v: .4 })); add(Q.chu5[0], 'paper', { v: .3 }); Q.bub5.forEach(t => add(t, 'tach', { v: .3 }));
  // B6: the board, five little scenes
  add(Q.slide56[0], 'scroll', { d: .26, v: .45 });
  add(Q.boardPlaque[0], 'slip', { v: .7 }); add(24.9, 'wind', { d: 3.0, v: .18 }); add(Q.kho6[0], 'block', { v: .4 }); add(Q.chu6[0], 'paper', { v: .3 });
  Q.gate6.forEach(t => add(t, 'block', { v: .5 })); add(Q.row1[0], 'pen', { d: .8, v: .35 });
  add(Q.custA[0], 'steps', { d: .4, v: .1 }); add(Q.custB[0], 'steps', { d: .4, v: .1 }); add(Q.qm6[0], 'tach', { v: .35 }); add(Q.toKho[0], 'steps', { d: .4, v: .1 });
  add(Q.bub6[0], 'tach', { v: .3 }); add(Q.backB[0], 'steps', { d: .4, v: .1 }); add(Q.row2[0], 'pen', { d: .6, v: .35 }); add(Q.costIn[0], 'slip', { v: .5 }); add(Q.qm6b[0], 'tach', { v: .3 });
  // B6 -> B7: the one mõ, then the paper is turned
  add(Q.flipA[0], 'flip', { d: .75, v: .8 }); add(Q.mo1, 'mo', { v: 1 });
  // B7
  add(Q.cachePlaque[0], 'slip', { v: .8 }); add(Q.cachePlaque[1] + .1, 'seal', { v: .9 });
  add(Q.appBox[0], 'tach', { v: .45 }); add(Q.cacheBox[0], 'tach', { v: .45 }); add(Q.dbBox[0], 'tach', { v: .45 });
  add(Q.laneMid[0], 'pen', { d: .3, v: .3 }); add(Q.laneLoop[0], 'pen', { d: .4, v: .3 }); add(Q.red7[0], 'dull', { v: .7 });
  // B8
  add(Q.copy8[0], 'pen', { d: .3, v: .3 }); add(Q.copyArr8[0], 'tach', { v: .4 }); add(Q.midRed8[0], 'dull', { v: .6 });
  Q.pulse8.forEach(t => add(t, 'tach', { v: .3 })); add(Q.latency8[0], 'slip', { v: .45 }); add(Q.latArrow8[0], 'tach', { v: .35 });
  Q.thin8.forEach(t => add(t, 'drip', { v: .25 })); add(Q.load8[0], 'slip', { v: .45 }); add(Q.loadArrow8[0], 'tach', { v: .35 });
  // B9
  add(Q.rows9[0], 'tach', { v: .3 }); add(Q.ask9a[0], 'tach', { v: .4 }); add(Q.reply9[0], 'dull', { v: .6 }); add(Q.hit9[0], 'slip', { v: .5 }); add(Q.hit9[0] + .05, 'tach', { v: .4 });
  add(Q.ask9b[0], 'tach', { v: .4 }); add(Q.qm9[0], 'tach', { v: .35 }); add(Q.miss9[0], 'slip', { v: .5 });
  add(Q.loopDown9[0], 'paper', { v: .35 }); add(Q.loopUp9[0], 'paper', { v: .35 }); add(Q.dbChip9[0], 'slip', { v: .45 });
  add(Q.write9[0], 'dull', { v: .65 }); add(Q.wchip9[0], 'slip', { v: .45 }); add(Q.nep9[0], 'block', { v: .4 });
  // B10
  add(Q.out9[0], 'wash', { d: .3, v: .4 });
  add(Q.can10[0], 'paper', { v: .35 }); Q.tilt10.forEach(t => add(t, 'tach', { v: .4 })); add(Q.pen10[0], 'dull', { v: .6 }); add(Q.rhPlaque[0], 'slip', { v: .7 });
  add(Q.bd10[0], 'tach', { v: .35 }); Q.miss10.forEach(t => add(t, 'tach', { v: .18 })); Q.pulse10.forEach(t => add(t, 'tach', { v: .22 }));
  // B11
  add(Q.out10[0], 'wash', { d: .28, v: .35 });
  add(Q.copyPlaque[0], 'slip', { v: .7 }); add(Q.boxes11[0], 'tach', { v: .4 }); add(Q.dash11[0], 'pen', { d: .3, v: .3 });
  add(Q.strike11[0], 'pen', { d: .3, v: .35 }); Q.write11.forEach(t => add(t, 'tach', { v: .4 })); add(Q.neq11[0], 'dull', { v: .7 });
  // B12
  add(Q.out11[0], 'wash', { d: .28, v: .35 });
  add(Q.diffPlaque[0], 'slip', { v: .7 }); add(Q.chipA[0], 'slip', { v: .45 }); Q.slot12.forEach(t => add(t, 'tach', { v: .3 })); add(Q.db12[0], 'paper', { v: .35 });
  add(Q.chipB[0], 'slip', { v: .45 }); add(Q.ring12[0], 'dull', { v: .65 }); Q.erase12.forEach(t => add(t, 'pen', { d: .2, v: .3 })); add(Q.chipC[0], 'slip', { v: .45 });
  // B13: the sheet is turned back, the cartouche, the seal
  add(Q.flipB[0], 'flip', { d: .75, v: .8 });
  add(Q.closing1[0], 'slip', { v: .6 }); add(Q.closing2[0], 'slip', { v: .5 }); add(Q.cust13[0], 'steps', { d: .3, v: .1 });
  Q.bags13.forEach(t => add(t, 'block', { v: .35 })); add(Q.seal13[0], 'seal', { v: 1.1 });
  // B14: slide to the teaser, the numbers on the slate
  add(Q.slide1314[0], 'scroll', { d: .26, v: .5 }); add(Q.nextPlaque[0], 'slip', { v: .7 }); add(Q.tease[0], 'paper', { v: .5 }); add(Q.boardIn14[0], 'block', { v: .4 });
  Q.strike14.forEach(t => add(t, 'pen', { d: .25, v: .32 })); add(Q.ring14[0], 'dull', { v: .7 });
  // outro: the blank sheet, the seal and the two lines
  add(Q.rinse[0], 'wash', { d: .6, v: .6 }); add(Q.sealEnd[0], 'seal', { v: 1.25 }); add(Q.disclaim[0], 'slip', { v: .6 });
  return E;
}
