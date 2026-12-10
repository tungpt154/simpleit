# Storyboard — EXP-04 "Deploy thứ Sáu và mất cả cuối tuần"

- **Công cụ:** Lemo-Opuscar, style `dataviz` (Data Storytelling), 1080×1920, 24 fps, một tờ giấy dọc sáu "trang" (pedestal giữa các trang). Chi tiết: `video/TREATMENT.md`.
- **Vì sao không `countdown`:** style đó cần cảnh quay thật nhiều camera của một sự kiện có mốc "không"; tập này là tình huống giả định + mô phỏng, không có cảnh quay. Chọn `dataviz` vì nội dung là số mô phỏng cần so sánh bằng thanh. Không trùng style tập 097–112.
- **Lời đọc (đo thật, `vo.json`):** 13 nhịp kết thúc 83,12 s (mục tiêu ≤ 82: vượt 1,1 s; sau sửa theo người nghe 2026-12-09), outro 83,72–86,52 s, tổng 86,5 s; phim 88,0 s (giữ khung cuối 1,5 s). Không cắt chữ nào của script (xem `fact-check.md`, "Cập nhật sau gate").
- **Cờ giả định:** khung chữ nhật "Tình huống giả định · mô phỏng" cố định theo màn hình (y 262–322), có ở **mọi** khung kể cả outro. Mọi số có thêm chữ "MÔ PHỎNG"/"(mô phỏng)"/"chỉ trong mô phỏng" trong cùng trang.
- **Lệch tâm có chủ ý:** không. Mọi cụm chính, tiêu đề, cờ, phụ đề, outro căn x=540 (đo bằng `tools/check_center.mjs`, lệch 0,00 px). Nhãn hàng thanh (trái x=180) và giá trị (phải x=900) là mép của vùng dữ liệu 180–900 đối xứng quanh 540.
- **Cận cảnh / tràn vùng an toàn:** không có zoom. Khung đang pedestal (5 lần, 0,6–0,65 s mỗi lần) được phép trượt qua vùng an toàn.
- **Cờ lệch script:** (1) phụ đề ≥ 1,2 s thay vì 1,5 s ở 3 cụm (câu quá ngắn để chia 2 × 1,5 s); (2) 5 chỗ chữ viết tay đã chuyển thành xuống dòng hai hàng vì không vừa 720 px.

## Chữ trên màn hình (copy từ script đã pass; chữ MỚI đánh dấu **MỚI** để delta fact-check)

| # | Nhịp | Chữ trên hình | Nguồn trong script | Ghi chú |
|---|---|---|---|---|
| F | cả phim | "Tình huống giả định · mô phỏng" | Nhãn "Tình huống giả định" (nhịp 1), "giả định/mô phỏng" (nhịp 13) | **MỚI (gộp hai nhãn có sẵn)** |
| T | 1 | "Deploy thứ Sáu" / "và mất cả cuối tuần" | Tiêu đề tập | tiêu đề biểu đồ |
| 1a | 1 | "Thứ Sáu 17:00 · Phát hành 100%" | Nhịp 1 on-screen | nguyên văn |
| 1b | 1 | "Cuối tuần: sửa lỗi" | Nhịp 1 on-screen | nguyên văn |
| 1c | 1 | "Thứ Sáu" · "Thứ Bảy" · "Chủ nhật" (nhãn trục) | Nhịp 1 visual: "thứ Sáu → thứ Bảy → Chủ nhật" | **MỚI (nhãn trục, không thêm khẳng định)** |
| 2 | 2 | "Giả định · không tên công ty · không sự cố thật" (3 dòng) | Nhịp 2 on-screen | nguyên văn, ngắt dòng |
| 3a | 3 | "100% người dùng" | Nhịp 3 | nguyên văn |
| 3b | 3 | "Rollback: chưa thử" | Nhịp 3 | nguyên văn |
| 3c | 3 | "Thay đổi dữ liệu: đã chạy" | Nhịp 3 | nguyên văn |
| 3d | 3 | "Ít người trực (giả định)" | Nhịp 3 | nguyên văn |
| 4a | 4 | "Thủ phạm = thứ Sáu?" (gạch ngang chữ "thứ Sáu") | Nhịp 4 | gạch = ý kiến "theo mình thì không" (OPINION) |
| 4b | 4 | "Không dùng số liệu theo ngày" / "(chưa có nguồn đáng tin)" | Nhịp 4 | nguyên văn, ngắt dòng |
| 5a | 5 | "3 điều đáng sợ" | Nhịp 5 | nguyên văn |
| 5b | 5 | "Phát hành một lần cho tất cả" · "Rollback chưa thử" · "Thay đổi dữ liệu khó rollback" | Nhịp 5 VO | **MỚI (chép từ VO làm ba mục)** |
| 5c | 5 | "Rolling back changes, especially database, schema, or other stateful component changes, can be complex." (3 dòng, nghiêng) | Nhịp 5 on-screen, S4 | nguyên văn |
| 5d | 5 | "Azure Well-Architected [S4]" | Nhịp 5 (nguồn S4) | **MỚI (nhãn nguồn)** |
| 6a | 6, 8 | "MÔ PHỎNG · 20.000 người dùng" / "bản lỗi 30% request" | Nhịp 6 | nguyên văn, ngắt dòng; từ nhịp 8 dòng 2 đổi thành chữ nhịp 8 |
| 6b | 6 | "Phát hành 100% ngay, không rollback" · "98,3%" | Nhịp 6 | số từ `output.txt` (`onscreen_deploy.py`) |
| 6c | 6 | "Dần 5% → 25% → 100% + kiểm tra" · "1,3%" | Nhịp 6 | số từ `output.txt` |
| 6d | 6 | thang trục "0%" "50%" "100%" | trục | **MỚI (nhãn trục)** |
| 7a | 7 | "Phát hiện sau 30 phút → 180 phút" | Nhịp 7 | nguyên văn |
| 7b | 7 | "Rollback đã thử (10 phút)," / "người phát hiện" · "45,3% → 94,3%" | Nhịp 7 | nguyên văn, ngắt dòng |
| 7c | 7 | "Dần + kiểm tra tự động" · "1,3% → 1,3%" | Nhịp 7 | nguyên văn |
| 7d | 7 | "chỉ trong mô phỏng" | Nhịp 7 | nguyên văn |
| 8a | 8 | "Lỗi hiếm 0,3% (mô phỏng): vẫn lọt qua ngưỡng 1%" | Nhịp 8 | nguyên văn |
| 8b | 8 | "5/25/100 là lựa chọn của mô phỏng," / "không phải chuẩn" | Nhịp 8 | nguyên văn, ngắt dòng |
| 8c | 8 | "Phát hiện sau 180 phút" · "2,8%" · "2,6%" · thang "0% 1% 2% 3%" · "ngưỡng 1%" | Nhịp 8 visual ("2,6% vs 2,8% với phát hiện 180 phút") | **MỚI (nhãn: "Phát hiện sau 180 phút", "ngưỡng 1%", thang trục)** |
| 9 | 9 | "1 · Thử rollback trước (theo mình)" · "Rollback code ≠ rollback dữ liệu" | Nhịp 9 | nguyên văn |
| 10 | 10 | "2 · Kiểm tra sau deploy + theo dõi" | Nhịp 10 | nguyên văn |
| 11 | 11 | "3 · Triển khai dần + feature flag" · "Cờ tắt tính năng ≠ hoàn lại dữ liệu" / "(theo cách mình hiểu)" | Nhịp 11 | nguyên văn, ngắt dòng |
| 12 | 12 | "4 · Expand → Migrate → Contract" · "Áp cho schema DB = suy luận;" / "nguồn nói về interface [S5]" | Nhịp 12 | nguyên văn, ngắt dòng |
| 13a | 13 | "Quy ước ≠ luật" · "Quy tắc theo năng lực đội," / "không theo ngày" | Nhịp 13 | nguyên văn |
| 13b | 13 | "Tình huống và số liệu:" / "giả định/mô phỏng" | Nhịp 13 | nguyên văn |
| 13c | 13 | "Nguồn cho các ý về rollback và triển khai dần:" / "AWS Well-Architected (S3), Azure Well-Architected (S4)" | Nhịp 13 "nguồn S3 S4" | **MỚI (tên nguồn từ sources.md S3, S4)** |
| O | outro | "Follow kênh và ấn thích để" / "không bỏ lỡ video mới!" · "Giọng đọc tạo bằng TTS (AI)" | outro cố định | |

Mô phỏng (số trên hình): 98,3 · 1,3 · 45,3 · 94,3 · 1,3 · 2,8 · 2,6 (%); 20.000 người dùng; bản lỗi 30% request; lỗi hiếm 0,3%; ngưỡng 1%. Tất cả có trong `research/code/output.txt` và khớp `onscreen.json` (assert).

## Bảng nhịp (mốc thật từ `vo.json`; mốc hành động từ `timeline.json`)

| Nhịp | Giây | Trang / máy | Hành động của biểu đồ |
|---|---|---|---|
| 1 | 0–4,96 | P0 toàn tờ | Tiêu đề, cờ, trục Thứ Sáu → Chủ nhật có từ frame 0; bút viết "Thứ Sáu 17:00 · Phát hành 100%", cột 100% mọc, vùng cuối tuần tô, "Cuối tuần: sửa lỗi" |
| 2 | 5,26–7,98 | P0 | Ba dòng chữ lớn "Giả định · không tên công ty · không sự cố thật", mờ trước nhịp 3 |
| 3 | 8,28–17,48 | P0 | Bốn thẻ viết lần lượt theo câu; "Rollback: chưa thử" trong ô gạch đứt (ô trống: chưa có) |
| 4 | 17,78–22,98 | pedestal 17,55–18,2 → P1 | "Thủ phạm = thứ Sáu?", gạch ngang "thứ Sáu" lúc nói "Theo mình thì không", hai dòng ghi chú |
| 5 | 23,28–33,36 | pedestal → P2 | "3 điều đáng sợ" + ba mục; thẻ trích dẫn Azure gõ dần |
| 6 | 33,66–42,62 | pedestal → P3 | Tiêu đề mô phỏng; trục 0–100%; thanh 98,3% (sau 0,5 s im lặng thật), thanh 1,3% (một vạch mảnh đúng tỉ lệ); khoanh hai số |
| 7 | 42,92–48,2 | P3 | Chip "30 phút → 180 phút"; thanh A thành "rollback đã thử" 45,3% rồi nhảy bậc lên 94,3%; thanh B giữ 1,3% |
| 8 | 48,5–51,86 | P3, đổi thang | Trục 0–3% (4 nấc bánh cóc), thanh 2,8% và 2,6%, vạch ngưỡng 1%, ghi chú 5/25/100 |
| 9–12 | 52,16–73,62 | pedestal → P4 | Bốn mục viết tay theo thứ tự 1 → 4 cùng dòng phụ |
| 13 | 73,92–82,4 | pedestal → P5 | "Quy ước ≠ luật", "Quy tắc theo năng lực đội, không theo ngày", nhãn giả định, nguồn |
| outro | 83,0–85,8 | P5 | Bút viết câu Follow; nhãn "Giọng đọc tạo bằng TTS (AI)"; giữ khung 1,5 s |

## Phụ đề
Burned-in, Newsreader 40 px, ≤ 2 dòng × 30 ký tự, căn x=540, đáy ≤ y 1424, từ `timeline.json` (38 cụm; có 3 cụm 1,2–1,4 s vì câu ngắn). Số trong phụ đề giữ như VO (script dùng chữ cho "Một/Hai/Ba/Bốn"). Outro chỉ vào `.srt`.

## Âm thanh
Nhạc 90 BPM, Rê Dorian → Rê trưởng add9 (VCSL CC0: marimba, vibraphone, vibraphone_bowed, glockenspiel); sonification: mỗi thanh một nốt theo giá trị; im lặng thật 0,5 s trước thanh 98,3%; foley chì/giấy/gỗ tổng hợp bằng code; nhạc ≈ 14 dB dưới lời, duck −10/−6 dB; −14 LUFS.
