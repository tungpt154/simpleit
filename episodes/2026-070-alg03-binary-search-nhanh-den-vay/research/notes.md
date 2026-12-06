# Research notes — ALG-03 · Vì sao Binary Search nhanh đến vậy?

Ngày research: 2026-12-06. ID nguồn → `research/sources.md`. Code/đầu ra → `research/code/` (E1).

## Ý chính (để scriptwriter bám)
Danh sách **đã sắp xếp** + truy cập được **theo chỉ số nhanh** (mảng) → mỗi lần so sánh với phần tử giữa loại bỏ khoảng một nửa phần còn lại → số lần so sánh tối đa = ⌊log₂ n⌋ + 1. n = 1.000.000 → 20 (tuần tự: tối đa 1.000.000). [S2, E1]

## Định nghĩa "lần so sánh" dùng trong video (BẮT BUỘC nói/ghi nhất quán)
Mỗi lần **đọc một phần tử a[i] và đối chiếu với x** (bằng / nhỏ hơn / lớn hơn) = 1 lần so sánh, cho cả hai thuật toán. Đây là cách đếm của S2 (compares) và của `bin_count`/`seq_count` trong E1. Nếu đếm riêng `==` và `<` thì số khác (xấp xỉ gấp đôi); đừng trộn hai cách đếm.

## Tóm tắt dễ hiểu (mỗi ý gắn ID nguồn)

1. **Điều kiện sắp xếp.** Binary search chỉ đúng khi mảng đã sắp xếp. Java: "The array must be sorted ... If it is not sorted, the results are undefined." [S4]. Python `bisect`: kết quả đúng "assuming that a is already sorted" [S3, S5]; docs không nói hàm tự kiểm tra tính sắp xếp [S3]. Code của tập cho thấy: mảng `[8, 2, 14, 5, 11, 17, 20, 23]` làm `find` bỏ sót phần tử có trong mảng [E1 mục E, xem output.txt để lấy danh sách chính xác].
2. **Cách chạy.** Giữ hai chỉ số `lo`, `hi` sao cho "nếu x có trong mảng thì nằm trong a[lo..hi]"; so với a[mid]; nhỏ hơn thì `lo = mid + 1`, lớn hơn thì `hi = mid - 1`; dừng khi `lo > hi` (không có). [S2 (wording "key is in a[lo..hi] if it is in the array"), S4, E1]. Đây chính là bất biến (invariant) dùng để mô tả, không bắt học thuộc. Bloch: "The key lesson was to carefully consider the invariants in your programs." [S1]
3. **Số bước.** Tối đa ≤ lg N + 1 (đúng cả khi tìm thấy lẫn không thấy) [S2 Proposition B]; đối chiếu bằng đếm thật n = 1..1000 và n = 1.000.000: ⌊log₂ n⌋ + 1 → n = 16: 5; n = 1.000: 10; n = 1.000.000: 20 (vì 2^19 = 524.288 < 1.000.000 < 2^20 = 1.048.576) [E1].
4. **Ví dụ 16 phần tử** (mảng 2, 5, 8, …, 47; tìm 38): bước 1 lo=0 hi=15 mid=7 (23 < 38) → bước 2 lo=8 hi=15 mid=11 (35 < 38) → bước 3 lo=12 hi=15 mid=13 (41 > 38) → bước 4 lo=12 hi=12 mid=12 (38 = 38). 4 lần so sánh; tìm tuần tự cùng giá trị: 13 lần. Độ dài khoảng cần xét trước mỗi bước: 16, 8, 4, 1 [E1]. **Lưu ý:** bước cuối 4 → 1 vì sau khi bỏ mid còn 1 phần tử bên trái, không phải "2"; nói "khoảng một nửa", không nói "đúng một nửa" cho mọi bước.
5. **Tối đa với n = 16:** tuần tự 16, chia đôi 5 [E1]. Phân bố số phần tử tìm thấy sau 1, 2, 3, 4, 5 lần so sánh: 1, 2, 4, 8, 1 [E1] (mảng 16 phần tử: 5 bước chỉ cần cho đúng 1 phần tử tìm thấy, hoặc cho tìm không thấy).
6. **Big O.** Tuần tự O(n), chia đôi O(log n) (liên hệ ALG-02, chỉ nhắc). Cận lg N + 1 ở [S2]; định nghĩa O() ở topic `big-o` (chưa qua gate fact-check). Trong ngữ cảnh Big O, cơ số logarit không quan trọng (chỉ đổi hằng số); ở video dùng log₂ vì mỗi bước chia đôi.
7. **Cần truy cập theo chỉ số nhanh.** Mảng: `get_at(i)` O(1); linked list: `get_at(i)` O(n); Python `list` là dynamic array [S6]. Từ đó **suy ra** (không phải câu trích) rằng binary search trên linked list phải đi O(n) bước tới giữa nên mất lợi thế; chi tiết ALG-04. Nếu video nhắc, nói "cần truy cập phần tử giữa ngay lập tức (mảng/list Python)".
8. **Python.** Module chuẩn `bisect`: `bisect_left(a, x)` trả vị trí chèn bên trái các phần tử bằng x; `bisect_right` (alias `bisect`) trả vị trí sau các phần tử bằng x [S3]. Chúng là **vị trí chèn**, không phải "tìm thấy / không tìm thấy": để biết x có trong list cần kiểm `i < len(a) and a[i] == x` (docs cho các mẫu `index`, `find_lt`… ở mục Searching Sorted Lists [S3]). Mã nguồn `bisect_left` dùng `mid = (lo + hi) // 2` với `while lo < hi` [S5]; bản C `_bisect` ghi đè nếu có [S5]. E1: `bisect_left(a16, 38) = 12`, `bisect_right(a16, 38) = 13`, `bisect_left(a16, 39) = 13`.
9. **Lỗi (lo + hi) / 2 trong Java.** Bloch, Google Research Blog, 2006-06-02: dòng `int mid =(low + high) / 2;` trong `java.util.Arrays`; tổng tràn thành số âm, chia 2 vẫn âm; ném `ArrayIndexOutOfBoundsException`; xuất hiện với mảng dài từ 2^30 phần tử (~1 tỷ) [S1]. Bloch: bản binary search ông viết cho JDK có cùng lỗi, "lying in wait for nine years or so" [S1]. Cách sửa: `low + ((high - low) / 2)` hoặc `(low + high) >>> 1` [S1]; OpenJDK hiện dùng `(low + high) >>> 1` [S4]. E1 mô phỏng int 32 bit: lo = 2^30 = 1073741824, hi = 1073741834, lo + hi = 2147483658 > 2^31 − 1 = 2147483647 → −2147483638 trong int32; `lo + (hi - lo) // 2` = 1073741829 [E1 mục F, đối chiếu output.txt].
10. **Python không bị lỗi này.** Python int không giới hạn kích thước [E1 chạy: (lo + hi) // 2 > 0 với lo = 2^30]. CPython dùng `(lo + hi) // 2` [S5], không phải lỗi. (Khẳng định "int Python tùy ý lớn" ở đây dựa vào E1 chạy thật; chưa có trang docs đã mở để trích nguyên văn → nói như quan sát tại E1, không gán "theo tài liệu Python".)
11. **Lịch sử.** Binary search đầu tiên được công bố năm 1946, bản đúng cho mọi n xuất hiện năm 1962 — Bloch trích Bentley, *Programming Pearls* [S1]. Đây là nguồn **hạng B gián tiếp** (trích lại từ sách); nếu dùng, nói "theo Bloch trích Bentley". Không gán cho Knuth.

## Sắc thái — scriptwriter KHÔNG được đơn giản hoá sai
- **"20" là trường hợp xấu nhất**, không phải mọi lần. Cùng mảng 16 phần tử tìm 38 chỉ cần 4 lần so sánh [E1]. Phân biệt "tối đa" với "thường".
- **Tuần tự 1.000.000 lần cũng là tối đa** (x ở cuối hoặc không có), không phải trung bình [E1].
- **Định nghĩa so sánh** phải nhất quán (xem trên). Số 20 chỉ đúng với cách đếm "1 lần đọc a[mid] = 1 so sánh".
- **Không nói "nhanh hơn 50.000 lần" như tốc độ thật**: 1.000.000 / 20 = 50.000 là tỉ lệ số lần so sánh tối đa [E1], không phải tỉ lệ giây (cache, ngôn ngữ, chi phí sắp xếp). Brief cấm benchmark giây.
- **Chi phí sắp xếp bị bỏ qua**: danh sách phải được sắp xếp trước (ALG-09). Nếu chỉ tìm một lần trên danh sách chưa sắp xếp thì sắp xếp rồi chia đôi **không** rẻ hơn tìm tuần tự. Đây là suy luận từ O(n log n) sort vs O(n) scan, **chưa có nguồn đã mở** trong tập này; nếu nói, chỉ nói "sắp xếp một lần, tìm nhiều lần" là điều kiện hợp lý, không đưa số. (Gắn ASSUMPTION nếu dùng.)
- **Có thể không dùng được** nếu dữ liệu thường xuyên đổi: chèn vào mảng đã sắp xếp là O(n) [S3: insort O(n)]. Chỉ nhắc nếu cần.
- **`bisect` không phải "tìm có hay không"**: trả vị trí chèn [S3]. Đừng nói "bisect trả -1 nếu không thấy".
- **Docs Python không ghi "O(log n) so sánh" cho bisect_left** [S3]; đừng trích docs cho điều này. Dựa vào mã nguồn (chia đôi lo/hi/mid) [S5] và S2.
- **Với `key=`** cần Python ≥ 3.10 [S3]; ví dụ trên màn hình không dùng `key`.
- **Lỗi tràn số** áp dụng ngôn ngữ có số nguyên kích thước cố định (Java int, C/C++ int...) và chỉ khi lo + hi vượt giới hạn (mảng ≥ ~2^30 phần tử với int 32 bit) [S1]. Không gọi "Binary search có bug"; đúng là "một cách viết dòng tính mid có bug". Không nói lỗi nằm trong thuật toán.
- **Tiêu đề bài Bloch** "Nearly All Binary Searches and Mergesorts are Broken" là cách nói của Bloch (cường điệu), không thành thống kê.

## Hiểu lầm phổ biến
- "Chia đôi nghĩa là luôn nhanh": cần dữ liệu sắp xếp và truy cập theo chỉ số; không sắp xếp → sai kết quả, không chỉ chậm [S4, E1].
- "O(log n) nghĩa là log cơ số 10": ở đây mỗi bước chia 2 nên đếm bằng log₂; cơ số chỉ là hằng số trong Big O.
- "Python bị tràn như Java": không [S5, E1].
- "20 lần so sánh với 1 triệu phần tử là số bước thường gặp": là tối đa [S2, E1].
- "Viết binary search dễ": lịch sử 1946→1962 [S1, trích Bentley] và lỗi 9 năm trong JDK [S1] cho thấy chi tiết (off-by-one, biên, tràn số) dễ sai. Cách ngăn: nêu bất biến "x nếu có thì nằm trong a[lo..hi]" [S2, S1].
- Off-by-one: `lo <= hi` với `hi = len(a) - 1` (khoảng đóng, như E1/S4) khác `lo < hi` với `hi = len(a)` (khoảng nửa mở, như `bisect_left` ở S5). Hai kiểu đều đúng nếu **nhất quán**; trộn hai kiểu mới sai. Video chỉ dùng một kiểu.

## Ví dụ thực tế cho mở đầu (hook)
- Hook gợi ý (số do code tính, E1): "Tìm một số trong 1.000.000 số đã sắp xếp: tìm từng số tối đa 1.000.000 lần so sánh; chia đôi tối đa 20." Có thể dẫn bằng 16 phần tử để thấy từng bước lo/hi/mid trước, rồi nhân lên 1.000.000.
- Ví dụ thật công khai nếu cần cho "chi tiết khó": bài của Bloch (2006) về `java.util.Arrays` [S1] (công khai, tác giả ghi tên mình; không có thông tin riêng tư).
- Không đưa bất kỳ dẫn chứng "công ty X dùng binary search để…" (không có nguồn).

## Code trên màn hình (ASCII, ≤ 27 ký tự/dòng; đã chạy, 11 dòng)
```
def find(a, x):
  lo, hi = 0, len(a) - 1
  while lo <= hi:
    mid = (lo + hi) // 2
    if a[mid] == x:
      return mid
    if a[mid] < x:
      lo = mid + 1
    else:
      hi = mid - 1
  return -1
```
Chạy được (Python 3.9.6); `onscreen_alg03.py` exec đúng chuỗi này và assert nó trả kết quả giống bản có đếm. Thụt lề 2 khoảng trắng để dòng dài nhất = 24 ký tự (`    mid = (lo + hi) // 2`). Đây là kiểu khoảng đóng (`hi = len(a) - 1`), giống `Arrays.binarySearch0` [S4].

## Không tìm được nguồn / phải bỏ (đã nằm trong sources.md; tóm tắt)
- CLRS, Knuth: không mở được → không trích.
- JDK bug ID, ngày sửa, phiên bản JDK sửa: không đọc được → không nêu.
- "10% lập trình viên viết đúng": không có nguồn → bỏ.
- Mọi số giây/benchmark: ngoài phạm vi → bỏ.
- Chi phí sắp xếp so với tìm tuần tự (một lần tìm): suy luận, chưa có nguồn → nếu dùng phải ghi ASSUMPTION, không có số.
- "Python int không tràn" trích docs: chưa mở trang docs → chỉ nói như quan sát của code E1; không gán "theo docs Python".
