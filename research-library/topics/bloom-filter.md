# bloom-filter — Bloom Filter: trả lời nhanh, có thể sai một chiều

- **Tập dùng:** ALG-18 · **Cập nhật:** 2026-12-06 · **Trạng thái:** research xong; FACT-CHECK GATE của tập đã `passed` (2026-12-06, fact-checker độc lập — xem `fact-check.md` của tập). Gate kiểm các khẳng định dùng trong tập, không phải mọi dòng trong file này; dùng lại vẫn theo quy tắc ở README.
- **Một câu:** Mảng m bit + k hàm băm; trả lời "chắc chắn không có" hoặc "có thể có"; có false positive, không false negative khi không xoá; đổi bộ nhớ lấy độ chính xác.

## Khẳng định đã research

| # | Khẳng định | Nguồn (URL + mục) | Hạng | Truy cập | Từ tập |
|---|---|---|---|---|---|
| K1 | Bloom filter = cấu trúc dữ liệu ngẫu nhiên tiết kiệm bộ nhớ cho membership query; cho phép false positive | https://www.eecs.harvard.edu/~michaelm/postscripts/im2005b.pdf (Broder & Mitzenmacher, §1) | A | 2026-12-06 | alg18 S1 |
| K2 | Cơ chế: k hash đặt k bit; một bit 0 => chắc chắn không có; tất cả 1 => giả định có, sai với một xác suất | cùng S1, §2 | A | 2026-12-06 | alg18 S1 |
| K3 | f = (1 - e^(-kn/m))^k (xấp xỉ, hàm băm ngẫu nhiên hoàn hảo); k tối ưu = ln2·m/n, f = (1/2)^k ≈ 0.6185^(m/n); k nguyên, có thể chọn nhỏ hơn | cùng S1, §2 | A | 2026-12-06 | alg18 S1 |
| K4 | Xoá bằng đặt bit về 0 làm hỏng bộ lọc; counting Bloom filter là giải pháp | cùng S1, §2.5 | A | 2026-12-06 | alg18 S1 |
| K5 | Bigtable dùng Bloom filter cho SSTable: giảm disk seek; truy vấn hàng/cột không tồn tại phần lớn không chạm đĩa | https://static.googleusercontent.com/media/research.google.com/en//archive/bigtable-osdi06.pdf (§6 Bloom filters) | A | 2026-12-06 | alg18 S2 |
| K6 | Cassandra: dùng tránh kiểm mọi SSTable; `bloom_filter_fp_chance` mặc định 0.1 (LCS) / 0.01 (khác); 0.1 -> 0.01 cần khoảng 3x RAM | https://cassandra.apache.org/doc/latest/cassandra/managing/operating/bloom_filters.html | A | 2026-12-06 | alg18 S3 |
| K7 | Tự chạy (Python 3.9.6, n=1000, 100000 truy vấn lạ, SHA-256 salted): 4 bit/item k=3 đo 15.08% (lý thuyết 14.69%); 8 bit k=6 2.27% (2.16%); 10 bit k=7 0.80% (0.82%); 16 bit k=11 0.04% (0.05%); false negative 0; xoá ngây thơ làm 2 phần tử thật bị báo không có | `episodes/2026-085-alg18-bloom-filter-tra-loi-nhanh-co-the-sai/research/code/bloom_demo.py` + `output.txt` | A (tự chạy) | 2026-12-06 | alg18 E1 |

## Sắc thái và hiểu lầm phổ biến
- Sai một chiều: false positive có, false negative không (chỉ khi không xoá bit).
- Công thức là xấp xỉ; thực nghiệm khớp gần, không tuyệt đối.
- Không lưu phần tử; "có thể có" phải xác minh ở nguồn thật.
- Không dùng `hash()` built-in Python cho filter cần ổn định (kiến thức chung, chưa nguồn); demo dùng SHA-256.

## Không được nói (không có nguồn)
- Bài gốc Bloom 1970 (403, chỉ qua S1); tên sản phẩm/dịch vụ khác (Chrome, CDN, Redis...); benchmark tốc độ; so sánh byte với set; mô tả đời thực kiểu "dịch vụ X kiểm tên đăng nhập" (chỉ là ví dụ giả định).

## Ví dụ và demo dùng lại được
- `episodes/2026-085-alg18-bloom-filter-tra-loi-nhanh-co-the-sai/research/code/bloom_demo.py`, `output.txt` (Python 3.9.6, macOS arm64, 2026-12-06).
