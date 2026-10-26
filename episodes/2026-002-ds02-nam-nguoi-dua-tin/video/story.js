// ds02 "Năm người đưa tin, một hàng dài" — timeline (single source of truth for picture, subtitles, SRT and sound events).
//
// HOW THE TIMES WERE FIXED (see also tools/align.py, words.json):
//  1. Beat starts/durations: assets/audio/vo.vi/vo.json (symlinked as ./vo.json). The VO is placed at 0.00 s and never cut or stretched.
//  2. Inside a beat the storyboard only had syllable-proportional estimates. They were replaced by measurements on the real audio:
//     a) `ffmpeg silencedetect=noise=-38dB:d=0.12` on each beat_XX.wav gives every real pause (commas, colons, full stops) -> PAUSES below;
//     b) faster-whisper (medium, vi, word_timestamps) on each beat file gives word onsets -> words.json. Whisper mis-spells the TTS
//        ("Bình Sinh", "Royal Robin"), so its TEXT is ignored; only the word ONSET TIMES were used, and only where they agree with the
//        pauses from (a). Where the two disagreed, (a) wins. The first word of a beat is unreliable (0.5 s pad) and is never used.
//     Values below are absolute seconds on the final timeline. They are measurements of this one TTS take: regenerate the VO -> redo them.
//  3. Nothing here was checked by ear; a human listen is still required (QA).

export const FPS = 24;
export const DUR = 85.00;           // 2040 frames; VO ends 79.90, tail 5.1 s (disclaimer on screen 80.70-85.00)
export const VO_END = 79.90;
export const q8 = t => Math.floor(t * 8 + 1e-6) / 8;      // figures and nature: 8 fps
export const q12 = t => Math.floor(t * 12 + 1e-6) / 12;   // sun: 12 fps

const VO = await (await fetch('vo.json')).json();
export const BEAT = {};            // BEAT[n] = {t0, t1, text}
for (const b of VO.beats) BEAT[b.beat] = { t0: b.start, t1: +(b.start + b.duration).toFixed(3), text: b.text };

// real pauses (s), from silencedetect, [start, end] absolute
export const PAUSES = {
  1: [[.64, 1.17], [1.88, 2.04]], 2: [[3.92, 4.42], [5.47, 5.67], [6.84, 7.31]], 3: [[9.9, 10.37], [10.72, 11.15]],
  4: [[12.8, 13.14], [14.34, 14.77], [15.88, 16.27], [16.97, 17.22]], 5: [[19.39, 19.76], [20.18, 20.57], [21.35, 21.69]],
  6: [[24.92, 25.47], [26.56, 26.82], [27.69, 28.06], [29.70, 30.17], [31.26, 31.81]], 7: [[34.95, 35.23], [36.80, 37.04], [37.74, 38.12], [38.89, 39.13]],
  8: [[42.54, 43.07]], 9: [[47.88, 48.16], [49.15, 49.59], [49.98, 50.29]], 10: [[53.59, 53.89], [56.37, 56.79]],
  11: [[58.99, 59.39], [61.21, 61.66]], 12: [[65.26, 65.53], [66.61, 67.01], [68.31, 69.05], [70.53, 70.94], [72.14, 72.41]],
  13: [[74.95, 75.48]], 14: [[77.09, 77.50]],
};

// Subtitles: text copied from vo.json (chunks cut at punctuation), boundaries sit in the measured pauses. [t0, t1]
const sub = (id, beat, a, b, text) => ({ id, beat, t0: a, t1: b, text });
export const SUBS = [
  sub('sub_b1', 1, 0.00, 3.20, VO.beats[0].text),
  sub('sub_b2a', 2, 3.34, 5.67, 'Làng Đình Sinh, năm ấy có một nghìn người,'),
  sub('sub_b2b', 2, 5.67, 9.05, 'và một đội đưa tin năm người. Ai gửi thư thì tự tìm một người.'),
  sub('sub_b3', 3, 9.24, 12.05, VO.beats[2].text),
  sub('sub_b4a', 4, 12.18, 14.77, 'Lúc thư nhiều: dân quen ai thì tìm người đó.'),
  sub('sub_b4b', 4, 14.77, 16.27, 'Mà cả làng đều quen Cam.'),
  sub('sub_b4c', 4, 16.27, 18.55, 'Cam chạy không xuể, bốn người kia ngồi gốc đa.'),
  sub('sub_b5a', 5, 18.72, 21.69, 'Rồi Quýt ốm. Không ai biết, vẫn dúi thư cho Quýt.'),
  sub('sub_b5b', 5, 21.69, 23.10, 'Thư nằm im ba ngày.'),
  sub('sub_b6a', 6, 23.10, 25.47, 'Cụ Bá cho đặt một bàn phân thư ở sân đình.'),
  sub('sub_b6b', 6, 25.47, 28.06, 'Lúc đầu, bàn chia lần lượt: người này rồi người kế.'),
  sub('sub_b6c', 6, 28.06, 30.17, 'Sau, bàn giao cho ai đang cầm ít thư nhất.'),
  sub('sub_b6d', 6, 30.17, 31.81, 'Ai ốm thì tạm không giao.'),
  sub('sub_b6e', 6, 31.81, 34.06, 'Có điều: giờ lá thư nào cũng phải qua cái bàn ấy.'),
  sub('sub_b7a', 7, 34.36, 37.93, 'Trong hệ thống, cái bàn ấy là load balancer — bộ cân bằng tải.'),
  sub('sub_b7b', 7, 37.93, 40.92, 'Nó nhận request rồi chia cho nhiều server phía sau.'),
  sub('sub_b8a', 8, 41.06, 43.52, 'Chia lần lượt gọi là round robin. Đơn giản,'),
  sub('sub_b8b', 8, 43.52, 46.22, 'nhưng việc nặng nhẹ khác nhau thì máy vẫn có thể lệch tải.'),
  sub('sub_b9a', 9, 46.40, 49.59, 'Giao cho người ít thư nhất gọi là least connections:'),
  sub('sub_b9b', 9, 49.59, 52.27, 'request đi tới server đang có ít kết nối nhất.'),
  sub('sub_b10a', 10, 52.46, 53.89, 'Bỏ qua người ốm là health check:'),
  sub('sub_b10b', 10, 53.89, 56.79, 'server bị coi là không khoẻ thì tạm không nhận request,'),
  sub('sub_b10c', 10, 56.79, 58.27, 'khoẻ lại mới được giao việc tiếp.'),
  sub('sub_b11a', 11, 58.52, 61.52, 'Cái giá: mọi request đều qua load balancer,'),
  sub('sub_b11b', 11, 61.52, 63.72, 'nên chính nó cũng cần có bản dự phòng.'),
  sub('sub_b12a', 12, 63.86, 66.77, 'Khác với làng ở chỗ: ở làng, ghé hỏi là biết ai ốm.'),
  sub('sub_b12b', 12, 66.77, 68.92, 'Máy hỏng thì thường không nói được gì.'),
  sub('sub_b12c', 12, 69.05, 72.32, 'Load balancer phải tự dò — gửi yêu cầu kiểm tra định kỳ,'),
  sub('sub_b12d', 12, 72.32, 74.07, 'hoặc đếm những lần gửi bị hỏng.'),
  // beat 13 uses the red cartouche (closing_line) instead of a subtitle slip
  sub('sub_b14', 14, 76.78, 80.12, VO.beats[13].text),
];

// On-screen text variables (VI). Copied from the storyboard "Bảng biến chữ". A " — " splits a plaque into title (Alfa Slab) + sub-line (Noto Serif).
export const TXT = {
  hook_text: '5 người đưa tin — 1 người ngập thư',
  village_name: 'Làng Đình Sinh', village_pop: '1.000 người', village_team: '5 người đưa tin',
  head_few: 'Thư ít — không vấn đề',
  head_many: 'Thư nhiều — dồn hết vào Cam',
  head_sick: 'Quýt ốm — thư vẫn tới tay Quýt',
  desk_title: 'Bàn phân thư',
  desk_step1: 'lần lượt', desk_step2: 'ít thư nhất', desk_step3: 'ai ốm thì nghỉ',
  eng_title: 'LOAD BALANCER', eng_sub: 'bộ cân bằng tải',
  eng_client: 'Client', eng_server: 'Server',
  rr_term: 'round robin', rr_gloss: '= chia lần lượt',
  lc_term: 'least connections', lc_gloss: '= ít việc đang làm nhất',
  hc_term: 'health check', hc_ok: 'khoẻ', hc_bad: 'không khoẻ',
  cost_label: 'Cái giá: một chỗ mọi request phải qua',
  differs_label: 'Khác với làng: máy hỏng không nói được — phải dò',
  closing_a: 'Thêm người chưa đủ.', closing_b: 'Phải chia việc cho đều.',
  next_ep: 'Tập sau: Người đưa tin đứng chờ ở ngõ',
  disclaimer_fiction: 'Làng Đình Sinh là làng hư cấu.',
  disclaimer_tts: 'Giọng đọc được tạo bằng TTS.',
};

// Cue times (absolute seconds). Comment after each: what it is pinned to (pause / whisper onset).
export const Q = {
  // B1 hook
  printY: [0.0, 0.35], printR: [0.2, 0.55], printG: [0.35, 0.7],
  hookPlaque: [0.3, 0.6], hookStamp: [0.6, 0.85],
  slide12: [3.04, 3.30],
  // B2
  villagePlaque: [3.40, 3.70], popLine: 4.84, teamLine: 6.40,   // "một nghìn" 4.84 ; "năm người" 6.46
  salute: [6.00, 6.30, 6.60, 6.90, 7.20],                      // five couriers wave one after the other during "đội đưa tin năm người"
  // B3
  headFew: [9.30, 9.60],
  runA: 9.45, runB: 9.60, runC: 11.15,                         // "Ai rảnh thì chạy" 11.15
  // B4a (map)
  headMany: [12.30, 12.60],
  dotLines: [13.20, 14.30],                                    // "dân quen ai thì tìm người đó" 13.14-14.34
  bendToCam: [15.40, 15.90],                                   // "quen Cam" 15.48-15.88
  slide4: [15.98, 16.26],                                      // pause 15.88-16.27
  sigh: 17.30,                                                 // "bốn người kia ngồi gốc đa" 17.22
  slide45: [18.42, 18.72],
  // B5
  headSick: [18.80, 19.10],
  villagerIn: [19.70, 20.50], put: [20.62, 20.92, 21.20],      // "vẫn dúi thư cho Quýt" 20.57-21.35
  suns: [21.90, 22.15, 22.40], dustUp: [21.75, 22.60],         // "Thư nằm im ba ngày" 21.69-22.6
  slide56: [22.80, 23.10],
  // B6 (desk) — "bàn phân thư" 23.90-24.28 ; "Lúc đầu, bàn chia lần lượt" 25.48-26.56 ; ...
  deskPlaque: [23.26, 23.56],
  deskIn: [23.51, 23.86], cabIn: [23.76, 24.11], sorterIn: [24.31, 24.66], point: [24.11, 24.86],
  step1: 25.56, fill1: [26.06, 26.41, 26.76, 27.11, 27.46],   // five letters, left to right
  step2: 28.14, lowDrop: 29.21,                                // "ít thư nhất" 29.36 ; the drop lands just before the word
  step3: 30.21, sickCard: 30.56, skipDrop: 31.11,              // "Ai ốm thì tạm không giao" 30.17-31.26
  gather: [31.86, 33.36], gatherLines: [32.16, 33.16], deskHold: 33.36,
  // B6 -> B7 : the mõ in the gap (34.06-34.36), the paper is turned over
  mo1: 34.11, flip1: [33.86, 34.61],
  // B7 (back)
  lbBox: [34.71, 35.11], engPlaque: [35.67, 35.97], engStamp: [35.97, 36.22], lbPulse: [36.27, 36.67],
  clientsIn: [38.20, 38.95], clientTag: 38.20, serversIn: [39.15, 40.10], serverTag: 40.10,
  // B8
  rrHop: [41.27, 42.47], rrLabel: [42.04, 42.34],              // "round robin" 42.04-42.54
  heavy: [43.92, 44.32, 44.67],                                // "nặng nhẹ" 44.02 ; letter appears, enters, cell bulges
  // B9
  colsIn: [46.47, 47.47], pickLow: 47.52, lcLabel: [48.16, 48.46],   // "least connections" 48.16-49.15
  doneFly: [49.22, 49.47], reselect: [49.67, 50.92], lowDrop: 51.32,
  // B10
  grayOn: [52.62, 53.42], hcLabel: [53.22, 53.52],             // "health check" 53.30
  bad: 54.87, oks: [55.27, 55.42, 55.57, 55.72], pass: [55.82, 56.72],
  grayOff: [56.87, 57.52], reconnect: 57.67,
  // B11
  costLabel: [58.57, 58.87], thick: [59.42, 60.32], boxPulse: 60.47, copyIn: [61.77, 62.92],
  // B12
  clear12: [63.52, 63.82], differsLabel: [63.92, 64.22], panel1: [64.07, 64.37], panel2: [64.42, 64.72],
  knock: 65.62, thinkBub: 66.12, machineBub: 67.32, wash12: [68.27, 68.77], diag12: [68.87, 69.27],
  tap: [70.97, 72.27], miss: [72.62, 72.92, 73.22, 73.52], grayEnd: 73.62,
  // B12 -> B13 : flip back
  flip2: [73.67, 74.47],
  closeA: [74.27, 74.62], closeB: [75.36, 75.66], seal13: [75.66, 75.86], run13: 74.27,
  // B13 -> B14 slide
  slide3: [76.48, 76.78],
  nextPlaque: [76.92, 77.27],
  // B15 tail
  rinse: [79.90, 80.45], sealEnd: [80.45, 80.80], disclaim: [80.62, 80.97],
};

// ---- sound events (foley + cues), exported through window.EV for mix.py ----
export function events() {
  const E = [], add = (t, type, o = {}) => E.push({ t: +t.toFixed(3), type, ...o });
  // B1
  add(0.05, 'baren', { d: .45, v: .7 }); add(0.35, 'block', { v: .4 }); add(0.55, 'block', { v: .45 }); add(0.75, 'block', { v: .5 });
  add(Q.hookPlaque[0], 'slip', { v: .8 }); add(Q.hookStamp[0], 'seal', { v: .9 });
  add(0.2, 'fan', { d: 2.6, v: .6 });
  add(Q.slide12[0], 'scroll', { d: .26, v: .6 });
  // B2
  add(Q.villagePlaque[0], 'slip', { v: .7 }); add(Q.villagePlaque[1] + .1, 'seal', { v: .6 });
  add(Q.popLine, 'tach', { v: .8 }); add(Q.teamLine, 'tach', { v: .8 });
  Q.salute.forEach(t => add(t, 'tach', { v: .45 }));
  add(3.4, 'wind', { d: 5.6, v: .5 });
  // B3
  add(Q.headFew[0], 'slip', { v: .7 });
  add(Q.runA, 'steps', { d: 1.0, v: .55 }); add(Q.runC, 'steps', { d: .7, v: .6 });
  // B4
  add(Q.headMany[0], 'slip', { v: .7 });
  for (let i = 0; i < 5; i++) add(Q.dotLines[0] + i * .22, 'tach', { v: .5 });
  add(Q.bendToCam[0], 'tach', { v: .6 });
  add(Q.slide4[0], 'scroll', { d: .28, v: .6 });
  add(Q.sigh - .05, 'sighcue', { v: 1 });
  add(Q.slide45[0], 'scroll', { d: .3, v: .6 });
  // B5
  add(Q.headSick[0], 'slip', { v: .7 });
  Q.put.forEach(t => add(t, 'paper', { v: .5 }));
  Q.suns.forEach(t => add(t, 'tach', { v: .45 }));
  add(Q.slide56[0], 'scroll', { d: .3, v: .6 });
  // B6
  add(Q.deskPlaque[0], 'slip', { v: .7 }); add(Q.deskIn[0], 'block', { v: .6 }); add(Q.cabIn[0], 'block', { v: .5 });
  add(Q.step1, 'slip', { v: .5 }); Q.fill1.forEach(t => add(t, 'tach', { v: .5 }));
  add(Q.step2, 'slip', { v: .5 }); add(Q.lowDrop, 'paper', { v: .6 }); add(Q.lowDrop + .02, 'tach', { v: .5 });
  add(Q.step3, 'slip', { v: .5 }); add(Q.sickCard, 'block', { v: .6 }); add(Q.skipDrop, 'paper', { v: .5 });
  for (let i = 0; i < 5; i++) add(Q.gatherLines[0] + i * .2, 'tach', { v: .4 });
  // B7: the one mõ, then the paper is turned
  add(Q.mo1, 'mo', { v: 1 }); add(Q.flip1[0], 'flip', { d: .75, v: .8 });
  add(Q.lbBox[0], 'baren', { d: .35, v: .6 });
  add(Q.engPlaque[0], 'slip', { v: .8 }); add(Q.engStamp[0], 'seal', { v: .9 });
  add(Q.clientTag, 'tach', { v: .6 });
  for (let i = 0; i < 5; i++) add(Q.serversIn[0] + i * .15, 'tach', { v: .55 });
  add(Q.serverTag, 'tach', { v: .6 });
  // B8: steady ticks while the selector hops, a dull thud for the heavy letter
  for (let i = 0; i < 6; i++) add(Q.rrHop[0] + i * .24, 'tach', { v: .6 });
  add(Q.rrLabel[0], 'slip', { v: .7 });
  add(Q.heavy[1], 'thud', { v: .9 });
  // B9
  for (let i = 0; i < 5; i++) add(Q.colsIn[0] + i * .2, 'tach', { v: .5 });
  add(Q.lcLabel[0], 'slip', { v: .7 });
  add(Q.doneFly[0], 'paper', { v: .5 }); add(Q.doneFly[0] + .12, 'paper', { v: .5 });
  add(Q.lowDrop, 'paper', { v: .6 });
  // B10
  add(Q.grayOn[0], 'wash', { d: .6, v: .5 }); add(Q.hcLabel[0], 'slip', { v: .7 });
  add(Q.bad, 'dull', { v: .8 }); Q.oks.forEach(t => add(t, 'tach', { v: .5 }));
  add(Q.grayOff[0], 'wash', { d: .6, v: .5 }); add(Q.grayOff[1], 'tach', { v: .6 });
  // B11
  add(Q.costLabel[0], 'slip', { v: .7 }); add(Q.boxPulse, 'thud', { v: .7 });
  add(Q.copyIn[0], 'tach', { v: .5 }); add(Q.copyIn[0] + .6, 'tach', { v: .4 });
  // B12
  add(Q.clear12[0], 'wash', { d: .3, v: .5 }); add(Q.differsLabel[0], 'slip', { v: .7 });
  add(Q.panel1[0], 'tach', { v: .5 }); add(Q.panel2[0], 'tach', { v: .5 }); add(Q.knock, 'block', { v: .45 });
  add(Q.wash12[0], 'wash', { d: .5, v: .5 });
  for (let i = 0; i < 10; i++) add(Q.tap[0] + i * .25, 'pulse', { v: .5 });
  Q.miss.forEach(t => add(t, 'dull', { v: .6 }));
  // B13
  add(Q.flip2[0], 'flip', { d: .8, v: .8 });
  add(Q.closeA[0], 'slip', { v: .6 }); add(Q.closeB[0], 'slip', { v: .6 });
  add(Q.seal13[0], 'seal', { v: 1.1 });
  // B14
  add(Q.slide3[0], 'scroll', { d: .3, v: .6 }); add(Q.nextPlaque[0], 'slip', { v: .7 });
  add(77.92, 'hammer', { v: .35 }); add(79.02, 'hammer', { v: .3 });
  // B15
  add(Q.rinse[0], 'wash', { d: .7, v: .8 }); add(Q.sealEnd[0], 'seal', { v: 1.25 }); add(Q.disclaim[0], 'slip', { v: .6 });
  return E;
}
