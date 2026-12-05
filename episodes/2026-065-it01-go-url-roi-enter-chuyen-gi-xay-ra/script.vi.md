# Script (vi) — Gõ URL rồi Enter: chuyện gì xảy ra?

- **ID:** 2026-065-it01-go-url-roi-enter-chuyen-gi-xay-ra
- **Phiên bản:** v1.2 (2026-11-28: rút gọn VO sau khi đo TTS: 94,0 s → ≈ 82 s, chỉ xoá/rút ngắn, không thêm nội dung). Trước đó v1.1: áp dụng nguyên văn minor 1 đến 4 của fact-check (bước 2 IP, bước 4 thẻ TLS, bước 5 và bước 6 VO)
- **Số từ (VO):** 275 từ/âm tiết viết (v1.1 là 316; tách bằng dấu cách, chưa gồm outro cố định) → **Ước lượng theo đo TTS thật (Hải Đăng, ≈ 3,1 từ tts/giây):** VO kết thúc ≈ 80–82 s (bản chưa rút là 94,04 s), cộng outro ≈ 3 s. Cột thời điểm bên dưới là ước lượng sau rút gọn; cần đo lại sau khi dựng giọng.
- **Ý chính:** Từ URL tới trang hiển thị là chuỗi 6 bước: tách URL, hỏi DNS, mở kết nối TCP, bắt tay TLS (nếu https), gửi HTTP, rồi trình duyệt phân tích và vẽ trang.
- **Style (Lemo):** `game-show`: mỗi bước là 1 vòng thi, "trình duyệt" và "máy chủ" là hai thí sinh đồ chơi (không dùng tên trình duyệt/hãng thật).

## Phương án hook
1. "Bạn gõ example.com rồi nhấn Enter. Trước khi thấy chữ nào, trình duyệt thường hỏi DNS, bắt tay TCP, bắt tay TLS, rồi mới gửi HTTP." (liệt kê đúng 4 việc, không đếm "bắt tay")
2. "Bạn nhấn Enter, trang hiện ra ngay. Nhưng giữa hai việc đó là 6 bước thi, và trang chưa hiện chữ nào cho tới bước cuối." (hứa 6 bước; nội dung đi đủ 6 bước)
3. "Một dòng example.com. Một cú Enter. Và 6 bước phải chạy xong trước khi bạn đọc được chữ đầu tiên." (nhấn tương phản 1 cú Enter, 6 bước)
**Chọn:** #1 — lý do: nêu cụ thể 4 việc, đúng với notes ("hỏi DNS" là truy vấn, chỉ TCP và TLS là bắt tay) [S4, S11]; mở bằng tình huống gõ URL ngay 3 giây đầu; được nội dung chứng minh ở bước 2–5. Không dùng "4 lần bắt tay" (không có nguồn).

## Kịch bản

| # | Thời điểm | VO (lời đọc) | On-screen (chữ/code) | Visual gợi ý | Nhãn |
|---|---|---|---|---|---|
| 1 | 0–10s | Bạn gõ example.com rồi nhấn Enter. Trước khi thấy chữ nào, trình duyệt thường hỏi DNS, bắt tay TCP, bắt tay TLS, rồi mới gửi HTTP. Cùng tìm hiểu 6 bước! | `https://example.com/index.html` / DNS · TCP · TLS · HTTP / 6 BƯỚC | Frame đầu hiện trọn: thanh địa chỉ với URL đầy đủ ở giữa (x=540), bên dưới lưới 6 thẻ bước (1 đến 6) và bảng điểm 0/6, thấy đủ hai mép. Hai thí sinh đồ chơi "Trình duyệt" và "Máy chủ" đứng hai bên. Hồi chuông bắt đầu, thẻ lật lần lượt | FACT [S4, S11, S13] |
| 2 | 10–20s | Bước 1: tách URL. Trình duyệt đọc ra giao thức https, tên máy chủ example.com và đường dẫn tới trang. Riêng https báo hiệu sẽ có thêm bước mã hoá. | BƯỚC 1 · TÁCH URL / scheme: https / host: example.com / path: /index.html | Thẻ bước 1 bật lên; URL tách thành 3 ô màu với nhãn; ô `https` nháy kèm biểu tượng khoá mờ hẹn "bước 4". Bảng điểm 1/6 | FACT [S1, S7] |
| 3 | 20–29s | Bước 2: DNS. Trình duyệt muốn nối mạng thì cần địa chỉ IP. Nó thường hỏi DNS: example.com ở địa chỉ nào? Máy chủ DNS đáp lại bằng địa chỉ IP. Trúng! | BƯỚC 2 · DNS / "example.com ở đâu?" / "Địa chỉ IP đây!" / `203.0.113.7` · "ví dụ" | Hỏi–đáp: bong bóng thoại từ Trình duyệt sang hộp "Máy chủ DNS", rồi địa chỉ `203.0.113.7` kèm nhãn "ví dụ" (dải địa chỉ dành cho tài liệu, RFC 5737; không bao giờ dùng IP thật) bay về. Chữ TRÚNG. Điểm 2/6 | FACT [S2, S11] |
| 4 | 29–39s | Bước 3: TCP. Trình duyệt thường mở kết nối TCP tới máy chủ bằng bắt tay 3 bước: chào, đáp lại, rồi xác nhận. Xong, hai bên mới nói chuyện được. Qua bước 3! | BƯỚC 3 · TCP / 1 Chào · 2 Đáp · 3 Xác nhận / (HTTP/3 dùng QUIC, không TCP) | Hai thí sinh đưa tay: 3 mũi tên qua lại đánh số 1, 2, 3 (SYN, SYN-ACK, ACK ghi nhỏ). Dòng chú thích nhỏ về HTTP/3 nằm ở caption, không đọc. Điểm 3/6 | FACT [S4, S11, S9] |
| 5 | 39–46s | Bước 4: TLS. Vì là https, hai bên bắt tay thêm 1 lần nữa. Lần này để mã hoá đường truyền, và để trình duyệt xác thực đúng máy chủ. | BƯỚC 4 · TLS / bản mới: 1.3 / Mã hoá + xác thực server | Thẻ TLS (dòng phụ "bản mới: 1.3") xuất hiện, khoá đóng lại giữa hai thí sinh; "Máy chủ" giơ thẻ chứng minh, "Trình duyệt" gật. Điểm 4/6 | FACT [S5, S7, S11] |
| 6 | 46–55s | Bước 5: HTTP. Giờ trình duyệt mới gửi yêu cầu: cho tôi trang này. Máy chủ trả lời kèm mã trạng thái, chẳng hạn 200 OK, kèm nội dung HTML của trang. | BƯỚC 5 · HTTP / GET /index.html / 200 OK + HTML | Hỏi–đáp: thẻ request ("GET /index.html") bay sang phải, thẻ response ("200 OK" + khối HTML) bay về. Điểm 5/6 | FACT [S7, S8, S11] |
| 7 | 55–65s | Bước 6: hiển thị. Trình duyệt đọc HTML và dựng thành cây DOM. Rồi ghép với CSS, tính xem mỗi phần nằm ở đâu, và vẽ ra màn hình. Lúc này bạn mới thấy chữ đầu tiên. | BƯỚC 6 · HIỂN THỊ / HTML → DOM / + CSS → bố cục → vẽ | Thẻ bước 6: HTML thành cây ô vuông nhỏ (DOM), ghép với khối CSS, lưới bố cục rồi khung trang hiện chữ. Điểm 6/6 | FACT [S11, S12] |
| 8 | 65–70s | Thực tế thường nhanh hơn thế, vì DNS và kết nối hay được dùng lại hoặc lấy từ cache. | THỰC TẾ: NHANH HƠN / DNS và kết nối được dùng lại | Thẻ "bỏ qua bước" mờ phủ lên bước 2, 3, 4; mũi tên rẽ tắt qua ô CACHE | FACT [S2, S7, S8, S11] |
| 9 | 70–80s | Nhớ nhé: Enter không phải 1 cú bấm, mà là cả chuỗi. Tách URL, hỏi DNS, mở kết nối, bắt tay TLS, gửi HTTP, rồi mới vẽ trang. Hết 6 bước, yêu cầu được hoàn thành! | 6 BƯỚC: URL → DNS → TCP → TLS → HTTP → VẼ | Bảng điểm 6/6, cúp, 6 thẻ xếp thành hàng trong x=180–900, thí sinh ăn mừng. Sau đó outro cố định tự nối | FACT [S1, S2, S4, S5, S7, S11] |

Nhãn: `FACT [S#]` · `OPINION` · `EXPERIENCE` · `ASSUMPTION` · `[UNVERIFIED]` (phải xử lý trước fact-check)

Ghi chú hình thức: "điểm", "thắng", "trúng" là thủ pháp game-show, không phải khẳng định kỹ thuật. Không có nhãn `OPINION`/`EXPERIENCE` nào trong tập này.

## Code trên màn hình
Không dùng code trên màn hình. (Bản chạy được `research/code/url_to_response.py` [S14] chỉ để fact-checker đối chiếu luồng tách URL, getaddrinfo, connect, GET, status line.)

## Takeaway (1 câu)
Một cú Enter là cả chuỗi: tách URL, hỏi DNS, mở kết nối, bắt tay TLS, gửi HTTP, rồi trình duyệt dựng và vẽ trang.

## Ghi chú cho fact-checker
- Chỗ đã đơn giản hoá:
  - 6 bước là cách chia để dạy; thực tế các bước chồng lấn và lặp (parse HTML gặp CSS/JS/ảnh sẽ kích hoạt thêm request, bỏ qua trong video).
  - "bắt tay 3 bước: chào, đáp lại, xác nhận" = SYN, SYN-ACK, ACK [S4, S11], diễn đạt đời thường.
  - "DNS đáp lại bằng địa chỉ IP": bỏ qua resolver, đệ quy, kiểu bản ghi A/AAAA [S2, S11].
  - "Ghép với CSS": nguồn nói CSSOM, render tree = DOM + CSSOM [S11]; video nói "CSS" cho dễ hiểu.
  - "xác thực đúng máy chủ" và "mã hoá đường truyền": TLS chống nghe lén, can thiệp, giả mạo [S5]; https = server authenticated, confidentiality, integrity [S7].
  - "200 OK" chỉ là ví dụ của dòng trạng thái ("chẳng hạn"); khớp output cục bộ [S14] và định dạng status-line [S8]; không khẳng định example.com thật trả 200.
  - Địa chỉ IP minh hoạ trên hình là `203.0.113.7` (dải RFC 5737) kèm nhãn "ví dụ", không phải IP thật của example.com.
- Nuance đã chọn (đúng 1 câu): "Thực tế thường nhanh hơn thế, vì DNS và kết nối hay được dùng lại hoặc lấy từ cache." [S2, S11 DNS cache; S8 kết nối dùng lại; S7 cache]. Dùng "thường" cho DNS và TCP. HTTP/3 (QUIC/UDP) [S9] chỉ ở on-screen bước 3 và caption, không ở VO.
- Không dùng: số ms, "4 lần bắt tay", khẳng định QUIC tích hợp TLS 1.3, số RFC TLS trong VO. Trên hình ghi "TLS" kèm dòng phụ "bản mới: 1.3" (nếu cần số RFC: RFC 9846 thay RFC 8446 [S5, S6]).
- Chỗ chưa chắc: "TLS 1.3" hiện trên thẻ bước 4 có thể bị hiểu là mọi kết nối https đều dùng 1.3 (TLS 1.2 vẫn còn dùng [S11]); cân nhắc ghi "TLS (bản mới: 1.3)" nếu người kiểm thấy gây hiểu nhầm. "Vòng này chỉ có khi dùng https": đúng theo [S7], bỏ qua trường hợp HTTP tự nâng lên https qua HSTS [S10].
- Số liệu/tên: example.com theo RFC 2606 [S13]; mọi URL trên hình dùng example.com.
