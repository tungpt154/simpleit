// ds27 "Người lạ trong kho lương" — timeline (single source of truth for picture, subtitles, SRT and sound events).
//
// HOW THE TIMES WERE FIXED (same method as ds05-ds25):
//  1. Beat starts/durations: assets/audio/vo.vi/vo.json (symlinked as ./vo.json), TTS of script v2.1 (VieNeu-TTS v3 Turbo, Thanh Bình).
//     The VO is placed at 0.00 s and never cut or stretched. Beat 14 is the fixed series outro ("Follow kênh và ấn thích để không bỏ lỡ video mới!"),
//     kind "outro", 75.48-77.80 s. The picture ends at 1928 frames = 80.333 s (tail 2.53 s after the outro).
//  2. Inside a beat the storyboard only had syllable-proportional estimates. They were replaced by measurements on the real audio:
//     `ffmpeg silencedetect=noise=-38dB:d=0.1` on each beat_XX.wav gives every real pause; the phrase between two pauses is placed by those pauses,
//     inside a phrase the words are placed in proportion to their syllables. Values below are absolute seconds on the final timeline: measurements of this one TTS take;
//     regenerate the VO -> redo them.
//  3. Nothing here was checked by ear; a human listen is still required (QA). "authentication", "authorization", "least privilege" (all `ok`/`ear?` in
//     series/dinh-sinh/pronunciation.tsv), "Follow" are English words in a Vietnamese voice: not judged here. "AuthN", "AuthZ", "deny by default" are shown, never spoken.

export const FPS = 24;
export const DUR = 1928 / 24;       // 80.333 s = 1928 frames; VO ends 77.80, the tail after the outro is 2.53 s
export const VO_END = 77.80;
export const q8 = t => Math.floor(t * 8 + 1e-6) / 8;
export const q12 = t => Math.floor(t * 12 + 1e-6) / 12;

const VO = await (await fetch('vo.json')).json();
export const BEAT = {};            // BEAT[n] = {t0, t1, text}
for (const b of VO.beats) BEAT[b.beat] = { t0: b.start, t1: +(b.start + b.duration).toFixed(3), text: b.text };

// Subtitles: text copied from vo.json (chunks cut at punctuation or in a real pause), boundaries sit in the measured pauses. [t0, t1]
const sub = (id, beat, a, b, text) => ({ id, beat, t0: a, t1: b, text });
export const SUBS = [
  sub('sub_b1', 1, 0.00, 2.32, 'Người lạ vào tận kho lương… bằng một câu nói.'),
  sub('sub_b2a', 2, 2.62, 4.80, 'Làng Đình Sinh, năm ấy có chín nghìn người.'),
  sub('sub_b2b', 2, 4.90, 6.40, 'Sau hội, người lạ ra vào.'),
  sub('sub_b3a', 3, 6.68, 8.20, 'Ông Cổng chỉ hỏi một câu:'),
  sub('sub_b3b', 3, 8.28, 9.30, '"Anh là ai?"'),
  sub('sub_b3c', 3, 9.62, 11.18, 'Làng nhỏ thì ai ông cũng biết mặt.'),
  sub('sub_b4a', 4, 11.46, 12.95, 'Hôm ấy, một người lạ đáp:'),
  sub('sub_b4b', 4, 13.02, 14.30, '"Cháu là cháu cụ Bá."'),
  sub('sub_b4c', 4, 14.45, 15.40, 'Ông Cổng không biết mặt,'),
  sub('sub_b4d', 4, 15.46, 16.92, 'nghe tên cụ thì cho qua.'),
  sub('sub_b5a', 5, 17.20, 19.30, 'Qua cổng, người ấy đi thẳng vào kho lương.'),
  sub('sub_b5b', 5, 19.38, 20.30, 'Không ai hỏi thêm —'),
  sub('sub_b5c', 5, 20.36, 21.38, '"đã qua cổng rồi".'),
  sub('sub_b6a', 6, 21.66, 23.20, 'Cụ Bá tách thành hai câu hỏi.'),
  sub('sub_b6b', 6, 23.30, 24.80, 'Một: "Có đúng là anh không?" —'),
  sub('sub_b6c', 6, 24.95, 26.62, 'phải có thẻ bài, có người làng nhận mặt.'),
  sub('sub_b6d', 6, 26.72, 27.80, 'Hai: "Anh được vào đâu?" —'),
  sub('sub_b6e', 6, 27.95, 28.70, 'tra sổ quyền.'),
  sub('sub_b6f', 6, 28.85, 29.85, 'Chú Tào được vào kho.'),
  sub('sub_b6g', 6, 30.05, 32.30, 'Cháu cụ Bá thật cũng chỉ được vào nhà cụ.'),
  sub('sub_b6h', 6, 32.47, 34.00, 'Cái giá: ra vào chậm hơn,'),
  sub('sub_b6i', 6, 34.05, 34.96, 'sổ phải luôn đúng.'),
  sub('sub_b7a', 7, 35.24, 36.65, 'Trong hệ thống, câu hỏi thứ nhất là'),
  sub('sub_b7a2', 7, 36.65, 38.50, 'authentication — xác thực:'),
  sub('sub_b7b', 7, 38.90, 40.78, 'kiểm tra bạn có đúng là người bạn nói không.'),
  sub('sub_b8a', 8, 41.06, 43.65, 'Câu hỏi thứ hai là authorization — phân quyền:'),
  sub('sub_b8b', 8, 43.72, 45.40, 'quyết định bạn được làm gì, vào đâu.'),
  sub('sub_b8c', 8, 45.50, 47.34, 'Nó là bước khác, thường đến sau xác thực.'),
  sub('sub_b9a', 9, 47.60, 50.15, 'Người qua được bước một vẫn có thể bị từ chối ở bước hai —'),
  sub('sub_b9b', 9, 50.25, 52.26, 'cháu cụ Bá thật cũng không vào được kho.'),
  sub('sub_b10a', 10, 52.54, 53.95, 'Mỗi người chỉ được đúng quyền cần'),
  sub('sub_b10a2', 10, 54.00, 54.62, 'cho việc của mình —'),
  sub('sub_b10b', 10, 54.70, 57.30, 'gọi là least privilege, đặc quyền tối thiểu.'),
  sub('sub_b10c', 10, 57.50, 59.30, 'Chưa được cấp quyền thì mặc định là không.'),
  sub('sub_b11a', 11, 59.56, 60.62, 'Khác với làng ở chỗ:'),
  sub('sub_b11b', 11, 60.70, 62.05, 'máy không nhìn mặt được ai.'),
  sub('sub_b11c', 11, 62.15, 63.22, 'Ai đưa đúng mật khẩu,'),
  sub('sub_b11c2', 11, 63.28, 64.87, 'khoá hay mã thì máy coi là người ấy —'),
  sub('sub_b11d', 11, 64.92, 66.30, 'nên phải giữ kỹ những thứ đó,'),
  sub('sub_b11e', 11, 66.36, 67.98, 'và kiểm quyền ở mọi yêu cầu.'),
  // beat 12 is shown as the vermilion cartouche (closing_line) instead of a subtitle slip: 68.45-71.24
  sub('sub_b13a', 13, 71.52, 72.30, 'Nhưng rồi…'),
  sub('sub_b13b', 13, 72.45, 74.92, 'không vào được kho, kẻ gian làm giả thư trưởng làng.'),
  sub('sub_outro', 14, 75.48, 77.90, 'Follow kênh và ấn thích để không bỏ lỡ video mới!'),
];

// On-screen text variables (VI). Copied from the script column "On-screen" (only the pieces the script gives).
export const TXT = {
  hook_text: 'Vào tận kho lương — bằng một câu nói',
  village_head: 'Làng Đình Sinh · 9.000 người',
  ask_head: 'Một câu hỏi: "Anh là ai?"',
  name_head: '"Cháu là cháu cụ Bá."',
  pass_a: 'Qua cổng =',
  pass_b: 'vào được mọi nơi?',
  two_head: 'Hai câu hỏi',
  chip_q1: 'Có đúng là anh?',
  chip_q1b: 'thẻ bài',
  chip_q2: 'Anh được vào đâu?',
  chip_q2b: 'sổ quyền',
  row_tao: 'Tào — kho lương',
  row_thiet: 'Thiết — lò rèn',
  row_chau: 'Cháu cụ Bá — nhà cụ',
  authn_head: 'AUTHENTICATION',
  authn_sub: 'xác thực — "bạn là ai?"',
  lbl_authn: 'AuthN',
  authz_head: 'AUTHORIZATION',
  authz_sub: 'phân quyền — "bạn được làm gì?"',
  lbl_authz: 'AuthZ',
  denied: 'từ chối',
  least_head: 'least privilege',
  least_sub: 'đặc quyền tối thiểu',
  deny_chip: 'deny by default',
  differs_head: 'KHÁC VỚI LÀNG',
  differs_a: 'máy không nhìn mặt',
  differs_b1: 'ai cầm đúng khoá,',
  differs_b2: 'máy coi là người ấy',
  differs_c: 'kiểm quyền ở mọi yêu cầu',
  closing_line: 'Biết bạn là ai chưa có nghĩa là bạn được vào mọi nơi.',
  next_ep: 'Tập sau: Thư giả của trưởng làng',
  outro_line: 'Follow kênh và ấn thích để không bỏ lỡ video mới!',
  disclaimer_fiction: 'Làng Đình Sinh là làng hư cấu.',
  disclaimer_tts: 'Giọng đọc được tạo bằng TTS.',
};
// the closing cartouche is one variable printed in two lines (cut after "là")
TXT.closing_1 = 'Biết bạn là ai chưa có nghĩa là'; TXT.closing_2 = 'bạn được vào mọi nơi.';

// Cue times (absolute seconds on the final timeline). Comment: what it is pinned to (pauses from silencedetect; words placed by syllables inside a phrase).
export const Q = {
  // sheet changes, all inside the 0.30 s gaps between beats (H -> S -> V -> N -> C -> G are slides)
  slide12: [2.34, 2.60], slide23: [6.40, 6.66], slide34: [11.18, 11.44], slide45: [16.92, 17.18], slide56: [21.38, 21.64],
  flipA: [34.88, 35.38], flipAmid: 35.06, mo1: 35.06,            // collapse 34.88-35.06 (gap 34.94-35.24), the one mõ at 35.06, open 35.08-35.38
  flipB: [67.90, 68.40], flipBmid: 68.08,                         // collapse 67.90-68.08 (gap 67.96-68.26), open 68.10-68.40
  slide1213: [71.26, 71.52], rinse: [74.92, 75.40],
  // B1 (0-2.32): "Người lạ vào tận kho lương…" 0-1.04 ; "bằng một câu nói." 1.45-2.15
  printY: [0.0, 0.35], printR: [0.2, 0.55], printG: [0.35, 0.7],
  hookPlaque: [0.15, 0.45], hookStamp: [0.45, 0.70], hookOff: 2.32, doorOpen: [0.25, 1.05], strangerIn: [0.75, 1.10], bubble1: [1.55, 1.85],
  // B2 (2.62-6.38): "Làng Đình Sinh," 2.62-3.06 ; "năm ấy có chín nghìn người." 3.32-4.49 ; "Sau hội," 4.91-5.37 ; "người lạ ra vào." 5.53-6.23
  villagePlaque: [2.72, 3.02], villageOff: 6.36, popIn: [4.00, 4.30],
  gate2: [2.72, 3.05], cong2: [2.95, 3.25], bunting2: [3.35, 4.35], street2: [4.95, 5.35, 5.75, 6.10],
  // B3 (6.68-11.16): "Ông Cổng chỉ hỏi một câu:" 6.68-7.99 ; "Anh là ai?" 8.33-8.96 ; "Làng nhỏ thì ai ông cũng biết mặt." 9.70-10.99
  askPlaque: [6.80, 7.10], askSub: 8.30, askOff: 11.18, gate3: [6.72, 7.05], cong3: [6.85, 7.15], vilA3: [7.00, 8.15], bubble3: [8.30, 8.60], bubbleOff3: 9.50,
  vilB3: [9.75, 10.00], vilC3: [10.10, 10.35], tick3: [9.85, 10.20, 10.55],
  // B4 (11.46-16.90): "Hôm ấy, một người lạ đáp:" 11.46-12.86 ; "Cháu là cháu cụ Bá." 13.08-13.95 ; "Ông Cổng không biết mặt," 14.52-15.29 ; "nghe tên cụ thì cho qua." 15.53-16.73
  namePlaque: [13.00, 13.30], nameOff: 16.90, gate4: [11.50, 11.80], cong4: [11.60, 11.90], str4: [11.80, 12.80], bubble4: [13.05, 13.35], bubbleOff4: 14.40,
  q4: [14.55, 14.85], qOff4: 16.20, bar4: [16.25, 16.70],
  // B5 (17.20-21.36): "Qua cổng," 17.20-17.57 ; "người ấy đi thẳng vào kho lương." 17.92-19.08 ; "Không ai hỏi thêm" 19.46-20.16 ; "— đã qua cổng rồi" 20.44-21.18
  passPlaque: [17.30, 17.60], passOff: 21.38, gate5: [17.25, 17.55], forge5: [17.40, 17.70], kho5: [17.50, 17.80], walk5: [17.95, 19.35], dots5: [19.55, 19.85], dots5b: [19.80, 20.10],
  // B6 (21.66-34.94): "Cụ Bá tách thành hai câu hỏi." 21.66-22.87 ; "Một:" 23.35 ; "Có đúng là anh không?" 23.89-24.60 ; "phải có thẻ bài, có người làng nhận mặt." 25.03-26.52+ ;
  //   (re-measured, QA round 1, silencedetect -30 dB on vo.vi.wav) "Hai: Anh được vào đâu?" 26.78-27.68 (one run) ; "tra sổ quyền." 27.96-28.53 ; "Chú Tào được vào kho." 28.86-29.69 ; "Cháu cụ Bá thật cũng chỉ được vào nhà cụ." 30.10-31.70 ; "Cái giá" 32.48-32.93 ; "ra vào chậm hơn," ~33.08-34.0 ; "sổ phải luôn đúng." 34.04-34.75
  twoPlaque: [21.74, 22.04], twoOff: 34.90, cuBa6: [21.72, 22.00], chip1: [23.90, 24.20], tag6: [25.05, 25.35], vil6: [26.00, 26.30], tick6: [26.55, 26.80],
  chip2: [27.95, 28.25], book6: [22.30, 22.60], rowTao: [28.90, 29.15], rowThiet: [29.75, 30.00], rowChau: [31.20, 31.45],
  kho6: [22.50, 22.80], tao6: [28.90, 29.20], lanh6: [29.15, 29.45], glass6: [33.40, 33.70], pen6: [34.10, 34.40],
  // back of the sheet: B7 35.24-40.76 ; B8 41.06-47.30 ; B9 47.60-52.24 ; B10 52.54-59.26 ; B11 59.56-67.96
  ghostOff: [35.12, 36.20],
  // B7: "Trong hệ thống, câu hỏi thứ nhất là" 35.24-36.6 ; "authentication" ~36.7-37.4 ; (re-measured) "authentication" ends 37.82 ; "xác thực:" 38.13-38.45 ; "kiểm tra bạn có đúng là người bạn nói không." 38.91-40.62
  authnPlaque: [35.40, 35.70], authnSub: 38.10, userA7: [35.50, 35.78], userB7: [35.70, 35.98], boxN7: [35.95, 36.25], lblN7: [36.30, 36.60], tagA7: [36.20, 36.45], tagB7: [36.40, 36.65],
  inA7: [36.55, 36.80], inB7: [36.75, 37.00], lens7: [36.95, 37.25], tickN7: [38.55, 38.85], ringN7: [39.00, 39.30], outB7: [39.85, 40.15], out8: 40.92,
  // B8: "Câu hỏi thứ hai là authorization" 41.16-42.5 ; "phân quyền:" 42.58-43.2 ; "quyết định bạn được làm gì, vào đâu." 43.85-45.25 ; "Nó là bước khác, thường đến sau xác thực." 45.54-47.14
  authzPlaque: [41.20, 41.50], authzSub: 43.00, doors8: [41.25, 41.45, 41.65], icons8: [41.45, 41.65, 41.85], authnBox8: [41.95, 42.25], boxZ8: [42.30, 42.60], lblZ8: [42.60, 42.90], ledger8: [42.80, 43.10],
  arrInk8: [43.00, 43.25], fan8: [43.90, 44.15], doorMark8: [44.40, 44.65, 44.90], arrRed8: [45.60, 45.90], out9: 47.46,
  // B9: "Người qua được bước một vẫn có thể bị từ chối ở bước hai —" 47.68-49.98 ; "cháu cụ Bá thật cũng không vào được kho." 50.39-52.2
  kho9: [47.70, 48.00], chipN9: [47.90, 48.20], tickN9: [48.20, 48.50], user9: [48.30, 48.58], tag9: [48.55, 48.80], arrN9: [48.90, 49.15], chipZ9: [49.20, 49.50], xZ9: [49.85, 50.15], chipD9: [50.00, 50.30],
  arrZ9: [49.60, 49.85], arrUser9: [50.45, 50.75], lock9: [51.60, 51.90], out10: 52.38,
  // B10: "Mỗi người chỉ được đúng quyền cần cho việc của mình —" 52.63-54.45 ; "gọi là least privilege," 54.77-56.13 ; "đặc quyền tối thiểu." 56.39-57.22 ; "Chưa được cấp quyền thì mặc định là không." 57.67-59.11
  leastPlaque: [52.65, 52.95], leastSub: 56.45, grid10: [52.70, 52.98], users10: [52.85, 53.05, 53.25], heads10: [53.30, 53.45, 53.60], allow10: [53.95, 54.20, 54.45],
  locks10: [57.45, 57.58, 57.71, 57.84, 57.97, 58.10], chipDeny10: [58.00, 58.30], ring10: [58.35, 58.65], out11: 59.40,
  // B11: "Khác với làng ở chỗ:" 59.64-60.4 ; "máy không nhìn mặt được ai." 60.82-61.83 ; "Ai đưa đúng mật khẩu, khoá hay mã" 62.27-64.2 ; "thì máy coi là người ấy" ~64.2-64.8 ; "nên phải giữ kỹ những thứ đó," 65.15-66.16 ; "và kiểm quyền ở mọi yêu cầu." 66.41-67.80
  diffPlaque: [59.65, 59.95], machine11: [59.72, 60.02], eyeS11: [60.60, 60.90], chipA11: [60.75, 61.05], userL11: [59.90, 60.20], key11: [62.30, 62.60], arrIn11: [62.90, 63.15],
  arrOut11: [63.80, 64.05], userR11: [64.10, 64.40], chipB11: [64.30, 64.60], lockKey11: [65.30, 65.60], s1Off: 66.20, rows11: [66.30, 66.52, 66.74, 66.96], chipC11: [66.38, 66.68],
  // B12 (68.26-71.22): "Biết bạn là ai chưa có nghĩa là" 68.35-69.64 ; "bạn được vào mọi nơi." 70.23-71.06
  closing1: [68.45, 68.73], closing2: [70.22, 70.50], closingOff: 71.24, seal13: [70.95, 71.15], gateK: [68.40, 68.70], khoK: [68.50, 68.80], streamK: [68.75, 69.05, 69.35, 69.65], keepK: [68.60, 68.90],
  // B13 (71.52-74.88): "Nhưng rồi…" 71.52-72.08 ; "không vào được kho," 72.61-73.3 ; "kẻ gian làm giả thư trưởng làng." 73.4-74.68
  nextPlaque: [71.62, 71.92], nextOff: 74.90, tease: [71.60, 71.90], tao13: [71.85, 72.15], letter13: [72.60, 72.95], brush13: [73.30, 73.60], seal13T: [73.95, 74.20],
  // wash to paper in the silence 74.92-75.48 ; then the outro beat 75.48-77.80 with the seal and both disclaimers
  sealEnd: [75.48, 75.68], disclaim: [75.48, 75.83], subOutroOff: 77.90,
};

// ---- sound events (foley + cues), exported through window.EV for mix.py ----
export function events() {
  const E = [], add = (t, type, o = {}) => { if (t != null && isFinite(t)) E.push({ t: +t.toFixed(3), type, ...o }); };
  // B1: silence for 0.1 s, then a zither note (mix.py); paper as the colours land; the plaque; the door creaks open
  add(0.05, 'baren', { d: .45, v: .7 }); add(0.35, 'block', { v: .4 });
  add(Q.hookPlaque[0], 'slip', { v: .8 }); add(Q.hookStamp[0], 'seal', { v: .9 });
  add(Q.doorOpen[0], 'creak', { v: .55 }); add(Q.strangerIn[0], 'paper', { v: .35 }); add(Q.bubble1[0], 'slip', { v: .45 });
  // B2: the gate, the old man, the flags, the street fills
  add(Q.slide12[0], 'scroll', { d: .26, v: .45 });
  add(Q.villagePlaque[0], 'slip', { v: .7 }); add(Q.villagePlaque[1] + .1, 'seal', { v: .6 }); add(Q.gate2[0], 'block', { v: .45 }); add(Q.cong2[0], 'paper', { v: .3 });
  add(3.4, 'wind', { d: 1.4, v: .3 }); Q.street2.forEach(t => add(t, 'paper', { v: .3 })); add(5.0, 'crowd', { d: 1.3, v: .3 });
  // B3: the old man asks; the villagers he knows
  add(Q.slide23[0], 'scroll', { d: .26, v: .45 });
  add(Q.askPlaque[0], 'slip', { v: .7 }); add(Q.gate3[0], 'block', { v: .4 }); add(Q.cong3[0], 'paper', { v: .3 }); add(7.3, 'steps', { d: .8, v: .12 });
  add(Q.bubble3[0], 'slip', { v: .4 }); add(Q.vilB3[0], 'paper', { v: .25 }); add(Q.vilC3[0], 'paper', { v: .25 }); Q.tick3.forEach(t => add(t, 'tach', { v: .3 }));
  // B4: the stranger says a name; the old man hesitates, then raises the bar
  add(Q.slide34[0], 'scroll', { d: .26, v: .45 });
  add(Q.gate4[0], 'block', { v: .4 }); add(Q.cong4[0], 'paper', { v: .3 }); add(Q.str4[0], 'steps', { d: .9, v: .12 });
  add(Q.namePlaque[0], 'slip', { v: .7 }); add(Q.bubble4[0], 'slip', { v: .45 }); add(Q.q4[0], 'tach', { v: .35 }); add(Q.bar4[0], 'creak', { v: .5 }); add(Q.bar4[1], 'dull', { v: .45 });
  // B5: the stranger walks through the village to the store; nobody asks
  add(Q.slide45[0], 'scroll', { d: .26, v: .45 });
  add(Q.passPlaque[0], 'slip', { v: .7 }); add(Q.gate5[0], 'block', { v: .4 }); add(Q.forge5[0], 'block', { v: .4 }); add(Q.kho5[0], 'block', { v: .4 });
  add(Q.walk5[0], 'steps', { d: 1.4, v: .14 }); add(Q.dots5[0], 'tach', { v: .3 }); add(Q.dots5b[0], 'tach', { v: .3 });
  // B6: two questions: name tag, rights ledger
  add(Q.slide56[0], 'scroll', { d: .26, v: .45 });
  add(Q.twoPlaque[0], 'slip', { v: .7 }); add(Q.cuBa6[0], 'paper', { v: .3 }); add(Q.chip1[0], 'slip', { v: .5 }); add(Q.tag6[0], 'block', { v: .45 }); add(Q.vil6[0], 'paper', { v: .3 }); add(Q.tick6[0], 'tach', { v: .4 });
  add(Q.chip2[0], 'slip', { v: .5 }); add(Q.book6[0], 'block', { v: .45 }); add(Q.rowTao[0], 'pen', { d: .3, v: .3 }); add(Q.rowThiet[0], 'pen', { d: .3, v: .3 }); add(Q.rowChau[0], 'pen', { d: .3, v: .3 });
  add(Q.kho6[0], 'block', { v: .4 }); add(Q.tao6[0], 'paper', { v: .3 }); add(Q.lanh6[0], 'paper', { v: .3 }); add(Q.glass6[0], 'tach', { v: .35 }); add(Q.pen6[0], 'pen', { d: .3, v: .25 });
  // B6 -> B7: the one mõ, then the paper is turned
  add(Q.flipA[0], 'flip', { d: .75, v: .8 }); add(Q.mo1, 'mo', { v: 1 });
  // B7: authentication
  add(Q.authnPlaque[0], 'slip', { v: .8 }); add(Q.authnPlaque[1] + .1, 'seal', { v: .9 }); add(Q.userA7[0], 'paper', { v: .3 }); add(Q.userB7[0], 'paper', { v: .3 }); add(Q.boxN7[0], 'block', { v: .45 }); add(Q.lblN7[0], 'slip', { v: .4 });
  add(Q.tagA7[0], 'tach', { v: .3 }); add(Q.tagB7[0], 'tach', { v: .25 }); add(Q.inA7[0], 'pen', { d: .3, v: .3 }); add(Q.inB7[0], 'pen', { d: .3, v: .3 }); add(Q.lens7[0], 'tach', { v: .35 }); add(Q.authnSub, 'slip', { v: .4 });
  add(Q.tickN7[0], 'tach', { v: .45 }); add(Q.ringN7[0], 'dull', { v: .6 }); add(Q.outB7[0], 'dull', { v: .5 });
  // B8: authorization
  add(Q.out8, 'wash', { d: .3, v: .35 });
  add(Q.authzPlaque[0], 'slip', { v: .7 }); Q.doors8.forEach(t => add(t, 'block', { v: .35 })); add(Q.authnBox8[0], 'block', { v: .4 }); add(Q.boxZ8[0], 'block', { v: .45 }); add(Q.lblZ8[0], 'slip', { v: .4 }); add(Q.ledger8[0], 'paper', { v: .3 });
  add(Q.authzSub, 'slip', { v: .4 }); add(Q.arrInk8[0], 'pen', { d: .3, v: .3 }); add(Q.fan8[0], 'pen', { d: .3, v: .3 }); Q.doorMark8.forEach((t, i) => add(t, i ? 'dull' : 'tach', { v: .4 })); add(Q.arrRed8[0], 'dull', { v: .6 });
  // B9: passed step one, refused at step two
  add(Q.out9, 'wash', { d: .3, v: .35 });
  add(Q.kho9[0], 'block', { v: .45 }); add(Q.chipN9[0], 'slip', { v: .45 }); add(Q.tickN9[0], 'tach', { v: .4 }); add(Q.user9[0], 'paper', { v: .3 }); add(Q.tag9[0], 'tach', { v: .3 }); add(Q.arrN9[0], 'pen', { d: .3, v: .3 });
  add(Q.arrZ9[0], 'pen', { d: .3, v: .3 }); add(Q.chipZ9[0], 'slip', { v: .45 }); add(Q.xZ9[0], 'dull', { v: .65 }); add(Q.chipD9[0], 'slip', { v: .45 }); add(Q.arrUser9[0], 'pen', { d: .3, v: .3 }); add(Q.lock9[0], 'lock', { v: .5 });
  // B10: least privilege
  add(Q.out10, 'wash', { d: .3, v: .35 });
  add(Q.leastPlaque[0], 'slip', { v: .7 }); add(Q.grid10[0], 'block', { v: .4 }); Q.users10.forEach(t => add(t, 'paper', { v: .3 })); Q.heads10.forEach(t => add(t, 'tach', { v: .3 })); Q.allow10.forEach(t => add(t, 'tach', { v: .4 }));
  add(Q.leastSub, 'slip', { v: .4 }); Q.locks10.forEach(t => add(t, 'lock', { v: .3 })); add(Q.chipDeny10[0], 'slip', { v: .45 }); add(Q.ring10[0], 'dull', { v: .6 });
  // B11: the machine does not look at faces
  add(Q.out11, 'wash', { d: .3, v: .35 });
  add(Q.diffPlaque[0], 'slip', { v: .7 }); add(Q.machine11[0], 'block', { v: .45 }); add(Q.userL11[0], 'paper', { v: .3 }); add(Q.eyeS11[0], 'block', { v: .4 }); add(Q.chipA11[0], 'slip', { v: .45 });
  add(Q.key11[0], 'clink', { v: .45 }); add(Q.arrIn11[0], 'pen', { d: .3, v: .3 }); add(Q.arrOut11[0], 'pen', { d: .3, v: .3 }); add(Q.userR11[0], 'paper', { v: .3 }); add(Q.chipB11[0], 'slip', { v: .45 }); add(Q.lockKey11[0], 'lock', { v: .5 });
  add(Q.s1Off, 'wash', { d: .25, v: .3 }); Q.rows11.forEach(t => add(t, 'block', { v: .35 })); add(Q.chipC11[0], 'slip', { v: .45 });
  // B12: the sheet is turned back, the cartouche, the seal
  add(Q.flipB[0], 'flip', { d: .75, v: .8 });
  add(Q.gateK[0], 'block', { v: .4 }); add(Q.khoK[0], 'block', { v: .4 }); add(Q.keepK[0], 'paper', { v: .3 }); Q.streamK.forEach(t => add(t, 'paper', { v: .25 }));
  add(Q.closing1[0], 'slip', { v: .6 }); add(Q.closing2[0], 'slip', { v: .5 }); add(69.7, 'wind', { d: 1.8, v: .25 });
  add(Q.seal13[0], 'seal', { v: 1.1 });
  // B13: slide to the teaser: the clerk's table, the letter
  add(Q.slide1213[0], 'scroll', { d: .26, v: .5 }); add(Q.nextPlaque[0], 'slip', { v: .7 }); add(Q.tease[0], 'paper', { v: .5 });
  add(Q.tao13[0], 'paper', { v: .3 }); add(Q.letter13[0], 'paper', { v: .5 }); add(Q.brush13[0], 'pen', { d: .3, v: .3 }); add(Q.seal13T[0], 'seal', { v: .6 });
  // outro: the blank sheet, the seal and the two lines
  add(Q.rinse[0], 'wash', { d: .6, v: .6 }); add(Q.sealEnd[0], 'seal', { v: 1.25 }); add(Q.disclaim[0], 'slip', { v: .6 });
  return E;
}
