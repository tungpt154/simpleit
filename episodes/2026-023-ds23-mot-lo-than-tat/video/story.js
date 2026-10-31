// ds23 "Một lò than tắt, cả làng đứng chờ" — timeline (single source of truth for picture, subtitles, SRT and sound events).
//
// HOW THE TIMES WERE FIXED (same method as ds05-ds20):
//  1. Beat starts/durations: assets/audio/vo.vi/vo.json (symlinked as ./vo.json), TTS of script v2.1 (VieNeu-TTS v3 Turbo, Thanh Bình).
//     The VO is placed at 0.00 s and never cut or stretched. Beat 15 is the fixed series outro ("Follow kênh và ấn thích để không bỏ lỡ video mới!"),
//     kind "outro", 81.38-83.70 s. The picture ends at 2070 frames = 86.25 s (tail 2.55 s after the outro).
//  2. Inside a beat the storyboard only had syllable-proportional estimates. They were replaced by measurements on the real audio:
//     `ffmpeg silencedetect=noise=-38dB:d=0.1` on each beat_XX.wav gives every real pause, and tools/align.py (faster-whisper word timestamps; the words it
//     hears are NOT used - it mishears Vietnamese - only the times; the first word of a beat is smeared by the padding, so the pauses win) places the words between the pauses.
//     Values below are absolute seconds on the final timeline: measurements of this one TTS take; regenerate the VO -> redo them.
//  3. Nothing here was checked by ear; a human listen is still required (QA). English words in a Vietnamese voice ("cascading failure", "circuit breaker",
//     "Closed", "Open", "Half-Open", "fail fast", "fallback", "Follow", "video") are not judged here; "threads"/"connections"/"memory" are on screen only (the voice says luồng, kết nối, bộ nhớ).

export const FPS = 24;
export const DUR = 2070 / 24;       // 86.25 s = 2070 frames; VO ends 83.70, the tail after the outro is 2.55 s
export const VO_END = 83.70;
export const q8 = t => Math.floor(t * 8 + 1e-6) / 8;
export const q12 = t => Math.floor(t * 12 + 1e-6) / 12;

const VO = await (await fetch('vo.json')).json();
export const BEAT = {};            // BEAT[n] = {t0, t1, text}
for (const b of VO.beats) BEAT[b.beat] = { t0: b.start, t1: +(b.start + b.duration).toFixed(3), text: b.text };

// Subtitles: text copied from vo.json (chunks cut at punctuation or in a real pause), boundaries sit in the measured pauses. [t0, t1]
const sub = (id, beat, a, b, text) => ({ id, beat, t0: a, t1: b, text });
export const SUBS = [
  sub('sub_b1', 1, 0.00, 2.36, 'Một lò than tắt… và cả làng đứng chờ.'),
  sub('sub_b2a', 2, 2.70, 4.80, 'Làng Đình Sinh, năm ấy có bảy nghìn người.'),
  sub('sub_b2b', 2, 5.40, 7.50, 'Lò rèn bác Thiết giờ thành bốn phường:'),
  sub('sub_b2c', 2, 7.52, 9.00, 'than, rèn, nồi, sửa xe.'),
  sub('sub_b3a', 3, 9.32, 10.80, 'Sáng: phường than giao chậm.'),
  sub('sub_b3b', 3, 10.90, 13.20, 'Thợ phường rèn đứng ở cửa lò than, chờ.'),
  sub('sub_b4a', 4, 13.54, 15.00, 'Trưa: phường sửa xe chờ đinh,'),
  sub('sub_b4b', 4, 15.10, 16.30, 'bản lề của phường rèn.'),
  sub('sub_b5a', 5, 16.64, 17.95, 'Chiều: chợ không có hàng.'),
  sub('sub_b5b', 5, 18.10, 19.80, 'Bà Hai chờ xe, khách chờ bà.'),
  sub('sub_b5c', 5, 19.95, 21.66, 'Chỉ một lò than nguội — mà cả làng đứng.'),
  sub('sub_b6a', 6, 21.98, 23.98, 'Bác Thiết đặt một "cầu dao" ở cửa phường:'),
  sub('sub_b6b', 6, 24.00, 25.62, 'than trễ ba lần liền thì thôi không đặt,'),
  sub('sub_b6c', 6, 25.90, 27.30, 'khách hỏi thì báo ngay "tạm hết",'),
  sub('sub_b6d', 6, 27.62, 28.90, 'hoặc bán tạm dao rèn sẵn.'),
  sub('sub_b6e', 6, 29.15, 31.00, 'Qua một buổi, cho một người sang thử.'),
  sub('sub_b6f', 6, 31.15, 32.12, 'Than về thì đặt lại.'),
  sub('sub_b6g', 6, 32.30, 34.14, 'Cái giá: có khách bị từ chối sớm.'),
  sub('sub_b7a', 7, 34.52, 36.92, 'Trong hệ thống, chuyện này gọi là cascading failure —'),
  sub('sub_b7b', 7, 37.15, 37.94, 'lỗi dây chuyền.'),
  sub('sub_b8a', 8, 38.26, 39.12, 'Bên gọi phải chờ bên chậm,'),
  sub('sub_b8b', 8, 39.36, 40.72, 'trong lúc chờ vẫn giữ tài nguyên:'),
  sub('sub_b8c', 8, 40.78, 43.24, 'luồng, kết nối, bộ nhớ.'),
  sub('sub_b8d', 8, 43.44, 44.96, 'Cạn tài nguyên, cả phần không liên quan cũng hỏng theo.'),
  sub('sub_b9a', 9, 45.28, 46.76, 'Cầu dao ấy là circuit breaker.'),
  sub('sub_b9b', 9, 47.10, 48.90, 'Closed: gọi bình thường, đếm lỗi.'),
  sub('sub_b9c', 9, 49.28, 50.40, 'Lỗi quá ngưỡng thì Open:'),
  sub('sub_b9d', 9, 50.52, 51.90, 'từ chối ngay, không gọi nữa.'),
  sub('sub_b10a', 10, 52.22, 53.78, 'Hết thời gian chờ thì sang Half-Open:'),
  sub('sub_b10b', 10, 53.98, 55.14, 'cho vài yêu cầu đi thử.'),
  sub('sub_b10c', 10, 55.44, 56.38, 'Thành công thì đóng lại;'),
  sub('sub_b10d', 10, 56.62, 57.80, 'còn lỗi thì mở tiếp.'),
  sub('sub_b11a', 11, 58.12, 59.74, 'Báo "tạm hết" ngay gọi là fail fast —'),
  sub('sub_b11b', 11, 59.86, 61.10, 'lỗi sớm, rẻ,'),
  sub('sub_b11c', 11, 61.24, 62.30, 'thay vì chờ hết giờ.'),
  sub('sub_b11d', 11, 62.52, 64.98, 'Còn bán tạm dao rèn sẵn thay cho lỗi gọi là fallback.'),
  sub('sub_b12a', 12, 65.30, 66.20, 'Khác với làng ở chỗ:'),
  sub('sub_b12b', 12, 66.36, 67.70, 'không có bác Thiết nào đứng canh.'),
  sub('sub_b12c', 12, 68.10, 69.30, 'Cầu dao tự đếm lỗi,'),
  sub('sub_b12d', 12, 69.38, 71.00, 'tự đổi trạng thái theo ngưỡng đặt sẵn —'),
  sub('sub_b12e', 12, 71.04, 72.14, 'đặt sai thì ngắt oan,'),
  sub('sub_b12f', 12, 72.26, 73.38, 'hoặc mở lại quá vội.'),
  // beat 13 is shown as the vermilion cartouche (closing_line) instead of a subtitle slip: 73.80-77.34
  sub('sub_b14a', 14, 77.66, 79.04, 'Nhưng rồi… hôm ấy,'),
  sub('sub_b14b', 14, 79.08, 80.76, 'đội khuân vác chung bị phường than giữ hết.'),
  sub('sub_outro', 15, 81.38, 83.80, 'Follow kênh và ấn thích để không bỏ lỡ video mới!'),
];

// On-screen text variables (VI). Copied from the script column "On-screen" (only the pieces the script gives).
export const TXT = {
  hook_text: 'Một lò than tắt — cả làng đứng chờ',
  village_head: 'Làng Đình Sinh · 7.000 người',
  chain_row: 'Than → Rèn → Sửa xe → Chợ',
  morning_head: 'Sáng — phường rèn chờ than',
  noon_head: 'Trưa — phường sửa xe chờ rèn',
  eve_head: 'Chiều — chợ không có hàng',
  breaker_head: 'Cầu dao',
  breaker_s1: 'trễ 3 lần → ngừng đặt',
  breaker_s2: 'báo "tạm hết"',
  breaker_s3: '/ bán dao rèn sẵn',
  breaker_s4: 'thỉnh thoảng thử',
  tag_text: 'TẠM HẾT',
  casc_head: 'CASCADING FAILURE',
  casc_sub: 'lỗi dây chuyền',
  hold_head: 'bị giữ khi chờ',
  res_1: 'threads',
  res_2: 'connections',
  res_3: 'memory',
  cb_head: 'circuit breaker',
  st_closed: 'CLOSED',
  st_open: 'OPEN',
  st_half: 'HALF-OPEN',
  lbl_thresh: 'lỗi vượt ngưỡng',
  lbl_timeout: 'hết giờ',
  lbl_soldout: 'tạm hết',
  ff_name: 'fail fast',
  ff_val: '"tạm hết"',
  fb_name: 'fallback',
  fb_val: 'dao rèn sẵn',
  differs_head: 'KHÁC VỚI LÀNG',
  differs_a: 'tự động theo ngưỡng',
  differs_b: 'đặt sai thì ngắt oan',
  closing_line: 'Biết dừng sớm là cách để một chỗ hỏng không kéo cả làng hỏng theo.',
  next_ep: 'Tập sau: Một phường giữ hết người khuân vác',
  outro_line: 'Follow kênh và ấn thích để không bỏ lỡ video mới!',
  disclaimer_fiction: 'Làng Đình Sinh là làng hư cấu.',
  disclaimer_tts: 'Giọng đọc được tạo bằng TTS.',
};
// the closing cartouche is one variable printed in three lines (cut after "để" and after "kéo")
TXT.closing_1 = 'Biết dừng sớm là cách để'; TXT.closing_2 = 'một chỗ hỏng không kéo'; TXT.closing_3 = 'cả làng hỏng theo.';

// Cue times (absolute seconds on the final timeline). Comment: what it is pinned to (pauses from silencedetect, word order from align.py).
export const Q = {
  // sheet changes, all inside the 0.30 s gaps between beats (H -> S -> V -> N -> C -> G are slides)
  slide12: [2.42, 2.68], slide23: [9.04, 9.30], slide34: [13.26, 13.52], slide45: [16.36, 16.62], slide56: [21.70, 21.96],
  flipA: [34.16, 34.66], flipAmid: 34.34, mo1: 34.34,            // collapse 34.16-34.34 (gap 34.22-34.52), the one mõ at 34.34, open 34.36-34.66
  flipB: [73.40, 73.90], flipBmid: 73.58,                         // collapse 73.40-73.58, open 73.60-73.90
  slide1415: [77.38, 77.64], rinse: [80.80, 81.32],
  // B1 (0-2.4): "Một lò than tắt…" 0-0.59 ; pause ; "và cả làng đứng chờ." 1.23-2.24
  printY: [0.0, 0.35], printR: [0.2, 0.55], printG: [0.35, 0.7],
  hookPlaque: [0.15, 0.45], hookStamp: [0.45, 0.70], hookOff: 2.42, ppl1: [1.25, 1.34, 1.43, 1.52, 1.61, 1.70, 1.79, 1.88, 1.97, 2.06, 2.15],
  // B2 (2.7-9.02): "Làng Đình Sinh," 2.7-3.29 ; "năm ấy có bảy nghìn người." 3.64-4.71 ; "Lò rèn bác Thiết giờ thành bốn phường:" 5.49-7.36 ; "than," 7.56-7.9 ; "rèn," 8.09 ; "nồi," 8.38 ; "sửa xe." 8.62-8.87
  villagePlaque: [2.82, 3.12], villageOff: 9.04, popIn: [4.20, 4.50], bigForge: [2.90, 3.25], thiet2: [3.20, 3.50], roofs2: [3.65, 3.95, 4.25], strike2: [5.60, 5.95, 6.30, 6.65], bigOff: 7.50,
  ham2: [7.56, 8.09, 8.38, 8.62], mail2: [8.20, 8.40, 8.60, 8.80], slips2: [8.45, 8.62, 8.80], chainChip: [8.05, 8.35],
  // B3 (9.32-13.24): "Sáng:" 9.32-9.70 ; "phường than giao chậm." 10.0-10.55 ; "Thợ phường rèn đứng ở cửa lò than," 10.98-12.53 ; "chờ." 12.74-13.10
  morningPlaque: [9.42, 9.72], morningOff: 13.26, sun3: [9.40, 9.70], kiln3: [9.45, 9.80], carry3: [10.00, 10.30, 10.60, 10.90, 11.20, 11.50, 11.80, 12.10], hg3: [10.15, 10.45], worker3: [11.00, 11.30], sand3: [11.8, 12.3, 12.8], dots3: [12.76, 12.9, 13.04],
  // B4 (13.54-16.34): "Trưa:" 13.54-13.9 ; "phường sửa xe chờ đinh," 14.1-14.82 ; "bản lề của phường rèn." 15.14-16.15
  noonPlaque: [13.64, 13.94], noonOff: 16.38, sun4: [13.60, 13.90], forge4: [13.70, 14.0], cart4: [14.10, 14.40], worker4: [14.25, 14.55], bub4: [14.55, 14.85], nail4: [14.62, 14.90], hinge4: [15.20, 15.50], arr4: [15.60, 15.85], queue4: [15.80, 15.98, 16.14],
  // B5 (16.64-21.68): "Chiều:" 16.64-16.82 ; "chợ không có hàng." 17.12-17.76 ; "Bà Hai chờ xe," 18.19-18.95 ; "khách chờ bà." 19.14-19.65 ; "Chỉ một lò than nguội" 20.04-20.98 ; "mà cả làng đứng." 21.0-21.56
  evePlaque: [16.74, 17.04], eveOff: 21.72, sun5: [16.70, 17.0], hai5: [18.20, 18.50], cust5: [19.15, 19.30, 19.45], ring5: [20.92, 21.22], ppl5: [20.95, 21.05, 21.15, 21.25, 21.35, 21.45],
  // B6 (21.98-34.22): "Bác Thiết đặt một" 21.98-22.6 ; "cầu dao" 22.72-23.3 ; "ở cửa phường:" 23.3-23.9 ; "than trễ ba lần liền" 24.0-25.0 ; "thì thôi không đặt." 25.0-25.53 ;
  //   "Khách hỏi thì báo ngay "tạm hết"," 25.91-27.38 ; "hoặc bán tạm dao rèn sẵn." 27.65-28.77 ; "Qua một buổi," 29.19-29.72 ; "cho một người sang thử," 29.94-30.83 ; "Than về thì đặt lại." 31.19-32.01 ; "Cái giá: có khách bị từ chối sớm." 32.35-33.88
  breakerPlaque: [22.06, 22.36], breakerOff: 34.18, s1In: 24.00, s2In: 26.80, s3In: 27.90, s4In: 29.95,
  thiet6: [22.00, 22.30], dao6: [22.74, 23.04], fail6: [24.15, 24.50, 24.85], open6: 25.20, cust6: [25.92, 26.22], tag6: [26.95, 27.25], rack6: [27.95, 28.25], buy6: [28.45], sun6: [29.20, 29.50], young6: [29.95, 30.20], walk6: [30.15, 30.35, 30.55, 30.75, 30.95, 31.15], back6: 31.60, close6: 31.90, away6: [32.40, 32.62, 32.84, 33.06, 33.28, 33.50, 33.72],
  // B7 (34.52-37.96): "Trong hệ thống," 34.52-35.02 ; "chuyện này gọi là" 35.12-35.94 ; "cascading failure" 35.94-36.84 ; "lỗi dây chuyền." 37.17-37.78
  ghostOff: [34.54, 35.60], cascPlaque: [34.70, 35.00], box7: [34.75, 35.00, 35.25, 35.50], red7: [35.95, 36.30, 36.60, 36.88], subIn7: 37.17, out8: 38.02,
  // B8 (38.26-44.98): "Bên gọi phải chờ bên chậm," 38.26-39.07 ; "trong lúc chờ vẫn giữ tài nguyên:" 39.39-40.65 ; "luồng," 40.81-41.60 ; "kết nối," 41.75-42.18 ; "bộ nhớ." 42.63-43.17 ; "Cạn tài nguyên, cả phần không liên quan cũng hỏng theo." 43.46-44.84
  holdPlaque: [38.38, 38.68], callBox: [38.45, 38.75], callArr: [38.75, 39.00], slowBox: [38.80, 39.10], hg8: [39.05, 39.30], res8: [40.82, 41.76, 42.64], fill8: [41.30, 42.10, 43.00, 43.52, 43.80], redRes8: [43.50, 43.80], unrel8: [43.62, 43.92], crack8: [44.08, 44.36], out9: 45.02,
  // B9 (45.28-51.92): "Cầu dao ấy là circuit breaker." 45.28-46.71 ; "Closed:" 47.16-47.47 ; "gọi bình thường, đếm lỗi." 47.76-48.83 ; "Lỗi quá ngưỡng thì Open:" 49.31-50.30 ; "từ chối ngay," 50.55-51.10 ; "không gọi nữa." 51.27-51.76
  cbPlaque: [45.40, 45.70], flow9: [47.35, 47.65], flowOpen: 50.25, flowOut: 52.60, bigDao: [45.55, 45.85], bigDaoOff: 47.00, r1: [47.16, 47.44], dao1: [47.30, 47.55], cnt9: [48.40, 48.60, 48.80], thrChip: [49.45, 49.75], arr12: [49.65, 49.90], r2: [50.02, 50.30], redOpen: [50.12, 50.40], dao2: [50.20, 50.45], soldout: [50.60, 50.90], stopArr: [51.30, 51.58],
  // B10 (52.22-57.82): "Hết thời gian chờ thì sang Half-Open:" 52.22-53.70 ; "cho vài yêu cầu đi thử." 54.01-55.05 ; "Thành công thì đóng lại;" 55.47-56.29 ; "còn lỗi thì mở tiếp." 56.68-57.67
  timeoutChip: [52.45, 52.75], arr23: [52.65, 52.90], r3: [53.12, 53.40], redOpenOut: [52.95, 53.15], redHalf: [53.20, 53.46], lamp10: [54.05, 54.35], probe10: [54.50, 54.80, 55.10], okArr: [55.50, 55.80], redHalfOut: 55.45, redClosed: [55.70, 55.96], failArr: [56.70, 57.00], redClosedOut: 56.62, redOpen2: [56.90, 57.16], out11: 57.86,
  // B11 (58.12-65.0): "Báo "tạm hết" ngay" 58.12-58.74 ; "gọi là fail fast" 58.88-59.65 ; "lỗi sớm," 59.88-60.41 ; "rẻ," 60.73-61.01 ; "thay vì chờ hết giờ." 61.28-62.17 ; "Còn bán tạm dao rèn sẵn" 62.59-63.7 ; "thay cho lỗi" 63.7-64.2 ; "gọi là fallback." 64.2-64.81
  tag11: [58.28, 58.58], ffArr: [58.90, 59.15], ffChip: [59.15, 59.45], fastBar: [59.92, 60.22], slowBar: [61.30, 61.60], hg11: [61.65, 61.95], knife11: [62.68, 62.98], errTag11: [63.70, 63.95], fbArr: [64.00, 64.25], fbChip: [64.30, 64.60], out12: 65.05,
  // B12 (65.3-73.46): "Khác với làng ở chỗ:" 65.3-66.09 ; "không có bác Thiết nào đứng canh." 66.41-67.57 ; "Cầu dao tự đếm lỗi," 68.15-69.19 ; "tự đổi trạng thái theo ngưỡng đặt sẵn —" 69.41-70.86 ; "đặt sai thì ngắt oan," 71.09-72.04 ; "hoặc mở lại quá vội." 72.32-73.28
  diffPlaque: [65.38, 65.68], thiet12: [66.45, 66.75], x12: [67.10, 67.40], thietOut: 67.62, dao12: [65.50, 65.80], cnt12: [68.55, 68.85, 69.10], thresh12: [69.50, 69.80], trip12: 70.30, chipA12: [68.15, 68.45], chipB12: [71.09, 71.39], reset12: 71.15, mis12: [71.15, 71.45], ring12: [71.70, 72.00], hasty12: [72.35, 72.65], ring12b: [72.85, 73.15],
  // B13 (73.76-77.36): "Biết dừng sớm là cách để" 73.76-74.8 ; "một chỗ hỏng không kéo" 74.8-75.8 ; "cả làng hỏng theo." 75.8-76.4
  closing1: [73.80, 74.08], closing2: [74.86, 75.14], closing3: [75.82, 76.10], closingOff: 77.36, seal14: [76.45, 76.65], kiln13: [73.85, 74.15], forge13: [74.2, 74.5],
  // B14 (77.66-80.78): "Nhưng rồi…" 77.66-78.07 ; "hôm ấy," 78.37-78.76 ; "đội khuân vác chung bị phường than giữ hết." 79.10-80.60
  nextPlaque: [77.76, 78.06], nextOff: 80.80, tease: [77.76, 78.06], kiln15: [77.70, 78.00], porters15: Array.from({ length: 20 }, (_, i) => +(79.12 + i * 0.065).toFixed(3)), gran15: [77.90, 78.25],
  // wash to paper in the silence 80.78-81.38 ; then the outro beat 81.38-83.70 with the seal and both disclaimers
  sealEnd: [81.38, 81.58], disclaim: [81.38, 81.73], subOutroOff: 83.80,
};


// ---- sound events (foley + cues), exported through window.EV for mix.py ----
export function events() {
  const E = [], add = (t, type, o = {}) => { if (t != null && isFinite(t)) E.push({ t: +t.toFixed(3), type, ...o }); };
  const each = (arr, type, o = {}) => arr.forEach(t => add(t, type, o));
  const slipAt = (t, v = .6) => add(t, 'slip', { v });
  // B1: silence for 0.1 s, then a zither note (mix.py); paper as the colours land; the plaque; steam (soft); the people arrive in the line
  add(0.05, 'baren', { d: .45, v: .7 }); add(0.35, 'block', { v: .4 });
  slipAt(Q.hookPlaque[0], .8); add(Q.hookStamp[0], 'seal', { v: .9 });
  add(0.3, 'wind', { d: 2.0, v: .18 }); add(0.5, 'wash', { d: 1.6, v: .16 });
  Q.ppl1.forEach((t, i) => add(t, 'paper', { v: .22 + (i % 3) * .05 }));
  // B2: the forge is lit, the village cartouche, hammer on the anvil, the forge splits into four guilds, mailboxes, order slips
  add(Q.slide12[0], 'scroll', { d: .26, v: .45 });
  add(2.9, 'fire', { d: 4.6, v: .5 }); slipAt(Q.villagePlaque[0], .7); add(Q.villagePlaque[1] + .1, 'seal', { v: .6 });
  add(Q.bigForge[0], 'block', { v: .5 }); add(Q.thiet2[0], 'paper', { v: .3 }); each(Q.roofs2, 'block', { v: .3 });
  each(Q.strike2, 'anvil', { v: .45 }); slipAt(Q.popIn[0], .5);
  add(Q.bigOff, 'wash', { d: .3, v: .3 }); each(Q.ham2, 'block', { v: .5 }); Q.ham2.forEach(t => add(t + .1, 'paper', { v: .25 }));
  slipAt(Q.chainChip[0], .55); each(Q.mail2, 'tach', { v: .35 }); each(Q.slips2, 'paper', { v: .4 });
  // B3: morning, the coal is slow
  add(Q.slide23[0], 'scroll', { d: .26, v: .45 });
  slipAt(Q.morningPlaque[0], .7); add(Q.sun3[0], 'block', { v: .3 }); add(Q.kiln3[0], 'block', { v: .45 }); add(9.6, 'fire', { d: 3.4, v: .35 });
  Q.carry3.filter((_, i) => i % 2 === 0).forEach(t => add(t, 'steps', { d: .3, v: .1 })); add(Q.hg3[0], 'tach', { v: .4 }); add(Q.worker3[0], 'paper', { v: .3 });
  each(Q.sand3, 'drip', { v: .2 }); each(Q.dots3, 'tach', { v: .3 });
  // B4: noon, the cart hands wait at the forge door
  add(Q.slide34[0], 'scroll', { d: .26, v: .45 });
  slipAt(Q.noonPlaque[0], .7); add(Q.sun4[0], 'block', { v: .3 }); add(Q.forge4[0], 'block', { v: .45 }); add(Q.cart4[0], 'creak', { v: .45 });
  each(Q.queue4, 'paper', { v: .3 }); add(Q.bub4[0], 'tach', { v: .35 }); add(Q.nail4[0], 'tach', { v: .4 }); add(Q.hinge4[0], 'tach', { v: .4 });
  // B5: evening, the market is empty, the pull-back, the ring on the cold kiln
  add(Q.slide45[0], 'scroll', { d: .26, v: .45 });
  slipAt(Q.evePlaque[0], .7); add(Q.hai5[0], 'paper', { v: .3 }); each(Q.cust5, 'paper', { v: .3 }); add(Q.ring5[0], 'dull', { v: .6 }); each(Q.ppl5, 'paper', { v: .2 });
  add(19.9, 'wind', { d: 2.0, v: .15 });
  // B6: the knife switch
  add(Q.slide56[0], 'scroll', { d: .26, v: .45 });
  slipAt(Q.breakerPlaque[0], .7); add(Q.thiet6[0], 'paper', { v: .3 }); add(Q.dao6[0], 'lock', { v: .5 });
  each(Q.fail6, 'tach', { v: .4 }); each(Q.fail6, 'dull', { v: .3 });
  slipAt(Q.s1In, .4); add(Q.open6, 'lock', { v: .7 }); add(Q.open6 + .05, 'snap', { v: .25 });
  add(Q.cust6[0], 'paper', { v: .3 }); slipAt(Q.s2In, .4); add(Q.tag6[0], 'slip', { v: .55 }); add(Q.tag6[0] + .1, 'block', { v: .4 });
  slipAt(Q.s3In, .4); add(Q.rack6[0], 'block', { v: .4 }); add(Q.rack6[0] + .1, 'clink', { v: .25 });
  add(Q.sun6[0], 'tach', { v: .3 }); slipAt(Q.s4In, .4); add(Q.young6[0], 'paper', { v: .3 }); Q.walk6.filter((_, i) => i % 2 === 0).forEach(t => add(t, 'steps', { d: .3, v: .1 }));
  add(Q.back6, 'block', { v: .45 }); add(Q.back6 + .1, 'fire', { d: 2.0, v: .4 }); add(Q.close6, 'lock', { v: .7 }); Q.away6.filter((_, i) => i % 3 === 0).forEach(t => add(t, 'steps', { d: .25, v: .1 }));
  // B6 -> B7: the one mõ, then the paper is turned
  add(Q.flipA[0], 'flip', { d: .75, v: .8 }); add(Q.mo1, 'mo', { v: 1 });
  // B7: cascading failure
  slipAt(Q.cascPlaque[0], .8); add(Q.cascPlaque[1] + .1, 'seal', { v: .9 });
  each(Q.box7, 'tach', { v: .45 }); each(Q.box7.slice(1), 'pen', { d: .3, v: .25 }); each(Q.red7, 'dull', { v: .55 }); add(Q.red7[0] + .05, 'snap', { v: .3 });
  // B8: the caller waits; the resources run out
  add(Q.out8, 'wash', { d: .3, v: .35 });
  slipAt(Q.holdPlaque[0], .6); add(Q.callBox[0], 'block', { v: .4 }); add(Q.callArr[0], 'pen', { d: .3, v: .3 }); add(Q.slowBox[0], 'block', { v: .4 }); add(Q.hg8[0], 'tach', { v: .4 });
  each(Q.res8, 'tach', { v: .45 }); each(Q.fill8, 'block', { v: .3 }); add(Q.redRes8[0], 'dull', { v: .65 }); add(Q.unrel8[0], 'paper', { v: .45 }); add(Q.crack8[0], 'snap', { v: .55 });
  // B9: the switch, CLOSED, OPEN
  add(Q.out9, 'wash', { d: .3, v: .35 });
  slipAt(Q.cbPlaque[0], .7); add(Q.bigDao[0], 'lock', { v: .6 }); add(Q.bigDaoOff, 'wash', { d: .25, v: .25 });
  slipAt(Q.r1[0], .5); add(Q.dao1[0], 'lock', { v: .45 }); add(Q.flow9[0], 'slip', { v: .45 }); each(Q.cnt9, 'tach', { v: .35 });
  slipAt(Q.thrChip[0], .5); add(Q.arr12[0], 'pen', { d: .3, v: .3 }); slipAt(Q.r2[0], .5); add(Q.redOpen[0], 'dull', { v: .65 }); add(Q.dao2[0], 'lock', { v: .5 }); add(Q.flowOpen, 'lock', { v: .5 });
  slipAt(Q.soldout[0], .45); add(Q.stopArr[0], 'pen', { d: .3, v: .3 });
  // B10: HALF-OPEN
  add(Q.flowOut, 'wash', { d: .25, v: .3 });
  slipAt(Q.timeoutChip[0], .5); add(Q.arr23[0], 'pen', { d: .3, v: .3 }); slipAt(Q.r3[0], .5); add(Q.redHalf[0], 'dull', { v: .6 });
  add(Q.lamp10[0], 'paper', { v: .35 }); each(Q.probe10, 'tach', { v: .4 });
  add(Q.okArr[0], 'pen', { d: .3, v: .35 }); add(Q.redClosed[0], 'dull', { v: .55 }); add(Q.failArr[0], 'pen', { d: .3, v: .35 }); add(Q.redOpen2[0], 'dull', { v: .6 });
  // B11: fail fast / fallback
  add(Q.out11, 'wash', { d: .3, v: .35 });
  slipAt(Q.tag11[0], .6); add(Q.ffArr[0], 'pen', { d: .3, v: .3 }); slipAt(Q.ffChip[0], .5); add(Q.fastBar[0], 'pen', { d: .3, v: .3 }); add(Q.slowBar[0], 'pen', { d: .4, v: .3 }); add(Q.hg11[0], 'tach', { v: .4 });
  add(Q.knife11[0], 'block', { v: .5 }); add(Q.knife11[0] + .1, 'clink', { v: .3 }); slipAt(Q.errTag11[0], .5); add(Q.fbArr[0], 'pen', { d: .3, v: .3 }); slipAt(Q.fbChip[0], .5);
  // B12: nobody stands guard
  add(Q.out12, 'wash', { d: .25, v: .3 });
  slipAt(Q.diffPlaque[0], .7); add(Q.dao12[0], 'lock', { v: .4 }); add(Q.thiet12[0], 'paper', { v: .35 }); add(Q.x12[0], 'pen', { d: .35, v: .4 }); add(Q.thietOut, 'wash', { d: .25, v: .25 });
  slipAt(Q.chipA12[0], .5); each(Q.cnt12, 'tach', { v: .4 }); slipAt(Q.thresh12[0], .45); add(Q.trip12, 'lock', { v: .7 });
  slipAt(Q.chipB12[0], .5); add(Q.reset12, 'wash', { d: .2, v: .25 }); add(Q.reset12 + .1, 'lock', { v: .4 }); add(Q.mis12[1], 'lock', { v: .7 }); add(Q.ring12[0], 'dull', { v: .6 });
  add(Q.hasty12[0], 'lock', { v: .6 }); add(Q.hasty12[0] + .1, 'tach', { v: .4 }); add(Q.ring12b[0], 'dull', { v: .6 });
  // B13: the sheet is turned back, the cartouche, the seal
  add(Q.flipB[0], 'flip', { d: .75, v: .8 });
  slipAt(Q.closing1[0], .6); slipAt(Q.closing2[0], .5); slipAt(Q.closing3[0], .5); add(74.0, 'fire', { d: 2.8, v: .3 });
  add(Q.seal14[0], 'seal', { v: 1.1 });
  // B14: slide to the teaser, the kiln, the rice store, the porters sit down in rows
  add(Q.slide1415[0], 'scroll', { d: .26, v: .5 }); slipAt(Q.nextPlaque[0], .7); add(Q.kiln15[0], 'block', { v: .45 }); add(Q.gran15[0], 'block', { v: .4 });
  Q.porters15.filter((_, i) => i % 2 === 0).forEach(t => add(t, 'block', { v: .3 })); Q.porters15.filter((_, i) => i % 5 === 0).forEach(t => add(t, 'paper', { v: .25 }));
  // outro: the blank sheet, the seal and the two lines
  add(Q.rinse[0], 'wash', { d: .6, v: .6 }); add(Q.sealEnd[0], 'seal', { v: 1.25 }); add(Q.disclaim[0], 'slip', { v: .6 });
  return E;
}
