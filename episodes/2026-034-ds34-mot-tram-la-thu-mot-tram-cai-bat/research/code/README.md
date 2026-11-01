# research/code — ds34

`batch_sim.py`: mô phỏng **không dùng mạng thật** (dùng `asyncio.sleep`) để minh hoạ tỷ lệ:
100 request tuần tự ≈ 100 × RTT; một lô ≈ 1 × RTT + thời gian xử lý; song song 10 luồng ≈ 10 × RTT;
lô trả kết quả **từng món** (món nào lỗi); gom chờ (linger) làm món đầu chậm hơn.

- **Mọi con số là ASSUMPTION** (RTT 50 ms, 0,5 ms/món) — không phải benchmark, không được đưa lên màn hình như số đo thật.
- Môi trường: Python 3.9.6, macOS (Darwin arm64), chỉ thư viện chuẩn. Chạy 2026-11-01.
- Lệnh: `python3 -I batch_sim.py` → `output.txt`.
- Thời gian thực đo dao động vài chục ms do độ phân giải `sleep` của hệ điều hành; tỷ lệ mới là điểm cần minh hoạ.
- Không phải code để chiếu trên màn hình. Nếu script muốn chiếu code, phải viết lại và fact-checker kiểm.
