# QA — 2026-029-ds29-lang-om-khong-ai-biet

## Vòng 1 (2026-10-29) — Kết quả: PASSED (có điều kiện nghe tai)
**0 blocker, 0 major, 6 minor (#1-#6), 7 mục cần người nghe, 4 info (#7-#10).**
File kiểm: exports/2026-029-ds29-lang-om-khong-ai-biet.vi.all.mp4, captions/ds29.vi.srt (58 cue), script.vi.md v2.1, storyboard.md, fact-check.md (passed, có re-check v2 và changelog v2.1), research/sources.md (S1-S5), assets/audio/vo.vi/vo.json (13 nhịp + outro), exports/_build/events.json, assets/LICENSES.md, series/dinh-sinh/pronunciation.tsv, series/dinh-sinh/outline.md. Đã trích và NHÌN ~230 khung ffmpeg: lưới 1 khung/giây suốt 0-82s (21 tấm ghép), cộng khung dày ở hook (0.1-0.8), chuyển nhịp 5 (20.4-21.4), cuối nhịp 4 (30.6-32.6), vòng đỏ và đò (33.4-36.1), lật sang mặt sau (36.2-36.7), mở nhịp 7 (36.9-38.4), chip "hỏng ở đâu, vì sao?" (42.0-42.5), mở nhịp 8 (42.7-48.2), lật về (72.0-72.6), teaser và đuôi (77.4-78.5), cộng đo pixel 4 khung/giây trên mặt sau (36.5-72.2) cho bbox nội dung và độ trống từng dải. QA không nghe được audio; dùng Whisper medium (faster-whisper, venv TTS của dự án) làm proxy, không thay cho tai.
(Đánh số nhịp dưới đây theo script/vo.json: 13 nhịp + outro. Storyboard gọi nhịp 5 là B5a-d và các nhịp mặt sau là B7-B11 khớp script 7-11.)

## Kỹ thuật (ffprobe + ebur128=peak=true)
- 1080x1920, H.264 yuv420p, AAC 48 kHz stereo, **24 fps** (ngoại lệ Lemo, docs/04), **83.000s**, 1992 frame (VO kể hết 77.69s, outro 78.29-80.61s, đuôi tới 83.0s); trong khung 30-90s. Header script ghi "~85-90s / 91s" là ước lượng cũ (storyboard đã ghi chú), không phải lỗi video.
- Loudness **-14.0 LUFS** (đạt), LRA 2.6 LU, **true peak thật -1.5 dBTP** (đo lại bằng `ebur128=peak=true` trên file mp4; `volumedetect` max -1.5 dB). Đạt ngưỡng <= -1 dBTP, không clip; nhưng chỉ hở 0.5 dB so với ngưỡng (xem #8).
- Im lặng: chỉ 80.46-83.00 (đuôi sau outro), theo thiết kế. Không quãng lặng nào khác ở ngưỡng -45 dB / 0.4s.
- **Mõ**: `events.json` có đúng **một** `mo` ở **36.43s** (v=1), trong gap lật 36.31-36.61; không có `log_drum` nào khác. Khớp storyboard và LICENSES.md (dòng Mõ "đúng 1 lần ở 36.43s", ghi **xấp xỉ**, VSCO + VCSL CC0).
- LICENSES.md dòng 1: "# Asset licenses — 2026-029-ds29-lang-om-khong-ai-biet" đúng ID. Có VCSL + VSCO (CC0), SFX tổng hợp, font OFL (Alfa Slab One, Noto Serif, Noto Sans Mono), TTS Apache-2.0 + xác nhận người dùng (2026-10-26). Đạt.
- Nhạc lấn lời: không đo riêng được, cần tai.

## Nội dung
- **VO khớp script v2.1**: so bằng mã, 13/13 nhịp trong vo.json (`text`) khớp cột VO của script **từng ký tự** (đã bỏ "*(tiếng mõ)*", markdown). Nhịp 7 đúng "Trong hệ thống". `tts_text` = `text` ở mọi nhịp (không từ nào bị thay phát âm). Nhịp 14 (`kind: outro`) = "Follow kênh và ấn thích để không bỏ lỡ video mới!" = `series/dinh-sinh/outro.vi.txt`.
- **SRT**: ghép cue theo nhịp = text vo.json cho cả 14 nhịp (so bằng mã). Cue 54 (cartouche kết) xuống dòng giữa "đông," và "đoán"; cue 57 outro nguyên văn; cue 58 disclaimer 2 dòng. Không lệch chính tả.
- **Chữ trên hình khớp script đã fact-check** (đã NHÌN khung): hook `"MỌI THỨ ỔN!" / cả chợ đang chờ`; `LÀNG ĐÌNH SINH / 9.500 người` -> `CHỢ CHẬM HẲN`; `ĐI MỘT VÒNG / nhà nào cũng sáng đèn`; `AI CŨNG THẤY CHẬM / không ai biết ở đâu`; plaque nhịp 5 in dần 4 dòng "Bắt mạch / Sổ trực / Dải vải chàm theo thư / Đánh trống khi dân chờ lâu"; `LẦN THEO DẢI VẢI CHÀM / -> kẹt ở bến đò`; `OBSERVABILITY / khả năng quan sát` + chip "hỏng ở đâu, vì sao?"; `metrics` + chip "= số đo"; `logs` + chip "= sự kiện + thời điểm"; `traces / đường đi của một yêu cầu` + chip `trace_id đi kèm yêu cầu`; `latency / traffic / errors / saturation`; `KHÁC VỚI LÀNG`, `200 OK`, thẻ `"còn trả lời" ≠ khoẻ`; cartouche đỏ; `TẬP SAU / Đêm kho lương cháy`; plaque đuôi. Số trên hình: chỉ "9.500 người" (ASSUMPTION trong script/fact-check) và "200 OK" (nhãn). Không có số/tên sản phẩm nào khác.
- **Hai tiêu đề lấy từ lời đọc** ("tự phát tín hiệu" nhịp 8, "BỐN TÍN HIỆU VÀNG" nhịp 10, không có ở cột on-screen): cả hai là cụm nguyên văn trong VO (nhịp 8 "hệ thống phải tự phát tín hiệu"; nhịp 10 "bốn tín hiệu vàng") và nằm trong khẳng định đã fact-check: fact-check #6 (S1 "the application code must emit signals such as traces, metrics, and logs") và #9 + re-check v2 (S4 "The four golden signals of monitoring are latency, traffic, errors, and saturation"). Không thêm khẳng định nào: không "Google", không "ba trụ cột", không "chỉ cần bốn", không ngưỡng/số. **"Bốn tín hiệu vàng" đúng nguồn S4, không lẫn với "ba trụ cột" (metrics/logs/traces)**: hình tách rõ hai cụm (nhịp 8-9 ba tín hiệu telemetry; nhịp 10 bốn ô golden signals). Đạt.
- **Đối chiếu kỹ thuật với nguồn** (đã NHÌN hình): sơ đồ 6 service nét đứt + con mắt ngoài khung + "?" = hỏi hệ thống từ bên ngoài [S1]; service phát hai mũi tên ra `metrics` (biểu đồ đường, "= số đo", bàn tay bắt mạch) và `logs` (dòng có đồng hồ, "= sự kiện + thời điểm", cuốn sổ) [S1][S2]; `traces`: 4 service nối nhau, đường đỏ đi qua, thẻ id giống nhau ở mọi service và mọi span, thẻ = lá thư dải vải chàm [S1][S3]; bốn ô latency (đồng hồ cát), traffic (3 mũi tên vào), errors (X), saturation (cột đầy) [S4]; trống + người chờ + đồng hồ cát vòng đỏ, lò có khói gạch chéo = báo động theo triệu chứng, không chỉ vì lò nóng [S4]; "200 OK" + đồng hồ cát vòng đỏ + "còn trả lời ≠ khoẻ"; máy "chưa cài" nét đứt + mắt + "?" = chỉ kể những gì đã cài [S1][S5]. Hình không thêm số liệu, đơn vị, ngưỡng hay tên công cụ. Đạt.
- **Số lá thư / vạch đếm / dòng sổ chỉ là minh hoạ**: 3 trạm có sổ, 3-4 dòng log, 4 span, 4 thẻ id, 3 thư kẹt ở bến không kèm chữ số hay nhãn; không đọc thành số liệu. Đạt. (Riêng ý "đò chở được nửa" xem #4.)
- **"Chín nghìn rưỡi / 9.500 người"** là số giả định: ghi ASSUMPTION ở script (cột nhãn nhịp 2) và fact-check #2; trên hình là "9.500 người" trong cartouche làng, không đóng khung "minh hoạ"; chân đuôi video ghi "Làng Đình Sinh là làng hư cấu" (78.5-83.0). Theo thông lệ series (ds17-ds25) đạt; cần người xem hiểu từ ngữ cảnh làng hư cấu. Mô tả đăng bài nên nhắc lại (kiểm khi có publish.md).
- **Hook**: có nội dung chứng minh (nhịp 2-4: chợ chậm, đi một vòng ổn, không ai biết chậm ở đâu). Không clickbait. Tắt tiếng vẫn hiểu: plaque `"MỌI THỨ ỔN!" / cả chợ đang chờ` hiện từ ~0.3s (rõ đủ ở 0.5s), anh Tuần giơ đèn lồng cười (0.5), hàng người chờ ở quầy + bà Hai (0.8). Khung 0.0-0.3 là giấy khung viền nhạt (theo thiết kế series).
- **Câu kết (nhịp 12)**: cartouche đỏ son 3 dòng "Không đo thì chỉ đoán. / Mà làng càng đông, / đoán sai càng đắt." (72.56 / 73.54 / 74.54) ghép từng ký tự với VO và script; bà Hai quầy đông hàng, ấn đỏ góc tranh (74.95). OPINION theo thông lệ series (câu kết bible), không số liệu. Đạt.
- **Tên tập sau**: teaser plaque "TẬP SAU / Đêm kho lương cháy" = tiêu đề tập 30 trong `outline.md` (hàng 30 "Đêm kho lương cháy"). Hàng 29 của outline đã đổi thành "buộc dải vải chàm theo một lá thư" (ghi chú fact-check đã được xử lý). Đạt.
- **Teaser (75.7-77.7)**: kho lương mái đỏ + cửa đen (75.8), lửa vàng đỏ cháy mái, trăng lưỡi liềm, sao, khói, trống (76.5-77.4). Nhận ra được (to, rõ, chiếm nửa khung), không nhầm trăng tròn / lò rèn.
- **Mặt trước không xuyên mặt sau**: khung lật 36.4/36.5 (olive phẳng) và 72.2/72.4 sạch; khung 36.2-36.3 và 72.0 là cảnh/trang kề nhau đang co lại, hết chữ trước khi mở. Đạt.
- **Đuôi (78.29-83.0)**: giấy trắng + ấn; plaque disclaimer 2 dòng "Làng Đình Sinh là làng hư cấu. / Giọng đọc được tạo bằng TTS." **hiện cùng lúc** phụ đề outro (khung 78.3 ấn đang hiện; 78.5-80.6 có đủ ấn + plaque + outro; từ 80.7 chỉ còn ấn + plaque). Không chồng nhau (plaque y ~950-1120 trong thang 1920, phụ đề outro ~1306-1460). Đạt.
- **Biểu tượng đọc nhầm**: trăng lưỡi liềm; lò có khói; đồng hồ cát có cát (hai bầu khác nhau); dấu "?" và con mắt rõ; X lỗi trong vòng tròn không giống nút đóng cửa sổ. "≠" xem #5.
- **Mô tả (publish)**: chưa có publish.md (theo yêu cầu không tạo). Nháp trong storyboard có chân mô tả "làng hư cấu" + TTS, bật khai báo AI. QA kiểm lại khi publisher-prep tạo file.
- **PII / nhạy cảm**: không có ở bất kỳ khung nào (không terminal/tab/tên thật).

## Kiểm các bài học QA trước
- **Hình/mũi tên quan trọng có THỰC SỰ hiện**: có. Dải vải chàm buộc vào lá thư (23.5-26), 3 chấm tích trạm (25.2-25.9), đường chấm đỏ + chồng thư + vòng đỏ bến (32.6-34.6), vòng đỏ ở service (41.3), hai mũi tên phát tín hiệu (44.0), mũi tên chui vào service trace + đường đỏ + thẻ id (51.5-55), bốn ô đủ biểu tượng, trống + vòng đỏ người chờ (62.3-63.5), vòng đỏ đồng hồ cát (68.55). Không mất mũi tên/vòng kiểu ds19.
- **Bước hoạt hoạ chạy thật**: có — sổ trực viết dần từng dòng (22.2-23.1, 29.2-30.3); thư đi qua 3 trạm (25.2-25.9); chấm đỏ đi theo cung (31-33); span thanh xuất hiện lần lượt (51.6-53.3); thẻ id rơi từng service (53.6-54.1); log thêm từng dòng (48.4-49.4).
- **Khung gần trống > 1s ở đầu nhịp mặt sau**: không có nhịp trống hoàn toàn; mỗi nhịp có tiêu đề + hình ngay (OBSERVABILITY + khung nét đứt 36.80-37.0; tự phát tín hiệu 42.95 + service 43.5; traces 50.85 + service 51.0; BỐN TÍN HIỆU VÀNG 57.0 + bốn khung rỗng 57.35; KHÁC VỚI LÀNG 65.95 + đèn lồng 66.25). Nhưng nhịp 8 thưa lâu: **43.0-45.1 chỉ có service + hai mũi tên ra (không nhãn), nửa dưới trống tới 49.2** (#1).
- **Nhịp 10, 11 hình nhỏ**: có, xem #2. Nhịp 5 tờ 2-3 (21.0-26.1): sổ to + 3 trạm + thư, không thưa; chấp nhận.
- **Nội dung vượt x > 900**: mặt sau: không có chữ/hình quan trọng quá 900; mép lớn nhất đo được là **x = 902** (plaque "BỐN TÍN HIỆU VÀNG" và hộp 2 cột bên phải của lưới bốn ô, 57.25-65.75; hở 2 px so với 900, chữ nằm trong ~880) và 892 (nhịp 8 log, 49.25-50.5); chip nhịp 11 <= 891. Mặt trước: hai khung **2.75s và 29.0s** có nội dung tới x=1009 / 946 vì đang **trượt chuyển tờ** (sự kiện `scroll` 2.66, 28.92, mỗi lần 0.26s; cảnh cũ trượt trái, cảnh mới vào phải); đó là cử chỉ chuyển cảnh, không phải chữ nằm trong safe zone phải; chấp nhận được (info #7).
- **Đuôi plaque + outro cùng lúc**: có (78.29-78.5, xem trên).
- **Teaser nhận ra được**: có.
- **Biểu tượng đọc nhầm**: không (trừ "≠" #5).
- **Đúng MỘT mõ (36.43)**: có, khớp events.json/LICENSES.md.
- **LICENSES dòng 1 đúng ID**: có.
- **True peak**: đo lại -1.5 dBTP (xem Kỹ thuật).

## Đối chiếu nhận dạng giọng (Whisper medium, bản mix; không thay cho tai)
| Thuật ngữ / điểm | Kết quả ASR | Nhận định |
|---|---|---|
| **observability** (nhịp 7, ~38) | "observability" đúng | ok (tsv `ok`) |
| "Trong hệ thống" (nhịp 7, ~36.7) | "Đông hệ thống" | ASR nhiễu sát tiếng mõ; **cần tai** (câu dẫn cố định) |
| **service** (nhịp 9, ~53) | "service" đúng | ok; tsv đã có `service ok` (storyboard ghi "chưa có" là cũ) |
| **Metrics** (nhịp 8, ~45) | "metrics" đúng | ok (tsv `ear-ok`) |
| **Logs** (nhịp 8, ~47.8) | "LOCKS" | nghe như "lốc"; tsv `ear-ok` (cách 1 theo "log"); **cần tai** |
| **Traces** (nhịp 9, ~50.9) | "Phrases" | ASR nhiễu; tsv `ok`; **cần tai** |
| "tín hiệu" (nhịp 8, ~44) | "tiến hiệu" | nhiễu ASR; **cần tai** |
| "bốn tín hiệu vàng" (nhịp 10, ~58) | "4 tín hiệu vạng" | nhiễu ASR; **cần tai** (vàng/vạng) |
| "Ít nhất" (nhịp 10) | "Nghiệt nhất" | nhiễu ASR; cần tai |
| **dải vải chàm** (nhịp 5, 6, 9) | "giải vài trăm" (3 lần, nhất quán) | ASR nghe "dải vải trăm"; **cần tai** (chàm) |
| **bắt mạch** (nhịp 5, ~17, 47) | "bắt mạch" đúng | ok |
| **chín nghìn rưỡi** (nhịp 2, ~4) | "9 nghìn giữa người" | ASR nhiễu "rưỡi"; **cần tai** |
| "mái chèo" (nhịp 6, ~35) | "máy trẹo" | nhiễu ASR; cần tai |
| "Cái giá" (nhịp 5, ~28.4) | "ké giá" | nhiễu ASR; cần tai |
| "Thầy Phúc" / "Làng Đình Sinh" / "Anh Tuần" | "Thời Phúc" / "Thằng Bình Sinh" / "Anh Tuấn" | nhiễu ASR (giống các tập trước); cần tai nghe "Làng", "Thầy", "Tuần" |
| "Còn trả lời" (nhịp 11, ~68) | "Con trả lời" | nhiễu; cần tai |
| "Nhưng rồi… đêm ấy, kho lương cháy" (nhịp 13) | "Nhưng rồi, để máy không lưng cháy" | nhiễu ASR sát cuối; cần tai |
| Nhịp 12 (câu kết), nhịp 11 phần còn lại, nhịp 10 phần "triệu chứng người dùng thấy" | đúng | ok |
| Follow outro | đúng | ok |
Nhiễu ASR giống các tập trước nên không tính lỗi; các dòng "cần tai" là điều kiện của gate.

## Safe zone / hook / nhấp nháy
- Bảng chuẩn docs/04: trên ~250px, phải ~180px, trái ~60px, dưới ~450px (y > 1470). Plaque tiêu đề y ~260-440 (>= 250); phụ đề y ~1306-1464 (<= 1470); cartouche kết y ~1080-1310; plaque đuôi y ~950-1120. Chữ mặt sau serif/mono ~44-50px; nhãn mono `metrics`/`logs` ~40px, chip "= số đo" ~40px (info, như ds25).
- Phụ đề <= 2 dòng ở mọi khung. Không chữ tràn/đè safe zone. Plaque nhịp 5 (4 dòng) rộng nhất ~720px, dịch trái, chữ trong 1010 nhưng lệch tâm nhẹ (dòng chữ căn giữa theo cột chữ, không theo biểu tượng ấn); chấp nhận.
- Chip chồng phụ đề: không chồng. Chip "hỏng ở đâu, vì sao?" (y ~1190-1260) cách phụ đề (y ~1306) ~50px.
- Màu: vàng chỉ dải đất hẹp + màu nhân vật/mũ/lõi lửa; mặt sau giấy olive nhạt, mực chàm/xanh tre, điểm nhấn đỏ (ấn, vòng, trống, chấm). Không vàng phủ rộng. Đạt.
- Nhấp nháy: chỉ hai lần lật (36.25-36.75, 72.07-72.57; nền olive phẳng ~0.3s mỗi lần, tương phản thấp) và các wash 0.3-0.6s (42.6, 50.6, 56.75, 65.75, 70.05, 71.0, 77.75); không > 3 lần/giây. Đạt.
- Bảng đếm / sổ / thư nhịp 5-6 không đè nhau (khác ds25).

## Lỗi
| # | Timestamp | Mô tả | Mức độ |
|---|---|---|---|
| 1 | 43.0-49.2 (nhịp 8) | Mặt sau thưa, nửa dưới trống lâu: 43.0-45.1 chỉ có plaque + service nhỏ ở mép trái (x ~110-260) + hai mũi tên ra, chưa có nhãn (`metrics` 45.12); toàn bộ nội dung nằm trong y ~560-1040, vùng y 1040-1290 trống cho tới 49.25 (log, cuốn sổ), vùng y 920-1100 gần trống tới 48.0. Người tắt tiếng thấy ~2s chỉ hai mũi tên mà VO đã nói "tự phát tín hiệu... Metrics". Gần đúng điều người dựng báo (43.6-45.1 nửa dưới trống ~1.5s); đo thực tế 43.0-45.1 + dải dưới tới 49.2. Đề xuất: nhãn `metrics`/`logs` hiện sớm cùng mũi tên ra (~44.0), hoặc dời/phóng to nhóm hình xuống giữa vùng 560-1250. | minor |
| 2 | 57.25-62.4 (nhịp 10), 66.25-69.0 và 70.25-71.2 (nhịp 11) | Hình nhỏ, lệch trên: lưới 4 ô golden signals chỉ rộng ~780 x 560 px (y 445-1005) và nội dung dừng ở y ~992 tới 62.3 (trống đến 62.3 mới có cái trống); nhịp 11 (đèn lồng, service, đồng hồ cát, mỗi vật ~130-190 px) nằm trong y 380-975, và 70.25-71.2 chỉ tới y ~870 (máy phát tín hiệu), phần y 980-1290 (66.2-69.0) và 870-1290 (70.25-71.2) trống. Đọc được, nhưng thưa so với khung 1920. Đề xuất: phóng ~1.3x hoặc dời xuống giữa. | minor |
| 3 | 42.2-42.55 (nhịp 7) | Chip "hỏng ở đâu, vì sao?" chỉ hiện ~0.4s (hiện 42.07, đầy đủ từ 42.2, mờ cùng wash từ 42.5/42.6). Khó đọc khi tắt tiếng; VO/phụ đề "vì sao." vẫn bù. Đề xuất: đưa chip sớm ~0.5s hoặc kéo wash chậm 0.3s. | minor |
| 4 | 34.9-36.3 (nhịp 6) | "Đò chở được nửa" chưa hiện bằng hình: đò là khối đen phẳng, không thấy thư nào nằm trong đò (storyboard ghi "đò chở 2 thư (35.40)"; khung 35.6/36.1 chỉ thấy 3 lá thư xếp ở bến và một mái chèo gãy). Ý "nửa" chỉ nằm ở phụ đề/VO; vòng đỏ ở mái chèo (34.3-34.9) là phần hình rõ nhất. Không sai kỹ thuật; thiếu hình minh hoạ "một nửa". Đề xuất: vẽ 2 thư trên đò sáng màu hoặc bỏ ghi chú trong storyboard. | minor |
| 5 | 68.8-72.07 (nhịp 11) | Thẻ `"còn trả lời" ≠ khoẻ`: dấu "≠" vẽ nhỏ, mảnh, sát chữ (không cách trước "khoẻ"), nhìn ở kích thước điện thoại như "=/khoẻ". Ký tự đúng script, nhưng khó đọc là "khác". Đề xuất: thêm khoảng trắng hai bên và phóng ~1.3x. | minor |
| 6 | 20.8-21.4 (nhịp 5, chuyển tờ P1->P2), 43.0 | Khoảng 0.4-0.5s sau mỗi lần trượt/wash chỉ còn nền + một biển trạm ở trái (21.0-21.2) hoặc plaque mờ (43.0); đúng thiết kế chuyển tờ nhưng thêm vào tổng thời gian hình thưa (#1). Hook 0.0-0.3 là giấy trống. | minor |
| 7 | 2.66-2.92, 28.92-29.18 (và 6.8, 12.14, 15.48, 20.56, 26.1, 30.59, 75.41) | Mỗi lần trượt chuyển tờ (0.26s), cảnh cũ/mới tràn ra x tới ~1009 / 946 (đo ở 2.75 và 29.0): nhân vật và biển trạm vượt đường safe zone phải trong ~0.26s; không có chữ quan trọng bị cắt (plaque nằm trong 60-900). Chấp nhận như thiết kế chuyển cảnh. | info |
| 8 | Toàn video | True peak -1.5 dBTP, chỉ hở 0.5 dB với ngưỡng -1 (mux đặt TP -1.2). Đạt nhưng sát; nếu nền tảng re-encode có thể chạm. Gợi ý (không bắt buộc): hạ TP đích ~ -2. | info |
| 9 | Plaque đóng khung | Lưới 4 ô golden signals và plaque "BỐN TÍN HIỆU VÀNG" có mép phải x=902 (hở 2px so với 900) ở 57.25-65.75; chữ nằm trong ~880. | info |
| 10 | SRT cue 57-58; storyboard | Cue outro (1:18.29-1:20.71) và disclaimer (1:18.29-1:22.94) bắt đầu cùng lúc, chồng nhau; chỉ ảnh hưởng nếu dùng SRT làm phụ đề rời (như ds13/ds16/ds20/ds25). Storyboard "Cần nghe tai" còn ghi "service chưa có trong tsv" nhưng `pronunciation.tsv` đã có `service ok`. | info |

## Cần người nghe tai trước khi đăng (QA không kiểm chắc được)
1. **"Trong hệ thống"** nhịp 7 (~36.6-37.2s, ngay sau tiếng mõ): ASR "Đông hệ thống". Câu dẫn cố định bible §5; nghe rõ "Trong". Nếu lạc: tạo lại nhịp 7 (major).
2. **"observability"** (nhịp 7, ~38.0s; ASR đúng), **"Metrics"** (nhịp 8), **"Logs"** (nhịp 8, ~47.8s; ASR "LOCKS"), **"Traces"** (nhịp 9, ~50.9s; ASR "Phrases"): nghe đúng từ tiếng Anh, "Logs" đúng cách đọc "lốc" theo tsv `ear-ok`, "Traces" không bị đọc "tờ-rây-xơ"/"phờ-rây".
3. **"service"** (nhịp 9, ~53s; ASR đúng, tsv `ok`) và "qua nhiều service" nhịp ngắt tự nhiên.
4. **"dải vải chàm"** (nhịp 5, 6, 9; ASR nhất quán "giải vài trăm"): nghe rõ "dải", "vải", "chàm" (không thành "trăm").
5. **"bắt mạch"**, **"chín nghìn rưỡi"** (nhịp 2), **"bốn tín hiệu vàng"** (nhịp 10; ASR "vạng"), "Ít nhất nên đo bốn thứ", "Còn trả lời", "mái chèo", "Cái giá".
6. "Làng Đình Sinh", "Thầy Phúc", "Anh Tuần" (ASR nhiễu như các tập trước); dấu "—" ở nhịp 6, 7, 9, 10, 11 ngắt nhịp tự nhiên; tiếng mõ đúng một lần (36.43); nhạc không lấn lời ở nhịp 8-10 (nhiều thuật ngữ tiếng Anh).
7. Mốc con của hình/phụ đề căn bằng silencedetect, chưa kiểm bằng tai: nhịp 5 (4 mốc in dần), nhịp 8 (metrics/logs), nhịp 9 (span/thẻ id), nhịp 10 (4 tín hiệu), nhịp 11.
Và xem thử trong khung UI TikTok/Reels/Shorts (đặc biệt phụ đề 2 dòng ở y ~1306-1464 và plaque nhịp 5).

## Gợi ý xử lý (không bắt buộc để qua gate)
Một lần dựng lại nhỏ cho #1, #2, #3 (và #4, #5 nếu tiện); không cần tạo lại VO trừ khi tai phát hiện lỗi ở mục 1 hoặc 4. Mọi sửa đổi phải do người dựng thực hiện; QA không sửa video.
