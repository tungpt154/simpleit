# Notes — CORS có phải cơ chế bảo mật API? (SEC-09)

Môi trường: Python 3.9.6 (stdlib), 2026-12-07. Nguồn: xem `sources.md` (S1–S11). Chưa qua FACT-CHECK GATE.

## 1. Kết quả theo từng khẳng định của brief

| # | Khẳng định brief | Kết luận | Nội dung dùng được / cách nói đúng |
|---|---|---|---|
| 1 | SOP và CORS do trình duyệt thực thi; `Access-Control-Allow-Origin` cho JS từ origin khác đọc response | **Xác nhận, chỉnh lời** | Origin = protocol + host + port [S2]. SOP: "cross-origin reads are typically disallowed" (đọc thường bị cấm); "typically", không phải "luôn" [S2]. CORS là cơ chế dựa trên header để server chỉ ra các origin khác được phép mà "browser should permit loading resources" [S1]. Nói "cho phép trình duyệt cho JS ở origin đó đọc", không nói "server chặn/cho phép request". Chuẩn gốc: Fetch Standard §3.3, §4.10 [S4]. |
| 2 | Simple request vẫn tới server; trình duyệt chặn JS đọc kết quả | **Xác nhận cho simple request; CHỈNH cho request cần preflight** | Xem mục 2 bên dưới. Ngắn gọn: simple request được gửi, CORS check áp lên response sau khi nhận [S4 §4.4, §4.10, §3.3.7; S2; S8]. Request cần preflight: trình duyệt gửi OPTIONS trước, và CHỈ gửi request thật nếu preflight qua [S1, S4 §4.4]. |
| 3 | CORS không thay xác thực/uỷ quyền; client ngoài trình duyệt không bị hạn chế | **Xác nhận phần "không thay authn/authz"; phần "curl không bị hạn chế" CHỈNH về cách trích nguồn** | OWASP: "Non-public REST services must perform access control at each API endpoint" [S9]. CORS định nghĩa là việc của trình duyệt [S1, S4 §3.3 chia vai server/user-agent]. KHÔNG có câu nguyên văn nói "curl không bị CORS chặn" ở MDN/OWASP -> chỉ nêu như hệ quả + quan sát từ demo [S11: urllib gửi Origin lạ vẫn đọc 200; endpoint private trả 401 do thiếu token chứ không phải do CORS]. Đừng ghi "theo MDN, curl…". |
| 4 | `*` hoặc phản chiếu origin tuỳ tiện kèm credentials là sai | **Xác nhận, tách hai ý** | (a) `*` + credentials: không hợp lệ; trình duyệt chặn JS đọc response [S1, S3, S4 §3.3.5: "If credentials mode is 'include', then Access-Control-Allow-Origin cannot be *"]. Đây là lỗi cấu hình bị trình duyệt từ chối, không phải lỗ hổng. (b) Phản chiếu mọi `Origin` + cho phép credentials: về kỹ thuật trình duyệt chấp nhận, nên "absolutely any domain" đọc được response nhạy cảm của người dùng đang đăng nhập [S10, hạng B]; S3 (A) nói cách đúng: kiểm `Origin` với danh sách cho phép rồi mới trả lại [S3]. Nói "nguy hiểm", không nói "bị trình duyệt chặn". Credentials gồm cookie, TLS client cert, header authentication [S7]. |
| 5 | CORS không phải biện pháp chống CSRF đầy đủ | **Xác nhận** | PortSwigger: "CORS is not a protection against cross-origin attacks such as cross-site request forgery (CSRF)" [S10, B]. OWASP: simple request (form) "permitted to be sent to any origin" [S8]; JSON API nhận `text/plain` vẫn có thể bị CSRF [S8]. Chống CSRF xem tập SEC-03 (token, SameSite…), không lặp lại ở đây. Không nói "CORS vô dụng chống CSRF" tuyệt đối: OWASP cho phép dùng header tuỳ biến dựa trên preflight như một biện pháp, kèm điều kiện cấu hình chặt [S8]. |
| 6 | Demo `http.server` + `urllib` | **Xác nhận, kèm giới hạn** | `research/code/demo.py`, output thật [S11]. Demo chứng minh: server trả ACAO cho origin A, client không phải trình duyệt gửi Origin B vẫn đọc được 200 và server ghi nhận request; endpoint riêng vẫn 401 nếu thiếu token. Demo KHÔNG chứng minh trình duyệt chặn (không có trình duyệt); phần "trình duyệt chặn" là hàm mô phỏng theo [S4 §4.10] và phải gọi là mô phỏng. |

## 2. Simple request, preflight, và câu "request vẫn tới server" (chỗ dễ sai nhất)

**Điều kiện simple request** [S1, S4] (cả MDN và Fetch Standard khớp nhau):
- Method: GET, HEAD hoặc POST.
- Header đặt tay chỉ được là CORS-safelisted: Accept, Accept-Language, Content-Language, Content-Type, (Range, chỉ một dải). Giá trị mỗi header ≤ 128 byte [S4].
- Content-Type chỉ: `application/x-www-form-urlencoded`, `multipart/form-data`, `text/plain` [S1, S4].
- (MDN) Không đăng ký listener trên `XMLHttpRequest.upload`; không dùng `ReadableStream` [S1].
- Ngoại lệ có tên (không đưa lên hình): Fetch Standard §3.3.7 liệt kê vài Content-Type báo cáo (vd. `application/csp-report`) mà web content cũng gửi được không preflight [S4].
- Hệ quả hay gặp: `Content-Type: application/json`, header `Authorization`, method PUT/PATCH/DELETE -> cần preflight [S1: ví dụ `Authorization`; S4 danh sách safelisted]. (`application/json` và `PUT/DELETE` suy ra từ việc không nằm trong danh sách trên; MDN ví dụ ghi `text/xml` + custom header.)

**Câu đúng cho video:**
1. *Simple request:* trình duyệt gửi request kèm `Origin`, server xử lý và trả response; sau đó trình duyệt kiểm `Access-Control-Allow-Origin`; không khớp -> JS không đọc được response (JS chỉ thấy lỗi chung, chi tiết chỉ ở console) [S1, S4 §4.4/§4.10, S5]. Vì vậy server nên coi như request cross-origin dạng simple vẫn có thể đến và gây tác dụng [S4 §3.3.7, S8].
2. *Request cần preflight:* trình duyệt gửi `OPTIONS` hỏi trước "request thật có an toàn để gửi không" [S1]; request thật chỉ được gửi nếu preflight thành công [S4 §4.4, suy ra từ thuật toán]. Request OPTIONS thì vẫn tới server.
3. Hệ quả cho câu "nhiều request vẫn tới server" trong brief: đúng với simple request; với request cần preflight, chỉ OPTIONS tới server. Đừng nói "mọi request đều tới server".
4. Cách nói chính xác: **"request vẫn tới server, trình duyệt chặn JavaScript đọc response"** chỉ đúng cho simple request (GET/HEAD/POST với header, Content-Type "an toàn"). Đừng viết "CORS không chặn request" nói chung.
5. `fetch(..., {mode:"no-cors"})` gửi được request nhưng response là "opaque" (status 0, body không đọc được) [S5] — ngoài phạm vi, đừng đưa lên video trừ khi cần.

## 3. Hiểu lầm phổ biến / sắc thái (scriptwriter đừng đơn giản hoá sai)
- "CORS chặn người lạ gọi API" -> sai: nó nới lỏng một hạn chế của trình duyệt (SOP), không phải rào chắn ở server [S1, S2]. Kẻ không dùng trình duyệt chẳng cần xin phép CORS (suy từ định nghĩa; demo S11).
- "Thêm CORS là API an toàn" / "bỏ CORS là API an toàn" đều sai: an toàn API cần authn + authz ở từng endpoint [S9]. Cũng không nên nói "CORS vô dụng": nó có vai trò (mặc định cấm đọc cross-origin bảo vệ dữ liệu của người dùng khỏi JS của site khác) [S2, S4 §3.3].
- Cấu hình `Access-Control-Allow-Origin` quá rộng ĐỒNG NGHĨA mở cổng đọc cho JS ở origin khác; mức nguy hiểm phụ thuộc có credentials / dữ liệu nhạy cảm không [S10]. Thiếu header = trình duyệt cấm đọc, không có nghĩa server từ chối request.
- `*` hợp lệ khi không có credentials [S3, S4]; đừng nói "`*` luôn sai". API công khai, không credentials thì `*` là hợp lý [S1 ví dụ `*` cho "public-data"].
- "Origin: null" không nên cho phép [S3, S10]. Chỉ nêu nếu cần.
- Thiếu `Vary: Origin` khi trả origin cụ thể: MDN khuyên thêm [S3]; ngoài phạm vi.
- Lỗi "CORS error" trong console thường do cấu hình server thiếu header, không phải "server chặn bạn" [S5 nói JS chỉ thấy lỗi chung].
- Same-origin: khác port hoặc khác scheme cũng là khác origin [S2]. Ví dụ dùng tên miền dành cho tài liệu (`app.example`, `other.example`, `127.0.0.1`).
- Liên hệ SEC-03: nhắc một câu, link sang CSRF (token/SameSite), không dạy thêm.

## 4. Gợi ý ví dụ mở đầu
- Không có vụ việc công khai đã kiểm bằng nguồn A/B -> KHÔNG nêu vụ thật. Mở đầu bằng kịch bản giả định, ghi rõ giả định: "Bạn thêm CORS cho API. Một dòng curl vẫn gọi được." (hook của brief; được demo S11 chứng minh nếu API đó không yêu cầu token.) Lưu ý hook đúng với API không có authn; với endpoint có token thì curl không có token cũng bị 401 — và đó mới là lớp bảo vệ thật [S11, S9].

## 5. Code trên hình
- `code/demo.py` (đầy đủ, có assert, output ở `code/output.txt`, "ALL ASSERTS PASSED"). Cổng ngẫu nhiên: số cổng khác mỗi lần chạy (script không in cổng; nếu lên hình cổng, ghi "cổng ngẫu nhiên").
- `code/onscreen_sec09.py`: bản rút gọn, mọi dòng ≤ 27 ký tự (đã kiểm), chạy được, in `b'{}'`. Trên hình nên chiếu từng đoạn: (a) server đặt header `Access-Control-Allow-Origin` = origin A; (b) client `Request(..., headers={"Origin": B})` và `read()` thành công.
- Chuỗi dài `Access-Control-Allow-Origin` (25 ký tự) vừa một dòng 27; trong snippet đã tách `"Access-Control-"` / `"Allow-Origin"` do ngữ cảnh code; nếu muốn hiện nguyên chuỗi, đặt trong khung header riêng (không phải dòng code).
- Mô phỏng `browser_exposes` / `needs_preflight` trong `demo.py` nếu đưa lên hình phải ghi "mô phỏng".

## 6. An toàn (luật 9)
Chỉ khái niệm phòng thủ; không có exploit, không có trang tấn công, không payload đọc dữ liệu cross-origin. Domain dùng `*.example`, `127.0.0.1`. Phần khuyến nghị phòng thủ: kiểm authn/authz ở từng endpoint [S9], chỉ cho origin cần thiết và không phản chiếu tuỳ ý [S3, S10], không dùng `*` với credentials [S1, S3, S4], không đặt `null` [S3], không nhận simple content type nếu API chỉ dùng JSON [S8].

## 7. Thuật ngữ tiếng Anh cần phát âm (đọc theo tiếng Anh, KHÔNG phiên âm Việt)
Giữ nguyên chữ Latin trong cột VO và `pronunciation.tsv`; kiểm bằng `scripts/tts/tts.sh scripts/tts/en_check.py` (ASR `language="en"`). Cột "đọc" là cách đọc chuẩn tiếng Anh (Mỹ) để so; cột "thử biến thể" là đề xuất nếu bản chữ gốc FAIL (chưa chạy TTS trong bước research; scriptwriter/TTS phải kiểm).

| Thuật ngữ | Cách đọc tiếng Anh | Thử biến thể nếu FAIL | Ghi chú |
|---|---|---|---|
| CORS | "cors" (vần với "doors"/"force", /kɔːrz/) | `cors`; `C O R S` (đọc chữ cái) | Từ viết tắt đọc như một từ ("cors"), không đọc "xi-ô-ác-ét". Chọn một cách và dùng nhất quán. Nếu không ổn, dùng "Cross-Origin Resource Sharing" lần đầu |
| Cross-Origin Resource Sharing | "kross OR-ih-jin ri-SORS SHAIR-ing" | từng từ tách | Tên đầy đủ, nếu nêu |
| origin | "OR-ih-jin" | `or-i-gin` | Không đọc "ô-ri-gin" kiểu Việt |
| cross-origin / same-origin | "kross OR-ih-jin" / "saym OR-ih-jin" | `same origin` tách | |
| same-origin policy | "saym OR-ih-jin POL-ih-see" | | Hay viết tắt SOP: đọc chữ cái "S-O-P" nếu dùng (tránh dùng viết tắt) |
| header | "HED-er" | | `Access-Control-Allow-Origin`: "ak-SES kun-TROHL uh-LOW OR-ih-jin" (nếu đọc thành tiếng; nên chỉ để trên hình) |
| request / response | "ri-KWEST" / "ri-SPONS" | | |
| simple request | "SIM-pul ri-KWEST" | | |
| preflight | "PREE-flyt" | `pre flight` | Dễ bị đọc sai thành "pre-flit"; kiểm ASR |
| preflighted | "PREE-fly-tid" | | |
| browser | "BROW-zer" | | |
| server | "SUR-ver" | | |
| client | "KLY-unt" | | |
| curl | "curl" /kɜːrl/ (vần "girl"); một số người đọc "C-U-R-L" | `curl`; `C U R L` | Công cụ chính thức đọc "curl"; ASR hay nghe ra "girl"/"curl" khác nhau, kiểm kỹ |
| API | "A-P-I" (ay-pee-eye) | `A P I`, `a p i` | Style.md: "API" (tách chữ) không ổn định; thử `A P I` |
| endpoint | "END-point" | `end point` | |
| JavaScript | "JAH-vuh-skript" | | |
| JS | "J-S" | | Nên viết đầy đủ JavaScript |
| credentials | "kruh-DEN-shulz" | | `with credentials` |
| cookie | "KUH-kee" | | Đã PASS theo style.md |
| authentication / authorization | "aw-then-tih-KAY-shun" / "aw-thur-ih-ZAY-shun" | | Đã PASS theo style.md |
| token | "TOH-kun" | | Đã PASS |
| HTTP | "H-T-T-P" | `H T T P` | Style.md: viết liền không ổn định |
| HTTPS | "H-T-T-P-S" | `H T T P S` | |
| OPTIONS (method) | "OP-shunz" | | Chỉ hình, nếu đọc |
| GET / POST | "get" / "post" | | |
| JSON | "JAY-sun" | `J S O N` | Nếu nêu Content-Type |
| wildcard | "WYLD-kard" | | Đọc "ký tự đại diện" bằng tiếng Việt thì ổn hơn |
| localhost | "LOH-kul-host" | | |
| Python | "PY-thon" | | |
| urllib | "U-R-L lib" ("you-are-ell lib") | `U R L lib` | Chỉ nếu nhắc tên thư viện |
| CSRF | "C-S-R-F" | `C S R F` | Đã PASS theo style.md; nếu nhắc SEC-03 |
| OWASP | "OH-wasp" hoặc chữ cái | `O W A S P` | Không ổn định; tránh đọc nếu không cần |
| MDN | "M-D-N" | `M D N` | Chỉ nếu nêu nguồn |
| Origin: null | "null" | | Ngoài phạm vi |
| CSRF/SEC-03 | -- | -- | Tham chiếu tập khác bằng tiếng Việt |

Quy tắc: thuật ngữ trên màn hình (tên header, tên hàm) không cần đọc thành tiếng. Nếu VO nói tên header thì nói "header Access-Control-Allow-Origin" bằng giọng đọc tiếng Anh; ưu tiên diễn đạt "header cho phép origin" để tránh đọc chuỗi dài.

## 8. Việc sau FACT-CHECK GATE
Giữ ◐ ở `topic-map.md` đến khi gate `passed` (SEC-09). Topic file: `research-library/topics/cors.md` (đánh dấu chưa fact-check).

## 9. Không tìm được nguồn
Xem mục cùng tên trong `sources.md`: (1) câu nguyên văn hạng A về "curl/client ngoài trình duyệt không bị CORS hạn chế"; (2) câu nguyên văn "request tới server rồi mới bị chặn đọc" (chỉ có mảnh ghép + suy ra từ thuật toán); (3) vụ việc/CVE/số liệu phổ biến về CORS misconfiguration -> BỎ; (4) hành vi cookie mặc định trong fetch cross-origin -> không nói.
