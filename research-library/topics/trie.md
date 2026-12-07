# trie — Trie (prefix tree) và autocomplete theo tiền tố

- **Tập dùng:** ALG-12 (`episodes/2026-079-alg12-autocomplete-tim-tu-bang-trie`) · **Cập nhật:** 2026-12-06 · **Trạng thái:** research xong; FACT-CHECK GATE của tập đã `passed` (2026-12-06, fact-checker độc lập — xem `fact-check.md` của tập). Gate kiểm các khẳng định dùng trong tập, không phải mọi dòng trong file này; dùng lại vẫn theo quy tắc ở README.
- **Một câu:** Trie lưu từ theo từng ký tự dọc đường đi; autocomplete = đi len(prefix) bước tới node tiền tố rồi duyệt cây con; đánh đổi là nhiều node/con trỏ.

## Khẳng định (nguồn đã đọc)

| # | Khẳng định | Nguồn (URL + mục) | Hạng | Truy cập | Từ tập |
|---|---|---|---|---|---|
| K1 | Trie: lưu ký tự ở node/link, mỗi node R con; value ở node ký tự cuối; tên từ "retrieval", đọc "try" | https://algs4.cs.princeton.edu/lectures/keynote/52Tries.pdf (slide 7, 15) | B | 2026-12-06 | alg12 S1 |
| K2 | Search hit cần xét cả L ký tự; miss thường dừng sớm; "Fast search hit and even faster search miss, but wastes space" | cùng PDF (slide 18) | B | 2026-12-06 | alg12 S1 |
| K3 | Prefix match / `keysWithPrefix`: tìm subtrie của tiền tố rồi collect key trong subtrie; autocomplete là ví dụ (điện thoại, ô tìm kiếm, editor, shell) | cùng PDF (slide 39-44) | B | 2026-12-06 | alg12 S1 |
| K4 | Không gian: R null link mỗi leaf (R=256 ở bản mẫu); có thể dưới tuyến tính khi nhiều chuỗi ngắn chung tiền tố; TST giảm không gian, số node TST = số tiền tố khác nhau | cùng PDF (slide 15-18); https://algs4.cs.princeton.edu/52trie/ | B | 2026-12-06 | alg12 S1, S2 |
| K5 | Hash (linear probing) tra nguyên chuỗi cỡ L; BST `L + c lg^2 N` (bảng chi phí sách) | cùng PDF (slide 4) | B | 2026-12-06 | alg12 S1 |
| K6 | `bisect_left` + danh sách sắp xếp là phương án thay thế tìm tiền tố; tìm O(log n); `key=` từ Python 3.10 | https://docs.python.org/3/library/bisect.html | A | 2026-12-06 | alg12 S4 |
| K7 | Tự chạy (Python 3.9.6): 8 từ giả định (27 ký tự) = 13 node; `car` -> car, card, care, cart; bước tới tiền tố = len(prefix); trie = scan = bisect; 26 từ chung "pre" 104 ký tự = 30 node; 1000 từ ngẫu nhiên 10 chữ 10000 ký tự = 8509 node | `episodes/2026-079-alg12-autocomplete-tim-tu-bang-trie/research/code/trie_demo.py` + `output.txt` | A (tự chạy) | 2026-12-06 | alg12 E1 |

## Sắc thái và hiểu lầm phổ biến
- O(độ dài tiền tố) chỉ cho bước đến node tiền tố; liệt kê gợi ý tốn theo phần cây con duyệt.
- Trie không xếp hạng; bisect trên danh sách sắp xếp cũng tìm tiền tố được.
- Trie tốn bộ nhớ khi ít chung tiền tố (node ≈ số ký tự), tiết kiệm khi chung nhiều.
- Hash cũng cỡ L khi tra nguyên từ; ưu thế của trie là theo tiền tố/thứ tự.
- Unicode: chữ có dấu có thể nhiều code point (NFC/NFD); chưa có nguồn chuẩn.

## Không được nói (không có nguồn)
- Sản phẩm/công ty cụ thể dùng trie cho autocomplete; cách xếp hạng, sửa lỗi gõ ở sản phẩm thật.
- Lịch sử trie (Fredkin 1960 v.v.): chỉ có Wikipedia (hạng C).
- Số byte/benchmark bộ nhớ hay tốc độ trie vs cấu trúc khác.
- Radix tree / DAWG / top-k completion (Hsu-Ottaviano): chưa mở được nguồn.

## Ví dụ và demo dùng lại được
- `episodes/2026-079-alg12-autocomplete-tim-tu-bang-trie/research/code/trie_demo.py`, `output.txt` (Python 3.9.6, macOS arm64, 2026-12-06).
