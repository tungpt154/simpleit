// ds18 "Bảng vừa xoá, cả chợ ùa vào kho" — timeline (single source of truth for picture, subtitles, SRT and sound events).
//
// HOW THE TIMES WERE FIXED (same method as ds05-ds16):
//  1. Beat starts/durations: assets/audio/vo.vi/vo.json (symlinked as ./vo.json), TTS of script v2.1 (VieNeu-TTS v3 Turbo, Thanh Bình).
//     The VO is placed at 0.00 s and never cut or stretched. Beat 15 is the fixed series outro ("Follow kênh và ấn thích để không bỏ lỡ video mới!"),
//     kind "outro", 78.18-80.50 s. The picture ends at 1992 frames = 83.000 s (tail 2.50 s after the outro).
//  2. Inside a beat the storyboard only had syllable-proportional estimates. They were replaced by measurements on the real audio:
//     `ffmpeg silencedetect=noise=-38dB:d=0.1` on each beat_XX.wav gives every real pause (commas, colons, dashes, full stops); a(n, x) below = beat start + x seconds in that beat.
//     tools/align.py (faster-whisper word timestamps) was run too, but Whisper mis-hears this voice in several beats, so the pauses are what the cues are pinned to.
//  3. Nothing here was checked by ear; a human listen is still required (QA). "cache", "miss", "expire", "database", "request coalescing", "refresh-ahead", "TTL jitter",
//     "thundering herd", "stampede" and "Follow" are English words in a Vietnamese voice: not judged here.

export const FPS = 24;
export const DUR = 1992 / 24;       // 83.000 s = 1992 frames; VO ends 80.50, the tail after the outro is 2.50 s
export const VO_END = 80.5;
export const q8 = t => Math.floor(t * 8 + 1e-6) / 8;
export const q12 = t => Math.floor(t * 12 + 1e-6) / 12;

const VO = await (await fetch('vo.json')).json();
export const BEAT = {};            // BEAT[n] = {t0, t1, text}
for (const b of VO.beats) BEAT[b.beat] = { t0: b.start, t1: +(b.start + b.duration).toFixed(3), text: b.text };
const a = (n, x) => +(BEAT[n].t0 + x).toFixed(3);

// Subtitles: text copied from vo.json (chunks cut at punctuation or in a real pause), boundaries sit in the measured pauses. [t0, t1]
const sub = (id, beat, t0, t1, text) => ({ id, beat, t0, t1, text });
export const SUBS = [
  sub('sub_b1', 1, 0.00, 2.30, 'Tấm bảng vừa xoá… cả chợ ùa vào kho.'),
  sub('sub_b2a', 2, 2.54, 4.50, 'Làng Đình Sinh, năm ấy có năm nghìn người.'),
  sub('sub_b2b', 2, 4.70, 6.06, 'Xóm nào cũng có bảng giá riêng.'),
  sub('sub_b2c', 2, 6.15, 9.08, 'Luật làng: giờ Thìn, mọi bảng xoá đi, chép lại từ kho.'),
  sub('sub_b3a', 3, 9.40, 10.10, 'Lúc chợ vắng:'),
  sub('sub_b3b', 3, 10.18, 11.70, 'bảng xoá, vài người vào kho hỏi,'),
  sub('sub_b3c', 3, 11.84, 13.44, 'rồi chép lại lên bảng. Xong.'),
  sub('sub_b4a', 4, 13.78, 14.66, 'Hôm ấy chợ đông.'),
  sub('sub_b4b', 4, 14.83, 16.45, 'Đúng giờ Thìn, bảng trắng trơn.'),
  sub('sub_b4c', 4, 16.59, 18.55, 'Hai trăm người không thấy giá, cùng chạy vào kho —'),
  sub('sub_b4d', 4, 18.65, 19.60, 'cùng hỏi đúng một câu.'),
  sub('sub_b5a', 5, 19.92, 21.10, 'Năm xóm xoá cùng một giờ,'),
  sub('sub_b5b', 5, 21.21, 22.72, 'nên cả năm xóm cùng kéo đến.'),
  sub('sub_b5c', 5, 22.87, 23.74, 'Kho ngập người,'),
  sub('sub_b5d', 5, 23.87, 24.62, 'gạo không xuất được.'),
  sub('sub_b6a', 6, 24.94, 25.84, 'Cụ Bá ra ba lệ.'),
  sub('sub_b6b', 6, 26.21, 27.74, 'Bảng trống thì chỉ một người đi hỏi,'),
  sub('sub_b6c', 6, 27.85, 28.80, 'ai cũng đợi người ấy.'),
  sub('sub_b6d', 6, 28.97, 29.95, 'Chép giá mới lên trước,'),
  sub('sub_b6e', 6, 30.08, 31.22, 'rồi mới xoá giá cũ.'),
  sub('sub_b6f', 6, 31.44, 32.96, 'Và mỗi xóm xoá lệch nhau một lúc.'),
  sub('sub_b6g', 6, 33.40, 35.28, 'Cái giá: phải có người canh bảng,'),
  sub('sub_b6h', 6, 35.40, 36.52, 'và có lúc phải đứng đợi.'),
  sub('sub_b7a', 7, 36.84, 37.56, 'Trong hệ thống,'),
  sub('sub_b7b', 7, 37.68, 39.22, 'chuyện này gọi là cache stampede'),
  sub('sub_b7c', 7, 39.50, 40.58, '— hay thundering herd.'),
  sub('sub_b8a', 8, 40.90, 42.24, 'Một mục được đọc nhiều vừa hết hạn:'),
  sub('sub_b8b', 8, 42.38, 43.66, 'rất nhiều yêu cầu cùng miss,'),
  sub('sub_b8c', 8, 43.90, 44.72, 'cùng đi hỏi nguồn.'),
  sub('sub_b8d', 8, 45.03, 45.66, 'Nguồn chậm đi,'),
  sub('sub_b8e', 8, 45.72, 46.72, 'yêu cầu lại dồn thêm.'),
  sub('sub_b9a', 9, 47.04, 48.84, 'Cách thứ nhất là request coalescing:'),
  sub('sub_b9b', 9, 49.07, 49.86, 'cùng một câu hỏi,'),
  sub('sub_b9c', 9, 50.04, 51.22, 'chỉ một yêu cầu đi lấy,'),
  sub('sub_b9d', 9, 51.38, 53.10, 'những yêu cầu khác chờ kết quả đó.'),
  sub('sub_b10a', 10, 53.42, 54.04, 'Cách thứ hai:'),
  sub('sub_b10b', 10, 54.22, 55.42, 'làm mới trước khi hết hạn —'),
  sub('sub_b10c', 10, 55.75, 56.76, 'refresh-ahead.'),
  sub('sub_b11a', 11, 57.08, 57.78, 'Cách thứ ba:'),
  sub('sub_b11b', 11, 58.02, 59.72, 'cộng thêm một chút ngẫu nhiên vào thời hạn —'),
  sub('sub_b11c', 11, 59.96, 60.90, 'TTL jitter —'),
  sub('sub_b11d', 11, 60.97, 62.42, 'để các mục không hết hạn cùng lúc.'),
  sub('sub_b12a', 12, 62.74, 65.40, 'Khác với làng ở chỗ: dân làng còn nhìn thấy đám đông,'),
  sub('sub_b12b', 12, 65.50, 66.82, 'được dặn là biết đứng đợi.'),
  sub('sub_b12c', 12, 67.14, 68.84, 'Các yêu cầu trong máy thì không thấy nhau —'),
  sub('sub_b12d', 12, 68.99, 70.68, 'việc gom phải được viết sẵn vào hệ thống.'),
  // beat 13 is shown as the vermilion cartouche (closing_line) instead of a subtitle slip: 71.08-74.62
  sub('sub_b14a', 14, 74.94, 75.52, 'Nhưng rồi…'),
  sub('sub_b14b', 14, 75.71, 77.56, 'xóm Đông chuyển mười bao gạo sang xóm Đoài.'),
  sub('sub_outro', 15, 78.18, 80.62, 'Follow kênh và ấn thích để không bỏ lỡ video mới!'),
];

// On-screen text variables (VI). Copied from the script column "On-screen".
export const TXT = {
  hook_text: 'Bảng vừa xoá — cả chợ ùa vào kho',
  village_head: 'Làng Đình Sinh · 5.000 người',
  hour_line: 'Giờ Thìn: xoá bảng',
  quiet_head: 'Chợ vắng — không sao',
  busy_head: '200 người · 1 câu hỏi',
  bubble_q: 'Giá gạo?',
  five_head: '5 xóm · cùng một giờ',
  law_1: '1. Một người đi hỏi',
  law_2: '2. Chép trước, xoá sau',
  law_3: '3. Mỗi bảng lệch giờ',
  law_cost: 'cái giá: có người canh, có lúc phải đợi',
  stampede_head: 'CACHE STAMPEDE · thundering herd',
  lbl_cache: 'Cache',
  lbl_db: 'Database',
  chip8_a: 'expire',
  chip8_b: 'nhiều miss cùng lúc',
  chip8_c: 'database quá tải',
  coal_head: 'request coalescing',
  coal_chip: 'nhiều yêu cầu → 1 lần đi lấy',
  refresh_head: 'refresh-ahead · làm mới trước hạn',
  lbl_refresh: 'làm mới',
  lbl_expiry: 'hết hạn',
  jitter_head: 'TTL + ngẫu nhiên · hết hạn rải rác',
  differs_head: 'KHÁC VỚI LÀNG',
  differs_a: 'yêu cầu không tự xếp hàng —',
  differs_b: 'phải có cơ chế gom',
  closing_line: 'Cái bảng không chỉ giúp trả lời nhanh. Nó đang che chắn cho cả cái kho.',
  next_ep: 'Tập sau: Mười bao gạo đi nửa đường',
  outro_line: 'Follow kênh và ấn thích để không bỏ lỡ video mới!',
  disclaimer_fiction: 'Làng Đình Sinh là làng hư cấu.',
  disclaimer_tts: 'Giọng đọc được tạo bằng TTS.',
};
// the closing cartouche is one variable printed in three lines (cut after "giúp" and after "nhanh.")
export const CLOSING = ['Cái bảng không chỉ giúp', 'trả lời nhanh.', 'Nó đang che chắn cho cả cái kho.'];

const st = (t0, n, d) => Array.from({ length: n }, (_, i) => +(t0 + i * d).toFixed(3));   // n times, d apart

// Cue times (absolute seconds on the final timeline). Comment: what it is pinned to (pauses of the beat via a(n, x); x = seconds after the beat start).
export const Q = {
  // sheet changes, all inside the 0.30 s gaps between beats (H -> S -> V -> N -> C -> L are slides)
  slide12: [2.26, 2.52], slide23: [9.12, 9.38], slide34: [13.50, 13.76], slide45: [19.64, 19.90], slide56: [24.66, 24.92],
  flipA: [36.48, 36.98], flipAmid: 36.66, mo1: 36.66,            // collapse 36.48-36.66 (gap 36.54-36.84), the one mõ at 36.66, open 36.68-36.98
  flipB: [70.68, 71.18], flipBmid: 70.86,                         // collapse 70.68-70.86 (gap 70.74-71.04), open 70.88-71.18
  ghostOff: [36.90, 38.40],
  slide1314: [74.66, 74.92], rinse: [77.64, 78.12],
  // B1 (0-2.24): "Tấm bảng vừa xoá…" 0-0.87 ; pause ; "cả chợ ùa vào kho." 1.25-2.10
  printY: [0.0, 0.35], printR: [0.2, 0.55], printG: [0.35, 0.7],
  hookPlaque: [0.15, 0.45], hookStamp: [0.45, 0.70], hookOff: 2.24, wipe1: [0.10, 0.88], run1: [1.25, 1.40, 1.55, 1.70, 1.85],
  // B2 (2.54-9.10): "Làng Đình Sinh," -3.02 ; "năm ấy có năm nghìn người." 3.37-4.34 ; "Xóm nào cũng có bảng giá riêng." 4.78-5.98 ; "Luật làng:" 6.15-6.56 ; "giờ Thìn, mọi bảng xoá đi," 6.73-7.89 ; "chép lại từ kho." 8.20-8.92
  villagePlaque: [2.66, 2.96], popIn: [3.40, 3.70], hourIn: [6.78, 7.08], villageOff: 9.10,
  kho2: [3.00, 3.35], chu2: [3.40, 3.70], bd2: [4.80, 5.03, 5.26, 5.49, 5.72], tap2: [6.78, 7.22], erase2: [7.25, 7.37, 7.49, 7.61, 7.73], bar2: [8.20, 8.50], write2: [8.45, 8.58, 8.71, 8.84, 8.97],
  // B3 (9.40-13.48): "Lúc chợ vắng:" 9.40-10.00 ; "bảng xoá," 10.18-10.8 ; "vài người vào kho hỏi," -11.55 ; "rồi chép lại lên bảng." 11.84-12.55 ; "Xong." 13.02-13.29
  quietPlaque: [9.50, 9.80], quietOff: 13.50, kho3: [9.40, 9.75], chu3: [9.55, 9.85], gate3: [9.45, 9.80], wipe3: [10.18, 10.78],
  walk3: [10.90, 11.10, 11.30, 11.50], back3: [11.84, 12.04, 12.24], write3: [12.00, 12.30, 12.56], done3: [13.00, 13.28],
  // B4 (13.78-19.62): "Hôm ấy chợ đông." -14.41 ; "Đúng giờ Thìn," 14.83-15.45 ; "bảng trắng trơn." 15.61-16.20 ; "Hai trăm người không thấy giá, cùng chạy vào kho —" 16.59-18.47 ; "cùng hỏi đúng một câu." 18.65-19.44
  busyPlaque: [13.88, 14.18], busyOff: 19.64, crowdIn: [13.90, 14.20], wipe4: [14.88, 15.50], crowd4: [16.60, 16.80, 17.00, 17.20, 17.40, 17.60, 17.80], bub4: [18.65, 18.90, 19.15],
  // B5 (19.92-24.64): "Năm xóm xoá cùng một giờ," 19.92-20.98 ; "nên cả năm xóm cùng kéo đến." 21.21-22.51 ; "Kho ngập người," 22.87-23.55 ; "gạo không xuất được." 23.87-24.49
  fivePlaque: [20.00, 20.30], fiveOff: 24.64, bd5: [20.00, 20.12, 20.24, 20.36, 20.48], kho5: [20.30, 20.65], arr5: [21.21, 21.31, 21.41, 21.51, 21.61],
  crowd5: [22.90, 23.05, 23.20, 23.35, 23.50], chu5: [22.87, 23.15], sack5: [23.87, 24.12], xm5: [24.20, 24.42],
  // B6 (24.94-36.54): "Cụ Bá ra ba lệ." -25.67 ; "Bảng trống thì chỉ một người đi hỏi," 26.21-27.59 ; "ai cũng đợi người ấy." 27.85-28.61 ; "Chép giá mới lên trước," 28.97-29.81 ; "rồi mới xoá giá cũ." 30.08-31.05 ;
  //      "Và mỗi xóm xoá lệch nhau một lúc." 31.44-32.76 ; "Cái giá:" 33.40-33.85 ; "phải có người canh bảng," 34.19-35.10 ; "và có lúc phải đứng đợi." 35.40-36.41
  cuBa6: [24.98, 25.28], p1: [26.21, 26.51], p2: [28.97, 29.27], p3: [31.44, 31.74], cost6: [33.40, 33.70],
  run1b: [26.70, 26.95, 27.20, 27.45], wait1: [27.85, 28.05, 28.25, 28.45], newRow: [29.35, 29.85], oldStrike: 30.35, oldGone: 30.75, e3: [31.65, 31.90, 32.15, 32.40, 32.65],
  // ---- the back of the sheet ----
  // B7 (36.84-40.60): "Trong hệ thống," -37.39 ; "chuyện này gọi là" 37.68-38.34 ; "cache stampede" 38.45-39.10 ; "— hay thundering herd." 39.55-40.46
  stampedePlaque: [37.00, 47.00], boxCache: 37.00, boxDb: 37.20, reqIn: 37.50, arrA7: st(37.95, 5, .08), arrB7: st(38.30, 5, .08), c7red: [38.45, 40.80], subIn7: 39.52, arrOut8: [40.62, 40.82],
  // B8 (40.90-46.74): "Một mục được đọc nhiều vừa hết hạn:" 40.90-42.12 ; "rất nhiều yêu cầu cùng miss," 42.38-43.52 ; "cùng đi hỏi nguồn." 43.90-44.58 ; "Nguồn chậm đi," 45.03-45.55 ; "yêu cầu lại dồn thêm." 45.72-46.55
  c8row: 41.00, c8faint: 41.85, c8gone: 42.15, c8red: [42.15, 44.90], chip8a: 41.90, chip8b: 42.60, chip8c: 45.05, arrA8: st(42.50, 5, .10), arrB8: st(43.00, 5, .10),
  db8red: [45.00, 46.95], more8: st(45.75, 5, .10), arrOut9: [46.82, 47.02],
  // B9 (47.04-53.12): "Cách thứ nhất là request coalescing:" 47.04-48.67 ; "cùng một câu hỏi," 49.07-49.73 ; "chỉ một yêu cầu đi lấy," 50.04-51.08 ; "những yêu cầu khác chờ kết quả đó." 51.38-52.93
  coalPlaque: [47.10, 53.10], arrA9: st(49.10, 5, .07), funnel9: 49.55, chip9: 49.80, one9: 50.25, wait9: 51.38, reply9: 52.00, clear10: [53.00, 53.30],
  // B10 (53.42-56.78): "Cách thứ hai:" -53.86 ; "làm mới trước khi hết hạn —" 54.22-55.28 ; "refresh-ahead." 55.75-56.65
  refreshPlaque: [53.50, 57.00], cache10: 53.45, bar10: [54.22, 55.10], lblRefresh: 54.40, mark10: 54.45, refresh10: 54.90, tick10: 55.00, lblExpiry: 55.10, out11: [56.85, 57.05],
  // B11 (57.08-62.44): "Cách thứ ba:" -57.68 ; "cộng thêm một chút ngẫu nhiên vào thời hạn —" 58.02-59.55 ; "TTL jitter —" 59.96-60.75 ; "để các mục không hết hạn cùng lúc." 60.97-62.31
  jitterPlaque: [57.15, 62.60], row11: st(57.70, 5, .10), rand11: st(58.20, 5, .35), subIn11: 60.90, out12: [62.55, 62.80],
  // B12 (62.74-70.74): "Khác với làng ở chỗ:" -63.62 ; "dân làng còn nhìn thấy đám đông," 64.09-65.32 ; "được dặn là biết đứng đợi." 65.50-66.62 ; "Các yêu cầu trong máy thì không thấy nhau —" 67.14-68.61 ; "việc gom phải được viết sẵn vào hệ thống." 68.99-70.61
  diffPlaque: [62.90, 70.68], req12: 64.10, dbIn12: 65.50, arr12: 67.15, chip12a: 67.20, funnel12: 69.00, chip12b: 69.30, one12: 69.60,
  // ---- front again ----
  // B13 (71.04-74.64): "Cái bảng không chỉ giúp trả lời nhanh." 71.04-72.50 ; "Nó đang che chắn cho cả cái kho." 72.96-74.51
  closing: [71.08, 72.00, 72.96], closingOff: 74.62, seal13: [73.90, 74.12], crowd13: [71.40, 71.70, 72.00, 72.30],
  // B14 (74.94-77.58): "Nhưng rồi…" -75.28 ; "xóm Đông chuyển mười bao gạo sang xóm Đoài." 75.71-77.38
  nextPlaque: [75.10, 75.40], nextOff: 77.56, tease: [75.00, 75.35], cart: [75.00, 75.40], sacks14: st(76.20, 10, .08), ring14: [77.00, 77.30],
  // wash to paper in the silence 77.58-78.18 ; then the outro beat 78.18-80.50 with the seal and both disclaimers
  sealEnd: [78.18, 78.38], disclaim: [78.18, 78.53], subOutroOff: 80.62,
};

// ---- sound events (foley + cues), exported through window.EV for mix.py ----
export function events() {
  const E = [], add = (t, type, o = {}) => { if (t != null && isFinite(t)) E.push({ t: +t.toFixed(3), type, ...o }); };
  // B1: silence for 0.1 s, then a zither note (mix.py); paper as the colours land; the plaque; the cloth rubbing; the market rushing in
  add(0.05, 'baren', { d: .45, v: .7 }); add(0.35, 'block', { v: .4 });
  add(Q.hookPlaque[0], 'slip', { v: .8 }); add(Q.hookStamp[0], 'seal', { v: .9 });
  add(0.12, 'pen', { d: .75, v: .35 }); add(1.2, 'crowd', { d: 1.3, v: .35 });
  Q.run1.forEach(t => add(t, 'steps', { d: .2, v: .14 }));
  // B2: wind in the bamboo; the village cartouche; five boards; the mõ taps (wood blocks, not the one mõ); wiping; the copy from the store
  add(Q.slide12[0], 'scroll', { d: .26, v: .45 });
  add(3.0, 'wind', { d: 4.0, v: .22 }); add(Q.villagePlaque[0], 'slip', { v: .7 }); add(Q.villagePlaque[1] + .1, 'seal', { v: .6 });
  add(Q.kho2[0], 'block', { v: .5 }); add(Q.kho2[0] + .12, 'paper', { v: .4 }); add(Q.chu2[0], 'paper', { v: .3 });
  Q.bd2.forEach(t => add(t, 'block', { v: .45 })); add(Q.hourIn[0], 'slip', { v: .5 });
  [0, .2, .4].forEach(d => add(Q.tap2[0] + d, 'lock', { v: .25 }));
  Q.erase2.forEach(t => add(t, 'pen', { d: .2, v: .3 })); add(Q.bar2[0], 'pen', { d: .5, v: .25 }); Q.write2.forEach(t => add(t, 'tach', { v: .35 }));
  // B3: quiet market; the board is wiped; steps; copying; the check mark
  add(Q.slide23[0], 'scroll', { d: .26, v: .45 });
  add(Q.quietPlaque[0], 'slip', { v: .7 }); add(Q.kho3[0], 'block', { v: .4 }); add(Q.wipe3[0], 'pen', { d: .6, v: .3 });
  add(Q.walk3[0], 'steps', { d: .6, v: .1 }); add(Q.back3[0], 'steps', { d: .4, v: .1 }); add(Q.write3[0], 'pen', { d: .5, v: .3 }); add(Q.write3[1], 'pen', { d: .3, v: .3 });
  add(Q.done3[0], 'tach', { v: .5 });
  // B4: a crowd builds up; the board is wiped; bubbles (woodblock ticks, not mõ)
  add(Q.slide34[0], 'scroll', { d: .26, v: .45 });
  add(Q.busyPlaque[0], 'slip', { v: .7 }); add(14.0, 'crowd', { d: 5.4, v: .5 }); add(Q.wipe4[0], 'pen', { d: .6, v: .3 });
  Q.crowd4.forEach(t => { add(t, 'steps', { d: .2, v: .14 }); add(t + .05, 'tach', { v: .22 }); });
  Q.bub4.forEach(t => add(t, 'tach', { v: .32 }));
  // B5: five streams
  add(Q.slide45[0], 'scroll', { d: .26, v: .45 });
  add(Q.fivePlaque[0], 'slip', { v: .7 }); Q.bd5.forEach(t => add(t, 'block', { v: .35 })); add(Q.kho5[0], 'block', { v: .45 });
  Q.arr5.forEach(t => add(t, 'tach', { v: .35 })); add(21.4, 'crowd', { d: 3.2, v: .5 }); Q.crowd5.forEach(t => add(t, 'steps', { d: .2, v: .12 }));
  add(Q.chu5[0], 'paper', { v: .3 }); add(Q.sack5[0], 'block', { v: .4 }); add(Q.xm5[0], 'dull', { v: .5 });
  // B6: cụ Bá and the three laws
  add(Q.slide56[0], 'scroll', { d: .26, v: .45 });
  add(Q.cuBa6[0], 'paper', { v: .4 }); add(24.9, 'wind', { d: 3.0, v: .16 });
  add(Q.p1[0], 'slip', { v: .6 }); Q.run1b.forEach(t => add(t, 'steps', { d: .18, v: .1 })); Q.wait1.forEach(t => add(t, 'tach', { v: .22 }));
  add(Q.p2[0], 'slip', { v: .6 }); add(Q.newRow[0], 'pen', { d: .5, v: .35 }); add(Q.oldStrike, 'pen', { d: .25, v: .35 });
  add(Q.p3[0], 'slip', { v: .6 }); Q.e3.forEach(t => add(t, 'pen', { d: .2, v: .28 })); add(Q.cost6[0], 'slip', { v: .5 });
  // B6 -> B7: the one mõ, then the paper is turned
  add(Q.flipA[0], 'flip', { d: .75, v: .8 }); add(Q.mo1, 'mo', { v: 1 });
  // B7
  add(Q.stampedePlaque[0], 'slip', { v: .8 }); add(Q.stampedePlaque[0] + .3, 'seal', { v: .9 });
  add(Q.boxCache, 'tach', { v: .45 }); add(Q.boxDb, 'tach', { v: .45 }); add(Q.reqIn, 'tach', { v: .3 });
  Q.arrA7.forEach(t => add(t, 'pen', { d: .2, v: .25 })); Q.arrB7.forEach(t => add(t, 'pen', { d: .25, v: .3 })); add(Q.c7red[0], 'dull', { v: .7 });
  // B8
  add(Q.c8row, 'tach', { v: .4 }); add(Q.chip8a, 'slip', { v: .45 }); add(Q.c8gone, 'dull', { v: .6 });
  add(Q.chip8b, 'slip', { v: .45 }); Q.arrA8.forEach(t => add(t, 'pen', { d: .2, v: .25 })); Q.arrB8.forEach(t => add(t, 'pen', { d: .25, v: .3 }));
  add(Q.db8red[0], 'dull', { v: .7 }); add(Q.chip8c, 'slip', { v: .45 }); Q.more8.forEach(t => add(t, 'tach', { v: .3 }));
  // B9
  add(Q.arrOut9[0], 'wash', { d: .3, v: .35 }); add(Q.coalPlaque[0], 'slip', { v: .7 });
  Q.arrA9.forEach(t => add(t, 'pen', { d: .2, v: .25 })); add(Q.funnel9, 'paper', { v: .45 }); add(Q.chip9, 'slip', { v: .45 }); add(Q.one9, 'dull', { v: .65 });
  add(Q.wait9, 'tach', { v: .3 }); add(Q.reply9, 'paper', { v: .35 });
  // B10
  add(Q.clear10[0], 'wash', { d: .3, v: .35 }); add(Q.refreshPlaque[0], 'slip', { v: .7 }); add(Q.cache10, 'tach', { v: .4 });
  add(Q.bar10[0], 'pen', { d: .9, v: .3 }); add(Q.lblRefresh, 'slip', { v: .35 }); add(Q.refresh10, 'dull', { v: .65 }); add(Q.lblExpiry, 'slip', { v: .35 });
  // B11
  add(Q.out11[0], 'wash', { d: .28, v: .35 }); add(Q.jitterPlaque[0], 'slip', { v: .7 });
  Q.row11.forEach(t => add(t, 'tach', { v: .3 })); Q.rand11.forEach(t => add(t, 'dull', { v: .4 })); add(Q.subIn11, 'slip', { v: .4 });
  // B12
  add(Q.out12[0], 'wash', { d: .28, v: .35 }); add(Q.diffPlaque[0], 'slip', { v: .7 }); add(Q.req12, 'tach', { v: .3 }); add(Q.dbIn12, 'tach', { v: .4 });
  add(Q.arr12, 'pen', { d: .3, v: .3 }); add(Q.chip12a, 'slip', { v: .45 }); add(Q.funnel12, 'paper', { v: .45 }); add(Q.chip12b, 'slip', { v: .45 }); add(Q.one12, 'dull', { v: .65 });
  // B13: the sheet is turned back, the cartouche, the seal
  add(Q.flipB[0], 'flip', { d: .75, v: .8 });
  Q.closing.forEach(t => add(t, 'slip', { v: .55 })); Q.crowd13.forEach(t => add(t, 'steps', { d: .2, v: .1 })); add(Q.seal13[0], 'seal', { v: 1.1 });
  // B14: slide to the teaser, the cart, the ten sacks
  add(Q.slide1314[0], 'scroll', { d: .26, v: .5 }); add(Q.nextPlaque[0], 'slip', { v: .7 }); add(Q.tease[0], 'paper', { v: .5 });
  add(Q.cart[0], 'block', { v: .4 }); add(75.2, 'steps', { d: 1.8, v: .1 });
  Q.sacks14.forEach(t => add(t, 'block', { v: .3 })); add(Q.ring14[0], 'dull', { v: .7 });
  // outro: the blank sheet, the seal and the two lines
  add(Q.rinse[0], 'wash', { d: .6, v: .6 }); add(Q.sealEnd[0], 'seal', { v: 1.25 }); add(Q.disclaim[0], 'slip', { v: .6 });
  return E;
}
