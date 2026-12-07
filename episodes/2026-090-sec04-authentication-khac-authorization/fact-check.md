# Fact-check — 2026-090-sec04-authentication-khac-authorization

- **Script đã kiểm:** script.vi.md (v1, 2026-12-07); hiện tại v1.1 (xem mục "Đã áp dụng")
- **Người/agent kiểm:** fact-checker (độc lập)
- **Ngày:** 2026-12-07
- **Kết quả:** passed (0 blocker, 0 major, 4 minor)

Nguồn đã mở lại trực tiếp hôm nay: RFC 9110 (rfc-editor.org .txt, §15.5.2, §15.5.4, §15.5.5), OWASP Top 10:2025 A01, OWASP Authorization Cheat Sheet. Các nguồn còn lại (S2–S4, S6–S8) đối chiếu theo trích dẫn trong sources.md, các khẳng định trong script chỉ cần ở mức định nghĩa nên không phát sinh nghi vấn.

## Khẳng định

| # | Khẳng định (nguyên văn) | Vị trí | Loại | Nguồn | Verdict | Mức độ | Đề xuất |
|---|---|---|---|---|---|---|---|
| 1 | "An đăng nhập đúng password, rồi vẫn đọc được ghi chú của Bình… demo dữ liệu giả" | N1 VO | ASSUMPTION (toy) | snippet.py | verified (output thật: `get_doc_sai(an,2) -> ghi chu Binh`) | — | Giữ nhãn "Demo · dữ liệu giả" |
| 2 | "…cho thấy authentication khác authorization" | N1 VO | FACT | S5, S7, S8 | verified (S5: "distinct from authentication") | — | — |
| 3 | "Authentication trả lời: bạn là ai… password đúng giúp xác minh danh tính" | N2 VO | FACT | S6, S7 | verified | — | — |
| 4 | "Authorization: bạn được phép làm gì" | N2/N9 | FACT | S8, S5 | verified | — | — |
| 5 | "Thông thường, authentication đến trước, rồi mới tới authorization" | N2 VO | FACT | S7 ("often as a prerequisite") | verified (có hedge) | — | Giữ "thông thường", không đổi thành "luôn" |
| 6 | "Hàm login… đúng trả về user, sai trả None" | N3 VO + code | FACT/code | snippet.py | verified (assert pass) | — | — |
| 7 | "Bản đầu chỉ cần có user là trả về tài liệu bất kỳ" | N4 VO + code | ASSUMPTION (toy) | snippet.py | verified | — | — |
| 8 | "Bản sửa… chỉ owner hoặc admin… Đó là deny by default" | N5 VO | FACT + ASSUMPTION | S5, S9 | verified: S5 "configured to deny access by default"; S9 "deny by default" | — | Giữ chữ "quy tắc của demo" trên hình |
| 9 | "401 nghĩa là thiếu hoặc sai thông tin xác thực" | N6 VO | FACT | S1 §15.5.2 | verified. RFC: "lacks valid authentication credentials"; nếu có gửi credentials thì 401 = bị từ chối. "Thiếu hoặc sai" khớp cả hai trường hợp | — | — |
| 10 | "403 nghĩa là server hiểu request nhưng từ chối" | N6 VO | FACT | S1 §15.5.4 | verified (nguyên văn RFC) | — | — |
| 11 | "thường gặp khi đã đăng nhập mà không đủ quyền" | N6 VO | FACT | S1, S3, S4 | verified (hedge "thường gặp"; RFC nói thêm 403 có thể vì lý do không liên quan credentials, VO không khẳng định độc quyền) | — | — |
| 12 | "Một số hệ thống trả 404 để giấu sự tồn tại của tài liệu" | N6 VO | FACT | S1 §15.5.4 ("MAY instead respond with 404"), S3, S4 | verified, có nguồn A | — | — |
| 13 | "Kiểm quyền phải làm ở server, trên mỗi request" | N7 VO | FACT | S5 | verified (S5: "must be performed server-side"; "validated correctly on every request") | — | — |
| 14 | "Ẩn nút trên giao diện chỉ giúp trải nghiệm tốt hơn, không phải kiểm soát truy cập" | N7 VO | FACT (suy ra) | S5 | partially. S5: "may be permissible for improving the user experience… should never be the decisive factor… easy to bypass". Ý đúng và sát; nhưng S5 nói "client-side access control checks" chung, không nhắc "ẩn nút", và "không phải kiểm soát truy cập" là cách nói gọn của "không được là yếu tố quyết định" | minor | Nên nói sát nguồn hơn: "Ẩn nút trên giao diện chỉ giúp trải nghiệm tốt hơn. Nó không được là thứ quyết định ai được truy cập, vì phía client dễ bị vượt qua." Nếu giữ câu gốc thì chấp nhận được |
| 15 | "Broken Access Control xếp số 1 trong OWASP Top 10 bản 2025" | N8 VO + on-screen | FACT | S9 | verified (trang A01:2025: "Maintaining its position at #1"; URL 2025) | — | — |
| 16 | "OWASP Top 10:2025 · A01 · hạng 1"; không hiện 100% | N8 on-screen | FACT | S9 | verified | — | Giữ không hiện 100% |
| 17 | "Theo mình, mỗi lần đọc dữ liệu, hãy tự hỏi… có quyền với tài liệu này không?" | N9 | OPINION | — | đã đánh dấu OPINION và "Theo mình" trên hình | — | — |

## Code
- File: `research/code/snippet.py`; output lưu tại `research/code/snippet-output.txt`. Môi trường: Python 3.9.6, macOS. Lệnh `python3 research/code/snippet.py`, exit 0, mọi assert pass, dòng cuối `ALL ASSERTS PASSED`. Code là thư viện chuẩn, không mạng.
- Output thật (6 dòng, dòng cuối ALL ASSERTS PASSED):
  - `login an        -> ('an', 'user')`
  - `get_doc_sai(an,2) -> ghi chu Binh`
  - `get_doc(an,2)   -> PermissionError`
  - `handle sai pw   -> 401`
  - `handle an, doc 2-> 403`
- Khớp lời nói: có. Nhịp 1 (`login an -> ('an', 'user')`, `get_doc_sai(an,2) -> ghi chu Binh`), nhịp 3 (`('an','user')` và `None`: None được chứng minh bằng assert `login("an","sai") is None`, nhưng KHÔNG được in ra trong output), nhịp 4 (`ghi chu Binh`), nhịp 5 (`PermissionError`), nhịp 6 (401, 403) đều khớp.
- Code trên hình: 3 khối (login 5 dòng, get_doc_sai 2 dòng, get_doc 7 dòng) trùng nguyên văn snippet.py; mọi dòng ≤ 27 ký tự (đã kiểm bằng awk, các dòng dài hơn chỉ nằm trong khối test/print, không lên hình).
- Lỗi code: không có. Hai điểm lưu ý (minor, xem dưới): (a) kịch bản N3 ghi "kết quả `None` lấy từ output chạy thật" nhưng output không in `None`; (b) khoảng trắng và độ dài dòng output.

## Hook & tiêu đề
- Được nội dung chứng minh: có. Hook #1 là ví dụ giả được `get_doc_sai` chứng minh, nói rõ là dữ liệu giả, không giả làm sự cố thật. Tiêu đề "Authentication ≠ Authorization" đúng.

## Bảo mật, PII, ẩn danh
- [x] Không có PII/credentials thật. Tên An/Bình/Chi và password `pw-an` là dữ liệu giả, có nhãn "password plain text chỉ vì là đồ chơi".
- [x] Không có EXPERIENCE, không cần checklist ẩn danh.
- [x] Checklist bảo mật: có phần phòng thủ (deny by default, kiểm ở server, từng request); không exploit/payload; không CVE; demo toy lab. Không nhắc IDOR chi tiết.

## Lỗi minor
1. (N7) Câu "ẩn nút… không phải kiểm soát truy cập" là suy ra từ S5; đề xuất diễn đạt sát hơn như dòng 14 ở bảng.
2. (N3) Kịch bản nói `None` lấy từ output thật, nhưng `snippet.py` không print `None`. Đề xuất: hoặc thêm một dòng print `login("an","sai") -> None` vào snippet và chạy lại, hoặc ghi trên hình là kết quả khẳng định bằng assert, không phải output in ra. Không được gõ tay như thể là output.
3. (N1, N6) Output thật có khoảng trắng canh lề (`login an        ->`, `handle an, doc 2-> 403`) và dòng `get_doc_sai(an,2) -> ghi chu Binh` dài 33 ký tự (> 27). Chữ trên hình trong script đã chuẩn hoá khoảng trắng (`handle an, doc 2 -> 403`). Chấp nhận được nếu storyboard ghi rõ là chuẩn hoá khoảng trắng, nội dung không đổi; dòng 33 ký tự cần kiểm vừa khung ở storyboard (script đã yêu cầu thấy trọn hai mép).
4. (Thời lượng) Header ghi "tổng cả outro ≤ 88 s" nhưng bảng thời điểm đã kết thúc ở 88s trước outro. Không phải sai sự thật nhưng mâu thuẫn nội bộ; cần đo bằng TTS và cắt nhịp 8 nếu vượt (đã có kế hoạch).

## Tổng kết
- Blocker: 0 · Major: 0 · Minor: 4
- Cắt nhịp 8 nếu cần (xoá nguyên nhịp) không làm sai khẳng định khác; được chấp nhận.

## Đã áp dụng (script v1.1, 2026-12-07)
1. (N7) Áp dụng nguyên văn đề xuất: VO "Ẩn nút trên giao diện chỉ giúp trải nghiệm tốt hơn. Nó không được là thứ quyết định ai được truy cập, vì phía client dễ bị vượt qua."; chữ trên hình đồng bộ ("Ẩn nút = chỉ cải thiện UX · không được là thứ quyết định · client dễ bị vượt qua").
2. (N3) `research/code/snippet.py` thêm `print("login an, sai pw ->", login("an", "sai"))`; chạy lại `python3 snippet.py`, mọi assert pass, `snippet-output.txt` mới có dòng `login an, sai pw -> None` (7 dòng, dòng cuối ALL ASSERTS PASSED). Script nhịp 3 đồng bộ.
3. (N1, N6) Ghi lưu ý cho storyboard vào script (chuẩn hoá khoảng trắng; dòng 33 ký tự phải kiểm vừa khung).
4. (Thời lượng) Đo bằng TTS thật, kết quả ghi bên dưới.

### Thời lượng (đo TTS thật, Hải Đăng, `--verify 3`, 2026-12-07)
- Lời đọc nhịp 1–9 kết thúc ≈ 73.5 s (outro bắt đầu 73.54 s, dài 2.8 s); tổng 76.3 s. Đạt mục tiêu (≤ 82 s / ≤ 88 s). Không cắt nhịp 8; không cụm nào bị xoá.
- Mốc thời điểm trong bảng script (0–88s) là kế hoạch, lệch so với thực đo (nhịp 1 7.4 s, nhịp 2 12.3 s, nhịp 3 4.1 s, nhịp 4 5.2 s, nhịp 5 6.2 s, nhịp 6 13.2 s, nhịp 7 8.5 s, nhịp 8 5.0 s, nhịp 9 8.8 s); storyboard dùng `vo.json`.
- Số đã chuyển thành chữ qua `pronunciation.tsv`; `tts_text` không còn chữ số/ký hiệu lạ.

## Delta chữ trên hình (storyboard.md, bảng "Chữ trên màn hình", cột Delta; 2026-12-07)

Phạm vi: chữ mới hoặc diễn đạt lại so với script v1.1. Đã chạy lại đối chiếu `research/code/snippet-output.txt` (7 dòng, dòng cuối `ALL ASSERTS PASSED`) và mở lại S5 (OWASP Authorization Cheat Sheet) trong sources.md. Kết quả: 0 blocker, 0 major, 2 minor. Gate giữ `passed`.

| # | Chữ/hình | Cảnh | Đối chiếu | Verdict | Mức độ |
|---|---|---|---|---|---|
| D1 | Hộp `Client (giao diện giả)`, hộp `Server`, nhãn `request` | B7 | S5: "client-side access control checks", "performed server-side", "on every request". Các từ đã có trong VO. "(giao diện giả)" đúng là sơ đồ minh hoạ, không phải hệ thống thật | verified | — |
| D2 | Thẻ nam châm `Xem` bị gỡ ra | B7 | Là nhãn nút trong sơ đồ giả; khớp ý "ẩn nút trên giao diện" và "client dễ bị vượt qua" (S5 "easy to bypass"). Không tạo khẳng định mới | verified | — |
| D3 | Thẻ `dữ liệu giả` ở B4, B5, B6 | B4–B6 | Đúng sự thật: USERS/DOCS trong snippet.py là dữ liệu giả. Chỉ thêm nhãn, không đổi nghĩa | verified | — |
| D4 | Dấu ✓ cạnh dòng `login` | B1 | `login an -> ('an', 'user')` có thật ở output dòng 1, nên "đăng nhập thành công" đúng. Dấu ✓ chỉ gắn vào dòng login (authentication), không phải dòng `get_doc_sai` | verified (có lưu ý, xem M2) | minor |
| D5 | Ảnh thẻ ra vào/thẻ nhân viên cho "bạn là ai" | B2 | NIST/OWASP: authentication = xác minh danh tính [S6, S7]. Thẻ nhân viên có ảnh và tên đúng ý. Thẻ mở cửa (access card) lại hợp với authorization hơn | partially | minor (M1) |
| D6 | Ảnh tủ hồ sơ nhiều ngăn cho "bạn được làm gì" | B2 | NIST/OWASP: authorization = xác minh hành động/dịch vụ được phê duyệt cho một đối tượng cụ thể [S5, S8]. Tủ nhiều ngăn, mỗi ngăn có quyền riêng, khớp ý "kiểm quyền từng tài liệu" | verified | — |
| D7 | `get_doc_sai(an,2)` / `  -> ghi chu Binh` (B1, B4) | B1, B4 | Ghép lại thành `get_doc_sai(an,2) -> ghi chu Binh`, trùng output dòng 3 từng ký tự (đã kiểm bằng `cat -vet`). Ngắt dòng không đổi ký tự. Dòng đầu 17 ký tự, dòng sau 18 ký tự (≤ 27) | verified | — |
| D8 | `get_doc(an,2)` / `  -> PermissionError` (B5) | B5 | Ghép lại khớp output dòng 4 (`get_doc(an,2)   -> PermissionError`, bỏ khoảng trắng canh lề). Dòng đầu 13 ký tự, dòng sau 21 ký tự | verified | — |
| D9 | `login an -> ('an', 'user')`; `login an, sai pw -> None` | B1, B3 | Khớp output dòng 1 và 2. `None` là output in thật (dòng 2), không còn là assert ngầm như lượt trước. Cả hai khớp VO nhịp 3 | verified | — |
| D10 | `handle sai pw -> 401`; `handle an, doc 2 -> 403` | B6 | Khớp output dòng 5 và 6 sau khi chuẩn hoá khoảng trắng. Nhãn `401: chưa xác thực được` và `403: đã hiểu, từ chối` khớp S1 §15.5.2 và §15.5.4. Số 404 không lên hình, đúng | verified | — |
| D11 | Phần còn lại của bảng (tiêu đề, `NIST · OWASP`, `OWASP Top 10:2025 · A01 · hạng 1`, `Theo mình…`, outro, nhãn TTS) | B1–B9 | Không đổi so với script v1.1 và lượt trước đã verified. Không có "100%", tên công ty hay CVE | verified | — |

Chuẩn hoá khoảng trắng (bỏ canh lề trước `->`) và ngắt dòng: chấp nhận được, nội dung ký tự không đổi. Sơ đồ ở B7 không hiện lỗi kỹ thuật nào (không có URL hay hệ thống thật).

### Lỗi minor (không chặn gate)
- **M1 (D5):** "thẻ ra vào" có thể bị đọc là quyền vào cửa, tức authorization, trong khi hình đang đại diện cho authentication. Đề xuất sửa nguyên văn trong storyboard (dòng 10 và dòng 31): "Cần 2 ảnh ẩn dụ: thẻ nhân viên có ảnh và tên, đang được đưa ra để đối chiếu danh tính (cho 'bạn là ai'; không dùng thẻ quẹt mở cửa) và tủ hồ sơ nhiều ngăn (cho 'bạn được làm gì')." Ảnh vẫn không có chữ nên không gây sai nội dung.
- **M2 (D4):** Dấu ✓ ở B1 chỉ có nghĩa "đăng nhập thành công". Đề xuất giữ ✓ sát dòng `login`, không đặt gần dòng `get_doc_sai`. Vòng tròn đỏ quanh `ghi chu Binh` đã tách ý. Ở B7, sơ đồ không được vẽ Server trả dữ liệu hay dấu ✓ cho request đi qua, để khỏi hiểu là "server cho phép".

Kết luận delta: passed. Không blocker/major. `status.yaml: gates.fact_check` giữ `passed`.
