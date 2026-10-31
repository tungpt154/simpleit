# QA — 2026-020-ds20-lo-ren-lam-du-thu

## Vòng 1 (2026-10-29) — Kết quả: PASSED (có điều kiện nghe tai)
**0 blocker, 0 major, 5 minor (#1, #2, #3, #5, #6), 5 mục cần người nghe, 5 info (#4, A-D).**
File kiểm: exports/2026-020-ds20-lo-ren-lam-du-thu.vi.all.mp4, captions/ds20.vi.srt (37 cue), script.vi.md v2.1, storyboard.md, fact-check.md (passed, có changelog v2.1), assets/audio/vo.vi/vo.json (15 nhịp + outro), assets/LICENSES.md, series/dinh-sinh/{publish-notes.md,pronunciation.tsv,outro.vi.txt}. Đã trích ~75 khung (ffmpeg, đọc từng ảnh) phủ B1–B15 + hai lần lật + wash + đuôi; thêm khung mịn ở B7 (33-35s), B12 (66.1-67.0), cartouche B14 (72.6-76.2), teaser (76.3-78.4). Đo khoảng trống bằng pixel ở khung 1080x1920. QA không nghe được audio; dùng Whisper medium (faster-whisper, venv TTS của dự án) trên bản mix làm proxy, không thay cho tai.
Ghi chú: `exports/_build/events.json` không có trên đĩa; QA dựng lại events từ `video/story.js` bằng `core/render/events.mjs` của Lemo (ra /tmp, không đụng repo) để đếm mõ.

## Kỹ thuật (ffprobe + ebur128)
- 1080x1920, H.264 yuv420p, AAC 48 kHz stereo, **24 fps** (ngoại lệ Lemo, docs/04), **84.333s** (VO kể hết 78.84s, đuôi 2.57s), 2024 frame; độ dài trong khung 30-90s.
- Loudness **-14.0 LUFS**, LRA 2.3, true peak **-1.7 dBFS** (đạt -14 / <= -1 dBTP, không clip).
- Mõ: dựng lại events cho đúng **một** `mo` ở **32.26s** (khớp LICENSES.md, storyboard, `Q.mo1`; trong gap lật 32.14-32.44; `mix.py` dùng `log_drum` chỉ qua `mo_times`). Không chỗ nào khác.
- Im lặng: chỉ 81.68-84.33 (đuôi sau outro), theo thiết kế.
- Nhạc lấn lời: không đo được riêng, cần tai.

## Nội dung
- **VO khớp script v2.1**: so bằng mã, 15 nhịp trong vo.json khớp cột VO của script **từng ký tự** (đã bỏ "(tiếng mõ)" và markdown); `tts_text` = `text` ở cả 16 nhịp; nhịp 16 (`kind: outro`) = `outro.vi.txt` nguyên văn "Follow kênh và ấn thích để không bỏ lỡ video mới!". Nhịp 7 đúng "Trong hệ thống" (v2.1).
- **SRT**: ghép cue theo nhịp = text trong vo.json, không lệch, kể cả chỗ bẻ cue ("— / sửa gian nào…"). Cue 36 outro nguyên văn, cue 37 disclaimer 2 dòng.
- **Chữ trên hình khớp script đã fact-check**: "MỘT MẺ HỎNG / cả lò tắt" (script: "Một mẻ hỏng — cả lò tắt"), "LÀNG ĐÌNH SINH / 6.000 người", "LÚC ĐẦU / chung là nhanh", "THÊM LỬA CHO NỒI / = nhóm to cả lò", "SỬA MỘT MẺ / dừng cả lò", "CHIA GIAN / có cửa" -> "cái giá: phải giữ vách" + slip "chung một xưởng, chung một lò" (đúng v2), MONOLITH, `monolith ≠ xấu` + ba chip (một repo / một pipeline / gọi trực tiếp) + chip "Martin Fowler — MicroservicePremium (2015)", `coupling · sửa A → vỡ B` + nhãn A/B, "đổi nhỏ → deploy cả khối", `modular monolith` + "vẫn 1 lần triển khai" + "ranh giới rõ" + `public API`, "TÁCH KHI CÓ LÝ DO" + `independent deploy / independent scale`, "KHÁC VỚI LÀNG" + "ranh giới trong code / không tự đứng vững", cartouche kết, "TẬP SAU / Bảy phường cho một cái đinh", disclaimer.
  - **Số "1" ở "vẫn 1 lần triển khai"**: có trong cột on-screen nhịp 11 của script và fact-check #8. Đạt. Số khác duy nhất: 6.000 (minh hoạ, có trong script, fact-check ghi ASSUMPTION trong khung chương III). Không số/tên sản phẩm khác (không Shopify, không "microservices" lên chữ ngoài tên bài của Fowler).
  - **Fowler**: chip + VO "Martin Fowler từng viết: phần lớn hệ thống nên là một monolith" = đúng câu đã verified ở fact-check (S4, 13 May 2015); gán rõ là quan điểm của người, có năm. Đạt.
  - **modular monolith**: hình "vẫn 1 lần triển khai" + ranh giới đỏ + cửa; B12 mới tách riêng vùng nồi. Không ngụ ý modular monolith deploy độc lập. Đạt (khớp S2/fact-check #2, #8).
  - `scale cả khối` / `deploy cả khối`: hình chỉ có "đổi nhỏ → deploy cả khối" và hình nhân đôi bằng mũi tên lên trên nồi; không chữ "scale cả khối" trên hình (script có `scale` cả khối). Không sai; xem info C.
- **Hook có được nội dung chứng minh?** Có. Dựng khác script (script: bác Thiết dội nước, cởi trần): hình là lò nguội bốc hơi, bác Thiết ngồi khoanh tay, nồi nứt, dao/cuốc/bản lề dở dang. Không nói quá: hình không bịa sự kiện nào ngoài "một mẻ nồi hỏng, lò tắt" và được giải thích ở nhịp 5, 10 (khớp lời hook script, fact-check "Hook & tiêu đề: có"). Không clickbait. Chỉ là khác mô tả hình của script, nhưng storyboard đã ghi rõ (info A).
- **Câu kết B14 chia 3 dòng**: "Làm chung một lò không có lỗi." / "Lỗi là khi một mẻ hỏng" / "làm tắt cả lò." — ghép lại đúng từng ký tự với VO nhịp 14 và script ("Làm chung một lò không có lỗi. Lỗi là khi một mẻ hỏng làm tắt cả lò."). Cartouche đỏ son + ấn góc tranh (thể hiện OPINION theo thiết kế series). Dòng 2 hiện ~74.2, dòng 3 ~75.6, đủ 3 dòng trong khung 75.6-76.2. Đạt.
- **Teaser**: plaque "TẬP SAU / Bảy phường cho một cái đinh" đúng script và outline #21; biển phường mọc dần (dao, cuốc, nồi, bản lề, đinh, búa, kìm = **7**), hai người khiêng đe. Không số liệu kỹ thuật. Có hai chỗ có thể gây hiểu nhầm nhẹ (lỗi #5).
- **Biểu tượng bản lề**: hai lá + trục, đọc ra "bản lề" trong B2, B6, B7+; nhất quán. Đạt. Biểu tượng "bản lề" trong khối monolith không gây hiểu nhầm.
- **Nhãn opinion/experience**: câu kết là OPINION theo thiết kế series; quan điểm Fowler có tên người; không có EXPERIENCE; chuyện làng hư cấu.
- **Mặt trước không xuyên mặt sau**: khung 32.35 và 32.5 chỉ có hình mờ (xưởng, người), không chữ cartouche/plaque/phụ đề xuyên qua. Đạt.
- **Đuôi**: 79.0-84.33 giấy trắng + ấn + plaque 2 dòng "Làng Đình Sinh là làng hư cấu. / Giọng đọc được tạo bằng TTS." **hiện cùng lúc** phụ đề outro nguyên văn (khung 79.0: có cả plaque lẫn phụ đề Follow…; từ 80.0 chỉ còn plaque), không chồng nhau (plaque y ~950-1120, phụ đề ~1305-1460). SRT: cue 36 (outro) + cue 37 (disclaimer) cùng bắt đầu 19.44 phút:giây (1:19.44). Đạt.
- **Mô tả (publish)**: **chưa có publish.md** (theo yêu cầu không tạo). Chỉ có nháp trong storyboard (có chân mô tả "làng hư cấu" + TTS theo publish-notes, bật khai báo AI). QA kiểm lại khi publisher-prep tạo file.
- **PII / nhạy cảm**: không có ở bất kỳ khung nào (không terminal, tab trình duyệt, tên công ty/khách).
- **License**: LICENSES.md đủ (VCSL + VSCO CC0, mõ 32.26 một lần ghi nhận "xấp xỉ", SFX tổng hợp, font OFL gồm Noto Sans Mono, TTS Apache-2.0 + xác nhận người dùng). Khớp events (một mõ, 32.26).

## Đối chiếu nhận dạng giọng (Whisper medium, bản mix; không thay cho tai)
| Thuật ngữ / điểm | Kết quả ASR | Nhận định |
|---|---|---|
| monolith (nhịp 7, 8) | "monolith" đúng | ok |
| modular monolith (nhịp 11, ~57.2) | "modulo monolith" | nhiễu ASR vừa; pronunciation.tsv ghi ok. **Cần tai.** |
| coupling (nhịp 9, ~47) | "cặp linh" | ASR không nhận ra; pronunciation.tsv ghi ok. **Cần tai** (thuật ngữ then chốt nhịp 9). |
| **scale** (nhịp 12, ~65) | "scale" đúng | `scale` đứng riêng **chưa có** trong pronunciation.tsv (chỉ có `scale out`). ASR nghe đúng nên không phải lỗi; ghi nhận, cần tai và nên thêm dòng `scale` vào tsv. |
| deploy, build (nhịp 10) | đúng | ok |
| "Trong hệ thống" nhịp 7 (~32.5) | "Không hệ thống" | có thể là nhiễu ASR ở ngay sau tiếng mõ/lật; **cần tai** (câu dẫn cố định bible §5). |
| "Đổi một phần nhỏ" nhịp 10 (~51) | "Lùi một phần nhỏ" | nhiễu ASR hoặc đọc "đổi" nhập nhằng; **cần tai** (nghe nhầm "lùi" sẽ sai nghĩa). |
| "Làng Đình Sinh" nhịp 2 | "thằng Đình Sinh" | ASR nhiễu kiểu các tập trước ("Làng"/"thằng"); cần tai nghe "Làng". |
| "Làm chung một lò" nhịp 14 (~72.5) | "Tám chung một lò" | nhiễu ASR; cần tai. |
| "Follow" outro | đúng "Follow kênh và ấn thích để không bỏ lỡ video mới" | ok |
| Nhiễu khác ("mè nồi", "giao quốc", "cort", "Akbar thiết", "mới tách giả", "liên quản") | nhiễu ASR giống các tập trước | không tính lỗi |

## Safe zone / hook / nhấp nháy
- Bảng chuẩn docs/04: trên ~250px, phải ~180px, trái ~60px, dưới ~450px (y > 1470). Plaque tiêu đề y ~259-440 (>= 250); phụ đề y 1306-1462 (<= 1470); cartouche kết y ~1080-1310; plaque đuôi y ~950-1120; chip mặt sau và tiêu đề `modular monolith` có mép phải <= ~900. Chữ mặt sau mono/serif đo ~44-50px. Không chữ tràn/đè ở khung nào đã xem.
- Phụ đề <= 2 dòng ở mọi khung.
- Chip chồng phụ đề: **không chồng**. Đo ở 43.5-44.5 (B8 chip Fowler), 65-66.5 (B12 chip `independent…`): đáy chip y 1270, đỉnh phụ đề y 1306, khoảng hở **36px** (hẹp nhưng không đè). B11 chip `vẫn 1 lần` + `ranh giới rõ` + `public API` cách nhau ~17px nhưng không đè.
- Hook 0-3s: tắt tiếng vẫn hiểu (plaque "MỘT MẺ HỎNG / cả lò tắt" hiện từ ~0.4s, bác Thiết ngồi khoanh tay cạnh lò nguội, nồi nứt, hơi nước). Khung 0.05s là nét đen trên giấy, chưa có chữ (theo thiết kế).
- Teaser (76.3-78.4): rõ plaque + bảy biển + đe.
- Màu: vàng chỉ dải đất hẹp + màu nhân vật; mặt sau không vàng, đỏ là điểm nhấn mỗi thời điểm (khung monolith, A/B, ranh giới, vòng đỏ ở lỗ vách).
- Nhấp nháy: chỉ hai lần lật (32.08-32.58, 72.26-72.76) và các wash/trượt 0.26-0.6s; không > 3 lần/giây.

## Lỗi
| # | Timestamp | Mô tả | Mức độ |
|---|---|---|---|
| 1 | 33.0-35.0 (B7) | Mặt sau mở ra với tiêu đề MONOLITH và khung chữ nhật **trống** (khung chuyển đỏ ~34.6); hai biểu tượng đầu mới hiện ~35.2, đủ bốn ~36.5. ~2s người xem tắt tiếng chỉ thấy khung rỗng trong khi VO đang nói "cái lò ấy gọi là monolith — mọi chức năng chung một khối". Bài học ds16 ("không khung trống > 1s ở mặt sau") áp dụng chưa trọn. Đề xuất: cho 4 biểu tượng vào ngay sau lật (~33.0-33.6) và để khung đỏ đúng lúc nói "monolith". | minor |
| 2 | B7 36.5, B9 45.7-50.8, B10 51.1-56.9, B13 67-72 | **Mặt sau thưa**: nội dung gói trong dải y ~520-820 (khối) + chip, rồi **khoảng trống 482px liền (y 824-1306, 25% chiều cao)** ở B9, B10; ~383px ở B7 (y 923-1306), B13 (y 924-1306); B8, B11 đỡ hơn nhờ chip (trống <= 164px). Không phạm lỗi kỹ thuật, không chữ nằm ngoài safe zone, nhưng 1/3 khung giữa-dưới trắng, khối nhỏ (~790px rộng). Đề xuất: phóng to khối ~1.2x hoặc dời xuống y ~650, hoặc đưa chip xuống giữa khoảng trống. | minor |
| 3 | 66.6-67.0 (B12) | Hình then chốt "tách ra": hộp riêng của gian nồi (có ống khói) chỉ hiện ~66.7-66.9 (~0.2s), **rơi đè lên chip `independent deploy / independent scale`** (che chữ "independent" ở 66.85) rồi bị lật/wash sang B13 ngay. Trước đó (63.8-66.6) chỉ có ô nét đứt trống; VO "mới tách ra" nói xong ~66.6. Người xem tắt tiếng/nhanh gần như không thấy kết quả. Đề xuất: cho hộp nồi rơi sớm hơn ~1s (khoảng "tách" ~65.5) và đặt dưới chip, hoặc dời chip lên. | minor |
| 4 | 36.9-40, 45-48 (B8, B9) | Khoảng trống 323-482px ở giữa-dưới giữa khối và phụ đề (thuộc #2); chip B8 hiện dần (một repo -> pipeline -> trực tiếp), chấp nhận. | info -> gộp vào #2 |
| 5 | 77.2-78.4 (teaser) | (a) Hàng mái nhà phía trên tăng từ 7 lên **9** mái trong khi biển phường là **7**: có thể bị đọc thành 9 phường; plaque nói "Bảy". (b) Biển thứ 7 (kìm) vẽ thành chữ "X" (hai nét chéo), đọc như dấu đóng/xoá hơn là cái kìm. Không sai kiến thức (ASSUMPTION, storyboard đã nói đây là minh hoạ), nhưng gây nhiễu. Đề xuất: giữ hàng mái đúng 7 hoặc không đếm được; vẽ kìm rõ hơn. | minor |
| 6 | SRT cue 36-37 | Cue outro (1:19.44-1:21.86) và cue disclaimer (1:19.44-1:24.27) cùng bắt đầu, chồng nhau; chỉ ảnh hưởng nếu dùng SRT làm phụ đề rời. Cue 34 (câu kết) có xuống dòng trong cue. Đề xuất: giữ như ds13/ds16, ghi chú. | minor |
| A | B1 | Script mô tả "bác Thiết dội nước, cởi trần" (nhịp 1, 2); dựng dùng cảnh ngồi khoanh tay cạnh lò nguội (storyboard B1 nêu rõ). Không thêm khẳng định mới. Không phải lỗi. | info |
| B | B6 | Script on-screen "Chia gian · có cửa · chung một xưởng, chung một lò · cái giá: phải giữ vách" được chia ra tiêu đề + slip + tiêu đề phụ; đủ chữ, đúng thứ tự. Không phải lỗi. | info |
| C | B10 | Chữ `scale cả khối` (script) không có trên hình; chỉ còn hình nhân khối bằng mũi tên và `deploy cả khối`. Giảm một lượng chữ so với script, không sai nghĩa; VO đã nói "phải nhân cả khối lên". | info |
| D | `scale` | `scale` đứng riêng chưa có trong pronunciation.tsv. ASR nghe đúng. Nên bổ sung dòng (status ear?/ok) và nghe tai. | info |

## Cần người nghe tai trước khi đăng (QA không kiểm chắc được)
1. **"coupling"** nhịp 9 (~47.0s): ASR "cặp linh". Cần nghe ra "cấp-linh"/"cúp-linh" nhận ra được; nếu lạc thì tạo lại nhịp 9 (major).
2. **"modular monolith"** nhịp 11 (~57.2s), **"scale"** nhịp 12 (~65s), "deploy"/"build" nhịp 10.
3. **"Trong hệ thống"** nhịp 7 (~32.5s, ASR "Không hệ thống"), **"Đổi một phần nhỏ"** nhịp 10 (~51s, ASR "Lùi…"), "Làng Đình Sinh" nhịp 2, "Làm chung một lò" nhịp 14, "Follow" (79.4), dấu "—" ở nhịp 6, 7, 9 ngắt nhịp tự nhiên, tiếng mõ đúng một lần (32.26), nhạc có lấn lời.
4. Mốc con của hình/phụ đề đã căn bằng silencedetect/align.py, chưa kiểm bằng tai: B6 (năm đoạn), B8 (ba chip + Fowler), B9 (A/B), B10 (deploy/nhân khối), B11 (ba chip), B12 (tách).
5. Xem thử trong khung UI TikTok/Reels/Shorts.

## Gợi ý xử lý (không bắt buộc để qua gate)
Sửa #1, #2, #3 trong một lần dựng lại nhỏ nếu người làm muốn; #5 sửa kèm. Không cần tạo lại VO trừ khi tai phát hiện lỗi ở mục 1 hoặc 3.
