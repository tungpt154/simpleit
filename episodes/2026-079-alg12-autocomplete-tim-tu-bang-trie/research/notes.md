# Notes — ALG-12 Autocomplete tìm từ bằng Trie

Mọi từ ví dụ là **dữ liệu giả định** (E1). Số trên hình do `code/trie_demo.py` tính ra.

## Khẳng định có nguồn
1. **Bài toán:** autocomplete = "tìm mọi key bắt đầu bằng một tiền tố cho trước"; sách giáo khoa nêu autocomplete (điện thoại, ô tìm kiếm, trình soạn thảo, shell) là ví dụ của prefix match. [S1 slide 43]
2. **Trie là gì:** mỗi cạnh/link ứng với một ký tự; node không lưu cả key, đường đi từ root là chuỗi ký tự; value đánh dấu ở node ứng với ký tự cuối. Tên từ "retrieval", đọc là "try". [S1 slide 7, 15]
3. **Tìm:** đi theo từng ký tự; tra đúng một từ tốn cỡ L (độ dài từ) ký tự; miss thường dừng sớm, có thể ở ký tự đầu. [S1 slide 8-11, 18; E1: bước = len(prefix)]
4. **Autocomplete bằng trie:** đi len(prefix) bước tới node của tiền tố, rồi "collect keys in that subtrie" (duyệt cây con dưới node đó, ra theo thứ tự chữ cái). Nếu tiền tố không có đường đi, không có gợi ý. [S1 slide 41-44; E1]
5. **Tiền tố khác từ:** "ca" không phải từ nhưng có gợi ý; "car" vừa là từ vừa là tiền tố của "card/care/cart" (cần cờ đánh dấu kết thúc từ). [S1 slide 8-11 (hit/miss khác nhau theo value); E1 assert]
6. **Đánh đổi bộ nhớ:** R-way trie "wastes space": mỗi node giữ mảng R link (R=256 trong bản cài đặt mẫu), nhiều null; nhưng có thể dưới tuyến tính nếu nhiều chuỗi ngắn chung tiền tố. [S1 slide 15-18]. Demo: 26 từ chung "pre" = 104 ký tự chỉ 30 node; 1000 từ ngẫu nhiên 10 chữ cái = 10000 ký tự, 8509 node, ít chia sẻ [E1]. Phiên bản ternary search trie (TST) giảm không gian; số node TST bằng số tiền tố khác nhau [S2].
7. **So với hash table:** hash cũng tra nguyên từ cỡ L [S1 slide 4] nhưng không cho "mọi từ có tiền tố này" (suy luận, không có câu nguyên văn); trie cho prefix match, duyệt theo thứ tự, longest prefix [S1 slide 39-47].
8. **Phương án thay thế đơn giản:** danh sách đã sắp xếp + `bisect_left` tìm vị trí đầu rồi đọc tiếp chừng nào còn khớp tiền tố; tìm theo O(log n) [S4]. E1 xác nhận trie = quét tuyến tính = bisect trên 9 tiền tố. Vì vậy **không nói "chỉ trie làm được"**.

## Sắc thái / hiểu lầm cần tránh cho scriptwriter
- "O(độ dài tiền tố)" chỉ là **bước đến node tiền tố**. Liệt kê gợi ý còn tốn theo số node/từ duyệt dưới đó (tiền tố ngắn như "c" có thể kéo cả cây con khổng lồ). Đừng nói "toàn bộ autocomplete tốn O(độ dài tiền tố)". Thực tế thường chỉ lấy vài gợi ý đầu/top-k (không có nguồn về cách, đừng nêu chi tiết).
- Trie **không** tự xếp hạng gợi ý; thứ tự trong demo là chữ cái, không phải độ phổ biến. Hạng/sửa lỗi gõ nằm ngoài trie (nói chung; không có nguồn nên chỉ nói "không đi sâu").
- Không nói sản phẩm nào dùng trie (không có nguồn). Slide 43 chỉ minh hoạ chức năng.
- Bộ nhớ: không nói "tốn nhiều hơn X lần". Chỉ: nhiều node/con trỏ; tiết kiệm khi nhiều từ chung tiền tố (E1 node count). Số byte Python (`getsizeof`) chỉ đo máy này, không dùng làm số chung.
- Hash vs trie: không nói "trie nhanh hơn hash khi tra từ"; cùng cỡ L. Ưu thế là tìm theo tiền tố/thứ tự.
- Dữ liệu tiếng Việt có dấu: chữ như "ế" có thể là 1 hoặc 3 code point tuỳ chuẩn hoá Unicode (E1 phụ: NFC len 1, NFD len 3, hai chuỗi khác nhau) nên trie theo ký tự cần chuẩn hoá trước. Đây là kết quả tự chạy Python, chưa có nguồn chuẩn Unicode đã đọc; chỉ dùng nếu thêm nguồn (khuyến nghị bỏ, hoặc chỉ nhắc "demo dùng ASCII").
- Code demo là dict-per-node (Python), khác R-way array trong sách; không gọi là "cài đặt chuẩn của trie".
- "Trie" phát âm: sách nói "try"; còn có người đọc "tree" (chỉ từ Wikipedia, C): chỉ nói như slide.

## Ví dụ mở đầu (giả định)
Mở bằng: gõ "car" → hiện "car, card, care, cart" từ 8 từ giả định (E1). Không dùng case study công khai (không tìm được tài liệu chính thức về trie trong sản phẩm cụ thể; brief cấm nêu tên sản phẩm khi thiếu nguồn).

## Không tìm được nguồn
Xem `sources.md` mục cuối (sản phẩm dùng trie, xếp hạng/sửa lỗi gõ, lịch sử Fredkin, số byte bộ nhớ, radix tree/DAWG, benchmark).
