# Script (vi) — Race condition xuất hiện ở đâu?

- **ID:** 2026-119-swe13-race-condition-xuat-hien-o-dau
- **Phiên bản:** v1
- **Số từ (VO):** ~265  → **Ước lượng:** ~75–85 s (nhiều thuật ngữ tiếng Anh và số; đo bằng TTS thử trước khi dựng)
- **Ý chính:** hai luồng cùng đọc-cộng-ghi một giá trị chung, xen kẽ sai thứ tự thì mất một lần cập nhật; đó là race condition.

## Phương án hook
1. "Hai luồng cùng cộng 1 vào bộ đếm 0. Kết quả có thể là 1, không phải 2." (trực tiếp, hiện đủ ngay: 0 + 1 + 1 = ?)
2. "Bộ đếm cộng hai lần mà chỉ tăng một lần. Ví dụ giả định này cho thấy vì sao."
3. "Có GIL, cộng 1 vẫn có thể mất. Thử xem."
**Chọn:** #1 — lý do: nêu đúng kết quả mà mô phỏng (D1) chứng minh, không phóng đại; nói "có thể".

## Kịch bản

| # | Thời điểm | VO (lời đọc) | On-screen (chữ/code) | Visual gợi ý | Nhãn |
|---|---|---|---|---|---|
| 1 | 0–8s | Hai luồng cùng cộng 1 vào một bộ đếm đang là 0. Kết quả có thể là 1, không phải 2. Đây là ví dụ giả định, mô phỏng theo thứ tự các bước. | Bộ đếm = 0 / 2 luồng, mỗi luồng +1 / Kết quả: 1 hay 2? / Ví dụ giả định | Hai luồng A, B cùng chạm một ô bộ đếm | ASSUMPTION · D1 |
| 2 | 8–22s | Phép cộng này có thể tách thành ba bước: đọc giá trị, cộng 1, rồi ghi lại. Tài liệu Python liệt kê i = i + 1 là không nguyên tử, dù đã có GIL. Nói chung, Python chỉ chuyển luồng giữa các lệnh bytecode. | tmp = shared["counter"] / tmp = tmp + 1 / shared["counter"] = tmp / 3 bước: đọc · cộng · ghi | Ba dòng code của một luồng, nhấn từng bước | FACT · S2 · D1 |
| 3 | 22–40s | Giờ xen kẽ. A đọc 0. B cũng đọc 0. A ghi 1. B cộng 1 vào giá trị 0 đã đọc, rồi cũng ghi 1. Hai lần cộng, kết quả chỉ là 1. | A read 0 / B read 0 / A write 1 / B write 1 / Kết quả: 1 (cần 2) | Hai luồng chạy từng bước theo trục thứ tự, bộ đếm nhấp nháy | FACT · D1 |
| 4 | 40–54s | Đây là race condition. Theo CWE-362, kết quả phụ thuộc thứ tự các luồng xen kẽ: đoạn mã cần truy cập độc quyền vào dữ liệu dùng chung, nhưng có khoảng thời gian đoạn mã khác chạy cùng lúc và sửa được nó. | Race condition / CWE-362: khoảng thời gian bị chen vào | Làm nổi khoảng giữa đọc và ghi | FACT · S1 |
| 5 | 54–68s | Cách thứ nhất là khoá. Khi một luồng đã giữ threading.Lock, luồng khác muốn lấy phải chờ đến khi khoá được nhả. Chạy lại lịch cũ: B chờ A xong, kết quả là 2. | with lock: / B chờ → kết quả 2 (cùng lịch) | Thanh khoá chắn B, rồi kết quả 2 | FACT · S3 · D1 |
| 6 | 68–80s | Cách thứ hai là bớt dùng chung dữ liệu, như CWE khuyên. Với cơ sở dữ liệu, PostgreSQL ở mức Read Committed bắt UPDATE thứ hai trên cùng một hàng chờ UPDATE đầu xong. Theo mình, nếu làm được, hãy gộp đọc và ghi thành một lệnh UPDATE. | Giảm dùng chung dữ liệu / Theo mình: một lệnh UPDATE (PostgreSQL, Read Committed) | Ba thẻ cách giảm; thẻ UPDATE gắn nhãn ý kiến | FACT · S1 · S4 · OPINION |
| 7 | 80–88s | Race có thể khó bắt khi khoảng thời gian hẹp. Video này chỉ mô phỏng. | Khó bắt khi khung thời gian hẹp / Chỉ là mô phỏng | Dòng chú thích cuối | FACT · S1 |

Nhãn: `FACT [S#]` · `OPINION` · `EXPERIENCE` · `ASSUMPTION` · `[UNVERIFIED]`

## Lời đọc liền mạch (để TTS)
Hai luồng cùng cộng 1 vào một bộ đếm đang là 0. Kết quả có thể là 1, không phải 2. Đây là ví dụ giả định, mô phỏng theo thứ tự các bước.
Phép cộng này có thể tách thành ba bước: đọc giá trị, cộng 1, rồi ghi lại. Tài liệu Python liệt kê i = i + 1 là không nguyên tử, dù đã có GIL. Nói chung, Python chỉ chuyển luồng giữa các lệnh bytecode.
Giờ xen kẽ. A đọc 0. B cũng đọc 0. A ghi 1. B cộng 1 vào giá trị 0 đã đọc, rồi cũng ghi 1. Hai lần cộng, kết quả chỉ là 1.
Đây là race condition. Theo CWE-362, kết quả phụ thuộc thứ tự các luồng xen kẽ: đoạn mã cần truy cập độc quyền vào dữ liệu dùng chung, nhưng có khoảng thời gian đoạn mã khác chạy cùng lúc và sửa được nó.
Cách thứ nhất là khoá. Khi một luồng đã giữ threading.Lock, luồng khác muốn lấy phải chờ đến khi khoá được nhả. Chạy lại lịch cũ: B chờ A xong, kết quả là 2.
Cách thứ hai là bớt dùng chung dữ liệu, như CWE khuyên. Với cơ sở dữ liệu, PostgreSQL ở mức Read Committed bắt UPDATE thứ hai trên cùng một hàng chờ UPDATE đầu xong. Theo mình, nếu làm được, hãy gộp đọc và ghi thành một lệnh UPDATE.
Race có thể khó bắt khi khoảng thời gian hẹp. Video này chỉ mô phỏng.

## Code trên màn hình
```python
tmp = shared["counter"]   # đọc
tmp = tmp + 1             # cộng
shared["counter"] = tmp   # ghi
```
(Trích từ `worker()` trong `research/code/demo.py`, chuỗi bước và kết quả sinh từ `research/code/onscreen_pip.py`; ví dụ giả định.)

## Takeaway (1 câu)
Đọc, cộng, ghi không nguyên tử trên dữ liệu dùng chung có thể làm mất cập nhật; khoá hoặc một lệnh gộp giúp tránh điều đó.

## Ghi chú cho fact-checker
- Đơn giản hoá: "Python chỉ chuyển luồng giữa các lệnh bytecode" là diễn giải của S2 (S2 nói chuyển giữa các lệnh bytecode). `i = i + 1` đại diện cho `counter += 1`; S2 không liệt kê `+=`, nên lời không nói `+=`. Code trên hình dùng `tmp = tmp + 1`.
- "đã bị mất một lần cập nhật" chỉ đúng với lịch mô phỏng của D1 (ví dụ giả định).
- Câu "gộp thành một lệnh UPDATE" là [OPINION]; S4 chỉ nói UPDATE thứ hai chờ rồi áp dụng lên phiên bản mới của hàng.
- Câu CWE-362 là diễn đạt lại bằng tiếng Việt, kiểm khớp nghĩa với S1.
- Số từ đếm bên dưới; cần đo TTS thật.
