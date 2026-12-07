# Research notes — ALG-15 · Sliding Window: tối ưu một bài toán O(n²)

Ngày: 2026-12-06. ID → `research/sources.md`. Code → `research/code/` (E1). Mọi dữ liệu là **ví dụ giả định**.

## Ý chính
Bài toán: tổng lớn nhất của k phần tử liên tiếp trong mảng n phần tử. Cách 1 tính lại tổng từng cửa sổ: số phép cộng đúng bằng `(n-k+1)(k-1)` ~ n·k [E1]. Cách 2 cửa sổ trượt: cửa sổ đầu cộng k-1 lần, sau đó mỗi bước cộng phần tử mới, trừ phần tử rời đi: tổng `(k-1)+2(n-k)` phép [E1], tức O(n). Ý "cộng mới, trừ cũ" chính là recipe `moving_average` trong docs Python (`s += elem - d.popleft()`) [S1].

## Tóm tắt (mỗi ý gắn nguồn)
1. **Ví dụ nhỏ.** `[2, 1, 5, 1, 3, 2]`, k=3: các cửa sổ 8, 7, 9, 6 → max 9 (cửa sổ 5,1,3) [E1]. Ở cỡ nhỏ hai cách ra **cùng 8 phép** (naive 4 cửa sổ x 2 phép cộng; sliding 2 + 3x2) [E1]: đừng nói "ít phép hơn" cho ví dụ nhỏ; cái lợi chỉ lộ khi n,k lớn.
2. **Vì sao "O(n²)".** n·k chỉ là n² khi k cỡ tỉ lệ với n. Đếm thật: n=1000,k=500 → 249999 vs 1499; n=10000,k=5000 → 24999999 vs 14999; n=100000,k=50000 → 2499999999 vs 149999 [E1]. Khi k nhỏ (k=10, n=1000: 8919 vs 1989 [E1]) naive là ~n·k chứ không phải n². Hook "O(n²)" đúng khi k ~ n/2 (hoặc nói "O(n·k), tệ nhất ~n²").
3. **Mẹo "đếm phép cộng" công bằng.** Sliding dùng 2 phép (cộng + trừ) mỗi bước nên không phải "1 phép/bước" [E1]. Nói "mỗi bước 2 phép, không phụ thuộc k".
4. **Hai cách ra cùng kết quả**: 2000 ca ngẫu nhiên có số âm, so với oracle `max(sum(a[i:i+k]))` [E1].
5. **Python docs có sẵn ý này**: `moving_average` (giữ tổng chạy, trừ phần tử rời bên trái, cộng phần tử mới) [S1]; `sliding_window` recipe sinh các cửa sổ chồng `ABC BCD CDE...` [S2] (chỉ sinh cửa sổ; `tuple(window)` mỗi bước tốn O(k), không phải O(1)).
6. **deque**: `append`/`popleft` O(1) hai đầu, `maxlen` tự bỏ phần tử đầu kia [S1]; chỉ cần khi cửa sổ lưu phần tử, còn bài tổng thì dùng chỉ số `a[i-k]` đủ [E1].

## Điều kiện áp dụng (suy luận researcher, đã kiểm bằng code; KHÔNG có nguồn trích)
- Cửa sổ là đoạn **liên tiếp** kích thước k (cố định) [E1].
- Giá trị cần có thể **cập nhật tăng dần**: tổng, đếm, trung bình có phép "thêm" và "bỏ" nghịch nhau. **Max/min của cửa sổ không trừ được**: `[5,1,1,1]`: khi 5 rời đi không suy ra max mới từ max cũ [E1]; cần cấu trúc khác (ngoài phạm vi, không có nguồn, đừng khẳng định chi tiết).
- Dữ liệu âm vẫn ổn với **cửa sổ cố định** k [E1: cả mảng âm → -7]. Đừng nói "chỉ dùng cho số dương"; (cửa sổ **co giãn** với điều kiện đơn điệu là chuyện khác, chưa có nguồn, không nói).

## Sắc thái — scriptwriter KHÔNG đơn giản hoá sai
- **Không nói "sliding window luôn O(n)"**: đúng cho tổng k liên tiếp; trạng thái phức tạp (max, số phần tử khác nhau...) cần thêm cấu trúc, độ phức tạp tuỳ trường hợp, không kiểm chứng ở đây.
- **Số thực**: với float, "cộng mới, trừ cũ" có thể **lệch** so với tính lại: min tổng cửa sổ của `[0.1,0.1,0.1,1e16,0.1,...]` k=3: tính lại `0.30000000000000004`, sliding `0.0` [E1]. Số nguyên thì chính xác (Python int) [E1]. Nối được với ALG-01/ALG-10 nhưng chỉ nhắc nếu còn thời lượng.
- **Edge case**: k<=0 hoặc k>n (tuỳ API, ở đây ném lỗi); k=1; n=k (một cửa sổ) [E1].
- **"Sliding window" trùng tên với giao thức mạng** (TCP send/receive window) [S4, S3]: khác chủ đề; nếu bình luận chỉ cần 1 câu phân biệt.
- **Thời gian chạy ≠ số phép**: video dùng số phép đếm bằng code; không đưa giây (máy-phụ thuộc). Thuộc tính "giảm từ O(n·k) xuống O(n)" là độ phức tạp, không phải "nhanh gấp X lần" trên thực tế.
- Không nhắc công ty/sản phẩm/sự cố thật; không có nguồn A/B cho case study.

## Hiểu lầm phổ biến
- "Sliding window là chung một thuật toán" → là **kỹ thuật** (tái dùng kết quả của cửa sổ trước), chi tiết tuỳ bài.
- "Chỉ áp dụng cho mảng dương" → cửa sổ cố định + tổng thì không cần [E1].
- "Ít phép hơn ngay cả ở n nhỏ" → [E1] 8 vs 8.
- "Dùng deque là sliding window" → deque là công cụ giữ cửa sổ [S1,S2], không phải phần tạo ra O(n) của bài tổng.

## Gợi ý mở đầu (ví dụ giả định)
Màn hình: mảng 100.000 phần tử, k=50.000: tính lại mất 2.499.999.999 phép cộng, cửa sổ trượt chỉ 149.999 [E1]. Hoặc ví dụ nhỏ `[2,1,5,1,3,2]` k=3 → 9 để minh hoạ cơ chế rồi mới chuyển sang số lớn.

## Không tìm được nguồn
- Định nghĩa/sách giáo khoa về "sliding window technique", case study công ty thật, benchmark thời gian, max cửa sổ bằng monotonic deque, "hay gặp khi phỏng vấn": **không có nguồn A/B**, bỏ khỏi script (xem `sources.md`).
