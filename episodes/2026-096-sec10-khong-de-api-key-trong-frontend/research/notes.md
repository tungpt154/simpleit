# Notes — Vì sao không nên để API Key trong frontend? (SEC-10)

Môi trường: Python 3.9.6 (stdlib), 2026-12-07. Nguồn: `sources.md`. Key trong demo là GIẢ (ví dụ giả định).

## 1. Trạng thái từng khẳng định của brief

| # | Khẳng định brief | Kết luận | Cách nói đúng / ghi chú |
|---|---|---|---|
| 1 | JS frontend gửi tới trình duyệt, người dùng xem được; request mạng xem được trong DevTools | **Xác nhận, có chỉnh** | Trình duyệt tải file JS về để chạy [S6]; công cụ dev của trình duyệt cho xem request/response và các tài nguyên (gồm JavaScript) [S7], header/nội dung của từng tài nguyên [S8]. Không có MỘT câu nguồn nói thẳng "JS xem được"; đây là ghép từ S6+S7/S8. Nói: "Mã chạy trên máy người dùng thì phải được tải về máy người dùng" (hợp lý, nguồn gián tiếp). Không nói chi tiết minify/source map/obfuscation. |
| 2 | Không lưu secret trong mã phía client (OWASP Secrets Mgmt / ASVS) | **Chỉnh lại** | OWASP Secrets Mgmt Cheat Sheet [S1] **không** có câu về frontend; chỉ xếp "API keys" vào secrets và nêu hard-code trong source là phổ biến-và-xấu. Căn cứ đúng: ASVS 5.0.0 mục **13.3.1**: secrets (kể cả API keys) "must not be included in application source code or included in build artifacts" [S2] (bundle là build artifact: suy luận), và CWE-798 (front-end ↔ back-end; client-side càng rủi ro) [S3]. Ghi "theo ASVS 13.3.1" thay vì "OWASP Secrets Management Cheat Sheet nói frontend". Nếu lên hình tên chuẩn: "OWASP ASVS 5.0.0, 13.3.1" (ghi đúng phiên bản). |
| 3 | Gọi API qua backend của mình, backend giữ key; thêm xác thực/uỷ quyền và giới hạn tốc độ ở backend | **Xác nhận từng phần** | Backend giữ key: ASVS 13.3.1 nói "backend secrets" [S2]; CWE-798 mitigation: key ở back end chỉ nên làm được hành động cần thiết cho front end, không full quyền [S3]. Kiểm soát truy cập phải ở server: "Developers must never rely on client-side access control checks" [S9]. Rate limit: ASVS 2.4.1 [S10], OWASP API4:2023 "Implement a limit on how often a client can interact with the API" [S11]. **Không có nguồn nói nguyên văn "dựng proxy"**; "proxy/backend giữ key" là cách thực hành suy ra từ S2/S3. Nói "một cách phổ biến", không nói "OWASP bắt buộc dựng proxy". |
| 4 | Khoá công khai (publishable) có giới hạn phạm vi | **Xác nhận khái niệm, giữ ẩn danh nhà cung cấp** | Có nhà cung cấp tự tài liệu hoá khoá dùng được ở client: "Safe to expose: Yes ... can’t perform sensitive operations" [S12]; nhưng khoá "secret" của chính họ thì không [S12]. Sắc thái: giới hạn phạm vi không tuyệt đối; một nhà cung cấp khác viết "Unrestricted API keys are insecure" và "Bypassing this restriction is straightforward" (hạn chế theo app) [S13]. Không gán "publishable" cho nhà cung cấp cụ thể trên video; nói "một số dịch vụ phát hành loại khoá được thiết kế để công khai, tự giới hạn quyền; đọc tài liệu của dịch vụ để biết khoá nào được phép". Không khái quát "mọi dịch vụ đều có". |
| 5 | Key đã lộ: thu hồi/xoay | **Xác nhận** | OWASP Secrets Mgmt §9.2: "Keys that were exposed should undergo immediate revocation"; xoay: tạo secret mới nhanh [S1]. GitHub Docs: "first revoke or rotate the secret"; chỉ viết lại lịch sử git là chưa đủ [S14]. Sắc thái: xoá key khỏi mã/bundle KHÔNG làm key hết nguy hiểm vì bản cũ có thể đã được tải/sao chép: suy luận, nguồn gián tiếp [S14]; nói hedge. |
| 6 | Demo Python (bundle giả, regex, proxy giả với os.environ) | **Xác nhận (đã chạy)** | `code/demo.py`, `code/output.txt` [S15]. Mọi key GIẢ. Regex chỉ khớp tiền tố `demo-key-` của bài; không dùng làm công cụ săn key. |

## 2. Điều dùng được (có nguồn)
1. Mã chạy trong trình duyệt là client-side code [S5]; trình duyệt tải file JS về qua HTTP request riêng [S6].
2. Công cụ dev của trình duyệt xem được request/response, header, nội dung, gồm JavaScript [S7, S8].
3. Secret (kể cả API key) không để trong mã nguồn/build artifact; để ở nơi quản lý secret phía backend [S2].
4. Khoá hard-code ở phía client là chỗ rủi ro lớn hơn vì lấy ra rất đơn giản (CWE nói về "binary") [S3].
5. Backend/gateway mới là nơi kiểm soát quyền và giới hạn tốc độ [S9, S10, S11]; proxy cần giới hạn, nếu không thành "cửa hậu" (xem 3.3).
6. Lộ -> thu hồi/xoay ngay [S1, S14].
7. Có nhà cung cấp thiết kế khoá công khai quyền hạn hẹp; không phải khoá nào cũng được công khai [S12, S13].

## 3. Sắc thái và hiểu lầm phổ biến (cho scriptwriter, đừng đơn giản hoá sai)
1. **"Để key trong biến môi trường/file .env của frontend là an toàn"**: sai nếu giá trị đó bị đóng gói vào bundle. Không có nguồn A trong bộ này về cơ chế của từng bundler; KHÔNG nêu tên framework/công cụ. Nói chung: thứ gì đã vào file JS gửi cho người dùng thì nằm trên máy họ [S2, S6].
2. **"Mã hoá/che/minify key trong bundle thì ổn"**: không có nguồn; ngoài phạm vi. Không khẳng định "an toàn" hay "bị phá trong X giây".
3. **Proxy không phải thuốc tiên**: request từ trình duyệt tới proxy vẫn xem được trong DevTools [S7, S8]; proxy phải tự xác thực/uỷ quyền và giới hạn tốc độ [S9, S10, S11], nếu không ai cũng gọi proxy được và dùng quota/tiền của bạn. Key ở server nghĩa là *key* không lộ, không phải *khả năng gọi dịch vụ* không lộ.
4. **Biến môi trường ở server**: demo dùng `os.environ` cho đơn giản. OWASP nói env var "not recommended unless the other methods are not possible" (ngữ cảnh container) [S1 §5.1]; Stripe docs: dùng secrets vault, không có thì env var [S12]. Nói "key nằm ở server (ví dụ biến môi trường hoặc kho quản lý secret)", không khẳng định env var là tốt nhất.
5. **Không phải key nào cũng "bí mật"**: một số khoá được thiết kế công khai [S12]; vấn đề là dùng *khoá nào* ở *đâu*. Đừng nói "mọi API key đều không được ở frontend" tuyệt đối; nói "key bí mật (secret) thì không".
6. **Giới hạn phạm vi có thể bị vượt**: [S13] ("Bypassing this restriction is straightforward" cho hạn chế app). Đừng nói "đã giới hạn thì không lo".
7. **Xoá key khỏi code rồi deploy lại ≠ xong**: bản cũ có thể đã bị tải; phải thu hồi/xoay [S1, S14].
8. **Phạm vi video**: không dạy cách tìm key trên site thật; demo chỉ trên chuỗi giả. Không nêu vụ lộ key có thật, không tên công ty/sản phẩm/CVE (S4 chỉ để hiểu lớp lỗi; không dùng).

## 4. Ví dụ mở đầu đề xuất (an toàn, không vụ thật)
Giả định: "một trang web nhỏ gọi dịch vụ AI/thời tiết trực tiếp từ JavaScript, key nằm ngay trong file JS". Nói rõ là **ví dụ giả định**, key giả `demo-key-7f3a9c21`, tên miền `api.example.com`. Hook "Mọi thứ trong code frontend đều nằm trên máy người dùng, kể cả API key" được chứng minh bằng S6 (tải về máy) + demo S15 (regex đọc được key trong chuỗi bundle giả).

## 5. Code
`code/demo.py` + `code/output.txt` + `code/README.md`. Dòng code lên hình nằm ở `ON_SCREEN_*` (mỗi dòng <= 27 ký tự, dài nhất 26). Các mảng `ON_SCREEN_*` là mảnh minh hoạ để hiển thị, không chạy riêng; bản chạy được là `demo.py`. Dòng nào lên hình phải lấy đúng từ mảng này (hoặc chạy lại kiểm).

## 6. Thuật ngữ tiếng Anh cần phát âm (cho scriptwriter / TTS / `pronunciation.tsv`)
Theo `series/tech-shorts/style.md`: VO giữ chữ Latin; viết tắt đọc tên chữ cái tiếng Anh; KHÔNG phiên âm Việt. Cột "Cách đọc chuẩn" là đích đối chiếu bằng ASR tiếng Anh (`scripts/tts/en_check.py`); **chưa chạy TTS/ASR** ở bước research. Thuật ngữ nào style.md ghi "không ổn định" thì phải thử biến thể.

| Thuật ngữ (VO/hình) | Cách đọc chuẩn tiếng Anh | Ghi chú cho TTS |
|---|---|---|
| API | "A P I" (/ˌeɪ piː ˈaɪ/) | style.md: viết liền không ổn định; thử `A P I` (tách chữ) |
| API key | "A P I key" | key đọc /kiː/ "kee", không đọc "kê" |
| key | /kiː/ "kee" | |
| secret | /ˈsiːkrɪt/ "SEE-krit" | không đọc "sê-cret" |
| secret key | "SEE-krit key" | |
| publishable key | /ˈpʌblɪʃəbl kiː/ "PUB-lish-uh-bul key" | từ khó; nên gọi "khoá công khai" trong VO, hoặc kiểm ASR nếu dùng |
| frontend / front-end | /ˈfrʌnt.ɛnd/ "FRUNT-end" | chọn một dạng viết; kiểm ASR |
| backend / back-end | /ˈbæk.ɛnd/ "BACK-end" | kiểm ASR |
| client | /ˈklaɪ.ənt/ "KLY-unt" | |
| server | /ˈsɜːrvər/ "SUR-ver" | |
| client-side / server-side | "client side", "server side" | |
| browser | /ˈbraʊzər/ "BROW-zer" | |
| bundle | /ˈbʌndl/ "BUN-dul" | |
| JavaScript | /ˈdʒɑːvəˌskrɪpt/ "JAH-vuh-script" | |
| JS | "J S" | nếu dùng |
| DevTools | "dev tools" (/ˈdɛv tuːlz/) | style.md: tách từ ghép khi cần; ghi `dev tools` |
| Network (tab) | /ˈnɛtwɜːrk/ "NET-work" | |
| request / response | /rɪˈkwɛst/, /rɪˈspɒns/ | |
| proxy | /ˈprɒksi/ "PROK-see" | |
| environment variable | /ɪnˈvaɪrənmənt ˈvɛriəbl/ "en-VY-run-ment VAIR-ee-uh-bul" | cụm dài; có thể dùng "env var" /ɛnv vɑːr/ |
| os.environ | "O S dot environ" | trên hình là code; VO nói "biến môi trường", không đọc dấu chấm |
| token | /ˈtoʊkən/ "TOE-ken" | style.md: để nguyên đạt |
| regex / regular expression | /ˈrɛdʒɛks/ "REJ-eks" (hoặc "reg-ex") | thử cả hai, hoặc nói "regular expression" |
| HTTP / HTTPS | "H T T P" / "H T T P S" | style.md: HTTP viết liền không ổn định -> dùng `H T T P` |
| URL | "U R L" | |
| OWASP | "OH-wasp" | style.md: không ổn định; thử `OWASP`, `oh wasp`, hoặc "O W A S P" |
| ASVS | "A S V S" | tên chữ cái |
| CWE | "C W E" | nếu dùng |
| rate limit / rate limiting | /reɪt ˈlɪmɪt/ "rate LIM-it" | |
| rotate / rotation | /ˈroʊteɪt/ "ROE-tate" | |
| revoke | /rɪˈvoʊk/ "ri-VOKE" | |
| hard-coded | "hard coded" | |
| build artifact | "build AR-ti-fact" | nên gọi "file build" tiếng Việt |
| example.com | "example dot com" | `api.example.com` đọc "A P I dot example dot com" hoặc bỏ khỏi VO |
| Python | /ˈpaɪθɑːn/ "PY-thon" | |
| 401 / 429 | "four oh one", "four twenty-nine" | số: viết số trên hình, VO đọc chữ qua pronunciation.tsv |
| Bearer | /ˈbɛərər/ "BAIR-er" | chỉ trên hình code; tránh đọc |
| XSS, CSRF, JWT, SQL | style.md: XSS/CSRF/SQL đạt, JWT không ổn định | chỉ nếu nhắc chéo tập khác |

Chữ Latin chỉ nằm trong code trên hình (const, async, fetch, headers, Authorization, import, re, findall...) không thuộc VO; không cần dòng pronunciation, trừ khi VO đọc chúng.

## 7. Việc sau FACT-CHECK GATE
Đã tạo `research-library/topics/api-key-frontend.md` (đánh dấu chưa fact-check), cập nhật `topic-map.md` (◐ chờ chủ kênh/fact-check) và `catalog.md`. Khi gate `passed`: đổi ◐ -> ●, ghi "Fact-check bởi" trong topic.
