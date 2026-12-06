# Storyboard — ALG-09 (Lemo-Opuscar `swiss-motion`, 1080×1920, 24 fps, 80,33 s)

Chi tiết dựng, cue map, âm thanh: `video/TREATMENT.md`. Mốc thời gian lấy từ `assets/audio/vo.vi/vo.json` + `video/words.json`.

## Chữ trên màn hình (cần delta fact-check)
Số do `research/code/onscreen_alg09.py` tính (assert trong `video/tools/make_onscreen.py`). Cột "Trạng thái": SCRIPT = chép từ script v2 đã qua gate; MỚI = chữ do phim thêm / tách dòng, cần delta.

| Tờ | Chữ | Trạng thái |
|---|---|---|
| P1 | `Sorting O(n log n) có luôn tốt hơn O(n²)?` (hai dòng) | SCRIPT |
| P1 | `Insertion sort · O(n²)` + `1.000` + `phép so sánh`; `Merge sort · O(n log n)` + `4.933` + `phép so sánh` (tách thẻ thành nhãn/số/đơn vị) | SCRIPT (bố cục) |
| P1 | `n = 1.000, đã sắp xếp, chỉ 1 cặp kề nhau bị đổi chỗ · ví dụ dựng sẵn · số phép so sánh do code đếm` | SCRIPT |
| P2 | `1 phép so sánh = 1 lần so thứ tự hai phần tử`; chip `ví dụ dựng sẵn`, `đếm phép so sánh, không đo giây`, `(code dùng < hoặc <=: cùng một lần hỏi)` | SCRIPT |
| P2 | số `1` cỡ lớn (đơn vị đếm) | MỚI (trang trí, không khẳng định) |
| P3 | code `insertion` 11 dòng nguyên văn (39 ký tự dòng dài nhất, cỡ 30 px mono, **không đổi code**) | SCRIPT |
| P3 | `đã sắp xếp: n - 1 phép so sánh`; `n = 1.000 → 999`; `1 cặp đứng sai chỗ: 1.000` | SCRIPT |
| P4 | `1.000 → 500 → 250 → …`; `đã sắp xếp, n = 1.000:`; `4.932 ≈ 1/2 n lg n (≈ 4.983)`; `lg = log cơ số 2`; `bản thuần túy, không kiểm tra 'đã sắp xếp' trước` | SCRIPT |
| P5 | `Insertion sort` `250.099`; `Merge sort` `8.705`; `n² / 4 = 250.000`; `trung bình ~ n²/4 phép so sánh (insertion)`; `n = 1.000, ngẫu nhiên (seed 1) · ví dụ dựng sẵn` | SCRIPT |
| P5 | `hai thanh cùng một thang` | MỚI (ghi chú thang) |
| P6 | `Big O: tốc độ tăng khi n lớn, bỏ hằng số`; nhãn đường `n²`, `n log n` | SCRIPT; nhãn đường: MỚI |
| P6 | `đồ thị minh hoạ, không theo số liệu` | MỚI (hai đường là phác thảo, không có thang, không nêu điểm giao) |
| P7 | `trung bình 200 seed (ngẫu nhiên)`; `n = 8`: insertion `18,98`, merge `15,72`; `n = 16`: `71,65`, `45,72` | SCRIPT |
| P7 | `đếm phép so sánh; chi phí phụ (gọi hàm, mảng tạm) không nằm trong số này` | SCRIPT |
| P8a | `Python`; `Timsort: nhận "run" có sẵn`; `sorted() đã sắp xếp, n = 1.000: 999 phép so sánh`; `đoạn ngắn: binary insertion sort` | SCRIPT |
| P8a | `chi tiết cài đặt, đổi theo phiên bản, không phải quy luật chung`; `CPython main: MAX_MINRUN = 64 (trần độ dài đoạn, không phải ngưỡng chuyển sang insertion)`; `listsort.txt` | SCRIPT (tách dòng) |
| P8b | `Java`; `Java (mảng số nguyên thủy): insertion sort cho phần nhỏ, ngưỡng riêng`; cùng dòng "chi tiết cài đặt…"; `OpenJDK master, DualPivotQuicksort: 44 / 65 (điều kiện thực: size < 65 + bits)`; `DualPivotQuicksort.java` | SCRIPT |
| P9 | `dữ liệu ngẫu nhiên, n lớn: O(n log n) thắng`; `Nhưng: hằng số và hình dạng dữ liệu vẫn quan trọng`; `1.000 số gần sắp xếp: 1.000 vs 4.933`; `ngẫu nhiên: 250.099 vs 8.705` (tách hai dòng) | SCRIPT |
| P9 | nhãn thanh `insertion`, `merge`; `mỗi cặp một thang` | MỚI |
| P10 | `Follow kênh và ấn thích để không bỏ lỡ video mới!` (= `series/dinh-sinh/outro.vi.txt`); `Giọng đọc tạo bằng TTS (AI)` | SCRIPT / quy tắc series |
| Phụ đề | burn-in theo lời đọc (31 cụm, số bằng chữ số); không phụ đề ở P10 | — |

Hình mang nghĩa (không phải chữ): thanh theo thang tuyến tính (P1: 4.933 = 720 px; P5: 250.099 = 720 px, 8.705 ≈ 25 px; P7: 71,65 = 520 px); hai đường cong P6 là phác thảo.

## Điểm tràn / ngoại lệ
- Không có cận cảnh, không tràn vùng an toàn x 180–900, y 250–1470. Phụ đề cao nhất y ≤ 1440. Vùng nội dung dừng ≤ y 1290 khi có phụ đề.
- Cỡ chữ: phụ đề 40 px, code 30 px (đủ 39 cột trong 720 px; mục mở như các tập trước), nhãn nhỏ ≥ 30 px.
- Font: Archivo cho mọi chữ; IBM Plex Mono chỉ cho code (lệch có chủ ý khỏi "một họ chữ" của STYLE).
- Chuyển tờ (lau giấy 0,42 s) là khung đang chuyển, hai tờ cùng thấy trong một khung; ghi chú ở `BUILD-NOTES.md`.
