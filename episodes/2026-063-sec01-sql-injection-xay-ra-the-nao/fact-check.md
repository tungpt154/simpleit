# Fact-check — 2026-063-sec01-sql-injection-xay-ra-the-nao

- **Script đã kiểm:** script.vi.md (v1)
- **Người/agent kiểm:** fact-checker (độc lập)
- **Ngày:** 2026-11-28
- **Kết quả:** passed (0 blocker, 0 major, 4 minor)

## Khẳng định

| # | Khẳng định (nguyên văn) | Vị trí | Loại | Nguồn | Verdict | Mức độ | Đề xuất |
|---|---|---|---|---|---|---|---|
| 1 | "Mật khẩu sai, nhưng vẫn đăng nhập được, chỉ vì một chuỗi gõ vào ô mật khẩu" | VO b1 | FACT | S6 | verified (hàm đăng nhập đồ chơi trả True; câu "Đây là demo trên dữ liệu giả" đứng ngay sau) | — | Giữ |
| 2 | Bảng users giả chỉ có một tài khoản alice, mật khẩu giả | VO b2 | FACT | S6 | verified (demo.py: 1 dòng `alice`/`s3cret`) | — | Giữ |
| 3 | Hàm đăng nhập ghép tên và mật khẩu thẳng vào SQL bằng f-string; đúng → True, sai → False | VO b2, code | FACT | S6 | verified (output: s3cret True, wrong False) | — | Giữ |
| 4 | `' OR '1'='1` vào ô mật khẩu → True dù không biết mật khẩu | VO b3, screen | FACT | S6 | verified (chạy lại: True) | — | Giữ |
| 5 | "Dấu nháy đóng chuỗi mật khẩu quá sớm, phần còn lại thành một vế OR luôn đúng" | VO b4 | FACT | S6, S1, S2 | verified. SQL thực tế `... AND password = '' OR '1'='1'`; vế `'1'='1'` luôn đúng nên cả điều kiện đúng. Đơn giản hoá chấp nhận được, không thành sai (xem ghi chú 1) | minor | Tuỳ chọn thêm 3 từ: "…một vế OR luôn đúng, nên cả điều kiện đúng." |
| 6 | "Chuỗi mình gõ không còn là dữ liệu: nó bị hiểu thành câu lệnh" | VO b4 | FACT | S1, S2 | verified (S1: "SQL makes no real distinction between the control and data planes"; S2: change the structure of the SQL statement) | — | Giữ |
| 7 | Một dấu nháy `it's` làm câu lệnh lỗi cú pháp | VO b5, screen | FACT | S6 | verified (`OperationalError: near "s": syntax error`, chạy lại khớp) | — | Giữ |
| 8 | "Dữ liệu đang quyết định hình dạng câu lệnh" | VO b5 | FACT | S2 | verified (diễn đạt lại "change the structure of ... SQL statement") | — | Giữ |
| 9 | "Trong Python, cách phòng chính là truy vấn có tham số" | VO b6 | FACT | S2, S4, S5 | verified (S2 "best prevented through the use of parameterized queries"; S4 placeholder; S5 mitigation) | — | Giữ |
| 10 | Dấu hỏi chấm thay chỗ giá trị; tên và mật khẩu truyền riêng ở đối số thứ hai | VO b6, code | FACT | S4 | verified (S4: "providing them as a tuple of values to the second argument of the cursor's execute()"; qmark `?`) | — | Giữ |
| 11 | Chạy lại đúng chuỗi đó → False | VO b7 | FACT | S6 | verified (tham số hoá + `' OR '1'='1` → False) | — | Giữ |
| 12 | "Dấu nháy giờ chỉ là một ký tự trong mật khẩu" | VO b7 | FACT (suy ra) | S6, S2, S3 | verified: suy ra hợp lệ từ params `('alice', "' OR '1'='1")` và kết quả False; S2 nói bind variable báo DB input là data | — | Chấp nhận, không cần đổi |
| 13 | "Cấu trúc câu lệnh được định nghĩa riêng, giá trị được gắn vào sau, nên chỉ được coi là dữ liệu" | VO b7 | FACT | S3, S2 | verified (S3 "define the SQL structure separately from its data values, then bind those values through the database API"; S2 "data and not possibly code") | — | Giữ |
| 14 | "Đừng chỉ dựa vào việc escape ký tự thủ công: theo MITRE, nó có thể giúp nhưng không làm ứng dụng an toàn" | VO b8 | FACT | S5 | verified, khớp gần nguyên văn CWE-89: "Manually escaping characters in input to SQL queries can help, but it will not make your application secure from SQL injection attacks" (CWE 5.0, 2026-10-28). S1 cũng có câu y hệt | — | Giữ |
| 15 | "Tham số hoá là cách phòng chính, nhưng không quyết định quyền truy cập" | VO b8 | FACT | S3, S2 | verified. S3: binding "does not decide whether the caller may access the matching account"; binding chỉ chặn input đổi cú pháp | minor | Câu hơi cộc, dễ tưởng nói về cú pháp. Gợi ý: "Tham số hoá chặn dữ liệu đổi cú pháp, nhưng không quyết định ai được truy cập." |
| 16 | On-screen "Escape thủ công: có thể giúp, chưa đủ" | screen b8 | FACT | S5, S3 | verified (S5: can help but will not make it secure; S3: error-prone, strongly discouraged) | — | Giữ |
| 17 | "Tài liệu Python nói rõ: luôn dùng placeholder thay vì định dạng chuỗi" | VO b9 | FACT | S4 | verified ("Always use placeholders instead of string formatting to bind Python values to SQL statements, to avoid SQL injection attacks") | — | Giữ |
| 18 | "Tóm lại: đừng nối dữ liệu người dùng vào câu SQL" | VO b9 | FACT | S1, S2, S4 | verified (tóm lược, không tuyệt đối hơn nguồn) | — | Giữ |
| 19 | "Theo mình, hãy tập thói quen đó từ truy vấn đầu tiên" | VO + screen b9 | OPINION | — | verified là opinion; có cụm "Theo mình" cả VO lẫn hình (luật 3 đạt) | — | Giữ |
| 20 | Chữ trên hình: "Demo · dữ liệu giả", "SQLite trong bộ nhớ", "Nguồn: MITRE CWE-89", "Nguồn: Python sqlite3 docs" | screen | FACT | S5, S4, S6 | verified (SQLite in-memory đúng demo.py) | — | Giữ |

## Code
- File: `research/code/demo.py`, `output.txt`. Môi trường: Python 3.9.6, SQLite 3.54.0 (`python3 -I`), chạy 2026-11-28.
- Kết quả: chạy lại, output giống hệt `output.txt` (diff rỗng). Đã tự chạy riêng các đoạn chia dòng trên màn hình (f-string, tham số hoá): `' OR '1'='1` → True / False, `it's` → `near "s": syntax error` / False. Khớp lời nói: có.
- Về `' OR '1'='1` trả True: SQL thành `name='alice' AND password='' OR '1'='1'`. AND ưu tiên hơn OR nên là `(name='alice' AND password='') OR '1'='1'`, vế sau luôn đúng, cả điều kiện đúng. Kiểm chứng thêm: với `name='bob'` (không tồn tại) cùng chuỗi vẫn trả hàng của alice, tức điều kiện đúng với mọi dòng, đúng như notes.
- Python docs (S4) bản 3.15; demo chạy 3.9.6. Cú pháp `?` và `execute(sql, tuple)` ổn định, không có khác biệt ảnh hưởng.
- Snippet trên màn hình: tất cả ASCII, dòng dài nhất 27 ký tự (≤ 27), nằm đúng trong notes/demo.py (đã đếm bằng script). Ngoại lệ: dòng lỗi `OperationalError: near "s": syntax error` dài 40 ký tự; script đã ghi chia 2 dòng (`OperationalError:` / `near "s": syntax error`, 17 và 22 ký tự). Dấu ✗/✓ ở nhịp 8 là ký hiệu, không phải code.

## Hook & tiêu đề
- Được nội dung chứng minh: có. "Mật khẩu sai nhưng vẫn đăng nhập được" được demo (b3) chứng minh; "demo trên dữ liệu giả" nói ngay trong câu hook; không số liệu, không vụ việc thật. Tiêu đề "SQL Injection xảy ra như thế nào?" khớp nội dung (b3–b5). Lưu ý nhẹ: "đăng nhập" là hàm đồ chơi trả True, không phải ứng dụng thật; đã được nhãn "demo" bao phủ.

## Bảo mật, PII, ẩn danh
- [x] Không có PII/credentials thật: alice và `s3cret` là dữ liệu giả; không tên công ty/khách hàng.
- [x] Không EXPERIENCE nên không cần ẩn danh.
- [x] Checklist bảo mật: có phần phòng thủ rõ (b6–b9, chiếm hơn nửa thời lượng, ngay sau demo); chỉ SQLite in-memory đồ chơi; không CVE; không phần mềm thật; không UNION/blind/công cụ/payload nhắm mục tiêu; không hướng dẫn từng bước tấn công hệ thật.
- Đánh giá chuỗi sách giáo khoa `' OR '1'='1`: chấp nhận. Đây là ví dụ nhập môn xuất hiện trong chính nguồn (Python docs dùng `' OR TRUE; --`; OWASP), chỉ làm True trên bảng đồ chơi, không cho khả năng khai thác nào ngoài mức giáo dục. Không blocker theo luật 9.
- Lưu ý plaintext: demo lưu mật khẩu thô (chỉ vì đồ chơi). Script đã ghi "mật khẩu giả"; nên đảm bảo hình không hiện bảng với `s3cret` mà không có nhãn "dữ liệu giả" (minor, xem M3).

## Ghi chú đơn giản hoá
1. "Vế OR luôn đúng" bỏ qua thứ tự AND/OR, nhưng câu vẫn đúng (vế OR luôn đúng nên cả biểu thức đúng). Không dẫn đến hiểu sai. Chấp nhận.
2. "Giá trị được gắn vào sau": đúng với giao diện bind của sqlite3 (S3); không khẳng định cơ chế bên trong. Chấp nhận.
3. Các điều notes cấm: VO không nói "escape là đủ", "tham số hoá giải quyết mọi thứ", "cách duy nhất", "nhanh hơn", "sqlite3 chặn nhiều câu lệnh", không số liệu phổ biến, không CVE. Đạt cả 6 mục.

## Pronunciation (`pronunciation.tsv`)
- Mọi thuật ngữ Anh trong VO (SQL, Injection, f-string, users, alice, True, False, OR, it's, Python, MITRE, escape, placeholder, demo) đều có dòng. Số trên hình (`'1'='1`) không đọc trong VO nên không lệch VO/hình. Tất cả còn `ear?`, cần nghe thử.
- M4: "OR → o" dễ nghe thành từ tiếng Việt "o"; cân nhắc "o rờ". "placeholder → plây hôn đơ" mất âm "s", gợi ý "plây sờ hôn đơ". "False → phôn" đã có ghi chú phương án "phôn-xờ".

## Tổng kết
- Blocker: 0 · Major: 0 · Minor: 4
  - M1 (khẳng định 5): tuỳ chọn thêm "nên cả điều kiện đúng".
  - M2 (khẳng định 15): "không quyết định quyền truy cập" quá cộc; gợi ý "Tham số hoá chặn dữ liệu đổi cú pháp, nhưng không quyết định ai được truy cập."
  - M3: bảng/hình không hiện `s3cret` mà thiếu nhãn "dữ liệu giả"; storyboard dùng bản chia dòng ≤ 27 ký tự và chia 2 dòng cho dòng lỗi.
  - M4: pronunciation OR và placeholder, nghe thử (thuộc bước TTS).
- Đã đo lại thời lượng? Chưa; script tự ghi cần đo sau TTS (≈ 71 s ước lượng).

## Theo dõi sau gate (2026-11-28)
Đã áp dụng nguyên văn các đề xuất minor, không thay đổi nội dung nào khác; `status.yaml` không đụng tới. Script lên v1.1, tổng 305 → 313 âm tiết.
- M1 (nhịp 4 VO): thêm ", nên cả điều kiện đúng" sau "phần còn lại thành một vế OR luôn đúng" (+5 âm tiết).
- M2 (nhịp 8 VO): câu cuối thành "Tham số hoá chặn dữ liệu đổi cú pháp, nhưng không quyết định ai được truy cập." (+3 âm tiết). On-screen nhịp 8 không mang khẳng định này nên giữ nguyên.
- M3 (Ghi chú script): ghi rõ frame nào hiện bảng demo có mật khẩu plaintext phải mang nhãn "dữ liệu giả", và dòng lỗi dài chia 2 dòng.
- M4 (`pronunciation.tsv`): OR → "o rờ"; placeholder → "plây sờ hôn đơ"; False → "phôn-xờ"; status vẫn `ear?`.

## Delta chữ trên hình (bản ascii-crt)

Ngày: 2026-11-28. Phạm vi: chữ trên hình của `exports/sec01-sql-injection-xay-ra-the-nao.vi.mp4` so với `storyboard.md` (bảng "Chữ trên màn hình"), script, `research/code/`. Không kiểm lại nguồn.

Phương pháp: chạy lại `python3 -I research/code/demo.py` (output trùng từng dòng với `output.txt`); trích 31 frame (mọi cảnh S1–S10) và đọc glyph; đối chiếu `exports/subtitles_vi.srt` với VO.

| # | Hạng mục | Kết quả | Mức |
|---|---|---|---|
| D1 | Chuỗi/kết quả demo trên hình (`login_vulnerable`/`login_safe`, `-> True/False`, `OperationalError:` + `near "s": syntax error`, `' OR '1'='1`, `it's`) | Khớp output thật | OK |
| D2 | Code f-string và tham số hoá | Khớp "Code trên màn hình" của script; không có lệnh/bảng bịa; chỉ `alice | s3cret` | OK |
| D3 | Nhãn "dữ liệu giả" | Thanh `Demo · dữ liệu giả` có trên mọi frame đã xem, gồm cả frame có bảng/mật khẩu plaintext (S2) | OK |
| D4 | Chuỗi textbook chỉ trên DB đồ chơi | Chỉ hiện cạnh `login_vulnerable`/`login_safe` + nhãn dữ liệu giả + "SQLite trong bộ nhớ"; không UNION/blind/công cụ/tên công ty | OK |
| D5 | Escape không bị trình bày như cách sửa | S8: "Escape thủ công: có thể giúp, chưa đủ", ✗ chỉ escape / ✓ tham số hoá, nguồn MITRE CWE-89 | OK |
| D6 | Chính tả/dấu tiếng Việt trên hình | Không thấy lỗi (Mật khẩu, tham số hoá, cấu trúc, giá trị, Giọng đọc tạo bằng TTS (AI)...). Còn `# SAI: noi chuoi`, `# DUNG: tham so hoa` không dấu: đúng nguyên văn script (comment code) | OK |
| D7 | `subtitles_vi.srt` so với VO | Đủ 9 nhịp + outro, trùng văn bản VO | OK |
| D8 | Mã hoá glyph ✗ | Trên hình hiện như `×` (dấu nhân), không phải ✗; ✓ hiện đúng. Ý nghĩa không đổi, vẫn phân biệt không dựa vào màu | minor |
| D9 | S5: dòng SQL `... AND password = 'it'` / `s'` bị ngắt 2 dòng, con trỏ đảo sáng giữa | Đã khai báo ở storyboard (chia dòng); output thật là một dòng `'it's'`. Có thể gây tưởng chuỗi là `'it'` + `s'`, nhưng chính là điểm minh hoạ dấu nháy đóng sớm | minor |
| D10 | S7 chớp mắt: hạt chữ bay hiện `alic` / `' OR '1'='` cụt | Hiệu ứng chuyển động đã khai báo; trạng thái cuối là `alice` / `' OR '1'='1` | minor |
| D11 | Chữ ngoài bảng | Chỉ thẻ `LOG >`, dấu `$`, `>` (đã khai báo). Phụ đề IN HOA, nên `TRUE/FALSE` ở dải LOG | OK |

Không có blocker/major. An ninh/PII/ẩn danh: không có PII, tên công ty, CVE, credential thật; `s3cret` là mật khẩu giả có nhãn. Mức giáo dục & phòng thủ giữ nguyên.

Đề xuất (không bắt buộc): D8 dùng đúng glyph `✗` hoặc `x` nếu font có; D9 giữ nguyên hoặc thêm chú thích nhỏ không cần thiết.

**Verdict delta: PASSED** (chỉ minor). `status.yaml: gates.fact_check` giữ `passed`.
