# Fact-check — 2026-071-alg04-array-va-linked-list-chon-sai

- **Script đã kiểm:** script.vi.md (v1, 2026-12-06)
- **Người/agent kiểm:** fact-checker (độc lập với người viết)
- **Ngày:** 2026-12-06
- **Kết quả (v1):** **failed** (0 blocker, **1 major**, 4 minor, 2 nit). Major chỉ là một chú thích số liệu ở nhịp 5, sửa một dòng là xong; kiểm lại đúng nhịp 5 rồi pass.

Nguồn đã **tự mở lại** ngày 2026-12-06: S2 (không mở lại toàn trang; trích đã đối chiếu qua S5), S3 (docs.python.org time-complexity), S4 (collections), S5 (CPython `listobject.c` main, tải raw và grep), S6 (OpenJDK `LinkedList.java`, tải raw và grep), S8 (Rust docs). S1 (MIT 6.006 lec2) không mở lại: chỉ dùng cho bảng worst-case cơ bản, đã dùng ở tập 070 (đã fact-check). S7 (Javadoc) không mở lại, nội dung khớp `node(index)` của S6 (đã đọc code).

## Khẳng định

V = verified, P = partially, U = unsupported, W = wrong.

| # | Khẳng định (nguyên văn) | Vị trí | Loại | Nguồn | Verdict | Mức độ | Đề xuất |
|---|---|---|---|---|---|---|---|
| 1 | "1.000.000 phần tử, lấy phần tử thứ 900.000. Array mất 1 bước. Linked list mất 900.000 bước." | nhịp 1 (hook) | FACT | E1 [A], S1, S2 | V (kèm m1) | minor (m1) | Số khớp `output.txt` (900.000 hops, đếm thật). Hook có nhãn "số bước do code đếm" và được chứng minh ở nhịp 3. Điểm yếu: i = 900.000 là chỉ số mà Java `LinkedList` (hai chiều, đi từ đầu hoặc cuối) chỉ tốn ~100.000 bước [S6]. Xem m1. |
| 2 | "1 bước là đọc, dịch hay nhảy qua một phần tử, hoặc một phép gán con trỏ. ... số thao tác do code đếm, không phải giây." | nhịp 2 | FACT (định nghĩa) | E1 | V | — | Khớp docstring `onscreen_alg04.py` và README. Đơn vị nêu rõ không phải giây, ở nhịp 1 (nhãn), 2, 7. Câu hỏi (4) đạt. |
| 3 | "Array là dãy ô đánh chỉ số, nên đi thẳng tới ô thứ i." | nhịp 3 | FACT | S1, S2 (`a[i]` có chi phí không phụ thuộc kích thước), S3 (`l[k]` O(1)) | V | — | Không nói "liền kề trong RAM" cho Python list ✓ (câu hỏi 5). |
| 4 | "Linked list chỉ có con trỏ next, nên code này phải đi từ đầu, từng nút một." | nhịp 3 | FACT | E1, S1 (`get_at` = n), S6/S7 | V | — | "code này" giới hạn đúng phạm vi. Chú thích Java đi từ đầu hoặc cuối: khớp `node(int index)` (`index < (size >> 1)` thì từ `first`, ngược lại từ `last`), tự đọc code. |
| 5 | Code `SNIP_GET` (11 dòng); bảng lấy phần tử thứ i: 1 · 7; 1 · 900; 1 · 900.000 | nhịp 3 | FACT/code | E1 [A] | V | — | Tự chạy lại: khớp từng dòng. `hops` đếm thật bằng vòng lặp. "Array: 1 bước" là hằng (`return a[i], 1`), nhưng đó là định nghĩa đơn vị, không phải đo, chấp nhận. |
| 6 | "Chèn vào giữa array thì phải dịch các phần tử phía sau. Chèn tại vị trí 500.000 là dịch 500.000 phần tử." / `n = 1.000.000, k = 500.000 → dịch 500.000` / SourceTag `l.insert(k, x)` là O(n - k) | nhịp 4 | FACT | S3, S5, E1 [B] | V | — | S3 xác nhận đúng `O(n - k)`. S5: `ptr_wise_atomic_memmove` dùng `memmove` (tự thấy dòng 1021, 1026). `n - k = 500.000` đúng với chỉ số 0-based (phần tử chỉ số 500.000…999.999). Số "dịch" là công thức, README đã nói rõ; VO nói như sự thật toán học, không nói "đo trong CPython" ✓. |
| 7 | Code `SNIP_INSERT` (9 dòng) | nhịp 4–5 | code | E1 | V | nit (n1) | Chạy được, assert đạt. n1: `return 2` là hằng, assert `cost == 2` không đo thật; số 2 là đếm theo dòng code (`new = Node(...)` và `node.next = new`), đúng với code nhìn thấy trên hình. |
| 8 | "Linked list chỉ cần 2 phép gán, nếu đã có sẵn nút đứng trước. Khi đó là O(1), không phụ thuộc n." / thẻ `O(1) khi đã có nút` | nhịp 5 | FACT (tổng hợp) | S1, S6, E1 [C] | **V** | — | **Câu hỏi (1): chấp nhận, không cần hedge thêm.** Lý do độc lập: (a) code trên hình `insert_after` không có vòng lặp, 2 phép gán, hiển nhiên không phụ thuộc n; E1 [C] chạy n = 10, 1.000, 1.000.000 đều 2; (b) S6 `linkBefore(e, succ)` không có vòng lặp, chỉ gán cố định (tự đọc dòng 167–178); (c) S1: insert_first = Θ(1), `insert_at(i)` = n vì phải đi tới i, nhất quán với "đắt ở chỗ tìm". Điều kiện "nếu đã có sẵn nút" nằm trong VO, thẻ và nhịp 6. Đây là khẳng định tổng hợp được chứng minh trực tiếp bằng code hiển thị, không cần trích một câu nguyên văn. Lưu ý: S6 là danh sách hai chiều (`linkBefore`), còn video là danh sách một chiều (`insert_after`); sự khác biệt không đổi kết luận O(1) nhưng nên ghi SourceTag đúng loại (xem m2). |
| 9 | Chú thích "chèn / xoá ở đầu: 1 bước" | nhịp 5 (on-screen) | FACT | E1 [D] (chỉ xoá đầu), S1 (insert_first/delete_first = Θ(1)) | **P** | **major (M1)** | E1 chỉ đo **xoá** đầu = 1 (`head = head.next`). **Chèn** ở đầu theo đúng cách đếm của chính tập này (`new = Node(x, head)` rồi `head = new`) là **2 phép gán**, giống `insert_after`, nên "chèn ở đầu: 1 bước" mâu thuẫn với thẻ cùng nhịp "2 phép gán" và không có số liệu E1. Số liệu trên màn hình thiếu nguồn và gây hiểu lầm. Sửa: "xoá ở đầu: 1 bước" (đúng E1 [D], nhịp 8 đã có), hoặc "chèn ở đầu: 2 phép gán, xoá ở đầu: 1 bước", hoặc "chèn / xoá ở đầu: O(1) [S1]" (bỏ chữ "1 bước"). |
| 10 | "Chưa có nút thì phải đi tìm: 499.999 bước nhảy, rồi mới nối. Rẻ ở chỗ nối, đắt ở chỗ tìm." + bảng (10: 5 · 4 + 2; 1.000: 500 · 499 + 2; 1.000.000: 500.000 · 499.999 + 2) | nhịp 6 | FACT | E1 [B], S1 | V | — | Khớp `output.txt`. 499.999 = k - 1 nhảy tới nút đứng trước vị trí k (để chèn x có chỉ số k = 500.000), nhất quán với "dịch 500.000" cho array. Tự lần: chèn chỉ số 1 cần 0 nhảy, chỉ số k cần k - 1 ✓. |
| 11 | "Hai bên gần bằng nhau về số bước, nhưng đừng suy ra bằng nhau về giây. Một bước dịch và một bước nhảy con trỏ không cùng giá." | nhịp 7 | FACT | E1 README | V | — | 500.000 so với 499.999 + 2 = 500.001: "gần bằng" đúng. Không có câu "nhanh hơn/bằng nhau về giây". Khẳng định "không cùng giá" được nêu như cảnh báo về đơn vị (dựa vào bản chất memmove tuần tự so với nhảy con trỏ, README), không kèm số đo, chấp nhận. Câu hỏi (4) đạt. |
| 12 | "Xoá phần tử đầu thì khác: array dịch 999.999 phần tử, linked list chỉ 1 bước." / bảng 9·1, 999·1, 999.999·1 | nhịp 8 | FACT | E1 [D], S3 (`del l[k]` O(n - k), k = 0), S1 (delete_first = 1) | V | — | Khớp. Chỉ áp dụng danh sách có head, ghi đúng "xoá phần tử đầu" (đã bỏ xoá giữa). |
| 13 | "Còn thêm vào cuối array là O(1) tính trung bình." / `O(1) trung bình (amortized)` | nhịp 8 | FACT | S1 (`insert_last` 1(a)), S3 (O(1), amortized) | V | — | Tự mở S3: bảng ghi `Append ... O(1)` với chú thích amortized; S1 ghi amortized. |
| 14 | "1.000.000 lần append: ~86 lần cấp phát lại (mô phỏng công thức CPython)" + chuỗi `4, 8, 16, 24, 32, 40, 52 ...` | nhịp 8 (chú thích) | FACT | S5, E1 [E] | V | nit (n2) | S5 xác nhận comment "0, 4, 8, 16, 24, 32, 40, 52, 64, 76, ..." và công thức `(newsize + (newsize >> 3) + 6) & ~3`. Kiểm chéo ngoài E1: tự chạy `list.append` thật 1.000.000 lần trên Python 3.9.6 và đếm số lần `sys.getsizeof` đổi: **86** lần, chuỗi `[4, 8, 16, 24, 32, 40, 52, 64, 76, 92]`, trùng mô phỏng. Chỉ đúng cho bản đã thử; n2: chữ "(mô phỏng công thức CPython)" nên giữ trên hình (số này phụ thuộc phiên bản; không nói "luôn 86"). |
| 15 | "Python list là array, không phải linked list." / thẻ `Python list = array (mảng con trỏ)` | nhịp 9 | FACT | S1 ("Python 'list' is a dynamic array"), S2 ("variable-length arrays, not Lisp-style linked lists ... contiguous array of references"), S5 (`PyObject **ob_item`) | V | — | Có chữ "mảng con trỏ" nên không bị hiểu thành "dữ liệu nằm liền nhau" (câu hỏi 5 đạt). |
| 16 | "Cần thêm bớt ở 2 đầu thì dùng deque." / `collections.deque (O(1) hai đầu, chậm dần ở giữa)` | nhịp 9 | FACT | S3 ("consider using a collections.deque"), S4 | V | nit (n3) | Tự mở S4: "approximately the same O(1) performance in either direction"; "Indexed access is O(1) at both ends but slows to O(n) in the middle". VO nói "thì dùng deque" mạnh hơn S3 ("consider"). n3: "thì nên dùng deque" hoặc "thì có deque" cho đúng mức. Không nói deque là linked list ✓. |
| 17 | Thẻ 3: "binary search cần lấy phần tử thứ i nhanh; trên linked list mỗi lần nhảy tới giữa là O(n)" + VO "Binary search ở tập trước cũng cần truy cập theo chỉ số nhanh." | nhịp 9 | FACT (suy luận) | S1 (`get_at` linked list = n), tập 070 nhịp 7, E1 [A] | V (suy luận hợp lệ) | minor (m3) | **Câu hỏi (2): chấp nhận suy luận**, không cần bỏ. Lý do: binary search mỗi vòng cần phần tử ở giữa khoảng; với linked list truy cập chỉ số mất tới ~n/2 nhảy [S1: n; E1 [A]: i nhảy], tức O(n) mỗi lần, đúng. VO không nói thuật toán "sai", chỉ nói "cần truy cập nhanh", khớp với tập 070 ("phải truy cập được phần tử giữa ngay"). Nhãn script đã ghi là suy luận. m3: câu "mỗi lần nhảy tới giữa là O(n)" chỉ đúng nếu mỗi vòng truy cập lại bằng chỉ số từ đầu (cách cài đặt tự nhiên). Gọn hơn và chặt hơn: "trên linked list, mỗi lần tới phần tử giữa là O(n)" (bỏ "nhảy"); không cần đổi gì khác. |
| 18 | "Vậy hãy chọn theo thao tác chính của bạn: lấy theo chỉ số, hay chèn xoá ở đầu, hay đã có nút. Mỗi cái hợp với một kiểu việc." | nhịp 10 | FACT/khuyến nghị | S1, E1 | P | minor (m4) | Không có "luôn nhanh/chậm" ✓ (câu hỏi 5). Điểm yếu: ba vế "lấy theo chỉ số / chèn xoá ở đầu / đã có nút" không nói cấu trúc nào hợp cái nào; người xem phải tự suy. Đề xuất: "lấy theo chỉ số thì hợp array; chèn xoá ở đầu hoặc khi đã có nút thì hợp linked list." (Chỉ nối các kết luận đã chứng minh ở nhịp 3–8.) Lưu ý "chèn ở đầu" xem M1. |
| 19 | Dòng tuỳ chọn Docs Rust: "almost always better to use Vec or VecDeque" | nhịp 10 (on-screen, tuỳ chọn) | FACT (khuyến nghị) | S8 | V (nguyên văn), P (hòa hợp với lời) | minor (m4) | **Câu hỏi (3):** trích nguyên văn đúng, tự mở S8: "It is almost always better to use `Vec` or `VecDeque` because array-based containers are generally faster, more memory efficient, and make better use of CPU cache." Phần cắt đúng nghĩa, nhưng dòng này **đứng cạnh** lời "mỗi cái hợp với một kiểu việc" thì người xem dễ đọc thành "linked list gần như luôn thua", tức mâu thuẫn tinh thần với kết luận và với luật "không có lựa chọn nào hơn trong mọi trường hợp"; lại là docs Rust, không phải Python; kèm ý locality/cache mà VO không giải thích và không có số liệu. **Đề xuất: bỏ dòng này** (script đã cho phép bỏ). Nếu giữ: ghi rõ "Docs của Rust (khuyến nghị cho Rust)" và đưa nguyên cả vế "generally faster ... better use of CPU cache", không cắt còn "almost always". |
| 20 | Tiêu đề "Array và Linked List: chọn sai sẽ thế nào?" | tiêu đề | hook | nhịp 3–8 | V | — | Hook #1 được chứng minh bằng code đếm ở nhịp 3 và 6. Không clickbait; trả lời "sai thế nào" bằng số bước cụ thể. |
| 21 | Không OPINION / EXPERIENCE / PII / nội dung bảo mật | toàn script | — | — | V | — | Không có câu chuyện thật, không có số giây, không có "nhanh gấp X lần", không có số cache line, không nói deque là linked list, không có xoá giữa. Đúng mục "Bỏ khỏi hình/VO" của script. |

## Soi các điểm người giao việc nêu

1. **"O(1) khi đã có nút":** chấp nhận (khẳng định #8). Đủ bằng chứng trực tiếp (code hiển thị + E1 [C] + S6 + S1) và điều kiện luôn đi kèm. Không bắt hedge thêm; chỉ lưu ý loại danh sách (một chiều) ở m2. Ngoại lệ phải sửa: chú thích "chèn / xoá ở đầu: 1 bước" (M1).
2. **Thẻ 3 nhịp 9:** chấp nhận như suy luận hợp lệ từ S1, kèm chỉnh nhẹ m3. Không cần bỏ.
3. **Dòng Rust nhịp 10:** có căng thẳng với "mỗi cái hợp với một kiểu việc" (m4); đề xuất bỏ dòng này.
4. **Đơn vị "bước":** nêu rõ ở nhãn nhịp 1, nhịp 2 (VO + chữ lớn "không phải giây"), nhịp 7 (VO + chữ). Nhịp 1 VO nói "mất 1 bước" **trước** khi định nghĩa (nhịp 2, 6 s sau); chấp nhận vì hình nhịp 1 có nhãn "số bước do code đếm" và định nghĩa đến ngay sau. Không có số giây ở bất kỳ đâu ✓.
5. **"Luôn nhanh/chậm", "liền nhau trong RAM":** không có trong VO hay chữ trên hình. Gợi ý visual "hàng khối liền nhau (array)" (nhịp 1): đúng với mảng con trỏ của Python list (các con trỏ nằm liền nhau, S2/S5), nhưng storyboard đừng vẽ thành "dữ liệu nằm liền trong RAM" kèm chú thích (n4 dưới đây).

## Đơn giản hoá

- "Bước" gộp đọc, dịch, nhảy con trỏ, gán con trỏ thành một đơn vị: chấp nhận vì đã nói rõ và có cảnh báo "không cùng giá" ở nhịp 7. Không thành sai.
- "Linked list" = danh sách liên kết một chiều có `head` (code của tập, S1). Java `LinkedList` hai chiều nên số bước lấy phần tử thứ i khác: đã có chú thích nhịp 3; hook chưa có (m1).
- "O(1) trung bình" cho append: không nói chi tiết amortized, nhưng thẻ có "(amortized)" ✓.
- Chọn chỉ số k = n/2 cho "chèn vào giữa": ví dụ đại diện, không khái quát thành "luôn".

## Code

- File: `research/code/onscreen_alg04.py`, `output.txt`, `README.md` · Môi trường: Python 3.9.6 (`python3 -I`), macOS arm64 · chạy lại 2026-12-06.
- Kết quả: rc = 0, `Tat ca assert PASS`, `diff` với `output.txt` **rỗng** (output giống hệt). Khớp lời nói: nhịp 1/3 (1 / 7 · 900 · 900.000), nhịp 4 (dịch 500.000), nhịp 5 (2 phép gán), nhịp 6 (499.999 + 2), nhịp 8 (999.999 · 1; 86 lần cấp phát lại).
- Kiểm thêm (tự viết, không lưu): đếm số lần `sys.getsizeof` đổi khi `append` 1.000.000 lần trên list thật: 86 lần, chuỗi đầu 4, 8, 16, 24, 32, 40, 52, 64, 76, 92, trùng mô phỏng.
- ASCII, ≤ 12 dòng và ≤ 28 ký tự/dòng: assert trong file đạt (`SNIP_GET` 11 dòng, `SNIP_INSERT` 9 dòng); `exec` đúng hai chuỗi hiển thị.
- Hạn chế (không phải lỗi): số "dịch" và "1 bước" của array, "2 phép gán" là công thức/hằng theo định nghĩa đơn vị, README đã khai; số hop của linked list là đếm thật.
- `README.md` đã dùng tên `SNIP_GET`/`SNIP_INSERT` ✓ (việc cần làm trước fact-check đã xong).
- Mọi số trên màn hình có nguồn trong `output.txt`/sources; riêng "chèn ở đầu: 1 bước" không có (M1).

## Hook & tiêu đề

Hook #1 (1 bước so với 900.000 bước) có nhãn đơn vị, được code chứng minh ở nhịp 3. Không clickbait. Hook rủi ro duy nhất: m1.

## Bảo mật, PII, ẩn danh

- [x] Không có thông tin nhạy cảm / PII
- [x] Checklist ẩn danh: không áp dụng (không có EXPERIENCE)
- [x] Checklist bảo mật: không áp dụng (không có nội dung an ninh mạng)

## Lỗi và đề xuất (nguyên văn thay thế)

### Major (chặn gate)
- **M1 — Nhịp 5, chú thích "chèn / xoá ở đầu: 1 bước".** Chèn ở đầu theo cách đếm của chính tập là 2 phép gán; E1 chỉ đo xoá đầu = 1. Thay bằng một trong:
  - "xoá ở đầu: 1 bước" (đúng E1 [D], khớp nhịp 8); hoặc
  - "chèn ở đầu: 2 phép gán · xoá ở đầu: 1 bước"; hoặc
  - "chèn / xoá ở đầu: O(1) [S1]".
  Nếu giữ "chèn ở đầu", thêm vào `onscreen_alg04.py` một hàm `insert_head` có assert và ghi số vào `output.txt`. Đồng bộ nhãn nhịp 10 ("chèn xoá ở đầu") nếu đổi.

### Minor
- **m1 — Hook/nhịp 1: chỉ ghi "Linked list: 900.000 bước" mà không nói loại danh sách.** Với Java `LinkedList` (hai chiều) lấy phần tử thứ 900.000 trong 1.000.000 chỉ ~100.000 bước. Đề xuất nhãn nhịp 1: "n = 1.000.000 · lấy phần tử thứ 900.000 · linked list đơn, chỉ giữ đầu · số bước do code đếm". Không cần đổi VO. (Chú thích nhịp 3 đã nêu Java; giữ.)
- **m2 — SourceTag nhịp 5.** S6 là `LinkedList` hai chiều (`linkBefore`); tập dựng danh sách đơn (`insert_after`). Nếu hiển thị SourceTag S6, ghi "hằng số, không vòng lặp (cả danh sách đơn lẫn đôi)" hoặc dùng S1 làm nguồn chính; đừng ngụ ý Java dùng đúng hai phép gán (Java `linkBefore` gán nhiều hơn, vẫn hằng).
- **m3 — Thẻ 3 nhịp 9.** Đổi "mỗi lần nhảy tới giữa là O(n)" thành "mỗi lần tới phần tử giữa là O(n)".
- **m4 — Nhịp 10.** (a) Nối rõ cấu trúc: "lấy theo chỉ số thì hợp array; chèn xoá ở đầu hoặc khi đã có nút thì hợp linked list". (b) Bỏ dòng Rust "almost always better ..." (mâu thuẫn tinh thần với "mỗi cái hợp một kiểu việc", là docs Rust, kèm ý cache không giải thích).

### Nit
- **n1** — `return 2` hằng trong `insert_after` và `return a[i], 1`: README nên nói thêm "số bước ở array/gán là đếm theo định nghĩa, hops của linked list là đếm thật".
- **n2** — Chú thích 86 lần cấp phát lại: giữ "(mô phỏng công thức CPython)"; số đã kiểm khớp list thật trên 3.9.6 nhưng phụ thuộc phiên bản.
- **n3** — Nhịp 9 VO "thì dùng deque" mạnh hơn S3 ("consider"); đề xuất "thì nên dùng deque".
- **n4 (cho storyboard)** — Hình "hàng khối liền nhau" cho array: không kèm chú thích "nằm liền nhau trong RAM" hay "cache"; Python list là mảng con trỏ.

## Ghi chú ngoài phạm vi fact-check (cho production)
- Độ dài VO ước lượng 78–90 s chưa đo (script đã khai). Cần đo `vo.json`; nếu > 82 s làm theo "Thứ tự cắt". Khi cắt nhịp 9 câu binary search vẫn giữ thẻ 3 (đã trong m3).
- `pronunciation.tsv`: nhiều số dài (499.999, 999.999), "O(1)", "deque" cần nghe.
- Phụ đề: số viết bằng chữ số theo quy ước; nhớ giữ "không phải giây" ở nhịp 2 và 7 khi cắt.

## Tổng kết
- Blocker: 0 · **Major: 1 (M1)** · Minor: 4 (m1–m4) · Nit: 4 (n1–n4).
- Gate: **failed** → `status.yaml: gates.fact_check: failed`. Scriptwriter sửa M1 (bắt buộc), nên áp m1–m4; sau đó fact-checker chỉ cần kiểm lại nhịp 1, 5, 9, 10 rồi chuyển `passed`.

---

## Delta fact-check (script v2, 2026-12-06)

**Kết quả: passed** (0 blocker, 0 major, 0 minor còn mở). Không sửa script; chỉ đối chiếu lại các nhịp 1, 5, 8, 9, 10 và mọi chỗ bị đổi.

| Mục | Kiểm | Verdict |
|---|---|---|
| M1 (nhịp 5) | Chú thích nay là "xoá ở đầu: 1 bước" (khớp E1 [D], nhịp 8). Quét toàn script: không còn "chèn ở đầu: 1 bước" hay "chèn / xoá ở đầu" trên hình/VO. Dòng "Ý chính" (array chèn/xoá đầu phải dịch) đúng theo S1 (insert_first = n). | Đã giải quyết |
| m1 (nhịp 1) | Nhãn phụ "linked list đơn, chỉ giữ đầu" có mặt; VO không đổi. | Đã giải quyết |
| m2 (nhịp 5) | SourceTag S6 ghi rõ OpenJDK là danh sách hai chiều, video dựng danh sách đơn. | Đã giải quyết |
| m3 (nhịp 9) | Thẻ 3 "mỗi lần tới phần tử giữa là O(n)"; vẫn gắn nhãn suy luận từ S1. | Đã giải quyết |
| m4 (nhịp 10) | Dòng Rust S8 đã bỏ; subline nối cấu trúc với thao tác (lấy theo chỉ số: array; xoá ở đầu hoặc đã có nút: linked list). Chỉ dùng kết luận đã chứng minh ở nhịp 3-8, không có "luôn". | Đã giải quyết |
| Nhãn nhịp 10 vs VO | VO "lấy theo chỉ số, hay xoá ở đầu, hay đã có nút" khớp từng vế với dòng lớn trên hình. Số nhỏ "lấy thứ i 1 vs 900.000" khớp E1 [A]. | Khớp |
| n2 (nhịp 8) | Giữ "(mô phỏng công thức CPython)" cạnh số 86. | Đã giải quyết |
| n3 (nhịp 9) | VO "thì nên dùng deque" đúng mức S3 ("consider"). Không nói deque là linked list. | Đã giải quyết |
| Khẳng định mới | Không có khẳng định mới thiếu nguồn. Thẻ 2 nhịp 9 "chậm dần ở giữa" khớp S4 (O(n) ở giữa). Nhãn S6 nhịp 5 thêm vào là chú thích đúng nguồn. Không có "liền trong RAM"/cache. | OK |

**Code:** chạy lại `python3 -I research/code/onscreen_alg04.py`: rc = 0, "Tat ca assert PASS", `diff` với `output.txt` rỗng. Khớp VO: 1 / 900.000; dịch 500.000; 2 phép gán; 499.999 + 2; 999.999 · 1; 86 lần cấp phát lại.

**Nit còn lại (không chặn):** độ dài VO ≈ 255 từ vẫn chưa đo, cần đo `vo.json` và áp "Thứ tự cắt" nếu > 82 s; n4 cho storyboard (không chú thích "liền trong RAM"/"cache" cạnh hình array).

**Gate: passed** → `status.yaml: gates.fact_check: passed`, `stage: storyboard`.

---

## Delta chữ trên màn hình (phim dựng, 2026-12-06)

Đối chiếu `storyboard.md` (bảng chữ) với chuỗi thực render trong `video/film.js` (`L`, `ON`, literal `'500.000'`/`'499.999'`/`'k'`) và `video/onscreen.json`. Không sửa video/script.

**Kết quả: passed** (0 blocker, 0 major; 1 minor, 1 nit).

| Chữ mới | Kiểm | Verdict |
|---|---|---|
| Nhãn chỉ số `0 1 2 3 4 5 … i` (film.js dòng 119) | Chỉ là chỉ số ô, nhất quán "dãy ô đánh chỉ số"; i = 900.000 khớp E1 [A]. Mục "…" thực ra để trống (không vẽ), vô hại. | OK |
| `đọc` `dịch` `nhảy` `gán` | Đúng bốn động từ trong định nghĩa "1 bước" (nhịp 2, E1 README). Không thêm khẳng định. | OK |
| Nhãn `k` (nhịp 4) | Biến của code `insert_array(a, k, x)`; k = 500.000 khớp E1 [B]. | OK |
| `≠ giây` | Khớp "một bước dịch và một bước nhảy không cùng giá" (E1 README); không có số giây. | OK |
| Nhãn thanh `500.000` / `499.999` | Khớp E1 [B] (dịch 500.000; tìm 499.999). | OK |
| `(array dịch · linked list tìm + nối)` | Đúng định nghĩa cột bảng [B]; không có khẳng định mới. | OK |
| Không "luôn / không bao giờ / liền trong RAM / cache / nhanh gấp" | Quét `film.js`: không có chuỗi nào. "nhanh" chỉ nằm trong thẻ 3 nhịp 9 ("lấy phần tử thứ i nhanh"), đúng script. | OK |
| SourceTag S6 (nhịp 5) | Chuỗi `jdk`: "OpenJDK LinkedList là danh sách hai chiều; video dựng danh sách đơn" (hai chiều vs đơn nêu đúng). Nhãn "linked list đơn, chỉ giữ đầu" ở nhịp 1. | OK |

**m-D1 (minor): hai thanh 24 ô không ghi là minh hoạ.** Nhịp 6 (thanh xanh 24 ô, thanh đỏ 23 ô + 1 ô vàng) và nhịp 7 (hai thanh 24 ô) đứng cạnh nhãn `500.000` / `499.999` nhưng không có chữ nào nói đây chỉ là hình minh hoạ, không phải 500.000 ô thật (grep "minh hoạ" = 0). Người xem có thể hiểu sai tỉ lệ. Hai thanh nhịp 7 bằng nhau 24/24 (cả hai đỏ cả ô cuối), phù hợp "gần bằng nhau", nhưng vẫn là hình tượng trưng. Đề xuất: thêm chú nhỏ "mỗi ô = nhiều bước, hình minh hoạ" hoặc "hình minh hoạ, không đúng tỉ lệ" ở nhịp 6–7 (hoặc ghi trong storyboard là chủ ý). Không chặn gate.

**n-D1 (nit):** nhịp 7 `i === 23 ? C.red : C.red` thừa điều kiện (không ảnh hưởng nội dung).

**Gate:** giữ `fact_check: passed` (không đổi `status.yaml`).
