# Fact-check — 2026-095-sec09-cors-co-phai-co-che-bao-mat-api

- **Script đã kiểm:** script.vi.md (v1)
- **Người/agent kiểm:** fact-checker (độc lập)
- **Ngày:** 2026-12-07
- **Kết quả:** **passed** (0 blocker, 0 major, 6 minor). Minor nên sửa trước storyboard; không chặn gate.

Phương pháp: tự tải lại trang sống S1 (MDN CORS, last modified Oct 28, 2026), S2 (MDN Same-origin policy), S9 (OWASP REST), S10 (PortSwigger) và so từng chữ. Fetch Standard (S4): tải HTML đầy đủ, tìm văn bản gốc cho §4.4 (HTTP fetch), §3.3.7, CORS-safelisted/unsafe, "Last Updated 30 November 2026". S3/S5-S8 không dùng trực tiếp trong VO ngoài S8 (CSRF, researcher mở lại 2026-12-07; không đổi). Chạy lại code; chạy `curl` thật.

## Khẳng định

| # | Khẳng định | Vị trí | Loại | Nguồn | Verdict | Mức | Đề xuất |
|---|---|---|---|---|---|---|---|
| 1 | "Bạn bật CORS cho API, nhưng một dòng curl vẫn gọi được nó, nếu API không đòi token." | VO 1 | FACT | S11 + curl_output.txt | verified bằng `curl 8.7.1` thật: `-H "Origin: http://other.example" /public` -> 200, thân đọc được, server chỉ cho `app.example` (xem Code) | — | Giữ "curl". Lưu ý m1 về nhãn "Demo · Python 3" |
| 2 | "Vậy CORS làm gì?" (câu hỏi hook) | VO 1 | — | — | được nhịp 2-8 trả lời | — | |
| 3 | "Thông thường, trình duyệt không cho JavaScript ở origin này đọc dữ liệu của origin khác." | VO 2 | FACT | S2 | verified: "Cross-origin reads are typically disallowed" (giữ hedge "Thông thường") | — | |
| 4 | "Origin là giao thức, tên miền và cổng." | VO 2 | FACT | S2, S1 | verified: "protocol, port (if specified), and host". Rút gọn "cổng" chấp nhận được | — | |
| 5 | "CORS là cách máy chủ cho phép một origin được đọc." | VO 2 | FACT | S1, S2 | verified: S2 "Use CORS to allow cross-origin access ... lets servers specify any other hosts from which a browser should permit loading"; S1 định nghĩa tương tự | — | |
| 6 | On-screen "Mặc định: JS origin khác không được đọc" | nhịp 2 | FACT | S2 | partially: bỏ hedge "typically" của VO | minor (m2) | Đổi thành "Thông thường: ..." |
| 7 | "Trong demo, máy chủ chỉ cho origin app.example. Chương trình Python gửi origin other.example vẫn đọc được dữ liệu." | VO 3 | FACT | S11 | verified (chạy lại demo.py + onscreen_sec09.py: 200, `b'{}'`) | — | |
| 8 | "Nó không phải trình duyệt, nên không có bước kiểm CORS." | VO 3 | ASSUMPTION (suy từ định nghĩa) | S1, S4, S10 | verified về ý: S10 (B) "CORS defines browser behaviors"; S4 §4.4 chạy "CORS check" trong thuật toán fetch của user agent; S1 "a browser should permit". Không có câu A nguyên văn về curl, nhưng đã có bằng chứng chạy thật (curl + urllib) | — | Có thể thêm S10 vào nhãn nhịp 3 |
| 9 | "Với yêu cầu đơn giản, như GET, yêu cầu vẫn tới máy chủ." | VO 4 | FACT | S4 §4.4, S2 | verified. Văn bản gốc §4.4: máy chủ trả response qua "HTTP-network-or-cache fetch", rồi "If request's response tainting is 'cors' and a CORS check for request and response returns failure, then return a network error". Tức CORS check áp sau khi đã gửi/nhận. S2: "Cross-origin writes are typically allowed" | — | Xem m3 (rút gọn "như GET") và m4 (trích §3.3.7 sai ngữ cảnh) |
| 10 | "Trình duyệt chỉ chặn JavaScript đọc phản hồi, nếu máy chủ không cho origin đó." | VO 4 | FACT | S4 §4.10/§4.4, S1 | verified cho simple request (network error cho JS = không đọc được). Có hedge điều kiện. Phần chặn là mô phỏng, đã ghi "Mô phỏng" | — | |
| 11 | "Yêu cầu phức tạp hơn, ví dụ kèm header Authorization, thì trình duyệt gửi preflight hỏi trước." | VO 5 | FACT | S1, S4 | verified. Fetch: preflight khi "CORS-unsafe request-header names ... is not empty"; Authorization không nằm trong safelist (Accept, Accept-Language, Content-Language, Content-Type, Range) nên bị preflight. MDN CORS chỉ nhắc Authorization ở mục preflight và redirect, không có ví dụ code | — | |
| 12 | "Lúc đó chỉ yêu cầu hỏi trước tới máy chủ. Yêu cầu thật chỉ gửi nếu preflight qua." | VO 5 | FACT | S1, S4 §4.4 | verified. S1: OPTIONS "in order to determine if the actual request is safe to send". §4.4: "Let preflightResponse be the result of running CORS-preflight fetch ... If preflightResponse is a network error, then return preflightResponse." (request thật không chạy tiếp) | — | Chỉ đúng với trình duyệt; đã giới hạn bằng "trình duyệt gửi" |
| 13 | "Quay lại demo. Đường dẫn riêng, không có token, trả 401, dù origin được phép. Có token thì được dữ liệu." | VO 6 | FACT | S11, curl_output.txt | verified (output.txt [4]; curl: không token + Origin `app.example` -> 401; có token -> 200) | — | |
| 14 | "Token và kiểm quyền ở từng đường dẫn mới là phần bảo vệ API." | VO 6 | FACT (nhấn) | S9 | partially->verified: S9 "Non-public REST services must perform access control at each API endpoint." S9 cũng nói không nên chỉ dựa vào API key cho tài nguyên nhạy cảm. "mới là" là cách nhấn, không sai ý | minor (m5) | Hedge nhẹ, nếu muốn: "Phần bảo vệ API nằm ở xác thực và kiểm quyền ở từng đường dẫn." Không bắt buộc |
| 15 | "CORS không vô dụng, nhưng cấu hình quá rộng, như phản chiếu mọi origin kèm đăng nhập, là mở cổng cho JavaScript lạ đọc dữ liệu người dùng." | VO 7 | FACT | S10 (B), S3 (A) | verified: S10 echo `Origin` + `Access-Control-Allow-Credentials: true` -> "absolutely any domain can access resources from the vulnerable domain", dữ liệu của nạn nhân qua cookie. S3: phải kiểm `Origin` với danh sách cho phép. Có điều kiện "kèm đăng nhập" | — | Chủ yếu hạng B cho ví dụ; ý khớp S3 (A) |
| 16 | "Chỉ cho origin cần thiết." | VO 7 | FACT (khuyến nghị) | S9, S3 | verified: S9 "Be as specific as possible and as general as necessary when setting the origins"; "Disable CORS headers if cross-domain calls are not supported/expected" | — | |
| 17 | "CORS cũng không phải cách chống CSRF." | VO 7 | FACT | S10 (B), S8 (A, gián tiếp) | verified: S10 "CORS is not a protection against cross-origin attacks such as cross-site request forgery (CSRF)." S8: simple request (form) "permitted to be sent to any origin", không preflight -> CORS không cản gửi. Không dùng "tuyệt đối vô dụng". Hạng B, nhưng không phải số liệu/sự cố nên chấp nhận | — | Không cần đổi; nếu muốn A, nêu thêm S8 trên hình |
| 18 | "Tóm lại: CORS quyết định JavaScript ở origin khác có được đọc phản hồi hay không. Bảo vệ API vẫn cần token và kiểm quyền." | VO 8 | FACT | S1, S2, S9 | verified. Hơi đơn giản hoá (CORS còn cho phép preflight/gửi cross-origin ở mức máy chủ cho phép), nhưng không thành sai | — | |
| 19 | "Theo mình, hãy coi CORS là cài đặt cho trình duyệt, không phải khoá cửa API." | VO 8 + hình | OPINION | — | đã đánh dấu ("Theo mình" trên VO và hình) | — | |
| 20 | On-screen: "CORS bật cho app.example", "khi API không đòi token", "dữ liệu giả", "Nguồn: MDN", "Nguồn: OWASP REST Security", "Nguồn: MDN, PortSwigger", "CORS ≠ chống CSRF (xem tập CSRF)" | hình | FACT | S1, S2, S9, S10 | verified. "xem tập CSRF" tham chiếu SEC-03 (089), tồn tại | — | Xem m6 |
| 21 | On-screen nhãn "Demo · Python 3" đứng cạnh `curl` | nhịp 1 | — | — | không sai nhưng dễ hiểu lầm: dòng curl không chạy bằng Python | minor (m1) | Xem m1 |
| 22 | Code (a), (b) trên hình | code | FACT | S11 | verified chạy được; `b'{}'` khớp lời nói | — | Cổng là cổng ngẫu nhiên |
| 23 | `/private` 401 / có token, 200, "dữ liệu giả" | hình | FACT | S11 | verified | — | |

## Minor cần scriptwriter/storyboarder xử lý

- **m1 (nhịp 1):** hook nói "curl", hình có "Demo · Python 3". Đã chạy curl thật nên chữ "curl" đúng; nhưng nhãn nên khớp. Đề xuất: ghi dòng curl với nhãn "curl 8.7.1, chạy thật trên máy local" (output: `research/code/curl_output.txt`), còn "Demo · Python 3" chỉ cho nhịp 3. Dữ liệu vẫn là "dữ liệu giả". Lệnh hiển thị trên hình nên là dạng `curl -H "Origin: http://other.example" http://127.0.0.1:PORT/public` (cổng ngẫu nhiên) hoặc bản rút gọn; không cần cắt dòng.
- **m2 (nhịp 2, on-screen):** "Mặc định: JS origin khác không được đọc" bỏ hedge "typically". Đề xuất "Thông thường: JS origin khác không được đọc".
- **m3 (nhịp 4):** "như GET" là rút gọn: GET kèm header lạ (ví dụ Authorization) lại cần preflight, mâu thuẫn nhẹ với nhịp 5 nếu người xem hiểu "GET = luôn đơn giản". Đề xuất VO: "Với yêu cầu đơn giản, như GET thường," (hoặc "như GET không kèm header đặc biệt,"). On-screen "Yêu cầu đơn giản (vd. GET)" -> "(vd. GET thường)".
- **m4 (sources.md / nhãn):** nhãn nhịp 4 và sources.md S4 trích "§3.3.7" làm bằng chứng simple request vẫn tới máy chủ. Văn bản thật của §3.3.7 là về ngoại lệ Content-Type (`application/csp-report`, ...) "servers should expect cross-origin web content to be allowed to trigger non-preflighted requests with the following non-safelisted Content-Type header values". Ý hẹp hơn dùng. Bằng chứng đúng là §4.4 (CORS check áp SAU network fetch). Sửa nhãn: `[S4 §4.4, §4.10; S2; S1]`, bỏ §3.3.7. VO không đổi. Nhờ researcher cập nhật sources.md.
- **m5 (nhịp 6):** xem #14; hedge không bắt buộc. Quyết định: chấp nhận nguyên văn, vì ngay trước đó đã có demo 401/200 chứng minh, và S9 nói access control at each endpoint là bắt buộc cho non-public API. Nếu TTS vượt thời lượng, không cắt câu này.
- **m6 (nhịp 7, tham chiếu):** "xem tập CSRF" phụ thuộc thứ tự phát hành (089 trước 095); đề xuất ghi vào publish.md, hoặc bỏ "xem tập CSRF" nếu không chắc.

## Các điểm được yêu cầu soi riêng

- **curl:** đã chạy thật (curl 8.7.1, macOS) vào server demo local; lưu `research/code/curl_check.py` + `curl_output.txt`. Kết quả: Origin lạ + không token -> 200 đọc được; `/private` không token -> 401 dù Origin được phép; có token -> 200. Hook "một dòng curl vẫn gọi được nó, nếu API không đòi token" **verified**, không cần đổi thành "client không phải trình duyệt". (Lưu ý: curl_check.py nạp phần đầu `demo.py` rồi chạy server riêng; không sửa demo.py.)
- **Nhịp 4 rút gọn simple request:** chấp nhận được với hedge "đơn giản"; nên đổi "như GET" thành "như GET thường" (m3).
- **Nhịp 5 preflight:** đúng; Authorization không safelisted nên bị preflight (Fetch + MDN). Chỉ đúng cho trình duyệt; VO nói "trình duyệt gửi preflight".
- **Nhịp 6 "mới là phần bảo vệ":** không cần hedge (m5/#14).
- **Nhịp 7:** "phản chiếu mọi origin kèm đăng nhập" verified (PortSwigger B + MDN ACAO A); "CORS không phải cách chống CSRF" verified (B, A gián tiếp), không tuyệt đối.

## Code
- `research/code/demo.py`: chạy lại (Python 3.9.6, `python3 demo.py`) -> exit 0, "ALL ASSERTS PASSED"; output khớp `output.txt` ([1] 200 đọc được; [2] mô phỏng False/True; [3] POST text/plain nhận; [4] 401/200; [5] `*`+credentials). Cổng ngẫu nhiên nên khác mỗi lần, không ảnh hưởng.
- `research/code/onscreen_sec09.py`: chạy lại -> in `b'{}'`, assert pass.
- `research/code/curl_check.py` -> `curl_output.txt` (mới, bằng chứng cho hook).
- Khớp lời nói: có. Lưu ý đã biết: `browser_exposes`/`needs_preflight` là mô phỏng, hình phải ghi "Mô phỏng"; demo không chứng minh hành vi trình duyệt thật (dựa trên nguồn A).

## Hook & tiêu đề
- Hook #1 được nội dung chứng minh: có (curl thật + demo 401; câu có điều kiện "nếu API không đòi token"). Không clickbait, tiêu đề "CORS có phải cơ chế bảo mật API?" được nội dung trả lời (CORS bảo vệ việc đọc của JS trong trình duyệt, không phải khoá API).

## Bảo mật, PII, ẩn danh
- [x] Có phần phòng thủ rõ (nhịp 6-8: token, kiểm quyền, origin hẹp).
- [x] Không exploit/payload/trang tấn công; chỉ `Origin` giả trong request tới server local của chính demo.
- [x] Không CVE, không vụ việc, không số liệu không nguồn (chỉ có "401", từ demo).
- [x] Domain `*.example` (dành cho tài liệu), `127.0.0.1`, token giả.
- [x] Không PII, không tên công ty; không nội dung EXPERIENCE nên không cần ẩn danh.
- Không có "không thể/luôn luôn" tuyệt đối trong VO (quét tay). "Theo mình" cho OPINION.

## Việc còn lại cho bước sau
- Đo TTS (VO ước ≈ 253 từ, 88 s trên bảng, vượt 80-85 s: cắt theo thứ tự đã ghi trong script nếu cần; không cắt "nếu API không đòi token", "Thông thường", "Theo mình", nhãn "mô phỏng").
- Delta fact-check cho chữ mới của storyboard (nhãn "mô phỏng", "curl 8.7.1", lệnh curl).

## Delta chữ trên hình (vòng 2, 2026-12-07; script v1.1 + mp4 đã dựng)

Phạm vi: `video/onscreen.json`, `exports/subtitles_vi.srt`, bảng chữ trên hình trong storyboard (cột Δ), khung trích từ mp4 (t = 1, 2,5, 10, 17, 20, 30, 40, 46,5, 50, 60,5, 62, 65, 72). Chạy lại: `python3 -I research/code/demo.py` (ALL ASSERTS PASSED), `onscreen_sec09.py` (in `b'{}'`), và chạy `curl 8.7.1` thật với lệnh đã chia 3 dòng bằng `\` vào server demo local: 200, `Access-Control-Allow-Origin: http://app.example`, body `{"data": "du lieu gia"}`; `/private` không token + Origin app.example: 401. Khớp `curl_output.txt`. Dòng code Python dài nhất ≤ 27 ký tự (assert trong onscreen.py); lệnh curl dài 33 ký tự là shell, ghi nhận.

| # | Chữ mới | Verdict | Ghi chú |
|---|---|---|---|
| D1 | Chip `ngoài trình duyệt` (B1, B3) | verified | curl và urllib không phải trình duyệt; S11. Đúng chỗ (khung 1, 17, 20). |
| D2 | Chip `trình duyệt` (B2, B4, B5) | verified | B4/B5 là mô phỏng, đã có chip "Mô phỏng". |
| D3 | Chip `kiểm quyền` (B6), `cấu hình CORS` (B7), `tóm lại` (B8) | verified | Nhãn chương, không thêm khẳng định. |
| D4 | Nhãn `API`, `trình duyệt`, `máy chủ`, `JS` | verified | Tên khối sơ đồ; không ngụ ý sai. |
| D5 | `{"data": "du lieu gia"}` (B1) | verified | Khớp output curl thật; có nhãn "dữ liệu giả". |
| D6 | Chip `Origin: http://app.example` (B6) | verified | Khớp `curl_output.txt` [2] (401 dù Origin được phép) và khung 46,5. |
| D7 | `token giả` (nhãn dưới khoá) | verified | Demo dùng token giả; không hiện chuỗi token. |
| D8 | Dòng `A = "http://app.example"`, `B = "http://other.example"` | verified | Là dòng 4-5 của `onscreen_sec09.py` chạy được; chuỗi lấy bằng code + assert. Không mâu thuẫn VO. |
| D9 | Caption `(b) client Python gửi origin B` | verified | Chỉ sửa dấu so với comment "gui" của script. |
| D10 | Lệnh curl chia 3 dòng bằng `\` | verified | Chạy lại đúng văn bản đã chia: 200, ACAO app.example, body giả. |
| D11 | `curl 8.7.1, chạy thật trên máy local` | verified | `curl -V` = 8.7.1; đã chạy thật. |
| D12 | `Mô phỏng` (B4, B5) | verified | Nhãn đúng bản chất `browser_exposes`/`needs_preflight`. |
| D13 | `Thông thường: JS origin khác không được đọc` | verified | Giữ hedge S2 (m2 đã áp), khung 10. |
| D14 | `vd. GET thường`, `OPTIONS: hỏi trước` | verified | m3 đã áp; OPTIONS theo S1. |
| D15 | Hàng `đọc được` ✓ (B1), `Quá rộng` ✗, `Chỉ cho origin cần thiết` ✓ (B7) | verified | Khớp script; B7 không có payload/trang tấn công. |
| D16 | "xem tập CSRF" | verified (vắng) | Không xuất hiện trên hình/phụ đề; m6 đã xử lý. |
| D17 | Ngụ ý "CORS vô dụng" | không có | B7 ghi `CORS ≠ chống CSRF` (hedge S10/S8 như vòng 1), VO nói "CORS không vô dụng". Không tuyệt đối hoá. |
| D18 | `other.example` hai vai (B2 máy chủ, B3 client tự khai Origin) | minor (rủi ro hiểu nhầm, không sai sự thật) | Khung 10 vẽ other.example bằng biểu tượng máy chủ; khung 20 là client Python (tờ giấy) và caption "gửi origin B". Phân biệt nhờ caption và pictogram. QA xem lại; không chặn. |

### Phụ đề (`subtitles_vi.srt`) so với VO v1.1
Khớp từng nhịp; số "401" viết số; CORS/API/curl/GET/JavaScript/Authorization/preflight chữ Latin; không có cụm đã cắt ("Origin là giao thức...", "Quay lại demo", "CORS cũng không phải cách chống CSRF"); không "xem tập CSRF". Câu "Theo mình" và "Thông thường" còn. Hai chỗ chấm câu của phụ đề lệch VO:
- **md1 (minor)** cue 18-19: VO "trả 401, dù origin được phép. Có token thì được dữ liệu." nhưng phụ đề ngắt "trả 401." / "Dù origin được phép, có token thì được dữ liệu." (khung 46,5 hiện câu này dưới hàng 401). Đọc riêng có thể hiểu "origin được phép thì có token mới được dữ liệu / origin là điều kiện", gần ngược với ý "origin được phép vẫn 401". Đề xuất: ngắt `trả 401, dù origin được phép.` / `Có token thì được dữ liệu.` (nguồn ngắt ở `video/tools/prepare.py` dòng 55 và `timeline.json`).
- **md2 (minor)** cue 26-27: kết "hay không?" trong khi VO là câu khẳng định "…hay không." (nhịp 8, "Tóm lại: CORS quyết định … hay không."). Dấu hỏi biến câu tóm tắt thành câu hỏi. Đề xuất: đổi thành dấu chấm (`prepare.py` dòng 57).

### Bảo mật/PII
Chỉ giáo dục & phòng thủ; domain `*.example`, `127.0.0.1`, token giả không hiện, không PII/CVE/payload. Đạt.

### Kết quả delta
0 blocker, 0 major, 3 minor (md1, md2, D18). Hạng mục còn mở từ BUILD-NOTES (không thuộc chữ trên hình): chưa nghe phát âm CORS/curl/API/401 (`ear?`); chưa xem full-speed; đo thời lượng thực: mp4 77,50 s.
**Gate `fact_check`: giữ `passed`.**
