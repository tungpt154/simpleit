// ds05 "Chờ đến bao giờ?" — timeline (single source of truth for picture, subtitles, SRT and sound events).
//
// HOW THE TIMES WERE FIXED (same method as ds02-ds04; see tools/align.py, words.json):
//  1. Beat starts/durations: assets/audio/vo.vi/vo.json (symlinked as ./vo.json). The VO is placed at 0.00 s and never cut or stretched.
//     Beat 14 is the fixed series outro ("Follow kênh và ấn thích để không bỏ lỡ video mới!"), kind "outro", 76.12-78.44 s.
//     (The VO was regenerated once: all cue times below were written against the first take (Q0) and are carried to the current take by W(), a per-beat linear map
//      of old beat start/end -> new start/end; subtitle boundaries and the tail were then re-measured on the new take (words.json, silencedetect).)
//  2. Inside a beat the storyboard only had syllable-proportional estimates. They were replaced by measurements on the real audio:
//     a) `ffmpeg silencedetect=noise=-38dB:d=0.12` on each beat_XX.wav gives every real pause (commas, colons, full stops);
//     b) faster-whisper (medium, vi, word_timestamps) on each beat file gives word onsets -> words.json. Whisper mis-hears the TTS
//        ("Khư", "ngọt" for "Ngọ", "Timeout" ...), so its TEXT is ignored; only the ONSET TIMES were used, and where the two disagreed the pauses win.
//        The first word of a beat is unreliable (0.5 s pad) and is never used.
//     Values below are absolute seconds on the final timeline: measurements of this one TTS take; regenerate the VO -> redo them.
//  3. Nothing here was checked by ear; a human listen is still required (QA). "timeout", "request" and "Follow" are English words in a Vietnamese voice: not judged here.

export const FPS = 24;
export const DUR = 1936 / 24;       // 80.667 s = 1936 frames; VO ends 78.44, the tail after the outro is 2.23 s
export const VO_END = 78.44;
export const q8 = t => Math.floor(t * 8 + 1e-6) / 8;
export const q12 = t => Math.floor(t * 12 + 1e-6) / 12;

const VO = await (await fetch('vo.json')).json();
export const BEAT = {};            // BEAT[n] = {t0, t1, text}
for (const b of VO.beats) BEAT[b.beat] = { t0: b.start, t1: +(b.start + b.duration).toFixed(3), text: b.text };

// Subtitles: text copied from vo.json (chunks cut at punctuation), boundaries sit in the measured pauses. [t0, t1]
const sub = (id, beat, a, b, text) => ({ id, beat, t0: a, t1: b, text });
export const SUBS = [
  sub('sub_b1', 1, 0.00, 2.86, 'Bà Hai chờ một lá thư. Khách của bà chờ bà.'),
  sub('sub_b2a', 2, 2.94, 5.12, 'Làng Đình Sinh, năm ấy có một nghìn người.'),
  sub('sub_b2b', 2, 5.26, 6.30, 'Khách hỏi mua dao,'),
  sub('sub_b2d', 2, 6.38, 9.12, 'bà Hai gửi thư sang lò rèn bên xóm Bến hỏi giá.'),
  sub('sub_b2c', 2, 9.30, 11.86, 'Phải có trả lời, bà mới báo được cho khách.'),
  sub('sub_b3', 3, 11.96, 14.54, 'Chờ một khắc: bình thường. Cam đi rồi về.'),
  sub('sub_b4a', 4, 14.66, 16.20, 'Chờ nửa buổi: khách bỏ đi.'),
  sub('sub_b4b', 4, 16.40, 18.52, 'Bà vẫn ngồi, vì biết đâu Cam sắp về.'),
  sub('sub_b4c', 4, 18.62, 20.10, 'Gạo không bán, quầy không dọn.'),
  sub('sub_b5a', 5, 20.24, 22.36, 'Trời tối: Cam kẹt ở bến đò, đò hỏng.'),
  sub('sub_b5b', 5, 22.50, 25.60, 'Không ai báo về. Bà Hai không biết nên chờ tiếp hay thôi.'),
  sub('sub_b6a', 6, 25.82, 28.60, 'Từ đó bà đặt lệ: quá giờ Ngọ chưa có tin thì thôi,'),
  sub('sub_b6b', 6, 28.68, 30.06, 'bán thứ khác, mai tính.'),
  sub('sub_b6c', 6, 30.30, 32.00, 'Nhưng có hôm bà đặt giờ sớm quá.'),
  sub('sub_b6d', 6, 32.38, 35.06, 'Bà vừa dẹp đơn, Cam về tới nơi — bỏ cuộc oan.'),
  sub('sub_b7a', 7, 35.24, 37.10, 'Trong hệ thống, giờ Ngọ ấy là timeout:'),
  sub('sub_b7b', 7, 37.30, 40.14, 'thời gian tối đa bên gọi chịu chờ một request.'),
  sub('sub_b8a', 8, 40.26, 42.46, 'Không có timeout, request có thể treo mãi,'),
  sub('sub_b8c', 8, 42.54, 43.62, 'giữ chặt tài nguyên.'),
  sub('sub_b8b', 8, 43.78, 46.70, 'Nhiều request treo cùng lúc, máy có thể cạn tài nguyên.'),
  sub('sub_b9a', 9, 46.88, 49.86, 'Chọn giá trị là chuyện khó. Dài quá thì timeout mất tác dụng.'),
  sub('sub_b9b', 9, 50.22, 53.30, 'Ngắn quá thì báo lỗi oan, rồi bị gửi lại, càng thêm tải.'),
  sub('sub_b10a', 10, 53.50, 56.06, 'Một cách hay dùng: đo thời gian phản hồi thường ngày,'),
  sub('sub_b10b', 10, 56.20, 58.74, 'rồi chọn mức mà chỉ rất ít request bị cắt oan —'),
  sub('sub_b10d', 10, 58.90, 60.66, 'ví dụ 0,1%.'),
  sub('sub_b11a', 11, 60.76, 63.30, 'Khác với làng ở chỗ: bà Hai dẹp đơn là xong chuyện.'),
  sub('sub_b11b', 11, 63.44, 66.44, 'Máy hết giờ chỉ là thôi chờ — request không tự bị huỷ.'),
  sub('sub_b11c', 11, 66.58, 69.26, 'Bên kia có thể vẫn đang làm, hoặc đã làm xong.'),
  // beat 12 is shown as the vermilion cartouche (closing_line) instead of a subtitle slip: 69.46-72.40
  sub('sub_b13', 13, 72.48, 75.82, 'Nhưng rồi… quá giờ rồi — thư đã tới lò rèn hay chưa?'),
  sub('sub_outro', 14, 76.12, 79.04, 'Follow kênh và ấn thích để không bỏ lỡ video mới!'),
];

// On-screen text variables (VI). Copied from the storyboard "Bảng biến chữ". A " — " splits a plaque into title (Alfa Slab) + sub-line (Noto Serif).
export const TXT = {
  hook_text: 'Bà Hai chờ thư — khách chờ bà',
  village_name: 'Làng Đình Sinh', village_stats: '1.000 người',
  route_a: 'Bà Hai', route_b: 'Cam', route_c: 'lò rèn xóm Bến',
  head_quick: 'Một khắc — bình thường',
  head_half: 'Nửa buổi — khách bỏ đi',
  head_dark: 'Trời tối — không tin tức',
  head_rule: 'Lệ — quá giờ Ngọ thì thôi',
  head_early: 'Đặt sớm quá — bỏ cuộc oan',
  timeout_title: 'TIMEOUT — giờ hẹn',
  caller_tag: 'bên gọi', request_tag: 'request',
  no_timeout_term: 'no timeout', held_gloss: 'tài nguyên bị giữ',
  too_short_label: 'quá ngắn', too_long_label: 'quá dài',
  too_long_gloss: 'quá dài = ít tác dụng', too_short_gloss: 'quá ngắn = báo lỗi oan',
  axis_label: 'thời gian phản hồi',
  ex_line1: 'ví dụ: chấp nhận 0,1% cắt oan', ex_line2: 'timeout ≈ p99.9',   // the arrow before ex_line2 is drawn as a shape
  p999_gloss: '= mốc mà 99,9% request xong trước đó',
  source_note: "Nguồn: AWS Builders' Library",
  differs_label: 'Khác với làng: hết giờ ≠ huỷ việc — chỉ là thôi chờ',
  closing_line: 'Không có giờ hẹn, chờ đợi có thể không có hồi kết.',
  next_ep: 'Tập sau: Thư lạc hay chỉ đến chậm?',
  outro_line: 'Follow kênh và ấn thích để không bỏ lỡ video mới!',
  disclaimer_fiction: 'Làng Đình Sinh là làng hư cấu.',
  disclaimer_tts: 'Giọng đọc được tạo bằng TTS.',
};

// Cue times (absolute seconds). Comment after each: what it is pinned to (word onset from words.json / pause).
const Q0 = {
  // B1 hook (0-2.56): "chờ một lá thư" 0.48-1.0 ; "Khách của bà chờ bà" 1.68-2.4
  printY: [0.0, 0.35], printR: [0.2, 0.55], printG: [0.35, 0.7],
  hookPlaque: [0.30, 0.60], hookStamp: [0.60, 0.85],
  bubbleA: [0.75, 1.15], dotsA: 1.25, arrowA: [1.62, 1.92],
  slide12: [2.56, 2.81],
  // B2 (2.86-10.86)  "Làng Đình Sinh" 3.0 ; "một nghìn" 4.25 ; "Khách hỏi mua dao" 5.32-5.9 ; "bà Hai gửi thư" 6.24-6.7 ; "sang lò rèn bên xóm Bến" 6.76-7.7 ; "Phải có trả lời" 8.8-9.2 ; "bà mới báo được cho khách" 9.8-10.6
  villagePlaque: [2.95, 3.25], statsLine: 4.25,
  camIn: [5.70, 6.40], askHand: [5.30, 5.85], knifeBubble: [5.45, 5.85], letterPass: [6.25, 6.90], camRun: [7.05, 8.35],
  chip: [6.24, 6.95, 7.45], replyTurn: [8.72, 9.25], replyBubble: [8.95, 9.35], tellArrow: [9.85, 10.25],
  slide23: [10.86, 11.11],
  // B3 (11.16-13.40)  "bình thường" 11.8-12.1 ; "Cam đi rồi về" 12.54-13.1
  headQuick: [11.20, 11.50], drip: 11.30, mark1: 12.20, camBack: [12.45, 13.05], camHold: 13.05, hand: [13.10, 13.50],
  slide34: [13.40, 13.65],
  // B4 (13.70-18.98)  "khách bỏ đi" 14.78-15.1 ; "Bà vẫn ngồi" 15.8-16.0 ; "biết đâu Cam sắp về" 16.44-17.5 ; "Gạo không bán, quầy không dọn" 17.76-18.7
  headHalf: [13.80, 14.10], leave: [14.55, 15.95], bubbleD: [16.05, 16.45], bubbleOutD: [18.55, 18.9], tilt: [17.45, 18.45],
  slide45: [18.98, 19.23],
  // B5 (19.28-24.56)  "Trời tối" 19.3-19.6 ; "Cam kẹt ở bến đò" 20.2-20.9 ; "đò hỏng" 21.16-21.4 ; "Không ai báo về" 21.82-22.47 ; "Bà Hai không biết nên chờ tiếp hay thôi" 23.04-24.4
  headDark: [19.40, 19.70], ferryIn: [19.45, 20.05], boatTilt: [21.15, 21.55], cellIn: [21.65, 22.10], dotted: [21.95, 22.45], broken: 22.45, ponder: [23.05, 23.55],
  slide56: [24.56, 24.81],
  // B6 (24.86-33.74)  "đặt lệ" 25.36-25.7 ; "quá giờ Ngọ" 26.14-26.5 ; "chưa có tin" 26.74-27.1 ; "thì thôi" 27.24-27.5 ; "bán thứ khác" 28.0-28.4 ; "mai tính" 28.74-29.0 ;
  //     "Nhưng có hôm" 29.66-30.1 ; "đặt giờ sớm quá" 30.3-30.9 ; "Bà vừa dẹp đơn" 31.38-31.9 ; "Cam về tới nơi" 32.32-32.8 ; "bỏ cuộc oan" 33.14-33.6
  headRule: [24.95, 25.25], headEarly: [29.50, 29.80],
  tick1: [25.30, 25.65], sunUp: [24.90, 26.30], sunPass: [27.40, 28.60],
  crossA: [27.20, 27.70], custA: [27.85, 28.45], giveRice: [28.45, 28.95], foldSheet: [28.95, 29.25],
  sunB: [29.45, 31.45], tickSlide: [30.20, 30.85], dashed: 30.90, custB: [29.55, 30.0],
  crossB: [31.55, 32.00], turnBack: 32.05, camIn6: [32.20, 33.00], breath: 32.95,
  // the one mõ lands in the gap 33.74-34.04, the paper is turned over
  mo1: 33.84, flip1: [33.62, 34.30], flip1mid: 33.86,
  // B7 (34.04-38.92)  "hệ thống" 34.2-34.5 ; "giờ Ngọ ấy là" 35.02-35.6 ; "timeout" 35.76-36.1 ; "thời gian tối đa" 36.28-36.95 ; "bên gọi chịu chờ" 37.48-38.2 ; "request" 38.32
  backTitle: [34.30, 34.60], whoIn: [34.55, 34.90], forgeIn: [34.75, 35.10], sunIn: [35.00, 35.35], sunToClock: [35.40, 36.10], fanIn: [35.85, 36.20],
  arrowReq: [37.45, 37.95], callerTag: 37.55, requestTag: 38.30,
  // B8 (39.22-45.94)  "Timeout" 39.54 ; "request có thể treo mãi" 40.5-41.5 ; "giữ chặt tài nguyên" 42.02-42.7 ; "Nhiều request treo cùng lúc" 43.28-44.4 ; "máy có thể cạn tài nguyên" 44.88-45.9
  noTimeoutOut: [39.40, 39.60], noLabel: [39.50, 39.80], hangIn: [40.30, 40.75], barIn: [41.90, 42.30], clamp: [42.30, 45.00],
  hang: [43.30, 43.60, 43.90, 44.20], drain: [45.00, 45.30, 45.60],
  out8: [45.94, 46.24],
  // B9 (46.24-52.96)  "khó" 46.94-47.2 ; "Dài quá" 47.92-48.3 ; "mất tác dụng" 48.88-49.3 ; "Ngắn quá" 50.06-50.4 ; "báo lỗi oan" 50.58-50.95 ; "bị gửi lại" 51.46-52.0 ; "càng thêm tải" 52.26-52.7
  sliderIn: [46.30, 46.70], knobShake: [46.90, 47.55], knobRight: [47.95, 48.85], farewell: [48.90, 49.45], knobLeft: [50.05, 50.40], blockX: [50.62, 50.92], loopBack: [51.40, 52.00], pile: [52.20, 52.50, 52.80],
  longGloss: 48.00, shortGloss: 50.05,
  out9: [52.96, 53.26],
  // B10 (53.26-60.62)  "đo thời gian phản hồi" 54.66-55.7 ; "rồi chọn mức" 56.3-56.7 ; "chỉ rất ít request bị cắt oan" 56.8-58.6 ; "ví dụ 0,1%" 59.24-60.4
  chartIn: [53.40, 53.75], cols: [54.40, 56.00], axisLabel: 54.85, redLine: [56.40, 56.75], tailFill: [57.10, 57.45],
  ex1: 57.90, ex2: 58.30, gloss: 58.60, src: 58.90,
  out10: [60.62, 60.92],
  // B11 (60.92-69.64)  "Khác với làng ở chỗ" 61.06-61.7 ; "bà Hai dẹp đơn là xong chuyện" 62.2-63.1 ; "Máy hết giờ chỉ là thôi chờ" 63.92-64.95 ; "request không tự bị huỷ" 65.48-66.5 ; "vẫn đang làm" 67.14-68.1 ; "hoặc đã làm xong" 68.4-69.2
  differs: [60.95, 61.25], villageIn: [61.05, 61.80], crossRed: [62.20, 62.65], arrowFade: [62.90, 63.30], redOut: [63.45, 63.85],
  clockIn: [63.95, 64.30], handSweep: [64.20, 64.72], turnAway: 65.20, arrowGo: [65.45, 66.75], fireOn: 67.30, sectorOut: [67.10, 67.35], forge2: [68.70, 69.10],
  out11: [69.64, 69.84],
  // B11 -> B12: flip back to the front
  flip2: [69.64, 70.30], flip2mid: 69.88,
  // B12 (69.94-72.50)  "Không có giờ hẹn" 69.94-70.5 ; "chờ đợi có thể không có hồi kết" 70.96-72.4
  closing: [70.05, 70.40], seal12: [71.95, 72.20], giveRice12: [70.3, 71.0],
  // B12 -> B13: slide to the late-afternoon print
  slide7: [72.50, 72.75],
  // B13 (72.80-75.84)  "Nhưng rồi…" 72.9-73.3 ; "Quá giờ rồi" 73.7-74.1 ; "thư đã tới lò rèn hay chưa" 74.42-75.7
  nextPlaque: [72.90, 73.20], sunPast: [73.00, 73.70], tap: [73.70, 74.40], pushForge: [74.40, 75.60],
  // wash to paper in the silence 75.84-76.44; then the outro beat 76.44-78.76 with the seal and both disclaimers
  rinse: [75.90, 76.40], sealEnd: [76.46, 76.66], disclaim: [76.60, 76.90], outroSub: [76.44, 76.64],
  subOutroOff: 79.36,
};

// ---- carry the first-take cue times to the current take ----
const OLD = [[1, 0, 2.56], [2, 2.86, 10.86], [3, 11.16, 13.40], [4, 13.70, 18.98], [5, 19.28, 24.56], [6, 24.86, 33.74], [7, 34.04, 38.92], [8, 39.22, 45.94], [9, 46.24, 52.96], [10, 53.26, 60.62], [11, 60.92, 69.64], [12, 69.94, 72.50], [13, 72.80, 75.84], [14, 76.44, 78.76]];
const PTS = []; for (const [n, a, b] of OLD) { PTS.push([a, BEAT[n].t0]); PTS.push([b, BEAT[n].t1]); }
export const W = t => {
  if (t <= PTS[0][0]) return t + PTS[0][1] - PTS[0][0];
  for (let i = 1; i < PTS.length; i++) if (t <= PTS[i][0]) { const [a0, b0] = PTS[i - 1], [a1, b1] = PTS[i]; return a1 === a0 ? b1 : b0 + (t - a0) * (b1 - b0) / (a1 - a0); }
  const l = PTS[PTS.length - 1]; return t + l[1] - l[0];
};
const warp = v => typeof v === 'number' ? +W(v).toFixed(3) : Array.isArray(v) ? v.map(warp) : v;
export const Q = Object.fromEntries(Object.entries(Q0).map(([k, v]) => [k, warp(v)]));
// re-measured on the current take: the wash to paper sits in the silence before the outro, and the seal and BOTH disclaimers reveal from the very first instant of the outro
const O = BEAT[14].t0;
Object.assign(Q, { rinse: [O - .54, O - .04], sealEnd: [O, O + .2], disclaim: [O, O + .35], outroSub: [O, O + .2], subOutroOff: BEAT[14].t1 + .6 });

// ---- sound events (foley + cues), exported through window.EV for mix.py ----
export function events() {
  const E = [], add = (t, type, o = {}) => E.push({ t: +t.toFixed(3), type, ...o });
  // B1: silence for 0.15 s, then the zither note (mix.py); market murmur and a far cock, paper as the colours land, the seal
  add(W(0.05), 'baren', { d: .45, v: .7 }); add(W(0.35), 'block', { v: .4 }); add(W(0.55), 'block', { v: .45 }); add(W(0.75), 'block', { v: .5 });
  add(Q.hookPlaque[0], 'slip', { v: .8 }); add(Q.hookStamp[0], 'seal', { v: .9 });
  add(W(0.2), 'crowd', { d: 2.8, v: .5 });
  add(Q.bubbleA[0], 'slip', { v: .5 }); add(Q.arrowA[0], 'tach', { v: .6 });
  add(Q.slide12[0], 'scroll', { d: .26, v: .6 });
  // B2: wind in the bamboo, the letter goes over the counter, bare feet
  add(Q.villagePlaque[0], 'slip', { v: .7 }); add(Q.villagePlaque[1] + .1, 'seal', { v: .6 }); add(Q.statsLine, 'tach', { v: .8 });
  add(W(3.3), 'wind', { d: 7.2, v: .45 });
  add(Q.knifeBubble[0], 'slip', { v: .5 });
  add(Q.camIn[0], 'steps', { d: .6, v: .35 });
  add(Q.letterPass[0] + .1, 'paper', { v: .55 }); add(Q.letterPass[1], 'dull', { v: .5 });
  Q.chip.forEach(t => add(t, 'tach', { v: .6 }));
  add(Q.camRun[0], 'steps', { d: 1.2, v: .4 });
  add(Q.replyBubble[0], 'slip', { v: .5 }); add(Q.tellArrow[0], 'tach', { v: .6 });
  add(Q.slide23[0], 'scroll', { d: .26, v: .6 });
  // B3: two drops of the water clock, bare feet, the letter handed back
  add(Q.headQuick[0], 'slip', { v: .7 });
  add(W(11.55), 'drip', { v: .6 }); add(W(11.95), 'drip', { v: .6 }); add(Q.mark1, 'tach', { v: .6 });
  add(Q.camBack[0], 'steps', { d: .7, v: .4 }); add(Q.hand[0] + .1, 'paper', { v: .5 });
  add(Q.slide34[0], 'scroll', { d: .26, v: .6 });
  // B4: customers leave one by one, a woodblock for each
  add(Q.headHalf[0], 'slip', { v: .7 });
  [14.75, 15.1, 15.5].forEach(t => add(W(t), 'tach', { v: .6 })); add(W(14.6), 'steps', { d: 1.2, v: .3 });
  add(Q.bubbleD[0], 'slip', { v: .5 });
  add(Q.tilt[0], 'baren', { d: .5, v: .25 });
  add(Q.slide45[0], 'scroll', { d: .26, v: .6 });
  // B5: night: crickets, frogs far away, water, a creaking plank, the oar breaks
  add(Q.headDark[0], 'slip', { v: .7 });
  add(W(19.35), 'cricket', { d: 5.0, v: .5 }); add(Q.ferryIn[0], 'water', { d: 5.0, v: .7 });
  add(W(20.75), 'dull', { v: .45 }); add(Q.boatTilt[0] + .1, 'rip', { d: .3, v: .5 }); add(W(21.28), 'lock', { v: .7 });
  add(Q.cellIn[0], 'slip', { v: .6 }); add(Q.dotted[0], 'tach', { v: .5 }); add(Q.broken, 'dull', { v: .7 });
  add(Q.ponder[0], 'tach', { v: .5 });
  add(Q.slide56[0], 'scroll', { d: .26, v: .6 });
  // B6: the brush sweeps across the sheet, the notch is cut, a customer takes rice
  add(Q.headRule[0], 'slip', { v: .7 });
  add(Q.tick1[0], 'lock', { v: .8 });
  add(Q.crossA[0], 'pen', { d: .6, v: .8 });
  add(Q.custA[0], 'steps', { d: .6, v: .3 }); add(Q.giveRice[0] + .1, 'paper', { v: .5 });
  add(Q.foldSheet[0], 'paper', { v: .5 });
  add(Q.headEarly[0], 'slip', { v: .7 });
  add(Q.tickSlide[0], 'lock', { v: .7 }); add(Q.tickSlide[1] - .05, 'lock', { v: .6 });
  add(Q.crossB[0], 'pen', { d: .6, v: .8 });
  add(Q.camIn6[0], 'steps', { d: .8, v: .45 }); add(Q.breath, 'thud', { v: .25 });
  // B6 -> B7: the one mõ, then the paper is turned
  add(Q.mo1, 'mo', { v: 1 }); add(Q.flip1[0], 'flip', { d: .75, v: .8 });
  // B7
  add(Q.backTitle[0], 'slip', { v: .8 }); add(Q.backTitle[1] + .1, 'seal', { v: .9 });
  add(Q.whoIn[0], 'tach', { v: .7 }); add(Q.forgeIn[0], 'tach', { v: .7 }); add(Q.sunIn[0], 'tach', { v: .6 });
  add(Q.sunToClock[0], 'tick', { d: .7, v: .5 }); add(Q.fanIn[0], 'lock', { v: .8 });
  add(Q.arrowReq[0], 'baren', { d: .4, v: .4 }); add(Q.callerTag, 'tach', { v: .6 }); add(Q.requestTag, 'tach', { v: .6 });
  // B8: even ticks, the clamps squeeze, the bar runs dry
  add(Q.noTimeoutOut[0], 'wash', { d: .3, v: .4 }); add(Q.noLabel[0], 'slip', { v: .7 });
  add(Q.hangIn[0], 'baren', { d: .35, v: .4 });
  add(Q.barIn[0], 'tach', { v: .7 });
  [42.35, 42.65, 42.95, 43.25].forEach(t => add(W(t), 'lock', { v: .35 }));
  Q.hang.forEach(t => add(t, 'tach', { v: .6 }));
  Q.drain.forEach(t => add(t, 'dull', { v: .6 }));
  // B9
  add(Q.out8[0], 'wash', { d: .35, v: .5 });
  add(Q.sliderIn[0], 'tach', { v: .8 }); add(Q.knobShake[0], 'lock', { v: .5 }); add(Q.knobShake[0] + .3, 'lock', { v: .5 });
  add(Q.knobRight[0], 'lock', { v: .8 }); add(Q.longGloss, 'slip', { v: .7 });
  add(Q.knobLeft[0], 'lock', { v: .8 }); add(Q.shortGloss, 'slip', { v: .7 });
  add(Q.blockX[0], 'dull', { v: .8 });
  Q.pile.forEach(t => add(t, 'paper', { v: .5 }));
  // B10
  add(Q.out9[0], 'wash', { d: .3, v: .4 });
  add(Q.chartIn[0], 'tach', { v: .7 });
  for (let t = Q.cols[0]; t < Q.cols[1]; t += .22) add(t, 'tach', { v: .4 });
  add(Q.axisLabel, 'slip', { v: .6 }); add(Q.redLine[0], 'lock', { v: .9 }); add(Q.tailFill[0], 'dull', { v: .5 });
  add(Q.ex1, 'slip', { v: .6 }); add(Q.ex2, 'slip', { v: .6 }); add(Q.gloss, 'slip', { v: .6 }); add(Q.src, 'slip', { v: .6 });
  // B11
  add(Q.out10[0], 'wash', { d: .3, v: .4 });
  add(Q.differs[0], 'slip', { v: .7 }); add(Q.villageIn[0], 'tach', { v: .6 }); add(Q.villageIn[0] + .4, 'tach', { v: .6 });
  add(Q.crossRed[0], 'pen', { d: .6, v: .8 });
  add(Q.clockIn[0], 'tach', { v: .7 }); add(Q.handSweep[0], 'tick', { d: .5, v: .5 }); add(Q.handSweep[1] + .05, 'dull', { v: .6 });
  add(Q.arrowGo[0], 'baren', { d: 1.2, v: .35 });
  add(Q.fireOn, 'fire', { d: 1.8, v: .6 }); add(Q.forge2[0], 'tach', { v: .7 }); add(Q.forge2[1], 'clink', { v: .6 });
  // B12
  add(Q.flip2[0], 'flip', { d: .8, v: .8 });
  add(Q.closing[0], 'slip', { v: .6 }); add(Q.giveRice12[0] + .2, 'paper', { v: .4 });
  add(Q.seal12[0], 'seal', { v: 1.1 });
  // B13: late afternoon, the forge far away
  add(Q.slide7[0], 'scroll', { d: .5, v: .6 }); add(Q.nextPlaque[0], 'slip', { v: .7 });
  add(Q.sunPast[1] - .1, 'thud', { v: .35 }); add(Q.tap[0], 'tach', { v: .5 }); add(Q.tap[0] + .35, 'tach', { v: .5 });
  add(W(74.2), 'fire', { d: 1.8, v: .35 }); add(W(74.7), 'hammer', { v: .3 });
  // outro: the blank sheet, the seal and the two lines
  add(Q.rinse[0], 'wash', { d: .6, v: .7 }); add(Q.sealEnd[0], 'seal', { v: 1.25 }); add(Q.disclaim[0], 'slip', { v: .6 });
  return E;
}
