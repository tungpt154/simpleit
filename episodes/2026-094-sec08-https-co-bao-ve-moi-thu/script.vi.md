# Script (vi) — HTTPS có bảo vệ mọi thứ?

- **ID:** 2026-094-sec08-https-co-bao-ve-moi-thu
- **Phiên bản:** v1.1 (sửa theo fact-check v1: 1 major, 5 minor; chờ delta-check FACT-CHECK GATE)
- **Số từ (VO):** 238 từ viết (8 nhịp: 29 + 29 + 25 + 34 + 27 + 31 + 27 + 36; chưa tính outro cố định) → **Ước lượng:** ≈ 78–86 s VO (có "HTTPS/HTTP/TLS/RFC 9846/XSS" đọc theo chữ cái và số) + ≈ 3 s outro. Mục tiêu VO ≤ 82 s. **Phải đo lại bằng TTS** (`scripts/tts/render.py --voice "Hải Đăng" --outro --verify 3`). Cụm cắt ưu tiên nếu vượt: xem cuối file.
- **Ý chính:** HTTPS (HTTP trên TLS) bảo vệ đường truyền, không sửa lỗi ứng dụng và không tự cho biết trang web đáng tin.
- **Style Lemo:** đề xuất `blueprint` theo brief (quyết sau script; phải khác các tập đã dùng trong chuỗi).
- **Chọn từ:** ưu tiên từ tiếng Việt (máy chủ, trình duyệt, chứng chỉ, tên miền, ổ khoá) để giảm thuật ngữ Anh cần phát âm; giữ chữ Latin cho HTTPS, HTTP, TLS, HTML, RFC, XSS, Let's Encrypt.

## Changelog
- **v1.1** (sửa theo fact-check v1):
  - M1: dòng code nhịp 7 `<p>Hello &lt;b&gt;hi&lt;/b&gt;</p>` (34 ký tự) đổi thành `# &lt;b&gt;hi&lt;/b&gt;` (23 ký tự); thêm mọi dòng code/chữ-code nhịp 1, 3, 5, 7 vào `LINES` trong `onscreen_sec08.py`, assert khớp `output.txt`; sửa câu "Mọi dòng ≤ 27 ký tự" cho đúng (max thực tế 24).
  - m1: nhịp 3 "bị báo lỗi" → "thường bị báo lỗi chứng chỉ" (VO + hình).
  - m2: chọn phương án đơn giản hơn: rút hình nhịp 6 còn 2 lỗi (XSS, thiếu kiểm quyền) khớp VO; bỏ SQL injection, CSRF khỏi hình. Giữ nhãn "Suy ra từ định nghĩa + demo".
  - m3: nhịp 7 VO "in ra thân trang HTML" và hình `html.escape(payload)` kèm "trong thân trang HTML".
  - m4: nhịp 8 hình ghi "Nguồn: RFC 9110 §4.2.2; Let's Encrypt (DV)"; giữ hedge "tự", không thêm "mọi chứng chỉ".
  - m5: tên biến trên hình khớp `demo.py` (`tls`, `peer`, `payload`); dòng `commonName: localhost` ghi "rút gọn"; gán khối code vào nhịp cụ thể (bảng + mục Code).
  - Không thêm khẳng định mới. Không cắt cụm nào (VO tăng 3 từ do m3 nhịp 7 và m1 nhịp 3).

## Phương án hook
1. "Kết nối này được bảo vệ bằng TLS. Vậy mà ứng dụng vẫn in nguyên đoạn HTML người dùng gửi lên. Ví dụ minh hoạ, chạy trên máy mình." (hình: từ frame đầu thấy trọn khung "TLSv1.2 · kết nối OK" và response `<p>Hello <b>hi</b></p>` chưa escape; nội dung chứng minh bằng demo [S18] + định nghĩa "secured" [S3])
2. "Có ổ khoá nghĩa là trang web an toàn? Không. Ổ khoá chỉ nói về đường truyền." (ngắn, nhưng chưa có ví dụ cụ thể trong 3 s; chứng minh bằng [S3, S10] và không mô tả UI trình duyệt; dễ nghe như tuyên bố tuyệt đối nếu thiếu hedge)
3. "HTTPS bảo vệ được gì, và không bảo vệ được gì?" (câu hỏi chung, chậm vào ví dụ)

**Chọn:** #1 — có ví dụ cụ thể (response chưa escape qua TLS) ngay 0–3 s, mọi vế được demo chạy thật [S18] và định nghĩa [S3] chứng minh; ghi rõ "ví dụ minh hoạ", không số liệu, không vụ việc, không tên công ty.

## Kịch bản

| # | Thời điểm | VO (lời đọc) | On-screen (chữ/code) | Visual gợi ý | Nhãn |
|---|---|---|---|---|---|
| 1 | 0–9s | Kết nối này được bảo vệ bằng TLS. Vậy mà ứng dụng vẫn in nguyên đoạn HTML người dùng gửi lên. Ví dụ minh hoạ, chạy trên máy mình. | "TLSv1.2 · kết nối OK" · `<p>Hello <b>hi</b></p>` · "Ví dụ minh hoạ · máy local · Python 3" · khối code A: `tls.version()` / `# 'TLSv1.2'` | Từ frame đầu thấy trọn thẻ kết nối (ổ khoá vẽ đơn giản, không mô phỏng UI trình duyệt cụ thể) và thẻ response, cả hai mép, đối xứng quanh x=540. Khối code A nằm dưới thẻ kết nối. Không chip mã tập. | FACT [S18, S3] |
| 2 | 9–19s | HTTPS là HTTP gửi qua kết nối được TLS bảo vệ. Theo RFC 9846, TLS được thiết kế để ngăn nghe lén, sửa đổi và giả mạo thông điệp. | "HTTPS = HTTP + TLS" · "Chống nghe lén · sửa đổi · giả mạo" · "Nguồn: RFC 9112 §9.7; RFC 9846 (thay RFC 8446)" · "thiết kế để ngăn, không phải đảm bảo tuyệt đối" | Sơ đồ ngang: HTTP bọc trong khung TLS giữa hai đầu. Ba nhãn bằng chữ (không dựa vào màu). | FACT [S5, S1, S3] |
| 3 | 19–27s | Trên web, máy chủ chứng minh danh tính bằng chứng chỉ mà trình duyệt tin. Sai tên miền thì thường bị báo lỗi chứng chỉ. | `Hostname mismatch,` / `certificate is not valid` / `for 'example.invalid'.` · "Sai tên miền thì thường bị báo lỗi chứng chỉ" · "chứng chỉ ràng buộc khoá công khai với tên" · khối code B (rút gọn): `peer = tls.getpeercert()` / `peer["subject"]` / `# commonName: localhost` · "Nguồn: RFC 9110 §4.3.3–4.3.4; RFC 5280" | Khung lỗi thật từ `output.txt` bước 2 (chỉ `example.invalid`, không host thật). Khối code B hiện sau khung lỗi, ghi "rút gọn". Không hiện `CERT_NONE`/`verify=False`. | FACT [S4, S11, S18] |
| 4 | 27–39s | Nhưng chứng chỉ xác thực tên miền chỉ xác nhận khoá công khai thuộc về một tên miền. Let's Encrypt viết rằng nó không nói gì về nội dung trang hay người điều hành. | "Chứng chỉ xác thực tên miền (DV)" · "khoá công khai ↔ tên miền" · "Không nói về: nội dung · người điều hành" · "Nguồn: Let's Encrypt (2015)" | Thẻ chứng chỉ: một dòng "tên miền ✓", các dòng "nội dung ?", "người điều hành ?" mờ, nhãn chữ. Không nói loại chứng chỉ khác (OV/EV). | FACT [S10, S11] |
| 5 | 39–49s | Dữ liệu chỉ được bảo vệ trên đường đi. Tới hai đầu của kết nối, nó ở dạng rõ: máy chủ nhận đúng chuỗi người dùng gửi. | `# server nhận được:` / `# GET /?name=<b>hi</b>` / `# (đã giải mã, dạng rõ)` · "Nguồn: RFC 9846 §1; OWASP" | Mũi tên: trình duyệt → [đường truyền: được bảo vệ] → máy chủ; ở hai đầu hiện chuỗi dạng rõ. Không vẽ CDN/proxy. | FACT [S1, S8, S18] |
| 6 | 49–60s | Vì thế lỗi nằm ở ứng dụng vẫn còn. Từ định nghĩa và ví dụ vừa chạy, có thể suy ra: XSS, thiếu kiểm quyền nằm ngoài phạm vi HTTPS. | "Lỗi ứng dụng: XSS · thiếu kiểm quyền" · "Suy ra từ định nghĩa + demo, không phải câu trong RFC" · "Demo: chỉ ứng dụng toy" | Hai thẻ nhỏ (XSS, thiếu kiểm quyền) nằm ngoài khung TLS (✗ "không thuộc phạm vi bảo vệ của HTTPS", nhãn chữ), đối xứng quanh x=540. Nhãn "Suy ra" hiển thị rõ, cùng khung với cả hai thẻ. | FACT [S3, S13, S16, S18] · ASSUMPTION (suy luận) |
| 7 | 60–69s | Cách sửa nằm trong ứng dụng: chuyển ký tự đặc biệt thành văn bản thường trước khi in ra thân trang HTML, như trong tập về XSS. | `html.escape(payload)` · `# &lt;b&gt;hi&lt;/b&gt;` · "đúng ngữ cảnh: trong thân trang HTML" · "sửa ở ứng dụng, không phải ở TLS" | Trước/sau: response chưa escape → đã escape (từ `output.txt` dòng "fixed"). Chỉ hiện phần `&lt;b&gt;hi&lt;/b&gt;` (≤ 27 ký tự/dòng), không hiện cả thẻ `<p>`. | FACT [S18] |
| 8 | 69–81s | Tóm lại, HTTPS bảo vệ đường truyền. Nó không sửa lỗi ứng dụng và không tự cho biết trang web đáng tin. Theo mình, thấy ổ khoá thì chỉ nên hiểu là kết nối được bảo vệ. | "HTTPS = bảo vệ đường truyền" · "Không sửa lỗi ứng dụng" · "Không tự cho biết trang đáng tin" · "Nguồn: RFC 9110 §4.2.2; Let's Encrypt (DV)" · "Theo mình: ổ khoá = kết nối được bảo vệ" | Ba dòng đối xứng quanh x=540; dòng nguồn nhỏ bên dưới; dòng "Theo mình" tách riêng. Sau đó outro cố định tự nối (không viết). | FACT [S3, S10] · OPINION |

Nhãn: `FACT [S#]` · `OPINION` · `EXPERIENCE` · `ASSUMPTION` · `[UNVERIFIED]` (phải xử lý trước fact-check)

Không có `[UNVERIFIED]` trong script. Đếm từ (VO) theo nhịp: 29 + 29 + 25 + 34 + 27 + 31 + 27 + 36 = **238** (đếm tay; "RFC", "9846", "HTML" tính 1 từ mỗi chữ).

## Code trên màn hình
Mọi dòng ≤ 27 ký tự (thực tế dài nhất 24; đã đo và assert trong `research/code/onscreen_sec08.py`, phủ nhịp 1, 3, 5, 7). Kết quả thật: `research/code/output.txt` (Python 3.9.6, LibreSSL 2.8.3, chạy 2026-12-07). Tên biến trên hình khớp `demo.py` (`tls`, `peer`, `payload`). Gán nhịp: khối A → nhịp 1; khối B → nhịp 3; khối C → nhịp 5; khối D → nhịp 7.

Khối A (nhịp 1):
```text
tls.version()
# 'TLSv1.2'
```
Khối B (nhịp 3, rút gọn):
```text
peer = tls.getpeercert()
peer["subject"]
# commonName: localhost
```
(dòng cuối là rút gọn của `{'commonName': 'localhost'}`; ghi "rút gọn" trên hình)

Khối C (nhịp 5):
```text
# server nhận được:
# GET /?name=<b>hi</b>
# (đã giải mã, dạng rõ)
```
Khối D (nhịp 7):
```text
html.escape(payload)
# &lt;b&gt;hi&lt;/b&gt;
```
Ghi chú: output là `TLSv1.2` vì máy chạy LibreSSL 2.8.3 không có TLS 1.3 [S9]; hình/VO không nói "TLS 1.3" như kết quả demo. VO nhịp 2 nói "TLS", không nêu số phiên bản.

## Takeaway (1 câu)
HTTPS bảo vệ đường truyền; nó không sửa lỗi ứng dụng và không tự cho biết trang web đáng tin.

## Phát âm tiếng Anh
Cột VO giữ chữ Latin, không phiên âm Việt. Mỗi từ cần dòng trong `pronunciation.tsv` và kiểm ASR `language="en"`; từ FAIL thì thử biến thể (cột cuối). Số "9846" đọc từng chữ số hoặc đọc số theo tiếng Việt (chọn khi làm `pronunciation.tsv`).

| Thuật ngữ trong VO | Nhịp | Đọc chuẩn | Biến thể thử nếu FAIL |
|---|---|---|---|
| TLS | 1, 2 (×2) | "tee ell ess" | `T L S` |
| HTML | 1, 7 | "aitch tee em ell" | `H T M L` |
| HTTPS | 2, 6, 8 | "aitch tee tee pee ess" | `H T T P S` |
| HTTP | 2 | "aitch tee tee pee" | `H T T P` (viết liền không ổn định) |
| RFC | 2 | "ar eff see" | `R F C` |
| Let's Encrypt | 4 | "lets en-KRIPT" | `Lets Encrypt`; nếu vẫn FAIL → đổi VO thành "nhà cấp chứng chỉ Let's Encrypt" hoặc bỏ tên (ghi `fact-check.md`) |
| XSS | 6, 7 | "ex ess ess" (để nguyên đạt) | `X S S` |
| web | 3, 8 | "web" (từ quen thuộc; kiểm ASR) | — |

Thuật ngữ Anh chỉ xuất hiện trên hình, không trong VO: DV, Hostname mismatch, getpeercert, localhost, commonName, Python (không cần dòng TTS, nhưng nếu VO sau này đọc thì thêm). SQL injection, CSRF đã bỏ khỏi hình ở v1.1.

## Ghi chú cho fact-checker
- **Nhắc: S6, S7, S14, S15 đọc qua fetch tóm tắt, cần MỞ LẠI và so từng chữ** (S1–S5, S8–S13, S16–S18 đã trích nguyên văn; fact-check v1 đã mở lại S6, S7, S14, S15). VO không dùng S6/S7 trực tiếp.
- **Delta v1 → v1.1 cần kiểm:** (a) nhịp 3 "thường bị báo lỗi" (hedge, khớp S4 §4.3.4); (b) nhịp 6 hình còn 2 thẻ, bỏ SQLi/CSRF (nhãn nguồn rút còn S3, S13, S16, S18); (c) nhịp 7 "thân trang HTML", "đúng ngữ cảnh" và dòng `# &lt;b&gt;hi&lt;/b&gt;`; (d) nhịp 8 dòng nguồn "RFC 9110 §4.2.2; Let's Encrypt (DV)"; (e) tên biến `peer`, `payload` và gán khối code vào nhịp; (f) chạy lại `onscreen_sec08.py` (tác giả sửa không chạy được lệnh trong môi trường này, đã tự kiểm tay: dòng dài nhất 24; mọi chuỗi assert có trong `output.txt`).
- Chỗ đã đơn giản hoá:
  - Nhịp 2: "HTTPS là HTTP gửi qua kết nối được TLS bảo vệ" theo S5 §9.7 ("simply sending HTTP messages over a connection secured via TLS"); S3 định nghĩa "secured". VO không nói "HTTPS là HTTP được mã hoá" (cách nói giản lược của S7). "được thiết kế để ngăn nghe lén, sửa đổi và giả mạo thông điệp" dịch S1 Abstract ("designed to prevent eavesdropping, tampering, and message forgery"). Số RFC là 9846 (thay 8446); không đảm bảo tuyệt đối. VO không nói "luôn dùng chứng chỉ".
  - Nhịp 3: "Trên web, máy chủ chứng minh danh tính bằng chứng chỉ mà trình duyệt tin" theo S4 §4.3.3; "sai tên miền thì thường bị báo lỗi chứng chỉ" theo S4 §4.3.4 ("bad certificate error" hoặc xin xác nhận người dùng) và demo bước 2 [S18]; "thường" vì S4 cho phép hỏi người dùng. Chứng chỉ chỉ trong ngữ cảnh web, không nói TLS luôn dùng chứng chỉ.
  - Nhịp 4: **chỉ nói về "chứng chỉ xác thực tên miền" (DV)** theo S10 ("a DV certificate asserts that a public key belongs to a domain – it says nothing else about a site's content or who runs it"). VO không nói "mọi chứng chỉ chỉ chứng minh domain" (OV/EV chưa có nguồn). Bài S10 năm 2015, chỉ dùng cho định nghĩa DV.
  - Nhịp 5: "Dữ liệu chỉ được bảo vệ trên đường đi" theo S8; "hai đầu của kết nối… dạng rõ" theo S1 §1 ("only visible to the endpoints"). Không nói CDN/proxy. "Máy chủ nhận đúng chuỗi" từ `output.txt` [S18]. Không nói TLS giấu mọi thứ.
  - Nhịp 6: **Đây là suy luận, không phải trích RFC.** VO ghi "Từ định nghĩa và ví dụ vừa chạy, có thể suy ra". Căn cứ: S3 ("secured" chỉ gồm xác thực server + bảo mật + toàn vẹn), S13, S16, S8, S12, demo S18. Hình khớp VO: chỉ XSS và thiếu kiểm quyền. Demo chỉ chứng minh trên ứng dụng toy, VO không nói "mọi website".
  - Nhịp 7: "chuyển ký tự đặc biệt thành văn bản thường" = `html.escape` trong demo [S18], đúng cho ngữ cảnh thân HTML (hình và VO đã nêu); "như trong tập về XSS" nhắc SEC-02 (giữ thứ tự phát hành 088 trước 094).
  - Nhịp 8: "không tự cho biết trang web đáng tin" hỗ trợ bởi S10 (DV không chứa thông tin về danh tiếng/an toàn) + S3 (định nghĩa "secured", RFC 9110 §4.2.2); không nói "chứng chỉ nào cũng vậy". "Theo mình…" là **OPINION**, hình có "Theo mình". Không mô tả UI/phiên bản trình duyệt.
  - Cả video không nói: thống kê phishing/HTTPS, lịch sử ổ khoá, SSL/SNI/DNS metadata/HSTS, DigiNotar, "an toàn 100%", "HTTPS vô ích", "TLS 1.3" như kết quả demo.
- Chỗ chưa chắc / ngoài nguồn:
  - Phát âm: xem mục "Phát âm tiếng Anh". Số "9846" cần kiểm ASR.
  - Chữ mới trên hình do storyboard thêm (nhãn "Suy ra từ định nghĩa + demo", "Demo: chỉ ứng dụng toy", "Chứng chỉ xác thực tên miền (DV)") phải qua delta fact-check.
  - Cụm cắt ưu tiên nếu TTS vượt 82 s (chỉ xoá/rút, không thêm khẳng định; ghi vào `fact-check.md`): (1) nhịp 7 "như trong tập về XSS"; (2) nhịp 6 "thiếu kiểm quyền" (nếu cắt, bỏ luôn thẻ trên hình); (3) nhịp 3 "Trên web,". Không cắt các hedge: "được thiết kế để ngăn", "Từ định nghĩa và ví dụ vừa chạy, có thể suy ra", "chứng chỉ xác thực tên miền", "ví dụ minh hoạ", "thường", "Theo mình", "không tự cho biết". Hiện **chưa cắt cụm nào** ở v1.1.
  - Nội dung bảo mật: chỉ phòng thủ, demo local 127.0.0.1, payload vô hại `<b>hi</b>`, không MITM, không bypass kiểm chứng; không PII, không tên công ty (trừ nguồn trích Let's Encrypt), không CVE.
