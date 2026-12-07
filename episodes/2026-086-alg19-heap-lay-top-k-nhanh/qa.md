# QA — 2026-086-alg19-heap-lay-top-k-nhanh

**VERDICT LẦN 2: PASSED (0 blocker, 0 major, minor còn lại ghi dưới).** M1 đã sửa. Ngày 2026-12-06. Lần 1 (FAILED) giữ nguyên bên dưới để đối chiếu.

## Lần 2 (delta, đo ink trên frame mp4, mỗi 0,25 s ở 25,5–34 s + khung 0,08 s quanh chuyển ô)
- **M1 ĐÃ SỬA.** Ô vàng "heap[0]" (x 628–759, rộng 132): hở nhãn–mép vàng trái/phải 15 px, dưới 13 px, số trên 11–12 px, số–nhãn 11 px (đo ink ngưỡng chặt; thấp hơn số agent báo 1–3 px, sai số khử răng cưa). Tâm nhãn lệch 0,0 px so với ô; chiều cao nhãn 30 px. Đạt ý đồ (≥12 phía nhãn trái/phải/dưới); số-trên và số-nhãn 11–12 px là sát ngưỡng, chấp nhận. Mọi khung có ô vàng đều cùng số đo (không hồi quy).
- **m1 còn một phần (minor):** khối 4 dòng dưới nhóm (33,3 s): giữa các dòng 17–18 px (đạt); nhưng từ đáy ô nhóm (≈1007) đến dòng đầu (1017) chỉ ≈10 px (dưới 12; agent báo 17–18 là khoảng giữa các dòng). Chữ cuối (đáy 1198) cách viền teal TV 1214 là 15 px (tốt hơn ước 8 px). Đề xuất: dời khối dòng xuống thêm ≥2 px nếu còn chỗ; không chặn.
- **m2 ĐÃ SỬA:** 30,05–30,35 s dấu `>` đi cùng chip 95 và mờ cùng chip; 30,45+ không còn dấu đứng một mình. Dấu `<` đỏ (77, 30) cùng chip.
- **m3 CHẤP NHẬN:** thẻ code 14 dòng quét vào 33,6, đủ từ ≈34,0 s; `[95, 91, 88]` đầy đủ từ ≈35,9 tới chuyển cảnh ≈36,4 (~0,5 s, kèm ✓); không chồng thẻ khác; kết quả lặp ở lời đọc và phụ đề. Khuyến nghị (không chặn): giữ dòng kết quả lâu hơn nếu còn dư nhịp.
- **m4 ĐÃ SỬA:** nhãn "dòng 10 của code đầy đủ" (khoảng 58–60 s theo timeline hiện tại), dòng 10 `return sorted(...)` sáng; khớp bản 14 dòng.
- **m5, m6: ngoại lệ chấp nhận được.** m5: vạch trắng TV tắt xuyên outro ở 76,1 s (~0,1 s) sau khi lời outro đã đọc xong; nhãn TTS không bị ảnh hưởng. m6: chữ code 27 px / nhãn 30 px (chủ kênh quyết, ghi trong storyboard).
- **Minor mới (hồi quy nhỏ, không chặn):** trong hiệu ứng thay số của ô heap, 1 khung (≈28,58 s) in chồng "52" lên "17"; ở ≈30,35 s "88" chồng "64" khi nhóm xếp lại (91/88/64 trượt qua nhau); mỗi lần 1–2 khung (<0,1 s), là chuyển động cố ý, chữ chồng trong một khung không đọc được nhưng ngay khung sau rõ. Đề xuất: crossfade hoặc ẩn số cũ trước khi hiện số mới nếu cần sạch tuyệt đối.
- **Kỹ thuật (đo lại):** 1080×1920, h264, AAC 48 kHz stereo, 24 fps, 76,54 s. Loudnorm đo: −14,1 LUFS, true peak −2,2 dBTP (đạt ≤ −1,5; đo true peak thật bằng ebur128 peak=true), LRA 1,8–2,0 LU. 3 s đầu: không vọt 0 dBFS (đỉnh ≤ −2,5 dB theo số agent; kiểm lại astats 3 s không cho giá trị bất thường).
- **Quét toàn phim:** 38 khung mỗi 2 s: tâm thẻ phụ đề 539,5 (một khung 540,0) ở mọi cụm; tiêu đề, TV, outro tâm 540 (quan sát thấy cùng trục, outro 75,0–76,3 s đúng); chữ trong x 180–900; không thẻ rỗng; chữ ở poster/outro đúng. Nghĩa hình heap[0] đúng từng bước (52, 52, 17, 52, 64, 88, 88, 88; nhóm 95/91/88; 77 và 30 bỏ). Chuyển cảnh tối ~0,25 s không có khung nửa chữ lọt. 8 mục "sát" check_layout: nhân vật đứng trên ô hở 0 (cố ý) như cũ; không thêm mục mới.
- **Poster 4,2 s:** đủ tiêu đề, nhãn giả định, "LẤY TOP 3!", 1.000.000 điểm → 10 điểm, 8 ô, k = 3, phụ đề; đạt.
- **Cần người nghe:** toàn bộ âm thanh (phát âm `heap[0]`, `n log k`, `heapq`, `sorted()`, nhạc không lấn lời, nhịp ngắt; `pronunciation.tsv` vẫn `ear?`); xem thử 24 fps trên nền tảng; `publish.md` chưa có (dòng ghi chú TTS thuộc publisher-prep).

---
## Lần 1 (FAILED, lưu đối chiếu)

**VERDICT: FAILED (0 blocker, 1 major, 6 minor).** Sửa M1 rồi QA lại các khung nhịp 4 (t 25–35 s); phần còn lại đạt. Ngày 2026-12-06. Phạm vi: `exports/alg19-heap-lay-top-k-nhanh.vi.mp4`, `subtitles_vi.srt`, `poster.jpg`. Không sửa video. Âm thanh chỉ kiểm bằng số đo.

## Lỗi
**Major**
- M1 (t ≈ 25,5–34,0 s, nhịp 4, mọi khung có ô vàng "heap[0]"): nhãn chữ `heap[0]` nằm trong ô vàng chỉ hở ≈4–6 px với viền trái/phải/dưới của ô (nhãn gần bằng bề ngang ô) -> "nhãn dính hộp", dưới ngưỡng 12 px. Đọc được nhưng cảm giác chật. Đề xuất: ô cao/rộng hơn hoặc giảm cỡ nhãn / đặt nhãn dưới ô.

**Minor**
- m1 (t ≈ 33,0–34,0 s): khối 4 dòng chữ dưới nhóm ("nhóm (xếp giảm dần…" / "không phải mảng heap thật" / "bỏ ngay (so với heap[0] = 88)" / "elif x > heap[0]:") dày, hở giữa các dòng ≈8–12 px, chữ không chạm. Tương tự các mục "sát" của check_layout (khoảng dòng trong một khối): không có chữ đè chữ.
- m2 (t ≈ 30,5 s): có khung dấu `>` xanh đứng một mình (ô điểm mới 95 đã vào nhóm, chưa hiện điểm tiếp) -> nghĩa mơ hồ ~0,3 s. t ≈ 33 s dấu `<` đỏ (77 < 88): hình đủ ngữ cảnh (chữ "bỏ ngay"), không bị hiểu thành "sai".
- m3 (t ≈ 34,0–36,2 s): thẻ code 14 dòng hiện ~2,4 s; dòng kết quả `[95, 91, 88]` chỉ đầy đủ từ ≈35,7 s đến chuyển cảnh ≈36,25 s (~0,5 s, kèm dấu ✓); lời đọc "Kết quả: 95, 91, 88" ở 34,0–36,4 s. Người xem tắt tiếng khó đọc 14 dòng ở cỡ 27 px (đã tự ghi trong BUILD-NOTES). Dòng kết quả cũng lặp ở phụ đề nên chấp nhận; khuyến nghị kéo thẻ code dài hơn nếu còn dư nhịp.
- m4 (t ≈ 60–62 s): thẻ code nhịp 6 chỉ cho dòng 3–10 (không có `import`/`scores`) nhưng gắn "dòng 10 của code": số dòng trong thẻ không khớp với bản đầy đủ, người xem đếm lại sẽ ra dòng 8.
- m5 (t ≈ 76,1 s, ~1–2 khung): hiệu ứng TV tắt kẻ một vạch trắng ngang xuyên dòng chữ outro, chữ bị co dọc; chỉ ~0,1 s, outro đã đọc xong (75,4 s), không ảnh hưởng đọc. Nhãn "Giọng đọc tạo bằng TTS (AI)" nằm ngoài TV, không bị co.
- m6 (cỡ chữ, ghi nhận cho chủ kênh): chữ code 27 px, nhãn nhỏ nhất 30 px (dưới 34 px của docs/04); đọc được ở mức phóng đại 1080 px. Hàng 8 ô hook tâm 538,5–539,0 (ô vẽ tay lệch ~1 px; nằm trong dung sai ≤1 px nếu đo ink của biên ô).

## Kết quả theo mục
**Kỹ thuật** (đo thật): 1080×1920, h264 yuv420p, AAC 48 kHz stereo, 24 fps (docs/04 cho phép với tập Lemo; chưa thử trên nền tảng), 76,54 s (≤100 s). Loudness −14,0 LUFS, LRA 2,0 LU, true peak −2,3 dBTP (đạt ≤ −1,5), sample peak −2,33 dB: không clip. Cửa sổ 3 s đầu: đỉnh ≤ −3,5 dB, không có vọt 0 dBFS. Lặng đo lại (−30 dB): 35,99–36,46 · 47,19–47,57 · 67,61–68,24 (khớp 3 khoảng đã khai) + nghỉ tự nhiên 14,95–15,25 và đuôi 75,4–76,3. Chưa nghe: nhạc có lấn lời không (agent đo lời hơn nhạc 11 dB), phát âm `heap[0]`, `n log k`, `heapq`, `sorted()`, nhịp ngắt: **cần người nghe** (`pronunciation.tsv` vẫn `ear?`).

**Nội dung**: tiêu đề, nhãn giả định, 8 điểm, `k = 3`, code, dải heap[0] `52 52 17 52 64 88 88 88`, nhóm `[95, 91, 88]`, `[17, 91, 52]`, 131 / 100000, `n = 100000, k = 10`, "seed 7, Python 3.9.6" khớp script + `research/code/output.txt`. Từ lệnh có đủ: "KHÔNG LUÔN THẮNG!" (≈63–68 s), nhãn "(suy ra, trường hợp xấu)" hiện ≈40 s (trước chuyển cảnh ≈47 s), "một lần chạy thử… không phải benchmark" hiện trước "chỉ 131", "thanh nhỏ vẽ to hơn thật" ≈49 s, "không phải mảng heap thật" suốt nhịp 4, "n nhỏ: Theo mình" hiện ≈65 s đúng lúc lời "Theo mình", "k gần n: theo docs" kịp trước đổi phòng, "(theo docs)" ở thẻ tie-break. Nhãn opinion/giả định còn nguyên. Không PII/tên thật; không thấy tên công ty. Mô tả/publish (dòng ghi chú TTS) thuộc bước publisher-prep: chưa có `publish.md`, chưa kiểm; cảnh cuối có "Giọng đọc tạo bằng TTS (AI)". Tập tech-shorts, không áp dòng "làng hư cấu".

**Quy tắc người dùng**: frame đầu và poster (t = 4,2 s, 1080×1920) đủ tiêu đề + chủ đề + 1.000.000 điểm→10 điểm + 8 điểm + k=3 + nhãn giả định; không chip mã tập; số bằng chữ số trong phụ đề ("1 triệu", "100000", "131"); outro cố định "Follow kênh và ấn thích…" + nhãn TTS.

**Bố cục** (đo pixel trên frame mp4, mỗi 1 s + xem chuyển cảnh): tiêu đề tâm 539,0; phụ đề tâm 539,5 ở cả 74 cụm đo; khung TV ngoài 176–903 (tâm 539,5); từ lệnh 539,5; hai thẻ nhịp 7 (x 223–856) 539,5; thẻ outro 243–836 tâm 539,5; nhãn TTS 327–752 tâm 539,5. Chữ nằm trong x 180–900; chữ đang gõ (tiền tố "hea", "ngẫu nhiên: 131 lầ", "tăng d") là nửa chữ chuyển động, nằm đúng neo trái trong thẻ, không đè. Hàng 8 ô chỉ rung dọc, không đè. Nhóm 3 ô ba pha, không hai ô chồng nhau trong các khung đã xem. Chuyển cảnh tối ~0,25 s (ví dụ 36,3–36,6 s): không khung nửa chữ lọt ra ngoài; không nhấp nháy mạnh. 8 mục "sát": nhân vật đứng trên ô hở 0 (có chủ ý) không che chữ; các mục chữ-sát-chữ xem m1, M1.

**Phụ đề**: 31 cụm, tối đa 2 dòng × ≤ 30 ký tự, ngắn nhất 1,44 s (cụm 28), nối liền không thẻ rỗng; nội dung khớp script (đã đối chiếu từng cụm); cụm cuối là outro. Hình cho thấy phụ đề thẻ không rỗng/không nửa chữ.

**Hình có nghĩa**: heap[0] từng bước khớp lời đọc (88 thay 52→ đúng dải; 64 thay; 95 thay; 30/77 bỏ). Hai cột "ngẫu nhiên"/"tăng dần" kèm nhãn không phải benchmark. Tie-break 88/88 đếm 0/1 chỉ là minh hoạ. Nhóm xếp giảm dần có chú thích. Style microgame: đổi chất liệu mỗi nhịp (terminal, sáp, bản vẽ, pixel, Swiss/riso, giấy cắt), giữ nhất quán nhờ chú gác cửa, màu vàng = heap[0], từ lệnh; không thấy lộn xộn gây khó theo dõi.

**License**: `assets/LICENSES.md` đủ Be Vietnam Pro, JetBrains Mono (OFL), sample CC0, foley tự tạo, VieNeu-TTS, hình tự vẽ.

## Cần người
Nghe toàn phim (phát âm thuật ngữ, nhạc/lời, stab đầu phim); xem thử trên nền tảng thật (24 fps); quyết cỡ chữ code 27 px / nhãn 30 px.
