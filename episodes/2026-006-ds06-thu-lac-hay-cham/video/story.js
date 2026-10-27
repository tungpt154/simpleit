// ds06 "Thư lạc hay chỉ đến chậm?" — timeline (single source of truth for picture, subtitles, SRT and sound events).
//
// HOW THE TIMES WERE FIXED (same method as ds05; see tools/align.py, words.json):
//  1. Beat starts/durations: assets/audio/vo.vi/vo.json (symlinked as ./vo.json). The VO is placed at 0.00 s and never cut or stretched.
//     Beat 13 is the fixed series outro ("Follow kênh và ấn thích để không bỏ lỡ video mới!"), kind "outro", 74.94-77.26 s.
//  2. Inside a beat the storyboard only had syllable-proportional estimates. They were replaced by measurements on the real audio:
//     a) `ffmpeg silencedetect=noise=-38dB:d=0.12` on each beat_XX.wav gives every real pause (commas, colons, full stops);
//     b) faster-whisper (medium, vi, word_timestamps) on each beat file gives word onsets -> words.json. Whisper mis-hears the TTS
//        ("ARC" / "Act" for "ack", "Yêm" for "Im" ...), so its TEXT is ignored; only the ONSET TIMES were used, and where the two disagreed the pauses won.
//        The first word of a beat is unreliable (0.5 s pad) and is never used.
//     Values below are absolute seconds on the final timeline: measurements of this one TTS take; regenerate the VO -> redo them.
//  3. Nothing here was checked by ear; a human listen is still required (QA). "ack", "retry", "message", "at-least-once delivery", "request" and "Follow"
//     are English words in a Vietnamese voice: not judged here.

export const FPS = 24;
export const DUR = 1908 / 24;       // 79.500 s = 1908 frames; VO ends 77.26, the tail after the outro is 2.24 s
export const VO_END = 77.26;
export const q8 = t => Math.floor(t * 8 + 1e-6) / 8;
export const q12 = t => Math.floor(t * 12 + 1e-6) / 12;

const VO = await (await fetch('vo.json')).json();
export const BEAT = {};            // BEAT[n] = {t0, t1, text}
for (const b of VO.beats) BEAT[b.beat] = { t0: b.start, t1: +(b.start + b.duration).toFixed(3), text: b.text };

// Subtitles: text copied from vo.json (chunks cut at punctuation), boundaries sit in the measured pauses. [t0, t1]
const sub = (id, beat, a, b, text) => ({ id, beat, t0: a, t1: b, text });
export const SUBS = [
  sub('sub_b1', 1, 0.00, 2.86, 'Quá giờ Ngọ. Thư đã tới… hay đã lạc?'),
  sub('sub_b2a', 2, 3.10, 5.40, 'Làng Đình Sinh, năm ấy có một nghìn người.'),
  sub('sub_b2b', 2, 5.48, 8.10, 'Bà Hai đã có giờ hẹn: quá giờ thì thôi chờ.'),
  sub('sub_b2c', 2, 8.18, 10.44, 'Nhưng bà vẫn không biết bác Thiết đã nhận thư chưa.'),
  sub('sub_b3a', 3, 10.52, 11.88, 'Có khi thư lạc dọc đường.'),
  sub('sub_b3b', 3, 11.96, 15.08, 'Có khi thư tới, bác đã rèn xong, chỉ là tin trả lời về chậm.'),
  sub('sub_b3c', 3, 15.50, 16.98, 'Có khi bác đang rèn dở.'),
  sub('sub_b4', 4, 17.06, 20.55, 'Nhìn từ quầy gạo, cả ba chuyện trông giống hệt nhau: im lặng.'),
  sub('sub_b5a', 5, 20.64, 22.38, 'Làng đặt lệ biên nhận: thư tới nơi,'),
  sub('sub_b5b', 5, 22.44, 24.62, 'người nhận đóng dấu, gửi biên nhận về.'),
  sub('sub_b5c', 5, 24.72, 26.86, 'Quá giờ không thấy biên nhận, người gửi gửi lại.'),
  sub('sub_b5d', 5, 26.92, 28.80, 'Cái giá: có hôm lá thư đầu vẫn tới —'),
  sub('sub_b5e', 5, 28.88, 31.20, 'bác Thiết cầm hai lá thư giống hệt nhau.'),
  sub('sub_b6a', 6, 31.34, 33.62, 'Trong hệ thống, biên nhận là acknowledgement —'),
  sub('sub_b6b', 6, 33.70, 37.16, 'gọi tắt là ack: bên nhận báo đã nhận, hoặc đã xử lý xong.'),
  sub('sub_b7a', 7, 37.24, 39.36, 'Gửi lại khi chưa thấy ack là retry.'),
  sub('sub_b7b', 7, 39.44, 41.96, 'Nhiều lỗi chỉ thoáng qua: thử lại sau một lúc thường được.'),
  sub('sub_b7c', 7, 42.06, 43.42, 'Nhưng phải có giới hạn số lần —'),
  sub('sub_b7d', 7, 43.50, 45.54, 'hết lượt thì báo lỗi, không âm thầm bỏ.'),
  sub('sub_b8a', 8, 45.62, 48.20, 'Điều quan trọng: hết giờ không có nghĩa là thất bại.'),
  sub('sub_b8b', 8, 48.48, 51.90, 'Request có thể đã xử lý xong, chỉ là câu trả lời bị mất.'),
  sub('sub_b9a', 9, 52.00, 55.42, 'Cứ gửi lại tới khi có ack thì message tới nơi ít nhất một lần —'),
  sub('sub_b9b', 9, 55.52, 57.72, 'at-least-once delivery.'),
  sub('sub_b9c', 9, 57.82, 59.90, 'Đổi lại, nó có thể tới hai lần.'),
  sub('sub_b10a', 10, 59.98, 63.26, 'Khác với làng ở chỗ: bác Thiết nhìn là biết hai lá thư giống nhau.'),
  sub('sub_b10b', 10, 63.34, 65.96, 'Máy thì không. Không được thiết kế để nhận ra bản trùng,'),
  sub('sub_b10c', 10, 66.02, 67.30, 'nó sẽ làm cả hai lần.'),
  // beat 11 is shown as the vermilion cartouche (closing_line) instead of a subtitle slip: 67.62-71.70
  sub('sub_b12', 12, 71.78, 74.62, 'Nhưng rồi… bác Thiết nhận hai lá thư giống hệt nhau.'),
  sub('sub_outro', 13, 74.94, 77.86, 'Follow kênh và ấn thích để không bỏ lỡ video mới!'),
];

// On-screen text variables (VI). Copied from the storyboard "Bảng biến chữ". A " — " splits a plaque into title (Alfa Slab) + sub-line (Noto Serif).
export const TXT = {
  hook_text: 'Thư tới — hay thư lạc?',
  village_name: 'Làng Đình Sinh', village_stats: '1.000 người',
  overdue_chip: 'Quá giờ → ?',
  head_three: 'Ba chuyện — có thể đã xảy ra',
  head_silence: 'Nhìn từ chợ — chỉ thấy im lặng',
  head_receipt: 'Biên nhận — đóng dấu',
  rule_resend: 'Không thấy biên nhận → gửi lại',
  ack_title: 'ACK — biên nhận',
  ack_full: 'acknowledgement', ack_term: 'ack',
  sender_tag: 'bên gửi', receiver_tag: 'bên nhận',
  ack_gloss_a: 'đã nhận', ack_gloss_or: 'hoặc', ack_gloss_b: 'đã xử lý xong',
  retry_title: 'RETRY — thử lại', retry_limit: 'có giới hạn', retry_term: 'retry',
  timeout_term: 'timeout', timeout_neq: '≠', timeout_fail: 'thất bại',
  alo_term: 'at-least-once', alo_gloss_a: 'ít nhất một lần', alo_gloss_b: 'có thể trùng',
  differs_label: 'Khác với làng — máy không tự nhận ra bản trùng',
  closing_line: 'Im lặng không có nghĩa là thất bại. Nó chỉ có nghĩa là mình chưa biết.',
  closing_a: 'Im lặng không có nghĩa là thất bại.', closing_b: 'Nó chỉ có nghĩa là mình chưa biết.',
  next_ep: 'Tập sau — Hai con dao cho một đơn hàng',
  outro_line: 'Follow kênh và ấn thích để không bỏ lỡ video mới!',
  disclaimer_fiction: 'Làng Đình Sinh là làng hư cấu.',
  disclaimer_tts: 'Giọng đọc được tạo bằng TTS.',
};

// Cue times (absolute seconds on the final timeline). Comment after each: what it is pinned to (word onset from words.json / pause from silencedetect).
export const Q = {
  // B1 (0-2.80): "Quá giờ Ngọ" 0-0.54 ; pause ; "Thư đã tới…" 1.46-2.0 ; "hay đã lạc?" 2.06-2.7
  printY: [0.0, 0.35], printR: [0.2, 0.55], printG: [0.35, 0.7],
  hookPlaque: [0.25, 0.55], hookStamp: [0.55, 0.80],
  bubbleA: [0.95, 1.35], dotsA: 1.55, driftA: [2.06, 2.75], qA: 2.5, sunStepA: [2.0, 2.5],
  slide12: [2.82, 3.08],
  // B2 (3.10-10.22) "Làng Đình Sinh" 3.06 ; "một nghìn" 4.52 ; "Bà Hai đã có giờ hẹn" 5.51-6.47 ; "quá giờ" 6.86 ; "thì thôi chờ" 7.12-7.65 ; "Nhưng bà vẫn không biết" 8.26-9.0 ; "bác Thiết đã nhận thư chưa" 8.98-10.0
  villagePlaque: [3.12, 3.42], statsLine: 4.55,
  sunPass: [6.55, 7.45], chip: [6.88, 7.18],
  custIn: [6.4, 7.05], giveRice: [7.15, 7.6], custOut: [7.7, 8.4],
  lookLane: [8.25, 8.5], qBig: [8.6, 9.1], forgeFar: [9.2, 9.6],
  slide23: [10.24, 10.50],
  // B3 (10.52-16.76) "thư lạc dọc đường" 10.84-11.5 ; "thư tới" 12.24 ; "đã rèn xong" 13.08-13.7 ; "tin trả lời về chậm" 14.22-15.0 ; "bác đang rèn dở" 15.82-16.6
  headThree: [10.55, 10.85],
  cell1: [10.62, 11.0], letterFall: [10.95, 11.55], cell2: [12.0, 12.35], tickDone: 13.45, naIn: [14.0, 14.4], pathDots: [14.45, 15.0], cell3: [15.5, 15.85], hit: [16.0, 16.35],
  // B3 -> B4: the three cells wash out in the first 0.7 s of "Nhìn từ quầy gạo", the market prints in
  washC: [17.06, 17.76],
  // B4 (17.06-20.34) "Nhìn từ quầy gạo" 17.06-17.84 ; pause ; "cả ba chuyện trông giống hệt nhau" 18.24-19.67 ; "im lặng" 19.83-20.14
  headSilence: [17.15, 17.45], printD: [17.78, 18.30], cellsD: [18.40, 18.80], tilt: [19.9, 20.3],
  slide45: [20.36, 20.62],
  // B5 (20.64-31.04) 5A: Na 21.6-22.3 ; stamp 23.05 ; Na back 23.6-24.5   5B: 24.74-26.9   5C: 26.92-31.04
  headReceipt: [20.68, 20.98],
  naRun5: [20.95, 21.95], naHand: [22.0, 22.4], slipIn: 22.45, stampDown: [22.85, 23.05], stampMark: [23.05, 23.3], naTake: [23.5, 23.75], naLeave: [23.75, 24.55],
  slide5ab: [24.50, 24.74],
  chipResend: [25.30, 25.60], handLetter: [26.05, 26.5], naGo: [26.5, 26.9],
  slide5bc: [26.66, 26.92],
  naIn5c: [26.95, 27.65], naHand5c: [27.65, 28.1], setSecond: [28.15, 28.7], naOut5c: [28.4, 29.2], lift5c: [28.98, 29.5], scratch5c: [29.6, 30.6], dots5c: 29.95,
  // the one mõ lands in the gap 31.04-31.34, the paper is turned over
  mo1: 31.14, flip1: [30.92, 31.60], flip1mid: 31.16,
  // B6 (31.34-36.94) "biên nhận là" 32.22-32.6 ; "acknowledgement" 32.76-33.45 ; "gọi tắt là ack" 33.82-34.5 ; "bên nhận báo đã nhận" 34.87-35.75 ; "hoặc đã xử lý xong" 35.98-36.82
  backTitle: [31.62, 31.92], whoIn: [31.72, 32.02], recvIn: [31.9, 32.2], arrowFwd: [32.25, 32.65], senderTag: 32.0, receiverTag: 32.15, ackFull: 32.85,
  arrowBack: [33.95, 34.3], stampAck: [34.3, 34.55], ackTerm: 34.5, glossA: 34.95, glossB: 36.0,
  out6: [36.95, 37.24],
  // B7 (37.24-45.32) "chưa thấy ack" 37.82-38.4 ; "retry" 38.62-39.1 ; "Nhiều lỗi chỉ thoáng qua" 39.6-40.5 ; "thử lại sau một lúc thường được" 40.52-41.61 ; "giới hạn số lần" 42.66-43.3 ; "hết lượt thì báo lỗi" 43.64-44.5 ; "không âm thầm bỏ" 44.66-45.18
  retryTitle: [37.28, 37.58], dashArrow: [37.9, 38.5], retryTerm: 38.7, spark: [39.95, 40.55], checkRetry: [41.3, 41.6], limitIn: 42.45, dots: [42.65, 42.95, 43.25], barrier: [43.75, 44.0], flag: [44.0, 44.3],
  out7: [45.34, 45.62],
  // B8 (45.62-51.70) "Điều quan trọng" 45.62-46.11 ; "hết giờ" 46.49-46.9 ; "không có nghĩa là thất bại" -47.84 ; pause ; "Request" 48.7 ; "xử lý xong" 49.6-50.1 ; "chỉ là câu trả lời bị mất" 50.35-51.56
  timeoutTitle: [45.66, 45.96], who8: [45.68, 46.0], clock8: [45.72, 46.1], fan8: [46.1, 46.65], q8: [46.55, 46.85], bubble8: [47.95, 48.5], req8: [48.7, 49.4], forge8: [48.2, 48.5], done8: [49.9, 50.15], rep8: [50.4, 50.85], gap8: 50.95, ghost8: [51.05, 51.35],
  out8: [51.70, 52.0],
  // B9 (52.0-59.68) "gửi lại tới khi có ack" 52.12-53.2 ; "message" 53.28 ; pause 53.76-54.1 ; "tới nơi ít nhất một lần" 54.1-55.24 ; "at-least-once delivery" 55.66-57.39 ; "Đổi lại" 58.0 ; "nó có thể tới hai lần" 58.61-59.53
  who9: [52.05, 52.35], arrowFwd9: [52.1, 52.55], dash9: [52.5, 53.25], arrowBack9: [52.95, 53.2], stampAck9: [53.05, 53.3],
  msgGo: [54.15, 54.75], check9: 54.85, gloss9a: 54.95, aloTitle: [55.62, 55.92], copy1: 58.05, copy2: 58.72, gloss9b: 58.95, frame9: [59.05, 59.3],
  out9: [59.70, 59.98],
  // B10 (59.98-67.18) "Khác với làng ở chỗ" -60.85 ; "bác Thiết nhìn là biết" 61.34-62.1 ; "hai lá thư giống nhau" 62.18-63.0 ; "Máy thì không" 63.42-63.88 ; "Không được thiết kế để nhận ra bản trùng" 64.24-65.86 ; "nó sẽ làm cả hai lần" 66.06-67.01
  differs: [60.02, 60.32], thietIn: [61.3, 61.6], lettersIn: [62.15, 62.5], eqIn: 62.7, frown: 62.95, thietOut: [63.45, 63.8], machineIn: [63.5, 63.85], queueIn: [64.3, 65.2], run1: [66.08, 66.35], run2: [66.55, 66.85], res1: 66.3, res2: 66.8,
  // flip back to the front
  flip2: [67.18, 67.80], flip2mid: 67.42,
  // B11 (67.48-71.48) "Im lặng không có nghĩa là thất bại." 67.48-68.86 ; pause ; "Nó chỉ có nghĩa là mình chưa biết." 69.32-71.36
  closingA: [67.62, 67.95], closingB: [69.30, 69.62], seal12: [70.45, 70.70],
  slide7: [71.50, 71.76],
  // B12 (71.78-74.34) "Nhưng rồi…" 71.78-72.11 ; pause 72.11-72.65 ; "bác Thiết nhận hai lá thư giống hệt nhau" 72.65-74.2
  nextPlaque: [71.82, 72.12], letter1: [71.95, 72.4], letter2: [72.7, 73.1], pushAnvil: [73.2, 74.3],
  // wash to paper in the silence 74.34-74.94; then the outro beat 74.94-77.26 with the seal and both disclaimers
  rinse: [74.40, 74.90], sealEnd: [74.94, 75.14], disclaim: [74.94, 75.29], outroSub: [74.94, 75.14], subOutroOff: 77.86,
};

// ---- sound events (foley + cues), exported through window.EV for mix.py ----
export function events() {
  const E = [], add = (t, type, o = {}) => E.push({ t: +t.toFixed(3), type, ...o });
  // B1: silence for 0.15 s, then the zither note (mix.py); market murmur, paper as the colours land, the seal
  add(0.05, 'baren', { d: .45, v: .7 }); add(0.35, 'block', { v: .4 }); add(0.55, 'block', { v: .45 }); add(0.75, 'block', { v: .5 });
  add(Q.hookPlaque[0], 'slip', { v: .8 }); add(Q.hookStamp[0], 'seal', { v: .9 });
  add(0.2, 'crowd', { d: 2.7, v: .5 });
  add(Q.bubbleA[0], 'slip', { v: .5 }); add(Q.driftA[0] + .2, 'water', { d: 1.0, v: .35 }); add(Q.qA, 'tach', { v: .5 });
  add(Q.slide12[0], 'scroll', { d: .26, v: .6 });
  // B2: wind in the bamboo, the rice goes over the counter, bare feet
  add(Q.villagePlaque[0], 'slip', { v: .7 }); add(Q.villagePlaque[1] + .1, 'seal', { v: .6 }); add(Q.statsLine, 'tach', { v: .8 });
  add(3.3, 'wind', { d: 7.2, v: .45 });
  add(Q.custIn[0], 'steps', { d: .6, v: .35 }); add(Q.chip[0], 'tach', { v: .6 });
  add(Q.giveRice[0] + .1, 'paper', { v: .5 }); add(Q.custOut[0], 'steps', { d: .6, v: .3 });
  add(Q.qBig[0], 'tach', { v: .7 }); add(Q.forgeFar[0], 'fire', { d: 1.2, v: .3 });
  add(Q.slide23[0], 'scroll', { d: .26, v: .6 });
  // B3: three small pictures, each printed with a sheet sound; the river, the knock of "done", the hammer twice
  add(Q.headThree[0], 'slip', { v: .7 });
  add(Q.cell1[0], 'paper', { v: .45 }); add(Q.letterFall[0], 'paper', { v: .35 }); add(Q.letterFall[1], 'drip', { v: .5 }); add(11.3, 'water', { d: 1.5, v: .3 });
  add(Q.cell2[0], 'paper', { v: .45 }); add(Q.tickDone, 'lock', { v: .6 }); add(Q.naIn[0], 'slip', { v: .4 });
  add(Q.cell3[0], 'paper', { v: .45 }); add(Q.hit[0], 'anvil', { v: .5 }); add(Q.hit[1], 'anvil', { v: .5 });
  // B4: the three pictures wash out; the market, nothing moves in "im lặng"
  add(Q.washC[0], 'wash', { d: .7, v: .45 }); add(Q.headSilence[0], 'slip', { v: .7 }); add(Q.printD[0], 'baren', { d: .5, v: .3 });
  add(Q.cellsD[0], 'tach', { v: .5 }); add(Q.cellsD[0] + .15, 'tach', { v: .5 }); add(Q.cellsD[0] + .3, 'tach', { v: .5 });
  add(Q.slide45[0], 'scroll', { d: .26, v: .6 });
  // B5: the forge yard, bare feet, the stamp (woodblock + paper, no mõ), the letter handed over
  add(Q.headReceipt[0], 'slip', { v: .7 });
  add(Q.naRun5[0], 'steps', { d: 1.0, v: .35 }); add(Q.naHand[0] + .1, 'paper', { v: .5 });
  add(Q.slipIn, 'paper', { v: .4 }); add(Q.stampMark[0], 'block', { v: .9 }); add(Q.stampMark[0] + .02, 'paper', { v: .4 });
  add(Q.naTake[0], 'paper', { v: .4 }); add(Q.naLeave[0], 'steps', { d: .8, v: .3 });
  add(Q.slide5ab[0], 'scroll', { d: .24, v: .5 });
  add(Q.chipResend[0], 'tach', { v: .6 }); add(Q.handLetter[0], 'paper', { v: .5 }); add(Q.naGo[0], 'steps', { d: .4, v: .3 });
  add(Q.slide5bc[0], 'scroll', { d: .26, v: .5 });
  add(Q.naIn5c[0], 'steps', { d: .7, v: .35 }); add(Q.naHand5c[0] + .1, 'paper', { v: .5 }); add(Q.setSecond[0] + .2, 'paper', { v: .5 }); add(Q.lift5c[0], 'paper', { v: .4 });
  add(Q.dots5c, 'tach', { v: .4 }); add(27.2, 'fire', { d: 3.8, v: .35 });
  // B5 -> B6: the one mõ, then the paper is turned
  add(Q.mo1, 'mo', { v: 1 }); add(Q.flip1[0], 'flip', { d: .75, v: .8 });
  // B6
  add(Q.backTitle[0], 'slip', { v: .8 }); add(Q.backTitle[1] + .1, 'seal', { v: .9 });
  add(Q.whoIn[0], 'tach', { v: .7 }); add(Q.recvIn[0], 'tach', { v: .7 }); add(Q.arrowFwd[0], 'baren', { d: .4, v: .4 });
  add(Q.senderTag, 'tach', { v: .5 }); add(Q.receiverTag, 'tach', { v: .5 }); add(Q.ackFull, 'tach', { v: .6 });
  add(Q.arrowBack[0], 'baren', { d: .35, v: .35 }); add(Q.stampAck[0], 'block', { v: .9 }); add(Q.ackTerm, 'tach', { v: .6 });
  add(Q.glossA, 'slip', { v: .6 }); add(Q.glossB, 'slip', { v: .6 });
  // B7
  add(Q.out6[0], 'wash', { d: .3, v: .4 });
  add(Q.retryTitle[0], 'slip', { v: .7 }); add(Q.dashArrow[0], 'baren', { d: .5, v: .35 }); add(Q.retryTerm, 'tach', { v: .6 });
  add(Q.spark[0] + .1, 'tach', { v: .4 }); add(Q.checkRetry[0], 'lock', { v: .5 });
  Q.dots.forEach((t, i) => add(t, 'lock', { v: .45 + .08 * i }));
  add(Q.barrier[0], 'dull', { v: .8 }); add(Q.flag[0], 'paper', { v: .5 });
  // B8: a tick when the hand reaches the fan, then silence 0.4 s; the bubble; the forge turns teal (small gong); the reply arrow is torn
  add(Q.out7[0], 'wash', { d: .3, v: .4 });
  add(Q.timeoutTitle[0], 'slip', { v: .7 }); add(Q.clock8[0], 'tach', { v: .6 });
  add(Q.fan8[1] - .05, 'tick', { d: .55, v: .45 }); add(Q.q8[0], 'tach', { v: .6 });
  add(Q.bubble8[0], 'slip', { v: .5 }); add(Q.req8[0], 'baren', { d: .5, v: .35 });
  add(Q.done8[0], 'clink', { v: .5 }); add(Q.rep8[0], 'baren', { d: .4, v: .3 }); add(Q.gap8, 'rip', { d: .3, v: .4 });
  // B9
  add(Q.out8[0], 'wash', { d: .3, v: .4 });
  add(Q.who9[0], 'tach', { v: .6 }); add(Q.arrowFwd9[0], 'baren', { d: .4, v: .35 }); add(Q.dash9[0], 'baren', { d: .5, v: .3 });
  add(Q.stampAck9[0], 'block', { v: .9 }); add(Q.msgGo[0], 'baren', { d: .5, v: .3 }); add(Q.check9, 'lock', { v: .5 }); add(Q.gloss9a, 'slip', { v: .6 });
  add(Q.aloTitle[0], 'slip', { v: .7 });
  add(Q.copy1, 'paper', { v: .45 }); add(Q.copy2, 'paper', { v: .45 }); add(Q.gloss9b, 'slip', { v: .6 }); add(Q.frame9[0], 'lock', { v: .5 });
  // B10
  add(Q.out9[0], 'wash', { d: .3, v: .4 });
  add(Q.differs[0], 'slip', { v: .7 }); add(Q.thietIn[0], 'tach', { v: .6 }); add(Q.lettersIn[0], 'tach', { v: .6 }); add(Q.eqIn, 'tach', { v: .5 });
  add(Q.machineIn[0], 'tach', { v: .7 }); add(Q.queueIn[0], 'paper', { v: .4 }); add(Q.queueIn[0] + .4, 'paper', { v: .4 });
  add(Q.run1[0], 'tach', { v: .5 }); add(Q.res1, 'lock', { v: .5 }); add(Q.run2[0], 'tach', { v: .5 }); add(Q.res2, 'dull', { v: .8 });
  // B11: the sheet is turned back, the closing cartouche, the seal
  add(Q.flip2[0], 'flip', { d: .8, v: .8 });
  add(Q.closingA[0], 'slip', { v: .6 }); add(Q.closingB[0], 'slip', { v: .5 }); add(Q.seal12[0], 'seal', { v: 1.1 });
  // B12: slide to the forge yard, two letters laid down, the forge fire far off
  add(Q.slide7[0], 'scroll', { d: .5, v: .6 }); add(Q.nextPlaque[0], 'slip', { v: .7 });
  add(Q.letter1[0] + .1, 'paper', { v: .5 }); add(Q.letter2[0] + .1, 'paper', { v: .5 });
  add(71.9, 'fire', { d: 2.4, v: .35 });
  // outro: the blank sheet, the seal and the two lines
  add(Q.rinse[0], 'wash', { d: .6, v: .7 }); add(Q.sealEnd[0], 'seal', { v: 1.25 }); add(Q.disclaim[0], 'slip', { v: .6 });
  return E;
}
