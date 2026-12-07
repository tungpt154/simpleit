# Notes — HTTPS có bảo vệ mọi thứ? (SEC-08)

Môi trường: Python 3.9.6 (LibreSSL 2.8.3, không có TLS 1.3), macOS, ngày 2026-12-07. ID nguồn: xem `sources.md`. Demo: `code/demo.py`, `code/output.txt`.
Cập nhật chuẩn: **RFC 9846 (July 2026) thay RFC 8446**; brief dẫn RFC 8446 -> dùng S1 làm chính, S2 phụ.

## 1. Đối chiếu từng khẳng định của brief

| # | Khẳng định brief | Kết luận | Cách nói đúng + nguồn |
|---|---|---|---|
| 1 | HTTPS = HTTP chạy trên TLS | **Xác nhận** (sửa nguồn dẫn) | RFC 9112 §9.7: "HTTP/TLS is simply sending HTTP messages over a connection secured via TLS" [S5]; RFC 9110 §4.2.2 định nghĩa https URI, cổng mặc định 443 [S3]; MDN [S6, S7]. Dẫn RFC 9846 thay 8446 cho TLS 1.3 [S1]. Không nói "HTTPS là một giao thức hoàn toàn khác HTTP". |
| 2 | TLS cung cấp mã hoá, toàn vẹn, xác thực server bằng chứng chỉ | **Xác nhận, với chỉnh lời** | RFC 9846 §1: Authentication (server luôn được xác thực), Confidentiality, Integrity [S1]; MDN [S6]; OWASP [S8]. "Xác thực bằng chứng chỉ" đúng cho web: server chứng minh bằng khoá riêng ứng với chứng chỉ mà client tin [S4]; RFC 9846 nói xác thực "via asymmetric cryptography… or PSK" [S1] nên đừng khẳng định TLS **luôn** dùng chứng chỉ. Nói "được thiết kế để chống nghe lén, sửa, giả mạo" [S1 Abstract], tránh "an toàn tuyệt đối". Không nói "client luôn được xác thực": thường chỉ server [S1, S6, S8]. |
| 3 | HTTPS không ngăn lỗi tầng ứng dụng: SQLi, XSS, CSRF, thiếu kiểm quyền | **Xác nhận như SUY LUẬN từ phạm vi (không có câu nguồn nói thẳng)** | Nguồn A không có câu "HTTPS không chống X". Lập luận: "secured" trong https URI chỉ gồm server được xác thực + bảo mật + toàn vẹn của giao tiếp [S3]; SQLi/XSS/CSRF/broken access control là lỗi do cách ứng dụng xử lý input/yêu cầu/quyền [S13, S14, S15, S16]; OWASP nói TLS "does not provide any protection for data once it has reached the requesting system" [S8]; RFC 3552: mô hình đe doạ giả định hai đầu cuối không bị xâm phạm [S12]; demo chạy thật: ứng dụng toy phản chiếu input không escape trả `<b>hi</b>` nguyên văn **qua kết nối TLS** [S18]. Script nên nói "HTTPS bảo vệ đường truyền; lỗi nằm ở code ứng dụng thì vẫn còn" và gắn nhãn là kết luận từ định nghĩa + demo. Với CSRF: request giả vẫn là HTTP request mang credential thật của người dùng [S15] — đi qua HTTPS bình thường (suy luận từ định nghĩa, không có câu nguồn "CSRF chạy qua HTTPS"). Không dùng thống kê OWASP. Không nói "HTTPS vô ích". |
| 4 | Chứng chỉ hợp lệ chỉ xác nhận tên miền thuộc bên giữ chứng chỉ, không đảm bảo nội dung/chủ site lương thiện | **Xác nhận, chỉnh lời theo loại chứng chỉ** | DV certificate "asserts that a public key belongs to a domain – it says nothing else about a site's content or who runs it … no information about … reputation, real-world identity, or safety" [S10]. RFC 5280: chứng chỉ ràng buộc khoá công khai với chủ thể, CA đáng tin ký [S11]; RFC 9110: client kiểm danh tính dịch vụ khớp origin [S4]. **Sắc thái:** chứng chỉ OV/EV có kiểm tra thêm danh tính tổ chức; nguồn đã đọc (S10) chỉ nói về DV -> không phát biểu "mọi chứng chỉ đều không có thông tin về chủ". Nói "chứng chỉ thông thường (DV) chỉ chứng minh domain". Đừng nói "CA kiểm tra nội dung" (S10 nói CA không làm vậy với DV). |
| 5 | Dữ liệu giải mã ở hai đầu: server và trình duyệt thấy dạng rõ | **Xác nhận** | RFC 9846 §1: dữ liệu "only visible to the endpoints" [S1]; OWASP: không bảo vệ sau khi tới máy nhận [S8]. Demo: server nhận `GET /?name=<b>hi</b>` ở dạng rõ [S18]. **Sắc thái:** TLS không giấu độ dài dữ liệu [S1]; "hai đầu" là hai đầu của kết nối TLS — nếu có proxy/CDN/load balancer kết thúc TLS thì đầu cuối TLS là thiết bị đó (OWASP nhắc proxy "configured to perform TLS decryption" [S8]); chưa mở nguồn riêng về CDN -> chỉ nói "hai đầu của kết nối" và không bàn chi tiết kiến trúc. |
| 6 | Demo an toàn Python `ssl`/`socket` | **Làm được, bản local** | `demo.py` local 127.0.0.1, chứng chỉ tự ký tạo bằng `openssl` CLI lúc chạy, không cần mạng [S18]. In `version()` = `TLSv1.2` (do LibreSSL 2.8.3 không có TLS 1.3 — docs `HAS_TLSv1_3` [S9]); chủ thể chứng chỉ qua `getpeercert()` [S9]. **Không hiện "TLS 1.3" như output.** Không chặn/giải mã lưu lượng của ai. Payload chỉ là `<b>hi</b>`. |

## 2. Điểm KHÔNG đứng vững / phải sửa lời (tóm tắt cho scriptwriter)
- **RFC 8446 -> RFC 9846** (đã nói trên). Nếu lên hình số RFC, dùng "RFC 9846" hoặc bỏ số RFC; không dùng 8446 như chuẩn hiện hành.
- "HTTPS = HTTP được mã hoá" là cách nói giản lược của MDN [S7]; chính xác hơn: HTTP trên kênh TLS có xác thực server + bảo mật + toàn vẹn [S3].
- **Không nói tuyệt đối:** "không ai đọc được", "an toàn 100%", "chống được mọi tấn công mạng". RFC dùng "designed to prevent" / "should be true" [S1].
- **Không nói "ổ khoá = site đáng tin / site an toàn"** là *sai* theo lời CA: DV không chứa thông tin về danh tiếng/an toàn [S10]; nhưng cũng đừng bịa "trình duyệt hiện ổ khoá nghĩa là…" theo phiên bản cụ thể (không có nguồn, xem sources.md).
- Câu hook của brief ("Ổ khoá chỉ cho biết đường truyền được bảo vệ, không cho biết trang web an toàn") **được nội dung chứng minh** nếu script có: định nghĩa "secured" [S3] + DV chỉ chứng minh tên miền [S10] + demo cho thấy lỗi ứng dụng vẫn còn [S18]. Cẩn thận chữ "ổ khoá": giao diện thay đổi theo trình duyệt/phiên bản, ta không có nguồn về UI hiện tại -> dùng như hình ảnh quen thuộc, không mô tả UI cụ thể.
- Demo chỉ chứng minh trên ứng dụng **toy**; không nói "mọi website đều có lỗi như vậy".
- Tên miền/thông tin chứng chỉ trên hình: chỉ `localhost`, `example.invalid` (tên dành cho tài liệu/không tồn tại). Không đưa host thật.

## 3. Hiểu lầm phổ biến & sắc thái
- "Có HTTPS = web an toàn / không bị hack": sai; HTTPS là bảo vệ kênh. Lỗi ứng dụng (injection, XSS, CSRF, thiếu kiểm quyền) độc lập với kênh [S3, S13–S16, suy luận].
- "Trang phishing không thể có HTTPS": lập luận của Let's Encrypt cho thấy CA cấp DV không đánh giá nội dung [S10] — nhưng đừng nói "đa số trang lừa đảo dùng HTTPS" (không có số liệu).
- "HTTPS ẩn mọi thứ": TLS không giấu độ dài dữ liệu [S1]. Ngoài ra, ngoài phạm vi tập: tên miền/địa chỉ kết nối có thể lộ ở tầng khác — **chưa mở nguồn nên KHÔNG nói** (SNI, DNS, metadata).
- "HTTPS = trang tin cậy": chứng chỉ xác nhận tên (khoá công khai thuộc về tên miền) [S10, S11]; trình duyệt từ chối khi tên không khớp [S4, demo bước 2 [S18]].
- "Chứng chỉ tự ký = không mã hoá": kênh vẫn được mã hoá, nhưng client không có lý do tin danh tính server -> mặc định bị từ chối [S18 bước 1, S4]. Đừng nói "tự ký thì không mã hoá".
- "SSL" vs "TLS": tên cũ/mới trong đời thường. RFC 9846 thay RFC 5246 (TLS 1.2) và đề cập TLS 1.2 trở lên [S1]; chưa mở nguồn riêng về lịch sử SSL -> nếu nhắc "SSL" chỉ nói "cách gọi quen thuộc", hoặc bỏ. Brief để ngoài phạm vi handshake/cipher/HSTS/pinning/ACME/MITM chi tiết: giữ nguyên.
- Chứng chỉ chỉ đáng tin bằng CA đứng sau: ví dụ có thật (S17 DigiNotar) nhưng lệch trọng tâm; dùng làm ghi chú, không bắt buộc.
- Cẩn thận "hai đầu" (xem khẳng định 5) khi có CDN/proxy.

## 4. Ví dụ mở đầu (script mở bằng ví dụ)
Không có vụ việc thật (A/B) đúng hook "site có ổ khoá nhưng hại". Đề xuất mở bằng **demo local thật**: "Kết nối tới server này được bảo vệ bằng TLS — vậy mà ứng dụng vẫn phản chiếu nguyên `<b>hi</b>`" (output.txt, ghi rõ "ví dụ minh hoạ trên máy local"). Câu chuyện giả định phải ghi "ví dụ giả định". Không tên công ty/sản phẩm.

## 5. Snippet gợi ý trên màn hình (<= 27 ký tự/dòng, đã assert trong `code/onscreen_sec08.py`)
```
tls.version()
# 'TLSv1.2'
c = tls.getpeercert()
c["subject"]
# commonName: localhost

# server nhan duoc:
# GET /?name=<b>hi</b>
# (da giai ma, dang ro)
```
(Chú thích tiếng Việt khi lên hình phải có dấu; bản trên không dấu chỉ để đo độ dài, scriptwriter/storyboarder đo lại bằng dấu.) Ghi chú: `# 'TLSv1.2'` là kết quả thật trên Python này, không phải "TLS 1.3". Thật ra `c["subject"]` trả `((('commonName', 'localhost'),),)` [S18]; dòng `# commonName: localhost` là rút gọn — ghi "rút gọn" trên hình. Cách sửa XSS demo (`html.escape`) -> `&lt;b&gt;hi&lt;/b&gt;` [S18] (liên hệ SEC-02).

## 6. An toàn (luật 9)
Chỉ giáo dục & phòng thủ. Không hướng dẫn chặn/giải mã lưu lượng người khác, không MITM từng bước, không bypass kiểm chứng chứng chỉ (không đưa `CERT_NONE`/`verify=False` lên hình). Demo local chỉ trên 127.0.0.1, payload vô hại.

## 7. Thuật ngữ tiếng Anh cần phát âm (cho scriptwriter/TTS; cột VO giữ chữ Latin, KHÔNG phiên âm Việt)
Cách đọc dưới đây là **cách đọc tiếng Anh chuẩn kỳ vọng**, chưa kiểm bằng ASR/TTS trong bước research. Mỗi từ xuất hiện trong VO cần dòng ở `pronunciation.tsv` và kiểm bằng `scripts/tts/tts.sh scripts/tts/en_check.py` (Whisper `language="en"`). Từ nào FAIL thì thử biến thể ở cột cuối (theo style.md: tách chữ cái, tách từ ghép). `HTTP` viết liền và `API`, `JWT`, `OWASP`, `SHA-256` đã được ghi nhận không ổn định trong style.md (kiểm 2026-12-07) -> thử biến thể từ đầu.

| Thuật ngữ | Cách đọc tiếng Anh chuẩn | Biến thể thử nếu ASR FAIL |
|---|---|---|
| HTTPS | "aitch tee tee pee ess" (H-T-T-P-S) | `H T T P S` |
| HTTP | "aitch tee tee pee" (H-T-T-P) | `H T T P` (viết liền đã ghi không ổn định) |
| TLS | "tee ell ess" (T-L-S) | `T L S` |
| SSL | "ess ess ell" (S-S-L) | `S S L` |
| certificate | /sərˈtɪfɪkət/ "ser-TIF-ih-kit" | `sir tiff ih kit` (chỉ nếu FAIL) |
| certificate authority / CA | "ser-TIF-ih-kit aw-THOR-ih-tee"; CA = "see ay" | `C A` |
| handshake | "HAND-shake" | `hand shake` |
| RFC | "ar eff see" (R-F-C) | `R F C` |
| DNS | "dee en ess" (D-N-S) | `D N S` |
| domain / domain name | "doh-MAYN" | `do main` |
| DV (domain validated) | "dee vee" | `D V` |
| MITM | "em eye tee em" hoặc nói "man in the middle" | dùng cụm đầy đủ "man in the middle" (nên ưu tiên, vì ngoài phạm vi chi tiết) |
| server / client / browser | "SUR-ver" / "KLY-uhnt" / "BROW-zer" | — |
| encryption / encrypted | "en-KRIP-shun" / "en-KRIP-tid" | `en crypt shun` |
| plain text | "plain text" | — |
| SQL | "ess kyoo ell" (style.md: để nguyên đạt) | `S Q L` |
| SQL injection | "ess kyoo ell in-JEK-shun" | — |
| XSS | "ex ess ess" (style.md: để nguyên đạt) | `X S S` |
| CSRF | "see ess ar eff" (style.md: để nguyên đạt) | `C S R F` |
| Python | "PY-thon" | — |
| ssl (module), socket | "ess ess ell" / "SOK-it" | — |
| localhost | "LOH-kul-host" | `local host` |
| self-signed | "self SYND" | `self signed` |
| OpenSSL | "OH-pen ess ess ell" | `open S S L` |
| port 443 | "port four forty-three" (đọc số bằng tiếng Việt nếu cả câu là VI; nếu giữ "port" thì chữ Latin) | — |
| TLS 1.2 / TLS 1.3 | "T L S one point two" / "one point three" (số đọc kiểu Việt qua `pronunciation.tsv`) | — |
| URL | "you ar ell" (U-R-L) | `U R L` |
| cookie, token, session | đạt khi để nguyên (style.md) | — |
| API | "ay pee eye" | `A P I` (style.md: tách chữ) |
| OWASP | "OH-wasp" | `oh wasp` (style.md: không ổn định) |
| MDN | "em dee en" | `M D N` |
| HTML | "aitch tee em ell" | `H T M L` |
| IP | "eye pee" | `I P` |
| lock / padlock | "lock" / "PAD-lock" | — |
| Let's Encrypt (nếu nhắc) | "lets en-KRIPT" | bỏ nếu FAIL (không bắt buộc) |
| RSA, ECDSA, PSK, SNI, HSTS, ACME (ngoài phạm vi) | không nên xuất hiện trong VO; nếu bắt buộc: "ar ess ay", "ee see dee ess ay", "pee ess kay", "ess en eye", "aitch ess tee ess"/"HSTS" | bỏ khỏi VO |

## 8. Việc sau FACT-CHECK GATE
Chưa làm (đúng quy trình): giữ ◐ trong `topic-map.md` cho đến khi gate `passed`. Đã tạo `research-library/topics/tls-https.md` (chờ fact-check), cập nhật topic-map và catalog.

## 9. Không tìm được nguồn
Xem mục cùng tên trong `sources.md`: thống kê phishing dùng HTTPS; lịch sử/giao diện ổ khoá của trình duyệt; câu nguồn nói thẳng "HTTPS không chống SQLi/XSS/CSRF" (khẳng định 3 là suy luận); thống kê triển khai TLS 1.3; CA/B Forum định nghĩa DV (không mở được phần liên quan); vụ việc thật làm mở đầu.
