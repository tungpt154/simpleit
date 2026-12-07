# Script (vi) — CSRF: bị lợi dụng khi đang đăng nhập

- **ID:** 2026-089-sec03-csrf-bi-loi-dung-khi-dang-nhap
- **Phiên bản:** v1.1 (áp dụng m1–m3 của fact-check, 2026-12-07)
- **Số từ (VO):** 251 từ viết (8 nhịp; "bank.example" tính 1 từ; chưa tính outro cố định) → **Ước lượng:** nhiều từ Latin/viết tắt (CSRF, XSS, GET, Origin, Referer, SameSite) và 2 số đọc thành chữ nên có thể dài hơn số từ gợi ý; ước ≈ 78–85 s VO. **Phải đo lại bằng TTS** (`scripts/tts/render.py --voice "Hải Đăng" --outro --verify 3`); mục tiêu VO ≤ 82 s, tổng cả outro ≤ 88 s.
- **Ý chính:** Trình duyệt tự gửi cookie kèm request, kể cả khi request do trang khác kích hoạt; server chỉ dựa vào cookie thì không phân biệt được request thật và request giả (CSRF). Phòng chính: CSRF token; Origin/Referer và SameSite là lớp bổ sung.
- **Style Lemo (đề xuất, chốt ở treatment):** `spy-titles` theo brief.

## Phương án hook
1. "Ví dụ giả định: bạn đang đăng nhập bank.example. Mở một trang khác, trình duyệt có thể bị lừa gửi request chuyển tiền tới ngân hàng. Lỗi này tên là CSRF." (tình huống cụ thể ngay 0–3 s; nội dung chứng minh bằng nhịp 2–3: cookie tự gửi + server chỉ tin cookie → nhận request giả; có hedge "nếu server chỉ tin cookie" ở nhịp 2)
2. "Số dư từ 100 còn 40, dù bạn chỉ chuyển 10." (kết quả bất ngờ từ demo S6: 100−10−50; cần ghi rõ dữ liệu giả ngay trên hình, nếu không dễ hiểu nhầm là sự cố thật)
3. "Bạn không bấm gì trên trang ngân hàng, nhưng yêu cầu chuyển tiền vẫn tới server." (gần với hook brief, nhưng "không bấm gì" mạnh hơn nguồn; cần hedge "nếu server chỉ tin cookie" nên kém chặt)

**Chọn:** #1 — lý do: tình huống cụ thể, có nhãn "ví dụ giả định", mọi vế đều có nguồn (S1/S2/S3) hoặc demo (S6); không số liệu hay vụ việc thật; hedge nằm ngay nhịp kế tiếp.

## Kịch bản

| # | Thời điểm | VO (lời đọc) | On-screen (chữ/code) | Visual gợi ý | Nhãn |
|---|---|---|---|---|---|
| 1 | 0–8s | Ví dụ giả định: bạn đang đăng nhập bank.example. Mở một trang khác, trình duyệt có thể bị lừa gửi request chuyển tiền tới ngân hàng. Lỗi này tên là CSRF. | "Ví dụ giả định" · `bank.example` · "CSRF" | Khung đầu thấy trọn hai khối: tab ngân hàng (đã đăng nhập, ghi "bank.example") và một tab/khối "trang khác" với mũi tên đứt nét tới ngân hàng, nhãn "request chuyển tiền". Không hiện form, URL hay mã tấn công. Căn x=540. | ASSUMPTION (ví dụ giả định) · FACT [S2, S3] |
| 2 | 8–18s | Vì sao? Trình duyệt tự gửi cookie của site đích kèm request, kể cả khi request do trang khác kích hoạt. Nếu server chỉ dựa vào cookie, nó không phân biệt được request thật với request giả. | "Trình duyệt tự gửi cookie" · "Server chỉ tin cookie → không phân biệt" | Sơ đồ 3 khối: trình duyệt (có biểu tượng cookie) → server. Hai mũi tên, thật và giả, cùng mang cookie; server hiện dấu "?" . Hedge "nếu" hiện thành chữ trên hình. | FACT [S1, S2, S3] |
| 3 | 18–27s | Mình mô phỏng bằng Python, dữ liệu giả. Server chỉ kiểm cookie sẽ chấp nhận cả request thật lẫn request giả: số dư từ 100 còn 40. | "Mô phỏng · dữ liệu giả" · code cookie-only · `real: 200` `forged: 200` `balance: 100 → 40` | Editor hiện 5 dòng code bản chỉ tin cookie; terminal in kết quả từ `output.txt`. Ghi rõ "mô hình đơn giản: việc trình duyệt tự gửi cookie là giả định, không phải điều code chứng minh". | FACT [S6] · ASSUMPTION (mô hình) |
| 4 | 27–38s | Cách phòng phổ biến nhất là CSRF token: mỗi session một token bí mật, khó đoán. Server so token trong request với token đã lưu. Trang khác không có token, nên request giả bị từ chối, còn request thật vẫn qua. | "CSRF token: mỗi session một token" · code token · `real: 200` `forged: 403` `wrong: 403` | Thêm vào code 4 dòng so token (`compare_digest`). Terminal: thật 200, giả 403, token sai 403. Hai tên chưa viết tắt: "session" hiện kèm chú thích "phiên đăng nhập". | FACT [S1, S3, S6] |
| 5 | 38–48s | Theo OWASP, lớp bổ sung: kiểm Origin, hoặc Referer nếu thiếu Origin. Không khớp site của mình thì từ chối. Không có header nào xác nhận được nguồn thì cũng từ chối, vì thiếu header không chứng minh là cùng origin. | "Lớp bổ sung: kiểm Origin / Referer" · "Không xác nhận được nguồn → từ chối" · `forged: 403` `no hdr: 403` · "Nguồn: OWASP" | Code 2 dòng so Origin; terminal: forged 403, thiếu Origin 403. Nhãn nguồn OWASP nhỏ (không ghi MDN). Hiện chữ "lớp bổ sung" bằng ký hiệu (+) không dựa vào màu. | FACT [S1, S6] |
| 6 | 48–60s | SameSite cũng chỉ là lớp bổ sung, không thay được token. Đừng giả định trình duyệt nào cũng tự bật; hãy đặt SameSite rõ ràng. Đừng dùng GET để đổi trạng thái: Lax vẫn gửi cookie khi điều hướng từ trang khác bằng GET. | "SameSite: lớp bổ sung" · "Đặt SameSite rõ ràng" · "GET không đổi trạng thái" · "Lax vẫn gửi cookie ở GET điều hướng" | Ba thẻ xếp dọc căn x=540: ✓ "Đặt SameSite rõ ràng", ✗ "GET đổi trạng thái", và ghi chú "Lax: GET điều hướng vẫn gửi cookie". Không nêu mặc định, phiên bản hay năm trình duyệt. | FACT [S1, S3, S4] |
| 7 | 60–66s | Nếu app có XSS, các biện pháp chống CSRF có thể bị vượt qua. Đó là lỗi khác. | "Có XSS → biện pháp chống CSRF có thể bị vượt qua" · "XSS ≠ CSRF" | Thẻ cảnh báo ngắn, dấu ⚠ + chữ. Không đi sâu XSS (xem tập SEC-02). | FACT [S1] |
| 8 | 66–72s | Tóm lại: đừng coi cookie là bằng chứng duy nhất. Theo mình, request nào đổi trạng thái cũng nên có CSRF token. | "Đừng coi cookie là bằng chứng duy nhất" · "Theo mình: request đổi trạng thái → CSRF token" | Thẻ chốt đóng khung; dòng "Theo mình" tách riêng bên dưới. Sau đó outro cố định tự nối (không viết). | FACT [S1, S3] · OPINION |

Nhãn: `FACT [S#]` · `OPINION` · `EXPERIENCE` · `ASSUMPTION` · `[UNVERIFIED]` (không còn mục nào ở v1)

Đếm từ viết theo nhịp (VO): 31 + 37 + 26 + 39 + 34 + 44 + 18 + 22 = **251**.

## Code trên màn hình
Rút gọn từ `research/code/demo.py` (Python 3.9.6, ASCII, mỗi dòng ≤ 27 ký tự); bản chạy được và output: `research/code/demo.py`, `research/code/output.txt`. Đây là bản rút gọn để vừa khung, KHÔNG phải trích nguyên văn; số liệu trên hình lấy từ `output.txt`.
```text
# SAI: chi tin cookie
s = SESSIONS.get(cookie)
if s is None: return 401
balance -= amount
return 200
```
```text
# DUNG: them CSRF token
if not token or not hmac.compare_digest(
    token, s["csrf"]):
    return 403
```
```text
# Lop bo sung: Origin
if req.get("origin") != OK:
    return 403
```
Output (từ `output.txt`): `cookie_only real: 200`, `cookie_only forged: 200`, `balance 100-10-50 = 40`; `token real: 200`, `token forged: 403`, `token wrong: 403`, `balance 100-10 = 90`; `origin real: 200`, `origin forged: 403`, `origin no hdr: 403`.

## Takeaway (1 câu)
Đừng coi cookie là bằng chứng duy nhất: request đổi trạng thái cần CSRF token, còn Origin/Referer và SameSite chỉ là lớp bổ sung.

## Ghi chú cho fact-checker
- **Chỗ đã đơn giản hoá / diễn đạt lại:**
  - Nhịp 1: "trình duyệt có thể bị lừa gửi request chuyển tiền" là ví dụ giả định (ASSUMPTION), khớp mô tả định nghĩa của S2/S3 nhưng `bank.example` và việc "chuyển tiền" là giả định; hedge "nếu server chỉ dựa vào cookie" nằm ở nhịp 2. Kiểm xem hook có cần hedge ngay trong nhịp 1 không.
  - Nhịp 2: "không phân biệt được request thật với request giả" diễn đạt lại S1 ("cannot distinguish between legitimate authorized requests and forged authenticated requests"); "trình duyệt tự gửi cookie của site đích ... kể cả khi do trang khác kích hoạt" theo S2/S3.
  - Nhịp 3: demo là mô hình (S6); việc trình duyệt tự gửi cookie là giả định lấy từ S2/S3, không do code chứng minh. Hình có nhãn "mô phỏng, dữ liệu giả".
  - Nhịp 4: "Cách phòng chính" = S3 xếp token là biện pháp chính thứ nhất, S1 "one of the most popular and recommended" (không nói "duy nhất"/"tuyệt đối"). "bí mật, khó đoán, mỗi session" theo S1 (unique per session, secret, unpredictable). "Trang khác không có token" theo S1.
  - Nhịp 5: Origin/Referer chỉ gán cho OWASP Cheat Sheet [S1], KHÔNG gán MDN. VO nói "Theo OWASP" và "lớp bổ sung". Lưu ý mâu thuẫn S2 (liệt kê "referrer validation" ở nhóm không hiệu quả) vs S1 — script chọn S1 và gọi là lớp bổ sung, không phải phòng chính. "Thiếu header cũng phải từ chối" theo S1 (không có nguồn tin cậy thì reject; thiếu header/`Origin: null` không phải bằng chứng cùng origin) và demo S6 (thiếu Origin → 403). Kiểm xem "Thiếu header cũng phải từ chối" có khớp đúng S1 chưa, hay nên đổi thành "không được coi là hợp lệ".
  - Nhịp 6: không nêu mặc định SameSite của trình duyệt (cố ý). "Đừng giả định trình duyệt nào cũng tự bật; hãy đặt SameSite rõ ràng" dựa trên S1 ("Always set SameSite explicitly") và S4 ("some browsers"); kiểm xem câu "đừng giả định ... cũng tự bật" có ngầm khẳng định mặc định không (ý định: không). "SameSite là lớp bổ sung, không thay token" theo S1/S3. "Lax vẫn gửi cookie khi điều hướng từ trang khác bằng GET" theo S1/S4 (Lax gửi ở top-level navigation cross-site dùng safe method); "điều hướng" thay cho "top-level navigation". Không nói "Lax luôn chặn POST".
  - Nhịp 7: "XSS có thể vượt qua mọi biện pháp chống CSRF" theo S1; script viết nhẹ "có thể bị vượt qua". Không đi sâu.
  - Nhịp 8: "Theo mình, request nào đổi trạng thái cũng nên có CSRF token" là OPINION, nhưng dựa trên khuyến nghị S1/S3; trên hình ghi "Theo mình".
- **Chỗ chưa chắc / ngoài nguồn:**
  - Không có số liệu thật, vụ việc, CVE, thứ hạng OWASP Top 10, tỉ lệ trình duyệt/phiên bản. Hai số `100` và `40` chỉ là số trong demo giả.
  - RFC 6265bis (S5) vẫn là draft, KHÔNG dùng trong VO; không gọi là chuẩn.
  - Không có HTML form, URL tấn công, auto-submit, bypass SameSite/token, login CSRF, JSON CSRF, CORS.
  - Code hiển thị là bản rút gọn từ `demo.py` (đổi tên biến: `cookie`, `amount`, `OK` thay `TRUSTED_ORIGIN`; bỏ các phép gán số dư) — fact-checker nên đối chiếu với `demo.py` và xác nhận không làm sai nghĩa; storyboard có thể thay bằng ảnh chụp/trích đúng dòng của `demo.py`.
  - Thời lượng chưa đo; mục tiêu ≤ 82 s VO (tối đa 100 s). Nếu vượt, cắt nhịp 7 hoặc rút nhịp 5 trước (không cắt hedge ở nhịp 2 và 6).
  - Thuật ngữ cần dòng trong `pronunciation.tsv` và kiểm ASR en: CSRF, cookie, token, session, request, server, Python, Origin, Referer (đọc "referrer"), header, SameSite (thử `same site`), Lax, GET, XSS, OWASP, bank.example (thử `bank example`), app, site.
