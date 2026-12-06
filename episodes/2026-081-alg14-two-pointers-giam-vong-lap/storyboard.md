# Storyboard — 2026-081-alg14-two-pointers-giam-vong-lap

Công cụ: Lemo-Opuscar, style `ascii-crt` (đổi từ ứng viên `neon-tubes`; lý do trong `video/TREATMENT.md`). 1080×1920, 24 fps (ngoại lệ Lemo). Lời đọc: `assets/audio/vo.vi/vo.json` (78,22 s kể cả outro), phim 79,42 s. Căn trục x=540; không lệch có chủ ý nào, trừ: các nhãn gắn vào một ô/con trỏ (`^`, `i`, `j`) nằm dưới ô tương ứng (tâm cụm vẫn 540).

## Chữ trên màn hình
Chữ/số/code lấy nguyên văn `script.vi.md` và `research/code/` (số do `video/tools/make_onscreen.py` chạy lại code + assert). **Chữ MỚI của phim (cần delta fact-check) in đậm ở cột Ghi chú.**

| Nhịp | Chữ trên hình | Ghi chú |
|---|---|---|
| 1 | `Two Pointers giúp giảm vòng lặp ra sao?` (2 dòng) · `n = 1000, không có cặp nào đạt target` · `Số đếm trên ví dụ giả định,` / `không phải thời gian đo` · `vòng lồng nhau: 499.500 cặp` · `hai con trỏ: 999 bước` | script (nhãn ngắt 2 dòng) |
| 1 | `mỗi ô = 999` + hình: tường 500 ô `#` và 1 ô | **MỚI D1**: 499.500 = 500 × 999 (đã assert trong make_onscreen.py); tường 500 ô = 499.500 cặp, 1 ô = 999 bước. Hình minh hoạ tỉ lệ đúng (500 : 1) |
| 2 | `for i ...:` · `for j ...:` · `n(n-1)/2 cặp` · `~ n^2` · `Sedgewick & Wayne 1.4:` / `brute force tỉ lệ N^2` | script; "số cặp" thể hiện bằng chữ "cặp" trong công thức; SourceTag chỉ ngay dưới `~ n^2`. Tam giác các cặp (i<j) không có chữ |
| 3 | mảng `[1, 3, 4, 6, 8, 11, 15]` (vẽ thành ô), con trỏ `i` `j` · code `snippet.py` dòng 1–11 · `s == target → xong` · `s < target → i += 1` · `s > target → j -= 1` · `'two pointers' là cách gọi phổ biến` | script; nhãn tên là ASSUMPTION, cỡ nhỏ |
| 4 | `target 10` · `mỗi bước = một lần cộng` · `1+15=16 j -= 1` · `1+11=12 j -= 1` · `1+8=9 i += 1` · `3+8=11 j -= 1` · `3+6=9 i += 1` · `4+6=10 xong` · `(2, 3)` · `hai con trỏ: 6 bước` · `vòng lồng: 12 cặp` | script + delta m1; **MỚI D2**: ghép tổng với hướng đi (`i += 1`/`j -= 1`/`xong`) thành một dòng — mọi mảnh là nguyên văn script, ghép theo thuật toán (assert) |
| 5 | `1 + 8 = 9 < 10` · `còn lại = các số giữa i và j` (kèm thước `===` dưới ô giữa i và j) · `1 + 6, 1 + 4, 1 + 3 đều <= 9 < 10` · `→ bỏ 1` · `bỏ một phần tử` · `→ không mất đáp án` · `tổng > target thì bỏ số bên j,` / `lập luận tương tự` | script + delta m2; ô 11 và 15 mờ ngay từ đầu nhịp (đã bị loại ở bước 1–2 của nhịp 4), ô `1` mờ khi "bỏ 1" |
| 6 | `target 12` · `chưa sắp xếp thì kết quả SAI` · `✗ two_sum → None (bỏ sót 4 + 8)` · `✓ sau sorted(...) → tìm ra` · mảng `[1, 3, 4, 8, 6]` rồi `[1, 3, 4, 6, 8]` | script; "4 + 8" và hai ô 4, 8 dùng màu thứ hai (xanh băng), chỉ ở nhịp này. Con trỏ `i j` đứng chung một ô khi gặp nhau (mô tả n2 đúng thuật toán: i bỏ qua 1, 3, 4; j lùi khi 8+6=14>12; cặp 4 và 8 không bao giờ được xét) |
| 7 | `sắp xếp O(n log n)` · `+` · `quét O(n)` · `=` · `O(n log n)` · `so với O(n^2) khi n lớn` · `O(n) chỉ là phần quét` / `trên mảng đã sắp xếp` · `Hoffmann, ETH Zürich, mục 12.3` | script; hai thanh `#` chỉ minh hoạ "khối sắp xếp to hơn", không biểu thị tỉ lệ số đo |
| 8 | `vòng lồng nhau: 499.500 cặp` · `hai con trỏ: 999 bước` (nhắc lại hook, không `mỗi ô = 999`) · `Có thứ tự` · `→ mỗi bước loại một phần tử` · `→ một lượt quét` · `Ví dụ giả định` / `số đếm, không phải benchmark` | script (dấu `·` bỏ vì ngắt dòng) |
| 9 | `Follow kênh và ấn thích` / `để không bỏ lỡ video mới!` · `Giọng đọc tạo bằng TTS (AI)` | outro cố định |
| phụ đề | đúng lời đọc (31 cụm, 2 dòng × ≤ 30 ký tự), chữ thường có dấu | khớp `vo.json`, assert trong prepare.py |

## Nhịp (mốc từ `vo.json`/Whisper; chi tiết `video/TREATMENT.md`)
| # | Giờ | Hình | Máy |
|---|---|---|---|
| 1 | 0–12,1 | tiêu đề, tường 500 ô, 1 ô nhấp nháy; quét sáng tường ở "xét hết 499.500 cặp"; ô sáng ở "999 bước" | tĩnh |
| 2 | 12,4–18,0 | hai vòng `for`; tam giác cặp sáng dần; công thức, `~ n^2`, nguồn | đẩy vào ×1,05 |
| 3 | 18,3–27,2 | mảng + `i` `j`; code 11 dòng; dòng sáng theo lời; i tiến, j lùi mỗi bước | tĩnh |
| 4 | 27,5–35,7 | cùng mảng; sáu lần cộng chạy; `(2, 3)`; 6 bước vs 12 cặp | tĩnh |
| 5 | 36,0–47,1 | `1 + 8 = 9 < 10`; ô giữa i và j sáng; ô `1` mờ; dòng chốt | tĩnh |
| 6 | 47,4–56,3 | mảng chưa sắp xếp; i nhảy ba lần, j lùi, gặp nhau; ✗ + xanh băng; lặng 54,47–54,90; sắp xếp lại; ✓ | đẩy vào ×1,04 |
| 7 | 56,6–65,8 | hai thanh, tổng; so với O(n^2); nguồn | kéo ra từ ×1,06 |
| 8 | 66,1–74,8 | tường + ô nhắc lại; ba dòng chốt; lặng 72,22–72,64 rồi hai dòng sau mờ | đẩy vào ×1,03 |
| 9 | 75,4–79,4 | outro | tĩnh |
Chuyển nhịp: vệt quét ngang từ trên xuống (xoá màn), không crossfade. Cỡ chữ tối thiểu 35 px (phụ đề 60 px).
