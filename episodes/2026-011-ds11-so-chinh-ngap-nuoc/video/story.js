// ds11 "Sổ chính ngập nước" — timeline (single source of truth for picture, subtitles, SRT and sound events).
//
// HOW THE TIMES WERE FIXED (same method as ds05-ds10; see tools/align.py, words.json):
//  1. Beat starts/durations: assets/audio/vo.vi/vo.json (symlinked as ./vo.json), TTS of script v2.1 (VieNeu-TTS v3 Turbo, Thanh Bình).
//     The VO is placed at 0.00 s and never cut or stretched. Beat 15 is the fixed series outro ("Follow kênh và ấn thích để không bỏ lỡ video mới!"),
//     kind "outro", 77.94-80.26 s. The picture ends at 1980 frames = 82.500 s (tail 2.24 s after the outro).
//  2. Inside a beat the storyboard only had syllable-proportional estimates. They were replaced by measurements on the real audio:
//     a) `ffmpeg silencedetect=noise=-38dB:d=0.12` on each beat_XX.wav gives every real pause (commas, colons, dashes, full stops);
//     b) faster-whisper (medium, vi, word_timestamps) on each beat file gives word onsets -> words.json. Whisper mis-hears the TTS
//        ("fileover", "hạt bịt"), so its TEXT is ignored; only the ONSET TIMES were used, and where the two disagreed the pauses won.
//        The first word of a beat is unreliable (0.5 s pad) and is never used.
//     Values below are absolute seconds on the final timeline: measurements of this one TTS take; regenerate the VO -> redo them.
//  3. Nothing here was checked by ear; a human listen is still required (QA). "failover", "heartbeat", "asynchronous replication", "synchronous replication"
//     and "Follow" are English words in a Vietnamese voice: not judged here.

export const FPS = 24;
export const DUR = 1980 / 24;       // 82.500 s = 1980 frames; VO ends 80.26, the tail after the outro is 2.24 s
export const VO_END = 80.26;
export const q8 = t => Math.floor(t * 8 + 1e-6) / 8;
export const q12 = t => Math.floor(t * 12 + 1e-6) / 12;

const VO = await (await fetch('vo.json')).json();
export const BEAT = {};            // BEAT[n] = {t0, t1, text}
for (const b of VO.beats) BEAT[b.beat] = { t0: b.start, t1: +(b.start + b.duration).toFixed(3), text: b.text };

// Subtitles: text copied from vo.json (chunks cut at punctuation), boundaries sit in the measured pauses. [t0, t1]
const sub = (id, beat, a, b, text) => ({ id, beat, t0: a, t1: b, text });
export const SUBS = [
  sub('sub_b1a', 1, 0.00, 1.34, 'Có sẵn sổ dự phòng.'),
  sub('sub_b1b', 1, 1.42, 3.44, 'Vậy mà bác Thiết vẫn bị đòi nợ lần nữa.'),
  sub('sub_b2a', 2, 3.66, 5.60, 'Làng Đình Sinh, năm ấy có hai nghìn người.'),
  sub('sub_b2b', 2, 5.68, 7.98, 'Sổ chính ở nhà ông Lành; bản đình chép theo.'),
  sub('sub_b3', 3, 8.20, 10.04, 'Lụt về, ngập ngõ nhà ông Lành.'),
  sub('sub_b4a', 4, 10.26, 11.66, 'Ngày đầu: chợ chờ.'),
  sub('sub_b4b', 4, 11.72, 13.40, 'Ngày thứ hai: không ai ghi được.'),
  sub('sub_b4c', 4, 13.46, 15.94, 'Ngày thứ ba: cụ Bá cho lấy bản đình làm sổ chính.'),
  sub('sub_b5a', 5, 16.16, 18.30, 'Nhưng bản đình thiếu vài dòng chưa kịp chép —'),
  sub('sub_b5b', 5, 18.38, 20.32, 'có dòng bác Thiết trả nợ hôm trước lũ.'),
  sub('sub_b6a', 6, 20.54, 23.50, 'Luật mới: ba buổi không có tin sổ chính thì coi như hỏng;'),
  sub('sub_b6b', 6, 23.57, 25.02, 'chỉ cụ Bá được quyết đổi.'),
  sub('sub_b6c', 6, 25.08, 26.62, 'Từ nay, ghi dòng nào vào sổ chính,'),
  sub('sub_b6d', 6, 26.67, 28.08, 'Cam chép ngay sang một bản khác,'),
  sub('sub_b6e', 6, 28.13, 31.02, 'có biên nhận mới báo "đã ghi". Cái giá: ghi chậm hơn.'),
  sub('sub_b7a', 7, 31.24, 33.90, 'Trong hệ thống, chuyển sang bản dự phòng khi bản chính hỏng'),
  sub('sub_b7b', 7, 33.94, 36.12, 'gọi là failover — chuyển đổi dự phòng.'),
  sub('sub_b8a', 8, 36.34, 37.64, 'Để biết máy chính còn sống,'),
  sub('sub_b8b', 8, 37.70, 40.04, 'các máy gửi tín hiệu đều đặn — heartbeat.'),
  sub('sub_b8c', 8, 40.10, 41.86, 'Quá hạn không thấy, coi như hỏng.'),
  sub('sub_b9a', 9, 42.08, 44.24, 'Nếu máy chính báo "đã ghi" trước, chép sau —'),
  sub('sub_b9b', 9, 44.30, 46.90, 'asynchronous replication — thì lúc failover,'),
  sub('sub_b9c', 9, 46.96, 48.60, 'những dòng chưa kịp chép có thể mất.'),
  sub('sub_b9d', 9, 48.80, 50.48, 'Chép càng trễ, mất càng nhiều.'),
  sub('sub_b10a', 10, 50.70, 53.04, 'Nếu chờ ít nhất một máy chép xác nhận rồi mới báo —'),
  sub('sub_b10b', 10, 53.09, 56.50, 'synchronous replication — thì khi chuyển sang đúng máy ấy,'),
  sub('sub_b10c', 10, 56.54, 58.46, 'dòng đã báo không mất chỉ vì máy chính hỏng.'),
  sub('sub_b11a', 11, 58.68, 61.74, 'Cái giá: mỗi lần ghi chờ thêm ít nhất một vòng đi về —'),
  sub('sub_b11b', 11, 61.79, 63.72, 'và bản chép hỏng thì việc ghi có thể treo.'),
  sub('sub_b12a', 12, 63.94, 66.24, 'Khác với làng ở chỗ: máy không thấy nước lụt,'),
  sub('sub_b12b', 12, 66.33, 69.38, 'chỉ thấy heartbeat im lặng — mà im lặng có khi chỉ là chậm.'),
  // beat 13 is shown as the vermilion cartouche (closing_line) instead of a subtitle slip: 69.84-73.46
  sub('sub_b14', 14, 73.82, 77.42, 'Nhưng rồi… nước rút, ông Lành về, lại ghi tiếp vào sổ cũ.'),
  sub('sub_outro', 15, 77.94, 80.36, 'Follow kênh và ấn thích để không bỏ lỡ video mới!'),
];

// On-screen text variables (VI). Copied from the storyboard "Bảng biến chữ" (= script column "On-screen").
export const TXT = {
  hook_text: 'Có sổ dự phòng — vẫn bị đòi nợ lần nữa',
  book_owe: 'Bác Thiết — còn nợ',
  village_head: 'Làng Đình Sinh · 2.000 người',
  chain: 'Sổ chính → Bản đình',
  flood_head: 'Lụt — không vào được sổ chính',
  day1: 'Ngày 1: chờ',
  day2: 'Ngày 2: không ghi được',
  day3: 'Ngày 3: đổi sang bản đình',
  gap_head: 'Bản đình thiếu những dòng chưa kịp chép',
  slip_paid: 'Bác Thiết — đã trả',
  rule_head: 'Luật mới: quá 3 buổi → coi như hỏng',
  rule_b: 'cụ Bá quyết',
  rule_c: 'chép xong, có biên nhận → mới báo "đã ghi"',
  rule_cost: 'Giá: ghi chậm hơn',
  fo_head: 'FAILOVER · chuyển đổi dự phòng',
  primary_label: 'Primary',
  standby_label: 'Standby',
  newprimary_label: 'Primary mới',
  or_label: 'hoặc',   // connective between the two possibilities of B12 (not a claim)
  hb_head: 'HEARTBEAT',
  hb_label: 'heartbeat',
  timeout_label: 'timeout',
  async_head: 'ASYNCHRONOUS REPLICATION',
  asyncname: 'asynchronous replication',
  async_a: 'async: báo "xong" → chép sau',
  async_b: '⚠ failover có thể mất dữ liệu',
  sync_head: 'SYNCHRONOUS REPLICATION',
  syncname: 'synchronous replication',
  sync_a: 'sync: chép xong + xác nhận → mới báo "xong"',
  sync_b: 'failover sang đúng bản đã xác nhận',
  cost_head: 'Giá',
  cost_a: 'chờ thêm ≥ 1 vòng đi–về',
  cost_b: 'bản chép hỏng → ghi có thể treo',
  differs_label: 'Khác với làng: máy chỉ thấy im lặng — không thấy vì sao',
  closing_line: 'Có bản dự phòng chưa đủ. Phải biết khi nào, và ai, được chuyển sang nó.',
  next_ep: 'Tập sau: Hai cuốn sổ cùng làm chủ',
  outro_line: 'Follow kênh và ấn thích để không bỏ lỡ video mới!',
  disclaimer_fiction: 'Làng Đình Sinh là làng hư cấu.',
  disclaimer_tts: 'Giọng đọc được tạo bằng TTS.',
};
{ // "Khác với làng: máy chỉ thấy im lặng — không thấy vì sao" is one variable: the head (up to ": ") is the plaque, the rest is the chip
  const i = TXT.differs_label.indexOf(': ');
  TXT.differs_head = TXT.differs_label.slice(0, i); TXT.differs_note = TXT.differs_label.slice(i + 2);
}
{ // the closing cartouche is one variable printed in two parts (cut at the first ". ")
  const i = TXT.closing_line.indexOf('. ');
  TXT.closing_a = TXT.closing_line.slice(0, i + 1); TXT.closing_b = TXT.closing_line.slice(i + 2);
}

// Cue times (absolute seconds on the final timeline). Comment: what it is pinned to (pause from silencedetect / word onset from words.json).
export const Q = {
  // sheet changes, all inside the 0.30 s gaps between beats (S -> R2 -> L -> P3 -> N -> R6 are slides)
  slide12: [3.36, 3.62], slide23: [7.92, 8.18], slide34: [9.98, 10.24], slide45: [15.88, 16.14], slide56: [20.26, 20.52],
  flipA: [30.88, 31.38], flipAmid: 31.06, mo1: 31.06,            // collapse 30.88-31.06 (in the gap 30.94-31.24 between beats 6 and 7), the one mõ at 31.06, open 31.08-31.38
  flipB: [69.24, 69.74], flipBmid: 69.42,                         // collapse 69.24-69.42, open 69.44-69.74
  slide1314: [73.54, 73.80], rinse: [77.34, 77.88],
  // B1 (0-3.36): "Có sẵn sổ dự phòng." -0.93 ; pause ; "Vậy mà bác Thiết vẫn bị đòi nợ lần nữa." 1.36-3.23 (bác Thiết 1.72, đòi nợ 2.56)
  printY: [0.0, 0.35], printR: [0.2, 0.55], printG: [0.35, 0.7],
  hookPlaque: [0.15, 0.45], hookStamp: [0.45, 0.70], shrugIn: [0.30, 0.80], owePrint: [1.80, 2.10], ringOwe: [2.50, 3.05],
  // B2 (3.66-7.90): "Làng Đình Sinh," -4.16 ; "năm ấy có hai nghìn người." 4.56-5.47 ; "Sổ chính ở nhà ông Lành;" 5.82-6.75 ; "bản đình chép theo." 6.92-7.70
  villagePlaque: [3.72, 4.02], villageOff: 7.88, popIn: [4.80, 5.10], house1: [5.86, 6.30], seal2: [6.38, 6.58], house2: [6.92, 7.30], arr2: [7.32, 7.56], chainIn: [7.42, 7.72],
  lanh2: [3.90, 4.30],
  // B3 (8.20-9.96): "Lụt về," -8.62 ; "ngập ngõ nhà ông Lành." 8.98-9.79
  floodPlaque: [8.26, 8.56], water3: [8.50, 8.90, 9.30], boat3: [9.10, 9.60], cross3: [9.62, 9.84],
  // B4 (10.26-15.86): "Ngày đầu: chợ chờ." -11.08 ; "Ngày thứ hai: không ai ghi được." 11.72-12.9 ; "Ngày thứ ba: cụ Bá cho lấy bản đình làm sổ chính." 13.46-15.69
  k1: [10.30, 10.60], sand4: [10.70, 11.00, 11.30], k2: [11.74, 12.04], penUp4: [12.30, 12.60], penDown4: [12.60, 12.90], cross4: [12.95, 13.20],
  k3: [13.48, 13.78], point4: [14.05, 14.35], seal4: [15.20, 15.40], stroke4: [15.45, 15.55, 15.65], panelsHold: 15.86,
  // B5 (16.16-20.24): "Nhưng bản đình thiếu vài dòng chưa kịp chép," -17.99 ; "có dòng bác Thiết trả nợ hôm trước lũ." 18.39-20.08
  gapPlaque: [16.24, 16.54], page5: [16.50, 16.85], blank5: [17.10, 17.38, 17.66], bracket5: [17.80, 18.20], cam5: [18.34, 18.64], lens5: [18.60, 18.95], dot5a: [18.98, 19.30], dot5b: [19.40, 19.85],
  // B6 (20.54-30.94): "Luật mới:" -21.06 ; "ba buổi không có tin sổ chính thì coi như hỏng;" 21.42-23.22 ; "chỉ cụ Bá được quyết đổi." 23.57-24.6 ; "Từ nay, ghi dòng nào vào sổ chính," 25.08-26.47 ;
  //     "Cam chép ngay sang một bản khác," 26.67-27.88 ; "có biên nhận mới báo "đã ghi"." 28.13-29.3 ; "Cái giá:" 29.68-30.08 ; "ghi chậm hơn." 30.3-30.77
  rulePlaque: [20.62, 20.92], sign6: [21.00, 21.20, 21.40], sun6: [21.50, 21.95, 22.40], cross6: [22.85, 23.05], bá6: [23.62, 23.82], chipB: [23.70, 24.00], chipBoff: 25.0,
  man6: [25.10, 25.45], dip6: [25.95, 26.20], line6: 26.15, chipC1: [26.72, 27.02], cam6a: [26.74, 27.84], leaf6: [28.00, 28.20], cam6b: [28.20, 29.20], recStamp6: [28.95, 29.15], check6: [29.20, 29.40], chipC2: [28.50, 28.80],
  chipCost: [29.72, 30.02], queue6: [30.02, 30.26, 30.50, 30.74],
  // B7 (31.24-36.04): "Trong hệ thống," -31.88 ; "chuyển sang bản dự phòng khi bản chính hỏng gọi là failover" 32.26-34.79 (gọi 33.94, failover 34.34) ; "chuyển đổi dự phòng." 35.13-35.91
  foPlaque: [31.46, 31.76], foSub: 35.16, box7: [31.62, 31.86], stb7: [31.90, 32.14], house7: [31.70, 31.96], cross7: [33.34, 33.56], arr7: [33.66, 34.10], newP: [34.38, 34.68], out7: [36.02, 36.30], ghostOff: [32.2, 33.4],
  // B8 (36.34-41.78): "Để biết máy chính còn sống," -37.35 ; "các máy gửi tín hiệu đều đặn —" 37.7-38.92 ; "heartbeat." 39.19-39.59 ; "Quá hạn không thấy," 40.12-40.91 ; "coi như hỏng." 41.05-41.64
  hbPlaque: [36.40, 36.70], hb8: [36.62, 40.10], hbLabel: [39.20, 39.50], dial8: [40.14, 40.40], needle8: [40.40, 40.62, 40.84, 41.06], redTick8: [41.06, 41.26], toLabel: [41.10, 41.36], cross8: [41.22, 41.50], out8: [41.78, 42.06],
  // B9 (42.08-50.40): "Nếu máy chính báo "đã ghi" trước," -43.31 ; "chép sau —" 43.61-44.0 ; "asynchronous replication —" 44.32-45.66 ; "thì lúc failover," 46.0-46.78 ;
  //     "những dòng chưa kịp chép có thể mất." 46.96-48.31 ; "Chép càng trễ, mất càng nhiều." 48.84-50.22
  asyncPlaque: [42.14, 42.44], cl9: [42.46, 42.76], wr9: [42.70, 42.92], pen9: 42.95, check9: [43.06, 43.28], ink9: [43.62, 44.60], anLabel: [44.50, 44.80], chipA9: [44.96, 45.26],
  cross9: [46.30, 46.52], break9: [46.60, 46.90, 47.20], ring9: [47.42, 47.92], chipB9: [48.00, 48.30], more9: [48.90, 49.40, 49.80], out9: [50.40, 50.68],
  // B10 (50.70-58.38): "Nếu chờ ít nhất một máy chép xác nhận rồi mới báo —" 50.7-52.7 ; "synchronous replication —" 53.09-54.58 ; "thì khi chuyển sang đúng máy ấy," 55.0-56.4 ; "dòng đã báo không mất chỉ vì máy chính hỏng." 56.54-58.18
  syncPlaque: [50.76, 51.06], cl10: [50.80, 51.06], wr10: [50.90, 51.12], ink10: [51.30, 52.00], rec10: [52.05, 52.85], check10: [52.80, 53.02], chipA10: [53.20, 53.50], snLabel: [53.50, 53.80],
  cross10: [55.30, 55.52], newP10: [56.06, 56.36], chipB10: [56.62, 56.92], out10: [58.46, 58.70],
  // B11 (58.68-63.64): "Cái giá:" -59.08 ; "mỗi lần ghi chờ thêm ít nhất một vòng đi về —" 59.48-61.48 ; "và bản chép hỏng thì việc ghi có thể treo." 61.79-63.44
  costPlaque: [58.60, 58.90], hg11: [59.30, 59.60], sand11: [59.95, 60.50, 60.95], loop11: [60.10, 60.60], chipA11: [60.20, 60.50], crossR11: [62.14, 62.34], stall11: [62.40, 62.70], chipB11: [62.30, 62.60], out11: [63.64, 63.92],
  // B12 (63.94-69.30): "Khác với làng ở chỗ:" -64.86 ; "máy không thấy nước lụt," 65.14-66.0 ; "chỉ thấy heartbeat im lặng —" 66.33-67.43 ; "mà im lặng có khi chỉ là chậm." 67.75-69.09
  differsPlaque: [64.04, 64.34], line12: [64.50, 64.80], eye12: [65.30, 65.70], eyeX12: [65.72, 65.92], flat12: [66.45, 66.75], chip12: [66.50, 66.80], poss1: [67.82, 68.12], poss2: [68.28, 68.58], q12t: [68.55, 68.78], pulse12: [68.70, 68.96, 69.20],
  // B13 (69.60-73.52): "Có bản dự phòng chưa đủ." -70.6 ; "Phải biết khi nào," 71.14-71.7 ; "và ai," ; "được chuyển sang nó." -73.35
  closingA: [69.84, 70.14], closingB: [71.18, 71.48], water13: [70.20, 71.20, 72.20], seal13: [72.56, 72.80], closingOff: 73.48,
  // B14 (73.82-77.34): "Nhưng rồi…" -74.49 ; "nước rút," 74.85-75.16 ; "ông Lành về," 75.41-75.95 ; "lại ghi tiếp vào sổ cũ." 76.2-77.16
  nextPlaque: [73.90, 74.20], tease: [74.08, 74.40], wade: [75.30, 75.95], shake14: [75.62, 75.80, 75.98], pen14: [76.26, 76.46], dan14: [76.40, 76.64, 76.88], lookL: 76.70, lookR: 77.00,
  // wash to paper in the silence 77.34-77.94 ; then the outro beat 77.94-80.26 with the seal and both disclaimers
  sealEnd: [77.94, 78.14], disclaim: [77.94, 78.29], subOutroOff: 80.36,
};

// ---- sound events (foley + cues), exported through window.EV for mix.py ----
export function events() {
  const E = [], add = (t, type, o = {}) => { if (t != null && isFinite(t)) E.push({ t: +t.toFixed(3), type, ...o }); };
  // B1: silence for 0.1 s, then a zither note (mix.py); paper as the colours land; the seal (woodblock thump, not mõ); the brush
  add(0.05, 'baren', { d: .45, v: .7 }); add(0.35, 'block', { v: .4 });
  add(Q.hookPlaque[0], 'slip', { v: .8 }); add(Q.hookStamp[0], 'seal', { v: .9 });
  add(Q.shrugIn[0] + .1, 'paper', { v: .35 }); add(Q.shrugIn[1], 'paper', { v: .3 });
  add(Q.owePrint[0], 'pen', { d: .5, v: .5 }); add(Q.ringOwe[0], 'tach', { v: .5 }); add(Q.ringOwe[1] - .1, 'dull', { v: .55 });
  // B2: wind in the bamboo; the village cartouche; roofs; books; the seal
  add(Q.slide12[0], 'scroll', { d: .26, v: .45 });
  add(3.8, 'wind', { d: 4.0, v: .35 }); add(Q.villagePlaque[0], 'slip', { v: .7 }); add(Q.villagePlaque[1] + .1, 'seal', { v: .6 });
  add(Q.popIn[0], 'tach', { v: .4 }); add(Q.house1[0], 'block', { v: .5 }); add(Q.house1[0] + .12, 'paper', { v: .4 }); add(Q.seal2[0], 'seal', { v: .7 });
  add(Q.house2[0], 'block', { v: .5 }); add(Q.house2[0] + .12, 'paper', { v: .4 }); add(Q.arr2[0], 'tach', { v: .5 }); add(Q.chainIn[0], 'slip', { v: .5 });
  // B3: the flood
  add(Q.slide23[0], 'scroll', { d: .26, v: .45 });
  add(Q.floodPlaque[0], 'slip', { v: .7 }); Q.water3.forEach((t, i) => add(t, 'water', { d: .8, v: .38 + .1 * i }));
  add(Q.boat3[0], 'creak', { v: .45 }); add(Q.boat3[1] - .05, 'thud', { v: .45 }); add(Q.cross3[0], 'dull', { v: .6 });
  // B4: three panels, a market murmur, the brush, the seal
  add(Q.slide34[0], 'scroll', { d: .26, v: .45 });
  add(Q.k1[0], 'slip', { v: .6 }); add(10.45, 'crowd', { d: 1.8, v: .4 }); Q.sand4.forEach(t => add(t, 'rice', { v: .4 }));
  add(Q.k2[0], 'slip', { v: .6 }); add(Q.penUp4[0], 'pen', { d: .5, v: .4 }); add(Q.cross4[0], 'dull', { v: .6 });
  add(Q.k3[0], 'slip', { v: .6 }); add(Q.point4[0], 'tach', { v: .45 }); add(Q.seal4[0], 'seal', { v: .85 }); Q.stroke4.forEach(t => add(t, 'tach', { v: .22 }));
  // B5: drips, the gap, the wet slip
  add(Q.slide45[0], 'scroll', { d: .26, v: .45 });
  add(Q.gapPlaque[0], 'slip', { v: .7 }); add(Q.page5[0], 'paper', { v: .4 }); Q.blank5.forEach((t, i) => add(t, 'tach', { v: .4 + .05 * i }));
  add(Q.bracket5[0], 'dull', { v: .75 }); add(Q.cam5[0], 'paper', { v: .4 }); add(Q.lens5[0], 'wet', { v: .6 });
  [18.5, 18.95, 19.4, 19.85].forEach(t => add(t, 'drip', { v: .35 })); add(Q.dot5a[0], 'tach', { v: .4 }); add(Q.dot5b[0], 'tach', { v: .4 });
  // B6: the law, the sign, three suns, Cam runs
  add(Q.slide56[0], 'scroll', { d: .26, v: .45 });
  add(Q.rulePlaque[0], 'slip', { v: .7 }); add(20.7, 'wind', { d: 4.0, v: .22 });
  Q.sign6.forEach((t, i) => add(t, 'dull', { v: .35 + .12 * i })); Q.sun6.forEach(t => add(t, 'tach', { v: .4 })); add(Q.cross6[0], 'dull', { v: .6 });
  add(Q.bá6[0], 'tach', { v: .45 }); add(Q.chipB[0], 'slip', { v: .5 });
  add(Q.man6[0], 'steps', { d: .5, v: .2 }); add(Q.dip6[0], 'pen', { d: .45, v: .4 }); add(Q.line6, 'tach', { v: .45 });
  add(Q.chipC1[0], 'slip', { v: .5 }); add(Q.cam6a[0], 'steps', { d: 1.0, v: .26 }); add(Q.leaf6[0], 'paper', { v: .4 });
  add(Q.chipC2[0], 'slip', { v: .45 }); add(Q.cam6b[0], 'steps', { d: 1.0, v: .26 }); add(Q.recStamp6[0], 'seal', { v: .8 }); add(Q.check6[0], 'lock', { v: .6 });
  add(Q.chipCost[0], 'slip', { v: .55 }); Q.queue6.forEach((t, i) => add(t, 'steps', { d: .35, v: .18 + .02 * i }));
  // B6 -> B7: the one mõ, then the paper is turned
  add(Q.flipA[0], 'flip', { d: .75, v: .8 }); add(Q.mo1, 'mo', { v: 1 });
  // B7
  add(Q.foPlaque[0], 'slip', { v: .8 }); add(Q.foPlaque[1] + .1, 'seal', { v: .9 });
  add(Q.box7[0], 'tach', { v: .5 }); add(Q.stb7[0], 'tach', { v: .5 }); add(Q.cross7[0], 'tach', { v: .45 }); add(Q.cross7[0] + .12, 'tach', { v: .45 });
  add(Q.arr7[0], 'dull', { v: .65 }); add(Q.newP[0], 'paper', { v: .35 }); add(Q.foSub, 'slip', { v: .5 });
  // B8
  add(Q.out7[0], 'wash', { d: .3, v: .4 });
  add(Q.hbPlaque[0], 'slip', { v: .7 });
  for (let i = 0; i < 12; i++) add(Q.hb8[0] + .12 + i * .3, 'pulse', { v: .3 });
  add(Q.hbLabel[0], 'slip', { v: .45 }); add(Q.dial8[0], 'paper', { v: .35 }); Q.needle8.forEach((t, i) => add(t, 'tach', { v: .35 + .05 * i }));
  add(Q.redTick8[0], 'dull', { v: .7 }); add(Q.cross8[0], 'tach', { v: .4 });
  // B9
  add(Q.out8[0], 'wash', { d: .3, v: .4 });
  add(Q.asyncPlaque[0], 'slip', { v: .7 }); add(Q.cl9[0], 'tach', { v: .4 }); add(Q.wr9[0], 'pen', { d: .4, v: .45 }); add(Q.check9[0], 'lock', { v: .55 });
  for (let i = 0; i < 6; i++) add(Q.ink9[0] + i * .16, 'tach', { v: .2 }); add(Q.anLabel[0], 'slip', { v: .4 }); add(Q.chipA9[0], 'slip', { v: .5 });
  add(Q.cross9[0], 'tach', { v: .45 }); add(Q.cross9[0] + .12, 'tach', { v: .45 }); Q.break9.slice(1).forEach(t => add(t, 'drip', { v: .45 }));
  add(Q.ring9[0], 'dull', { v: .7 }); add(Q.chipB9[0], 'slip', { v: .5 }); Q.more9.forEach(t => add(t, 'drip', { v: .38 }));
  // B10
  add(Q.out9[0], 'wash', { d: .3, v: .4 });
  add(Q.syncPlaque[0], 'slip', { v: .7 }); add(Q.cl10[0], 'tach', { v: .4 }); add(Q.wr10[0], 'pen', { d: .4, v: .45 });
  for (let i = 0; i < 4; i++) add(Q.ink10[0] + i * .18, 'tach', { v: .22 }); add(Q.rec10[0] + .2, 'seal', { v: .75 }); add(Q.check10[0], 'lock', { v: .55 });
  add(Q.chipA10[0], 'slip', { v: .5 }); add(Q.snLabel[0], 'slip', { v: .4 }); add(Q.cross10[0], 'tach', { v: .45 }); add(Q.cross10[0] + .12, 'tach', { v: .45 }); add(Q.newP10[0], 'paper', { v: .35 }); add(Q.chipB10[0], 'slip', { v: .5 });
  // B11
  add(Q.out10[0], 'wash', { d: .24, v: .35 });
  add(Q.costPlaque[0], 'slip', { v: .7 }); add(Q.hg11[0], 'paper', { v: .35 }); Q.sand11.forEach(t => add(t, 'rice', { v: .4 })); add(Q.chipA11[0], 'slip', { v: .5 });
  add(Q.crossR11[0], 'dull', { v: .7 }); add(Q.stall11[0], 'lock', { v: .6 }); add(Q.chipB11[0], 'slip', { v: .5 });
  // B12
  add(Q.out11[0], 'wash', { d: .24, v: .35 });
  add(Q.differsPlaque[0], 'slip', { v: .7 });
  for (let i = 0; i < 6; i++) add(Q.line12[0] + .1 + i * .3, 'pulse', { v: .26 });
  add(Q.eye12[0], 'water', { d: .6, v: .25 }); add(Q.eyeX12[0], 'tach', { v: .45 });
  add(Q.flat12[0], 'dull', { v: .4 }); add(Q.chip12[0], 'slip', { v: .45 }); add(Q.poss1[0], 'tach', { v: .45 }); add(Q.poss2[0], 'tach', { v: .45 });
  add(Q.q12t[0], 'dull', { v: .5 }); Q.pulse12.forEach(t => add(t, 'pulse', { v: .28 }));
  // B13: the sheet is turned back, the cartouche, the water goes down, the seal
  add(Q.flipB[0], 'flip', { d: .75, v: .8 });
  add(Q.closingA[0], 'slip', { v: .6 }); add(Q.closingB[0], 'slip', { v: .5 }); Q.water13.forEach((t, i) => add(t, 'water', { d: .8, v: .3 })); add(Q.seal13[0], 'seal', { v: 1.1 });
  // B14: slide to the teaser, wading, the pen
  add(Q.slide1314[0], 'scroll', { d: .26, v: .5 }); add(Q.nextPlaque[0], 'slip', { v: .7 }); add(Q.tease[0], 'paper', { v: .5 });
  add(Q.wade[0], 'water', { d: 1.0, v: .4 }); Q.shake14.forEach(t => add(t, 'drip', { v: .35 })); add(Q.pen14[0], 'pen', { d: .5, v: .4 });
  Q.dan14.forEach(t => add(t, 'pen', { d: .3, v: .3 })); add(Q.lookL, 'paper', { v: .3 }); add(Q.lookR, 'paper', { v: .3 });
  // outro: the blank sheet, the seal and the two lines
  add(Q.rinse[0], 'wash', { d: .6, v: .7 }); add(Q.sealEnd[0], 'seal', { v: 1.25 }); add(Q.disclaim[0], 'slip', { v: .6 });
  return E;
}
