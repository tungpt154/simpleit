# Notes — CSRF: bị lợi dụng khi đang đăng nhập (SEC-03)

## Khẳng định ĐÃ KIỂM (có thể dùng)
1. CSRF: trang/nguồn độc hại lừa trình duyệt của người đã đăng nhập gửi request tới site đích; request mang credential của người dùng nên server tưởng là chủ ý [S1][S2][S3].
2. Điều kiện cốt lõi: trình duyệt tự gửi cookie của site đích kèm request, kể cả khi request được kích hoạt từ trang khác [S2][S3]; server chỉ dựa vào cookie thì "không phân biệt được request hợp lệ và request giả có xác thực" [S1].
3. Nhắm vào request ĐỔI TRẠNG THÁI (chuyển tiền, đổi email...) [S2][S1]. Kẻ tấn công không nhận response, nạn nhân nhận [S2]. So với XSS: CSRF không cần đọc dữ liệu, lợi dụng việc server tin cookie; còn XSS thì có thể phá mọi biện pháp chống CSRF [S1] (nói nhẹ, ngoài phạm vi chi tiết).
4. Phòng thủ chính: CSRF token (synchronizer token) "một trong những cách được khuyến nghị nhất" [S1], MDN xếp là biện pháp chính thứ nhất [S3]. Token: duy nhất theo session, bí mật, không đoán được; không để trong URL/log [S1]. Server so token trong request với token lưu cho session; kẻ ở trang khác không có token [S1]. Demo [S6].
5. Kiểm Origin/Referer: có Origin thì so với origin đích; không có thì so hostname của Referer; không xác lập được nguồn tin cậy thì từ chối; header thiếu hoặc `Origin: null` KHÔNG phải bằng chứng cùng origin [S1]. Demo từ chối khi thiếu Origin [S6].
6. SameSite là lớp BỔ SUNG (defense in depth), không thay thế biện pháp chính [S1][S3]. Strict: không gửi cookie ở mọi request cross-site; Lax: gửi cookie ở top-level navigation cross-site dùng safe method (GET), không gửi với POST/PUT/DELETE [S4][S3]. `SameSite=None` cần `Secure` [S4].
7. Không dùng GET cho thao tác đổi trạng thái [S1][S3]; lý do: Lax vẫn gửi cookie ở GET điều hướng top-level nên GET đổi trạng thái vẫn bị [S1][S4].

## Brief: điểm KHÔNG đứng vững / cần chỉnh
- Khẳng định 1 và 2 của brief ghi "MDN" hỗ trợ Origin/Referer: **MDN CSRF page KHÔNG liệt kê kiểm Origin/Referer** (liệt kê token, Fetch metadata, tránh simple request, SameSite) [S3]. Origin/Referer chỉ có nguồn OWASP Cheat Sheet [S1]. Không gán Origin/Referer cho MDN.
- Brief ghi "RFC 6265bis nếu cần": là **draft chưa thành RFC** [S5]; không gọi "RFC 6265bis" như chuẩn đã ban hành, cũng không dùng nó để nói chuẩn quy định mặc định Lax.
- Mâu thuẫn giữa nguồn OWASP: Community page liệt kê "validating the Referrer header" trong nhóm không hiệu quả [S2], còn Cheat Sheet (mới, chi tiết hơn) hướng dẫn kiểm Origin/Referer [S1]. => Nói "kiểm Origin/Referer là LỚP bổ sung, không đứng một mình, và thiếu header thì phải từ chối/dùng token". Không khẳng định nó là phòng thủ chính.
- Hook "một trang khác có thể khiến trình duyệt gửi yêu cầu đến trang đó": đúng, nhưng nên kèm "nếu server chỉ tin cookie" (hedge). Không nói "mọi site đều bị".
- Demo [S6] chỉ mô hình hoá: việc trình duyệt tự gửi cookie là giả định lấy từ [S2][S3], không phải thứ code chứng minh.

## Cần HEDGE
- Mặc định SameSite: S1 nói Chromium-based coi cookie không có SameSite là Lax, "Firefox và Safari thì không" (đọc 2026-12-07); S4 chỉ nói "some browsers"; S5 là draft. **Quyết định đề xuất: KHÔNG nêu mặc định trong video.** Nếu cần, chỉ nói "đừng giả định trình duyệt nào cũng tự bật SameSite; hãy đặt SameSite rõ ràng" [S1]. Không nêu phiên bản/năm trình duyệt.
- "Lax chặn POST cross-site": đúng theo định nghĩa, nhưng chế độ mặc định có ngoại lệ 2 phút cho POST [S4]; vì vậy tránh câu "Lax luôn chặn POST".
- SameSite tính theo "site" (gồm cả subdomain tin cậy): MDN nói phải tin mọi subdomain nếu dựa vào same-site [S3]; chỉ nói khi cần.
- Câu "CSRF token đủ an toàn" phải kèm: nếu app có XSS thì token cũng bị vượt qua [S1].

## Hiểu lầm phổ biến (nên nhắc/né)
- "Chỉ cho POST là đủ": [S2] liệt kê "accepting only POST" là không hiệu quả (mức nguồn cộng đồng OWASP). Có thể nhắc ngắn.
- "HTTPS là đủ" / "cookie bí mật là đủ": [S2] liệt kê không hiệu quả; HTTPS bảo vệ đường truyền, không ngăn browser gửi cookie. Nếu dùng, trích đúng [S2].
- CSRF vs CORS/same-origin policy: ngoài phạm vi (SEC-09); không nói "CORS chặn CSRF".

## Ví dụ mở đầu
Không tìm được vụ việc có nguồn -> dùng ví dụ giả định: người dùng đã đăng nhập "bank.example" (tên miền dành cho tài liệu), một trang khác khiến trình duyệt gửi yêu cầu chuyển tiền. Ghi "ví dụ giả định" trên hình hoặc lời. Ví dụ này khớp ví dụ ngân hàng của MDN [S3] (không cần nói đó là trích dẫn).

## Demo [S6]
Số liệu in ra (giả): bản chỉ kiểm cookie: request thật và request giả đều 200, số dư 100 -> 40. Bản kiểm token: thật 200, giả 403, token sai 403, số dư 100 -> 90. Bản kiểm Origin: thật 200, giả 403, thiếu Origin 403. Không có HTML/trang tấn công. Snippet trên màn hình nên rút từ `demo.py` (ngắn, ASCII).

## Thuật ngữ tiếng Anh sẽ xuất hiện trong lời đọc (cần dòng trong pronunciation.tsv, kiểm bằng ASR en)
CSRF (đọc tên chữ cái: C S R F; mẫu đã đạt khi để nguyên), cookie, token, CSRF token, session, request, server, browser (nếu dùng; hoặc "trình duyệt"), SameSite (thử `same site`), Lax, Strict, Origin, Referer (chính tả chuẩn của header, đọc "referrer"; thử biến thể), header, GET, POST (đọc tên chữ/từ tiếng Anh), login, XSS (C S R F / X S S), HTTP, state, synchronizer token (nếu dùng), Python, demo, defense in depth (nếu dùng). Rủi ro cao: SameSite, Referer, Lax, HTTP, GET/POST.

## An toàn nội dung
Chỉ phòng thủ. Không HTML form/auto-submit, không URL tấn công, không bypass SameSite/token, không login CSRF/JSON CSRF.
