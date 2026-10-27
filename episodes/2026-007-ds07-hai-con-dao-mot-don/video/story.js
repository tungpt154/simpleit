// ds07 "Hai con dao cho một đơn hàng" — timeline (single source of truth for picture, subtitles, SRT and sound events).
//
// HOW THE TIMES WERE FIXED (same method as ds05/ds06; see tools/align.py, words.json):
//  1. Beat starts/durations: assets/audio/vo.vi/vo.json (symlinked as ./vo.json), TTS of script v3 (VieNeu-TTS v3 Turbo, Thanh Bình).
//     The VO is placed at 0.00 s and never cut or stretched. Beat 15 is the fixed series outro ("Follow kênh và ấn thích để không bỏ lỡ video mới!"),
//     kind "outro", 79.14-81.46 s.
//  2. Inside a beat the storyboard only had syllable-proportional estimates. They were replaced by measurements on the real audio:
//     a) `ffmpeg silencedetect=noise=-38dB:d=0.12` on each beat_XX.wav gives every real pause (commas, colons, full stops);
//     b) faster-whisper (medium, vi, word_timestamps) on each beat file gives word onsets -> words.json. Whisper mis-hears the TTS
//        ("I'm Potency" for "idempotency", "ai vô tỉnh" for "idempotent" ...), so its TEXT is ignored; only the ONSET TIMES were used,
//        and where the two disagreed the pauses won. The first word of a beat is unreliable (0.5 s pad) and is never used.
//     Values below are absolute seconds on the final timeline: measurements of this one TTS take; regenerate the VO -> redo them.
//  3. Nothing here was checked by ear; a human listen is still required (QA). "idempotency", "idempotency key", "deduplication", "idempotent",
//     "message" and "Follow" are English words in a Vietnamese voice: not judged here.

export const FPS = 24;
export const DUR = 2009 / 24;       // 83.708 s = 2009 frames; VO ends 81.46, the tail after the outro is 2.25 s
export const VO_END = 81.46;
export const q8 = t => Math.floor(t * 8 + 1e-6) / 8;
export const q12 = t => Math.floor(t * 12 + 1e-6) / 12;

const VO = await (await fetch('vo.json')).json();
export const BEAT = {};            // BEAT[n] = {t0, t1, text}
for (const b of VO.beats) BEAT[b.beat] = { t0: b.start, t1: +(b.start + b.duration).toFixed(3), text: b.text };

// Subtitles: text copied from vo.json (chunks cut at punctuation), boundaries sit in the measured pauses. [t0, t1]
const sub = (id, beat, a, b, text) => ({ id, beat, t0: a, t1: b, text });
export const SUBS = [
  sub('sub_b1', 1, 0.00, 1.84, 'Một đơn hàng. Hai con dao.'),
  sub('sub_b2a', 2, 1.90, 4.12, 'Làng Đình Sinh, năm ấy có một nghìn người.'),
  sub('sub_b2b', 2, 4.20, 6.84, 'Luật làng: quá giờ không thấy biên nhận thì gửi lại.'),
  sub('sub_b3a', 3, 6.92, 8.84, 'Lần đầu: bà Hai đặt một con dao.'),
  sub('sub_b3b', 3, 8.92, 10.70, 'Thư gửi lại, bác Thiết rèn hai.'),
  sub('sub_b4a', 4, 10.82, 13.40, 'Rồi kho lương nhận hai thư "xuất mười bao gạo".'),
  sub('sub_b4b', 4, 13.46, 14.60, 'Chú Tào xuất cả hai.'),
  sub('sub_b5', 5, 14.72, 18.10, 'Mùa mưa, thư gửi lại càng nhiều, đồ làm trùng chất đầy góc lò.'),
  sub('sub_b6a', 6, 18.30, 20.30, 'Cụ Bá đặt lệ: mỗi đơn một số hiệu,'),
  sub('sub_b6b', 6, 20.34, 22.44, 'kèm tên người gửi, không trùng đơn nào.'),
  sub('sub_b6c', 6, 22.52, 24.30, 'Bác Thiết ghi sổ những số đã làm.'),
  sub('sub_b6d', 6, 24.34, 26.74, 'Thư tới, bác lật sổ: số mới thì làm,'),
  sub('sub_b6e', 6, 26.78, 28.46, 'số cũ thì chỉ gửi lại biên nhận.'),
  sub('sub_b6f', 6, 28.52, 31.40, 'Cái giá: thêm một cuốn sổ, lần nào cũng phải lật.'),
  sub('sub_b7a', 7, 31.64, 34.36, 'Trong hệ thống, việc này gọi là idempotency:'),
  sub('sub_b7b', 7, 34.40, 36.80, 'làm một lần hay nhiều lần, tác dụng như nhau.'),
  sub('sub_b8a', 8, 36.98, 38.62, 'Số hiệu đơn là idempotency key:'),
  sub('sub_b8b', 8, 38.70, 41.74, 'bên gửi tạo một mã duy nhất, gửi lại dùng đúng mã cũ.'),
  sub('sub_b8c', 8, 41.80, 44.70, 'Bên nhận thấy mã đã gặp thì trả lại kết quả lần trước.'),
  sub('sub_b9a', 9, 44.88, 48.20, 'Lật sổ để bỏ bản trùng là deduplication — khử trùng lặp.'),
  sub('sub_b9b', 9, 48.50, 51.70, 'Nên ghi số hiệu cùng lúc với làm việc, kẻo làm xong chưa kịp ghi.'),
  sub('sub_b10a', 10, 51.90, 53.60, 'Có việc tự nó đã idempotent:'),
  sub('sub_b10b', 10, 53.64, 55.72, '"ghi nợ là mười đồng" gửi mấy lần cũng thế.'),
  sub('sub_b10c', 10, 55.80, 57.10, '"Cộng thêm mười đồng" thì không.'),
  sub('sub_b11a', 11, 57.32, 58.96, 'Không có "đúng một lần" miễn phí.'),
  sub('sub_b11b', 11, 59.02, 60.90, 'Message vẫn có thể tới nhiều lần;'),
  sub('sub_b11c', 11, 60.98, 63.44, 'bên nhận bỏ qua bản trùng thì kết quả như một lần.'),
  sub('sub_b12a', 12, 63.62, 66.04, 'Khác với làng ở chỗ: bác Thiết giữ sổ được mãi.'),
  sub('sub_b12b', 12, 66.38, 68.12, 'Máy thường chỉ nhớ số hiệu một thời gian;'),
  sub('sub_b12c', 12, 68.16, 70.92, 'xoá sớm quá, bản trùng đến muộn lại bị làm lần nữa.'),
  // beat 13 is shown as the vermilion cartouche (closing_line) instead of a subtitle slip: 71.26-74.20
  sub('sub_b14a', 14, 74.38, 76.52, 'Nhưng rồi… cầu sang xóm Chợ gãy nửa buổi.'),
  sub('sub_b14b', 14, 76.58, 78.66, 'Sửa xong, cả làng gửi lại cùng một lúc.'),
  sub('sub_outro', 15, 79.14, 82.06, 'Follow kênh và ấn thích để không bỏ lỡ video mới!'),
];

// On-screen text variables (VI). Copied from the storyboard "Bảng biến chữ". A " — " splits a plaque into title (Alfa Slab) + sub-line (Noto Serif).
export const TXT = {
  hook_text: '1 đơn hàng — 2 con dao',
  village_name: 'Làng Đình Sinh', village_stats: '1.000 người',
  rule_resend: 'không thấy biên nhận → gửi lại',
  head_resend: 'Gửi lại một lần — rèn hai lần',
  head_store: 'Kho xuất gạo — hai lần',
  head_rain: 'Mùa mưa — đồ làm trùng chất đống',
  head_key_rule: 'Mỗi đơn một số hiệu — không trùng',
  order_no: 'Hai-73', order_no_new: 'Hai-74',
  rule_seen: 'số đã có → chỉ gửi lại biên nhận',
  idem_title: 'IDEMPOTENCY — làm 1 lần = làm nhiều lần',
  idem_eq: '×1 = ×2 = ×3', x1: '×1', x2: '×2', x3: '×3',
  key_title: 'IDEMPOTENCY KEY — số hiệu đơn',
  key_header: 'Idempotency-Key: 7f3a9c…',
  key_note: 'minh hoạ — thực tế dùng mã ngẫu nhiên, không trùng (vd. UUID)',
  key_repeat: '→ lần 2: trả kết quả cũ',
  sender_tag: 'bên gửi', receiver_tag: 'bên nhận',
  dedup_title: 'deduplication — khử trùng lặp',
  atomic_chip: 'ghi số + làm việc = một bước',
  natural_title: 'idempotent sẵn — có việc tự nó đã vậy',
  set_row: '= 10', add_row: '+ 10', v10: '10', v20: '20', v30: '30',
  once_title: '“đúng một lần” — không có miễn phí',
  alo_term: 'at-least-once', dup_skip: 'bỏ qua bản trùng', eff_term: 'effectively-once',
  differs_label: 'Khác với làng — số hiệu chỉ được nhớ một thời gian',
  closing_line: 'Gửi lại là chuyện thường. Làm lại mới là chuyện nguy hiểm.',
  closing_a: 'Gửi lại là chuyện thường.', closing_b: 'Làm lại mới là chuyện nguy hiểm.',
  next_ep: 'Tập sau — Cả làng gửi lại cùng một lúc',
  outro_line: 'Follow kênh và ấn thích để không bỏ lỡ video mới!',
  disclaimer_fiction: 'Làng Đình Sinh là làng hư cấu.',
  disclaimer_tts: 'Giọng đọc được tạo bằng TTS.',
};

// Cue times (absolute seconds on the final timeline). Comment after each: what it is pinned to (word onset from words.json / pause from silencedetect).
export const Q = {
  // B1 (0-1.60): "Một đơn hàng" 0-0.46 ; pause 0.46-0.80 ; "Hai con dao" 0.80-1.41
  printY: [0.0, 0.35], printR: [0.2, 0.55], printG: [0.35, 0.7],
  hookPlaque: [0.15, 0.45], hookStamp: [0.45, 0.70],
  knife2: [0.84, 1.14],
  slide12: [1.62, 1.88],
  // B2 (1.90-6.62) "Làng Đình Sinh" 1.9-2.59 ; "năm ấy có một nghìn người" 2.98-3.9 (một nghìn 3.4) ; "Luật làng" 4.35-4.84 ; "quá giờ" 4.84-5.2 ; "không thấy biên nhận" 5.2-5.9 ; "thì gửi lại" 5.9-6.43
  villagePlaque: [1.95, 2.25], statsLine: 3.38,
  sunPass: [4.8, 5.7], dotted: 5.0, chip: [5.2, 5.5],
  handLetter: [5.95, 6.4], camGo: [6.4, 6.9],
  slide23: [6.64, 6.90],
  // B3 (6.92-10.52) "Lần đầu" 6.92-7.46 ; "bà Hai đặt một con dao" 7.77-8.69 ; "Thư gửi lại" 9.08-9.7 ; "bác Thiết rèn hai" 9.68-10.36
  headResend: [6.96, 7.26],
  order1: [7.55, 7.85], baHaiIn: [7.0, 7.35], finger: 7.77, order2: [9.2, 9.5], knivesUp: [9.9, 10.1],
  slide34: [10.54, 10.80],
  // B4 (10.82-14.42) "Rồi" -10.99 ; pause ; "kho lương nhận hai thư" 11.33-12.28 ; "xuất mười bao gạo" 12.28-12.95 ; pause ; "Chú Tào xuất cả hai" 13.47-14.29
  headStore: [10.86, 11.16],
  granIn: [10.9, 11.3], mail1: [11.55, 11.85], mail2: [11.95, 12.25], sack1: [12.3, 12.95], load1: 12.9, sack2: [13.5, 14.0], load2: 13.95, strike1: [13.65, 13.85], strike2: [14.05, 14.25],
  slide45: [14.43, 14.70],
  // B5 (14.72-18.0) "Mùa mưa," 14.72-15.02 ; "thư gửi lại càng nhiều" 15.43-16.32 ; "đồ làm trùng chất đầy góc lò" 16.55-17.83
  headRain: [14.76, 15.06],
  rainIn: [14.8, 15.3], lettersIn: [15.5, 16.3], tier1: [16.6, 16.9], tier2: [16.95, 17.25], tier3: [17.3, 17.6], scratch: [17.0, 18.0],
  slide5s: [18.02, 18.28],
  // B6 (18.30-31.34): "Cụ Bá đặt lệ" 18.3-19.0 ; "mỗi đơn một số hiệu" 19.16-20.03 ; "kèm tên người gửi" 20.36-21.2 ; "không trùng đơn nào" 21.34-22.08 ;
  //   "Bác Thiết ghi sổ những số đã làm" 22.54-23.98 ; "Thư tới" 24.35-24.8 ; "bác lật sổ: số mới thì làm" 25.06-26.48 ; "số cũ thì chỉ gửi lại biên nhận" 26.8-28.06 ; "Cái giá: thêm một cuốn sổ" 28.54-29.91 ; "lần nào cũng phải lật" 30.12-30.98
  headKeyRule: [18.34, 18.64],
  cuBaIn: [18.4, 18.8], orderWrite: [19.2, 20.0], baHai6: [20.4, 20.75], pointLine: [21.3, 21.7],
  slide6ab: [22.12, 22.50],
  thietIn6: [22.55, 22.9], bookOpen: [22.6, 22.95], lineWrite: [23.2, 23.9], mark1: 23.95,
  // 6C — new number: 24.35-26.48 ; old number: 26.8-28.06
  slipNew: [24.8, 25.0], scanNew: [25.15, 25.95], hammerHit: 26.05, knifeOk: [26.15, 26.45], newOut: [26.5, 26.78], newLine: [26.4, 26.75],
  slipOld: [26.85, 27.1], scanOld: [26.95, 27.55], stopOld: 27.6, chipSeen: [26.95, 27.25], receiptGo: [27.6, 27.9], oldOut: [27.95, 28.25],
  // 6D — the price
  book2: [28.55, 29.25], flip1: 29.5, flip2: 30.1, flip3: 30.65,
  // the one mõ lands in the gap 31.34-31.64 (31.49); the paper is turned over 31.28-31.90
  mo1: 31.49, flipA: [31.28, 31.90], flipAmid: 31.50,
  // B7 (31.64-36.68) "Trong hệ thống" 31.64-32.18 ; "việc này gọi là idempotency" 32.54-34.15 ; "làm một lần hay nhiều lần" 34.47-35.58 ; "tác dụng như nhau" 35.8-36.54
  idemTitle: [31.96, 32.26], knifeA: [32.65, 32.95], knifeB: [33.15, 33.45], knifeC: [33.65, 33.95], lab1: [34.5, 34.8], lab2: [34.95, 35.25], lab3: [35.35, 35.65], eq1: [35.9, 36.15], eq2: [36.2, 36.45],
  out7: [36.70, 36.96],
  // B8 (36.98-44.58) "Số hiệu đơn là idempotency key" 36.98-38.57 ; "bên gửi tạo một mã duy nhất" 39.05-40.18 ; "gửi lại dùng đúng mã cũ" 40.5-41.66 ; "Bên nhận thấy mã đã gặp" 42.29-43.17 ; "thì trả lại kết quả lần trước" 43.31-44.39
  keyTitle: [37.02, 37.32], keyBlock: [37.7, 38.05], underline: [38.35, 38.6], underlineOff: [42.2, 42.4],
  who8: [39.05, 39.35], recv8: [39.2, 39.5], arrow1: [39.6, 39.95], letter1: [39.75, 40.35], inkLedger: 40.38,
  arrow2: [40.6, 41.0], letter2: [40.9, 41.55], repeatChip: [42.4, 42.7], finger8: 42.3, receiptBack: [43.4, 44.0], seal8: 43.95,
  out8: [44.60, 44.86],
  // B9 (44.88-51.6) "Lật sổ để bỏ bản trùng là" 44.88-46.2 ; "deduplication" 46.3-47.08 ; "khử trùng lặp" 47.45-47.93 ; "Nên ghi số hiệu cùng lúc với làm việc" 48.56-49.89 ; "kẻo làm xong chưa kịp ghi" 50.27-51.44
  dedupTitle: [44.92, 45.22],
  ledger9: [45.1, 45.4], pair9: [45.35, 45.65], recv9: [45.4, 45.7], arrow9: [45.7, 46.0], pass9: [46.0, 46.5], stop9: [46.55, 46.85],
  op1: [48.58, 48.88], op2: [48.72, 49.02], slide9: [49.15, 49.6], frame9: [49.6, 49.85], atomicChip: [49.68, 49.98],
  ghost9: [50.3, 50.6], ghostOk: [50.85, 51.1],
  out9: [51.62, 51.88],
  // B10 (51.9-57.02) "Có việc tự nó đã idempotent" 51.9-53.21 ; "ghi nợ là mười đồng" 53.66-54.5 ; "gửi mấy lần cũng thế" 54.5-55.44 ; "Cộng thêm mười đồng thì không" 55.84-56.82
  naturalTitle: [51.94, 52.24],
  rowA: [52.95, 53.3], rowB: [53.15, 53.5], a1: 54.15, a2: 54.65, a3: 55.0, okA: [55.25, 55.45], b1: 56.0, b2: 56.3, b3: 56.55, badB: [56.68, 56.86],
  out10: [57.04, 57.30],
  // B11 (57.32-63.32) "Không có đúng một lần miễn phí" 57.32-58.58 ; "Message vẫn có thể tới nhiều lần" 59.0-60.7 ; "bên nhận bỏ qua bản trùng thì kết quả như một lần" 61.08-63.2
  onceTitle: [57.36, 57.66],
  msg1: [59.1, 59.4], msg2: [59.7, 60.0], aloLabel: [60.2, 60.5], filter11: [61.1, 61.4], stop11: [61.55, 61.85], dupLabel: [61.85, 62.15], result11: [62.2, 62.5], effLabel: [62.55, 62.85],
  out11: [63.34, 63.60],
  // B12 (63.62-70.82) "Khác với làng ở chỗ" 63.62-64.42 ; "bác Thiết giữ sổ được mãi" 64.85-65.82 ; "Máy thường chỉ nhớ số hiệu một thời gian" 66.4-67.97 ; "xoá sớm quá" 68.17-68.9 ; "bản trùng đến muộn lại bị làm lần nữa" 69.13-70.82
  differsTitle: [63.66, 63.96],
  villageHalf: [64.9, 65.3], turnPage: [65.5, 65.75], machineHalf: [66.45, 66.85], fade1: [67.2, 67.45], fade2: [67.6, 67.85], fade3: [68.2, 68.45],
  lateMsg: [69.15, 69.95], slip12: 69.95, result12: [70.2, 70.5],
  // flip back to the front
  flipB: [70.84, 71.24], flipBmid: 71.04,
  // B13 (71.12-74.08) "Gửi lại là chuyện thường." 71.12-71.97 ; pause ; "Làm lại mới là chuyện nguy hiểm." 72.56-73.94
  closingA: [71.28, 71.58], closingB: [72.52, 72.82], seal13: [73.3, 73.55], closingOff: 74.22,
  slide7: [74.10, 74.36],
  // B14 (74.38-78.54) "Nhưng rồi…" 74.38-75.0 ; "cầu sang xóm Chợ gãy nửa buổi" 75.0-76.25 ; "Sửa xong" 76.62-77.01 ; "cả làng gửi lại cùng một lúc" 77.22-78.38
  nextPlaque: [74.42, 74.72],
  patch: [76.62, 77.2], lift: [77.3, 77.7],
  // wash to paper in the silence 78.54-79.14; then the outro beat 79.14-81.46 with the seal and both disclaimers
  rinse: [78.60, 79.10], sealEnd: [79.14, 79.34], disclaim: [79.14, 79.49], outroSub: [79.14, 79.34], subOutroOff: 82.06,
};

// ---- sound events (foley + cues), exported through window.EV for mix.py ----
export function events() {
  const E = [], add = (t, type, o = {}) => E.push({ t: +t.toFixed(3), type, ...o });
  // B1: silence for 0.1 s, then the zither note (mix.py); paper as the colours land, the anvil tick when the second knife prints, the seal
  add(0.05, 'baren', { d: .45, v: .7 }); add(0.35, 'block', { v: .4 }); add(0.55, 'block', { v: .45 });
  add(Q.hookPlaque[0], 'slip', { v: .8 }); add(Q.hookStamp[0], 'seal', { v: .9 });
  add(Q.knife2[0] + .1, 'anvil', { v: .55 });
  add(Q.slide12[0], 'scroll', { d: .26, v: .6 });
  // B2: wind in the bamboo, market murmur, the letter handed over, bare feet
  add(Q.villagePlaque[0], 'slip', { v: .7 }); add(Q.villagePlaque[1] + .1, 'seal', { v: .6 }); add(Q.statsLine, 'tach', { v: .8 });
  add(2.0, 'wind', { d: 4.6, v: .45 }); add(2.2, 'crowd', { d: 4.0, v: .35 });
  add(Q.dotted, 'tach', { v: .5 }); add(Q.chip[0], 'tach', { v: .7 });
  add(Q.handLetter[0] + .1, 'paper', { v: .5 }); add(Q.camGo[0], 'steps', { d: .5, v: .4 });
  add(Q.slide23[0], 'scroll', { d: .26, v: .6 });
  // B3: the forge, the order, the second letter, two hammer blows for two knives
  add(Q.headResend[0], 'slip', { v: .7 }); add(2.0 + 5.0, 'fire', { d: 3.6, v: .3 });
  add(Q.baHaiIn[0], 'paper', { v: .4 }); add(Q.order1[0], 'paper', { v: .5 });
  add(Q.order2[0], 'paper', { v: .5 });
  add(Q.knivesUp[0] - .12, 'anvil', { v: .5 }); add(Q.knivesUp[0] + .08, 'anvil', { v: .5 });
  add(Q.slide34[0], 'scroll', { d: .26, v: .6 });
  // B4: granary: two letters, sacks onto barrows, the ledger struck twice
  add(Q.headStore[0], 'slip', { v: .7 }); add(Q.granIn[0], 'baren', { d: .4, v: .3 });
  add(Q.mail1[0], 'paper', { v: .45 }); add(Q.mail2[0], 'paper', { v: .45 });
  add(Q.sack1[0], 'steps', { d: .6, v: .3 }); add(Q.load1, 'thud', { v: .5 }); add(Q.sack2[0], 'steps', { d: .6, v: .3 }); add(Q.load2, 'thud', { v: .5 });
  add(Q.strike1[0], 'pen', { d: .5, v: .5 }); add(Q.strike2[0], 'pen', { d: .5, v: .5 });
  add(Q.slide45[0], 'scroll', { d: .26, v: .6 });
  // B5: rain, pairs set down one tier at a time
  add(Q.headRain[0], 'slip', { v: .7 }); add(14.8, 'rain', { d: 3.3, v: .55 });
  add(Q.lettersIn[0] + .6, 'wet', { v: .45 }); add(Q.lettersIn[0] + .9, 'wet', { v: .4 }); add(Q.lettersIn[1] - .15, 'wet', { v: .4 });
  add(Q.tier1[0], 'dull', { v: .6 }); add(Q.tier2[0], 'dull', { v: .6 }); add(Q.tier3[0], 'dull', { v: .65 });
  add(Q.slide5s[0], 'scroll', { d: .26, v: .5 });
  // B6: the rule: the head of the village, the brush, the ledger, the hammer once (new number), the hammer still (old number), pages turned
  add(Q.headKeyRule[0], 'slip', { v: .7 }); add(18.3, 'wind', { d: 3.8, v: .3 });
  add(Q.cuBaIn[0], 'paper', { v: .5 }); add(Q.orderWrite[0], 'pen', { d: .9, v: .5 }); add(Q.baHai6[0], 'tach', { v: .5 }); add(Q.pointLine[0], 'tach', { v: .4 });
  add(Q.slide6ab[0], 'scroll', { d: .38, v: .5 });
  add(Q.bookOpen[0], 'paper', { v: .5 }); add(Q.lineWrite[0], 'pen', { d: .9, v: .5 }); add(Q.mark1, 'tach', { v: .5 });
  add(Q.slipNew[0], 'paper', { v: .4 }); add(Q.scanNew[0], 'tach', { v: .3 }); add(Q.scanNew[0] + .4, 'tach', { v: .3 }); add(Q.scanNew[0] + .8, 'tach', { v: .3 });
  add(Q.hammerHit, 'anvil', { v: .6 }); add(Q.knifeOk[0], 'lock', { v: .5 }); add(Q.newLine[0], 'pen', { d: .5, v: .4 }); add(Q.newOut[0], 'paper', { v: .3 });
  add(Q.slipOld[0], 'paper', { v: .4 }); add(Q.scanOld[0] + .2, 'tach', { v: .3 }); add(Q.stopOld, 'dull', { v: .6 }); add(Q.chipSeen[0], 'tach', { v: .6 });
  add(Q.receiptGo[0], 'block', { v: .8 }); add(Q.receiptGo[0] + .02, 'paper', { v: .4 });
  add(Q.book2[0], 'thud', { v: .5 }); add(Q.flip1, 'paper', { v: .5 }); add(Q.flip2, 'paper', { v: .5 }); add(Q.flip3, 'paper', { v: .5 });
  // B6 -> B7: the one mõ, then the paper is turned
  add(Q.mo1, 'mo', { v: 1 }); add(Q.flipA[0], 'flip', { d: .75, v: .8 });
  // B7
  add(Q.idemTitle[0], 'slip', { v: .8 }); add(Q.idemTitle[1] + .1, 'seal', { v: .9 });
  add(Q.knifeA[0], 'tach', { v: .6 }); add(Q.knifeB[0], 'tach', { v: .6 }); add(Q.knifeC[0], 'tach', { v: .6 });
  add(Q.lab1[0], 'tach', { v: .5 }); add(Q.lab2[0], 'tach', { v: .5 }); add(Q.lab3[0], 'tach', { v: .5 }); add(Q.eq1[0], 'block', { v: .7 }); add(Q.eq2[0], 'block', { v: .7 });
  // B8
  add(Q.out7[0], 'wash', { d: .3, v: .4 });
  add(Q.keyTitle[0], 'slip', { v: .7 }); add(Q.keyBlock[0], 'slip', { v: .7 }); add(Q.underline[0], 'baren', { d: .3, v: .35 });
  add(Q.who8[0], 'tach', { v: .6 }); add(Q.recv8[0], 'tach', { v: .6 }); add(Q.arrow1[0], 'baren', { d: .35, v: .35 }); add(Q.inkLedger, 'pen', { d: .5, v: .4 });
  add(Q.arrow2[0], 'baren', { d: .4, v: .3 }); add(Q.finger8, 'dull', { v: .65 }); add(Q.repeatChip[0], 'slip', { v: .6 });
  add(Q.receiptBack[0], 'baren', { d: .5, v: .3 }); add(Q.seal8, 'block', { v: .9 });
  // B9
  add(Q.out8[0], 'wash', { d: .3, v: .4 });
  add(Q.dedupTitle[0], 'slip', { v: .7 }); add(Q.ledger9[0], 'tach', { v: .5 }); add(Q.pair9[0], 'tach', { v: .5 }); add(Q.recv9[0], 'tach', { v: .5 });
  add(Q.arrow9[0], 'baren', { d: .3, v: .3 }); add(Q.stop9[0], 'dull', { v: .7 });
  add(Q.op1[0], 'tach', { v: .5 }); add(Q.op2[0], 'tach', { v: .5 }); add(Q.frame9[0], 'block', { v: .8 }); add(Q.atomicChip[0], 'slip', { v: .6 });
  add(Q.ghost9[0], 'tach', { v: .35 }); add(Q.ghostOk[0], 'lock', { v: .35 });
  // B10
  add(Q.out9[0], 'wash', { d: .3, v: .4 });
  add(Q.naturalTitle[0], 'slip', { v: .7 }); add(Q.rowA[0], 'tach', { v: .5 }); add(Q.rowB[0], 'tach', { v: .5 });
  [Q.a1, Q.a2, Q.a3].forEach(t => add(t, 'tach', { v: .5 })); add(Q.okA[0], 'lock', { v: .5 });
  [Q.b1, Q.b2, Q.b3].forEach((t, i) => add(t, 'lock', { v: .4 + .1 * i })); add(Q.badB[0], 'dull', { v: .8 });
  // B11
  add(Q.out10[0], 'wash', { d: .3, v: .4 });
  add(Q.onceTitle[0], 'slip', { v: .7 }); add(Q.msg1[0], 'tach', { v: .5 }); add(Q.msg2[0], 'tach', { v: .5 }); add(Q.aloLabel[0], 'tach', { v: .5 });
  add(Q.filter11[0], 'paper', { v: .4 }); add(Q.stop11[0], 'dull', { v: .6 }); add(Q.dupLabel[0], 'tach', { v: .4 }); add(Q.result11[0], 'dull', { v: .8 }); add(Q.effLabel[0], 'tach', { v: .5 });
  // B12
  add(Q.out11[0], 'wash', { d: .3, v: .4 });
  add(Q.differsTitle[0], 'slip', { v: .7 }); add(Q.villageHalf[0], 'tach', { v: .5 }); add(Q.turnPage[0], 'paper', { v: .45 }); add(Q.machineHalf[0], 'tach', { v: .6 });
  [Q.fade1, Q.fade2, Q.fade3].forEach(a => add(a[0], 'paper', { v: .3 })); add(Q.lateMsg[0], 'baren', { d: .6, v: .3 }); add(Q.slip12, 'tach', { v: .4 }); add(Q.result12[0], 'dull', { v: .9 });
  // B13: the sheet is turned back, the closing cartouche, the seal
  add(Q.flipB[0], 'flip', { d: .8, v: .8 });
  add(Q.closingA[0], 'slip', { v: .6 }); add(Q.closingB[0], 'slip', { v: .5 }); add(Q.seal13[0], 'seal', { v: 1.1 }); add(71.3, 'fire', { d: 2.6, v: .3 });
  // B14: slide to the bridge; water; bamboo laid; voices rise
  add(Q.slide7[0], 'scroll', { d: .5, v: .6 }); add(Q.nextPlaque[0], 'slip', { v: .7 });
  add(74.5, 'water', { d: 4.0, v: .4 });
  add(Q.patch[0] + .15, 'dull', { v: .55 }); add(Q.patch[0] + .4, 'dull', { v: .55 }); add(Q.lift[0], 'crowd', { d: 1.3, v: .5 });
  // outro: the blank sheet, the seal and the two lines
  add(Q.rinse[0], 'wash', { d: .6, v: .7 }); add(Q.sealEnd[0], 'seal', { v: 1.25 }); add(Q.disclaim[0], 'slip', { v: .6 });
  return E;
}
