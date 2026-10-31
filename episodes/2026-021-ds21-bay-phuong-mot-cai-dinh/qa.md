# QA — 2026-021-ds21-bay-phuong-mot-cai-dinh

## Vòng 1 (2026-10-29) — Kết quả: PASSED (có điều kiện nghe tai)
**0 blocker, 0 major, 5 minor (#1-#5), 5 mục cần người nghe, 4 info (A-D).**
File kiểm: exports/2026-021-ds21-bay-phuong-mot-cai-dinh.vi.all.mp4, captions/ds21.vi.srt (42 cue), script.vi.md v2.2, storyboard.md, fact-check.md (passed, có changelog v2.2), assets/audio/vo.vi/vo.json (14 nhịp + outro), assets/LICENSES.md, exports/_build/events.json, series/dinh-sinh/{pronunciation.tsv,outro.vi.txt}. Đã trích ~120 khung (ffmpeg, đọc từng ảnh): lưới 1 khung/giây phủ cả 80.5s, thêm khung mịn (0.3-0.4s) ở hook 0.4-2.4, B2 4.6-6.2, B4 13-15.3, B5 18.8-20.4, lật 31.6-32.6, B12 66-68.3, lật về 68.5-72.4, cartouche 70.8-72.4, teaser 72.9-75.7. Đo khoảng trống/mép phải bằng pixel (PIL) mỗi 0.5s ở mặt sau 32.3-68. QA không nghe được audio; dùng Whisper medium (faster-whisper, venv TTS của dự án) trên bản mix làm proxy, không thay cho tai.

## Kỹ thuật (ffprobe + ebur128)
- 1080x1920, H.264 yuv420p, AAC 48 kHz stereo, **24 fps** (ngoại lệ Lemo, docs/04), **80.500s**, 1932 frame (VO kể hết 75.02s, outro hết 77.94s, đuôi 2.56s); trong khung 30-90s.
- Loudness **-14.0 LUFS**, LRA 2.9, true peak **-1.7 dBFS** (đạt -14 / <= -1 dBTP, không clip).
- Mõ: events.json có đúng **một** `mo` ở **31.96s** (khớp LICENSES.md dòng "Mõ", storyboard, nằm trong gap nhịp 6→7 31.82-32.12 và lúc lật 31.78-32.28). Không chỗ nào khác.
- Im lặng: chỉ 77.97-80.5 (đuôi sau outro), theo thiết kế.
- Nhạc lấn lời: không đo được riêng, cần tai.
- LICENSES.md dòng 1 đúng ID `2026-021-ds21-bay-phuong-mot-cai-dinh`; đủ VCSL/VSCO CC0, SFX tổng hợp, font OFL (kể cả Noto Sans Mono), TTS Apache-2.0 + xác nhận người dùng.

## Nội dung
- **Nhất quán phiên bản**: script header v2.2; lịch sử sửa có v2, v2.1 ("phường tôi thép"), v2.2 (nhịp 7 "Trong hệ thống", ghi rõ vì sao không đặt là v2.1); fact-check có "Changelog script v2.2 — 2026-10-29", verdict passed; storyboard ghi v2.2. Header fact-check vẫn ghi "(v1)" là lịch sử vòng 1, không phải lỗi (xem info D). **VO khớp bản hiện hành**: so bằng mã, 14 nhịp trong vo.json khớp cột VO script **từng ký tự** (đã bỏ "(tiếng mõ)", markdown); `tts_text` = `text` ở cả 15 nhịp; nhịp outro = `outro.vi.txt` nguyên văn. Nhịp 7 đúng "Trong hệ thống" (không còn "Trong phần mềm"); nhịp 5 đúng "phường tôi thép". ASR cũng nghe "Câu hệ thống" (xem bảng; cần tai).
- **SRT**: ghép cue theo nhịp = text trong vo.json, không lệch; cue 41 outro nguyên văn, cue 42 disclaimer 2 dòng. Chính tả thuật ngữ đúng (microservice, service, partial failure, operational overhead).
- **Chữ trên hình khớp script đã fact-check** (đối chiếu từng nhịp):
  - B1 plaque "1 CÁI ĐINH / 7 phường" (= "1 cái đinh · 7 phường"); B2 cartouche "LÀNG ĐÌNH SINH / 7.000 người"; B3 "MỖI CÔNG ĐOẠN / một phường" + biển Nung · Kéo · Chặt · Đập mũ · Gói · Tôi · Mài (đủ bảy, thứ tự đọc dọc đường chấm: xem info C); B4 "2 PHƯỜNG / ổn", "7 PHƯỜNG / thư, chờ, biên nhận × 7"; B5 "MỘT PHƯỜNG NGHỈ / cả bảy đứng"; B6 "GỘP CÔNG ĐOẠN ĐI CÙNG NHAU / tách việc độc lập" + nhãn Rèn, Than, Sửa xe, Nồi + "cái giá: các phường vẫn đặt hàng nhau"; B7 "MICROSERVICES"; B8 `network cost` / "độ trễ cộng dồn" + A, B, C…; B9 `partial failure` / "một ô hỏng, cả chuỗi kẹt"; B10 `operational overhead` + chip `deploy` · `monitoring` · "xử lý lỗi"; B11 chip "tách theo bước xử lý" (biểu tượng tròn-gạch chéo = ✗) và "tách theo `business capability`" (tròn-tick = ✓); B12 "KHÁC VỚI LÀNG" + chip "mạng nhanh" + chip hai dòng "nhưng lời gọi nhiều, / và lời gọi nào cũng có thể hỏng"; B13 cartouche đỏ; B14 plaque "TẬP SAU / Phiếu mới, phường cũ"; đuôi disclaimer 2 dòng.
  - **Số trên hình**: chỉ có `7` (phường, công đoạn, hàng), `2` (phường), `7.000`, `× 7`. Đều có trong script/fact-check (7.000, "hai ngày", "bảy phường" là minh hoạ - ghi chú fact-checker). Không số/tên sản phẩm lạ, không "distributed monolith" (đúng quyết định fact-check), không benchmark.
  - Nhịp 4: **bảy hàng** [cổng · thư · đồng hồ cát · biên nhận] đếm đủ 7 hàng ở mọi cột (khung 14.2, 14.8). Khớp "× 7". Đạt.
  - Nhịp 5: **bảy cổng, cổng Tôi đóng then (cổng thứ 6), sáu đồng hồ cát** (khung 18.0-19.8 đếm đủ 6 trên các cổng còn lại; cổng đóng không có đồng hồ cát), bà Hai ở quầy, bong bóng đinh, **hai mặt trời** hiện đủ từ ~19.5 (khoảng 19.4-19.76) - thể hiện "hai ngày" bằng hình, không có chữ "2 ngày" nào thêm. Đạt (xem #4: mặt trời nhỏ, hiện muộn).
  - Hình then chốt có thật: bảy cổng hook (0.98-1.58, khung 2.0 đủ), mũi tên Than→Rèn (có cục than) và Rèn→Sửa xe (có đinh) hiện thật ở khung 31.0-31.6 (đường chấm → mũi tên đậm); khung đỏ quanh ô service (mặt sau, khung 34.3+), mũi tên triển khai vào ô (khung 36.3 trở đi), vòng đỏ ô hỏng (khung 45.3+), đường đứt sau ô hỏng + hai đồng hồ cát chờ (khung 47.3), sổ/mắt/mũi tên (khung 52.3), khung đỏ ô Rèn + Than/Nồi/Sửa xe (khung 60.3-61.3), tia chớp + vòng đỏ ô hỏng (khung 68.0). Không mất mũi tên/bước hoạt hoạ nào.
  - Nhịp 11: chip ✗/✓ đúng script, ✓ chỉ đi với "business capability"; 7 ô gọi nhau hai chiều rồi gộp vào khung đỏ "Rèn", ba ô độc lập Than · Nồi · Sửa xe. Không thêm khẳng định (không "distributed monolith"). Đạt.
  - Nhịp 12: chip hai dòng đủ chữ (khung 67.2-68.0). Đạt về nội dung; thời gian đọc ngắn (#3).
- **Hook có được nội dung chứng minh?** Có. Hình: một cái đinh lớn, đường chấm đỏ xuyên bảy cổng phường, plaque "1 cái đinh · 7 phường" từ 0.0 (khung 0.4 đã đủ chữ). Tắt tiếng vẫn hiểu "1 vật nhỏ - 7 trạm". Được giải ở B4-B5. Không clickbait.
- **Nhãn opinion/experience**: câu kết (OPINION theo thiết kế series) ở cartouche đỏ son + ấn góc tranh; không có EXPERIENCE; không trình bày lập luận như sự thật tuyệt đối ("không tự", "một phần"). "Microservices có chi phí" nói cân bằng (không phủ định microservices). Đạt.
- **Câu kết cartouche 4 dòng**: "Tách ra không tự làm việc" / "đơn giản hơn." / "Nó chuyển một phần cái phức tạp" / "ra đường làng." - ghép lại **đúng từng ký tự** với VO nhịp 13 và script ("Tách ra không tự làm việc đơn giản hơn. Nó chuyển một phần cái phức tạp ra đường làng."). Dòng 3-4 hiện 70.8 và ~71.8 (xem #3 về thời gian đọc dòng 4). Đạt.
- **Nhịp 2 dựng khác tả cảnh script** (script: biển phường mới treo khắp xóm, người khiêng đe, bễ): có người khiêng đòn + đe; biển mọc dần. Không thêm khẳng định.
- **Teaser (B14, 72.86-75.02)**: plaque to, phường Rèn, phiếu mới trên cọc, bác Thiết đóng đinh, phiếu cũ dưới đất, đúng script và outline #22. Không có đếm số/biển phường nên **không có vấn đề kiểu ds20 #5**. Nhận ra được. Đạt.
- **Cái đinh giống chữ "T"**: ở hook (khung 0.4-2.4) cái đinh lớn có mũ ngang + thân nhọn, đọc ra đinh vì đầu nhọn và có lời "cái đinh"; ở bong bóng bà Hai (B5, khung 19.2-20.0) và biển B2 hình nhỏ hơn, nhìn như chữ "T" in trong khung (đầu nhọn khó thấy). Có VO "cái đinh" đồng thời nên không nhầm nghĩa; ghi minor #5.
- **Mặt trước không xuyên mặt sau**: khung 32.3 chỉ có hình mờ (ba phường, ô Nồi, cụ Bá) + phụ đề nhịp 7; không chữ cartouche/plaque mặt trước xuyên sang. Đạt.
- **Đuôi**: 75.62 trở đi giấy trắng + ấn + plaque 2 dòng "Làng Đình Sinh là làng hư cấu. / Giọng đọc được tạo bằng TTS." **hiện cùng lúc** phụ đề outro nguyên văn (khung 75.7, 76.x; sau 77.94 chỉ còn plaque đến 80.5). Plaque y ~950-1120, phụ đề ~1305-1460, không chồng. SRT: cue 41 (outro) và cue 42 (disclaimer) cùng bắt đầu 1:15.62. Đạt.
- **Mô tả (publish)**: **chưa có publish.md** (theo yêu cầu không tạo). Nháp trong storyboard có chân mô tả "làng hư cấu" + TTS, bật khai báo AI. QA kiểm lại khi publisher-prep tạo file.
- **PII / nhạy cảm**: không có ở bất kỳ khung nào (không terminal, tab trình duyệt, tên công ty/khách/sản phẩm).

## Đối chiếu nhận dạng giọng (Whisper medium, bản mix; không thay cho tai)
| Thuật ngữ / điểm | Kết quả ASR | Nhận định |
|---|---|---|
| "phường tôi thép" (nhịp 5, ~15.5) | "phường tôi thép nghỉ" đúng | ASR nhận đúng cụm (khá tốt) nhưng **không có trong pronunciation.tsv**; cần tai nghe "tôi" như động từ tôi thép, không phải "của tôi". |
| "phường rèn" (nhịp 6, 14) | "phường gen" (x3), "phương gen" | nhiễu ASR giống các tập trước; **cần tai** (từ then chốt cho tập 22). |
| "Trong hệ thống" nhịp 7 (~32.2) | "Câu hệ thống" | ngay sau mõ/lật; **cần tai** (câu dẫn cố định). |
| microservice (nhịp 7) | "micro service" | ok; tsv `ok`, vẫn cần tai. |
| partial failure (nhịp 9, ~47.5) | "pass or failure" | ASR lệch; tsv `ok`; **cần tai**. |
| operational overhead (nhịp 10) | đúng | ok |
| service, "xử lý lỗi", "triển khai" | đúng ("xử lý lối", "chuyển khai" là nhiễu ASR) | cần tai nhẹ |
| Cụ Bá | "Cụ báo" | nhiễu quen thuộc; cần tai |
| "Chuỗi A gọi B" | "Surell gọi B" | nhiễu ASR; cần tai nghe "Chuỗi" |
| "độ trễ" nhịp 8 | "độ chế" | nhiễu ASR; cần tai |
| "Làng Đình Sinh" nhịp 2 | "tạm bình sinh" | nhiễu ASR; cần tai nghe "Làng" |
| Follow outro | "Follow kênh và ấn thích để không bỏ lỡ video mới" | ok |
| Nhiễu khác ("Hộp cây đinh", "nôi", "Hưng rồi", "Thành ra") | nhiễu ASR | không tính lỗi |

## Safe zone / hook / nhấp nháy
- Bảng chuẩn docs/04: trên ~250px, phải ~180px (x <= 900), trái ~60px, dưới ~450px (y > 1470). Plaque tiêu đề y ~259-440; phụ đề y 1306-1462 (<= 1470); cartouche kết y ~985-1215 (khung 70.8: đo trên khung nhỏ, trong vùng); plaque đuôi y ~950-1120. Hai nhịp mặt sau có nội dung vượt x 900 (xem #2: chip "mạng nhanh" mép phải 922).
- Chữ mặt sau mono/serif đo ~44-50px; chip B10, B11 mép phải 899-902 (sát giới hạn, chấp nhận).
- Phụ đề <= 2 dòng ở mọi khung; không chồng chip (B12 chip hai dòng đáy y ~1209, đỉnh phụ đề 1306, hở ~97px).
- Hook 0-3s: tắt tiếng vẫn hiểu; khung 0.0-0.4 là nét giấy + plaque mờ dần, đủ chữ từ ~0.4s. Khung 2.0-2.4 kết thúc hook sang B2 (wash).
- Màu: vàng chỉ dải đất + màu nhân vật; mặt sau không vàng; đỏ làm điểm nhấn (khung ô service, vòng ô hỏng, khung ô Rèn, cartouche kết).
- Nhấp nháy: hai lần lật (31.78-32.28, 68.38-68.88) và wash/trượt 0.26-0.6s; không > 3 lần/giây. Khung lật có nền tan (đậm hơn giấy) ~0.2s, không gây khó chịu.
- **Khoảng trống mặt sau (đo y đáy nội dung -> đỉnh phụ đề 1306)**: B7 219px (33.3-38.3); B8 612px (39.8-40.3), 346px (41.3-43.3); B9 366-390px (45.3-50.3, ~5s); B10 595px lúc 51.3-51.8, 215-325px sau; B11 534px (56.3-58.8), 477-579px (59.3-61), rồi lấp 42px khi ✓ hiện 61.3; B12 600px (63.8-66.3, ~2.5s). Xem #1. Không khung gần trống > 1s ở đầu nhịp (B7: plaque 32.3, ô đầu 32.7-33.3; B8 hourglass 39.3; B9 chuỗi 44.8; B11 chip 56.0, hộp 56.3; B12 người đưa tin 63.8, chuỗi 66.0).

## Lỗi
| # | Timestamp | Mô tả | Mức độ |
|---|---|---|---|
| 1 | B8 39.8-44.3, B9 45.3-50.3, B11 56.3-61.0, B12 63.8-66.3 (cả B7 33-38) | **Mặt sau lệch lên trên, nửa dưới trống**: nội dung gói trong dải y ~260-960, để trống 346-612px liền (18-32% chiều cao) giữa nội dung và phụ đề; B9 trống ~366-390px suốt 5s; B11 trống 477-579px ~5s; B12 600px ~2.5s; B7 219px. Hình nhỏ (ô ~60-90px, chuỗi 5-7 ô cỡ 40-60px) so với khung 1080x1920 - xem tắt tiếng khó nhìn chuỗi A→B→C, đồng hồ cát nhỏ. Không phạm safe zone, không mất chữ, nhưng kém ds19/ds20 ở độ lấp đầy. Đề xuất: phóng to chuỗi/ô ~1.3-1.5x hoặc dời khối xuống y ~600-700, đặt chip/đồng hồ cát lớn vào khoảng trống. | minor |
| 2 | 64.8-68.3 (B12) | Chip "mạng nhanh" có mép phải x=922 (> 900, vượt ~22px); các chip B10 (902), B11 (899-902) sát giới hạn. Vẫn trong khung hiển thị (viền giấy ~1020) nhưng có thể sát UI nút bên phải trên Reels/TikTok (vùng ~180px). Đề xuất: dời chip sang trái hoặc thu nhỏ ~25px. | minor |
| 3 | 67.5-68.4 (B12), 71.8-72.5 (B13) | **Thời gian đọc ngắn ở cuối nhịp**: dòng 2 của chip B12 "và lời gọi nào cũng có thể hỏng" hiện ~67.5, tồn tại ~0.8s rồi lật (68.38); vòng đỏ ô hỏng hiện ~68.0 chỉ ~0.4s trước lật; cartouche dòng 4 "ra đường làng." hiện ~71.8, giữ ~0.6s trước khi mờ (72.4). Câu kết vẫn nghe được trọn trong VO nên có thể chấp nhận; tắt tiếng đọc không kịp cả 4 dòng. Đề xuất: đẩy các dòng/vòng ra sớm hơn ~0.5s. | minor |
| 4 | 19.3-19.76 (B5) | "Hai ngày" chỉ thể hiện bằng hai mặt trời nhỏ (~35px, nét mảnh) hiện trong ~0.4s cuối nhịp, sát bong bóng; người xem tắt tiếng dễ bỏ sót (VO vẫn nói "chờ hai ngày"). Bong bóng cái đinh cũng nhỏ (xem #5). Đề xuất: phóng to mặt trời hoặc cho hiện sớm hơn. Không có chữ/ số nào thêm. | minor |
| 5 | B2 (4.6-5.6), B5 (19.2-20.0), B2 biển | (a) Cái đinh trong bong bóng bà Hai và trên biển "đinh" nhỏ nhìn như chữ "T" trong khung (đầu nhọn khó thấy); VO đồng thời nói "cái đinh" nên không gây hiểu sai. (b) Biển phường thứ 6 ở B2 vẽ dấu "X" (kìm) đọc như dấu xoá/đóng; hàng mái nhà phía trên tăng lên **9** mái trong khi nói "bảy phường" - có thể bị đếm thành 9. Đề xuất: giữ hàng mái đúng 7 hoặc không đếm được; vẽ kìm rõ; đầu đinh cân đối hơn. | minor |
| 6 | SRT cue 41-42 | Cue outro (1:15.62-1:18.04) và cue disclaimer (1:15.62-1:20.44) cùng bắt đầu, chồng nhau; chỉ ảnh hưởng nếu dùng SRT làm phụ đề rời. Cue 39 có xuống dòng trong cue. Giữ như các tập trước. | info |
| A | B2 | Script mô tả "biển phường mới treo khắp xóm, người khiêng đe, bễ"; dựng đơn giản hơn (hai người khiêng đòn, biển mọc dần). Không thêm khẳng định mới. | info |
| B | B6 | On-screen "Gộp công đoạn đi cùng nhau · tách việc độc lập · Than · Rèn · Nồi · Sửa xe · cái giá: các phường vẫn đặt hàng nhau" chia ra plaque + nhãn + ô; đủ chữ, đúng thứ tự. Không phải lỗi. | info |
| C | B3 (7.0-8.6) | Hàng 2 nhãn công đoạn đọc trái sang phải là Gói · Tôi · Mài, ngược thứ tự script (Mài · Tôi · Gói) vì đường chấm đi theo hình rắn từ phải sang trái; nhãn "Đập mũ" chạm nhãn "Chặt". Đúng theo đường chấm, nhưng có thể gây đọc ngược. Không sai nội dung. | info |
| D | script.vi.md header / fact-check.md | Header script còn "Số âm tiết ~319, ước lượng ~88-90s" và cột thời điểm (0-89s) khác VO thật (75.0s); fact-check ghi "Script đã kiểm: (v1)" ở đầu (có re-check v2 và changelog v2.2 bên dưới). Chỉ là tài liệu lịch sử, storyboard đã ghi rõ bỏ cột thời điểm. Gợi ý cập nhật cho gọn khi có dịp. | info |

## Cần người nghe tai trước khi đăng (QA không kiểm chắc được)
1. **"tôi thép"** nhịp 5 (~15.5s; chưa có trong pronunciation.tsv): nghe là động từ "tôi (thép)", không phải "của tôi". Nếu nghe là đại từ -> tạo lại nhịp 5 (major) hoặc đổi cách nói; nên thêm dòng `tôi thép` vào tsv.
2. **"phường rèn"** (nhịp 6 ~22.0; nhịp 14 ~73.3; ASR "gen"), **"partial failure"** (nhịp 9 ~47.5; ASR "pass or failure"), **"microservice"** (nhịp 7), "operational overhead".
3. **"Trong hệ thống"** nhịp 7 (~32.2s, ASR "Câu hệ thống"), "Cụ Bá" (ASR "báo"), "Chuỗi A gọi B" (ASR "Surell"), "độ trễ" (ASR "độ chế"), "Làng Đình Sinh" nhịp 2, "Follow" (75.7), dấu "—" ở nhịp 3, 6, 9, 10, 11 ngắt nhịp tự nhiên, tiếng mõ đúng một lần (31.96), nhạc có lấn lời.
4. Mốc con của hình/phụ đề đã căn bằng silencedetect/align.py, chưa kiểm bằng tai: B4 (bảy hàng), B5 (cổng đóng, đồng hồ cát, hai mặt trời), B6 (gộp -> Rèn, mũi tên đặt hàng), B8-B12.
5. Xem thử trong khung UI TikTok/Reels/Shorts (mép phải chip, #2).

## Gợi ý xử lý (không bắt buộc để qua gate)
Sửa #1-#5 trong một lần dựng lại nhỏ nếu người làm muốn (không cần tạo lại VO). Chỉ tạo lại VO nếu tai phát hiện lỗi ở mục 1 hoặc 2 (phường rèn/tôi thép). Sau đó chuyển publisher-prep (chưa tạo publish.md theo yêu cầu).
