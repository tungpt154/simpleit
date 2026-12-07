# Script (vi) — Vì sao không nên để API Key trong frontend?

- **ID:** 2026-096-sec10-khong-de-api-key-trong-frontend
- **Phiên bản:** v1.1 (áp dụng minor m1–m6 của fact-check v1, gate đã passed)
- **Changelog v1.1:** m1 hook "ai mở trang cũng đọc được" → "người dùng của trang có thể đọc được" (VO + hình + hook #1); m2 nhịp 4 "Cách phổ biến" → "Một cách làm là", nhãn kiến trúc sang ASSUMPTION; m3 nhịp 6 thêm S3 vào nhãn, ghi chú storyboard không viết "dễ vượt", thẻ "key bí mật, quyền rộng" → "key bí mật, không được công khai"; m4 nhịp 7 tách dòng nguồn, "bản cũ có thể đã bị tải" ghi "suy luận"; m5 nhãn "Demo · Python 3" → "JavaScript minh hoạ (rút gọn)"; m6 sửa số đếm và cắt 2 cụm (xem cuối file). Không thêm khẳng định mới.
- **Số từ (VO):** **235 từ viết** (8 nhịp, chưa tính outro cố định; đếm theo khoảng trắng: 30 + 16 + 32 + 31 + 30 + 33 + 30 + 33; "OWASP", "ASVS", "JavaScript" tính 1 từ). Bản v1 ghi 243 nhưng thực đếm 257; v1.1 = 257 + 2 (m1) − 24 (cắt 2 cụm) = 235 → **Ước lượng:** ≈ 74–81 s VO, ≈ 3 s outro (ước theo tỉ lệ từ so với bản v1; chưa đo). Ít số, ít từ viết tắt, nhưng có JavaScript/API key/OWASP/ASVS. **Phải đo lại bằng TTS** (`scripts/tts/render.py --voice "Hải Đăng" --outro --verify 3`); mục tiêu VO ≤ 82 s, tổng ≤ 88 s. Mốc thời điểm cột 2 là ước lượng v1, cần dựng lại theo audio thật.
- **Ý chính:** Mã chạy ở phía người dùng thì được tải về máy họ, nên key bí mật không để trong frontend; để ở server (có kiểm quyền và giới hạn số lần gọi), hoặc dùng loại key thiết kế để công khai, quyền hẹp.
- **Style Lemo:** đề xuất `instruction-manual` theo brief (quyết sau script; phải khác các tập đã dùng).

## Phương án hook
1. "Trang web này gọi dịch vụ ngoài, và API key nằm ngay trong file JavaScript. Ví dụ giả định, key giả, nhưng người dùng của trang có thể đọc được." (hình: đoạn file JavaScript giả chứa `demo-key-7f3a9c21` hiện trọn từ frame đầu, kèm nhãn "Ví dụ giả định · key giả"; được chứng minh bằng demo [S15] và nguồn [S6, S7, S8])
2. "Mọi thứ trong code frontend đều nằm trên máy người dùng, kể cả API key." (đúng brief nhưng "mọi thứ" là khái quát rộng; phải hedge, và chưa có chữ/số cụ thể trong 3 s)
3. "Một dòng tìm kiếm đơn giản là lọc ra được API key trong file này. Vậy file này đã gửi gì cho người dùng?" (mở bằng câu hỏi nên chậm vào ý chính hơn)

**Chọn:** #1 — lý do: tình huống cụ thể (file có key) ngay 0–3 s, nói rõ giả định để không bị hiểu là vụ lộ thật, đúng một ý chính; mọi vế được demo [S15] và nguồn chứng minh. "Người dùng của trang có thể đọc được" (hedge nhẹ hơn "ai cũng") khớp demo: chuỗi trong file gửi tới trình duyệt là văn bản. Không số liệu, không vụ việc thật, không tên công ty.

## Kịch bản

| # | Thời điểm | VO (lời đọc) | On-screen (chữ/code) | Visual gợi ý | Nhãn |
|---|---|---|---|---|---|
| 1 | 0–7s | Trang web này gọi dịch vụ ngoài, và API key nằm ngay trong file JavaScript. Ví dụ giả định, key giả, nhưng người dùng của trang có thể đọc được. | Code BAD (xem mục Code): `const API_KEY =` / `"demo-key-7f3a9c21";` · nhãn "Ví dụ giả định · key giả" · "JavaScript minh hoạ (rút gọn)" · "Người dùng của trang có thể đọc file này" | Từ frame đầu thấy trọn thẻ file `app.js` (giả) và dòng key, cả hai mép, căn quanh x=540. Dòng key highlight. Không chip mã tập. Không cận cảnh cắt chữ. | FACT (suy luận từ S6, S7) · FACT [S15] · ví dụ giả định |
| 2 | 7–19s | Vì sao? Mã JavaScript chạy trên máy người dùng, nên trình duyệt phải tải nó về. | Code REGEX (xem mục Code) · kết quả `['demo-key-7f3a9c21']` · "Trình duyệt tải file JavaScript về máy" · "Network trong DevTools: xem request/response" · "Nguồn: MDN" | Mũi tên từ "server" sang "máy người dùng" mang file `app.js`. Thẻ regex chạy, kết quả hiện đúng chuỗi giả. Chip nhỏ "chỉ tìm tiền tố giả của bài này". Không tên phím tắt DevTools. Regex và dòng DevTools chỉ còn là chữ/hình (không còn VO đọc, đã cắt). Nhịp ngắn hơn nên có thể kéo giãn hình theo audio thật. | FACT [S6, S7, S8, S15]; "xem được JS" = ghép S6 + S7/S8 (suy luận hợp lý) |
| 3 | 19–30s | Theo tiêu chuẩn OWASP ASVS, key bí mật không được nằm trong mã nguồn hay file build. File JavaScript gửi cho người dùng thuộc nhóm đó, đây là suy luận của mình. | "OWASP ASVS 5.0.0, mục 13.3.1" · "Secret (gồm API key) không nằm trong mã nguồn hoặc build artifact" · "File JavaScript gửi đi = build artifact: suy luận" · "Tham khảo: MITRE CWE-798" | Thẻ trích dẫn ngắn, chữ lớn; dòng "suy luận" tách riêng, có nhãn chữ, không dựa vào màu. Không hiện nguyên văn tiếng Anh dài. | FACT [S2, S3] · ASSUMPTION (bundle = build artifact) |
| 4 | 30–42s | Một cách làm là để key ở server, ví dụ biến môi trường hoặc kho quản lý key. Trình duyệt chỉ gọi server của mình, server mới gọi dịch vụ ngoài. | Code GOOD (xem mục Code) · "Trình duyệt → server của mình → dịch vụ ngoài" · "Key chỉ ở server" · "Ví dụ: biến môi trường, kho quản lý secret" · "File mới: không còn key" | Sơ đồ 3 khối ngang/dọc đối xứng x=540: Trình duyệt, Server, Dịch vụ; khoá chỉ gắn ở khối Server. Hiện kết quả `[GOOD] key trong bundle: []`. Không nói "tốt nhất". | ASSUMPTION (cách làm suy ra từ S2, S3: "trình duyệt → server → dịch vụ"; không phải câu nguồn) · FACT [S15] (demo `[GOOD] key trong bundle: []`) |
| 5 | 42–53s | Nhưng server đó cũng phải kiểm tra quyền và giới hạn số lần gọi. Nếu không, người lạ vẫn có thể gọi server của bạn và dùng hết hạn mức. | "Server cũng cần: kiểm tra quyền + giới hạn số lần gọi" · `[200, 200, 200, 429]` · "Giới hạn 3 lần/client (ví dụ giả định)" · "Nguồn: OWASP" | Dãy 4 lần gọi liên tiếp, lần 4 hiện 429 kèm chữ "bị từ chối". Chú thích nhỏ: request từ trình duyệt tới server vẫn xem được. | FACT [S9, S10, S11, S15] |
| 6 | 53–63s | Một số dịch vụ có loại key thiết kế để công khai, quyền rất hẹp. Hãy đọc tài liệu của dịch vụ. Giới hạn phạm vi cũng không phải bảo vệ tuyệt đối. | "Một số dịch vụ: key công khai, quyền hẹp" · "Đọc tài liệu của dịch vụ" · "Giới hạn ≠ bảo vệ tuyệt đối" · "Key bí mật (secret) thì không" | Hai thẻ cạnh nhau: "key công khai, quyền hẹp" và "key bí mật, không được công khai"; nhãn chữ thay cho màu. Không tên nhà cung cấp, không logo. Không viết "dễ vượt" lên hình (S13 chỉ nói hạn chế theo app Android/iOS). | FACT [S12, S13, S3] |
| 7 | 63–72s | Lỡ lộ rồi thì sao? Xoá key khỏi mã chưa chắc đủ, vì bản cũ có thể đã bị tải về. Nên thu hồi key cũ và tạo key mới. | "Xoá khỏi mã chưa chắc đủ" · "Bản cũ có thể đã bị tải (suy luận)" · "Thu hồi key cũ → tạo key mới" · "Thu hồi: OWASP" · "Commit còn truy cập được: GitHub Docs" | Hai bước: file mới đã sạch nhưng bản cũ vẫn ở máy người đã tải (✗ có nhãn chữ "suy luận"); sau đó "thu hồi + key mới" (✓ có nhãn chữ). Dòng nguồn tách: "Nguồn: OWASP" cho thu hồi; "GitHub Docs" chỉ đặt cạnh ý commit/lịch sử còn truy cập được, không đặt cạnh "bản cũ bị tải". | FACT [S1, S14] (thu hồi; commit còn truy cập được) · ASSUMPTION (bản cũ có thể đã bị tải, suy luận) |
| 8 | 72–82s | Tóm lại: key bí mật ở server, không nằm trong file gửi cho người dùng. Theo mình, trước khi dán key vào mã, hãy hỏi: key này có được phép công khai không? | "Key bí mật → server" · "Không nằm trong file gửi cho người dùng" · "Theo mình: key này có được phép công khai không?" · "Ví dụ giả định, key giả" | Hai dòng chốt đối xứng x=540. Dòng quan điểm hiện riêng bên dưới, tách khỏi phần sự thật. Sau đó outro cố định tự nối (không viết). | FACT [S2, S3] · OPINION |

Nhãn: `FACT [S#]` · `OPINION` · `EXPERIENCE` · `ASSUMPTION` · `[UNVERIFIED]` (phải xử lý trước fact-check)

Không có `[UNVERIFIED]` trong script. Không có `EXPERIENCE` (không có câu chuyện kinh nghiệm, không có PII). Đếm từ theo nhịp (VO): 30 + 16 + 32 + 31 + 30 + 33 + 30 + 33 = **235** (đếm theo khoảng trắng; "OWASP", "ASVS", "JavaScript" tính 1 từ).

## Code trên màn hình
Mọi dòng ≤ 27 ký tự, lấy đúng từ mảng `ON_SCREEN_*` trong `research/code/demo.py`. Đoạn BAD/GOOD là JavaScript/mã minh hoạ rút gọn (chuỗi trong demo Python), không phải code Python chạy trực tiếp; hình ghi "JavaScript minh hoạ (rút gọn)" (BAD) và "minh hoạ rút gọn" (GOOD). Chỉ phần kết quả `[...]` là output thật. Bản chạy được: `research/code/demo.py`, output thật: `research/code/output.txt` (Python 3.9.6). Mọi key là GIẢ (ví dụ giả định); hình phải có nhãn "Ví dụ giả định · key giả".

BAD (nhịp 1):
```text
const API_KEY =
  "demo-key-7f3a9c21";
fetch(url, {headers: {
  Authorization:
    "Bearer " + API_KEY
}});
```
REGEX (nhịp 2), kết quả thật: `['demo-key-7f3a9c21']`:
```text
import re
re.findall(
  r"demo-key-[0-9a-f]{8}",
  bundle)
```
GOOD (nhịp 4), kết quả thật `[GOOD] key trong bundle: []`:
```text
key = os.environ[
  "DEMO_API_KEY"]
up = call(key, question)
return up["answer"]
```
Nhịp 5, kết quả thật: `[200, 200, 200, 429]` (4 lần gọi liên tiếp của một client, giới hạn 3 lần trong demo). Các mảng `ON_SCREEN_*` là mảnh minh hoạ để hiển thị, không chạy riêng; `call(...)` là rút gọn của `fake_upstream` trong `demo.py` (ghi chú "minh hoạ rút gọn" trên hình nếu cần). Regex chỉ khớp tiền tố giả `demo-key-`; không hiện regex tổng quát săn key.

## Takeaway (1 câu)
Key bí mật nằm ở server, không nằm trong file gửi cho người dùng; trước khi để key ở frontend, hỏi xem đó có phải loại key được phép công khai không.

## Phát âm tiếng Anh (cho `pronunciation.tsv`, VO giữ chữ Latin, không phiên âm Việt)
Thuật ngữ tiếng Anh trong cột VO (đã cố giảm: dùng "mã", "trình duyệt", "yêu cầu mạng", "giới hạn số lần gọi", "kho quản lý key", "thu hồi"):

| Thuật ngữ trong VO | Cách đọc chuẩn | Ghi chú cho TTS |
|---|---|---|
| API key | "A P I key" (key = /kiː/ "kee") | style.md: `API` viết liền không ổn định, thử `A P I`; kiểm "key" không thành "kê" |
| JavaScript | "JAH-vuh-script" | xuất hiện nhịp 1, 2, 3 |
| file | "fail" /faɪl/ | từ mượn rất phổ biến; kiểm ASR, thử `file` vs biến thể |
| dev | "dev" /dɛv/ | v1.1: câu VO "công cụ dev của trình duyệt" đã cắt; "DevTools" chỉ còn trên hình, không đọc |
| server | "SUR-ver" | nhịp 4, 5, 8 |
| OWASP | "OH-wasp" | style.md: không ổn định; thử `OWASP`, `oh wasp`, `O W A S P` |
| ASVS | "A S V S" | tên chữ cái |
| build | "bild" /bɪld/ | "file build" |
| key | /kiː/ | xuất hiện nhiều lần; cùng vấn đề với API key |
| code (nếu còn) | — | VO đã dùng "mã", không dùng "code" |

Số trong VO: không có; "13.3.1", "5.0.0", "429" chỉ nằm trên hình. Nếu VO đọc "mục 13.3.1" thì không có, VO nhịp 3 chỉ nói "theo tiêu chuẩn OWASP ASVS". Chữ chỉ trên hình, không đọc: DevTools, Network, request/response, regex, bundle, secret, build artifact, os.environ, Authorization, Bearer, CWE-798, Python 3, 200/429.

## Ghi chú cho storyboard (v1.1)
- Nhịp 6: thẻ "key bí mật, quyền rộng" ĐỔI thành "key bí mật, không được công khai" (Stripe có restricted key nên "quyền rộng" là khái quát không có nguồn); không viết "dễ vượt".
- Nhịp 7: tách dòng nguồn ("Thu hồi: OWASP"; "GitHub Docs" chỉ cạnh ý commit còn truy cập được); "Bản cũ có thể đã bị tải" kèm chữ "suy luận".
- Nhịp 1: nhãn "JavaScript minh hoạ (rút gọn)" thay "Demo · Python 3". Nhịp 2: dòng regex/DevTools chỉ còn là chữ, không còn VO.

## Ghi chú cho fact-checker
- **Nhắc: S1, S2, S3, S5–S9, S11–S14 là trích dẫn từ bản fetch/tóm tắt, cần MỞ LẠI và so từng chữ**; S15 là output chạy thật (chạy lại `python3 research/code/demo.py`). S4 (CWE-540) và CVE trong đó không dùng.
- Chỗ đã đơn giản hoá / suy luận:
  - **"Ai mở trang cũng đọc được" (nhịp 1) và "Mã JavaScript chạy trên máy người dùng, nên trình duyệt phải tải nó về" (nhịp 2):** không có MỘT câu nguồn nói thẳng "JS xem được". Ghép từ S6 (trình duyệt gửi request tải file JS), S5 (client-side code chạy trong trình duyệt), S7/S8 (công cụ dev xem tài nguyên gồm JavaScript, header, nội dung). Đây là suy luận hợp lý từ hai nguồn A, đã ghi trong notes. Không nói về minify/source map/obfuscation. v1.1 đã đổi thành "người dùng của trang có thể đọc được" (m1).
  - **"Công cụ dev của trình duyệt cũng cho xem các yêu cầu mạng" (nhịp 2):** S7 ("examine the network requests and responses"), S8. Trên hình ghi "Network trong DevTools"; không phím tắt.
  - **"Theo tiêu chuẩn OWASP ASVS, key bí mật không được nằm trong mã nguồn hay file build" (nhịp 3):** ASVS 5.0.0 13.3.1 [S2]: "Secrets must not be included in application source code or included in build artifacts", API keys nằm trong danh sách ví dụ. ASVS nói "backend secrets"; VO nói "key bí mật". **"File JavaScript gửi cho người dùng thuộc nhóm đó" là suy luận của người viết** (ASVS không nói "bundle"), VO đã ghi "đây là suy luận của mình", nhãn ASSUMPTION. Brief gốc muốn "OWASP Secrets Management Cheat Sheet"; notes đã chỉnh (cheat sheet không có câu về frontend). CWE-798 [S3] chỉ nằm ở hình ("tham khảo"); CWE nói "password"/"binary", áp cho key trong JS là suy luận, VO không trích CWE.
  - **"Một cách làm là để key ở server" (nhịp 4; v1.1, trước là "Cách phổ biến", m2):** "dựng server/proxy giữ key" là cách thực hành suy ra từ S2 (backend secrets) và S3 (mitigation front-end ↔ back-end); không có câu nguồn nói "hãy dựng proxy". VO nói "một cách làm", không "OWASP bắt buộc", không nói mức độ phổ biến. "ví dụ biến môi trường hoặc kho quản lý key": không khẳng định env var là tốt nhất; S1 §5.1 nói env var "not recommended unless the other methods are not possible" (ngữ cảnh Docker), S2 nói "secrets management solution, such as a key vault". Demo dùng `os.environ` cho đơn giản, đã ghi.
  - **"Server cũng phải kiểm tra quyền và giới hạn số lần gọi; người lạ vẫn có thể gọi server và dùng hết hạn mức" (nhịp 5):** kiểm quyền ở server: S9; giới hạn tốc độ: S10 (2.4.1, nhắc "quota exhaustion", "overuse of costly resources"), S11 (API4:2023). "Người lạ vẫn có thể gọi server của bạn": suy luận từ việc request từ trình duyệt xem được [S7, S8] và proxy không tự có xác thực; notes mục 3.3 nêu. "Hạn mức" = quota, dịch gần. Demo [200, 200, 200, 429] với giới hạn 3 lần/client là **ví dụ giả định**, không phải khuyến nghị con số.
  - **"Một số dịch vụ có loại key thiết kế để công khai, quyền rất hẹp" (nhịp 6):** S12 (một nhà cung cấp tự tài liệu hoá) và S13 (key phải có giới hạn; "Bypassing this restriction is straightforward" cho hạn chế app). VO cố ý KHÔNG nêu tên nhà cung cấp, KHÔNG nói "mọi dịch vụ". "Giới hạn phạm vi không phải bảo vệ tuyệt đối" dựa S13 (sắc thái); S13 nói về hạn chế theo app, đã khái quát nhẹ thành "giới hạn phạm vi"; v1.1 thêm S3 (CWE-798, "none are complete") vào nhãn; hình không viết "dễ vượt" (m3).
  - **"Xoá key khỏi mã chưa chắc đủ, vì bản cũ có thể đã bị tải về; thu hồi key cũ và tạo key mới" (nhịp 7):** thu hồi: S1 §9.2 ("exposed should undergo immediate revocation"), S14 ("first revoke or rotate the secret"; viết lại lịch sử git chưa đủ). "Bản cũ có thể đã bị tải về" là suy luận (S14 nói về commit còn truy cập được), VO dùng "chưa chắc", "có thể".
  - **Nhịp 8:** "Theo mình…" là OPINION, hiện "Theo mình" trên hình. Câu "key bí mật ở server" là tóm tắt phần FACT; không khẳng định "mọi API key đều không được ở frontend" (đã tách bằng nhịp 6).
- Cả video không nói: vụ lộ key có thật, thống kê, CVE, tên công ty/nhà cung cấp/framework, "obfuscation/mã hoá key thì an toàn", cách tìm key trên site thật. Key `demo-key-7f3a9c21`, `demo-key-5b8e0d44` là GIẢ; hình ghi "Ví dụ giả định · key giả".
- Chỗ chưa chắc / ngoài nguồn:
  - Phát âm: xem bảng trên; `OWASP`, `API` (A P I), `JavaScript`, `key`, `file`, `dev`, `build` cần kiểm ASR `language="en"`; người nghe là phán quyết cuối.
  - Chữ mới trên hình do storyboard thêm (nhãn "Ví dụ giả định · key giả", "JavaScript minh hoạ (rút gọn)" (thay "Demo · Python 3"), "Người dùng của trang có thể đọc file này", "suy luận" ở nhịp 7, "chỉ tìm tiền tố giả của bài này", "Giới hạn ≠ bảo vệ tuyệt đối") phải qua delta fact-check. Hình `Authorization: "Bearer " + API_KEY` là dạng header phổ biến trong ví dụ giả; không nêu nhà cung cấp.
  - Python 3.9.6 là bản đã chạy; VO/hình không nêu số phiên bản (nếu hình ghi thì phải đúng).
  - **ĐÃ CẮT ở v1.1 (m6, cho fact-checker ghi nhận; chỉ xoá, không thêm khẳng định):** (1) nhịp 2: "Công cụ dev của trình duyệt cũng cho xem các yêu cầu mạng." (13 từ; vẫn còn trên hình "Network trong DevTools: xem request/response", nguồn S7/S8, nên khẳng định này chỉ còn dạng chữ); (2) nhịp 2: "Một dòng tìm theo mẫu là lọc ra key giả này." (11 từ; regex và kết quả `['demo-key-7f3a9c21']` vẫn trên hình, S15). Tổng −24 từ.
  - **Chưa cắt (dự phòng nếu TTS đo vẫn > 82 s):** (3) "ví dụ biến môi trường hoặc kho quản lý key" (4) "Hãy đọc tài liệu của dịch vụ." Không cắt các hedge ("suy luận của mình", "chưa chắc", "có thể", "không phải bảo vệ tuyệt đối", "Ví dụ giả định, key giả").
  - Nội dung bảo mật: chỉ giáo dục & phòng thủ; không hướng dẫn tìm key trên site thật; regex chỉ khớp tiền tố giả; không PII, không credentials thật.
