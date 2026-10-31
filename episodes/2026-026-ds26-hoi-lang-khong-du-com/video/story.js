// ds26 "Hội làng không đủ cơm" — timeline (single source of truth for picture, subtitles, SRT and sound events).
//
// HOW THE TIMES WERE FIXED (same method as ds05-ds25):
//  1. Beat starts/durations: assets/audio/vo.vi/vo.json (symlinked as ./vo.json), TTS of script v2.1 (VieNeu-TTS v3 Turbo, Thanh Bình).
//     The VO is placed at 0.00 s and never cut or stretched. Beat 14 is the fixed series outro ("Follow kênh và ấn thích để không bỏ lỡ video mới!"),
//     kind "outro", 75.16-77.48 s. The picture ends at 1920 frames = 80.000 s (tail 2.52 s after the outro).
//  2. Inside a beat the storyboard only had syllable-proportional estimates. They were replaced by measurements on the real audio:
//     `ffmpeg silencedetect=noise=-30dB:d=0.06` on each beat_XX.wav gives every real pause; the phrase between two pauses is placed by those pauses
//     (inside a phrase the words are placed in proportion to their syllables). Values below are absolute seconds on the final timeline: measurements of this one TTS take;
//     regenerate the VO -> redo them.
//  3. Nothing here was checked by ear; a human listen is still required (QA). "graceful degradation", "load shedding", "autoscaling", "capacity planning", "criticality"
//     (shown, not spoken), "Follow" are English words in a Vietnamese voice: not judged here.

export const FPS = 24;
export const DUR = 1920 / 24;       // 80.000 s = 1920 frames; VO ends 77.48, the tail after the outro is 2.52 s
export const VO_END = 77.48;
export const q8 = t => Math.floor(t * 8 + 1e-6) / 8;
export const q12 = t => Math.floor(t * 12 + 1e-6) / 12;

const VO = await (await fetch('vo.json')).json();
export const BEAT = {};            // BEAT[n] = {t0, t1, text}
for (const b of VO.beats) BEAT[b.beat] = { t0: b.start, t1: +(b.start + b.duration).toFixed(3), text: b.text };

// Subtitles: text copied from vo.json (chunks cut at punctuation or in a real pause), boundaries sit in the measured pauses. [t0, t1]
const sub = (id, beat, a, b, text) => ({ id, beat, t0: a, t1: b, text });
export const SUBS = [
  sub('sub_b1', 1, 0.00, 2.36, 'Hội làng đông gấp ba… mà bếp chỉ nấu đủ một.'),
  sub('sub_b2a', 2, 2.70, 4.90, 'Làng Đình Sinh, năm ấy có tám nghìn rưỡi người.'),
  sub('sub_b2b', 2, 5.04, 7.18, 'Hội làng năm nay, khách thập phương kéo về.'),
  sub('sub_b3a', 3, 7.48, 8.80, 'Làng đã phát thẻ ở cổng.'),
  sub('sub_b3b', 3, 9.10, 11.10, 'Nhưng hội làng thì không thể đuổi khách về mãi.'),
  sub('sub_b4a', 4, 11.38, 13.60, 'Khách đông gấp ba dự tính. Bếp nấu không kịp.'),
  sub('sub_b4b', 4, 14.00, 16.60, 'Mâm này chờ mâm kia, người già ngồi đói từ sáng.'),
  sub('sub_b5a', 5, 16.88, 19.10, 'Mượn thêm bếp, gọi người xóm khác sang nấu.'),
  sub('sub_b5b', 5, 19.20, 22.02, 'Nhưng nhóm lửa, vo gạo, cơm chín — mất cả canh giờ.'),
  sub('sub_b6a', 6, 22.30, 25.05, 'Trong lúc chờ, làng cắt món phụ: không giò, không nem.'),
  sub('sub_b6b', 6, 25.15, 26.98, 'Mâm nào cũng có cơm, có canh.'),
  sub('sub_b6c', 6, 27.12, 28.80, 'Người già, trẻ nhỏ được dọn trước.'),
  sub('sub_b6d', 6, 28.95, 30.60, 'Khách đến muộn, đành hẹn dịp sau.'),
  sub('sub_b6e', 6, 30.80, 32.46, 'Cái giá: không ai được ăn đủ món.'),
  sub('sub_b7a', 7, 32.76, 35.80, 'Trong hệ thống, việc này gọi là graceful degradation —'),
  sub('sub_b7b', 7, 35.88, 37.10, 'suy giảm có kiểm soát.'),
  sub('sub_b8a', 8, 37.38, 39.38, 'Thiếu sức, hệ thống tắt bớt chức năng'),
  sub('sub_b8b', 8, 39.40, 41.05, 'không thiết yếu để giữ chức năng cốt lõi.'),
  sub('sub_b8c', 8, 41.40, 42.85, 'Trả lời có thể kém đầy đủ,'),
  sub('sub_b8d', 8, 42.98, 43.64, 'nhưng vẫn chạy.'),
  sub('sub_b9a', 9, 43.92, 46.40, 'Khi gần quá tải, hệ thống còn chủ động bỏ bớt yêu cầu,'),
  sub('sub_b9b', 9, 46.55, 47.75, 'ưu tiên theo mức quan trọng.'),
  sub('sub_b9c', 9, 48.25, 49.30, 'Gọi là load shedding.'),
  sub('sub_b9d', 9, 49.58, 51.22, 'Để những yêu cầu được nhận vẫn nhanh.'),
  sub('sub_b10a', 10, 51.50, 53.30, 'Thêm máy tự động gọi là autoscaling.'),
  sub('sub_b10b', 10, 53.65, 55.30, 'Nhưng máy mới cần thời gian để khởi động,'),
  sub('sub_b10c', 10, 55.42, 57.60, 'và đợt đông có khi qua rồi máy mới sẵn sàng.'),
  sub('sub_b10d', 10, 57.82, 59.25, 'Nên vẫn phải tính trước sức chứa —'),
  sub('sub_b10e', 10, 59.30, 60.72, 'capacity planning.'),
  sub('sub_b11a', 11, 61.00, 61.90, 'Khác với làng ở chỗ:'),
  sub('sub_b11b', 11, 62.00, 63.45, 'máy không tự biết đâu là "cơm canh".'),
  sub('sub_b11c', 11, 63.95, 66.00, 'Người làm hệ thống phải chọn trước phần nào được cắt —'),
  sub('sub_b11d', 11, 66.18, 67.34, 'và thử trước khi có chuyện.'),
  // beat 12 is shown as the vermilion cartouche (closing_line) instead of a subtitle slip: 67.84-70.56
  sub('sub_b13a', 13, 70.90, 72.98, 'Nhưng rồi… hội đông, người lạ ra vào —'),
  sub('sub_b13b', 13, 73.14, 74.58, 'có người lạ vào được kho lương.'),
  sub('sub_outro', 14, 75.16, 77.58, 'Follow kênh và ấn thích để không bỏ lỡ video mới!'),
];

// On-screen text variables (VI). Copied from the script column "On-screen" (only the pieces the script gives).
export const TXT = {
  hook_text: 'Khách gấp ba — bếp đủ một',
  village_head: 'Làng Đình Sinh · 8.500 người',
  fest_head: 'Hội làng',
  refuse_head: 'Không thể từ chối mãi',
  crowd_head: 'Đông gấp 3 — bếp không kịp',
  more_head: 'Thêm bếp — nhưng cần thời gian',
  cut_head: 'Cắt món phụ',
  cut_r1: 'giữ cơm canh',
  cut_r2: 'người già, trẻ nhỏ trước',
  grace_head: 'graceful degradation',
  grace_sub: 'suy giảm có kiểm soát',
  tile_hint: 'gợi ý',
  tile_photo: 'ảnh đẹp',
  tile_order: 'đặt hàng',
  chip_nonessential: 'nonessential',
  chip_off: 'tắt',
  chip_core: 'core function',
  chip_keep: 'giữ',
  shed_head: 'load shedding',
  shed_sub: 'ưu tiên theo criticality',
  auto_head: 'autoscaling',
  auto_sub: 'không tức thì',
  chip_capacity: 'capacity planning',
  hump_label: 'đợt đông',
  ready_label: 'máy mới sẵn sàng',
  differs_head: 'KHÁC VỚI LÀNG',
  differs_a: 'phải chọn trước',
  differs_b: 'phải thử trước',
  ledger_core: 'chính',
  ledger_side: 'phụ',
  closing_line: 'Khi không đủ cho tất cả, hãy giữ lại điều quan trọng nhất.',
  next_ep: 'Tập sau: Người lạ trong kho lương',
  outro_line: 'Follow kênh và ấn thích để không bỏ lỡ video mới!',
  disclaimer_fiction: 'Làng Đình Sinh là làng hư cấu.',
  disclaimer_tts: 'Giọng đọc được tạo bằng TTS.',
};
// the closing cartouche is one variable printed in two lines (cut after "tất cả,")
TXT.closing_1 = 'Khi không đủ cho tất cả,'; TXT.closing_2 = 'hãy giữ lại điều quan trọng nhất.';

// Cue times (absolute seconds on the final timeline). Comment: what it is pinned to (pauses from silencedetect; words placed by syllables inside a phrase).
export const Q = {
  // sheet changes, all inside the 0.30 s gaps between beats (H -> S -> V -> N -> C -> G are slides)
  slide12: [2.42, 2.68], slide23: [7.20, 7.46], slide34: [11.10, 11.36], slide45: [16.60, 16.86], slide56: [22.02, 22.28],
  flipA: [32.40, 32.90], flipAmid: 32.58, mo1: 32.58,            // collapse 32.40-32.58 (gap 32.46-32.76), the one mõ at 32.58, open 32.60-32.90
  flipB: [67.34, 67.84], flipBmid: 67.52,                         // collapse 67.34-67.52, open 67.54-67.84
  slide1314: [70.60, 70.86], rinse: [74.60, 75.08],
  // B1 (0-2.40): "Hội làng đông gấp ba…" 0-0.82 ; "mà bếp chỉ nấu đủ một." 1.28-2.20
  printY: [0.0, 0.35], printR: [0.2, 0.55], printG: [0.35, 0.7],
  hookPlaque: [0.15, 0.45], hookStamp: [0.45, 0.70], hookOff: 2.40,
  // B2 (2.70-7.18): "Làng Đình Sinh," 2.70-3.24 ; "năm ấy có tám nghìn rưỡi người." 3.57-4.84 ; "Hội làng năm nay," 5.18-5.85 ; "khách thập phương kéo về." 6.10-7.00
  villagePlaque: [2.80, 3.10], villageOff: 5.10, popIn: [3.95, 4.25], festPlaque: [5.18, 5.48], festOff: 7.18,
  gate2: [2.80, 3.15], cong2: [3.00, 3.30], dinh2: [3.05, 3.40], locals2: [3.62, 4.05, 4.50], flags2: [5.24, 5.31, 5.38, 5.45, 5.52, 5.59, 5.66, 5.73], drum2: [5.80, 6.05], guests2: [6.12, 6.36, 6.60, 6.84],
  // B3 (7.48-11.08): "Làng đã phát thẻ ở cổng." 7.48-8.52 ; "Nhưng hội làng thì không thể" 9.20-10.49 ; "đuổi khách về mãi." 10.55-10.94
  refusePlaque: [7.58, 7.88], refuseOff: 11.10, gate3: [7.55, 7.85], cong3: [7.65, 7.95], tube3: [7.75, 8.05], tok3: [8.00, 8.30], queue3: [9.26, 9.52, 9.78, 10.04], turn3: [10.56, 10.74, 10.92],
  // B4 (11.38-16.58): "Khách đông gấp ba dự tính." 11.38-12.39 ; "Bếp nấu không kịp." 12.83-13.46 ; "Mâm này chờ mâm kia," 14.11-14.96 ; "người già ngồi đói từ sáng." 15.27-16.38
  crowdPlaque: [11.48, 11.78], crowdOff: 16.60, mam4: [11.52, 11.62, 11.72, 11.82, 11.92, 12.02], crowd4: [11.70, 11.98, 12.24], bep4: [12.86, 13.16], cook4: [13.10, 13.35], smoke4: 13.30,
  glass4: [14.14, 14.40, 14.66], chain4: [14.50, 14.72, 14.94], elder4: [15.30, 15.55], sun4: [15.85, 16.15],
  // B5 (16.88-22.0): "Mượn thêm bếp," 16.88-17.32 ; "gọi người xóm khác sang nấu." 17.90-18.96 ; "Nhưng nhóm lửa," 19.31-20.25 ; "vo gạo," 20.43-20.89 ; "cơm chín" 21.08-21.5 ; "mất cả canh giờ." 21.5-21.83
  morePlaque: [17.00, 17.30], moreOff: 22.02, bep5: [16.95, 17.25], arrive5: [17.95, 18.22, 18.50], fire5: [19.40, 19.66], glass5: [19.50, 19.80], wash5: [20.46, 20.76], lid5: [21.12, 21.40], steam5: 21.30, sand5: [20.20, 20.95, 21.55],
  // B6 (22.30-32.46): "Trong lúc chờ," 22.30-23.00 ; "làng cắt món phụ: không giò, không nem." 23.29-24.89 ; "Mâm nào cũng có cơm," 25.27-26.15 ; "có canh." 26.44-26.79 ;
  //   "Người già," 27.24-27.67 ; "trẻ nhỏ được dọn trước." 27.86-28.62 ; "Khách đến muộn," 29.04-29.45 ; "đành hẹn dịp sau." 29.59-30.34 ; "Cái giá: không ai được ăn đủ món." 30.93-32.31
  cutPlaque: [23.30, 23.60], cutOff: 32.40, row1: [25.30, 25.58], row2: [27.26, 27.54],
  board6: [22.36, 22.66], xGio: [23.95, 24.20], xNem: [24.38, 24.63], gone6: [24.90, 25.12], cook6: [22.45, 22.75],
  mam6: [25.30, 25.50, 25.70], rice6: [25.62, 25.82, 26.02], canh6: [26.46, 26.56, 26.66], rau6: [26.62, 26.72, 26.82],
  elder6: [27.28, 27.50], serve6: [27.95, 28.30], late6: [29.06, 29.30], tea6: [29.40, 29.58], leave6: [29.62, 30.30], ghost6: [31.00, 31.25, 31.50],
  // B7 (32.76-37.08): "Trong hệ thống," 32.76-33.32 ; "việc này gọi là graceful degradation" 33.61-35.64 ; "— suy giảm có kiểm soát." 35.92-36.94
  ghostOff: [32.46, 33.60], gracePlaque: [32.90, 33.20], subIn7: 35.92, app7: [32.95, 33.20], tile1: [33.30, 33.54], tile2: [33.42, 33.66], tile3: [33.55, 33.85], dim7: [35.92, 36.20], red7: [36.36, 36.66], out8: 43.70,
  // B8 (37.38-43.62): "Thiếu sức," 37.38-37.64 ; "hệ thống tắt bớt chức năng" 38.10-39.36 ; "không thiết yếu" 39.42-39.85 ; "để giữ chức năng cốt lõi." 39.85-40.90 ; "Trả lời có thể kém đầy đủ," 41.50-42.71 ; "nhưng vẫn chạy." 43.05-43.46
  chipNon: [38.10, 38.40], x1: [38.95, 39.20], x2: [39.12, 39.37], chipCore: [39.90, 40.20], tick8: [40.30, 40.55], reply8: [41.52, 41.82], replyLines: [41.90, 42.15, 42.40], run8: [43.06, 43.36], out9: 43.82,
  // B9 (43.92-51.20): "Khi gần quá tải, hệ thống còn chủ động bỏ bớt yêu cầu," 43.92-46.28 ; "ưu tiên theo mức quan trọng." 46.63-47.52 ; "Gọi là load shedding." 48.34-49.16 ; "Để những yêu cầu được nhận vẫn nhanh." 49.67-51.05
  shedPlaque: [46.63, 46.93], shedTitle: 47.95, shedSub: 46.63, sys9: [43.98, 44.28], gauge9: [44.12, 44.42], reqs9: [44.40, 44.62, 44.84, 45.06, 45.28, 45.50], x9: [46.70, 46.90, 47.10], back9: [47.00, 47.20, 47.40], fast9: [49.70, 49.95, 50.20], out10: 51.18,
  // B10 (51.50-60.70): "Thêm máy tự động gọi là autoscaling." 51.50-53.11 ; "Nhưng máy mới cần thời gian để khởi động," 53.74-55.15 ; "và đợt đông có khi qua rồi máy mới sẵn sàng." 55.50-57.43 ; "Nên vẫn phải tính trước sức chứa —" 57.90-59.13 ; "capacity planning." 59.34-60.29
  autoPlaque: [51.58, 51.88], autoSub: 53.74, mach10: [51.62, 51.80], plus10: [52.15, 52.45], ghostM: [52.35, 52.65], glass10: [53.90, 54.20], axes10: [55.30, 55.60], hump10: [55.60, 56.90], ready10: [57.20, 57.50], cap10: [58.35, 58.70], book10: [58.95, 59.25], chipCap: [59.34, 59.64], out11: 60.90,
  // B11 (61.00-67.40): "Khác với làng ở chỗ:" 61.00-61.74 ; "máy không tự biết đâu là "cơm canh"." 62.04-63.30 ; "Người làm hệ thống phải chọn trước phần nào được cắt —" 64.01-65.86 ; "và thử trước khi có chuyện." 66.26-67.26
  diffPlaque: [61.04, 61.34], chipA11: [64.00, 64.30], chipB11: [66.30, 66.60], app11: [61.20, 61.50], q11: [62.30, 62.60], person11: [64.05, 64.35], ledger11: [64.40, 64.70], mark11: [65.10, 65.40], link11: [65.50, 65.80], loop11: [66.30, 66.60], tick11: [66.80, 67.05],
  // B12 (67.70-70.58): "Khi không đủ cho tất cả," 67.70-68.73 ; "hãy giữ lại điều quan trọng nhất." 69.12-70.38
  closing1: [67.84, 68.12], closing2: [69.12, 69.40], closingOff: 70.56, seal13: [70.00, 70.20], mamK: [67.72, 67.84, 67.96, 68.08, 68.20], figK: [68.10, 68.30, 68.50, 68.70, 68.90],
  // B13 (70.88-74.56): "Nhưng rồi…" 70.88-71.27 ; "hội đông," 71.40-71.71 ; "người lạ ra vào —" 72.21-72.90 ; "có người lạ vào được kho lương." 73.23-74.38
  nextPlaque: [70.98, 71.28], nextOff: 74.58, tease: [71.00, 71.30], crowdT: [71.40, 71.62, 71.84], strangerIn: [72.30, 72.90], doorOpen: [72.95, 73.35],
  // wash to paper in the silence 74.58-75.16 ; then the outro beat 75.16-77.48 with the seal and both disclaimers
  sealEnd: [75.16, 75.36], disclaim: [75.16, 75.51], subOutroOff: 77.58,
};

// ---- sound events (foley + cues), exported through window.EV for mix.py ----
export function events() {
  const E = [], add = (t, type, o = {}) => { if (t != null && isFinite(t)) E.push({ t: +t.toFixed(3), type, ...o }); };
  // B1: silence for 0.1 s, then a zither note (mix.py); paper as the colours land; the plaque; crowd murmur
  add(0.05, 'baren', { d: .45, v: .7 }); add(0.35, 'block', { v: .4 });
  add(Q.hookPlaque[0], 'slip', { v: .8 }); add(Q.hookStamp[0], 'seal', { v: .9 });
  add(0.3, 'crowd', { d: 2.1, v: .5 });
  // B2: the gate, the old man, the dinh, ten flags, the drum, guests arrive
  add(Q.slide12[0], 'scroll', { d: .26, v: .45 });
  add(Q.villagePlaque[0], 'slip', { v: .7 }); add(Q.villagePlaque[1] + .1, 'seal', { v: .6 }); add(Q.gate2[0], 'block', { v: .45 }); add(Q.cong2[0], 'paper', { v: .3 }); add(Q.dinh2[0], 'block', { v: .4 });
  Q.locals2.forEach(t => add(t, 'paper', { v: .25 })); add(Q.festPlaque[0], 'slip', { v: .6 });
  Q.flags2.forEach((t, i) => i % 2 === 0 && add(t, 'tach', { v: .3 })); add(Q.drum2[0], 'block', { v: .55 }); add(Q.drum2[1], 'dull', { v: .5 });
  Q.guests2.forEach(t => add(t, 'paper', { v: .3 })); add(6.1, 'crowd', { d: 1.2, v: .4 });
  // B3: tokens at the gate, the queue grows, guests are turned back
  add(Q.slide23[0], 'scroll', { d: .26, v: .45 });
  add(Q.refusePlaque[0], 'slip', { v: .7 }); add(Q.gate3[0], 'block', { v: .4 }); add(Q.cong3[0], 'paper', { v: .3 }); add(Q.tube3[0], 'block', { v: .4 }); add(Q.tok3[0], 'tach', { v: .4 });
  Q.queue3.forEach(t => add(t, 'paper', { v: .3 })); Q.turn3.forEach(t => add(t, 'steps', { d: .22, v: .12 }));
  // B4: too many people, the kitchen cannot keep up
  add(Q.slide34[0], 'scroll', { d: .26, v: .45 });
  add(Q.crowdPlaque[0], 'slip', { v: .7 }); Q.mam4.forEach((t, i) => i % 2 === 0 && add(t, 'block', { v: .25 })); Q.crowd4.forEach(t => add(t, 'paper', { v: .35 })); add(11.9, 'crowd', { d: 2.2, v: .55 });
  add(Q.bep4[0], 'block', { v: .45 }); add(Q.cook4[0], 'paper', { v: .3 }); Q.glass4.forEach(t => add(t, 'tach', { v: .3 })); add(Q.elder4[0], 'paper', { v: .3 }); add(Q.sun4[0], 'slip', { v: .35 });
  // B5: borrow a kitchen, light the fire, wash the rice, cook: it takes time
  add(Q.slide45[0], 'scroll', { d: .26, v: .45 });
  add(Q.morePlaque[0], 'slip', { v: .7 }); add(Q.bep5[0], 'block', { v: .45 }); Q.arrive5.forEach(t => add(t, 'paper', { v: .3 })); add(Q.fire5[0], 'wind', { d: 1.0, v: .3 }); add(Q.glass5[0], 'tach', { v: .35 });
  add(Q.wash5[0], 'wet', { v: .35 }); add(Q.lid5[0], 'dull', { v: .4 }); add(Q.sand5[2], 'tach', { v: .25 });
  // B6: cut the side dishes, plain trays, elders first, the late guest is sent away
  add(Q.slide56[0], 'scroll', { d: .26, v: .45 });
  add(Q.cutPlaque[0], 'slip', { v: .7 }); add(Q.board6[0], 'block', { v: .4 }); add(Q.xGio[0], 'dull', { v: .5 }); add(Q.xNem[0], 'dull', { v: .5 }); add(Q.gone6[0], 'wash', { d: .3, v: .3 });
  Q.mam6.forEach(t => add(t, 'block', { v: .4 })); Q.rice6.forEach(t => add(t, 'tach', { v: .25 })); Q.canh6.forEach(t => add(t, 'wet', { v: .2 })); add(Q.row1[0], 'slip', { v: .5 });
  add(Q.elder6[0], 'paper', { v: .3 }); add(Q.row2[0], 'slip', { v: .5 }); add(Q.serve6[0], 'tach', { v: .3 });
  add(Q.late6[0], 'paper', { v: .3 }); add(Q.tea6[0], 'wet', { v: .25 }); add(Q.leave6[0], 'steps', { d: .5, v: .12 }); Q.ghost6.forEach(t => add(t, 'tach', { v: .22 }));
  // B6 -> B7: the one mõ, then the paper is turned
  add(Q.flipA[0], 'flip', { d: .75, v: .8 }); add(Q.mo1, 'mo', { v: 1 });
  // B7
  add(Q.gracePlaque[0], 'slip', { v: .8 }); add(Q.gracePlaque[1] + .1, 'seal', { v: .9 }); add(Q.app7[0], 'block', { v: .45 });
  add(Q.tile1[0], 'block', { v: .35 }); add(Q.tile2[0], 'block', { v: .35 }); add(Q.tile3[0], 'block', { v: .4 }); add(Q.subIn7, 'slip', { v: .4 }); add(Q.dim7[0], 'wash', { d: .3, v: .3 }); add(Q.red7[0], 'dull', { v: .6 });
  // B8
  add(Q.chipNon[0], 'slip', { v: .5 }); add(Q.x1[0], 'dull', { v: .55 }); add(Q.x2[0], 'dull', { v: .55 }); add(Q.chipCore[0], 'slip', { v: .5 }); add(Q.tick8[0], 'tach', { v: .4 });
  add(Q.reply8[0], 'pen', { d: .3, v: .3 }); Q.replyLines.forEach(t => add(t, 'tach', { v: .22 })); add(Q.run8[0], 'tach', { v: .4 });
  // B9
  add(Q.out9, 'wash', { d: .3, v: .35 });
  add(Q.shedPlaque[0], 'slip', { v: .7 }); add(Q.sys9[0], 'block', { v: .45 }); add(Q.gauge9[0], 'block', { v: .4 }); Q.reqs9.forEach(t => add(t, 'tach', { v: .28 })); add(Q.shedSub, 'slip', { v: .4 });
  Q.x9.forEach(t => add(t, 'dull', { v: .55 })); Q.back9.forEach(t => add(t, 'pen', { d: .25, v: .22 })); Q.fast9.forEach(t => add(t, 'pen', { d: .25, v: .25 }));
  // B10
  add(Q.out10, 'wash', { d: .3, v: .35 });
  add(Q.autoPlaque[0], 'slip', { v: .7 }); add(Q.mach10[0], 'block', { v: .4 }); add(Q.mach10[1], 'block', { v: .4 }); add(Q.plus10[0], 'tach', { v: .4 }); add(Q.ghostM[0], 'block', { v: .3 }); add(Q.autoSub, 'slip', { v: .4 }); add(Q.glass10[0], 'tach', { v: .4 });
  add(Q.axes10[0], 'pen', { d: .3, v: .3 }); add(Q.hump10[0], 'pen', { d: .9, v: .3 }); add(Q.ready10[0], 'block', { v: .5 }); add(Q.cap10[0], 'pen', { d: .3, v: .3 }); add(Q.book10[0], 'block', { v: .4 }); add(Q.chipCap[0], 'slip', { v: .45 });
  // B11
  add(Q.out11, 'wash', { d: .3, v: .35 });
  add(Q.diffPlaque[0], 'slip', { v: .7 }); add(Q.chipA11[0], 'slip', { v: .45 }); add(Q.app11[0], 'block', { v: .4 }); add(Q.q11[0], 'tach', { v: .35 });
  add(Q.person11[0], 'paper', { v: .3 }); add(Q.ledger11[0], 'block', { v: .4 }); add(Q.mark11[0], 'pen', { d: .3, v: .3 }); add(Q.link11[0], 'pen', { d: .3, v: .25 });
  add(Q.chipB11[0], 'slip', { v: .45 }); add(Q.loop11[0], 'pen', { d: .4, v: .3 }); add(Q.tick11[0], 'tach', { v: .45 });
  // B12: the sheet is turned back, the cartouche, the seal
  add(Q.flipB[0], 'flip', { d: .75, v: .8 });
  Q.mamK.forEach((t, i) => i % 2 === 0 && add(t, 'block', { v: .3 })); Q.figK.forEach(t => add(t, 'paper', { v: .22 }));
  add(Q.closing1[0], 'slip', { v: .6 }); add(Q.closing2[0], 'slip', { v: .5 }); add(69.0, 'wind', { d: 1.6, v: .25 });
  add(Q.seal13[0], 'seal', { v: 1.1 });
  // B13: slide to the teaser: the granary, the stranger
  add(Q.slide1314[0], 'scroll', { d: .26, v: .5 }); add(Q.nextPlaque[0], 'slip', { v: .7 }); add(Q.tease[0], 'paper', { v: .5 });
  Q.crowdT.forEach(t => add(t, 'paper', { v: .25 })); add(Q.strangerIn[0], 'steps', { d: .5, v: .15 }); add(Q.doorOpen[0], 'creak', { v: .55 });
  // outro: the blank sheet, the seal and the two lines
  add(Q.rinse[0], 'wash', { d: .6, v: .6 }); add(Q.sealEnd[0], 'seal', { v: 1.25 }); add(Q.disclaim[0], 'slip', { v: .6 });
  return E;
}
