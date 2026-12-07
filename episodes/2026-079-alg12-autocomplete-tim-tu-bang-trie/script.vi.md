# Script (vi) — Autocomplete tìm từ nhanh bằng cách nào?

- **ID:** 2026-079-alg12-autocomplete-tim-tu-bang-trie
- **Phiên bản:** v1 (2026-12-06)
- **Số từ (VO):** khoảng 267 từ viết (đếm từ cách nhau bởi dấu cách trong cột VO; số như "8509" tính 1 từ; chưa tính outro). **Ước lượng:** ≈ 80–86 s lời đọc nếu theo tỉ lệ ALG-03/ALG-10 (chưa đo thật; xem "Độ dài lời đọc" trong `series/tech-shorts/style.md`). VO có nhiều số (8, 27, 13, 3, 1, 26, 104, 30, 1000, 8509, 9) nên **rủi ro vượt 82 s**: cắt theo mục "Thứ tự cắt".
- **Ý chính:** Autocomplete theo tiền tố có thể dùng trie: mỗi cạnh một ký tự, đi theo tiền tố tới đúng nhánh rồi liệt kê các từ bên dưới; đổi lại là nhiều node (bộ nhớ), và trie không phải cách duy nhất.
- **Mọi từ trong video là dữ liệu giả định** (nói ở nhịp 1, nhãn trên hình suốt video).

## Phương án hook
1. **(code chạy thật)** "Gõ car, ra car, card, care, cart. Tám từ này là dữ liệu giả định." Hiện ngay 8 từ và kết quả `['car', 'card', 'care', 'cart']` [E1]. Chứng minh ở nhịp 3–5 (cấu trúc cây, số bước, duyệt cây con). Rủi ro: người xem tưởng đây là cách sản phẩm thật làm; đã chặn bằng nhãn "dữ liệu giả định" và không nêu sản phẩm nào.
2. **(câu hỏi)** "Autocomplete tìm từ nhanh bằng cách nào?" Chứng minh ở nhịp 3–5. Rủi ro: "nhanh" dễ bị hiểu là "nhanh hơn mọi cách"; nhịp 8 nói rõ bisect cho cùng kết quả.
3. **(phản trực giác)** "ca không phải từ nào trong danh sách, nhưng vẫn có gợi ý." Chứng minh ở nhịp 6 [E1]. Rủi ro: thiếu bối cảnh ở giây 0.

**Chọn:** #1 (tình huống cụ thể, hiện trọn trên frame đầu); #2 làm tiêu đề; #3 để dành cho caption.

## Kịch bản

Thời điểm ước lượng ở ~3,3 từ/s; storyboard lấy thời điểm thật từ `vo.json`. Không hiện mã tập. Style Lemo đề xuất: `blueprint` (quyết sau script).

| # | Thời điểm | VO (lời đọc) | On-screen (chữ/code) | Visual gợi ý | Nhãn |
|---|---|---|---|---|---|
| 1 | 0–8s | Gõ car, ra car, card, care, cart. 8 từ này là dữ liệu giả định. Làm sao tìm nhanh mà không xét từng từ? | Tiêu đề: `Autocomplete tìm từ nhanh bằng cách nào?`<br>Ô gõ `car` → `car` · `card` · `care` · `cart`<br>Danh sách 8 từ: `car card care cart cat do dog done`<br>Nhãn: "Mọi từ trong video là dữ liệu giả định"<br>SourceTag: chạy thử Python 3.9.6 | `statement` + danh sách 8 từ, bốn từ khớp được đánh dấu | FACT [E1] · ASSUMPTION (dữ liệu giả định) |
| 2 | 8–13s | Cách đơn giản là kiểm từng từ trong danh sách. Trie đi thẳng tới nhánh của tiền tố. | Code `autocomplete_scan` (xem mục Code, khối A): `[w for w in words if w.startswith(prefix)]`<br>Nhãn: "quét: kiểm từng từ" | `code`: dòng quét, 8 từ được tô lần lượt | FACT [E1] |
| 3 | 13–24s | Trie, từ retrieval, đọc là try. Mỗi cạnh là một ký tự, các từ chung phần đầu dùng chung đường đi. 8 từ, 27 ký tự, chỉ 13 node, tính cả gốc. | Cây: gốc → `c` → `a` → `r`/`t`, `d`…; nhánh `c-a-r` dùng chung cho 4 từ<br>Số: `8 từ · 27 ký tự · 13 node (gồm gốc)`<br>Code `insert` (khối B)<br>SourceTag: Sedgewick & Wayne, *Algorithms* 4th ed. | `diagram`: cây 13 node, nhánh `car` sáng; cạnh có nhãn ký tự | FACT [S1, E1] |
| 4 | 24–33s | Tìm car: đi theo từng ký tự, đúng 3 bước, không phụ thuộc số từ trong cây. Gõ cx thì dừng sau 1 bước: không có đường, không có gợi ý. | Bước đếm: `c` 1 · `a` 2 · `r` 3 → node `car`<br>`cx` → dừng sau 1 bước, `[]`<br>Code `find_prefix_node` (khối C)<br>Dòng phụ luôn hiện: "số bước (số cạnh đi qua) = độ dài tiền tố; bước không phải thời gian" | `diagram` + bộ đếm bước chạy theo cạnh; nhánh `cx` tắt | FACT [S1, E1] |
| 5 | 33–46s | Từ đó, duyệt cây con bên dưới, ra car, card, care, cart theo thứ tự chữ cái. Chỉ bước tìm node tăng theo độ dài tiền tố; bước liệt kê tăng theo số node phải duyệt, nên tiền tố ngắn như c thường kéo cả cây con lớn. | `autocomplete('car')` → `['car', 'card', 'care', 'cart']`<br>Code `autocomplete` + `collect` (khối D)<br>Hai nhãn: "tìm node: tăng theo độ dài tiền tố" · "liệt kê: tăng theo số node cây con"<br>Nhãn nhỏ cố định: "suy luận từ thuật toán, không phải kết luận của sách"<br>Dòng phụ: "trong ví dụ này, tiền tố `c` → cây con 7/13 node" | `diagram`: vùng cây con dưới `car` tô màu, rồi vùng dưới `c` lớn hơn | FACT [S1 slide 44, E1] · suy luận từ thuật toán (nêu rõ ở ghi chú fact-check) |
| 6 | 46–54s | ca không phải từ trong danh sách, mà vẫn có gợi ý. Còn car vừa là từ, vừa là tiền tố của card, care, cart, nên cần cờ kết thúc từ. | `ca` → `['car', 'card', 'care', 'cart', 'cat']`, node `ca`: `is_word = False`<br>`car`: `is_word = True` và còn node con<br>Nhãn: `is_word` = cờ kết thúc từ | `diagram`: node `ca` không đánh dấu, node `car` đánh dấu và có con | FACT [S1 slide 8–11, E1] |
| 7 | 54–66s | Cái giá là bộ nhớ: trong demo, mỗi node là một dict. 26 từ chung tiền tố pre, 104 ký tự, chỉ 30 node. 1000 từ ngẫu nhiên 10 chữ cái, ra 8509 node, vì ít chia sẻ. | Hai cột: `26 từ pre+a..z: 104 ký tự → 30 node` · `1000 từ ngẫu nhiên 10 chữ cái: 10000 ký tự → 8509 node`<br>Hai tỉ lệ ngay dưới mỗi cột: `30 node / 104 ký tự` · `8509 node / 10000 ký tự` (hai tập khác cỡ; không so thẳng 30 với 8509)<br>Nhãn: "đếm node, không phải byte" · "demo dùng dict mỗi node; sách dùng mảng R link"<br>SourceTag: S1 slide 18 "sublinear space possible if many short strings share common prefixes" | `compare`: hai cột, cột trái ít node, cột phải gần bằng số ký tự | FACT [S1 slide 18, E1] |
| 8 | 66–76s | Trie không phải cách duy nhất: danh sách sắp xếp kèm bisect cho cùng kết quả trên 9 tiền tố thử. Demo này chưa gồm xếp hạng; thứ tự ở đây chỉ là chữ cái. | Ba dòng: "trie, quét, bisect: cùng kết quả trên 9 tiền tố thử" (không ghi dấu `==`)<br>Nhãn dữ liệu: "973 từ giả định (chỉ chữ a, b, c, độ dài 1-8, seed 12)"<br>Code `autocomplete_bisect` (khối E)<br>Nhãn: "thứ tự = chữ cái, không phải độ phổ biến · demo này chưa gồm xếp hạng" | `statement` + ba dòng kết quả khớp nhau | FACT [S4, E1] |
| 9 | 76–84s | Tóm lại: trie đi theo tiền tố tới đúng nhánh rồi liệt kê, đổi lại bằng bộ nhớ. Demo này chưa gồm xếp hạng. | Dòng lớn: `Đi theo tiền tố → liệt kê cây con · đổi lại bằng node`<br>Nhãn nhỏ: "Demo dùng ASCII · dữ liệu giả định · không nêu sản phẩm cụ thể" | `takeaway` | FACT [S1, E1] · ASSUMPTION (dữ liệu giả định) |

Nhãn: `FACT [S#]` · `OPINION` · `EXPERIENCE` · `ASSUMPTION` · `[UNVERIFIED]`. Tập này không có OPINION, EXPERIENCE hay UNVERIFIED. Câu "bước liệt kê tăng theo số node phải duyệt" là **suy luận từ thuật toán** (S1 slide 44 + E1), không có Big-O nguyên văn trong nguồn; xem ghi chú cho fact-checker.

Câu outro cố định do `render.py` tự thêm sau nhịp 9, không nằm trong bảng.

## Thứ tự cắt nếu `vo.json` > 82 s (chỉ xoá/rút ngắn, không thêm khẳng định)
1. Nhịp 7: rút còn "Cái giá là bộ nhớ. 26 từ chung tiền tố pre chỉ 30 node; 1000 từ ngẫu nhiên ra 8509 node." (giữ 104/10000 ký tự trên hình).
2. Nhịp 2: bỏ câu "Cách đơn giản là kiểm từng từ trong danh sách." (giữ code quét trên hình).
3. Nhịp 4: bỏ vế "Gõ cx thì dừng sau 1 bước: không có đường, không có gợi ý." (giữ `cx` trên hình).
4. Nhịp 3: bỏ "Trie, từ retrieval, đọc là try." (giữ SourceTag sách trên hình; nhớ chữ "trie" vẫn cần TTS đọc đúng ở nhịp 2).
5. Nhịp 6: rút "Còn car vừa là từ, vừa là tiền tố của card, care, cart, nên cần cờ kết thúc từ." còn "Còn car vừa là từ, vừa là tiền tố, nên cần cờ kết thúc từ." (danh sách giữ trên hình).
Không cắt: "dữ liệu giả định" (nhịp 1), "tính cả gốc" (nhịp 3), "chỉ bước tìm node tăng theo độ dài tiền tố; bước liệt kê tăng theo số node phải duyệt" và "thường" (nhịp 5), "trong demo" (nhịp 7), "không phải cách duy nhất" và "Demo này chưa gồm xếp hạng" (nhịp 8, 9).

## Code trên màn hình
Python 3, ASCII; **trích nguyên văn** từ `research/code/trie_demo.py` (Python 3.9.6, chạy `python3 -I`, có assert; output `research/code/output.txt`) [E1]. Không gõ lại khác. Một số dòng dài hơn 34 ký tự (vd. `node.children[ch] = Node()` thụt 16 ô); storyboard giảm cỡ chữ hoặc cắt theo khối, không đổi nội dung.

Khối A (dòng 56–57):
```python
def autocomplete_scan(words, prefix):
    return [w for w in words if w.startswith(prefix)]
```

Khối B (dòng 20–27):
```python
    def insert(self, word):
        node = self.root
        for ch in word:
            if ch not in node.children:
                node.children[ch] = Node()
                self.node_count += 1
            node = node.children[ch]
        node.is_word = True
```

Khối C (dòng 29–38):
```python
    def find_prefix_node(self, prefix):
        """Walk len(prefix) edges. Returns (node or None, steps)."""
        node = self.root
        steps = 0
        for ch in prefix:
            if ch not in node.children:
                return None, steps
            node = node.children[ch]
            steps += 1
        return node, steps
```

Khối D (dòng 40–53):
```python
    def autocomplete(self, prefix):
        node, _ = self.find_prefix_node(prefix)
        out = []
        if node is None:
            return out

        def collect(n, acc):
            if n.is_word:
                out.append(acc)
            for ch in sorted(n.children):
                collect(n.children[ch], acc + ch)

        collect(node, prefix)
        return out
```

Khối E (dòng 60–66):
```python
def autocomplete_bisect(sorted_words, prefix):
    i = bisect.bisect_left(sorted_words, prefix)
    out = []
    while i < len(sorted_words) and sorted_words[i].startswith(prefix):
        out.append(sorted_words[i])
        i += 1
    return out
```

Dữ liệu: `WORDS = ["car", "card", "care", "cart", "cat", "do", "dog", "done"]` (dòng 69).

Số liệu trên hình (mọi số lấy từ `research/code/output.txt` [E1]):
- 8 từ, 27 ký tự, 13 node (gồm gốc). `autocomplete('car')` = `['car', 'card', 'care', 'cart']`; `autocomplete('ca')` = `['car', 'card', 'care', 'cart', 'cat']` (assert trong code).
- Số bước tới node tiền tố: `c` 1, `ca` 2, `car` 3, `care` 4; `cx` dừng sau 1 bước.
- Kiểm ngẫu nhiên: trie == quét == bisect cho 9 tiền tố; 973 từ, 1548 node, 6133 ký tự (seed 12).
- Chung tiền tố: 26 từ, 104 ký tự, 30 node. Không chia sẻ nhiều: 1000 từ 10 chữ cái, 10000 ký tự, 8509 node.

Bỏ khỏi hình/VO (không có nguồn hoặc ngoài phạm vi): sản phẩm/công ty nào dùng trie, cách sản phẩm thật xếp hạng hay sửa lỗi gõ, "trie nhanh hơn hash", "chỉ trie làm được", số byte bộ nhớ (`getsizeof` chỉ đo máy này), lịch sử trie (tên người/năm), radix tree/DAWG/TST chi tiết, benchmark, tiếng Việt có dấu và chuẩn hoá Unicode (demo dùng ASCII, chỉ ghi nhãn), cách lấy top-k gợi ý.

## Takeaway (1 câu)
Autocomplete theo tiền tố có thể làm bằng trie: đi theo từng ký tự của tiền tố tới đúng nhánh rồi liệt kê các từ bên dưới, đổi lại bằng số node; đây không phải cách duy nhất và chưa gồm bước xếp hạng.

## Ghi chú cho TTS
Xem `pronunciation.tsv` (chưa nghe thử, đánh dấu `ear?`). Cần kiểm `tts_text` ở nhịp 1 (car, card, care, cart, 8), nhịp 3 (retrieval, try, 27, 13, node), nhịp 4 (cx, c, 3, 1), nhịp 6 (ca, `is_word` nếu đọc), nhịp 7 (pre, 104, 1000, 8509, dict), nhịp 8 (bisect, 9).

## Ghi chú cho fact-checker
- **Hook** (gõ car ra 4 từ): E1, 8 từ giả định; nhãn "giả định" trên hình và VO.
- **"Kiểm từng từ trong danh sách"** (nhịp 2): mô tả `autocomplete_scan` [E1]; không nói tốc độ.
- **"Trie, từ retrieval, đọc là try"**: S1 slide 7. **"Mỗi cạnh một ký tự, từ chung phần đầu dùng chung đường"**: S1 slide 7, 15; E1 (13 node < 27 ký tự).
- **"13 node, tính cả gốc"**: E1 `node_count` bắt đầu từ 1 (gốc).
- **"Đúng 3 bước, không phụ thuộc số từ"**: E1 (`steps == len(prefix)`); S1 slide 18 cho "kiểm đủ L ký tự". Chưa có nguồn nói nguyên văn "không phụ thuộc số từ"; đó là kết quả của thuật toán (vòng lặp chỉ theo `len(prefix)`).
- **Nhịp 5 (suy luận cần soi kỹ):** "chỉ bước tìm node tăng theo độ dài tiền tố; bước liệt kê tăng theo số node phải duyệt" suy ra từ S1 slide 44 (`get` rồi `collect keys in that subtrie`) và code `collect` duyệt mọi node con. Không có Big-O nguyên văn; VO không dùng ký hiệu O(...). "Tiền tố ngắn như c thường kéo cả cây con lớn" là xu hướng, suy từ cùng thuật toán (trong ví dụ này, `c` dẫn tới 5 từ trên 8, 7/13 node). Đã làm mềm theo fact-check m3, m4.
- **"Theo thứ tự chữ cái"**: S1 (duyệt có thứ tự) + code `sorted(n.children)` [E1]; không nói đây là thứ tự phổ biến.
- **Nhịp 6**: `ca` không phải từ trong danh sách nhưng có gợi ý, `car` vừa là từ vừa là tiền tố: E1 assert; "cờ kết thúc từ" là `is_word` trong code, S1 slide 8–11 (value ở node cuối).
- **Nhịp 7**: chỉ đếm node (E1); VO "ra 8509 node, vì ít chia sẻ" — "vì ít chia sẻ" là diễn giải của kết quả E1 (8509 gần 10000 ký tự) và S1 slide 18 (sublinear nếu chung tiền tố). Không nói byte, không nói "tốn X lần". "Trong demo, mỗi node là một dict": mô tả code, khác R-way array của sách (S1 slide 15–16); hình ghi "sách dùng mảng R link" (đã sửa theo m5).
- **Nhịp 8**: bisect cho cùng kết quả: E1 (9 tiền tố, 973 từ giả định); S4 mô tả `bisect_left`. "Không phải cách duy nhất" không nói bisect nhanh hơn hay chậm hơn trie. "Demo này chưa gồm xếp hạng" (nhịp 8, 9): hạn định vào demo, thứ tự là chữ cái (E1); không khẳng định gì về trie nói chung hay sản phẩm thật. Dữ liệu bisect chỉ gồm chữ a, b, c, độ dài 1-8 (m7).
- **Không nói:** trie nhanh hơn hash; chỉ trie làm được; sản phẩm nào dùng trie; hash table không làm được (bỏ khỏi VO để tránh dựa vào suy luận không có câu nguyên văn).
- **Tiếng Việt có dấu**: chỉ nhãn "demo dùng ASCII" ở nhịp 9; không dùng ghi chú Unicode (chưa có nguồn).
- **[UNVERIFIED]:** không có.
