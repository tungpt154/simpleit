# jwt — JSON Web Token (JWT): ký, không phải giấu

- **Tập dùng:** SEC-07 · **Cập nhật:** 2026-12-07 · **Fact-check bởi:** chưa (đang ở bước research; chuyển "đã kiểm chứng" sau khi 2026-093 qua FACT-CHECK GATE)
- **Một câu:** JWT đã ký (JWS) gồm header.payload.signature, payload chỉ được mã hoá kiểu base64url nên ai cầm cũng đọc được; signature chỉ bảo đảm toàn vẹn/nguồn gốc, nên server phải tự quy định thuật toán, xác minh signature rồi kiểm exp/iss/aud.

## Khẳng định (research xong, CHỜ fact-check)

| # | Khẳng định | Nguồn (URL + mục) | Hạng | Truy cập | Từ tập |
|---|---|---|---|---|---|
| K1 | JWT là định dạng claims gọn, có thể ký/bảo vệ toàn vẹn (JWS) và/hoặc mã hoá (JWE); "suggested pronunciation ... same as the English word "jot"" | https://www.rfc-editor.org/rfc/rfc7519.txt (§1) | A | 2026-12-07 | sec07 S1 |
| K2 | Dạng compact: BASE64URL(header) . BASE64URL(payload) . BASE64URL(signature); base64url = base64 URL-safe, bỏ `=` | https://www.rfc-editor.org/rfc/rfc7515.txt (§2, §7.1) | A | 2026-12-07 | sec07 S2 |
| K3 | JWT đã ký: toàn vẹn + xác thực, KHÔNG bí mật; payload "only base64url encoded, not encrypted, so anyone who obtains the token can read every claim" | https://cheatsheetseries.owasp.org/cheatsheets/JSON_Web_Token_Cheat_Sheet.html (Signed JWTs are not confidential) | A | 2026-12-07 | sec07 S5 |
| K4 | Thư viện phải cho caller chỉ định tập thuật toán được hỗ trợ; "alg" do token tự khai; mỗi khoá chỉ dùng cho đúng một thuật toán | https://www.rfc-editor.org/rfc/rfc8725.txt (§2.1, §3.1) | A | 2026-12-07 | sec07 S3 |
| K5 | `exp`: hiện tại phải TRƯỚC exp, nếu không MUST NOT accept; exp/iss/aud đều OPTIONAL; leeway vài phút cho lệch đồng hồ là tuỳ chọn | https://www.rfc-editor.org/rfc/rfc7519.txt (§4.1, §4.1.4) | A | 2026-12-07 | sec07 S1 |
| K6 | `aud`: có aud mà bên nhận không nằm trong đó ⇒ MUST reject; nếu một issuer cấp cho nhiều bên thì token PHẢI có aud và bên nhận PHẢI kiểm | RFC 7519 §4.1.3; RFC 8725 §3.9 | A | 2026-12-07 | sec07 S1,S3 |
| K7 | `iss`: khoá dùng cho thao tác mật mã phải thuộc về issuer, nếu không MUST reject | RFC 8725 §3.8 | A | 2026-12-07 | sec07 S3 |
| K8 | Nội dung JWT không dùng cho quyết định tin cậy trừ khi đã được bảo vệ bằng mật mã và gắn với ngữ cảnh | RFC 7519 §11.1 | A | 2026-12-07 | sec07 S1 |
| K9 | Nên bỏ thông tin nhạy cảm khỏi JWT, giữ phía server sau "opaque reference token"; claims còn lộ ở logs, browser storage, referrer | OWASP JWT Cheat Sheet (Token Confidentiality and JWE) | A | 2026-12-07 | sec07 S5 |
| K10 | JWT cho "stateless" session cần giải pháp vô hiệu hoá; deny list làm mất tính stateless; giảm tái dùng bằng "short expiration time" | OWASP JWT Cheat Sheet (Not using JWTs; JWT denylist) | A | 2026-12-07 | sec07 S5 |
| K11 | HS256 = HMAC với SHA-256, signature = giá trị HMAC; khoá ≥ 256 bit | https://www.rfc-editor.org/rfc/rfc7518.txt (§3.2) | A | 2026-12-07 | sec07 S4 |
| K12 | `hmac.compare_digest` dùng để so sánh chống timing analysis (từ Python 3.3) | https://docs.python.org/3/library/hmac.html | A | 2026-12-07 | sec07 S6 |

## Sắc thái và hiểu lầm phổ biến
- "Không mã hoá" chỉ đúng với JWT đã ký (JWS); JWE là JWT có mã hoá (K1).
- Signature ≠ giấu nội dung; HS256 chỉ chứng minh token do bên có khoá chung tạo (K3).
- exp/iss/aud không bắt buộc trong RFC; ứng dụng quyết định bắt buộc claim nào (K5).
- `alg: none` có thể chấp nhận khi JWT đã được bảo vệ đầu–cuối bởi tầng khác (RFC 8725 §3.2); mặc định thư viện không nên chấp nhận/tạo trừ khi caller yêu cầu.
- RFC 8725 không có mục riêng "đừng để dữ liệu nhạy cảm trong payload" (đã grep); chỉ OWASP nói rõ (K9).
- Thu hồi sớm: khó nếu không lưu trạng thái, có cách đánh đổi (K10).

## Không được nói (đã bị bác hoặc không có nguồn)
- "JWT không bao giờ được mã hoá" / "base64url là mã hoá (encryption)".
- "exp luôn có" / "JWT luôn hết hạn".
- "Đã ký đúng thì tin mọi claim".
- "RFC 8725 nói không để dữ liệu nhạy cảm trong payload" (sai nguồn; là OWASP).
- Mọi số thời hạn cụ thể, mức phổ biến, xếp hạng HS256 vs RS256: không có nguồn.
- Khoá demo ngắn như `demo-secret` cho HS256 (RFC 7518 yêu cầu ≥ 256 bit).
- PyJWT API (chưa kiểm). Tên thư viện/CVE (CVE-2015-9235 chỉ ghi nhận, ngoài phạm vi).

## Ví dụ và demo dùng lại được
- Code chạy được: `episodes/2026-093-sec07-jwt-co-thuc-su-an-toan/research/code/` (`snippet.py` ≤ 27 ký tự/dòng, `demo.py`, `output.txt`; Python 3.9.6, stdlib, 2026-12-07).
- Ví dụ thực tế: chưa có case study công khai A/B; dùng token giả có nhãn. Lớp lỗi "alg do token tự khai" được RFC 8725 §2.1 ghi nhận.
- Phát âm: "JWT" đọc "jot" (RFC 7519) hoặc "J W T"; cần thử ASR/TTS (xem `notes.md` mục 6 của tập).
