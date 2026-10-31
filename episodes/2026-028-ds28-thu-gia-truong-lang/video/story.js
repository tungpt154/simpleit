// ds28 "Thư giả của trưởng làng" — timeline (single source of truth for picture, subtitles, SRT and sound events).
//
// HOW THE TIMES WERE FIXED (same method as ds05-ds25):
//  1. Beat starts/durations: assets/audio/vo.vi/vo.json (symlinked as ./vo.json), TTS of script v2.1 (VieNeu-TTS v3 Turbo, Thanh Bình).
//     The VO is placed at 0.00 s and never cut or stretched. Beat 15 is the fixed series outro ("Follow kênh và ấn thích để không bỏ lỡ video mới!"),
//     kind "outro", 79.22-81.54 s. The picture ends at 2016 frames = 84.000 s (tail 2.46 s after the outro).
//  2. Inside a beat the phrases are placed by `ffmpeg silencedetect=noise=-38dB:d=0.1` on each beat_XX.wav (real pauses); inside a phrase the words are
//     placed in proportion to their syllables. Values below are absolute seconds on the final timeline for this one TTS take; regenerate the VO -> redo them.
//  3. Nothing here was checked by ear; a human listen is still required (QA). "digital signature", "integrity", "authenticity", "hash" are English words in a Vietnamese voice
//     (all `ok` in series/dinh-sinh/pronunciation.tsv); "private key" / "public key" / "hash(thư)" are shown, not spoken.

export const FPS = 24;
export const DUR = 2016 / 24;       // 84.000 s = 2016 frames; VO ends 81.54, the tail after the outro is 2.46 s
export const VO_END = 81.54;
export const q8 = t => Math.floor(t * 8 + 1e-6) / 8;
export const q12 = t => Math.floor(t * 12 + 1e-6) / 12;

const VO = await (await fetch('vo.json')).json();
export const BEAT = {};            // BEAT[n] = {t0, t1, text}
for (const b of VO.beats) BEAT[b.beat] = { t0: b.start, t1: +(b.start + b.duration).toFixed(3), text: b.text };

// Subtitles: text copied from vo.json (chunks cut at punctuation or in a real pause), boundaries sit in the measured pauses. [t0, t1]
const sub = (id, beat, a, b, text) => ({ id, beat, t0: a, t1: b, text });
export const SUBS = [
  sub('sub_b1a', 1, 0.00, 1.60, 'Hai lá thư, cùng một nét chữ…'),
  sub('sub_b1b', 1, 1.78, 2.78, 'một lá là giả.'),
  sub('sub_b2', 2, 3.10, 5.24, 'Làng Đình Sinh, năm ấy vẫn chín nghìn người.'),
  sub('sub_b3a', 3, 5.56, 7.70, 'Không vào được kho, người lạ đổi cách.'),
  sub('sub_b3b', 3, 7.90, 9.40, 'Chú Tào nhận một lá thư:'),
  sub('sub_b3c', 3, 9.50, 11.06, '"Cụ Bá lệnh xuất năm mươi bao gạo."'),
  sub('sub_b4a', 4, 11.38, 12.50, 'Nét chữ giống hệt.'),
  sub('sub_b4b', 4, 12.85, 13.78, 'Chú Tào làm theo;'),
  sub('sub_b4c', 4, 13.95, 15.20, 'năm mươi bao gạo ra khỏi làng.'),
  sub('sub_b5a', 5, 15.52, 17.10, 'Cụ Bá chưa từng viết lá thư ấy.'),
  sub('sub_b5b', 5, 17.18, 18.86, 'Nhìn chữ, không ai phân biệt được.'),
  sub('sub_b6a', 6, 19.18, 20.95, 'Từ đó, cụ Bá có một con dấu riêng,'),
  sub('sub_b6b', 6, 21.00, 21.76, 'chỉ cụ giữ.'),
  sub('sub_b6c', 6, 22.30, 23.30, 'Mẫu dấu treo ở đình,'),
  sub('sub_b6d', 6, 23.35, 24.30, 'ai cũng đối chiếu.'),
  sub('sub_b6e', 6, 24.50, 25.85, 'Dấu không khớp mẫu: không làm.'),
  sub('sub_b6f', 6, 25.95, 26.80, 'Cái giá:'),
  sub('sub_b6g', 6, 26.82, 27.88, 'dấu thật vẫn có thể bị khắc giả.'),
  sub('sub_b7a', 7, 28.20, 28.85, 'Trong hệ thống,'),
  sub('sub_b7b', 7, 28.95, 30.80, 'con dấu ấy là digital signature —'),
  sub('sub_b7c', 7, 30.90, 31.78, 'chữ ký số.'),
  sub('sub_b8a', 8, 32.10, 33.30, 'Người ký có một cặp khoá.'),
  sub('sub_b8b', 8, 33.45, 35.30, 'Khoá bí mật để ký — chỉ người ấy giữ,'),
  sub('sub_b8c', 8, 35.38, 36.40, 'như con dấu của cụ.'),
  sub('sub_b8d', 8, 36.90, 38.00, 'Khoá công khai để kiểm —'),
  sub('sub_b8e', 8, 38.10, 39.50, 'ai cũng có, nhưng phải chắc'),
  sub('sub_b8f', 8, 39.55, 40.55, 'đó đúng là khoá của cụ,'),
  sub('sub_b8g', 8, 40.70, 42.22, 'như mẫu dấu treo ở chính đình làng.'),
  sub('sub_b9a', 9, 42.67, 44.20, 'Chữ ký tính từ chính nội dung thư,'),
  sub('sub_b9b', 9, 44.35, 45.60, 'thường qua một bản tóm tắt.'),
  sub('sub_b9c', 9, 45.85, 47.30, 'Kiểm khớp là thư không bị sửa —'),
  sub('sub_b9d', 9, 47.33, 48.20, 'integrity —'),
  sub('sub_b9e', 9, 48.28, 50.10, 'và đúng người giữ khoá ấy đã ký —'),
  sub('sub_b9f', 9, 50.30, 51.12, 'authenticity.'),
  sub('sub_b10a', 10, 51.42, 53.30, 'Thuật toán được thiết kế để không có khoá bí mật'),
  sub('sub_b10b', 10, 53.38, 54.95, 'thì không tạo được chữ ký hợp lệ.'),
  sub('sub_b10c', 10, 55.30, 56.15, 'Nhưng khoá lộ,'),
  sub('sub_b10d', 10, 56.22, 57.24, 'kẻ gian ký như thật.'),
  sub('sub_b11a', 11, 57.60, 58.75, 'Ký không phải mã hoá.'),
  sub('sub_b11b', 11, 58.85, 60.55, 'Thư có chữ ký, ai cầm cũng đọc được.'),
  sub('sub_b11c', 11, 61.05, 62.58, 'Muốn giấu, phải mã hoá.'),
  sub('sub_b12a', 12, 62.90, 63.85, 'Khác với làng ở chỗ:'),
  sub('sub_b12b', 12, 63.95, 65.60, 'con dấu in lên tờ nào cũng y hệt,'),
  sub('sub_b12c', 12, 65.70, 66.85, 'chẳng gắn gì với chữ.'),
  sub('sub_b12d', 12, 67.00, 68.65, 'Chữ ký số thì gắn với nội dung:'),
  sub('sub_b12e', 12, 68.70, 70.16, 'sửa một chữ là không còn khớp.'),
  // beat 13 is shown as the vermilion cartouche (closing_line) instead of a subtitle slip: 70.56-74.94
  sub('sub_b14a', 14, 75.26, 76.65, 'Nhưng rồi… làng đông,'),
  sub('sub_b14b', 14, 76.75, 78.60, 'chuyện lạ xảy ra mà không ai biết từ đâu.'),
  sub('sub_outro', 15, 79.22, 81.64, 'Follow kênh và ấn thích để không bỏ lỡ video mới!'),
];

// On-screen text variables (VI). Copied from the script column "On-screen" (only the pieces the script gives).
export const TXT = {
  hook_text: 'Cùng nét chữ — một lá là giả',
  village_head: 'Làng Đình Sinh · 9.000 người',
  quote_1: '“Cụ Bá lệnh xuất', quote_2: '50 bao gạo.”',
  out_head: '50 bao gạo ra khỏi làng',
  look_head: 'Nhìn chữ — không phân biệt được',
  seal_head: 'Con dấu: chỉ cụ giữ',
  sample_head: 'Mẫu dấu: treo ở đình',
  sig_head: 'DIGITAL SIGNATURE',
  sig_sub: 'chữ ký số',
  lbl_priv: 'private key', lbl_priv_do: 'ký',
  lbl_pub: 'public key', lbl_pub_do: 'kiểm',
  chip_trust: 'phải lấy từ nơi tin cậy',
  chip_hash: 'hash(thư)', chip_hash_do: 'ký',
  chip_integrity: 'integrity', chip_auth: 'authenticity',
  design_a: 'được thiết kế để', design_b: 'không giả được',
  not_abs: 'không phải tuyệt đối',
  leak: 'khoá lộ = mất hết',
  neq_a: 'KÝ', neq_b: 'MÃ HOÁ',
  neq_sub: 'ký không giấu nội dung',
  chip_enc: 'mã hoá', chip_sig: 'ký',
  differs_head: 'KHÁC VỚI LÀNG',
  differs_a: 'dấu không gắn với chữ',
  differs_b: 'chữ ký số thì có',
  chip_bad: 'không khớp',
  closing_line: 'Nét chữ thì bắt chước được. Thứ cần là bằng chứng mà không giữ khoá thì không làm giả nổi.',
  next_ep: 'Tập sau: Làng ốm mà không ai biết',
  outro_line: 'Follow kênh và ấn thích để không bỏ lỡ video mới!',
  disclaimer_fiction: 'Làng Đình Sinh là làng hư cấu.',
  disclaimer_tts: 'Giọng đọc được tạo bằng TTS.',
};
// the closing cartouche is one variable printed in three lines (the 2nd and 3rd appear together)
TXT.closing_1 = 'Nét chữ thì bắt chước được.'; TXT.closing_2 = 'Thứ cần là bằng chứng mà không'; TXT.closing_3 = 'giữ khoá thì không làm giả nổi.';

// Cue times (absolute seconds on the final timeline). Pinned to pauses from silencedetect; words placed by syllables inside a phrase.
export const Q = {
  // sheet changes, all inside the 0.30 s gaps between beats (H -> S -> M -> X -> C -> D1 -> D2 are slides; D1 -> D2 inside the pause 21.76-22.30)
  slide12: [2.82, 3.08], slide23: [5.28, 5.54], slide34: [11.10, 11.36], slide45: [15.24, 15.50], slide56: [18.90, 19.16], slide67: [21.78, 22.08],
  flipA: [27.84, 28.34], flipAmid: 28.02, mo1: 28.02,            // collapse 27.84-28.02 (gap 27.90-28.20), the one mõ at 28.02, open 28.04-28.34
  flipB: [70.12, 70.62], flipBmid: 70.30,                         // collapse 70.12-70.30 (gap 70.18-70.48), open 70.32-70.62
  slide1314: [74.98, 75.24], rinse: [78.66, 79.16],
  // B1 (0-2.80): "Hai lá thư," 0-0.49 ; "cùng một nét chữ…" 0.77-1.39 ; "một lá là giả." 1.81-2.63
  printY: [0.0, 0.35], printR: [0.2, 0.55], printG: [0.35, 0.7],
  hookPlaque: [0.15, 0.45], hookStamp: [0.45, 0.70], hookOff: 2.80, scrollL: [0.30, 0.60], scrollR: [0.45, 0.75], q1: [1.81, 2.11],
  // B2 (3.10-5.26): "Làng Đình Sinh," 3.10-3.65 ; "năm ấy vẫn chín nghìn người." 4.03-5.11
  villagePlaque: [3.20, 3.50], villageOff: 5.22, popIn: [4.03, 4.33], kho2: [3.15, 3.45], tao2: [3.45, 3.75], tag2: [3.85, 4.10], crowd2: [4.20, 4.50, 4.80],
  // B3 (5.56-11.08): "Không vào được kho," 5.56-6.39 ; "người lạ đổi cách." 6.79-7.49 ; "Chú Tào nhận một lá thư:" 8.00-9.27 ; "Cụ Bá lệnh xuất năm mươi bao gạo." 9.56-10.96
  kho3: [5.60, 5.90], bar3: [5.90, 6.20], stranger3: [6.85, 7.35], letterIn3: [7.40, 7.60], tao3: [8.05, 8.35], quotePlaque: [9.58, 9.88], quoteOff: 11.12, sacks3: [10.20, 10.50],
  // B4 (11.38-15.22): "Nét chữ giống hệt." 11.38-12.38 ; "Chú Tào làm theo;" 12.91-13.63 ; "năm mươi bao gạo ra khỏi làng." 14.01-15.06
  gate4: [11.40, 11.70], tao4: [11.45, 11.75], nod4: [12.91, 13.20], outPlaque: [14.03, 14.33], outOff: 15.26, cart4: [14.01, 15.10],
  // B5 (15.52-18.88): "Cụ Bá chưa từng viết lá thư ấy." 15.52-16.98 ; "Nhìn chữ," 17.23-17.72 ; "không ai phân biệt được." 17.95-18.70
  cuba5: [15.55, 15.85], scrolls5: [16.40, 16.70], q5: [17.25, 17.50, 17.75], lookPlaque: [17.25, 17.55], lookOff: 18.92,
  // B6 (19.18-27.90): "Từ đó, cụ Bá có một con dấu riêng," 19.18-20.77 ; "chỉ cụ giữ." 21.08-21.76 ; "Mẫu dấu treo ở đình," 22.30-23.18 ; "ai cũng đối chiếu." 23.44-24.16 ;
  //   "Dấu không khớp mẫu: không làm." 24.57-25.71 ; "Cái giá:" 26.00-26.74 ; "dấu thật vẫn có thể bị khắc giả." 26.86-27.76
  sealPlaque: [19.28, 19.58], sealOff: 21.80, cuba6: [19.20, 19.50], box6: [19.70, 20.00], seal6: [20.10, 20.40], lock6: [21.08, 21.38],
  samplePlaque: [22.40, 22.70], sampleOff: 27.80, dinh6: [22.35, 22.65], board6: [22.45, 22.75], tao6: [23.44, 23.74], cmp6: [23.65, 23.95], bad6: [24.57, 24.87], x6: [25.25, 25.55],
  stranger6: [26.00, 26.30], copy6: [26.90, 27.20],
  // B7 (28.20-31.80): "Trong hệ thống," 28.20-28.71 ; "con dấu ấy là digital signature" 28.99-30.66 ; "chữ ký số." 30.95-31.64
  ghostOff: [28.06, 29.20], sigPlaque: [28.30, 28.60], letter7: [28.40, 28.70], seal7: [28.99, 29.29], strip7: [29.30, 29.60], redBr7: [29.85, 30.15], subIn7: 30.95, out8: 31.92,
  // B8 (32.10-42.26): "Người ký có một cặp khoá." 32.10-33.15 ; "Khoá bí mật để ký — chỉ người ấy giữ," 33.52-35.18 ; "như con dấu của cụ." 35.43-36.26 ; "Khoá công khai để kiểm" 36.96-37.86 ;
  //   "ai cũng có, nhưng phải chắc đó đúng là khoá của cụ," 38.19-40.43 ; "như mẫu dấu treo ở chính đình làng." 40.73-42.10
  keyA8: [32.12, 32.42], keyB8: [32.35, 32.65], chipPriv: [33.55, 33.85], box8: [33.65, 33.95], lock8: [34.60, 34.90],
  chipPub: [36.98, 37.28], users8: [38.20, 38.45, 38.70], board8: [40.75, 41.05], chipTrust: [41.00, 41.30], stray8: [41.55, 41.85], x8: [41.90, 42.20], out9: 42.50,
  // B9 (42.56-51.12): "Chữ ký tính từ chính nội dung thư," 42.67-44.04 ; "thường qua một bản tóm tắt." 44.42-45.44 ; "Kiểm khớp là thư không bị sửa" 45.92-47.24 ; "integrity" 47.35-48.08 ;
  //   "và đúng người giữ khoá ấy đã ký" 48.32-50.01 ; "authenticity." 50.36-50.98
  letter9: [42.72, 43.02], arrA9: [43.25, 43.50], hbox9: [43.40, 43.70], arrB9: [43.65, 43.90], strip9: [43.85, 44.15], keyS9: [44.00, 44.30], bars9: [44.45, 44.75], chipHash: [44.85, 45.15],
  bundle9: [45.95, 46.25], arrC9: [46.30, 46.55], keyB9: [46.50, 46.80], arrD9: [46.85, 47.10], tick9: [47.05, 47.35], chipInteg: [47.38, 47.68],
  user9: [48.35, 48.65], keyA9: [48.55, 48.85], arrE9: [48.90, 49.15], tick9b: [49.15, 49.45], chipAuth: [50.36, 50.66], out10: 51.30,
  // B10 (51.42-57.26): "Thuật toán được thiết kế để không có khoá bí mật" 51.42-53.14 ; "thì không tạo được chữ ký hợp lệ." 53.43-54.79 ; "Nhưng khoá lộ," 55.37-56.00 ; "kẻ gian ký như thật." 56.26-57.06
  chipDesign: [51.50, 51.80], userA10: [52.00, 52.30], ghost10: [52.50, 52.80], stopA10: [53.45, 53.75], x10: [53.85, 54.15],
  keyDrop10: [55.40, 55.70], warn10: [55.45, 55.75], chipNotAbs: [55.40, 55.70], userB10: [55.85, 56.15], arrB10: [56.30, 56.55], stripB10: [56.50, 56.80], chipLeak: [56.28, 56.58], out11: 57.40,
  // B11 (57.56-62.60): "Ký không phải mã hoá." 57.68-58.51 ; "Thư có chữ ký, ai cầm cũng đọc được." 58.89-60.36 ; "Muốn giấu," 61.10-61.66 ; "phải mã hoá." 61.80-62.41
  neqPlaque: [57.68, 57.98], subIn11: 58.89, letterL11: [58.95, 59.25], chipSig: [59.00, 59.30], eyeL11: [59.55, 59.85], letterR11: [61.12, 61.42], cover11: [61.60, 61.90], lock11: [61.85, 62.15], eyeX11: [62.00, 62.30], chipEnc: [61.85, 62.15], out12: 62.78,
  // B12 (62.90-70.18): "Khác với làng ở chỗ:" 62.90-63.65 ; "con dấu in lên tờ nào cũng y hệt," 64.04-65.45 ; "chẳng gắn gì với chữ." 65.76-66.57 ; "Chữ ký số thì gắn với nội dung:" 67.09-68.52 ; "sửa một chữ là không còn khớp." 68.72-70.00
  diffPlaque: [62.98, 63.28], chipA12: [64.04, 64.34], sheets12: [64.10, 64.60, 65.10], chipB12: [67.09, 67.39], letter12: [67.15, 67.45], strip12: [67.50, 67.80], letter12b: [68.75, 69.05], red12: [69.40, 69.70], chipBad12: [69.50, 69.80],
  // B13 (70.48-74.96): "Nét chữ thì bắt chước được." 70.48-71.52 ; "Thứ cần là bằng chứng mà không giữ khoá thì không làm giả nổi." 72.23-74.77
  closing1: [70.56, 70.84], closing2: [72.23, 72.51], closingOff: 74.94, seal13: [74.40, 74.60], dinh13: [70.52, 70.82], tao13: [70.62, 70.92],
  // B14 (75.26-78.62): "Nhưng rồi…" 75.26-75.66 ; "làng đông," 76.07-76.52 ; "chuyện lạ xảy ra mà không ai biết từ đâu." 76.80-78.48
  nextPlaque: [75.36, 75.66], nextOff: 78.64, tease: [75.30, 75.60], hai14: [75.50, 75.80], ppl14: [76.07, 76.40, 76.73], glass14: [76.85, 77.15], q14: [77.40, 77.65, 77.90],
  // wash to paper in the silence 78.62-79.22 ; then the outro beat 79.22-81.54 with the seal and both disclaimers
  sealEnd: [79.22, 79.42], disclaim: [79.22, 79.57], subOutroOff: 81.64,
};

// ---- sound events (foley + cues), exported through window.EV for mix.py ----
export function events() {
  const E = [], add = (t, type, o = {}) => { if (t != null && isFinite(t)) E.push({ t: +t.toFixed(3), type, ...o }); };
  const A = (arr, type, o) => arr.forEach(t => add(t, type, o));
  // B1
  add(0.05, 'baren', { d: .45, v: .7 }); add(0.35, 'block', { v: .4 });
  add(Q.hookPlaque[0], 'slip', { v: .8 }); add(Q.hookStamp[0], 'seal', { v: .9 }); add(Q.scrollL[0], 'paper', { v: .4 }); add(Q.scrollR[0], 'paper', { v: .4 }); add(Q.q1[0], 'tach', { v: .4 });
  // B2
  add(Q.slide12[0], 'scroll', { d: .26, v: .45 });
  add(Q.villagePlaque[0], 'slip', { v: .7 }); add(Q.villagePlaque[1] + .1, 'seal', { v: .6 }); add(Q.kho2[0], 'block', { v: .45 }); add(Q.tao2[0], 'paper', { v: .3 }); add(Q.tag2[0], 'tach', { v: .35 });
  add(3.3, 'crowd', { d: 1.9, v: .3 }); A(Q.crowd2, 'paper', { v: .25 });
  // B3
  add(Q.slide23[0], 'scroll', { d: .26, v: .45 });
  add(Q.kho3[0], 'block', { v: .45 }); add(Q.bar3[0], 'lock', { v: .55 }); add(Q.stranger3[0], 'steps', { d: .4, v: .1 }); add(Q.letterIn3[0], 'paper', { v: .45 }); add(Q.tao3[0], 'paper', { v: .35 });
  add(Q.quotePlaque[0], 'slip', { v: .7 }); add(Q.sacks3[0], 'thud', { v: .3 });
  // B4
  add(Q.slide34[0], 'scroll', { d: .26, v: .45 });
  add(Q.gate4[0], 'block', { v: .4 }); add(Q.tao4[0], 'paper', { v: .3 }); add(Q.nod4[0], 'pen', { d: .3, v: .3 }); add(Q.outPlaque[0], 'slip', { v: .7 }); add(Q.cart4[0], 'creak', { v: .35 }); add(14.5, 'steps', { d: .5, v: .1 });
  // B5
  add(Q.slide45[0], 'scroll', { d: .26, v: .45 });
  add(Q.cuba5[0], 'paper', { v: .3 }); add(Q.scrolls5[0], 'paper', { v: .35 }); A(Q.q5, 'tach', { v: .3 }); add(Q.lookPlaque[0], 'slip', { v: .7 });
  // B6
  add(Q.slide56[0], 'scroll', { d: .26, v: .45 });
  add(Q.sealPlaque[0], 'slip', { v: .7 }); add(Q.cuba6[0], 'paper', { v: .3 }); add(Q.box6[0], 'block', { v: .45 }); add(Q.seal6[0], 'seal', { v: .5 }); add(Q.lock6[0], 'lock', { v: .6 });
  add(Q.slide67[0], 'scroll', { d: .26, v: .4 });
  add(Q.samplePlaque[0], 'slip', { v: .7 }); add(Q.dinh6[0], 'block', { v: .45 }); add(Q.board6[0], 'seal', { v: .5 }); add(Q.tao6[0], 'paper', { v: .3 }); add(Q.cmp6[0], 'tach', { v: .4 });
  add(Q.bad6[0], 'paper', { v: .3 }); add(Q.x6[0], 'dull', { v: .6 }); add(Q.stranger6[0], 'wind', { d: 1.4, v: .25 }); add(Q.copy6[0], 'seal', { v: .45 });
  // flip to the back: the one mõ
  add(Q.flipA[0], 'flip', { d: .75, v: .8 }); add(Q.mo1, 'mo', { v: 1 });
  // B7
  add(Q.sigPlaque[0], 'slip', { v: .8 }); add(Q.sigPlaque[1] + .1, 'seal', { v: .9 }); add(Q.letter7[0], 'block', { v: .45 }); add(Q.seal7[0], 'tach', { v: .4 }); add(Q.strip7[0], 'block', { v: .4 }); add(Q.redBr7[0], 'dull', { v: .6 }); add(Q.subIn7, 'slip', { v: .4 });
  // B8
  add(Q.out8, 'wash', { d: .3, v: .35 });
  add(Q.keyA8[0], 'block', { v: .45 }); add(Q.keyB8[0], 'block', { v: .4 }); add(Q.chipPriv[0], 'slip', { v: .45 }); add(Q.box8[0], 'block', { v: .4 }); add(Q.lock8[0], 'lock', { v: .5 });
  add(Q.chipPub[0], 'slip', { v: .45 }); A(Q.users8, 'tach', { v: .3 }); add(Q.board8[0], 'block', { v: .4 }); add(Q.chipTrust[0], 'slip', { v: .45 }); add(Q.stray8[0], 'paper', { v: .3 }); add(Q.x8[0], 'dull', { v: .6 });
  // B9
  add(Q.out9, 'wash', { d: .3, v: .35 });
  add(Q.letter9[0], 'block', { v: .4 }); add(Q.arrA9[0], 'pen', { d: .3, v: .25 }); add(Q.hbox9[0], 'tach', { v: .3 }); add(Q.arrB9[0], 'pen', { d: .3, v: .25 }); add(Q.strip9[0], 'block', { v: .4 }); add(Q.keyS9[0], 'tach', { v: .3 });
  add(Q.bars9[0], 'tach', { v: .4 }); add(Q.chipHash[0], 'slip', { v: .45 });
  add(Q.bundle9[0], 'block', { v: .4 }); add(Q.arrC9[0], 'pen', { d: .3, v: .25 }); add(Q.keyB9[0], 'block', { v: .4 }); add(Q.arrD9[0], 'pen', { d: .3, v: .25 }); add(Q.tick9[0], 'dull', { v: .5 }); add(Q.chipInteg[0], 'slip', { v: .45 });
  add(Q.user9[0], 'paper', { v: .3 }); add(Q.keyA9[0], 'tach', { v: .35 }); add(Q.arrE9[0], 'pen', { d: .3, v: .25 }); add(Q.tick9b[0], 'tach', { v: .4 }); add(Q.chipAuth[0], 'slip', { v: .45 });
  // B10
  add(Q.out10, 'wash', { d: .3, v: .35 });
  add(Q.chipDesign[0], 'slip', { v: .5 }); add(Q.userA10[0], 'paper', { v: .3 }); add(Q.ghost10[0], 'tach', { v: .3 }); add(Q.stopA10[0], 'pen', { d: .3, v: .3 }); add(Q.x10[0], 'dull', { v: .6 });
  add(Q.keyDrop10[0], 'clink', { v: .5 }); add(Q.warn10[0], 'dull', { v: .5 }); add(Q.chipNotAbs[0], 'slip', { v: .45 }); add(Q.userB10[0], 'paper', { v: .3 }); add(Q.chipLeak[0], 'slip', { v: .45 }); add(Q.arrB10[0], 'pen', { d: .3, v: .3 }); add(Q.stripB10[0], 'block', { v: .4 });
  // B11
  add(Q.out11, 'wash', { d: .3, v: .35 });
  add(Q.neqPlaque[0], 'slip', { v: .7 }); add(Q.neqPlaque[1] + .1, 'seal', { v: .6 }); add(Q.subIn11, 'slip', { v: .4 }); add(Q.letterL11[0], 'block', { v: .4 }); add(Q.chipSig[0], 'slip', { v: .4 }); add(Q.eyeL11[0], 'tach', { v: .35 });
  add(Q.letterR11[0], 'block', { v: .4 }); add(Q.cover11[0], 'wet', { v: .4 }); add(Q.lock11[0], 'lock', { v: .5 }); add(Q.chipEnc[0], 'slip', { v: .4 }); add(Q.eyeX11[0], 'dull', { v: .5 });
  // B12
  add(Q.out12, 'wash', { d: .25, v: .3 });
  add(Q.diffPlaque[0], 'slip', { v: .7 }); add(Q.chipA12[0], 'slip', { v: .45 }); A(Q.sheets12, 'seal', { v: .45 });
  add(Q.chipB12[0], 'slip', { v: .45 }); add(Q.letter12[0], 'block', { v: .4 }); add(Q.strip12[0], 'tach', { v: .35 }); add(Q.letter12b[0], 'block', { v: .4 }); add(Q.red12[0], 'snap', { v: .5 }); add(Q.chipBad12[0], 'slip', { v: .45 });
  // B13: the sheet is turned back, the cartouche, the seal
  add(Q.flipB[0], 'flip', { d: .75, v: .8 });
  add(Q.dinh13[0], 'block', { v: .4 }); add(Q.tao13[0], 'paper', { v: .3 });
  add(Q.closing1[0], 'slip', { v: .6 }); add(Q.closing2[0], 'slip', { v: .5 }); add(73.4, 'wind', { d: 1.6, v: .25 });
  add(Q.seal13[0], 'seal', { v: 1.1 });
  // B14: slide to the teaser: the quiet market
  add(Q.slide1314[0], 'scroll', { d: .26, v: .5 }); add(Q.nextPlaque[0], 'slip', { v: .7 }); add(Q.tease[0], 'paper', { v: .5 }); add(Q.hai14[0], 'paper', { v: .3 });
  A(Q.ppl14, 'paper', { v: .3 }); add(Q.glass14[0], 'tach', { v: .4 }); A(Q.q14, 'tach', { v: .3 });
  // outro: the blank sheet, the seal and the two lines
  add(Q.rinse[0], 'wash', { d: .6, v: .6 }); add(Q.sealEnd[0], 'seal', { v: 1.25 }); add(Q.disclaim[0], 'slip', { v: .6 });
  return E;
}
