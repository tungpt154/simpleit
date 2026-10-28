// ds14 "Cuốn sổ dày quá" — timeline (single source of truth for picture, subtitles, SRT and sound events).
//
// HOW THE TIMES WERE FIXED (same method as ds05-ds13):
//  1. Beat starts/durations: assets/audio/vo.vi/vo.json (symlinked as ./vo.json), TTS of script v2.3 (VieNeu-TTS v3 Turbo, Thanh Bình).
//     The VO is placed at 0.00 s and never cut or stretched. Beat 15 is the fixed series outro ("Follow kênh và ấn thích để không bỏ lỡ video mới!"),
//     kind "outro", 79.06-81.38 s. The picture ends at 2010 frames = 83.750 s (tail 2.37 s after the outro).
//  2. Inside a beat the storyboard only had syllable-proportional estimates. They were replaced by measurements on the real audio:
//     `ffmpeg silencedetect=noise=-38dB:d=0.12` on each beat_XX.wav gives every real pause (commas, colons, dashes, full stops). Words between two pauses are
//     spread by syllable count. Values below are absolute seconds on the final timeline: measurements of this one TTS take; regenerate the VO -> redo them.
//     Pauses measured (absolute s): B1 0.57-0.88 1.46-1.92 | B2 3.64-3.91 5.13-5.48 6.69-7.17 9.04-9.38 | B3 11.22-11.47 12.52-12.74 | B4 13.83-14.08 14.70-14.99 |
//     B5 17.52-17.84 18.95-19.44 20.36-20.67 | B6 23.54-23.77 24.54-24.86 25.45-25.65 27.95-28.26 30.07-30.77 32.65-33.01 | B7 35.48-35.88 36.58-36.87 37.58-37.99 40.76-41.07 |
//     B8 43.33-43.75 44.38-44.56 | B9 48.93-49.24 49.99-50.47 | B10 53.50-54.25 55.34-55.66 | B11 60.78-61.20 62.51-63.17 | B12 66.14-66.41 67.40-67.84 68.88-69.13 |
//     B13 73.29-73.89 | B14 76.33-76.69.
//  3. Nothing here was checked by ear; a human listen is still required (QA). "sharding", "shard", "partition key", "cross-shard query", "Follow" are English words
//     in a Vietnamese voice: not judged here.

export const FPS = 24;
export const DUR = 2010 / 24;       // 83.750 s = 2010 frames; VO ends 81.38, the tail after the outro is 2.37 s
export const VO_END = 81.38;
export const q8 = t => Math.floor(t * 8 + 1e-6) / 8;
export const q12 = t => Math.floor(t * 12 + 1e-6) / 12;

const VO = await (await fetch('vo.json')).json();
export const BEAT = {};            // BEAT[n] = {t0, t1, text}
for (const b of VO.beats) BEAT[b.beat] = { t0: b.start, t1: +(b.start + b.duration).toFixed(3), text: b.text };

// Subtitles: text copied from vo.json (chunks cut at punctuation or in a real pause), boundaries sit in the measured pauses. [t0, t1]
const sub = (id, beat, a, b, text) => ({ id, beat, t0: a, t1: b, text });
export const SUBS = [
  sub('sub_b1', 1, 0.00, 2.70, 'Năm nghìn người. Một cuốn sổ. Một người ghi.'),
  sub('sub_b2a', 2, 2.94, 5.28, 'Làng Đình Sinh, năm ấy đã có năm nghìn người.'),
  sub('sub_b2b', 2, 5.36, 7.06, 'Các bản chép đỡ được việc tra,'),
  sub('sub_b2c', 2, 7.10, 10.12, 'nhưng mọi việc ghi vẫn dồn về một sổ chính, một người giữ.'),
  sub('sub_b3a', 3, 10.36, 11.40, 'Lúc một nghìn người:'),
  sub('sub_b3b', 3, 11.44, 13.56, 'dăm chục việc mỗi ngày, xong trước trưa.'),
  sub('sub_b4', 4, 13.78, 16.58, 'Lúc ba nghìn người: việc ghi, việc tra nối nhau tới tối.'),
  sub('sub_b5a', 5, 16.80, 19.20, 'Lúc năm nghìn người: ghi một dòng phải chờ nửa buổi.'),
  sub('sub_b5b', 5, 19.28, 20.52, 'Không phải vì sổ dày —'),
  sub('sub_b5c', 5, 20.58, 22.48, 'mà vì một người phải ghi việc của cả làng.'),
  sub('sub_b6a', 6, 22.70, 25.52, 'Ông Lành tách sổ: mỗi xóm một cuốn, một người giữ.'),
  sub('sub_b6b', 6, 25.58, 28.06, 'Xóm Đông, xóm Đoài, xóm Chợ, xóm Bến, xóm Thượng.'),
  sub('sub_b6c', 6, 28.16, 30.22, 'Biết hộ ấy ở xóm nào là biết tìm sổ nào.'),
  sub('sub_b6d', 6, 30.68, 32.84, 'Cái giá: hỏi "cả làng còn nợ bao nhiêu?"'),
  sub('sub_b6e', 6, 32.92, 34.70, 'thì phải chạy hỏi đủ năm xóm.'),
  sub('sub_b7a', 7, 34.92, 37.80, 'Trong hệ thống, đó là sharding — chia mảnh dữ liệu:'),
  sub('sub_b7b', 7, 37.90, 39.96, 'khi dữ liệu và việc đã quá sức một máy,'),
  sub('sub_b7c', 7, 40.04, 42.36, 'chia ra nhiều phần, mỗi phần một máy giữ.'),
  sub('sub_b8a', 8, 42.58, 44.46, 'Mỗi phần là một shard: cùng kiểu sổ,'),
  sub('sub_b8b', 8, 44.50, 45.98, 'nhưng giữ những dòng khác nhau.'),
  sub('sub_b9a', 9, 46.16, 47.84, 'Thứ quyết định dòng nào vào shard nào'),
  sub('sub_b9b', 9, 47.88, 49.12, 'gọi là partition key —'),
  sub('sub_b9c', 9, 49.18, 51.98, 'ở làng, đó là tên xóm. Biết khoá là biết hỏi máy nào.'),
  sub('sub_b10a', 10, 52.22, 53.98, 'Mỗi shard chỉ gánh một phần việc.'),
  sub('sub_b10b', 10, 54.12, 56.04, 'Cần thêm sức thì thêm shard, thêm máy —'),
  sub('sub_b10c', 10, 56.10, 57.98, 'miễn là khoá còn chia nhỏ được.'),
  sub('sub_b11a', 11, 58.20, 60.98, 'Cái giá: câu hỏi cho cả làng là cross-shard query —'),
  sub('sub_b11b', 11, 61.08, 62.74, 'phải hỏi mọi shard rồi gộp lại.'),
  sub('sub_b11c', 11, 63.06, 65.08, 'Và nhanh nhất cũng chỉ bằng shard chậm nhất.'),
  sub('sub_b12a', 12, 65.30, 67.54, 'Khác với làng ở chỗ: shard không phải bản sao.'),
  sub('sub_b12b', 12, 67.64, 69.04, 'Mỗi shard giữ phần riêng —'),
  sub('sub_b12c', 12, 69.08, 71.22, 'nên mỗi shard vẫn cần bản sao của chính nó.'),
  // beat 13 is shown as the vermilion cartouche (closing_line) instead of a subtitle slip: 71.50-75.50
  sub('sub_b14', 14, 75.82, 78.54, 'Nhưng rồi… xóm Chợ đông gấp mười các xóm khác.'),
  sub('sub_outro', 15, 79.06, 81.48, 'Follow kênh và ấn thích để không bỏ lỡ video mới!'),
];

// On-screen text variables (VI). Copied from the storyboard "Bảng biến chữ" (= script column "On-screen").
export const TXT = {
  hook_head: '5.000 người · 1 cuốn sổ · 1 người ghi',
  village_head: 'Làng Đình Sinh · 5.000 người',
  chip_replica: 'bản chép: tra',
  chip_main: '1 sổ chính: mọi việc ghi',
  m1_head: '1.000 người — xong trước trưa',
  m3_head: '3.000 người — làm tới tối',
  m5_head: '5.000 người — chờ nửa buổi',
  m5_note: 'không phải vì sổ dày — vì một người phải ghi việc của cả làng',
  split_head: '5 xóm → 5 cuốn sổ, 5 người giữ',
  xom_1: 'Đông', xom_2: 'Đoài', xom_3: 'Chợ', xom_4: 'Bến', xom_5: 'Thượng',
  route_chip: 'biết xóm → biết sổ',
  cost_chip: 'Giá: hỏi cả làng = hỏi cả 5',
  sharding_head: 'SHARDING · chia mảnh dữ liệu',
  partitioning_note: '(còn gọi: partitioning)',
  db_label: 'Database',
  shard_head: 'SHARD · cùng cấu trúc, khác dữ liệu',
  pk_head: 'PARTITION KEY · tên xóm',
  pk_in: 'Xóm Bến',
  pk_route: 'khoá → đúng shard',
  part_head: 'MỖI SHARD · gánh một phần việc',
  scale_chip: 'thêm shard = scale out',
  key_note: '(khoá phải đủ nhiều giá trị để chia)',
  xq_head: 'CROSS-SHARD QUERY · phải chờ shard chậm nhất',
  diff_head: 'KHÁC VỚI LÀNG · shard ≠ bản sao (replica)',
  diff_chip: 'mỗi shard cần bản sao riêng',
  closing_line: 'Không ai đọc nhanh được một cuốn sổ quá dày. Nhưng năm người đọc được năm cuốn mỏng.',
  next_ep: 'Tập sau: Xóm Chợ quá đông',
  outro_line: 'Follow kênh và ấn thích để không bỏ lỡ video mới!',
  disclaimer_fiction: 'Làng Đình Sinh là làng hư cấu.',
  disclaimer_tts: 'Giọng đọc được tạo bằng TTS.',
};
// the closing cartouche is one variable printed in four lines (cut after "được", after "dày.", after "được")
TXT.closing = ['Không ai đọc nhanh được', 'một cuốn sổ quá dày.', 'Nhưng năm người đọc được', 'năm cuốn mỏng.'];

// Cue times (absolute seconds on the final timeline). Comment: what it is pinned to (pause from silencedetect / syllable spread inside the pause-bounded phrase).
export const Q = {
  // sheet changes, all inside the 0.30 s gaps between beats (H -> S2 slide, S2 -> N3 wash, N3 -> N4 -> N5 slides, N5 -> S1 wash, S1 -> S2p wash inside B6)
  slide12: [2.66, 2.92], wash23: [10.06, 10.36], slide34: [13.50, 13.76], slide45: [16.52, 16.78], wash56: [22.28, 22.68], wash66: [25.28, 25.62],
  flipA: [34.56, 35.06], flipAmid: 34.74, mo1: 34.74,            // collapse 34.56-34.74, the one mõ at 34.74 (frame 834), open 34.76-35.06
  flipB: [71.08, 71.58], flipBmid: 71.27,                         // collapse 71.08-71.26, open 71.28-71.58
  slide1314: [75.52, 75.82], rinse: [78.52, 79.00],
  // B1 (0-2.64): "Năm nghìn người." 0-0.57 ; "Một cuốn sổ." 0.88-1.46 ; "Một người ghi." 1.92-2.52
  printY: [0.0, 0.35], printR: [0.2, 0.55], printG: [0.35, 0.7],
  hookPlaque: [0.12, 0.42], hookStamp: [0.42, 0.65], hookOff: 2.80, qH: [0.40, 0.70, 1.00, 1.30, 1.70],
  // B2 (2.94-10.06): "Làng Đình Sinh, năm ấy đã có năm nghìn người." 2.94-5.13 ; "Các bản chép đỡ được việc tra," 5.48-6.69 ; "nhưng mọi việc ghi vẫn dồn về một sổ chính," 7.17-9.04 ; "một người giữ." 9.38-9.88
  villagePlaque: [3.00, 3.30], villageOff: 10.12,
  cp2: [5.50, 5.78, 6.06], eye2: [5.90, 6.18, 6.46], chipReplica: [6.50, 6.80],
  main2: [7.12, 7.42], pen2: [7.45, 7.70], lf2: [7.55, 7.90, 8.25, 8.60, 8.95], sag2: 9.05, chipMain: [9.15, 9.45], keep2: [9.30, 9.60],
  // B3 (10.36-13.48): "Lúc một nghìn người:" -11.22 ; "dăm chục việc mỗi ngày," 11.47-12.52 ; "xong trước trưa." 12.74-13.32
  m1Plaque: [10.45, 10.75], m1Off: 13.56, steam3: 10.75, pen3: [12.90, 13.10],
  // B4 (13.78-16.50): "Lúc ba nghìn người:" 14.08-14.70 ; "việc ghi, việc tra nối nhau tới tối." 14.99-16.32
  m3Plaque: [13.88, 14.18], m3Off: 16.58, pile4: [14.95, 15.45, 15.95], lamp4: [15.90, 16.10],
  // B5 (16.80-22.40): "Lúc năm nghìn người:" -17.52 ; "ghi một dòng phải chờ nửa buổi." 17.84-18.95 ; "Không phải vì sổ dày —" 19.44-20.36 ; "mà vì một người phải ghi việc của cả làng." 20.67-22.26
  m5Plaque: [16.90, 17.20], m5Off: 22.46, q5: [18.05, 18.55], sand5: [17.95, 18.40, 18.85], chipNote: [19.40, 19.70], look5: [21.20, 21.75],
  // B6 (22.70-34.62): "Ông Lành tách sổ:" -23.54 ; "mỗi xóm một cuốn," 23.77-24.54 ; "một người giữ." 24.86-25.45 ; "Xóm Đông, xóm Đoài, xóm Chợ, xóm Bến, xóm Thượng." 25.65-27.95 ;
  //   "Biết hộ ấy ở xóm nào là biết tìm sổ nào." 28.26-30.07 ; "Cái giá:" 30.77- ; "hỏi "cả làng còn nợ bao nhiêu?"" -32.65 ; "thì phải chạy hỏi đủ năm xóm." 33.01-34.26
  splitPlaque: [22.80, 23.10], splitOff: 34.62, raise6: 23.30, cuts6: [23.80, 23.98, 24.16, 24.34], fall6: [24.55, 24.63, 24.71, 24.79, 24.87],
  house6: [25.64, 25.74, 25.84, 25.94, 26.04], xom6: [25.85, 26.30, 26.76, 27.22, 27.68],
  hoU: [28.30, 28.60], arr6: [28.95, 29.30], routeChip: [29.30, 29.60], hoOff: 30.50, road6: [30.85, 31.15], costChip: [31.15, 31.45], camIn: 32.95, camRun: [33.05, 34.15], camBack: [34.15, 34.52],
  // B7 (34.92-42.28): "Trong hệ thống," -35.48 ; "đó là sharding" 35.88-36.58 ; "— chia mảnh dữ liệu:" 36.87-37.58 ; "khi dữ liệu và việc đã quá sức một máy," 37.99-39.97 ; "chia ra nhiều phần," -40.76 ; "mỗi phần một máy giữ." 41.07-42.10
  shPlaque: [35.15, 35.45], shOff: 42.45, partNote: [36.40, 36.70], db7: [36.90, 37.20], dbLabel: [37.20, 37.50], ar7: [38.15, 38.45, 38.75, 39.05], ring7: [39.25, 39.65],
  split7: [40.05, 40.35, 40.65], bk7: [41.12, 41.32, 41.52, 41.72, 41.92], br7: [41.55, 41.95], out7: [42.30, 42.56], ghostOff: [34.9, 38.0],
  // B8 (42.58-45.86): "Mỗi phần là một shard:" -43.33 ; "cùng kiểu sổ," 43.75-44.38 ; "nhưng giữ những dòng khác nhau." 44.56-45.70
  sdPlaque: [42.70, 43.00], sdOff: 46.10, brOut8: [43.30, 43.55], hb8: [43.65, 44.05], hbOut: [44.50, 44.70], ln8: [44.75, 44.98, 45.20, 45.42, 45.62],
  // B9 (46.16-51.92): "...gọi là partition key —" -48.93 ; "ở làng, đó là tên xóm." 49.24-49.99 ; "Biết khoá là biết hỏi máy nào." 50.47-51.74
  pkPlaque: [46.30, 46.60], pkOff: 52.16, names9: [46.80, 47.05, 47.30, 47.55, 47.80], pkIn: [48.30, 48.60], arr9: [49.40, 49.85], lit9: [49.95, 50.25], pkRoute: [50.75, 51.05], out9: [51.92, 52.20],
  // B10 (52.22-57.90): "Mỗi shard chỉ gánh một phần việc." -53.50 ; "Cần thêm sức thì thêm shard," 54.25-55.34 ; "thêm máy" 55.66-56.02 ; "miễn là khoá còn chia nhỏ được." -57.48
  partPlaque: [52.35, 52.65], partOff: 58.14, ar10: [52.80, 53.00, 53.20, 53.40, 53.60], six10: [54.85, 55.15, 55.40], ar6_10: [55.45, 55.70], ring6: [55.60, 55.95],
  scaleChip: [55.70, 56.00], keyNote: [56.15, 56.45], keyBox: [56.55, 56.85], out10: [57.90, 58.20],
  // B11 (58.20-65.00): "Cái giá: câu hỏi cho cả làng là cross-shard query —" -60.78 ; "phải hỏi mọi shard rồi gộp lại." 61.20-62.51 ; "Và nhanh nhất cũng chỉ bằng shard chậm nhất." 63.17-64.81
  xqPlaque: [58.30, 58.60], xqOff: 65.14, bx11: [58.45, 58.55, 58.65, 58.75, 58.85], leaf11: [59.15, 59.40], go11: [60.00, 60.14, 60.28, 60.42, 60.56], back11: [61.50, 61.80, 62.10, 62.40],
  hg11: [63.60, 63.85], sand11: [63.90, 64.30, 64.65], late11: [64.30, 64.72], out11: [65.00, 65.30],
  // B12 (65.30-71.14): "Khác với làng ở chỗ:" -66.14 ; "shard không phải bản sao." 66.41-67.40 ; "Mỗi shard giữ phần riêng —" 67.84-68.88 ; "nên mỗi shard vẫn cần bản sao của chính nó." 69.13-70.95
  dfPlaque: [65.45, 65.75], dfOff: 71.18, bx12: [65.55, 65.65, 65.75, 65.85, 65.95], neq12: [66.55, 66.90], neqOut: [68.00, 68.30], gh12: [69.40, 69.65, 69.90, 70.15, 70.40], dfChip: [69.70, 70.00], ring12: [70.45, 70.85],
  // B13 (71.44-75.52): "Không ai đọc nhanh được" 71.44-72.37 ; "một cuốn sổ quá dày." -73.29 ; "Nhưng năm người đọc được" 73.89-74.79 ; "năm cuốn mỏng." -75.34
  closing: [[71.50, 71.80], [72.40, 72.70], [73.85, 74.15], [74.75, 75.05]], closingOff: 75.50, seal13: [75.08, 75.28], q13: [72.00, 72.90, 73.80],
  // B14 (75.82-78.46): "Nhưng rồi…" -76.33 ; "xóm Chợ đông gấp mười các xóm khác." 76.69-78.25
  nextPlaque: [75.90, 76.20], nextOff: 78.52, tease: [76.10, 76.40], fan0: 76.45, q14: [77.00, 77.15, 77.30, 77.45, 77.60, 77.75, 77.90, 78.05],
  // wash to paper in the silence 78.46-79.06 ; then the outro beat 79.06-81.38 with the seal and both disclaimers
  sealEnd: [79.06, 79.26], disclaim: [79.06, 79.41], subOutroOff: 81.48,
};

// ---- sound events (foley + cues), exported through window.EV for mix.py ----
export function events() {
  const E = [], add = (t, type, o = {}) => { if (t != null && isFinite(t)) E.push({ t: +t.toFixed(3), type, ...o }); };
  const slip = (t, v = .6) => add(t, 'slip', { v });
  // B1: silence for 0.1 s, then a zither note (mix.py); paper as the colours land; the plaque; the queue grows (woodblock ticks, not mõ)
  add(0.05, 'baren', { d: .45, v: .7 }); add(0.35, 'block', { v: .4 });
  slip(Q.hookPlaque[0], .8); add(Q.hookStamp[0], 'seal', { v: .9 });
  add(0.3, 'wind', { d: 3.0, v: .25 }); add(0.5, 'crowd', { d: 2.4, v: .3 });
  Q.qH.forEach(t => add(t, 'tach', { v: .22 }));
  // B2: copies, eyes, the main book, the five pages
  add(Q.slide12[0], 'scroll', { d: .26, v: .45 });
  add(3.3, 'wind', { d: 4.0, v: .3 }); slip(Q.villagePlaque[0], .7); add(Q.villagePlaque[1] + .1, 'seal', { v: .6 });
  Q.cp2.forEach(t => add(t, 'paper', { v: .35 })); Q.eye2.forEach(t => add(t, 'tach', { v: .3 })); slip(Q.chipReplica[0], .45);
  add(Q.main2[0], 'block', { v: .5 }); add(Q.pen2[0], 'pen', { d: .5, v: .35 });
  Q.lf2.forEach(t => { add(t, 'paper', { v: .3 }); add(t + .1, 'tach', { v: .4 }); });
  add(Q.sag2, 'thud', { v: .5 }); slip(Q.chipMain[0], .45); add(Q.keep2[0], 'paper', { v: .3 });
  // B3: the recollection, tea, the pen rolls
  add(Q.wash23[0], 'wash', { d: .3, v: .4 });
  slip(Q.m1Plaque[0], .7); add(Q.m1Plaque[1], 'dull', { v: .4 }); add(10.8, 'wind', { d: 2.4, v: .2 }); add(Q.pen3[0], 'pen', { d: .3, v: .3 }); add(Q.pen3[1], 'block', { v: .3 });
  // B4: the pile grows in three even steps, the lamp is lit
  add(Q.slide34[0], 'scroll', { d: .26, v: .45 });
  slip(Q.m3Plaque[0], .7); Q.pile4.forEach(t => { add(t, 'paper', { v: .4 }); add(t + .06, 'thud', { v: .3 }); }); add(Q.lamp4[0], 'tach', { v: .4 }); add(Q.lamp4[0] + .1, 'pulse', { v: .3 });
  // B5: the queue winds round the fence, the sand runs, the keeper looks round
  add(Q.slide45[0], 'scroll', { d: .26, v: .45 });
  slip(Q.m5Plaque[0], .7); add(17.2, 'crowd', { d: 4.6, v: .4 }); Q.q5.forEach(t => add(t, 'steps', { d: .2, v: .14 }));
  Q.sand5.forEach(t => add(t, 'tach', { v: .3 })); slip(Q.chipNote[0], .5); Q.look5.forEach(t => add(t, 'paper', { v: .3 }));
  // B6: Ông Lành splits the book
  add(Q.wash56[0], 'wash', { d: .4, v: .4 });
  slip(Q.splitPlaque[0], .7); add(Q.raise6, 'paper', { v: .3 });
  Q.cuts6.forEach(t => add(t, 'pen', { d: .2, v: .3 })); add(Q.fall6[0] - .05, 'rip', { d: .4, v: .5 }); Q.fall6.forEach(t => add(t + .12, 'tach', { v: .35 }));
  add(Q.wash66[0], 'wash', { d: .3, v: .35 });
  Q.house6.forEach(t => add(t, 'block', { v: .3 })); Q.xom6.forEach(t => slip(t, .4));
  add(Q.hoU[0], 'block', { v: .35 }); add(Q.arr6[0], 'dull', { v: .55 }); slip(Q.routeChip[0], .45);
  add(Q.road6[0], 'pen', { d: .3, v: .25 }); slip(Q.costChip[0], .5);
  add(Q.camIn, 'paper', { v: .3 }); add(Q.camRun[0], 'steps', { d: 1.1, v: .26 }); add(Q.camBack[0], 'steps', { d: .4, v: .22 });
  // B6 -> B7: the one mõ, then the paper is turned
  add(Q.flipA[0], 'flip', { d: .75, v: .8 }); add(Q.mo1, 'mo', { v: 1 });
  // B7
  slip(Q.shPlaque[0], .8); add(Q.shPlaque[1] + .1, 'seal', { v: .9 }); slip(Q.partNote[0], .4);
  add(Q.db7[0], 'block', { v: .5 }); Q.ar7.forEach(t => add(t, 'tach', { v: .35 })); add(Q.ring7[0], 'dull', { v: .65 });
  Q.split7.forEach(t => add(t, 'tach', { v: .5 })); Q.bk7.forEach(t => add(t, 'paper', { v: .3 })); add(Q.br7[0], 'dull', { v: .55 });
  // B8
  add(Q.out7[0], 'wash', { d: .3, v: .4 });
  slip(Q.sdPlaque[0], .7); add(Q.hb8[0], 'dull', { v: .5 }); Q.ln8.forEach(t => add(t, 'tach', { v: .3 }));
  // B9
  slip(Q.pkPlaque[0], .7); Q.names9.forEach(t => add(t, 'tach', { v: .3 })); slip(Q.pkIn[0], .45); add(Q.arr9[0], 'dull', { v: .65 }); add(Q.lit9[0], 'tach', { v: .4 }); slip(Q.pkRoute[0], .45);
  // B10
  add(Q.out9[0], 'wash', { d: .3, v: .4 });
  slip(Q.partPlaque[0], .7); Q.ar10.forEach(t => add(t, 'tach', { v: .3 })); add(Q.six10[0], 'tach', { v: .3 }); add(Q.six10[1], 'block', { v: .5 }); add(Q.ar6_10[0], 'tach', { v: .35 });
  add(Q.ring6[0], 'dull', { v: .6 }); slip(Q.scaleChip[0], .45); slip(Q.keyNote[0], .45); add(Q.keyBox[0], 'tach', { v: .3 });
  // B11
  add(Q.out10[0], 'wash', { d: .3, v: .4 });
  slip(Q.xqPlaque[0], .7); Q.bx11.forEach(t => add(t, 'tach', { v: .22 })); add(Q.leaf11[0], 'paper', { v: .4 });
  Q.go11.forEach(t => add(t, 'tach', { v: .3 })); Q.back11.forEach(t => add(t, 'tach', { v: .35 }));
  add(Q.hg11[0], 'paper', { v: .3 }); Q.sand11.forEach(t => add(t, 'tach', { v: .22 })); add(Q.late11[0] + .25, 'dull', { v: .7 });
  // B12
  add(Q.out11[0], 'wash', { d: .3, v: .4 });
  slip(Q.dfPlaque[0], .7); Q.bx12.forEach(t => add(t, 'tach', { v: .22 })); add(Q.neq12[0], 'dull', { v: .55 });
  Q.gh12.forEach(t => add(t, 'paper', { v: .3 })); slip(Q.dfChip[0], .45); add(Q.ring12[0], 'dull', { v: .6 });
  // B13: the sheet is turned back, the cartouche, the queues shorten, the seal
  add(Q.flipB[0], 'flip', { d: .75, v: .8 });
  Q.closing.forEach(([a], i) => slip(a, .6 - .05 * i)); Q.q13.forEach(t => add(t, 'steps', { d: .22, v: .14 })); add(Q.seal13[0], 'seal', { v: 1.1 });
  // B14: slide to the teaser, fans, the crowd closes in
  add(Q.slide1314[0], 'scroll', { d: .26, v: .5 }); slip(Q.nextPlaque[0], .7); add(Q.tease[0], 'paper', { v: .5 });
  add(Q.fan0, 'fan', { d: 1.9, v: .55 }); add(76.9, 'crowd', { d: 1.7, v: .45 }); Q.q14.forEach(t => add(t, 'steps', { d: .2, v: .12 }));
  // outro: the blank sheet, the seal and the two lines
  add(Q.rinse[0], 'wash', { d: .5, v: .6 }); add(Q.sealEnd[0], 'seal', { v: 1.25 }); slip(Q.disclaim[0], .6);
  return E;
}
