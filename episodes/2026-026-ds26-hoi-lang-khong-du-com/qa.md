# QA — 2026-026-ds26-hoi-lang-khong-du-com

## Vòng 1 (2026-10-29) — Kết quả: PASSED (có điều kiện nghe tai)
**0 blocker, 0 major, 6 minor (#1-#6), 6 mục cần người nghe, 5 info (#7-#11).**
File kiểm: exports/2026-026-ds26-hoi-lang-khong-du-com.vi.all.mp4, captions/ds26.vi.srt (38 cue), script.vi.md v2.1, storyboard.md, fact-check.md (passed, có re-check v2 và changelog v2.1), research/sources.md (S1-S6), assets/audio/vo.vi/vo.json (13 nhịp + outro; giống hệt video/vo.json), exports/_build/events.json, assets/LICENSES.md, series/dinh-sinh/outline.md, cast.md. Đã trích 640 khung ffmpeg (8 khung/giây) để quét pixel và NHÌN: lưới 1 khung/giây suốt 0-80s (14 tờ), khung dày 0.15-0.25s ở hook (0-1.25), hai lần lật (32.1-32.85, 67.1-67.85), mở B6 (22.0-24.75), B7 (32.9-34.4), B9->B10 (50.9-52.4), B12 (69.5-71), teaser và đuôi (70-73, 74.3-75.8), chuyển B3/B4/B5 (7.0, 16.4), cộng phóng to 8 vùng ở kích thước thật. QA không nghe được audio; dùng Whisper medium (venv TTS) làm proxy, không thay cho tai.

## Kỹ thuật (ffprobe + ebur128=peak=true)
- 1080x1920, H.264 yuv420p, AAC 48 kHz stereo, **24 fps** (ngoại lệ Lemo, docs/04), **80.000s**, 1920 frame (VO kể hết 74.56s, outro 75.16-77.48, đuôi hết 80.0s); trong khung 30-90s. Header script ghi ~85-90s là ước lượng cũ; VO thật ngắn hơn, không phải lỗi.
- Loudness **-14.0 LUFS** (đạt), LRA 2.3 LU, **true peak -1.7 dBFS** (đo `ebur128=peak=true` trên mp4; đạt <= -1 dBTP, không clip). Khớp số người dựng.
- Im lặng: chỉ 77.51-80.00 (đuôi sau outro), theo thiết kế. Không quãng lặng nào khác ở -45 dB / 0.4s.
- **Mõ**: `events.json` có đúng **một** `mo` ở **32.58s** (v=1), không `log_drum` khác; khớp storyboard và LICENSES.md ("đúng 1 lần ở 32.58s"); nằm giữa quãng lặng VO 32.32-32.77 và khung olive của lần lật (khung 32.55 là nền olive). Đạt.
- LICENSES.md dòng 1: "# Asset licenses — 2026-026-ds26-hoi-lang-khong-du-com" đúng ID. VCSL + VSCO (CC0), mõ ghi "xấp xỉ", SFX tổng hợp, font OFL (Alfa Slab One, Noto Serif, Noto Sans Mono), TTS Apache-2.0 + xác nhận người dùng, ghi chú "mũi tên/X/tích vẽ bằng hình". Đạt.
- Nhạc lấn lời: không đo riêng được, cần tai.
- Nhấp nháy: chênh độ sáng trung bình lớn nhất giữa hai khung liền nhau chỉ 0.08 (tại 67.42, lần lật về). Hai lần lật (32.40-32.90, 67.10-67.85, nền olive ~0.3s) và các cuộn trang mặt trước (7.25, 11.1, 16.6, 22.1, 70.6; ~0.25s) không > 3 lần/giây. Đạt.

## Nội dung
- **VO khớp script v2.1**: so bằng mã, 13/13 nhịp trong vo.json (`text`) khớp cột VO **từng ký tự** (đã bỏ "(tiếng mõ)" và markdown). Nhịp 7 đúng "Trong hệ thống". `tts_text` = `text` trừ nhịp 9 ("load shed-ding" thay "load shedding"). Nhịp 14 (`kind: outro`) = "Follow kênh và ấn thích để không bỏ lỡ video mới!" (đúng outro.vi.txt).
- **SRT**: ghép cue theo nhịp = text vo.json cho 13 nhịp; cue 37 outro nguyên văn, cue 38 disclaimer 2 dòng. Cue 31 giữ dấu nháy kép "cơm canh". Không lệch chính tả (graceful degradation, load shedding, autoscaling, capacity planning viết đúng).
- **Chữ trên hình khớp script đã fact-check** (đã NHÌN khung): hook "KHÁCH GẤP BA / bếp đủ một"; "LÀNG ĐÌNH SINH / 8.500 người" -> "HỘI LÀNG"; "Không thể từ chối mãi"; "ĐÔNG GẤP 3 / bếp không kịp"; "THÊM BẾP / nhưng cần thời gian"; "CẮT MÓN PHỤ / giữ cơm canh / người già, trẻ nhỏ trước"; "GRACEFUL DEGRADATION / suy giảm có kiểm soát"; nhãn ô `gợi ý`, `ảnh đẹp`, `đặt hàng`; chip `nonessential → tắt`, `core function → giữ`; "load shedding / ưu tiên theo criticality"; "autoscaling / không tức thì", `đợt đông`, chip `capacity planning`; "KHÁC VỚI LÀNG / phải chọn trước / phải thử trước", `chính ✓ / phụ ✗`; cartouche đỏ "Khi không đủ cho tất cả, / hãy giữ lại điều quan trọng nhất."; "TẬP SAU / Người lạ trong kho lương"; plaque đuôi. Không chữ nào ngoài cột On-screen/Visual của script. Dấu "—" trong tiêu đề bị bỏ (dùng xuống dòng), không đổi nghĩa.
- **Số trên hình**: chỉ có "8.500" và "3" (đều có trong script; fact-check ghi ASSUMPTION). Không số/ngưỡng/tên sản phẩm khác (không AWS/Azure/Google trên hình).
- **Đối chiếu kỹ thuật với nguồn** (S1-S6, fact-check): ô phụ tắt/mờ + ô lõi giữ + "trả lời kém đầy đủ nhưng vẫn chạy" = graceful degradation [S1][S2]; bỏ yêu cầu ưu tiên theo mức quan trọng, giữ yêu cầu nhận được nhanh = load shedding [S4][S5][S6]; máy mới cần thời gian, đợt đông có thể qua trước, vẫn phải capacity planning [S3][S4]; chọn trước/thử trước [S1]. Hình giữ đúng phân biệt degradation (giò/nem tắt, giảm việc mỗi yêu cầu) và shedding (mũi tên mảnh bị chặn, khách muộn). Không thêm khẳng định ngoài script. Đạt.
  - **Số trên hình là minh hoạ, không thành số liệu**: thanh tải "gần đầy" + vạch đứt (B9), 3 mũi tên đậm / 3 mảnh, 3 ngăn máy chủ, số dòng trong tài liệu "kém đầy đủ" (2 đậm / 2 đứt, B8), 3 máy, đồ thị đợt đông (không trục có đơn vị, không trị số), 8 cờ, 3 mâm. Không có chữ số nào kèm theo. Vạch đứt trên thanh tải có thể bị đọc như "ngưỡng cụ thể" (info #8); storyboard đã ghi minh hoạ.
  - **Nhãn lấy từ Visual/VO**: "gợi ý", "ảnh đẹp", "đặt hàng" (script nhịp 8 Visual), "chính/phụ" (nhịp 11 Visual "món chính / món phụ"), "đợt đông" (VO nhịp 10). Không nhãn mới.
- **Tiêu đề `GRACEFUL DEGRADATION` tự co 44px**: đo trên khung thật (36.5 và 40.6): chữ 20 ký tự rộng ~638px (Alfa Slab), cao in hoa ~35px, ứng ~44-46px. Chip mono `nonessential` 12 ký tự ~26px/ký tự = ~43px (Noto Sans Mono, 0.6em), chip serif `phải chọn trước`, nhãn ô, `đợt đông` đều ~44px. Không chữ mặt sau dưới ~43px; sát ngưỡng 44px nhưng đạt (xem #11).
- **Cast**: "Cụ già chống gậy" = `danQuaiThao` + gậy tre: gậy chỉ thấy rõ ở B6 (khung 27.0-28.3; hình cong nhỏ cạnh tay), khó thấy ở B4 (khung 16.2: bà cụ nón quai thao không thấy gậy) - xem #9. "Người nấu", "khách muộn" không tên, dùng `danNonLa`/`danQuaiThao`/`beHaiBui` (cast.md hàng "Người dân (không tên)"). Không nhân vật mới ngoài cast. Người lạ = `nguoiLa` (áo đen, nón mê, mặt trống) đúng cast.md.
- **Hook**: có nội dung chứng minh (nhịp 4: mâm trống, bếp không kịp). Không clickbait. Tắt tiếng vẫn hiểu: plaque "KHÁCH GẤP BA / bếp đủ một" hiện từ 0.25-0.5s, sân đình kín người đứng cạnh mâm trống, nồi bốc khói bên phải (khung 0.5-1.25). Khung 0.0 là nét đen vẽ dở theo thiết kế.
- **Câu kết B12**: cartouche đỏ son 2 dòng ghép đúng VO/script, hiện 67.7-70.4, tắt cùng lúc VO kết thúc (70.38); ấn đỏ góc tranh hiện từ 70.0 (y ~300-370, trong safe zone). Câu ý kiến (OPINION) đúng theo thiết kế series. Đạt.
- **Teaser (70.9-74.5)**: plaque "TẬP SAU / Người lạ trong kho lương" đúng outline tập 27 ("Người lạ trong kho lương"); kho lương lớn, mái xanh, cửa đen, người lạ áo đen nón mê mặt trống đứng ngoài cửa (72.0-72.5) rồi bước vào cửa, nửa khuất sau cánh (73.0-74.3); dân hai bên. Nhận ra được, không chạm tôn giáo/vùng miền. VO "có người lạ vào được kho lương" (73.22-74.39) khớp hình.
- **Mặt trước không xuyên mặt sau**: khung lật 32.55 và 67.4-67.55 là nền olive; nhưng 32.7-32.9 còn **bóng mờ ~10-15% của cảnh mặt trước** (đình, mâm, người, viền) dưới mặt sau - xem #10. Không chữ mặt trước xuyên sang.
- **Đuôi (75.16-80.0)**: wash 74.6-75.08, ấn + plaque disclaimer 2 dòng "Làng Đình Sinh là làng hư cấu. / Giọng đọc được tạo bằng TTS." **hiện cùng lúc** phụ đề outro (khung 75.3 có cả hai, từ 77.6 chỉ còn plaque + ấn); không chồng (đo trên khung 75.3 theo thang 1920: plaque y ~950-1040, phụ đề y ~1310-1460). Đạt.
- **Mô tả (publish)**: chưa có publish.md (theo yêu cầu không tạo). Nháp trong storyboard có chân mô tả theo publish-notes (làng hư cấu + TTS), bật khai báo AI. QA kiểm lại khi publisher-prep tạo file.
- **PII / nhạy cảm**: không có ở bất kỳ khung nào.

## Mốc phụ đề / chữ so với giọng đọc (tự đo)
Phương pháp: `silencedetect` (-32 dB / 0.1s) trên assets/audio/vo.vi/vo.vi.wav (77.48s) lấy ranh giới câu/cụm thật; Whisper medium có word timestamp trên bản mix; đối chiếu với cue SRT và thời điểm hiện chữ/hình trên khung thật.
- **Cue SRT so với tiếng**: cả cue nằm trong khoảng **sớm tối đa 0.17s** (cue 3 "Hội làng năm nay" 5.04 vs tiếng 5.21) đến **trễ 0s**: đầu cue luôn <= đầu tiếng + 0.01s, cuối cue kéo dài thêm tối đa ~0.28s sau tiếng. Không cue nào trễ hơn tiếng. Điểm chẻ trong nhịp (cue 17|18 tại 39.38 giữa "chức năng | không thiết yếu"; cue 15|16 sau "—") là ước lượng theo âm tiết nhưng sai lệch < 0.2s theo ASR (ASR: "…chức năng không thiết yếu" liền mạch 38.14-41.34, tách đúng dự kiến).
- **Nhịp 5** (16.88-22.0): cue 8 (16.88-19.10) vs tiếng 16.90-18.97; cue 9 (19.20-22.02) vs tiếng 19.31-21.83. Hình: bếp 16.95 (tiếng "Mượn thêm bếp" 16.9), người xóm 17.95 (tiếng "gọi người xóm khác" 17.9), nhóm lửa 19.40 (tiếng "nhóm lửa" 19.31-20.25), đồng hồ cát 19.5, vo gạo 20.46 (tiếng 20.43), nắp + hơi 21.12-21.30 (tiếng "cơm chín" 21.07-21.18). Lệch <= 0.15s. Đạt.
- **Nhịp 6** (22.3-32.46): năm cue 10-14 khớp năm câu (22.30-25.05 / 25.15-26.98 / 27.12-28.80 / 28.95-30.60 / 30.80-32.46) với tiếng 22.36-24.89 / 25.26-26.79 / 27.24-28.62 / 29.02-30.34 / 30.93-32.32: lệch 0.06-0.2s. Hình: plaque "CẮT MÓN PHỤ" ~23.25 (tiếng 23.29), X đỏ giò 24.25, nem 24.5 (tiếng "không giò" ~24.0-24.4, "không nem" ~24.4-24.9), mâm cơm 25.30 (tiếng "Mâm nào cũng có cơm" 25.26), dòng "giữ cơm canh" 25.30, người già + em bé 27.0-27.3 (tiếng "Người già" 27.24), dòng "người già, trẻ nhỏ trước" 27.26, khách muộn 29.0 (tiếng 29.02), nét đứt trên mâm 31.0-31.5 (tiếng "Cái giá" 30.93). Đạt.
- **Nhịp 8** (37.38-43.62): chip `nonessential → tắt` 38.10 (tiếng 38.10 "hệ thống tắt bớt…"), X đỏ 38.95-39.12, chip `core function → giữ` 39.90-40.30 (tiếng "giữ chức năng cốt lõi" ~40.0-40.9), tài liệu kém đầy đủ 41.52 (tiếng "Trả lời có thể kém đầy đủ" 41.49), tích "vẫn chạy" 43.06 (tiếng 43.05). Đạt.
- **Nhịp 9** (43.92-51.2): sáu mũi tên 44.40 (tiếng 43.92 mở câu; 0.5s sau), sub "ưu tiên theo criticality" + X đỏ 46.63-47.1 (tiếng "ưu tiên theo mức quan trọng" 46.63-47.52), vạch tốc độ 49.70-50.20 (tiếng "Để những yêu cầu được nhận vẫn nhanh" 49.67-51.06). Chữ "load shedding" trên plaque đã hiện từ 44.0, tiếng nói "Gọi là load shedding" ở 48.34-49.16 (sớm ~4s; chữ đầu mục, không phải phụ đề, xem #2). X đỏ hiện **sau** cụm "bỏ bớt yêu cầu" (45.3-46.29) khoảng 0.4s và cùng "ưu tiên…": chấp nhận.
- **Nhịp 10** (51.5-60.7): máy 51.62 (tiếng 51.50), máy thứ ba nét đứt 52.65 (tiếng "tự động" ~52.5), đồng hồ cát 53.9 (tiếng "cần thời gian" 54.0+), trục 55.30 (tiếng "và đợt đông" 55.49), đợt đông vẽ 55.5-56.9, máy thứ ba đặc 57.20 (tiếng "máy mới sẵn sàng" ~57.0-57.4), đường sức chứa 58.35 (tiếng "tính trước sức chứa" 57.9-59.1), sổ 58.95, chip `capacity planning` 59.34 (tiếng 59.34-60.29). Đạt.
- **Nhịp 11** (61.0-67.4): cửa sổ 61.20 (tiếng 61.01), dấu hỏi 62.30 (tiếng "máy không tự biết" 62.04), người 64.05 (tiếng "Người làm hệ thống" 64.01), `chính/phụ` 65.10 (tiếng "phần nào được cắt" ~65.0-65.86), chip "phải thử trước" 66.30 (tiếng 66.26). **Ngoại lệ: chip "phải chọn trước" hiện 61.50 trong khi tiếng nói "phải chọn trước" ở ~64.4-65.0 (sớm ~3s)** - xem #1.
- Cue 38 disclaimer và cue 37 outro cùng bắt đầu 75.16 (chồng nhau trong SRT; xem #11/info).

## Kiểm các bài học QA trước
- **Hình/mũi tên then chốt có THỰC SỰ hiện**: có - sáu mũi tên yêu cầu + 3 X (B9, 44.4-51.0), mũi tên đậm đi qua vào máy chủ, vạch tốc độ; ô phụ X (38.95); nét đứt ô giò (65.50); mũi tên vòng + tích (66.3-67.2); máy thứ ba đặc sau đợt đông; khung đỏ quanh ô lõi (36.36). Không mất kiểu ds19.
- **Khung gần trống > 1s đầu nhịp mặt sau**: không. B7 cửa sổ 33.15 (tiếng 32.76; cách nhịp 0.4s), B8 chip 38.1, B9 thanh tải + máy chủ 43.9 (sáu yêu cầu 44.4; ~0.5s), B10 máy 51.65, B11 cửa sổ 61.2. Khung trống hoàn toàn chỉ 0.25-0.3s khi chuyển nhịp (51.3-51.55; 7.2-7.4; 11.1-11.3). Nhịp mặt trước: B6 mở 22.25-22.5 chỉ có đình (0.25s), plaque thân trống 23.3-25.3 (xem #3).
- **Nội dung vượt x > 900** (quét pixel 640 khung): mặt sau 33-67s max x của nét tối **902** (cạnh phải plaque tiêu đề `GRACEFUL DEGRADATION`, y 259-416); không nét nào khác vượt (ô cửa sổ ~880, bảng/máy ≤ 889). Vượt 2px chỉ là viền plaque (info #11). Nội dung mặt sau lệch trái (plaque tiêu đề x ~97-903, tâm ~500), có thể do dịch bù camera zoom. Mặt trước: chỉ có nền đất và viền; hình người/đồ vật ≤ x ~860. Không hồi quy.
- **Chân nhân vật mặt trước ≤ y 1280**: nền đất vàng kết thúc ~y 1285-1295; chân nhân vật ≤ ~1250; plaque phụ đề bắt đầu y 1306. Khoảng cách chân - phụ đề >= 55px, nền đất - phụ đề ~10-20px (như ds25, không chữ đè). Không hồi quy.
- **Hình chữ nhật thiếu cạnh (box26)**: đã NHÌN cửa sổ ứng dụng, ô gợi ý/ảnh đẹp/đặt hàng, tài liệu, thanh tải, ngăn máy chủ, ô `chính/phụ`, plaque, cartouche, cổng: đủ 4 cạnh ở mọi khung. Nét đứt (ô mờ) cố ý.
- **Plaque disclaimer cùng lúc outro (75.16)**: đạt (xem trên).
- **Teaser nhận ra được**: đạt. **Biểu tượng đọc nhầm**: B9 "người già (gậy) vs khách đội nón" hiểu được; vạch đứt trên đồ thị đợt đông (có mũi tên lên, không nhãn) là "máy sẵn sàng" nhưng không có chữ (info #8).
- **Đúng MỘT mõ (32.58s)**: đạt.

## Đối chiếu nhận dạng giọng (Whisper medium, bản mix; không thay cho tai)
| Thuật ngữ / điểm | Kết quả ASR | Nhận định |
|---|---|---|
| graceful degradation (nhịp 7, ~34-35) | "Grateful Degradation" | ASR nhiễu "graceful"; **cần tai** |
| "Trong hệ thống" (nhịp 7, 32.76) | "Trong hệ thống" đúng | ok; câu dẫn cố định, vẫn nghe |
| **load shedding** (nhịp 9, ~48.6; tts `load shed-ding`) | "Low Shading" | ASR nhiễu; **cần tai** (có bị đọc "lốt sét-đing" / "shedding" rõ không) |
| autoscaling (nhịp 10, ~53) | "Auto Scaling" | ok về âm; cần tai |
| capacity planning (nhịp 10, ~59.4) | "Capacity Planning" đúng | ok |
| **thập phương** (nhịp 2, ~6) | "thập phương" đúng | ok |
| **canh giờ** (nhịp 5, ~21.5) | "canh giờ" đúng | ok |
| **"cơm canh"** trong ngoặc kép (nhịp 11, ~63.2) | "cơm canh" đúng | ok |
| "tám nghìn rưỡi" (nhịp 2) | "8.500" | ok (số đúng) |
| "Làng Đình Sinh" (nhịp 2, 2.76) | "À Bình Sinh" | nhiễu ASR; cần tai nghe "Làng" |
| "phát thẻ" (nhịp 3, ~8) | "phát hẹ" | nhiễu ASR; cần tai |
| "dọn trước" (nhịp 6, ~28) | "rộn trước" | nhiễu ASR; cần tai |
| "Khác với làng ở chỗ" (nhịp 11) | "Giao với là người chỗ" | nhiễu ASR (giống tập trước); cần tai |
| "Khi không đủ cho tất cả" (nhịp 12) | "Vì không đủ cho tất cả" | nhiễu ASR; cần tai nghe "Khi" |
| "Nhưng rồi… hội đông" (nhịp 13) | "Thêm rồi, hồi đông" | nhiễu ASR; cần tai |
| Follow outro | đúng | ok |
Nhiễu ASR giống các tập trước (cuối câu, đầu nhịp sát nhịp trước, "Khi" -> "Vì") nên không tính lỗi; các dòng "cần tai" là điều kiện của gate. Mốc thời gian ASR (đầu/cuối từng câu) khớp silencedetect và SRT trong 0.1s.

## Safe zone / hook / nhấp nháy
- Bảng chuẩn docs/04: trên ~250px, phải ~180px (x <= 900), trái ~60px, dưới ~450px (y > 1470). Plaque tiêu đề y ~260-440 (>= 250); phụ đề y ~1306-1465 (<= 1470); cartouche kết y ~1140-1305; ấn góc y ~300-370. Phụ đề <= 2 dòng ở mọi khung. Chữ mặt trước và mặt sau nằm trong safe zone (ngoại lệ 2px của viền plaque - #11).
- Màu: vàng chỉ dải đất + màu nhân vật/mũ + lõi lửa + cuộn nem; mặt sau mực chàm/xanh tre, điểm nhấn đỏ (X, khung ô lõi, ấn). Không vàng phủ rộng. Đạt.
- Chip chồng nhau: chip `nonessential → tắt` (38-43) đè ~10px lên đáy hai ô phụ mờ, chip `core function → giữ` đè đáy cửa sổ (cosmetic, #6). Chip không chồng phụ đề.

## Lỗi
| # | Timestamp | Mô tả | Mức độ |
|---|---|---|---|
| 1 | 61.50-64.4 (B11) | Chip "phải chọn trước" hiện ở 61.50, trong khi tiếng chỉ nói "phải chọn trước" ở ~64.4-65.0 (sớm ~3s; lúc đó tiếng đang nói "Khác với làng ở chỗ: máy không tự biết đâu là cơm canh"). Chip "phải thử trước" (66.30) thì khớp. Không sai nghĩa, không trễ so với tiếng (chữ đi trước tiếng), nhưng vượt ngưỡng 0.4s theo hướng sớm, nên người xem thấy kết luận trước khi nghe. Người dựng có thể coi là tiêu đề phụ của "KHÁC VỚI LÀNG". Đề xuất: dời chip tới ~64.0 (cùng nhịp "Người làm hệ thống… chọn trước"), hoặc để hai chip cùng hiện sau 64.0. Nếu gate nghiêm theo luật "lệch >0.4s là major" thì nâng lên major; QA xếp minor vì chữ không lệch nghĩa và không trễ. | minor |
| 2 | 44.0-48.3 (B9) | Plaque `load shedding` hiện từ 44.0, tiếng chỉ nói tên "Gọi là load shedding" ở 48.34-49.16 (~4s sau). Tiêu đề đầu mục nên có thể chấp nhận; trong 44-48 hình (6 yêu cầu + X) đã nằm sau nhãn. Giống #1 nhưng nhẹ hơn vì là tiêu đề nhịp. Đề xuất: không bắt buộc. | minor |
| 3 | 23.3-25.3 (B6) | Plaque "CẮT MÓN PHỤ" thân plaque cao 2 dòng trống ~2s (dòng "giữ cơm canh" in lúc 25.30, "người già, trẻ nhỏ trước" lúc 27.26), cảnh chỉ có đình + bàn giò/nem + người nấu; nội dung vẫn rõ (X đỏ 24.25). Đề xuất: co plaque theo số dòng đang hiện hoặc in dòng 2 sớm ~0.5s. | minor |
| 4 | 41.5-43.6 (B8) | "Tài liệu kém đầy đủ" (2 dòng đậm, 2 dòng đứt) và dấu tích là biểu tượng nhỏ (~140x60px) ở trái, nửa dưới màn hình bỏ trống rộng (y ~700-1300); đúng ý nhưng nhỏ khi xem điện thoại. Đề xuất: phóng 1.3x. | minor |
| 5 | 55.5-59 (B10) | Đồ thị đợt đông: mũi tên đứng + vạch đứt đánh dấu "máy mới sẵn sàng" không có nhãn chữ; người xem không tiếng khó biết vạch ấy là gì (tiếng giải thích "máy mới sẵn sàng"). Đề xuất: thêm nhãn nhỏ "máy sẵn sàng" hoặc ghi chú. Không thêm số. | minor |
| 6 | 38.1-43.6 (B8) | Chip `nonessential → tắt` đè ~10px lên đáy hai ô phụ; chip `core function → giữ` đè đáy cửa sổ (khung 40.6, 42.0). Chữ vẫn đọc ra. Đề xuất: dời chip xuống ~15px. | minor |
| 7 | 36-43 | Nhãn mono `nonessential`, `core function` ~43px (hơi dưới quy ước 44px; Noto Sans Mono 0.6em). Đọc rõ. | info |
| 8 | 44-51 (B9), 57-59 (B10) | Thanh tải "gần đầy" với vạch đứt và vạch đứng đợt đông có thể bị đọc như ngưỡng cụ thể; không có chữ số nào đi kèm, storyboard ghi minh hoạ. | info |
| 9 | 15.3-17 (B4) | "Cụ già chống gậy": bà cụ (`danQuaiThao`) ở B4 không thấy gậy (khung 16.2); gậy chỉ rõ ở B6 (27.0-28.3, hình cong nhỏ cạnh tay). Visual script có "chống gậy" nhưng đọc là "bà cụ" thôi. Không ảnh hưởng nghĩa. | info |
| 10 | 32.65-32.95 | Sau lần lật 1, mặt sau mờ dần vào, còn thấy bóng mờ ~10-15% của cảnh mặt trước (đình, mâm, người, viền) khoảng 0.25s, phụ đề B7 đã hiện. Không có chữ mặt trước xuyên sang (chữ ghost là mảnh phụ đề cũ không đọc được). Lần lật 2 (67.1-67.85) sạch. | info |
| 11 | 33.1-67.2 (mặt sau) | Cạnh phải viền plaque `GRACEFUL DEGRADATION` ở x = 902 (ngưỡng 900); chỉ đường viền, chữ trong plaque ≤ ~860. Cũng SRT cue 37-38 (outro 1:15.16-1:17.58 và disclaimer 1:15.16-1:19.94) bắt đầu cùng lúc, chồng nhau; chỉ ảnh hưởng nếu dùng SRT làm phụ đề rời (giống ds13/16/20/25). | info |

## Cần người nghe tai trước khi đăng (QA không kiểm chắc được)
1. **"load shedding"** nhịp 9 (~48.4-49.2; tts `load shed-ding`; ASR "Low Shading"): nghe có phải "load" + "shedding" (shed đọc /ʃɛd/ hay "sét") rõ, không lạc thành từ khác. Nếu lạc: sửa `pronunciation.tsv` rồi tạo lại nhịp 9 (major).
2. **"graceful degradation"** nhịp 7 (~33.6-35.6; ASR "Grateful Degradation") và **"autoscaling"** (nhịp 10, ~53; ASR "Auto Scaling"), **"capacity planning"** (nhịp 10, ~59.4): đọc đúng tiếng Anh trong giọng Việt, nhịp ngắt "—" tự nhiên.
3. **"Trong hệ thống"** nhịp 7 (32.76, ngay sau tiếng mõ) — câu dẫn cố định bible §5.
4. **"cơm canh"** trong ngoặc kép (nhịp 11, ~63.2), **"thập phương"** (nhịp 2, ~6), **"canh giờ"** (nhịp 5, ~21.5): ASR đọc đúng, nhưng cần tai xác nhận ngữ điệu/thanh điệu.
5. "Làng Đình Sinh" (nhịp 2), "phát thẻ" (nhịp 3), "dọn trước" (nhịp 6), "Khác với làng ở chỗ" (nhịp 11), "Khi không đủ" (nhịp 12), "Nhưng rồi… hội đông" (nhịp 13) (ASR nhiễu); "Follow" (75.16); tiếng mõ đúng một lần (32.58); nhạc có lấn lời.
6. Mốc con của hình/phụ đề căn bằng silencedetect và Whisper (đã đo ở mục "Mốc phụ đề": lệch <= 0.28s, trừ #1); vẫn nên nghe các nhịp 5, 6 (câu ngắn nối nhau), 8, 9; xem thử trong khung UI TikTok/Reels/Shorts.

## Gợi ý xử lý (không bắt buộc để qua gate)
Một lần dựng lại nhỏ cho #1 (dời chip "phải chọn trước" tới ~64.0), #3, #5, #6 (và #2, #4 nếu tiện). Không cần tạo lại VO trừ khi tai phát hiện lỗi ở mục 1 hoặc 3.

---

## Vòng 2 (2026-10-29) — kiểm lại phần đã đổi. Kết quả: PASSED (có điều kiện nghe tai, như vòng 1)
**0 blocker, 0 major, 0 minor còn mở; 3 info mới (#12-#14); #4 bỏ theo yêu cầu (giữ nguyên minor không sửa); 1 điểm cần chủ series quyết (#13).** Các mục "cần người nghe tai" của vòng 1 giữ nguyên (không đổi VO).

Phương pháp: tự đo lại `silencedetect` (-35 dB / 0.25s) trên assets/audio/vo.vi/vo.vi.wav; trích khung từ exports/...vi.all.mp4 (mtime 04:43): lưới 1 khung/giây cả 80s (80 khung, NHÌN các tờ 0-11, 12-31, 34-50, 51-66, 67-79) + khung dày 0.1-0.5s quanh 23-26, 38-44, 43.6-44.5, 44-49, 46.8-47.9, 55-59, 57.1-57.8, 61-65 (NHÌN). Không tin báo cáo người dựng.

### Mốc giọng tự đo (vòng 2) so với khung thật
| Điểm | Mốc giọng (silencedetect) | Chữ/hình trên khung | Lệch | Kết luận |
|---|---|---|---|---|
| #1 chip "phải chọn trước" | nhịp 11 câu "Người làm hệ thống…" bắt đầu 64.01 | không có ở 61.5, 62.5, 63.5, 63.9, 64.05; có ở 64.3 | chữ vào trong 64.05-64.3, giọng 64.01 (trễ <=0.3s, không sớm) | ĐÃ SỬA. Không còn chữ đi trước tiếng. |
| #2 plaque `load shedding` | "ưu tiên theo mức quan trọng" 46.63-47.52; "Gọi là load shedding" 48.34-49.17 | 44.5-46.5: tiêu đề trống, không plaque; 46.5 mờ vào, 46.7 khung + dòng phụ "ưu tiên theo criticality"; 47.2 như vậy; 47.9 như vậy; 48.0 đã có chữ `load shedding` | dòng phụ 0.0-0.1s sau giọng; chữ `load shedding` ~47.95, sớm ~0.39s so với 48.34 (trong ngưỡng 0.4s) | ĐÃ SỬA. Đạt. |
| #3 plaque "CẮT MÓN PHỤ" | "Mâm nào cũng có cơm" 25.26; "Người già" 27.24 | 23.25 plaque xuất hiện (1 dòng, thấp), 25.5 thêm dòng "giữ cơm canh", sau đó thêm dòng 3 theo nhịp 27.x | plaque cao theo số dòng; không còn 2 dòng trống | ĐÃ SỬA. Đạt. |
| #5 nhãn "máy mới sẵn sàng" | "…rồi máy mới sẵn sàng" kết thúc 57.43 (silence_start) | 57.1 và 57.25: chưa có; 57.4: nhãn dưới trục + vạch đứng + máy thứ ba đặc; 57.55-57.8 giữ | nhãn hiện ~57.2-57.4, trong lúc giọng đang nói cụm đó | ĐÃ SỬA (xem #13 về luật chữ). |
| #6 chip nonessential / core function | "hệ thống tắt bớt" từ 38.09; "giữ chức năng cốt lõi" 38-41 | 38.0 chưa chip, 38.5 chip; 39.0-43.0 chip `core function → giữ` dưới ô đặt hàng, không đè ô phụ / cửa sổ ở các khung 38.5, 40, 41, 42, 43 | không chồng | ĐÃ SỬA. Đạt. |

### (a) Khung gần trống > 1s mới phát sinh
- **Không có.** Khung hầu như trống chỉ: 43.8-44.2 (~0.5s, chuyển nhịp 8->9, giọng nhịp 9 bắt đầu 43.92; thanh tải hiện 44.25, 6 yêu cầu từ 44.4); 51.2-51.5; 0-0.3s, 7.2-7.4, 11.1-11.3 như vòng 1.
- **44.0-46.6 (khung `load shedding` để trống dòng tiêu đề):** thực tế 44.5-46.5 **không có plaque nào** (vùng tiêu đề trống), hình đã đầy (thanh tải, 6 mũi tên, máy chủ) và phụ đề "Khi gần quá tải…" / "ưu tiên theo mức quan trọng" đang chạy. Không cảm giác khung trống. Từ 46.5-47.95 xuất hiện khung chỉ có dòng phụ "ưu tiên theo criticality" (hộp tiêu đề cao 2 dòng nhưng dòng trên trống, ~1.3s): hơi lạ mắt nhưng không gây hiểu sai (cụm này là điều giọng đang nói, khớp 46.63), rồi chữ `load shedding` điền vào ngay khi giọng chuẩn bị nói tên. Đánh giá: **info #12**, không bắt sửa.

### (b) Nhãn "máy mới sẵn sàng" (đối chiếu script / storyboard / fact-check)
- Script nhịp 10 cột On-screen: "`autoscaling` không tức thì · `capacity planning`" — **không có** nhãn này. Storyboard dòng 35 liệt kê khoá chữ (`hump_label` = "đợt đông") và nói ba nhãn khác lấy từ Visual/VO; **không liệt kê** nhãn "máy mới sẵn sàng" (và dòng B10 không nhắc nhãn trục). Fact-check dòng 8 (FACT, S3/S4, verified): "đợt đông có khi qua rồi máy mới sẵn sàng" -> cụm này đã được xác minh nguyên văn.
- Chữ trên hình = **trích nguyên văn VO** (4 từ, không thêm số/ý/tên sản phẩm); vạch đứng trên đồ thị đã có ở vòng 1 và nay chỉ được gọi tên. Không thêm khẳng định mới ngoài script/fact-check.
- Kết luận QA: **không vi phạm luật bất biến (không bịa, không thêm khẳng định) và có thể coi là nhãn minh hoạ lấy từ VO** (cùng loại với "đợt đông", "chính/phụ"). Tuy nhiên đây là chữ trên hình không có ở cột On-screen của script và storyboard chưa ghi, nên là **#13, cần chủ series quyết**: (i) chấp nhận và bổ sung vào storyboard (`axis_label`), hoặc (ii) bỏ nhãn. Không chặn gate.

### (c) Quét hồi quy lưới 1 khung/giây (0-79s)
- NHÌN toàn bộ: mặt trước (0-31s, 68-74s), hai khung lật 32 và 67 (olive, như vòng 1), mặt sau 33-66s, đuôi 75-79s. Không chữ lệch/xuyên, không hộp thiếu cạnh, không đè giữa chip/ô/plaque/phụ đề, không mất hình then chốt (X đỏ, khung đỏ ô lõi, mũi tên, máy thứ ba, tích, ấn đều còn). Plaque tiêu đề tăng/giảm theo số dòng đúng ý. Teaser, câu kết, disclaimer + outro (75-79) như vòng 1.
- Quét điểm tối (ngưỡng <100) vùng x 905-1025, y 250-1470 trên 80 khung: ở 33-67s **không** có điểm nào (cột nào cũng < 6 điểm tối; plaque `GRACEFUL DEGRADATION` vòng 1 đo 902 nay không còn kích hoạt ở ngưỡng này, tiêu đề đo bằng mắt kết thúc ~x 880). Mặt trước (0-31, 68-74): chỉ có điểm tối ở y >= ~1040-1230, tức dải đất/cỏ/viền ngoài, không hình người/đồ vật/chữ x > 900 (khung 2, 28-32 là khung lật/cuộn nên có diện tích tối lớn, hợp lệ). Đuôi 75-79: không điểm nào. **Không hồi quy.**
- Chữ >= 44px: đo bằng mắt trên khung 1920 (plaque tiêu đề, chip mono `nonessential`/`core function`, `capacity planning`, nhãn trục "máy mới sẵn sàng", `đợt đông`, `phải chọn trước`/`phải thử trước`, `chính/phụ`): chip cao 76px (người dựng báo; chip hiện lớn hơn vòng 1), chữ chip ~43-46px; nhãn trục ~44px cùng cỡ `đợt đông`. Mức độ như vòng 1 (info #7), không giảm.

### (d) Đo lại kỹ thuật
- ffprobe: h264, **1080x1920, 24 fps (ngoại lệ Lemo)**, AAC, **duration 80.000s**, 1920 frame.
- ebur128 peak=true: **-14.0 LUFS** (đã ra ở vòng 1, LRA 2.3 LU, cùng số), **true peak -1.7 dBFS**.
- `events.json`: đúng **một** `mo` ở **32.58s** (grep `"mo"` = 1 lần; không `log_drum`).
- SRT: **38 cue** (37 cue VO + outro là cue 37, cue 38 disclaimer; yêu cầu nói "37" = số cue không tính disclaimer; khớp VO 13 nhịp + outro). Cue 37 `00:01:15,160-01:17,580` "Follow kênh và ấn thích để không bỏ lỡ video mới!"; cue 38 `00:01:15,160-01:19,940` "Làng Đình Sinh là làng hư cấu. / Giọng đọc được tạo bằng TTS." -> **đuôi disclaimer + outro cùng bắt đầu 75.16**; tail.json t0=75.16. Khung 75-79: plaque + phụ đề outro cùng hiện, sau đó chỉ plaque + ấn.
- Sự kiện âm đồng bộ với chữ mới: `slip` 64.0, `block` 57.2 trong events.

### Lỗi/ghi chú bổ sung vòng 2
| # | Timestamp | Mô tả | Mức |
|---|---|---|---|
| 1-3, 5, 6 | (vòng 1) | Đã sửa, đã kiểm lại bằng khung thật và mốc giọng tự đo, đạt. | đóng |
| 4 | 41.5-43.6 | Không sửa theo yêu cầu (biểu tượng tài liệu nhỏ ở trái); nhìn lại vẫn đọc được. | minor, bỏ |
| 12 | 46.5-47.95 | Khung `load shedding` chỉ có dòng phụ "ưu tiên theo criticality" trong hộp tiêu đề (dòng trên trống) ~1.3s; hơi lạ mắt, không hiểu sai, khớp giọng. | info |
| 13 | 57.2-60.7 | Nhãn trục "máy mới sẵn sàng" = trích VO, đã fact-check (fact-check #8), không có ở cột On-screen script / chưa ghi trong storyboard. Không thêm khẳng định mới. Chủ series quyết giữ (bổ sung storyboard) hoặc bỏ. | info, cần quyết |
| 14 | 63.9-64.3 | Người ở ô phải + chip "phải chọn trước" vào trong 64.05-64.3 (giọng 64.01): trễ tối đa ~0.3s, chấp nhận. | info |

### Điều kiện còn lại của gate
Giữ nguyên các mục tai nghe vòng 1 ("load shedding" đọc có rõ không, graceful degradation, autoscaling, capacity planning, "Trong hệ thống", cơm canh/thập phương/canh giờ, mõ một lần, nhạc không lấn lời, ...). Chủ series quyết #13. Không có thay đổi VO ở vòng này. Chưa có publish.md (kiểm mô tả khi publisher-prep tạo).
