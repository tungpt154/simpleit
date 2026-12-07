**VERDICT LẦN 2 (delta, 2026-12-06): FAILED** (0 blocker, 1 major còn lại: thẻ nhịp 7 vẫn quá nhanh để đọc; M2, M3 và 9 minor đã xử lý/chấp nhận). Mục lần 2 ở cuối file. Verdict lần 1 bên dưới là lịch sử.

**VERDICT: FAILED** (0 blocker, 3 major, 9 minor). Ngày 2026-12-06. QA độc lập, không sửa video. Số đo từ chính mp4 (`exports/alg18-bloom-filter-tra-loi-nhanh-co-the-sai.vi.mp4`), không dùng check nội bộ của agent dựng.

# QA — 2026-085 ALG-18 Bloom Filter

## Major (cần sửa rồi QA lại delta)
- **M1. Thẻ Cassandra (nhịp 7) không đọc kịp và sát viền.** Chữ đầy đủ chỉ hiện 57,9–60,5 s (2,6 s cho ~230 ký tự / ~45 từ); thẻ Bigtable đầy đủ 56,3–60,5 s (4,3 s, ~165 ký tự). Dòng cuối thẻ Cassandra ("quy luật chung.") cách viền dưới **4 px** (chữ y=1092, viền y=1097; đo ở khung 59,5 s). Đề xuất: kéo dài khung/hạ cỡ hoặc cho thẻ vào sớm hơn và giữ đến hết nhịp, nới chiều cao thẻ ≥ 12 px, hoặc cắt thẻ Cassandra (thẻ này không đọc thành lời, fact-check cho phép xoá, VO không bị ảnh hưởng).
- **M2. Thẻ nguồn nhịp 2 gần như không thấy.** "Broder & Mitzenmacher, khảo sát (Internet Mathematics, 2005)" chỉ hiện 13,2–13,5 s (~0,3 s) rồi chuyển cảnh. Hai thẻ phán quyết còn **rỗng chữ**: thẻ nhạt rỗng 10,1–11,7 s, thẻ vàng rỗng đến ~13,0 s (VO đã đọc "có thể có" từ 12,78 s). Đề xuất: hiện chữ thẻ ngay khi thẻ vào, thẻ nguồn vào sớm ≥ 1,5 s trước chuyển cảnh.
- **M3. Hình nhịp 8 gây hiểu sai số "2".** Nhãn `2 phần tử thật bị báo "chắc chắn không có"` + đĩa `2` hiện từ ~65 s cạnh sơ đồ chỉ có hai chip `an` (chính là phần tử bị xoá) và `binh`, cả hai chuyển nhạt: người xem đọc "2 = an + binh", trong khi số 2 là kết quả đo riêng (xoá `user0`, 1000 phần tử, k=6, `output.txt`), còn trên sơ đồ nhỏ chỉ 1 phần tử khác (`binh`) hỏng. Chú thích "(đo: sau khi xoá bit của user0…)" mãi ~67 s mới hiện. Đề xuất: hiện chú thích đo cùng lúc với số 2, hoặc đổi nhãn sơ đồ ("ví dụ nhỏ: xoá an làm binh hỏng") tách khỏi số 2 đo, hoặc thêm chip thứ hai bị ảnh hưởng.

## Minor
- m1. Chuỗi `0111001011100010` (nhịp 3) chỉ nằm trên hình ~0,5 s (20,5–21,0 s) và hiện **trước** khi mảng đặt xong bit (20,5 s ô 1 còn là 0). Nội dung đúng từng ký tự (đếm pixel: 0111001011100010 = output.txt). Đề xuất giữ ≥ 1,5 s.
- m2. Bảng nhịp 6 căn trái trong khung đối xứng: đường kẻ x 180–900 (tâm đúng), nhưng bbox mực của bảng 199–869 (tâm 534, lệch −5,5 px), từng hàng chữ lệch −25…−250 px, cột đĩa ở x≈800. Theo luật 10 nên ghi "lệch có chủ ý" trong storyboard hoặc căn lại.
- m3. Đĩa 16 bit chỉ ~6 px (đúng tỉ lệ diện tích: r 70 → 27 → 16 → ~2,5 px khớp 15,08 : 2,27 : 0,80 : 0,045), gần như không thấy; "vòng công thức" chỉ là viền cùng cỡ quanh đĩa, khó nhận ra là hình thứ hai. Nhãn "(xấp xỉ)" trong storyboard không thấy trên hình (khung 54 s chỉ có `Công thức: f = …` và `một cấu hình đo…`), VO có nói "xấp xỉ".
- m4. Hàng 4 bit ghi 15.08% / 14.69% (khớp output.txt, khớp phép tính của fact-check) thay vì 15.1% / 14.7% trong script: chênh có khai báo; cần dòng delta fact-check xác nhận. VO "khoảng 15%" và phụ đề 0.05% khớp.
- m5. Khoảng trống: 41,3–43,2 s (~2 s) chỉ có phụ đề, hình trống; 69,0–69,6 s trống. Chấp nhận được nhưng làm nhịp loãng.
- m6. Chuyển cảnh và chữ vào bằng quét từ trái: các khung 10,1–10,4, 12,2–12,5, 13,9–14,3, 15,7–15,8, 16,7–16,9, 21,2–21,4, 45,0–45,2, 55,1–55,6, 69,6–69,8, 72,1–72,3, 75,5–75,6 s có bbox lệch tâm (đến −330 px) vì mới hiện một nửa cụm, đã kiểm: ở trạng thái đứng yên mọi khung 0,1 s đều tâm 539,5 (±0), chỉ ngoại lệ `(không xoá bit)` 40,1–40,9 s lệch +2 px (dấu ngoặc). Ghi nhận, không phải lỗi tĩnh.
- m7. Nhịp 8: chip `binh` (trái) – `an` (phải) ngược thứ tự an → binh đã dựng ở nhịp 3 và đọc từ trái sang phải; chip `an` nhịp 3 (13,7–19,x) neo trái bằng đường kẻ (nhịp 3 hiện một chip, cụm đúng tâm nhờ đường kẻ 180–900, chip nằm lệch trái). Dấu X ở ô 2 đè lên chữ `0` (ý đồ "tắt bit" nhưng chữ mờ).
- m8. Nhãn nhỏ "Dữ liệu minh hoạ là giả định" và "Giọng đọc tạo bằng TTS (AI)": cao mực 32 px (≈ 30 px chữ), sát ngưỡng 30 px; thẻ phụ đề ngắn nhất 1,42 s ("khi ta chỉ thêm phần tử.") và 1,52–1,58 s cho 3 cụm: ghi nhận (<1,5 s).
- m9. Khung thẻ `có thể có` ở khung 26,2 s đang trượt vào: chữ phụ `tiny: an -> maybe` bị cắt nửa dòng (frame chuyển tiếp); thẻ Cassandra gõ cụt chữ giữa glyph 57,0–57,8 s. Chỉ là animation.

## Kết quả theo checklist
**Nội dung**
- Chữ/số/code khớp script (xem m4): tiêu đề, hộp hỏi, nhãn giả định, chú giải, code `add` / `might_contain` (xuống dòng trong ngoặc, không đổi chữ), `tiny: dung  -> definitely not` / `tiny: an    -> maybe`, công thức `f = (1 - e^(-kn/m))^k`, thẻ Bigtable/Cassandra đúng từng chữ như bảng storyboard, outro đúng. Mảng bit `0111001011100010` đếm bằng pixel đúng; vị trí chấm băm đúng (an: ô 9, 2, 8; dung: toàn ô 0; chuỗi lạ: ô 6, 1, 3 đều 1; sau xoá an: 0101001000100010 khớp).
- Phụ đề (33 cụm) khớp lời đọc, ≤ 2 dòng, ≤ 30 ký tự, số bằng chữ số, khối giấy tâm 539,5 mọi khung.
- Nhãn FACT/ASSUMPTION giữ: "ví dụ giả định" trong VO (nhịp 1) và trên hình, "miễn là không xoá bit", "vốn chỉ là xấp xỉ", "một cấu hình đo", "vẫn phải kiểm tra ở nguồn thật". Không có OPINION/EXPERIENCE.
- Không PII / nhạy cảm: đạt (tên `an`, `binh`, `chi`, `user0` là giả định).
- Mô tả có dòng TTS: chưa có `publish.md` (thuộc bước publish-ready, chưa kiểm).

**Kỹ thuật** (ffprobe/ffmpeg): 1080×1920, H.264 yuv420p, 30 fps, AAC 48 kHz stereo; dài 78,83 s (≤ 100 s, khớp dự kiến 78,83); tích hợp −14,1 LUFS, LRA 2,2 LU, true peak −2,2 dBTP (≤ −1,5, đạt), sample peak −2,23 / −2,20 dB, không clip. Ba khoảng lặng đo thật: 32,96–33,50 → RMS −47 dBFS (đỉnh −31); 51,26–51,71 → −52 (−32,5); 71,70–72,10 → −54 (−36); trước đó RMS −12…−14 dBFS. Đạt (xuống ~35–40 dB, không phải số 0 tuyệt đối). 30 fps khác ngoại lệ 24 fps: theo STYLE.md bauhaus-shapes, docs/04 ghi 24 fps của Lemo "chưa xác nhận" nên chấp nhận, nên ghi vào publish.

**Khả năng xem**
- Hook: khung 0 đủ tiêu đề + hộp hỏi + mảng 16 ô + chú giải + nhãn giả định + phụ đề, không chip mã tập; số bằng chữ số. Đạt.
- Poster (6,0 s, 1080×1920): có tiêu đề, hộp hỏi, mảng, chấm băm, chú giải, nhãn giả định; có phụ đề giữa câu ("nhưng đôi khi trả lời sai…"): chấp nhận.
- Tâm x=540 (ink bbox, 790 khung mỗi 0,1 s + 79 khung 1 s): trạng thái đứng yên tất cả tâm 539,5 (tức 540 theo toạ độ biên), trừ m2/m6. Vùng an toàn x 180–900: không vượt (thẻ/hình 180–900, bảng 199–869); chữ ≥ 30 px trừ ghi nhận m8; phụ đề đáy ≤ 1435 (≤ 1440).
- Chồng hình: không thấy chữ đè chữ. Khoảng hở < 12 px đo thật: các dòng cùng khối chữ (Bigtable/Cassandra 9–13 px giữa dòng, không chạm; ghi chú "đo" nhịp 8 ~7–12 px; nhịp 9 thẻ vàng 28–35 px): đọc được. Duy nhất đáng kể: chữ–viền thẻ Cassandra 4 px (M1). Ô bật "nảy" chạm ô kề ~1 px (ý đồ).
- Nhấp nháy: chỉ lưỡi quét ngang 0,45 s ở 9 điểm chuyển cảnh, không chớp mạnh.
- Ngữ nghĩa màu: xanh đậm = bit 1; xanh nhạt = bit 0/chắc chắn không có; xanh lục = chấm dò; vàng = có thể có/đo. Diện tích đĩa tỉ lệ đúng mọi hàng; `= false positive` tô vàng là "có thể có (sai)" nhất quán. Ngoại lệ M3.

**License**: `assets/LICENSES.md` đủ Be Vietnam Pro, JetBrains Mono (OFL), sample CC0 (FreePats, VCSL, VS Chamber), foley tự tạo, VieNeu (theo voice.md). Còn một dòng mẫu trống đầu bảng (nit). Style bauhaus-shapes chưa dùng ở 084 (iso-infographic) và 086 (microgame).

## Cần người nghe (không kiểm bằng số đo)
Phát âm Bloom filter, bit, k, m, an/binh/chi/dung, false positive, Bigtable, SSTable, counting Bloom filter, 2.3% / 0.05% / 15%; nhịp ngắt ở ba khoảng lặng (32,96; 51,26; 71,70 s); nhạc không lấn lời; tiếng foley/glockenspiel không chói; giọng ở "k bằng 3".

## Việc cần làm
Sửa M1–M3 (chỉ đổi thời lượng hiện/khoảng cách/nhãn, có thể kèm delta fact-check cho chữ mới ở M3), build lại, chạy lại `loudnorm` và đo lại, gửi QA delta.


---
# QA LẦN 2 (delta) — 2026-12-06
QA độc lập, không sửa video. Đo trên chính mp4: ink bbox mỗi 0,25 s toàn phim (315 khung 1080×1920), nhịp 2 đo mỗi 1/30 s, nhịp 7 mỗi 0,1 s, 8 khung xem ở độ phân giải đầy đủ + 4 khung quanh chuyển cảnh 54,5/60,5 s. Chưa quét đủ 5 khung quanh mọi điểm chuyển cảnh: chỉ xem 54,5 và 60,5 s ở khổ đủ lớn; các điểm còn lại dựa trên bbox 0,25 s.

## Kết quả từng lỗi lần 1
- **M1 (nhịp 7): VẪN MAJOR (phần tốc độ đọc), phần viền đã đạt.** Hở dòng cuối–viền thẻ Cassandra: chữ cuối y=1017, viền y=1057 → 40 px (≥ 12, đạt). Thời lượng đo thật: Bigtable đủ chữ từ 55,6 s đến 60,4 s (4,8 s), Cassandra đủ chữ 55,9–60,4 s (4,5 s). Hai thẻ cùng hiện, tổng ~260 ký tự trong ~4,8 s ≈ 54 ký tự/s nếu đọc cả hai (Bigtable ~34 ký tự/s, Cassandra ~21 ký tự/s) so với mức tham chiếu ~17 ký tự/s của storyboard: nhanh gấp 2–3 lần. Agent nêu Bigtable 54,9 s: thực tế thẻ bắt đầu hiện 55,1 s và đủ chữ 55,6 s. Lời đọc nhịp 7 không đọc nội dung thẻ nên hiểu ý chính vẫn được từ VO, nhưng chữ trên màn hình thành trang trí, không đọc kịp. Ngoại lệ (e) trong storyboard do chính agent dựng ghi, chưa có chủ kênh duyệt; theo checklist "đủ thời gian đọc", tôi không chấp nhận. Thêm: thẻ Cassandra rút gọn bỏ tên tham số nên "0.01" / "0.1" không nói rõ là xác suất false positive; "LCS" không giải thích (cần delta fact-check cho câu rút gọn). Đề xuất (chọn một): (a) chủ kênh duyệt ngoại lệ bằng văn bản; (b) rút Bigtable còn ~80 ký tự (vd. "Bigtable (Google, OSDI 2006): Bloom filter giảm số lần đọc đĩa") và bỏ hẳn thẻ Cassandra hoặc thêm "xác suất false positive"; (c) kéo dài nhịp 7 hoặc đổi thứ tự để thẻ hiện lâu hơn (cần ≥ ~15 s cho 260 ký tự, nên thực tế chọn (b)).
- **M2 (nhịp 2): ĐẠT.** Thẻ nguồn hiện 10,40–13,60 s (~3,2 s, đủ chữ; chữ đo 10,4 s mới nửa, đầy đủ ~10,6 s). Chữ thẻ nhạt từ 11,60 s, thẻ vàng + chữ cùng vào 12,53 s (không còn thẻ rỗng; thẻ vàng không hiện trước chữ: 0 px vàng đến 12,25 s, 9208 px ở 12,5 s), trước VO "có thể có" 12,78 s. Nhỏ: khung 11,75 s thẻ nhạt đang quét, chữ lòi ra ngoài mép phải khung ~20 px (animation 1–2 khung).
- **M3 (nhịp 8): ĐẠT.** Khung "phép đo riêng:" / "xoá bit của user0, 1000 phần tử, k=6" / `2 phần tử thật bị báo "chắc chắn không có"` / đĩa 2 hiện cùng lúc từ 65,0 s (khung 65,25 s đầy đủ), nằm trong khung riêng có viền, tách khỏi sơ đồ. Chip an (trái) – binh (phải); đường chỉ nối binh, dấu X ở ô 2. Hở: khung–chữ "counting" 30 px; chữ–viền phụ đề 21 px; phụ đề chữ–viền 12 px.
- **m1 ĐẠT**: chuỗi `0111001011100010` hiện 19,4–20,9 s (~1,4 s), mảng đã đặt xong bit. **m2**: bảng nhịp 6 đường kẻ 180–900 tâm 540; chữ trái, đĩa x≈811; đã ghi ngoại lệ (a): chấp nhận. **m3 ĐẠT**: "(xấp xỉ)" hiện ổn định từ ~53,0 s (đang rise 52,75 s bị cắt nửa, animation), hở 12 px với dòng công thức (sát ngưỡng, chấp nhận). **m5 ĐẠT**: khoảng trống 41,25 s chỉ còn 1 mốc 0,25 s (chuyển cảnh), nhịp 6 hiện từ 41,5 s. Các mốc trống khác 10,0–10,25; 13,75; 54,75; 68,75–69,25 s (~0,75 s) là chuyển cảnh/nhịp thở, chấp nhận. **m8 ĐẠT**: nhãn giả định 32 px (chưa đo lại chữ cuối nhịp 9 ở độ phân giải 1:1, ghi nhận). **n3 ĐẠT**: "(hình minh hoạ)" dưới ba SSTable, rõ, hở với thẻ Bigtable ≥ 30 px.
- **Ngoại lệ ghi trong storyboard**: (a) bảng nhịp 6 căn trái: chấp nhận. (b) hai khung đang animation lệch tâm: đo thật 65,0 s c533,5 và 41,0 s (bbox 652–876, mới hiện nửa); cả hai là khung chuyển tiếp, chấp nhận. (c) dấu X đè chữ 0: ý đồ, chấp nhận (ở 65,25 s chữ 0 vẫn thấy mờ). (d) đĩa 16 bit ~6 px (thấy như chấm nhỏ có viền): chấp nhận. (e): KHÔNG chấp nhận (xem M1).

## Quét hồi quy toàn phim (315 khung, mỗi 0,25 s)
- Tâm ink bbox vùng nội dung (y<1300): mọi trạng thái đứng yên = 539,5–540,0. Khung lệch tâm chỉ tại các lưỡi quét / chữ đang vào: 9,75; 11,75; 13,5; 14,0; 16,75; 20,75–21,25; 27,75; 41,0; 45,0; 54,5; 55,0; 60,5; 65,0; 69,5; 69,75; 74,5; 74,75 s. Không phải lỗi tĩnh.
- Vùng an toàn x 180–900: không vượt khi đứng yên (thẻ 180–900, bảng 202–899, mảng 189–891 theo ink).
- Phụ đề: đã xem 8 khung đối chiếu srt (0; 12,0; 19,75; 27,75; 42,25; 52,75; 55,5; 70,25; 67,25), đúng chữ srt; khối giấy tâm 540. Không thẻ rỗng sau khi sửa. Chưa đối chiếu từng khung phụ đề của cả 33 cụm.
- Hook: khung 0 và poster 6,0 s đủ tiêu đề + hộp hỏi + mảng + chú giải + nhãn giả định; không chip mã tập. Đạt.
- Không thấy chữ đè chữ ở các khung đã xem; chạm duy nhất ý đồ: X vs 0.
- Poster 1080×1920, khớp hook.

## Kỹ thuật (ffprobe/ffmpeg ebur128, đo lại)
1080×1920, H.264 yuv420p, 30 fps, AAC 48 kHz stereo, dài 78,83 s; −14,1 LUFS, LRA 2,2 LU, true peak −2,2 dBTP (≤ −1,5 đạt). Khớp báo cáo của agent. Không đo lại ba khoảng lặng (không đổi so với lần 1).

## Cần người nghe (không kiểm bằng số đo)
Phát âm (Bloom filter, bit, k, m, an/binh/chi/dung, false positive, Bigtable, SSTable, counting Bloom filter, 2.3% / 0.05% / 15%); nhịp ngắt ở 32,96 / 51,26 / 71,70 s; nhạc không lấn lời; foley/glockenspiel không chói; giọng ở "k bằng 3". Âm thanh không đổi so với lần 1 nên kết luận lần 1 vẫn áp dụng.

## Việc cần làm
1. Xử lý M1 theo một trong ba đề xuất; nếu rút/đổi chữ thẻ (đặc biệt Cassandra) cần delta fact-check.
2. Sau đó QA delta ngắn: đo lại thời lượng đủ chữ của thẻ nhịp 7 (≥ ký tự/17 s) và hở chữ–viền ≥ 12 px.

---
# QA LẦN 3 (delta) — 2026-12-06
**VERDICT: PASSED (có điều kiện)** — hết major. Điều kiện: delta fact-check lần 3 cho chữ mới của hai thẻ nhịp 7 phải PASS; nếu FAIL thì đổi verdict thành failed. Ngoại lệ (e) còn một mức vượt tham chiếu nhỏ, đề nghị chủ kênh xác nhận.

Đo trên chính mp4: 75 khung 0,1 s ở 54–61,5 s (1080×1920, xem 1:1 khung 57 s), 158 khung 0,5 s toàn phim, đối chiếu 33 cụm srt.

## Nhịp 7 (M1) — ĐẠT, ghi minor
- Thẻ Bigtable "Bigtable: Bloom filter tuỳ chọn, giảm số lần đọc đĩa" (52 ký tự): bắt đầu gõ 55,1 s, đủ chữ 55,3 s, mất 60,4 s.
- Thẻ Cassandra (59 ký tự): bắt đầu 55,5 s, đủ chữ 55,8 s, mất 60,4 s.
- Đủ chữ cả hai: 55,8–60,35 s = 4,55 s. Tổng 111 ký tự: nếu tính từ khi thẻ đầu đủ chữ (55,3 s) ≈ 22 ký tự/s; từ khi cả hai đủ chữ ≈ 24 ký tự/s (không phải 54 như lần 2). So với tham chiếu 17: nhanh ~1,3–1,4 lần. Mỗi thẻ riêng ≈ 10–13 ký tự/s, hai thẻ đều 2 dòng ngắn, lại có VO "Bigtable có thể dùng nó..." trùng ý Bigtable. Kết luận: chấp nhận như MINOR (m10), không còn major. Đề nghị: chủ kênh xác nhận ngoại lệ (e); nếu muốn sạch hẳn, kéo thẻ ở lại thêm ~1 s (lời đọc nhịp 7 kết thúc ~60,6 s, thẻ mất 60,4 s).
- Hở: chữ Bigtable–viền trên 26 / dưới 30 px; Cassandra trên 26 / dưới 33 px; chữ–viền trái 26, phải ≥ 54 px (đều ≥ 12; agent báo 24/≥30: đúng). Thẻ viền x190–890 (tâm 540), chữ trong 216–836, trong vùng 180–900 ở mọi khung 0,1 s 54–61 s. "(hình minh hoạ)" y523–554, cách thẻ trên (592) 38 px, không chồng; trước đó đóng khung 54,5–55,0 s trống (chuyển cảnh).
- Nội dung chữ mới: Cassandra nay ghi "xác suất sai mặc định 0.01 (0.1 với LCS)" — rõ nghĩa hơn lần 2 nhưng "LCS" không giải thích (minor m11). Cần delta fact-check (chạy song song).

## Hồi quy toàn phim
- Tâm/an toàn (158 khung): mọi khung đứng yên tâm 540; khung lệch chỉ ở chuyển cảnh/chữ đang vào: 10,0; 11,5; 13,5; 14,0; 16,5; 21,0; 41,0; 54,5; 65,0; 68,5; 69,0; 69,5; 74,5 s (đã xem 16,5, 21,0, 13,5: ô/hộp đang trượt vào, lưỡi quét xanh). Trùng danh sách lần 2, không phải lỗi tĩnh.
- Phụ đề: 33 cụm srt, ≤ 54 ký tự, 1,42–3,40 s, mọi cụm có chữ trên khung giữa; đã đối chiếu bằng mắt 8 khung (cụm 13,7; 25; 66; 76,5; 77,5 giữa các điểm) khớp srt; không thẻ rỗng. Outro "Follow kênh và ấn thích..." + nhãn TTS tâm 540.
- Nhịp 2: thẻ nhạt "chắc chắn không có" + nguồn "Broder & Mitzenmacher, khảo sát (Internet Mathematics, 2005)" hiện cùng khung, thẻ vàng/ nhạt cùng chữ (khung 12,0 s). Nhịp 8: khung "phép đo riêng" với 3 dòng chữ + "2" hiện đầy đủ ở khung 66 s, chip an–binh, X ở ô 2 như cũ. Không đổi so với lần 2: đạt. Chưa đo lại từng 0,1 s hai nhịp này (chỉ khung 0,5 s + khung xem).
- Chưa quét đủ 5 khung quanh mọi điểm chuyển cảnh: chỉ có mốc 0,5 s (các điểm 10, 13,5, 16,5, 21, 41, 54,5, 65, 68,5–69,5, 74,5), không mốc 0,1 s ngoài vùng 54–61 s.

## Kỹ thuật (ffprobe + loudnorm đo lại)
1080×1920, H.264, 30/1 fps, AAC; video 78,83 s (audio 78,80 s); −14,07 LUFS, LRA 1,8 LU, true peak −2,22 dBTP (≤ −1,5, đạt). Khớp báo cáo. Poster giữ nguyên, không đổi.

## Cần người nghe
Như lần 2 (phát âm Bloom filter, bit, k, m, an/binh/chi/dung, false positive, Bigtable, SSTable, counting Bloom filter, 2.3% / 0.05% / 15%; nhịp ngắt 32,96 / 51,26 / 71,70 s; nhạc không lấn lời). Âm thanh không đổi, không nghe được bằng công cụ.


---
# QA LẦN 4 (delta, VO render lại) — 2026-12-07
**VERDICT: PASSED (có điều kiện, không còn major/blocker mới).** Điều kiện nghe còn nguyên (xem "Cần người nghe"). Ngoại lệ (e) và m10/m11 giữ nguyên như lần 3: CHỦ KÊNH CHƯA DUYỆT ngoại lệ (e), chỉ ghi nhận.
QA độc lập, không sửa video. Đo trên chính mp4 `exports/alg18-...vi.mp4` (mtime 2026-12-07 01:19) và `exports/poster.jpg`.

## Kỹ thuật (ffprobe + ebur128, đo lại)
- 1080×1920, H.264 yuv420p, 30/1 fps, AAC; video 78,767 s (audio 78,70 s). Khớp 78,767 s theo báo cáo.
- −14,1 LUFS, LRA 2,1 LU, true peak −2,3 dBFS (≤ −1,5 đạt). Khớp báo cáo (−14,1 / −2,3).
- silencedetect (−45 dB, ≥0,25 s): 32,906–33,160 · 51,095–51,477 · 71,677–72,040 s = khớp ba khoảng báo cáo (32,86–33,16 · 51,04–51,48 · 71,62–72,04).

## layout.log và tâm x=540
- `video/out/layout.log` và `center.log` trong thư mục là bản CŨ (2026-12-06 22:43, trước khi dựng lại 01:18): KHÔNG dùng được làm bằng chứng cho bản này. Tôi chạy lại `tools/check_layout.mjs` và `tools/check_center.mjs` (ghi ra /tmp, không ghi đè): 
  - layout (1576 khung bước 0,05 s, bỏ 81 khung đang chuyển máy): overlap 0, outside 0, tight 1 (`as1`/`as2` nhãn giả định hai dòng, gap 12 px, 0–9,55 s; đúng ngưỡng, chấp nhận). Bản cũ có 16 mục tight (gap 6–12 px, hầu hết giữa các dòng cùng thẻ nhịp 7/8); bản mới không còn, nghĩa là lần chạy cũ đã lỗi thời chứ không phải lỗi mới.
  - center: txt/shape/arr/subbox/sub/chip/chiptext lệch lớn nhất 0,00 px (theo mô hình dựng; không phải đo pixel). Đối chiếu hình: khung phụ đề 300–780, 259–821, 282–798, 237–843 (đều tâm 540); thẻ 190–890, 220–860, 180–900; mảng 189–891; outro 180–900. Đạt.
  - Khung chuyển (lưỡi quét, chữ đang vào) có lệch tạm thời như lần 2/3 (vd. 55,3 s thẻ Cassandra đang quét; 60,3 s vạch xanh chuyển cảnh ở mép trái; 72,0 s thẻ vàng đang mở): không phải lỗi tĩnh.

## Phụ đề khớp vo.json
- `subtitles_vi.srt` = 33 cụm = `video/out/cues.json` (33). Ghép toàn bộ chữ srt so với `text` 10 beat trong `assets/audio/vo.vi/vo.json`: KHỚP từng từ (so sánh đã chuẩn hoá khoảng trắng). Chữ phụ đề giữ "false positive", "Bigtable", "SSTable", "counting Bloom filter", đúng chính tả. Cụm đầu 0,00 s; cụm outro 74,76–78,16 s trong khoảng video (78,77 s).
- Mốc beat theo vo.json: 5 = 28,08–40,72; 6 = 41,02–54,14; 7 = 54,44–60,28; 8 = 60,58–68,50; 9 = 68,80–74,16; outro 74,76–77,56. Khung xem khớp: 34 s phụ đề "false positive" + chip; 55,3 s phụ đề "Bigtable có thể dùng nó / để biết một SSTable"; 60,3 s "có thể chứa dữ liệu hay không, giảm số lần đọc đĩa."; 61 s "Bloom filter không lưu phần tử..."; 67,5 s "vì bit dùng chung; cần counting Bloom filter."; 73,5 s "Có thể có thì vẫn phải kiểm tra ở nguồn thật."
- Lưu ý: ASR vẫn nghe lệch ở từ tiếng Anh ("blum phin-tờ" -> "blomfint", "big table" -> "bigtable" ok); `asr_diffs` ghi trong vo.json là cho tts_text, không phải lỗi phụ đề. Nhưng hai từ người dùng yêu cầu đổi sang đọc tiếng Anh ("false positive", "big table") là chỗ phải NGHE (xem dưới); `pronunciation.tsv` còn `ear?`.

## Các nhịp chính (xem 1:1 ở 1080×1920, 25 khung: 0,5; 8,5; 10,2; 12,9; 17; 26; 34; 37; 39,5; 43; 50; 52; 55,3; 57; 60,3; 61; 65,6; 67,5; 72; 73,5; 76; 77,8 s + poster)
- **Nhịp 1 (hook 0–9,7 s): ĐẠT.** Khung 0,5 s đủ tiêu đề "Bloom Filter: trả lời nhỏ gọn, có thể sai?", hộp `"an" đã có chưa?`, mảng 16 bit, chú giải, nhãn giả định, phụ đề; không chip mã tập. Hook rõ khi tắt tiếng. Ghi nhận: phụ đề đầu vs tiêu đề nói "người dùng", hộp ghi `"an"`, nhất quán (ví dụ giả định).
- **Poster (exports/poster.jpg, khung 6,0 s): ĐẠT.** Đã xem 1:1: tiêu đề, hộp, 3 đường băm tới ô 2, 8, 9 (tâm 540), chú giải, nhãn giả định, phụ đề "nhưng đôi khi trả lời sai, và chỉ sai theo một hướng," không cắt giữa chữ. Khớp srt cụm 3. Không PII.
- **Nhịp 2 (9,98–13,42 s): ĐẠT.** 10,2 s: khung gần trống, chỉ có phụ đề "Nó chỉ có hai câu trả lời:" (khoảng trống chuyển cảnh ~0,25–0,5 s như lần trước, chấp nhận). 12,9 s: thẻ nhạt "chắc chắn không có" + thẻ vàng "có thể có" + nguồn "Broder & Mitzenmacher, khảo sát (Internet Mathematics, 2005)" cùng hiện, thẻ vàng không hiện trước chữ; phụ đề khớp VO. Mốc VO (9,98) dịch −0,08 so với bản trước: không phát sinh thẻ rỗng.
- **Nhịp 3–4: ĐẠT.** 17 s: "m = 16 bit · k = 3", chip `an` trái, khối code đang gõ ("def add(self,"), phụ đề khớp VO "Thêm phần tử: băm k lần, đặt k bit thành 1." (animation giữa chừng, không chồng). 26 s: `might_contain` 3 dòng trong khung 180–900, phụ đề "Cả k bit bằng 1 là có thể có, như chữ an."
- **Nhịp 5 (neo Whisper đổi): ĐẠT.** 34 s: chip "chuỗi lạ", "chuỗi lạ + k bit trùng tình cờ" rồi chip vàng "= false positive" xuất hiện trước khi VO nói "false positive" ~1 s ở 35,3–35,9 s (chip hiện cùng lúc phụ đề "ta nhận "có thể có" sai:" ở 33,24 s; hợp lý, không lệch nghĩa). Chip khớp lời: "false positive" đúng chữ, khớp VO ("false positive" cuối câu). 37 s: dòng "đã thêm -> đủ k bit = 1" khớp VO "Phần tử đã thêm thì luôn đủ k bit bằng 1,". 39,5 s: dòng thứ hai "-> không bị bỏ sót (nếu không xoá bit)" đủ; trên khung có một dải chữ mờ đang quét ở y~1180 (dòng ghi chú đang vào, bị cắt một nửa, animation 1–2 khung; minor, không phải lỗi tĩnh). Không chồng chữ ở 37–39,5 s.
- **Nhịp 6 (41,02–54,14 s): ĐẠT.** 43 s: chỉ dòng chú thích đầu (khoảng trống lớn, chờ VO "Thử với 1000 phần tử..."; hợp lý). 50 s: bảng 4 dòng đủ số (15.08/14.69; 2.27/2.16; 0.80/0.82; 0.045/0.046 (45/100000)), đĩa tỉ lệ; phụ đề "16 bit khoảng 0.05%." khớp VO (0.05%, bảng ghi 0.045% là đo, đã nêu "khoảng"). 52 s: "một cấu hình đo, không phải mọi trường hợp" + "Số đo khớp gần công thức, vốn chỉ là xấp xỉ." Số khớp `research/code/output.txt` theo lần 3 (không đổi).
- **Nhịp 7 (54,44–60,28 s; neo Whisper đổi): ĐẠT, minor m10/m11 còn.** Thẻ SSTable 3 ô: ô giữa vàng, hai ô X, "(hình minh hoạ)" y~537, cách thẻ Bigtable (viền trên 591) ~38 px. Bigtable đủ chữ từ ≤55,3 s (đã đủ ở khung 55,3 s), Cassandra đủ khoảng 55,8 s, cả hai còn tới 60,3 s: ~4,5 s, như lần 3 (≈22–24 ký tự/s). Mốc VO dịch −0,08…−0,24 s không đổi thời lượng hiện của thẻ. Chữ khớp lần 3: "Bigtable: Bloom filter tuỳ chọn, giảm số lần đọc đĩa", "Cassandra (docs): xác suất sai mặc định 0.01 (0.1 với LCS)". Hở chữ-viền ≥ 26 px. Phụ đề khớp VO: 55,3 s "Bigtable có thể dùng nó / để biết một SSTable". Thẻ Bigtable/Cassandra không chồng nhau (viền 733 vs 771: 38 px), không chồng phụ đề (viền 913 vs 1319). Ngoại lệ (e): CHỦ KÊNH CHƯA DUYỆT; giữ nguyên như minor.
- **Nhịp 8 (60,58–68,50 s): ĐẠT.** 61 s: mảng + phụ đề "Bloom filter không lưu phần tử / nên không liệt kê được." 65,6 s: khung "phép đo riêng:" 3 dòng + số 2 đầy đủ (cùng hiện), chip an–binh, đường chỉ nối binh, dấu X ở ô 2 đè chữ 0 (ngoại lệ (c), ý đồ); phụ đề "Đặt bit về 0 để xoá sẽ làm hỏng bộ lọc,". 67,5 s: thêm "counting Bloom filter = biến thể cho phép xoá" ở y~1225–1275, cách phụ đề (viền trên 1319) ~44 px; khung riêng và chữ "counting" cách nhau đủ; phụ đề "vì bit dùng chung; cần counting Bloom filter." Layout check: không overlap. Chữ "counting Bloom filter" khớp phụ đề. Không đè.
- **Nhịp 9 (68,80–74,16 s): ĐẠT.** 72,0 s (ngay sau khoảng lặng 71,68–72,04): thẻ nhạt "Chắc chắn không có -> bỏ qua" đủ chữ, thẻ vàng đang mở (animation, chưa có chữ; chữ hiện trước 73,5 s). VO "Có thể có thì..." bắt đầu ~72,04 s: thẻ vàng có chữ muộn ~0,5–1 s so với lời (chưa đo chính xác); minor, chấp nhận. 73,5 s: cả hai thẻ đủ chữ, "Dữ liệu minh hoạ là giả định", phụ đề khớp. Nhãn giả định cuối còn (đọc ở 1:1: chữ ~28–30 px; sát ngưỡng như lần 2, ghi nhận).
- **Outro (74,76–78,77 s): ĐẠT.** 76 s: thẻ "Follow kênh và ấn thích" đang gõ dòng 1 (dòng 2 chưa hiện; animation); 77,8 s đủ hai dòng "Follow kênh và ấn thích / để không bỏ lỡ video mới!" trong khung 180–900 tâm 540, 3 chấm xanh tâm 540, nhãn "Giọng đọc tạo bằng TTS (AI)" tâm 540. Khớp VO outro và cụm srt 33. Có nhãn TTS trên hình.

## Các mục còn lại của checklist
- Nhãn opinion/experience: video explainer không có kinh nghiệm cá nhân; giữ "ví dụ giả định" / "một cấu hình đo, không phải mọi trường hợp". Đạt.
- PII/nhạy cảm: không terminal/tab/tên thật; chỉ tên giả an/binh/chi/dung/user0. Đạt.
- Chớp nháy: chỉ có lưỡi quét ngang và hiện/mờ chữ; không thấy chớp mạnh ở các khung đã xem (không chạy phân tích nhấp nháy tự động). Đạt (kiểm bằng mắt, mức giới hạn).
- Bố cục chồng nhau: không có chồng ngoài ý đồ ở 25 khung đã xem và 1576 khung check_layout. Chưa xem từng khung 0,1 s quanh MỌI điểm chuyển cảnh mới dịch −0,08…−0,24 s (chỉ 10,2; 39,5; 55,3; 60,3; 72,0 s ở khổ đủ lớn): ghi nhận như lần 3.

## Cần người nghe (không kiểm bằng số đo)
VO render lại 2026-12-07, QA không nghe được và không có công cụ ASR độc lập ngoài `asr_diffs` trong vo.json. Phải nghe: "false positive" (đọc tiếng Anh) ở nhịp 5, 35,3–35,9 s; "big table" (Bigtable) và "ét ét tây-bồ" (SSTable) ở nhịp 7; "blum phin-tờ", "cao-ting blum phin-tờ" ở nhịp 8; "ca bằng ba", "em bit", "bình/dũng"; 15%, 2.3%, 0.05%; nhịp ngắt ở ba khoảng lặng (32,9–33,2 · 51,1–51,5 · 71,7–72,0 s: đo thật 0,25–0,38 s), nhạc/foley không lấn lời, giọng không chói. Đây là điều kiện nghe cho người, không chặn QA gate theo quy ước các lần trước.

## Việc cần làm (không ai cần sửa video nếu nghe ổn)
1. Cập nhật `publish.md` (liệt kê trong báo cáo QA gửi người gọi).
2. Chủ kênh quyết định ngoại lệ (e)/m10; giữ nguyên.
