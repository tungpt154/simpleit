// ds08 "Cả làng gửi lại cùng một lúc" — timeline (single source of truth for picture, subtitles, SRT and sound events).
//
// HOW THE TIMES WERE FIXED (same method as ds05-ds07; see tools/align.py, words.json):
//  1. Beat starts/durations: assets/audio/vo.vi/vo.json (symlinked as ./vo.json), TTS of script v3 (VieNeu-TTS v3 Turbo, Thanh Bình).
//     The VO is placed at 0.00 s and never cut or stretched. Beat 14 is the fixed series outro ("Follow kênh và ấn thích để không bỏ lỡ video mới!"),
//     kind "outro", 76.28-78.60 s. The picture ends at 1940 frames = 80.833 s (tail 2.23 s after the outro).
//  2. Inside a beat the storyboard only had syllable-proportional estimates. They were replaced by measurements on the real audio:
//     a) `ffmpeg silencedetect=noise=-38dB:d=0.12` on each beat_XX.wav gives every real pause (commas, colons, full stops);
//     b) faster-whisper (medium, vi, word_timestamps) on each beat file gives word onsets -> words.json. Whisper mis-hears the TTS
//        ("Exponential Bokoff", "cheater" for "jitter", "Retry Zone Up"), so its TEXT is ignored; only the ONSET TIMES were used,
//        and where the two disagreed the pauses won. The first word of a beat is unreliable (0.5 s pad) and is never used.
//     Values below are absolute seconds on the final timeline: measurements of this one TTS take; regenerate the VO -> redo them.
//  3. Nothing here was checked by ear; a human listen is still required (QA). "retry", "retry storm", "exponential backoff", "jitter",
//     "request", "retry budget" and "Follow" are English words in a Vietnamese voice: not judged here.

export const FPS = 24;
export const DUR = 1940 / 24;       // 80.833 s = 1940 frames; VO ends 78.60, the tail after the outro is 2.23 s
export const VO_END = 78.60;
export const q8 = t => Math.floor(t * 8 + 1e-6) / 8;
export const q12 = t => Math.floor(t * 12 + 1e-6) / 12;

const VO = await (await fetch('vo.json')).json();
export const BEAT = {};            // BEAT[n] = {t0, t1, text}
for (const b of VO.beats) BEAT[b.beat] = { t0: b.start, t1: +(b.start + b.duration).toFixed(3), text: b.text };

// Subtitles: text copied from vo.json (chunks cut at punctuation), boundaries sit in the measured pauses. [t0, t1]
const sub = (id, beat, a, b, text) => ({ id, beat, t0: a, t1: b, text });
export const SUBS = [
  sub('sub_b1', 1, 0.00, 2.54, 'Cầu vừa sửa xong… thì cả làng cùng ùa lên.'),
  sub('sub_b2a', 2, 2.62, 4.50, 'Làng Đình Sinh, năm ấy có một nghìn người.'),
  sub('sub_b2b', 2, 4.61, 6.45, 'Thư sang xóm Chợ đều qua một cây cầu.'),
  sub('sub_b2c', 2, 6.65, 8.86, 'Luật làng: chưa thấy biên nhận thì gửi lại.'),
  sub('sub_b3', 3, 9.08, 12.04, 'Sáng ấy, cầu gãy. Thư không qua, biên nhận không về.'),
  sub('sub_b4a', 4, 12.26, 14.32, 'Ai cũng gửi lại. Rồi gửi lại nữa.'),
  sub('sub_b4b', 4, 14.40, 16.26, 'Đầu cầu, người đưa tin đứng chen kín.'),
  sub('sub_b5a', 5, 16.48, 19.62, 'Trưa, cầu sửa xong. Cả đám đông cùng dồn lên một lúc.'),
  sub('sub_b5b', 5, 19.74, 21.58, 'Cầu lại quá tải, lại phải đóng.'),
  sub('sub_b6a', 6, 21.66, 25.17, 'Cụ Bá đặt lệ mới: mỗi lần gửi lại, chờ lâu gấp đôi lần trước.'),
  sub('sub_b6b', 6, 25.33, 28.04, 'Cộng thêm một khoảng bốc thăm, để không ai trùng giờ ai.'),
  sub('sub_b6c', 6, 28.17, 30.32, 'Quá năm lần thì thôi, báo lại cho người gửi.'),
  sub('sub_b6d', 6, 30.42, 31.88, 'Cái giá: thư đến chậm hơn.'),
  sub('sub_b7a', 7, 31.96, 34.45, 'Trong hệ thống, cảnh ấy là retry storm:'),
  sub('sub_b7b', 7, 34.66, 38.22, 'retry dồn dập làm một dịch vụ đang hồi phục lại quá tải lần nữa.'),
  sub('sub_b8a', 8, 38.34, 40.00, 'Chờ lâu gấp bội sau mỗi lần —'),
  sub('sub_b8b', 8, 40.08, 42.70, 'ví dụ gấp đôi — là exponential backoff.'),
  sub('sub_b8c', 8, 42.82, 45.38, 'Thường có một mức trần, để không chờ quá lâu.'),
  sub('sub_b9a', 9, 45.52, 48.55, 'Nhưng nếu ai cũng chờ đúng bằng nhau, họ lại cùng tới một lúc.'),
  sub('sub_b9b', 9, 48.77, 51.92, 'Thêm một khoảng ngẫu nhiên — jitter — để rải các lần thử ra.'),
  sub('sub_b10a', 10, 52.06, 55.35, 'Và phải có giới hạn: mỗi request chỉ thử lại vài lần.'),
  sub('sub_b10b', 10, 55.43, 57.55, 'Cả hệ thống cũng nên có retry budget —'),
  sub('sub_b10c', 10, 57.65, 60.04, 'hết ngân sách thì báo lỗi, không thử nữa.'),
  sub('sub_b11a', 11, 60.12, 61.94, 'Khác với làng ở chỗ: trong hệ thống,'),
  sub('sub_b11b', 11, 62.04, 64.38, 'một yêu cầu có thể được thử lại ở nhiều tầng.'),
  sub('sub_b11c', 11, 64.60, 65.62, 'Mỗi tầng thử bốn lần,'),
  sub('sub_b11d', 11, 65.70, 68.28, 'ba tầng chồng lên nhau có thể thành sáu mươi tư lần.'),
  // beat 12 is shown as the vermilion cartouche (closing_line) instead of a subtitle slip: 68.68-72.24
  sub('sub_b13a', 13, 72.32, 73.84, 'Nhưng rồi… chuyện lớn nhất năm ấy'),
  sub('sub_b13b', 13, 73.92, 75.68, 'lại nằm ở cuốn sổ duy nhất của làng.'),
  sub('sub_outro', 14, 76.28, 79.20, 'Follow kênh và ấn thích để không bỏ lỡ video mới!'),
];

// On-screen text variables (VI). Copied from the storyboard "Bảng biến chữ". A " — " splits a plaque into title (Alfa Slab) + sub-line (Noto Serif).
export const TXT = {
  hook_text: 'Cầu vừa sửa xong — cả làng ùa lên',
  village_name: 'Làng Đình Sinh', village_stats: '1.000 người · 1 cây cầu',
  rule_resend: 'không thấy biên nhận → gửi lại',
  head_broken: 'Cầu gãy — biên nhận không về',
  head_all: 'Ai cũng gửi lại — liên tục',
  head_overload: 'Sửa xong — dồn lên — lại đóng',
  head_rule: 'Chờ gấp đôi · bốc thăm thêm · tối đa 5 lần',
  storm_title: 'RETRY STORM — bão thử lại',
  backoff_title: 'EXPONENTIAL BACKOFF — có trần',
  backoff_seq: '1 → 2 → 4 → 8 …',
  jitter_title: 'JITTER — thêm ngẫu nhiên',
  limit_title: 'RETRY LIMIT — mỗi request',
  budget_title: 'RETRY BUDGET — cả hệ thống',
  differs_label: 'Khác với làng — nhiều tầng cùng thử',
  multi_formula: '→ tới 4 × 4 × 4 = 64',
  multi_source: 'Nguồn: Google SRE Book',
  closing_line: 'Ai cũng thử lại ngay thì không ai qua được. Chờ một chút là giúp cả làng.',
  closing_a: 'Ai cũng thử lại ngay thì không ai qua được.', closing_b: 'Chờ một chút là giúp cả làng.',
  next_ep: 'Tập sau — Một cuốn sổ, một ngọn đèn dầu',
  outro_line: 'Follow kênh và ấn thích để không bỏ lỡ video mới!',
  disclaimer_fiction: 'Làng Đình Sinh là làng hư cấu.',
  disclaimer_tts: 'Giọng đọc được tạo bằng TTS.',
};

// Cue times (absolute seconds on the final timeline). Comment after each: what it is pinned to (word onset from words.json / pause from silencedetect).
export const Q = {
  // B1 (0-2.32): "Cầu vừa sửa xong" 0-0.76 ; pause 0.76-1.17 ; "thì cả làng cùng ùa lên" 1.17-2.17
  printY: [0.0, 0.35], printR: [0.2, 0.55], printG: [0.35, 0.7],
  hookPlaque: [0.15, 0.45], hookStamp: [0.45, 0.70],
  wave1: 1.20, wave2: 1.55, wave3: 1.90, sagB1: [[1.30, 24], [1.60, 48], [1.90, 70]],
  // B2 (2.62-8.78): "Làng Đình Sinh, năm ấy có một nghìn người" 2.62-4.14 (một nghìn 3.6) ; "Thư sang xóm Chợ đều qua một cây cầu" 4.61-6.24 ; "Luật làng:" 6.65-7.12 ; "chưa thấy biên nhận thì gửi lại" 7.25-8.59
  villagePlaque: [2.70, 3.00], statsLine: 3.60, villageOff: 8.62,
  cross: [[4.70, 6.30], [4.95, 6.55], [5.25, 6.85]], recvDot: 7.45, chip: [7.25, 7.55], letter2: [8.00, 8.50], camTurn: 8.35,
  // B3 (9.08-11.96): "Sáng ấy," 9.08-9.6 ; "cầu gãy" 9.66-9.94 ; "Thư không qua," 10.46-11.03 ; "biên nhận không về" 11.28-11.84
  headBroken: [9.15, 9.45], breakAt: [9.70, 9.82, 9.94], pileIn: [10.46, 10.76], recvDot3: 11.28,
  // B4 (12.26-16.18): "Ai cũng gửi lại" 12.26-12.94 ; "Rồi gửi lại nữa" 13.42-13.97 ; "Đầu cầu, người đưa tin đứng chen kín" 14.40-15.98
  headAll: [12.34, 12.64], pass4: [[12.55, 13.15], [13.45, 14.05]], crowd4: [12.9, 13.7, 14.6],
  // B5 (16.48-21.36): "Trưa, cầu sửa xong" 16.48-17.38 ; "Cả đám đông cùng dồn lên một lúc" 17.86-19.28 ; "Cầu lại quá tải" 19.74-20.41 ; "lại phải đóng" 20.61-21.18
  headOver: [16.56, 16.86], patch: [16.80, 17.10, 17.40], knot: [16.7, 17.6], crowd5: [17.95, 18.50, 19.05], sagB5: [[17.95, 30], [18.50, 60], [19.05, 90]], barrier: [20.62, 20.75, 20.88],
  slide56: [21.37, 21.65],
  // B6 (21.66-31.66): "Cụ Bá đặt lệ mới:" 21.66-22.61 ; "mỗi lần gửi lại," 23.0-23.67 ; "chờ lâu gấp đôi lần trước." 23.92-24.9 ;
  //   "Cộng thêm một khoảng bốc thăm," 25.33-26.47 ; "để không ai trùng giờ ai." 26.71-27.68 ; "Quá năm lần thì thôi," 28.17-28.99 ; "báo lại cho người gửi." 29.33-30.14 ; "Cái giá: thư đến chậm hơn." 30.42-31.52
  headRule: [21.76, 22.06], cuBaIn: [21.80, 22.20],
  bar1: [23.10, 23.35], bar2: [24.10, 24.35], bar3: [24.55, 24.80],
  jarIn: [25.40, 25.70], lotPull: [26.00, 26.55], ext1: [26.80, 27.00], ext2: [27.15, 27.35], ext3: [27.50, 27.70],
  cells: [28.20, 28.45, 28.70, 28.95, 29.20], lockCell: 29.32, backLetter: [29.45, 29.90],
  sun1: 30.50, sun2: 31.00, slow: [30.55, 31.50], boldBar: 30.90,
  // the one mõ lands in the gap 31.66-31.96 (31.78); the paper is turned over 31.60-32.10
  mo1: 31.78, flipA: [31.60, 32.10], flipAmid: 31.79,
  // B7 (31.96-38.04): "Trong hệ thống," 31.96-32.56 ; "cảnh ấy là retry storm:" 33.09-34.31 ; "retry dồn dập làm một dịch vụ đang hồi phục" 34.66-36.73 ; "lại quá tải lần nữa." 36.87-37.87
  stormTitle: [32.35, 32.65],
  bridgeIn: [32.30, 32.60], bridgeOut: [33.10, 33.45], serverIn: [33.20, 33.55], clientsIn: [33.65, 34.35],
  aw1: [34.70, 34.95], aw2: [35.20, 35.45], aw3: [35.65, 35.90],
  health: [35.75, 38.00], hRise: [35.90, 36.20, 36.50], hDrop: [36.95, 37.55],
  out7: [38.04, 38.30],
  // B8 (38.34-45.22): "Chờ lâu gấp bội sau mỗi lần" 38.34-39.61 ; "ví dụ gấp đôi" 40.08-40.77 ; "là exponential backoff." 41.12-42.4 ; "Thường có một mức trần," 42.82-43.84 ; "để không chờ quá lâu." 44.07-45.03
  backoffTitle: [38.45, 38.75], cols: [38.65, 38.95, 39.22, 39.48], seqChip: [40.30, 40.60], ceil: [43.00, 43.40], col5: [43.45, 43.7], col6: [43.9, 44.15],
  out8: [45.22, 45.48],
  // B9 (45.52-51.76): "Nhưng nếu ai cũng chờ đúng bằng nhau," 45.52-46.94 ; "họ lại cùng tới một lúc." 47.25-48.11 ; "Thêm một khoảng ngẫu nhiên" 48.77-49.65 ; "jitter" 49.88-50.29 ; "để rải các lần thử ra." 50.53-51.6
  jitterTitle: [45.62, 45.92], upAxis: [45.70, 45.95], cl1: [46.10, 46.35], cl2: [46.60, 46.85], cl3: [47.40, 47.65], ring: [47.95, 48.20], ringOff: [48.77, 48.97],
  lot: [48.90, 49.20], downAxis: [49.30, 49.55], scatter: [50.20, 50.80], rframe: [51.00, 51.25],
  out9: [51.76, 52.02],
  // B10 (52.06-59.82, re-voiced with "retry  budget"): "Và phải có giới hạn: mỗi request chỉ thử lại vài lần." 52.06-54.68 ; "Cả hệ thống cũng nên có retry budget —" 55.43-57.27 ; "hết ngân sách" 57.65-58.18 ; "thì báo lỗi," 58.32-58.82 ; "không thử nữa." 59.11-59.67
  limitTitle: [52.20, 52.50], cells10: [53.20, 53.50, 53.80, 54.10, 54.40], lock10: 54.55, xRed: [54.60, 55.43], budgetAt: 55.45,
  board: [55.70, 56.00], rice: [56.50, 56.80], riceSteps: [57.80, 58.20, 58.60, 59.15], emptyRing: [59.20, 59.40], retBack: [59.40, 59.75],
  out10: [59.82, 60.08],
  // B11 (60.12-68.20): "Khác với làng ở chỗ:" 60.12-60.89 ; "trong hệ thống," 61.19-61.74 ; "một yêu cầu có thể được thử lại ở nhiều tầng." 62.04-63.76 ; "Mỗi tầng thử bốn lần," 64.60-65.54 ; "ba tầng chồng lên nhau có thể thành sáu mươi tư lần." 65.70-68.07
  differsTitle: [60.26, 60.56], tier1: [61.28, 61.53], tier2: [62.23, 62.53], tier3: [63.03, 63.33], mult1: [64.73, 65.03], mult2: [65.18, 65.48],
  ticks: [65.88, 66.13, 66.38, 66.63], formula: [66.60, 66.90], red11: [67.43, 67.68], source: [66.60, 66.90],
  // flip back to the front (collapse 68.16-68.35, open 68.36-68.60)
  flipB: [68.16, 68.60], flipBmid: 68.35,
  // B12 (68.50-72.02): "Ai cũng thử lại ngay thì không ai qua được." 68.50-70.07 ; "Chờ một chút là giúp cả làng." 70.55-71.88
  closingA: [68.73, 69.03], closingB: [70.58, 70.88], seal12: [70.88, 71.13], closingOff: 72.26,
  slide13: [72.03, 72.31],
  // B13 (72.32-75.68): "Nhưng rồi…" 72.32-72.89 ; "chuyện lớn nhất năm ấy lại nằm ở cuốn sổ duy nhất của làng." 73.02-75.47 (cuốn sổ 74.38, duy nhất 74.74)
  nextPlaque: [72.43, 72.73], lanhIn: [72.58, 72.93], lampIn: [73.08, 73.38], bump: [74.48, 74.60],
  // wash to paper in the silence 75.68-76.28; then the outro beat 76.28-78.60 with the seal and both disclaimers
  rinse: [75.72, 76.22], sealEnd: [76.28, 76.48], disclaim: [76.28, 76.63], subOutroOff: 79.20,
};

// ---- sound events (foley + cues), exported through window.EV for mix.py ----
export function events() {
  const E = [], add = (t, type, o = {}) => E.push({ t: +t.toFixed(3), type, ...o });
  // B1: silence for 0.1 s, then the zither note (mix.py); paper as the colours land, the seal; the crowd swells, the bamboo creaks as the deck sags
  add(0.05, 'baren', { d: .45, v: .7 }); add(0.35, 'block', { v: .4 }); add(0.55, 'block', { v: .45 });
  add(Q.hookPlaque[0], 'slip', { v: .8 }); add(Q.hookStamp[0], 'seal', { v: .9 });
  add(Q.wave1, 'crowd', { d: 1.6, v: .55 }); add(Q.sagB1[0][0], 'creak', { v: .5 }); add(Q.sagB1[1][0], 'creak', { v: .6 }); add(Q.sagB1[2][0], 'creak', { v: .7 });
  // B2: wind in the bamboo, water; the village cartouche; people cross one by one; the second letter
  add(2.7, 'wind', { d: 5.5, v: .45 }); add(2.8, 'water', { d: 5.8, v: .35 });
  add(Q.villagePlaque[0], 'slip', { v: .7 }); add(Q.villagePlaque[1] + .1, 'seal', { v: .6 }); add(Q.statsLine, 'tach', { v: .8 });
  Q.cross.forEach(([a, b]) => add(a, 'steps', { d: b - a, v: .3 }));
  add(Q.chip[0], 'tach', { v: .7 }); add(Q.recvDot, 'tach', { v: .5 }); add(Q.letter2[0] + .1, 'paper', { v: .5 });
  // B3: the bridge breaks: one dry crack (not the mõ); the music stops (mix.py); water; letters pile
  add(Q.headBroken[0], 'slip', { v: .7 }); add(Q.breakAt[0], 'snap', { v: .9 }); add(Q.breakAt[1], 'snap', { v: .6 }); add(Q.breakAt[2] + .05, 'water', { d: 2.0, v: .45 });
  add(Q.pileIn[0], 'paper', { v: .5 }); add(Q.pileIn[0] + .2, 'paper', { v: .4 }); add(Q.recvDot3, 'tach', { v: .5 });
  // B4: people murmur, more and more; letters passed; feet
  add(Q.headAll[0], 'slip', { v: .7 }); add(12.4, 'crowd', { d: 3.8, v: .55 });
  Q.pass4.forEach(([a]) => add(a, 'paper', { v: .5 })); Q.crowd4.forEach((t, i) => add(t, 'steps', { d: .7, v: .3 + .12 * i }));
  // B5: new bamboo laid (wood), the rush, the creak, the sign comes down (woodblock "cộp", not the mõ)
  add(Q.headOver[0], 'slip', { v: .7 }); add(Q.patch[0], 'dull', { v: .5 }); add(Q.patch[1], 'dull', { v: .5 }); add(Q.patch[2], 'dull', { v: .65 });
  Q.crowd5.forEach((t, i) => { add(t, 'steps', { d: .8, v: .45 }); add(t + .1, 'creak', { v: .5 + .1 * i }); });
  add(17.95, 'crowd', { d: 3.0, v: .5 });
  Q.barrier.forEach((t, i) => add(t, i === 2 ? 'block' : 'dull', { v: i === 2 ? .95 : .55 }));
  add(Q.slide56[0], 'scroll', { d: .28, v: .6 });
  // B6: the rule: the head of the village, bars, the jar, lots, five cells, the letter sent back, the price
  add(Q.headRule[0], 'slip', { v: .7 }); add(21.9, 'wind', { d: 5.0, v: .28 }); add(Q.cuBaIn[0], 'paper', { v: .5 });
  [Q.bar1, Q.bar2, Q.bar3].forEach(w => add(w[0], 'tach', { v: .6 }));
  add(Q.jarIn[0], 'block', { v: .5 }); add(Q.lotPull[0], 'paper', { v: .5 }); [Q.ext1, Q.ext2, Q.ext3].forEach(w => add(w[0], 'tach', { v: .45 }));
  Q.cells.forEach(t => add(t, 'tach', { v: .5 })); add(Q.lockCell, 'lock', { v: .6 }); add(Q.backLetter[0], 'paper', { v: .5 });
  add(Q.sun1, 'tach', { v: .3 }); add(Q.sun2, 'tach', { v: .3 }); add(Q.boldBar, 'dull', { v: .5 }); add(Q.slow[0], 'steps', { d: .8, v: .15 });
  // B6 -> B7: the one mõ, then the paper is turned
  add(Q.mo1, 'mo', { v: 1 }); add(Q.flipA[0], 'flip', { d: .75, v: .8 });
  // B7
  add(Q.stormTitle[0], 'slip', { v: .8 }); add(Q.stormTitle[1] + .1, 'seal', { v: .9 });
  add(Q.serverIn[0], 'tach', { v: .6 }); for (let i = 0; i < 8; i++) add(Q.clientsIn[0] + i * .09, 'tach', { v: .35 });
  [Q.aw1, Q.aw2, Q.aw3].forEach((w, i) => { for (let j = 0; j < 3 + i; j++) add(w[0] + j * .08, 'tach', { v: .3 + .1 * i }); });
  Q.hRise.forEach(t => add(t, 'tach', { v: .5 })); add(Q.hDrop[0], 'dull', { v: .8 });
  // B8
  add(Q.out7[0], 'wash', { d: .3, v: .4 });
  add(Q.backoffTitle[0], 'slip', { v: .7 }); Q.cols.forEach((t, i) => add(t, 'lock', { v: .4 + .1 * i })); add(Q.seqChip[0], 'slip', { v: .6 });
  add(Q.ceil[0], 'block', { v: .9 }); add(Q.col5[0], 'lock', { v: .7 }); add(Q.col6[0], 'lock', { v: .7 });
  // B9
  add(Q.out8[0], 'wash', { d: .3, v: .4 });
  add(Q.jitterTitle[0], 'slip', { v: .7 }); [Q.cl1, Q.cl2, Q.cl3].forEach(w => add(w[0], 'tach', { v: .5 })); add(Q.ring[0], 'block', { v: .7 });
  add(Q.lot[0], 'paper', { v: .5 }); [0, .12, .24, .36, .48].forEach((d, i) => add(Q.scatter[0] + d * .8, 'tach', { v: .3 + (i % 3) * .08 })); add(Q.rframe[0], 'block', { v: .8 });
  // B10
  add(Q.out9[0], 'wash', { d: .3, v: .4 });
  add(Q.limitTitle[0], 'slip', { v: .7 }); Q.cells10.forEach(t => add(t, 'tach', { v: .5 })); add(Q.lock10, 'lock', { v: .7 }); add(Q.xRed[0], 'dull', { v: .6 });
  add(Q.budgetAt, 'slip', { v: .7 }); add(Q.board[0], 'block', { v: .5 }); add(Q.rice[0], 'rice', { v: .6 });
  Q.riceSteps.forEach(t => add(t, 'rice', { v: .55 })); add(Q.emptyRing[0], 'block', { v: .8 }); add(Q.retBack[0], 'paper', { v: .5 });
  // B11
  add(Q.out10[0], 'wash', { d: .3, v: .4 });
  add(Q.differsTitle[0], 'slip', { v: .7 }); add(Q.tier1[0], 'tach', { v: .5 }); add(Q.tier2[0], 'tach', { v: .5 }); add(Q.tier3[0], 'tach', { v: .5 });
  for (let i = 0; i < 4; i++) add(Q.mult1[0] + i * .07, 'tach', { v: .4 }); for (let i = 0; i < 4; i++) add(Q.mult2[0] + i * .07, 'tach', { v: .4 });
  Q.ticks.forEach(t => { for (let i = 0; i < 4; i++) add(t + i * .05, 'tach', { v: .28 }); });
  add(Q.formula[0], 'slip', { v: .6 }); add(Q.red11[0], 'block', { v: .9 }); add(Q.source[0], 'slip', { v: .4 });
  // B12: the sheet is turned back, the closing cartouche, the seal; water, bare feet, one-way
  add(Q.flipB[0], 'flip', { d: .75, v: .8 });
  add(Q.closingA[0], 'slip', { v: .6 }); add(Q.closingB[0], 'slip', { v: .5 }); add(Q.seal12[0], 'seal', { v: 1.1 });
  add(68.58, 'water', { d: 3.4, v: .35 }); add(68.78, 'steps', { d: 3.0, v: .18 });
  // B13: slide to the room; the lamp; the book
  add(Q.slide13[0], 'scroll', { d: .3, v: .6 }); add(Q.nextPlaque[0], 'slip', { v: .7 });
  add(Q.lanhIn[0], 'paper', { v: .45 }); add(Q.lampIn[0], 'tach', { v: .4 }); add(73.13, 'fire', { d: 2.5, v: .25 }); add(Q.bump[0], 'paper', { v: .45 }); add(Q.bump[1], 'thud', { v: .35 });
  // outro: the blank sheet, the seal and the two lines
  add(Q.rinse[0], 'wash', { d: .6, v: .7 }); add(Q.sealEnd[0], 'seal', { v: 1.25 }); add(Q.disclaim[0], 'slip', { v: .6 });
  return E;
}
