# Storyboard — 2026-029-ds29-lang-om-khong-ai-biet

- **Tập:** ds29 "Làng ốm mà không ai biết" (tập 29/30, Chương III) · `script.vi.md` **v2.1** (nhịp 7 "Trong hệ thống") · fact-check `passed` (+ changelog v2.1). Chỉ bản **vi** (EN tạm dừng); mọi chữ là biến trong `video/story.js` (`TXT`).
- **Công cụ chính:** `lemo-opuscar`, style `dong-ho`, 1080×1920, **24 fps**. Cấu trúc như ds25/ds20: mặt trước (chuyện làng) → **lật 2D sang mặt sau** (Engineering, mực chàm, một điểm đỏ) → lật về → câu kết → teaser → đuôi (disclaimer + outro).
- **Thời lượng — dựng từ `vo.json` MỚI** (Thanh Bình, gap 0.3s, `total` 80.61s): 13 nhịp + nhịp `outro` (nhịp 14 trong file, `kind: outro`, 78.29–80.61s, gap trước 0.6s). Phần kể hết 77.69s; hình hết **83.000s = 1992 frame** (đuôi 2.39s). **Header script ghi "~85–90s / kết 91s" là ước lượng cũ; VO thật 77.69s + outro.** `text` nhịp 1–13 khớp **từng ký tự** cột VO script v2.1 (đã so bằng mã, `tools/check_subs.mjs`); nhịp 14 khớp `series/dinh-sinh/outro.vi.txt`. `tts_text` = `text` ở mọi nhịp (không có từ nào trong pronunciation.tsv bị thay) nên phụ đề = lời đọc.
- **Mốc con:** đo trên audio thật bằng `silencedetect` (−38 dB, 0.1s) trên từng `beat_XX.wav`; mọi mốc viết dạng `at(beat, giây trong nhịp)` hoặc số tuyệt đối trong `story.js`. Không dùng Whisper cho mốc từ (lệch ~0.5s ở các tập trước).
- **Nhạc / SFX:** đàn tranh (CC0), sáo (flute thay thế), woodblock, gong nhỏ, foley tổng hợp. **Mõ đúng MỘT lần: 36.43s (frame 874), lúc lật sang mặt sau, trong gap nhịp 6→7 (36.31–36.61).** −14 LUFS, true peak ≤ −1 dBTP. License: `assets/LICENSES.md`.
- **Nhân vật (đều có trong `cast.md`, không có nhân vật mới):** anh Tuần (`anhTuan`), thầy Phúc (`thayPhuc`), bà Hai (`baHai`), bác Thiết (`bacThiet`), chú Tào (`chuTao`), người dân (`danNonLa`, `danQuaiThao`, `beHaiBui`). Không Cam, không cụ Bá, không ông Cổng.
- **Quy tắc áp dụng:** không vàng phủ rộng (vàng chỉ ở dải đất hẹp, màu nhân vật, lõi ngọn lửa, mặt trời nhỏ); mái kho/lò đỏ, mái trạm/quầy xanh; chữ mặt trước không xuyên mặt sau; phụ đề ≤ 2 dòng; chữ mặt sau ≥ 44px; nội dung mặt sau ≤ x 900 (đã quét pixel x 905–1015 sau lần dựng cuối: sạch); không số liệu ngoài những số có trong script (9.500; `200 OK`; "bốn" tín hiệu); vạch đếm, số dòng sổ, số lá thư, số vạch **là hình, không phải số liệu**; không tên sản phẩm; không khẳng định ngoài script.
- **Bài học QA ds17–ds25 áp dụng:** mọi nhịp mặt sau có tiêu đề + hình ngay đầu nhịp (OBSERVABILITY 36.80 + khung 36.95; tự phát tín hiệu 42.95 + hộp 43.00; traces 50.85 + hộp 50.95; Bốn tín hiệu vàng 57.00 + bốn khung rỗng 57.35–58.10; KHÁC VỚI LÀNG 65.95 + máy 66.45); nửa dưới mặt sau được lấp dần (dòng vết/hình theo từng từ); vòng đỏ/mũi tên có bbox đúng, đã nhìn khung; vòng đỏ ở bến đò 32.95–34.3 (≥ 0.5s kín), ở nhịp 7 từ 41.3, ở nhịp 10 từ 63.3, ở nhịp 11 từ 69.05; plaque disclaimer + outro hiện **cùng lúc** 78.29 và giữ tới hết hình; teaser to (kho lương cháy chiếm nửa khung, trăng lưỡi liềm, trống); biểu tượng dễ nhầm: trăng là lưỡi liềm (không tròn), lò có khói, đồng hồ cát có cát, lá thư có dải vải chàm + dấu đỏ.

## Lưới thời gian (frame = round(giây × 24))

| Nhịp | VO | Nội dung | Tờ |
|---|---|---|---|
| B1 | 0.00–2.64 | Hook: anh Tuần mỉm cười giơ đèn lồng; sau lưng, hàng người chờ ở quầy bà Hai (3 đợt) + đồng hồ cát (1.51). Plaque `"Mọi thứ ổn!" — cả chợ đang chờ` | H |
| B2 | 2.94–6.78 | Plaque "Làng Đình Sinh · 9.500 người" (→ "Chợ chậm hẳn" 5.34); mái làng, quầy bà Hai vắng, 4 khách đứng chờ, đồng hồ cát (6.07) | S |
| B3 | 7.08–12.12 | "Đi một vòng: nhà nào cũng sáng đèn": anh Tuần đi qua lò rèn (8.42) → kho (9.32) → bến đò (10.03), mỗi nơi có người, đèn lồng đỏ trên dây và dấu tích; dừng "Mọi thứ ổn" 11.47 | V |
| B4 | 12.42–15.46 | "Ai cũng thấy chậm — không ai biết ở đâu": mặt trời chạy từ sáng tới trưa, bà Hai che nắng, đồng hồ cát cạn dần, 3 người dân và dấu hỏi (14.56) | C |
| B5 | 15.76–30.57 | Plaque bốn dòng in dần: Bắt mạch 15.90 · Sổ trực 21.12 · Dải vải chàm theo thư 23.52 · Đánh trống khi dân chờ lâu 26.42 | P1–P4 |
| B5a | 15.76–20.45 | Thầy Phúc bắt mạch bản đồ làng thu nhỏ (16.54), nét mạch (17.0+); trạm có bảng đếm (18.78+) + đồng hồ cát (19.71) | P1 |
| B5b | 21.0–26.1 | Ba trạm; sổ trực mở to, từng dòng "đồng hồ + sự kiện" (22.21–23.08); lá thư buộc dải vải chàm (23.52) đi qua 3 trạm (25.19/25.55/25.90), mỗi trạm thêm dấu | P2 |
| B5c | 26.4–28.9 | Anh Tuần + trống đỏ (đánh từ 27.45), dân chờ, đồng hồ cát cạn | P3 |
| B5d | 29.0–30.5 | Ba trạm, sổ trực đầy dần (29.21–30.26) | P4 |
| B6 | 30.87–36.31 | Plaque "Lần theo dải vải chàm → kẹt ở bến đò"; lá thư đi theo dấu chấm đỏ qua 2 trạm tới bến đò, chồng thư ở bến (32.60), vòng đỏ quanh bến (32.95), vòng đỏ ở mái chèo gãy (34.30), đò chở 2 thư (35.40) | R |
| (lật) | 36.25–36.75 | Co `scaleX` 36.25–36.43, **mõ 36.43**, mở 36.45–36.75 | — |
| B7 | 36.61–42.61 | OBSERVABILITY (36.80); khung nét đứt + 6 service nối mũi tên (36.95–38.0); sub "khả năng quan sát" (39.10); con mắt ngoài khung + dấu hỏi (39.99–40.85); vòng đỏ ở service (41.30); chip "hỏng ở đâu, vì sao?" (42.07) | Mặt sau |
| B8 | 42.91–50.51 | "tự phát tín hiệu": service phát hai mũi tên (43.64); `metrics` + đường biểu đồ (45.12), chip "= số đo" (45.80), bàn tay bắt mạch (46.77); `logs` (47.85) + dòng "đồng hồ + sự kiện" (48.41–49.35), chip "= sự kiện / + thời điểm" (48.95), cuốn sổ (49.86) | Mặt sau |
| B9 | 50.81–56.65 | `traces` + sub (51.51); 4 service nối nhau, đường đỏ đi qua (51.55–53.30), thanh span xuất hiện theo từng service (51.75–53.25), thẻ id cùng hình (53.57–54.11), chip `trace_id` đi kèm yêu cầu (54.30), thẻ = lá thư dải vải chàm (55.00) | Mặt sau |
| B10 | 56.95–65.59 | "Bốn tín hiệu vàng": bốn khung rỗng (57.35–58.10) rồi `latency` (58.55), `traffic` (59.00), `errors` (60.45), `saturation` (61.26); trống (62.29), người chờ + đồng hồ cát (62.95), vòng đỏ (63.30); lò có khói gạch chéo (64.05–64.45) | Mặt sau |
| B11 | 65.89–72.13 | KHÁC VỚI LÀNG: đèn lồng + dấu tích, máy (66.45), bong bóng gạch (67.12), `200 OK` (68.25), đồng hồ cát vòng đỏ (68.55/69.05), thẻ "“còn trả lời” ≠ khoẻ" (68.80); rồi máy phát tín hiệu (70.24–70.6) và máy "chưa cài" nét đứt + mắt + `?` (71.0), thẻ "không cài trước thì / không có gì để xem" (71.2) | Mặt sau |
| (lật về) | 72.07–72.57 | Co 72.07–72.25, mở 72.27–72.57 | — |
| B12 | 72.43–75.39 | Cartouche đỏ son 3 dòng (72.56 / 73.54 / 74.54); quầy bà Hai đông hàng, đò đã đủ hai mái chèo chở thư; ấn đỏ góc tranh (74.95) | K |
| B13 | 75.69–77.69 | Teaser: plaque "Tập sau: Đêm kho lương cháy"; kho lương (75.78), trăng + sao (76.54), lửa cháy mái (76.90–77.30), trống (77.20) | T |
| wash | 77.75–78.23 | Rửa về giấy trắng | — |
| B14 outro | 78.29–80.61 | Ấn + `disclaimer_fiction` + `disclaimer_tts` hiện **cùng lúc** câu outro bắt đầu (78.29); giữ tới hết hình 83.0s | giấy trắng |

## Biến chữ (nguồn: cột On-screen của script)
`hook_text`, `village_head`, `market_head`, `walk_head`, `wait_head`, `p_r1..p_r4`, `route_head/sub`, `obs_head/sub`, `chip_ask`, `signal_head`, `lbl_metrics`, `chip_metrics`, `lbl_logs`, `chip_logs_1/2`, `traces_head/sub`, `trace_id`, `chip_traceid`, `golden_head`, `lbl_latency/traffic/errors/saturation`, `differs_head/a/b_1/b_2`, `lbl_200`, `closing_1..3`, `next_ep`, `outro_line`, `disclaimer_fiction`, `disclaimer_tts` — giá trị chính xác trong `video/story.js`. Hai tiêu đề lấy từ lời đọc (không có trong cột On-screen): `signal_head` "tự phát tín hiệu" và `golden_head` "Bốn tín hiệu vàng".

## Cần nghe tai (chưa có trong `series/dinh-sinh/pronunciation.tsv` hoặc còn `ear?`; không sửa file dùng chung)
- **"service"** (nhịp 9: "qua nhiều service") — **chưa có** trong tsv (có thể đọc tiếng Việt hoá hoặc ngập ngừng): nghe kỹ.
- "Trong hệ thống" (nhịp 7), "observability" (tsv `ok`, vẫn cần tai), "Metrics" / "Logs" (`ear-ok`), "Traces" (`ok`).
- Câu có dấu gạch và tên riêng: "Làng Đình Sinh", "Thầy Phúc", "dải vải chàm", "bắt mạch", "chín nghìn rưỡi".
- `trace_id`, `latency`, `traffic`, `errors`, `saturation`, `200 OK` chỉ hiện chữ, không đọc (latency có trong tsv `ok`; traffic/errors/saturation không cần).

## Ghi chú cho fact-checker / QA (phần kỹ thuật trên hình)
- Chỉ có khẳng định trong script v2.1. Ánh xạ: sơ đồ service + con mắt ngoài khung = hỏi hệ thống từ bên ngoài (S1); metrics = số đo lúc chạy (biểu đồ, bàn tay bắt mạch), logs = sự kiện có thời điểm (dòng có đồng hồ, cuốn sổ) (S1/S2); traces = một yêu cầu qua nhiều service, một id chung (thẻ giống nhau ở mọi service và mọi span) (S1/S3); bốn tín hiệu vàng và "mức đầy" (S4); báo động theo triệu chứng người dùng thấy (trống + người chờ) chứ không chỉ vì một lò nóng (S4); "200 OK" mà người dùng chờ lâu, và máy chỉ kể những gì đã cài (S1/S5).
- Số ô/lá thư/dòng sổ/vạch đếm trên hình là minh hoạ, không phải số liệu; "2 thư trong đò, 3 thư ở bến" chỉ minh hoạ "chở được nửa" bằng hình.
- "Bốn" ô golden signals = bốn tín hiệu trong VO; không có ngưỡng, đơn vị hay số đo.

## Metadata đăng bài (nháp)
- **Tiêu đề:** Làng ốm mà không ai biết — observability, metrics, logs, traces là gì?
- **Mô tả:** Đội tuần đi một vòng rồi báo "mọi thứ ổn", nhưng cả chợ vẫn chờ. Thầy Phúc dạy làng bắt mạch đều, ghi sổ trực, buộc dải vải chàm theo từng lá thư và đánh trống khi dân bắt đầu chờ lâu. Trong hệ thống, đó là observability: metrics (số đo), logs (sự kiện có thời điểm), traces (đường đi của một yêu cầu qua nhiều service) và bốn tín hiệu vàng (latency, traffic, errors, saturation); báo động theo triệu chứng người dùng thấy.
  + chân mô tả bắt buộc theo `series/dinh-sinh/publish-notes.md` (làng hư cấu + TTS), bật khai báo AI.
- **Hashtag:** #ChuyenLangDinhSinh #SystemDesign #Observability #Monitoring #Metrics #Logging #DistributedTracing #KienTrucPhanMem #Backend #HocIT
