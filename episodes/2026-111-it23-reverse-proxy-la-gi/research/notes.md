# Notes — IT-23 Reverse Proxy là gì?

## Ví dụ mở đầu
Không có case study công khai đã đọc. Dùng ví dụ GIẢ ĐỊNH (ghi "giả định" trên hình và trong lời): một website có `/app` (giao diện) và `/api` (dữ liệu) chạy ở hai server khác nhau, người dùng chỉ gõ một địa chỉ. Chạy thật bằng code/mini_reverse_proxy.py (Python 3.9.6): `/app/home?x=1` tới backend A thấy `/home?x=1`; `/api/users` tới backend B thấy `/users` (xem code/output.txt).

## Khẳng định đã kiểm chứng
1. Reverse proxy nhận request, chuyển tới một hoặc nhiều server khác, trả phản hồi: VERIFIED. RFC 9110 gọi là gateway "a.k.a. reverse proxy": "acts as an origin server for the outbound connection but translates received requests and forwards them inbound to another server or servers" [S1]; nginx: "Sends the request to a specified proxy server / Fetches the response / Sends the response back to the client" [S8][S6].
2. Khác forward proxy: VERIFIED. Forward proxy "chosen by the client" [S1]; "A forward proxy acts on behalf of clients... forward proxies can hide the identities of clients whereas reverse proxies can hide the identities of servers" [S5]. Nói "đứng phía client/client chọn" vs "đứng phía server/client thường không biết".
3. Công dụng:
   - Routing theo đường dẫn: VERIFIED cho nginx `location` + `proxy_pass` [S7][S6][S8]; code demo tự làm. Theo host: `server_name` chọn virtual server [S7] (chỉ nói "nginx có thể cấu hình theo tên host", không đi sâu).
   - Cân bằng tải: VERIFIED [S1] ("partitioning or load balancing of HTTP services across multiple machines"), [S5], [S8], [S9]. Mặc định nginx là round-robin [S9] (chỉ là mặc định của nginx, đừng nói chung cho mọi proxy).
   - Cache: VERIFIED có thể [S1][S5][S6] (nginx `proxy_cache`, mặc định tắt `proxy_cache off`). Không nói "làm nhanh hơn".
   - Kết thúc TLS: PARTIAL. [S5] nói "decryption"; [S10] là trang "SSL Termination" của nginx (proxy giữ certificate+key, client nói HTTPS với proxy). Không có nguồn đã đọc cho chi tiết "phía sau là HTTP thường". Cách nói an toàn: "proxy có thể là nơi giữ chứng chỉ và xử lý HTTPS với client".
4. Client thường chỉ thấy địa chỉ proxy: PARTIAL, nói "có thể ẩn" [S5]. Demo: client chỉ biết cổng của proxy. IP gốc: backend thấy kết nối đến từ proxy; header `Forwarded` (RFC 7239, "disclose information lost in the proxying process, for example, the originating IP address") [S3] và `X-Forwarded-For` (de-facto, không thuộc spec hiện hành) [S4] báo IP gốc. Demo: `client_addr_seen` = địa chỉ proxy, `x_forwarded_for` = IP client.
5. Code Python: VERIFIED chạy thật, có assert, đóng sạch (code/README.md).

## Sắc thái
- Header IP gốc KHÔNG đáng tin tuyệt đối: client có thể tự gửi `X-Forwarded-For` giả, proxy chỉ nối thêm [S3 mục 8.1][S4]. Demo chứng minh: gửi "203.0.113.9" (địa chỉ tài liệu) -> backend thấy "203.0.113.9, 127.0.0.1". Chỉ tin phần do proxy mình kiểm soát thêm vào.
- RFC 9110 nói một intermediary có thể đổi vai tuỳ request ("switching behavior based on the nature of each request") [S1]; "reverse proxy" và "gateway" là cùng khái niệm trong RFC, còn "load balancer" là một công dụng, không phải loại riêng trong RFC.
- nginx mặc định không chuyển nguyên `Host` (đặt thành `$proxy_host`) [S6][S8]: backend có thể thấy Host khác với client gửi. Chỉ nói nếu cần; là hành vi nginx, không phải mọi proxy.
- nginx: có URI trong `proxy_pass` thì phần khớp của `location` bị thay [S6]; không URI thì khác. Demo cắt tiền tố là lựa chọn của code, không phải mọi proxy làm vậy.
- Một server có thể vừa phục vụ trực tiếp vừa proxy [S1].
- Reverse proxy thêm một điểm trung gian: là điểm đơn lẻ có thể hỏng nếu chỉ có một (suy luận kiến trúc, chưa có nguồn A trong lượt này; dạng [OPINION]/chung, hoặc bỏ). Demo: backend B tắt -> proxy trả 502 (RFC mô tả 502 cho "invalid response from inbound server" [S2]; dùng 502 cho trường hợp kết nối thất bại là lựa chọn của code).
- Bản demo: chỉ GET, không TLS, không streaming, không hop-by-hop; luôn ghi "minh hoạ, không dùng production".
- Chạy trên Python 3.9.6 thôi.

## Hiểu lầm phổ biến
- "Reverse proxy = load balancer": load balancing chỉ là một công dụng [S1][S8]; một proxy có thể chỉ có một backend.
- "Reverse proxy = firewall/bảo mật": S5 nói dùng để "control and protect access", nhưng không tự động an toàn; header IP có thể giả.
- "Forward và reverse proxy là hai sản phẩm khác nhau": khác ở vai trò/vị trí, cùng cơ chế chuyển tiếp.
- "Proxy làm site nhanh": không nguồn, không nói.

## CÓ THỂ nói
- Định nghĩa 1 câu theo [S1]/[S8]; phân biệt với forward proxy [S1][S5].
- Công dụng: routing theo đường dẫn/host, cân bằng tải, cache, giữ HTTPS (chỉ mức "có thể") — mỗi ý kèm "thường gặp", không "luôn".
- Header IP gốc (Forwarded / X-Forwarded-For) và việc chúng có thể bị giả.
- Nhắc nginx làm ví dụ cấu hình (`location` + `proxy_pass`) khi cần; ghi rõ là ví dụ.
- Demo Python chạy thật trên localhost, có chú "minh hoạ".

## KHÔNG được nói
- Mọi số hiệu năng, độ trễ, "nhanh hơn", "giảm tải X%", thị phần, "nginx nhanh nhất".
- So sánh/nhắc HAProxy, Envoy, Caddy, Traefik (HAProxy không đọc docs; không so sánh sản phẩm).
- "Client không bao giờ thấy backend" / "reverse proxy đảm bảo bảo mật".
- "Backend nhận HTTP thường sau TLS termination" như sự thật chung (chưa có nguồn).
- "Mọi reverse proxy mặc định round-robin", "mọi proxy cắt tiền tố đường dẫn".
- X-Forwarded-For là "chuẩn" (de-facto; chuẩn là Forwarded, ít dùng hơn [S4]).
- Hướng dẫn cấu hình để vượt kiểm soát truy cập, giấu nguồn gốc request để né chặn IP.
- Ví dụ giả định như chuyện thật; không có case study công khai.

## Không tìm được nguồn
Xem cuối sources.md.
