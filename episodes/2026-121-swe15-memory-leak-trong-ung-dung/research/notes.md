# Notes — SWE-15 Memory leak trong ứng dụng

## Ý chính
Với ngôn ngữ có GC, "leak" thường là object không còn cần nhưng vẫn còn truy cập được, nên không bị thu hồi.

## Khẳng định đã có nguồn
1. GC thu object khi nó unreachable, không thu object còn reachable [S2]. GC coi "không còn cần" = "không còn truy cập được", đây là xấp xỉ, vì máy không biết chương trình có dùng lại hay không [S5].
2. Dict/danh sách ở phạm vi toàn cục giữ tham chiếu tới mọi giá trị trong đó; bộ thu gom không xoá được. Đã chạy: 1000 mục sau `gc.collect()` vẫn 1000 [D1] (suy ra từ S2).
3. `lru_cache(maxsize=N)` giữ tối đa N lời gọi gần nhất; `maxsize=None` thì cache lớn không giới hạn; cache giữ tham chiếu tới đối số và kết quả đến khi bị đẩy ra hoặc `cache_clear()` [S4]. `cache_info().currsize` đo được: 128 [D1].
4. Phát hiện: chụp `tracemalloc` snapshot trước và sau, `compare_to` để xem chỗ tăng [S1]. Snapshot không có khối cấp phát trước khi start; có overhead [S1]. Demo: chênh lệch cache lỗi > 5× cache giới hạn (tương đối, D1).
5. Sửa: giới hạn kích thước [S4]; hoặc tham chiếu yếu cho cache/mapping chứa object lớn (`WeakValueDictionary`) [S3].

## Sắc thái
- `lru_cache` vẫn giữ tham chiếu tới đối số và kết quả của tối đa N mục [S4]; giới hạn nhỏ có thể giảm tỷ lệ trúng cache (không có số liệu, chỉ nói "đánh đổi" như OPINION nhẹ hoặc bỏ).
- Weakref: object có thể biến mất bất kỳ lúc nào khi không còn tham chiếu mạnh [S3]; không phải mọi object tham chiếu yếu được (không khẳng định ở đây).
- Không dùng "leak" cho chương trình chạy ngắn chỉ vì bộ nhớ tăng: bộ nhớ tăng có thể là dữ liệu thực sự cần. Đây là diễn giải (OPINION).
- tracemalloc chỉ theo dõi khối nhớ do Python cấp phát [S1], không thấy bộ nhớ do thư viện C cấp phát riêng ngoài trình cấp phát Python (chưa có nguồn mở được, nên không nói).
- Số 1000, 2000, 128 là tham số của demo giả định, không phải số liệu thực tế.

## Ví dụ thực tế công khai
Không tìm nguồn postmortem công khai đã mở; dùng ví dụ GIẢ ĐỊNH (cache hồ sơ theo user_id), ghi rõ.
