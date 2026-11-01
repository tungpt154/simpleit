# research/code — ds37

Demo **kiểm chứng** (brief không có code trên màn hình). Không đưa tên máy chủ NTP, IP hay con số đo được lên video như số liệu chung — đây là một lần chạy trên một máy, phụ thuộc mạng.

## File
- `ntp_offset.py` — tự gửi gói NTPv4 chế độ client (mode 3) tới 3 máy chủ, mỗi máy 5 lần, ghi bốn mốc T1–T4 và tính `offset θ = ½[(T2−T1)+(T3−T4)]`, `delay δ = (T4−T1)−(T3−T2)` đúng công thức RFC 5905 §8 [S1]. In thêm `δ/2` (thành phần sai số trong `λ = δ/2 + ε`, RFC 5905 §4, §10). Chỉ đọc, **không** chỉnh đồng hồ máy.
- `output-ntp.txt` — output lần chạy (dòng đầu là mốc giờ UTC).
- `output-sntp.txt` — đối chiếu bằng công cụ hệ thống `/usr/bin/sntp` (macOS) cùng thời điểm.
- `order_demo.py` — mô phỏng **giả định** (không phải số liệu thật) tình huống brief: trống làng Chè nhanh 90 phút; xếp theo giờ ghi trên thư → sai; trạm đánh số khi nhận → một thứ tự chung nhưng không phải thứ tự gửi; khi lệch < khoảng cách giữa hai việc thì giờ ghi xếp đúng.
- `output-order.txt` — output của `order_demo.py`.

## Môi trường
- macOS 15.5 (build 24F74, Darwin 24.5.0), Python 3.9.6 (chỉ thư viện chuẩn), `/usr/bin/sntp` của macOS.
- Máy chủ: `time.apple.com`, `time.google.com`, `pool.ntp.org` (mặc định; đổi được bằng tham số: `python3 -I ntp_offset.py <server> ...`).
- Chạy: 2026-10-31T21:57Z (= 2026-11-01 giờ Việt Nam).
- Chạy lại: `python3 -I ntp_offset.py`, `python3 -I order_demo.py`, `sntp -t 3 time.apple.com`.

## Kết quả chính (khớp `notes.md`)
1. Máy chạy demo (tiến trình đồng bộ giờ `timed` của macOS đang chạy, `/etc/ntp.conf` = `server time.apple.com`) vẫn **chậm hơn ~80 ms** so với cả ba máy chủ → đồng bộ không đưa lệch về 0 [E1].
2. Ba máy chủ cho offset gần như nhau (~+79 → +83 ms) nhưng **delay khác nhau** (≈ 6 ms tới ≈ 64 ms), nên khoảng sai số `δ/2` cũng khác nhau (≈ 3 ms tới ≈ 32 ms) → sai số phụ thuộc đường mạng [S1 §3, §4, §8].
3. Lần 1 tới `pool.ntp.org`: delay 107 ms, offset +131 ms — lệch ~50 ms so với các lần sau, nhưng vẫn nằm trong `δ/2 ≈ 54 ms`. Minh hoạ: một lần đo qua đường mạng chậm/không đều cho ước lượng kém hơn; NTP lọc nhiều lần đo, nhiều máy chủ [S1 §10, §11; S2 §3.2].
4. `sntp` của hệ thống cho cùng offset (+0,080 s) với "±" khác nhau theo máy chủ. Man page của `sntp` trên macOS **không** định nghĩa con số "±" — không diễn giải nó; dùng `output-ntp.txt` (công thức có nguồn) làm bằng chứng.
5. `order_demo.py`: lệch 90 phút, hai việc cách nhau 30 phút → xếp theo giờ trên thư **SAI**; lệch 20 phút → **ĐÚNG**; trạm đánh số khi nhận luôn cho "Đình Sinh số 1" vì thư làng Chè đi 3 ngày (giả định) — **khác** thứ tự gửi thật [S3 tr. 561, 563; S4 §7.1].

Không có thông tin định danh nào trong output ngoài tên/IP máy chủ NTP công cộng.
