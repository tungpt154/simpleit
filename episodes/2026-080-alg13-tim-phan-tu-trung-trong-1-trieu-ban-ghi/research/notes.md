# Research notes — ALG-13 · Tìm phần tử trùng trong 1 triệu bản ghi

Ngày: 2026-12-06. ID → `research/sources.md`. Code → `research/code/` (E1). Mọi dữ liệu là **ví dụ giả định**.

## Ý chính
Tìm trùng bằng hai vòng lặp lồng nhau phải so sánh mọi cặp: n(n-1)/2 phép so sánh, tức O(n^2) [E1]. Dùng `set`: mỗi phần tử chỉ tra `x in seen` rồi thêm vào, tổng n lần tra; mỗi lần tra O(1) **trung bình** [S1], nên tổng O(n) trung bình. Cái giá: bộ nhớ thêm cho set, và phần tử phải hashable [S2, S3].

## Tóm tắt (mỗi ý gắn nguồn)
1. **Bài toán.** "Removing duplicates from a sequence" và "membership testing" là công dụng được docs nêu cho set [S2].
2. **Vòng lồng nhau.** Mọi id khác nhau (trường hợp xấu nhất, quét hết): n=100 → 4.950 cặp; n=1.000 → 499.500; n=1.000.000 → 499.999.500.000 cặp (công thức n(n-1)/2, đã kiểm với n nhỏ bằng code) [E1]. Nếu thoát sớm khi gặp trùng thì có thể ít hơn; con số trên là khi không có trùng/quét hết [E1: code đếm đủ mọi cặp].
3. **Set.** 1.000.000 phần tử → 1.000.000 lần tra [E1]. `x in s` và `s.add(x)` O(1) [S1]. "average-case ... assume the hash function ... robust to make collisions uncommon"; xấu nhất khi mọi khoá cùng hash, mỗi thao tác O(n) [S1]. Minh hoạ: lớp có hash luôn = 1, 1.000 lần thêm → 605.201 lần gọi `__eq__` (chỉ ví dụ giả định) [E1].
4. **`x in list` là O(n)** [S1]: vì thế "if x in list" trong vòng lặp cũng là O(n^2) ẩn (suy luận từ S1: n lần x O(n)). Đáng cảnh báo vì nhìn gọn.
5. **Hashable.** Phần tử set phải hashable [S2]; hashable = hash không đổi, có `__eq__`, bằng nhau thì cùng hash [S3]. list/dict/set không hashable, tuple/frozenset hashable nếu phần tử hashable [S3]; E1: `{[1,2]}` → `TypeError: unhashable type: 'list'`. Cách xử lý: đổi record sang tuple (hoặc chọn trường khoá như id), chạy được [E1: tuple hashable; tuple chứa list vẫn lỗi].
6. **Đổi bộ nhớ lấy tốc độ.** Set phải giữ bảng băm cho các phần tử đã thấy; đo trên máy này: list 1M int 8.000.056 byte vs set 33.554.648 byte (chỉ vùng chứa, `sys.getsizeof`) [E1]. Đây là số đo Python 3.9.6, không phải hằng số chung.
7. **Thời gian đo thật (máy này).** Set 1M id ngẫu nhiên: 0,104 s. Lồng nhau chỉ chạy n=3.000: 0,173 s (4.498.500 cặp). Ngoại suy tuyến tính theo số cặp cho 1M ≈ 19.000 s (~5 giờ): ước lượng, không đo [E1]. Khuyến nghị: lời đọc dùng số cặp (đếm chính xác), không dùng số giây, hoặc nếu dùng thì ghi "đo trên máy mình, n=3.000".
8. **Thứ tự.** Set không ghi thứ tự chèn [S2]; muốn giữ thứ tự xuất hiện đầu tiên dùng thêm list (E1). 
9. **Định nghĩa "trùng".** `1`, `1.0`, `True` cùng một phần tử trong set (`{1,1.0,True}` → `{1}`) [E1; cơ chế: hashable bằng nhau cùng hash, S3]; "a" và "A", "a" và "a " khác nhau [E1]. Dữ liệu thực thường cần chuẩn hoá (trim, lower) trước khi so: đó là quyết định nghiệp vụ, không có nguồn.

## Sắc thái — scriptwriter KHÔNG đơn giản hoá sai
- **Không nói "set luôn O(1)"/"luôn O(n)"**: trung bình, giả định hash tốt; xấu nhất O(n) mỗi thao tác [S1]. `add` còn amortized [S1].
- **Không nói "O(n) nhanh hơn O(n^2) nên set luôn nhanh hơn"**: với n nhỏ, hằng số quan trọng; không có số đo nhỏ trong E1 → không nói ngưỡng.
- **Không nói "set tốn gấp X lần bộ nhớ"**: chỉ có số đo máy này.
- **Không gọi sai "O(n^2) = n^2 giây"**: Big O mô tả tốc độ tăng, không là số giây.
- **Cặp vs phép so sánh**: nested có n(n-1)/2 cặp (không phải n^2); Big O bỏ hằng số 1/2 [E1; khái niệm Big O ở topic big-o].
- **Set trả "có trùng không" và "giá trị trùng"**, không tự cho vị trí; muốn vị trí dùng dict giá trị→chỉ số (không kiểm trong E1, không nói).
- **Một dòng `len(set(x)) != len(x)`** là cách ngắn kiểm tra có trùng (E1 assert tương đương); nhưng xây set cả danh sách, không dừng sớm.
- **Hiện tượng khác của Python 3.9.6 vs docs 3.15.2**: kết quả big-O không đổi; số byte có thể khác giữa phiên bản.
- **CPython-specific**: bảng độ phức tạp nói về CPython [S1].
- Không đề cập sự cố/công ty thật.

## Hiểu lầm phổ biến
- "Dùng `in list` trong vòng lặp là nhanh" → mỗi lần O(n) [S1].
- "Set loại trùng mà giữ nguyên thứ tự" → không [S2].
- "Mọi thứ đều bỏ vào set được" → không, phải hashable [S2, S3, E1].
- "Hash là ngẫu nhiên nên không đoán được" → không liên quan; không nói.
- "Set O(1) nghĩa là chỉ 1 phép so sánh" → là chi phí không tăng theo n (xem topic hash-table).

## Gợi ý mở đầu (ví dụ giả định)
"Bảng 1.000.000 id khách (giả định). Có id nào bị nhập 2 lần?" Hai vòng lồng nhau: ~500 tỉ cặp [E1 công thức]; dùng set: 1 triệu lần tra [E1]. Mini-demo 6 id: 15 cặp vs 6 lần tra, ra cùng {3, 7} [E1].

## Không tìm được nguồn
Xem cuối `sources.md`: sự cố thật, docs database DISTINCT/UNIQUE, nguồn sort-to-dedupe, hệ số bộ nhớ, bloom filter.
