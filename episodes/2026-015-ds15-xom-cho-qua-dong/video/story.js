// ds15 "Xóm Chợ quá đông" — timeline (single source of truth for picture, subtitles, SRT and sound events).
//
// HOW THE TIMES WERE FIXED (same method as ds05-ds13):
//  1. Beat starts/durations: assets/audio/vo.vi/vo.json (symlinked as ./vo.json), TTS of script v2.2 (VieNeu-TTS v3 Turbo, Thanh Bình).
//     The VO is placed at 0.00 s and never cut or stretched. Beat 15 is the fixed series outro ("Follow kênh và ấn thích để không bỏ lỡ video mới!"),
//     kind "outro", 80.18-82.50 s. The picture ends at 2040 frames = 85.000 s (tail 2.50 s after the outro).
//  2. Inside a beat the storyboard only had syllable-proportional estimates. They were replaced by measurements on the real audio:
//     `ffmpeg silencedetect=noise=-38dB:d=0.12` on each beat_XX.wav gives every real pause (commas, colons, dashes, full stops); faster-whisper word times
//     (tools/align.py -> words.json) confirm the order of words inside a phrase. Words between two pauses are spread by syllable count.
//     Values below are absolute seconds on the final timeline: measurements of this one TTS take; regenerate the VO -> redo them.
//  3. Nothing here was checked by ear; a human listen is still required (QA). "hot partition", "data skew" ("data skiu" in the TTS text), "range partitioning",
//     "hash partitioning", "shard", "Follow" are English words in a Vietnamese voice: not judged here.

export const FPS = 24;
export const DUR = 2040 / 24;       // 85.000 s = 2040 frames; VO ends 82.50, the tail after the outro is 2.50 s
export const VO_END = 82.50;
export const q8 = t => Math.floor(t * 8 + 1e-6) / 8;
export const q12 = t => Math.floor(t * 12 + 1e-6) / 12;

const VO = await (await fetch('vo.json')).json();
export const BEAT = {};            // BEAT[n] = {t0, t1, text}
for (const b of VO.beats) BEAT[b.beat] = { t0: b.start, t1: +(b.start + b.duration).toFixed(3), text: b.text };

// Subtitles: text copied from vo.json (chunks cut at punctuation or in a real pause), boundaries sit in the measured pauses. [t0, t1]
const sub = (id, beat, a, b, text) => ({ id, beat, t0: a, t1: b, text });
export const SUBS = [
  sub('sub_b1a', 1, 0.00, 1.88, 'Năm cuốn sổ. Một người ngập việc.'),
  sub('sub_b1b', 1, 1.98, 3.06, 'Bốn người ngồi chơi.'),
  sub('sub_b2a', 2, 3.34, 5.30, 'Làng Đình Sinh, hơn năm nghìn người.'),
  sub('sub_b2b', 2, 5.38, 7.62, 'Sổ chia theo xóm, mỗi xóm một người giữ.'),
  sub('sub_b3', 3, 7.80, 10.46, 'Xóm Thượng: dăm người. Xóm Bến: vài chục.'),
  sub('sub_b4a', 4, 10.66, 13.54, 'Xóm Chợ: hàng trăm. Ai buôn bán cũng dọn về gần chợ —'),
  sub('sub_b4b', 4, 13.62, 15.34, 'xóm ấy đông gấp mười các xóm khác.'),
  sub('sub_b5', 5, 15.60, 17.54, 'Cả làng lại chờ — chờ đúng một người.'),
  sub('sub_b6a', 6, 17.74, 18.72, 'Ông Lành đổi cách chia:'),
  sub('sub_b6b', 6, 18.80, 21.42, 'lấy tên chủ hộ, tính theo một quy tắc cố định ra một số,'),
  sub('sub_b6c', 6, 21.52, 23.74, 'từ một đến năm. Số nào vào sổ ấy.'),
  sub('sub_b6d', 6, 23.86, 26.94, 'Cái giá: muốn tra "cả xóm Chợ" phải lật đủ năm cuốn.'),
  sub('sub_b7a', 7, 27.16, 28.92, 'Trong hệ thống, một shard bị dồn việc hơn hẳn'),
  sub('sub_b7b', 7, 29.00, 31.04, 'các shard khác gọi là hot partition —'),
  sub('sub_b7c', 7, 31.12, 31.94, 'mảnh nóng.'),
  sub('sub_b8a', 8, 32.10, 34.24, 'Gốc rễ là phân bố lệch — data skew —'),
  sub('sub_b8b', 8, 34.32, 35.78, 'vì shard key chia không đều:'),
  sub('sub_b8c', 8, 35.86, 38.26, 'xóm thì đông người, đông việc; xóm thì vắng.'),
  sub('sub_b9a', 9, 38.48, 40.30, 'Chia theo xóm là chia theo một danh sách giá trị:'),
  sub('sub_b9b', 9, 40.40, 41.82, 'xóm nào sổ nấy.'),
  sub('sub_b9c', 9, 41.92, 44.64, 'Còn range partitioning chia theo khoảng khoá liền nhau,'),
  sub('sub_b9d', 9, 44.74, 47.72, 'như tên vần A đến E một sổ: hỏi theo khoảng thì nhanh.'),
  sub('sub_b9e', 9, 48.50, 49.80, 'Cả hai đều dễ lệch.'),
  sub('sub_b10a', 10, 49.98, 51.66, 'Cách mới là hash partitioning:'),
  sub('sub_b10b', 10, 51.78, 53.22, 'tính một con số từ khoá,'),
  sub('sub_b10c', 10, 53.30, 55.38, 'rồi chia theo số đó. Tải rải đều hơn.'),
  sub('sub_b10d', 10, 55.50, 56.96, 'Nhưng hộ cùng xóm nằm rải rác —'),
  sub('sub_b10e', 10, 57.04, 58.74, 'hỏi cả xóm phải hỏi mọi shard.'),
  sub('sub_b11a', 11, 58.92, 60.58, 'Và hash không cứu được một khoá quá nóng:'),
  sub('sub_b11b', 11, 60.68, 62.34, 'cùng một khoá luôn ra cùng một số.'),
  sub('sub_b11c', 11, 62.58, 64.78, 'Hộ bà Hai buôn gạo, ngày ghi cả trăm dòng —'),
  sub('sub_b11d', 11, 64.86, 66.30, 'vẫn dồn vào đúng một cuốn.'),
  sub('sub_b12a', 12, 66.50, 69.24, 'Khác với làng ở chỗ: máy tính hash trong nháy mắt.'),
  sub('sub_b12b', 12, 69.52, 70.80, 'Nhưng nếu chỉ chia lấy dư,'),
  sub('sub_b12c', 12, 70.88, 72.98, 'thêm shard là phần lớn khoá đổi chỗ.'),
  // beat 13 is shown as the vermilion cartouche (closing_line) instead of a subtitle slip: 73.22-76.00
  sub('sub_b14a', 14, 76.30, 78.22, 'Nhưng rồi… cả chợ ngày nào cũng hỏi kho:'),
  sub('sub_b14b', 14, 78.36, 79.72, '"Giá gạo hôm nay bao nhiêu?"'),
  sub('sub_outro', 15, 80.18, 82.62, 'Follow kênh và ấn thích để không bỏ lỡ video mới!'),
];

// On-screen text variables (VI). Copied from the storyboard "Bảng biến chữ" (= script column "On-screen").
export const TXT = {
  hook_text: '5 cuốn sổ — 1 người ngập việc',
  village_head: 'Làng Đình Sinh · 5.000+ người',
  map_chip: '5 xóm → 5 sổ',
  xom_a: 'Thượng', xom_b: 'Bến', xom_c: 'Chợ', xom_d: 'Đông', xom_e: 'Đoài',
  x_a: 'Xóm Thượng: dăm người',
  x_b: 'Xóm Bến: vài chục',
  cho_head: 'Xóm Chợ: hàng trăm — đông gấp 10',
  wait_head: '4 sổ rảnh · 1 sổ nghẹt',
  rule_head: 'Ông Lành đổi cách chia',
  n_name: 'Tên chủ hộ',
  n_rule: 'quy tắc cố định',
  n_book: 'sổ số 1–5',
  cost_chip: 'Giá: tra "cả xóm Chợ" = lật cả 5 cuốn',
  hot_head: 'HOT PARTITION · mảnh nóng',
  skew_head: 'DATA SKEW · phân bố lệch',
  skew_note: 'data skew = dữ liệu hoặc lượt hỏi dồn về một chỗ',
  key_note: 'shard key (= partition key, tập 14) = tên xóm → lệch',
  list_label: 'theo danh sách giá trị (xóm → sổ)',
  range_label: 'range partitioning = theo khoảng (A–E, F–K…)',
  plus_range: '+ hỏi theo khoảng nhanh',
  minus_both: '− cả hai dễ lệch',
  hash_head: 'HASH PARTITIONING · hash(key) → shard',
  plus_hash: '+ tải đều hơn',
  minus_hash: '− hỏi theo nhóm/khoảng phải hỏi mọi shard',
  hot_key_head: 'MỘT KHOÁ QUÁ NÓNG · hộ bà Hai',
  hot_chip: '⚠ 1 khoá quá nóng → vẫn 1 shard',
  differs_head: 'KHÁC VỚI LÀNG',
  mod_note: 'hash(key) mod N → thêm shard, phần lớn khoá phải chuyển',
  pseudo_tag: 'pseudo-code',
  closing_line: 'Chia đều số cuốn sổ chưa đủ. Phải chia đều công việc.',
  next_ep: 'Tập sau: Ai cũng hỏi giá gạo',
  outro_line: 'Follow kênh và ấn thích để không bỏ lỡ video mới!',
  disclaimer_fiction: 'Làng Đình Sinh là làng hư cấu.',
  disclaimer_tts: 'Giọng đọc được tạo bằng TTS.',
};
// the closing cartouche is one variable printed in two lines (cut after "đủ.")
TXT.closing_1 = 'Chia đều số cuốn sổ chưa đủ.'; TXT.closing_2 = 'Phải chia đều công việc.';

// Cue times (absolute seconds on the final timeline). Comment: what it is pinned to (pause from silencedetect / syllable spread inside the pause-bounded phrase).
const T0 = (a, d = .3) => [a, a + d];
export const Q = {
  // sheet changes, all inside the 0.30 s gaps between beats (H -> S -> V -> C -> Q -> R6 are slides)
  slide12: [3.06, 3.32], slide23: [7.52, 7.78], slide34: [10.38, 10.64], slide45: [15.32, 15.58], slide56: [17.46, 17.72],
  flipA: [26.80, 27.30], flipAmid: 26.98, mo1: 26.98,            // collapse 26.80-26.98 (gap 26.86-27.16), the one mõ at 26.98 (frame 648), open 27.00-27.30
  flipB: [72.84, 73.34], flipBmid: 73.02,                         // collapse 72.84-73.02 (gap 72.90-73.20), open 73.04-73.34
  slide1314: [76.00, 76.30], rinse: [79.64, 80.12],
  // B1 (0-3.04): "Năm cuốn sổ." -0.55 ; "Một người ngập việc." 1.04-1.80 ; "Bốn người ngồi chơi." 2.15-2.91
  printY: [0.0, 0.35], printR: [0.2, 0.55], printG: [0.35, 0.7],
  hookPlaque: [0.15, 0.45], hookStamp: [0.45, 0.70], hookOff: 3.06, crowd1: [1.05, 1.25, 1.45, 1.65], sweat1: [1.30, 1.55, 1.80], fan1: 2.10,
  // B2 (3.34-7.50): "Làng Đình Sinh," -3.94 ; "hơn năm nghìn người." 4.21-4.98 ; "Sổ chia theo xóm," 5.41-6.31 ; "mỗi xóm một người giữ." 6.46-7.35
  villagePlaque: [3.40, 3.70], villageOff: 7.50, popIn: [4.20, 4.50], roofs2: [3.62, 3.80, 3.98, 4.16, 4.34], vill2: [4.30, 4.50, 4.70, 4.88],
  book2: [5.44, 5.72, 6.00, 6.28, 6.56], keep2: [6.48, 6.64, 6.80, 6.96, 7.12], mapChip: [7.04, 7.34],
  // B3 (7.80-10.36): "Xóm Thượng:" -8.37 ; "dăm người." 8.82-9.25 ; "Xóm Bến:" 9.42-9.95 ; "vài chục." 10.0-10.24
  xa3: [7.88, 8.18], thuong3: [8.80, 8.95, 9.08, 9.20], xb3: [9.44, 9.74], ben3: [9.52, 9.62, 9.72, 9.82, 9.92, 10.02, 10.12, 10.22], zzOn: 8.2,
  // B4 (10.66-15.30): "Xóm Chợ: hàng trăm." -11.53 ; "Ai buôn bán cũng dọn về gần chợ" 12.06-13.48 ; "— xóm ấy đông gấp mười các xóm khác." 13.61-15.14
  choPlaque: [10.70, 11.00], choOff: 15.30, homes4: [11.0, 11.12, 11.24, 11.36, 11.48, 11.6, 11.72, 11.84, 11.96, 12.08], mover4: [12.2, 12.6, 13.0], fat4: [12.3, 12.9, 13.4],
  one4: [13.66, 13.96], ten4: [14.0, 14.1, 14.2, 14.3, 14.4, 14.5, 14.6, 14.7, 14.8, 14.9], sweat4: [14.45, 14.75, 15.05],
  // B5 (15.60-17.44): "Cả làng lại chờ —" 15.60-16.35 ; "chờ đúng một người." 16.62-17.30
  waitPlaque: [15.64, 15.94], waitOff: 17.44, yawn5: [15.90, 16.10, 16.30], arrow5: [16.50, 16.80], queue5: [16.62, 16.78, 16.94, 17.10, 17.24],
  // B6 (17.74-26.86): "Ông Lành đổi cách chia:" -18.72 ; "lấy tên chủ hộ," 18.72-19.38 ; "tính theo một quy tắc cố định ra một số," 19.72-21.32 ; "từ một đến năm." 21.69-22.42 ; "Số nào vào sổ ấy." 22.77-23.64 ; "Cái giá:" 24.10- ; "muốn tra "cả xóm Chợ"" -25.6 ; "phải lật đủ năm cuốn." 25.6-26.66
  rulePlaque: [17.78, 18.08], ruleOff: 26.70, ab6: [17.95, 18.15, 18.35, 18.55], tag6: [18.80, 19.08], nName: [18.90, 19.20], nRule: [19.74, 20.04], beads6: [19.9, 20.1, 20.3, 20.5, 20.7, 20.9, 21.1],
  nBook: [21.42, 21.72], ring6: [21.95, 22.25], books6: [22.78, 23.0, 23.22, 23.44, 23.66], homes6: [23.0, 23.1, 23.2, 23.3, 23.4, 23.5, 23.6], chainOff: [23.86, 24.1],
  costChip: [24.12, 24.42], ask6: [25.55, 25.75], leaf6: [25.72, 25.92, 26.12, 26.32, 26.52],
  // B7 (27.16-31.80): "Trong hệ thống, một shard bị dồn việc hơn hẳn" -28.86 ; "các shard khác gọi là" -29.74 ; "hot partition —" 29.97-30.94 ; "mảnh nóng." 31.16-31.60
  hotPlaque: [27.30, 27.60], cell7: [27.56, 27.74, 27.92, 28.10, 28.28], lbl7: [27.66, 27.84, 28.02, 28.20, 28.38], arr7: [28.20, 28.40, 28.60, 28.80], one7: [28.00, 28.15], hotRed7: [29.97, 30.20], flame7: [30.20, 30.45, 30.70], book7: [30.55, 30.85],
  out7: [31.80, 32.10], ghostOff: [27.5, 31.0],
  // B8 (32.10-38.18): "Gốc rễ là phân bố lệch —" -33.04 ; "data skew —" 33.34-34.0 ; "vì shard key chia không đều:" 34.36-35.52 ; "xóm thì đông người," 35.85-36.63 ; "đông việc;" 36.83-37.12 ; "xóm thì vắng." 37.40-37.99
  skewPlaque: [32.14, 32.44], col8: [32.50, 32.72, 32.94, 33.16, 33.38], jump8: [33.55, 33.72], skewNote: [33.90, 34.20], keyNote: [34.45, 34.75], dot8: [35.0, 35.3], pulse8: [36.1, 36.35, 36.6, 36.9], low8: [37.42, 37.66, 37.90],
  out8: [38.18, 38.48],
  // B9 (38.48-49.68): "Chia theo xóm là chia theo một danh sách giá trị:" -40.16 ; "xóm nào sổ nấy." 40.47-41.45 ; "Còn range partitioning" 41.96-43.19 ; "chia theo khoảng khoá liền nhau." 43.36-44.53 ; "như tên vần A đến E một sổ:" 44.88-46.22 ; "hỏi theo khoảng thì nhanh." 46.58-47.54 ; "Cả hai đều dễ lệch." 48.63-49.50
  listLabel: [38.52, 38.82], list9: [39.0, 39.5, 40.0, 40.5, 41.0], rangeLabel: [41.96, 42.26], band9: [42.9, 43.3], cut9: [43.55, 43.85, 44.15, 44.45], ae9: [45.3, 45.6], bars9: [43.3, 43.7], plusRange: [46.7, 47.0], minusBoth: [48.64, 48.94], pulse9: [48.95, 49.15, 49.35], redBars9: 48.64,
  out9: [49.68, 49.98],
  // B10 (49.98-58.62): "Cách mới là hash partitioning:" -51.40 ; "tính một con số từ khoá," 51.92-53.01 ; "rồi chia theo số đó. Tải rải đều hơn." 53.35-55.10 ; "Nhưng hộ cùng xóm nằm rải rác" 55.62-56.87 ; "— hỏi cả xóm phải hỏi mọi shard." 57.05-58.39
  hashPlaque: [50.02, 50.32], mill10: [50.40, 50.70], cards10: [50.75, 51.0, 51.25], pseudo10: [52.0, 52.3], fall10: [51.95, 52.15, 52.35, 52.55, 52.75, 52.95], cells10: [53.40, 53.55, 53.70, 53.85, 54.0], rain10: [53.45, 53.65, 53.85, 54.05, 54.25],
  plusHash: [54.55, 54.85], lit10: [54.95, 55.1], scatter10: [55.70, 55.85, 56.0, 56.15, 56.3], ask10: [57.06, 57.36], red10: [57.45, 57.6, 57.75, 57.9, 58.05], minusHash: [58.0, 58.3],
  out10: [58.62, 58.92],
  // B11 (58.92-66.20): "Và hash không cứu được một khoá quá nóng:" -60.40 ; "cùng một khoá luôn ra cùng một số." 60.81-62.17 ; "Hộ bà Hai buôn gạo," 62.67-63.40 ; "ngày ghi cả trăm dòng —" 63.64-64.60 ; "vẫn dồn vào đúng một cuốn." 64.87-65.99
  hotKeyPlaque: [58.96, 59.26], mill11: [59.30, 59.60], cells11: [59.55, 59.7, 59.85, 60.0, 60.15], line11: [61.0, 61.4], haiIcon: [62.68, 62.98], card11: [62.9, 63.2], bars11: [63.70, 63.95, 64.20, 64.45], hotCell11: [65.0, 65.22], warn11: [65.30, 65.60],
  out11: [66.20, 66.50],
  // B12 (66.50-72.90): "Khác với làng ở chỗ:" -67.38 ; "máy tính hash" 67.69-68.44 ; "trong nháy mắt." 68.62-69.05 ; "Nhưng nếu chỉ chia lấy dư," 69.61-70.59 ; "thêm shard" 70.89-71.27 ; "là phần lớn khoá đổi chỗ." 71.48-72.70
  diffPlaque: [66.54, 66.84], diffOff: 72.80, ab12: [66.9, 67.2], neq12: [67.4, 67.65], mill12: [67.7, 68.0], speed12: [68.1, 68.3], eye12: [68.6, 68.85], blink12: [68.92, 69.06], part1Out: [69.28, 69.56],
  keys12: [69.62, 69.92], cells12: [69.7, 69.95], mod5: [70.0, 70.4], ghost6: [70.9, 71.2], mod6: [71.50, 71.80, 72.10], note12: [71.6, 71.9], pseudo12: [71.8, 72.1],
  // B13 (73.20-76.00): "Chia đều số cuốn sổ chưa đủ." 73.20-74.49 ; "Phải chia đều công việc." 74.88-75.80
  closing1: [73.25, 73.55], closing2: [74.90, 75.20], closingOff: 75.98, queue13: [73.55, 73.85, 74.15], seal13: [75.30, 75.50],
  // B14 (76.30-79.58): "Nhưng rồi… cả chợ ngày nào cũng hỏi kho:" 76.30-78.07 ; "Giá gạo hôm nay bao nhiêu?" 78.46-79.45
  nextPlaque: [76.34, 76.64], nextOff: 79.60, tease: [76.50, 76.80], crowd14: [76.9, 77.1, 77.3, 77.5, 77.7], qT: [77.55, 77.8, 78.05], scratch14: 78.50, sweat14: [78.6, 78.9, 79.2], sack14: [78.7, 78.95],
  // wash to paper in the silence 79.58-80.18 ; then the outro beat 80.18-82.50 with the seal and both disclaimers
  sealEnd: [80.18, 80.38], disclaim: [80.18, 80.53], subOutroOff: 82.62,
};

// ---- sound events (foley + cues), exported through window.EV for mix.py ----
export function events() {
  const E = [], add = (t, type, o = {}) => { if (t != null && isFinite(t)) E.push({ t: +t.toFixed(3), type, ...o }); };
  const each = (arr, f) => arr.forEach(f);
  // B1: silence for 0.1 s, then a zither note (mix.py); paper as the colours land; the plaque; the crowd gathers round ông Lành; fans swish
  add(0.05, 'baren', { d: .45, v: .7 }); add(0.35, 'block', { v: .4 });
  add(Q.hookPlaque[0], 'slip', { v: .8 }); add(Q.hookStamp[0], 'seal', { v: .9 });
  add(0.3, 'wind', { d: 2.7, v: .22 }); add(0.9, 'crowd', { d: 2.0, v: .34 });
  each(Q.crowd1, t => add(t, 'steps', { d: .2, v: .14 })); each(Q.sweat1, t => add(t, 'drip', { v: .22 }));
  add(Q.fan1, 'fan', { d: 0.9, v: .5 });
  // B2: bamboo wind; the village cartouche; five roofs, five books, five keepers
  add(Q.slide12[0], 'scroll', { d: .26, v: .45 });
  add(3.7, 'wind', { d: 3.8, v: .26 }); add(Q.villagePlaque[0], 'slip', { v: .7 }); add(Q.villagePlaque[1] + .1, 'seal', { v: .6 });
  each(Q.roofs2, t => add(t, 'block', { v: .3 })); add(Q.popIn[0], 'tach', { v: .4 }); add(4.3, 'crowd', { d: 1.0, v: .22 });
  each(Q.book2, t => add(t, 'tach', { v: .4 })); each(Q.keep2, t => add(t, 'paper', { v: .22 })); add(Q.mapChip[0], 'slip', { v: .55 });
  // B3
  add(Q.slide23[0], 'scroll', { d: .26, v: .45 });
  add(Q.xa3[0], 'slip', { v: .5 }); add(8.3, 'wind', { d: 1.2, v: .16 }); each(Q.thuong3, t => add(t, 'steps', { d: .15, v: .1 })); add(Q.xb3[0], 'slip', { v: .5 });
  each(Q.ben3, (t, i) => add(t, 'steps', { d: .15, v: .1 + .01 * i })); add(9.7, 'crowd', { d: 0.8, v: .25 });
  // B4: the market grows, the book swells
  add(Q.slide34[0], 'scroll', { d: .26, v: .45 });
  add(Q.choPlaque[0], 'slip', { v: .7 }); add(10.9, 'crowd', { d: 2.8, v: .5 }); each(Q.homes4, t => add(t, 'block', { v: .22 }));
  each(Q.mover4, t => add(t, 'steps', { d: .25, v: .16 })); each(Q.fat4, t => add(t, 'paper', { v: .35 }));
  add(Q.one4[0], 'tach', { v: .4 }); each(Q.ten4.slice(0, 10), (t, i) => add(t, 'tach', { v: .16 + .02 * (i % 3) })); each(Q.sweat4, t => add(t, 'drip', { v: .26 }));
  // B5
  add(Q.slide45[0], 'scroll', { d: .26, v: .45 });
  add(Q.waitPlaque[0], 'slip', { v: .7 }); each(Q.yawn5, t => add(t, 'paper', { v: .2 })); each(Q.queue5, t => add(t, 'steps', { d: .2, v: .16 })); add(16.5, 'crowd', { d: 1.0, v: .4 });
  // B6: the rule
  add(Q.slide56[0], 'scroll', { d: .26, v: .45 });
  add(Q.rulePlaque[0], 'slip', { v: .7 }); add(18.0, 'wind', { d: 3.0, v: .14 }); each(Q.ab6, t => add(t, 'tach', { v: .28 })); add(Q.tag6[0], 'paper', { v: .35 });
  add(Q.nName[0], 'slip', { v: .45 }); add(Q.nRule[0], 'slip', { v: .45 }); each(Q.beads6, t => add(t, 'tach', { v: .22 })); add(Q.nBook[0], 'slip', { v: .45 }); add(Q.ring6[0], 'dull', { v: .5 });
  each(Q.books6, t => add(t, 'paper', { v: .35 })); each(Q.homes6, t => add(t, 'tach', { v: .22 }));
  add(Q.costChip[0], 'slip', { v: .55 }); add(Q.ask6[0], 'dull', { v: .5 }); each(Q.leaf6, t => add(t, 'paper', { v: .35 }));
  // B6 -> B7: the one mõ, then the paper is turned
  add(Q.flipA[0], 'flip', { d: .75, v: .8 }); add(Q.mo1, 'mo', { v: 1 });
  // B7
  add(Q.hotPlaque[0], 'slip', { v: .8 }); add(Q.hotPlaque[1] + .1, 'seal', { v: .9 });
  each(Q.cell7, t => add(t, 'tach', { v: .4 })); each(Q.one7, t => add(t, 'tach', { v: .28 })); each(Q.arr7, t => add(t, 'tach', { v: .32 }));
  add(Q.hotRed7[0] + .1, 'dull', { v: .75 }); each(Q.flame7, t => add(t, 'fire', { d: .5, v: .16 }));
  // B8
  add(Q.out7[0], 'wash', { d: .3, v: .4 });
  add(Q.skewPlaque[0], 'slip', { v: .7 }); each(Q.col8, t => add(t, 'tach', { v: .4 })); add(Q.jump8[0], 'dull', { v: .75 }); add(Q.skewNote[0], 'slip', { v: .45 });
  add(Q.keyNote[0], 'slip', { v: .45 }); add(Q.dot8[0], 'tach', { v: .3 }); each(Q.pulse8, t => add(t, 'dull', { v: .35 })); each(Q.low8, t => add(t, 'tach', { v: .22 }));
  // B9
  add(Q.out8[0], 'wash', { d: .3, v: .4 });
  add(Q.listLabel[0], 'slip', { v: .55 }); each(Q.list9, t => add(t, 'tach', { v: .4 })); add(Q.rangeLabel[0], 'slip', { v: .55 }); add(Q.band9[0], 'pen', { d: .5, v: .3 });
  each(Q.cut9, t => add(t, 'block', { v: .5 })); add(Q.ae9[0], 'tach', { v: .4 }); add(Q.plusRange[0], 'slip', { v: .5 }); add(Q.minusBoth[0], 'slip', { v: .5 }); add(Q.minusBoth[0] + .1, 'dull', { v: .6 });
  each(Q.pulse9, t => add(t, 'tach', { v: .25 }));
  // B10
  add(Q.out9[0], 'wash', { d: .3, v: .4 });
  add(Q.hashPlaque[0], 'slip', { v: .7 }); add(Q.mill10[0], 'block', { v: .5 }); each(Q.cards10, t => add(t, 'paper', { v: .3 })); add(Q.pseudo10[0], 'slip', { v: .35 });
  each(Q.fall10, t => add(t, 'rice', { v: .3 })); add(52.0, 'lock', { v: .3 }); each(Q.cells10, t => add(t, 'tach', { v: .35 })); each(Q.rain10, t => add(t, 'rice', { v: .3 }));
  add(Q.plusHash[0], 'slip', { v: .5 }); add(Q.lit10[0], 'tach', { v: .35 }); each(Q.scatter10, t => add(t, 'tach', { v: .25 })); add(Q.ask10[0], 'slip', { v: .45 });
  each(Q.red10, t => add(t, 'dull', { v: .5 })); add(Q.minusHash[0], 'slip', { v: .5 });
  // B11
  add(Q.out10[0], 'wash', { d: .24, v: .35 });
  add(Q.hotKeyPlaque[0], 'slip', { v: .7 }); add(Q.mill11[0], 'block', { v: .5 }); each(Q.cells11, t => add(t, 'tach', { v: .3 })); add(Q.line11[0], 'pen', { d: .3, v: .3 });
  add(Q.haiIcon[0], 'paper', { v: .3 }); add(Q.card11[0], 'slip', { v: .4 }); each(Q.bars11, (t, i) => add(t, 'rice', { v: .3 + .1 * i })); add(Q.hotCell11[0], 'dull', { v: .8 }); add(Q.warn11[0], 'slip', { v: .5 });
  // B12
  add(Q.out11[0], 'wash', { d: .24, v: .35 });
  add(Q.diffPlaque[0], 'slip', { v: .7 }); each(Q.ab6.slice(0, 3), (t, i) => add(Q.ab12[0] + i * .18, 'tach', { v: .25 })); add(Q.neq12[0], 'dull', { v: .5 }); add(Q.mill12[0], 'block', { v: .5 }); add(Q.speed12[0], 'tach', { v: .4 });
  add(Q.eye12[0], 'paper', { v: .3 }); add(Q.blink12[0], 'tach', { v: .4 }); add(Q.keys12[0], 'tach', { v: .4 }); add(Q.mod5[0], 'pen', { d: .4, v: .3 }); add(Q.ghost6[0], 'tach', { v: .5 });
  each(Q.mod6, t => add(t, 'block', { v: .45 })); add(Q.note12[0], 'slip', { v: .5 });
  // B13: the sheet is turned back, the cartouche, the queues even out, the seal
  add(Q.flipB[0], 'flip', { d: .75, v: .8 });
  add(Q.closing1[0], 'slip', { v: .6 }); add(Q.closing2[0], 'slip', { v: .5 }); each(Q.queue13, t => add(t, 'steps', { d: .25, v: .16 })); add(Q.seal13[0], 'seal', { v: 1.1 });
  // B14: slide to the teaser, the crowd, the questions
  add(Q.slide1314[0], 'scroll', { d: .26, v: .5 }); add(Q.nextPlaque[0], 'slip', { v: .7 }); add(Q.tease[0], 'paper', { v: .5 });
  each(Q.crowd14, t => add(t, 'steps', { d: .22, v: .15 })); add(77.0, 'crowd', { d: 1.8, v: .3 }); each(Q.qT, t => add(t, 'tach', { v: .3 }));
  add(Q.scratch14, 'paper', { v: .3 }); add(Q.scratch14 + .4, 'paper', { v: .3 }); each(Q.sack14, t => add(t, 'thud', { v: .3 }));
  // outro: the blank sheet, the seal and the two lines
  add(Q.rinse[0], 'wash', { d: .6, v: .7 }); add(Q.sealEnd[0], 'seal', { v: 1.25 }); add(Q.disclaim[0], 'slip', { v: .6 });
  return E;
}
