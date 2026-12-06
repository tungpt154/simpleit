# Research notes — ALG-18 · Bloom Filter trả lời nhanh nhưng có thể sai?

Ngày 2026-12-06. ID -> `research/sources.md`. Code -> `research/code/` (E1). Mọi dữ liệu trong demo là **giả định**.

## Ý chính
Bloom filter là cấu trúc dữ liệu xác suất, tiết kiệm bộ nhớ, trả lời "phần tử này có trong tập không?" [S1]. Câu trả lời chỉ có hai loại: "chắc chắn không có" hoặc "có thể có" [S1]. Có false positive, không false negative khi chỉ thêm [S1, E1]. Đổi bộ nhớ lấy độ chính xác [S1, S3, E1].

## Tóm tắt
1. **Cấu tạo.** Mảng m bit toàn 0; thêm phần tử: băm k lần, đặt k bit thành 1; kiểm tra: băm k lần, chỉ cần một bit 0 là "chắc chắn không có"; cả k bit là 1 là "có thể có" [S1 §2]. Demo m=16, k=3: `an` -> maybe, `dung` -> definitely not [E1].
2. **Vì sao sai (false positive).** Bit có thể được các phần tử khác đặt thành 1; k bit trùng tình cờ cho chuỗi chưa từng thêm [S1 hình 1: y2 "either in the set or the filter has yielded a false positive"].
3. **Vì sao không false negative.** Phần tử đã thêm luôn có k bit = 1, nếu không xoá bit nào [S1 suy ra từ mô tả; E1 assert 0 false negative ở 4 cấu hình].
4. **Đánh đổi bộ nhớ-chính xác (đo thật).** n=1000, 100000 truy vấn lạ: 4 bit/phần tử ~15.1% sai, 8 bit ~2.3%, 10 bit ~0.8%, 16 bit ~0.04% [E1]; khớp công thức (1 - e^(-kn/m))^k [S1] (theory 14.7%, 2.2%, 0.82%, 0.05%). Cassandra: hạ fp từ 0.1 xuống 0.01 cần khoảng 3 lần RAM; mặc định 0.01 (0.1 cho LCS) [S3].
5. **Chọn k.** k tối ưu = ln2 · m/n; lúc đó khoảng một nửa số bit là 1 [S1]; E1 đo 0.50-0.53 (khớp). k là số nguyên, có thể chọn nhỏ hơn [S1].
6. **Ứng dụng có nguồn (hệ thống tự công bố).** Bigtable dùng Bloom filter để biết SSTable có thể chứa dữ liệu hay không, giảm disk seek; truy vấn hàng/cột không tồn tại phần lớn không chạm đĩa [S2]. Cassandra dùng để tránh đọc mọi SSTable [S3]. "Chắc chắn không có" cho phép bỏ qua việc tốn kém; "có thể có" thì vẫn phải kiểm tra thật.
7. **Xoá.** Đặt bit về 0 làm hỏng bộ lọc (phần tử khác dùng chung bit) [S1 §2.5; E1: 2 phần tử thật bị báo "chắc chắn không có"]; counting Bloom filter là biến thể [S1].

## Sắc thái, KHÔNG đơn giản hoá sai
- "Có thể sai" chỉ theo một hướng: nói "có" nhầm, không nói "không" nhầm. Điều kiện: chưa xoá bit nào, và dùng đúng cách.
- Công thức là **xấp xỉ**, giả định hàm băm ngẫu nhiên hoàn hảo [S1]; đo thực nghiệm khớp gần chứ không tuyệt đối (E1 sai khác nhỏ).
- Tỉ lệ sai tăng khi thêm nhiều phần tử hơn dự kiến (n lớn so với m) [S1 công thức: f tăng theo n]. Số đo chỉ cho cấu hình đã cho.
- Bloom filter **không lưu phần tử**: không liệt kê, không lấy lại giá trị; chỉ trả lời membership [S1 mô tả "representing a set ... membership queries"].
- Dữ liệu demo giả định (user0..., guest...), không phải số liệu hệ thống thật.
- Không dùng `hash()` built-in của Python trong demo (hash chuỗi bị ngẫu nhiên hoá mỗi tiến trình, kiến thức chung, chưa có nguồn đọc); dùng SHA-256 [S4]. Không cần nói trong video.
- Cassandra số 3 lần RAM là của docs, không phải quy luật chung; mối quan hệ chung là công thức S1.

## Hiểu lầm phổ biến
- "Bloom filter có thể bỏ sót phần tử đã thêm" -> sai nếu không xoá (E1).
- "Bloom filter thay thế được set/database" -> chỉ là bộ lọc sơ bộ; "có thể có" phải xác minh ở nguồn thật (S2, S3).
- "Càng nhiều hash càng tốt" -> có k tối ưu; quá nhiều k lấp đầy bit (S1).
- "Xoá bằng cách đặt bit về 0" -> hỏng (S1, E1).

## Gợi ý ví dụ mở đầu (giả định)
Kiểm tra tên đăng nhập có sẵn: "chắc chắn không có" -> trả lời ngay, không cần truy vấn DB; "có thể có" -> mới hỏi DB. Đây là ví dụ giả định (không nguồn về dịch vụ cụ thể). Hoặc ví dụ có nguồn: Bigtable [S2] (nêu như "hệ thống lưu trữ của Google trong paper 2006").

## Không tìm được nguồn (bỏ khỏi script)
- Bài gốc Bloom 1970 (không đọc được).
- Tên sản phẩm/thư viện khác (Chrome, CDN, Redis, Guava...) và con số đời thực: chưa mở nguồn.
- So sánh byte với `set` hoặc benchmark tốc độ: không đo.
- Double hashing, kích thước counter 4 bit: S1 có nhắc counter 4 bit [S1 §2.5] nhưng ngoài phạm vi; không cần nói.
