# Script (vi) — Memory leak trong ứng dụng

- **ID:** 2026-121-swe15-memory-leak-trong-ung-dung
- **Phiên bản:** v2 (sau fact-check lần 1: cắt weakref + maxsize=None, bỏ "thường", nhãn OPINION)
- **Số từ (VO):** ~229 (v2) → ước lượng 65–78s, cần đo bằng TTS thật
- **Ý chính:** Có GC vẫn leak khi object còn được tham chiếu; giới hạn cache, đo bằng snapshot tracemalloc.

## Phương án hook
1. "Không ai dùng nữa, nhưng bộ nhớ vẫn tăng. Vì sao?"
2. "Có garbage collector mà vẫn leak bộ nhớ?"
3. "Cache không giới hạn là một memory leak."  (chỉ đúng nếu bản chất nội dung chứng minh; dễ nói quá)
**Chọn:** #2 — được ví dụ và S2 chứng minh; tránh khẳng định tuyệt đối của #3.

## Kịch bản

| # | Thời điểm | VO (lời đọc) | On-screen | Visual gợi ý | Nhãn |
|---|---|---|---|---|---|
| 1 | Theo VO | Có garbage collector mà bộ nhớ vẫn tăng mãi? Xem ví dụ giả định này nhé. | Có GC vẫn tăng bộ nhớ? / Ví dụ giả định | Khối gạch xếp dần | ASSUMPTION |
| 2 | Theo VO | Giả sử một dịch vụ lưu hồ sơ người dùng vào một dict toàn cục. Mỗi người dùng mới thêm một mục, và không có đoạn nào xoá. | profile_leaky: cache_global[user_id] = … | Code 4 dòng (do code sinh) | ASSUMPTION · D1 |
| 3 | Theo VO | Garbage collector chỉ thu hồi object không còn truy cập được. Object nằm trong dict toàn cục vẫn truy cập được, nên nó không bị thu hồi. | Không còn truy cập được → thu hồi / Còn truy cập được → giữ lại | Gạch có dây nối vào gốc | FACT [S2] |
| 4 | Theo VO | Ta chạy thử. Sau 1000 người dùng khác nhau, cache có 1000 mục. Gọi gc.collect, vẫn 1000 mục. Thêm lên 2000 người dùng, cache có 2000 mục. | 1000 → gc.collect → 1000 / 2000 | Số do code sinh | FACT [D1] |
| 5 | Theo VO | Bộ thu gom không biết bạn còn cần mục đó hay không. Nó chỉ biết mục đó còn truy cập được. | Còn cần ≠ còn truy cập được | Hai nhãn tách đôi | FACT [S5] |
| 6 | Theo VO | Muốn tìm chỗ tăng, chụp hai snapshot bằng tracemalloc, trước và sau, rồi so sánh. Trong demo, cache không giới hạn tăng nhiều hơn hẳn cache có giới hạn. | tracemalloc: snapshot trước / sau → compare_to | Hai ảnh chụp + so sánh tương đối | FACT [S1][D1] |
| 7 | Theo VO | Cách sửa là giới hạn kích thước. Với lru_cache, đặt maxsize bằng 128, cache chỉ giữ tối đa 128 mục gần nhất. Chạy 2000 người dùng, cache vẫn dừng ở 128. | @functools.lru_cache(maxsize=128) / 2000 → 128 | Khối gạch bị đẩy ra | FACT [S4][D1] |
| 8 | Theo VO | Theo mình, cache nào cũng nên có giới hạn hoặc cách xoá rõ ràng. Còn theo mình, bộ nhớ tăng mà dữ liệu đó thật sự cần thì chưa chắc là leak. | Theo mình: cache nên có giới hạn | Câu chốt | OPINION |
| 9 | Theo VO | Tóm lại, leak khi có garbage collector là object không cần nữa nhưng vẫn còn được tham chiếu. | Không cần nữa + còn tham chiếu = leak | Takeaway | FACT [S2][S5] |

## Lời đọc liền mạch (để đo TTS)

Có garbage collector mà bộ nhớ vẫn tăng mãi? Xem ví dụ giả định này nhé.
Giả sử một dịch vụ lưu hồ sơ người dùng vào một dict toàn cục. Mỗi người dùng mới thêm một mục, và không có đoạn nào xoá.
Garbage collector chỉ thu hồi object không còn truy cập được. Object nằm trong dict toàn cục vẫn truy cập được, nên nó không bị thu hồi.
Ta chạy thử. Sau 1000 người dùng khác nhau, cache có 1000 mục. Gọi gc.collect, vẫn 1000 mục. Thêm lên 2000 người dùng, cache có 2000 mục.
Bộ thu gom không biết bạn còn cần mục đó hay không. Nó chỉ biết mục đó còn truy cập được.
Muốn tìm chỗ tăng, chụp hai snapshot bằng tracemalloc, trước và sau, rồi so sánh. Trong demo, cache không giới hạn tăng nhiều hơn hẳn cache có giới hạn.
Cách sửa là giới hạn kích thước. Với lru_cache, đặt maxsize bằng 128, cache chỉ giữ tối đa 128 mục gần nhất. Chạy 2000 người dùng, cache vẫn dừng ở 128.
Theo mình, cache nào cũng nên có giới hạn hoặc cách xoá rõ ràng. Còn theo mình, bộ nhớ tăng mà dữ liệu đó thật sự cần thì chưa chắc là leak.
Tóm lại, leak khi có garbage collector là object không cần nữa nhưng vẫn còn được tham chiếu.

(Lời đọc ~295 từ viết, trên mức khuyến nghị 250–270; nhiều số/thuật ngữ Anh nên cần đo TTS. Nếu >82s, cắt nhịp 5 rồi vế sau nhịp 8 (chỉ xoá).)

## Code trên màn hình
Nguồn: `research/code/demo.py`, chuỗi hiện do `onscreen_leak.py` sinh (có assert). Ví dụ GIẢ ĐỊNH, ghi rõ trên hình suốt thời gian có code.

```python
def profile_leaky(user_id):
    if user_id not in cache_global:
        cache_global[user_id] = [user_id] * 100
    return cache_global[user_id]

@functools.lru_cache(maxsize=128)
def profile_bounded(user_id):
    return [user_id] * 100
```

## Takeaway
Memory leak khi có GC: object không cần nữa nhưng vẫn còn truy cập được; giới hạn cache và đo bằng snapshot.

## Ghi chú cho fact-checker
- 1000/2000/128 là tham số demo, không phải số liệu thực.
- Nhịp 6 "tăng nhiều hơn hẳn" = assert > 5× tương đối ở D1; không hiện số byte.
- Nhịp 5 dựa S5 (MDN, JS) làm nguồn khái niệm chung cho ngôn ngữ có GC; S2 cho Python.
- Nhịp weakref và nhịp maxsize=None đã cắt sau fact-check lần 1 (weakref không dùng được với list, không có demo).
- Nhịp 8 là OPINION (câu sau của nó là diễn giải).
- Đã bỏ: listener/callback không gỡ, tham chiếu vòng, C/C++ malloc/free (xem sources.md).
- gc.collect() trong demo là thu gom đầy đủ [S6].
