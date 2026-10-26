// ds03 "Người đưa tin đứng chờ ở ngõ" — timeline (single source of truth for picture, subtitles, SRT and sound events).
//
// HOW THE TIMES WERE FIXED (same method as ds02; see tools/align.py, words.json):
//  1. Beat starts/durations: assets/audio/vo.vi/vo.json (symlinked as ./vo.json). The VO is placed at 0.00 s and never cut or stretched.
//  2. Inside a beat the storyboard only had syllable-proportional estimates. They were replaced by measurements on the real audio:
//     a) `ffmpeg silencedetect=noise=-38dB:d=0.12` on each beat_XX.wav gives every real pause (commas, colons, full stops);
//     b) faster-whisper (medium, vi, word_timestamps) on each beat file gives word onsets -> words.json. Whisper mis-spells the TTS
//        ("Lạng Đinh Sinh", "Bác Kiết", "Synchronize"), so its TEXT is ignored; only the ONSET TIMES were used, and where the two disagreed the pauses win.
//        The first word of a beat is unreliable (0.5 s pad) and is never used.
//     Values below are absolute seconds on the final timeline: measurements of this one TTS take; regenerate the VO -> redo them.
//  3. Nothing here was checked by ear; a human listen is still required (QA). Beat 9 is spoken "message kiu" (pronunciation lexicon): not judged here.

export const FPS = 24;
export const DUR = 80.46;           // 1931 frames; VO ends 76.46, silent tail 4.0 s
export const VO_END = 76.46;
export const q8 = t => Math.floor(t * 8 + 1e-6) / 8;
export const q12 = t => Math.floor(t * 12 + 1e-6) / 12;

const VO = await (await fetch('vo.json')).json();
export const BEAT = {};            // BEAT[n] = {t0, t1, text}
for (const b of VO.beats) BEAT[b.beat] = { t0: b.start, t1: +(b.start + b.duration).toFixed(3), text: b.text };

// Subtitles: text copied from vo.json (chunks cut at punctuation), boundaries sit in the measured pauses. [t0, t1]
const sub = (id, beat, a, b, text) => ({ id, beat, t0: a, t1: b, text });
const B = n => VO.beats[n - 1].text;
export const SUBS = [
  sub('sub_b1a', 1, 0.00, 1.28, 'Năm người đưa tin.'),
  sub('sub_b1b', 1, 1.28, 3.34, 'Cả năm đang đứng chờ trước cửa nhà người khác.'),
  sub('sub_b2a', 2, 3.42, 5.60, 'Làng Đình Sinh, năm ấy có một nghìn người.'),
  sub('sub_b2b', 2, 5.60, 7.82, 'Thư đã chia đều. Nhưng luật cũ vẫn còn:'),
  sub('sub_b2c', 2, 7.82, 9.80, 'đưa thư xong, phải đứng chờ thư trả lời.'),
  sub('sub_b3', 3, 9.88, 12.95, B(3)),
  sub('sub_b4a', 4, 13.06, 14.32, 'Thư đặt sắt tới lò rèn.'),
  sub('sub_b4b', 4, 14.32, 16.85, 'Bác Thiết đang dở mẻ sắt: "Đợi rèn xong đã."'),
  sub('sub_b4c', 4, 16.85, 18.45, 'Cam đứng ở ngõ suốt buổi.'),
  sub('sub_b5a', 5, 18.56, 19.65, 'Rồi cả đội cùng thế.'),
  sub('sub_b5b', 5, 19.65, 21.90, 'Quýt chờ ngoài ruộng, Na chờ ở bến.'),
  sub('sub_b5c', 5, 21.90, 24.90, 'Ở đình, thư mới chất đầy — không ai rảnh mà chạy.'),
  sub('sub_b6a', 6, 24.94, 26.67, 'Cụ Bá cho mỗi nhà đóng một hòm thư.'),
  sub('sub_b6b', 6, 26.67, 28.68, 'Người đưa tin bỏ thư vào hòm rồi đi luôn.'),
  sub('sub_b6c', 6, 28.68, 30.02, 'Bác Thiết rèn xong mới đọc;'),
  sub('sub_b6c2', 6, 30.02, 31.75, 'thư trả lời, chuyến sau mang về.'),
  sub('sub_b6d', 6, 31.75, 34.30, 'Có điều: người gửi không còn biết kết quả ngay.'),
  sub('sub_b7a', 7, 34.36, 35.95, 'Trong hệ thống, đứng chờ ở ngõ là gọi'),
  sub('sub_b7a2', 7, 35.95, 37.78, 'synchronous — đồng bộ:'),
  sub('sub_b7b', 7, 37.78, 40.15, 'bên gọi phải chờ việc xong rồi mới đi tiếp.'),
  sub('sub_b8a', 8, 40.26, 43.00, 'Nếu chờ kiểu đứng im như Cam, bên gọi bị chặn —'),
  sub('sub_b8b', 8, 43.00, 45.00, 'blocking — không làm được việc khác.'),
  sub('sub_b9a', 9, 45.12, 47.20, 'Hòm thư là message queue — hàng đợi tin nhắn.'),
  sub('sub_b9b', 9, 47.20, 49.10, 'Bên gửi bỏ message vào rồi đi tiếp.'),
  sub('sub_b9c', 9, 49.10, 50.97, 'Hàng đợi giữ nó tới khi bên nhận lấy ra.'),
  sub('sub_b9d', 9, 50.97, 53.30, 'Đó là asynchronous — bất đồng bộ.'),
  sub('sub_b10a', 10, 53.50, 55.08, 'Hai bên không cần sẵn sàng cùng lúc —'),
  sub('sub_b10b', 10, 55.08, 57.20, 'gọi là decoupling, tách rời.'),
  sub('sub_b10c', 10, 57.20, 59.75, 'Bác Thiết bận, thư vẫn nằm chờ trong hòm.'),
  sub('sub_b11a', 11, 59.88, 61.69, 'Cái giá: hàng đợi chỉ chuyển tin một chiều.'),
  sub('sub_b11b', 11, 61.69, 64.10, 'Muốn biết kết quả, phải có đường trả lời riêng.'),
  sub('sub_b12a', 12, 64.26, 66.42, 'Khác với làng ở chỗ: máy có thể gửi đi,'),
  sub('sub_b12b', 12, 66.42, 68.21, 'rồi làm việc khác trong lúc đợi trả lời —'),
  sub('sub_b12c', 12, 68.21, 69.80, 'không phải đứng không như Cam.'),
  // beat 13 uses the vermilion cartouche (closing_line) instead of a subtitle slip
  sub('sub_b14', 14, 74.30, 76.70, B(14)),
];

// On-screen text variables (VI). Copied from the storyboard "Bảng biến chữ". A " — " splits a plaque into title (Alfa Slab) + sub-line (Noto Serif).
export const TXT = {
  hook_text: '5 người đưa tin — 5 người đứng chờ',
  village_name: 'Làng Đình Sinh', village_pop: '1.000 người',
  flow_send: 'Gửi', flow_wait: 'đứng chờ', flow_back: 'mang trả lời về',
  head_short: 'Thư ngắn — không vấn đề',
  head_long: 'Thư dài — đứng chờ cả buổi',
  head_all: 'Cả đội đứng chờ — thư mới ùn ở đình',
  head_box: 'Hòm thư trước cửa — bỏ thư rồi đi',
  sync_title: 'SYNCHRONOUS — đồng bộ',
  caller_label: 'Bên gọi', req_label: 'request', resp_label: 'response',
  blocking_term: 'blocking', blocking_gloss: '= bị chặn khi chờ',
  queue_title: 'MESSAGE QUEUE — hàng đợi tin nhắn',
  sender_label: 'Bên gửi', receiver_label: 'Bên nhận',
  async_term: 'asynchronous', async_gloss: '= bất đồng bộ',
  decoupling_term: 'decoupling', decoupling_gloss: '= tách rời',
  cost_label: 'Cái giá: một chiều — trả lời phải đi đường riêng',
  differs_label: 'Khác với làng: chờ ≠ đứng không',
  closing_a: 'Đứng chờ không làm việc xong nhanh hơn.', closing_b: 'Nó chỉ làm người chờ không làm được việc gì khác.',
  next_ep: 'Tập sau: Hòm thư tràn',
  disclaimer_fiction: 'Làng Đình Sinh là làng hư cấu.',
  disclaimer_tts: 'Giọng đọc được tạo bằng TTS.',
};

// Cue times (absolute seconds). Comment after each: what it is pinned to (pause / whisper onset).
export const Q = {
  // B1 hook
  printY: [0.0, 0.35], printR: [0.2, 0.55], printG: [0.35, 0.7],
  hookPlaque: [0.3, 0.6], hookStamp: [0.6, 0.85],
  slide12: [3.15, 3.40],
  // B2
  villagePlaque: [3.45, 3.75], popLine: 4.62,                  // "một nghìn" 4.68
  deskFill: [5.85, 6.02, 6.19, 6.36, 6.53],                    // "Thư đã chia đều" 5.81-6.55
  camGrab: 6.85, camRun: [6.85, 7.85],                         // "Nhưng luật cũ" 6.91 ... "đưa thư xong" 7.86
  chipSend: 7.90, chipWait: 8.55, chipBack: 9.00,              // "đưa thư xong" 7.86 ; "phải đứng chờ" 8.54 ; "thư trả lời" 8.92
  slide23: [9.60, 9.85],
  // B3
  headShort: [9.95, 10.25],
  write: [10.40, 11.30], handBack: [11.70, 12.00], camGo: [12.05, 12.80],   // "Thư hỏi ngắn" 10.02 ; "Người nhận trả lời ngay" 11.74-12.76
  slide34: [12.78, 13.03],
  // B4
  headLong: [13.15, 13.45],
  camIn: [13.06, 13.90], letterOn: 14.00, hammer: [14.20, 16.60],   // "Thư đặt sắt" 13.06-14.14 ; "Bác Thiết đang dở mẻ sắt" 14.50-15.50
  bubble: [15.50, 17.00],                                      // "Đợi rèn xong đã" 15.86-16.67
  camSit: 16.90, sunDown: [16.90, 18.40],                      // "Cam đứng ở ngõ suốt buổi" 17.02
  slide45: [18.28, 18.53],
  // B5
  headAll: [18.65, 18.95],
  cellCam: 18.60, cellDua: 18.80, cellMit: 19.10,              // "Rồi cả đội cùng thế" 18.56-19.37
  cellQuyt: 19.95, cellNa: 20.95,                              // "Quýt chờ ngoài ruộng" 19.94 ; "Na chờ ở bến" 20.96
  pile: [22.20, 24.20],                                        // "Ở đình, thư mới chất đầy" 22.16-23.39
  slide56: [24.66, 24.91],
  // B6 — boxes (Tờ H), then the market (Tờ I)
  headBox: [25.05, 25.35],
  baPoint: [25.00, 26.60], boxIn: [25.55, 26.00, 26.40],       // "mỗi nhà đóng một hòm thư" 25.34-26.48
  camInB: [26.85, 27.40], camDropB: [27.45, 27.85], camOutB: [27.95, 28.70],   // "Người đưa tin bỏ thư vào hòm rồi đi luôn" 26.85-28.39
  thietHammer: [29.00, 29.90], thietRead: [30.45, 31.00], thietBack: 31.05,     // "Bác Thiết rèn xong mới đọc" 28.97-29.87
  replyOut: 30.80, ghostIn: [31.00, 31.50], replyTake: 31.50,                  // "thư trả lời, chuyến sau mang về" 30.17-31.44
  slide6i: [31.60, 31.90],
  thinkOn: 32.70, baShade: 33.15,                              // "người gửi không còn biết kết quả ngay" 32.49-33.93
  // B6 -> B7 : the mõ in the gap (34.06-34.36), the paper is turned over
  mo1: 34.11, flip1: [33.86, 34.61],
  // B7 (back)  "Trong hệ thống" 33.86-34.88 ; "đứng chờ ở ngõ là gọi" 34.88-35.88 ; "synchronous" 35.88-36.56 ; "đồng bộ" 37.0-37.62 ; "bên gọi phải chờ việc xong" 37.74-39.0  (beat_07 re-synthesised 2026-10-26, padded to 5.60s)
  callerBox: [34.71, 35.01], reqArrow: [34.95, 35.30], callerTag: 34.88, reqTag: 35.20,
  waitFrame: [35.50, 35.90], waitDots: [36.30, 36.60], syncPlaque: [35.95, 36.25],
  procBox: [37.95, 38.30], respArrow: [38.25, 38.95], respTag: 38.45,
  // B8  "Nếu chờ kiểu đứng im như Cam" 40.26-41.49 ; "bị chặn" 42.22 ; "blocking" 43.17 ; "không làm được việc khác" 43.86-44.64
  respDim: [41.10, 41.40], lock: [42.20, 42.50], other: [42.85, 43.30], otherX: [43.95, 44.20], blockLabel: [43.15, 43.45],
  out1: [44.62, 44.92],
  // B9  "message queue" 45.58-46.04 ; "Bên gửi bỏ message vào" 47.5-48.34 ; "rồi đi tiếp" 48.56 ; "Hàng đợi giữ nó" 49.36 ; "lấy ra" 50.54-50.88 ; "asynchronous" 51.2-52.26
  queuePlaque: [45.20, 45.50], boxIn9: [45.35, 45.75], senderIn: [46.30, 46.70], recvIn: [46.55, 46.95], a1In: [46.75, 47.10],
  fly1: [47.65, 48.40], cam9: [48.55, 49.20], l2In: [48.35, 48.65], boxPulse: [49.40, 50.30],
  a2In: [50.40, 50.75], out9: [50.95, 51.50], asyncLabel: [51.30, 51.60],
  // B10  "sẵn sàng cùng lúc" 54.2-54.9 ; "decoupling" 55.3-56.4 ; "Bác Thiết bận" 57.56-58.01 ; "thư vẫn nằm chờ trong hòm" 58.33-59.45
  fly2: [53.60, 54.20], dim: [54.00, 54.45], decoupLabel: [55.30, 55.60], tap: [57.55, 58.60], fly3: [58.40, 59.05], undim: 59.80,
  // B11  "Cái giá" 59.88-60.3 ; "một chiều" 61.14-61.51 ; "đường trả lời riêng" 62.84-63.96
  costLabel: [59.95, 60.25], thick: [60.45, 61.25], rev: [61.30, 61.65], revX: [61.50, 61.80],
  box2: [62.85, 63.25], detour: [63.10, 63.60], reply: [63.45, 63.95],
  out2: [64.10, 64.40],
  // B12  "máy có thể gửi đi" 65.46-66.31 ; "làm việc khác" 66.72 ; "đợi trả lời" 67.5-68.06 ; "đứng không như Cam" 68.36-69.44
  differsLabel: [64.40, 64.70], lane1: [64.50, 64.85], send12: [65.50, 66.10], blocks: [66.75, 67.10, 67.45, 67.80], reply12: [68.00, 68.40],
  lane2: [68.45, 68.85], x12: [69.00, 69.25],
  // B12 -> B13 : flip back (front shrinks of the back 69.35-69.65, the front opens 69.65-70.15)
  flip2: [69.35, 70.15], closeA: [70.00, 70.35], closeB: [71.90, 72.25], seal13: [72.30, 72.50],
  // B13 -> B14 slide
  slide7: [74.02, 74.28],
  nextPlaque: [74.45, 74.75], boxFill: [74.50],
  // B15 tail
  rinse: [76.46, 77.13], sealEnd: [77.13, 77.53], disclaim: [77.43, 77.78],
};

// ---- sound events (foley + cues), exported through window.EV for mix.py ----
export function events() {
  const E = [], add = (t, type, o = {}) => E.push({ t: +t.toFixed(3), type, ...o });
  // B1
  add(0.05, 'baren', { d: .45, v: .7 }); add(0.35, 'block', { v: .4 }); add(0.55, 'block', { v: .45 }); add(0.75, 'block', { v: .5 });
  add(Q.hookPlaque[0], 'slip', { v: .8 }); add(Q.hookStamp[0], 'seal', { v: .9 });
  add(0.5, 'wind', { d: 2.6, v: .35 });
  add(Q.slide12[0], 'scroll', { d: .26, v: .6 });
  // B2
  add(Q.villagePlaque[0], 'slip', { v: .7 }); add(Q.villagePlaque[1] + .1, 'seal', { v: .6 }); add(Q.popLine, 'tach', { v: .8 });
  add(3.45, 'wind', { d: 5.8, v: .5 });
  Q.deskFill.forEach(t => add(t + .2, 'paper', { v: .5 }));
  add(Q.camRun[0], 'steps', { d: 1.0, v: .5 });
  add(Q.chipSend, 'tach', { v: .8 }); add(Q.chipWait, 'tach', { v: .8 }); add(Q.chipBack, 'tach', { v: .8 });
  add(Q.slide23[0], 'scroll', { d: .26, v: .6 });
  // B3
  add(Q.headShort[0], 'slip', { v: .7 });
  add(10.4, 'pen', { d: .9, v: .6 });
  add(Q.camGo[0], 'steps', { d: .75, v: .5 });
  add(Q.slide34[0], 'scroll', { d: .26, v: .6 });
  // B4: the smith's hammer on the iron (even beat), the fire murmurs
  add(Q.headLong[0], 'slip', { v: .7});
  add(Q.camIn[0], 'steps', { d: .8, v: .5});
  add(13.2, 'fire', { d: 5.2, v: .5 });
  for (let t = Q.hammer[0]; t < Q.hammer[1]; t += .375) add(t, 'anvil', { v: .7 });
  add(Q.bubble[0], 'tach', { v: .6 });
  add(Q.slide45[0], 'scroll', { d: .26, v: .6 });
  // B5: five places in turn, the papers pile up faster and faster
  add(Q.headAll[0], 'slip', { v: .7 });
  [Q.cellDua, Q.cellMit].forEach(t => add(t, 'tach', { v: .6 }));
  add(Q.cellQuyt, 'tach', { v: .6 }); add(Q.cellQuyt, 'field', { d: 1.6, v: .5 });
  add(Q.cellNa, 'tach', { v: .6 }); add(Q.cellNa, 'water', { d: 2.2, v: .5 });
  for (let i = 0, t = Q.pile[0]; t < Q.pile[1]; i++) { add(t, 'paper', { v: .5 }); t += Math.max(.07, .3 - i * .022); }
  add(Q.slide56[0], 'scroll', { d: .26, v: .6 });
  // B6
  add(Q.headBox[0], 'slip', { v: .7 });
  Q.boxIn.forEach(t => add(t, 'tach', { v: .7 }));
  add(Q.camInB[0], 'steps', { d: .55, v: .5 }); add(Q.camDropB[0] + .2, 'thud', { v: .6 }); add(Q.camOutB[0], 'steps', { d: .75, v: .5 });
  for (let t = Q.thietHammer[0]; t < Q.thietHammer[1]; t += .375) add(t, 'anvil', { v: .6 });
  add(Q.thietRead[0] - .4, 'dull', { v: .5 }); add(Q.replyOut, 'paper', { v: .5 }); add(Q.ghostIn[0], 'steps', { d: .5, v: .35 });
  add(Q.slide6i[0], 'scroll', { d: .26, v: .6 });
  // B6 -> B7: the one mõ, then the paper is turned
  add(Q.mo1, 'mo', { v: 1 }); add(Q.flip1[0], 'flip', { d: .75, v: .8 });
  // B7
  add(Q.callerBox[0], 'baren', { d: .3, v: .5 }); add(Q.callerTag, 'tach', { v: .6 }); add(Q.reqTag, 'tach', { v: .6 });
  add(Q.waitFrame[0], 'tach', { v: .7 });
  add(Q.syncPlaque[0], 'slip', { v: .8 }); add(Q.syncPlaque[1] + .2, 'seal', { v: .9 });
  add(Q.procBox[0], 'tach', { v: .6 }); add(Q.respTag, 'tach', { v: .6 });
  // B8: even ticks, the lock, the cross
  for (let t = 40.7; t < 42.1; t += .35) add(t, 'tach', { v: .4 });
  add(Q.lock[0], 'lock', { v: .9 }); add(Q.other[0], 'tach', { v: .6 }); add(Q.blockLabel[0], 'slip', { v: .7 }); add(Q.otherX[0], 'dull', { v: .8 });
  // B9
  add(Q.out1[0], 'wash', { d: .35, v: .5 });
  add(Q.queuePlaque[0], 'slip', { v: .8 }); add(Q.queuePlaque[1] + .15, 'seal', { v: .8 });
  add(Q.boxIn9[0], 'tach', { v: .7 }); add(Q.senderIn[0], 'tach', { v: .6 }); add(Q.recvIn[0], 'tach', { v: .6 });
  add(Q.fly1[1] - .1, 'thud', { v: .6 }); add(Q.cam9[0], 'paper', { v: .4 });
  add(Q.a2In[0], 'tach', { v: .6 }); add(Q.out9[0], 'paper', { v: .5 }); add(Q.asyncLabel[0], 'slip', { v: .7 });
  // B10
  add(Q.fly2[1] - .1, 'thud', { v: .5 }); add(Q.decoupLabel[0], 'slip', { v: .7 });
  for (let t = Q.tap[0]; t < Q.tap[1]; t += .375) add(t, 'hammer', { v: .35 });
  add(Q.fly3[1] - .1, 'thud', { v: .5 });
  // B11
  add(Q.costLabel[0], 'slip', { v: .7 }); add(Q.thick[0], 'thud', { v: .8 }); add(Q.revX[0], 'dull', { v: .8 });
  add(Q.box2[0], 'tach', { v: .6 }); add(Q.detour[0], 'tach', { v: .5 }); add(Q.reply[0], 'paper', { v: .4 });
  // B12
  add(Q.out2[0], 'wash', { d: .35, v: .5 }); add(Q.differsLabel[0], 'slip', { v: .7 }); add(Q.lane1[0], 'tach', { v: .5 });
  add(Q.send12[0], 'tach', { v: .6 });
  for (let t = Q.blocks[0]; t < 68.0; t += .22) add(t, 'tach', { v: .4 });
  add(Q.reply12[0], 'tach', { v: .6 }); add(Q.lane2[0], 'tach', { v: .5 }); add(Q.x12[0], 'dull', { v: .8 });
  // B13
  add(Q.flip2[0], 'flip', { d: .8, v: .8 });
  add(Q.closeA[0], 'slip', { v: .6 }); add(Q.closeB[0], 'slip', { v: .6 });
  add(Q.seal13[0], 'seal', { v: 1.1 });
  // B14
  add(Q.slide7[0], 'scroll', { d: .26, v: .6 }); add(Q.nextPlaque[0], 'slip', { v: .7 });
  for (let i = 0; i < 4; i++) add(Q.boxFill[0] + .4 * i * 2, 'paper', { v: .4 });
  add(75.7, 'thud', { v: .35 });
  // B15
  add(Q.rinse[0], 'wash', { d: .7, v: .8 }); add(Q.sealEnd[0], 'seal', { v: 1.25 }); add(Q.disclaim[0], 'slip', { v: .6 });
  return E;
}
