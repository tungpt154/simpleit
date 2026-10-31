// ds22 "Phiếu mới, phường cũ" — timeline (single source of truth for picture, subtitles, SRT and sound events).
//
// HOW THE TIMES WERE FIXED (same method as ds05-ds20):
//  1. Beat starts/durations: assets/audio/vo.vi/vo.json (symlinked as ./vo.json), TTS of script v2.2 (VieNeu-TTS v3 Turbo, Thanh Bình).
//     The VO is placed at 0.00 s and never cut or stretched. Beat 15 is the fixed series outro ("Follow kênh và ấn thích để không bỏ lỡ video mới!"),
//     kind "outro", 78.50-80.82 s. The picture ends at 2000 frames = 83.333 s (tail 2.51 s after the outro).
//  2. Inside a beat the storyboard only had syllable-proportional estimates. They were replaced by measurements on the real audio:
//     `ffmpeg silencedetect=noise=-38dB:d=0.1` on each beat_XX.wav gives every real pause, and tools/align.py (faster-whisper word timestamps; the words it
//     hears are NOT used - it mishears Vietnamese - only the times; the FIRST word of a beat is unreliable, later ones agree with the pauses) places the words
//     between the pauses. Values below are absolute seconds on the final timeline: measurements of this one TTS take; regenerate the VO -> redo them.
//  3. Nothing here was checked by ear; a human listen is still required (QA). Words to listen to: "API contract" (read "ây-pi-ai contract"), "backward compatibility",
//     "breaking change", "deprecation", "Protocol Buffers", "service", "cỡ", "Follow".

export const FPS = 24;
export const DUR = 2000 / 24;       // 83.333 s = 2000 frames; VO ends 80.82, the tail after the outro is 2.51 s
export const VO_END = 80.82;
export const q8 = t => Math.floor(t * 8 + 1e-6) / 8;
export const q12 = t => Math.floor(t * 12 + 1e-6) / 12;

const VO = await (await fetch('vo.json')).json();
export const BEAT = {};            // BEAT[n] = {t0, t1, text}
for (const b of VO.beats) BEAT[b.beat] = { t0: b.start, t1: +(b.start + b.duration).toFixed(3), text: b.text };

// Subtitles: text copied from vo.json (chunks cut at punctuation or in a real pause), boundaries sit in the measured pauses. [t0, t1]
const sub = (id, beat, a, b, text) => ({ id, beat, t0: a, t1: b, text });
export const SUBS = [
  sub('sub_b1', 1, 0.00, 2.56, 'Phiếu đặt hàng gửi đúng chỗ… mà vẫn bị trả về.'),
  sub('sub_b2a', 2, 2.86, 4.80, 'Làng Đình Sinh, năm ấy có bảy nghìn người.'),
  sub('sub_b2b', 2, 5.13, 7.76, 'Đặt phường rèn phải điền phiếu: số hiệu, món, cỡ.'),
  sub('sub_b3a', 3, 8.04, 10.22, 'Phường rèn thấy ô "cỡ" mơ hồ, bèn bỏ đi,'),
  sub('sub_b3b', 3, 10.57, 11.58, 'thay bằng "dài" và "rộng".'),
  sub('sub_b4a', 4, 11.86, 14.00, 'Lúc vài khách quen: chạy sang dặn là xong.'),
  sub('sub_b4b', 4, 14.16, 16.76, 'Giờ các phường khác, cả năm xóm vẫn giữ phiếu cũ.'),
  sub('sub_b5a', 5, 17.04, 19.80, 'Phiếu cũ đến: bị trả lại, hoặc đoán bừa mà rèn.'),
  sub('sub_b5b', 5, 20.24, 21.54, 'Bà Hai đặt con dao cỡ vừa,'),
  sub('sub_b5c', 5, 21.61, 23.06, 'nhận về con dao dài như kiếm.'),
  sub('sub_b6a', 6, 23.34, 26.34, 'Cụ Bá ra lệ: chỉ thêm ô mới; bỏ trống thì làm như cũ.'),
  sub('sub_b6b', 6, 26.53, 28.00, 'Không xoá, không đổi nghĩa ô cũ.'),
  sub('sub_b6c', 6, 28.54, 30.70, 'Đổi lớn thì in mẫu hai, nhận cả hai mẫu ít lâu,'),
  sub('sub_b6d', 6, 31.00, 32.40, 'đóng dấu "sắp bỏ" lên mẫu cũ,'),
  sub('sub_b6e', 6, 32.58, 33.60, 'treo bảng báo ngày thôi nhận.'),
  sub('sub_b6f', 6, 34.13, 35.46, 'Cái giá: phải đọc cả hai mẫu.'),
  sub('sub_b7a', 7, 35.88, 38.30, 'Trong hệ thống, mẫu phiếu ấy là API contract —'),
  sub('sub_b7b', 7, 38.30, 40.56, 'giao ước giữa service và những bên gọi nó.'),
  sub('sub_b8a', 8, 40.82, 43.60, 'Giữ được giao ước gọi là backward compatibility:'),
  sub('sub_b8b', 8, 43.95, 46.30, 'bên gọi cũ vẫn chạy khi bên kia lên bản mới.'),
  sub('sub_b9a', 9, 46.56, 47.80, 'Thêm trường mới thường an toàn —'),
  sub('sub_b9b', 9, 48.16, 49.06, 'miễn là không bắt buộc,'),
  sub('sub_b9c', 9, 49.60, 51.24, 'và thiếu nó thì mọi việc như cũ.'),
  sub('sub_b10a', 10, 51.50, 52.56, 'Xoá trường, đổi tên,'),
  sub('sub_b10b', 10, 52.97, 54.80, 'hay đổi nghĩa một trường là breaking change —'),
  sub('sub_b10c', 10, 55.09, 56.26, 'làm hỏng bên gọi cũ.'),
  sub('sub_b11a', 11, 56.52, 58.12, 'Buộc phải phá vỡ thì ra phiên bản mới,'),
  sub('sub_b11b', 11, 58.39, 60.40, 'giữ bản cũ chạy song song, đánh dấu sắp bỏ —'),
  sub('sub_b11c', 11, 60.77, 63.20, 'deprecation — và báo trước ngày tắt hẳn.'),
  sub('sub_b12a', 12, 63.46, 64.33, 'Khác với làng ở chỗ:'),
  sub('sub_b12b', 12, 64.57, 65.96, 'người đọc phiếu lạ còn biết hỏi lại.'),
  sub('sub_b12c', 12, 66.42, 68.64, 'Phần mềm thì không — như Protocol Buffers,'),
  sub('sub_b12d', 12, 68.75, 70.62, 'bản cũ gặp trường lạ thì lặng lẽ bỏ qua.'),
  // beat 13 is shown as the vermilion cartouche (closing_line) instead of a subtitle slip: 71.30-74.30
  sub('sub_b14a', 14, 74.46, 75.80, 'Nhưng rồi… lò than chậm,'),
  sub('sub_b14b', 14, 75.98, 77.95, 'phường rèn ngồi chờ, kéo theo cả làng.'),
  sub('sub_outro', 15, 78.50, 80.92, 'Follow kênh và ấn thích để không bỏ lỡ video mới!'),
];

// On-screen text variables (VI). Copied from the script column "On-screen" (only the pieces the script gives).
export const TXT = {
  hook_text: 'Gửi đúng chỗ — vẫn bị trả về',
  village_head: 'Làng Đình Sinh · 7.000 người',
  form_fields: 'Số hiệu · Món · Cỡ',
  edit_a: 'Bỏ ô "Cỡ"',
  edit_b: 'thêm "Dài", "Rộng"',
  few_head: 'Vài khách: dặn là xong',
  all_head: 'Cả làng: không dặn xuể',
  back_head: 'Trả lại — hoặc làm sai',
  stamp_return: 'TRẢ LẠI',
  rule_a: 'Chỉ thêm',
  rule_b: 'không xoá · không đổi nghĩa',
  two_a: 'Mẫu 1 + Mẫu 2',
  two_b: 'dấu "sắp bỏ" · báo ngày thôi nhận',
  cost: 'cái giá: đọc cả hai mẫu',
  form1: 'Mẫu 1',
  form2: 'Mẫu 2',
  stamp_old: 'SẮP BỎ',
  board_a: 'Thôi nhận mẫu 1',
  board_b: 'từ rằm tháng Chạp',
  contract_head: 'API CONTRACT',
  contract_sub: 'giao ước API',
  lbl_service: 'Service',
  lbl_client: 'Client',
  bc_head: 'backward compatibility',
  bc_old: 'client cũ',
  bc_new: 'service mới',
  add_head: 'Thêm trường',
  add_sub: 'thường an toàn',
  opt_chip: 'không bắt buộc',
  def_chip_a: 'mặc định',
  def_chip_b: 'như cũ',
  x_delete: 'xoá',
  x_rename: 'đổi tên',
  x_meaning: 'đổi nghĩa',
  breaking: 'breaking change',
  ver_head: 'v1 + v2',
  ver_sub: 'song song',
  lbl_v1: 'v1',
  lbl_v2: 'v2',
  tag_old: 'sắp bỏ',
  dep_a: 'deprecation',
  dep_b: '= sắp bỏ, vẫn chạy',
  sun_a: 'sunset',
  sun_b: '= ngày tắt hẳn',
  http_a: 'HTTP:',
  http_b: 'Deprecation, Sunset',
  differs_head: 'KHÁC VỚI LÀNG',
  differs_a: 'máy không hỏi lại',
  differs_b: 'trường lạ có thể bị bỏ qua lặng lẽ',
  closing_line: 'Đổi luật thì dễ. Bắt cả làng đổi theo cùng một lúc thì không.',
  next_ep: 'Tập sau: Một lò than tắt, cả làng đứng chờ',
  outro_line: 'Follow kênh và ấn thích để không bỏ lỡ video mới!',
  disclaimer_fiction: 'Làng Đình Sinh là làng hư cấu.',
  disclaimer_tts: 'Giọng đọc được tạo bằng TTS.',
};
// the closing cartouche is one variable printed in three lines (cut after "dễ." and after "cùng")
TXT.closing_1 = 'Đổi luật thì dễ.'; TXT.closing_2 = 'Bắt cả làng đổi theo cùng'; TXT.closing_3 = 'một lúc thì không.';

// Cue times (absolute seconds on the final timeline). Comment: what it is pinned to (word times from align.py / pauses from silencedetect).
export const Q = {
  // sheet changes, all inside the 0.30 s gaps between beats (H -> S -> V -> N -> C -> G are slides)
  slide12: [2.58, 2.84], slide23: [7.76, 8.02], slide34: [11.58, 11.84], slide45: [16.76, 17.02], slide56: [23.06, 23.32],
  flipA: [35.52, 36.02], flipAmid: 35.70, mo1: 35.70,            // collapse 35.52-35.70 (B6 ends 35.58, B7 starts 35.88), the one mõ at 35.70, open 35.72-36.02
  flipB: [70.74, 71.24], flipBmid: 70.92,                         // collapse 70.74-70.92, open 70.94-71.24
  slideKT: [74.18, 74.44], rinse: [77.95, 78.45],
  // B1 (0-2.56): "Phiếu đặt hàng gửi đúng chỗ…" 0-1.11 ; pause ; "mà vẫn bị trả về." 1.58-2.38
  printY: [0.0, 0.35], printR: [0.2, 0.55], printG: [0.35, 0.7],
  hookPlaque: [0.15, 0.45], hookOff: 2.56, slipIn: [0.30, 0.60], slipArrive: 1.20, hookStamp: [1.62, 1.80], slipBack: [1.85, 2.55],
  // B2 (2.86-7.74): "Làng Đình Sinh," 2.86-3.47 ; "năm ấy có bảy nghìn người," 3.79-4.80 ; "Đặt phường rèn phải điền phiếu:" 5.13-6.25 ; "số hiệu," 6.36-6.80 ; "món," 6.92-7.26 ; "cỡ." 7.31-7.55
  villagePlaque: [2.90, 3.20], villageOff: 7.76, popIn: [4.05, 4.35], forge2: [3.0, 3.35], hai2: [3.40, 3.70], board2: [5.13, 5.43], rows2: [6.36, 6.92, 7.31], hands2: [5.5, 5.8],
  // B3 (8.04-11.56): "Phường rèn thấy ô cỡ mơ hồ," 8.04-9.38 ; "bèn bỏ đi," 9.66-10.20 ; "thay bằng dài và rộng." 10.57-11.40
  editPlaque: [8.14, 8.44], editOff: 11.58, card3: [8.06, 8.36], thiet3: [8.12, 8.42], qm3: [8.82, 9.10], strike3: [9.84, 10.10], ghost3: 10.30, newrows3: [10.98, 11.28],
  // B4 (11.86-16.74): "Lúc vài khách quen:" 11.86-12.57 ; "chạy sang dặn là xong." 12.96-13.80 ; "Giờ các phường khác," 14.16-14.96 ; "cả năm xóm vẫn giữ phiếu cũ." 15.16-16.74
  fewPlaque: [11.96, 12.26], swap4: 14.16, allPlaque: [14.20, 14.50], plaqueOff4: 16.76,
  thiet4: [11.90, 12.20], cust4: [12.30, 12.50, 12.70], walk4: [12.96, 13.12, 13.28, 13.44, 13.60], ticks4: [13.55, 13.75, 13.95], fade4: [14.00, 14.16],
  crowd4: [14.22, 14.40, 14.58, 14.76, 14.94, 15.12, 15.30], roofs4: [15.30, 15.42, 15.54, 15.66, 15.78],
  // B5 (17.04-23.04): "Phiếu cũ đến:" 17.04-17.70 ; "bị trả lại," 18.05-18.57 ; "hoặc đoán bừa mà rèn." 18.88-19.79 ; "Bà Hai đặt con dao cỡ vừa," 20.24-21.50 ; "nhận về con dao dài như kiếm." 21.61-22.88
  backPlaque: [17.08, 17.38], backOff: 23.06, forge5: [17.00, 17.30], hai5: [17.06, 17.36], thiet5: [17.20, 17.50], formFly5: [17.30, 17.90], stamp5: [18.10, 18.28], formBack5: [18.30, 18.85],
  guess5: [19.04, 19.30], qm5: [19.10, 19.40], strike5: [19.66, 19.80, 19.94], bub5: [20.26, 20.56], knifeIn5: [21.62, 21.92], grow5: [22.30, 22.85], qmHai5: [22.85, 23.00],
  // B6 (23.34-35.58): "Cụ Bá ra lệ:" 23.34-23.97 ; "chỉ thêm ô mới; bỏ trống thì làm như cũ." 24.42-26.31 ; "Không xoá, không đổi nghĩa ô cũ." 26.53-27.94 ; "Đổi lớn thì in mẫu hai," 28.54-29.52 ;
  //   "nhận cả hai mẫu ít lâu," 29.71-30.67 ; "đóng dấu sắp bỏ lên mẫu cũ," 31.00-32.34 ; "treo bảng báo ngày thôi nhận." 32.58-33.53 ; "Cái giá:" 34.13-34.52 ; "phải đọc cả hai mẫu." 34.70-35.41
  rulePlaque: [23.38, 23.68], ruleOff: 28.40, twoPlaque: [28.52, 28.82], twoOff: 34.10, costPlaque: [34.12, 34.42], costOff: 35.52,
  ba6: [23.36, 23.66], form1_6: [23.50, 23.80], newRow6: [24.50, 24.80], ok6: [25.55, 25.85], locks6: [26.62, 27.00, 27.40], form2_6: [28.60, 28.90], ticks6: [29.80, 30.15], hg6: [30.30, 30.60],
  stampOld6: [31.30, 31.48], board6: [32.60, 32.90], thiet6: [34.15, 34.45],
  // B7 (35.88-40.52): "Trong hệ thống," 35.88-36.50 ; "mẫu phiếu ấy là API contract" 36.82-38.4 ; "giao ước giữa service" 38.4-39.44 ; "và những bên gọi nó." 39.58-40.4
  ghostOff: [35.90, 37.00], plaque7: [35.95, 36.25], svc7: [36.05, 36.35], svcLbl7: [36.30, 36.56], slip7: [36.86, 37.16], lines7: [37.10, 37.40], cliLbl7: [37.10, 37.40], cli7: [37.15, 37.40, 37.62],
  red7: [37.52, 37.82], arr7: [38.50, 38.80], call7: [39.62, 39.80, 39.98], out8: 40.78,
  // B8 (40.82-46.26): "Giữ được giao ước gọi là" 40.82-41.9 ; "backward compatibility" 42.04-43.57 ; "bên gọi cũ vẫn chạy" 43.95-45.0 ; "khi bên kia lên bản mới." 45.05-46.1
  plaque8: [40.86, 41.16], cli8: [40.92, 41.22], form8: [41.30, 41.58], svc8: [41.45, 41.75], arr8: [41.95, 42.25], chip8: [42.80, 43.10], lamp8: [44.62, 44.90], up8: [45.25, 45.52], out9: 46.52,
  // B9 (46.56-51.2): "Thêm trường mới thường an toàn" 46.56-47.77 ; "miễn là không bắt buộc," 48.16-49.04 ; "và thiếu nó thì mọi việc như cũ." 49.60-51.1
  plaque9: [46.60, 46.90], card9: [46.70, 47.00], newrow9: [47.10, 47.40], tick9: [47.60, 47.85], chipA9: [48.28, 48.58], chipB9: [49.62, 49.92], cli9: [47.90, 48.20], arr9: [48.30, 48.60], svc9: [48.50, 48.80], lamp9: [50.70, 50.95], out10: 51.46,
  // B10 (51.5-56.22): "Xoá trường," 51.5-52.54 ; "đổi tên," ~52.12-52.5 ; "hay đổi nghĩa một trường là" 53.06-54.0 ; "breaking change" 54.08-54.7 ; "làm hỏng bên gọi cũ." 55.22-56.1
  plaque10: [51.54, 51.84], card10: [51.60, 51.90], x1: [51.62, 51.92], x2: [52.15, 52.45], x3: [53.08, 53.38], cli10: [55.20, 55.45], svc10: [55.25, 55.50], cut10: [55.40, 55.70], out11: 56.48,
  // B11 (56.52-63.16): "Buộc phải phá vỡ thì ra phiên bản mới," 56.52-58.10 ; "giữ bản cũ chạy song song, đánh dấu sắp bỏ" 58.39-60.38 ; "deprecation" 60.77-61.60 ; "và báo trước ngày tắt hẳn." 61.98-63.1
  plaque11: [56.56, 56.86], v1_11: [56.62, 56.92], v2_11: [57.54, 57.84], lampV1: [57.0, 57.25], lampV2: [58.0, 58.25], par11: [58.50, 58.80], tagOld11: [59.86, 60.16],
  chipDep: [60.86, 61.16], chipHttp: [61.20, 61.50], cal11: [62.05, 62.35], chipSun: [62.30, 62.60], ring11: [62.55, 62.85], out12: 63.40,
  // B12 (63.46-70.82): "Khác với làng ở chỗ:" 63.46-64.31 ; "người đọc phiếu lạ còn biết hỏi lại." 64.57-65.94 ; "Phần mềm thì không —" 66.42-67.19 ; "như Protocol Buffers," 67.42-68.62 ; "bản cũ gặp trường lạ thì lặng lẽ bỏ qua." 68.75-70.62
  plaque12: [63.50, 63.80], split12: [63.55, 63.85], worker12: [63.65, 63.95], formL12: [63.95, 64.25], qm12: [65.56, 65.86], mach12: [66.44, 66.74], formR12: [66.55, 66.85], chipA12: [66.72, 67.02],
  ring12: [67.60, 67.90], fade12: [68.80, 69.10], chipB12: [67.45, 67.75], out13: 70.54,
  // B13 (71.12-74.16): "Đổi luật thì dễ." 71.12-71.90 ; "Bắt cả làng đổi theo cùng một lúc thì không." 72.37-74.02
  closing1: [71.30, 71.58], closing2: [72.40, 72.68], closing3: [73.05, 73.33], closingOff: 74.30, seal13: [73.60, 73.80], hang13: [71.0, 71.3], walk13: [71.45, 71.75, 72.05, 72.35, 72.65, 72.95, 73.25, 73.55],
  // B14 (74.46-77.9): "Nhưng rồi…" 74.46-74.84 ; "lò than chậm," 75.24-75.76 ; "phường rèn ngồi chờ," 75.98-76.9 ; "kéo theo cả làng." 76.96-77.71
  nextPlaque: [74.58, 74.88], nextOff: 77.95, kiln14: [75.24, 75.54], hg14: [75.55, 75.80], forge14: [75.98, 76.28], thiet14: [76.14, 76.44], chain14: [76.96, 77.16, 77.36], cart14: [77.00, 77.28], stall14: [77.15, 77.43], hai14: [77.30, 77.58],
  // wash to paper in the silence 77.90-78.50 ; then the outro beat 78.50-80.82 with the seal and both disclaimers
  sealEnd: [78.50, 78.70], disclaim: [78.50, 78.85], subOutroOff: 80.92,
};

// ---- sound events (foley + cues), exported through window.EV for mix.py ----
export function events() {
  const E = [], add = (t, type, o = {}) => { if (t != null && isFinite(t)) E.push({ t: +t.toFixed(3), type, ...o }); };
  // B1: silence for 0.1 s, then a zither note (mix.py); paper as the colours land; the slip slides to the gate; the red stamp; the slip flies back
  add(0.05, 'baren', { d: .45, v: .7 }); add(0.35, 'block', { v: .4 });
  add(Q.hookPlaque[0], 'slip', { v: .8 }); add(Q.slipIn[0], 'paper', { v: .35 }); add(Q.slipArrive, 'tach', { v: .4 });
  add(Q.hookStamp[0], 'seal', { v: 1 }); add(Q.slipBack[0], 'scroll', { d: .5, v: .3 });
  // B2: the forge is lit, the village cartouche, the form board with its three boxes
  add(Q.slide12[0], 'scroll', { d: .26, v: .45 });
  add(2.9, 'fire', { d: 4.6, v: .4 }); add(Q.villagePlaque[0], 'slip', { v: .7 }); add(Q.villagePlaque[1] + .1, 'seal', { v: .6 });
  add(Q.forge2[0], 'block', { v: .5 }); add(Q.hai2[0], 'paper', { v: .3 }); add(Q.board2[0], 'block', { v: .45 });
  Q.rows2.forEach(t => add(t, 'pen', { d: .3, v: .35 }));
  // B3: the "cỡ" box is doubtful, struck out, two boxes are added
  add(Q.slide23[0], 'scroll', { d: .26, v: .45 });
  add(Q.editPlaque[0], 'slip', { v: .7 }); add(Q.card3[0], 'paper', { v: .4 }); add(Q.thiet3[0], 'paper', { v: .3 }); add(Q.qm3[0], 'tach', { v: .35 });
  add(Q.strike3[0], 'pen', { d: .3, v: .5 }); Q.newrows3.forEach(t => add(t, 'pen', { d: .3, v: .4 }));
  // B4: a few customers are told in person, then the whole village
  add(Q.slide34[0], 'scroll', { d: .26, v: .45 });
  add(Q.fewPlaque[0], 'slip', { v: .7 }); add(Q.thiet4[0], 'paper', { v: .3 }); Q.cust4.forEach(t => add(t, 'block', { v: .3 }));
  Q.walk4.forEach(t => add(t, 'steps', { d: .2, v: .12 })); Q.ticks4.forEach(t => add(t, 'tach', { v: .4 }));
  add(Q.swap4, 'wash', { d: .3, v: .3 }); add(Q.allPlaque[0], 'slip', { v: .7 });
  Q.crowd4.forEach(t => add(t, 'paper', { v: .3 })); Q.roofs4.forEach(t => add(t, 'block', { v: .35 }));
  // B5: the old form is stamped and sent back, a guess is hammered, the knife is far too long
  add(Q.slide45[0], 'scroll', { d: .26, v: .45 });
  add(Q.backPlaque[0], 'slip', { v: .7 }); add(Q.forge5[0], 'block', { v: .4 }); add(Q.hai5[0], 'paper', { v: .3 }); add(Q.formFly5[0], 'paper', { v: .35 });
  add(Q.stamp5[0], 'seal', { v: .9 }); add(Q.formBack5[0], 'scroll', { d: .5, v: .3 }); add(Q.qm5[0], 'tach', { v: .35 });
  Q.strike5.forEach(t => add(t, 'anvil', { v: .45 })); add(Q.bub5[0], 'tach', { v: .35 }); add(Q.knifeIn5[0], 'paper', { v: .4 }); add(Q.grow5[0], 'creak', { v: .4 }); add(Q.qmHai5[0], 'tach', { v: .3 });
  // B6: Cụ Bá's rule: only add, never delete or change; two forms side by side; the old one is stamped; the notice is hung
  add(Q.slide56[0], 'scroll', { d: .26, v: .45 });
  add(Q.rulePlaque[0], 'slip', { v: .7 }); add(Q.ba6[0], 'paper', { v: .3 }); add(Q.form1_6[0], 'block', { v: .45 }); add(Q.newRow6[0], 'pen', { d: .3, v: .4 }); add(Q.ok6[0], 'tach', { v: .4 });
  Q.locks6.forEach(t => add(t, 'lock', { v: .5 })); add(Q.twoPlaque[0], 'slip', { v: .7 }); add(Q.form2_6[0], 'block', { v: .45 });
  Q.ticks6.forEach(t => add(t, 'tach', { v: .4 })); add(Q.hg6[0], 'tach', { v: .35 }); add(Q.stampOld6[0], 'seal', { v: .9 });
  add(Q.board6[0], 'block', { v: .45 }); add(Q.costPlaque[0], 'slip', { v: .5 }); add(Q.thiet6[0], 'paper', { v: .3 });
  // B6 -> B7: the one mõ, then the paper is turned
  add(Q.flipA[0], 'flip', { d: .75, v: .8 }); add(Q.mo1, 'mo', { v: 1 });
  // B7
  add(Q.plaque7[0], 'slip', { v: .8 }); add(Q.plaque7[1] + .1, 'seal', { v: .9 }); add(Q.svc7[0], 'pen', { d: .5, v: .3 }); add(Q.slip7[0], 'paper', { v: .4 }); add(Q.lines7[0], 'pen', { d: .4, v: .3 });
  Q.cli7.forEach(t => add(t, 'tach', { v: .4 })); add(Q.red7[0], 'dull', { v: .7 }); add(Q.arr7[0], 'pen', { d: .3, v: .3 }); Q.call7.forEach(t => add(t, 'tach', { v: .3 }));
  // B8
  add(Q.out8, 'wash', { d: .3, v: .35 });
  add(Q.plaque8[0], 'slip', { v: .6 }); add(Q.cli8[0], 'pen', { d: .4, v: .3 }); add(Q.form8[0], 'paper', { v: .35 }); add(Q.svc8[0], 'pen', { d: .4, v: .3 }); add(Q.arr8[0], 'pen', { d: .3, v: .35 });
  add(Q.chip8[0], 'slip', { v: .45 }); add(Q.lamp8[0], 'dull', { v: .5 }); add(Q.up8[0], 'tach', { v: .45 });
  // B9
  add(Q.out9, 'wash', { d: .3, v: .35 });
  add(Q.plaque9[0], 'slip', { v: .6 }); add(Q.card9[0], 'paper', { v: .4 }); add(Q.newrow9[0], 'pen', { d: .3, v: .4 }); add(Q.tick9[0], 'tach', { v: .45 });
  add(Q.chipA9[0], 'slip', { v: .45 }); add(Q.chipB9[0], 'slip', { v: .45 }); add(Q.cli9[0], 'pen', { d: .3, v: .3 }); add(Q.arr9[0], 'pen', { d: .3, v: .3 }); add(Q.svc9[0], 'pen', { d: .3, v: .3 }); add(Q.lamp9[0], 'dull', { v: .45 });
  // B10
  add(Q.out10, 'wash', { d: .3, v: .35 });
  add(Q.plaque10[0], 'slip', { v: .6 }); add(Q.card10[0], 'paper', { v: .4 });
  [Q.x1, Q.x2, Q.x3].forEach(w => { add(w[0], 'pen', { d: .3, v: .5 }); add(w[0] + .12, 'slip', { v: .4 }); });
  add(Q.cli10[0], 'pen', { d: .3, v: .3 }); add(Q.svc10[0], 'pen', { d: .3, v: .3 }); add(Q.cut10[0], 'snap', { v: .6 });
  // B11
  add(Q.out11, 'wash', { d: .3, v: .35 });
  add(Q.plaque11[0], 'slip', { v: .6 }); add(Q.v1_11[0], 'pen', { d: .4, v: .3 }); add(Q.lampV1[0], 'dull', { v: .4 }); add(Q.v2_11[0], 'pen', { d: .4, v: .3 }); add(Q.lampV2[0], 'dull', { v: .4 });
  add(Q.par11[0], 'tach', { v: .4 }); add(Q.tagOld11[0], 'slip', { v: .5 }); add(Q.chipDep[0], 'slip', { v: .45 }); add(Q.chipHttp[0], 'slip', { v: .35 });
  add(Q.cal11[0], 'paper', { v: .4 }); add(Q.chipSun[0], 'slip', { v: .45 }); add(Q.ring11[0], 'dull', { v: .6 });
  // B12
  add(Q.out12, 'wash', { d: .25, v: .3 });
  add(Q.plaque12[0], 'slip', { v: .7 }); add(Q.split12[0], 'pen', { d: .3, v: .3 }); add(Q.worker12[0], 'paper', { v: .3 }); add(Q.formL12[0], 'paper', { v: .35 }); add(Q.qm12[0], 'tach', { v: .4 });
  add(Q.mach12[0], 'block', { v: .4 }); add(Q.formR12[0], 'paper', { v: .35 }); add(Q.chipA12[0], 'slip', { v: .45 }); add(Q.ring12[0], 'dull', { v: .5 }); add(Q.fade12[0], 'wash', { d: .4, v: .25 }); add(Q.chipB12[0], 'slip', { v: .45 });
  add(Q.out13, 'wash', { d: .2, v: .25 });
  // B13: the sheet is turned back, the cartouche, the seal
  add(Q.flipB[0], 'flip', { d: .75, v: .8 });
  add(Q.closing1[0], 'slip', { v: .6 }); add(Q.closing2[0], 'slip', { v: .5 }); add(Q.closing3[0], 'slip', { v: .5 });
  Q.walk13.filter((_, i) => i % 2 === 0).forEach(t => add(t, 'steps', { d: .3, v: .1 }));
  add(Q.seal13[0], 'seal', { v: 1.1 });
  // B14: slide to the teaser, the kiln, the forge waits, everything stops
  add(Q.slideKT[0], 'scroll', { d: .26, v: .5 }); add(Q.nextPlaque[0], 'slip', { v: .7 }); add(Q.kiln14[0], 'block', { v: .45 }); add(Q.hg14[0], 'tach', { v: .35 });
  add(Q.forge14[0], 'block', { v: .4 }); add(Q.thiet14[0], 'paper', { v: .3 }); Q.chain14.forEach(t => add(t, 'pen', { d: .25, v: .3 }));
  add(Q.cart14[0], 'block', { v: .4 }); add(Q.stall14[0], 'block', { v: .4 }); add(Q.hai14[0], 'paper', { v: .3 });
  // outro: the blank sheet, the seal and the two lines
  add(Q.rinse[0], 'wash', { d: .6, v: .6 }); add(Q.sealEnd[0], 'seal', { v: 1.25 }); add(Q.disclaim[0], 'slip', { v: .6 });
  return E;
}
