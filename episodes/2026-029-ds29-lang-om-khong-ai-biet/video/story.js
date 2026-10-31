// ds29 "Làng ốm mà không ai biết" — timeline (single source of truth for picture, subtitles, SRT and sound events).
//
// HOW THE TIMES WERE FIXED (same method as ds05-ds25):
//  1. Beat starts/durations: assets/audio/vo.vi/vo.json (symlinked as ./vo.json), TTS of script v2.1 (VieNeu-TTS v3 Turbo, Thanh Bình).
//     The VO is placed at 0.00 s and never cut or stretched. Beat 14 is the fixed series outro ("Follow kênh và ấn thích để không bỏ lỡ video mới!"),
//     kind "outro", 78.29-80.61 s. The picture ends at 1992 frames = 83.000 s (tail 2.39 s after the outro).
//  2. Inside a beat the storyboard only had syllable-proportional estimates. They were replaced by measurements on the real audio:
//     `ffmpeg silencedetect=noise=-38dB:d=0.1` on each beat_XX.wav gives every real pause; the phrase between two pauses is placed by those pauses; inside a phrase the words
//     are placed in proportion to their syllables. All cue times are written as `at(beat, seconds_inside_the_beat)`, so they follow vo.json if the VO is regenerated
//     (the pauses inside a beat would then have to be measured again).
//  3. Nothing here was checked by ear; a human listen is still required (QA). "observability", "metrics", "logs", "traces", "service", "Follow" are English words in a
//     Vietnamese voice (pronunciation.tsv: observability ok, metrics/logs ear-ok, traces ok; "service" is NOT in pronunciation.tsv).

export const FPS = 24;
export const DUR = 1992 / 24;       // 83.000 s = 1992 frames; VO ends 80.61, the tail after the outro is 2.39 s
export const VO_END = 80.61;
export const q8 = t => Math.floor(t * 8 + 1e-6) / 8;
export const q12 = t => Math.floor(t * 12 + 1e-6) / 12;

const VO = await (await fetch('vo.json')).json();
export const BEAT = {};            // BEAT[n] = {t0, t1, text}
for (const b of VO.beats) BEAT[b.beat] = { t0: b.start, t1: +(b.start + b.duration).toFixed(3), text: b.text };
const at = (n, d) => +(BEAT[n].t0 + d).toFixed(3);

// Subtitles: text copied from vo.json (chunks cut at punctuation or in a real pause), boundaries sit in the measured pauses. [t0, t1]
const sub = (id, beat, a, b, text) => ({ id, beat, t0: a, t1: b, text });
export const SUBS = [
  sub('sub_b1', 1, 0.00, 2.60, 'Đội tuần báo mọi thứ ổn… mà cả chợ đang chờ.'),
  sub('sub_b2a', 2, 2.94, 5.20, 'Làng Đình Sinh, năm ấy có chín nghìn rưỡi người.'),
  sub('sub_b2b', 2, 5.40, 6.76, 'Một sáng, chợ chậm hẳn.'),
  sub('sub_b3a', 3, 7.08, 8.06, 'Anh Tuần đi một vòng.'),
  sub('sub_b3b', 3, 8.40, 9.98, 'Lò rèn đỏ lửa, kho mở cửa,'),
  sub('sub_b3c', 3, 10.00, 10.72, 'bến đò có người.'),
  sub('sub_b3d', 3, 10.90, 12.10, 'Anh báo: "Mọi thứ ổn."'),
  sub('sub_b4a', 4, 12.42, 14.06, 'Nhưng bà Hai chờ gạo từ sáng tới trưa.'),
  sub('sub_b4b', 4, 14.54, 15.44, 'Không ai biết chậm ở đâu.'),
  sub('sub_b5a', 5, 15.76, 16.42, 'Thầy Phúc bảo:'),
  sub('sub_b5b', 5, 16.52, 18.06, 'làng cũng như người, phải bắt mạch đều.'),
  sub('sub_b5c', 5, 18.76, 19.52, 'Mỗi trạm đếm việc,'),
  sub('sub_b5d', 5, 19.69, 20.52, 'đo thời gian chờ.'),
  sub('sub_b5e', 5, 21.10, 22.05, 'Mỗi trạm ghi sổ trực:'),
  sub('sub_b5f', 5, 22.19, 23.08, 'chuyện gì, lúc nào.'),
  sub('sub_b5g', 5, 23.50, 25.06, 'Mỗi lá thư buộc một dải vải chàm,'),
  sub('sub_b5h', 5, 25.17, 26.10, 'qua trạm nào ghi lại.'),
  sub('sub_b5i', 5, 26.40, 27.97, 'Dân bắt đầu chờ lâu thì đánh trống.'),
  sub('sub_b5j', 5, 28.39, 28.92, 'Cái giá:'),
  sub('sub_b5k', 5, 29.19, 30.45, 'thêm việc ghi chép ở mọi trạm.'),
  sub('sub_b6a', 6, 30.87, 31.99, 'Lần theo dải vải chàm, thấy ngay:'),
  sub('sub_b6b', 6, 32.27, 33.97, 'thư nào cũng kẹt ở bến đò —'),
  sub('sub_b6c', 6, 34.18, 35.12, 'đò hỏng một mái chèo,'),
  sub('sub_b6d', 6, 35.33, 36.24, 'mỗi chuyến chở được nửa.'),
  sub('sub_b7a', 7, 36.80, 37.18, 'Trong hệ thống,'),
  sub('sub_b7b', 7, 37.53, 38.92, 'đây là observability —'),
  sub('sub_b7c', 7, 39.08, 39.77, 'khả năng quan sát:'),
  sub('sub_b7d', 7, 39.97, 41.26, 'hỏi được hệ thống từ bên ngoài'),
  sub('sub_b7e', 7, 41.26, 41.99, 'đang hỏng ở đâu,'),
  sub('sub_b7f', 7, 42.07, 42.52, 'vì sao.'),
  sub('sub_b8a', 8, 42.91, 43.47, 'Muốn hỏi được,'),
  sub('sub_b8b', 8, 43.62, 44.87, 'hệ thống phải tự phát tín hiệu.'),
  sub('sub_b8c', 8, 45.10, 45.64, 'Metrics:'),
  sub('sub_b8d', 8, 45.78, 46.62, 'số đo lúc chạy,'),
  sub('sub_b8e', 8, 46.75, 47.30, 'như bắt mạch.'),
  sub('sub_b8f', 8, 47.83, 48.30, 'Logs:'),
  sub('sub_b8g', 8, 48.39, 49.72, 'bản ghi sự kiện có thời điểm,'),
  sub('sub_b8h', 8, 49.84, 50.42, 'như sổ trực.'),
  sub('sub_b9a', 9, 50.81, 51.25, 'Traces:'),
  sub('sub_b9b', 9, 51.49, 53.38, 'đường đi của một yêu cầu qua nhiều service,'),
  sub('sub_b9c', 9, 53.55, 54.67, 'nhờ một mã chung đi kèm —'),
  sub('sub_b9d', 9, 55.00, 56.57, 'như dải vải chàm buộc theo lá thư.'),
  sub('sub_b10a', 10, 56.95, 58.80, 'Ít nhất nên đo bốn thứ — bốn tín hiệu vàng:'),
  sub('sub_b10b', 10, 58.98, 60.17, 'thời gian chờ, lượng việc,'),
  sub('sub_b10c', 10, 60.45, 61.05, 'tỉ lệ lỗi,'),
  sub('sub_b10d', 10, 61.26, 61.92, 'và mức đầy.'),
  sub('sub_b10e', 10, 62.27, 63.87, 'Và đánh trống theo triệu chứng người dùng thấy —'),
  sub('sub_b10f', 10, 64.03, 65.32, 'không phải chỉ vì một lò nóng.'),
  sub('sub_b11a', 11, 65.89, 66.78, 'Khác với làng ở chỗ:'),
  sub('sub_b11b', 11, 67.08, 67.92, 'máy không than ốm.'),
  sub('sub_b11c', 11, 68.23, 69.92, '"Còn trả lời" chưa có nghĩa là phục vụ tốt —'),
  sub('sub_b11d', 11, 70.22, 72.07, 'và máy chỉ kể những gì đã cài cho nó ghi.'),
  // beat 12 is shown as the vermilion cartouche (closing_line, three lines printed one after another) instead of a subtitle slip: 72.55-75.37
  sub('sub_b13a', 13, 75.69, 76.27, 'Nhưng rồi…'),
  sub('sub_b13b', 13, 76.52, 77.72, 'đêm ấy, kho lương cháy.'),
  sub('sub_outro', 14, 78.29, 80.71, 'Follow kênh và ấn thích để không bỏ lỡ video mới!'),
];

// On-screen text variables (VI). Copied from the script column "On-screen" (only the pieces the script gives).
export const TXT = {
  hook_text: '“Mọi thứ ổn!” — cả chợ đang chờ',
  village_head: 'Làng Đình Sinh · 9.500 người',
  market_head: 'Chợ chậm hẳn',
  walk_head: 'Đi một vòng: nhà nào cũng sáng đèn',
  wait_head: 'Ai cũng thấy chậm — không ai biết ở đâu',
  p_r1: 'Bắt mạch', p_r2: 'Sổ trực', p_r3: 'Dải vải chàm theo thư', p_r4: 'Đánh trống khi dân chờ lâu',
  route_head: 'Lần theo dải vải chàm',
  route_sub: '→ kẹt ở bến đò',
  obs_head: 'OBSERVABILITY',
  obs_sub: 'khả năng quan sát',
  chip_ask: 'hỏng ở đâu, vì sao?',
  signal_head: 'tự phát tín hiệu',
  lbl_metrics: 'metrics', lbl_logs: 'logs',
  chip_metrics: '= số đo',
  chip_logs_1: '= sự kiện', chip_logs_2: '+ thời điểm',
  traces_head: 'traces',
  traces_sub: 'đường đi của một yêu cầu',
  trace_id: 'trace_id',
  chip_traceid: ' đi kèm yêu cầu',
  golden_head: 'Bốn tín hiệu vàng',
  lbl_latency: 'latency', lbl_traffic: 'traffic', lbl_errors: 'errors', lbl_saturation: 'saturation',
  differs_head: 'KHÁC VỚI LÀNG',
  differs_a: '“còn trả lời” ≠ khoẻ',
  differs_b_1: 'không cài trước thì', differs_b_2: 'không có gì để xem',
  lbl_200: '200 OK',
  closing_1: 'Không đo thì chỉ đoán.', closing_2: 'Mà làng càng đông,', closing_3: 'đoán sai càng đắt.',
  next_ep: 'Tập sau: Đêm kho lương cháy',
  outro_line: 'Follow kênh và ấn thích để không bỏ lỡ video mới!',
  disclaimer_fiction: 'Làng Đình Sinh là làng hư cấu.',
  disclaimer_tts: 'Giọng đọc được tạo bằng TTS.',
};
TXT.closing_line = TXT.closing_1 + ' ' + TXT.closing_2 + ' ' + TXT.closing_3;

// Cue times (absolute seconds on the final timeline).
const B = n => BEAT[n].t0;
export const Q = {
  // sheet changes, all inside the 0.30 s gaps between beats
  slide12: [2.66, 2.92], slide23: [6.80, 7.06], slide34: [12.14, 12.40], slide45: [15.48, 15.74], slideP12: [20.56, 20.84], slideP23: [26.10, 26.38], slideP34: [28.92, 29.18], slide5R: [30.59, 30.85],
  flipA: [36.25, 36.75], flipAmid: 36.43, mo1: 36.43,            // collapse 36.25-36.43 (gap 36.31-36.61), the one mõ at 36.43, open 36.45-36.75
  flipB: [72.07, 72.57], flipBmid: 72.25,                         // collapse 72.07-72.25, open 72.27-72.57
  slideKT: [75.41, 75.67], rinse: [77.75, 78.23],
  // B1 (0-2.64): "Đội tuần báo mọi thứ ổn…" 0-1.07 ; "mà cả chợ đang chờ." 1.51-2.48
  printY: [0.0, 0.35], printR: [0.2, 0.55], printG: [0.35, 0.7],
  hookPlaque: [0.15, 0.45], hookStamp: [0.45, 0.70], hookOff: 2.62, anh1: [0.28, 0.58], stall1: [0.34, 0.64], queue1: [0.60, 0.80, 1.00, 1.55, 1.75, 1.95], glass1: [1.51, 1.81],
  // B2 (2.94-6.78): "Làng Đình Sinh," 2.94-3.47 ; "năm ấy có chín nghìn rưỡi người." 3.77-5.13 ; "Một sáng," 5.43-5.89 ; "chợ chậm hẳn." 6.07-6.58
  villagePlaque: [3.04, 3.34], villageOff: 5.30, popIn: [4.0, 4.3], marketPlaque: [5.34, 5.64], marketOff: 6.78,
  roofs2: [3.06, 3.36], stall2: [3.4, 3.7], hai2: [3.55, 3.85], cust2: [3.95, 4.35, 4.75, 5.15], glass2: [6.07, 6.37],
  // B3 (7.08-12.12): "Anh Tuần đi một vòng." 7.08-7.98 ; "Lò rèn đỏ lửa," 8.42-9.18 ; "kho mở cửa," 9.32-9.93 ; "bến đò có người." 10.03-10.63 ; "Anh báo:" 10.91-11.28 ; "Mọi thứ ổn." 11.47-11.99
  walkPlaque: [7.16, 7.46], walkOff: 12.12, rope3: [7.20, 7.50], anhWalk: [7.10, 8.30, 9.20, 10.20, 10.90], forge3: [7.55, 7.85], kho3: [7.75, 8.05], ben3: [7.95, 8.25], lamp3: [8.42, 9.32, 10.03], ok3: [8.62, 9.50, 10.20], big3: [11.47, 11.77],
  // B4 (12.42-15.46): "Nhưng bà Hai chờ gạo từ sáng tới trưa." 12.42-14.00 ; "Không ai biết chậm ở đâu." 14.56-15.33
  waitPlaque: [12.52, 12.82], waitOff: 15.46, sun4: [12.42, 14.06], stall4: [12.50, 12.80], hai4: [12.60, 12.90], glass4: [13.00, 13.30], vill4: [13.45, 13.85, 14.25], q4: [14.56, 14.86, 15.16],
  // B5 (15.76-30.57)
  pPlaque: [15.84, 16.14], pRows: [15.90, 21.12, 23.52, 26.42], pOff: 30.50,
  //   P1: "Thầy Phúc bảo:" 15.76-16.31 ; "làng cũng như người, phải bắt mạch đều." 16.54-18.00 ; "Mỗi trạm đếm việc," 18.78-19.44 ; "đo thời gian chờ." 19.71-20.45
  phuc1: [15.80, 16.10], map1: [16.0, 16.3], hand1: [16.54, 16.84], ecg1: [17.0, 17.3, 17.6, 17.9], booth1: [18.60, 18.90], tally1: [18.78, 19.0, 19.2, 19.4], glass1b: [19.71, 20.01],
  //   P2: "Mỗi trạm ghi sổ trực:" 21.12-21.99 ; "chuyện gì, lúc nào." 22.21-23.02 ; "Mỗi lá thư buộc một dải vải chàm," 23.52-25.00 ; "qua trạm nào ghi lại." 25.19-26.04
  boothP2: [20.92, 21.04, 21.16], bookP2: [21.12, 21.34, 21.56], penP2: [22.21, 22.45, 22.69], rowsBook: [22.21, 22.50, 22.79, 23.08], clockP2: [22.75, 23.0], letterP2: [23.52, 23.82], passP2: [25.19, 25.55, 25.90],
  //   P3: "Dân bắt đầu chờ lâu thì đánh trống." 26.42-27.91 ; "Cái giá:" 28.41-28.85 ; "thêm việc ghi chép ở mọi trạm." 29.21-30.39
  anhP3: [26.20, 26.50], trongP3: [26.30, 26.60], villP3: [26.45, 26.75], glassP3: [26.60, 27.80], hitP3: [27.45, 28.95], penP4: [29.21, 29.55, 29.90], rowsP4: [29.21, 29.42, 29.63, 29.84, 30.05, 30.26],
  // B6 (30.87-36.31): "Lần theo dải vải chàm, thấy ngay:" 30.87-31.95 ; "thư nào cũng kẹt ở bến đò" 32.29-33.91 ; "đò hỏng một mái chèo," 34.20-35.06 ; "mỗi chuyến chở được nửa." 35.35-36.17
  routePlaque: [30.95, 31.25], routeOff: 36.25, boothR: [30.92, 31.10], benR: [31.30, 31.60], trail: [31.0, 31.35, 31.7, 32.05, 32.4, 32.75], pileR: [32.60, 32.85, 33.10], ringR: [32.95, 33.35], ringOar: [34.30, 34.70], ringOff: 35.30, loadR: [35.40, 35.75],
  // back ---------------------------------------------------------------------------------------------------------------------------------
  // B7 (36.61-42.61): "Trong hệ thống," 36.61-37.11 ; "đây là observability" 37.55-38.85 ; "khả năng quan sát:" 39.10-39.71 ; "hỏi được hệ thống từ bên ngoài đang hỏng ở đâu," 39.99-41.92 ; "vì sao." 42.09-42.46
  ghostOff: [36.46, 37.60], obsPlaque: [36.80, 37.10], subIn7: 39.10, bound7: [36.95, 37.25], svc7: [37.00, 37.18, 37.36, 37.54, 37.72, 37.90], arr7: [37.30, 37.48, 37.66, 37.84, 38.02], eye7: [39.99, 40.29], look7: [40.40, 40.70], ask7: [40.85, 41.15], ring7: [41.30, 41.60], chipAsk: [42.07, 42.35], out8: 42.60,
  // B8 (42.91-50.51)
  sigPlaque: [42.95, 43.25], svc8: [43.00, 43.30], emit8: [43.64, 43.94], lblMetrics: [45.12, 45.42], chart8: [45.20, 45.50], chipMetrics: [45.80, 46.10], hand8: [46.77, 47.07],
  lblLogs: [47.85, 48.15], logs8: [48.41, 48.9, 49.35], chipLogs: [48.95, 49.25], book8: [49.86, 50.16], out9: 50.62,
  // B9 (50.81-56.65)
  tracesPlaque: [50.85, 51.15], subIn9: 51.51, svc9: [50.95, 51.15, 51.35, 51.55], arr9: [51.20, 51.40, 51.60], path9: [51.55, 53.30], tags9: [53.57, 53.75, 53.93, 54.11], chipId: [54.30, 54.60], span9: [51.75, 52.25, 52.75, 53.25], letter9: [55.00, 55.30], out10: 56.75,
  // B10 (56.95-65.59)
  goldPlaque: [57.00, 57.30], frame10: [57.35, 57.60, 57.85, 58.10], cell10: [58.55, 59.00, 60.45, 61.26], drum10: [62.29, 62.59], hit10: [62.35, 63.7], wait10: [62.95, 63.25], ring10: [63.30, 63.65], forge10: [64.05, 64.35], x10: [64.45, 64.75], out11: 65.75,
  // B11 (65.89-72.13): "Khác với làng ở chỗ:" 65.89-66.72 ; "máy không than ốm." 67.10-67.85 ; "“Còn trả lời” chưa có nghĩa là phục vụ tốt —" 68.25-69.84 ; "và máy chỉ kể những gì đã cài cho nó ghi." 70.24-72.01
  diffPlaque: [65.95, 66.25], lantern11: [66.20, 66.50], mach11: [66.45, 66.75], bubble11: [67.12, 67.42], chip200: [68.25, 68.55], glass11: [68.55, 68.85], ring11: [69.05, 69.35], cardA: [68.80, 69.10], rowAOut: 70.05, inst11: [70.24, 70.54], emit11: [70.60, 70.9], ghost11: [71.0, 71.3], cardB: [71.2, 71.5],
  // B12 (72.43-75.39): "Không đo thì chỉ đoán." 72.43-73.26 ; "Mà làng càng đông," 73.53-74.36 ; "đoán sai càng đắt." 74.54-75.20
  closing1: [72.56, 72.84], closing2: [73.54, 73.82], closing3: [74.54, 74.82], closingOff: 75.37, seal12: [74.95, 75.15], gate12: [72.30, 72.60], stall12: [72.40, 72.7], boat12: [72.50, 72.8], cust12: [72.7, 72.95, 73.2],
  // B13 (75.69-77.69): "Nhưng rồi…" 75.69-76.18 ; "đêm ấy, kho lương cháy." 76.54-77.56
  nextPlaque: [75.80, 76.10], nextOff: 77.73, tease: [75.78, 76.08], moon13: [76.54, 76.84], flame13: [76.90, 77.10, 77.30], drum13: [77.20, 77.50],
  // rinse in the silence 77.75-78.23, then the outro beat 78.29-80.61 with the seal and both disclaimers
  sealEnd: [78.29, 78.49], disclaim: [78.29, 78.64], subOutroOff: 80.71,
};

// ---- sound events (foley + cues), exported through window.EV for mix.py ----
export function events() {
  const E = [], add = (t, type, o = {}) => { if (t != null && isFinite(t)) E.push({ t: +t.toFixed(3), type, ...o }); };
  const each = (arr, type, o) => arr.forEach(t => add(t, type, o));
  // B1: silence for 0.1 s, then a zither note (mix.py); paper as the colours land; the plaque; crowd murmur
  add(0.05, 'baren', { d: .45, v: .7 }); add(0.35, 'block', { v: .4 });
  add(Q.hookPlaque[0], 'slip', { v: .8 }); add(Q.hookStamp[0], 'seal', { v: .9 }); add(Q.anh1[0], 'paper', { v: .3 }); add(Q.stall1[0], 'block', { v: .4 });
  add(0.3, 'crowd', { d: 2.2, v: .4 }); each(Q.queue1, 'paper', { v: .22 });
  // B2
  add(Q.slide12[0], 'scroll', { d: .26, v: .45 }); add(Q.villagePlaque[0], 'slip', { v: .7 }); add(Q.villagePlaque[1] + .1, 'seal', { v: .6 });
  add(Q.roofs2[0], 'block', { v: .35 }); add(Q.stall2[0], 'block', { v: .4 }); add(Q.hai2[0], 'paper', { v: .3 }); each(Q.cust2, 'paper', { v: .25 });
  add(Q.marketPlaque[0], 'slip', { v: .6 }); add(Q.glass2[0], 'tach', { v: .4 });
  // B3
  add(Q.slide23[0], 'scroll', { d: .26, v: .45 }); add(Q.walkPlaque[0], 'slip', { v: .7 }); add(Q.rope3[0], 'paper', { v: .3 });
  add(Q.forge3[0], 'block', { v: .4 }); add(Q.kho3[0], 'block', { v: .35 }); add(Q.ben3[0], 'block', { v: .35 });
  add(8.45, 'hammer', { v: .5 }); each(Q.lamp3, 'tach', { v: .35 }); each(Q.ok3, 'pen', { d: .3, v: .25 }); add(Q.big3[0], 'slip', { v: .5 });
  // B4
  add(Q.slide34[0], 'scroll', { d: .26, v: .45 }); add(Q.waitPlaque[0], 'slip', { v: .7 }); add(Q.stall4[0], 'block', { v: .4 }); add(Q.hai4[0], 'paper', { v: .3 }); add(Q.glass4[0], 'tach', { v: .4 });
  each(Q.vill4, 'paper', { v: .3 }); each(Q.q4, 'slip', { v: .3 });
  // B5
  add(Q.slide45[0], 'scroll', { d: .26, v: .45 }); add(Q.pPlaque[0], 'slip', { v: .7 }); add(Q.phuc1[0], 'paper', { v: .3 }); add(Q.map1[0], 'block', { v: .4 }); add(Q.hand1[0], 'pulse', { v: .5 });
  each(Q.ecg1, 'pulse', { v: .35 }); add(Q.booth1[0], 'block', { v: .4 }); each(Q.tally1, 'tach', { v: .35 }); add(Q.glass1b[0], 'tach', { v: .4 });
  add(Q.slideP12[0], 'scroll', { d: .26, v: .45 });
  each(Q.boothP2, 'block', { v: .35 }); each(Q.bookP2, 'slip', { v: .35 }); each(Q.penP2, 'pen', { d: .3, v: .3 }); each(Q.rowsBook, 'tach', { v: .35 });
  add(Q.letterP2[0], 'paper', { v: .4 }); each(Q.passP2, 'pen', { d: .3, v: .3 });
  add(Q.slideP23[0], 'scroll', { d: .26, v: .45 }); add(Q.anhP3[0], 'paper', { v: .3 }); add(Q.trongP3[0], 'block', { v: .45 }); add(Q.villP3[0], 'paper', { v: .3 });
  for (let t = Q.hitP3[0]; t < Q.hitP3[1]; t += .5) add(t, 'dull', { v: .7 });
  add(Q.slideP34[0], 'scroll', { d: .26, v: .45 }); each(Q.penP4, 'pen', { d: .3, v: .3 }); each(Q.rowsP4, 'tach', { v: .3 });
  // B6
  add(Q.slide5R[0], 'scroll', { d: .26, v: .45 }); add(Q.routePlaque[0], 'slip', { v: .7 }); each(Q.boothR, 'block', { v: .35 }); add(Q.benR[0], 'water', { d: 1.6, v: .5 });
  each(Q.trail, 'tach', { v: .3 }); each(Q.pileR, 'paper', { v: .3 }); add(Q.ringR[0], 'dull', { v: .6 }); add(Q.ringOar[0], 'snap', { v: .5 }); add(Q.loadR[0], 'paper', { v: .3 });
  // the one mõ, then the paper is turned
  add(Q.flipA[0], 'flip', { d: .75, v: .8 }); add(Q.mo1, 'mo', { v: 1 });
  // B7
  add(Q.obsPlaque[0], 'slip', { v: .8 }); add(Q.obsPlaque[1] + .1, 'seal', { v: .9 }); add(Q.bound7[0], 'block', { v: .4 }); each(Q.svc7, 'tach', { v: .28 }); add(Q.subIn7, 'slip', { v: .4 });
  add(Q.eye7[0], 'block', { v: .4 }); add(Q.look7[0], 'pen', { d: .3, v: .3 }); add(Q.ask7[0], 'slip', { v: .35 }); add(Q.ring7[0], 'dull', { v: .6 }); add(Q.chipAsk[0], 'slip', { v: .45 });
  // B8
  add(Q.out8, 'wash', { d: .3, v: .35 }); add(Q.sigPlaque[0], 'slip', { v: .7 }); add(Q.svc8[0], 'block', { v: .4 }); add(Q.emit8[0], 'pen', { d: .3, v: .3 });
  add(Q.lblMetrics[0], 'slip', { v: .45 }); add(Q.chart8[0], 'block', { v: .35 }); add(Q.chipMetrics[0], 'slip', { v: .45 }); add(Q.hand8[0], 'pulse', { v: .5 });
  add(Q.lblLogs[0], 'slip', { v: .45 }); each(Q.logs8, 'tach', { v: .35 }); add(Q.chipLogs[0], 'slip', { v: .45 }); add(Q.book8[0], 'block', { v: .4 });
  // B9
  add(Q.out9, 'wash', { d: .3, v: .35 }); add(Q.tracesPlaque[0], 'slip', { v: .7 }); each(Q.svc9, 'tach', { v: .3 }); add(Q.path9[0], 'pen', { d: .3, v: .3 }); add(Q.path9[1], 'pen', { d: .3, v: .3 });
  each(Q.tags9, 'tach', { v: .35 }); each(Q.span9, 'block', { v: .3 }); add(Q.chipId[0], 'slip', { v: .45 }); add(Q.letter9[0], 'paper', { v: .35 });
  // B10
  add(Q.out10, 'wash', { d: .3, v: .35 }); add(Q.goldPlaque[0], 'slip', { v: .7 }); each(Q.frame10, 'block', { v: .3 }); each(Q.cell10, 'tach', { v: .4 });
  add(Q.drum10[0], 'block', { v: .45 }); for (let t = Q.hit10[0]; t < Q.hit10[1]; t += .5) add(t, 'dull', { v: .5 });
  add(Q.wait10[0], 'paper', { v: .3 }); add(Q.ring10[0], 'dull', { v: .6 }); add(Q.forge10[0], 'block', { v: .35 }); add(Q.x10[0], 'snap', { v: .4 });
  // B11
  add(Q.out11, 'wash', { d: .3, v: .35 }); add(Q.diffPlaque[0], 'slip', { v: .7 }); add(Q.lantern11[0], 'paper', { v: .3 }); add(Q.mach11[0], 'block', { v: .4 }); add(Q.bubble11[0], 'pen', { d: .3, v: .3 });
  add(Q.chip200[0], 'slip', { v: .45 }); add(Q.rowAOut, 'wash', { d: .3, v: .3 }); add(Q.glass11[0], 'tach', { v: .4 }); add(Q.ring11[0], 'dull', { v: .6 }); add(Q.cardA[0], 'slip', { v: .45 });
  add(Q.inst11[0], 'block', { v: .4 }); add(Q.emit11[0], 'pen', { d: .3, v: .3 }); add(Q.ghost11[0], 'wash', { d: .4, v: .25 }); add(Q.cardB[0], 'slip', { v: .45 });
  // B12: the sheet is turned back, the cartouche, the seal
  add(Q.flipB[0], 'flip', { d: .75, v: .8 }); add(Q.gate12[0], 'block', { v: .4 }); add(Q.stall12[0], 'block', { v: .35 }); add(Q.boat12[0], 'water', { d: 1.6, v: .4 }); each(Q.cust12, 'paper', { v: .25 });
  add(Q.closing1[0], 'slip', { v: .6 }); add(Q.closing2[0], 'slip', { v: .5 }); add(Q.closing3[0], 'slip', { v: .5 }); add(73.6, 'wind', { d: 1.6, v: .25 }); add(Q.seal12[0], 'seal', { v: 1.1 });
  // B13: slide to the teaser: plaque, the granary, the moon, flames, the drum
  add(Q.slideKT[0], 'scroll', { d: .26, v: .5 }); add(Q.nextPlaque[0], 'slip', { v: .7 }); add(Q.tease[0], 'block', { v: .5 }); add(Q.moon13[0], 'slip', { v: .35 });
  each(Q.flame13, 'fire', { d: 1.6, v: .4 }); add(Q.drum13[0], 'dull', { v: .6 }); add(Q.drum13[0] + .3, 'dull', { v: .5 });
  // outro: the blank sheet, the seal and the two lines
  add(Q.rinse[0], 'wash', { d: .6, v: .6 }); add(Q.sealEnd[0], 'seal', { v: 1.25 }); add(Q.disclaim[0], 'slip', { v: .6 });
  return E;
}
