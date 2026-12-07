# Storyboard — Array và Linked List: chọn sai sẽ thế nào? (brick-toy, 1080×1920, 24 fps)

> Phiên bản dựng (motion-producer, 2026-12-06). Treatment: `video/TREATMENT.md`. Mốc thời gian: `video/timeline.json` (từ `vo.json` + Whisper). Lời đọc 72,98 s (gồm outro), phim 74,12 s.

## Chữ trên màn hình (để delta fact-check)

Mọi số lấy từ `video/onscreen.json` (do `research/code/onscreen_alg04.py` tính, có assert). Chữ nhãn là literal của script v2 trừ các dòng đánh dấu **(mới)**: là chữ dựng thêm cho dễ đọc, không thêm khẳng định.

| Nhịp | Chữ hiện trên hình |
|---|---|
| 1 (0–6 s) | `Array và Linked List:` / `chọn sai sẽ thế nào?` · `n = 1.000.000 · lấy phần tử thứ i = 900.000` · `số bước do code đếm, không phải giây` · `Array:` `1 bước` · `Linked list:` `900.000 bước` · nhãn chỉ số `0 1 2 3 4 5 … i` **(mới, chỉ số ô)** · `linked list đơn, chỉ giữ đầu` |
| 2 | `1 bước = đọc / dịch /` `nhảy qua 1 phần tử,` `hoặc 1 phép gán con trỏ` · bốn nhãn hình minh hoạ `đọc` `dịch` `nhảy` `gán` **(mới, lấy từ chính câu trên)** · `số thao tác do code đếm, không phải giây` |
| 3 | code `SNIP_GET` (11 dòng, nguyên văn) · bảng: tiêu đề `lấy phần tử thứ i`, cột `array` `linked list`; `n = 10, i = 7` 1 · 7; `n = 1.000, i = 900` 1 · 900; `n = 1.000.000, i = 900.000` 1 · 900.000 · `code này đi từ đầu (Java LinkedList` / `đi từ đầu hoặc cuối, bên gần hơn)` |
| 4 | code `SNIP_INSERT` nửa trên (4 dòng) · `n = 1.000.000, k = 500.000 →` / `dịch 500.000 phần tử` · nhãn `k` **(mới)** · `Python docs: l.insert(k, x) là O(n - k)` |
| 5 | code `SNIP_INSERT` nửa dưới (4 dòng) · `O(1) khi đã có nút` · `2 phép gán với n = 10, 1.000, 1.000.000` · `xoá ở đầu: 1 bước` · `OpenJDK LinkedList là danh sách hai chiều;` / `video dựng danh sách đơn` |
| 6 | `n = 1.000.000, k = 500.000` · `Array: dịch 500.000` · `Linked list: tìm 499.999 + nối 2 phép gán` · `Rẻ ở chỗ nối,` / `đắt ở chỗ tìm` · `(array dịch · linked list tìm + nối)` **(mới, chú giải bảng phụ)** · `n = 10 (5 · 4 + 2), n = 1.000 (500 · 499 + 2)` · **(mới)** `hình minh hoạ, không đúng tỉ lệ` (cạnh hai thanh 24 ô) |
| 7 | `500.000 và 499.999` / `là số bước,` / `không phải giây` · nhãn thanh `500.000` `499.999` · `≠ giây` · `1 bước dịch ≠ 1 bước nhảy` / `con trỏ về giá thật` · **(mới)** `hình minh hoạ, không đúng tỉ lệ` (cạnh hai thanh 24 ô) |
| 8 | `Xoá phần tử đầu (n = 1.000.000)` · `array: dịch 999.999` · `linked list: 1 bước` · `thêm vào cuối array:` / `O(1) trung bình (amortized)` · chuỗi `4 8 16 24 32 40 52 ...` · `1.000.000 lần append: ~86 lần cấp phát lại` / `(mô phỏng công thức CPython)` |
| 9 | `Python list = array (mảng con trỏ), không phải linked list` · `thêm/bớt ở 2 đầu: collections.deque (O(1) hai đầu, chậm dần ở giữa)` · `binary search cần lấy phần tử thứ i nhanh; trên linked list mỗi lần tới phần tử giữa là O(n)` · SourceTag dưới thẻ 3 **(đổi sau QA)**: `suy luận từ MIT 6.006 (S1)` (thay cho `Python docs FAQ; collections.deque`, vì thẻ 3 là suy luận từ S1) |
| 10 | `Chọn theo thao tác chính:` · `lấy theo chỉ số` `xoá ở đầu` `đã có nút` · `lấy theo chỉ số: hợp array · xoá ở đầu hoặc khi đã có nút: hợp linked list` · `số bước ở n = 1.000.000: lấy thứ i 1 vs 900.000` |
| 11 (outro) | `Follow kênh và ấn thích để không bỏ lỡ video mới!` · `Giọng đọc tạo bằng TTS (AI)` |

Không có: "liền trong RAM", "cache", số giây, "nhanh gấp X lần", "luôn".
Phụ đề burned-in: 29 cụm (khớp lời đọc, số bằng chữ số); `exports/subtitles_vi.srt` có cả câu outro.

## Cận cảnh / tràn vùng an toàn đã ghi
- Không có cận cảnh nào cắt thông tin. Máy chỉ trượt ngang dọc mặt bàn (10 cú, 0,46 s) và kéo ra ở cảnh cuối (×1 → ×0,72; chữ vẫn ≥ 30 px sau kéo).
- Tấm nền gạch rộng x 90–990 (rộng hơn vùng an toàn 180–900) và thẻ in rộng 720 px ở x 180–900; chữ nằm trong x 180–900, y 250–1290; phụ đề đáy y ≤ 1436 (viên thuốc tối, hai gạch nhỏ ngoài chữ).
- Ô, bút chì, cốc ở ngoài tấm nền chỉ lộ ra khi trượt hoặc kéo ra cuối; không mang chữ.
- Cỡ chữ: tiêu đề 52 px, phụ đề 40 px, code 34 px (khung 720 px đối xứng; mục mở như các tập trước); mọi nhãn ≥ 30 px.
