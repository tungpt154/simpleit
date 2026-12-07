# Notes — JWT có thực sự an toàn? (SEC-07)

Môi trường: Python 3.9.6 (stdlib), ngày 2026-12-07. Nguồn: `sources.md` (S1–S8). Demo: `code/` (`snippet.py` lên hình, `demo.py`, `output.txt`).

## 1. Xác nhận từng khẳng định của brief

| # | Khẳng định brief | Kết luận | Cách nói đúng / nguồn |
|---|---|---|---|
| 1 | JWT = header.payload.signature, base64url; payload JWS không mã hoá, chỉ ký | **XÁC NHẬN, chỉnh nhẹ** | Dạng compact: `BASE64URL(header).BASE64URL(payload).BASE64URL(signature)` [S2 §7.1; S5]. OWASP: "provides integrity and authenticity, but not confidentiality. The payload is only base64url encoded, not encrypted, so anyone who obtains the token can read every claim" [S5]. **Chỉnh:** RFC 7519 cho phép JWT là JWE (có mã hoá) [S1 §1] ⇒ phải nói "JWT **đã ký** (dạng phổ biến)", không nói "mọi JWT đều không mã hoá". "base64url" khác base64 thường: bảng ký tự URL-safe, bỏ `=` [S2 §2]. |
| 2 | Xác minh signature trước khi tin claim; thuật toán do server quyết, không tin `alg` | **XÁC NHẬN** | RFC 8725 §3.1: library "MUST enable the caller to specify a supported set of algorithms and MUST NOT use any other algorithms" [S3]; §2.1: `alg` do token tự khai, một số thư viện từng tin giá trị đó [S3]; RFC 7519 §11.1: nội dung JWT không dùng cho quyết định tin cậy trừ khi đã được bảo vệ bằng mật mã và gắn với ngữ cảnh [S1]. **Chỉnh:** không nói "không bao giờ đọc `alg`" (verify vẫn đọc header). Vấn đề là *token không được tự chọn thuật toán/khoá thay server*. Nói "server tự quy định danh sách thuật toán được phép". |
| 3 | Kiểm `exp`, và `iss`/`aud` khi áp dụng | **XÁC NHẬN, có sắc thái** | `exp`: thời điểm hiện tại phải *trước* exp, nếu không MUST NOT accept [S1 §4.1.4]. **Nhưng `exp`, `iss`, `aud` đều OPTIONAL trong RFC 7519** [S1 §4.1] ⇒ không nói "JWT luôn có exp"; nói "nếu có thì kiểm, và nên yêu cầu phải có theo thiết kế ứng dụng". `aud`: token có aud mà bên nhận không nằm trong đó ⇒ MUST reject [S1 §4.1.3]; RFC 8725 §3.9: nếu cùng issuer cấp token cho nhiều bên thì token PHẢI có aud và bên nhận PHẢI kiểm [S3]. `iss`: khoá dùng ký phải thuộc issuer [S3 §3.8]. OWASP: một số thiết kế bỏ iss/aud có chủ đích (token tự cấp tự dùng) [S5]. Leeway "vài phút" cho lệch đồng hồ là tuỳ chọn [S1]. |
| 4 | Không đặt dữ liệu nhạy cảm vào payload của JWT chỉ ký | **XÁC NHẬN (chỉ nguồn OWASP)** | OWASP: "Omitting privacy-sensitive information from a JWT is the simplest way of minimizing privacy issues. Prefer keeping sensitive data server-side behind an opaque reference token." Claims còn lộ ở "application logs, browser storage, referrer headers" ngoài đường truyền [S5]. **Không có** câu tương đương trong RFC 8725 (đã grep "confidential/sensitive") ⇒ trích OWASP [S5], KHÔNG ghi "RFC 8725 nói". Ví dụ "nhạy cảm" (password, số thẻ…) là minh hoạ của ta, không phải danh sách của nguồn. JWE tồn tại [S1] nhưng ngoài phạm vi. |
| 5 | Token đã phát khó thu hồi sớm nếu server không lưu trạng thái | **XÁC NHẬN, nói thận trọng** | OWASP: dùng JWT cho "stateless" session thì cần giải pháp vô hiệu hoá phiên; dùng deny list thì "user sessions won't be completely stateless anymore which might defeat the benefits of stateless sessions"; giảm rủi ro tái dùng bằng "short expiration time" [S5]. Nói: "khó thu hồi **nếu server không lưu thêm gì**"; có cách (deny list, token status list) nhưng đánh đổi tính stateless. Trang OWASP cũng có đoạn "this usage is frowned upon" cho session stateless: đó là quan điểm của OWASP, không nói thành "đừng dùng JWT". Session-vs-JWT ngoài phạm vi. |
| 6 | Demo stdlib HS256, khoá giả; payload đổi ⇒ verify sai; không alg=none | **XÁC NHẬN** | `research/code/` [S8]. HS256 = HMAC-SHA-256, signature = giá trị HMAC [S4]; so sánh bằng `hmac.compare_digest` [S6]. Khoá phải ≥ 256 bit với HS256 [S4 §3.2] ⇒ **chỉnh brief**: khoá giả `demo-secret` (11 byte) quá ngắn so với RFC; demo dùng khoá giả 39 byte (`fake-lab-key-` ×3). Nói rõ trên hình đó là khoá giả. PyJWT: BỎ (không kiểm API). |

## 2. Điều KHÔNG nên nói tuyệt đối (scriptwriter đọc kỹ)
1. "JWT không mã hoá" / "JWT lộ hết" → phải là "JWT **đã ký** chỉ được mã hoá kiểu base64url, ai cầm cũng đọc được". JWT dạng JWE có mã hoá [S1].
2. "base64url là mã hoá" (encryption) — sai. Gọi là *encoding*; tránh chữ "mã hoá" đứng một mình trên hình/VO để không nhầm với encryption (tập SEC-06).
3. "Signature che giấu nội dung" — sai; signature chỉ cho biết nội dung chưa bị sửa và do bên giữ khoá tạo [S5, S2 §1]. Với HS256 (khoá chung): chỉ chứng minh token do một bên *có khoá chung* tạo, không chỉ ra là ai [S5].
4. "Ký rồi thì tin mọi thứ trong token" — sai: còn phải kiểm exp/iss/aud và thuật toán thuộc danh sách cho phép [S1, S3].
5. "exp luôn có / bắt buộc" — sai, RFC để OPTIONAL [S1 §4.1.4].
6. "JWT dở / đừng dùng JWT" — ý kiến, không nguồn A cho câu tuyệt đối; OWASP chỉ nói nên cân nhắc có thật sự cần không [S5]. Giữ trung tính.
7. Mọi con số thời hạn (15 phút, 1 giờ…), phần trăm, "phổ biến nhất", tên thư viện/CVE: BỎ, trừ khi ghi rõ ví dụ giả định.
8. "`alg: none` luôn nguy hiểm" — RFC 8725 §3.2: "none" có thể chấp nhận khi JWT đã được bảo vệ đầu–cuối bởi tầng khác; thư viện không nên chấp nhận "none" trừ khi caller yêu cầu rõ [S3]. Video không nhắc alg=none dạng khai thác.
9. "HS256 an toàn" / "RS256 tốt hơn" — không có nguồn so sánh trong phạm vi; tránh.
10. Chuyện đưa token vào URL: RFC cho phép dùng trong URI query [S1 §1] nhưng OWASP liệt kê referrer/log là chỗ lộ [S5]; không đưa vào video.

## 3. Hiểu lầm phổ biến (đều có nguồn/đo)
- "Chuỗi trông ngẫu nhiên nên bí mật" → thực ra chỉ là base64url của JSON, giải mã không cần khoá (demo [S8]).
- "Có signature thì khỏi kiểm gì khác" → xem mục 2.
- "Sửa được payload nên JWT vô dụng" → sửa được nhưng verify fail vì signature không khớp (demo [S8]).
- "Chưa hết hạn là còn hợp lệ dù user đã đăng xuất" → đúng nếu server không lưu thêm trạng thái [S5].

## 4. Ví dụ thực tế (để mở đầu)
- Mở bằng **chính cái token** (ví dụ giả định, khoá giả): giải base64url ra `{"sub":"42","role":"user","exp":2000000000}` (demo [S8]). Ghi rõ "token giả để minh hoạ".
- Case/postmortem công khai về JWT: KHÔNG tìm được nguồn A/B đã mở cho một vụ việc cụ thể ngoài tham chiếu trong RFC 8725 §2.1 (CVE-2015-9235 [S7], `jsonwebtoken` Node trước 4.2.2). Brief loại trừ thư viện có CVE ⇒ mặc định không dùng. Câu an toàn nếu cần: "RFC 8725 ghi nhận một số thư viện từng tin trường alg do token tự khai" [S3] (không nêu tên).

## 5. Phạm vi an toàn (luật 9)
- Demo chỉ tạo token HỢP LỆ bằng khoá giả của demo và cho thấy sửa payload làm verify FAIL. Không alg=none, không key confusion, không hướng dẫn giả token qua mặt hệ thống thật.
- Hình/VO chỉ có token giả của demo; không token thật, không khoá thật.

## 6. Thuật ngữ tiếng Anh cần phát âm (cho scriptwriter / `pronunciation.tsv` / TTS)

Quy tắc: giữ chữ Latin trong VO; viết tắt đọc theo **tên chữ cái tiếng Anh**; kiểm bằng Whisper-en (`scripts/tts/en_check.py`). Cột "gợi ý TTS" là biến thể nên thử nếu bản gốc không đạt. Theo `series/tech-shorts/style.md` (đo 2026-12-07): JWT, OWASP, SHA-256 không ổn định khi để nguyên; HTTP viết liền và API cũng vậy (tách chữ cái).

| Thuật ngữ | Cách đọc tiếng Anh | Gợi ý TTS / ghi chú |
|---|---|---|
| JWT | "jot" /dʒɒt/ — RFC 7519 §1: "The suggested pronunciation of JWT is the same as the English word "jot"" [S1]; hoặc đọc chữ cái "J W T" /dʒeɪ ˈdʌbəljuː tiː/ | Cả hai đều chuẩn. Chọn MỘT, dùng nhất quán. Thử `JWT`, `J W T`, `jot`; ASR-en phải ra JWT/J W T/jot. Đề xuất `J W T` (khán giả quen); ghi lý do nếu chọn "jot". Đưa vào danh sách nghe của publish.md. |
| JSON | "Jay-son" /ˈdʒeɪsɒn/ | Thử `JSON`, `Jay son`. |
| HS256 | "H S two fifty-six" | tts: `H S two fifty six`; hình giữ `HS256`. |
| HMAC | "H-mac" /eɪtʃ mæk/ (hoặc "H M A C") | Thử `HMAC`, `H mac`. |
| SHA-256 | "S H A two fifty-six" | Thử `S H A two fifty six`. |
| base64url | "base sixty-four U R L" | Thử `base sixty four U R L`; hình giữ `base64url`. |
| Base64 / base64 | "base sixty-four" | Đã đo ổn (Base64). |
| URL | "U R L" | Tách chữ cái. |
| signature | /ˈsɪɡnətʃər/ "SIG-nuh-chur" | |
| header | /ˈhɛdər/ "HED-er" | |
| payload | /ˈpeɪloʊd/ "PAY-lode" | |
| claim / claims | /kleɪm/ "klaym" | |
| token | /ˈtoʊkən/ "TOH-kun" | Đã đo ổn. |
| exp | "E X P", hoặc nói "expiration time" /ˌɛkspəˈreɪʃən/ | Khuyến nghị VO nói "expiration time"; hình giữ `exp`. |
| iss / aud | "issuer" /ˈɪʃuːər/, "audience" /ˈɔːdiəns/ | VO nói đầy đủ; hình giữ `iss`, `aud`. |
| alg | "algorithm" /ˈælɡərɪðəm/ | VO nói "algorithm"; hình giữ `alg`. |
| RFC | "R F C" | Số đọc từng chữ số: "R F C seven-five-one-nine" (RFC 7519), "R F C eight-seven-two-five" (RFC 8725). Thử cả cách đọc kiểu "seventy-five nineteen". Dòng riêng trong pronunciation.tsv cho từng RFC dùng. |
| OWASP | "oh-wasp" /ˈoʊwɒsp/ | Không ổn định ⇒ thử `OWASP`, `O wasp`, `oh wasp`. |
| IETF | "I E T F" | Chỉ nếu nhắc. |
| HTTP / HTTPS | "H T T P" / "H T T P S" | Tách chữ cái. Hạn chế nhắc. |
| TLS | "T L S" | Chỉ nếu nhắc. |
| API | "A P I" | Tách chữ cái (đã đo). |
| server | /ˈsɜːrvər/ | |
| secret | /ˈsiːkrət/ | |
| key | /kiː/ | |
| verify | /ˈvɛrɪfaɪ/ | |
| encode / decode | /ɛnˈkoʊd/, /diːˈkoʊd/ | |
| encoding / encryption | /ɛnˈkoʊdɪŋ/, /ɛnˈkrɪpʃən/ | encryption đã đo ổn. |
| Python | /ˈpaɪθɑːn/ | |
| session / cookie | /ˈsɛʃən/, /ˈkʊki/ | Đã đo ổn (nếu nhắc). |
| JWE / JWS | "J W E" / "J W S" | Tránh nhắc trong VO. |
| compare_digest | không đọc tên hàm trong VO; chỉ hiện trên hình | |

Ở bước script: mọi thuật ngữ thực dùng trong VO phải có dòng trong `pronunciation.tsv` và được kiểm bằng `scripts/tts/tts.sh scripts/tts/en_check.py "JWT=JWT|J W T|jot" ...`. Nhóm rủi ro cao: JWT, OWASP, SHA-256, HMAC, base64url, HS256, RFC + số.

## 7. Rủi ro còn mở
- OWASP cheat sheet là tài liệu sống, URL cũ redirect; fact-checker mở lại và đối chiếu câu trích trước khi lên hình.
- RFC 7519 §4.1 để iss/aud/exp OPTIONAL; hook/hình không được ngụ ý "JWT luôn có exp".
- Khoá demo 39 byte khác `demo-secret` trong brief (11 byte, dưới yêu cầu RFC 7518 §3.2); storyboard phải dùng `snippet.py`.
- Chưa có case study công khai A/B ngoài RFC 8725 ⇒ mở bài dùng ví dụ giả định có nhãn.
- Cách đọc "JWT" chưa kiểm ASR/TTS (để bước script).
