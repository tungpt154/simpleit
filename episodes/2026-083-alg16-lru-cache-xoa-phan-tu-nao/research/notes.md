# Research notes — ALG-16 · LRU Cache biết xóa phần tử nào?

Ngày: 2026-12-06. ID → `research/sources.md`. Code → `research/code/` (E1). Mọi key/giá trị (A, B, C, D) là **ví dụ giả định**.

## Ý chính
Cache có dung lượng giới hạn; khi đầy phải chọn đuổi ai. LRU (least recently used) đuổi phần tử **lâu nhất chưa được dùng**; hiệu quả khi những lần dùng gần đây dự đoán tốt lần dùng sắp tới [S1]. Cài đặt: hash map để tìm nút trong O(1) + doubly linked list giữ thứ tự mới–cũ; mỗi lần dùng, nối lại vài con trỏ để đưa nút về "mới nhất"; khi đầy bỏ nút ở phía "cũ nhất" và xoá key khỏi map [S4, E1, S3].

## Tóm tắt (mỗi ý gắn nguồn)
1. **Định nghĩa/khi nào hợp.** `functools.lru_cache` giữ tối đa `maxsize` cuộc gọi gần nhất (mặc định 128) [S1]. LRU "works best when the most recent calls are the best predictors of upcoming calls" [S1]. Giới hạn kích thước giúp cache không phình vô hạn ở tiến trình chạy lâu [S1].
2. **Ví dụ minh hoạ (giả định, E1).** Dung lượng 3: put A, B, C → [A,B,C] (cũ→mới). get A → [B,C,A]. put D (đầy) → B bị đuổi (B cũ nhất, dù A được thêm đầu tiên) → [C,A,D]. get B → None (miss). Điểm sư phạm: **A vào đầu tiên nhưng sống sót vì vừa được dùng**; LRU khác FIFO. (FIFO không được nguồn trực tiếp ở đây; chỉ nói "khác thứ tự thêm vào" từ ví dụ E1.)
3. **Vì sao cần hai cấu trúc.** Dict: tìm theo key O(1) trung bình [S3]. List/mảng: xoá/chèn ở giữa O(n) vì dịch phần tử [S3]. Doubly linked list: khi đã có con trỏ nút, tháo nó ra chỉ cần sửa `prev.next` và `next.prev` (không duyệt) [S4: code hit; E1 `_unlink`]. Map trỏ thẳng tới nút nên không phải tìm trong danh sách. Kết quả get/put là O(1) **trung bình** (phụ thuộc dict: worst case khi mọi key trùng hash là O(n); set item amortized) [S3].
4. **Python thực tế.** CPython `lru_cache` dùng dict + circular doubly linked list (bản Python thuần đọc ở S4); khi hit "move the link to the front"; khi đầy tái dùng nút cũ nhất và xoá key cũ khỏi dict [S4]. Có khoá RLock vì cập nhật danh sách không thread-safe tự thân [S4]; docs: cache thread-safe nhưng hàm có thể bị gọi >1 lần nếu hai thread cùng miss [S1]. Mặc định CPython import bản C `_lru_cache_wrapper` nếu có [S4].
5. **OrderedDict cách ngắn.** `move_to_end(key)` đưa key về cuối, `popitem(last=False)` bỏ phần tử đầu [S2]; docs có công thức LRU (TimeBoundedLRU) dùng đúng hai hàm này [S2]. E1: bản OrderedDict khớp bản dict+DLL qua 100000 thao tác ngẫu nhiên. **Không** nói OrderedDict "là" dict + DLL (docs không nói, S2).
6. **Đo hiệu quả.** `cache_info()` → hits, misses, maxsize, currsize [S1]. E1: `lru_cache(maxsize=2)` gọi 1,2,1,3 → hits=1, misses=3; 3 đuổi 2, không đuổi 1.
7. **Thực tế khác: Redis.** `allkeys-lru` đuổi key ít được dùng gần đây nhất khi vượt `maxmemory` [S5]. Nhưng Redis dùng **xấp xỉ**: lấy mẫu ngẫu nhiên vài key rồi đuổi key có thời gian không truy cập lâu nhất; lý do: LRU thật tốn thêm bộ nhớ; có thể tăng `maxmemory-samples` lên 10 để gần LRU thật [S5]. Docs coi allkeys-lru là lựa chọn mặc định tốt khi một tập con key được truy cập nhiều hơn hẳn [S5]. Dùng làm ví dụ "đời thực" an toàn vì có tài liệu chính thức.

## Sắc thái — scriptwriter KHÔNG đơn giản hoá sai
- **"O(1)" cần ngữ cảnh**: là trung bình, dựa trên dict O(1) trung bình [S3]; không phải "luôn" O(1) tuyệt đối. Tránh nói "chắc chắn O(1)". Nói "trung bình".
- **Phải cập nhật thứ tự cả khi `get`**: đọc cũng là "dùng" [E1, S4]. Hiểu lầm: chỉ put mới làm mới.
- **put key đã tồn tại** làm mới thứ tự và không đuổi ai [E1].
- **Cần cả hai cấu trúc**: dict một mình không biết ai cũ nhất theo thứ tự dùng (bản thân điều này: dict có thứ tự chèn, không thứ tự dùng; không nguồn trích trực tiếp ở đây — đừng nêu như FACT chi tiết; dùng ví dụ E1 thay). Linked list một mình thì tìm theo key O(n) [S3 gián tiếp; ALG-04 topic `array-vs-linked-list`].
- **Mảng/list có thể làm LRU** nhưng xoá giữa là O(n) [S3]; đừng nói "không thể".
- **Không phải LRU nào cũng tốt**: LRU giả định gần đây = sắp dùng lại [S1]. Redis có LFU/random/TTL cho pattern khác [S5]. Ví dụ (suy luận, không nguồn): quét tuần tự một lần qua dữ liệu lớn có thể đẩy dữ liệu nóng ra; **không có nguồn A/B trong phiên này** → không nói như sự thật, hoặc ghi rõ ví dụ giả định tự chạy (chưa có code).
- **Redis không phải LRU thật** [S5]; nói "xấp xỉ LRU". Không nêu số hiệu năng.
- **Thread-safety**: tự cài bản trong video **không thread-safe**; CPython dùng khoá [S4]. Nên nói nếu hiển thị "đưa vào production".
- **`maxsize=None` tắt LRU** [S1]; `maxsize=128` mặc định [S1]; key phải hashable [S1].
- **Ví dụ code lên màn hình**: `snippet.py` 38 dòng là bản dict+DLL đầy đủ, quá dài cho 1 frame; `snippet_short.py` (OrderedDict, 16 dòng) vừa hơn nhưng ẩn mất cơ chế dict+DLL. Đề xuất: sơ đồ (map → node, danh sách đôi) cho cơ chế + code ngắn của `get`/`_unlink`, hoặc hiển thị từng phần.

## Hiểu lầm phổ biến
- "LRU đuổi phần tử được thêm sớm nhất" (nhầm với FIFO): ví dụ A ở E1 phản bác.
- "LRU là đuổi phần tử ít được dùng nhất (đếm số lần)": đó là LFU [S5 phân biệt hai chính sách]; LRU nói về **thời điểm** dùng gần nhất.
- "`lru_cache` luôn nhanh hơn": chỉ khi cùng đối số lặp lại; hit/miss đo bằng `cache_info()` [S1].
- "Hash map giữ thứ tự dùng": không (xem trên).

## Không tìm được nguồn / bỏ
- Nguồn gốc lịch sử LRU (ai phát minh, năm): không đọc paper; không nói.
- Số liệu hit-rate, benchmark: không có nguồn; không nói.
- Tên công ty/sản phẩm dùng LRU ngoài Python và Redis docs: không nguồn; không nói.
- Cấu trúc bản C của CPython `lru_cache` chi tiết: chưa đọc `_functoolsmodule.c`; chỉ nói về bản Python tham chiếu [S4].
- Big-O của `OrderedDict.move_to_end`/`popitem`: docs không nêu (S2) → không khẳng định O(1) cho OrderedDict; chỉ nói kết quả hành vi.
- "Scan pollution" (quét một lần phá cache LRU): không nguồn A/B; bỏ hoặc ghi giả định.
- Chính sách mặc định của Redis: trang không nêu; không nói.
