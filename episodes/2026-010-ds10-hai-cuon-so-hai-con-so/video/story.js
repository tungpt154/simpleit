// ds10 "Hai cuốn sổ, hai con số" — timeline (single source of truth for picture, subtitles, SRT and sound events).
//
// HOW THE TIMES WERE FIXED (same method as ds05-ds09; see tools/align.py, words.json):
//  1. Beat starts/durations: assets/audio/vo.vi/vo.json (symlinked as ./vo.json), TTS of script v2.2 (population 1.000) (VieNeu-TTS v3 Turbo, Thanh Bình).
//     The VO is placed at 0.00 s and never cut or stretched. Beat 15 is the fixed series outro ("Follow kênh và ấn thích để không bỏ lỡ video mới!"),
//     kind "outro", 76.34-78.66 s. The picture ends at 1942 frames = 80.917 s (tail 2.24 s after the outro).
//     v2.2 (1.500 -> 1.000 people): beat 2 is 0.32 s shorter, so every beat from 3 on starts exactly 0.32 s earlier than in v2.1 (same durations, re-measured with
//     align.py: all word onsets shifted by exactly -0.32 s). Beat 2 and the first phrase of beat 4 were re-measured by hand from the new files.
//  2. Inside a beat the storyboard only had syllable-proportional estimates. They were replaced by measurements on the real audio:
//     a) `ffmpeg silencedetect=noise=-38dB:d=0.12` on each beat_XX.wav gives every real pause (commas, colons, full stops);
//     b) faster-whisper (medium, vi, word_timestamps) on each beat file gives word onsets -> words.json. Whisper mis-hears the TTS
//        ("Replication Lock", "Read Your Rights"), so its TEXT is ignored; only the ONSET TIMES were used,
//        and where the two disagreed the pauses won. The first word of a beat is unreliable (0.5 s pad) and is never used.
//     Values below are absolute seconds on the final timeline: measurements of this one TTS take; regenerate the VO -> redo them.
//  3. Nothing here was checked by ear; a human listen is still required (QA). "replication lag", "leader–follower", "eventual consistency",
//     "read-your-writes" and "Follow" are English words in a Vietnamese voice: not judged here.

export const FPS = 24;
export const DUR = 1942 / 24;       // 80.917 s = 1942 frames; VO ends 78.66, the tail after the outro is 2.24 s
export const VO_END = 78.66;
export const q8 = t => Math.floor(t * 8 + 1e-6) / 8;
export const q12 = t => Math.floor(t * 12 + 1e-6) / 12;

const VO = await (await fetch('vo.json')).json();
export const BEAT = {};            // BEAT[n] = {t0, t1, text}
for (const b of VO.beats) BEAT[b.beat] = { t0: b.start, t1: +(b.start + b.duration).toFixed(3), text: b.text };

// Subtitles: text copied from vo.json (chunks cut at punctuation), boundaries sit in the measured pauses. [t0, t1]
const sub = (id, beat, a, b, text) => ({ id, beat, t0: a, t1: b, text });
export const SUBS = [
  sub('sub_b1', 1, 0.00, 2.56, 'Sáng trả nợ rồi. Chiều, sổ vẫn bảo còn nợ.'),
  sub('sub_b2a', 2, 2.78, 4.94, 'Làng Đình Sinh, năm ấy có một nghìn người.'),
  sub('sub_b2b', 2, 5.14, 8.30, 'Sổ nợ giờ có ba bản: nhà ông Lành, ở đình, và nhà cụ Bá.'),
  sub('sub_b3a', 3, 8.52, 10.66, 'Lúc ít việc: tối nào Cam cũng chép kịp.'),
  sub('sub_b3b', 3, 10.76, 12.44, 'Sáng ra, ba bản như một.'),
  sub('sub_b4a', 4, 12.66, 14.98, 'Lúc một nghìn người: trang mới chất thành chồng.'),
  sub('sub_b4b', 4, 15.14, 17.46, 'Bản ở đình chậm nửa ngày, có hôm cả ngày.'),
  sub('sub_b5a', 5, 17.68, 19.14, 'Bà Hai trả nợ ở nhà ông Lành.'),
  sub('sub_b5b', 5, 19.28, 20.98, 'Chiều ra đình tra: vẫn còn nợ.'),
  sub('sub_b5c', 5, 21.06, 23.20, 'Người khác thấy thế, ghi luôn vào bản ở đình.'),
  sub('sub_b5d', 5, 23.28, 24.72, 'Thế là ba cuốn lệch nhau thật.'),
  sub('sub_b6a', 6, 24.94, 27.18, 'Ông Lành ra luật: chỉ sổ chính nhà ông được ghi.'),
  sub('sub_b6b', 6, 27.28, 28.98, 'Hai bản kia chép theo, chỉ để tra.'),
  sub('sub_b6c', 6, 29.08, 31.04, 'Ai vừa trả nợ thì tra ngay ở sổ chính.'),
  sub('sub_b6d', 6, 31.14, 33.58, 'Cái giá: trước nhà ông Lành, hàng người lại dài ra.'),
  sub('sub_b7a', 7, 33.80, 36.14, 'Trong hệ thống, khoảng chậm của bản ở đình gọi là'),
  sub('sub_b7b', 7, 36.22, 38.52, 'replication lag — độ trễ sao chép.'),
  sub('sub_b8a', 8, 38.74, 41.13, 'Luật của ông Lành có tên: leader–follower.'),
  sub('sub_b8b', 8, 41.48, 42.98, 'Một máy chính nhận mọi lệnh ghi.'),
  sub('sub_b8c', 8, 43.08, 45.46, 'Các máy theo chép lại, và trả lời câu hỏi đọc.'),
  sub('sub_b9a', 9, 45.68, 47.58, 'Đọc ở máy theo có thể ra số cũ.'),
  sub('sub_b9b', 9, 47.90, 50.63, 'Nhưng nếu thôi ghi mới, sớm muộn mọi bản sẽ khớp:'),
  sub('sub_b9c', 9, 50.73, 53.44, 'nhất quán sau cùng — eventual consistency.'),
  sub('sub_b10a', 10, 53.66, 55.88, 'Còn ai vừa ghi thì phải thấy ngay điều mình ghi:'),
  sub('sub_b10b', 10, 55.96, 58.98, 'read-your-writes. Cách đơn giản: đọc lại ở máy chính.'),
  sub('sub_b11', 11, 59.16, 61.64, 'Cái giá: mọi lệnh ghi vẫn dồn vào một máy.'),
  sub('sub_b12a', 12, 61.86, 64.40, 'Khác với làng ở chỗ: máy chép tự động, thường rất nhanh.'),
  sub('sub_b12b', 12, 65.02, 67.58, 'Nhưng máy theo mà yếu hay quá tải thì vẫn tụt lại xa —'),
  sub('sub_b12c', 12, 67.70, 69.54, 'và nhanh đến mấy cũng chưa phải ngay lập tức.'),
  // beat 13 is shown as the vermilion cartouche (closing_line) instead of a subtitle slip: 69.98-73.40
  sub('sub_b14', 14, 73.58, 75.82, 'Nhưng rồi… lụt về, nhà ông Lành ngập.'),
  sub('sub_outro', 15, 76.34, 78.76, 'Follow kênh và ấn thích để không bỏ lỡ video mới!'),
];

// On-screen text variables (VI). Copied from the storyboard "Bảng biến chữ" (= script column "On-screen").
export const TXT = {
  hook_text: 'Sáng: đã trả · Chiều: "còn nợ"',
  book_owe: 'còn nợ',
  village_head: 'Làng Đình Sinh · 1.000 người',
  book_tag3: '3 bản sổ',
  head_idle: 'Ít việc — ba bản như một',
  head_busy: '1.000 người — bản đình chậm nửa ngày',
  head_conflict: 'Ghi ở nhiều nơi → ba sổ lệch nhau',
  rule_head: 'Chỉ sổ chính được ghi',
  rule_read: '2 bản kia: chỉ để tra',
  rule_cost: 'Giá: sổ chính gánh nhiều việc',
  lag_head: 'REPLICATION LAG · độ trễ sao chép',
  primary_label: 'Primary',
  replica_label: 'Replica',
  lf_head: 'leader–follower',
  leader_label: 'Leader',
  follower_label: 'Follower',
  leader_def: 'leader (= primary): nhận ghi',
  follower_def: 'follower (= replica): chép theo, phục vụ đọc',
  ec_head: 'eventual consistency',
  ec_vi: 'nhất quán sau cùng = rồi sẽ khớp',
  ryw_head: 'read-your-writes',
  ryw_note: 'ghi xong → đọc ở Leader',
  cost_head: 'Giá',
  cost_note: 'leader gánh mọi lệnh ghi',
  differs_head: 'Khác với làng',
  differs_a: 'thường rất nhanh —',
  differs_b: 'nhưng không bằng 0,',
  differs_c: 'và có thể tụt xa khi quá tải',
  closing_line: 'Chép nhiều bản thì dễ. Làm cho mọi bản nói cùng một điều mới khó.',
  next_ep: 'Tập sau: Sổ chính ngập nước',
  outro_line: 'Follow kênh và ấn thích để không bỏ lỡ video mới!',
  disclaimer_fiction: 'Làng Đình Sinh là làng hư cấu.',
  disclaimer_tts: 'Giọng đọc được tạo bằng TTS.',
};
TXT.differs_label = TXT.differs_head + ': ' + TXT.differs_a + ' ' + TXT.differs_b + ' ' + TXT.differs_c;   // the script's one string, printed in three parts
{ // the closing cartouche is one variable printed in two parts (cut at the first ". ")
  const i = TXT.closing_line.indexOf('. ');
  TXT.closing_a = TXT.closing_line.slice(0, i + 1); TXT.closing_b = TXT.closing_line.slice(i + 2);
}

// Cue times (absolute seconds on the final timeline). Comment: what it is pinned to (pause from silencedetect / word onset from words.json).
export const Q = {
  // sheet changes, all inside the 0.30 s gaps between beats (S -> R2 -> T -> U -> R56 are slides; R56 changes from B5 to B6 inside one sheet)
  slide12: [2.50, 2.76], slide23: [8.26, 8.50], slide34: [12.40, 12.64], slide45: [17.40, 17.66],
  flipA: [33.44, 33.94], flipAmid: 33.62, mo1: 33.62,          // collapse 33.44-33.62 (in the gap 33.50-33.80 between beats 6 and 7), the one mõ at 33.62, open 33.64-33.94
  flipB: [69.40, 69.90], flipBmid: 69.58,                       // collapse 69.40-69.58, open 69.60-69.90
  slide1314: [73.30, 73.56], rinse: [75.80, 76.28],
  // B1 (0-2.48): "Sáng trả nợ rồi." 0-0.87 ; pause ; "Chiều, sổ vẫn bảo còn nợ." 1.27-2.33 (sổ 1.54, còn nợ 2.06)
  printY: [0.0, 0.35], printR: [0.2, 0.55], printG: [0.35, 0.7],
  hookPlaque: [0.15, 0.45], hookStamp: [0.45, 0.70], recStamp: [0.55, 0.75], fingerPt: [1.30, 1.55], owePrint: [1.65, 1.95],
  // B2 (2.78-8.22; v2.2, silencedetect on the new beat_02: pauses 3.29-3.63, 4.73-5.14, 7.14-7.38): "Làng Đình Sinh," -3.29 ; "năm ấy có một nghìn người" 3.63-4.73 ; "Sổ nợ giờ có ba bản:" 5.14-6.2 ; "nhà ông Lành," 6.40-6.8 ; "ở đình," 6.82-7.14 ; "và nhà cụ Bá." 7.38-8.07
  villagePlaque: [2.84, 3.14], villageOff: 8.18, farIn: [3.70, 4.10], tagIn: [5.92, 6.22],
  house1: [6.30, 6.70], house2: [6.74, 7.14], house3: [7.30, 7.70], camRun: [7.62, 8.18],
  // B3 (8.52-12.36): "Lúc ít việc:" -9.00 ; "tối nào Cam cũng chép kịp." 9.43-10.50 ; "Sáng ra," 10.81-11.29 ; "ba bản như một." 11.46-12.22
  headIdle: [8.60, 8.90], dip3: [9.53, 9.88, 10.23], newLine3: 10.03, lampSteps: [10.56, 10.70, 10.84], panelWipe: [10.90, 11.20],
  sun3: [11.13, 11.43], book3: [11.48, 11.74, 11.98], dots3: [12.06, 12.26],
  // B4 (12.66-17.38; v2.2, silencedetect on the new beat_04: pauses 13.45-13.78, 14.62-15.17, 16.30-16.56): "Lúc một nghìn người:" -13.45 ; "trang mới chất thành chồng." 13.78-14.62 ; "Bản ở đình chậm nửa ngày," 15.17-16.30 ; "có hôm cả ngày." 16.56-17.20
  headBusy: [12.74, 13.04], heap4: [13.23, 14.03, 14.68], cards4: [15.13, 15.43], addLine4: [15.63, 16.03, 16.43], bracket4: [16.63, 16.93], sun4: [15.53, 16.13, 16.73],
  // B5 (17.68-24.64): S1 "Bà Hai trả nợ ở nhà ông Lành." -18.90 ; S2 "Chiều ra đình tra: vẫn còn nợ." 19.39-20.74 ; S3a "Người khác thấy thế," 21.08-21.76 ; S3b "ghi luôn vào bản ở đình." 22.10-23.00 ; S4 "Thế là ba cuốn lệch nhau thật." 23.34-24.45
  headConflict: [17.76, 18.06], chars5: [17.83, 18.18], recStamp5: [18.50, 18.68], walk5: [19.13, 19.63], point5: [20.03, 20.28],
  dan5: [20.98, 21.33], dip5: [22.13, 22.43, 22.73], tally5: 22.38, charsOut5: [23.16, 23.38],
  icons5: [23.42, 23.66], cards5: [23.73, 24.03, 24.33], bracket5: [24.46, 24.73], out5: [24.76, 24.94],
  // B6 (24.94-33.50): "Ông Lành ra luật:" -25.60 ; "chỉ sổ chính nhà ông được ghi." 25.93-26.97 ; "Hai bản kia chép theo, chỉ để tra." 27.36-28.74 ; "Ai vừa trả nợ thì tra ngay ở sổ chính." 29.25-30.87 ; "Cái giá:" 31.17-31.59 ; "trước nhà ông Lành, hàng người lại dài ra." 31.74-33.50
  headRule: [25.02, 25.32], lanh6: [25.03, 25.38], signPen: [25.98, 26.10, 26.22], bold6: [26.38, 26.63],
  signEye: [27.38, 27.50, 27.62], copyArr6: [27.93, 28.33], chipRead: [28.28, 28.58], chipReadOff: 31.08,
  ba6: [29.18, 29.53], dotArr6: [29.63, 29.98], check6: [30.43, 30.63], chipCost: [31.26, 31.56], queue6: [31.68, 31.98, 32.28, 32.58, 32.88],
  // B7 (33.80-38.44): "Trong hệ thống," -34.68 ; "khoảng chậm của bản ở đình" 34.40-35.58 ; "gọi là" 35.56-36.08 ; "replication lag" 36.26-37.06 ; pause ; "độ trễ sao chép" 37.65-38.44
  lagPlaque: [34.08, 34.38], subLag: 37.65, box7: [34.23, 34.48], rep7: [34.46, 34.71], arr7: [34.73, 34.98], cam7: [35.13, 35.43, 35.73, 36.03], hour7: [35.30, 35.58], ring7: [36.26, 37.03], out7: [38.44, 38.68],
  // B8 (38.74-45.38): "Luật của ông Lành có tên:" -39.81 ; "leader–follower." 40.08-40.99 ; "Một máy chính nhận mọi lệnh ghi." 41.62-42.84 ; "Các máy theo chép lại," 43.20-44.10 ; "và trả lời câu hỏi đọc." 44.33-45.23
  lfPlaque: [38.82, 39.12], split8: [40.08, 40.33], fol8: [40.30, 40.56, 40.74], relabel8: [40.10, 40.40], client8: [41.63, 41.88], wr8: [41.83, 42.06], pen8: 42.08, frame8: [42.18, 42.63], chipLeader: [42.38, 42.68],
  copy8: [43.26, 43.66], chipFollower: [43.88, 44.18], rd8: [44.53, 44.78], q8t: 44.83, out8: [45.40, 45.66],
  // B9 (45.68-53.36): "Đọc ở máy theo có thể ra số cũ." -47.40 ; "Nhưng nếu thôi ghi mới," 48.01-49.04 ; "sớm muộn mọi bản sẽ khớp:" 49.30-50.44 ; "nhất quán sau cùng" 50.81-51.65 ; "eventual consistency" 51.91-53.18
  ecPlaque: [45.76, 46.06], writeN: [45.93, 46.08, 46.23], copyN: [46.08, 46.23, 46.38], rd9: [46.13, 46.98], ringOld: [46.63, 47.08], ringOldOff: 47.78,
  penDown: [48.08, 48.38, 48.68], dashW: 48.73, catchN: [49.58, 49.98, 50.38], bracket9: [50.88, 51.28], chipEc: [51.73, 52.03], out9: [53.48, 53.66],
  // B10 (53.66-58.86): "Còn ai vừa ghi thì phải thấy ngay điều mình ghi" 53.78-55.58 ; "read-your-writes." 55.98-56.68 ; "Cách đơn giản," 57.20-57.68 ; "đọc lại ở máy chính." 57.90-58.86
  rywPlaque: [53.74, 54.04], ghost10: [54.23, 54.48], client10: [54.18, 54.78], wr10: [54.83, 55.08], pen10: 55.13, chipRyw: [56.23, 56.58], rd10: [57.88, 58.18], nudge10: [58.23, 58.73], check10: [58.63, 58.83], out10: [58.88, 59.12],
  // B11 (59.16-61.56): "Cái giá:" -59.55 ; "mọi lệnh ghi vẫn dồn vào một máy." 60.00-61.32
  costPlaque: [59.23, 59.53], queue11: [59.63, 60.13, 60.63], frame11: [59.98, 60.33], chipCost11: [60.28, 60.58], out11: [61.60, 61.84],
  // B12 (61.86-69.46): "Khác với làng ở chỗ: máy chép tự động," -63.40 ; "thường rất nhanh." 63.67-64.31 ; "Nhưng máy theo mà yếu hay quá tải thì vẫn tụt lại xa —" 65.10-67.32 ; "và nhanh đến mấy cũng chưa phải ngay lập tức." 67.78-69.28
  differsPlaque: [61.94, 62.24], run12: [62.28, 69.28], shrink12: [62.63, 63.03, 63.43], chipA: [62.78, 63.08], heap12: [65.23, 65.73, 66.23], big12: [65.23, 65.73, 66.23], chipB: [65.48, 65.78], ring12: [66.28, 66.68], pulse12: [68.18, 68.78], chipC: [67.98, 68.28],
  // B13 (69.76-73.28): "Chép nhiều bản thì dễ." -70.68 ; "Làm cho mọi bản nói cùng một điều mới khó." 71.27-73.08
  closingA: [69.98, 70.28], closingB: [71.28, 71.58], seal13: [72.38, 72.63], closingOff: 73.40,
  // B14 (73.58-75.74): "Nhưng rồi…" -73.99 ; "lụt về," 74.36-74.88 ; "nhà ông Lành ngập." 75.01-75.74
  nextPlaque: [73.66, 73.96], houseF: [73.78, 74.18], water: [74.43, 74.88, 75.33],
  // wash to paper in the silence 75.74-76.34 ; then the outro beat 76.34-78.66 with the seal and both disclaimers
  sealEnd: [76.34, 76.54], disclaim: [76.34, 76.69], subOutroOff: 78.76,
};

// ---- sound events (foley + cues), exported through window.EV for mix.py ----
export function events() {
  const E = [], add = (t, type, o = {}) => { if (t != null && isFinite(t)) E.push({ t: +t.toFixed(3), type, ...o }); };
  // B1: silence for 0.1 s, then a zither note (mix.py); paper as the colours land; the seal (woodblock thump, not mõ); the brush
  add(0.05, 'baren', { d: .45, v: .7 }); add(0.35, 'block', { v: .4 });
  add(Q.hookPlaque[0], 'slip', { v: .8 }); add(Q.hookStamp[0], 'seal', { v: .9 }); add(Q.recStamp[0], 'seal', { v: .7 });
  add(Q.fingerPt[0], 'tach', { v: .45 }); add(Q.owePrint[0], 'pen', { d: .5, v: .5 });
  // B2: wind in the bamboo; the village cartouche; roofs; books; Cam
  add(Q.slide12[0], 'scroll', { d: .26, v: .45 });
  add(2.9, 'wind', { d: 5.5, v: .35 }); add(Q.villagePlaque[0], 'slip', { v: .7 }); add(Q.villagePlaque[1] + .1, 'seal', { v: .6 });
  add(Q.farIn[0], 'tach', { v: .4 }); add(Q.tagIn[0], 'tach', { v: .7 });
  [Q.house1, Q.house2, Q.house3].forEach(w => { add(w[0], 'block', { v: .5 }); add(w[0] + .12, 'paper', { v: .4 }); });
  add(Q.camRun[0], 'steps', { d: .6, v: .25 });
  // B3: the night; the brush; the lamp is blown out; the morning
  add(Q.slide23[0], 'scroll', { d: .26, v: .45 });
  add(Q.headIdle[0], 'slip', { v: .7 }); Q.dip3.forEach(t => add(t, 'pen', { d: .5, v: .4 })); add(Q.newLine3, 'paper', { v: .4 });
  Q.lampSteps.forEach((t, i) => add(t, 'tach', { v: .3 - .05 * i })); add(Q.lampSteps[0] - .05, 'wind', { d: .6, v: .3 });
  add(Q.panelWipe[0], 'wash', { d: .3, v: .35 }); add(Q.sun3[0], 'tach', { v: .4 }); Q.book3.forEach(t => { add(t, 'block', { v: .45 }); add(t + .06, 'paper', { v: .3 }); });
  add(Q.dots3[0], 'dull', { v: .5 });
  // B4: murmur, pages piling, the sun goes down
  add(Q.slide34[0], 'scroll', { d: .26, v: .45 });
  add(Q.headBusy[0], 'slip', { v: .7 }); add(12.78, 'crowd', { d: 3.6, v: .45 });
  Q.heap4.forEach((t, i) => { add(t, 'fall', { v: .4 + .08 * i }); add(t + .05, 'paper', { v: .4 }); });
  add(Q.cards4[0], 'block', { v: .5 }); Q.addLine4.forEach(t => add(t, 'tach', { v: .5 })); add(Q.bracket4[0], 'dull', { v: .6 }); Q.sun4.forEach(t => add(t, 'tach', { v: .25 }));
  // B5: the receipt is stamped, the angry frown, the pen, three books out of step
  add(Q.slide45[0], 'scroll', { d: .26, v: .45 });
  add(Q.headConflict[0], 'slip', { v: .7 }); add(17.63, 'crowd', { d: 2.4, v: .35 }); add(Q.chars5[0], 'paper', { v: .4 });
  add(Q.recStamp5[0], 'seal', { v: .8 }); add(Q.walk5[0], 'steps', { d: .6, v: .22 }); add(Q.point5[0], 'tach', { v: .45 });
  add(Q.dan5[0], 'steps', { d: .5, v: .2 }); Q.dip5.forEach(t => add(t, 'pen', { d: .4, v: .4 })); add(Q.tally5, 'tach', { v: .6 });
  add(Q.icons5[0], 'paper', { v: .4 }); Q.cards5.forEach((t, i) => { add(t, 'tach', { v: .4 }); add(t + .08, 'tach', { v: .3 + .05 * i }); });
  add(Q.bracket5[0], 'dull', { v: .75 });
  // B6: the law, the signs, the line of people
  add(Q.headRule[0], 'slip', { v: .7 }); add(25.08, 'wind', { d: 4.5, v: .22 }); add(Q.lanh6[0], 'paper', { v: .4 });
  Q.signPen.forEach((t, i) => add(t, 'dull', { v: .35 + .12 * i })); add(Q.bold6[0], 'tach', { v: .45 });
  Q.signEye.forEach((t, i) => add(t, 'dull', { v: .3 + .1 * i })); Q.copyArr6.forEach(t => add(t, 'tach', { v: .5 })); add(Q.chipRead[0], 'slip', { v: .5 });
  add(Q.ba6[0], 'paper', { v: .35 }); add(Q.dotArr6[0], 'tach', { v: .35 }); add(Q.check6[0], 'lock', { v: .6 });
  add(Q.chipCost[0], 'slip', { v: .55 }); Q.queue6.forEach((t, i) => { add(t, 'steps', { d: .35, v: .18 + .02 * i }); });
  // B6 -> B7: the one mõ, then the paper is turned
  add(Q.flipA[0], 'flip', { d: .75, v: .8 }); add(Q.mo1, 'mo', { v: 1 });
  // B7
  add(Q.lagPlaque[0], 'slip', { v: .8 }); add(Q.lagPlaque[1] + .1, 'seal', { v: .9 });
  add(Q.box7[0], 'tach', { v: .5 }); add(Q.rep7[0], 'tach', { v: .5 }); add(Q.arr7[0], 'tach', { v: .5 });
  Q.cam7.forEach((t, i) => add(t, 'tach', { v: .25 })); add(Q.hour7[0], 'paper', { v: .4 });
  for (let i = 0; i < 4; i++) add(Q.hour7[1] + .3 + i * .5, 'pulse', { v: .25 });
  add(Q.ring7[0], 'tach', { v: .4 }); add(Q.ring7[0] + .5, 'tach', { v: .35 }); add(Q.subLag, 'slip', { v: .5 });
  // B8
  add(Q.out7[0], 'wash', { d: .3, v: .4 });
  add(Q.lfPlaque[0], 'slip', { v: .7 }); add(Q.split8[0], 'block', { v: .6 }); Q.fol8.forEach(t => add(t, 'tach', { v: .45 })); add(Q.relabel8[0], 'paper', { v: .3 });
  add(Q.client8[0], 'tach', { v: .45 }); add(Q.wr8[0], 'pen', { d: .4, v: .45 }); add(Q.frame8[0], 'dull', { v: .75 }); add(Q.chipLeader[0], 'slip', { v: .5 });
  Q.copy8.forEach(t => add(t, 'tach', { v: .5 })); add(Q.chipFollower[0], 'slip', { v: .5 }); add(Q.rd8[0], 'tach', { v: .45 }); add(Q.q8t, 'tach', { v: .3 });
  // B9
  add(Q.out8[0], 'wash', { d: .3, v: .4 });
  add(Q.ecPlaque[0], 'slip', { v: .7 }); Q.writeN.forEach(t => add(t, 'tach', { v: .4 })); Q.copyN.forEach(t => add(t, 'tach', { v: .3 })); add(Q.rd9[0], 'tach', { v: .4 });
  add(Q.ringOld[0], 'dull', { v: .5 }); Q.penDown.forEach(t => add(t, 'dull', { v: .3 })); add(Q.dashW, 'tach', { v: .3 });
  Q.catchN.forEach(t => add(t, 'tach', { v: .45 })); add(Q.bracket9[0], 'dull', { v: .7 }); add(Q.chipEc[0], 'slip', { v: .5 });
  // B10
  add(Q.out9[0], 'wash', { d: .2, v: .35 });
  add(Q.rywPlaque[0], 'slip', { v: .7 }); add(Q.ghost10[0], 'paper', { v: .3 }); add(Q.client10[0], 'tach', { v: .4 }); add(Q.wr10[0], 'pen', { d: .4, v: .45 });
  add(Q.chipRyw[0], 'slip', { v: .5 }); add(Q.rd10[0], 'dull', { v: .55 }); add(Q.nudge10[0], 'tach', { v: .3 }); add(Q.check10[0], 'lock', { v: .5 });
  // B11
  add(Q.out10[0], 'wash', { d: .24, v: .35 });
  add(Q.costPlaque[0], 'slip', { v: .7 }); Q.queue11.forEach(t => add(t, 'paper', { v: .4 })); add(Q.frame11[0], 'dull', { v: .75 }); add(Q.chipCost11[0], 'slip', { v: .5 });
  // B12
  add(Q.out11[0], 'wash', { d: .24, v: .35 });
  add(Q.differsPlaque[0], 'slip', { v: .7 });
  for (let i = 0; i < 9; i++) add(Q.run12[0] + i * .12, 'tach', { v: .2 });
  Q.shrink12.forEach(t => add(t, 'tach', { v: .3 })); add(Q.chipA[0], 'slip', { v: .45 });
  Q.heap12.forEach(t => { add(t, 'fall', { v: .35 }); }); add(Q.chipB[0], 'slip', { v: .45 }); add(Q.ring12[0], 'dull', { v: .6 });
  Q.pulse12.forEach(t => add(t, 'pulse', { v: .35 })); add(Q.chipC[0], 'slip', { v: .45 });
  // B13: the sheet is turned back, the cartouche, the seal
  add(Q.flipB[0], 'flip', { d: .75, v: .8 });
  add(Q.closingA[0], 'slip', { v: .6 }); add(Q.closingB[0], 'slip', { v: .5 }); add(Q.seal13[0], 'seal', { v: 1.1 }); add(70.08, 'crowd', { d: 2.8, v: .28 });
  // B14: slide to the teaser, the water rises
  add(Q.slide1314[0], 'scroll', { d: .26, v: .5 }); add(Q.nextPlaque[0], 'slip', { v: .7 }); add(Q.houseF[0], 'paper', { v: .5 });
  Q.water.forEach((t, i) => { add(t, 'water', { d: .8, v: .35 + .1 * i }); });
  // outro: the blank sheet, the seal and the two lines
  add(Q.rinse[0], 'wash', { d: .6, v: .7 }); add(Q.sealEnd[0], 'seal', { v: 1.25 }); add(Q.disclaim[0], 'slip', { v: .6 });
  return E;
}
