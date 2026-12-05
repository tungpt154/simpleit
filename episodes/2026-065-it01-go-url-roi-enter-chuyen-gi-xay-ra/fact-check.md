# Fact-check — 2026-065-it01-go-url-roi-enter-chuyen-gi-xay-ra

- **Script đã kiểm:** script.vi.md (v1)
- **Người/agent kiểm:** fact-checker
- **Ngày:** 2026-11-28
- **Kết quả:** passed (0 blocker, 0 major, 4 minor)

Nguồn đã tự mở lại trong lần kiểm này: RFC 9846, 9293, 9114, 6797, 9112, 5737 (tải .txt từ rfc-editor.org), RFC 1035/2181 (mở để xác nhận có tồn tại và có mục TTL), MDN "Populating the page" (đọc trực tiếp). RFC 3986 và RFC 9110 dựa trên trích dẫn trong sources.md, đây là kiến thức nền ổn định, không có điểm nào trong script vượt quá những gì các RFC này nói.

## Khẳng định

| # | Khẳng định (nguyên văn) | Vị trí | Loại | Nguồn | Verdict | Mức độ | Đề xuất |
|---|---|---|---|---|---|---|---|
| 1 | "trình duyệt thường hỏi DNS, bắt tay TCP, bắt tay TLS, rồi mới gửi HTTP" | VO hook | FACT | S4, S11 | verified | — | Đúng thứ tự (MDN). "thường" bao các trường hợp cache/HTTP/3/http thuần. Không có "4 lần bắt tay". |
| 2 | "https / DNS · TCP · TLS · HTTP / 6 VÒNG" | on-screen hook | FACT | S11 | verified | — | Khớp VO, 6 vòng đúng nội dung. |
| 3 | "đọc ra giao thức https, tên máy chủ example.com và đường dẫn tới trang" (scheme / host / path) | VO + on-screen vòng 1 | FACT | S1 | verified | — | RFC 3986 §3: scheme, authority (chứa host), path. Script bỏ qua port, query, fragment, nhưng không nói "chỉ có 3 phần". example.com dành riêng theo RFC 2606 (S13). |
| 4 | "https báo hiệu sẽ có thêm bước mã hoá" | VO vòng 1 | FACT | S7 | verified | — | RFC 9110: https = kết nối TLS. |
| 5 | "muốn nối mạng thì cần địa chỉ IP... thường hỏi DNS... máy chủ DNS đáp lại bằng địa chỉ IP" | VO vòng 2 | FACT | S2, S11 | verified | — | MDN: "requests a DNS lookup ... name server that responds with an IP address". Bỏ qua resolver/A/AAAA, chấp nhận được, đã có "thường". |
| 6 | Địa chỉ IP trên hình ở vòng 2 | Visual vòng 2 | ASSUMPTION | S13 | partially | minor | Script ghi "dãy số địa chỉ giả (ví dụ minh hoạ, không phải IP thật)" nhưng chưa chỉ định dải. Đề xuất ghi vào storyboard: dùng đúng dải tài liệu RFC 5737 (đã xác nhận 192.0.2.0/24, 198.51.100.0/24, 203.0.113.0/24), vd. `203.0.113.7`, kèm nhãn "ví dụ". Không dùng IP thật của example.com. |
| 7 | "trình duyệt thường mở kết nối TCP tới máy chủ bằng bắt tay 3 bước: chào, đáp lại, rồi xác nhận" | VO vòng 3 | FACT | S4, S11 | verified | — | RFC 9293 §3.5 "three-way handshake"; MDN: "SYN, SYN-ACK, ACK". "Chào / đáp lại / xác nhận" là cách diễn đạt đời thường hợp lý: SYN = bên mở yêu cầu kết nối, SYN-ACK = bên kia đồng ý và đáp lại, ACK = xác nhận. Hình ghi nhỏ SYN, SYN-ACK, ACK nên không gây hiểu sai. |
| 8 | "(HTTP/3 dùng QUIC, không TCP)" | caption vòng 3 | FACT | S9 | verified | — | RFC 9114 §1: "HTTP/3 supports the same semantics over a new transport protocol: QUIC"; QUIC trên UDP (RFC 9000). Đúng. |
| 9 | "Xong, hai bên mới nói chuyện được" | VO vòng 3 | FACT | S4 | verified | — | Kết nối thiết lập xong mới truyền dữ liệu. |
| 10 | "Vì là https, hai bên bắt tay thêm 1 lần nữa. ... mã hoá đường truyền, và ... xác thực đúng máy chủ" | VO vòng 4 | FACT | S5, S7, S11 | verified | — | RFC 9846 Abstract: ngăn nghe lén, can thiệp, giả mạo; MDN: "encrypt communication, verify the server". Header RFC 9846 đã đọc: Standards Track, 07/2026, "Obsoletes: 5077, 5246, 6961, 7627, 8422, 8446"; Abstract: "obsoletes RFC 8446, which specified TLS 1.3". Cách nói không hứa "an toàn tuyệt đối". |
| 11 | "VÒNG 4 · TLS 1.3" | on-screen vòng 4 | FACT | S5, S11 | partially | minor | Thẻ có thể bị hiểu mọi kết nối https đều dùng 1.3; TLS 1.2 vẫn tồn tại (MDN nêu cả hai). Đề xuất: "VÒNG 4 · TLS" ở tiêu đề, dòng phụ "bản mới: 1.3", hoặc "TLS (bản mới: 1.3)". Không cần số RFC trên hình. |
| 12 | "Vòng này chỉ có khi dùng https" | VO vòng 4 | FACT | S7, S10 | verified | — | Đúng như câu chữ: với HSTS (RFC 6797 §8.3) UA đổi "http" thành "https" thì kết nối cũng là https, vòng TLS vẫn xảy ra, câu không sai. Không cần thêm "thường". |
| 13 | "Giờ trình duyệt mới gửi yêu cầu: cho tôi trang này" / "GET /index.html" | VO + on-screen vòng 5 | FACT | S7, S8 | verified | — | Request GET sau khi kết nối (và TLS) xong. HTTP/2, 3 mã hoá khác dòng text, nhưng ngữ nghĩa GET giữ nguyên (RFC 9110); đây là đơn giản hoá chấp nhận được. |
| 14 | "Máy chủ trả lời bằng dòng trạng thái, chẳng hạn 200 OK, kèm nội dung HTML" | VO + on-screen vòng 5 | FACT | S8, S14 | verified | minor (xem 14b) | RFC 9112: `status-line = HTTP-version SP status-code SP [ reason-phrase ]`. "chẳng hạn" đúng vai ví dụ. Output cục bộ `HTTP/1.1 200 OK` khớp. |
| 14b | "dòng trạng thái ... 200 OK" | VO vòng 5 | FACT | S8, S9 | partially | minor | "Dòng trạng thái" chỉ là cấu trúc văn bản của HTTP/1.1; HTTP/2/3 chỉ có mã 200, không có chữ "OK". Có thể chấp nhận vì có "chẳng hạn"; nếu muốn chặt: "trả lời kèm mã trạng thái, chẳng hạn 200 OK". |
| 15 | "Đến đây trang mới bắt đầu về tới nơi" | VO vòng 5 | FACT | S11 | verified | — | Nội dung HTML chỉ về sau request. |
| 16 | "đọc HTML và dựng thành cây DOM. Rồi ghép với CSS, tính xem mỗi phần nằm ở đâu, và vẽ ra màn hình" | VO vòng 6 | FACT | S11, S12 | verified | — | MDN: DOM, CSSOM, render tree (DOM + CSSOM), layout, paint, đúng thứ tự. "CSS" thay "CSSOM" là đơn giản hoá không thành sai. |
| 17 | "Lúc này bạn mới thấy chữ" | VO vòng 6 | FACT | S11 | partially | minor | Trình duyệt có thể vẽ từng phần khi HTML còn đang về; "mới thấy chữ" là mốc lần vẽ đầu, không phải "chỉ sau khi tải xong". Đề xuất: "Lúc này bạn mới thấy chữ đầu tiên." (ngắn, khớp hook "trước khi thấy chữ nào"). Ghi chú đơn giản hoá của script đã nói các bước chồng lấn. |
| 18 | "Thực tế thường nhanh hơn thế, vì DNS và kết nối hay được dùng lại hoặc lấy từ cache." | VO nuance | FACT | S2, S3, S7, S8, S11 | verified | — | MDN: IP "will likely be cached"; RFC 9112 §9.3 persistent connection; RFC 9110 cache. Dùng "thường/hay", không số ms. Đúng 1 câu nuance. |
| 19 | "DNS và kết nối được dùng lại" ; thẻ "bỏ qua vòng 2, 3, 4" | on-screen + visual vòng 8 | FACT | như 18 | verified | — | Là minh hoạ cho "thường"; không khẳng định luôn bỏ qua. |
| 20 | "Enter không phải 1 cú bấm, mà là cả chuỗi. Tách URL, hỏi DNS, mở kết nối, bắt tay TLS, gửi HTTP, rồi mới vẽ trang." | VO kết | FACT | tổng hợp | verified | — | Khớp các vòng, bỏ chữ TCP nhưng đã là "mở kết nối". |
| 21 | "Hết 6 vòng, bạn thắng!" ; "điểm", "trúng", "qua vòng", bảng điểm, cúp | VO + telop | — (thủ pháp) | — | verified | — | Là thủ pháp game-show, không khẳng định kỹ thuật; script đã ghi chú. Không telop nào nói điều sai về kỹ thuật. |
| 22 | "6 VÒNG: URL → DNS → TCP → TLS → HTTP → VẼ" | on-screen kết | FACT | tổng hợp | verified | — | Khớp. Bố cục 6 thẻ trong x=180–900, tâm 540 đúng. |

## Code
- File: `research/code/url_to_response.py` · Môi trường: `python3 -I`, Python 3.9.6 macOS · Kết quả chạy: rc=0, output giống hệt `research/code/output.txt` (diff không khác): `scheme: http | host: localhost | path: /index.html`, `getaddrinfo -> 127.0.0.1`, `connected`, `status line: HTTP/1.1 200 OK`, `body: <html><body>Xin chao</body></html>` · Khớp lời nói: có (tách URL, tìm địa chỉ, nối, GET, dòng trạng thái 200 OK). Code không lên hình; chỉ là http cục bộ, không minh hoạ TLS/DNS thật, script không dựa vào đó cho TLS.

## Hook & tiêu đề
- Được nội dung chứng minh: có. Hook liệt kê DNS, TCP, TLS, HTTP (đúng 4 việc, đúng thứ tự, không "4 lần bắt tay") và có "thường". Tiêu đề "Gõ URL rồi Enter: chuyện gì xảy ra?" không clickbait; "6 vòng" được nội dung đáp ứng đủ.

## Phát âm (pronunciation.tsv)
- Mọi chữ số/viết tắt trong VO đều có dòng: 3 bước, 6 vòng, 1 điểm, 1 lần, 1 bước, 1 cú, vòng 1 đến vòng 6, 200, OK, DNS, TCP, TLS, HTTP, HTTPS, URL, IP, HTML, DOM, CSS, Enter, example.com. Lưu ý (không phải lỗi nội dung): VO viết `https` chữ thường ở vòng 1, cần khớp không phân biệt hoa thường với dòng HTTPS và xử lý HTTPS trước HTTP; các dòng đều `ear?`, cần người nghe duyệt. Không có chữ số trần nào ngoài từ điển.

## Bảo mật, PII, ẩn danh
- [x] Không có thông tin nhạy cảm / PII (chỉ example.com theo RFC 2606; không tên hãng/trình duyệt).
- [x] Checklist ẩn danh: không áp dụng (không có EXPERIENCE).
- [x] Checklist bảo mật: không áp dụng (không có exploit/payload); IP minh hoạ cần dải RFC 5737 (xem #6).

## Tổng kết
- Blocker: 0 · Major: 0 · Minor: 4 (#6 dải IP minh hoạ, #11 thẻ "TLS 1.3", #14b "dòng trạng thái"/200 OK chỉ của HTTP/1.1, #17 "mới thấy chữ")
- Gate: **passed**. Các minor nên sửa trước khi dựng storyboard, không chặn.

## Theo dõi sau gate (2026-11-28)
Đã áp dụng nguyên văn các đề xuất minor, không thay đổi nội dung nào khác; `status.yaml` không đụng tới. Script lên v1.1, tổng 314 → 316 (từ/âm tiết viết).
- #11 (vòng 4 on-screen): "VÒNG 4 · TLS" kèm dòng phụ "bản mới: 1.3" (thay "TLS 1.3"); VO giữ nguyên.
- #6 (vòng 2): IP minh hoạ `203.0.113.7` kèm nhãn "ví dụ" (RFC 5737), ghi ở On-screen và Visual; không dùng IP thật.
- #14b (vòng 5 VO): "…trả lời kèm mã trạng thái, chẳng hạn 200 OK…" (thay "bằng dòng trạng thái").
- #17 (vòng 6 VO): "Lúc này bạn mới thấy chữ đầu tiên." (+2 âm tiết).
- `pronunciation.tsv`: dòng HTTPS đã có; ghi chú xác nhận khớp "https" chữ thường, không phân biệt hoa thường, xử lý trước HTTP (theo apply_lexicon, chưa chạy lại code).

## Theo dõi sau gate — rút gọn (2026-11-28)
Lý do: đo TTS thật (Hải Đăng) VO kết thúc 94,04 s, vượt mục tiêu ≤ 82 s. Script lên v1.2, 316 → 275 âm tiết viết. Chỉ xoá hoặc rút ngắn; không thêm khẳng định, số liệu hay từ mới; on-screen không đổi; `status.yaml` không đụng tới. Mọi hedge ("thường", "hay", "chẳng hạn") và câu nuance cache/dùng lại giữ nguyên. Cụm "bắt tay TCP", "bắt tay TLS", "bắt tay 3 bước" giữ nguyên. Các cụm bị xoá (nguyên văn v1.1):
- Vòng 0 (hook): xoá "mỗi vòng 1 bước. Vào vòng đầu!" → còn "Cùng chơi 6 vòng!".
- Vòng 1: xoá ", tí nữa mình tới" và câu "Được 1 điểm." (câu "Riêng https báo hiệu sẽ có thêm bước mã hoá" giữ).
- Vòng 2: xoá "chỉ biết tên, mà" (còn "Trình duyệt muốn nối mạng thì cần địa chỉ IP."); "Trúng, thêm 1 điểm." rút còn "Trúng!". Giữ "Nó thường hỏi DNS" và "Máy chủ DNS đáp lại bằng địa chỉ IP".
- Vòng 3: xoá "Có địa chỉ rồi," (giữ "thường mở kết nối TCP", "bắt tay 3 bước: chào, đáp lại, rồi xác nhận", "Xong, hai bên mới nói chuyện được", "Qua vòng 3!").
- Vòng 4: xoá câu "Vòng này chỉ có khi dùng https." (khẳng định #12 không còn trong VO; vòng 4 đã mở bằng "Vì là https"). Giữ "bắt tay thêm 1 lần nữa", mã hoá, xác thực.
- Vòng 5: xoá câu "Đến đây trang mới bắt đầu về tới nơi." (khẳng định #15 không còn trong VO). Giữ "chẳng hạn 200 OK".
- Vòng 6: không đổi.
- Nuance (cache/dùng lại): không đổi. Kết (takeaway): không đổi.
- Khẳng định #12 và #15 nay chỉ còn ở dạng đã kiểm, không xuất hiện trong VO. Người kiểm xác nhận không mất hedge nào.
- `pronunciation.tsv`: không đổi (mọi dòng vẫn dùng).

## Delta rút gọn (2026-11-28, fact-checker độc lập)
Đối chiếu danh sách cắt (v1.1 → v1.2) với `script.vi.md` v1.2 và `assets/audio/vo.vi/vo.json` (`text`, 87,24 s gồm outro).
- Thay đổi ngoài danh sách: không có. 9 nhịp VO trong `vo.json` khớp từng chữ với cột VO của script v1.2; không có câu mới hay diễn đạt lại.
- Hedge/cờ còn đủ: "thường hỏi DNS" (hook, vòng 2), "thường mở kết nối TCP" (vòng 3), nuance "Thực tế thường nhanh hơn thế, vì DNS và kết nối hay được dùng lại hoặc lấy từ cache", "bắt tay TCP/TLS" (hook), "bắt tay 3 bước" (vòng 3), "chẳng hạn 200 OK" (vòng 5), "Vì là https" mở vòng 4 (điều kiện https còn).
- Câu #12 ("chỉ có khi dùng https") và #15 bị xoá: không làm mất hedge; khẳng định không còn trong VO nên không cần kiểm lại.
- Mạch truyện: "Riêng https báo hiệu sẽ có thêm bước mã hoá" (vòng 1) vẫn dẫn vào "Vì là https" (vòng 4), nên khoá mờ "hẹn vòng 4" ở visual vẫn được VO đỡ; không còn tham chiếu treo. Bỏ "Được 1 điểm / thêm 1 điểm": bảng điểm trên hình vẫn đếm 1/6...6/6, chỉ thiếu lời đọc, thuần thẩm mỹ.
- Ghi chú nhỏ: hook không còn "mỗi vòng 1 bước" nên không phát sinh hiểu nhầm "6 vòng = 6 bước đơn". VO thực kết thúc ở 83,84 s (hơi trên mục tiêu ≤ 82 s) - việc QA/độ dài, không phải độ chính xác.
- Kết luận: không có lỗi blocker/major. `status.yaml: gates.fact_check` giữ `passed`.

## Delta chữ trên hình (bản transit-map) (2026-11-30, fact-checker độc lập)
Phạm vi: chữ trên hình + ẩn dụ hình ảnh mới của bản dựng `transit-map`. Đã trích 25 khung từ `exports/it01-go-url-roi-enter-chuyen-gi-xay-ra.vi.mp4` (h264 1080x1920, 30 fps, 89,5 s) phủ hook, 6 ga, nhịp "thực tế", tổng kết, outro, và đọc chữ thực tế. Không kiểm lại nguồn RFC đã duyệt.

**(a) Chữ trên hình so với script/fact-check:** khớp. Hook: `https://example.com/index.html`, `DNS · TCP · TLS · HTTP`, `6 VÒNG`, `Sơ đồ minh hoạ`. Nhãn ga VÒNG 1 TÁCH URL ... VÒNG 6 HIỂN THỊ. Thẻ `scheme/host/path`. DNS: `"example.com ở đâu?"`, `"Địa chỉ IP đây!"`, `203.0.113.7` kèm nhãn `ví dụ` (RFC 5737, không IP thật). TCP: `1 Chào / 2 Đáp / 3 Xác nhận`, `SYN`, `SYN-ACK`, `ACK`, `(HTTP/3 dùng QUIC, không TCP)`. TLS: `bản mới: 1.3` + `Mã hoá + xác thực server`. HTTP: `GET /index.html`, `200 OK + HTML`. Hiển thị: `HTML → DOM`, `+ CSS → bố cục → vẽ`. Nhịp thực tế: `CACHE`, `THỰC TẾ: NHANH HƠN`, `DNS và kết nối được dùng lại`. Kết: `6 VÒNG: URL → DNS → TCP → TLS → HTTP → VẼ`, outro Follow, `Giọng đọc tạo bằng TTS (AI)`. Không thấy: chữ ngoài bảng, số ms, "4 lần bắt tay", site/IP thật, tên sản phẩm/hãng/trình duyệt, "TLS 1.3" trần, số RFC trên hình.

**(b) Ẩn dụ hình ảnh:**
- Thứ tự ga URL→DNS→TCP→TLS→HTTP→hiển thị: đúng.
- SYN / SYN-ACK / ACK: mũi tên 1 (Trình duyệt→Máy chủ, SYN), 2 (về, SYN-ACK), 3 (đi, ACK): đúng RFC 9293 §3.5, khớp "chào, đáp lại, xác nhận".
- Ghi chú HTTP/3 dùng QUIC, không TCP: đúng (RFC 9114 §1, RFC 9000); không ghi QUIC tích hợp TLS.
- Vòng mực ở ga 4 (gợn đồng tâm): thuần trang trí, không có chữ/số "lần"; không kéo theo khẳng định sai. Đường hầm gạch đỏ 4→5 + khoá: ổn (HTTP chạy trong kênh đã mã hoá).
- Đồng hồ `ĐIỂM n/6`: thủ pháp, đếm vòng đã xong (1/6 khi vào vòng 2, ... 6/6 từ vòng 6); không phải số liệu kỹ thuật. Nhất quán.
- Tuyến tắt CACHE (ga 1 → ga 5, bỏ ga 2–4): hợp với câu nuance (DNS cache + tái dùng kết nối), có chữ "THỰC TẾ: NHANH HƠN" và các ga 2–4 mờ (không xoá). Không sai, nhưng xem minor M1, M2.

**(c) Khung:** không có lỗi chữ, đúng chính tả. Căn giữa cụm ở khung nghỉ đã có đo riêng, không kiểm lại ở đây.

**(d) Phụ đề:** `exports/subtitles_vi.srt` (31 cue) khớp từng chữ với VO v1.2 sau rút gọn (hook "Cùng chơi 6 vòng!", "Trúng!", "Qua vòng 3!", "chẳng hạn 200 OK", nuance, kết, outro Follow). Không có cụm đã bị cắt (v1.1) quay lại, không có câu thêm.

**(e) Ghi chú:** video 30 fps theo style, chỉ ghi nhận. Thời lượng 89,5 s (QA/độ dài, không phải độ chính xác).

### Lỗi
| # | Mức | Vấn đề | Đề xuất |
|---|---|---|---|
| M1 | minor | Một tuyến tắt duy nhất `CACHE` bỏ qua đồng thời DNS, TCP, TLS dễ gợi "cache là bỏ cả 3 luôn". Thực tế DNS cache và tái dùng kết nối là hai cơ chế khác nhau, không phải lúc nào cũng cùng xảy ra | Giữ nguyên nếu nhịp ngắn; hoặc nhãn thẻ: `CACHE / DÙNG LẠI KẾT NỐI` và thêm "thường" trong thẻ: `DNS và kết nối thường được dùng lại` |
| M2 | minor | Thẻ phụ ghi `DNS và kết nối được dùng lại` khẳng định tuyệt đối, khác VO "hay được dùng lại" | `DNS và kết nối thường được dùng lại` |
| M3 | minor | Ở khung tổng kết/cuối, nhãn `VÒNG 6 / HIỂN THỊ` đè nhẹ lên nhau (khó đọc) | Dời nhãn ga 6 sang phải hoặc giãn dòng (lỗi trình bày, cho QA) |

### Kết luận
Không có blocker/major. 3 minor, đều không chặn. `status.yaml: gates.fact_check` giữ `passed`. Không sửa video/script.
