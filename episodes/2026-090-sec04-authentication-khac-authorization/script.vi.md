# Script (vi) — Authentication khác Authorization thế nào?

- **ID:** 2026-090-sec04-authentication-khac-authorization
- **Phiên bản:** v1.1 (2026-12-07; áp dụng 4 minor của fact-check, xem fact-check.md mục "Đã áp dụng")
- **Số từ (VO):** ≈ 252 từ viết (9 nhịp; chưa tính outro cố định), trong đó 6 con số (401, 403, 404, 1, 10, 2025) và các từ tiếng Anh/viết tắt → **Ước lượng:** ≈ 80–88 s VO (252 từ ≈ 66 s + ≈ 6 số × 2–3 s + thuật ngữ Anh đọc chậm); mục tiêu ≤ 82 s, tổng cả outro ≤ 88 s. **Phải đo lại bằng TTS thật** (`render.py --verify 3`). Nếu vượt: cắt nhịp 8 trước (xem Ghi chú).
- **Ý chính:** Authentication xác định bạn là ai; authorization xác định bạn được phép làm gì. Đăng nhập đúng chưa có nghĩa là được xem mọi thứ, nên server phải kiểm quyền trên từng tài liệu.
- **Style Lemo:** `briefing-board` (ứng viên theo brief; chốt ở treatment).

## Phương án hook
1. "An đăng nhập đúng password, rồi vẫn đọc được ghi chú của Bình." (kết quả cụ thể ngay giây đầu; được demo `get_doc_sai` chứng minh, ghi rõ dữ liệu giả)
2. "Đăng nhập thành công không có nghĩa là bạn được xem mọi thứ." (câu của brief; có nguồn S5 nhưng trừu tượng hơn, không có ví dụ trong 3 giây đầu)
3. "Server biết bạn là ai. Nhưng bạn được làm gì thì sao?" (câu hỏi; ít chứng minh trực tiếp bằng demo hơn)

**Chọn:** #1, nối ngay câu #2 làm ý chính. Lý do: ví dụ cụ thể trong 3 giây đầu, mọi vế được `snippet.py` và S5 chứng minh. Không bịa vụ việc; nói rõ là demo dữ liệu giả để không gây hiểu nhầm là sự cố thật.

## Kịch bản

| # | Thời điểm | VO (lời đọc) | On-screen (chữ/code) | Visual gợi ý | Nhãn |
|---|---|---|---|---|---|
| 1 | 0–8s | An đăng nhập đúng password, rồi vẫn đọc được ghi chú của Bình. Đây là demo dữ liệu giả, cho thấy authentication khác authorization. | "Demo · dữ liệu giả" · `login an -> ('an', 'user')` · `get_doc_sai(an,2) -> ghi chu Binh` | Từ frame đầu thấy trọn cả hai dòng output (cả hai mép), căn x=540. Tiêu đề "Authentication ≠ Authorization". | ASSUMPTION (demo giả định) · FACT [S5] |
| 2 | 8–21s | Authentication trả lời câu hỏi: bạn là ai. Ví dụ, password đúng giúp xác minh danh tính. Authorization trả lời câu hỏi khác: bạn được phép làm gì. Thông thường, authentication đến trước, rồi mới tới authorization. | Hai thẻ: "Authentication: bạn là ai?" · "Authorization: bạn được làm gì?" · mũi tên thông thường thứ tự 1 → 2 (nhãn "thông thường") | Hai thẻ đối xứng quanh x=540, mũi tên giữa. Nguồn nhỏ "NIST · OWASP". | FACT [S6, S7, S8, S5] |
| 3 | 21–27s | Hàm login nhận tên và password. Đúng thì trả về user, sai thì trả None. | code `login` (≤ 8 dòng, ≤ 27 ký tự/dòng, trích `snippet.py`) · "Dữ liệu giả · password plain text chỉ vì là đồ chơi" | Hiện hàm `login`; kết quả `('an','user')` và `None` lấy từ output chạy thật (`login an -> ('an', 'user')`, `login an, sai pw -> None`). | FACT [S6] (định nghĩa) · ASSUMPTION (toy) |
| 4 | 27–36s | Bản đầu chỉ cần có user là trả về tài liệu bất kỳ. An đăng nhập đúng, nên đọc được tài liệu của Bình. | code `get_doc_sai` (3 dòng) · output `ghi chu Binh` · nhãn ✗ "thiếu kiểm quyền" | Highlight dòng `return DOCS[i][1]`; dấu ✗ (không dựa vào màu). | ASSUMPTION (toy) · FACT [S5] |
| 5 | 36–50s | Bản sửa kiểm tra từng tài liệu: chỉ owner hoặc admin mới được đọc, còn lại bị từ chối. Đó là deny by default. | code `get_doc` (≤ 8 dòng, trích `snippet.py`) · `PermissionError` · "deny by default" · nguồn "OWASP" | Highlight điều kiện owner / admin và `raise PermissionError`. Dấu ✓. Quy tắc owner/admin là của demo, ghi "quy tắc của demo". | FACT [S5, S9] · ASSUMPTION (quy tắc owner/admin là của demo) |
| 6 | 50–64s | Trên HTTP, 401 nghĩa là thiếu hoặc sai thông tin xác thực. 403 nghĩa là server hiểu request nhưng từ chối, thường gặp khi đã đăng nhập mà không đủ quyền. Một số hệ thống trả 404 để giấu sự tồn tại của tài liệu. | `handle sai pw -> 401` · `handle an, doc 2 -> 403` · "401: chưa xác thực được" · "403: đã hiểu, từ chối" | Hai dòng output từ `snippet.py`, hai nhãn đối xứng. 404 chỉ nói, không lên hình (snippet không có nhánh 404). | FACT [S1, S2, S3, S4] |
| 7 | 64–73s | Kiểm quyền phải làm ở server, trên mỗi request. Ẩn nút trên giao diện chỉ giúp trải nghiệm tốt hơn. Nó không được là thứ quyết định ai được truy cập, vì phía client dễ bị vượt qua. | "Kiểm quyền ở server · mỗi request" · "Ẩn nút = chỉ cải thiện UX · không được là thứ quyết định · client dễ bị vượt qua" | Nút "Xem" bị xoá trên giao diện giả nhưng request vẫn đi tới server (sơ đồ khối, không có URL/hệ thống thật). | FACT [S5] |
| 8 | 73–79s | Broken Access Control xếp số 1 trong OWASP Top 10 bản 2025. | "OWASP Top 10:2025 · A01 Broken Access Control · hạng 1" | Thẻ số liệu một dòng. Không hiện "100%". | FACT [S9] |
| 9 | 79–88s | Tóm lại: authentication là bạn là ai, authorization là bạn được làm gì. Theo mình, mỗi lần đọc dữ liệu, hãy tự hỏi: user này có quyền với tài liệu này không? | "Authentication: bạn là ai" · "Authorization: bạn được làm gì" · "Theo mình: mỗi lần đọc dữ liệu, hỏi 'user này có quyền không?'" | Hai dòng định nghĩa đối xứng x=540; nhãn quan điểm hiện riêng bên dưới. Sau đó outro cố định tự nối (không viết). | FACT [S6, S8] · OPINION |

Nhãn: `FACT [S#]` · `OPINION` · `EXPERIENCE` · `ASSUMPTION` · `[UNVERIFIED]` (không có mục `[UNVERIFIED]` trong script này)

Đếm từ theo nhịp (VO): 25 + 37 + 15 + 22 + 24 + 44 + 26 + 18 + 37 = **248–252** (đếm tay theo dấu cách, chưa tính outro).

## Code trên màn hình
Mọi dòng ≤ 27 ký tự, lấy từ `research/code/snippet.py` (bản chạy được, có assert; **phải chạy lại và lưu `research/code/snippet-output.txt` ở bước fact-check**, xem Ghi chú). Chữ output trên hình chỉ lấy từ chính file này.
```text
def login(name, pw):
  u = USERS.get(name)
  if u and u[0] == pw:
    return (name, u[1])
  return None
```
```text
def get_doc_sai(user, i):
  return DOCS[i][1]
```
```text
def get_doc(user, i):
  owner, text = DOCS[i]
  if user[0] == owner:
    return text
  if user[1] == "admin":
    return text
  raise PermissionError
```

## Takeaway (1 câu)
Authentication cho biết bạn là ai; authorization quyết định bạn được làm gì, và phải kiểm ở server trên từng tài liệu.

## Ghi chú cho fact-checker
- **Chưa chạy được snippet:** `research/code/snippet.py` do scriptwriter viết, chưa được chạy trong lượt này (không có quyền chạy lệnh). Cần chạy `python3 snippet.py`, xác nhận assert pass và các dòng output khớp chữ trên hình (`login an -> ('an', 'user')` cách dòng khoảng trắng có thể khác; storyboard phải lấy đúng từ output thật, không gõ tay).
- Nhịp 1, 4: "đọc được ghi chú của Bình" chỉ đúng với `get_doc_sai` trong toy; nhãn "dữ liệu giả" bắt buộc. Câu "cho thấy authentication khác authorization" là diễn giải của demo, nền là [S5, S7, S8].
- Nhịp 2: "Thông thường, authentication đến trước" theo hedge "often as a prerequisite" [S7]; không nói "luôn". "Password đúng giúp xác minh danh tính" khớp [S6] (password là authenticator).
- Nhịp 5: "chỉ owner hoặc admin" là quy tắc của demo (ASSUMPTION), không phải khuyến nghị chung; "deny by default" [S5, S9]. Không nói RBAC.
- Nhịp 6: 401 = "lacks valid authentication credentials" [S1 §15.5.2, S2] (gồm cả trường hợp credentials gửi lên bị từ chối, nên nói "thiếu hoặc sai"); 403 = "understood but refuses" [S1 §15.5.4, S3]; "thường gặp khi đã đăng nhập mà không đủ quyền" theo [S2, S3, S4], là mô tả thường gặp, không phải định nghĩa độc quyền. VO không nói "không đủ quyền thì chắc chắn 403"; câu về 404 theo [S1 §15.5.4, S3, S4]. Không nhắc `WWW-Authenticate`. Không nói "tên Unauthorized gây hiểu nhầm" và không có nhãn OPINION nào về việc này (đã bỏ hẳn). Lưu ý: toy `handle` trong `demo.py` có nhánh 404, `snippet.py` thì không; 404 chỉ nói, không lên hình.
- Nhịp 7: "ẩn nút chỉ giúp trải nghiệm tốt hơn, không phải kiểm soát truy cập" là suy ra trực tiếp từ [S5] ("never rely on client-side access control checks", "never be the decisive factor"); đề nghị kiểm có đủ sát không. "Trên mỗi request" theo [S5] "on every request"; không nói rộng hơn.
- Nhịp 8: chỉ nói hạng 1 của A01 trong OWASP Top 10:2025 [S9]; số 100% không dùng. Cắt nhịp này đầu tiên nếu TTS vượt thời lượng (xoá nguyên nhịp, không sửa khẳng định khác); phải ghi vào `fact-check.md`.
- Nhịp 9: "Theo mình…" là OPINION, trên hình cũng ghi "Theo mình". Câu định nghĩa lặp lại nhịp 2.
- Đã chủ động bỏ: IDOR (không nhắc), OAuth/JWT/MFA/RBAC, `WWW-Authenticate`, tên header `Authorization`, số liệu 100%, vụ việc/công ty/CVE thật, hash (chỉ ghi "plain text chỉ vì đồ chơi" trên hình ở nhịp 3).
- Thuật ngữ cho `pronunciation.tsv` và kiểm ASR `language="en"`: authentication, authorization, password, login, user, None, owner, admin, deny by default, server, request, HTTP (thử "H T T P"), OWASP (thử biến thể), Broken Access Control, Top. Số 401, 403, 404, 1, 10, 2025 đọc theo tiếng Việt qua `pronunciation.tsv`. "None" cần kiểm (nghe "nờn"/"non"). Không đọc AuthN/AuthZ.
- **Lưu ý cho storyboard (v1.1):** output thật có khoảng trắng canh lề (`login an        ->`, `handle an, doc 2-> 403`); trên hình được chuẩn hoá khoảng trắng, nội dung không đổi. Dòng `get_doc_sai(an,2) -> ghi chu Binh` dài 33 ký tự (> 27): phải kiểm vừa khung, thấy trọn hai mép.
- Nhịp 7 (v1.1): theo S5 "never be the decisive factor", "easy to bypass".
- Thời lượng chưa đo; ước lượng ở đầu file chỉ là dự đoán.
