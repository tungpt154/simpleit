# Script (vi) — LRU Cache biết xóa phần tử nào?

- **ID:** 2026-083-alg16-lru-cache-xoa-phan-tu-nao
- **Phiên bản:** v1 (2026-12-06)
- **Số từ (VO):** 269 từ viết (sau sửa FAIL, +2 từ ở nhịp 7) (đếm từ cách nhau bởi dấu cách trong cột VO; "O(1)", "allkeys-lru", "functools.lru_cache" tính 1 từ; chưa tính outro). **Ước lượng:** ≈ 80 s lời đọc ở ~3,3 từ/s, cộng outro ≈ 3 s. Chưa đo thật. VO có nhiều chữ viết tắt (LRU, O(1)) và 10 số đọc thành chữ nên **rủi ro vượt 82 s**: cắt theo mục "Thứ tự cắt".
- **Ý chính:** Cache đầy thì đuổi phần tử lâu nhất chưa được dùng (LRU); cài bằng hash map + danh sách liên kết đôi để get/put nhanh, trung bình O(1).
- **Mọi key/giá trị (A, B, C, D, 1, 2, 3) là ví dụ giả định** (nói ở nhịp 1, nhãn trên hình suốt video).

## Phương án hook
1. **(tình huống, chọn)** "Cache chỉ chứa được 3 phần tử và đã đầy. Phần tử mới đến, bỏ cái nào?" Nhịp 3 chứng minh bằng ví dụ chạy thật: A vào đầu tiên vẫn ở lại, B bị bỏ [E1]. Rủi ro: không có; câu hỏi được trả lời trong 30 giây đầu.
2. **(phản trực giác)** "Phần tử vào đầu tiên không phải cái bị bỏ trước." Chứng minh ở nhịp 3 (A sống sót vì vừa được đọc) [E1]. Rủi ro: lộ đáp án ngay, mất câu hỏi mở.
3. **(thực tế)** "Redis cũng có LRU, nhưng không phải LRU thật." Chứng minh ở nhịp 7 [S5]. Rủi ro: người xem chưa biết LRU; để dành làm caption.

**Chọn:** #1. Lý do: cụ thể, hiện trọn trên frame đầu (ô cache 3 chỗ, A B C), được nhịp 3 chứng minh. #2 làm caption.

## Kịch bản

Thời điểm ước lượng theo số từ cộng dồn ở ~3,3 từ/s; storyboard lấy thời điểm thật từ `vo.json`. Không hiện mã tập. Style Lemo ứng viên: `assembly-line-diagram` (theo brief; chốt sau script).

| # | Thời điểm | VO (lời đọc) | On-screen (chữ/code) | Visual gợi ý | Nhãn |
|---|---|---|---|---|---|
| 1 | 0–8s | Cache chỉ chứa được 3 phần tử và đã đầy. Phần tử mới đến, bỏ cái nào? Key A, B, C, D là ví dụ giả định. | Tiêu đề: `LRU Cache biết xóa phần tử nào?`<br>Ô cache 3 chỗ: `A` `B` `C` (đã đầy), phần tử `D` đang chờ ở ngoài<br>Nhãn: "Key A, B, C, D là ví dụ giả định" | `diagram`: băng chuyền 3 ô đầy, D đứng chờ, dấu `?` | ASSUMPTION |
| 2 | 8–16s | LRU, least recently used, bỏ phần tử lâu nhất chưa được dùng. Nó hợp khi lần dùng gần đây đoán tốt lần dùng sắp tới. | `LRU = least recently used`<br>Dòng lớn: `bỏ phần tử lâu nhất chưa được dùng`<br>Subline: "hợp khi lần dùng gần đây đoán tốt lần dùng sắp tới"<br>SourceTag: Python docs, `functools.lru_cache` | `statement`: nhãn "mới dùng" ở đầu băng chuyền, "lâu chưa dùng" ở cuối | FACT [S1] |
| 3 | 16–28s | Thêm A, B, C. Đọc A. Thêm D. Cache đầy nên bỏ B, không phải A. A vào đầu tiên nhưng vừa được đọc, mà đọc cũng là dùng. Thứ tự cũ đến mới giờ là C, A, D. | Từng bước (cũ → mới):<br>`put A  [A]`<br>`put B  [A, B]`<br>`put C  [A, B, C]`<br>`get A  [B, C, A]`<br>`put D  [C, A, D]` · bỏ `B`<br>Nhãn: "ví dụ giả định, dung lượng 3" | `steps`: băng chuyền chạy từng bước; khi `get A`, A nhảy về đầu "mới dùng"; khi `put D`, B rơi khỏi cuối "lâu chưa dùng" | FACT [E1] |
| 4 | 28–39s | Làm sao nhanh? Hash map tìm node theo key, trung bình O(1). Danh sách liên kết đôi giữ thứ tự cũ đến mới. Có node trong tay, tháo ra chỉ cần sửa hai con trỏ, không phải duyệt. | Sơ đồ: cột `map` (`A`, `C`, `D` → mũi tên tới node) + dãy node nối hai chiều `head ⇄ C ⇄ A ⇄ D ⇄ tail`<br>Nhãn: `map: tìm theo key, trung bình O(1)` · `danh sách đôi: giữ thứ tự cũ → mới`<br>Cảnh tháo node: hai mũi tên `prev.next`, `next.prev` được nối lại, node bị bỏ ra | `diagram`: map trỏ thẳng vào node; hoạt hoạ tháo node A khỏi giữa rồi chỉ thấy hai con trỏ đổi | FACT [S3, S4, E1] |
| 5 | 39–48s | Mỗi lần get, đưa node về phía mới nhất. Khi đầy, bỏ node phía cũ nhất và xóa key khỏi map. Thêm key đã có chỉ làm mới, không bỏ ai. | Code (xem mục "Code trên màn hình"): `get` và `_unlink`<br>Chú thích: `get` cũng làm mới thứ tự · `put` key đã có: làm mới, không bỏ ai<br>Nhãn trên hình (bắt buộc): "trích từ lớp LRU tự cài" | `code`: 8 dòng, highlight `_unlink(n); _push(n)`; sơ đồ nhỏ nhắc node đi về phía mới | FACT [S4, E1] |
| 6 | 48–58s | Bản Python thuần của functools.lru_cache cũng dùng dict và danh sách liên kết đôi. Với maxsize 2, gọi 1, 2, 1, 3, 2, 1 cho 1 hit và 5 miss. | Dòng: `lru_cache(maxsize=2)` · gọi `1, 2, 1, 3, 2, 1`<br>Kết quả: `CacheInfo(hits=1, misses=5, maxsize=2, currsize=2)`<br>Chú thích: "hit = lấy từ cache · miss = không có trong cache"<br>SourceTag: `Lib/functools.py` (bản Python thuần), Python docs 3.15.2<br>Nhãn nhỏ: "kết quả chạy trên Python 3.9.6" | `code`/`statement`: chuỗi 6 lời gọi, mỗi lời gọi gắn nhãn hit hoặc miss; kết quả `CacheInfo` hiện cuối | FACT [S1, S4, E1] |
| 7 | 58–66s | Redis có allkeys-lru, nhưng chỉ xấp xỉ LRU: lấy mẫu ngẫu nhiên vài key rồi bỏ key lâu nhất chưa truy cập trong mẫu, vì LRU thật tốn thêm bộ nhớ. | Dòng lớn: `allkeys-lru = xấp xỉ LRU`<br>Subline: "lấy mẫu ngẫu nhiên vài key, bỏ key lâu nhất chưa truy cập trong mẫu" · "LRU thật tốn thêm bộ nhớ"<br>SourceTag: Redis docs, Key eviction | `statement`: nhiều key, vài key được khoanh mẫu, một key bị bỏ | FACT [S5] |
| 8 | 66–73s | Lưu ý: O(1) là trung bình, vì dựa vào dict. Bản tự cài này chưa an toàn khi nhiều thread cùng dùng. | `O(1) trung bình (phụ thuộc dict)`<br>`bản tự cài: không thread-safe`<br>Subline: "Bản Python thuần của lru_cache dùng khóa (RLock) khi cập nhật danh sách" | `statement`: hai cảnh báo, biểu tượng ổ khóa ở dòng thứ hai | FACT [S3, S4] |
| 9 | 73–81s | Tóm lại: LRU bỏ phần tử lâu chưa dùng nhất. Hash map cộng danh sách liên kết đôi giúp get và put nhanh, trung bình O(1). | Dòng lớn: `LRU = bỏ phần tử lâu chưa dùng nhất`<br>`hash map + danh sách liên kết đôi → get/put O(1) trung bình` | `takeaway` | FACT [S1, S3, S4, E1] |

Nhãn: `FACT [S#]` · `OPINION` · `EXPERIENCE` · `ASSUMPTION` · `[UNVERIFIED]`. Tập này không có OPINION, EXPERIENCE hay UNVERIFIED.

Câu outro cố định do `render.py` tự thêm sau nhịp 9, không nằm trong bảng.

## Thứ tự cắt nếu `vo.json` > 82 s (chỉ xoá/rút ngắn, không thêm khẳng định)
1. Nhịp 7: rút còn "Redis có allkeys-lru, nhưng chỉ xấp xỉ LRU: lấy mẫu ngẫu nhiên vài key." (giữ phần còn lại trên hình).
2. Nhịp 6: bỏ vế "Bản Python thuần của functools.lru_cache cũng dùng dict và danh sách liên kết đôi." khỏi VO (giữ SourceTag trên hình).
3. Nhịp 2: bỏ câu "Nó hợp khi lần dùng gần đây đoán tốt lần dùng sắp tới." khỏi VO (giữ subline trên hình).
4. Nhịp 8: bỏ "vì dựa vào dict".
Không cắt: "ví dụ giả định" (nhịp 1), "xấp xỉ" (nhịp 7), "trung bình" (nhịp 4, 8, 9), "chưa an toàn khi nhiều thread" (nhịp 8), "get cũng làm mới" và "thêm key đã có chỉ làm mới, không bỏ ai" (nhịp 5).

## Code trên màn hình
**Lựa chọn:** sơ đồ cho cơ chế (nhịp 4) + một khung code ngắn gồm `_unlink` và `get` lấy **nguyên văn** từ `research/code/snippet.py` dòng 12–13 và 20–25 (8 dòng). Lý do: `snippet.py` 38 dòng quá dài cho một khung; `snippet_short.py` (OrderedDict) vừa khung nhưng giấu mất cơ chế map + danh sách đôi, đúng thứ tập này giải thích, và docs OrderedDict không mô tả cấu trúc bên trong [S2]. Hai hàm chọn là hai chỗ chứa ý chính: tháo nút chỉ sửa hai con trỏ, và `get` cũng làm mới thứ tự.

Lưu ý bố cục: dòng `n.prev.next, n.next.prev = n.next, n.prev` dài 49 ký tự kể cả thụt lề (vượt ~27–34 ký tự/dòng của khung 720 px): storyboard giảm cỡ chữ hoặc bỏ thụt lề `class` (cắt thụt lề chung, **không sửa nội dung dòng**). Các dòng khác ≤ 38 ký tự.

```python
    def _unlink(self, n):
        n.prev.next, n.next.prev = n.next, n.prev

    def get(self, k):
        n = self.map.get(k)
        if n is None:
            return None
        self._unlink(n); self._push(n)
        return n.v
```

Bản chạy được đầy đủ: `research/code/snippet.py` (Python 3.9.6; `lru_demo.py` có assert) [E1]. Đoạn trên là trích nguyên văn, không chạy riêng; cần `_push` và `map` của lớp `LRU` đầy đủ (ghi trên hình: "trích từ lớp LRU tự cài").

Số trên hình (mọi số từ `research/code/output.txt` [E1]):
- `put A ['A']` · `put B ['A', 'B']` · `put C ['A', 'B', 'C']` · `get A ['B', 'C', 'A']` · `put D ['C', 'A', 'D']`, bỏ `B`.
- `get B` → `None` (miss), sau đó `get C` → `['A', 'D', 'C']` (nếu dùng thêm; không nằm trong VO).
- `lru_cache(maxsize=2)`: `CacheInfo(hits=1, misses=5, maxsize=2, currsize=2)`. Chuỗi gọi `1, 2, 1, 3, 2, 1`: lần lượt miss, miss, hit, miss, miss, miss (theo vết tay, khớp tổng 1 hit / 5 miss; chưa có nhật ký từng lời gọi trong `output.txt`, **fact-checker nên chạy lại**).

Bỏ khỏi hình/VO: lịch sử/nguồn gốc LRU, benchmark, hit-rate, "scan pollution", tên công ty/sản phẩm ngoài Python và Redis, so sánh Big-O của OrderedDict, cụm "OrderedDict là dict + linked list", mã C của `lru_cache`, mọi khẳng định "luôn O(1)".

## Takeaway (1 câu)
LRU bỏ phần tử lâu nhất chưa được dùng; hash map cộng danh sách liên kết đôi giúp get/put nhanh, trung bình O(1).

## Ghi chú cho TTS
Xem `pronunciation.tsv` (chưa nghe thử, đánh dấu `ear?`). Cần kiểm `tts_text` ở nhịp 1 (3 phần tử), nhịp 4 và 8-9 (O(1)), nhịp 6 (functools.lru_cache, maxsize, chuỗi 1, 2, 1, 3, 2, 1), nhịp 7 (allkeys-lru, Redis, LRU).

## Ghi chú cho fact-checker
- **Nhịp 2** "hợp khi lần dùng gần đây đoán tốt lần dùng sắp tới": S1 ("works best when the most recent calls are the best predictors of upcoming calls"). Định nghĩa "bỏ phần tử lâu nhất chưa được dùng" (least recently used) khớp tên S1/S5.
- **Nhịp 3**: toàn bộ từ E1 (`output.txt`); A "vừa được đọc" nên sống sót. Không nói "khác FIFO" trong VO; chỉ hiển thị kết quả.
- **Nhịp 4**: "map tìm theo key, trung bình O(1)" [S3: dict get/set O(1), là thời gian trung bình]. "Tháo ra chỉ cần sửa hai con trỏ, không phải duyệt" dựa S4 (code move link sửa vài con trỏ) và E1 `_unlink`; không có sách giáo khoa hạng A/B đọc được (xem sources "Đã thử nhưng không dùng"). Cụm "có node trong tay" là điều kiện quan trọng (map trỏ thẳng tới node). Danh sách đôi **có** head/tail giả (sentinel) trong bản E1; sơ đồ vẽ `head`/`tail` khớp E1.
- **Nhịp 5**: "get cũng làm mới", "put key đã có: làm mới, không bỏ ai" [E1: `update-refresh ok`]. "Khi đầy, bỏ node phía cũ nhất và xóa key khỏi map" [E1 `put`, S4 `del cache[oldkey]`].
- **Nhịp 6**: VO nói "bản Python thuần của functools.lru_cache cũng dùng dict và danh sách liên kết đôi" [S4: `cache = {}`, circular doubly linked list]. **Không** nói bản C (chưa đọc `_functoolsmodule.c`); mặc định CPython dùng bản C nếu có [S4], trên hình chỉ ghi "bản Python thuần". `CacheInfo(hits=1, misses=5, ...)` [E1]; cần xác nhận chuỗi `1, 2, 1, 3, 2, 1` trùng chuỗi gọi trong `lru_demo.py` (notes ghi "1,2,1,3,2,1", sources ghi "1,2,1,3 rồi 2,1"). Chú thích "hit = lấy từ cache · miss = không có trong cache" là diễn đạt mới, suy từ S1 (`cache_info()`: hits, misses).
- **Nhịp 7**: S5 nguyên văn "approximation… samples a small number of keys at random and then evicts the ones with the longest time since last access"; "does not use a true LRU… because it costs more memory". VO "bỏ key lâu nhất chưa truy cập trong mẫu" khớp "evicts the ones with the longest time since last access" (của các key đã lấy mẫu). Không nêu chính sách mặc định, số mẫu, hay hiệu năng.
- **Nhịp 8**: "O(1) trung bình, dựa dict" [S3]. "Chưa an toàn khi nhiều thread": bản tự cài không có khóa (E1); CPython dùng `RLock` "because linkedlist updates aren't threadsafe" [S4]. Subline chỉ nói bản Python thuần của lru_cache dùng RLock [S4]; không khẳng định bản C hay "CPython" nói chung (đã sửa sau FAIL).
- **Không nói**: "luôn O(1)", "OrderedDict là dict + linked list", "LRU luôn tốt", lịch sử, số liệu hiệu năng.
- **[UNVERIFIED]:** không có.

## Sửa sau FAIL (2026-12-06, v1.1; chỉ đúng-hoá/làm mềm, không thêm khẳng định mới)
- **M1, nhịp 8, subline:** "CPython dùng khóa khi cập nhật danh sách" → "Bản Python thuần của lru_cache dùng khóa (RLock) khi cập nhật danh sách" [S4]. VO nhịp 8 không nhắc CPython/khóa nên không đổi.
- **m1, nhịp 5, On-screen:** thêm nhãn bắt buộc trên hình "trích từ lớp LRU tự cài".
- **m2, nhịp 6, On-screen:** SourceTag "CPython `Lib/functools.py` (bản Python thuần), Python docs" → "`Lib/functools.py` (bản Python thuần), Python docs 3.15.2"; thêm nhãn nhỏ "kết quả chạy trên Python 3.9.6". Bỏ chữ "CPython" ở nhịp này. VO không đổi.
- **m3, nhịp 7, VO + On-screen:** "bỏ key lâu nhất chưa truy cập" → "bỏ key lâu nhất chưa truy cập trong mẫu" (VO và subline), khớp S5. Cập nhật ghi chú fact-checker nhịp 7 và 8. Thứ tự cắt mục 1 (rút nhịp 7) vẫn không làm mất ý "mẫu".
- **Rà thêm:** nhịp 6 VO chỉ nói "Bản Python thuần", nhịp 4 đã có "trung bình", nhịp 8 VO đã có "bản tự cài": không có chỗ nói quá khác. Không còn chữ "CPython" nào trong On-screen/VO (chỉ còn trong ghi chú fact-checker để nói rõ không khẳng định).
- Số từ VO: 267 → 269 (+2 "trong mẫu"). Chưa đo thật; `pronunciation.tsv` không đổi. Chưa chạy TTS. `status.yaml` giữ `gates.fact_check: failed`, chờ fact-check delta.
