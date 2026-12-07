# Fact-check — 2026-096-sec10-khong-de-api-key-trong-frontend

- **Script đã kiểm:** script.vi.md (v1)
- **Người/agent kiểm:** fact-checker (độc lập)
- **Ngày:** 2026-12-07
- **Kết quả:** **passed** (0 blocker, 0 major, 6 minor chưa chặn; nên sửa m1–m4 trước storyboard)

Phương pháp: tự tải lại bản gốc các nguồn sống và so từng chữ: S1 (OWASP Secrets Mgmt, HTML), S2 (ASVS 5.0.0 raw Markdown, mục 13.3.1 và Frontispiece "Version 5.0.0, May 2025"), S3 (CWE-798), S6, S7 (MDN), S8 (Chrome DevTools Network), S9 (OWASP Authorization), S10 (ASVS 2.4.1 raw), S11 (OWASP API4:2023), S12 (Stripe), S13 (Google Cloud), S14 (GitHub Docs). Chạy lại `research/code/demo.py` (python3 và `python3 -I`): exit 0, output giống hệt `output.txt`. S4 (CWE-540/CVE) không dùng trong video, không kiểm.

## Khẳng định

| # | Khẳng định (nguyên văn) | Vị trí | Loại | Nguồn | Verdict | Mức | Đề xuất |
|---|---|---|---|---|---|---|---|
| 1 | "API key nằm ngay trong file JavaScript. Ví dụ giả định, key giả" | VO 1 | ASSUMPTION (ví dụ giả định, có hedge) | S15 | verified (chạy lại: bundle giả chứa `demo-key-7f3a9c21`) | - | |
| 2 | "ai mở trang cũng đọc được" | VO 1 | FACT (suy luận ghép) | S6, S7, S8, S15 | partially: không nguồn nào nói thẳng; ghép từ "trình duyệt gửi request tải file JS" (S6 đúng chữ) + "Network inspector ... examine requests and responses ... JavaScript" (S7 đúng chữ). "Ai" quá rộng (trang cần đăng nhập thì chỉ người truy cập được), demo chỉ đọc một chuỗi Python | minor (m1) | Xem m1 |
| 3 | "Mã JavaScript chạy trên máy người dùng, nên trình duyệt phải tải nó về" | VO 2 | FACT | S5, S6 | verified: S6 "an HTML page usually references JavaScript and CSS files, and will send separate HTTP Requests to download these files" | - | |
| 4 | "Một dòng tìm theo mẫu là lọc ra key giả này" + `['demo-key-7f3a9c21']` | VO 2 + hình | FACT (demo) | S15 | verified (chạy lại). Regex chỉ khớp tiền tố giả `demo-key-` | - | |
| 5 | "Công cụ dev của trình duyệt cũng cho xem các yêu cầu mạng" / "Network trong DevTools: xem request/response" | VO 2 + hình | FACT | S7, S8 | verified: S7 "The Network inspector allows you to examine the network requests and responses ..."; S8 "Inspecting the properties of an individual resource, such as its HTTP headers, content ...". Không có phím tắt trên hình | - | |
| 6 | "Theo tiêu chuẩn OWASP ASVS, key bí mật không được nằm trong mã nguồn hay file build" + hình "ASVS 5.0.0, mục 13.3.1" | VO 3 + hình | FACT | S2 | verified từng chữ trên raw Markdown: "13.3.1 ... backend secrets. These could include ... and API keys. Secrets must not be included in application source code or included in build artifacts." Mức 2, "Version 5.0.0, May 2025" đúng. Lưu ý: ASVS nói "backend secrets"; VO nói "key bí mật", khớp ý. Số mục 13.3.1 đúng | - | |
| 7 | "File JavaScript gửi cho người dùng thuộc nhóm đó, đây là suy luận của mình" | VO 3 + hình | ASSUMPTION (có đánh dấu trong VO và hình) | S2 | acceptable: ASVS không nói "bundle"; VO nói thẳng là suy luận. Suy luận hợp lý cả khi file chưa qua build (khi đó nằm trong "mã nguồn") | - | Giữ. |
| 8 | "Tham khảo: MITRE CWE-798" (chỉ hình) | hình 3 | FACT | S3 | verified: "This variant applies to front-end systems that authenticate with a back-end service"; "Client-side systems with hard-coded passwords pose even more of a threat". Chỉ để tham khảo, VO không trích; CWE nói "password/binary" nên không được viết như CWE nói thẳng về key trong JS | - | Giữ "Tham khảo", không thêm trích dẫn. |
| 9 | "Cách phổ biến là để key ở server" | VO 4 | ASSUMPTION (đã ghi "cách làm suy ra") | S2, S3 | partially: nguồn nói "backend secrets" (S2) và key ở back end giới hạn theo hành động (S3); không nguồn nào nói đây là cách "phổ biến" (không có số liệu mức độ phổ biến) | minor (m2) | Xem m2 |
| 10 | "ví dụ biến môi trường hoặc kho quản lý key" | VO 4 + hình | FACT | S2, S1, S12 | verified với hedge "ví dụ": ASVS "such as a key vault"; Stripe "secrets vault ... If you can't use a secrets vault, use environment variables". Lưu ý OWASP S1 §5.1 (ngữ cảnh container): "Using environment variables is therefore not recommended unless the other methods are not possible", VO không nói env var là tốt nhất, chấp nhận | - | Tuỳ chọn: ưu tiên nói "kho quản lý key" trước, hoặc bỏ cụm này nếu cần cắt độ dài (đã nằm trong danh sách cắt). |
| 11 | "Trình duyệt chỉ gọi server của mình, server mới gọi dịch vụ ngoài" + `[GOOD] key trong bundle: []` | VO 4 + hình | ASSUMPTION/mô tả kiến trúc + demo | S15 | verified demo (chạy lại: `[]`, phản hồi không chứa key). Nhãn trong script là `FACT [S2, S3, S15]` nhưng phần kiến trúc proxy là suy ra, không phải câu nguồn | minor (m2) | Đổi nhãn nhịp 4 thành `ASSUMPTION` (cách làm suy ra từ S2/S3) + `FACT [S15]` cho demo. |
| 12 | "Server đó cũng phải kiểm tra quyền" | VO 5 | FACT | S9 | verified: "Developers must never rely on client-side access control checks"; "Access control checks must be performed server-side, at the gateway, or using serverless functions" | - | |
| 13 | "giới hạn số lần gọi" | VO 5 | FACT | S10, S11 | verified: ASVS 2.4.1 ("excessive calls ... quota exhaustion ... overuse of costly resources"); API4:2023 "Implement a limit on how often a client can interact with the API within a defined timeframe (rate limiting)" | - | |
| 14 | "Nếu không, người lạ vẫn có thể gọi server của bạn và dùng hết hạn mức" | VO 5 | ASSUMPTION (suy luận) | S7, S8, S10 | acceptable: suy từ request xem được + 2.4.1 "quota exhaustion"; có điều kiện "Nếu không". Không nói con số hay vụ thật | - | Giữ; đổi nhãn nhịp 5 thành FACT + ASSUMPTION cho vế này. |
| 15 | `[200, 200, 200, 429]`, "Giới hạn 3 lần/client (ví dụ giả định)" | hình 5 | ASSUMPTION (ví dụ) | S15 | verified (chạy lại) và đã ghi giả định. Lưu ý: demo giới hạn theo `client_id` do client tự gửi, chỉ là mô phỏng; hình không khẳng định cách nhận diện client đủ an toàn | - | Nên giữ chữ "ví dụ giả định" trên hình, không thêm "an toàn". |
| 16 | "Một số dịch vụ có loại key thiết kế để công khai, quyền rất hẹp" | VO 6 | FACT | S12, S13 | verified, hedge "một số": S12 (Stripe) "Safe to expose: Yes ... can't perform sensitive operations such as creating charges or reading account data. You can include it in front-end code"; "Only publishable keys are safe to expose outside your application's back end". S13 (Google) cho phép giới hạn key theo website (loại "Websites") nên là bằng chứng thứ hai cho khái niệm "key giới hạn dùng ở client". Không tên nhà cung cấp trên hình | - | |
| 17 | "Hãy đọc tài liệu của dịch vụ" | VO 6 | lời khuyên | S12, S13 | acceptable | - | |
| 18 | "Giới hạn phạm vi cũng không phải bảo vệ tuyệt đối" + "Giới hạn ≠ bảo vệ tuyệt đối" | VO 6 + hình | FACT (sắc thái, khái quát nhẹ) | S13, S3 | partially, KHÔNG quá tay: S13 "Bypassing this restriction is straightforward" chỉ nói hạn chế theo ứng dụng Android/iOS (header gửi package/bundle ID), cùng trang "Unrestricted API keys are insecure ... recommend setting both API restrictions and application restrictions". Nhưng CWE-798 (S3) cho phần mitigation front-end ↔ back-end, gồm "limited at the back end to only performing actions valid for the front end": "Three solutions are possible, although none are complete" (đã xác minh trên trang sống), nên "không bảo vệ tuyệt đối" có nguồn thứ hai đỡ cho khái quát. VO chỉ phủ định "tuyệt đối", không nói "dễ vượt" | minor (m3) | Thêm S3 ("none are complete") vào nhãn nhịp 6; giữ "không phải bảo vệ tuyệt đối", không đổi thành "dễ bị vượt". |
| 19 | "Key bí mật (secret) thì không [được công khai]" | hình 6 | FACT | S12, S2 | verified: Stripe secret key "Safe to expose: No" (bảng key types); ASVS 13.3.1 | - | |
| 20 | "Xoá key khỏi mã chưa chắc đủ" | VO 7 | FACT | S14 | verified (hedge "chưa chắc"): "If you only rewrite your history and force push it, the commits with sensitive data may still be accessible elsewhere: in any clones or forks ..." | - | |
| 21 | "vì bản cũ có thể đã bị tải về" + hình "Bản cũ có thể đã bị tải" | VO 7 + hình | ASSUMPTION | S14 (gián tiếp) | acceptable với "có thể": S14 nói về commit trong clone/fork/cached view, không nói về bundle đã deploy. Nhãn script đã ghi ASSUMPTION. Nhưng dòng hình "Nguồn: OWASP, GitHub Docs" đặt cạnh có thể khiến người xem nghĩ GitHub Docs nói câu "bản cũ bị tải" | minor (m4) | Xem m4 |
| 22 | "Nên thu hồi key cũ và tạo key mới" | VO 7 + hình | FACT | S1 §9.2, S14 | verified: S1 "Keys that were exposed should undergo immediate revocation ... A new secret must be able to be quickly created and implemented"; S14 "first revoke or rotate the secret" | - | |
| 23 | "key bí mật ở server, không nằm trong file gửi cho người dùng" (tóm tắt) | VO 8 + hình | FACT + ASSUMPTION (đã tách) | S2, S3 | verified ở mức tóm tắt các nhịp trên; nhịp 6 giới hạn "key bí mật", không tuyệt đối hoá | - | |
| 24 | "Theo mình, ... key này có được phép công khai không?" | VO 8 + hình | OPINION | - | đã đánh dấu ("Theo mình" ở VO và hình; hình ghi riêng) | - | |
| 25 | On-screen code BAD / REGEX / GOOD (3 mảng `ON_SCREEN_*`) | hình 1, 2, 4 | code | S15 | verified: 14 dòng, dài nhất 26 ký tự, tất cả ≤ 27 (assert pass; tự chạy lại); chuỗi `demo-key-7f3a9c21` khớp `BUNDLE_BAD` và `KEY_RE.findall` ra đúng 1 kết quả. `demo-key-5b8e0d44` chỉ nằm trong `os.environ` (không lên hình) | minor (m5) | Xem m5 |
| 26 | Nhãn "Ví dụ giả định · key giả", "Demo · Python 3" | hình 1, 8 | nhãn | - | đạt (nhãn giả định rõ từ frame đầu; không số phiên bản nào trên hình) | - | |

## Các điểm được yêu cầu soi riêng

### m1 (minor): "ai mở trang cũng đọc được" (hook)
- Hai nguồn A (S6, S7) ghép được "trình duyệt tải JS về, công cụ dev xem được tài nguyên và request": đủ để nói "người dùng có thể đọc được file JS được gửi tới trình duyệt của họ". "Ai mở trang cũng đọc được" nghe như mọi người, mọi cấu hình, và không có nguồn nguyên văn; demo chỉ chạy regex trên một chuỗi Python, không mở trang thật. Không sai về bản chất nên không phải major, hedge "ví dụ giả định" đã đứng cạnh.
- Đề xuất VO nhịp 1 (nguyên văn): "Ví dụ giả định, key giả, nhưng người dùng của trang có thể đọc được." (hoặc "nhưng người mở trang có thể đọc được"). Đổi "cũng" thành "có thể" là hedge nhẹ nhất; hook vẫn được chứng minh bởi nhịp 2.
- Nếu giữ nguyên câu cũ, chấp nhận được vì nhịp 2 nêu cơ chế (tải về + Network), nhưng nên ghi nhãn `FACT (suy luận từ S6, S7)`.

### m2 (minor): nhịp 4 "Cách phổ biến"
- Không có nguồn về mức độ phổ biến; nguồn chỉ nói "backend secrets" (S2) và mitigation front-end ↔ back-end (S3). Nhãn script cho nhịp 4 là `FACT [S2, S3, S15]` nhưng chính ghi chú thừa nhận "proxy/server giữ key = cách làm suy ra".
- Đề xuất VO: "Một cách làm là để key ở server, ví dụ biến môi trường hoặc kho quản lý key." (hoặc "Cách thường được khuyến nghị" chỉ khi gắn nguồn ASVS cho phần "không nằm trong mã/build"). Đổi nhãn: `ASSUMPTION` cho "trình duyệt → server → dịch vụ", giữ `FACT [S15]` cho `[GOOD] key trong bundle: []`.

### m3 (minor): nhịp 6 "giới hạn phạm vi" khái quát từ Google
- Kiểm trang sống S13: câu "Bypassing this restriction is straightforward" nằm ở hai Note, một cho hạn chế theo ứng dụng Android, một cho iOS. Không nằm ở hạn chế website hay API restriction. Nếu VO nói "giới hạn dễ bị vượt" thì quá tay; VO thực tế nói "không phải bảo vệ tuyệt đối", đúng mức độ. Khẳng định này còn được CWE-798 (S3) đỡ: "Three solutions are possible, although none are complete" cho kết nối front-end ↔ back-end.
- Đề xuất: không đổi VO; thêm S3 vào nhãn nhịp 6; trong sources.md/ghi chú nêu rõ S13 chỉ về hạn chế app Android/iOS để storyboard không viết "dễ vượt" lên hình.

### m4 (minor): nhịp 7 nguồn trên hình
- Hình "Nguồn: OWASP, GitHub Docs" đặt dưới cả "Bản cũ có thể đã bị tải" lẫn "Thu hồi key cũ → tạo key mới". Phần thu hồi đúng nguồn (S1, S14). Phần "bản cũ có thể đã bị tải" là suy luận, GitHub Docs chỉ nói commit còn truy cập ở clone/fork/cached view.
- Đề xuất: hình tách nguồn: "Thu hồi: OWASP, GitHub Docs"; dòng "Bản cũ có thể đã bị tải" kèm chữ "suy luận" (giống nhịp 3), không dựa màu. VO giữ nguyên ("có thể", "chưa chắc").

### m5 (minor): code trên hình
- Mọi `ON_SCREEN_*` ≤ 27 ký tự (dài nhất 26), key hình khớp demo. Nhưng hình 1 dán nhãn "Demo · Python 3" lên đoạn JavaScript (`const API_KEY = ...`, `fetch(url, ...)`): đây là chuỗi JS giả nằm trong `demo.py`, không chạy trực tiếp bằng Python; `url`, `call(...)`, `question` là rút gọn (script đã ghi). Quy ước CLAUDE.md: code trên hình phải chạy được hoặc ghi rõ pseudo-code/rút gọn.
- Đề xuất: ghi trên hình "JavaScript minh hoạ (chuỗi trong demo Python)" hoặc "rút gọn" cho BAD/GOOD; kết quả `[...]` và `[200,...,429]` là output thật của `demo.py`. Dòng `fetch(url, ...)` BAD khác bản trong `BUNDLE_BAD` (có URL `api.example.com`); chấp nhận vì là rút gọn, ghi "rút gọn".

### m6 (minor, quy trình): số từ
- Header script ghi "243 từ viết (28 + 38 + 30 + 31 + 28 + 29 + 25 + 34)". Đếm lại bằng tách khoảng trắng cột VO: 28, 40, 32, 31, 30, 33, 30, 33 = **257** từ. Không ảnh hưởng nội dung, nhưng ước lượng thời lượng (≈ 76–84 s) có thể thấp; ranh giới 82 s dễ vượt.
- Đề xuất: sửa số trong header sau khi đo TTS; nếu vượt 82 s dùng đúng thứ tự cắt đã ghi ((1) câu Công cụ dev, (2) "Một dòng tìm theo mẫu...", (3) "ví dụ biến môi trường hoặc kho quản lý key", (4) "Hãy đọc tài liệu của dịch vụ"). Mọi cắt phải ghi lại ở đây; không cắt hedge ("suy luận của mình", "chưa chắc", "có thể", "không phải bảo vệ tuyệt đối", "Ví dụ giả định, key giả"). Lưu ý: cắt (1) làm mất VO cho S7/S8, khi đó hình "Network trong DevTools" phải giữ.

## Code
- File: `research/code/demo.py`, `output.txt` · Môi trường: Python 3.9.6 macOS, chạy `python3 demo.py` và `python3 -I demo.py` ngày 2026-12-07 · Kết quả: exit 0, "ALL ASSERTS PASSED"; output giống hệt `output.txt` (không còn khác biệt) · Khớp lời nói: có (key giả tìm được; bundle mới `[]`; phản hồi không có key; `[200, 200, 200, 429]`).
- Đạt: tất định, stdlib, không key thật, regex chỉ khớp tiền tố giả, tên miền `api.example.com`.
- Lưu ý: proxy trong demo chỉ có giới hạn theo `client_id`, chưa có xác thực; VO nói server "kiểm tra quyền và giới hạn số lần gọi" nhưng demo chỉ minh hoạ phần giới hạn. Không sai (nhãn "ví dụ giả định"), nhưng hình nhịp 5 không nên ngụ ý demo đã làm cả hai.

## Hook & tiêu đề
- Hook #1 ("Trang web này gọi dịch vụ ngoài, và API key nằm ngay trong file JavaScript. Ví dụ giả định, key giả, ...") được nội dung chứng minh: nhịp 2 (cơ chế tải về + công cụ dev), nhịp 3 (tiêu chuẩn), demo. Không clickbait, không số liệu, không vụ thật. Chỉ sửa nhẹ "cũng" → "có thể" (m1).
- Tiêu đề "Vì sao không nên để API Key trong frontend?": nội dung trả lời; nhịp 6 nêu ngoại lệ (key công khai có giới hạn) nên tiêu đề không bị tuyệt đối hoá sai ("API Key" ở đây là key bí mật; VO nhịp 6 và 8 làm rõ).

## Bảo mật, PII, ẩn danh
- [x] Không PII, không credentials thật, không tên khách hàng/công ty/nhà cung cấp/CVE/thống kê/vụ lộ key trong VO và hình (S12 Stripe, S13 Google chỉ nằm trong sources, không lên hình).
- [x] Ẩn danh hoá: không áp dụng (không có EXPERIENCE).
- [x] Bảo mật: có phần phòng thủ rõ (key ở server, kiểm quyền + giới hạn, key công khai quyền hẹp, thu hồi/xoay); không exploit, không hướng dẫn săn key (regex chỉ khớp `demo-key-` giả, hình có chip "chỉ tìm tiền tố giả của bài này"); `api.example.com` là tên miền dành cho tài liệu; key giả có nhãn từ frame đầu.
- Không có khẳng định "obfuscation/minify an toàn", không nói tên tab/phím tắt DevTools.

## Việc để lại cho các bước sau (không phải lỗi)
- Đo TTS (257 từ VO, xem m6); cắt nếu > 82 s theo thứ tự đã ghi.
- ASR tiếng Anh cho "API key", "key" (/kiː/), "JavaScript", "OWASP", "ASVS", "server", "file", "dev", "build" (bảng phát âm trong script).
- Chữ mới do storyboard thêm ("Ví dụ giả định · key giả", "Demo · Python 3", "chỉ tìm tiền tố giả của bài này", "Giới hạn ≠ bảo vệ tuyệt đối", các thẻ "key công khai, quyền hẹp"/"key bí mật, quyền rộng") phải qua delta fact-check; thẻ "quyền rộng" cho key bí mật nên bỏ hoặc kiểm lại (Stripe có "restricted key" nên "bí mật = quyền rộng" là khái quát không có nguồn; nên chỉ ghi "key bí mật, không được công khai").
- Storyboard phải căn x=540, không chip mã tập, tự kiểm frame render.

## Tổng kết
- Blocker: 0 · Major: 0 · Minor: 6 (m1 hook "ai", m2 "cách phổ biến" + nhãn, m3 nguồn nhịp 6, m4 nguồn hình nhịp 7, m5 nhãn code hình, m6 số từ)
- Gate: **passed**. Nên áp dụng m1–m4 khi scriptwriter chỉnh v1.1 (hoặc để storyboard xử lý m4/m5); không bắt buộc quay lại fact-check cho các minor trừ khi đổi VO ngoài các đề xuất trên.

## Delta chữ trên hình (2026-12-07, sau dựng; script v1.1 + mp4 63,5 s)

Phương pháp: đối chiếu `video/text.vi.json`, `video/onscreen.json`, `exports/subtitles_vi.srt` với `script.vi.md` v1.1 và storyboard (cột Δ); chạy lại `python3 -I research/code/demo.py` (ALL ASSERTS PASSED; `[BAD] ['demo-key-7f3a9c21']`, `[GOOD] []`, `[200, 200, 200, 429]`; 14 dòng, dài nhất 26 ký tự) và `onscreen_sec10.py` (OK, 14 dòng code, 38 nhãn); trích khung bằng ffmpeg tại 0,1 / 10,5 / 12,8 / 17 / 21 / 24,8 / 26 / 28 / 33 / 35 / 41 / 45 / 47 / 49,8 / 53 / 56 / 61 s và đọc từng khung.

| Chữ mới / cần kiểm | Verdict | Mức | Ghi chú |
|---|---|---|---|
| `step_no` 1–7 (B2–B8; B2a/B2b cùng số 1) | verified: chỉ thứ tự, không chứa khẳng định | - | Khung thật: 1 (regex, DevTools), 2 (ASVS), 3 (server), 4 (cổng 429), 5 (hai thẻ), 6 (xoá/thu hồi), 7 (tóm). Không phải mã tập, không ngụ ý "7 bước bắt buộc". |
| `lbl_srv` "Server", `lbl_pc` "Máy người dùng" | verified [S6] | - | Mô tả đúng cơ chế tải file; khung 10,5 s khớp. |
| `chain_pc/srv/svc` "Trình duyệt / Server của mình / Dịch vụ ngoài" | OK (ASSUMPTION, đã nhãn từ script) | - | Tách từ chuỗi script đã duyệt; VO nhịp 4 nói "một cách làm". Không ngụ ý duy nhất/tốt nhất. |
| "Ví dụ giả định · key giả" ở chân B2–B8 (dạng "…, key giả" ở B8/outro) | OK | - | Có ở mọi khung đã trích; đúng ASSUMPTION; không gây hiểu là vụ thật. |
| `lbl_js_bad` "JavaScript minh hoạ (rút gọn)" | verified (xử lý m5) | - | Khung 0,1 s khớp; kết quả `[...]` là output thật. |
| "Network trong DevTools: xem request/response" + "Nguồn: MDN" | verified [S7, S8] (nguồn ghi MDN: đã đối chiếu ở vòng 1) | - | VO đã cắt, chỉ còn chữ; không phím tắt, không tên tab ngoài "Network". Chỉ đọc request của chính trình duyệt, không hướng dẫn tấn công. |
| Regex `r"demo-key-[0-9a-f]{8}"`, kết quả `['demo-key-7f3a9c21']`, chip "chỉ tìm tiền tố giả của bài này" | verified [S15] | - | Khớp `demo.py` từng ký tự; regex chỉ khớp tiền tố giả, chip nêu giới hạn; không hướng dẫn săn key thật. |
| Thẻ nhịp 6 "Key bí mật (secret): không được công khai" (không còn "quyền rộng") | verified [S2, S3, S12] (xử lý m3) | - | Khung 41 s: hai ô cùng cỡ, key công khai nhỏ trong ô trái, key bí mật nằm trong hộp phải, không to hơn; nhãn chữ + dấu, không chỉ màu. Không "dễ vượt". |
| "Giới hạn ≠ bảo vệ tuyệt đối" | verified [S13, S3] (đã xử lý ở vòng 1) | - | Đúng mức hedge. |
| Nhịp 7 "Bản cũ có thể đã bị tải (suy luận)"; "Commit còn truy cập được: GitHub Docs"; "Thu hồi: OWASP" | verified (xử lý m4) | - | Khung 47 và 49,8 s: nguồn tách đúng, "suy luận" bằng chữ + khung nét đứt; GitHub Docs đặt cạnh ý commit, không cạnh "bị tải". |
| `cap_env` "Ví dụ: biến môi trường, kho quản lý secret" | verified [S1, S2] | - | Có "Ví dụ", không nói "tốt nhất"; khung 24,8 s khớp (đồng bộ VO nhịp 4). |
| Nhịp 3: "File JavaScript gửi đi = build artifact: suy luận" (hình) + VO "đây là suy luận của mình" (SRT cue 8–9) | verified | - | Cả VO, SRT lẫn hình (khung 21 s, khung nét đứt) đều ghi "suy luận". ASVS 5.0.0 mục 13.3.1 và "Tham khảo: MITRE CWE-798" khớp vòng 1. |
| Cảnh nhịp 5: người lạ gửi 4 lần, "429", "bị từ chối", "Giới hạn 3 lần/client (ví dụ giả định)", `[200, 200, 200, 429]`, "Nguồn: OWASP" | verified [S9, S10, S11, S15] | - | Chỉ minh hoạ cổng từ chối; không có payload, không hướng dẫn vượt giới hạn, không ngụ ý nhận diện bằng client_id là an toàn (nhãn "/client" chỉ đi cùng "ví dụ giả định"); 3 lần là ví dụ giả định, không phải khuyến nghị. Dòng "kiểm tra quyền" là FACT [S9] nhưng demo chỉ minh hoạ giới hạn (đã ghi vòng 1, không sai). |
| `res_good` `[GOOD] key trong bundle: []`, `code_good` | verified [S15] | - | 27 ký tự, khớp output. |
| Vàng chỉ một key tại một thời điểm | OK | - | Khung 10,5; 47; 49,8; 56: một key vàng tại một thời điểm (B7: key cũ trên file bị xoá, bản trong vùng nét đứt không vàng). B1/B2b highlight vàng nhạt cho dòng key (cùng khái niệm). |
| "Theo mình: key này có được phép công khai không?" (khung nét đứt) + VO "Theo mình, ..." | OPINION, đã đánh dấu | - | Khung 56 s; đúng nhãn. |
| `tts_label` "Giọng đọc tạo bằng TTS (AI)" | OK (nhãn series) | - | Khung 61 s. |
| Không có tên nhà cung cấp, vụ lộ key, CVE, thống kê trên hình | verified | - | Đã đọc mọi khung đã trích và toàn bộ `text.vi.json`/`onscreen.json`: không có. "Bearer", `Authorization` là dạng header chung trong ví dụ giả. |

### SRT so với VO v1.1
- 25 cue + cue outro; văn bản khớp VO v1.1 từng nhịp (kể cả "người dùng của trang có thể đọc được", "Một cách làm là để key ở server", "đây là suy luận của mình", "Theo mình"); hai cụm đã cắt (DevTools, "Một dòng tìm theo mẫu...") KHÔNG xuất hiện trong SRT. Chữ Latin đúng: API key, JavaScript, OWASP, ASVS, server, file, build. VO không có số nên không có chữ số trong SRT (không mâu thuẫn quy ước "số bằng chữ số"). Cue cuối là câu outro cố định.

### Kết luận delta
- Blocker 0 · Major 0 · Minor 0 mới. Không cần sửa script/video về mặt sự thật. Chỉ giáo dục & phòng thủ; không có hướng dẫn săn key; không PII.
- Ghi chú không chặn: (a) thời lượng thực 63,5 s (VO 59,3 s + outro), ngắn hơn ước lượng trong script; (b) cảnh nhịp 5 có hai dòng nguồn/nhãn khá sát nhau ("Nguồn: OWASP" ngay trên "Ví dụ giả định · key giả"), đọc được nhưng nên để QA nhìn bố cục.
- Gate `fact_check` giữ **passed**.
