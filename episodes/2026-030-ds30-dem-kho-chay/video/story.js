// ds30 "Đêm kho lương cháy" (finale of season 1) — timeline (single source of truth for picture, subtitles, SRT and sound events).
//
// HOW THE TIMES WERE FIXED (same method as ds05-ds25):
//  1. Beat starts/durations: assets/audio/vo.vi/vo.json (symlinked as ./vo.json), TTS of script v2.1 (VieNeu-TTS v3 Turbo, Thanh Bình).
//     The VO is placed at 0.00 s and never cut or stretched. Beat 16 is the fixed series outro ("Follow kênh và ấn thích để không bỏ lỡ video mới!"),
//     kind "outro", 82.40-84.72 s. The picture ends at 2088 frames = 87.000 s (tail 2.28 s after the outro).
//  2. Inside a beat the storyboard only had syllable-proportional estimates. They were replaced by measurements on the real audio:
//     `ffmpeg silencedetect=noise=-38dB:d=0.1` (and -30 dB / 0.05 s for the long beats 6, 10, 12, 13, 14) on each beat_XX.wav gives every real pause; the phrase between two
//     pauses is placed by those pauses (inside a phrase the words are placed in proportion to their syllables). Values below are absolute seconds on the final timeline:
//     measurements of this one TTS take; regenerate the VO -> redo them.
//  3. Nothing here was checked by ear; a human listen is still required (QA). "backup", "disaster recovery", "replica", "RPO", "RTO" are English words in a Vietnamese voice
//     ("RPO"/"RTO" are read "ar-pi-ô"/"ar-ti-ô" through series/dinh-sinh/pronunciation.tsv); "point-in-time backup", "offsite", "restore", "database" are shown, not spoken.

export const FPS = 24;
export const DUR = 2088 / 24;       // 87.000 s = 2088 frames; VO ends 84.72, the tail after the outro is 2.28 s
export const VO_END = 84.72;
export const q8 = t => Math.floor(t * 8 + 1e-6) / 8;
export const q12 = t => Math.floor(t * 12 + 1e-6) / 12;

const VO = await (await fetch('vo.json')).json();
export const BEAT = {};            // BEAT[n] = {t0, t1, text}
for (const b of VO.beats) BEAT[b.beat] = { t0: b.start, t1: +(b.start + b.duration).toFixed(3), text: b.text };

// Subtitles: text copied from vo.json (chunks cut at punctuation or in a real pause), boundaries sit in the measured pauses. [t0, t1]
const sub = (id, beat, a, b, text) => ({ id, beat, t0: a, t1: b, text });
export const SUBS = [
  sub('sub_b1a', 1, 0.10, 1.60, 'Làng có hai cuốn sổ kho…'),
  sub('sub_b1b', 1, 1.90, 3.30, 'và cả hai cháy trong một đêm.'),
  sub('sub_b2a', 2, 3.62, 5.72, 'Làng Đình Sinh, năm ấy có mười nghìn người.'),
  sub('sub_b2b', 2, 6.02, 7.20, 'Sổ kho có một bản chép,'),
  sub('sub_b2c', 2, 7.28, 8.80, 'cất ở gian đình, cạnh kho.'),
  sub('sub_b3a', 3, 9.08, 10.40, 'Ngày thường: rách một trang,'),
  sub('sub_b3b', 3, 10.56, 11.74, 'mở bản chép là xong.'),
  sub('sub_b4a', 4, 12.02, 13.92, 'Đêm ấy, kho cháy, lửa bén sang gian đình.'),
  sub('sub_b4b', 4, 14.30, 16.40, 'Sổ chính, bản chép — cháy cả.'),
  sub('sub_b5a', 5, 16.72, 18.86, 'Sáng ra, không ai biết kho còn bao nhiêu,'),
  sub('sub_b5b', 5, 18.98, 19.86, 'ai đã nhận gạo.'),
  sub('sub_b6a', 6, 20.14, 22.38, 'Cụ Bá lập lệ: mười ngày chép một bản sao,'),
  sub('sub_b6b', 6, 22.50, 23.30, 'cất ở làng bên.'),
  sub('sub_b6c', 6, 23.72, 26.00, 'Mất tối đa mười ngày ghi chép; ba ngày phải mở lại kho.'),
  sub('sub_b6d', 6, 26.28, 27.80, 'Mỗi mùa, thử dựng lại sổ.'),
  sub('sub_b6e', 6, 28.02, 29.64, 'Cái giá: tốn công, tốn đường —'),
  sub('sub_b6f', 6, 29.76, 31.20, 'mười ngày cuối vẫn có thể mất.'),
  sub('sub_b7a', 7, 31.62, 32.92, 'Trong hệ thống, đây là backup'),
  sub('sub_b7b', 7, 33.00, 34.52, 'và disaster recovery —'),
  sub('sub_b7c', 7, 34.60, 36.80, 'sao lưu, và khôi phục sau thảm hoạ.'),
  sub('sub_b8a', 8, 37.06, 39.84, 'Bản chép chạy theo sổ chính là replica — không phải backup.'),
  sub('sub_b8b', 8, 40.12, 41.34, 'Ghi nhầm, xoá nhầm,'),
  sub('sub_b8c', 8, 41.46, 43.08, 'sớm muộn replica cũng chép theo,'),
  sub('sub_b8d', 8, 43.20, 44.60, 'thường trước khi kịp phát hiện.'),
  sub('sub_b8e', 8, 44.82, 46.30, 'Để cùng chỗ thì hỏng cùng lúc.'),
  sub('sub_b9a', 9, 46.56, 48.20, 'Backup là bản sao theo từng thời điểm,'),
  sub('sub_b9b', 9, 48.40, 50.28, 'cất đủ xa để không chung một tai hoạ.'),
  sub('sub_b10a', 10, 50.54, 52.80, 'RPO: được phép mất tối đa bao nhiêu dữ liệu,'),
  sub('sub_b10b', 10, 53.08, 54.10, 'tính từ bản sao cuối.'),
  sub('sub_b10c', 10, 54.42, 55.98, 'RTO: ngừng tối đa bao lâu.'),
  sub('sub_b10d', 10, 56.10, 58.40, 'Sao lưu càng thưa, càng khó giữ RPO nhỏ.'),
  sub('sub_b11a', 11, 58.68, 59.60, 'Phải thử khôi phục thật.'),
  sub('sub_b11b', 11, 60.06, 61.10, 'Không ai cần bản sao —'),
  sub('sub_b11c', 11, 61.24, 62.40, 'người ta cần mở lại được.'),
  sub('sub_b12a', 12, 62.66, 63.46, 'Khác với làng ở chỗ:'),
  sub('sub_b12b', 12, 63.88, 65.46, 'máy có thể sao lưu gần như liên tục.'),
  sub('sub_b12c', 12, 65.90, 67.56, 'Nhưng dữ liệu hỏng hay xoá nhầm thì vẫn phải lùi về'),
  sub('sub_b12d', 12, 67.78, 69.76, 'một mốc trước lúc hỏng —'),
  sub('sub_b12e', 12, 70.18, 71.72, 'và dựng lại luôn tốn thời gian.'),
  // beat 13 is shown as the vermilion cartouche (closing_line) instead of a subtitle slip: 72.28-75.52
  sub('sub_b14a', 14, 75.84, 77.10, 'Từ năm mươi đến mười nghìn người:'),
  sub('sub_b14b', 14, 77.20, 78.90, 'mỗi lần làng lớn, một chuyện mới.'),
  sub('sub_b15', 15, 79.28, 81.82, 'Nhưng rồi… làng bắt đầu buôn bán với các làng khác…'),
  sub('sub_outro', 16, 82.40, 84.80, 'Follow kênh và ấn thích để không bỏ lỡ video mới!'),
];

// On-screen text variables (VI). Copied from the script column "On-screen" (only the pieces the script gives).
export const TXT = {
  hook_text: 'Hai cuốn sổ kho — cháy trong một đêm',
  village_head: 'Làng Đình Sinh · 10.000 người',
  copy_a: 'Sổ kho → Bản chép',
  copy_b: '(gian đình, cạnh kho)',
  normal_head: 'Ngày thường — có bản chép là yên tâm',
  night_head: 'Đêm ấy — cháy cả hai',
  none_head: 'Không còn sổ nào',
  rule1_head: 'Bản sao 10 ngày/lần',
  rule1_sub: '→ cất ở làng bên',
  rule2_head: 'Mất tối đa 10 ngày',
  rule2_sub: 'Mở lại trong 3 ngày',
  rule3_head: 'Mỗi mùa',
  rule3_sub: 'thử dựng lại',
  back_head: 'BACKUP & DISASTER RECOVERY',
  back_sub: 'sao lưu · khôi phục sau thảm hoạ',
  lbl_db: 'database',
  lbl_replica: 'replica',
  neq_head: 'Replica ≠ Backup',
  pit_head: 'point-in-time backup',
  lbl_offsite: 'offsite',
  rpo_head: 'RPO / RTO',
  rpo_a: 'RPO', rpo_b: ' = mất tối đa bao nhiêu',
  rto_a: 'RTO', rto_b: ' = ngừng tối đa bao lâu',
  restore_head: 'Test restore',
  restore_sub: 'thử mở lại',
  lbl_restore: 'restore',
  differs_head: 'KHÁC VỚI LÀNG',
  differs_a: 'sao lưu gần như liên tục',
  differs_b: 'hỏng/xoá → lùi về mốc cũ',
  differs_c: 'khôi phục luôn tốn thời gian',
  closing_line: 'Bản sao chưa từng được thử mở lại chỉ là một niềm hy vọng.',
  season_head: 'Hết mùa 1',
  season_sub: '50 → 10.000 người',
  next_head: 'Mùa 2',
  next_sub: 'Làng bắt đầu buôn bán với các làng khác…',
  outro_line: 'Follow kênh và ấn thích để không bỏ lỡ video mới!',
  disclaimer_fiction: 'Làng Đình Sinh là làng hư cấu.',
  disclaimer_tts: 'Giọng đọc được tạo bằng TTS.',
};
// the closing cartouche is one variable printed in two lines (cut after "mở lại")
TXT.closing_1 = 'Bản sao chưa từng được thử mở lại'; TXT.closing_2 = 'chỉ là một niềm hy vọng.';

// Cue times (absolute seconds on the final timeline). Comment: what it is pinned to.
export const Q = {
  // sheet changes, all inside the 0.30 s gaps between beats (H -> S -> V -> N -> C -> G1 are slides), and inside the pauses of beat 6 (G1 -> G2 -> G3)
  slide12: [3.30, 3.56], slide23: [8.80, 9.06], slide34: [11.74, 12.00], slide45: [16.44, 16.70], slide56: [19.86, 20.12],
  slideG12: [23.44, 23.72], slideG23: [26.00, 26.28],
  flipA: [31.12, 31.62], flipAmid: 31.30, mo1: 31.30,            // collapse 31.12-31.30 (gap 31.18-31.48), the one mõ at 31.30, open 31.32-31.62
  flipB: [71.64, 72.14], flipBmid: 71.82,                         // collapse 71.64-71.82, open 71.84-72.14
  slideKR: [75.54, 75.80], slideRT: [78.96, 79.22], rinse: [81.84, 82.34],
  // B1 (0.14-3.10): "Làng có hai cuốn sổ kho…" 0.14-1.31 ; "và cả hai cháy trong một đêm." 1.95-3.10
  printY: [0.0, 0.35], printR: [0.2, 0.55], printG: [0.35, 0.7],
  hookPlaque: [0.15, 0.45], hookStamp: [0.45, 0.70], hookOff: 3.30,
  kho1: [0.20, 0.50], din1: [0.35, 0.65], lensK1: [0.50, 0.78], lensD1: [1.40, 1.68], fireK1: [0.85, 1.10, 1.35, 1.60], spark1: [1.55, 1.95], fireD1: [2.00, 2.20, 2.40],
  bookFireK1: 2.30, bookFireD1: 2.75, burnK1: [2.30, 2.60, 2.90], burnD1: [2.75, 3.00, 3.20],
  // B2 (3.72-8.59): "Làng Đình Sinh," 3.72-4.35 ; "năm ấy có mười nghìn người." 4.56-5.67 ; "Sổ kho có một bản chép," 6.06-7.04 ; "cất ở gian đình," 7.31-7.99 ; "cạnh kho." 8.13-8.59
  villagePlaque: [3.70, 4.00], villageOff: 6.04, popIn: [4.56, 4.86], copyCard: [6.06, 6.36], copyOff: 8.80,
  kho2: [3.70, 4.00], din2: [3.90, 4.20], tao2: [4.10, 4.40], street2: [4.60, 4.85, 5.10, 5.35], lensK2: [6.12, 6.42], lensD2: [7.31, 7.61], arrow2: [7.70, 8.00],
  // B3 (9.08-11.57): "Ngày thường:" 9.08-9.43 ; "rách một trang," 9.78-10.38 ; "mở bản chép là xong." 10.59-11.57
  normalPlaque: [9.12, 9.42], table3: [9.10, 9.40], tao3: [9.20, 9.50], sokho3: [9.50, 9.78], torn3: [9.90, 10.20], copy3: [10.62, 10.90], arrow3: [10.92, 11.14], tick3: [11.20, 11.45],
  // B4 (12.02-16.29): "Đêm ấy," -12.6 ; "kho cháy," -13.2 ; "lửa bén sang gian đình." 13.2-13.88 ; "Sổ chính," 14.35-14.85 ; "bản chép —" 14.99-15.42 ; "cháy cả." 15.93-16.29
  nightPlaque: [12.10, 12.40], bld4: [12.04, 12.30], fireK4: [12.60, 12.80, 13.00], fireD4: [13.30, 13.50, 13.70], tuan4: [12.90, 13.20], hands4: [13.95, 14.15, 14.35],
  lensK4: [14.30, 14.58], lensD4: [14.95, 15.23], ash4: [15.93, 16.25], burnK4: [14.35, 14.80, 15.30], burnD4: [14.99, 15.40, 15.80],
  // B5 (16.72-19.71): "Sáng ra," 16.72-17.21 ; "không ai biết kho còn bao nhiêu," 17.57-18.82 ; "ai đã nhận gạo." 19.02-19.71
  nonePlaque: [16.78, 17.08], ruin5: [16.74, 17.04], ash5: [17.00, 17.30], hai5: [17.60, 17.90], thiet5: [17.90, 18.20], qm5: [18.30, 18.55], sacks5: [19.05, 19.28, 19.50],
  // B6 (20.14-31.18)
  //   G1 : "Cụ Bá lập lệ:" 20.25-20.75 ; "mười ngày chép một bản sao," 21.13-22.32 ; "cất ở làng bên." 22.52-23.13
  rule1Plaque: [20.18, 20.48], rule1Off: 23.46, rule1Sub: 22.50, ba6: [20.22, 20.52], bank6: [20.30, 20.60], days6: [21.15, 21.27, 21.39, 21.51, 21.63, 21.75, 21.87, 21.99, 22.11, 22.23], hom6: [22.28, 22.52], carry6: [22.55, 23.40],
  //   G2 : "Mất tối đa mười ngày ghi chép;" 23.74-24.76 ; "ba ngày phải mở lại kho." 24.87-25.96
  rule2Plaque: [23.76, 24.06], rule2Off: 26.02, rule2Sub: 24.87, row10: [23.80, 24.10], brk10: [24.35, 24.65], flame10: [24.40, 24.60, 24.80], kho6: [24.90, 25.20], days3: [25.25, 25.45, 25.65], door6: [25.70, 25.95],
  //   G3 : "Mỗi mùa," 26.31-26.81 ; "thử dựng lại sổ." 27.05-27.72 ; "Cái giá:" 28.03-28.41 ; "tốn công," 28.5-28.87 ; "tốn đường —" 29.18-29.52 ; "mười ngày cuối vẫn có thể mất." 29.81-30.98
  rule3Plaque: [26.30, 26.60], rule3Off: 28.00, roof3: [26.30, 26.60], lanh3: [26.45, 26.75], tao3b: [26.55, 26.85], hom3: [26.75, 27.05], sweat3: [28.50, 28.80], road3: [29.15, 29.45], far3: [29.45, 29.75], page3: [29.85, 30.15], x3: [30.20, 30.50],
  // B7 (31.62-36.58): "Trong hệ thống," 31.48-32.03 ; "đây là backup" 32.32-32.87 ; "và disaster recovery" 33.02-34.39 ; "sao lưu," 34.61-35.12 ; "và khôi phục sau thảm hoạ." 35.47-36.58
  ghostOff: [31.30, 32.40], backPlaque: [31.70, 32.00], db7: [31.80, 32.10], lblDb: [32.00, 32.30], copy7: [32.45, 32.65, 32.85], arr7: [32.40, 32.62, 32.84], bolt7: [33.45, 33.75], ghostDb7: [33.80, 34.00], subIn7: 34.61, arrBack7: [35.50, 35.80], db7b: [35.85, 36.15], out8: 36.90,
  // B8 (37.06-46.10): "Bản chép chạy theo sổ chính là replica" 37.06-38.9 ; "— không phải backup." 39.12-39.70 ; "Ghi nhầm," 40.18-40.54 ; "xoá nhầm," 40.78-41.26 ; "sớm muộn replica cũng chép theo," 41.51-43.02 ; "thường trước khi kịp phát hiện." 43.25-44.27 ; "Để cùng chỗ thì hỏng cùng lúc." 44.86-46.10
  neqPlaque: [37.14, 37.44], main8: [37.20, 37.50], rep8: [37.65, 37.95], din8: [37.85, 38.15], lblRep: [38.15, 38.45], link8: [38.25, 38.55], x8a: [40.45, 40.75], gone8a: 40.85, flow8: [41.55, 41.85], x8b: [42.65, 42.95], gone8b: 43.05, glass8: [43.30, 43.60], ring8: [45.00, 45.30], out9: 46.38,
  // B9 (46.56-50.04): "Backup là bản sao theo từng thời điểm," 46.56-48.10 ; "cất đủ xa để không chung một tai hoạ." 48.46-50.04
  pitPlaque: [46.64, 46.94], db9: [46.70, 47.00], snaps9: [46.85, 47.20, 47.55], bridge9: [47.95, 48.25], chest9: [48.20, 48.50], lblOff: [48.55, 48.85], fire9: [49.50, 49.80], out10: 50.38,
  // B10 (50.54-58.23): "RPO:" 50.54-51.11 ; "được phép mất tối đa bao nhiêu dữ liệu," 51.34-52.73 ; "tính từ bản sao cuối." 53.15-54.02 ; "RTO:" 54.48-54.86 ; "ngừng tối đa bao lâu." 55.04-55.89 ; "Sao lưu càng thưa," 56.16-57.1 ; "càng khó giữ RPO nhỏ." 57.2-58.23
  axis10: [50.60, 50.90], boom10: [51.00, 51.30], rpoChip: [51.10, 51.40], last10: [53.15, 53.45], rpoBr: [53.45, 53.80], rto10: [54.50, 54.80], rtoBr: [54.85, 55.20], rtoChip: [55.00, 55.30], sparse10: [56.20, 57.80], out11: 58.50,
  // B11 (58.68-62.22): "Phải thử khôi phục thật." 58.68-59.52 ; "Không ai cần bản sao —" 60.12-61.04 ; "người ta cần mở lại được." 61.31-62.22
  restorePlaque: [58.75, 59.05], chest11: [58.85, 59.15], arrR11: [59.20, 59.50], db11: [59.55, 59.85], lblRestore: [59.60, 59.90], qm11: [60.30, 60.55], lit11: 61.40, tick11: [61.50, 61.80], out12: 62.55,
  // B12 (62.66-71.52): "Khác với làng ở chỗ:" 62.66-63.38 ; "máy có thể sao lưu gần như liên tục." 63.94-65.38 ; "Nhưng dữ liệu hỏng" 65.96-66.61 ; "hay xoá nhầm thì vẫn" 66.81-67.45 ; "phải lùi về một mốc trước lúc hỏng —" 67.85-69.68 ; "và dựng lại luôn tốn thời gian." 70.28-71.51
  diffPlaque: [62.74, 63.04], coarse12: [62.90, 63.15], strip12: [63.95, 64.80], chipA12: [64.00, 64.30], bad12: [66.00, 66.30], back12: [67.90, 68.30], good12: [68.80, 69.10], chipB12: [67.50, 67.80], glass12: [70.30, 70.60], chipC12: [70.40, 70.70],
  // B13 (72.14-74.68): "Bản sao chưa từng được thử mở lại" 72.0-73.7 ; "chỉ là một niềm hy vọng." 73.9-74.68
  closing1: [72.30, 72.58], closing2: [73.86, 74.14], closingOff: 75.52, seal13: [74.45, 74.65], tao13: [72.20, 72.50], kho13: [72.14, 72.44], hom13: [72.50, 72.80], bridge13: [72.60, 72.90],
  // B14 (75.82-78.74): "Từ năm mươi đến mười nghìn người:" 75.82-76.96 ; "mỗi lần làng lớn," 77.25-77.85 ; "một chuyện mới." 78.16-78.74 ; eleven pictures, one every 0.26 s
  seasonPlaque: [75.86, 76.16], seasonOff: 78.96, cells14: Array.from({ length: 11 }, (_, i) => +(75.92 + i * 0.26).toFixed(2)),
  // B15 (79.35-81.67): "Nhưng rồi…" 79.35-79.74 ; "làng bắt đầu buôn bán với các làng khác…" 80.11-81.67
  nextPlaque: [79.28, 79.58], nextOff: 81.82, vil15: [79.30, 79.60], roads15: [80.10, 80.30, 80.50, 80.70], far15: [80.40, 80.65, 80.90, 81.15], cart15: [80.95, 81.75],
  // wash to paper in the silence 81.80-82.40 ; then the outro beat 82.40-84.72 with the seal and both disclaimers
  sealEnd: [82.40, 82.60], disclaim: [82.40, 82.75], subOutroOff: 84.80,
};

// ---- sound events (foley + cues), exported through window.EV for mix.py ----
export function events() {
  const E = [], add = (t, type, o = {}) => { if (t != null && isFinite(t)) E.push({ t: +t.toFixed(3), type, ...o }); };
  // B1: silence for 0.1 s, then a zither note (mix.py); paper as the colours land; the plaque; the fire
  add(0.05, 'baren', { d: .45, v: .7 }); add(0.35, 'block', { v: .4 });
  add(Q.hookPlaque[0], 'slip', { v: .8 }); add(Q.hookStamp[0], 'seal', { v: .9 });
  add(0.6, 'fire', { d: 2.6, v: .6 }); add(Q.lensK1[0], 'paper', { v: .35 }); add(Q.lensD1[0], 'paper', { v: .35 }); add(Q.spark1[0], 'snap', { v: .3 });
  // B2: the village in daylight
  add(Q.slide12[0], 'scroll', { d: .26, v: .45 });
  add(Q.villagePlaque[0], 'slip', { v: .7 }); add(Q.villagePlaque[1] + .1, 'seal', { v: .6 }); add(Q.kho2[0], 'block', { v: .45 }); add(Q.din2[0], 'block', { v: .4 }); add(Q.tao2[0], 'paper', { v: .3 });
  add(4.4, 'crowd', { d: 2.0, v: .3 }); Q.street2.forEach(t => add(t, 'paper', { v: .25 }));
  add(Q.copyCard[0], 'slip', { v: .6 }); add(Q.lensK2[0], 'paper', { v: .35 }); add(Q.lensD2[0], 'paper', { v: .35 }); add(Q.arrow2[0], 'pen', { d: .3, v: .3 });
  // B3: an ordinary day: a page torn, the copy opened
  add(Q.slide23[0], 'scroll', { d: .26, v: .45 });
  add(Q.normalPlaque[0], 'slip', { v: .7 }); add(Q.table3[0], 'block', { v: .4 }); add(Q.tao3[0], 'paper', { v: .3 }); add(Q.sokho3[0], 'block', { v: .35 });
  add(Q.torn3[0], 'rip', { d: .4, v: .5 }); add(Q.copy3[0], 'block', { v: .4 }); add(Q.arrow3[0], 'pen', { d: .3, v: .3 }); add(Q.tick3[0], 'tach', { v: .4 });
  // B4: the night of the fire
  add(Q.slide34[0], 'scroll', { d: .26, v: .45 });
  add(Q.nightPlaque[0], 'slip', { v: .7 }); add(Q.bld4[0], 'block', { v: .4 }); add(12.5, 'fire', { d: 3.8, v: .75 });
  Q.fireK4.forEach(t => add(t, 'thud', { v: .25 }));
  for (let i = 0; i < 6; i++) add(Q.tuan4[0] + i * .22, 'dull', { v: .55 });
  for (let i = 0; i < 6; i++) add(13.9 + i * .1, 'dull', { v: .35 + i * .08 });
  Q.hands4.forEach(t => add(t, 'wet', { v: .3 })); add(Q.lensK4[0], 'paper', { v: .35 }); add(Q.lensD4[0], 'paper', { v: .35 }); add(Q.ash4[0], 'wash', { d: .35, v: .35 });
  // B5: the morning after
  add(Q.slide45[0], 'scroll', { d: .26, v: .45 });
  add(Q.nonePlaque[0], 'slip', { v: .7 }); add(Q.ruin5[0], 'block', { v: .35 }); add(Q.ash5[0], 'wet', { v: .3 }); add(Q.hai5[0], 'paper', { v: .3 }); add(Q.thiet5[0], 'paper', { v: .3 });
  add(Q.qm5[0], 'tach', { v: .3 }); Q.sacks5.forEach(t => add(t, 'tach', { v: .25 })); add(17.0, 'wind', { d: 2.6, v: .25 });
  // B6: Cụ Bá's rule: three sheets
  add(Q.slide56[0], 'scroll', { d: .26, v: .45 });
  add(Q.rule1Plaque[0], 'slip', { v: .7 }); add(Q.ba6[0], 'paper', { v: .3 }); add(Q.bank6[0], 'block', { v: .4 }); Q.days6.forEach(t => add(t, 'tach', { v: .22 })); add(Q.hom6[0], 'block', { v: .45 }); add(Q.rule1Sub, 'slip', { v: .4 }); add(Q.carry6[0], 'steps', { d: .8, v: .12 });
  add(Q.slideG12[0], 'scroll', { d: .26, v: .45 });
  add(Q.rule2Plaque[0], 'slip', { v: .7 }); add(Q.row10[0], 'block', { v: .4 }); add(Q.brk10[0], 'pen', { d: .3, v: .3 }); add(Q.flame10[0], 'snap', { v: .3 }); add(Q.rule2Sub, 'slip', { v: .4 });
  add(Q.kho6[0], 'block', { v: .4 }); Q.days3.forEach(t => add(t, 'tach', { v: .3 })); add(Q.door6[0], 'lock', { v: .5 });
  add(Q.slideG23[0], 'scroll', { d: .26, v: .45 });
  add(Q.rule3Plaque[0], 'slip', { v: .7 }); add(Q.roof3[0], 'block', { v: .4 }); add(Q.lanh3[0], 'paper', { v: .3 }); add(Q.tao3b[0], 'paper', { v: .3 }); add(Q.hom3[0], 'block', { v: .4 });
  add(26.9, 'pen', { d: .9, v: .25 }); add(Q.sweat3[0], 'drip', { v: .25 }); add(Q.road3[0], 'paper', { v: .3 }); add(Q.far3[0], 'steps', { d: .8, v: .1 }); add(Q.page3[0], 'paper', { v: .3 }); add(Q.x3[0], 'dull', { v: .6 });
  // B6 -> B7: the one mõ, then the paper is turned
  add(Q.flipA[0], 'flip', { d: .75, v: .8 }); add(Q.mo1, 'mo', { v: 1 });
  // B7
  add(Q.backPlaque[0], 'slip', { v: .8 }); add(Q.backPlaque[1] + .1, 'seal', { v: .9 }); add(Q.db7[0], 'block', { v: .45 }); add(Q.lblDb[0], 'slip', { v: .4 });
  Q.copy7.forEach(t => add(t, 'block', { v: .35 })); Q.arr7.forEach(t => add(t, 'pen', { d: .3, v: .25 })); add(Q.bolt7[0], 'dull', { v: .7 }); add(Q.ghostDb7[0], 'wash', { d: .3, v: .25 });
  add(Q.subIn7, 'slip', { v: .4 }); add(Q.arrBack7[0], 'pen', { d: .3, v: .3 }); add(Q.db7b[0], 'block', { v: .45 });
  // B8
  add(Q.out8, 'wash', { d: .3, v: .35 });
  add(Q.neqPlaque[0], 'slip', { v: .7 }); add(Q.main8[0], 'block', { v: .45 }); add(Q.rep8[0], 'block', { v: .45 }); add(Q.din8[0], 'paper', { v: .3 }); add(Q.lblRep[0], 'slip', { v: .4 }); add(Q.link8[0], 'pen', { d: .3, v: .3 });
  add(Q.x8a[0], 'dull', { v: .6 }); add(Q.flow8[0], 'pen', { d: .3, v: .3 }); add(Q.x8b[0], 'dull', { v: .6 }); add(Q.glass8[0], 'tach', { v: .4 }); add(Q.ring8[0], 'snap', { v: .55 });
  // B9
  add(Q.out9, 'wash', { d: .3, v: .35 });
  add(Q.pitPlaque[0], 'slip', { v: .7 }); add(Q.db9[0], 'block', { v: .4 }); Q.snaps9.forEach(t => add(t, 'tach', { v: .35 })); add(Q.bridge9[0], 'block', { v: .4 }); add(Q.chest9[0], 'block', { v: .45 }); add(Q.lblOff[0], 'slip', { v: .4 }); add(Q.fire9[0], 'snap', { v: .45 });
  // B10
  add(Q.out10, 'wash', { d: .3, v: .35 });
  add(Q.axis10[0], 'pen', { d: .3, v: .3 }); add(Q.boom10[0], 'dull', { v: .5 }); add(Q.rpoChip[0], 'slip', { v: .45 }); add(Q.last10[0], 'block', { v: .4 }); add(Q.rpoBr[0], 'pen', { d: .3, v: .25 });
  add(Q.rto10[0], 'block', { v: .4 }); add(Q.rtoBr[0], 'pen', { d: .3, v: .25 }); add(Q.rtoChip[0], 'slip', { v: .45 }); add(Q.sparse10[0], 'pen', { d: .5, v: .25 });
  // B11
  add(Q.out11, 'wash', { d: .3, v: .35 });
  add(Q.restorePlaque[0], 'slip', { v: .7 }); add(Q.chest11[0], 'block', { v: .4 }); add(Q.arrR11[0], 'pen', { d: .3, v: .3 }); add(Q.db11[0], 'block', { v: .45 }); add(Q.lblRestore[0], 'slip', { v: .4 });
  add(Q.qm11[0], 'tach', { v: .3 }); add(Q.lit11, 'lock', { v: .45 }); add(Q.tick11[0], 'snap', { v: .5 });
  // B12
  add(Q.out12, 'wash', { d: .25, v: .3 });
  add(Q.diffPlaque[0], 'slip', { v: .7 }); add(Q.coarse12[0], 'tach', { v: .3 }); add(Q.strip12[0], 'tach', { v: .3 }); add(Q.chipA12[0], 'slip', { v: .45 }); add(Q.bad12[0], 'dull', { v: .6 }); add(Q.chipB12[0], 'slip', { v: .45 });
  add(Q.back12[0], 'pen', { d: .3, v: .3 }); add(Q.good12[0], 'tach', { v: .4 }); add(Q.glass12[0], 'tach', { v: .4 }); add(Q.chipC12[0], 'slip', { v: .45 });
  // B13: the sheet is turned back, the cartouche, the seal
  add(Q.flipB[0], 'flip', { d: .75, v: .8 });
  add(Q.kho13[0], 'block', { v: .4 }); add(Q.tao13[0], 'paper', { v: .3 }); add(Q.hom13[0], 'block', { v: .4 }); add(Q.bridge13[0], 'block', { v: .35 });
  add(Q.closing1[0], 'slip', { v: .6 }); add(Q.closing2[0], 'slip', { v: .5 }); add(73.2, 'wind', { d: 1.8, v: .25 });
  add(Q.seal13[0], 'seal', { v: 1.1 });
  // B14: the retrospective: one little print after another
  add(Q.slideKR[0], 'scroll', { d: .26, v: .5 }); add(Q.seasonPlaque[0], 'slip', { v: .7 });
  Q.cells14.forEach((t, i) => add(t, i % 2 ? 'tach' : 'block', { v: .28 }));
  // B15: slide to the teaser: roads and carts
  add(Q.slideRT[0], 'scroll', { d: .26, v: .5 }); add(Q.nextPlaque[0], 'slip', { v: .7 }); add(Q.vil15[0], 'paper', { v: .5 });
  Q.roads15.forEach(t => add(t, 'pen', { d: .3, v: .22 })); Q.far15.forEach(t => add(t, 'block', { v: .3 })); add(Q.cart15[0], 'steps', { d: 1.0, v: .14 });
  // outro: the blank sheet, the seal and the two lines
  add(Q.rinse[0], 'wash', { d: .6, v: .6 }); add(Q.sealEnd[0], 'seal', { v: 1.25 }); add(Q.disclaim[0], 'slip', { v: .6 });
  return E;
}
