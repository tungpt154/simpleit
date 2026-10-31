// ds24 "Một phường giữ hết người khuân vác" — timeline (single source of truth for picture, subtitles, SRT and sound events).
//
// HOW THE TIMES WERE FIXED (same method as ds05-ds20):
//  1. Beat starts/durations: assets/audio/vo.vi/vo.json (symlinked as ./vo.json), TTS of script v2.1 (VieNeu-TTS v3 Turbo, Thanh Bình).
//     The VO is placed at 0.00 s and never cut or stretched. Beat 14 is the fixed series outro ("Follow kênh và ấn thích để không bỏ lỡ video mới!"),
//     kind "outro", 78.92-81.24 s. The picture ends at 2010 frames = 83.75 s (tail 2.51 s after the outro).
//  2. Inside a beat the storyboard only had syllable-proportional estimates. They were replaced by measurements on the real audio:
//     `ffmpeg silencedetect=noise=-38dB:d=0.1` on each beat_XX.wav gives every real pause; tools/align.py (faster-whisper word timestamps; the words it hears are NOT used,
//     it mishears Vietnamese - only the times) places the words between the pauses. Values below are absolute seconds on the final timeline: measurements of this one TTS take;
//     regenerate the VO -> redo them.
//  3. Nothing here was checked by ear; a human listen is still required (QA). Terms read by the Vietnamese voice: "bulkhead", "connection pool", "pool", "circuit breaker", "container"
//     (all in series/dinh-sinh/pronunciation.tsv). "Chú Tào" was heard by the recogniser as "Chú tàu" - to be checked by ear.

export const FPS = 24;
export const DUR = 2010 / 24;       // 83.75 s = 2010 frames; VO ends 81.24, the tail after the outro is 2.51 s
export const VO_END = 81.24;
export const q8 = t => Math.floor(t * 8 + 1e-6) / 8;
export const q12 = t => Math.floor(t * 12 + 1e-6) / 12;

const VO = await (await fetch('vo.json')).json();
export const BEAT = {};            // BEAT[n] = {t0, t1, text}
for (const b of VO.beats) BEAT[b.beat] = { t0: b.start, t1: +(b.start + b.duration).toFixed(3), text: b.text };

// Subtitles: text copied from vo.json (chunks cut at punctuation or in a real pause), boundaries sit in the measured pauses. [t0, t1]
const sub = (id, beat, a, b, text) => ({ id, beat, t0: a, t1: b, text });
export const SUBS = [
  sub('sub_b1', 1, 0.00, 2.34, 'Hai mươi người khuân vác… mà kho gạo không còn ai.'),
  sub('sub_b2a', 2, 2.70, 4.60, 'Làng Đình Sinh, năm ấy có bảy nghìn rưỡi người.'),
  sub('sub_b2b', 2, 5.24, 6.80, 'Làng có một đội hai mươi người khuân vác,'),
  sub('sub_b2c', 2, 6.90, 8.58, 'dùng chung: phường nào cần thì gọi.'),
  sub('sub_b3a', 3, 8.92, 9.96, 'Ngày thường: không sao.'),
  sub('sub_b3b', 3, 10.33, 11.32, 'Ai gọi thì có người,'),
  sub('sub_b3c', 3, 11.50, 12.80, 'khiêng xong lại về gốc đa.'),
  sub('sub_b4a', 4, 13.14, 14.22, 'Hôm ấy lò than lại chậm.'),
  sub('sub_b4b', 4, 14.66, 16.30, 'Phường nào cần than cũng sai người sang khiêng.'),
  sub('sub_b4c', 4, 16.82, 17.98, 'Người đến, than chưa ra,'),
  sub('sub_b4d', 4, 18.30, 19.14, 'cứ thế đứng chờ.'),
  sub('sub_b5a', 5, 19.52, 21.32, 'Đến trưa, cả hai mươi người đều ở lò than.'),
  sub('sub_b5b', 5, 21.64, 23.56, 'Chú Tào cần chuyển gạo ra chợ: không còn ai.'),
  sub('sub_b5c', 5, 23.76, 25.66, 'Kho chẳng hỏng gì — chỉ là hết người.'),
  sub('sub_b6a', 6, 26.06, 26.90, 'Làng chia lại đội:'),
  sub('sub_b6b', 6, 27.10, 28.22, 'sáu người cho phường than,'),
  sub('sub_b6c', 6, 28.40, 29.38, 'tám người cho kho gạo,'),
  sub('sub_b6d', 6, 29.52, 30.56, 'sáu người cho phường rèn.'),
  sub('sub_b6e', 6, 31.06, 32.90, 'Như vách ngăn khoang thuyền: một khoang thủng,'),
  sub('sub_b6f', 6, 33.04, 33.96, 'các khoang khác vẫn nổi.'),
  sub('sub_b6g', 6, 34.30, 35.30, 'Cái giá: lúc rảnh,'),
  sub('sub_b6h', 6, 35.62, 37.58, 'nhóm này ngồi chơi, nhóm kia vẫn không mượn được.'),
  sub('sub_b7a', 7, 38.04, 40.02, 'Trong hệ thống, cách chia này gọi là bulkhead —'),
  sub('sub_b7b', 7, 40.32, 41.00, 'vách ngăn.'),
  sub('sub_b8a', 8, 41.30, 43.62, 'Bên gọi giữ tài nguyên trong lúc chờ một dịch vụ chậm,'),
  sub('sub_b8b', 8, 44.24, 46.04, 'ví dụ các kết nối trong connection pool.'),
  sub('sub_b8c', 8, 46.62, 47.74, 'Dịch vụ không trả lời,'),
  sub('sub_b8d', 8, 47.90, 48.88, 'kết nối cạn dần,'),
  sub('sub_b8e', 8, 48.92, 50.50, 'đến dịch vụ khác cũng không gọi được.'),
  sub('sub_b9a', 9, 50.80, 52.52, 'Bulkhead chia tài nguyên thành từng pool riêng —'),
  sub('sub_b9b', 9, 52.74, 53.80, 'mỗi dịch vụ một pool.'),
  sub('sub_b9c', 9, 54.28, 56.18, 'Dịch vụ nào hỏng thì chỉ cạn pool của nó.'),
  sub('sub_b10a', 10, 56.62, 58.76, 'Cái giá: dùng tài nguyên kém hiệu quả hơn,'),
  sub('sub_b10b', 10, 58.94, 60.04, 'và thêm việc phải quản lý.'),
  sub('sub_b10c', 10, 60.58, 62.50, 'Bulkhead nên dùng cùng circuit breaker.'),
  sub('sub_b11a', 11, 62.92, 63.70, 'Khác với làng ở chỗ:'),
  sub('sub_b11b', 11, 64.02, 65.54, 'vách ngăn trong phần mềm có nhiều cỡ —'),
  sub('sub_b11c', 11, 65.58, 67.30, 'một nhóm luồng riêng, một tiến trình,'),
  sub('sub_b11d', 11, 67.66, 69.64, 'một container, hay cả một máy riêng.'),
  sub('sub_b11e', 11, 70.08, 72.00, 'Cách ly càng chắc thì thường càng tốn kém.'),
  // beat 12 is shown as the vermilion cartouche (closing_line) instead of a subtitle slip
  sub('sub_b13a', 13, 75.60, 76.98, 'Nhưng rồi… chợ phiên cuối năm,'),
  sub('sub_b13b', 13, 77.18, 78.18, 'khách mười làng kéo đến.'),
  sub('sub_outro', 14, 78.92, 81.34, 'Follow kênh và ấn thích để không bỏ lỡ video mới!'),
];

// On-screen text variables (VI). Copied from the script column "On-screen" (only the pieces the script gives).
export const TXT = {
  hook_text: '20 người khuân vác — kho gạo không còn ai',
  village_head: 'Làng Đình Sinh · 7.500 người',
  village_crew: 'Đội khuân vác chung: 20 người',
  first_head: 'Ngày thường — ai gọi cũng có người',
  slow_head: 'Lò than chậm — người sang là đứng chờ',
  noon_head: 'Trưa — 20/20 người kẹt ở lò than',
  split_head: 'Chia đội: 6 · 8 · 6',
  boat_head: 'như vách ngăn · khoang thuyền',
  price_head: 'Cái giá',
  bulkhead_head: 'BULKHEAD · vách ngăn',
  pool_head: 'connection pool cạn',
  pool_sub: 'gọi dịch vụ khác cũng hỏng',
  lbl_caller: 'bên gọi',
  lbl_slow: 'dịch vụ chậm',
  lbl_other: 'dịch vụ khác',
  pools_head: 'Pool A · Pool B · Pool C — tách rời',
  lbl_pool_a: 'Pool A', lbl_pool_b: 'Pool B', lbl_pool_c: 'Pool C',
  tradeoff_head: 'trade-off',
  chip_eff: 'kém hiệu quả hơn',
  chip_mgmt: 'thêm chi phí quản lý',
  lbl_bulk: 'bulkhead',
  lbl_cb: 'circuit breaker',
  differs_head: 'KHÁC VỚI LÀNG: nhiều cỡ vách',
  tier_0: 'thread pool', tier_1: 'process', tier_2: 'container', tier_3: 'VM',
  closing_line: 'Dùng chung thì tiết kiệm. Nhưng khi hỏng thì cũng hỏng chung.',
  next_ep: 'Tập sau: Chợ phiên mười làng',
  outro_line: 'Follow kênh và ấn thích để không bỏ lỡ video mới!',
  disclaimer_fiction: 'Làng Đình Sinh là làng hư cấu.',
  disclaimer_tts: 'Giọng đọc được tạo bằng TTS.',
};
// the closing cartouche is one variable printed in three lines (cut after "tiết kiệm." and after "khi hỏng")
TXT.closing_1 = 'Dùng chung thì tiết kiệm.'; TXT.closing_2 = 'Nhưng khi hỏng'; TXT.closing_3 = 'thì cũng hỏng chung.';

// Cue times (absolute seconds on the final timeline). Comment: what it is pinned to (word times from align.py / pauses from silencedetect).
const seq = (a, step, n) => Array.from({ length: n }, (_, i) => +(a + i * step).toFixed(3));
export const Q = {
  // sheet changes, all inside the 0.30 s gaps between beats (H -> S -> V -> N -> C -> G -> B -> Z are slides)
  slide12: [2.42, 2.68], slide23: [8.64, 8.90], slide34: [12.86, 13.12], slide45: [19.24, 19.50], slide56: [25.78, 26.04], slideGB: [30.60, 30.98], slideBZ: [33.98, 34.28],
  flipA: [37.62, 38.18], flipAmid: 37.86, mo1: 37.86,            // collapse 37.62-37.86 (gap 37.74-38.04), the one mõ at 37.86, open 37.88-38.18
  flipB: [71.96, 72.46], flipBmid: 72.14,                         // collapse 71.96-72.14, open 72.16-72.46
  slide1213: [75.32, 75.58], rinse: [78.20, 78.86],
  // B1 (0-2.40): "Hai mươi người khuân vác" 0-0.84 ; "mà kho gạo không còn ai." 1.36-2.26
  printY: [0.0, 0.35], printR: [0.2, 0.55], printG: [0.35, 0.7],
  hookPlaque: [0.15, 0.45], hookStamp: [0.45, 0.70], hookOff: 2.40,
  // B2 (2.70-8.62): "Làng Đình Sinh," 2.70-3.23 ; "năm ấy có bảy nghìn rưỡi người," 3.57-4.62 ; "Làng có một đội hai mươi người khuân vác," 5.29-6.64 ; "dùng chung:" 6.92-7.42 ; "phường nào cần thì gọi." 7.64-8.50
  villagePlaque: [2.72, 3.02], villageOff: 8.62, popIn: [3.57, 3.87], crewIn: [5.29, 5.59], banyan2: [2.80, 3.20], roofs2: [3.57, 3.95],
  crew2: [5.30, 5.62, 5.94, 6.26], slips2: [7.64, 7.84, 8.04],
  // B3 (8.92-12.84): "Ngày thường:" 8.92-9.27 ; "không sao." 9.54-9.90 ; "Ai gọi thì có người," 10.33-11.25 ; "khiêng xong lại về gốc đa." 11.53-12.71
  firstPlaque: [8.98, 9.28], firstOff: 12.84, go3: [10.33, 10.55, 10.78], back3: [11.53, 11.75, 11.98],
  // B4 (13.14-19.22): "Hôm ấy lò than lại chậm." 13.14-14.18 ; "Phường nào cần than cũng sai người sang khiêng." 14.66-16.25 ; "Người đến," 16.82-17.22 ; "than chưa ra," 17.35-17.92 ; "cứ thế đứng chờ." 18.33-19.09
  slowPlaque: [13.20, 13.50], slowOff: 19.22, kiln4: [13.20, 13.50], sand4: [13.60, 16.40, 18.00], arrive4: [14.72, 15.20, 15.70], ghost4: 17.35, dots4: 18.33,
  // B5 (19.52-25.76): "Đến trưa, cả hai mươi người đều ở lò than." 19.52-21.28 ; "Chú Tào cần chuyển gạo ra chợ:" 21.64-23.51 (ra chợ 22.62) ; "không còn ai." ~22.9-23.5 ; "Kho chẳng hỏng gì" 23.78-24.65 ; "— chỉ là hết người." 24.87-25.61
  noonPlaque: [19.58, 19.88], noonOff: 25.76, panels5: [19.56, 19.86], kiln5: [19.62, 19.92], rows5: [19.82, 20.07, 20.32, 20.57],
  kho5: [19.95, 20.25], stall5: [20.30, 20.60], tao5: [21.80, 22.10], hai5: [22.55, 22.85], bub5: [22.92, 23.22], tick5: [23.90, 24.20], cd5: [24.20, 24.50], ghosts5: [24.95, 25.15, 25.35],
  // B6 (26.06-37.74): "Làng chia lại đội:" 26.06-26.85 ; "sáu người cho phường than," 27.13-28.16 ; "tám người cho kho gạo," 28.43-29.32 ; "sáu người cho phường rèn." 29.55-30.52 ;
  //   "Như vách ngăn khoang thuyền:" 31.09-32.3 ; "một khoang thủng," 32.3-32.83 ; "các khoang khác vẫn nổi." 33.08-33.90 ; "Cái giá: lúc rảnh," 34.32-35.23 ; "nhóm này ngồi chơi, nhóm kia vẫn không mượn được." 35.66-37.54
  splitPlaque: [26.10, 26.40], splitOff: 30.52, bld6: [[26.10, 26.40], [26.34, 26.64], [26.58, 26.88]], team6: [27.13, 28.43, 29.55],
  boatPlaque: [30.98, 31.28], boatOff: 33.96, hull6: [30.70, 31.05], parts6: [31.36, 31.52, 31.68], sacks6: [31.80, 0, 31.95, 32.10], hole6: 32.34, flood6: [32.45, 32.85], keep6: [33.30, 33.48, 33.66],
  pricePlaque: [34.34, 34.64], priceOff: 37.58, idle7: [34.35, 34.65], busy7: [34.85, 35.15], noBorrow: [36.80, 37.05], noX: [37.12, 37.32],
  // B7 (38.04-41.00): "Trong hệ thống, cách chia này gọi là bulkhead" 38.04-39.96 (bulkhead 39.62) ; "vách ngăn." 40.35-40.82
  ghostOff: [38.20, 39.20], monoPlaque: [38.24, 38.54], hull7: [38.30, 38.60], part7: [38.62, 38.78, 38.94], cargo7: [39.05, 0, 39.12, 39.19], water7: [39.20, 39.50], red7: [39.62, 39.92], out8: 41.16,
  // B8 (41.30-50.50): "Bên gọi giữ tài nguyên trong lúc chờ một dịch vụ chậm," 41.30-43.57 ; "ví dụ các kết nối trong connection pool." 44.28-45.99 (connection pool 45.40) ; "Dịch vụ không trả lời," 46.66-47.69 ;
  //   "kết nối cạn dần," 47.94-48.82 ; "đến dịch vụ khác cũng không gọi được." 48.95-50.33
  poolPlaque: [41.38, 41.68], poolSub: 46.66, caller8: [41.36, 41.66], pool8: [41.80, 42.10], svcSlow8: [42.60, 42.90], arrSlow8: [43.05, 43.30],
  cell8: seq(44.40, .09, 8), poolLabel8: [45.40, 45.70], pull8: seq(46.80, .19, 8), svcOther8: [48.90, 49.20], arrOther8: [49.30, 49.55], xOther8: [49.62, 49.87], out9: 50.70,
  // B9 (50.80-56.32): "Bulkhead chia tài nguyên thành từng pool riêng —" 50.80-52.46 ; "mỗi dịch vụ một pool." 52.77-53.77 ; "Dịch vụ nào hỏng thì chỉ cạn pool của nó." 54.31-56.12
  poolsPlaque: [50.86, 51.16], subTach: 52.77, pool9: [51.05, 51.45, 51.85], lbl9: [51.30, 51.70, 52.10], svc9: [52.85, 53.15, 53.45], slowA9: 54.34, pullA9: [54.70, 54.95, 55.20], redA9: [55.50, 55.80], redOut9: 56.62, ok9: [55.90, 56.05], out10x: 60.50,
  // B10 (56.62-62.62): "Cái giá:" 56.62-57.01 ; "dùng tài nguyên kém hiệu quả hơn," 57.32-58.71 ; "và thêm việc phải quản lý." 58.97-60.00 ; "Bulkhead nên dùng cùng circuit breaker." 60.62-62.44
  tradePlaque: [56.66, 56.96], chipEff: [57.38, 57.68], lend10: [57.50, 57.75], x10: [57.80, 58.05], chipMgmt: [59.08, 59.38], chipsOff: 60.50,
  bul10: [60.62, 60.92], lblBulk: [60.66, 60.96], cd10: [61.30, 61.60], lblCb: [61.76, 62.06], out11: 62.70,
  // B11 (62.92-72.12): "Khác với làng ở chỗ:" 62.92-63.65 ; "vách ngăn trong phần mềm có nhiều cỡ —" 64.06-65.49 ; "một nhóm luồng riêng," 65.62-66.41 ; "một tiến trình," 66.68-67.26 ;
  //   "một container," 67.71-68.46 ; "hay cả một máy riêng." 68.72-69.59 ; "Cách ly càng chắc thì thường càng tốn kém." 70.12-71.98
  diffPlaque: [63.00, 63.30], diffSub: 64.06, wall11: [64.10, 64.48, 64.86, 65.24], tier11: [65.62, 66.68, 67.71, 68.72], coin11: [70.14, 70.54, 70.94, 71.34], ring11: [71.55, 71.85],
  // B12 (72.42-75.30): "Dùng chung thì tiết kiệm." 72.42-73.29 ; "Nhưng khi hỏng thì cũng hỏng chung." 73.74-75.11
  closing1: [72.50, 72.78], closing2: [73.78, 74.06], closing3: [74.24, 74.52], closingOff: 75.30, seal14: [74.70, 74.90],
  // B13 (75.60-78.32): "Nhưng rồi…" 75.60-75.92 ; "chợ phiên cuối năm," 76.21-76.92 ; "khách mười làng kéo đến." 77.22-78.14
  nextPlaque: [75.68, 75.98], nextOff: 78.20, gate15: [75.62, 75.95], crowd15: 75.80, flags15: seq(77.26, .07, 10),
  // wash to paper 78.20-78.86 ; then the outro beat 78.92-81.24 with the seal and both disclaimers
  sealEnd: [78.92, 79.12], disclaim: [78.92, 79.27], subOutroOff: 81.36,
};

// ---- sound events (foley + cues), exported through window.EV for mix.py ----
export function events() {
  const E = [], add = (t, type, o = {}) => { if (t != null && isFinite(t) && t > 0) E.push({ t: +t.toFixed(3), type, ...o }); };
  // B1: paper as the colours land; the plaque; the kiln smoulders; sacks
  add(0.05, 'baren', { d: .45, v: .7 }); add(0.35, 'block', { v: .4 });
  add(Q.hookPlaque[0], 'slip', { v: .8 }); add(Q.hookStamp[0], 'seal', { v: .9 });
  add(0.3, 'wind', { d: 2.0, v: .18 }); add(1.40, 'dull', { v: .35 });
  // B2: banyan, roofs (many), the crew of twenty sits down, three slips
  add(Q.slide12[0], 'scroll', { d: .26, v: .45 });
  add(Q.villagePlaque[0], 'slip', { v: .7 }); add(Q.villagePlaque[1] + .1, 'seal', { v: .6 }); add(Q.banyan2[0], 'paper', { v: .35 }); add(Q.roofs2[0], 'block', { v: .4 });
  add(Q.popIn[0], 'slip', { v: .5 }); add(Q.crewIn[0], 'slip', { v: .5 });
  Q.crew2.forEach(t => { add(t, 'paper', { v: .35 }); add(t + .1, 'steps', { d: .2, v: .1 }); });
  Q.slips2.forEach(t => add(t, 'tach', { v: .4 }));
  // B3: the porters go and come back
  add(Q.slide23[0], 'scroll', { d: .26, v: .45 });
  add(Q.firstPlaque[0], 'slip', { v: .7 });
  Q.go3.forEach(t => add(t, 'steps', { d: .6, v: .14 })); Q.back3.forEach(t => add(t, 'steps', { d: .7, v: .14 })); add(11.2, 'block', { v: .3 });
  // B4: the kiln is slow, groups arrive and sit
  add(Q.slide34[0], 'scroll', { d: .26, v: .45 });
  add(Q.slowPlaque[0], 'slip', { v: .7 }); add(Q.kiln4[0], 'block', { v: .45 }); add(Q.sand4[0], 'tach', { v: .4 });
  Q.arrive4.forEach(t => { add(t, 'steps', { d: .9, v: .14 }); add(t + .85, 'thud', { v: .3 }); });
  add(Q.ghost4, 'wash', { d: .5, v: .2 }); add(Q.dots4, 'tach', { v: .3 }); add(Q.dots4 + .3, 'tach', { v: .3 }); add(Q.dots4 + .6, 'tach', { v: .3 });
  // B5: noon, all twenty
  add(Q.slide45[0], 'scroll', { d: .26, v: .45 });
  add(Q.noonPlaque[0], 'slip', { v: .7 }); add(Q.panels5[0], 'dull', { v: .4 }); add(Q.kiln5[0], 'block', { v: .4 });
  Q.rows5.forEach(t => add(t, 'block', { v: .35 }));
  add(Q.kho5[0], 'block', { v: .45 }); add(Q.tao5[0], 'paper', { v: .3 }); add(Q.stall5[0], 'paper', { v: .3 }); add(Q.bub5[0], 'tach', { v: .4 });
  add(Q.tick5[0], 'tach', { v: .4 }); add(Q.cd5[0], 'lock', { v: .35 }); Q.ghosts5.forEach(t => add(t, 'tach', { v: .3 }));
  // B6: three teams, the boat, the price
  add(Q.slide56[0], 'scroll', { d: .26, v: .45 });
  add(Q.splitPlaque[0], 'slip', { v: .7 }); Q.bld6.forEach(w => add(w[0], 'block', { v: .4 }));
  Q.team6.forEach(t => { add(t, 'paper', { v: .35 }); add(t + .1, 'steps', { d: .3, v: .12 }); });
  add(Q.slideGB[0], 'scroll', { d: .3, v: .45 });
  add(Q.boatPlaque[0], 'slip', { v: .7 }); add(Q.hull6[0], 'block', { v: .45 }); Q.parts6.forEach(t => add(t, 'creak', { v: .45 }));
  add(Q.hole6, 'snap', { v: .5 }); add(Q.flood6[0], 'water', { d: 1.0, v: .35 }); Q.keep6.forEach(t => add(t, 'tach', { v: .4 }));
  add(Q.slideBZ[0], 'scroll', { d: .3, v: .45 });
  add(Q.pricePlaque[0], 'slip', { v: .7 }); add(Q.idle7[0], 'block', { v: .4 }); add(Q.busy7[0], 'steps', { d: 2.0, v: .14 });
  add(Q.noBorrow[0], 'pen', { d: .3, v: .3 }); add(Q.noX[0], 'dull', { v: .6 });
  // B6 -> B7: the one mõ, then the paper is turned
  add(Q.flipA[0], 'flip', { d: .75, v: .8 }); add(Q.mo1, 'mo', { v: 1 });
  // B7
  add(Q.monoPlaque[0], 'slip', { v: .8 }); add(Q.monoPlaque[1] + .1, 'seal', { v: .9 });
  add(Q.hull7[0], 'pen', { d: .5, v: .3 }); Q.part7.forEach(t => add(t, 'tach', { v: .45 })); [Q.cargo7[0], Q.cargo7[2], Q.cargo7[3]].forEach(t => add(t, 'paper', { v: .25 }));
  add(Q.water7[0], 'water', { d: .8, v: .3 }); add(Q.red7[0], 'dull', { v: .7 });
  // B8
  add(Q.out8, 'wash', { d: .3, v: .35 });
  add(Q.poolPlaque[0], 'slip', { v: .6 }); add(Q.caller8[0], 'pen', { d: .4, v: .3 }); add(Q.pool8[0], 'tach', { v: .4 }); add(Q.svcSlow8[0], 'slip', { v: .45 }); add(Q.arrSlow8[0], 'tach', { v: .4 });
  Q.cell8.forEach(t => add(t, 'tach', { v: .22 })); add(Q.poolLabel8[0], 'slip', { v: .45 }); add(Q.poolSub, 'slip', { v: .45 });
  Q.pull8.forEach(t => add(t, 'dull', { v: .3 })); add(Q.svcOther8[0], 'slip', { v: .45 }); add(Q.arrOther8[0], 'tach', { v: .4 }); add(Q.xOther8[0], 'dull', { v: .65 });
  // B9
  add(Q.out9, 'wash', { d: .3, v: .35 });
  add(Q.poolsPlaque[0], 'slip', { v: .6 }); Q.pool9.forEach(t => add(t, 'tach', { v: .4 })); Q.svc9.forEach(t => add(t, 'slip', { v: .4 })); add(Q.subTach, 'slip', { v: .45 });
  add(Q.slowA9, 'tach', { v: .4 }); Q.pullA9.forEach(t => add(t, 'dull', { v: .35 })); add(Q.redA9[0], 'dull', { v: .65 }); Q.ok9.forEach(t => add(t, 'tach', { v: .35 }));
  // B10
  add(Q.tradePlaque[0], 'slip', { v: .6 }); add(Q.chipEff[0], 'slip', { v: .5 }); add(Q.lend10[0], 'pen', { d: .3, v: .3 }); add(Q.x10[0], 'dull', { v: .6 });
  add(Q.chipMgmt[0], 'slip', { v: .5 }); add(Q.bul10[0], 'tach', { v: .45 }); add(Q.cd10[0], 'lock', { v: .5 }); add(Q.lblCb[0], 'slip', { v: .4 });
  // B11
  add(Q.out11, 'wash', { d: .3, v: .35 });
  add(Q.diffPlaque[0], 'slip', { v: .7 }); Q.wall11.forEach(t => add(t, 'creak', { v: .4 })); Q.tier11.forEach(t => add(t, 'slip', { v: .45 }));
  Q.coin11.forEach(t => add(t, 'clink', { v: .5 })); add(Q.ring11[0], 'dull', { v: .6 });
  // B12: the sheet is turned back, the cartouche, the seal
  add(Q.flipB[0], 'flip', { d: .75, v: .8 });
  add(Q.closing1[0], 'slip', { v: .6 }); add(Q.closing2[0], 'slip', { v: .5 }); add(Q.closing3[0], 'slip', { v: .5 }); add(Q.seal14[0], 'seal', { v: 1.1 });
  // B13: slide to the teaser, the gate, the crowd, ten pennants
  add(Q.slide1213[0], 'scroll', { d: .26, v: .5 }); add(Q.nextPlaque[0], 'slip', { v: .7 }); add(Q.gate15[0], 'block', { v: .5 }); add(Q.crowd15, 'crowd', { d: 2.4, v: .4 });
  Q.flags15.forEach(t => add(t, 'tach', { v: .3 }));
  // outro: the blank sheet, the seal and the two lines
  add(Q.rinse[0], 'wash', { d: .6, v: .6 }); add(Q.sealEnd[0], 'seal', { v: 1.25 }); add(Q.disclaim[0], 'slip', { v: .6 });
  return E;
}
