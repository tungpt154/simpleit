# Script (vi) — JWT có thực sự an toàn?

- **ID:** 2026-093-sec07-jwt-co-thuc-su-an-toan
- **Phiên bản:** v1.1 (áp dụng minor m1–m6 của fact-check v1; cần delta check nhỏ cho phần VO đã sửa)
- **Changelog:**
  - v1.1 (2026-12-07): m1 nhịp 2 "JWT đã ký gồm ba phần"; m2 nhịp 3 tách ví dụ khỏi dòng nguồn OWASP trên hình, cắt "như mật khẩu" khỏi VO; m3 nhịp 5 thêm dòng hình "demo: chỉ kiểm chữ ký và exp"; m4 nhịp 6 "phải" → "nên", nhịp 7 "phải tự định rõ" → "nên tự định rõ" (khớp RFC 8725 §3.1/§3.2, RFC 7519 §4.1); m5 nhãn nhịp 8 thêm "suy luận từ S1 §4.1.4"; m6 làm lại cột thời điểm (kết thúc 82 s). Không thêm khẳng định mới.
  - v1: bản đầu, fact-check passed (0 blocker, 0 major, 6 minor).
- **Số từ (VO):** ≈ 253 từ viết (đếm tay theo nhịp: 24 + 44 + 23 + 28 + 21 + 21 + 34 + 36 + 22; 9 nhịp, chưa tính outro cố định; v1 là 253, +2 ở nhịp 2, +1 ở nhịp 7, −3 do cắt "như mật khẩu"). Ít số, ít viết tắt (chỉ JWT đọc tách chữ, OWASP) → **Ước lượng:** ≈ 76–82 s VO (cận trên 82 s) + ≈ 3 s outro (tổng ≤ 88 s). **Phải đo lại bằng TTS** (`scripts/tts/render.py --voice "Hải Đăng" --outro --verify 3`). Cụm cắt ưu tiên nếu vượt: cuối file.
- **Ý chính:** JWT đã ký chỉ bảo vệ tính toàn vẹn, không che nội dung: payload đọc được bởi bất kỳ ai cầm token. Phía nhận nên xác minh chữ ký bằng thuật toán do mình quy định rồi kiểm các thông tin ứng dụng yêu cầu (như thời điểm hết hạn) trước khi tin.
- **Style Lemo:** đề xuất `security-xray` theo brief (quyết sau script, phải khác SEC-01..06 và SEC-08..10).

## Phương án hook
1. "Đây là một JWT. Trông như chuỗi ngẫu nhiên, nhưng phần giữa chỉ cần đổi dạng là đọc ra, không cần khoá." (hình: token giả chia ba phần, mũi tên từ phần giữa ra JSON ngay từ frame đầu; chứng minh bằng demo [S8], RFC 7515 §7.1 [S2], OWASP [S5])
2. "Ai cầm token này cũng đọc được vai trò và hạn dùng của bạn. Chữ ký không giấu gì cả." (có chi tiết cụ thể nhưng nói trước kết luận, ít thấy vật thể hơn)
3. "JWT có chữ ký, vậy là an toàn? Chưa chắc." (câu hỏi, chưa có chữ/số cụ thể trong 3 s; dễ bị đọc thành clickbait)

**Chọn:** #1 — lý do: có vật thể cụ thể (chuỗi token + JSON giải ra) ngay 0–3 s; mọi vế đều được demo [S8] chứng minh và nguồn [S2, S5]; nói "JWT" theo nghĩa "JWT đã ký" ở nhịp 2 nên không phóng đại. Không dùng "an toàn/không an toàn" tuyệt đối.

## Kịch bản

| # | Thời điểm | VO (lời đọc) | On-screen (chữ/code) | Visual gợi ý | Nhãn |
|---|---|---|---|---|---|
| 1 | 0–8s | Đây là một JWT. Trông như chuỗi ngẫu nhiên, nhưng phần giữa chỉ cần đổi dạng là đọc ra, không cần khoá. | Token giả (3 dòng, chia ba màu: `header` · `payload` · `signature`) → `{"sub": "42", "role": "user", "exp": 2000000000}` · "Ví dụ giả định: token và khoá giả" · "Chỉ đổi dạng (base64url), không cần khoá" | Từ frame đầu thấy trọn token (ngắt thành 3 dòng, không cắt ký tự) ở trên và thẻ JSON ở dưới, đối xứng quanh x=540; mũi tên từ phần giữa sang JSON. Không chip mã tập. Token lấy từ `output.txt`. | FACT [S2, S5, S8] |
| 2 | 8–22s | JWT đã ký gồm ba phần cách nhau bằng dấu chấm: phần đầu, phần nội dung và chữ ký. Với JWT đã ký, nội dung chỉ được đổi dạng chứ không bị giấu. Có loại mã hoá thật, nhưng video này nói loại đã ký. | `header.payload.signature` · "JWT đã ký (JWS): đọc được" · "JWT mã hoá (JWE): ngoài phạm vi" | Ba khối nối bằng dấu chấm; khối giữa có nhãn "đọc được". JWE chỉ là dòng nhỏ bên dưới. Không gọi base64url là "mã hoá" trên hình (dùng "encoding"/"đổi dạng"). | FACT [S1, S2, S5] |
| 3 | 22–29s | Nên ai cầm token cũng đọc được nội dung. Theo OWASP, cách đơn giản nhất là đừng để thông tin nhạy cảm trong đó. | "Ai cầm token cũng đọc được payload" · "Theo OWASP: đừng đưa thông tin nhạy cảm vào payload" · "Nguồn: OWASP JWT Cheat Sheet" · (dòng riêng, chữ nhỏ, tách khỏi dòng nguồn) "Ví dụ của kênh: mật khẩu" | Thẻ JSON từ nhịp 1 vẫn thấy, thêm ✗ cạnh ô `password` giả định (nhãn chữ, không dựa vào màu). Dòng "Ví dụ của kênh" đặt tách biệt, không nằm cùng khối với "Nguồn: OWASP". Chỉ chữ "password"; không hiện giá trị. | FACT [S5]; ví dụ "mật khẩu" trên hình = minh hoạ của kênh (không thuộc S5) |
| 4 | 29–38s | Vậy chữ ký làm gì? Nó không giấu nội dung, mà cho biết nội dung chưa bị sửa. Đổi một ký tự thôi là bước kiểm tra báo sai. | "Chữ ký: kiểm tra nội dung chưa bị sửa" · "Đổi 1 ký tự payload → verify: False" · "Kết quả thật từ demo" | Hai thẻ cạnh nhau: payload gốc → `True`; payload đổi 1 ký tự (highlight) → `False` (✓/✗ + chữ). Lấy từ `output.txt` dòng [3], [4]. | FACT [S2, S8] |
| 5 | 38–45s | Đây là bản tối giản bằng Python, khoá giả: tính lại chữ ký, so sánh, rồi mới đọc thông tin trong token. | Code `verify` (xem mục Code) · nhãn "Python 3 · khoá giả · bản minh hoạ" · "demo: chỉ kiểm chữ ký và exp" | Thẻ code đầy đủ ≤ 9 dòng, highlight lần lượt: dòng `want = ...` → dòng `compare_digest` → dòng đọc claim. Chữ "khoá giả" trên thẻ. | FACT [S4, S6, S8] |
| 6 | 45–52s | Chữ ký đúng vẫn chưa đủ. Máy chủ nên tự quy định thuật toán được phép, chứ không để token tự chọn. | "Server tự quy định thuật toán được phép" · "Không để token tự chọn (`alg`)" · "Nguồn: RFC 8725" | Hai ô: "danh sách của server" (có) và trường `alg` trong header token (có mũi tên bị gạch ✗ = không quyết định). Không nhắc `none`, không nhắc tên thư viện/CVE. | FACT [S3] |
| 7 | 52–63s | Rồi kiểm các thông tin ứng dụng yêu cầu, như thời điểm hết hạn, bên cấp, bên nhận. Theo chuẩn, chúng là tuỳ chọn, vì vậy ứng dụng nên tự định rõ cái nào bắt buộc. | `exp` hết hạn · `iss` bên cấp · `aud` bên nhận · "Theo RFC 7519: đều là tuỳ chọn (OPTIONAL)" · "Ứng dụng quyết định cái nào bắt buộc" | Ba thẻ `exp`/`iss`/`aud` đối xứng quanh x=540, mỗi thẻ có nhãn "ứng dụng yêu cầu thì kiểm". Dòng chuẩn ở dưới. Không nói "JWT luôn có exp". | FACT [S1, S3, S5] |
| 8 | 63–74s | Còn thu hồi sớm? Nếu máy chủ không lưu thêm gì thì token chưa hết hạn vẫn dùng được. Thêm danh sách thu hồi cũng được, nhưng theo OWASP, khi đó phiên không còn hoàn toàn không lưu trạng thái. | "Chưa hết hạn → vẫn dùng được, nếu server không lưu thêm gì" · "Thêm danh sách thu hồi = server phải nhớ thêm" · "Nguồn: OWASP" | Dòng thời gian: token phát → (đăng xuất) → hạn; thanh "vẫn dùng được" chạy đến hạn. Bên dưới ô "danh sách thu hồi" (server lưu). Giọng trung tính, không nói "đừng dùng JWT". | FACT [S5] + suy luận từ S1 §4.1.4 (vế "vẫn dùng được nếu server không lưu thêm gì"; diễn đạt thận trọng, xem ghi chú) |
| 9 | 74–82s | Tóm lại: chữ ký cho biết nội dung chưa bị sửa, không giấu nó. Theo mình, hãy kiểm xong rồi mới tin. | "Chữ ký: nội dung chưa bị sửa, không phải nội dung bị giấu" · "Theo mình: kiểm xong rồi mới tin" | Hai dòng căn giữa x=540; dòng quan điểm hiện riêng với nhãn "Theo mình". Sau đó outro cố định tự nối (không viết). | FACT [S2, S5] · OPINION |

Nhãn: `FACT [S#]` · `OPINION` · `EXPERIENCE` · `ASSUMPTION` · `[UNVERIFIED]`

Không có `[UNVERIFIED]`. Thời điểm là ước lượng thô, kết thúc ở 82 s (đúng mục tiêu VO ≤ 82 s; + outro ≈ 3 s ≤ 88 s); sẽ lấy theo `vo.json` sau khi đo TTS.
Đếm từ VO theo nhịp: 24 + 44 + 23 + 28 + 21 + 21 + 34 + 36 + 22 = **253** (JWT/OWASP tính 1 từ; "JWT" đọc tách chữ sẽ chậm hơn ~1 s mỗi lần, 4 lần).

## Code trên màn hình
Trích từ `research/code/snippet.py` (hàm `verify`; `sign`, `dec` ở phần trên của file chạy được). Mọi dòng ≤ 27 ký tự. Bản chạy được: `research/code/demo.py`, output thật: `research/code/output.txt` (Python 3.9.6). Hiện nhãn "khoá giả · bản minh hoạ".

```text
def verify(tok, now):
  h, p, s = tok.split(".")
  want = sign(h + "." + p)
  ok = hmac.compare_digest(
    want, s)
  if not ok:
    return False
  c = json.loads(dec(p))
  return c["exp"] > now
```
Kết quả hiện (từ `output.txt`): payload đọc được không cần khoá: `{'sub': '42', 'role': 'user', 'exp': 2000000000}`; `verify(token gốc, chưa hết hạn)` = True; `verify(payload bị sửa)` = False; `verify(đổi 1 ký tự payload)` = False; `verify(token gốc, đã hết hạn)` = False. Chuỗi token ở nhịp 1: lấy nguyên văn dòng [1] của `output.txt` (không gõ tay); khoá `fake-lab-key-` ×3 không hiện lên hình (chỉ nói "khoá giả"); token KHÔNG phải token thật, ghi "Ví dụ giả định".

## Takeaway (1 câu)
Chữ ký của JWT cho biết nội dung chưa bị sửa, không giấu nội dung: payload ai cũng đọc được, nên đừng để dữ liệu nhạy cảm trong đó, và nên kiểm chữ ký bằng thuật toán do server quy định cùng các thông tin ứng dụng yêu cầu trước khi tin.

## Phát âm tiếng Anh (cho `pronunciation.tsv` / TTS agent)
Nguyên tắc: VO giữ chữ Latin; đã giảm tối đa thuật ngữ Anh bằng cách nói tiếng Việt: "chữ ký" (signature), "phần nội dung" (payload), "phần đầu" (header), "thuật toán" (algorithm), "máy chủ" (server), "khoá" (key), "bên cấp/bên nhận" (issuer/audience), "thời điểm hết hạn" (exp), "đổi dạng" (encoding), "danh sách thu hồi" (denylist), "thông tin ứng dụng yêu cầu" (claims). Ở hình vẫn dùng tên gốc (`header`, `payload`, `signature`, `exp`, `iss`, `aud`, `alg`, `base64url`, `HS256`, `RFC`, `verify`, `server`).

**Thuật ngữ Anh còn lại trong cột VO (chỉ 4):**

| Từ trong VO | Cách đọc đề nghị | Ghi chú |
|---|---|---|
| JWT | **Chọn: "J W T" (tách chữ cái, `tts` = `J W T`)**, dùng nhất quán cả các lần (nhịp 1, 2 ×2 sau khi sửa m1 là "JWT đã ký" + "Với JWT đã ký"). Ứng viên thay thế để TTS agent thử: `jot` (RFC 7519 §1 gợi ý [S1]). | Lý do chọn chữ cái: người xem quen; style.md ghi `JWT` để nguyên không ổn định; tách chữ cái là biến thể đã dùng ở `C S R F`/`H T T P`. Nếu ASR-en FAIL cả `J W T` lẫn `JWT` thì thử `jot`. Chỉ chọn MỘT cách đọc cho cả tập. Phụ đề/hình vẫn viết `JWT`. |
| token | để nguyên | Đã đo ổn (style.md). Nhịp 3, 6, 8. |
| OWASP | thử `OWASP`, `O wasp`, `oh wasp` | Không ổn định (style.md). Nhịp 3, 8. |
| Python | để nguyên | /ˈpaɪθɑːn/ — nhịp 5. |

**Cố ý KHÔNG đưa vào VO** (để trên hình): HS256, HMAC, base64url, RFC + số, SHA-256, JSON, JWE/JWS, `exp`/`iss`/`aud`/`alg`, `none`. Từ "RFC"/"chuẩn": VO nói "Theo chuẩn" (tiếng Việt), hình ghi "RFC 7519".

## Ghi chú cho fact-checker
- **Nhắc: S5 (OWASP, tài liệu sống) cần mở lại và so từng chữ; S1–S4 trích từ bản `.txt` rfc-editor đã grep, nên đối chiếu lại các mục được viện dẫn.** S8 chạy lại `python3 research/code/demo.py` nếu nghi ngờ.
- Chỗ đã đơn giản hoá / dịch gọn:
  - Nhịp 1: "phần giữa chỉ cần đổi dạng là đọc ra, không cần khoá" = base64url-decode không cần khoá [S8, S2 §2/§7.1]. "Đổi dạng" thay cho "encode"; không gọi là mã hoá để khỏi nhầm encryption (notes mục 2.2).
  - Nhịp 2: "ba phần cách nhau bằng dấu chấm" theo JWS Compact Serialization [S2 §7.1]. "JWT đã ký" = JWS; "có loại mã hoá thật" = JWE theo [S1 §1] (RFC 7519 nói JWT có thể là payload của JWS hoặc plaintext của JWE). Không nói "mọi JWT không mã hoá", không nói "JWT phổ biến nhất là…" (không có nguồn mức phổ biến).
  - Nhịp 3: "Nên ai cầm token cũng đọc được" theo OWASP "so anyone who obtains the token can read every claim" [S5]. "Theo OWASP… đừng để thông tin nhạy cảm" là diễn đạt của "Omitting privacy-sensitive information… simplest way of minimizing privacy issues" [S5] — **chỉ OWASP có câu này; RFC 8725 không có** (notes mục 1, #4), VO ghi rõ "Theo OWASP". (v1.1) "Như mật khẩu" đã **cắt khỏi VO** (m2/m6); trên hình còn dòng riêng "Ví dụ của kênh: mật khẩu", tách khỏi "Nguồn: OWASP", không gán cho OWASP.
  - Nhịp 4: "chữ ký cho biết nội dung chưa bị sửa" theo [S2 §1 "integrity protection"; S5 "integrity and authenticity"]; không nói "chống mọi giả mạo", không nói chữ ký "che giấu". "Đổi một ký tự là báo sai" = demo [S8] (cho HS256 với khoá giả; không phải khẳng định chung cho mọi thuật toán).
  - Nhịp 5: code là **bản minh hoạ**, không phải thư viện sản xuất: `verify` tính lại HS256 và so bằng `hmac.compare_digest` [S6]; nó không đọc `alg` trong header (cố định HS256) nên khớp ý nhịp 6; nó bắt buộc có `exp` (`c["exp"]`, KeyError nếu thiếu) — chọn thiết kế của demo, VO không nói đó là yêu cầu của chuẩn; không kiểm `iss`/`aud`. Khoá demo 39 byte để ≥ 256 bit [S4 §3.2] (khác `demo-secret` trong brief). Khoá thật không hiện trên hình.
  - Nhịp 6 (v1.1, m4): "Máy chủ nên tự quy định thuật toán được phép, chứ không để token tự chọn" theo RFC 8725 §3.1/§3.2 [S3] (§3.1 "MUST" đặt lên thư viện; §3.2 "application decision which algorithms may be used", SHOULD lên ứng dụng), nên VO dùng "nên", không dùng "phải". Không nói "không bao giờ đọc `alg`" (verify vẫn đọc header, notes #2); không nhắc `none` (RFC 8725 §3.2 còn có ngoại lệ, notes mục 2.8), không nhắc thư viện/CVE.
  - Nhịp 7: "kiểm các thông tin ứng dụng yêu cầu, như thời điểm hết hạn, bên cấp, bên nhận" — dùng đúng khung "ứng dụng yêu cầu" vì `exp`, `iss`, `aud` đều OPTIONAL trong [S1 §4.1/§4.1.1/§4.1.4]; nếu `exp` có mặt thì phải kiểm (current time MUST be before exp) [S1 §4.1.4]; `aud`: bên nhận phải kiểm khi token có aud hoặc khi cùng issuer cấp cho nhiều bên [S1 §4.1.3, S3 §3.9]; `iss`: khoá phải thuộc issuer [S3 §3.8]. "Theo chuẩn, chúng là tuỳ chọn" = RFC 7519 §4.1 ("None of the claims defined below are intended to be mandatory…") [S1]; (v1.1, m4) "vì vậy ứng dụng nên tự định rõ cái nào bắt buộc" khớp "Applications using JWTs should define which specific claims they use and when they are required or optional" [S1 §4.1]. OWASP cũng nói iss/aud không bắt buộc, một số thiết kế bỏ có chủ đích [S5]. Không nêu số thời hạn, không nêu leeway.
  - Nhịp 8: nói thận trọng. "Nếu máy chủ không lưu thêm gì thì token chưa hết hạn vẫn dùng được" = suy ra từ OWASP ("if you use JWTs for user sessions, you will need a solution for managing session invalidation") [S5] cộng định nghĩa `exp` [S1 §4.1.4] — là **suy luận có nguồn, không phải câu trích nguyên văn**; nếu fact-checker thấy quá tay, đề xuất đổi thành "cần có cách vô hiệu hoá phiên, theo OWASP". "Thêm danh sách thu hồi… phiên không còn hoàn toàn không lưu trạng thái" dịch từ "user sessions won't be completely stateless anymore which might defeat the benefits" [S5] (VO không nói "phá hỏng lợi ích", chỉ nói không còn hoàn toàn stateless). Không nói "đừng dùng JWT cho phiên"; không so session vs JWT; không nêu thời hạn token cụ thể; không nhắc "short expiration time" trong VO (đã cắt để vừa độ dài; nếu storyboard muốn thêm thì xin delta check).
  - Nhịp 9: "Theo mình, hãy kiểm xong rồi mới tin" là OPINION, hình có nhãn "Theo mình". Câu tóm tắt chữ ký: FACT [S2, S5] (HS256 khoá chung chỉ chứng minh do bên có khoá chung tạo; VO không nói "ai tạo").
  - Cả video không nói "JWT luôn có exp", "JWT không an toàn/dở", "HS256 an toàn/RS256 tốt hơn", mức phổ biến, tên thư viện, CVE, số thời hạn, alg=none dạng khai thác.
- Chỗ chưa chắc / ngoài nguồn:
  - Chữ mới trên hình do storyboard thêm (nhãn "Ví dụ giả định", "Kết quả thật từ demo", "Server tự quy định…", dòng thời gian token phát/đăng xuất/hạn) phải qua delta fact-check.
  - "Phiên" ở nhịp 8 dịch "user sessions"; cần storyboard giữ đúng nghĩa (phiên đăng nhập dùng JWT).
  - Hiển thị `password` ở nhịp 3 chỉ là nhãn minh hoạ, không phải dữ liệu thật; cấm hiện chuỗi trông như mật khẩu thật.
  - Phát âm: "J W T" so với "jot" chưa kiểm ASR; "OWASP" chưa kiểm biến thể (xem bảng).
  - **Cụm đã cắt ở v1.1 (cho fact-checker ghi vào `fact-check.md`):** chỉ một cụm VO: "như mật khẩu" (nhịp 3, −3 từ), vì ước lượng cận trên v1 sau m1/m4 (+3 từ) vượt 82 s. Không cắt hedge nào ("Theo OWASP", "Theo chuẩn, chúng là tuỳ chọn", "ứng dụng yêu cầu", "nếu máy chủ không lưu thêm gì", "Với JWT đã ký"). Nhịp 8 vẫn gắn nhãn suy luận (m5); nhịp 2 thêm "đã ký" (m1). Hình nhịp 5 thêm "demo: chỉ kiểm chữ ký và exp" (m3). Các cụm (1), (3), (4) dưới đây chưa cắt.
  - Cụm cắt ưu tiên nếu TTS vẫn vượt 82 s (chỉ xoá/rút, ghi vào `fact-check.md`; (2) đã cắt ở v1.1, còn lại tiếp theo là (1), (3), (4)): (1) "Có loại mã hoá thật, nhưng video này nói loại đã ký." (giữ nếu muốn chống hiểu nhầm "JWT nào cũng không mã hoá"; nếu cắt thì hình vẫn ghi "JWE ngoài phạm vi"); (2) "như mật khẩu"; (3) "rồi mới đọc thông tin trong token" ở nhịp 5; (4) vế "Theo chuẩn, chúng là tuỳ chọn, nên…" (giữ nếu có thể: là hedge chính). Không cắt các hedge "Theo OWASP", "ứng dụng yêu cầu", "nếu máy chủ không lưu thêm gì", "Với JWT đã ký".
  - Nội dung bảo mật: chỉ phòng thủ; token/khoá giả; không alg=none, không giả token vượt xác thực; không PII, không tên công ty/thư viện/CVE.
