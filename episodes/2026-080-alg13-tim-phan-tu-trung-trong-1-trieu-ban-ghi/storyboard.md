# Storyboard — ALG-13 "Tìm phần tử trùng trong 1 triệu bản ghi" (Lemo-Opuscar, style `spreadsheet`, 1080×1920, 24 fps)

Chi tiết cảnh, nhạc, âm thanh: `video/TREATMENT.md`. Mọi mốc thời gian thật: `video/timeline.json` (từ `vo.json` + Whisper).

## Chữ trên màn hình (để delta fact-check)
**A. Nguyên văn từ script đã pass (sau delta):** tiêu đề `Tìm phần tử trùng trong 1 triệu bản ghi` (tách 2 dòng) · `Mọi dữ liệu trong video là ví dụ giả định` · `ids = [7, 3, 9, 3, 5, 7]` + `(ví dụ thu nhỏ)` · `so từng cặp: 499.999.500.000 cặp` · `dùng set: 1.000.000 lần tra` · `n = 1.000.000, quét hết mọi cặp, tính bằng công thức` · code `snippet.py` dòng 1–9 (cách 1) và dòng 1 + 11–16 (cách 2), nguyên văn · `trung: 7` `trung: 3` · bảng `n = 6 → 15 cặp`, `n = 1.000 → 499.500`, `n = 1.000.000 → 499.999.500.000` · `n(n-1)/2` · `chạy thử Python 3.9.6; dòng n = 1.000.000: tính bằng công thức, không chạy` · `O(n²)` · `Big O nói về tốc độ tăng, không phải số giây` · `đã nói ở tập Big O` · `so cap: 15 | so lan tra set: 6` · `1.000.000 id → 1.000.000 lần tra` · `O(1) mỗi lần tra là trung bình` · `Python docs, Time complexity; tổng trung bình O(n): suy ra từ nguồn` · `list 1.000.000 int: 8.000.056 byte`, `set 1.000.000 int: 33.554.648 byte` · `sys.getsizeof, Python 3.9.6, chỉ vùng chứa, một lần đo trên một máy, không phải quy luật chung` · `x in list = O(n)` · `suy luận từ bảng độ phức tạp của Python docs` · `{[1, 2]}` → `TypeError: unhashable type: 'list'` · `tuple hashable nếu phần tử hashable` · `Set không ghi thứ tự chèn` · `{1, 1.0, True}` → `{1}` · `"a" != "A"` · `"a" != "a "` · `chuẩn hoá (trim, lower) = quyết định nghiệp vụ` · `Khuyến nghị kỹ thuật, tuỳ bài toán` · `Set: trung bình O(n)` / `đổi bằng bộ nhớ và phần tử hashable` · `Xấu nhất: khi mọi khoá cùng hash, mỗi thao tác có thể là O(n)` · outro cố định + `Giọng đọc tạo bằng TTS (AI)`.

**B. Chữ/giá trị MỚI của phim (cần delta fact-check):**
| # | Chữ | Nơi | Ghi chú |
|---|---|---|---|
| D1 | Nhịp 6 dùng **code chạy được** `research/code/list_in_demo.py` (8 dòng: `ids`, `seen_list = []`, `dups = []`, `for x in ids:`, `if x in seen_list:`, `print("trung:", x)`, `dups.append(x)`, `seen_list.append(x)`), thay cho pseudo-code; bỏ dòng trống, comment, `assert`; `python3 -I` rc 0, in `trung: 3`, `trung: 7` | S6 | Không còn nhãn PSEUDO-CODE. Có nhãn `chạy thử Python 3.9.6` |
| D2 | `Cách 1: so từng cặp` · `Cách 2: dùng set` | S1, S4 | nhãn khung |
| D3 | `chạy thử Python 3.9.6` | S1, S6 | nhãn nguồn |
| D4 | `mỗi ô sáng là một cặp`; ma trận 6×6, tam giác trên 15 ô, giá trị ô `0`/`1` (1 = hai id bằng nhau: ô (7,7) và (3,3)), `15 cặp` | S2 | đếm lại bằng code: 15 |
| D5 | Ô `####` rồi mở rộng thành `499.999.500.000` (hình, không phải khẳng định) | S3 | |
| D6 | `seen_list` + dải 6 ô `7 3 9 3 5 7` quét sáng; `n lần × O(n) = O(n²)` (script: `n lần x O(n) = O(n^2)`; đổi `x`→`×`, `^2`→`²`) | S6 | suy luận đã nằm trong script |
| D7 | Hai dòng `phần tử của set phải hashable,` / `tức có giá trị băm không đổi` (lời đọc nhịp 7) | S7 | lấy từ VO |
| D8 | `Tìm trùng bằng set: trung bình O(n)` / `đổi bằng bộ nhớ và phần tử hashable`: tách hai ô, bỏ dấu `·` (sửa 2026-12-06 theo nit delta fact-check: thêm `Tìm trùng bằng`) | S9 | cần delta fact-check |
| D9 | Hai thanh byte vẽ **đúng tỉ lệ số đo** (8.000.056 : 33.554.648), không có chữ tỉ lệ | S5 | fact-check m3: chỉ nhắc |
| D11 | Chú giải ma trận `1 = hai id bằng nhau` (ô hổ phách, dưới ô `15 cặp`, hiện từ lúc ma trận bắt đầu sáng) | S2 | nit n2 của delta fact-check; cần delta |
| D10 | Nhãn màu: chàm = chi phí bậc hai; xanh lá = set/đúng; hổ phách = ô trùng; đỏ = lỗi | cả phim | không có chữ |

## Lệch có chủ ý (ghi cho QA)
- Phụ đề **căn giữa x=540** (luật dự án), không dồn góc dưới trái như STYLE.md; ô ghi chú cao 62/104 px, đáy y ≤ 1436.
- Code 32 px, phụ đề 40 px, tiêu đề 56 px (khung đối xứng 720 px); nhãn ≥ 30 px; giá trị trong ô ma trận/dải 28–30 px.
- Phụ đề ngắn nhất 1,18 s (`là quyết định nghiệp vụ.`), 1,30 s, 1,34 s: lời đọc nhanh, cụm cuối nhịp.


## Ngoại lệ bố cục có chủ ý (ghi 2026-12-06 sau QA)
- Nhịp 3, 17,5–20,9 s: đẩy máy ×1,06 lên bảng `n` và `O(n²)` làm khối rộng x 161–918, vượt safe zone 180–900 ~19 px mỗi bên (tâm 539,5). Cố ý: cận cảnh/chuyển cảnh, chỉ giữ ~3 s, không có chữ nào bị cắt (đã xem 17,5; 17,9; 18,3; 20,4; 20,7; 20,9).
- Nhịp 8, ~59,0–59,3 s (bản dựng 2026-12-07, lời đọc 75,4 s; trước ~59,6–59,95 s): thẻ `{1, 1.0, True}` đứng một mình ở x=540 rồi trượt sang trái (tâm 415) trước khi mũi tên và `{1}` hiện; cụm hai thẻ 215–865 đối xứng quanh 540.
