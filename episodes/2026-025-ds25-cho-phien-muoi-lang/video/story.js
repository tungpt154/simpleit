// ds25 "Chợ phiên mười làng" — timeline (single source of truth for picture, subtitles, SRT and sound events).
//
// HOW THE TIMES WERE FIXED (same method as ds05-ds20):
//  1. Beat starts/durations: assets/audio/vo.vi/vo.json (symlinked as ./vo.json), TTS of script v2.1 (VieNeu-TTS v3 Turbo, Thanh Bình).
//     The VO is placed at 0.00 s and never cut or stretched. Beat 15 is the fixed series outro ("Follow kênh và ấn thích để không bỏ lỡ video mới!"),
//     kind "outro", 79.14-81.46 s. The picture ends at 2016 frames = 84.000 s (tail 2.54 s after the outro).
//  2. Inside a beat the storyboard only had syllable-proportional estimates. They were replaced by measurements on the real audio:
//     `ffmpeg silencedetect=noise=-38dB:d=0.1` on each beat_XX.wav gives every real pause; the phrase between two pauses is placed by those pauses
//     (tools/align.py - faster-whisper - was run too, but its word times drift by up to 0.5 s inside a beat and the words it hears are wrong, so only the pauses are trusted;
//     inside a phrase the words are placed in proportion to their syllables). Values below are absolute seconds on the final timeline: measurements of this one TTS take;
//     regenerate the VO -> redo them.
//  3. Nothing here was checked by ear; a human listen is still required (QA). "rate limiting", "token bucket", "burst", "HTTP 429", "Too Many Requests", "Retry-After"
//     (shown, not spoken), "quota", "Follow" are English words in a Vietnamese voice: not judged here ("Retry-After" and "per-user" are NOT in series/dinh-sinh/pronunciation.tsv).

export const FPS = 24;
export const DUR = 2016 / 24;       // 84.000 s = 2016 frames; VO ends 81.46, the tail after the outro is 2.54 s
export const VO_END = 81.46;
export const q8 = t => Math.floor(t * 8 + 1e-6) / 8;
export const q12 = t => Math.floor(t * 12 + 1e-6) / 12;

const VO = await (await fetch('vo.json')).json();
export const BEAT = {};            // BEAT[n] = {t0, t1, text}
for (const b of VO.beats) BEAT[b.beat] = { t0: b.start, t1: +(b.start + b.duration).toFixed(3), text: b.text };

// Subtitles: text copied from vo.json (chunks cut at punctuation or in a real pause), boundaries sit in the measured pauses. [t0, t1]
const sub = (id, beat, a, b, text) => ({ id, beat, t0: a, t1: b, text });
export const SUBS = [
  sub('sub_b1', 1, 0.00, 2.34, 'Chợ đông nhất năm… mà không ai mua được gì.'),
  sub('sub_b2a', 2, 2.70, 4.88, 'Làng Đình Sinh, năm ấy có tám nghìn người.'),
  sub('sub_b2b', 2, 5.00, 6.98, 'Chợ phiên cuối năm, khách mười làng kéo đến.'),
  sub('sub_b3', 3, 7.24, 9.60, 'Phiên thường: khách vào, mua, ra.'),
  sub('sub_b4a', 4, 9.86, 11.36, 'Phiên cuối năm: khách đông gấp chục.'),
  sub('sub_b4b', 4, 11.84, 13.82, 'Ai cũng chen vào cùng lúc, cổng tắc.'),
  sub('sub_b5a', 5, 14.08, 16.02, 'Một nhóm khách làng bên chiếm kín quầy bà Hai.'),
  sub('sub_b5b', 5, 16.50, 17.88, 'Người khác đứng ngoài cả buổi.'),
  sub('sub_b6a', 6, 18.14, 19.70, 'Ông Cổng đặt một ống tre ở cổng.'),
  sub('sub_b6b', 6, 20.06, 21.74, 'Mỗi khắc, ông bỏ thêm năm thẻ —'),
  sub('sub_b6c', 6, 21.78, 23.32, 'ống chỉ chứa ba mươi, đầy thì thôi.'),
  sub('sub_b6d', 6, 23.64, 24.76, 'Ai vào phải nộp một thẻ;'),
  sub('sub_b6e', 6, 24.80, 25.76, 'hết thẻ thì chờ.'),
  sub('sub_b6f', 6, 26.20, 27.80, 'Mỗi làng cả phiên tối đa mười thẻ.'),
  sub('sub_b6g', 6, 28.20, 29.38, 'Cái giá: có người phải chờ,'),
  sub('sub_b6h', 6, 29.40, 30.22, 'có người về tay không.'),
  sub('sub_b7a', 7, 30.60, 32.82, 'Trong hệ thống, đây là rate limiting —'),
  sub('sub_b7b', 7, 32.90, 33.80, 'giới hạn tần suất:'),
  sub('sub_b7c', 7, 34.14, 36.64, 'chỉ cho một số yêu cầu đi qua trong một khoảng thời gian.'),
  sub('sub_b8a', 8, 36.90, 38.72, 'Cái ống tre của ông Cổng là token bucket.'),
  sub('sub_b8b', 8, 39.32, 40.76, 'Mỗi yêu cầu lấy một thẻ.'),
  sub('sub_b8c', 8, 40.98, 42.04, 'Thẻ được thêm vào đều đặn.'),
  sub('sub_b8d', 8, 42.40, 43.58, 'Ống rỗng thì từ chối.'),
  sub('sub_b9a', 9, 43.84, 45.80, 'Ống đầy thì một đợt khách dồn tới vào ngay được —'),
  sub('sub_b9b', 9, 46.10, 47.60, 'tối đa bằng số thẻ trong ống.'),
  sub('sub_b9c', 9, 47.90, 48.78, 'Gọi là burst.'),
  sub('sub_b10a', 10, 49.02, 49.74, 'Bị từ chối,'),
  sub('sub_b10b', 10, 50.08, 52.30, 'máy nhận mã HTTP 429 —'),
  sub('sub_b10c', 10, 52.40, 54.10, '"Too Many Requests", gửi quá nhiều.'),
  sub('sub_b10d', 10, 54.44, 56.36, 'Có thể kèm lời dặn bao lâu nữa thử lại.'),
  sub('sub_b11a', 11, 56.60, 58.42, 'Có thể thêm giới hạn riêng cho từng người dùng:'),
  sub('sub_b11b', 11, 58.70, 59.56, 'mỗi người một ống,'),
  sub('sub_b11c', 11, 59.78, 61.16, 'hoặc một hạn mức tổng cho cả kỳ,'),
  sub('sub_b11d', 11, 61.48, 62.34, 'gọi là quota —'),
  sub('sub_b11e', 11, 62.48, 64.82, 'để một người gửi dồn không làm khó tất cả.'),
  sub('sub_b12a', 12, 65.06, 67.04, 'Khác với làng ở chỗ: không có thẻ tre nào.'),
  sub('sub_b12b', 12, 67.34, 69.14, 'Máy chỉ giữ một con số đếm cho mỗi người —'),
  sub('sub_b12c', 12, 69.26, 70.20, 'và khi chạy nhiều máy,'),
  sub('sub_b12d', 12, 70.34, 72.92, 'giữ con số ấy khớp nhau lại là một bài toán.'),
  // beat 13 is shown as the vermilion cartouche (closing_line) instead of a subtitle slip: 73.30-75.56
  sub('sub_b14a', 14, 75.90, 77.30, 'Nhưng rồi… hội làng còn đông hơn —'),
  sub('sub_b14b', 14, 77.50, 78.58, 'không thể từ chối mãi.'),
  sub('sub_outro', 15, 79.14, 81.56, 'Follow kênh và ấn thích để không bỏ lỡ video mới!'),
];

// On-screen text variables (VI). Copied from the script column "On-screen" (only the pieces the script gives).
export const TXT = {
  hook_text: 'Chợ đông nhất năm — không ai mua được gì',
  village_head: 'Làng Đình Sinh · 8.000 người',
  market_head: 'Chợ phiên: khách 10 làng',
  normal_head: 'Phiên thường — vào, mua, ra',
  fest_head: 'Phiên cuối năm — đông gấp 10',
  group_head: 'Một nhóm chiếm kín quầy',
  tube_head: 'Ống thẻ',
  tube_r1: 'mỗi khắc +5',
  tube_r2: 'chứa tối đa 30',
  tube_r3: 'hết thẻ thì chờ',
  quota_slip: 'mỗi làng cả phiên ≤ 10 thẻ',
  rate_head: 'RATE LIMITING',
  rate_sub: 'giới hạn tần suất',
  lbl_api: 'API',
  bucket_head: 'token bucket',
  lbl_bucket: 'bucket',
  lbl_token: 'token',
  chip_refill: '+ thẻ đều đặn',
  chip_empty: 'rỗng → từ chối',
  burst_head: 'burst',
  burst_sub: '≤ sức chứa của ống',
  http_head: '429 Too Many Requests',
  retry_head: 'Retry-After',
  peruser_head: 'per-user bucket',
  peruser_sub: 'mỗi người một ống',
  quota_head: 'quota',
  quota_sub: 'hạn mức cả kỳ',
  differs_head: 'KHÁC VỚI LÀNG',
  differs_a: 'chỉ là con số đếm',
  differs_b: 'nhiều máy thì phải đồng bộ',
  closing_line: 'Mở cổng cho tất cả cùng lúc thì không ai vào được.',
  next_ep: 'Tập sau: Hội làng không đủ cơm',
  outro_line: 'Follow kênh và ấn thích để không bỏ lỡ video mới!',
  disclaimer_fiction: 'Làng Đình Sinh là làng hư cấu.',
  disclaimer_tts: 'Giọng đọc được tạo bằng TTS.',
};
// the closing cartouche is one variable printed in two lines (cut after "cùng lúc")
TXT.closing_1 = 'Mở cổng cho tất cả cùng lúc'; TXT.closing_2 = 'thì không ai vào được.';

// Cue times (absolute seconds on the final timeline). Comment: what it is pinned to (pauses from silencedetect; words placed by syllables inside a phrase).
export const Q = {
  // sheet changes, all inside the 0.30 s gaps between beats (H -> S -> V -> N -> C -> G are slides)
  slide12: [2.42, 2.68], slide23: [6.96, 7.22], slide34: [9.58, 9.84], slide45: [13.80, 14.06], slide56: [17.86, 18.12],
  flipA: [30.24, 30.74], flipAmid: 30.42, mo1: 30.42,            // collapse 30.24-30.42 (gap 30.30-30.60), the one mõ at 30.42, open 30.44-30.74
  flipB: [72.84, 73.34], flipBmid: 73.02,                         // collapse 72.84-73.02, open 73.04-73.34
  slide1314: [75.62, 75.88], rinse: [78.60, 79.08],
  // B1 (0-2.40): "Chợ đông nhất năm…" 0-0.64 ; "mà không ai mua được gì." 1.12-2.22
  printY: [0.0, 0.35], printR: [0.2, 0.55], printG: [0.35, 0.7],
  hookPlaque: [0.15, 0.45], hookStamp: [0.45, 0.70], hookOff: 2.40, tilt1: [1.12, 1.45], fall1: [1.30, 1.55, 1.80],
  // B2 (2.70-6.94): "Làng Đình Sinh," 2.70-3.24 ; "năm ấy có tám nghìn người." 3.60-4.72 ; "Chợ phiên cuối năm," 5.07-5.78 ; "khách mười làng kéo đến." 5.93-6.75
  villagePlaque: [2.80, 3.10], villageOff: 5.00, popIn: [3.80, 4.10], marketPlaque: [5.04, 5.34], marketOff: 6.98,
  gate2: [2.80, 3.15], cong2: [3.00, 3.30], street2: [3.62, 3.92, 4.22, 4.52], flags2: [5.94, 6.01, 6.08, 6.15, 6.22, 6.29, 6.36, 6.43, 6.50, 6.57],
  // B3 (7.24-9.56): "Phiên thường: khách vào," 7.24-8.13 ; "mua, ra." 8.75-9.40
  normalPlaque: [7.34, 7.64], normalOff: 9.60, gate3: [7.30, 7.60], cong3: [7.40, 7.70], walk3: [7.55, 7.95, 8.40, 8.80, 9.15], stall3: [7.60, 7.90],
  // B4 (9.86-13.78): "Phiên cuối năm:" 9.86-10.41 ; "khách đông gấp chục." 10.65-11.26 ; "Ai cũng chen vào cùng lúc," 11.88-13.01 ; "cổng tắc." 13.32-13.63
  festPlaque: [9.98, 10.28], festOff: 13.82, gate4: [9.95, 10.25], crowd4: [10.70, 10.95, 11.20], push4: [11.95, 12.25, 12.55, 12.85], ring4: [13.34, 13.64],
  // B5 (14.08-17.84): "Một nhóm khách làng bên chiếm kín quầy bà Hai." 14.08-15.92 ; "Người khác đứng ngoài cả buổi." 16.57-17.64
  groupPlaque: [14.18, 14.48], groupOff: 17.88, stall5: [14.16, 14.46], hai5: [14.40, 14.70], group5: [14.80, 15.05, 15.30, 15.55, 15.80], others5: [16.58, 16.84, 17.10], hg5: [17.15, 17.35, 17.55, 17.72],
  // B6 (18.14-30.30): "Ông Cổng đặt một ống tre ở cổng." 18.14-19.60 ; "Mỗi khắc," 20.10-20.37 ; "ông bỏ thêm năm thẻ —" 20.67-21.67 ; "ống chỉ chứa ba mươi," 21.81-22.9 ; "đầy thì thôi." 22.9-23.28 ;
  //   "Ai vào phải nộp một thẻ;" 23.68-24.70 ; "hết thẻ thì chờ." 24.82-25.69 ; "Mỗi làng cả phiên tối đa mười thẻ." 26.25-27.74 ; "Cái giá:" 28.24-28.6 ; "có người phải chờ," -29.34 ; "có người về tay không." 29.36-30.12
  tubePlaque: [18.22, 18.52], tubeOff: 30.22, row1: [20.12, 20.40], row2: [21.84, 22.12], row3: [24.84, 25.12],
  gate6: [18.20, 18.50], cong6: [18.30, 18.60], tube6: [19.00, 19.30], drops6: [20.75, 20.97, 21.19, 21.41, 21.63], notch6: [22.25, 22.55], full6: [22.95, 23.20],
  pay6: [23.70, 24.00], tok6: [24.12, 24.40], empty6: [24.88, 25.30], wait6: [25.20, 25.50],
  board6: [26.28, 26.58], boxes6: [26.95, 27.15, 27.35, 27.55, 27.75], quotaSlip: [26.36, 26.66], quotaOff: 30.00,
  hedge6: [28.26, 28.56], sit6: [28.60, 28.90], hg6: [28.95, 29.20], away6: [29.36, 29.56, 29.76, 29.96],
  // B7 (30.60-36.60): "Trong hệ thống," 30.60-31.14 ; "đây là rate limiting" 31.58-32.70 ; "giới hạn tần suất:" 32.95-33.68 ; "chỉ cho một số yêu cầu đi qua trong một khoảng thời gian." 34.19-36.40
  ghostOff: [30.46, 31.60], ratePlaque: [30.80, 31.10], apiIn: [30.82, 31.12], reqs7: [31.20, 31.38, 31.56, 31.74, 31.92, 32.10], limIn: [32.00, 32.30], redLim: [32.60, 32.90],
  subIn7: 32.95, pass7: [34.30, 34.80], glass7: [35.60, 35.90], out8: 36.78,
  // B8 (36.90-43.54): "Cái ống tre của ông Cổng là" 36.90-38.0 ; "token bucket." 38.1-38.66 ; "Mỗi yêu cầu lấy một thẻ." 39.38-40.68 ; "Thẻ được thêm vào đều đặn." 41.02-41.96 ; "Ống rỗng thì từ chối." 42.44-43.38
  bucketPlaque: [36.96, 37.26], bucket8: [37.10, 37.40], lbl8: [38.15, 38.45], takeReq: [39.45, 39.75], takeTok: [39.95, 40.25], refill8: [41.10, 41.50, 41.90], chipRefill: [41.05, 41.35],
  empty8: [42.46, 42.76], xReq8: [42.80, 43.05], chipEmpty: [43.00, 43.30], out9: 43.72,
  // B9 (43.84-48.72): "Ống đầy thì một đợt khách dồn tới vào ngay được" 43.84-45.71 ; "tối đa bằng số thẻ trong ống." 46.16-47.52 ; "Gọi là burst." 47.95-48.56
  burstPlaque: [43.98, 44.28], full9: [43.95, 44.25], reqs9: [44.55, 44.70, 44.85, 45.00, 45.15], lim9: [44.30, 44.60], eq9: [46.20, 46.50], sixth9: [47.00, 47.30], out10: 48.90,
  // B10 (49.02-56.30): "Bị từ chối," 49.02-49.66 ; "máy nhận mã HTTP 429" 50.13-52.2 ; "Too Many Requests," 52.46-53.21 ; "gửi quá nhiều." 53.42-54.05 ; "Có thể kèm lời dặn bao lâu nữa thử lại." 54.5-56.14
  http10: [49.10, 49.40], xGate10: [49.30, 49.55], back10: [50.20, 50.50], card10: [50.60, 50.90], tmr10: [52.50, 52.80], retry10: [54.55, 54.85], glass10: [55.20, 55.50], out11: 56.40,
  // B11 (56.60-64.76): "...riêng cho từng người dùng:" 56.60-58.35 ; "mỗi người một ống," 58.76-59.48 ; "hoặc một hạn mức tổng cho cả kỳ," 59.83-61.09 ; "gọi là quota —" 61.55-62.25 ; "để một người gửi dồn" 62.53-63.47 ; "không làm khó tất cả." 63.65-64.58
  peruserPlaque: [56.70, 57.00], users11: [56.95, 57.30, 57.65], tubes11: [58.80, 59.05, 59.30], quotaMeter: [59.85, 60.15], period11: [60.55, 60.85], quotaLbl: [61.55, 61.85], heavy11: [62.55, 62.70, 62.85, 63.00, 63.15], xHeavy: [63.20, 63.50], pass11: [63.70, 64.00], out12: 64.95,
  // B12 (65.06-72.90): "Khác với làng ở chỗ:" 65.06-65.83 ; "không có thẻ tre nào." 66.12-66.99 ; "Máy chỉ giữ một con số đếm cho mỗi người —" 67.39-69.05 ; "và khi chạy nhiều máy," 69.3-70.11 ; "giữ con số ấy khớp nhau" 70.4-71.61 ; "lại là một bài toán." 71.73-72.53
  diffPlaque: [65.14, 65.44], tube12: [66.14, 66.40], gone12: [66.60, 66.90], chipA12: [66.20, 66.50], machine12: [67.45, 67.75], count12: [68.00, 68.30], user12: [68.60, 68.90],
  macs12: [69.35, 69.65, 69.95], chipB12: [69.30, 69.60], sync12: [70.50, 70.80, 71.10], ring12: [71.75, 72.05],
  // B13 (73.20-75.60): "Mở cổng cho tất cả cùng lúc" 73.20-74.36 ; "thì không ai vào được." 74.66-75.46
  closing1: [73.30, 73.58], closing2: [74.66, 74.94], closingOff: 75.56, seal13: [75.10, 75.30], gate13: [73.10, 73.40], stream13: [73.40, 73.70, 74.00],
  // B14 (75.90-78.54): "Nhưng rồi…" 75.90-76.24 ; "hội làng còn đông hơn —" 76.45-77.21 ; "không thể từ chối mãi." 77.56-78.37
  nextPlaque: [76.00, 76.30], nextOff: 78.58, tease: [76.00, 76.30], mam14: [76.50, 76.65, 76.80, 76.95, 77.10, 77.25], pot14: [77.45, 77.80], steam14: 77.90,
  // wash to paper in the silence 78.58-79.14 ; then the outro beat 79.14-81.46 with the seal and both disclaimers
  sealEnd: [79.14, 79.34], disclaim: [79.14, 79.49], subOutroOff: 81.56,
};

// ---- sound events (foley + cues), exported through window.EV for mix.py ----
export function events() {
  const E = [], add = (t, type, o = {}) => { if (t != null && isFinite(t)) E.push({ t: +t.toFixed(3), type, ...o }); };
  // B1: silence for 0.1 s, then a zither note (mix.py); paper as the colours land; the plaque; crowd murmur; the stall tilts
  add(0.05, 'baren', { d: .45, v: .7 }); add(0.35, 'block', { v: .4 });
  add(Q.hookPlaque[0], 'slip', { v: .8 }); add(Q.hookStamp[0], 'seal', { v: .9 });
  add(0.3, 'crowd', { d: 2.1, v: .5 }); Q.fall1.forEach(t => add(t, 'thud', { v: .35 })); add(Q.tilt1[0], 'creak', { v: .5 });
  // B2: the gate, the old man, the street fills, ten flags
  add(Q.slide12[0], 'scroll', { d: .26, v: .45 });
  add(Q.villagePlaque[0], 'slip', { v: .7 }); add(Q.villagePlaque[1] + .1, 'seal', { v: .6 }); add(Q.gate2[0], 'block', { v: .45 }); add(Q.cong2[0], 'paper', { v: .3 });
  add(3.0, 'crowd', { d: 3.9, v: .35 }); Q.street2.forEach(t => add(t, 'paper', { v: .25 })); add(Q.marketPlaque[0], 'slip', { v: .6 });
  Q.flags2.forEach((t, i) => i % 2 === 0 && add(t, 'tach', { v: .3 }));
  // B3: normal market: a few steps, a sale
  add(Q.slide23[0], 'scroll', { d: .26, v: .45 });
  add(Q.normalPlaque[0], 'slip', { v: .7 }); add(Q.gate3[0], 'block', { v: .4 }); add(Q.cong3[0], 'paper', { v: .3 });
  Q.walk3.forEach((t, i) => add(t, 'steps', { d: .25, v: .12 })); add(8.85, 'rice', { v: .5 });
  // B4: ten times the people; the gate jams
  add(Q.slide34[0], 'scroll', { d: .26, v: .45 });
  add(Q.festPlaque[0], 'slip', { v: .7 }); add(10.0, 'block', { v: .4 });
  Q.crowd4.forEach(t => add(t, 'paper', { v: .4 })); add(10.8, 'crowd', { d: 3.2, v: .6 }); Q.push4.forEach(t => add(t, 'tach', { v: .3 })); add(Q.ring4[0], 'dull', { v: .65 }); add(Q.ring4[0] + .1, 'snap', { v: .4 });
  // B5: one group fills the stall; the others wait
  add(Q.slide45[0], 'scroll', { d: .26, v: .45 });
  add(Q.groupPlaque[0], 'slip', { v: .7 }); add(Q.stall5[0], 'block', { v: .45 }); add(Q.hai5[0], 'paper', { v: .3 });
  Q.group5.forEach(t => add(t, 'paper', { v: .3 })); Q.others5.forEach(t => add(t, 'paper', { v: .25 })); Q.hg5.forEach(t => add(t, 'tach', { v: .22 }));
  // B6: the bamboo tube
  add(Q.slide56[0], 'scroll', { d: .26, v: .45 });
  add(Q.tubePlaque[0], 'slip', { v: .7 }); add(Q.gate6[0], 'block', { v: .4 }); add(Q.cong6[0], 'paper', { v: .3 }); add(Q.tube6[0], 'block', { v: .5 });
  add(Q.row1[0], 'slip', { v: .5 }); Q.drops6.forEach(t => add(t, 'tach', { v: .4 })); add(Q.row2[0], 'slip', { v: .5 }); add(Q.notch6[0], 'lock', { v: .5 }); add(Q.full6[0], 'dull', { v: .5 });
  add(Q.pay6[0], 'paper', { v: .3 }); add(Q.tok6[0], 'tach', { v: .45 }); add(Q.row3[0], 'slip', { v: .5 }); add(Q.empty6[0], 'wet', { v: .3 }); add(Q.wait6[0], 'tach', { v: .3 });
  add(Q.quotaSlip[0], 'slip', { v: .55 }); add(Q.board6[0], 'block', { v: .45 }); Q.boxes6.forEach(t => add(t, 'tach', { v: .3 }));
  add(Q.hedge6[0], 'wind', { d: 1.8, v: .3 }); add(Q.sit6[0], 'paper', { v: .3 }); add(Q.hg6[0], 'tach', { v: .3 }); Q.away6.forEach(t => add(t, 'steps', { d: .2, v: .1 }));
  // B6 -> B7: the one mõ, then the paper is turned
  add(Q.flipA[0], 'flip', { d: .75, v: .8 }); add(Q.mo1, 'mo', { v: 1 });
  // B7
  add(Q.ratePlaque[0], 'slip', { v: .8 }); add(Q.ratePlaque[1] + .1, 'seal', { v: .9 }); add(Q.apiIn[0], 'block', { v: .45 }); Q.reqs7.forEach(t => add(t, 'tach', { v: .3 }));
  add(Q.limIn[0], 'block', { v: .4 }); add(Q.redLim[0], 'dull', { v: .7 }); add(Q.subIn7, 'slip', { v: .4 }); add(Q.pass7[0], 'pen', { d: .3, v: .3 }); add(Q.pass7[1], 'pen', { d: .3, v: .3 }); add(Q.glass7[0], 'tach', { v: .4 });
  // B8
  add(Q.out8, 'wash', { d: .3, v: .35 });
  add(Q.bucketPlaque[0], 'slip', { v: .7 }); add(Q.bucket8[0], 'block', { v: .45 }); add(Q.lbl8[0], 'slip', { v: .45 });
  add(Q.takeReq[0], 'pen', { d: .3, v: .3 }); add(Q.takeTok[0], 'tach', { v: .45 }); Q.refill8.forEach(t => add(t, 'tach', { v: .35 })); add(Q.chipRefill[0], 'slip', { v: .45 });
  add(Q.empty8[0], 'block', { v: .45 }); add(Q.xReq8[0], 'dull', { v: .6 }); add(Q.chipEmpty[0], 'slip', { v: .45 });
  // B9
  add(Q.out9, 'wash', { d: .3, v: .35 });
  add(Q.full9[0], 'block', { v: .45 }); add(Q.lim9[0], 'block', { v: .35 }); Q.reqs9.forEach(t => add(t, 'tach', { v: .3 })); add(Q.eq9[0], 'slip', { v: .45 }); add(Q.sixth9[0], 'dull', { v: .6 }); add(Q.burstPlaque[0], 'slip', { v: .6 });
  // B10
  add(Q.out10, 'wash', { d: .3, v: .35 });
  add(Q.http10[0], 'pen', { d: .3, v: .3 }); add(Q.xGate10[0], 'dull', { v: .6 }); add(Q.back10[0], 'pen', { d: .3, v: .3 }); add(Q.card10[0], 'slip', { v: .6 }); add(Q.tmr10[0], 'slip', { v: .45 }); add(Q.retry10[0], 'slip', { v: .45 }); add(Q.glass10[0], 'tach', { v: .4 });
  // B11
  add(Q.out11, 'wash', { d: .3, v: .35 });
  add(Q.peruserPlaque[0], 'slip', { v: .7 }); Q.users11.forEach(t => add(t, 'paper', { v: .3 })); Q.tubes11.forEach(t => add(t, 'block', { v: .4 }));
  add(Q.quotaMeter[0], 'block', { v: .45 }); add(Q.period11[0], 'pen', { d: .3, v: .3 }); add(Q.quotaLbl[0], 'slip', { v: .45 });
  Q.heavy11.forEach(t => add(t, 'tach', { v: .25 })); add(Q.xHeavy[0], 'dull', { v: .6 }); add(Q.pass11[0], 'pen', { d: .3, v: .3 });
  // B12
  add(Q.out12, 'wash', { d: .25, v: .3 });
  add(Q.diffPlaque[0], 'slip', { v: .7 }); add(Q.tube12[0], 'block', { v: .4 }); add(Q.chipA12[0], 'slip', { v: .45 }); add(Q.gone12[0], 'wash', { d: .4, v: .25 });
  add(Q.machine12[0], 'block', { v: .4 }); add(Q.count12[0], 'tach', { v: .4 }); add(Q.user12[0], 'paper', { v: .3 }); add(Q.chipB12[0], 'slip', { v: .45 });
  Q.macs12.forEach(t => add(t, 'block', { v: .35 })); Q.sync12.forEach(t => add(t, 'pen', { d: .3, v: .25 })); add(Q.ring12[0], 'snap', { v: .5 });
  // B13: the sheet is turned back, the cartouche, the seal
  add(Q.flipB[0], 'flip', { d: .75, v: .8 });
  add(Q.gate13[0], 'block', { v: .4 }); Q.stream13.forEach(t => add(t, 'paper', { v: .25 }));
  add(Q.closing1[0], 'slip', { v: .6 }); add(Q.closing2[0], 'slip', { v: .5 }); add(74.0, 'wind', { d: 1.8, v: .25 });
  add(Q.seal13[0], 'seal', { v: 1.1 });
  // B14: slide to the teaser: courtyard trays, the empty pot
  add(Q.slide1314[0], 'scroll', { d: .26, v: .5 }); add(Q.nextPlaque[0], 'slip', { v: .7 }); add(Q.tease[0], 'paper', { v: .5 });
  Q.mam14.forEach(t => add(t, 'block', { v: .35 })); add(Q.pot14[0], 'dull', { v: .55 }); add(Q.pot14[1], 'drip', { v: .3 });
  // outro: the blank sheet, the seal and the two lines
  add(Q.rinse[0], 'wash', { d: .6, v: .6 }); add(Q.sealEnd[0], 'seal', { v: 1.25 }); add(Q.disclaim[0], 'slip', { v: .6 });
  return E;
}
