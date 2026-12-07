# Notes — Authentication khác Authorization thế nào? (SEC-04)

Nguồn: xem `sources.md` (S1–S10). Code: `code/demo.py` + `code/output.txt` (S10).

## A. Khẳng định ĐÃ kiểm chứng (dùng được)
1. **Authentication** = xác minh danh tính (ai đó đúng là người họ nói). NIST: "Verifying the identity of a user, process, or device, often as a prerequisite to allowing access to resources" [S7]; OWASP: xác minh một cá nhân/thực thể/website "is who or what it claims to be" bằng authenticator như password, vân tay, token [S6].
2. **Authorization** = xác minh/quyết định một hành động hay dịch vụ được cho phép với một chủ thể cụ thể. NIST: "the process of verifying that a requested action or service is approved for a specific entity" [S8]; "the decision to permit or deny a subject access to system objects" [S8]. OWASP: "distinct from authentication" [S5].
3. **Đăng nhập xong chưa chắc được xem mọi thứ**: OWASP nói user đã authenticated "is often not authorized to access every resource and perform every action"; ví dụ user thường và admin [S5]. Chiều ngược lại: người chưa đăng nhập vẫn có thể được phép vào tài nguyên công khai [S5] (sắc thái, nên giữ nếu nói "luôn luôn phải đăng nhập" thì sai).
4. **Thứ tự thông thường: authentication trước, authorization sau** — chỉ ở mức "thông thường/often", NIST: authentication "often as a prerequisite" [S7]. Không nói "luôn luôn".
5. **Mã HTTP (đã trích đúng RFC 9110 / MDN)**:
   - **401 Unauthorized**: request "has not been applied because it lacks valid authentication credentials for the target resource"; server PHẢI gửi `WWW-Authenticate` [S1 §15.5.2]. MDN: "lacks valid authentication credentials" [S2].
   - **403 Forbidden**: "the server understood the request but refuses to fulfill it" [S1 §15.5.4]. MDN: server "understood the request but refused to process it"; "authenticating or re-authenticating makes no difference"; lỗi gắn với logic ứng dụng, vd. "insufficient permissions to a resource or action" [S3]. MDN: 403 trả về khi "request contains valid credentials, but the client does not have permissions" [S2]; MDN auth guide: credentials hợp lệ nhưng không đủ -> 403 [S4].
   - Tóm tắt an toàn để nói: "401: chưa xác thực được (thiếu/sai thông tin đăng nhập). 403: server hiểu yêu cầu nhưng từ chối; thường gặp khi đã đăng nhập đúng nhưng không đủ quyền."
6. **Kiểm quyền ở server, mỗi request** (OWASP Authorization Cheat Sheet [S5]):
   - "deny by default": ứng dụng nên cấu hình từ chối mặc định [S5]; OWASP Top 10: "Except for public resources, deny by default" [S9].
   - Validate permission "on every request, regardless of whether the request was initiated by an AJAX script, server-side, or any other source"; chỉ kiểm phần lớn request là không đủ [S5].
   - Least privilege: "assigning users only the minimum privileges necessary" [S5].
   - Không dựa vào kiểm tra phía client: "never rely on client-side access control checks"; client-side check có thể dùng để cải thiện UX nhưng "never be the decisive factor"; "client-side logic is often easy to bypass"; phải kiểm "server-side, at the gateway, or using serverless functions" [S5]. => Ẩn nút trên giao diện KHÔNG phải kiểm soát truy cập (suy ra trực tiếp từ câu này; vẫn nên nói "chỉ để trải nghiệm tốt hơn").
   - Ownership: "Model access controls should enforce record ownership rather than allowing users to ... read ... any record" [S9]. Đúng ý demo `doc.owner == user`.
7. **Số liệu mở đầu (tuỳ chọn)**: OWASP Top 10:2025, A01 Broken Access Control giữ vị trí số 1; "100% of the applications tested were found to have some form of broken access control" [S9]. Hedge bắt buộc: là kết quả trên các ứng dụng OWASP kiểm thử/dữ liệu đóng góp, KHÔNG nói "mọi ứng dụng đều dính". Chỉ nói "xếp số 1 trong OWASP Top 10 bản 2025". Nếu lên hình số 100% thì kèm "ứng dụng được kiểm thử".
8. **Demo toy** [S10]: `login()` trả user khi đúng mật khẩu, None khi sai. Bản thiếu kiểm quyền: user `an` đăng nhập đúng đọc được tài liệu của `binh`. Bản `get_doc` kiểm `user.name == doc.owner or role == admin`, mặc định `PermissionError`. Chạy lại 2026-12-07: assert pass.

## B. Khẳng định của brief KHÔNG đứng vững / cần sửa
1. **"Ghi chú tên 'Unauthorized' của 401 gây hiểu nhầm nếu có nguồn" -> KHÔNG có nguồn** nói thẳng "tên sai/gây hiểu nhầm" (đã đọc RFC 9110, MDN, OWASP). Sự thật có nguồn: tên trạng thái là "Unauthorized" nhưng nghĩa chuẩn là thiếu/không hợp lệ *authentication* credentials [S1,S2]. Có thể nói điều đó như một sự thật ("tên là Unauthorized, nhưng thực chất nói về xác thực"); câu "tên này gây nhầm" chỉ được nói như nhận xét `[OPINION]` hoặc bỏ.
2. **"403 = từ chối vì không đủ quyền (authorization)"** là *đơn giản hoá*. RFC 9110: 403 là server từ chối thực hiện; nếu có credentials thì server coi là "insufficient to grant access"; "a request might be forbidden for reasons unrelated to the credentials" [S1]. Vậy không nói "403 luôn là authorization fail". Nói: "thường dùng khi đã xác thực nhưng không đủ quyền" [S3,S4].
3. **"401 luôn là chưa đăng nhập"** cũng là đơn giản hoá: RFC: nếu request ĐÃ gửi credentials thì 401 nghĩa là credentials đó bị từ chối ("authorization has been refused for those credentials") [S1] — tức sai mật khẩu cũng 401. Chính từ "authorization" trong câu RFC này dùng theo nghĩa rộng; tránh trích cụm này lên video vì dễ rối với định nghĩa authorization của tập.
4. **Phụ thuộc ứng dụng**: nhiều hệ thống dùng 404 thay 403 để không lộ sự tồn tại của tài nguyên (RFC §15.5.4 "MAY ... 404"; MDN [S1,S3,S4]). Không nói "không đủ quyền thì chắc chắn 403". Trong toy, `get_doc` hiện trả "not found" trước khi kiểm quyền => lộ sự tồn tại; chỉ là toy, nếu nhắc phải nêu rõ.
5. **Tên header `Authorization`** mang credentials *xác thực* (RFC 9110 §11.6.2: "allows a user agent to authenticate itself") [S1]. Là hiểu lầm hay gặp về tên gọi; không bắt buộc đưa vào video (60–90 s), chỉ dùng nếu cần giải thích vì sao thuật ngữ rối. Không đưa vào cùng lúc với 401/403 để khỏi quá tải.
6. **"IDOR (SEC-11) chỉ nhắc nhẹ"** — nguồn có (OWASP Top 10 "insecure direct object references" [S9]; Authorization CS mục Lookup IDs [S5]). Ở tập này chỉ nói 1 câu "tên gọi lỗi này là IDOR, sẽ có tập riêng", không giải thích chi tiết. Không có nguồn hay số liệu về mức độ phổ biến riêng của IDOR.
7. **OAuth/JWT/MFA/RBAC/ABAC**: ngoài phạm vi; không nói. (OWASP khuyến nghị ưu tiên ABAC/ReBAC hơn RBAC [mục trong S5] — KHÔNG đưa vào, tránh sa vào RBAC chi tiết.)

## C. Cần hedge khi viết
- "Thông thường authentication đến trước" (không "luôn").
- 401/403 mô tả theo RFC/MDN, nói "thường gặp"; thêm "một số hệ thống trả 404" nếu có chỗ, nếu không thì bỏ cả ý 404 chứ không nói sai.
- Số liệu 100% [S9]: nhóm được kiểm thử, không khái quát hoá.
- Demo là toy: không phải mô hình đầy đủ (không session, không HTTP thật). Mật khẩu plaintext chỉ trong toy; thực tế lưu hash (không có nguồn trong tập này; chỉ nói "dữ liệu giả", trỏ SEC-05).
- Không có nguồn khẳng định "kiểm quyền ở mọi tầng/hàm" ngoài "every request" [S5]; không nói rộng hơn.

## D. Ví dụ thực tế cho phần mở đầu
- Không tìm/kiểm vụ việc công khai nào trong lượt này -> không dùng vụ việc/công ty/CVE cụ thể (xem `sources.md`, mục Không tìm được nguồn).
- Hướng mở an toàn 1: demo toy ngay từ đầu: "An đăng nhập đúng, rồi đọc được ghi chú của Bình" (output thật [S10]).
- Hướng mở an toàn 2: số liệu OWASP Top 10:2025: Broken Access Control hạng 1 [S9] (hedge như mục C).
- Hook của brief "Đăng nhập thành công không có nghĩa là bạn được xem mọi thứ" được [S5] và [S10] chứng minh -> OK.

## E. Gợi ý snippet trên màn hình (ASCII, chia dòng ngắn; storyboard kiểm lại)
```
def get_doc(user, doc_id):
  doc = DOCS[doc_id]
  if user == doc["owner"]:
    return doc["text"]
  raise PermissionError
```
Chú ý: demo.py thật có thêm `admin`, `LookupError`; bản rút gọn trên hình phải được chạy lại thành file riêng nếu lên hình nguyên văn (luật: code trên màn hình phải chạy được). Nếu lên hình bản rút gọn, đề xuất tạo `code/snippet.py` ở bước script.

## F. An toàn (luật 9)
- Chỉ khái niệm + phòng thủ; không có bước tấn công, không URL/IP/hệ thống thật, không công ty. Không hướng dẫn "đổi id để đọc dữ liệu người khác" từng bước: chỉ nói lỗi "bản thiếu kiểm quyền".

## G. Thuật ngữ tiếng Anh sẽ xuất hiện trong lời đọc (cần dòng `pronunciation.tsv` + kiểm ASR `language="en"`)
Phải đọc theo tiếng Anh. Mức tin cậy ghi theo `series/tech-shorts/style.md` (đo 2026-12-07: authentication, authorization, password, token, session, cookie, hash, SQL, CSRF, XSS đạt khi để nguyên; HTTP viết liền, API, JWT, OWASP chưa ổn định).
| Thuật ngữ | Gợi ý | Ghi chú |
|---|---|---|
| authentication | giữ nguyên | đã đo ổn |
| authorization | giữ nguyên | đã đo ổn |
| login / log in | giữ nguyên | thử nếu nghe sai |
| user | giữ nguyên | |
| password | giữ nguyên | đã đo ổn |
| role | giữ nguyên | |
| admin | giữ nguyên | |
| owner | giữ nguyên | nếu nói "owner" |
| server | giữ nguyên | |
| client | giữ nguyên | nếu dùng |
| request | giữ nguyên | |
| HTTP | thử "H T T P" (tách chữ cái) | HTTP viết liền chưa ổn |
| Unauthorized | giữ nguyên, kiểm | có thể phải thử biến thể |
| Forbidden | giữ nguyên, kiểm | |
| 401 / 403 | VO đọc "bốn không một", "bốn không ba" (số tiếng Việt, qua `pronunciation.tsv`); KHÁC với tên "Unauthorized/Forbidden" tiếng Anh | quyết định ở script: hoặc đọc số theo Việt |
| deny by default | thử giữ nguyên | |
| least privilege | thử giữ nguyên | nếu dùng |
| OWASP | thử biến thể ("oh wasp", "O W A S P") | chưa ổn định |
| NIST | thử "nist" / "N I S T" | chưa đo |
| RFC | "R F C" | |
| IDOR | "I D O R" (tách chữ cái) | nếu nhắc |
| ID | "I D" | |
| client-side / UI | nếu dùng | |
| API | "A P I" | nếu dùng |
| AuthN / AuthZ | KHÔNG đưa vào lời đọc (khó đọc, không cần); nếu hiện trên hình thì chỉ chữ, không đọc | |
| WWW-Authenticate | không đọc | chỉ lên hình nếu cần |
