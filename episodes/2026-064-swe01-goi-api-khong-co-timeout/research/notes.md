# Notes — SWE-01: Gọi API không có timeout

Môi trường đo: Python 3.9.6, requests 2.32.5, urllib3 2.6.3, macOS arm64, 2026-11-28 [S5]. Thư viện research: chưa có `topics/timeout.md`; tái dùng S3, S4 từ ds05 (đã mở lại 2026-11-28).

## Khẳng định và nguồn
1. `requests` mặc định không timeout: "By default, requests do not time out unless a timeout value is set explicitly." [S2]; "If no timeout is specified explicitly, requests do not time out." [S1]
2. Khuyến nghị: "Nearly all production code should use this parameter in nearly all requests. Failure to do so can cause your program to hang indefinitely" [S1]. Hậu quả mô tả ở S2: "your code may hang for minutes or more".
3. Đo thật: `requests.get(url)` tới server im lặng vẫn chờ khi bị kill ở 8,0 s; `timeout=(3, 5)` ném `requests.exceptions.ReadTimeout` sau 5,03 s [S5].
4. Tên ngoại lệ: `ReadTimeout` là lớp con của `Timeout` (MRO: ReadTimeout -> Timeout -> RequestException) [S5]; `requests.exceptions.Timeout` bắt được cả `ConnectTimeout` và `ReadTimeout` [S1 "a Timeout exception is raised"]. Trong demo cục bộ kết nối luôn thành công nên lỗi là ReadTimeout, không phải ConnectTimeout.
5. Ngữ nghĩa tuple: `(connect, read)`; một số duy nhất áp cho cả hai [S2]. connect = chờ thiết lập kết nối; read = chờ **giữa các byte** server gửi, thường tương đương chờ byte đầu tiên [S2].
6. **Không phải giới hạn tổng**: [S1] "not a time limit on the entire response download"; [S2] "Neither the connect nor read timeouts are wall clock". Đo: server nhỏ giọt 1 byte/2 s, `timeout=(3,5)` không lỗi, tổng 10,0 s [S5]. Cũng: connect timeout áp cho từng địa chỉ IP, domain có IPv4+IPv6 có thể lâu gấp nhiều lần [S2].
7. Chờ giữ tài nguyên: "it also holds on to the resources it was using for that request for a longer time"; "When a number of requests hold on to resources for a long time, the server can run out of those resources." [S3]. SRE: "Thread starvation can directly cause errors..." (Threads), "Running out of file descriptors..." (File descriptors), cascading failure = "a failure that grows over time as a result of positive feedback" [S4]. Demo nhỏ: pool 3 luồng, server im lặng, ở giây 2 chỉ 3/6 việc bắt đầu [S5] (minh hoạ, không phải bằng chứng về sập hệ thống).
8. Best practice: "set a timeout on any remote call" [S3]; "It's usually wise to set a deadline." [S4].
9. Chọn giá trị: không có nguồn cho số chuẩn. S3/S4 cảnh báo cả hai phía (quá cao tốn tài nguyên, quá thấp gây fail/retry) — cụ thể xem ds05 S1/S2. Chỉ nói "tuỳ dịch vụ".

## Ví dụ mở đầu
Demo local: server nhận kết nối nhưng không trả lời; `requests.get(url)` im lặng, không lỗi, không log.

## Hiểu lầm và sắc thái (scriptwriter lưu ý)
- Đừng nói "timeout=5 nghĩa là request xong trong 5 giây" — sai (S1, S2, demo 4).
- Đừng nói "treo vô hạn là chắc chắn": docs nói "may hang indefinitely"/"minutes or more".
- Câu "Nearly all production code..." thuộc Quickstart; tránh gán sai trang.
- `(3, 5)` chỉ là ví dụ; không gọi là giá trị khuyến nghị. Docs gợi ý connect hơi lớn hơn bội số của 3 (TCP retransmission window) — có thể bỏ, ngoài phạm vi.
- `timeout=None` chờ mãi cũng như không đặt; tham số rõ ràng không đủ nếu truyền None.
- Timeout không tự retry (ngoài phạm vi SWE-11); hết thời gian không có nghĩa tác dụng phụ chưa xảy ra (ds05 S1 — "A timeout or failure doesn't necessarily mean that side effects haven't happened.").
- Chỉ nguồn cho requests; thư viện/ngôn ngữ khác có mặc định khác: không khẳng định chung.
- Wall-clock: muốn giới hạn tổng cần cơ chế khác (deadline ở tầng ngoài); chưa có nguồn cụ thể cho cách làm -> chỉ nói "cần cơ chế khác" hoặc bỏ.

## Gợi ý chữ trên hình (≤ 27 ký tự/dòng; số bằng chữ số)
- `requests.get(url)` (18)
- `Không timeout = chờ mãi` (23)
- `Server im lặng. Code đứng yên.` (30 -> quá dài; dùng `Server im. Code đứng yên.` 25)
- `Sau 8 giây: vẫn chờ` (19)
- `timeout=(3, 5)` (14)
- `ReadTimeout sau 5 giây` (22)
- `(kết nối, đọc)` (14)
- `Không phải tổng thời gian` (25)
- `Chờ lâu = giữ luồng` (19)
- `Cạn luồng, lỗi lan ra` (21)
- `Mọi lời gọi mạng: có timeout` (28 -> quá dài; dùng `Lời gọi mạng cần timeout` 24)
- `Giá trị: tuỳ dịch vụ` (20)
Số giây "5,03 s", "8 s" là đo trên máy này; trên hình làm tròn "~5 giây".
