# research/code — ds31

Demo **kiểm chứng** (không bắt buộc đưa lên màn hình; brief không có code trên màn hình). Nếu storyboard muốn dùng output này làm hình, chỉ dùng tên `example.com` và **không** đưa tên nhà cung cấp DNS lên màn hình (brief: ngoài phạm vi "tên sản phẩm DNS").

## File
- `dns_demo.py` — gọi `dig` để: (1) `+trace` chuỗi uỷ quyền root → `com` → `example.com`; (2) hỏi thẳng máy chủ authoritative của `example.com`; (3) hỏi một recursive resolver 3 lần cách nhau 5 giây.
- `output.txt` — output lần chạy ghi trong file (dòng đầu là mốc giờ UTC).

## Môi trường
- macOS (Darwin 24.5.0), Python 3 (thư viện chuẩn), `dig` DiG 9.10.6 (`/usr/bin/dig`).
- Resolver: `1.1.1.1` (tham số mặc định; đổi được: `python3 -I dns_demo.py example.com 8.8.8.8`).
- Chạy: 2026-10-31T21:18Z (= 2026-11-01 giờ Việt Nam).
- Lưu ý: resolver mặc định của máy chạy (một resolver mạng nội bộ/VPN, địa chỉ đã lược) không trả lời truy vấn `NS .`, nên `+trace` phải khởi đầu từ `@1.1.1.1`.

## Kết quả chính (khớp với notes.md)
1. `+trace`: root chỉ trả danh sách máy chủ của `com.` (NS, referral); máy chủ `com.` chỉ trả NS của `example.com.`; chỉ máy chủ authoritative của `example.com.` trả bản ghi `A`. → minh hoạ phân cấp & uỷ quyền [S1 §4.2, §4.3.2].
2. Hỏi thẳng authoritative: `example.com. 300 IN A …` — TTL gốc 300 giây do bên giữ vùng đặt [S1 §3.6].
3. Hỏi recursive resolver: TTL 235 → 69 → 21 (đều < 300) — câu trả lời lấy từ cache, đang đếm ngược tới hạn [S2 §3.2.1, S4 §8].
   - Con số **không** giảm đều 5 giây/lần vì một địa chỉ resolver công cộng có nhiều máy/cache phía sau (mỗi lần có thể trúng cache khác). Không dùng các con số này như số liệu trên màn hình.
4. Tên có hai bản ghi `A` (hai địa chỉ) — một tên có thể có nhiều địa chỉ [S2 §3.4.1].
5. Mỗi bước `+trace` mất vài chục ms ở lần chạy này — chỉ để minh hoạ "hỏi qua nhiều nơi tốn thời gian", **không** phải số liệu đưa lên video (phụ thuộc mạng).

`example.com` là tên dành riêng cho ví dụ [S10]. Địa chỉ IP trong output là của lần chạy này, có thể đổi.
