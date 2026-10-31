# QA — 2026-027-ds27-nguoi-la-trong-kho

## Vòng 1 (2026-10-29) — Kết quả: FAILED (1 major: phụ đề và chữ trên hình lệch lời đọc ở nhịp 6 và 7)
**0 blocker, 2 major (#1, #2), 5 minor (#3-#7), 5 mục cần người nghe, 5 info (#8-#12).**
Kỹ thuật, nội dung kỹ thuật, bảo mật, tên tập sau đều đạt. Gate fail vì lệch đồng bộ đo được (không phải ước lượng): sửa nhỏ trong `video/story.js` (đổi mốc cue/chip) rồi dựng lại, không cần tạo lại VO.

File kiểm: exports/2026-027-ds27-nguoi-la-trong-kho.vi.all.mp4, captions/ds27.vi.srt (44 cue + 1 cue disclaimer), script.vi.md v2.1, storyboard.md, fact-check.md (passed, có re-check v2 và changelog v2.1), research/sources.md (S1-S6), assets/audio/vo.vi/vo.json (13 nhịp + outro), exports/_build/events.json, cues.json, assets/LICENSES.md, series/dinh-sinh/cast.md, outline.md, pronunciation.tsv. Không tin báo cáo của người dựng; tự đo trên file thật. Đã trích và NHÌN: lưới 1 khung/giây suốt 0-80s (80 khung, ghép 5 khung/ảnh), cộng khung dày 0.1-0.3s ở hook (0-1.0), lật sang mặt sau (34.7-35.35), mở B7 (35.5-37.0), mở B8 (40.8-42.3), mở B11 (59.3-61.0), đổi tranh B11 (65.9-66.6), lật về (67.8-68.6), teaser (71.4-74.5), wash + đuôi (74.7-75.7). QA không nghe được audio; dùng Whisper medium (faster-whisper, venv TTS) làm proxy, cộng đo `silencedetect` trên vo.vi.wav và ASR từng nhịp (word timestamps) để xác định mốc con. Không thay cho tai.

## Kỹ thuật (ffprobe + ebur128=peak=true)
- 1080x1920, H.264 yuv420p, AAC 48 kHz stereo, **24 fps** (ngoại lệ Lemo, docs/04), **80.333s**, **1928 frame** (khớp). VO kể hết 74.88s, outro 75.48-77.80, đuôi tới 80.33s; trong khung 30-90s.
- Loudness **-14.0 LUFS** (LRA 2.7 LU), **true peak thật -1.7 dBFS** (đo `ebur128=peak=true` trên mp4; đạt <= -1 dBTP, không clip). Khớp số của người dựng.
- Im lặng (-45 dB / 0.4s): chỉ 77.72-80.32 (sau outro), theo thiết kế.
- **Mõ**: `events.json` có đúng **một** `mo` ở **35.06s** (v=1); đếm toàn bộ loại event: chỉ 1 `mo`, không `log_drum` khác. Khớp storyboard, LICENSES.md ("đúng 1 lần ở 35.06s") và nằm trong gap lật/lặng nhịp 6->7 (VO lặng 34.76-35.29; lật 34.88-35.38). Khung lật 34.9-35.35 là nền olive/giấy, không chữ xuyên.
- LICENSES.md dòng 1 `# Asset licenses — 2026-027-ds27-nguoi-la-trong-kho` đúng ID. VCSL + VSCO (CC0), mõ ghi "xấp xỉ", SFX tổng hợp, font OFL (Alfa Slab One, Noto Serif, Noto Sans Mono), TTS Apache-2.0 + xác nhận người dùng. Đạt.
- Nhạc lấn lời: không đo riêng được, cần tai.

## Nội dung
- **VO khớp script v2.1**: so bằng mã, 13/13 nhịp trong vo.json `text` khớp cột VO script (chỉ khác markdown `**` và "(tiếng mõ)"). `tts_text` = `text` ở mọi nhịp. Nhịp 14 `kind: outro` = "Follow kênh và ấn thích để không bỏ lỡ video mới!". Nhịp 7 mở bằng "Trong hệ thống" đúng v2.1.
- **SRT**: ghép 44 cue = toàn bộ text vo.json (so bằng mã, trừ dấu nháy); cue 45 disclaimer 2 dòng. Chính tả thuật ngữ đúng (authentication, authorization, least privilege). **Thời điểm cue có lỗi nặng ở nhịp 6 và 7, xem #1 #2.**
- **Chữ trên hình khớp script đã fact-check** (đã NHÌN khung): hook "VÀO TẬN KHO LƯƠNG / bằng một câu nói" (script có dấu "—", hình xuống dòng, chấp nhận); "LÀNG ĐÌNH SINH / 9.000 người"; "MỘT CÂU HỎI / "Anh là ai?""; `"CHÁU LÀ CHÁU CỤ BÁ."`; "QUA CỔNG = VÀO ĐƯỢC MỌI NƠI?"; "HAI CÂU HỎI" + chip "1. Có đúng là anh? → thẻ bài" / "2. Anh được vào đâu? → sổ quyền"; sổ quyền "Tào — kho lương", "Thiết — lò rèn", "Cháu cụ Bá — nhà cụ"; `AUTHENTICATION / xác thực — "bạn là ai?"` + nhãn `AuthN`; `AUTHORIZATION / phân quyền — "bạn được làm gì?"` + `AuthZ`; chuỗi `AuthN ✓ -> AuthZ ✗ -> từ chối`; `least privilege / đặc quyền tối thiểu` + `deny by default`; "KHÁC VỚI LÀNG" + "máy không nhìn mặt" / "ai cầm đúng khoá, máy coi là người ấy" / "kiểm quyền ở mọi yêu cầu"; cartouche đỏ 2 dòng "Biết bạn là ai chưa có nghĩa là / bạn được vào mọi nơi."; plaque "TẬP SAU / Thư giả của trưởng làng"; plaque đuôi. Không chữ nào ngoài cột on-screen của script. Chỉ số trên hình: 9.000 (ASSUMPTION trong script/fact-check). Không tên sản phẩm, không CVE.
- **(2) "①②" -> "1." "2."**: chip hiện "1. Có đúng là anh? → thẻ bài" và "2. Anh được vào đâu? → sổ quyền", xếp chồng theo thứ tự, khớp "Một… Hai…" trong VO. Không gây hiểu sai. Đạt.
- **Đối chiếu kỹ thuật với nguồn** (S1-S6, fact-check v1 + re-check v2): AuthN = kiểm tra bạn có đúng là người bạn nói [S1][S5]; AuthZ = quyết định được làm gì/vào đâu, là bước khác, "thường" đến sau xác thực [S2][S4][S6]; qua AuthN vẫn có thể bị từ chối ở AuthZ [S2][S4]; least privilege + mặc định từ chối [S3][S4]; ai đưa đúng authenticator thì máy coi là chủ của nó [S5], kiểm quyền ở mọi yêu cầu [S4]. Hình không thêm khẳng định nào ngoài script: không MFA, không "xác thực bằng thẻ là đủ", không cơ chế/ngôn ngữ cụ thể, không số liệu. Từ "thường" giữ trong VO nhịp 8. Đạt.
- **(3) Nhịp 10 lưới 3x3 và nhịp 11 bốn hàng**: lưới 3 người x 3 nơi (kho/lò rèn/nhà) chỉ vẽ ô tick/khoá, không kèm chữ số; bốn hàng [yêu cầu -> sổ quyền -> cửa ✓] không số, không nhãn "4". Không đọc thành số liệu. Nhịp 6 đã có hàng "Cháu cụ Bá — nhà cụ" khớp VO (xuất hiện 32.5, xem #1 về độ trễ). Visual "ông Cổng mờ đi" không dựng, thay bằng mắt gạch chéo + máy rồi bốn cánh cửa nhỏ: ý đúng, đọc được ("máy không nhìn mặt"). Ghi nhận trong storyboard.
- **(4) Bảo mật (luật 9)**: người lạ chỉ xưng tên ("Cháu là cháu cụ Bá") và là lỗi thiết kế của làng (ông Cổng tin lời); không mô tả cách giả danh, vượt kiểm soát, lấy mật khẩu/khoá. Nhịp 11 chỉ nói lý do phải giữ kỹ mật khẩu/khoá/mã; trên hình chỉ có biểu tượng chìa khoá/ổ khoá, không chuỗi ký tự, không mật khẩu, không token, không terminal. Người lạ đen, nón mê, mặt trống, không gắn vùng miền/nhóm người. Đạt.
- **(5) Ông Lành "người giữ sổ thứ hai"**: cast.md dòng 17 "Ông Lành — thủ bạ (giữ sổ)", `ongLanh` đã có từ trước; chú Tào (bận việc, khung 31) và ông Lành đứng cạnh kho. Đúng vai, không nhân vật ngoài cast. Đạt.
- **(6) Tên tập sau**: plaque "TẬP SAU / Thư giả của trưởng làng" khớp outline #28 và teaser script. Hình: chú Tào gãi đầu cạnh bàn, lá thư to nét chữ lượn sóng (không chữ cái), bút lông + nghiên + con dấu đỏ — nhận ra "thư/chữ ký giả" dù chưa rõ "giả"; VO "kẻ gian làm giả thư trưởng làng" bù. Đạt.
- **Câu kết B12**: 2 dòng ghép đúng VO/script; cartouche đỏ son (OPINION theo thiết kế series). Đạt.
- **Mặt trước/sau không xuyên chữ**: các khung lật (34.9-35.35, 67.8-68.6) không chữ xuyên; B7 mở với phụ đề + ghost nhạt của mặt trước ở 35.5 (cửa sổ ~0.3s, đang tan). Chấp nhận.
- **Đuôi (75.48-80.33)**: giấy trắng (wash 74.9-75.4) -> ấn đỏ -> plaque disclaimer 2 dòng "Làng Đình Sinh là làng hư cấu. / Giọng đọc được tạo bằng TTS." **hiện cùng lúc** phụ đề outro (khung 75.7 có cả hai; từ ~77.8 chỉ còn ấn + plaque tới hết), không chồng nhau. Khung 75.5 chỉ mới có ấn mờ (plaque hiện trong ~0.2s). SRT: cue 44 và 45 cùng bắt đầu 75.48, đúng ý. Đạt.
- **Mô tả (publish)**: chưa có publish.md (theo yêu cầu không tạo). Nháp trong storyboard có chân mô tả "làng hư cấu" + TTS và bật khai báo AI; QA kiểm lại khi publisher-prep tạo file.
- **Nhãn opinion/experience**: câu kết là OPINION theo thiết kế series; không có đoạn EXPERIENCE trong tập. Đạt.
- **PII / nhạy cảm**: không có ở bất kỳ khung nào.

## Kiểm các bài học QA trước
- Hình/mũi tên quan trọng có THỰC SỰ hiện: có — mũi tên người->AuthN (36.8-37.0), tick + vòng đỏ AuthN (38.55-39.3), mũi tên chặn + X (39.85+), mũi tên AuthN->AuthZ (đen rồi đỏ 45.6), nhánh ba cửa (✓/✗/✗), AuthZ ✗ đỏ + "từ chối" + ổ khoá (49.85, 51.6), ô khoá + vòng đỏ (58.35), chìa khoá đỏ (62.3), mũi tên vào/ra máy, bốn hàng. Không mất mũi tên.
- Bước hoạt hoạ chạy thật: sổ quyền ghi từng hàng, đồng hồ cát (33.4) và tick "sổ đúng" (34.1) khớp VO "chậm hơn / sổ phải luôn đúng" (mốc hình #1 vẫn đúng ở hai điểm này); lưới ghi dần tick rồi khoá.
- **Khung gần trống > 1s đầu nhịp mặt sau**: đo hàm lượng mực (vùng y 250-1290, x 30-900) mỗi 0.25s: gần 0 ở **41.0-41.4 (~0.4s)**, 47.6-47.9 (~0.3s), 52.5 (~0.2s), 59.5-59.7 (~0.25s); 66.25-66.5 giảm mạnh nhưng còn tiêu đề + chuỗi (không trống). Không quãng nào > 0.5s. Khớp báo của người dựng (~0.5s) nhưng thực tế ngắn hơn. Đạt.
- **Nội dung vượt x > 900**: quét pixel (4 fps, x 906-1020, y 250-1470) toàn bộ mặt sau 35.25-67.75: **0 điểm**. **Mặt trước (chưa được quét ở người dựng)**: chữ (plaque, chip, phụ đề, cartouche) đều kết thúc <= x ~900 (cạnh phải lớn nhất ~890); chỉ **hình** (tre, mái, nhân vật, bóng bong bóng "…") tràn tới x ~1030: nhịp 3-4 tre và người lạ (6.7-16.9), **nhịp 5 chú Tào + bong bóng "…" ở x ~920-1030 (19.5-21.3)**, kho + ông Lành ở lớp phải nhịp 6 (x ~940-1010). Đây là tranh nền, không chữ; xem #8.
- Plaque disclaimer cùng lúc outro: có (75.48-75.7). Đuôi: có.
- Teaser nhận ra được: có (lá thư to treo, bàn, bút, con dấu).
- Biểu tượng đọc nhầm: ổ khoá nhỏ trên chìa khoá nhịp 11 (65.3) ở vị trí hơi lẻ so với phụ đề "giữ kỹ những thứ đó" nhưng đọc được là "giữ kín"; chữ "AuthN ✓" dùng vòng + dấu tick vẽ bằng hình, không glyph. Đạt.

## (7) Đối chiếu nhận dạng giọng (Whisper medium trên bản mix, cộng từng nhịp; không thay cho tai)
| Thuật ngữ / điểm | Kết quả ASR | Nhận định |
|---|---|---|
| authentication (nhịp 7, ~36.96) | "authentication" đúng | ok |
| authorization (nhịp 8, ~42.06) | "authorization" đúng | ok |
| least privilege (nhịp 10, ~55) | "least privilege" đúng (từng nhịp: "Least Privilege") | ok |
| đặc quyền tối thiểu (nhịp 10) | "đặc quyền tối thiểu" đúng (bản mix); nhịp riêng nghe "là quyền tối thiểu" | cần tai |
| "xác thực" (nhịp 7, ~38.13; nhịp 8 cuối) | "Sát thực" / "sắc thực" | ASR nhiễu; **cần tai** (hai lần) |
| "Trong hệ thống" (nhịp 7, 35.24) | đúng | ok; vẫn cần tai (câu dẫn cố định) |
| "mật khẩu" (nhịp 11, ~62.9) | "bật khẩu" | ASR nhiễu; cần tai |
| "khoá" (nhịp 11, 63.3) | "khó" / "Khóa" | cần tai (đồng âm "khó"); mặc định dấu "khoá" |
| "kiểm quyền" (nhịp 11, ~66.6) | "kiềm quyền" | cần tai |
| "Ông Cổng" | "Ông Còng" | nhiễu ASR giống các tập trước; cần tai nghe "Cổng" |
| "Làng Đình Sinh" (nhịp 2) | "Tạm bình sinh" | nhiễu ASR sát nhịp 1; cần tai |
| "kho" cuối nhịp 9 | "khỏ"/"khò" | nhiễu ASR; cần tai |
| "chú Tào" | "chú tàu" | nhiễu; cần tai |
| Follow outro | đúng | ok |
Nhiễu ASR giống các tập trước nên không tính lỗi; các dòng "cần tai" là điều kiện của gate sau khi sửa.

## Safe zone / hook / nhấp nháy
- Bảng chuẩn docs/04: trên ~250px, phải ~180px, trái ~60px, dưới ~450px (y > 1470). Plaque tiêu đề y ~256-445 (>= 250); phụ đề y ~1306-1462 (<= 1470); cartouche kết y ~1100-1310; plaque đuôi y ~790-910. Phụ đề <= 2 dòng ở mọi khung; chip mặt sau không đè phụ đề (chip "ai cầm đúng khoá…" đáy ~y 1270 so với đỉnh phụ đề ~1306, còn hở).
- Chữ mặt sau: plaque/phụ đề serif lớn; nhãn mono `AuthN`/`AuthZ`/`deny by default` ~39-42px (nhỏ hơn quy ước 44px, xem #9). Chữ tiếng Việt trên chip ~44px.
- **Hook**: 0.0 là nét đen vẽ dở (theo thiết kế), plaque "VÀO TẬN KHO LƯƠNG / bằng một câu nói" hiện từ ~0.2-0.3s, mái đỏ + cửa hé + người lạ giữa bao gạo rõ từ ~1.0s. Tắt tiếng vẫn hiểu. Hook được nhịp 4-5 chứng minh. Không clickbait.
- Màu: vàng chỉ dải đất hẹp + màu nhân vật + vài thân tre; mặt sau mực chàm/xanh tre, điểm nhấn đỏ (vòng, X, chìa khoá, ấn). Không vàng phủ rộng. Đạt.
- Nhấp nháy: chỉ hai lần lật (34.88-35.38, 67.90-68.40; nền olive ~0.3s) và wash 74.9-75.4; <= 2 lần/3s. Đạt.

## Lỗi
| # | Timestamp | Mô tả | Mức độ |
|---|---|---|---|
| 1 | 28.0-34.0 (nhịp 6) | **Phụ đề và chữ/hình mốc con trễ so với lời đọc, trễ 0.5-1.2s, có lúc hiện câu trước khi giọng đọc câu sau.** Mốc đo trên vo.vi.wav (silencedetect -30 dB) và ASR riêng nhịp 6 (khớp nhau, và khớp mp4): "Hai: Anh được vào đâu?" 26.76-27.68; "tra sổ quyền." **27.95-28.56**; "Chú Tào được vào kho." **28.85-29.71**; "Cháu cụ Bá thật cũng chỉ được vào nhà cụ." **30.09-31.71**; "Cái giá: ra vào chậm hơn, sổ phải luôn đúng." 32.47-34.76 (ASR: "Cái giá" 32.50, "chậm hơn" 33.4-33.9, "sổ phải luôn đúng" 34.04-34.72). Cue/chữ hiện tại (cues.json, đã NHÌN khung 29, 30, 31, 33): cue 18 "tra sổ quyền." 28.80-29.95 (**trễ ~0.85s**); cue 19 "Chú Tào được vào kho." 30.05-30.90 (**trễ ~1.2s, đúng lúc giọng đã đọc "Cháu cụ Bá thật…"**); cue 20 "Cháu cụ Bá…" 30.95-33.0 (trễ ~0.85s, kéo dài hơn 1s sau khi câu đã hết, chồng sang "Cái giá"); cue 21 "Cái giá…" 33.04 (trễ ~0.55s). Hàng sổ quyền: `rowTao` 30.15 (trễ ~1.2s so với "Chú Tào được vào kho" 28.85), `rowChau` 32.5 (trễ ~1.1s so với "nhà cụ" ~31.4-31.7), `tao6/lanh6` 30.3/30.6 (kho + người giữ sổ hiện trễ ~1.4s). Nguyên nhân: người dựng gán pause 27.68-27.95 và 28.56-28.85 sai (xem comment `story.js` dòng "Hai: ~27.3; Anh được vào đâu? 27.95-28.56…"); câu "Hai: Anh được vào đâu?" thật ra liền một mạch 26.76-27.68. Chip 2 (27.95) và đồng hồ cát/tick (33.4/34.1) vẫn đúng. Ý nghĩa không đổi nhưng người xem thấy chữ lệch giọng ~6s. Đề xuất: cue 17 26.72-27.80; cue 18 27.95-28.70; cue 19 28.85-29.80; cue 20 30.09-32.10; cue 21 32.47-34.00; (cue 22 34.05 giữ); `rowTao` ~28.95, `rowThiet` ~29.85 (không có trong VO, đặt ở khoảng lặng 29.71-30.09), `rowChau` ~31.4; `tao6/lanh6` ~28.9-29.1. | **major** |
| 2 | 36.65-40.8 (nhịp 7) | **Phụ đề và chip "xác thực" sớm hơn lời đọc ~0.7-0.9s.** Mốc đo (VO): "…authentication" kết 37.82; lặng 37.82-38.13; **"xác thực:" 38.13-38.45** (hai âm tiết, ASR nhịp riêng "xác thực" ~38.24); lặng 38.45-38.91; **"kiểm tra bạn có đúng là người bạn nói không." 38.91-40.62**. Hiện: cue 24 "authentication — xác thực:" 36.65-37.98 kết **trước** khi "xác thực" được nói; cue 25 "kiểm tra bạn có đúng…" bắt đầu **38.05, sớm 0.86s** (hiện đúng lúc giọng đọc "xác thực"); chip `authnSub` "xác thực — "bạn là ai?"" 37.45 (sớm ~0.7s). Cùng loại lỗi như #1 (người dựng ghi "xác thực" 37.45-37.83, "kiểm tra" 38.12-38.46). Đề xuất: cue 24 36.65-38.50, cue 25 38.91-40.78; `authnSub` ~38.10. Các điểm hình khác nhịp 7 (người/thẻ/hộp AuthN/kính lúp/tick 38.55/vòng đỏ 39.0/X 39.85) đã ổn trong dung sai. | **major** |
| 3 | 42.60 (nhịp 8) | Chip `authzSub` "phân quyền — "bạn được làm gì?"" hiện 42.60, sớm ~0.4s so với "phân quyền" (43.0-43.5); cue 26 (41.06-43.65) vẫn ổn. Dung sai chấp nhận được nhưng cùng họ với #2. | minor |
| 4 | 30.0-33.5 (nhịp 6) | Chip "1." và "2." xếp sát nhau và chip dưới chạm đỉnh sổ quyền; chip trên chạm mép chiếu của cụ Bá (khung 30-31). Đọc được nhưng chật. Đề xuất: dời cụm chip lên ~20px hoặc thu nhỏ nhẹ. | minor |
| 5 | 59.5-60.2 (nhịp 11) | Mở nhịp 11: 59.5-59.7 gần trống, 59.9 mới có plaque + phụ đề, máy hiện ~60.2. Khoảng ~0.7s chỉ có tiêu đề "KHÁC VỚI LÀNG" trong khi VO đã nói "Khác với làng ở chỗ". Không phải khung trống > 1s. | minor |
| 6 | 62.3-65.3 (nhịp 11) | Chìa khoá đỏ tách biệt người dùng bên trái; người "ra" bên phải khác người "vào". Đọc là "ai cầm khoá thì máy coi là người ấy" cần cả chip và VO; tắt tiếng hơi khó hiểu. Chip "ai cầm đúng khoá, máy coi là người ấy" cứu nghĩa. Đề xuất (không bắt buộc): nối chìa khoá với người bên phải bằng nét đứt. | minor |
| 7 | 47.6-52.3 (nhịp 9) | "Cháu cụ Bá thật" chỉ là biểu tượng người cầm thẻ bài, không có nhãn tên hay hình cụ Bá; nghĩa dựa vào VO/phụ đề. Tắt tiếng chỉ thấy "AuthN ✓ -> AuthZ ✗ -> từ chối". | minor |
| 8 | 6.7-21.3, 29-34 | Hình nền (tre, mái, nhân vật, bong bóng "…") của mặt trước tràn vào vùng phải unsafe (x ~920-1030), nổi nhất nhịp 5 (chú Tào + bong bóng "…" 19.5-21.3). Không có chữ trong vùng; có thể bị UI nền tảng che một phần bong bóng. Giống các tập mặt trước trước đây. | info |
| 9 | 35-60 | Nhãn mono `AuthN`, `AuthZ`, `deny by default` ~39-42px (nhỏ hơn quy ước 44px). Vẫn đọc được. | info |
| 10 | 49-52 | Cháu cụ Bá "thật" cầm thẻ bài là hình minh hoạ; không nêu cơ chế xác thực (chỉ một thẻ), đúng với phạm vi tập (không MFA). | info |
| 11 | SRT cue 44-45 | Cue outro (75.48-77.90) và disclaimer (75.48-80.27) bắt đầu cùng lúc, chồng nhau; chỉ ảnh hưởng nếu dùng SRT làm phụ đề rời. Giống các tập trước. | info |
| 12 | Header script | Header script ghi "~85-90s" là ước lượng cũ; VO thật 77.8s, hình 80.33s. Trong khung 30-90s. | info |

## Cần người nghe tai trước khi đăng (sau khi sửa #1 #2)
1. **"xác thực"** (nhịp 7 ~38.13 và nhịp 8 cuối ~47.0): ASR "Sát thực / sắc thực" hai lần. Nghe rõ "xác" (không phải "sát/sắc"). Nếu lạc: tạo lại nhịp 7 và 8 (major).
2. **authentication / authorization / least privilege / "đặc quyền tối thiểu"**: ASR nhận đúng nhưng hai từ dài, dễ lủng củng; nghe tai. Nhịp 10 "đặc quyền tối thiểu" ASR riêng nhịp ra "là quyền tối thiểu" — nghe "đặc".
3. **"mật khẩu", "khoá" (đừng nghe thành "khó"), "kiểm quyền"** nhịp 11; "Trong hệ thống" nhịp 7 (35.24, ngay sau tiếng mõ); "Ông Cổng", "Làng Đình Sinh", "chú Tào", "Follow".
4. **Mốc con nhịp 6 sau khi sửa (±0.2s)**: cue 17-22 và hàng sổ quyền theo bảng ở #1; nhịp 7-11 mốc hình/phụ đề khác đã khớp trong dung sai nhưng chưa nghe tai.
5. Dấu "—" nhịp 6, 8, 9, 10, 11 ngắt nhịp tự nhiên; tiếng mõ đúng một lần (35.06); nhạc có lấn lời; xem thử trong khung UI TikTok/Reels/Shorts.

## Gợi ý xử lý
Dựng lại nhỏ trong `video/story.js` (`SUBS`/cue nhịp 6 và 7, `rowTao`, `rowChau`, `tao6/lanh6`, `authnSub`) rồi render lại + mux; không cần tạo lại VO trừ khi tai phát hiện lỗi ở mục 1 hoặc 2. Nên sửa cùng #3, #4, #5 nếu tiện. Sau khi dựng lại, QA kiểm lại cue 17-25 và khung 28-34, 36-41 (vòng 2).

---

## Vòng 2 (2026-10-29) — Kết quả: PASSED CÓ ĐIỀU KIỆN NGHE TAI (0 blocker, 0 major, 3 minor còn lại, danh sách nghe tai ở dưới)
Hai major vòng 1 (#1, #2) đã sửa đúng, đo lại trên file thật, không tin báo cáo người dựng. File kiểm: `exports/2026-027-ds27-nguoi-la-trong-kho.vi.all.mp4` (render mới nhất, 04:21), `captions/ds27.vi.srt`, `exports/_build/events.json`, `assets/audio/vo.vi/vo.vi.wav` + `vo.json`. QA không nghe được audio; các điểm "cần tai" của vòng 1 mục 7 vẫn còn hiệu lực.

### Đo lại mốc giọng (silencedetect -30 dB / 0.1s trên vo.vi.wav) so với cue SRT và khung thật
| Nhịp | Giọng (đo) | Cue SRT mới | Khung NHÌN | Kết luận |
|---|---|---|---|---|
| 6 | "Hai: Anh được vào đâu?" 26.78-27.68 | cue 17 26.72-27.80 | chip "2." có từ ~27.95, xếp dưới chip "1." | khớp |
| 6 | "tra sổ quyền." 27.96-28.53 | cue 18 27.95-28.70 | khung 28.5: có cue; 28.9: không cue (khớp khoảng lặng 28.53-28.86) | khớp (đuôi cue dư ~0.17s) |
| 6 | "Chú Tào được vào kho." 28.86-29.69 | cue 19 28.85-29.85 | khung 29.3: cue + hàng "Tào — kho lương" + chú Tào/ông Lành cạnh kho (chưa có ở 28.9) | khớp |
| 6 | "Cháu cụ Bá thật cũng chỉ được vào nhà cụ." 30.10-31.70 | cue 20 30.05-32.30 | khung 30.2: cue + hàng "Thiết — lò rèn" (events 29.75); 31.3: hàng "Cháu cụ…" đang hiện (events 31.20); 31.8/32.6 đủ ba hàng | khớp; cue dư ~0.6s sang khoảng lặng 31.70-32.47 (chấp nhận, không đè câu sau: cue 21 bắt đầu 32.47) |
| 6 | "Cái giá… chậm hơn" 32.48-; "sổ phải luôn đúng" ~34.04-34.75 | cue 21 32.47-34.00, cue 22 34.05-34.96 | khung 33.5: "Cái giá…" + đồng hồ cát (33.4); 34.4: "sổ phải luôn đúng" + tick (34.1) | khớp |
| 7 | "authentication" kết 37.82; "xác thực:" 38.13-38.45; "kiểm tra…" 38.91-40.62 | cue 24 36.65-38.50, cue 25 38.90-40.78 | khung 38.0: chỉ "authentication — xác thực:" (chưa chip phụ); 38.3: chip "xác thực — "bạn là ai?"" hiện (authnSub 38.10); 38.6: không cue (khớp lặng 38.45-38.91); 39.0-40.0: "kiểm tra bạn có đúng…" + tick 38.55, vòng đỏ 39.0, X 39.85; 40.7: cue đang tan | khớp (vòng 1 #2 đã sửa) |
| 8 | "phân quyền" 43.01-43.5 | cue 26 41.06-43.65; authzSub 43.00 | khung 42.5, 42.8: tiêu đề chỉ "AUTHORIZATION"; 43.05: chip "phân quyền — "bạn được làm gì?"" đã hiện | khớp (vòng 1 #3 đã sửa) |
| 11 | "Khác với làng ở chỗ:" 59.63-60.47 | cue 35 59.56-60.62 | khung 59.6: cue đã hiện; plaque "KHÁC VỚI LÀNG" + màn hình ở 59.9; người ~60.0-60.2 | khớp; mở nhịp không trống (vòng 1 #5 cải thiện) |
Không còn cue nào lệch > 0.2s so với giọng ở nhịp 6-7-8 và 11. Lưới còn lại (nhịp 1-5, 9-10, 12-14) giữ nguyên mốc vòng 1, quét lưới không thấy lệch.

### Hồi quy: quét lưới 1 khung/giây 0-80s (80 khung, 4 ảnh ghép, NHÌN)
Không hồi quy. Hook (plaque + người lạ giữa bao gạo), nhịp 2-5 (làng, "Anh là ai?", "CHÁU LÀ CHÁU CỤ BÁ."), "QUA CỔNG = VÀO ĐƯỢC MỌI NƠI?", mặt sau AUTHENTICATION/AUTHORIZATION, nhánh ba cửa, "AuthN ✓ -> AuthZ ✗ -> từ chối", least privilege (lưới 3x3 + "deny by default"), "KHÁC VỚI LÀNG" (máy không nhìn mặt / chìa khoá / bốn hàng "kiểm quyền ở mọi yêu cầu"), cartouche đỏ 2 dòng đúng, teaser "TẬP SAU / Thư giả của trưởng làng", đuôi disclaimer + outro đều đúng. Chữ trên hình khớp script v2.1, không chữ ngoài cột on-screen, không PII, không chuỗi mật khẩu/token. Cặp chip "1." và "2." đúng thứ tự, chip 2 hiện ~27.95 khớp "Hai", không còn dính đỉnh sổ quyền (vòng 1 #4 đã sửa, khe hở rõ).

### Kỹ thuật (đo lại)
- 1080x1920, H.264 yuv420p, AAC 48 kHz stereo, 24 fps (ngoại lệ Lemo, docs/04), **80.333s**, **1928 frame** (khớp với đích 80.333s).
- **-14.0 LUFS** (LRA 2.7 LU), **true peak -1.6 dBFS** (`ebur128=peak=true`; đạt <= -1 dBTP, không clip).
- Im lặng -45 dB/0.4s: chỉ 77.72-80.32 (sau outro), theo thiết kế.
- **Mõ**: `events.json` có đúng **một** event `mo` ở **35.06s** (v=1); các loại event khác không phải log_drum (baren, block, tach, slip, paper, pen, dull, lock, seal, scroll, wash, steps, creak, wind, flip, clink, crowd). Nằm trong khoảng lặng/lật 34.75-35.30. LICENSES.md ghi đúng "1 lần ở 35.06s".
- **Nội dung > x900 mặt sau**: quét pixel (4 fps, x906-1020, y250-1470 cắt 250-1470, 35.25-67.75, 130 mẫu): **0 điểm tối** (min luma 191 = nền giấy). Đạt (mặt trước vẫn như vòng 1 #8: chỉ hình nền).
- **VO/SRT/script**: 44 cue ghép khớp toàn bộ text trong `vo.json` (so bằng mã, bỏ dấu câu); 13 nhịp VO khớp cột VO script v2.1 (script.vi.md và vo.json cùng mốc 03:30-03:31, trước render 04:21); nhịp 14 là câu outro cố định "Follow kênh và ấn thích để không bỏ lỡ video mới!" (không nằm trong script, đúng quy ước series). Cue 45 disclaimer.
- **Đuôi**: SRT cue 44 (outro) và cue 45 (disclaimer) cùng bắt đầu **75.48**; lưới khung 75-79 cho thấy ấn đỏ + plaque "Làng Đình Sinh là làng hư cấu. / Giọng đọc được tạo bằng TTS." cùng lúc với phụ đề outro, không chồng chữ; plaque giữ tới hết. Đạt.
- Hook, safe zone, nhấp nháy: không đổi so với vòng 1 (hai lần lật + wash, <= 2 lần/3s). Đạt.
- Mô tả (publish.md) chưa có theo yêu cầu; QA kiểm dòng "làng hư cấu" + TTS khi publisher-prep tạo.

### Trạng thái lỗi vòng 1
| # | Trạng thái | Ghi chú |
|---|---|---|
| 1 | ĐÃ SỬA | Xem bảng nhịp 6. |
| 2 | ĐÃ SỬA | Xem bảng nhịp 7. |
| 3 | ĐÃ SỬA | authzSub 43.00. |
| 4 | ĐÃ SỬA | Chip 1/2 có khe, không chạm sổ. |
| 5 | Cải thiện | Cue có từ 59.56; còn ~0.3s chỉ có plaque trước khi máy hiện. Chấp nhận. |
| 6 | MỞ (minor) | Chìa khoá nhịp 11 chưa nối nét đứt với người bên phải; chip "ai cầm đúng khoá, máy coi là người ấy" vẫn cứu nghĩa. Không chặn. |
| 7 | MỞ (minor, cố ý) | Không thêm nhãn "cháu cụ Bá thật" (tránh chữ ngoài cột on-screen). Chấp nhận, nghĩa dựa vào VO/phụ đề. |
| 8-12 | info | Không đổi. |

### Lỗi mới vòng 2
| # | Timestamp | Mô tả | Mức |
|---|---|---|---|
| 13 | 30.05-32.30 (cue 20) | Cue "Cháu cụ Bá thật…" còn hiện ~0.6s trong khoảng lặng sau câu (31.70-32.47). Không đè lên câu khác. | info |
| 14 | 28.5-29.0 (nhịp 6) | Cue 18 "tra sổ quyền." kéo ~0.17s sang lặng; không ảnh hưởng. | info |

### Điều kiện của gate: người phải NGHE TAI trước khi publish
1. "xác thực" (nhịp 7 ~38.13 và nhịp 8 cuối ~47.0): nghe là "xác", không "sát/sắc". Nếu lạc: tạo lại nhịp 7/8 (major mới).
2. authentication / authorization / least privilege / "đặc quyền tối thiểu" (nghe rõ "đặc").
3. "mật khẩu", "khoá" (không thành "khó"), "kiểm quyền", "Trong hệ thống" sau tiếng mõ 35.06, "Ông Cổng", "Làng Đình Sinh", "chú Tào", "Follow".
4. Mốc con nhịp 6-8 (±0.2s) bằng tai; nhạc không lấn lời; tiếng mõ đúng một lần; xem thử trong UI TikTok/Reels/Shorts.
Nếu nghe tai đạt, gate giữ `passed`; nếu mục 1 lỗi thì quay lại `failed`.
