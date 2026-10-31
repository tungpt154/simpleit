// ds21 "Bảy phường cho một cái đinh" — timeline (single source of truth for picture, subtitles, SRT and sound events).
//
// HOW THE TIMES WERE FIXED (same method as ds05-ds20):
//  1. Beat starts/durations: assets/audio/vo.vi/vo.json (symlinked as ./vo.json), TTS of script v2.2 (VieNeu-TTS v3 Turbo, Thanh Bình).
//     The VO is placed at 0.00 s and never cut or stretched. Beat 15 is the fixed series outro ("Follow kênh và ấn thích để không bỏ lỡ video mới!"),
//     kind "outro", 75.62-77.94 s. The picture ends at 1932 frames = 80.5 s (tail 2.56 s after the outro).
//  2. Inside a beat the storyboard only had syllable-proportional estimates. They were replaced by measurements on the real audio:
//     `ffmpeg silencedetect=noise=-38dB:d=0.1` on each beat_XX.wav gives every real pause, and tools/align.py (faster-whisper word timestamps; the words it
//     hears are NOT used - it mishears Vietnamese - only the times) places the words between the pauses. Values below are absolute seconds on the final
//     timeline: measurements of this one TTS take; regenerate the VO -> redo them.
//  3. Nothing here was checked by ear; a human listen is still required (QA). English words / names in a Vietnamese voice (microservice, service, partial failure,
//     operational overhead, business capability, "tôi thép", "phường rèn") are NOT judged here - see storyboard "cần nghe tai".

export const FPS = 24;
export const DUR = 1932 / 24;       // 80.5 s = 1932 frames; VO ends 77.94, the tail after the outro is 2.56 s
export const VO_END = 77.94;
export const q8 = t => Math.floor(t * 8 + 1e-6) / 8;
export const q12 = t => Math.floor(t * 12 + 1e-6) / 12;

const VO = await (await fetch('vo.json')).json();
export const BEAT = {};            // BEAT[n] = {t0, t1, text}
for (const b of VO.beats) BEAT[b.beat] = { t0: b.start, t1: +(b.start + b.duration).toFixed(3), text: b.text };

// Subtitles: text copied from vo.json (chunks cut at punctuation or in a real pause), boundaries sit in the measured pauses. [t0, t1]
const sub = (id, beat, a, b, text) => ({ id, beat, t0: a, t1: b, text });
export const SUBS = [
  sub('sub_b1', 1, 0.00, 2.08, 'Một cái đinh… đi qua bảy phường.'),
  sub('sub_b2a', 2, 2.14, 4.10, 'Làng Đình Sinh, năm ấy có bảy nghìn người.'),
  sub('sub_b2b', 2, 4.30, 5.64, 'Cả làng thi nhau tách phường.'),
  sub('sub_b3a', 3, 5.88, 7.16, 'Cái đinh có bảy công đoạn —'),
  sub('sub_b3b', 3, 7.36, 8.66, 'mỗi công đoạn thành một phường.'),
  sub('sub_b4a', 4, 8.90, 10.98, 'Lúc hai phường: thêm một lá thư, không sao.'),
  sub('sub_b4b', 4, 11.50, 13.36, 'Bảy phường: mỗi lần chuyển là một lá thư,'),
  sub('sub_b4c', 4, 13.44, 15.20, 'một lần chờ, một tờ biên nhận.'),
  sub('sub_b5a', 5, 15.44, 16.52, 'Hôm phường tôi thép nghỉ,'),
  sub('sub_b5b', 5, 16.70, 17.80, 'sáu phường kia đứng chờ.'),
  sub('sub_b5c', 5, 17.98, 19.82, 'Bà Hai đặt một cái đinh, chờ hai ngày.'),
  sub('sub_b6a', 6, 20.06, 21.90, 'Cụ Bá họp làng: công đoạn nào luôn đi cùng nhau'),
  sub('sub_b6b', 6, 21.90, 22.86, 'thì gộp về phường rèn,'),
  sub('sub_b6c', 6, 23.06, 23.98, 'làm trọn cái đinh.'),
  sub('sub_b6d', 6, 24.20, 25.24, 'Chỉ tách những việc độc lập:'),
  sub('sub_b6e', 6, 25.34, 27.60, 'than cho cả làng, rèn, nồi, sửa xe.'),
  sub('sub_b6f', 6, 28.30, 30.24, 'Cái giá: các phường vẫn phải đặt hàng nhau —'),
  sub('sub_b6g', 6, 30.34, 31.90, 'rèn cần than, xe cần đinh.'),
  sub('sub_b7a', 7, 32.12, 34.96, 'Trong hệ thống, mỗi phường ấy là một microservice:'),
  sub('sub_b7b', 7, 35.04, 36.54, 'service nhỏ, chạy riêng,'),
  sub('sub_b7c', 7, 36.64, 38.36, 'nói chuyện qua mạng, triển khai độc lập.'),
  sub('sub_b8a', 8, 38.58, 40.64, 'Nhưng gọi qua mạng đắt hơn gọi trong cùng một chỗ.'),
  sub('sub_b8b', 8, 40.86, 43.06, 'Chuỗi A gọi B, B gọi C càng dài,'),
  sub('sub_b8c', 8, 43.18, 44.42, 'độ trễ càng cộng dồn.'),
  sub('sub_b9a', 9, 44.64, 45.92, 'Lời gọi nào cũng có thể hỏng'),
  sub('sub_b9b', 9, 45.92, 47.08, 'vì bên kia không sẵn sàng —'),
  sub('sub_b9c', 9, 47.34, 48.30, 'partial failure.'),
  sub('sub_b9d', 9, 48.80, 50.72, 'Hệ thống phải được thiết kế để chịu được.'),
  sub('sub_b10a', 10, 50.94, 52.74, 'Mỗi service thêm là thêm việc triển khai,'),
  sub('sub_b10b', 10, 52.96, 54.22, 'theo dõi, xử lý lỗi —'),
  sub('sub_b10c', 10, 54.30, 55.66, 'operational overhead.'),
  sub('sub_b11a', 11, 55.88, 58.26, 'Tách theo công đoạn thì các service phải đổi cùng nhau,'),
  sub('sub_b11b', 11, 58.54, 59.30, 'gọi nhau liên tục —'),
  sub('sub_b11c', 11, 59.46, 60.88, 'dấu hiệu chúng nên là một.'),
  sub('sub_b11d', 11, 61.14, 62.86, 'Hãy tách theo năng lực nghiệp vụ độc lập.'),
  sub('sub_b12a', 12, 63.06, 63.98, 'Khác với làng ở chỗ:'),
  sub('sub_b12b', 12, 64.20, 65.74, 'mạng nhanh hơn người đưa tin rất nhiều.'),
  sub('sub_b12c', 12, 66.18, 68.52, 'Nhưng một yêu cầu có thể đi qua rất nhiều lời gọi.'),
  // beat 13 is shown as the vermilion cartouche (closing_line) instead of a subtitle slip: 68.94-72.54
  sub('sub_b14', 14, 72.86, 75.08, 'Nhưng rồi… phường rèn đổi mẫu phiếu đặt hàng.'),
  sub('sub_outro', 15, 75.62, 78.04, 'Follow kênh và ấn thích để không bỏ lỡ video mới!'),
];

// On-screen text variables (VI). Copied from the script column "On-screen" (only the pieces the script gives).
export const TXT = {
  hook_text: '1 cái đinh · 7 phường',
  village_head: 'Làng Đình Sinh · 7.000 người',
  each_head: 'Mỗi công đoạn — một phường',
  stages: ['Nung', 'Kéo', 'Chặt', 'Đập mũ', 'Mài', 'Tôi', 'Gói'],
  two_head: '2 phường: ổn',
  seven_head: '7 phường: thư, chờ, biên nhận × 7',
  halt_head: 'Một phường nghỉ — cả bảy đứng',
  merge_head: 'Gộp công đoạn đi cùng nhau · tách việc độc lập',
  merge_a: 'Gộp công đoạn',
  merge_b: 'đi cùng nhau',
  merge_sub: 'tách việc độc lập',
  names: ['Than', 'Rèn', 'Nồi', 'Sửa xe'],
  cost_a: 'cái giá: các phường',
  cost_b: 'vẫn đặt hàng nhau',
  micro_head: 'MICROSERVICES',
  net_head: 'network cost',
  net_sub: 'độ trễ cộng dồn',
  lbl_a: 'A', lbl_b: 'B', lbl_c: 'C',
  pf_head: 'partial failure',
  pf_sub: 'một ô hỏng, cả chuỗi kẹt',
  ops_head: 'operational overhead',
  ops_deploy: 'deploy', ops_mon: 'monitoring', ops_err: 'xử lý lỗi',
  no_chip: 'tách theo bước xử lý',
  yes_a: 'tách theo',
  yes_b: 'business capability',
  differs_head: 'KHÁC VỚI LÀNG',
  differs_a: 'mạng nhanh',
  differs_b1: 'nhưng lời gọi nhiều,',
  differs_b2: 'và lời gọi nào cũng có thể hỏng',
  closing_line: 'Tách ra không tự làm việc đơn giản hơn. Nó chuyển một phần cái phức tạp ra đường làng.',
  next_ep: 'Tập sau: Phiếu mới, phường cũ',
  outro_line: 'Follow kênh và ấn thích để không bỏ lỡ video mới!',
  disclaimer_fiction: 'Làng Đình Sinh là làng hư cấu.',
  disclaimer_tts: 'Giọng đọc được tạo bằng TTS.',
};
// the closing cartouche is one variable printed in four lines (cut after "làm việc", after "hơn.", after "phức tạp")
TXT.closing_1 = 'Tách ra không tự làm việc'; TXT.closing_2 = 'đơn giản hơn.'; TXT.closing_3 = 'Nó chuyển một phần cái phức tạp'; TXT.closing_4 = 'ra đường làng.';

// Cue times (absolute seconds on the final timeline). Comment: what it is pinned to (word times from align.py / pauses from silencedetect).
export const Q = {
  // sheet changes, all inside the 0.30 s gaps between beats (H -> S -> V -> N -> C -> G are slides)
  slide12: [1.86, 2.12], slide23: [5.60, 5.86], slide34: [8.62, 8.88], slide45: [15.16, 15.42], slide56: [19.78, 20.04],
  flipA: [31.78, 32.28], flipAmid: 31.96, mo1: 31.96,            // collapse 31.78-31.96 (gap 31.82-32.12), the one mõ at 31.96, open 31.98-32.28
  flipB: [68.38, 68.88], flipBmid: 68.56,                         // collapse 68.38-68.56 (gap 68.42-68.72), open 68.58-68.88
  slide1415: [72.58, 72.84], rinse: [75.08, 75.56],
  // B1 (0-1.84): "Một cái đinh…" 0-0.40 ; pause ; "đi qua bảy phường." 0.97-1.67
  printY: [0.0, 0.35], printR: [0.2, 0.55], printG: [0.35, 0.7],
  hookPlaque: [0.15, 0.45], hookStamp: [0.45, 0.70], hookOff: 1.86, nail1: [0.10, 0.38], roofs1: [0.45, 0.80],
  gates1: [0.98, 1.08, 1.18, 1.28, 1.38, 1.48, 1.58],
  // B2 (2.14-5.58): "Làng Đình Sinh," 2.14-2.65 ; "năm ấy có bảy nghìn người." 2.98-3.98 ; "Cả làng thi nhau tách phường." 4.34-5.44
  villagePlaque: [2.26, 2.56], villageOff: 5.62, popIn: [3.00, 3.30], roofs2: [2.30, 2.60], signs2: [3.40, 3.70, 4.00, 4.50, 4.80, 5.10],
  walk2: [2.50, 2.95, 3.40, 3.85, 4.30, 4.75, 5.20, 5.45], carry2: [2.20, 2.50],
  // B3 (5.88-8.60): "Cái đinh có bảy công đoạn" 5.88-7.01 ; "mỗi công đoạn thành một phường." 7.40-8.44
  eachPlaque: [5.98, 6.28], eachOff: 8.62, gates3: [6.10, 6.24, 6.38, 6.52, 6.66, 6.80, 6.94], labels3: [7.46, 7.60, 7.74, 7.88, 8.02, 8.16, 8.30],
  // B4 (8.90-15.14): "Lúc hai phường:" 8.90-9.55 ; "thêm một lá thư," 9.60-10.30 ; "không sao." 10.30-10.88 ; "Bảy phường:" 11.54-12.00 ;
  //   "mỗi lần chuyển là một lá thư," 12.00-13.27 ; "một lần chờ," 13.46-14.22 ; "một tờ biên nhận." 14.43-14.99
  twoPlaque: [8.98, 9.28], twoOff: 11.40, g2L: [9.00, 9.25], g2R: [9.30, 9.55], run4: [9.75, 10.45], ok4: [10.50, 10.75],
  sevenPlaque: [11.56, 11.86], sevenOff: 15.14,
  rowG: [11.60, 11.66, 11.72, 11.78, 11.84, 11.90, 11.96], rowL: [12.74, 12.81, 12.88, 12.95, 13.02, 13.09, 13.16],
  rowH: [13.62, 13.69, 13.76, 13.83, 13.90, 13.97, 14.04], rowR: [14.50, 14.57, 14.64, 14.71, 14.78, 14.85, 14.92],
  // B5 (15.44-19.76): "Hôm phường tôi thép nghỉ," 15.44-16.43 ; "sáu phường kia đứng chờ." 16.73-17.71 ; "Bà Hai đặt một cái đinh," 18.01-19.0 ; "chờ hai ngày." 19.0-19.57
  haltPlaque: [15.52, 15.82], haltOff: 19.80, gates5: [15.50, 15.80], hai5: [15.60, 15.90], close5: [16.20, 16.45],
  hg5: [16.80, 16.95, 17.10, 17.25, 17.40, 17.55], bub5: [18.50, 18.80], sun5: [19.02, 19.30],
  // B6 (20.06-31.82): "Cụ Bá họp làng:" 20.06-20.6 ; "công đoạn nào luôn đi cùng nhau" 20.7-21.9 ; "thì gộp về phường rèn," 21.9-22.7 ; "làm trọn cái đinh." 23.09-23.9 ;
  //   "Chỉ tách những việc độc lập:" 24.23-25.12 ; "than cho cả làng," 25.36-26.15 ; "rèn," 26.25-26.6 ; "nồi," 26.78-27.0 ; "sửa xe." 27.2-27.5 ;
  //   "Cái giá:" 28.32-28.7 ; "các phường vẫn phải đặt hàng nhau" 28.8-30.14 ; "rèn cần than," 30.37-30.98 ; "xe cần đinh." 31.23-31.68
  mergePlaque: [20.16, 20.46], subIn: 24.24, mergeOff: 31.78, ba6: [20.16, 20.46], gates6: [20.80, 20.92, 21.04, 21.16, 21.28, 21.40, 21.52], squeeze: [22.05, 22.80],
  ren6: [22.84, 23.10], nail6: [23.30, 23.60], than6: [25.36, 25.66], renLbl: [26.20, 26.40], noi6: [26.80, 27.05], xe6: [27.20, 27.45],
  cost6: [28.34, 28.64], edges6: [28.90, 29.15, 29.40, 29.65], arr6a: [30.38, 30.64], arr6b: [31.24, 31.50],
  // B7 (32.12-38.28): "Trong hệ thống," 32.12-32.62 ; "mỗi phường ấy là một" 32.87-34.0 ; "microservice:" 34.0-34.86 ; "service nhỏ," 35.06-35.7 ; "chạy riêng," 35.98-36.42 ;
  //   "nói chuyện qua mạng," 36.68-37.29 ; "triển khai độc lập." 37.47-38.15
  ghostOff: [32.30, 33.50], microPlaque: [32.36, 32.66], svc7: [32.70, 32.95, 33.20, 33.45], red7: [34.10, 34.40], net7: [36.72, 36.90, 37.08, 37.26], ship7: [37.50, 37.80], out8: 38.50,
  // B8 (38.58-44.34): "Nhưng gọi qua mạng đắt hơn gọi trong cùng một chỗ." 38.58-40.51 ; "Chuỗi A gọi B," 40.89-41.7 ; "B gọi C càng dài," 41.95-42.98 ; "độ trễ càng cộng dồn." 43.22-44.22
  netPlaque: [38.70, 39.00], pairNet: [38.95, 39.25], pairLoc: [39.65, 39.95], cells8: [40.90, 41.0, 41.1, 41.2, 41.3, 41.4, 41.5], lblA: [41.04, 41.24], lblB: [41.38, 41.58], lblC: [42.26, 42.46],
  arrs8: [41.12, 41.5, 42.0, 42.3, 42.5, 42.7], hg8: [43.22, 43.32, 43.42, 43.52, 43.62, 43.72], big8: [43.86, 44.16], out9: 44.58,
  // B9 (44.64-50.64): "Lời gọi nào cũng có thể hỏng" 44.64-45.9 ; "vì bên kia không sẵn sàng —" 45.92-46.97 ; "partial failure." 47.38-48.09 ; "Hệ thống phải được thiết kế để chịu được." 48.83-50.49
  pfPlaque: [44.74, 45.04], pfSubIn: 47.38, cells9: [44.95, 45.15, 45.35, 45.55, 45.75], shut9: [46.15, 46.40], ring9: [46.55, 46.85], cut9: [47.05, 47.35], wait9: [47.60, 47.85], out10: 50.86,
  // B10 (50.94-55.58): "Mỗi service thêm là thêm việc" 50.94-52.1 ; "triển khai," 52.18-52.64 ; "theo dõi," 52.99-53.43 ; "xử lý lỗi" 53.57-54.15 ; "operational overhead." 54.34-55.39
  opsPlaque: [51.02, 51.32], svc10: [51.20, 51.40, 51.60, 51.80], deploy10: [52.30, 52.50, 52.70], deployChip: [52.30, 52.60], mon10: [53.05, 53.25, 53.45], monChip: [53.05, 53.35],
  err10: [53.62, 53.82, 54.02], errChip: [53.62, 53.92], out11: 55.80,
  // B11 (55.88-62.76): "Tách theo công đoạn thì các service" 55.88-57.3 ; "phải đổi cùng nhau," 57.4-58.14 ; "gọi nhau liên tục" 58.59-59.21 ; "dấu hiệu chúng nên là một." 59.49-60.77 ; "Hãy tách theo năng lực nghiệp vụ độc lập." 61.17-62.58
  noChip: [55.98, 56.28], cells11: [56.40, 56.50, 56.60, 56.70, 56.80, 56.90, 57.00], chat11: [57.40, 57.70, 58.0, 58.3, 58.6, 58.9], merge11: [59.50, 59.90], ren11: [59.50, 59.90], outA11: [59.40, 59.64],
  indep11: [61.20, 61.45, 61.70], yesChip: [61.18, 61.48], lbl11: [59.92, 61.24, 61.50, 61.76], out12: 62.90,
  // B12 (63.06-68.42): "Khác với làng ở chỗ:" 63.06-63.87 ; "mạng nhanh hơn người đưa tin rất nhiều." 64.25-65.63 ; "Nhưng một yêu cầu có thể đi qua rất nhiều lời gọi." 66.23-68.23
  diffPlaque: [63.16, 63.46], runner12: [63.45, 63.75], bolt12: [64.40, 64.65], fastChip: [64.70, 65.00], row12: [66.30, 66.50, 66.70, 66.90, 67.10, 67.30, 67.50], bolts12: [66.45, 66.65, 66.85, 67.05, 67.25, 67.45],
  chipB1: [66.30, 66.60], chipB2: [67.40, 67.70], ring12: [67.85, 68.15],
  // B13 (68.72-72.56): "Tách ra không tự làm việc đơn giản hơn." 68.72-70.19 ; "Nó chuyển một phần cái phức tạp ra đường làng." 70.6-72.41
  closing1: [68.94, 69.22], closing2: [69.62, 69.90], closing3: [70.62, 70.90], closing4: [71.50, 71.78], closingOff: 72.54, seal13: [71.90, 72.10],
  // B14 (72.86-75.02): "Nhưng rồi…" 72.86-73.21 ; "phường rèn đổi mẫu phiếu đặt hàng." 73.65-74.88
  nextPlaque: [72.96, 73.26], nextOff: 75.06, tease: [72.90, 73.20], hang14: [73.62, 73.92], hammer14: [74.20, 74.40, 74.60, 74.80],
  // wash to paper in the silence 75.08-75.62 ; then the outro beat 75.62-77.94 with the seal and both disclaimers
  sealEnd: [75.62, 75.82], disclaim: [75.62, 75.97], subOutroOff: 78.04,
};

// ---- sound events (foley + cues), exported through window.EV for mix.py ----
export function events() {
  const E = [], add = (t, type, o = {}) => { if (t != null && isFinite(t)) E.push({ t: +t.toFixed(3), type, ...o }); };
  const each = (arr, type, o = {}) => arr.forEach(t => add(t, type, o));
  // B1: silence for 0.1 s, then a zither note (mix.py); paper as the colours land; the plaque; the nail; seven gates one after another
  add(0.05, 'baren', { d: .45, v: .7 }); add(0.35, 'block', { v: .4 });
  add(Q.hookPlaque[0], 'slip', { v: .8 }); add(Q.hookStamp[0], 'seal', { v: .9 });
  add(0.3, 'wind', { d: 1.6, v: .15 }); add(Q.nail1[0], 'anvil', { v: .35 }); each(Q.gates1, 'block', { v: .32 });
  // B2: the village splits: roofs, the carriers cross, signs sprout
  add(Q.slide12[0], 'scroll', { d: .26, v: .45 });
  add(Q.villagePlaque[0], 'slip', { v: .7 }); add(Q.villagePlaque[1] + .1, 'seal', { v: .6 }); add(Q.roofs2[0], 'paper', { v: .3 });
  Q.walk2.filter((_, i) => i % 2 === 0).forEach(t => add(t, 'steps', { d: .3, v: .12 })); each(Q.signs2, 'block', { v: .4 });
  // B3: the seven gates, then their names
  add(Q.slide23[0], 'scroll', { d: .26, v: .45 });
  add(Q.eachPlaque[0], 'slip', { v: .7 }); each(Q.gates3, 'block', { v: .36 }); each(Q.labels3, 'tach', { v: .38 });
  // B4: two guilds - a letter crosses, all is well; seven guilds - letter, wait, receipt, seven times
  add(Q.slide34[0], 'scroll', { d: .26, v: .45 });
  add(Q.twoPlaque[0], 'slip', { v: .7 }); add(Q.g2L[0], 'block', { v: .4 }); add(Q.g2R[0], 'block', { v: .4 }); add(Q.run4[0], 'steps', { d: .6, v: .16 }); add(Q.ok4[0], 'tach', { v: .4 });
  add(Q.twoOff, 'wash', { d: .3, v: .3 }); add(Q.sevenPlaque[0], 'slip', { v: .7 });
  each(Q.rowG, 'block', { v: .22 }); each(Q.rowL, 'paper', { v: .16 }); each(Q.rowH, 'tach', { v: .2 }); each(Q.rowR, 'seal', { v: .2 });
  // B5: one gate is shut, six wait, bà Hai waits for her nail
  add(Q.slide45[0], 'scroll', { d: .26, v: .45 });
  add(Q.haltPlaque[0], 'slip', { v: .7 }); add(Q.gates5[0], 'block', { v: .4 }); add(Q.hai5[0], 'paper', { v: .3 }); add(Q.close5[0], 'lock', { v: .6 });
  each(Q.hg5, 'tach', { v: .24 }); add(Q.bub5[0], 'tach', { v: .38 }); each(Q.sun5, 'tach', { v: .3 });
  // B6: Cụ Bá's meeting: the seven gates squeeze into Rèn, the others stand apart, orders pass
  add(Q.slide56[0], 'scroll', { d: .26, v: .45 });
  add(Q.mergePlaque[0], 'slip', { v: .7 }); add(Q.ba6[0], 'paper', { v: .3 }); each(Q.gates6, 'block', { v: .28 });
  add(Q.squeeze[0], 'creak', { v: .4 }); add(Q.ren6[0], 'block', { v: .55 }); add(Q.nail6[0], 'anvil', { v: .4 });
  add(Q.subIn, 'slip', { v: .5 }); add(Q.than6[0], 'block', { v: .45 }); add(Q.noi6[0], 'block', { v: .45 }); add(Q.xe6[0], 'block', { v: .45 });
  add(Q.cost6[0], 'slip', { v: .55 }); each(Q.edges6, 'paper', { v: .3 }); add(Q.arr6a[0], 'pen', { d: .3, v: .35 }); add(Q.arr6b[0], 'pen', { d: .3, v: .35 });
  // B6 -> B7: the one mõ, then the paper is turned
  add(Q.flipA[0], 'flip', { d: .75, v: .8 }); add(Q.mo1, 'mo', { v: 1 });
  // B7: four services, one red, the network, one deployed on its own
  add(Q.microPlaque[0], 'slip', { v: .8 }); add(Q.microPlaque[1] + .1, 'seal', { v: .9 }); each(Q.svc7, 'block', { v: .4 }); add(Q.red7[0], 'dull', { v: .7 });
  each(Q.net7, 'pen', { d: .3, v: .3 }); add(Q.ship7[0], 'pen', { d: .3, v: .35 });
  // B8: network cost
  add(Q.out8, 'wash', { d: .3, v: .35 }); add(Q.netPlaque[0], 'slip', { v: .7 }); add(Q.pairNet[0], 'pen', { d: .4, v: .3 }); add(Q.pairLoc[0], 'tach', { v: .4 });
  each(Q.cells8, 'tach', { v: .22 }); each(Q.hg8, 'tach', { v: .2 }); add(Q.lblA[0], 'slip', { v: .35 }); add(Q.lblB[0], 'slip', { v: .35 }); add(Q.lblC[0], 'slip', { v: .35 }); add(Q.big8[0], 'dull', { v: .6 });
  // B9: partial failure
  add(Q.out9, 'wash', { d: .3, v: .35 }); add(Q.pfPlaque[0], 'slip', { v: .7 }); each(Q.cells9, 'tach', { v: .3 }); add(Q.shut9[0], 'lock', { v: .7 }); add(Q.ring9[0], 'dull', { v: .6 });
  add(Q.cut9[0], 'snap', { v: .5 }); each(Q.wait9, 'tach', { v: .3 });
  // B10: operational overhead
  add(Q.out10, 'wash', { d: .3, v: .35 }); add(Q.opsPlaque[0], 'slip', { v: .7 }); each(Q.svc10, 'block', { v: .35 });
  each(Q.deploy10, 'pen', { d: .25, v: .3 }); each(Q.mon10, 'tach', { v: .3 }); each(Q.err10, 'paper', { v: .3 });
  add(Q.deployChip[0], 'slip', { v: .4 }); add(Q.monChip[0], 'slip', { v: .4 }); add(Q.errChip[0], 'slip', { v: .4 });
  // B11: by step vs by capability
  add(Q.out11, 'wash', { d: .3, v: .35 }); add(Q.noChip[0], 'slip', { v: .6 }); each(Q.cells11, 'tach', { v: .2 }); each(Q.chat11, 'pen', { d: .25, v: .22 });
  add(Q.outA11[0], 'wash', { d: .3, v: .3 }); add(Q.merge11[0], 'dull', { v: .7 }); add(Q.yesChip[0], 'slip', { v: .6 }); each(Q.indep11, 'dull', { v: .5 });
  // B12: the network is fast, but there are very many calls
  add(Q.out12, 'wash', { d: .25, v: .3 }); add(Q.diffPlaque[0], 'slip', { v: .7 }); add(Q.runner12[0], 'paper', { v: .35 }); add(Q.bolt12[0], 'snap', { v: .45 }); add(Q.fastChip[0], 'slip', { v: .45 });
  each(Q.row12, 'tach', { v: .2 }); each(Q.bolts12, 'snap', { v: .2 }); add(Q.chipB1[0], 'slip', { v: .45 }); add(Q.chipB2[0], 'slip', { v: .45 }); add(Q.ring12[0], 'lock', { v: .6 });
  // B13: the sheet is turned back, the cartouche in four lines, the seal
  add(Q.flipB[0], 'flip', { d: .75, v: .8 });
  [Q.closing1, Q.closing2, Q.closing3, Q.closing4].forEach(w => add(w[0], 'slip', { v: .5 })); add(69.4, 'fire', { d: 2.8, v: .26 });
  add(Q.seal13[0], 'seal', { v: 1.1 });
  // B14: slide to the teaser, the new form is hung, the hammer
  add(Q.slide1415[0], 'scroll', { d: .26, v: .5 }); add(Q.nextPlaque[0], 'slip', { v: .7 }); add(Q.tease[0], 'paper', { v: .5 }); add(Q.hang14[0], 'block', { v: .45 });
  each(Q.hammer14, 'anvil', { v: .4 });
  // outro: the blank sheet, the seal and the two lines
  add(Q.rinse[0], 'wash', { d: .6, v: .6 }); add(Q.sealEnd[0], 'seal', { v: 1.25 }); add(Q.disclaim[0], 'slip', { v: .6 });
  return E;
}
