// ds12 "Hai cuốn sổ cùng làm chủ" — timeline (single source of truth for picture, subtitles, SRT and sound events).
//
// HOW THE TIMES WERE FIXED (same method as ds05-ds11; see tools/align.py, words.json):
//  1. Beat starts/durations: assets/audio/vo.vi/vo.json (symlinked as ./vo.json), TTS of script v2.2 (VieNeu-TTS v3 Turbo, Thanh Bình, gap 0.3 s).
//     The VO is placed at 0.00 s and never cut or stretched. Beat 16 is the fixed series outro ("Follow kênh và ấn thích để không bỏ lỡ video mới!"),
//     kind "outro", 75.66-77.98 s. The picture ends at 1925 frames = 80.208 s (tail 2.23 s after the outro).
//  2. Inside a beat the storyboard only had syllable-proportional estimates. They were replaced by measurements on the real audio:
//     a) `ffmpeg silencedetect=noise=-38dB:d=0.1` on each beat_XX.wav gives the real pauses (commas, colons, dashes, full stops);
//     b) faster-whisper (medium, vi, word_timestamps) on each beat file gives word onsets -> words.json. Whisper mis-hears the TTS
//        ("tạng đinh sinh", "thơm"), so its TEXT is ignored; only the ONSET TIMES were used, and where the two disagreed the pauses won.
//  3. Nothing here was checked by ear; a human listen is still required (QA). "split brain", "quorum", "consensus", "Raft", "log", "term", "fencing"
//     and "Follow" are English words in a Vietnamese voice: not judged here.

export const FPS = 24;
export const DUR = 1925 / 24;       // 80.208 s = 1925 frames; VO ends 77.98, the tail after the outro is 2.23 s
export const VO_END = 77.98;
export const q8 = t => Math.floor(t * 8 + 1e-6) / 8;
export const q12 = t => Math.floor(t * 12 + 1e-6) / 12;

const VO = await (await fetch('vo.json')).json();
export const BEAT = {};            // BEAT[n] = {t0, t1, text}
for (const b of VO.beats) BEAT[b.beat] = { t0: b.start, t1: +(b.start + b.duration).toFixed(3), text: b.text };

// Subtitles: text copied from vo.json (chunks cut at punctuation), boundaries sit in the measured pauses. [t0, t1]
const sub = (id, beat, a, b, text) => ({ id, beat, t0: a, t1: b, text });
export const SUBS = [
  sub('sub_b1', 1, 0.00, 2.88, 'Ông Lành về nhà, cầm bút lên — và làng có hai sổ chính.'),
  sub('sub_b2a', 2, 3.10, 4.50, 'Làng Đình Sinh, hai nghìn người.'),
  sub('sub_b2b', 2, 4.90, 6.78, 'Không ai báo ông Lành: sổ chính giờ ở đình.'),
  sub('sub_b3', 3, 7.00, 8.68, 'Ngày đầu: chẳng ai để ý.'),
  sub('sub_b4a', 4, 8.90, 10.80, 'Ngày thứ ba: bác Thiết trả nợ ở đình,'),
  sub('sub_b4b', 4, 11.10, 12.34, 'vay thêm ở nhà ông Lành.'),
  sub('sub_b5', 5, 12.56, 15.12, 'Ngày thứ mười: nợ bác Thiết, mỗi sổ một số.'),
  sub('sub_b6a1', 6, 15.34, 17.40, 'Làng giữ năm bản sổ, năm người giữ —'),
  sub('sub_b6a2', 6, 17.50, 20.45, 'ông Lành, người ở đình, nhà cụ Bá, và hai nhà nữa.'),
  sub('sub_b6b', 6, 20.70, 22.85, 'Muốn làm sổ chính, phải được ba trong năm người bầu.'),
  sub('sub_b6c', 6, 23.05, 24.85, 'Sổ ai thiếu dòng hơn sổ mình thì không bầu.'),
  sub('sub_b6d1', 6, 25.25, 27.05, 'Mỗi lần bầu, bìa sổ ghi số khoá mới;'),
  sub('sub_b6d2', 6, 27.13, 28.50, 'trang mang khoá cũ bị trả về.'),
  sub('sub_b6e', 6, 28.78, 30.28, 'Cái giá: phải chờ đủ ba phiếu.'),
  sub('sub_b7a', 7, 30.50, 33.20, 'Trong hệ thống, chuyện hai nơi cùng tưởng mình là chính'),
  sub('sub_b7b', 7, 33.30, 34.42, 'gọi là split brain.'),
  sub('sub_b8a', 8, 34.64, 37.70, 'Cách chống: đa số — quorum — ở đây là quá nửa số phiếu.'),
  sub('sub_b8b', 8, 37.95, 38.96, 'Năm thì cần ba.'),
  sub('sub_b9a', 9, 39.18, 41.40, 'Hai nhóm quá nửa luôn có ít nhất một người chung.'),
  sub('sub_b9b', 9, 41.95, 43.66, 'Mỗi người chỉ bầu một lần mỗi khoá —'),
  sub('sub_b9c', 9, 43.74, 45.50, 'nên mỗi khoá có nhiều nhất một chủ.'),
  sub('sub_b10a1', 10, 45.72, 47.88, 'Nhiều máy cùng đi tới một quyết định như thế'),
  sub('sub_b10a2', 10, 47.96, 49.45, 'gọi là consensus — đồng thuận.'),
  sub('sub_b10b', 10, 49.72, 52.84, 'Ở Raft, máy không bầu cho máy có log cũ hơn mình.'),
  sub('sub_b11a', 11, 53.06, 55.30, 'Số khoá chính là term, tăng sau mỗi lần bầu.'),
  sub('sub_b11b1', 11, 55.45, 56.42, 'Nơi nhận soi term:'),
  sub('sub_b11b2', 11, 56.50, 59.06, 'lệnh mang term cũ bị từ chối — đó là fencing.'),
  sub('sub_b12a', 12, 59.28, 61.30, 'Cái giá: mất quá nửa thì không bầu được ai —'),
  sub('sub_b12b', 12, 61.55, 63.20, 'phần còn lại phải ngừng nhận ghi.'),
  sub('sub_b13a', 13, 63.42, 65.10, 'Khác với làng ở chỗ: trong Raft,'),
  sub('sub_b13b1', 13, 65.18, 66.70, 'mỗi dòng ghi cũng phải chép tới'),
  sub('sub_b13b2', 13, 66.78, 68.62, 'quá nửa số máy mới tính là xong.'),
  // beat 14 is shown as the vermilion cartouche (closing_line) instead of a subtitle slip: 69.05-72.00
  sub('sub_b15', 15, 72.34, 75.14, 'Nhưng rồi… con đường duy nhất giữa hai xóm bị nước cắt.'),
  sub('sub_outro', 16, 75.66, 78.08, 'Follow kênh và ấn thích để không bỏ lỡ video mới!'),
];

// On-screen text variables (VI). Copied from the storyboard "Bảng biến chữ" (= script column "On-screen").
export const TXT = {
  hook_text: 'Hai sổ chính',
  book_main: 'Sổ chính',
  village_head: 'Làng Đình Sinh · 2.000 người',
  ledger_a: 'Sổ nhà ông Lành: đang ghi',
  ledger_b: 'Sổ đình: đang ghi',
  day1_head: 'Ngày 1 — chẳng ai để ý',
  day3_head: 'Ngày 3 — trả một nơi, vay một nơi',
  day10_head: 'Ngày 10 — hai sổ, hai con số',
  owe_row: 'Bác Thiết',
  rule_head: '5 người giữ sổ · cần 3/5 phiếu',
  rule_b: 'sổ thiếu dòng → không bầu',
  book_term2: 'Khoá 2',
  page_term1: 'Khoá 1',
  rule_return: 'trang "Khoá 1" → trả về',
  rule_cost: 'Giá: chờ đủ phiếu',
  sb_head: 'SPLIT BRAIN',
  primary_label: 'Primary',
  sb_a: 'hai nơi cùng tưởng mình là chính',
  sb_b: 'hay xảy ra khi mạng bị chia cắt',
  quorum_head: 'QUORUM',
  quorum_a: 'đa số (quorum) = quá nửa',
  quorum_b: '5 → 3',
  overlap: 'Hai vòng 3/5 chồng nhau → luôn chung ≥ 1',
  one_per_term: '1 khoá → tối đa 1 chủ',
  cons_head: 'consensus — đồng thuận',
  raft_a: 'ví dụ: Raft',
  raft_b: 'log thiếu hơn → không bầu',
  leader_label: 'Leader',
  log_label: 'log',
  term_head: 'TERM — số khoá',
  term_up: 'term ↑',
  old_primary: 'Primary cũ (term 1)',
  leader_term: 'Leader (term 2)',
  term1: 'term 1',
  term2: 'term 2',
  fence_a: 'term cũ → từ chối',
  fencing: '= fencing',
  cost2_head: 'GIÁ',
  cost2_a: 'chờ phiếu',
  cost2_b: 'mất quá nửa → ngừng ghi',
  differs_label: 'Khác với làng: mỗi lần ghi cũng cần quá nửa',
  closing_line: 'Hai người cùng làm chủ một cuốn sổ thì cuốn sổ không còn chủ.',
  next_ep: 'Tập sau: Đường đứt giữa hai xóm',
  hamlet_east: 'xóm Đông',
  hamlet_market: 'xóm Chợ',
  outro_line: 'Follow kênh và ấn thích để không bỏ lỡ video mới!',
  disclaimer_fiction: 'Làng Đình Sinh là làng hư cấu.',
  disclaimer_tts: 'Giọng đọc được tạo bằng TTS.',
};
{ // "Khác với làng: mỗi lần ghi cũng cần quá nửa" is one variable: the head (up to ": ") is the plaque, the rest is the chip
  const i = TXT.differs_label.indexOf(': ');
  TXT.differs_head = TXT.differs_label.slice(0, i); TXT.differs_note = TXT.differs_label.slice(i + 2);
}

// Cue times (absolute seconds on the final timeline). Comment: what it is pinned to (pause from silencedetect / word onset from words.json).
export const Q = {
  // sheet changes between front sheets happen in the 0.30 s gaps: wash out (first half) / wash in (second half). The teaser slides in.
  wash12: [2.80, 3.10], wash23: [6.70, 7.00], wash34: [8.60, 8.90], wash45: [12.26, 12.56], wash56: [15.04, 15.34],
  washVV2a: [24.80, 25.28], washVV2b: [28.36, 28.84],
  flipA: [30.14, 30.64], flipAmid: 30.33, mo1: 728 / 24,             // collapse 30.14-30.33, THE mõ at frame 728 (30.333 s), open 30.34-30.64
  flipB: [68.48, 68.98], flipBmid: 68.67,                             // collapse 68.48-68.67, open 68.68-68.98
  slide1415: [72.04, 72.34], rinse: [75.10, 75.60], ghostOff: [33.0, 34.3],
  // B1 (0-2.80): "Ông Lành" .30 ; "về nhà," -.8 ; "cầm bút lên" 1.02-1.40 ; "và làng có" 1.58-2.1 ; "hai sổ chính." 2.10-2.62
  printY: [0.0, 0.35], printR: [0.2, 0.55], printG: [0.35, 0.7],
  hookPlaque: [0.15, 0.45], shake1: [0.30, 0.46, 0.62, 0.78, 0.94], penUp1: [1.00, 1.30], seal1a: [1.72, 1.92], seal1b: [2.05, 2.25],
  // B2 (3.10-6.70): "Làng Đình Sinh," 3.1-3.62 ; "hai nghìn người." 3.85-4.40 ; "Không ai báo ông Lành:" 4.92-5.8 ; "sổ chính giờ ở đình." 5.8-6.51
  villagePlaque: [3.20, 3.50], villageOff: 6.70, popIn: [3.90, 4.20], roofs2: [4.00, 4.80], arr2: [5.00, 5.60], q2: [5.80, 5.95], chipA2: [6.00, 6.25], chipB2: [6.30, 6.55],
  // B3 (7.00-8.60): "Ngày đầu:" 7.0-7.33 ; "chẳng ai để ý." 7.75-8.42
  day1Plaque: [7.05, 7.35], walk3: [7.20, 7.55, 7.90, 8.20],
  // B4 (8.90-12.26): "Ngày thứ ba:" 8.9-9.37 ; "bác Thiết trả nợ ở đình," 9.75-10.71 ; "vay thêm ở nhà ông Lành." 11.16-12.14
  day3Plaque: [9.00, 9.30], walk4a: [9.40, 10.00], put4: [10.00, 10.20], tally4a: [10.30, 10.50], cut4: 10.76, walk4b: [11.00, 11.55], sign4: [11.55, 11.75], tally4b: [11.85, 12.05],
  // B5 (12.56-15.04): "Ngày thứ mười:" 12.56-13.08 ; "nợ bác Thiết," 13.41-13.91 ; "mỗi sổ một số." 14.12-14.87
  day10Plaque: [12.65, 12.95], page5: [12.80, 13.20], owe5: [13.40, 13.70], grow5: [13.95, 14.20, 14.45], ring5: [14.50, 14.85],
  // B6 (15.34-30.20): S1 15.34-20.34 (năm bản sổ 16.3 ; năm người giữ 16.68-17.31 ; ông Lành 17.58 ; người ở đình 18.37 ; nhà cụ Bá 19.06 ; hai nhà nữa 19.7-20.34)
  //   S2 20.77-22.76 ; S3 23.12-24.76 ; S4 25.32-28.33 (mới, 26.98 ; trang mang 27.1-28.3) ; S5 28.84-30.06
  rulePlaque: [15.45, 15.75], person6: [15.50, 15.70, 15.90, 16.10, 16.30], icon6: [17.60, 18.40, 19.10], empty6: [19.80, 20.05], iconOff: 20.50,
  dinhHand: [20.95, 21.20], row6: [20.60, 20.85], cmp6a: [21.30, 21.85], ba6: [21.85, 22.00], cmp6b: [22.00, 22.50], nam6: [22.55, 22.70], full6: [22.72, 22.80],
  chipB6: [23.15, 23.45], lanhUp: [23.15, 23.40], lanhRow: [23.25, 23.50], lanhVote: [23.50, 23.60], cmp6c: [23.70, 24.30], shake6: [24.30, 24.76], cmpOff: 24.76,
  seal6: [25.45, 25.65], khoa2: [25.95, 26.35], camIn: [26.55, 27.35], trang1: [26.95, 27.35], slide6: [27.35, 28.00], cross6: [28.00, 28.25], chipRet: [28.00, 28.30],
  reset6: [28.90, 29.10], hg6: [28.95, 29.15], fill6: [29.40, 29.70, 29.95], chipCost: [29.10, 29.40],
  // B7 (30.50-34.34): "Trong hệ thống," 30.5-31.02 ; "chuyện hai nơi" 31.32-32.1 ; "cùng tưởng mình là chính" 32.1-33.13 ; "gọi là split brain." 33.37-34.34
  sbPlaque: [30.95, 31.25], box7: [31.30, 31.55], boxR7: [31.50, 31.75], house7: [31.55, 31.80], crown7: [32.20, 32.45], chipA7: [32.35, 32.65], wr7: [32.55, 32.90], tick7: [32.95, 33.15], cut7: [33.20, 33.40], red7: [33.40, 33.60], chipB7: [33.70, 34.00],
  // B8 (34.64-38.88): "Cách chống:" 34.64-35.12 ; "đa số — quorum — ở đây là quá nửa số phiếu." 35.49-37.50 ; "Năm thì cần ba." 38.04-38.88
  qPlaque: [34.75, 35.05], dots8: [35.00, 35.20, 35.40, 35.60, 35.80], chipA8: [36.00, 36.30], fill8: [38.10, 38.36, 38.60], ring8: [38.62, 38.84], chipB8: [38.64, 38.88], out8: 38.88,
  // B9 (39.18-45.42): "Hai nhóm quá nửa luôn có ít nhất một người chung." 39.18-41.26 ; "Mỗi người chỉ bầu một lần mỗi khoá —" 42.03-43.55 ; "nên mỗi khoá có nhiều nhất một chủ." 43.79-45.42
  ringA: [39.70, 40.10], ringB: [40.40, 40.80], red9: [41.15, 41.30], chipO: [41.00, 41.30], cand9: [42.10, 42.35], ballot9: [42.45, 42.70], arr9a: [42.80, 43.05], ck9: 43.05, arr9b: [43.15, 43.45], x9: [43.50, 43.70], chipP: [43.85, 44.15],
  // B10 (45.72-52.76): 10a "Nhiều máy ... như thế gọi là consensus" 45.72-48.7 ; "đồng thuận." 49.06-49.29 ; 10b "Ở Raft," 49.79-50.30 ; "máy không bầu cho máy có log cũ hơn mình." 50.70-52.56
  consPlaque: [45.85, 46.15], nodes10: [46.00, 46.15, 46.30, 46.45, 46.60], ck10: [46.90, 47.30, 47.70], crown10: [48.10, 48.40], consSub: 48.95, wash10: [49.30, 49.62],
  cand10: [49.65, 49.85], chipR: [49.80, 50.10], self10: [50.05, 50.25], ask10: [50.30, 50.90], m5ck: [51.00, 51.20], no10: [51.45, 51.80, 52.15], chipRb: [51.30, 51.60],
  // B11 (53.06-58.98): "Số khoá chính là term," 53.06-54.03 ; "tăng sau mỗi lần bầu." 54.25-55.12 ; "Nơi nhận soi term:" 55.51-56.29 ; "lệnh mang term cũ bị từ chối" 56.53-57.90 ; "đó là fencing." 58.15-58.98
  termPlaque: [53.20, 53.50], mini11: [53.55, 53.95], up11: [54.30, 54.70], chipUp: [54.45, 54.75], scene11: [55.15, 55.45], eye11: [55.60, 55.90], old11: [56.60, 57.20], bounce11: [57.20, 57.50], x11: [57.50, 57.70], new11: [57.70, 58.20], chipF: [58.25, 58.55], chipFence: [58.20, 58.50],
  // B12 (59.28-63.12): "Cái giá:" 59.28-59.7 ; "mất quá nửa" ; "thì không bầu được ai —" -61.18 ; "phần còn lại phải ngừng nhận ghi." 61.61-63.12
  costPlaque: [59.40, 59.70], dots12: [59.50, 59.60, 59.70, 59.80, 59.90], chipC: [59.80, 60.10], off12: [60.20, 60.60, 61.00], dim12: [61.30, 61.50], wr12: [61.65, 62.35], x12: [62.35, 62.55], dotsPulse: [62.10, 62.45], chipC2: [62.45, 62.75],
  // B13 (63.42-68.54): "Khác với làng ở chỗ:" 63.42-64.23 ; "trong Raft," 64.53-64.89 ; "mỗi dòng ghi" 65.38-65.96 ; "cũng phải chép tới" 66.0-66.76 ; "quá nửa số máy" 66.76-67.60 ; "mới tính là xong." 67.66-68.39
  differsPlaque: [63.55, 63.85], nodes13: [63.90, 64.05, 64.20, 64.35, 64.50], note13: [64.95, 65.25], ink13a: [65.40, 65.65], arc13b: [66.00, 66.35], ink13b: [66.35, 66.60], arc13c: [66.55, 66.85], ink13c: [66.85, 67.10], brk13: [67.00, 67.40], done13: [68.00, 68.20], fade13: 68.30,
  // B14 (68.84-72.04): "Hai người cùng làm chủ một cuốn sổ" 68.84-70.42 ; "thì cuốn sổ không còn chủ." 70.66-71.84
  closingA: [69.05, 69.35], closingB: [70.60, 70.90], sheets14: [69.10, 69.35, 69.60, 69.85, 70.10], mid14: 70.00, seal14: [71.25, 71.50], closingOff: 72.00,
  // B15 teaser (72.34-75.06): "Nhưng rồi…" 72.34-72.76 ; "con đường duy nhất giữa hai xóm" 73.24-74.42 ; "bị nước cắt." 74.42-74.86
  nextPlaque: [72.45, 72.75], tease: [72.60, 72.95], water15: [74.15, 74.40, 74.65], arms15: [74.70, 74.95],
  // wash to paper in the silence 75.10-75.60 ; then the outro beat 75.66-77.98 with the seal and both disclaimers
  sealEnd: [75.66, 75.86], disclaim: [75.66, 76.01], subOutroOff: 78.08,
};

// ---- sound events (foley + cues), exported through window.EV for mix.py ----
export function events() {
  const E = [], add = (t, type, o = {}) => { if (t != null && isFinite(t)) E.push({ t: +t.toFixed(3), type, ...o }); };
  const S = (t, v = .6) => add(t, 'slip', { v });
  // B1: silence for 0.1 s, then a zither note (mix.py); paper as the colours land; the brush; the seals (woodblock thump, NOT mõ)
  add(0.05, 'baren', { d: .45, v: .7 }); add(0.35, 'block', { v: .4 });
  S(Q.hookPlaque[0], .8); Q.shake1.slice(0, 3).forEach(t => add(t, 'wet', { v: .3 })); add(Q.penUp1[0], 'pen', { d: .5, v: .5 });
  add(Q.seal1a[0], 'seal', { v: .9 }); add(Q.seal1b[0], 'seal', { v: .9 });
  // B2: wind in the bamboo, the cartouche, roofs, the dashed arrow, the question mark, the two chips
  add(Q.wash12[0], 'wash', { d: .3, v: .35 });
  add(3.2, 'wind', { d: 3.4, v: .3 }); add(3.4, 'drip', { v: .3 }); add(4.9, 'drip', { v: .25 });
  S(Q.villagePlaque[0], .7); add(Q.villagePlaque[1] + .1, 'seal', { v: .6 }); add(Q.popIn[0], 'tach', { v: .4 });
  add(Q.arr2[0], 'paper', { v: .4 }); add(Q.q2[0], 'dull', { v: .5 }); S(Q.chipA2[0], .5); S(Q.chipB2[0], .5); add(Q.chipA2[0] + .1, 'pen', { d: .4, v: .3 });
  // B3: two groups walk away
  add(Q.wash23[0], 'wash', { d: .3, v: .35 }); S(Q.day1Plaque[0], .7); add(7.15, 'crowd', { d: 1.4, v: .3 }); Q.walk3.forEach(t => add(t, 'steps', { d: .3, v: .22 }));
  // B4: Thiết puts the basket down at the đình, then signs at ông Lành's
  add(Q.wash34[0], 'wash', { d: .3, v: .35 }); S(Q.day3Plaque[0], .7); add(Q.walk4a[0], 'steps', { d: .6, v: .25 }); add(Q.put4[0], 'rice', { v: .5 }); add(Q.put4[0], 'dull', { v: .4 });
  add(Q.tally4a[0], 'tach', { v: .55 }); add(Q.walk4b[0], 'steps', { d: .55, v: .25 }); add(Q.sign4[0], 'pen', { d: .5, v: .4 }); add(Q.tally4b[0], 'tach', { v: .55 });
  // B5: two pages, two numbers swell, the red ring
  add(Q.wash45[0], 'wash', { d: .3, v: .35 }); S(Q.day10Plaque[0], .7); add(Q.page5[0], 'paper', { v: .4 }); add(Q.owe5[0], 'pen', { d: .4, v: .35 });
  Q.grow5.forEach((t, i) => add(t, 'dull', { v: .35 + .1 * i })); add(Q.ring5[0], 'dull', { v: .7 });
  // B6: the five keepers, the votes, the seal, Cam, the price
  add(Q.wash56[0], 'wash', { d: .3, v: .35 }); S(Q.rulePlaque[0], .7); add(15.6, 'wind', { d: 4.5, v: .2 });
  Q.person6.forEach((t, i) => add(t, 'paper', { v: .3 + .02 * i })); Q.icon6.forEach(t => add(t, 'tach', { v: .4 })); Q.empty6.forEach(t => add(t, 'tach', { v: .25 }));
  add(Q.dinhHand[0], 'tach', { v: .5 }); add(Q.cmp6a[0], 'paper', { v: .3 }); add(Q.ba6[0], 'tach', { v: .5 }); add(Q.cmp6b[0], 'paper', { v: .3 }); add(Q.nam6[0], 'tach', { v: .5 }); add(Q.full6[0], 'dull', { v: .6 });
  S(Q.chipB6[0], .5); add(Q.lanhUp[0], 'paper', { v: .35 }); add(Q.lanhVote[0], 'tach', { v: .45 }); add(Q.cmp6c[0], 'paper', { v: .3 }); add(Q.shake6[0], 'dull', { v: .45 });
  add(Q.washVV2a[0], 'wash', { d: .4, v: .3 }); add(Q.seal6[0], 'seal', { v: .85 }); add(Q.khoa2[0], 'slip', { v: .5 });
  add(Q.camIn[0], 'steps', { d: .8, v: .25 }); add(Q.slide6[0], 'paper', { v: .4 }); add(Q.cross6[0], 'dull', { v: .6 }); S(Q.chipRet[0], .5);
  add(Q.washVV2b[0], 'wash', { d: .4, v: .3 }); add(Q.reset6[0], 'tach', { v: .35 }); add(Q.hg6[0], 'paper', { v: .35 }); Q.fill6.forEach(t => add(t, 'rice', { v: .3 })); S(Q.chipCost[0], .55);
  // B6 -> B7: the one mõ, then the paper is turned
  add(Q.flipA[0], 'flip', { d: .75, v: .8 }); add(Q.mo1, 'mo', { v: 1 });
  // B7
  S(Q.sbPlaque[0], .8); add(Q.sbPlaque[1] + .1, 'seal', { v: .9 });
  add(Q.box7[0], 'tach', { v: .5 }); add(Q.boxR7[0], 'tach', { v: .5 }); add(Q.crown7[0], 'tach', { v: .4 }); S(Q.chipA7[0], .5);
  add(Q.wr7[0], 'pen', { d: .4, v: .4 }); add(Q.tick7[0], 'tach', { v: .4 }); add(Q.cut7[0], 'rip', { d: .25, v: .35 }); add(Q.red7[0], 'dull', { v: .7 }); S(Q.chipB7[0], .5);
  // B8
  S(Q.qPlaque[0], .7); Q.dots8.forEach(t => add(t, 'tach', { v: .4 })); S(Q.chipA8[0], .5); Q.fill8.forEach(t => add(t, 'tach', { v: .45 })); add(Q.ring8[0], 'dull', { v: .7 }); S(Q.chipB8[0], .5);
  // B9
  add(Q.ringA[0], 'paper', { v: .35 }); add(Q.ringB[0], 'paper', { v: .35 }); add(Q.red9[0], 'dull', { v: .65 }); S(Q.chipO[0], .5);
  add(Q.cand9[0], 'tach', { v: .4 }); add(Q.ballot9[0], 'tach', { v: .4 }); add(Q.arr9a[0], 'paper', { v: .3 }); add(Q.ck9, 'lock', { v: .45 }); add(Q.arr9b[0], 'paper', { v: .3 }); add(Q.x9[0], 'lock', { v: .55 }); S(Q.chipP[0], .5);
  // B10
  S(Q.consPlaque[0], .7); Q.nodes10.forEach(t => add(t, 'tach', { v: .35 })); Q.ck10.forEach(t => add(t, 'tach', { v: .45 })); add(Q.crown10[0], 'clink', { v: .5 }); S(Q.consSub, .4);
  add(Q.wash10[0], 'wash', { d: .3, v: .35 }); add(Q.cand10[0], 'tach', { v: .4 }); S(Q.chipR[0], .5); add(Q.self10[0], 'tach', { v: .45 }); add(Q.ask10[0], 'paper', { v: .35 });
  add(Q.m5ck[0], 'tach', { v: .45 }); Q.no10.forEach(t => add(t, 'dull', { v: .6 })); S(Q.chipRb[0], .5);
  // B11
  add(52.76, 'wash', { d: .3, v: .35 }); S(Q.termPlaque[0], .7); add(Q.mini11[0], 'paper', { v: .35 }); add(Q.up11[0], 'tach', { v: .45 }); S(Q.chipUp[0], .45);
  add(Q.scene11[0], 'paper', { v: .35 }); add(Q.eye11[0], 'tach', { v: .45 }); add(Q.old11[0], 'paper', { v: .35 }); add(Q.bounce11[0], 'dull', { v: .7 }); add(Q.x11[0], 'dull', { v: .6 }); add(Q.new11[0], 'paper', { v: .35 }); S(Q.chipF[0], .5); add(Q.chipFence[0], 'lock', { v: .5 });
  // B12
  add(58.98, 'wash', { d: .3, v: .35 }); S(Q.costPlaque[0], .7); add(Q.dots12[0], 'tach', { v: .35 }); S(Q.chipC[0], .5); Q.off12.forEach((t, i) => add(t, 'tach', { v: .45 - .08 * i }));
  add(Q.wr12[0], 'pen', { d: .4, v: .35 }); add(Q.x12[0], 'dull', { v: .65 }); add(Q.dotsPulse[0], 'tach', { v: .3 }); S(Q.chipC2[0], .5);
  // B13
  add(63.12, 'wash', { d: .3, v: .35 }); S(Q.differsPlaque[0], .7); Q.nodes13.forEach(t => add(t, 'tach', { v: .3 })); S(Q.note13[0], .45);
  add(Q.ink13a[0], 'thud', { v: .5 }); add(Q.ink13b[0], 'thud', { v: .45 }); add(Q.ink13c[0], 'thud', { v: .45 }); add(Q.arc13b[0], 'paper', { v: .3 }); add(Q.arc13c[0], 'paper', { v: .3 });
  add(Q.brk13[0], 'dull', { v: .65 }); add(Q.done13[0], 'lock', { v: .55 });
  // B14: the sheet is turned back, the cartouche, the five books, the seal
  add(Q.flipB[0], 'flip', { d: .75, v: .8 }); add(Q.closingA[0], 'slip', { v: .6 }); add(Q.closingB[0], 'slip', { v: .5 });
  Q.sheets14.forEach((t, i) => add(t, 'paper', { v: .3 + .02 * i })); add(Q.seal14[0], 'seal', { v: 1.1 });
  // B15: slide to the teaser, the water
  add(Q.slide1415[0], 'scroll', { d: .3, v: .5 }); S(Q.nextPlaque[0], .7); add(Q.tease[0], 'paper', { v: .5 });
  add(73.9, 'water', { d: 1.4, v: .45 }); Q.water15.forEach(t => add(t, 'water', { d: .5, v: .4 })); add(Q.arms15[0], 'paper', { v: .3 });
  // outro: the blank sheet, the seal and the two lines
  add(Q.rinse[0], 'wash', { d: .6, v: .7 }); add(Q.sealEnd[0], 'seal', { v: 1.25 }); S(Q.disclaim[0], .6);
  return E;
}
