# Fact-check — 2026-083-alg16-lru-cache-xoa-phan-tu-nao

- **Script đã kiểm:** script.vi.md (v1, 2026-12-06)
- **Người/agent kiểm:** fact-checker (độc lập với người viết)
- **Ngày:** 2026-12-06
- **Kết quả:** **passed** sau delta lần 2 (2026-12-06; lần 1 failed: 0 blocker, 1 major M1, 3 minor, xem cuối file).

Nguồn đã **tự mở lại** ngày 2026-12-06 (tải bằng curl vào `/tmp/fc83`, đọc bằng `python3 -I`): S1 (docs functools), S3 (time-complexity), S4 (`Lib/functools.py` nhánh main, đọc `_lru_cache_wrapper` dòng 586-720), S5 (Redis Key eviction). S2 (OrderedDict) không dùng trong VO/hình nên không mở lại. Mã C `_functoolsmodule.c` không ai đọc (script cũng không khẳng định gì về nó, trừ M1).

## Khẳng định

V = verified, P = partially, U = unsupported, W = wrong.

| # | Khẳng định | Vị trí | Loại | Nguồn | Verdict | Mức độ | Đề xuất |
|---|---|---|---|---|---|---|---|
| 1 | "Cache chỉ chứa được 3 phần tử và đã đầy. Phần tử mới đến, bỏ cái nào?" + nhãn "Key A, B, C, D là ví dụ giả định" | nhịp 1 | ASSUMPTION (hook) | E1 | V | — | Hook được nhịp 3 chứng minh (A ở lại, B bị bỏ). Nhãn giả định có ở VO và hình. |
| 2 | "LRU, least recently used, bỏ phần tử lâu nhất chưa được dùng" | nhịp 2 | FACT | S1, S5 | V | — | S1/S5: "least recently used". Khớp. |
| 3 | "Nó hợp khi lần dùng gần đây đoán tốt lần dùng sắp tới" | nhịp 2 | FACT | S1 | V | — | S1 mở lại: "works best when the most recent calls are the best predictors of upcoming calls". |
| 4 | Thêm A,B,C; đọc A; thêm D; bỏ B, không phải A; thứ tự cũ→mới `[A]`,`[A,B]`,`[A,B,C]`,`[B,C,A]`,`[C,A,D]` | nhịp 3 | FACT | E1 | V | — | Chạy lại `lru_demo.py`: output khớp từng dòng `output.txt` (put A..put D evict=B). "Đọc cũng là dùng" là hệ quả của ví dụ. |
| 5 | "Hash map tìm node theo key, trung bình O(1)" | nhịp 4 | FACT | S3 | V | — | S3: thời gian dict là average-case, giả định hash đủ tốt; worst case O(n). VO có chữ "trung bình". |
| 6 | "Danh sách liên kết đôi giữ thứ tự cũ đến mới" | nhịp 4 | FACT | E1 | V | — | Đúng theo `lru_demo.py` (`head <-> oldest ... newest <-> tail`). |
| 7 | "Có node trong tay, tháo ra chỉ cần sửa hai con trỏ, không phải duyệt" | nhịp 4 | FACT | S4, E1 | V (có ghi chú) | — | Đúng với `_unlink` (E1: 1 dòng, hai phép gán `prev.next`, `next.prev`). S4 hit cũng chỉ gán vài con trỏ, không duyệt. Không có sách hạng A/B, nhưng đây là mã tự chạy nên đủ. Điều kiện "có node trong tay" đã nêu. Lưu ý chỉ nói "tháo"; việc đưa về cuối cần thêm `_push` (nhịp 5 nói đúng). |
| 8 | Sơ đồ `head ⇄ C ⇄ A ⇄ D ⇄ tail`, map `A, C, D` | nhịp 4 | FACT | E1 | V | — | Khớp trạng thái sau `put D` và sentinel head/tail trong `lru_demo.py`/`snippet.py`. Sơ đồ có sentinel nên khác bản `functools.py` (một `root` vòng tròn); VO không nói chúng giống nhau. |
| 9 | "Mỗi lần get, đưa node về phía mới nhất. Khi đầy, bỏ node phía cũ nhất và xóa key khỏi map. Thêm key đã có chỉ làm mới, không bỏ ai." | nhịp 5 | FACT | E1, S4 | V | — | `update-refresh ok ['x','z']` trong output (put x đã có không đuổi ai; put z đuổi y). S4 `del cache[oldkey]`. |
| 10 | Khung code `_unlink` + `get` (8 dòng) | nhịp 5, code | code | E1 | V | minor m1 | Khớp nguyên văn `snippet.py` dòng 12-13 và 20-25 (đã đối chiếu số dòng). `snippet_check.py` chạy: `snippet ok: ['A','C','D']`. Đây là đoạn trích: hình phải ghi "trích từ lớp LRU tự cài" (`_push` và `map` không có trong khung). |
| 11 | "Bản Python thuần của functools.lru_cache cũng dùng dict và danh sách liên kết đôi" | nhịp 6 | FACT | S4 | V | — | S4 mở lại: `cache = {}` (dòng ~) và `root = []  # root of the circular doubly linked list` (dòng 601). VO nói "bản Python thuần", không nói bản C. Đúng mức. |
| 12 | "maxsize 2, gọi 1, 2, 1, 3, 2, 1 cho 1 hit và 5 miss" / `CacheInfo(hits=1, misses=5, maxsize=2, currsize=2)` | nhịp 6 | FACT | E1, S1 | V | minor m2 | Chạy lại và ghi vết từng lời gọi: 1 miss, 2 miss, 1 hit, 3 miss, 2 miss, 1 miss; kết quả `CacheInfo(hits=1, misses=5, maxsize=2, currsize=2)`. Khớp `lru_demo.py` (`sq(1); sq(2); sq(1); sq(3)`, rồi `sq(2)`, rồi `sq(1)`) và `output.txt`. Chuỗi trong notes (1,2,1,3,2,1) đúng; câu "1,2,1,3 rồi 2,1" ở sources chỉ là cách chép khác, cùng chuỗi, không mâu thuẫn. Xem m2 về nhãn phiên bản. |
| 13 | "hit = lấy từ cache · miss = không có trong cache" | nhịp 6 | FACT (diễn đạt) | S1 | V | — | S1 `cache_info()` trả hits, misses. Diễn đạt đúng nghĩa; nhãn từng lời gọi hit/miss trên hình phải đúng vết ở dòng 12 (miss, miss, hit, miss, miss, miss). |
| 14 | "Redis có allkeys-lru, nhưng chỉ xấp xỉ LRU: lấy mẫu ngẫu nhiên vài key rồi bỏ key lâu nhất chưa truy cập, vì LRU thật tốn thêm bộ nhớ" | nhịp 7 | FACT | S5 | V | minor m3 | S5 mở lại: "uses an approximation… samples a small number of keys at random and then evicts the ones with the longest time since last access"; "The reason Redis does not use a true LRU implementation is because it costs more memory." Không nêu số mẫu, mặc định, hiệu năng (đúng). Xem m3 về "trong mẫu". |
| 15 | "O(1) là trung bình, vì dựa vào dict" | nhịp 8 | FACT | S3 | V | — | S3 average-case. |
| 16 | "Bản tự cài này chưa an toàn khi nhiều thread cùng dùng" | nhịp 8 | FACT | E1, S4 | V | — | `lru_demo.py`/`snippet.py` không có khóa; S4 nói lý do dùng RLock: "because linkedlist updates aren't threadsafe". Không nói rằng `functools.lru_cache` không an toàn (S1 nói thread-safe). Đúng. |
| 17 | Subline "CPython dùng khóa khi cập nhật danh sách" | nhịp 8 | FACT | S4 | **P** | **MAJOR M1** | Chỉ bản Python thuần (`Lib/functools.py`) có `lock = RLock()`. Chính S4 (dòng 720) cho thấy CPython mặc định `from _functools import _lru_cache_wrapper` (bản C) nếu có, và script/notes thừa nhận chưa đọc mã C. Câu chung chung "CPython dùng khóa" khiến người xem hiểu bản chạy thật dùng RLock như thế: không có bằng chứng. Sửa: "bản Python thuần của lru_cache dùng RLock khi cập nhật danh sách" hoặc bỏ subline. |
| 18 | Takeaway: "LRU bỏ phần tử lâu chưa dùng nhất. Hash map + danh sách liên kết đôi giúp get/put nhanh, trung bình O(1)" | nhịp 9 | FACT | S1, S3, S4, E1 | V | — | Có "trung bình", không "luôn O(1)". |
| 19 | Tiêu đề "LRU Cache biết xóa phần tử nào?" | tiêu đề | — | — | V | — | Nội dung trả lời đúng câu hỏi. Không clickbait. |
| 20 | Không có OPINION/EXPERIENCE/UNVERIFIED | toàn script | — | — | V | — | Đúng. "Hợp khi…" là S1 nguyên ý. |

## Soi theo yêu cầu

1. **Chuỗi lru_cache:** đã chạy lại bằng `python3 -I`; vết từng lời gọi và `CacheInfo` ở dòng 12. Chuỗi trong `lru_demo.py` = `1,2,1,3,2,1`. Không lệch.
2. **"Sửa hai con trỏ":** verified bằng E1 (dòng 7).
3. **Nhịp 6:** chỉ nói bản Python thuần; không nói bản C. Chú thích hit/miss đúng.
4. **Redis:** bám S5; không nêu số mẫu/mặc định. Đạt.
5. **"O(1) trung bình" / "chưa an toàn nhiều thread":** đạt (dòng 15, 16). Nhưng subline "CPython dùng khóa" là M1.
6. **Sơ đồ sentinel và khung code:** khớp code; cần nhãn "trích từ lớp LRU tự cài" (m1).
7. **Số trên hình:** put/get/bỏ B/`[C,A,D]` khớp `output.txt` (đã chạy lại, output giống từng dòng).

## Code
- File: `research/code/lru_demo.py`, `snippet.py`, `snippet_check.py` · Môi trường: Python 3.9.6, macOS arm64, `python3 -I` · Kết quả: output trùng `output.txt` (assert qua, differential test 5×20000 OK, `CacheInfo(hits=1, misses=5, maxsize=2, currsize=2)`); `snippet ok: ['A','C','D']` · Khớp lời nói: có.
- Khung code nhịp 5 là trích nguyên văn `snippet.py` 12-13, 20-25.

## Hook & tiêu đề
- Được nội dung chứng minh: có. Hook #1 trả lời ở nhịp 3.

## Bảo mật, PII, ẩn danh
- [x] Không có thông tin nhạy cảm / PII (chỉ Python, Redis, key giả định).
- [x] Không có EXPERIENCE; checklist ẩn danh không áp dụng.
- [x] Không phải nội dung SEC.

## Lỗi cần sửa

- **M1 (major, nhịp 8):** subline "CPython dùng khóa khi cập nhật danh sách" → "Bản Python thuần của lru_cache dùng khóa (RLock) khi cập nhật danh sách" (hoặc xoá). Nguồn S4 dòng 600/720.
- **m1 (minor, nhịp 5):** hình khung code ghi rõ "trích từ lớp LRU tự cài" (script đã dự định; kiểm ở storyboard/QA).
- **m2 (minor, nhịp 6):** ghi trên hình/SourceTag phiên bản chạy (Python 3.9.6 cho `CacheInfo`; docs 3.15.2) hoặc bỏ nếu không cần. Hành vi LRU là như nhau, chỉ để nhãn chặt.
- **m3 (minor, nhịp 7):** "bỏ key lâu nhất chưa truy cập" nên hiểu là trong mẫu đã lấy; nên nói "trong mẫu" (S5: "samples… then evicts the ones with the longest time since last access"). Hiện có thể bị hiểu là key lâu nhất toàn bộ.

Ghi chú không phải lỗi sự thật: tổng VO đếm lại là 267 từ, khớp script; tổng ước lượng ≈ 84 s cả outro vượt mục tiêu ≤ 82 s lời đọc khi đo thật, script đã có thứ tự cắt (không thêm khẳng định). Cần đo `vo.json` ở bước sau.

## Tổng kết
- Blocker: 0 · Major: 1 · Minor: 3

## Delta lần 2 (2026-12-06) sau mục "Sửa sau FAIL" (v1.1)

Mở lại nguồn (curl vào `/tmp/fc83b`): `Lib/functools.py` (main) và Redis Key eviction (S5). Chạy lại `lru_demo.py` bằng `python3 -I`: diff với `output.txt` trống (SAME); `snippet_check.py`: `snippet ok: ['A','C','D']`.

| Mục | Kết quả |
|---|---|
| M1, nhịp 8 subline "Bản Python thuần của lru_cache dùng khóa (RLock)…" | V. `_lru_cache_wrapper` (dòng 586) có `lock = RLock()  # because linkedlist updates aren't threadsafe` (dòng 600), `root` vòng tròn doubly linked list (601), `cache = {}` (595). Dòng 720 `from _functools import _lru_cache_wrapper` (bản C) vẫn tồn tại nhưng subline đã giới hạn "bản Python thuần", không còn nói CPython. VO nhịp 8 "bản tự cài chưa an toàn" đúng (E1 không có khóa). Đóng. |
| m1, nhịp 5 nhãn "trích từ lớp LRU tự cài" | Có trong On-screen. Đóng (QA kiểm trên frame). |
| m2, nhịp 6 nhãn phiên bản | Có "Python docs 3.15.2" và "kết quả chạy trên Python 3.9.6"; không còn chữ CPython. Kết quả `CacheInfo(hits=1, misses=5, ...)` vẫn khớp output. Đóng. |
| m3, nhịp 7 "trong mẫu" | V theo S5: "samples a small number of keys at random and then evicts the ones with the longest time since last access"; "does not use a true LRU ... because it costs more memory". Ghi chú nhỏ, không phải lỗi: S5 còn nói từ Redis 3.0 có thêm pool ứng viên; VO là bản đơn giản hoá không thành sai, vì nói "xấp xỉ" và không khẳng định thuật toán đầy đủ. |
| Rà toàn script | Không còn chỗ nói quá: "trung bình" ở nhịp 4, 8, 9; "ví dụ giả định" nhịp 1; không có "luôn O(1)"; không có PII/SEC/EXPERIENCE. |

**Kết quả delta: passed.** Blocker 0, major 0. Lưu ý chuyển tiếp: đo `vo.json` (rủi ro vượt 82 s), theo "Thứ tự cắt" của script.

## Delta chữ trên hình (2026-12-06, video đã dựng)

Đối chiếu storyboard N1–N12, `video/onscreen.json`, mọi chuỗi trong `video/film.js`. Chạy lại bằng `python3 -I`: `lru_demo.py` diff `output.txt` = SAME; `snippet_check.py` = `snippet ok: ['A','C','D']`; tự chạy `functools.lru_cache(maxsize=2)` với 1,2,1,3,2,1 và mô phỏng OrderedDict (không đọc từ onscreen.json).

| # | Chữ/hình | Verdict | Ghi chú |
|---|---|---|---|
| N1 | `CACHE: 3 CHỖ, ĐÃ ĐẦY` | V | Khớp script nhịp 1 (3 phần tử, đã đầy). |
| N2 | `D đang chờ` | V | Script: "phần tử D đang chờ ở ngoài". |
| N3 | `?` | V | Hình hoá câu hỏi. |
| N4 | Tên trạm LUẬT LRU, CHẠY THỬ, VÌ SAO NHANH, CODE, TRONG PYTHON, REDIS, LƯU Ý, TÓM LẠI | V | Chỉ là nhãn mục. "VÌ SAO NHANH" không kèm benchmark/so sánh; nội dung dưới nó là map O(1) trung bình + tháo node sửa hai con trỏ, khớp VO "Làm sao nhanh?". "TRONG PYTHON" đi với nội dung chỉ nói "Lib/functools.py (bản Python thuần)", không nói bản C/CPython. Số 2–9 là số nhịp. |
| N5 | chip `lâu chưa dùng` / `mới dùng` | V | Script nhịp 2; hướng đúng (cũ nhất bị bỏ, vừa dùng ở đầu mới). |
| N6 | `head`, `tail`, A, C, D | V | Khớp sentinel `snippet.py`; thứ tự C, A, D khớp output nhịp 3. |
| N7 | Code 10 dòng (8 dòng code + 1 dòng trống + ngắt) | V | So `onscreen.json` với `snippet.py` dòng 12-13, 20-25: bỏ 4 dấu cách thụt chung, không đổi ký tự nào. Chỉ khác là dòng `n.prev.next, n.next.prev = n.next, n.prev` ngắt sau `=`, có ↩ vẽ bằng nét, đúng là ngắt hiển thị. Nhãn "trích từ lớp LRU tự cài" có. Highlight `_unlink(n); self._push(n)` đúng dòng get. |
| N8 | Băng A B C nhịp 5 | V (minh hoạ) | Trạng thái [A,B,C] -> [B,C,A] -> [C,A] -> [A,C]: minh hoạ get làm mới, bỏ node cũ nhất, put key có sẵn làm mới. Không có chữ nào nhận là ví dụ nhịp 3. Gợi ý (minor, tuỳ chọn): trạng thái 2 phần tử sau khi bỏ B mà chưa thêm D hơi lệch với "đầy rồi mới bỏ"; không sai vì băng chỉ minh hoạ. |
| N9 | hit/miss: 1 miss, 2 miss, 1 hit, 3 miss, 2 miss, 1 miss | V | Tự chạy: [(1,miss),(2,miss),(1,hit),(3,miss),(2,miss),(1,miss)], `CacheInfo(hits=1, misses=5, maxsize=2, currsize=2)`. Khớp onscreen.json và VO. |
| N10 | thứ tự [1], [1,2], [2,1], [1,3], [3,2], [2,1]; bỏ 2, 1, 3 | V | Mô phỏng OrderedDict tự chạy ra đúng chuỗi và thùng bị bỏ (2, 1, 3). Hành vi LRU của `lru_cache` cho cùng chuỗi hit/miss; hiển thị là mô hình thứ tự, không khẳng định cấu trúc nội bộ bản C. |
| N11 | Lưới 12 thùng, thanh dài = lâu chưa truy cập, 4 thùng khoanh mẫu | V (minh hoạ) | `film.js`: IDLE, SAMPLE=[1,4,6,10] (idle .55/.70/.85/.60); thùng bị bỏ là chỉ số 6 (.85) = lâu nhất TRONG MẪU; thùng lâu nhất toàn bộ (chỉ số 8, 1.0) không thuộc mẫu nên ở lại. Khớp S5 và nhãn "trong mẫu", "xấp xỉ" trên tiêu đề. Minor m4: lưới không có chữ "minh hoạ"; người xem có thể hiểu 12/4 là số thật. Đề xuất (không bắt buộc): thêm "số thùng chỉ để minh hoạ". Redis không có số này trên hình. |
| N12 | Hai thợ giật một thùng + ổ khoá | V | Đi với "bản tự cài: không thread-safe" và subline "Bản Python thuần của lru_cache dùng khóa (RLock) khi cập nhật danh sách" [S4 `lock = RLock()`]. Không có chữ "CPython" nào trong `film.js`/`onscreen.json` (grep). Khoá vẽ ở dòng chú về bản Python thuần, không gắn với bản tự cài. |
| Sơ đồ | `head ⇄ C ⇄ A ⇄ D ⇄ tail` | V | Khớp code (sentinel, push về phía tail) và output `['C','A','D']`. |
| Rà chữ khác | tiêu đề, subline nhịp 2, 3 (cả `· bỏ B`), 4, 5, 6 (CacheInfo, chú thích, SourceTag, nhãn 3.9.6), 7, 8, 9, outro, "Giọng đọc tạo bằng TTS (AI)" | V | Khớp script; có "trung bình", "ví dụ giả định", "xấp xỉ", "trong mẫu"; không "luôn O(1)", không benchmark, không PII/SEC. |

Kết quả delta chữ trên hình: **passed**. Blocker 0, major 0, minor 1 (m4, tuỳ chọn). `gates.fact_check` giữ `passed`. Không sửa video.

## Delta chữ trên hình (lần 2) (2026-12-06, sau sửa bố cục)

Chạy lại bằng `python3 -I` (Python 3.9.6): `lru_demo.py` diff `output.txt` = SAME; `snippet_check.py` diff `snippet_output.txt` = SAME (`snippet ok: ['A','C','D']`); `snippet_short_check.py` diff = SAME (`short ok: ['C','A','D']`). Lưu ý: `*_check.py` chỉ chạy được khi cwd là `research/code/` (đọc file tương đối); không phải lỗi nội dung. Rà mọi chuỗi trong `video/film.js` và `onscreen.json`: không có "CPython" (grep = 0).

| # | Chữ/hình | Verdict | Ghi chú |
|---|---|---|---|
| N13 | `số thùng chỉ để minh hoạ` (film.js dòng 355, hiện cùng `thanh dài = lâu chưa truy cập` tại K.b7_lay+0.2) | V | Đủ để không hiểu 12 thùng/4 mẫu là số thật của Redis: hiện sớm từ lúc "lấy mẫu", nằm dưới lưới, cùng khối nhãn. Khớp S5 (S5 nêu `maxsize-samples` ví dụ 5/10, hình không nêu số Redis nào) và các nhãn `allkeys-lru = xấp xỉ LRU`, `bỏ key lâu nhất chưa truy cập trong mẫu`. Thùng bị bỏ (chỉ số 6, .85) vẫn là lâu nhất trong mẫu, không phải toàn bộ (chỉ số 8). Chữ chỉ có trong storyboard, không trong script; chấp nhận được vì là nhãn làm rõ, không thêm khẳng định. m4 đóng. |
| N14 | Khung 6 ô nét đứt không chữ (`xs` 6 vị trí, nhịp 6) | V | Đúng 6 ô; thẻ lời gọi `ON.calls` = 1,2,1,3,2,1 (6 phần tử), hit/miss: miss, miss, hit, miss, miss, miss = 1 hit, 5 miss, khớp `CacheInfo(hits=1, misses=5, maxsize=2, currsize=2)` trong output. Không có chữ trong khung. |
| Nhãn phiên bản | `kết quả chạy trên Python 3.9.6` (dòng 336, hiện từ K.b6_goi-0.1) | V | Khớp môi trường chạy thật (Python 3.9.6) và `output.txt`. Đi cùng `Python docs 3.15.2` (S: docs) và `Lib/functools.py (bản Python thuần)`: tách rõ phiên bản chạy với phiên bản docs. Không bị hiểu là hành vi riêng 3.9.6. |
| Rà toàn bộ chuỗi | tất cả chuỗi vẽ trong film.js, onscreen.json | V | Mọi chuỗi trùng bảng "Chữ trên màn hình"/storyboard, script, hoặc outro cố định do `render.py` thêm (`Follow kênh và ấn thích`, `Giọng đọc tạo bằng TTS (AI)`). `def levels(n, fanout):` ở film.js dòng 461 chỉ nằm trong chuỗi mẫu nạp font (`document.fonts.load`), không được vẽ. Cụm "để không bỏ lỡ video mới!" là dòng outro cố định, không phải khẳng định kỹ thuật. Không "CPython" chung chung, không "luôn O(1)", không benchmark/PII/SEC. |

Kết quả: **passed**. Blocker 0, major 0, minor 0 mới. `gates.fact_check` giữ `passed`. Không sửa video.
