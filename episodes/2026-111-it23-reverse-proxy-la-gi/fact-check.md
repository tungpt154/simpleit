# Fact-check — 2026-111-it23-reverse-proxy-la-gi

- **Script đã kiểm:** script.vi.md (v1.0)
- **Người/agent kiểm:** fact-checker
- **Ngày:** 2026-12-08
- **Kết quả lần 1:** failed (0 blocker, 1 major, 5 minor). Không sửa script; chỉ đề xuất.

## Nguồn đã tự mở lại (2026-12-08)
| Nguồn | Mở được? | Ghi chú |
|---|---|---|
| S4 MDN X-Forwarded-For | có (WebFetch) | Nguyên văn: "a de-facto standard header..."; "A standardized version of this header is the HTTP `Forwarded` header, although it's much less frequently used."; "Not part of any current specification."; "must only use IP addresses added by a trusted proxy"; thêm cảnh báo: nếu server nối trực tiếp được từ internet thì không phần nào của danh sách đáng tin |
| S5 MDN Proxy servers | có (WebFetch) | "reverse proxies (used to control and protect access to a server for load-balancing, authentication, decryption or caching)"; "Forward proxies can hide the identities of clients whereas reverse proxies can hide the identities of servers." Trang còn mục "Load balancing" và "Cache static content" |
| S1/S2 RFC 9110 | có (WebFetch cắt ở 100k ký tự, rồi tải `.txt` từ rfc-editor.org) | 3.7: proxy "chosen by the client", gateway "(a.k.a. "reverse proxy")...forwards them inbound to another server or servers... load balancing of HTTP services across multiple machines"; 15.6.3: 502 = "received an invalid response from an inbound server" |
| S3 RFC 7239 | có (WebFetch) | Abstract; 8.1 "cannot be relied upon to be correct..."; Mục 1 gọi X-Forwarded-For là "non-standard header fields"; 8.3 "widely used" |
| S10 SSL Termination (docs.f5.com) | có (WebFetch lỗi chứng chỉ, mở bằng curl, tách text) | Trang chỉ mô tả cấu hình HTTPS server (`listen 443 ssl`, `ssl_certificate`, `ssl_certificate_key`); không nhắc reverse proxy, không nói gì về kết nối phía sau, trừ ghi chú `proxy_ssl_*` cho HTTPS upstream |
| S8 NGINX Reverse Proxy (docs.f5.com) | có (curl) | "Sends the request to a specified proxy server / Fetches the response / Sends the response back to the client"; "A common use of a reverse proxy is to provide load balancing." |
| S6 nginx proxy module | có (curl) | `proxy_pass` "...and an optional URI to which a location should be mapped"; "If the proxy_pass directive is specified with a URI, ... the part of a normalized request URI matching the location is replaced..." |
| S7 / S9 nginx | có (curl) | server_name "Sets names of a virtual server"; load_balancing: mặc định round-robin |
| RFC 5737 | có (curl, nguồn mới) | "203.0.113.0/24 (TEST-NET-3) are provided for use in documentation." |
| nginx "How nginx processes a request" | có (curl, nguồn mới) | "nginx tests only the request's header field "Host" to determine which server the request should be routed to." |

## Khẳng định
| # | Khẳng định | Vị trí | Loại | Nguồn | Verdict | Mức độ | Đề xuất |
|---|---|---|---|---|---|---|---|
| C1 | Reverse proxy (gateway) nhận request, chuyển tới server khác, trả response | VO nhịp 2, 9 | FACT | S1, S8, S6 | verified | — | Giữ |
| C2 | Forward proxy do client chọn; reverse proxy phía server | VO nhịp 3 | FACT | S1, S5 | verified | — | Giữ |
| C3 | Client "có thể" không thấy backend | VO nhịp 3 | FACT | S5 | verified | — | Giữ "có thể". "nên" nối "đứng phía server" với "có thể không thấy" là suy diễn nhẹ nhưng không vượt S5. Khi dựng hình không vẽ "luôn ẩn" |
| C4a | Chọn backend theo đường dẫn | VO nhịp 5 | FACT | S7, S6, S8, code | verified | — | Nhãn nginx `location` + `proxy_pass` là ví dụ cấu hình, giữ |
| C4b | Chọn theo tên host | VO nhịp 5 | FACT | S7 "virtual server" chưa đủ; trang "How nginx processes a request" đủ | partially (nguồn thiếu, khẳng định đúng) | minor | Bổ sung vào sources.md URL https://nginx.org/en/docs/http/request_processing.html ("tests only the request's header field Host to determine which server the request should be routed to"). Demo chỉ làm theo đường dẫn; VO không nói demo làm theo host, đúng |
| C5 | Load balancing | VO nhịp 5 | FACT | S1, S5, S8, S9 | verified | — | Không nói round-robin trong VO, đúng |
| C6 | Cache | VO nhịp 5 | FACT | S1, S5, S6 | verified | — | Không nói "nhanh hơn", đúng |
| C7 | "giữ chứng chỉ TLS để nói HTTPS với client" | VO + hình nhịp 5 | FACT | S5 ("decryption"), S10 | partially | minor | S10 chỉ chứng minh nginx giữ certificate+key và phục vụ HTTPS cho client, không gắn với vai trò reverse proxy; S5 chỉ có từ "decryption". Ghép hai nguồn thì đủ cho câu hedge "công dụng thường gặp". VO và hình không nói gì phía sau (HTTP thường/mã hoá lại): đạt. Đề xuất: khi ghi sources.md, đổi mô tả S10 thành "nginx giữ certificate+key và phục vụ HTTPS (trang không nhắc reverse proxy)", thêm S5 vào cột hỗ trợ cho C7. Không thêm chữ "kết thúc TLS" / "giải mã rồi gửi HTTP" lên hình |
| C8 | Backend thấy kết nối từ proxy; IP gốc có thể nằm trong `Forwarded` hoặc `X-Forwarded-For` | VO nhịp 6 | FACT | S3, S4, code | verified | — | Giữ "có thể" |
| C9 | X-Forwarded-For "phổ biến nhưng không thuộc spec"; `Forwarded` (RFC 7239) | VO + hình nhịp 6 | FACT | S4, S3 | verified | minor | MDN: "de-facto standard", "Not part of any current specification". RFC 7239 mục 1 gọi là "non-standard". Hình "không thuộc spec" nên thêm "hiện hành" cho khớp MDN (ví dụ "không thuộc spec hiện hành"), hoặc để nguyên vì VO hedge. Không nói "ít dùng hơn" trong VO, đúng |
| C10 | Header có thể bị giả; chỉ tin IP do proxy tin cậy thêm | VO nhịp 7 | FACT | S3 8.1, S4 | verified | — | Giữ |
| C11a | `X-Forwarded-For: 203.0.113.9, 127.0.0.1` | hình nhịp 7 | FACT (chạy code) | output.txt dòng 3 | verified | — | Khớp |
| C11b | "203.0.113.9: địa chỉ dùng cho tài liệu" | hình nhịp 7 | FACT | RFC 5737 mục 3 | verified (cần bổ sung nguồn) | minor | Thêm vào sources.md: S11 hạng A, RFC 5737 https://www.rfc-editor.org/rfc/rfc5737.html, truy cập 2026-12-08, trích "203.0.113.0/24 (TEST-NET-3) are provided for use in documentation." Có thể giữ cụm trên hình. Sau khi thêm S11, gắn `[S11]` vào C11 |
| C11c | "proxy nối thêm địa chỉ của mình ở cuối" (127.0.0.1 là proxy) | cột Visual nhịp 7 | FACT (code) | `mini_reverse_proxy.py`: `me = self.client_address[0]` | **wrong** | **major** | Code nối địa chỉ của bên đã kết nối tới proxy (client, ở demo là 127.0.0.1), không phải địa chỉ của proxy. nginx cũng vậy (thêm địa chỉ của client). Nếu hình vẽ "proxy thêm địa chỉ của chính nó" thì dạy sai cách XFF hoạt động. Sửa cột Visual nhịp 7: "Client gửi một thẻ header giả; proxy nối thêm địa chỉ của bên vừa kết nối tới nó (ở demo là 127.0.0.1) ở cuối; phần do client gửi viền cảnh báo, phần proxy thêm viền xanh". Hình nhịp 6 "127.0.0.1 (proxy)" cho `client_addr_seen` vẫn đúng |
| C12 | Demo: `/app/home?x=1` → A thấy `/home?x=1`; `/api/users` → B thấy `/users`; cắt tiền tố là lựa chọn của demo | VO + hình nhịp 1, 4 | FACT (code) | output.txt dòng 1–2; S6 | verified | — | Khớp. Hình "không phải mọi proxy" giữ |
| C13 | Backend B tắt → demo trả 502, lựa chọn của demo | VO + hình nhịp 8 | FACT (code) | output.txt dòng 5; S2 | verified | — | Giữ "là lựa chọn của demo". RFC chỉ nói 502 cho "invalid response", VO không nói RFC quy định: đúng |
| C14 | "Theo mình, nếu chỉ có một proxy, nó là điểm đơn lẻ có thể hỏng" | VO + hình nhịp 8 | OPINION | không nguồn A | accepted as OPINION | minor | Giữ, với điều kiện: đọc rõ "Theo mình" và giữ thẻ "Theo mình" tách khỏi FACT. Câu có hedge "có thể", là suy luận kiến trúc phổ biến, không mang số liệu. Không đổi thành "luôn/sẽ". Có thể cắt nếu quá giờ (script đã cho phép) |
| C15 | Ví dụ mở đầu là giả định | VO + hình nhịp 1 | ASSUMPTION | — | verified (đã đánh dấu) | — | VO nói "Ví dụ giả định", hình có nhãn |
| H1 | Hook: "Ai chia request về đúng server?" | nhịp 1 | — | — | verified | — | Trả lời ở nhịp 2, chứng minh bằng output dòng 1–2. Không clickbait. Câu nhịp 2 "Đó là việc của reverse proxy" hơi tuyệt đối; hedge ở nhịp 5 ("công dụng thường gặp"). Chấp nhận |
| H2 | Không "nhanh hơn", không "bảo mật hơn", không "luôn ẩn backend", không so sánh sản phẩm | toàn bài | — | — | verified | — | Đã rà VO và cột On-screen: không có |

## Code
- File: `research/code/mini_reverse_proxy.py` + `output.txt`. Python 3.9.6, `python3 -I`, timeout 60: exit 0, `diff` với `output.txt` rỗng (khớp từng byte), kết thúc bằng "OK: tat ca assert deu dung". Sau khi chạy không còn tiến trình `mini_reverse_proxy` treo (`ps` rỗng); `finally` đóng server và join thread.
- Chuỗi output không dấu trên hình: `XFF gia -> 203.0.113.9, 127.0.0.1` và `backend B tat -> 502` khớp output.txt từng chữ; script cho phép giữ nguyên không dấu (phải đúng như vậy khi dựng, không tự thêm dấu vào dòng output).
- Lưu ý người xem: ở dòng 1 và 2, `x_forwarded_for` và `client_addr_seen` cùng là `127.0.0.1` vì client và proxy cùng máy; hình nhịp 6 gán một giá trị là "proxy", một là "IP gốc". Nên có nhãn "demo: client và proxy cùng ở localhost" (script đã có "địa chỉ trong demo: localhost"; giữ).
- Chưa chạy Python 3.12+ (README đã nói); chỉ dùng thư viện chuẩn, giữ nhãn 3.9.6.
- Đoạn code trong script (nhịp 4 và 7) khớp nguyên văn file; comment nhịp 7 "nối thêm IP của kết nối" đúng. Chỉ cột Visual nhịp 7 (C11c) sai.

## Hook & tiêu đề
Được nội dung chứng minh. Hook #1 nói "ví dụ giả định", nêu tình huống cụ thể, nhịp 2 trả lời. Tiêu đề "Reverse Proxy là gì?" khớp nội dung.

## Bảo mật, PII, ẩn danh
- [x] Không PII, không credentials, không EXPERIENCE nên không cần ẩn danh.
- [x] Nội dung có tính bảo mật nhẹ (XFF giả): chỉ ở mức giáo dục & phòng thủ ("chỉ tin IP do proxy tin cậy thêm"), demo trên localhost, địa chỉ tài liệu (RFC 5737). Không có payload nhắm mục tiêu thật.
- [x] Không hướng dẫn giấu nguồn gốc request để né chặn IP.

## Tổng kết
- Blocker: 0 · Major: 1 (C11c, Visual nhịp 7 nói proxy nối "địa chỉ của mình") · Minor: 5 (C4b, C7, C9, C11b, C14)
- Việc scriptwriter cần làm: (1) sửa cột Visual nhịp 7 như đề xuất C11c; (2) bổ sung vào sources.md: RFC 5737 (S11), nginx "How nginx processes a request" (S12), chỉnh mô tả S10 và cột hỗ trợ C7; (3) tuỳ chọn: "không thuộc spec hiện hành" ở hình nhịp 6.
- Câu cần sửa kèm đề xuất: xem C11c. Các nhịp 5, 6, 8 (VO) không phải sửa; riêng nhịp 5 TLS giữ nguyên câu hiện có.
- `gates.fact_check: failed`. Khi sửa C11c, chỉ cần fact-checker đọc lại cột Visual nhịp 7 và sources.md, không cần chạy lại code.

---

# Lần kiểm 2 (delta) — 2026-12-08

- **Kết quả:** passed (0 blocker, 0 major, 0 minor còn lại). Không sửa script/sources; lịch sử lần 1 giữ nguyên ở trên.

## Nguồn mở lại
| Nguồn | Kết quả |
|---|---|
| S11 RFC 5737 (rfc-editor.org .txt) | Mở được. Mục 3: "...and 203.0.113.0/24 (TEST-NET-3) are provided for use in documentation." (câu ngắt dòng trong file). Trích trong sources.md khớp (có dấu "..." hợp lệ). |
| S12 nginx request_processing | Mở được. "In this configuration nginx tests only the request's header field "Host" to determine which server the request should be routed to." Khớp nguyên văn. |
| S4 MDN X-Forwarded-For | Mở lại: mục Specifications "Not part of any current specification." Nhãn "(de-facto, không thuộc spec hiện hành)" khớp. |
| S10 (mô tả mới) | Mô tả mới "chỉ là cấu hình HTTPS server của nginx (ssl_certificate, ssl_certificate_key); trang không nhắc reverse proxy. Dùng cùng S5" trung thực, khớp phát hiện lần 1. S5 đã được thêm cột hỗ trợ C7. |

## Kiểm lại
| # | Nội dung | Verdict |
|---|---|---|
| C11c | Visual nhịp 7 nay: proxy nối địa chỉ "của bên vừa kết nối tới nó (ở demo là 127.0.0.1)". Code: `me = self.client_address[0]` rồi `f"{prior}, {me}"`; output.txt dòng 3 `203.0.113.9, 127.0.0.1`. Khớp | fixed |
| Nhịp 6 | "127.0.0.1 (proxy)" cho `client_addr_seen` vẫn đúng; không còn chỗ nào nói proxy nối "địa chỉ của mình" (rà toàn script, bảng claims, ghi chú) | verified |
| C9 | On-screen "de-facto, không thuộc spec hiện hành" khớp MDN; VO vẫn "không thuộc spec" kèm hedge | fixed |
| C4b | Nhãn nhịp 5 [S12] đúng và có nguồn | fixed |
| C7 | Nhãn [S5, S10], chỉ ở mức "giữ certificate + key, phục vụ HTTPS cho client"; VO/hình không nói phía sau | verified (partial được chấp nhận, đã hedge) |
| C11b | [S11] gắn ở nhịp 7 | fixed |
| Mới | Không có "nhanh hơn"/"bảo mật hơn", hedge "có thể" còn nguyên, VO không đổi, OPINION nhịp 8 vẫn gắn nhãn | verified |

## Code
Chạy lại `python3 -I mini_reverse_proxy.py`: exit 0, diff với output.txt rỗng, kết thúc "OK: tat ca assert deu dung"; không còn tiến trình treo (pgrep rỗng).

## Tổng kết lần 2
Blocker 0 · Major 0 · Minor 0. `gates.fact_check: passed`.

---

# Delta fact-check chữ trên hình (sau dựng) — 2026-12-08

- **Phạm vi:** bảng "Chữ trên màn hình" đầu `storyboard.md` + đối chiếu `video/film.js` (chuỗi thật vẽ lên hình, nhịp 6–8). Không sửa storyboard/script/video.
- **Kết quả:** passed giữ nguyên (0 blocker, 0 major). 1 minor khuyến nghị (nhịp 7), 2 ghi chú.
- **Code:** chạy lại `python3 -I mini_reverse_proxy.py`: `diff` với `output.txt` rỗng (SAME), kết thúc "OK: tat ca assert deu dung".

| Nhịp / nhãn | Verdict | Ghi chú / đề xuất |
|---|---|---|
| Cờ "Ví dụ giả định · minh hoạ," / "không phải production · Python 3.9.6" (nhịp 1, 2, 4, 6, 7, 8) | verified | Khớp script nhịp 1 và code (3.9.6); `film.js` TAGGED = {1,2,4,6,7,8} |
| 1: `GET /app/home?x=1`, `/home?x=1`, `GET /api/users`, `/users` | verified | Khớp output.txt dòng 1-2 |
| 1: chữ cái A, B trên hộp | verified | Khớp tên backend trong code/output (`'backend': 'A'/'B'`) và lời "backend A/B" |
| 1: dấu `?` ở ô giữa | verified | Là dấu hỏi minh hoạ cho câu hook, không phải khẳng định; nhịp 2 trả lời. Không clickbait |
| 2: REVERSE PROXY · nhận request → chuyển tới backend → trả response | verified | C1 (S1, S8) |
| 3: FORWARD PROXY phía client, client chọn / REVERSE PROXY phía server, client có thể không thấy backend | verified | C2, C3. Giữ "có thể", không "luôn". A/B trên hộp: minh hoạ, ổn |
| 4: tiền tố bị cắt + "Cắt tiền tố: lựa chọn của demo, không phải mọi proxy" | verified | C12, S6 |
| 5: theo đường dẫn / theo tên host / load balancing / cache / giữ chứng chỉ TLS cho HTTPS | verified (TLS partial như C7, đã hedge) | Bỏ dòng "ví dụ nginx: location + proxy_pass" không làm hình sai hay thiếu nguồn: đó chỉ là chữ minh hoạ, VO không nói; nguồn S6/S7/S12 vẫn đỡ khẳng định "đường dẫn/tên host". Không còn tên sản phẩm trên hình, tốt hơn |
| 6: `127.0.0.1` "(proxy)", "địa chỉ trong demo: localhost", `Forwarded` (RFC 7239), `X-Forwarded-For` (de-facto, không thuộc spec hiện hành) | verified | `client_addr_seen`=127.0.0.1 là địa chỉ bên kết nối tới backend = proxy: đúng. Nhãn spec khớp MDN S4 |
| 7: `X-Forwarded-For:` `203.0.113.9`, `127.0.0.1`; "203.0.113.9: địa chỉ dùng cho tài liệu"; "chỉ tin IP do proxy tin cậy thêm" | verified | Chuỗi khớp output.txt dòng 3; S11; C10. Không có chữ nào nói 127.0.0.1 là "địa chỉ của chính proxy". Viền cảnh báo = client gửi, viền xanh = proxy nối: đúng |
| 7: hình (pictogram) chip `127.0.0.1` nằm ngay trên cổng, mũi tên xanh từ cổng lên chip | **partial (minor)** | `film.js`: chip c2 nằm phía cổng (x=690), mũi tên "proxy-nối" từ cổng lên chip. Proxy đúng là bên nối thêm, nhưng vì không có chữ nói giá trị là gì, người xem dễ đọc thành "127.0.0.1 = địa chỉ của proxy", chính hiểu lầm C11c. Đề xuất (không bắt buộc, không chặn gate): thêm một dòng nhỏ dưới chip hoặc cạnh mũi tên kết nối, ví dụ "127.0.0.1: bên vừa kết nối tới proxy (demo: localhost)". Nếu không thêm, QA nên xem lại khung nhịp 7 |
| 8: "backend B tắt → demo trả" `502`, "502: lựa chọn của demo" | verified | Output.txt dòng 5 `backend B tat -> 502`; không nói RFC quy định. Chữ trên hình có dấu ("tắt") là nhãn phim, không thay output: cho phép (script) |
| 8: thẻ "Theo mình" + "một proxy duy nhất = điểm đơn lẻ có thể hỏng" | verified | OPINION tách khỏi FACT (màu vàng, viền đứt, hiện sau câu "Theo mình"); giữ "có thể" |
| 9: REVERSE PROXY đứng trước backend, nhận request thay chúng | verified | C1 |
| outro: "Follow kênh và ấn thích để không bỏ lỡ video mới!" + "Giọng đọc tạo bằng TTS (AI)" | verified (không phải nội dung kỹ thuật) | Nhãn TTS đúng quy định |
| Bỏ nhãn "client" cạnh hình người | verified | Hình người là pictogram, VO nói "client" ở nhịp 2-3 và chữ "phía client" nhịp 3; thiếu nhãn không gây sai. Tuỳ chọn: giữ như vậy |
| Chữ gốc `cache`, `forward proxy`, `X-Forwarded-For`, `502` | verified | Đúng thuật ngữ gốc, không dùng chữ đọc TTS |
| Không "nhanh hơn", không "bảo mật hơn", không so sánh sản phẩm/HAProxy/nginx trên hình | verified | grep `film.js` không có |

## Cờ giả định ẩn ở nhịp 3, 5, 9 và thẻ outro
Chấp nhận được. Đó là nội dung khái niệm chung (định nghĩa, công dụng, tóm tắt), không phải kết quả demo; mọi số/chuỗi demo đều nằm ở nhịp có cờ. Lưu ý nhỏ: nhịp 3 có hộp A/B nhưng chỉ là sơ đồ, không có đường/chuỗi demo. Không cần hiện; nếu QA muốn thận trọng, bật `TAGGED` cho nhịp 3 (tuỳ chọn).

## Kết luận delta
`gates.fact_check: passed` giữ nguyên. Việc khuyến nghị: chú thích 127.0.0.1 ở nhịp 7 (minor, tuỳ chọn).

---

# Delta fact-check chữ mới sau QA lần 1 — 2026-12-08

- **Phạm vi:** bảng "Chữ trên màn hình" (storyboard, nhịp 3 và 7) + đối chiếu `video/film.js` (dòng 10, 229-233). Không sửa storyboard/script/video.
- **Code:** chạy lại `python3 -I mini_reverse_proxy.py`: exit 0, `diff` với `output.txt` rỗng.

| Chữ / thay đổi | Verdict | Ghi chú |
|---|---|---|
| Nhịp 7: "127.0.0.1: bên vừa kết nối tới proxy" + "(demo: localhost)" | verified | Code: `me = self.client_address[0]` rồi `f"{prior}, {me}"`; output dòng 3 `203.0.113.9, 127.0.0.1`. Trong demo client chạy trên cùng máy nên bên kết nối tới proxy là 127.0.0.1 = localhost. Không nói là địa chỉ của chính proxy; khớp đúng đề xuất lần trước. `film.js` khớp bảng (hiện sau chip 127). Nhịp 6 `127.0.0.1 (proxy)` là địa chỉ bên kết nối tới backend = proxy: vẫn đúng, hai chỗ không mâu thuẫn |
| Nhịp 3: bật cờ giả định (`TAGGED` có 3) | verified | Chữ cờ không đổi; nội dung nhịp 3 không có số/chuỗi demo, cờ chỉ thận trọng thêm |
| Chữ mới khác | không có | Bảng so với delta lần 1: chỉ khác hai dòng nhịp 7 (và chữ A/B nhịp 3, đã duyệt lần 1 như nhịp 1). Các dòng còn lại không đổi |

Blocker 0 · Major 0 · Minor 0. Minor lần trước (chú thích nhịp 7) đã được xử lý. `gates.fact_check: passed` giữ nguyên.
