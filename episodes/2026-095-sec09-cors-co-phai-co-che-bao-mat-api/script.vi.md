# Script (vi) — CORS có phải cơ chế bảo mật API?

- **ID:** 2026-095-sec09-cors-co-phai-co-che-bao-mat-api
- **Phiên bản:** v1.1 (đã qua fact-check v1: passed, 0 blocker/0 major; v1.1 áp dụng minor m1, m2, m3, m4, m6; m5 bỏ qua theo quyết định)
- **Changelog v1.1 (2026-12-07):** m1 nhãn riêng "curl 8.7.1, chạy thật trên máy local" cho dòng curl, "Demo · Python 3" chuyển sang nhịp 3; m2 "Mặc định" → "Thông thường" (hình nhịp 2); m3 "như GET" → "như GET thường" (VO + hình nhịp 4); m4 bỏ §3.3.7 khỏi nhãn nhịp 4 (và sources.md); m6 bỏ "xem tập CSRF"; rút VO 253 → 236 từ theo danh sách cụm cắt (xem ghi chú cuối).
- **Số từ (VO):** ≈ 236 từ viết (8 nhịp, chưa tính outro cố định) → **Ước lượng:** ≈ 82 s VO (tỉ lệ bảng cũ: 253 từ ≈ 88 s; có 1 số "401", nhiều thuật ngữ Anh: CORS, origin, API, curl, token, preflight) + ≈ 3 s outro. Mục tiêu VO ≤ 82 s. **Phải đo lại bằng TTS** (`scripts/tts/render.py --voice "Hải Đăng" --outro --verify 3`). Cụm cắt ưu tiên nếu vẫn vượt: xem cuối file.
- **Ý chính:** CORS là cơ chế của trình duyệt: nó quyết định JavaScript từ origin khác có được đọc response hay không. Nó không thay token/kiểm quyền; client không phải trình duyệt không bị ràng buộc bởi nó.
- **Style Lemo:** `telestrator` theo brief (quyết sau script; được đổi nếu STYLE.md không hợp; phải khác SEC-01..08 và các tập đã dùng).

## Phương án hook
1. "Bạn bật CORS cho API, nhưng một dòng curl vẫn gọi được nó, nếu API không đòi token. Vậy CORS làm gì?" (hình từ frame đầu: thẻ "API + CORS" cho `app.example`, dòng `curl` tới API, kết quả "đọc được" kèm chú thích "API không đòi token"; nội dung chứng minh bằng `curl 8.7.1` chạy thật vào server demo local (`research/code/curl_output.txt`) và demo Python [S11]: client không phải trình duyệt gửi origin lạ vẫn đọc được 200; endpoint có token thì 401 nếu thiếu token [S11, S9]. Điều kiện "nếu API không đòi token" nằm ngay trong câu hook nên không phóng đại.)
2. "Thêm CORS có làm API an toàn không? Chưa chắc. CORS chỉ nói trình duyệt cho ai đọc." (đúng ý chính nhưng là câu hỏi, chưa có hình cụ thể trong 3 s)
3. "Server không chặn request vì CORS. Trình duyệt mới là bên chặn JavaScript đọc." (gần với cách nói chính xác nhất nhưng đúng chỉ cho request đơn giản; rủi ro bị hiểu tuyệt đối, cần câu giới hạn ngay sau)

**Chọn:** #1 — lý do: tình huống cụ thể (`curl`, API) ngay 0–3 s, đúng với brief, và vế có điều kiện "nếu API không đòi token" được demo chứng minh [S11] cùng nhịp 6 (token mới là lớp bảo vệ). Không số liệu, vụ việc hay tên công ty (không có nguồn A/B nên bỏ).

## Kịch bản

| # | Thời điểm | VO (lời đọc) | On-screen (chữ/code) | Visual gợi ý | Nhãn |
|---|---|---|---|---|---|
| 1 | 0–7s | Bạn bật CORS cho API, nhưng một dòng curl vẫn gọi được nó, nếu API không đòi token. Vậy CORS làm gì? | "CORS bật cho app.example" · `curl` → "đọc được" · "khi API không đòi token" · nhãn riêng cho dòng curl: "curl 8.7.1, chạy thật trên máy local" · "dữ liệu giả" | Từ frame đầu thấy trọn hai khối (API có nhãn CORS, và dòng curl) đối xứng quanh x=540, cả hai mép. Không chip mã tập. Không cận cảnh cắt chữ. Lệnh trên hình dạng `curl -H "Origin: http://other.example" http://127.0.0.1:PORT/public` (cổng ngẫu nhiên), không cắt dòng. | FACT [S11, S9]; curl thật: `research/code/curl_output.txt` |
| 2 | 7–15s | Thông thường, trình duyệt không cho JavaScript ở origin này đọc dữ liệu của origin khác. CORS là cách máy chủ cho phép một origin được đọc. | "origin = giao thức + tên miền + cổng" · `http://app.example` ≠ `http://other.example` · "Thông thường: JS origin khác không được đọc" · "CORS: máy chủ cho origin nào đọc" · "Nguồn: MDN" | Hai thẻ origin cạnh nhau, đường biên giữa; mũi tên đọc dữ liệu bị gạch (✗, không dựa vào màu). Ngay sau đó mở "cửa" bằng nhãn `Access-Control-Allow-Origin: http://app.example` (chỉ hiện, không đọc). | FACT [S1, S2, S4] |
| 3 | 15–25s | Trong demo, máy chủ chỉ cho origin app.example. Chương trình Python gửi origin other.example vẫn đọc được dữ liệu. Nó không phải trình duyệt, nên không có bước kiểm CORS. | Code (mục Code, đoạn a, b) · `b'{}'` · "origin lạ vẫn đọc được" · "Python, không phải trình duyệt" · nhãn "Demo · Python 3" (chỉ ở nhịp này, cho đoạn code) · "dữ liệu giả" | Code từng đoạn: (a) server đặt header cho `app.example`, (b) `Request(..., headers={"Origin": B})` rồi `read()` ra `b'{}'`. Hiện code trọn dòng, không cắt. | FACT [S11]; "không có bước kiểm CORS" = suy ra từ định nghĩa CORS là hành vi trình duyệt [S1, S4], ASSUMPTION |
| 4 | 25–35s | Với yêu cầu đơn giản, như GET thường, yêu cầu vẫn tới máy chủ. Trình duyệt chỉ chặn JavaScript đọc phản hồi, nếu máy chủ không cho origin đó. | "Yêu cầu đơn giản (vd. GET thường): vẫn tới máy chủ" · "Trình duyệt chặn JS đọc phản hồi" · "Không chặn việc gửi" · "Mô phỏng" | Sơ đồ ≤ 4 khối: trình duyệt → máy chủ (mũi tên đi, có tick) → phản hồi quay về; chốt chặn đặt ở chỗ "JS đọc". Nhãn "mô phỏng" ở phần chặn (hàm `browser_exposes`, không phải trình duyệt thật). | FACT [S4 §4.4, §4.10; S2; S1]; phần chặn = mô phỏng [S11] |
| 5 | 35–47s | Yêu cầu phức tạp hơn, ví dụ kèm header Authorization, thì trình duyệt gửi preflight hỏi trước. Lúc đó chỉ yêu cầu hỏi trước tới máy chủ. Yêu cầu thật chỉ gửi nếu preflight qua. | "Kèm Authorization → preflight" · "OPTIONS: hỏi trước" · "Yêu cầu thật: chỉ gửi nếu preflight qua" · "Mô phỏng" | Sơ đồ 2 bước: bước 1 "hỏi trước" (tới máy chủ), bước 2 "yêu cầu thật" mờ cho đến khi bước 1 có tick. Cùng bố cục nhịp 4 để so sánh. | FACT [S1, S4 §4.4, suy ra từ thuật toán] |
| 6 | 47–57s | Đường dẫn riêng, không có token, trả 401, dù origin được phép. Có token thì được dữ liệu. Token và kiểm quyền ở từng đường dẫn mới là phần bảo vệ API. | `/private` không token → "401" · `/private` có token → "dữ liệu giả" · "Kiểm quyền ở từng endpoint (OWASP)" | Hai dòng kết quả đối xứng quanh x=540 (✗ cho 401, ✓ cho có token, kèm chữ). Dòng nguồn "Nguồn: OWASP REST Security" nhỏ. | FACT [S11, S9] |
| 7 | 57–68s | CORS không vô dụng, nhưng cấu hình quá rộng, như phản chiếu mọi origin kèm đăng nhập, là mở cổng cho JavaScript lạ đọc dữ liệu người dùng. Chỉ cho origin cần thiết. | "Quá rộng: phản chiếu mọi origin + đăng nhập" ✗ · "Chỉ cho origin cần thiết" ✓ · "CORS ≠ chống CSRF" · "Nguồn: MDN, PortSwigger" | Hai dòng sai/đúng bằng ký hiệu và chữ, không dùng màu đơn thuần. Không có payload hay trang tấn công. | FACT [S3, S10, S8]; "dữ liệu người dùng" = diễn giải của "response nhạy cảm đi cùng credentials" [S10] |
| 8 | 68–82s | Tóm lại: CORS quyết định JavaScript ở origin khác có được đọc phản hồi hay không. Bảo vệ API vẫn cần token và kiểm quyền. Theo mình, hãy coi CORS là cài đặt cho trình duyệt, không phải khoá cửa API. | "CORS: JS origin khác có được đọc không" · "Bảo vệ API: token + kiểm quyền" · "Theo mình: CORS là cài đặt cho trình duyệt, không phải khoá cửa API" | Thẻ takeaway đối xứng x=540. Dòng quan điểm hiện riêng bên dưới, có nhãn "Theo mình". Sau đó outro cố định tự nối (không viết). | FACT [S1, S9] · OPINION |

Nhãn: `FACT [S#]` · `OPINION` · `EXPERIENCE` · `ASSUMPTION` · `[UNVERIFIED]` (phải xử lý trước fact-check)

Không có `[UNVERIFIED]` trong script. Đếm từ theo nhịp (VO, đếm tay, tên miền như `app.example` tính 1 từ): 21 + 23 + 29 + 30 + 33 + 28 + 31 + 41 = **≈ 236** (v1: 253; −8 "Origin là giao thức…", −3 "Quay lại demo", −7 "CORS cũng không phải cách chống CSRF", +1 "thường"). Chỉ một số có trong VO (401); số 200 để trên hình/không nói.

## Code trên màn hình
Nguồn chạy được: `research/code/onscreen_sec09.py` (bản rút gọn, mọi dòng ≤ 27 ký tự, in `b'{}'`); bản đầy đủ có assert: `research/code/demo.py`, output thật: `research/code/output.txt` (Python 3.9.6, "ALL ASSERTS PASSED"). Chiếu từng đoạn, không cắt dòng:

```python
# (a) server cho origin A
x.send_header(
  "Access-Control-"
  "Allow-Origin", A)
```
```python
# (b) client Python gui origin B
q = u.Request(
  "http://127.0.0.1:%d"
  % S.server_port,
  headers={"Origin": B})
d = u.urlopen(q).read()
print(d)   # b'{}'
```
Cổng là cổng ngẫu nhiên (hình ghi "cổng ngẫu nhiên" nếu hiện). `A = "http://app.example"`, `B = "http://other.example"` (tên miền dành cho tài liệu). Tên header đầy đủ `Access-Control-Allow-Origin` để trong khung header riêng (không phải dòng code), không đọc thành tiếng. Mô phỏng `browser_exposes` / `needs_preflight` nếu hiện thì phải ghi "mô phỏng". `/private` 401 / có token lấy từ `output.txt` mục [4].

## Phát âm tiếng Anh (cho `pronunciation.tsv`)
Giữ nguyên chữ Latin trong VO; kiểm bằng `scripts/tts/tts.sh scripts/tts/en_check.py` (ASR `language="en"`). Thử biến thể nếu FAIL (theo notes §7).

| Thuật ngữ trong VO | Cách đọc tiếng Anh | Biến thể nếu FAIL | Ghi chú |
|---|---|---|---|
| CORS | "cors" (vần "doors") | `C O R S` | Chọn một cách, dùng nhất quán |
| API | "A-P-I" | `A P I` | style.md: tách chữ không ổn định |
| curl | "curl" (vần "girl") | `C U R L` | Hay bị nghe thành "girl" |
| token | "TOH-kun" | — | Đã PASS |
| origin | "OR-ih-jin" | `or-i-gin` | Không đọc "ô-ri-gin" |
| JavaScript | "JAH-vuh-skript" | — | |
| preflight | "PREE-flyt" | `pre flight` | Dễ nghe thành "pre-flit" |
| header | "HED-er" | — | Chỉ nhịp 5 |
| Authorization | "aw-thur-ih-ZAY-shun" | — | Đã PASS theo style.md |
| CSRF | "C-S-R-F" | `C S R F` | v1.1: không còn trong VO (chỉ trên hình nhịp 7); bỏ qua khi kiểm ASR |
| GET | "get" | — | |
| Python | "PY-thon" | — | |
| demo | "DEM-oh" | — | Từ mượn quen thuộc |
| app.example / other.example | "app example" / "other example" | — | Đọc dấu chấm là "dot" hoặc bỏ; chọn khi làm `pronunciation.tsv` |
| 401 | "bốn trăm linh một" | — | Số: `pronunciation.tsv` chuyển thành chữ |

Đã tránh đọc: tên header dài, `OPTIONS`, `JSON`, `credentials`, `server`/`request`/`browser` (dùng "máy chủ", "yêu cầu", "trình duyệt"), `endpoint` (dùng "đường dẫn"; trên hình có chữ "endpoint" nhưng không đọc), `OWASP`, `MDN` (chỉ trên hình).

## Takeaway (1 câu)
CORS quyết định JavaScript ở origin khác có được đọc phản hồi hay không; bảo vệ API vẫn là token và kiểm quyền.

## Ghi chú cho fact-checker
- **Nhắc:** nguồn S1–S10 là trích từ bản tóm tắt fetch (xem `sources.md`), cần MỞ LẠI so từng chữ; S11 là output chạy thật (chạy lại `python3 research/code/demo.py`, và `onscreen_sec09.py`).
- **v1.1, thay đổi so với v1 (để delta-check):**
  - m1: dòng curl trên hình có nhãn riêng "curl 8.7.1, chạy thật trên máy local" (bằng chứng `research/code/curl_output.txt`, fact-check #1/#13); "Demo · Python 3" chỉ ở nhịp 3.
  - m2: hình nhịp 2 "Thông thường: JS origin khác không được đọc" (giữ hedge S2 "typically").
  - m3: "như GET thường" ở VO nhịp 4 và hình "(vd. GET thường)".
  - m4: nhãn nhịp 4 bỏ §3.3.7; `research/sources.md` S4 và dòng "Không tìm được nguồn" #2 đã sửa tương ứng.
  - m6: bỏ "xem tập CSRF" khỏi hình. **Ràng buộc:** nếu storyboard/publish.md muốn nhắc tập CSRF (SEC-03, 089) thì chỉ ở caption/publish.md và phụ thuộc thứ tự phát hành (089 phải ra trước 095); không đưa vào VO/hình.
  - m5: không áp dụng (theo quyết định; không cắt câu nhịp 6).
  - **Cụm đã cắt để vào ≤ 82 s (cho fact-checker; chỉ xoá, không thêm khẳng định):** (1) "Origin là giao thức, tên miền và cổng." (nhịp 2; định nghĩa vẫn còn trên hình "origin = giao thức + tên miền + cổng", S2/S1, fact-check #4); (2) "Quay lại demo." (nhịp 6); (3) "CORS cũng không phải cách chống CSRF." (nhịp 7; ý này vẫn còn trên hình "CORS ≠ chống CSRF" [S10, S8], fact-check #17; VO không còn nói). Không cắt: "nếu API không đòi token", "Thông thường", "Theo mình", nhãn "mô phỏng", hedge "nếu máy chủ không cho origin đó". Số từ 253 → 236. Nếu đo TTS vẫn > 82 s, cắt tiếp theo mục "Cụm cắt ưu tiên" bên dưới (các mục còn lại).
- ~~Hook curl chưa chạy thật~~ (v1): đã giải quyết, fact-checker đã chạy `curl 8.7.1` thật, hook verified.
- Nhịp 2: "Thông thường … không cho JavaScript ở origin này đọc dữ liệu của origin khác": S2 "typically disallowed" (đã giữ hedge "Thông thường"). Origin = giao thức + tên miền + cổng: S2 (protocol, port (if specified), host). VO nói đơn giản "cổng" (cổng có thể ngầm định).
- Nhịp 3: "Chương trình Python … vẫn đọc được dữ liệu" = S11 mục [1]. "Nó không phải trình duyệt, nên không có bước kiểm CORS": suy từ định nghĩa (CORS là việc của "browser"/user agent [S1, S4 §3.3]); không có câu nguyên văn hạng A (sources.md "Không tìm được nguồn" #1). Không viết "theo MDN, curl…" ở bất kỳ đâu.
- Nhịp 4 (chỗ dễ sai nhất): "Với yêu cầu đơn giản, như GET, yêu cầu vẫn tới máy chủ. Trình duyệt chỉ chặn JavaScript đọc phản hồi": đúng cho simple request; mảnh ghép S4 §4.4, §4.10, S2, S8 (suy từ thuật toán, không có một câu nguyên văn; v1.1 đã bỏ §3.3.7). VO nay nói "như GET thường" (m3) để ngầm "không kèm header đặc biệt". Không nói "mọi request đều tới server". Nhãn "mô phỏng" cho phần chặn.
- Nhịp 5: "Kèm header Authorization thì trình duyệt gửi preflight": S1 (ví dụ `Authorization`); "chỉ yêu cầu hỏi trước tới máy chủ; yêu cầu thật chỉ gửi nếu preflight qua": S1 (OPTIONS "to determine if the actual request is safe to send") + S4 §4.4 (suy từ thuật toán). Đã tránh `application/json`/`PUT` vì chỉ suy từ danh sách safelisted.
- Nhịp 6: "Đường dẫn riêng, không có token, trả 401, dù origin được phép. Có token thì được dữ liệu" = S11 mục [4] (token có, không gửi Origin vẫn 200). Câu "Token và kiểm quyền ở từng đường dẫn mới là phần bảo vệ API": S9 ("access control at each API endpoint"); "mới là" là cách nhấn, không phải nguyên văn; fact-checker xem có cần hedge không.
- Nhịp 7: "phản chiếu mọi origin kèm đăng nhập là mở cổng cho JavaScript lạ đọc dữ liệu người dùng": S10 (hạng B) + S3 (A: kiểm Origin với danh sách cho phép). Không nói "dấu sao kèm đăng nhập là lỗ hổng" (đúng là bị trình duyệt từ chối, S1/S3/S4); đã không nêu. "CORS không phải cách chống CSRF": S10 (B), S8 (A, không nói thẳng); không nói "vô dụng chống CSRF" tuyệt đối. Hạn chế: S8 cho phép preflight như một phần giảm nhẹ kèm điều kiện; VO không nói ngược.
- Nhịp 8, OPINION: "Theo mình, hãy coi CORS là cài đặt cho trình duyệt, không phải khoá cửa API" là quan điểm, trên hình có "Theo mình".
- Cả video không nói: vụ việc/CVE/số liệu phổ biến, hành vi cookie mặc định của fetch, `no-cors`, Private Network Access, CORS proxy, `Vary`, `null`.
- Chỗ chưa chắc:
  - Phát âm: CORS, curl, preflight, origin, API cần kiểm ASR/nghe; "app.example/other.example" đọc thế nào; số 401.
  - Tên miền `*.example` và cổng ngẫu nhiên là giả định; phải ghi "dữ liệu giả".
  - Python 3.9.6 là bản đã chạy; VO/hình không nêu số phiên bản (nếu hình ghi thì phải đúng).
  - Chữ mới trên hình do storyboard thêm (nhãn "mô phỏng", "Demo · Python 3") phải qua delta fact-check.
- Cụm cắt ưu tiên (v1.1: (1), (2), (4) đã cắt; còn lại nếu TTS vẫn vượt 82 s: chỉ (3), và hedge này ưu tiên giữ; chỉ xoá/rút, không thêm khẳng định; ghi vào `fact-check.md`): (1) "Origin là giao thức, tên miền và cổng." (nhịp 2) [ĐÃ CẮT] (2) "CORS cũng không phải cách chống CSRF." (nhịp 7) [ĐÃ CẮT] (3) "nếu máy chủ không cho origin đó" ở nhịp 4 (hedge, ưu tiên giữ). (4) "Quay lại demo." [ĐÃ CẮT] Không cắt "nếu API không đòi token" (hook), "Thông thường", "Theo mình", nhãn "mô phỏng".
- Nội dung bảo mật: chỉ phòng thủ; không exploit, không trang tấn công, không payload; domain `*.example`, `127.0.0.1`; không PII, không tên công ty/CVE.
