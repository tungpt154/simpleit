# Script (vi) — Array và Linked List: chọn sai sẽ thế nào?

- **ID:** 2026-071-alg04-array-va-linked-list-chon-sai
- **Phiên bản:** v2 (2026-12-06), sửa sau fact-check FAILED. **Thay đổi:** M1 nhịp 5 bỏ "chèn / xoá ở đầu: 1 bước", chỉ còn "xoá ở đầu: 1 bước" [E1 mục D] (không nhắc chèn ở đầu, không thêm code); nhịp 10 đồng bộ (bỏ "chèn/xoá ở đầu" thành "xoá ở đầu"). m1 nhịp 1 thêm nhãn "linked list đơn, chỉ giữ đầu". m2 nhịp 5 SourceTag S6 ghi rõ là danh sách hai chiều, video dựng danh sách đơn. m3 nhịp 9 thẻ 3 đổi thành "mỗi lần tới phần tử giữa là O(n)". m4 nhịp 10 bỏ dòng Rust [S8], thay bằng ý "lấy theo chỉ số hợp array; xoá ở đầu hoặc khi đã có nút hợp linked list". n3 nhịp 9 VO "thì nên dùng deque" (+1 từ, ≈ 255 từ). n2 giữ "(mô phỏng công thức CPython)" cạnh số 86 ở nhịp 8. Không thêm chú thích "liền trong RAM"/"cache".
- **Số từ (VO):** 253 từ viết (đếm từ cách nhau bởi dấu cách trong cột VO; "O(1)" tính 1 từ; số viết bằng chữ số; chưa tính outro). Rất nhiều số (mỗi số đọc thành 2–10 âm tiết). **Ước lượng:** ≈ 78–90 s lời đọc (chưa đo; xem "Độ dài lời đọc" trong `series/tech-shorts/style.md`), cộng outro ≈ 3 s. Rủi ro vượt 82 s: cắt theo "Thứ tự cắt" bên dưới.
- **Ý chính:** Array lấy phần tử thứ i trong 1 bước nhưng chèn/xoá ở đầu/giữa phải dịch các phần tử sau; linked list nối lại rẻ **khi đã có nút**, nhưng lấy phần tử thứ i và tìm vị trí chèn phải đi từng nút. Vì vậy chọn theo thao tác chính, không có lựa chọn nào hơn trong mọi trường hợp.
- **Định nghĩa "bước" (dùng nhất quán, do code định nghĩa):** array = đọc hoặc dịch 1 phần tử; linked list = 1 lần nhảy `.next` hoặc 1 phép gán con trỏ. **Không phải giây**; một bước dịch và một bước nhảy con trỏ không cùng giá thật [E1 README].

## Phương án hook
1. **(số liệu đối lập)** "1.000.000 phần tử, lấy phần tử thứ 900.000. Array mất 1 bước. Linked list mất 900.000 bước." Chứng minh ở nhịp 3 (code `get_ll` đếm hops) [S1, E1].
2. **(câu hỏi)** "Chèn vào giữa linked list có rẻ không? Tuỳ bạn đã đứng ở đâu." Chứng minh ở nhịp 5–6. Rủi ro: câu hỏi suông, không có số ngay frame đầu.
3. **(phản trực giác)** "Nối linked list chỉ 2 phép gán, nhưng chèn giữa vẫn tốn 499.999 bước." Chứng minh ở nhịp 5–6. Rủi ro: cần hiểu "nút" trước; dễ bị đọc thành "linked list chậm".

**Chọn:** #1. Cụ thể, hai số do code đếm [E1], đủ ngay frame đầu. #3 (twist) để cho nhịp 6 và caption.

## Kịch bản

Thời điểm ước lượng ở khoảng 3,3 từ/s; storyboard lấy thời điểm thật từ `vo.json`. Style Lemo chọn sau script (ứng viên `brick-toy`: một hàng khối liền nhau so với chuỗi khối nối dây). Không hiện mã tập. Code chia 2 cảnh (xem mục Code): nhịp 3 hiện `SNIP_GET`, nhịp 4–5 hiện `SNIP_INSERT`.

| # | Thời điểm | VO (lời đọc) | On-screen (chữ/code) | Visual gợi ý | Nhãn |
|---|---|---|---|---|---|
| 1 | 0–6s | 1.000.000 phần tử, lấy phần tử thứ 900.000. Array mất 1 bước. Linked list mất 900.000 bước. | Tiêu đề: `Array và Linked List: chọn sai sẽ thế nào?`<br>Hai số đối lập, đủ ngay frame đầu: `Array: 1 bước` · `Linked list: 900.000 bước`<br>Nhãn: "n = 1.000.000 · lấy phần tử thứ i = 900.000 · số bước do code đếm"<br>Nhãn phụ: "linked list đơn, chỉ giữ đầu" | Hàng khối liền nhau (array) và chuỗi khối nối dây (linked list); hai con số lớn cạnh nhau, không cận cảnh cắt thông tin | FACT [S1, E1] |
| 2 | 6–14s | 1 bước là đọc, dịch hay nhảy qua một phần tử, hoặc một phép gán con trỏ. Đó là số thao tác do code đếm, không phải giây. | Dòng lớn: `1 bước = đọc / dịch / nhảy qua 1 phần tử, hoặc 1 phép gán con trỏ`<br>Subline: "số thao tác do code đếm, không phải giây" | `statement`: ô sáng lên theo ba động từ (đọc, dịch, nhảy) | FACT [E1] |
| 3 | 14–23s | Array là dãy ô đánh chỉ số, nên đi thẳng tới ô thứ i. Linked list chỉ có con trỏ next, nên code này phải đi từ đầu, từng nút một. | Code `SNIP_GET` (11 dòng, xem mục Code), highlight `hops += 1` trong vòng lặp<br>Bảng nhỏ lấy phần tử thứ i (array · linked list): `n = 10, i = 7: 1 · 7`<br>`n = 1.000, i = 900: 1 · 900`<br>`n = 1.000.000, i = 900.000: 1 · 900.000`<br>Chú thích: "code này đi từ đầu (Java LinkedList đi từ đầu hoặc cuối, bên gần hơn)" | `code` + bảng; mũi tên nhảy từng nút so với một mũi tên thẳng vào ô i | FACT [S1, S2, S7, E1] |
| 4 | 23–31s | Chèn vào giữa array thì phải dịch các phần tử phía sau. Chèn tại vị trí 500.000 là dịch 500.000 phần tử. | Code `SNIP_INSERT`, nửa trên `insert_array` (4 dòng), highlight `shifts = len(a) - k`<br>Dòng lớn: `n = 1.000.000, k = 500.000 → dịch 500.000 phần tử`<br>SourceTag: Python docs: `l.insert(k, x)` là O(n - k) | `code` + dải khối: nửa sau dịch sang phải một ô | FACT [S3, S5, E1] |
| 5 | 31–39s | Linked list chỉ cần 2 phép gán, nếu đã có sẵn nút đứng trước. Khi đó là O(1), không phụ thuộc n. | Code `SNIP_INSERT`, nửa dưới `insert_after`, highlight `new = ...` và `node.next = new`<br>Thẻ lớn: `O(1) khi đã có nút` · `2 phép gán với n = 10, 1.000, 1.000.000`<br>Chú thích: "xoá ở đầu: 1 bước"<br>Nếu hiện SourceTag S6: "OpenJDK LinkedList là danh sách hai chiều; video dựng danh sách đơn" | `code`: hai mũi tên nối lại; khối mới chen vào chuỗi | FACT [S1, S6, E1] |
| 6 | 39–46s | Chưa có nút thì phải đi tìm: 499.999 bước nhảy, rồi mới nối. Rẻ ở chỗ nối, đắt ở chỗ tìm. | Bảng chèn vào giữa (n = 1.000.000, k = 500.000):<br>`Array: dịch 500.000`<br>`Linked list: tìm 499.999 + nối 2 phép gán`<br>Dòng lớn: `Rẻ ở chỗ nối, đắt ở chỗ tìm`<br>Phụ: bảng n = 10 (5 · 4 + 2), n = 1.000 (500 · 499 + 2) | `table`: hàng linked list tách hai đoạn (tìm: dài; nối: rất ngắn) | FACT [S1, E1] |
| 7 | 46–54s | Hai bên gần bằng nhau về số bước, nhưng đừng suy ra bằng nhau về giây. Một bước dịch và một bước nhảy con trỏ không cùng giá. | Dòng lớn: `500.000 và 499.999 là số bước, không phải giây`<br>Subline: "1 bước dịch ≠ 1 bước nhảy con trỏ về giá thật" | `statement`: hai thanh gần bằng nhau, dấu "≠ giây" nổi lên | FACT [E1 README] |
| 8 | 54–64s | Xoá phần tử đầu thì khác: array dịch 999.999 phần tử, linked list chỉ 1 bước. Còn thêm vào cuối array là O(1) tính trung bình. | Bảng xoá phần tử đầu (n = 1.000.000): `array: dịch 999.999` · `linked list: 1 bước`<br>Thẻ: `thêm vào cuối array: O(1) trung bình (amortized)`<br>Chú thích: "1.000.000 lần append: ~86 lần cấp phát lại (mô phỏng công thức CPython)" | `table` + chuỗi cấp phát `4, 8, 16, 24, 32, 40, 52 ...` | FACT [S1, S3, S5, E1] |
| 9 | 64–74s | Python list là array, không phải linked list. Cần thêm bớt ở 2 đầu thì nên dùng deque. Binary search ở tập trước cũng cần truy cập theo chỉ số nhanh. | Thẻ 1: `Python list = array (mảng con trỏ)`, không phải linked list<br>Thẻ 2: `thêm/bớt ở 2 đầu: collections.deque (O(1) hai đầu, chậm dần ở giữa)`<br>Thẻ 3: `binary search cần lấy phần tử thứ i nhanh; trên linked list mỗi lần tới phần tử giữa là O(n)`<br>SourceTag: Python docs FAQ; `collections.deque` | `statement`: ba thẻ lần lượt | FACT [S1, S2, S3, S4]; thẻ 3 = suy luận từ S1 (get_at(i) linked list = n) |
| 10 | 74–82s | Vậy hãy chọn theo thao tác chính của bạn: lấy theo chỉ số, hay xoá ở đầu, hay đã có nút. Mỗi cái hợp với một kiểu việc. | Dòng lớn: `Chọn theo thao tác chính: lấy theo chỉ số · xoá ở đầu · đã có nút`<br>Subline: "lấy theo chỉ số: hợp array · xoá ở đầu hoặc khi đã có nút: hợp linked list"<br>Nhỏ: "số bước ở n = 1.000.000: lấy thứ i 1 vs 900.000" | `takeaway`: hai hàng khối quay lại, hai con số hook | FACT [S1, E1] |

Nhãn: `FACT [S#]` · `OPINION` · `EXPERIENCE` · `ASSUMPTION` · `[UNVERIFIED]`. Tập này không có OPINION, EXPERIENCE, ASSUMPTION hay UNVERIFIED trong bảng (thẻ 3 nhịp 9 là suy luận từ S1, đã ghi).

Câu outro cố định do `render.py` tự thêm sau nhịp 10, không nằm trong bảng.

## Thứ tự cắt nếu `vo.json` dài quá (chỉ xoá/rút ngắn, không thêm khẳng định)
1. Nhịp 9: bỏ câu "Binary search ở tập trước ... nhanh." (giữ thẻ 3 trên hình).
2. Nhịp 8: bỏ câu "Còn thêm vào cuối array là O(1) tính trung bình." (giữ thẻ trên hình).
3. Nhịp 7: rút còn "Gần bằng nhau về số bước, không phải về giây." (giữ chú thích "1 bước dịch ≠ 1 bước nhảy" trên hình).
4. Nhịp 3: bỏ vế "Array là dãy ô đánh chỉ số, nên đi thẳng tới ô thứ i."
Không cắt: "khi đã có nút" (nhịp 5), "Rẻ ở chỗ nối, đắt ở chỗ tìm" (nhịp 6), "không phải giây" (nhịp 2).

## Code trên màn hình
Python 3, ASCII, ≤ 12 dòng và ≤ 28 ký tự/dòng (dòng dài nhất 26). Bản chạy được: `research/code/onscreen_alg04.py` (đã sửa thành `SNIP_GET`, `SNIP_INSERT`, exec đúng hai chuỗi này, có assert độ dài; **cần chạy lại để cập nhật `output.txt`**, xem mục "Ghi chú cho fact-checker").

Cảnh nhịp 3 (`SNIP_GET`, 11 dòng):
```python
class Node:
  def __init__(s, v, nxt):
    s.v, s.next = v, nxt

def get_ll(head, i):
  hops = 0
  while i > 0:
    head = head.next
    hops += 1
    i -= 1
  return head.v, hops
```

Cảnh nhịp 4–5 (`SNIP_INSERT`, 9 dòng):
```python
def insert_array(a, k, x):
  shifts = len(a) - k
  a.insert(k, x)
  return shifts

def insert_after(node, x):
  new = Node(x, node.next)
  node.next = new
  return 2  # 2 phep gan
```

Số liệu hiện trên hình (mọi số lấy từ `research/code/output.txt` [E1]):
- Lấy phần tử thứ i (array · linked list): n = 10, i = 7: 1 · 7; n = 1.000, i = 900: 1 · 900; n = 1.000.000, i = 900.000: 1 · 900.000.
- Chèn vào giữa (k = n/2; array dịch · linked list tìm + nối): n = 10: 5 · 4 + 2; n = 1.000: 500 · 499 + 2; n = 1.000.000: 500.000 · 499.999 + 2.
- Chèn sau nút đã có: 2 phép gán với n = 10, 1.000, 1.000.000.
- Xoá phần tử đầu (array dịch · linked list): 9 · 1; 999 · 1; 999.999 · 1.
- Append: chuỗi cấp phát `4, 8, 16, 24, 32, 40, 52, 64, 76, 92` (mô phỏng công thức `list_resize`); 1.000.000 append → 86 lần cấp phát lại [E1 mục E, S5].

Bỏ khỏi hình/VO: xoá nút ở giữa linked list, mọi số giây, "nhanh gấp X lần", số cache line, "deque là linked list", dữ liệu "nằm liền nhau trong RAM" cho Python, CLRS/Knuth/Stroustrup, "luôn nhanh/luôn chậm".

## Takeaway (1 câu)
Array lấy theo chỉ số trong 1 bước, linked list nối lại trong 2 phép gán **khi đã có nút**; nhưng tìm vị trí vẫn tốn cỡ n/2 bước, nên hãy chọn theo thao tác chính (với n = 1.000.000, số bước lấy phần tử thứ 900.000: 1 so với 900.000).

## Ghi chú cho TTS (`pronunciation.tsv` của tập; chưa nghe thử, đánh dấu `ear?`)
- Số lớn chuyển ở TSV: 1.000.000 → "một triệu"; 900.000 → "chín trăm nghìn"; 500.000 → "năm trăm nghìn"; 499.999 và 999.999 đọc đủ từng hàng (rất dài, tốn ≈ 4–5 s mỗi lần). Số "1", "2" đứng riêng dùng khoá ngữ cảnh ("mất 1 bước", "1 bước là", "chỉ 1 bước", "cần 2 phép gán", "ở 2 đầu"); kiểm `tts_text` trong `vo.json` để chắc không sót.
- **O(1)** → "ô của một"; **n** → "en"; **deque** → "đéc" (cần nghe); **next**, **list**, **array**, **code** giữ nguyên chữ.
- Nhiều số trong một câu ở nhịp 1, 4, 6, 8: nghe thử nhịp ngắt, tránh đọc dính.

## Ghi chú cho fact-checker (rủi ro fact-check)
- **"O(1) khi đã có nút"** là tổng hợp S1 + S6 + E1, không có một câu trích duy nhất (xem `sources.md`). Điều kiện đã nêu trên hình và trong VO (nhịp 5, 6). Chèn/xoá ở đầu: Θ(1) [S1].
- **Xoá giữa linked list đã bỏ** (singly cần nút trước; không có nguồn). Chỉ có xoá đầu (nhịp 8).
- **Đơn vị "bước":** định nghĩa ở nhịp 2 và nhịp 7. "500.000 so với 499.999" chỉ là số bước, không có số đo giây. Kiểm không có phụ đề nào nói "bằng nhau" hoặc "nhanh hơn".
- **Nhịp 3 "đi từ đầu":** đúng với code của tập. Java `LinkedList` đi từ đầu hoặc cuối, bên gần hơn [S7, S6]; chú thích trên hình đã nói. Python `list`: chỉ số có chi phí không phụ thuộc kích thước [S2].
- **Nhịp 3 "dãy ô đánh chỉ số":** cố ý không nói "liền kề trong RAM" vì Python `list` là mảng con trỏ [S2, S5]. Không có nội dung locality trong VO; chỉ có dòng Rust tuỳ chọn ở nhịp 10 (S8, là khuyến nghị, bỏ được).
- **Nhịp 4 "dịch 500.000":** `n - k` với n = 1.000.000, k = 500.000 là công thức, `list.insert` thật dùng để kiểm kết quả đúng, không đo bên trong CPython [E1 README; S3 `O(n - k)`; S5 `memmove`].
- **Nhịp 6 "tìm 499.999":** tìm k - 1 bước tới nút trước vị trí k, rồi 2 phép gán [E1 mục B]. MIT bảng: `insert_at(i)` linked list = n [S1].
- **Nhịp 8 "thêm vào cuối array O(1) tính trung bình":** amortized [S1, S3]; 86 lần cấp phát lại là mô phỏng công thức, không đo `list` thật [E1 mục E, S5].
- **Nhịp 9:** "Python list là array" [S1, S2]; "deque thêm/bớt 2 đầu" [S3, S4]; **không** nói deque là linked list. Thẻ 3 (binary search trên linked list O(n) mỗi lần tới giữa) là suy luận từ S1 `get_at` = n, không phải câu trích; cần fact-checker chấp thuận hoặc yêu cầu bỏ.
- **Nhịp 10 "mỗi cái hợp với một kiểu việc":** không nói "luôn", khớp phần "không nên nói" trong notes. Dòng Rust [S8] đã bỏ (v2).
- **Chưa đo:** thời lượng VO; cách đọc số dài và "đéc".
- **Việc cần làm trước fact-check:** chạy lại `python3 research/code/onscreen_alg04.py > research/code/output.txt` và `README.md` đổi tên `SNIPPET` thành `SNIP_GET`/`SNIP_INSERT` (tôi đã sửa .py nhưng không có công cụ chạy lệnh nên **chưa chạy**; số liệu logic không đổi so với `output.txt` hiện có).
- **[UNVERIFIED]:** không có.
