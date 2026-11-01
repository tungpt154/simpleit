# research/code — ds44

Demo **kiểm chứng** (brief không có code trên màn hình). Số trong `output.txt` là kết quả mô phỏng của một lần chạy; **không** đưa lên màn hình như số liệu, trừ khi gắn nhãn rõ "mô phỏng minh hoạ" (và fact-checker đồng ý).

## File
- `rehash_demo.py` — 100.000 khoá giả (`ho-0` … `ho-99999`), băm bằng 8 byte đầu của SHA-256 (thư viện chuẩn). Đo khi đi từ N lên N+1 nút:
  1. `hash(key) mod N` — tỉ lệ khoá đổi nút; trong đó bao nhiêu khoá chuyển giữa **hai nút cũ**.
  2. Vòng consistent hashing, mỗi nút **1 điểm** (không virtual node).
  3. Vòng, mỗi nút **10 / 100 / 200 điểm** (virtual nodes).
  - Với vòng: 20 lần thử (mỗi lần một cách đặt điểm ngẫu nhiên khác nhau qua `salt`), báo trung bình/min/max tỉ lệ khoá phải dời, độ lệch tải lúc N nút (max/mean, min/mean), và đếm số khoá chuyển sang một nút **cũ** (phải bằng 0 — tính đơn điệu, Karger 1997 §4.2).
  - Luật trên vòng: khoá thuộc điểm đầu tiên theo chiều kim đồng hồ (successor), như Chord §4.2 / Dynamo §4.2.
  - Cuối: với 1 điểm và 100 điểm, nút mới nhận khoá **từ những nút cũ nào**.
- `output.txt` — output (dòng đầu là mốc giờ UTC). Run 1: N=5→6. Run 2: N=10→11.

## Môi trường
- macOS (Darwin 24.5.0), Python 3.9.6, chỉ thư viện chuẩn (`hashlib`, `bisect`, `statistics`).
- Chạy: 2026-10-31T21:54Z (= 2026-11-01 giờ Việt Nam). Lệnh: `python3 -I rehash_demo.py 100000 5 20` và `python3 -I rehash_demo.py 100000 10 20`. Chạy ~3 giây mỗi lần. Kết quả tất định (không dùng số ngẫu nhiên; "ngẫu nhiên" đến từ hàm băm với salt cố định).

## Kết quả chính (N=5→6, 100.000 khoá)
| Cách chia | Khoá phải dời | Ghi chú |
|---|---|---|
| `mod N` | 0,8346 (lý thuyết N/(N+1) = 5/6 ≈ 0,833) | 0,667 tổng số khoá chuyển **giữa hai sổ cũ** — không phải dồn sang sổ mới |
| Vòng, 1 điểm/nút | TB 0,166; min 0,001; max 0,580 (20 lần thử) | lệch tải tệ nhất: một nút gấp 3,5 lần trung bình, một nút gần như không có khoá |
| Vòng, 10 điểm/nút | TB 0,167; min 0,093; max 0,267 | tệ nhất max/mean 1,96 |
| Vòng, 100 điểm/nút | TB 0,165; min 0,149; max 0,204 | tệ nhất max/mean 1,26; min/mean 0,83 |
| Vòng, 200 điểm/nút | TB 0,165; min 0,149; max 0,184 | tệ nhất max/mean 1,19 |

- Trên vòng, **không** khoá nào chuyển giữa hai nút cũ (0 ở mọi cấu hình) → khớp Karger 1997 §4.2: "No items move between old buckets."
- 1 điểm/nút: nút mới chỉ lấy khoá của **một** nút cũ (nút kề). 100 điểm/nút: nút mới lấy một ít từ **cả năm** nút cũ (không đều nhau tuyệt đối: 2,1% … 4,5%) → khớp Dynamo §4.2 "accepts a roughly equivalent amount of load from each of the other available nodes".
- Run 2 (10→11): `mod N` dời 0,910 (lý thuyết 10/11 ≈ 0,909); vòng TB 0,092–0,100 (lý thuyết 1/11 ≈ 0,091).

## Giới hạn
- Khoá giả, phân bố đều theo hàm băm; không mô phỏng khoá "nóng" (ds15), sao chép nhiều bản (replication), hay chi phí chuyển dữ liệu thật.
- N/(N+1) cho `mod N` là **suy luận toán học** (với băm phân bố đều: khoá giữ chỗ khi và chỉ khi `h mod N == h mod (N+1)`, tức 1/(N+1) số khoá), được demo xác nhận; **không** có câu nguyên văn trong nguồn A đã đọc (S1 Azure: "reassigns most keys"; S2 Karger: "almost every item").
