// ds13 "Đường đứt giữa hai xóm" — timeline (single source of truth for picture, subtitles, SRT and sound events).
//
// HOW THE TIMES WERE FIXED (same method as ds05-ds11):
//  1. Beat starts/durations: assets/audio/vo.vi/vo.json (symlinked as ./vo.json), TTS of script v2.3 (VieNeu-TTS v3 Turbo, Thanh Bình).
//     The VO is placed at 0.00 s and never cut or stretched. Beat 15 is the fixed series outro ("Follow kênh và ấn thích để không bỏ lỡ video mới!"),
//     kind "outro", 81.30-83.62 s. The picture ends at 2064 frames = 86.000 s (tail 2.38 s after the outro).
//  2. Inside a beat the storyboard only had syllable-proportional estimates. They were replaced by measurements on the real audio:
//     `ffmpeg silencedetect=noise=-38dB:d=0.12` on each beat_XX.wav gives every real pause (commas, colons, dashes, full stops). Words between two pauses are
//     spread by syllable count. (No Whisper pass: the pauses alone fix every subtitle boundary; the sub-word cues below are +-0.15 s.)
//     Values below are absolute seconds on the final timeline: measurements of this one TTS take; regenerate the VO -> redo them.
//  3. Nothing here was checked by ear; a human listen is still required (QA). "network partition", "availability", "consistency", "CAP" ("xi-ây-pi" in the TTS text),
//     "Follow" are English words in a Vietnamese voice: not judged here.

export const FPS = 24;
export const DUR = 2064 / 24;       // 86.000 s = 2064 frames; VO ends 83.62, the tail after the outro is 2.38 s
export const VO_END = 83.62;
export const q8 = t => Math.floor(t * 8 + 1e-6) / 8;
export const q12 = t => Math.floor(t * 12 + 1e-6) / 12;

const VO = await (await fetch('vo.json')).json();
export const BEAT = {};            // BEAT[n] = {t0, t1, text}
for (const b of VO.beats) BEAT[b.beat] = { t0: b.start, t1: +(b.start + b.duration).toFixed(3), text: b.text };

// Subtitles: text copied from vo.json (chunks cut at punctuation or in a real pause), boundaries sit in the measured pauses. [t0, t1]
const sub = (id, beat, a, b, text) => ({ id, beat, t0: a, t1: b, text });
export const SUBS = [
  sub('sub_b1a', 1, 0.00, 1.88, 'Bán tiếp thì có thể bán gạo không có.'),
  sub('sub_b1b', 1, 1.98, 3.36, 'Ngừng bán thì cả xóm đói.'),
  sub('sub_b2a', 2, 3.58, 5.45, 'Làng Đình Sinh, năm ấy có ba nghìn người.'),
  sub('sub_b2b', 2, 5.53, 7.82, 'Kho gạo ở xóm Đông. Quầy bà Hai ở xóm Chợ.'),
  sub('sub_b2c', 2, 8.10, 10.40, 'Bán bao nào, Cam chạy sang trừ sổ kho.'),
  sub('sub_b3', 3, 10.60, 12.80, 'Một đêm mưa, nước cắt con đường duy nhất.'),
  sub('sub_b4a', 4, 13.06, 14.12, 'Giờ đầu: bà Hai chờ.'),
  sub('sub_b4b', 4, 14.20, 15.90, 'Buổi chiều: hàng người dài ra.'),
  sub('sub_b4c', 4, 16.00, 17.76, 'Ngày thứ hai: có nhà hết gạo nấu.'),
  sub('sub_b5a', 5, 18.08, 20.14, 'Bán tiếp, có khi kho chỉ còn mười bao'),
  sub('sub_b5b', 5, 20.22, 21.30, 'mà quầy đã bán hai mươi.'),
  sub('sub_b5c', 5, 21.40, 23.70, 'Ngừng bán thì sổ luôn đúng — nhưng dân phải chờ.'),
  sub('sub_b6a', 6, 23.90, 25.30, 'Cụ Bá quyết: tuỳ việc.'),
  sub('sub_b6b', 6, 25.62, 28.22, 'Gạo cứu đói vẫn bán, mỗi nhà một đấu, đối chiếu sau.'),
  sub('sub_b6c', 6, 28.30, 30.42, 'Còn giấy mua bán ruộng thì dừng, đợi thông đường.'),
  sub('sub_b6d', 6, 30.52, 32.78, 'Cái giá: có nhà mua thiếu, có việc phải chờ.'),
  sub('sub_b7a', 7, 33.16, 35.45, 'Trong hệ thống, đường đứt giữa hai nhóm máy'),
  sub('sub_b7b', 7, 35.53, 36.86, 'gọi là network partition —'),
  sub('sub_b7c', 7, 36.95, 38.62, 'phân mảnh mạng: mạng bị chia cắt.'),
  sub('sub_b8a', 8, 38.90, 41.60, 'Định lý CAP nói: khi đang có partition,'),
  sub('sub_b8b', 8, 41.70, 44.20, 'không thể vừa luôn trả lời — availability —'),
  sub('sub_b8c', 8, 44.28, 47.30, 'vừa luôn đúng như chỉ có một bản dữ liệu — consistency.'),
  sub('sub_b9a', 9, 47.52, 49.66, 'Bên nào vẫn nhận ghi, hai bên sẽ lệch nhau.'),
  sub('sub_b9b', 9, 49.80, 51.90, 'Muốn không lệch, một bên phải tạm từ chối.'),
  sub('sub_b10a', 10, 52.14, 54.40, 'Câu "chọn 2 trong 3" dễ gây hiểu sai.'),
  sub('sub_b10b', 10, 54.90, 56.64, 'Mạng đứt hay không, mình đâu được chọn.'),
  sub('sub_b10c', 10, 57.05, 60.05, 'Và lúc đường thông, CAP không bắt mình bỏ C hay A —'),
  sub('sub_b10d', 10, 60.26, 62.14, 'dù có hệ thống vẫn nới C cho nhanh.'),
  sub('sub_b11a', 11, 62.28, 63.78, 'Mỗi việc có thể chọn khác nhau:'),
  sub('sub_b11c', 11, 63.88, 65.62, 'mở có giới hạn, hoặc dừng hẳn.'),
  sub('sub_b11b', 11, 65.90, 67.98, 'Đường thông thì đối chiếu, bù sai sót.'),
  sub('sub_b12a', 12, 68.26, 70.38, 'Khác với làng ở chỗ: máy không thấy con nước,'),
  sub('sub_b12b', 12, 70.50, 72.02, 'chỉ thấy bên kia chậm trả lời —'),
  sub('sub_b12c', 12, 72.18, 74.34, 'và tự định chậm bao lâu thì coi là đứt.'),
  // beat 13 is shown as the vermilion cartouche (closing_line) instead of a subtitle slip: 74.62-77.18
  sub('sub_b14a', 14, 77.50, 78.98, 'Nhưng rồi… làng năm nghìn người,'),
  sub('sub_b14b', 14, 79.08, 80.72, 'ghi một dòng vào sổ phải chờ nửa buổi.'),
  sub('sub_outro', 15, 81.30, 83.72, 'Follow kênh và ấn thích để không bỏ lỡ video mới!'),
];

// On-screen text variables (VI). Copied from the storyboard "Bảng biến chữ" (= script column "On-screen").
export const TXT = {
  hook_text: 'Bán tiếp — hay ngừng?',
  village_head: 'Làng Đình Sinh · 3.000 người',
  route_a: 'Quầy bà Hai (xóm Chợ)',
  route_b: 'Sổ kho (xóm Đông)',
  cut_head: 'Đường đứt',
  t1: 'Giờ đầu: chờ',
  t2: 'Chiều: đông',
  t3: 'Ngày 2: hết gạo',
  dilemma_a: 'Bán tiếp: có thể bán quá',
  dilemma_b: 'Ngừng: đúng, nhưng chờ',
  rule_head: 'Cụ Bá quyết — tuỳ việc',
  sign_rice: 'Mỗi nhà 1 đấu',
  sign_land: 'Đợi thông đường',
  r_rice: 'Gạo cứu đói: bán',
  r_limit: 'giới hạn 1 đấu/nhà',
  r_after: 'đối chiếu sau',
  r_land: 'Giấy ruộng: dừng',
  r_cost: 'Giá: thiếu và chờ',
  np_head: 'NETWORK PARTITION · phân mảnh mạng',
  cap_head: 'CAP · khi có partition: C hay A',
  only_cut: 'chỉ khi đường đứt',
  lbl_c: 'consistency',
  lbl_a: 'availability',
  c_note: 'C của CAP ≠ C của ACID',
  cap_a: 'nhận ghi → lệch',
  cap_b: 'giữ đúng → một bên từ chối',
  two_of_three: 'chọn 2 trong 3',
  p_label: 'P = chịu được mạng chia cắt (partition tolerance)',
  p_choice: 'partition: không phải lựa chọn',
  normal_note: 'bình thường: CAP không ép phải chọn',
  perop_head: 'Chọn theo từng thao tác',
  lim_chip: 'giới hạn',
  recon_chip: 'khôi phục & bù',
  differs_label: 'Khác với làng: không thấy đường đứt — chỉ thấy chậm, rồi tự đặt hạn',
  closing_line: 'Khi đường đứt, không thể vừa luôn đúng vừa luôn mở cửa.',
  next_ep: 'Tập sau: Cuốn sổ dày quá',
  outro_line: 'Follow kênh và ấn thích để không bỏ lỡ video mới!',
  disclaimer_fiction: 'Làng Đình Sinh là làng hư cấu.',
  disclaimer_tts: 'Giọng đọc được tạo bằng TTS.',
};
{ // "Khác với làng: …" is one variable: the head (up to ": ") is the plaque, the rest is the chip
  const i = TXT.differs_label.indexOf(': ');
  TXT.differs_head = TXT.differs_label.slice(0, i).toUpperCase(); TXT.differs_note = TXT.differs_label.slice(i + 2);
}
// the closing cartouche is one variable printed in three lines (cut at the comma and after "đúng")
TXT.closing_1 = 'Khi đường đứt,'; TXT.closing_2 = 'không thể vừa luôn đúng'; TXT.closing_3 = 'vừa luôn mở cửa.';

// Cue times (absolute seconds on the final timeline). Comment: what it is pinned to (pause from silencedetect / syllable spread inside the pause-bounded phrase).
export const Q = {
  // sheet changes, all inside the 0.30 s gaps between beats (H -> M -> L -> P3 -> D -> R6 are slides)
  slide12: [3.30, 3.56], slide23: [10.32, 10.58], slide34: [12.78, 13.04], slide45: [17.80, 18.06], slide56: [23.62, 23.88],
  flipA: [32.80, 33.30], flipAmid: 32.98, mo1: 32.98,            // collapse 32.80-32.98 (gap 32.86-33.16), the one mõ at 32.98, open 33.00-33.30
  flipB: [74.20, 74.70], flipBmid: 74.38,                         // collapse 74.20-74.38, open 74.40-74.70
  slide1314: [77.20, 77.50], rinse: [80.76, 81.24],
  // B1 (0-3.28): "Bán tiếp thì có thể bán gạo không có." 0-1.60 ; pause ; "Ngừng bán thì cả xóm đói." 2.06-3.14
  printY: [0.0, 0.35], printR: [0.2, 0.55], printG: [0.35, 0.7],
  hookPlaque: [0.15, 0.45], hookStamp: [0.45, 0.70], hookOff: 3.30, qL: [0.70, 1.20, 1.60], qR: [0.95, 1.40, 1.85], ringRed: [1.70, 2.45],
  // B2 (3.58-10.30): "Làng Đình Sinh," -4.03 ; "năm ấy có ba nghìn người." 4.25-5.25 ; "Kho gạo ở xóm Đông." 5.63-6.42 ; "Quầy bà Hai ở xóm Chợ." 6.72-7.64 ; "Bán bao nào," 8.18-8.71 ; "Cam chạy sang trừ sổ kho." 8.96-10.14
  villagePlaque: [3.64, 3.94], villageOff: 10.30, popIn: [4.60, 4.90],
  kho2: [5.70, 6.15], routeB: [6.25, 6.55], quay2: [6.80, 7.25], routeA: [7.32, 7.62], arr2: [7.72, 8.20], cam2: [8.25, 8.55], camRun: [8.98, 9.85], strike2: [9.58, 9.80, 9.98],
  // B3 (10.60-12.76): "Một đêm mưa," 10.60-11.15 ; "nước cắt con đường duy nhất." 11.60-12.63
  cutPlaque: [10.66, 10.96], cutOff: 12.74, rain3: 10.70, water3: [11.00, 11.55, 11.95], cam3: [10.80, 11.10], shrug3: [12.20, 12.55],
  // B4 (13.06-17.78): "Giờ đầu: bà Hai chờ." 13.06-14.00 ; "Buổi chiều: hàng người dài ra." 14.24-15.43 ; "Ngày thứ hai:" 16.05-16.57 ; "có nhà hết gạo nấu." 16.73-17.59
  k1: [13.10, 13.40], sand4: [13.50, 13.72, 13.95], k2: [14.26, 14.56], queue4: [14.70, 14.84, 14.98, 15.12, 15.26, 15.40], k3: [16.08, 16.38], lid4: [16.90, 17.20], panelsHold: 17.60,
  // B5 (18.08-23.60): "Bán tiếp," -18.43 ; "có khi kho chỉ còn mười bao" 18.79-20.10 ; "mà quầy đã bán hai mươi." -21.05 ; pause ; "Ngừng bán thì sổ luôn đúng —" 21.48-22.60 ; "nhưng dân phải chờ." 22.76-23.47
  divide5: [18.12, 18.40], tA5: [18.40, 18.70], kho5: [19.20, 19.65], quay5: [20.10, 20.45], ghost5: [20.50, 20.78, 21.06], tB5: [21.50, 21.80], rao5: [21.70, 21.90], check5: [22.20, 22.45], wait5: [22.80, 23.05],
  // B6 (23.90-32.86): "Cụ Bá quyết:" -24.40 ; "tuỳ việc." 24.78-25.08 ; "Gạo cứu đói vẫn bán, mỗi nhà một đấu, đối chiếu sau." 25.68-28.14 ; "Còn giấy mua bán ruộng thì dừng," 28.35-29.51 ; "đợi thông đường." 29.66-30.23 ; "Cái giá: có nhà mua thiếu," 30.60-31.84 ; "có việc phải chờ." 31.96-32.68
  rulePlaque: [23.95, 24.25], ruleOff: 32.62, bá6: 25.75, bá6c: 28.45, chipRice: [25.85, 26.15], sign6: [25.62, 25.78, 25.94], chipLimit: [26.72, 27.02], chipAfter: [27.55, 27.85], dc6: [27.92, 28.12], chipsOff: 28.28,
  sign6c: [28.38, 28.54, 28.70], chipLand: [28.78, 29.08], desk6: [28.98, 29.30], chipLandOff: 30.50, chipCost: [30.64, 30.94], sack6: [31.10, 31.40], hg6: [32.00, 32.30],
  // B7 (33.16-38.60): "Trong hệ thống," -33.72 ; "đường đứt giữa hai nhóm máy gọi là" 33.96-35.89 ; "network partition" 36.01-36.57 ; "phân mảnh mạng:" 37.04-37.56 ; "mạng bị chia cắt." 37.85-38.47
  npPlaque: [33.55, 33.85], clA: [33.95, 34.28], clB: [34.25, 34.58], cable7: [34.38, 34.66], cut7: [34.70, 34.90], water7: [35.00, 35.30], red7: [36.00, 36.28], nhap7: 36.9, out7: [38.56, 38.86], ghostOff: [34.0, 38.0],
  // B8 (38.90-47.22): "Định lý CAP nói:" -39.83 ; "khi đang có partition," 40.36-41.46 ; "không thể vừa luôn trả lời" 41.81-42.95 ; "availability" 43.22-44.10 ; "vừa luôn đúng như chỉ có một bản dữ liệu — consistency." 44.30-47.07
  capPlaque: [38.96, 39.26], can8: [39.45, 39.85], lblLetters8: [39.60, 39.90], onlyCut: [40.50, 40.90], wA8: [41.95, 42.25], lblA: [43.12, 43.42], wC8: [44.55, 44.90], lblC: [45.55, 45.85], cNote: [45.98, 46.28], out8: [47.20, 47.50],
  // B9 (47.52-51.84): "Bên nào vẫn nhận ghi," -48.37 ; "hai bên sẽ lệch nhau." 48.67-49.50 ; "Muốn không lệch," 49.91-50.35 ; "một bên phải tạm từ chối." 50.56-51.68
  capAPlaque: [47.58, 47.88], box9: [47.62, 47.90], pen9: [47.95, 48.20], wr9: [48.00, 48.50], neq9: [48.80, 49.20], neqOff: [50.30, 50.55], chipB9: [49.95, 50.25], rao9: [50.72, 51.02], sign9: [51.10, 51.40], out9: [51.84, 52.12],
  // B10 (52.14-62.00): sentence 1 52.14-54.39 ; "Mạng đứt hay không," 54.96-55.65 ; "mình đâu được chọn." 55.86-56.50 ; "Và lúc đường thông," 57.12-57.76 ; "CAP không bắt mình bỏ C hay A —" 58.01-59.95 ; "dù có hệ thống vẫn nới C cho nhanh." 60.32-61.85
  twoPlaque: [52.20, 52.50], twoX: [52.55, 52.80], cellC: [52.70, 52.95], cellA: [52.88, 53.13], cellP: [53.06, 53.31], strike10: [53.62, 54.02], water10: [54.95, 55.30], pLabel: [55.36, 55.66], pChoice: [55.92, 56.22], recede10: [57.20, 57.50, 57.80], normal10: [58.10, 58.40], lit10: [58.55, 58.80], dashC: [61.05, 61.30], speed10: [61.45, 61.70], out10: [62.00, 62.26],
  // B11 (62.28-67.96): "Mỗi việc có thể chọn khác nhau:" -63.65 ; "mở có giới hạn," 63.94-64.62 ; "hoặc dừng hẳn." 64.91-65.45 ; "Đường thông thì đối chiếu," 65.96-66.93 ; "bù sai sót." 67.21-67.76
  peropPlaque: [62.34, 62.64], icon11: [63.00, 63.30], icon11b: [63.35, 63.65], limit11: [64.00, 64.30], limChip: [64.30, 64.60], bar11: [65.00, 65.16, 65.32], books11: [66.00, 66.30], dc11: [66.40, 66.85], match11: [67.20, 67.40], ring11: [67.45, 67.75], reconChip: [67.30, 67.60], out11: [67.96, 68.22],
  // B12 (68.26-74.26): "Khác với làng ở chỗ:" -69.08 ; "máy không thấy con nước," 69.54-70.30 ; "chỉ thấy bên kia chậm trả lời —" 70.60-71.86 ; "và tự định chậm bao lâu thì coi là đứt." 72.26-74.13
  diffPlaque: [68.34, 68.64], diffOff: 74.14, note12: [68.96, 69.26], mach12: [69.55, 69.85], eye12: [70.00, 70.30], eyeX12: [70.34, 70.54], req12: [70.66, 70.96], rep12: [71.00, 71.60], dots12: [71.75, 71.95], dial12: [72.28, 72.58], needle12: [72.62, 72.98, 73.34, 73.70, 73.96], red12: [73.92, 74.12],
  // B13 (74.56-77.20): "Khi đường đứt," 74.56-74.91 ; "không thể vừa luôn đúng vừa luôn mở cửa." 75.37-77.03
  closing1: [74.62, 74.90], closing2: [75.37, 75.70], closing3: [76.40, 76.70], closingOff: 77.18, water13: [75.00, 75.60, 76.10], camK: [75.65, 76.95], seal13: [76.62, 76.82],
  // B14 (77.50-80.70): "Nhưng rồi… làng năm nghìn người," 77.50-78.77 ; pause ; "ghi một dòng vào sổ phải chờ nửa buổi." 79.18-80.53
  nextPlaque: [77.62, 77.92], nextOff: 80.70, tease: [77.80, 78.10], camT: [78.00, 78.30], qT: [78.20, 78.45, 78.70], page14: [79.25, 79.50, 79.75], lookR: 80.10, lookL: 80.40,
  // wash to paper in the silence 80.70-81.30 ; then the outro beat 81.30-83.62 with the seal and both disclaimers
  sealEnd: [81.30, 81.50], disclaim: [81.30, 81.65], subOutroOff: 83.72,
};

// ---- sound events (foley + cues), exported through window.EV for mix.py ----
export function events() {
  const E = [], add = (t, type, o = {}) => { if (t != null && isFinite(t)) E.push({ t: +t.toFixed(3), type, ...o }); };
  // B1: silence for 0.1 s, then a zither note (mix.py); paper as the colours land; the plaque; the red ring (woodblock tick, not mõ); the stall crowd
  add(0.05, 'baren', { d: .45, v: .7 }); add(0.35, 'block', { v: .4 });
  add(Q.hookPlaque[0], 'slip', { v: .8 }); add(Q.hookStamp[0], 'seal', { v: .9 });
  add(0.3, 'wind', { d: 3.0, v: .25 }); add(0.5, 'crowd', { d: 2.8, v: .3 }); add(0.4, 'water', { d: 2.8, v: .2 });
  Q.qL.forEach(t => add(t, 'tach', { v: .22 })); Q.qR.forEach(t => add(t, 'tach', { v: .22 }));
  add(Q.ringRed[0], 'tach', { v: .5 }); add(Q.ringRed[1] - .1, 'dull', { v: .55 });
  // B2: wind in the bamboo; the village cartouche; store, stall; the arrow; Cam runs; the book loses a line
  add(Q.slide12[0], 'scroll', { d: .26, v: .45 });
  add(3.8, 'wind', { d: 4.0, v: .3 }); add(Q.villagePlaque[0], 'slip', { v: .7 }); add(Q.villagePlaque[1] + .1, 'seal', { v: .6 });
  add(Q.popIn[0], 'tach', { v: .4 }); add(Q.kho2[0], 'block', { v: .5 }); add(Q.kho2[0] + .12, 'paper', { v: .4 }); add(Q.routeB[0], 'slip', { v: .45 });
  add(Q.quay2[0], 'block', { v: .5 }); add(Q.quay2[0] + .12, 'paper', { v: .4 }); add(Q.routeA[0], 'slip', { v: .45 }); add(Q.arr2[0], 'tach', { v: .5 });
  add(Q.camRun[0], 'steps', { d: .9, v: .26 }); Q.strike2.slice(0, 2).forEach(t => add(t, 'paper', { v: .35 })); add(Q.strike2[2], 'dull', { v: .5 });
  // B3: the rainy night, the water cuts the road
  add(Q.slide23[0], 'scroll', { d: .26, v: .45 });
  add(Q.cutPlaque[0], 'slip', { v: .7 }); add(Q.rain3, 'rain', { d: 2.1, v: .5 }); Q.water3.forEach((t, i) => add(t, 'water', { d: .8, v: .38 + .1 * i })); add(11.62, 'dull', { v: .55 });
  add(Q.shrug3[0], 'paper', { v: .3 });
  // B4: three panels, a market murmur, the sand, the pot
  add(Q.slide34[0], 'scroll', { d: .26, v: .45 });
  add(Q.k1[0], 'slip', { v: .6 }); add(13.2, 'crowd', { d: 1.2, v: .3 }); Q.sand4.forEach(t => add(t, 'rice', { v: .4 }));
  add(Q.k2[0], 'slip', { v: .6 }); Q.queue4.forEach(t => add(t, 'steps', { d: .2, v: .14 })); add(15.0, 'crowd', { d: 1.4, v: .5 });
  add(Q.k3[0], 'slip', { v: .6 }); Q.lid4.forEach(t => add(t, 'tach', { v: .45 })); add(Q.lid4[1] + .2, 'thud', { v: .35 });
  // B5: the two halves
  add(Q.slide45[0], 'scroll', { d: .26, v: .45 });
  add(Q.divide5[0], 'dull', { v: .5 }); add(Q.tA5[0], 'slip', { v: .5 }); add(Q.kho5[0], 'block', { v: .4 }); add(Q.quay5[0], 'block', { v: .4 });
  Q.ghost5.forEach((t, i) => add(t, 'tach', { v: .3 + .05 * i })); add(Q.tB5[0], 'slip', { v: .5 }); Q.rao5.forEach(t => add(t, 'dull', { v: .5 })); add(Q.check5[0], 'lock', { v: .55 }); add(Q.wait5[0], 'steps', { d: .3, v: .16 });
  // B6: the rule, two signs, the chips
  add(Q.slide56[0], 'scroll', { d: .26, v: .45 });
  add(Q.rulePlaque[0], 'slip', { v: .7 }); add(24.0, 'wind', { d: 4.0, v: .2 });
  Q.sign6.forEach((t, i) => add(t, 'dull', { v: .35 + .12 * i })); add(Q.chipRice[0], 'slip', { v: .5 }); add(Q.bá6, 'paper', { v: .3 });
  add(Q.chipLimit[0], 'slip', { v: .45 }); add(Q.chipAfter[0], 'slip', { v: .45 }); add(Q.dc6[0], 'tach', { v: .4 });
  Q.sign6c.forEach((t, i) => add(t, 'dull', { v: .35 + .12 * i })); add(Q.chipLand[0], 'slip', { v: .5 }); add(Q.desk6[0], 'paper', { v: .4 });
  add(Q.chipCost[0], 'slip', { v: .55 }); add(Q.sack6[0], 'tach', { v: .35 }); add(Q.hg6[0], 'rice', { v: .35 });
  // B6 -> B7: the one mõ, then the paper is turned
  add(Q.flipA[0], 'flip', { d: .75, v: .8 }); add(Q.mo1, 'mo', { v: 1 });
  // B7
  add(Q.npPlaque[0], 'slip', { v: .8 }); add(Q.npPlaque[1] + .1, 'seal', { v: .9 });
  add(Q.clA[0], 'tach', { v: .5 }); add(Q.clB[0], 'tach', { v: .5 }); add(Q.cable7[0], 'pen', { d: .3, v: .3 }); add(Q.cut7[0], 'tach', { v: .6 }); add(Q.cut7[0] + .1, 'tach', { v: .5 });
  add(Q.water7[0], 'water', { d: 1.0, v: .25 }); add(Q.red7[0], 'dull', { v: .7 });
  // B8
  add(Q.out7[0], 'wash', { d: .3, v: .4 });
  add(Q.capPlaque[0], 'slip', { v: .7 }); add(Q.can8[0], 'paper', { v: .35 }); add(Q.lblLetters8[0], 'tach', { v: .4 }); add(Q.onlyCut[0], 'slip', { v: .45 });
  add(Q.wA8[0] + .22, 'dull', { v: .7 }); add(Q.wA8[1], 'tach', { v: .4 }); add(Q.lblA[0], 'slip', { v: .4 });
  add(Q.wC8[0] + .24, 'dull', { v: .7 }); add(Q.wC8[1], 'tach', { v: .4 }); add(Q.lblC[0], 'slip', { v: .4 }); add(Q.cNote[0], 'clink', { v: .35 });
  // B9
  add(Q.out8[0], 'wash', { d: .3, v: .4 });
  add(Q.capAPlaque[0], 'slip', { v: .7 }); add(Q.box9[0], 'tach', { v: .4 }); add(Q.pen9[0], 'pen', { d: .5, v: .4 });
  for (let i = 0; i < 4; i++) add(Q.wr9[0] + i * .12, 'tach', { v: .22 }); add(Q.neq9[0], 'dull', { v: .7 }); add(Q.chipB9[0], 'slip', { v: .5 });
  Q.rao9 && add(Q.rao9[0], 'dull', { v: .55 }); add(Q.rao9[1], 'dull', { v: .55 }); add(Q.sign9[0], 'dull', { v: .65 });
  // B10
  add(Q.out9[0], 'wash', { d: .3, v: .4 });
  add(Q.twoPlaque[0], 'slip', { v: .7 }); add(Q.twoX[0], 'tach', { v: .45 }); add(Q.cellC[0], 'tach', { v: .4 }); add(Q.cellA[0], 'tach', { v: .4 }); add(Q.cellP[0], 'tach', { v: .4 });
  add(Q.strike10[0] + .25, 'dull', { v: .7 }); add(Q.water10[0], 'water', { d: 1.0, v: .22 }); add(Q.pLabel[0], 'slip', { v: .4 }); add(Q.pChoice[0], 'slip', { v: .45 });
  Q.recede10.forEach(t => add(t, 'drip', { v: .3 })); add(Q.normal10[0], 'slip', { v: .45 }); add(Q.lit10[0], 'tach', { v: .4 });
  add(Q.dashC[0], 'tach', { v: .45 }); Q.speed10 && add(Q.speed10[0], 'tach', { v: .35 });
  // B11
  add(Q.out10[0], 'wash', { d: .24, v: .35 });
  add(Q.peropPlaque[0], 'slip', { v: .7 }); add(Q.icon11[0], 'tach', { v: .4 }); add(Q.icon11b[0], 'tach', { v: .4 }); add(Q.limit11[0], 'tach', { v: .45 }); add(Q.limChip[0], 'slip', { v: .4 });
  Q.bar11.slice(0, 2).forEach(t => add(t, 'dull', { v: .5 })); add(Q.books11[0], 'paper', { v: .35 }); add(Q.dc11[0], 'tach', { v: .4 }); add(Q.dc11[0] + .12, 'tach', { v: .4 });
  add(Q.match11[0], 'lock', { v: .5 }); add(Q.ring11[0], 'dull', { v: .7 }); add(Q.reconChip[0], 'slip', { v: .45 });
  // B12
  add(Q.out11[0], 'wash', { d: .24, v: .35 });
  add(Q.diffPlaque[0], 'slip', { v: .7 }); add(Q.note12[0], 'slip', { v: .45 }); add(Q.mach12[0], 'tach', { v: .4 }); add(Q.mach12[0], 'water', { d: .8, v: .22 });
  add(Q.eye12[0], 'paper', { v: .3 }); add(Q.eyeX12[0], 'tach', { v: .45 }); add(Q.req12[0], 'pen', { d: .3, v: .3 }); add(Q.rep12[0], 'pen', { d: .5, v: .2 }); add(Q.dots12[0], 'tach', { v: .35 });
  for (let i = 0; i < 4; i++) add(Q.dial12[0] + .1 + i * .4, 'pulse', { v: .22 }); add(Q.red12[0], 'dull', { v: .7 });
  // B13: the sheet is turned back, the cartouche, the water goes down, Cam runs, the seal
  add(Q.flipB[0], 'flip', { d: .75, v: .8 });
  add(Q.closing1[0], 'slip', { v: .6 }); add(Q.closing2[0], 'slip', { v: .5 }); add(Q.closing3[0], 'slip', { v: .5 }); Q.water13.forEach(t => add(t, 'water', { d: .8, v: .3 }));
  add(Q.camK[0], 'steps', { d: 1.2, v: .24 }); add(Q.seal13[0], 'seal', { v: 1.1 });
  // B14: slide to the teaser, the crowd, the page
  add(Q.slide1314[0], 'scroll', { d: .26, v: .5 }); add(Q.nextPlaque[0], 'slip', { v: .7 }); add(Q.tease[0], 'paper', { v: .5 }); add(Q.camT[0], 'paper', { v: .3 });
  Q.qT.forEach(t => add(t, 'steps', { d: .22, v: .15 })); add(78.4, 'crowd', { d: 1.3, v: .3 });
  Q.page14.forEach(t => add(t, 'pen', { d: .3, v: .3 })); add(Q.lookR, 'paper', { v: .3 }); add(Q.lookL, 'paper', { v: .3 });
  // outro: the blank sheet, the seal and the two lines
  add(Q.rinse[0], 'wash', { d: .6, v: .7 }); add(Q.sealEnd[0], 'seal', { v: 1.25 }); add(Q.disclaim[0], 'slip', { v: .6 });
  return E;
}
