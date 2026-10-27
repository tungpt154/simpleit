// ds09 "Một cuốn sổ, một ngọn đèn dầu" — timeline (single source of truth for picture, subtitles, SRT and sound events).
//
// HOW THE TIMES WERE FIXED (same method as ds05-ds08; see tools/align.py, words.json):
//  1. Beat starts/durations: assets/audio/vo.vi/vo.json (symlinked as ./vo.json), TTS of script v3 (VieNeu-TTS v3 Turbo, Thanh Bình).
//     The VO is placed at 0.00 s and never cut or stretched. Beat 16 is the fixed series outro ("Follow kênh và ấn thích để không bỏ lỡ video mới!"),
//     kind "outro", 78.64-80.96 s. The picture ends at 1997 frames = 83.208 s (tail 2.24 s after the outro).
//  2. Inside a beat the storyboard only had syllable-proportional estimates. They were replaced by measurements on the real audio:
//     a) `ffmpeg silencedetect=noise=-38dB:d=0.12` on each beat_XX.wav gives every real pause (commas, colons, full stops);
//     b) faster-whisper (medium, vi, word_timestamps) on each beat file gives word onsets -> words.json. Whisper mis-hears the TTS
//        ("Redondo Sea" for "redundancy", "Hút" for "Một"), so its TEXT is ignored; only the ONSET TIMES were used,
//        and where the two disagreed the pauses won. The first word of a beat is unreliable (0.5 s pad) and is never used.
//     Values below are absolute seconds on the final timeline: measurements of this one TTS take; regenerate the VO -> redo them.
//  3. Nothing here was checked by ear; a human listen is still required (QA). "single point of failure", "database", "redundancy",
//     "replication", "replica", "availability" and "Follow" are English words in a Vietnamese voice: not judged here.

export const FPS = 24;
export const DUR = 1997 / 24;       // 83.208 s = 1997 frames; VO ends 80.96, the tail after the outro is 2.24 s
export const VO_END = 80.96;
export const q8 = t => Math.floor(t * 8 + 1e-6) / 8;
export const q12 = t => Math.floor(t * 12 + 1e-6) / 12;

const VO = await (await fetch('vo.json')).json();
export const BEAT = {};            // BEAT[n] = {t0, t1, text}
for (const b of VO.beats) BEAT[b.beat] = { t0: b.start, t1: +(b.start + b.duration).toFixed(3), text: b.text };

// Subtitles: text copied from vo.json (chunks cut at punctuation), boundaries sit in the measured pauses. [t0, t1]
const sub = (id, beat, a, b, text) => ({ id, beat, t0: a, t1: b, text });
export const SUBS = [
  sub('sub_b1', 1, 0.00, 2.46, 'Một ngọn đèn đổ… và cả chợ ngừng bán chịu.'),
  sub('sub_b2a', 2, 2.54, 4.80, 'Làng Đình Sinh, năm ấy đã có một nghìn người.'),
  sub('sub_b2b', 2, 4.88, 7.30, 'Ai nợ ai, ai đã trả, đều nằm trong một cuốn sổ —'),
  sub('sub_b2c', 2, 7.38, 8.60, 'của ông Lành, thủ bạ.'),
  sub('sub_b3a', 3, 8.68, 11.30, 'Lúc năm mươi người: ông Lành nhớ hết trong đầu.'),
  sub('sub_b3b', 3, 11.38, 12.74, 'Sổ chỉ để cho chắc.'),
  sub('sub_b4a', 4, 12.82, 14.40, 'Lúc năm trăm người: sổ dày lên.'),
  sub('sub_b4b', 4, 14.48, 17.44, 'Bà Hai cho ai mua chịu cũng sai người sang hỏi ông Lành.'),
  sub('sub_b5a', 5, 17.52, 20.20, 'Lúc một nghìn người: cả chợ bán chịu nhờ cuốn sổ ấy.'),
  sub('sub_b5b', 5, 20.30, 23.30, 'Rồi một đêm, đèn dầu đổ. Sổ cháy sém. Ông Lành lại ốm.'),
  sub('sub_b5c', 5, 23.38, 25.84, 'Ba ngày liền, không ai tra được, chợ ngừng bán chịu.'),
  sub('sub_b6a1', 6, 26.06, 27.40, 'Cụ Bá cho chép thêm hai bản:'),
  sub('sub_b6a2', 6, 27.48, 29.10, 'một để ở đình, một ở nhà cụ.'),
  sub('sub_b6b', 6, 29.18, 30.90, 'Tối nào Cam cũng chép trang mới sang.'),
  sub('sub_b6c', 6, 31.00, 33.72, 'Tốn công hơn — và ba bản phải luôn giống nhau.'),
  sub('sub_b7a', 7, 33.80, 35.78, 'Trong hệ thống, cuốn sổ duy nhất ấy là'),
  sub('sub_b7b', 7, 35.86, 38.60, 'single point of failure — điểm lỗi duy nhất.'),
  sub('sub_b8a', 8, 38.74, 40.50, 'Một chỗ mà hỏng thì cả hệ thống dừng —'),
  sub('sub_b8b', 8, 40.58, 43.44, 'ví dụ một database chỉ chạy trên đúng một máy.'),
  sub('sub_b9a', 9, 43.52, 46.00, 'Cách làng làm gọi là redundancy — dự phòng:'),
  sub('sub_b9b', 9, 46.08, 48.38, 'có nhiều bản giống nhau của cùng một thành phần.'),
  sub('sub_b10a', 10, 48.46, 51.10, 'Với dữ liệu, đó là sao chép — replication.'),
  sub('sub_b10b', 10, 51.18, 54.20, 'Mỗi bản trên máy khác là một bản sao — replica.'),
  sub('sub_b11a', 11, 54.28, 57.60, 'Một máy hỏng, vẫn còn bản khác để tra, và có thể thay thế.'),
  sub('sub_b11b', 11, 57.90, 59.40, 'Hệ thống vẫn có thể phục vụ —'),
  sub('sub_b11c', 11, 59.48, 61.86, 'gọi là availability, độ sẵn sàng.'),
  sub('sub_b12', 12, 61.94, 65.44, 'Cái giá: thêm máy, thêm tiền, và phải giữ các bản khớp nhau.'),
  sub('sub_b13a', 13, 65.52, 68.62, 'Khác với làng ở chỗ: máy chép tự động, gần như liên tục.'),
  sub('sub_b13b', 13, 68.70, 71.90, 'Nhưng thường vẫn trễ một chút, nên có lúc các bản chưa khớp.'),
  // beat 14 is shown as the vermilion cartouche (closing_line) instead of a subtitle slip: 72.14-75.24
  sub('sub_b15', 15, 75.32, 78.20, 'Nhưng rồi… bản ở đình và bản nhà ông Lành ghi khác nhau.'),
  sub('sub_outro', 16, 78.64, 81.56, 'Follow kênh và ấn thích để không bỏ lỡ video mới!'),
];

// On-screen text variables (VI). Copied from the storyboard "Bảng biến chữ" (= script column "On-screen").
// A " — " (or " · " / ": ") splits a plaque into title (Alfa Slab) + sub-line (Noto Serif); see main.js.
export const TXT = {
  hook_text: 'Một ngọn đèn đổ — cả chợ ngừng bán chịu',
  sign_nocredit: 'Không bán chịu',
  village_head: 'Làng Đình Sinh · 1.000 người',
  book_tag: '1 cuốn sổ',
  head_50: '50 người — nhớ trong đầu',
  head_500: '500 người — mọi câu hỏi về một cuốn sổ',
  head_1000: '1.000 người — sổ hỏng, chợ dừng',
  head_three: '3 bản sổ — ở 3 nơi',
  tag_cost: 'tốn công · phải giữ cho khớp',
  spof_head: 'SINGLE POINT OF FAILURE',
  spof_sub: 'điểm lỗi duy nhất (SPOF)',
  one_db: '1 database · 1 máy',
  sys_stop: 'cả hệ thống dừng',
  redundancy_def: 'redundancy — nhiều bản giống nhau',
  repl_head: 'replication — sao chép',
  replica_def: 'bản sao = replica',
  primary_label: 'Primary',
  replica_label: 'Replica',
  db_label: 'Database',
  avail_def: 'availability — độ sẵn sàng',
  avail_note: 'hệ thống còn phục vụ được',
  cost_line: 'Giá: thêm máy · thêm tiền · giữ cho khớp',
  differs_label: 'Khác với làng: chép tự động — nhưng vẫn có độ trễ',
  closing_line: 'Thứ gì chỉ có một, ngày nó hỏng, cả làng dừng lại.',
  next_ep: 'Tập sau: Hai cuốn sổ, hai con số',
  outro_line: 'Follow kênh và ấn thích để không bỏ lỡ video mới!',
  disclaimer_fiction: 'Làng Đình Sinh là làng hư cấu.',
  disclaimer_tts: 'Giọng đọc được tạo bằng TTS.',
};
{ // the closing cartouche is one variable printed in two parts (cut at the first ", ")
  const i = TXT.closing_line.indexOf(', ');
  TXT.closing_a = TXT.closing_line.slice(0, i + 1); TXT.closing_b = TXT.closing_line.slice(i + 2);
}

// Cue times (absolute seconds on the final timeline). Comment: what it is pinned to (pause from silencedetect / word onset from words.json).
export const Q = {
  // sheet changes, all inside the 0.30 s gaps between beats
  slide12: [2.26, 2.52], slide34: [12.54, 12.80], slide45: [17.24, 17.50], slide56: [25.78, 26.04],
  flipA: [33.44, 33.94], flipAmid: 33.62, mo1: 33.62,          // collapse 33.44-33.62, the one mõ at 33.62, open 33.62-33.94
  flipB: [71.78, 72.28], flipBmid: 71.96,                       // collapse 71.78-71.96, open 71.96-72.28
  slide1415: [75.04, 75.30], rinse: [78.10, 78.58],
  // B1 (0-2.24): "Một ngọn đèn đổ" 0-0.61 ; pause 0.61-0.92 ; "và cả chợ ngừng bán chịu" 0.92-2.10 (ngừng 1.50, bán 1.74)
  printY: [0.0, 0.35], printR: [0.2, 0.55], printG: [0.35, 0.7],
  hookPlaque: [0.15, 0.45], hookStamp: [0.45, 0.70],
  lampSteps: [0.0, 0.25, 0.5], oilAt: 0.5, fireAt: 0.78, signDrop1: [1.50, 1.625, 1.75], turn1: 1.80,
  // B2 (2.54-8.38): "Làng Đình Sinh," -3.14 ; "năm ấy đã có một nghìn người" 3.34-4.58 (một 3.98) ; "Ai nợ ai, ai đã trả," 5.02-6.09 ; "đều nằm trong một cuốn sổ" 6.24-7.2 (cuốn 6.96) ; "của ông Lành, thủ bạ" 7.40-8.23 (ông 7.56)
  villagePlaque: [2.60, 2.90], villageOff: 8.56,
  roofsIn: [3.95, 4.35], bookIn: [6.20, 6.50], tagIn: [6.95, 7.25], lanhIn: [7.45, 7.80], nod: [7.9, 8.1],
  // B3 (8.68-12.52): "Lúc năm mươi người:" -9.43 ; "ông Lành nhớ hết trong đầu" 9.77-10.95 ; "Sổ chỉ để cho chắc" 11.34-12.33
  headPlaque50: [8.78, 9.08], bubbleIn: [9.85, 10.15], heads: [10.15, 10.32, 10.48, 10.64, 10.80, 10.94], bump3: [11.50, 11.62],
  // B4 (12.82-17.22): "Lúc năm trăm người:" -13.49 ; "sổ dày lên," 13.80-14.47 (sổ 13.94) ; "bà Hai cho ai mua chịu cũng sai người sang hỏi ông Lành" 14.91-17.05
  headPlaque500: [12.92, 13.22], bump4: [14.00, 14.12], baFinger: [15.0, 16.2], runners: [15.20, 15.85, 16.15, 16.45], arrows4: [15.95, 16.35, 16.75],
  // B5 (17.52-25.76): "Lúc một nghìn người: cả chợ bán chịu nhờ cuốn sổ ấy." -19.82 ; "Rồi một đêm," 20.16-20.64 ; "đèn dầu đổ." 20.79-21.38 ;
  //   "Sổ cháy sém." 21.65-22.24 ; "Ông Lành lại ốm." 22.55-23.23 ; "Ba ngày liền, không ai tra được," 23.57-24.78 ; "chợ ngừng bán chịu." 24.96-25.58
  headPlaque1000: [17.62, 17.92], subLine1000: 21.90, dotArrow5: [18.6, 19.4], moonIn: [20.2, 20.5],
  lamp5: [20.85, 21.10, 21.35], oil5: 21.10, fire5: 21.62, char5: [21.75, 21.95, 22.15],
  wipe5: [22.30, 22.56], lanhIll: [22.56, 22.86], mailIn: [22.70, 23.00], sweat5: [23.0, 23.25], letters5: [23.62, 23.95, 24.28], qMark5: 23.9,
  suns: [23.62, 24.05, 24.48], signDrop5: [25.00, 25.125, 25.25], cross5: 25.35,
  // B6 (26.06-33.50): "Cụ Bá cho chép thêm hai bản:" -27.23 ; "một để ở đình," 27.50-28.09 ; "một ở nhà cụ." 28.28-28.90 ;
  //   "Tối nào Cam cũng chép trang mới sang." 29.37-30.73 ; "Tốn công hơn —" 31.12-31.66 ; "và ba bản phải luôn giống nhau." 31.97-33.29
  headPlane3: [26.16, 26.46], cuBaIn: [26.25, 26.65], dinhIn: [27.55, 27.95], nhaBaIn: [28.32, 28.72], cuBaOut: [29.00, 29.30],
  moon6: [29.30, 29.60], camRun: [29.45, 30.75], camStop1: 30.00, camStop2: 30.55, newLine1: 30.05, newLine2: 30.60, chipCost: [31.15, 31.45], sweat6: [31.40, 32.10], sync6: [32.45, 32.75],
  // B7 (33.80-38.44): "Trong hệ thống," -34.34 ; "cuốn sổ duy nhất ấy là" 34.78-35.7 ; "single point of failure" 35.8-37.14 ; "điểm lỗi duy nhất" 37.48-38.23
  spofPlaque: [34.05, 34.35], book7: [34.80, 35.10], bookShrink: [35.65, 35.80, 35.95], dbIn: [35.85, 36.15], ring7: [36.00, 37.10], chipSpof: [37.50, 37.80], out7: [38.46, 38.72],
  // B8 (38.74-43.22): "Một chỗ mà hỏng thì cả hệ thống dừng" 38.74-40.31 (hỏng 39.28, dừng ~40.1) ; "ví dụ một database chỉ chạy trên đúng một máy" 40.64-43.04
  clients8: [38.85, 39.00, 39.15], arrows8: [39.00, 39.12, 39.24], x8: [39.35, 39.55], dash8: 39.75, chipStop: [39.95, 40.25], onedbPlaque: 40.66, ring8: [42.05, 42.95], out8: [43.26, 43.50],
  // B9 (43.52-48.16): "Cách làng làm gọi là redundancy" 43.52-45.14 ; "dự phòng:" 45.52-45.91 ; "có nhiều bản giống nhau của cùng một thành phần" 46.17-48.0
  redunPlaque: 44.30, db9a: [43.70, 44.00], copyB: [44.50, 44.80], copyC: [44.95, 45.25], bracket9: [46.45, 46.75], books9: [47.15, 47.50, 47.85], out9: [48.18, 48.44],
  // B10 (48.46-53.98): "Với dữ liệu," -48.97 ; "đó là sao chép" 49.09-49.65 ; "replication" 50.0-50.67 ; "Mỗi bản trên máy khác là một bản sao" 51.23-52.98 ; "replica" 53.15-53.80
  tree10: [48.62, 49.00], replPlaque: 49.80, copyArrows: [49.95, 50.30], cam10: [50.00, 50.90], chipReplica: [52.00, 52.30], labels10: [51.40, 51.70], frame10: [52.60, 52.90], cam10b: [52.7, 53.8], out10: [53.99, 54.24],
  // B11 (54.28-61.64): "Một máy hỏng," -54.81 ; "vẫn còn bản khác để tra," 55.13-56.30 ; "và có thể thay thế." 56.50-57.35 ; "Hệ thống vẫn có thể phục vụ —" 57.95-59.22 ; "gọi là availability," 59.49-60.83 ; "độ sẵn sàng" 61.0-61.49
  tree11: [54.34, 54.62], x11: [54.70, 54.95], readNew: [55.40, 55.70], nudge11: [57.95, 59.20], availPlaque: 59.70, chipAvail: [60.30, 60.60], check11: [61.00, 61.20], out11: [61.66, 61.90],
  // B12 (61.94-65.22): "Cái giá:" -62.33 ; "thêm máy," 62.67-63.17 ; "thêm tiền," 63.36-63.82 ; "và phải giữ các bản khớp nhau." 64.03-65.06
  costPlaque: [62.00, 62.30], boxes12: [62.70, 63.00], plus12: [62.80, 63.10], tok1: 62.70, tok2: 63.40, tok3: 64.20, coins: [63.40, 63.70, 64.00], wire12: [64.30, 64.60], blink12: [64.75, 64.95], out12: [65.24, 65.50],
  // B13 (65.52-71.84): "Khác với làng ở chỗ:" -66.35 ; "máy chép tự động," 67.17-67.77 ; "gần như liên tục." 67.99-68.57 ; "Nhưng thường vẫn trễ một chút," 69.04-70.10 ; "nên có lúc các bản chưa khớp." 70.46-71.68
  differsPlaque: [65.62, 65.92], sub2At: 69.05, tree13: [65.70, 66.00], dots13: [67.10, 71.84], prim13: [67.30, 67.80, 68.25, 69.15], repl13L: [70.15], bracket13: [70.80, 71.10],
  // B14 (72.14-75.02): "Thứ gì chỉ có một," 72.14-72.94 ; "ngày nó hỏng," 73.09-73.72 ; "cả làng dừng lại." 74.08-74.82
  closingA: [72.30, 72.60], closingB: [73.05, 73.35], seal14: [74.15, 74.40], closingOff: 75.24, signUp14: [72.45, 72.60], walk14: [72.60, 73.00],
  // B15 (75.32-78.04): "Nhưng rồi…" 75.32-75.68 ; "bản ở đình và bản nhà ông Lành" 76.12-77.3 ; "ghi khác nhau" 77.3-77.84
  nextPlaque: [75.42, 75.72], books15: [75.62, 75.95], baHai15: [76.00, 76.30], roofL: [76.30, 76.55], roofR: [76.85, 77.10], tallyL: [77.30, 77.52], tallyR: [77.58, 77.80], ring15: [77.72, 77.98],
  // wash to paper in the silence 78.04-78.64 ; then the outro beat 78.64-80.96 with the seal and both disclaimers
  sealEnd: [78.64, 78.84], disclaim: [78.64, 78.99], subOutroOff: 81.56,
};

// ---- sound events (foley + cues), exported through window.EV for mix.py ----
export function events() {
  const E = [], add = (t, type, o = {}) => E.push({ t: +t.toFixed(3), type, ...o });
  // B1: silence for 0.1 s, then a zither note (mix.py); paper as the colours land; the lamp tips (woodblock, not mõ); oil; fire; the sign comes down; the seal
  add(0.05, 'baren', { d: .45, v: .7 }); add(0.35, 'block', { v: .4 }); add(0.55, 'block', { v: .45 });
  add(Q.hookPlaque[0], 'slip', { v: .8 }); add(Q.hookStamp[0], 'seal', { v: .9 });
  add(0.25, 'lock', { v: .5 }); add(0.50, 'dull', { v: .6 }); add(Q.oilAt, 'drip', { v: .5 }); add(Q.oilAt + .12, 'drip', { v: .4 });
  add(Q.fireAt, 'fire', { d: 3.0, v: .3 }); Q.signDrop1.forEach((t, i) => add(t, i === 2 ? 'block' : 'dull', { v: i === 2 ? .9 : .5 }));
  add(1.0, 'crowd', { d: 1.5, v: .35 });
  // B2: wind in the bamboo; the village cartouche; roofs; the book; the brush
  add(2.7, 'wind', { d: 5.5, v: .4 }); add(Q.villagePlaque[0], 'slip', { v: .7 }); add(Q.villagePlaque[1] + .1, 'seal', { v: .6 });
  add(Q.roofsIn[0], 'tach', { v: .5 }); add(Q.bookIn[0], 'paper', { v: .5 }); add(Q.tagIn[0], 'tach', { v: .7 }); add(Q.lanhIn[0], 'paper', { v: .45 });
  add(Q.nod[0] + .05, 'pen', { d: .5, v: .5 });
  // B3: the thought bubble, six heads
  add(Q.headPlaque50[0], 'slip', { v: .7 }); add(Q.bubbleIn[0], 'paper', { v: .45 }); Q.heads.forEach((t, i) => add(t, 'tach', { v: .3 + .03 * i }));
  add(Q.bump3[0], 'tach', { v: .5 });
  // B4: murmur, running feet, arrows
  add(Q.headPlaque500[0], 'slip', { v: .7 }); add(13.1, 'crowd', { d: 4.0, v: .5 }); add(Q.bump4[0], 'paper', { v: .5 });
  Q.runners.forEach((t, i) => add(t, 'steps', { d: .9, v: .28 + .05 * i })); Q.arrows4.forEach(t => add(t, 'tach', { v: .6 }));
  // B5: market; the lamp tips in the night; oil; fire; burnt; the sickbed; letters fall into the box; the sign
  add(Q.headPlaque1000[0], 'slip', { v: .7 }); add(17.9, 'crowd', { d: 2.0, v: .4 }); add(Q.dotArrow5[0], 'tach', { v: .4 });
  add(Q.lamp5[0], 'lock', { v: .5 }); add(Q.lamp5[1], 'dull', { v: .5 }); add(Q.lamp5[2], 'block', { v: .7 }); add(Q.oil5, 'drip', { v: .5 }); add(Q.oil5 + .15, 'drip', { v: .4 });
  add(Q.fire5, 'fire', { d: 3.2, v: .35 }); Q.char5.forEach((t, i) => add(t, 'tach', { v: .3 + .1 * i })); add(Q.subLine1000, 'slip', { v: .4 });
  add(Q.wipe5[0], 'wash', { d: .25, v: .35 }); add(Q.lanhIll[0], 'paper', { v: .4 }); add(Q.mailIn[0], 'tach', { v: .5 });
  Q.letters5.forEach((t, i) => add(t, 'paper', { v: .4 + .05 * i })); Q.suns.forEach(t => add(t, 'tach', { v: .4 }));
  Q.signDrop5.forEach((t, i) => add(t, i === 2 ? 'block' : 'dull', { v: i === 2 ? .95 : .5 })); add(Q.cross5, 'dull', { v: .6 });
  add(Q.slide56[0], 'scroll', { d: .26, v: .5 });
  // B6: three books, Cam
  add(Q.headPlane3[0], 'slip', { v: .7 }); add(26.1, 'wind', { d: 4.5, v: .25 }); add(Q.cuBaIn[0], 'paper', { v: .45 });
  add(Q.dinhIn[0], 'block', { v: .5 }); add(Q.nhaBaIn[0], 'block', { v: .5 });
  add(Q.camRun[0], 'steps', { d: .6, v: .25 }); add(Q.camRun[0] + .75, 'steps', { d: .6, v: .25 }); add(Q.newLine1, 'pen', { d: .5, v: .5 }); add(Q.newLine2, 'pen', { d: .5, v: .5 });
  add(Q.chipCost[0], 'slip', { v: .55 }); add(Q.sync6[0], 'tach', { v: .5 });
  // B6 -> B7: the one mõ, then the paper is turned
  add(Q.mo1, 'mo', { v: 1 }); add(Q.flipA[0], 'flip', { d: .75, v: .8 });
  // B7
  add(Q.spofPlaque[0], 'slip', { v: .8 }); add(Q.spofPlaque[1] + .1, 'seal', { v: .9 });
  add(Q.book7[0], 'paper', { v: .5 }); Q.bookShrink.forEach(t => add(t, 'tach', { v: .4 })); add(Q.dbIn[0], 'tach', { v: .6 }); add(Q.ring7[0], 'tach', { v: .4 });
  add(Q.ring7[0] + .5, 'tach', { v: .35 }); add(Q.chipSpof[0], 'slip', { v: .5 });
  // B8
  add(Q.out7 && Q.out7[0], 'wash', { d: .3, v: .4 });
  Q.clients8.forEach(t => add(t, 'tach', { v: .45 })); Q.arrows8.forEach((t, i) => add(t, 'tach', { v: .35 + .1 * i }));
  add(Q.x8[0], 'dull', { v: .8 }); add(Q.dash8, 'tach', { v: .3 }); add(Q.chipStop[0], 'slip', { v: .5 }); add(Q.onedbPlaque, 'slip', { v: .7 }); add(Q.ring8[0], 'tach', { v: .35 });
  // B9
  add(Q.out8[0], 'wash', { d: .3, v: .4 });
  add(Q.db9a[0], 'tach', { v: .5 }); add(Q.redunPlaque, 'slip', { v: .7 }); add(Q.copyB[0], 'block', { v: .6 }); add(Q.copyC[0], 'block', { v: .6 });
  add(Q.bracket9[0], 'dull', { v: .7 }); Q.books9.forEach(t => add(t, 'paper', { v: .4 }));
  // B10
  add(Q.out9[0], 'wash', { d: .3, v: .4 });
  add(Q.tree10[0], 'tach', { v: .5 }); add(Q.replPlaque, 'slip', { v: .7 }); Q.copyArrows.forEach(t => add(t, 'tach', { v: .55 })); add(Q.cam10[0], 'steps', { d: .8, v: .15 });
  add(Q.chipReplica[0], 'slip', { v: .5 }); add(Q.labels10[0], 'tach', { v: .4 }); add(Q.frame10[0], 'dull', { v: .7 }); add(Q.cam10b[0], 'paper', { v: .4 });
  // B11
  add(Q.out10[0], 'wash', { d: .3, v: .4 });
  add(Q.tree11[0], 'tach', { v: .5 }); add(Q.x11[0], 'dull', { v: .85 }); add(Q.readNew[0], 'tach', { v: .6 });
  add(Q.nudge11[0], 'tach', { v: .3 }); add(Q.nudge11[0] + .5, 'tach', { v: .3 }); add(Q.availPlaque, 'slip', { v: .7 }); add(Q.chipAvail[0], 'slip', { v: .5 }); add(Q.check11[0], 'lock', { v: .6 });
  // B12
  add(Q.out11[0], 'wash', { d: .3, v: .4 });
  add(Q.costPlaque[0], 'slip', { v: .7 }); add(Q.boxes12[0], 'tach', { v: .5 }); add(Q.boxes12[1], 'tach', { v: .5 }); add(Q.tok1, 'slip', { v: .4 });
  add(Q.tok2, 'slip', { v: .4 }); Q.coins.forEach(t => add(t, 'clink', { v: .4 })); add(Q.tok3, 'slip', { v: .4 }); add(Q.wire12[0], 'dull', { v: .7 }); add(Q.blink12[0], 'tach', { v: .4 });
  // B13
  add(Q.out12[0], 'wash', { d: .3, v: .4 });
  add(Q.differsPlaque[0], 'slip', { v: .7 }); add(Q.tree13[0], 'tach', { v: .5 });
  for (let i = 0; i < 9; i++) add(Q.dots13[0] + i * .12, 'tach', { v: .22 });
  Q.prim13.forEach(t => { add(t, 'tach', { v: .5 }); add(t + .12, 'tach', { v: .35 }); });
  add(Q.sub2At, 'slip', { v: .45 }); add(Q.repl13L[0], 'tach', { v: .35 }); add(Q.bracket13[0], 'dull', { v: .65 });
  // B14: the sheet is turned back, the cartouche, the seal; the sign is pulled up; market murmur returns
  add(Q.flipB[0], 'flip', { d: .75, v: .8 });
  add(Q.closingA[0], 'slip', { v: .6 }); add(Q.closingB[0], 'slip', { v: .5 }); add(Q.seal14[0], 'seal', { v: 1.1 });
  add(Q.signUp14[0], 'dull', { v: .45 }); add(Q.walk14[0], 'steps', { d: .8, v: .2 }); add(72.4, 'crowd', { d: 2.4, v: .3 });
  // B15: slide to the teaser
  add(Q.slide1415[0], 'scroll', { d: .26, v: .5 }); add(Q.nextPlaque[0], 'slip', { v: .7 });
  add(Q.books15[0], 'paper', { v: .5 }); add(Q.baHai15[0], 'tach', { v: .4 }); add(Q.roofL[0], 'block', { v: .45 }); add(Q.roofR[0], 'block', { v: .45 });
  add(Q.tallyL[0], 'tach', { v: .5 }); add(Q.tallyR[0], 'tach', { v: .5 }); add(Q.ring15[0], 'dull', { v: .6 });
  // outro: the blank sheet, the seal and the two lines
  add(Q.rinse[0], 'wash', { d: .6, v: .7 }); add(Q.sealEnd[0], 'seal', { v: 1.25 }); add(Q.disclaim[0], 'slip', { v: .6 });
  return E;
}
