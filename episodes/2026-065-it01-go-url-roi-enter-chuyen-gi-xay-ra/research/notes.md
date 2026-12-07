# Notes — Gõ URL rồi Enter

## Số RFC TLS (đã kiểm chứng 2026-11-28)
RFC 9846 là thật: TLS 1.3, tháng 7/2026, header "Obsoletes: ... 8446"; trang info RFC 8446 ghi "Obsoleted by RFC 9846" [S5, S6]. Ghi "TLS 1.3 (RFC 9846, thay RFC 8446)" nếu cần số RFC; trên hình nên chỉ ghi "TLS 1.3". Nếu một nguồn thứ cấp vẫn dẫn RFC 8446 thì không sai về lịch sử nhưng đã lỗi thời.
Lưu ý: TLS 1.2 vẫn còn dùng; MDN nói TLS 1.2 full handshake cần 2 round trip, 1.3 cần 1 [S11]. Không cần số đó trong video.

## Các bước (khuyến nghị đúng 6 vòng game-show, mỗi vòng 1 thẻ)
1. **Tách URL**: scheme, host, (port), path, query, fragment [S1]. Trình duyệt biết "https" nghĩa là dùng TLS qua kết nối [S7].
2. **DNS**: hỏi tên miền để lấy địa chỉ IP [S2, S11]. Nuance: kết quả thường được cache (theo TTL) [S2, S3, S11].
3. **TCP**: bắt tay ba bước SYN, SYN-ACK, ACK để mở kết nối [S4, S11].
4. **TLS** (nếu https): bắt tay thêm để mã hoá và xác thực server [S5, S11, S7].
5. **HTTP**: gửi request, nhận response (status line + header + body) [S7, S8].
6. **Hiển thị**: parse HTML thành DOM, kết hợp CSS thành render tree, layout, paint [S11, S12].
Tổng 6 vòng ~ 60–75 s ở nhịp 10–12 s mỗi vòng, vừa khung.

## Nuance: chọn MỘT câu duy nhất
Khuyến nghị: "Thực tế thường nhanh hơn thế, vì DNS và kết nối hay được dùng lại hoặc lấy từ cache." Câu này bao cả cache DNS [S2, S11], kết nối tái sử dụng (HTTP/1.1 persistent) [S8], cache HTTP [S7]. Không đủ chỗ cho HTTP/3: nếu cần, ghi vào mô tả/caption "HTTP/3 chạy trên QUIC (UDP), không dùng TCP" [S9] thay vì trong lời đọc. Nếu bắt buộc nói về TCP ở vòng 3, thêm từ "thường" ("thường mở kết nối TCP").

## Nuance bổ sung (không đưa vào VO, cho scriptwriter tránh nói sai)
- Reuse: HTTP/1.1 mặc định dùng persistent connection; nhiều request đi chung một kết nối [S8]. Vì thế các bước 3–4 không lặp cho mỗi request.
- Cache: một cache có thể trả response mà không cần đi tới server gốc [S7]; khi đó bước 3–5 có thể bị bỏ.
- DNS cache: TTL là tối đa, không bắt buộc, resolver có thể chặn trần [S3 = RFC 2181 §8].
- HTTP/3 = HTTP trên QUIC, QUIC chạy trên UDP [S9]. Khi đó không có TCP handshake; QUIC tích hợp TLS 1.3 (không kiểm trong tập này, nên không nói "QUIC có TLS" trừ khi mở RFC 9001).
- https upgrade: gõ "example.com" không scheme, hoặc http với host có HSTS, trình duyệt có thể tự dùng https [S10]. Là chi tiết, bỏ qua trừ khi muốn.
- TLS handshake: TLS 1.3 full cần 1 round trip [S11]; có 0-RTT/resumption, không đưa vào.
- Hiển thị không phải bước cuối thật sự: parse HTML gặp CSS/JS/ảnh sẽ kích hoạt thêm request (bài này bỏ qua). Parse HTML gồm tokenization rồi tree construction [S12].
- DNS không phải "bắt tay": chỉ là truy vấn/đáp.

## Khẳng định cần reword
- Brief "ít nhất 4 lần bắt tay trên mạng": KHÔNG có nguồn. Thật ra chỉ TCP (ba bước) và TLS được gọi là handshake [S4, S11]; DNS là truy vấn. Đề xuất mở bằng: "Trước khi thấy chữ nào, trình duyệt phải hỏi DNS, bắt tay TCP, bắt tay TLS rồi mới gửi HTTP." Không nói "4 lần".
- "TCP mở kết nối" cho mọi trường hợp: sửa thành "thường" (HTTP/3 dùng QUIC/UDP) [S9].
- "https dùng TLS mã hoá phiên HTTP": đúng, thêm "và xác thực server" [S7: server authenticated + confidentiality + integrity].
- "DNS đổi tên miền thành IP": ổn khi nói "thường hỏi DNS"; thực tế có thể lấy từ cache hoặc file hosts (file hosts không nằm trong nguồn đã đọc, đừng nói nếu không cần).
- "Trình duyệt vẽ trang": nói "phân tích HTML thành cây DOM, ghép CSS, tính bố cục, vẽ" [S11].
- Số ms: không dùng.

## Ví dụ mở đầu
Chỉ dùng kịch bản tự nhiên "gõ một URL rồi Enter" (không cần postmortem). Ví dụ URL trên hình: `https://example.com/index.html` (domain dành riêng cho ví dụ [S13]); phân rã scheme/host/path theo [S1].

## Code
`research/code/url_to_response.py` (chạy được, Python 3.9.6, output ở `output.txt`) [S14]. Thể hiện được: tách URL, getaddrinfo, connect, GET, status line `HTTP/1.1 200 OK`. Hạn chế: server cục bộ, http không TLS; bắt tay TCP do OS làm nên code không "thấy" SYN. Nếu đưa code lên hình, dùng vài dòng chính và ghi đó là http cục bộ. Không đưa số đo mạng.

## Không tìm được nguồn
- "Có ít nhất 4 lần bắt tay" (nguồn cho con số 4): không tìm thấy; bỏ.
- Số ms cho từng bước: không dùng, không tìm.
- HSTS/hosts-file/preload trên mọi trình duyệt: chỉ có RFC 6797 cho quy tắc UA; hành vi từng trình duyệt chưa kiểm.
- QUIC tích hợp TLS 1.3: chưa mở RFC 9001, đừng khẳng định.
