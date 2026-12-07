# Storyboard — ALG-15 "Sliding Window: tối ưu một bài toán O(n²)"

Công cụ: Lemo-Opuscar, style `marker-paper` (đổi từ ứng viên `telestrator`: style đó cần footage trận bóng thật, tập này không có; lý do và treatment: `video/TREATMENT.md`). 1080×1920, 24 fps (ngoại lệ Lemo), 73,81 s (lời đọc 72,61 s kể cả outro + 1,2 s giữ khung cuối). Mốc từng nhịp lấy từ `assets/audio/vo.vi/vo.json`; mốc từng từ từ Whisper (`video/words.json`).
Căn giữa: mọi tiêu đề, cụm chính, nhãn, phụ đề, outro căn x=540 (đo ink bbox trên frame mp4). Không có chỗ lệch có chủ ý. Chữ đang được "viết" (mặt nạ quét trái sang phải) tất nhiên lệch tâm tạm thời trong lúc viết. Không có số trang/chip mã tập; câu hỏi/tiêu đề không đặt góc trái mà căn giữa (style gốc để góc trái).

## Chữ trên màn hình (nguồn cho delta fact-check)
**S** = nguyên văn bảng "Kịch bản" của `script.vi.md`; **C** = số/code chạy từ `research/code/` bởi `video/tools/make_onscreen.py` (assert); **MỚI** = chữ mới của phim, cần delta fact-check.

| Tờ (nhịp) | Chữ | Nguồn |
|---|---|---|
| 1 | `Sliding Window:` / `tối ưu một bài toán O(n²)` | S |
| 1 | `n = 100.000 · k = 50.000` | S |
| 1 | `tính lại từng đoạn:` + `2.499.999.999 phép cộng` (số: C); thanh đen dài hết bề ngang | S, C |
| 1 | `cộng mới, trừ cũ:` + `149.999 phép cộng/trừ` (C); thanh đỏ cùng tỉ lệ chỉ là một chấm (chiều dài đúng ≈ 0,04 px, vẽ bằng nét chấm nhỏ nhất của bút) | S, C |
| 1 | `chưa tính phép so sánh max` · `Mảng và số phần tử là ví dụ giả định` · `số phép tính theo công thức, đã kiểm bằng code` · `chạy thử Python 3.9.6` | S |
| 2–8 | chip `ví dụ giả định` (thường trực, khung chữ nhật) | S |
| 2 | `[2, 1, 5, 1, 3, 2]` · `k = 3` · bốn tổng `2+1+5 = 8`, `1+5+1 = 7`, `5+1+3 = 9`, `1+3+2 = 6` (C) · `max = 9` (đỏ, khoanh ở số 9) | S, C |
| 3 | `2+1+5 = 8` · `+ 1 (mới)` · `- 2 (rời đi)` · `8 + 1 - 2 = 7` · `s += số mới - số cũ` | S |
| 4 | code `def sliding(a, k):` … `return best` (7 dòng, C, nguyên văn `research/code/snippet.py` dòng 7–13); khoanh đỏ dòng `s += a[i] - a[i - k]`. **Không hiện hàm `naive`** (dòng dài 41 ký tự không vừa khung x 180–900 ở cỡ ≥ 34 px); báo trong báo cáo | S, C |
| 4 | `Python docs, collections, deque Recipes:` · `moving_average` · `(cộng phần tử mới, trừ phần tử rời đi)` | S |
| 5 | cột `n` `k` `tính lại` `cửa sổ trượt`; hàng `1.000 10 8.919 1.989` · `1.000 500 249.999 1.499` · `100.000 50.000 2.499.999.999 149.999` (C); hai ô k khoanh đỏ | S (tiêu đề cột tách từ "tính lại, cửa sổ trượt"), C |
| 5 | `k nhỏ: ~n·k, không phải n²` · `k cỡ nửa n` (hai lần, đỏ) | S |
| 5 | `tính lại ~ n·k · trượt ~ n` / `(sau cửa sổ đầu: 2 phép/bước)` (xuống dòng) | S |
| 5 | `số phép cộng/trừ: các hàng n ≤ 10.000 do code đếm;` / `hàng n = 100.000 tính theo công thức, đã kiểm bằng code` / `· không phải thời gian chạy` (xuống dòng) | S |
| 6 | `6 số, k = 3` · `tính lại` + `8 phép` · `=` (đỏ) · `cửa sổ trượt` + `8 phép` (số: C) | S, C |
| 6 | `độ phức tạp nói về n, k lớn,` / `không phải mảng nhỏ` | S |
| 7a | `Cách cộng mới, trừ cũ dùng được khi:` · ✓ `đoạn liên tiếp, độ dài k cố định` · ✓ `thêm rồi bỏ được: tổng, trung bình` · ✓ `số âm vẫn ổn` (dấu ✓ vẽ bằng nét) | S |
| 7a | `suy luận, không phải định nghĩa chính thức` · `với số thực (float), cộng trừ lặp` / `có thể lệch so với tính lại` | S |
| 7b | ✗ `max của cửa sổ: không trừ được,` / `cần cách khác` (xuống dòng; dấu ✗ vẽ bằng nét) | S |
| 7b | `k = 3` · `[5, 1, 1, 1]` · `[5, 4, 1, 1]` (ô: số xanh; số 5 đầu bị gạch; hai khung cửa sổ vẽ dưới mỗi mảng, khung thứ hai nét đứt) | S, C |
| 7b | `max mới là 1` · `max mới là 4` (đỏ, dưới từng mảng) | **MỚI** (tách từ "max mới là `1` và `4`") |
| 7b | `cùng max cũ 5, cùng số rời đi 5,` / `cùng số mới 1` | S (bỏ "nhưng": đã thành hai nhãn đỏ) |
| 8 | `Đừng tính lại phần chung` / `chỉ cập nhật phần thay đổi` (tách từ `… · …`; vòng đỏ cuối khoanh dòng 2) | S |
| 8 | `cách này chỉ đúng khi cửa sổ liên tiếp` / `và giá trị cập nhật được bằng thêm rồi bỏ` | S |
| 8 | dải 8 ô + hai khung cửa sổ chồng nhau, vạch gạch vào phần chung (không chữ) | hình minh hoạ, **MỚI** |
| 9 | `Follow kênh và ấn thích` / `để không bỏ lỡ video mới!` · `Giọng đọc tạo bằng TTS (AI)` | outro cố định |
| phụ đề | toàn bộ lời đọc (burned-in, chữ in Be Vietnam Pro trên mảnh giấy rách), `video/timeline.json` | khớp `vo.json` |

Nhãn "ví dụ giả định": tờ 1 ở dòng nhãn; tờ 2–8 ở chip thường trực.

## Nhịp
| # | Thời gian (vo.json) | Tờ | Hình |
|---|---|---|---|
| 1 | 0–10,94 | 1 | đủ thông tin ở khung 0; theo lời: gạch đen dưới số lớn, vòng đỏ quanh chấm, gạch đỏ dưới 149.999 |
| 2 | 10,94–18,44 | 2 | mảng + khung cửa sổ trượt qua 4 vị trí, tổng viết dưới từng vị trí, khoanh số 9, gạch dưới từng tổng ("cộng lại từ đầu") |
| 3 | 18,44–26,90 | 3 | khung trượt một bước; bracket "chung"; mũi tên số mới; gạch số 2; `8 + 1 - 2 = 7` (7 đỏ) |
| 4 | 26,90–32,00 | 4 | mảnh giấy code, vòng đỏ dòng `s += …`, nguồn docs |
| 5 | 32,00–42,30 | 5 | bảng 3 hàng, hai vòng đỏ ở ô k, ghi chú |
| 6 | 42,30–48,60 | 6 | `8 phép = 8 phép` |
| 7 | 48,60–64,17 | 7a (đến 56,8), 7b | điều kiện ✓ → peel (lặng thật 56,60–57,05) → ✗ + cặp phản chứng |
| 8 | 64,17–69,81 | 8 | câu chốt, vòng đỏ cuối; (lặng thật 63,76–64,20 trước peel) |
| outro | 69,81–72,61 (+1,2 giữ) | 9 | tờ trắng sau peel |
Đổi tờ bằng peel (0,6 s) quanh mỗi ranh giới nhịp (kể cả 7a→7b); khung đang peel được phép chồng hai tờ.
