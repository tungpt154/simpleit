# Fact-check — 2026-050-ds50-so-ra-vao-bi-sua

## Kiểm lại độc lập v2.2 — 2026-11-09

- **Script đã kiểm:** `script.vi.md` (v2.2, concept xóm 2026-11-03)
- **Người/agent kiểm:** fact-checker (độc lập)
- **Ngày:** 2026-11-09
- **Kết quả hiện hành: passed** (0 blocker · 0 major · 2 minor, không chặn storyboard)

Phạm vi vòng này: script đổi ngày 2026-11-03 (bỏ mốc dân số / "thị trấn", "làng Lụa" → "xóm Lụa", teaser "cổng thị trấn" → "cổng Đình Sinh"). Tự mở lại nguồn gốc dùng trên video; chạy lại demo; đối chiếu liên tục với ds49 v1.3 và ds51 v2.3. Không sửa `script.vi.md`.

### VO / chữ trên màn hình đã đổi (so với v2.1 đã pass)

| Vị trí | Trước (v2.1, lịch sử) | Nay (v2.2) | Verdict |
|---|---|---|---|
| Nhịp 2 VO | "Thị trấn Đình Sinh, năm ấy có mười bảy nghìn người. Sổ ra vào kho cũng là sổ trực…" | "Sổ ra vào kho cũng là sổ trực: ai vào, lấy gì, lúc nào." | **Đạt.** Bỏ từ cấm mùa 2 ("thị trấn") và mọi số dân (`season-2.md` §1). Nhịp 2 vẫn nói tình hình hiện tại (bible §6 + season-2 §1). |
| Nhịp 2 on-screen | Cartouche có mốc dân số | `Sổ ra vào = một loại sổ trực: ai · lấy gì · lúc nào` | **Đạt.** Không còn số dân. Ánh xạ AU-3 / ds29 giữ nguyên. |
| Nhịp 6 VO + on-screen + visual | "làng Lụa" | "xóm Lụa"; visual "qua cánh đồng sang xóm Lụa" | **Đạt.** Đúng tên và địa lý season-2 §3 (xóm Lụa bên kia cánh đồng). Không gọi xóm là làng. Người ngoài chỉ giữ mảnh giấy mã, khớp bảng ẩn dụ season-2 §5. |
| Nhịp 10, 12, 13 visual | "làng Lụa" | "xóm Lụa" | **Đạt.** Chỉ đổi tên; khẳng định kỹ thuật (mốc ngoài, so mã, tự kiểm ĐÚNG) không đổi. |
| Nhịp 14 visual | "cổng thị trấn" | "trạm ở cổng Đình Sinh (ds36)" | **Đạt.** Khớp hook ds51 v2.3 (ông Cổng soi thẻ ở trạm cổng xóm Chợ / cổng Đình Sinh). |

Grep toàn bộ `script.vi.md` (kể cả cột VO/on-screen hiện hành): 0 lần "thị trấn", "vùng Đình Sinh", "cả vùng", "làng Lụa", "làng bên/làng khác" cho các xóm, "Trong phần mềm". Chữ "làng" còn ở nhịp 12 ("Khác với làng") — câu bắt buộc bible §5/§6 — và ở changelog lịch sử. "con ấn đỏ" không phải "dấu" cho hash.

### Nguồn gốc (tự mở lại 2026-11-09)

Tải về thư mục tạm riêng: FIPS 180-4, Schneier & Kelsey 1999, Crosby & Wallach 2009, SP 800-92 (2006), catalog OSCAL SP 800-53 Rev.5. Khớp vòng 2026-11-01:

- **S4 AU-3:** What / When / Where / Source / Outcome / Identity. Nhịp 7 rút còn `ai · làm gì · lúc nào · kết quả` = lược Where/Source, không thành sai.
- **S4 AU-9(1)/(2)/(4), AC-5:** write-once media; repository trên hệ thống khác về vật lý; privileged subject có thể sửa bản ghi; AC-5 mới có chữ "separation of duties" (AU-9(4) không dùng chữ đó). Nhịp 8 dẫn cả AU-9(4) và AC-5: đúng.
- **S5 §1, §3, §5:** "not a system to prevent… detect such manipulations after the fact"; `Yj = hash(…)`; dẫn [HS91] (không phát minh hash chain); "Audit logs are useless unless someone reads them"; write-only hardware.
- **S6 §1, §2, §2.2:** "Tamper-evidence requires auditing"; "rolling back the log, creating a new fork"; gửi commitment cho auditor / công bố.
- **S9:** hash không khoá; muốn thành kiểm chứng thì dùng cùng chữ ký hoặc MAC. SHA-256 = 256 bit (không còn trên màn hình v2 — đúng F5).
- **S1 §5.1.3:** "users should have append-only privileges".

Không có khẳng định kỹ thuật mới trong v2.2. Các FACT nhịp 7–12 vẫn **verified**.

### Code

`python3 -I research/code/hash_chain_demo.py | diff output.txt -` → **giống hệt** (exit 0). Mã trên màn hình khớp kịch bản 0 / 2: `33e264a2 → a2aab424 → a9fbc78c → c351df0e`; sau tính lại `f16b2c71` ≠ `c351df0e`. Ô log vẫn **không** hiện trường `ai` (F7).

### Độ dài

Lệnh bible §6 nguyên văn, locale mặc định, trong thư mục tập: **313** ≤ 330. Khớp header v2.2. N1 (v2 ghi "ước tính 326") **resolved**.

### Liên tục ds49 → ds50 → ds51

- **ds49 v1.3 nhịp 16:** "sổ ra vào kho tuần trước đã bị chính người vào kho sửa"; visual trang sổ **sạch**, không mặt, không cách sửa. Khớp hook ds50 ("trang nào cũng sạch") và nhịp 3 (người lạ vào kho tự sửa trang mình thành một bao). "Người vào kho" ≠ nhân vật cố định; ds49 không nêu tên.
- **ds51 v2.3 hook / nhịp 3–4:** cổng soi thẻ kỹ; trong luỹ thì kho/phường chỉ tra **tên tự xưng**; người lạ **đã ở** trong luỹ, không vẽ cách vào. Teaser ds50 "kho chỉ hỏi tên" + visual không vẽ thẻ của người lạ: **khớp**, để ds51 tự mở thẻ ghi tên không khớp lời xưng.
- Ghi chú script ds50 vẫn viết "ds49 chưa có script" — lệch thực tế repo (X1).

### ⚠ tập 50 (season-2 §2.5)

| ⚠ | Kết quả vòng này |
|---|---|
| tamper-evident ≠ tamper-proof | **Đạt** — VO nhịp 11 + on-screen; không vẽ ổ khoá. |
| Cần mốc ngoài **và** người thật sự so | **Đạt** — VO nhịp 6, visual xóm Lụa so mảnh giấy. |
| Mốc chỉ che mục **trước** lần gửi | **Đạt** — đã vào VO nhịp 10 (F5). |
| Không nói S&K phát minh; không gắn "witness"/RFC 9162 | **Đạt.** |
| Hash = "mã tóm tắt", không "dấu" | **Đạt.** |
| Khác ds41 | **Đạt** — "chỉ ghi thêm" là quyền ghi, không giảng event sourcing. |

### Minor (không chặn storyboard)

| # | Mức độ | Vị trí | Vấn đề | Đề xuất (scriptwriter quyết) |
|---|---|---|---|---|
| X1 | minor | Ghi chú cho fact-checker | Vẫn viết "ds49 chưa có script". Nay đã có ds49 v1.3; teaser khớp hook. | Đổi thành: đã đối chiếu ds49 v1.3 nhịp 16 — khớp. |
| X2 | minor | Header / TTS | Header đã đúng 313. Thuật ngữ Anh **đọc thành tiếng** chưa có trong `series/dinh-sinh/pronunciation.tsv`. | Thêm trước khi thu VO: `audit log`, `hash chain`. On-screen (nếu TTS đọc chữ màn hình): `append-only`, `separation of duties`, `tamper-evident`, `tamper-proof`. `hash` và `log` đã có. |

Không có blocker/major. Khẳng định kỹ thuật không đổi so với re-check v2 (passed). Concept xóm áp đúng trên các câu đã đổi. QA vẫn phải bấm giờ Thanh Bình và thu lại VO các nhịp đã đổi (2, 6) cùng chữ "xóm Lụa" nếu bản thu cũ còn "làng Lụa".

> **Ghi chú 2026-11-03 (concept xóm):** các trích dẫn VO/tên cũ bên dưới (thị trấn, mốc dân số, "làng Lụa"...) là lịch sử của lần kiểm trước; script đã đổi (xem "Lịch sử sửa" trong `script.vi.md`). Đã kiểm lại 2026-11-09 (mục trên).

- **Script đã kiểm:** script.vi.md (v1)
- **Người/agent kiểm:** fact-checker (độc lập)
- **Ngày:** 2026-11-01
- **Kết quả:** v1 **failed** (0 blocker · 1 major · 7 minor) → re-check v2 **passed** (0 blocker · 0 major · 1 minor)

Phương pháp: tự tải lại và đọc nguồn gốc, không dựa vào tóm tắt của researcher.
- **S4** (SP 800-53 Rev.5): tải lại catalog OSCAL JSON chính thức từ `usnistgov/oscal-content`, trích nguyên văn AU-3, AU-9, AU-9(1), AU-9(2), AU-9(3), AU-9(4), AC-5. Mọi câu trích trong sources.md đều khớp. Lưu ý: AU-9(4) có tên "Access by Subset of Privileged Users", không dùng chữ "separation of duties"; chữ đó nằm ở AC-5 ("security personnel who administer access control functions do not also administer audit functions"). Dẫn cả hai như nhịp 8 là đúng.
- **S5** (Schneier & Kelsey): tải lại PDF bản tác giả, `pdftotext` rồi grep. Có nguyên văn: "This is not a system to prevent all possible manipulations of the audit log; this is a system to detect such manipulations after the fact"; "Each log entry contains an element in a hash chain … [HS91, SK97a] … remotely verify all previous log entries by authenticating a single hash value"; "Audit logs are useless unless someone reads them"; "write-only hardware". Bài báo dẫn [HS91] (Haber & Stornetta) cho hash chain, nên đúng là S&K **không** phát minh hash chain.
- **S6** (Crosby & Wallach 2009): tải lại PDF USENIX. Có nguyên văn: "Tamper-evidence requires auditing. If the log is never examined…", "At least one auditor is assumed to be incorruptible", "It is impractical to prevent the destruction or alteration…", "rolling back the log, creating a new fork", "must immediately redistribute them to auditors", "publish its commitment in a public fashion".
- **S9** (FIPS 180-4): tải lại PDF, có câu "computationally infeasible…", "with a very high probability…", "used with a digital signature algorithm or a keyed-hash message authentication algorithm".
- **S1** (SP 800-92, 2006): tải lại PDF, có "append-only privileges", "usually the attacker will not have any access to the infrastructure logs".
- **S7** (RFC 9162): tải lại bản .txt. Header "Obsoletes: 6962", "Category: Experimental". `grep -ci witness` = **0**. RFC 9162 không có từ "witness" (đúng như researcher ghi). Script không nhắc RFC 9162 hay "witness".
- S2, S3, S8, S10–S14 không được gắn vào nhịp nào trên video (chỉ là bổ trợ ở notes), nên không cần mở lại để quyết verdict.
- Liên tục: đã đọc ds29 (sổ trực = logs, "mỗi trạm ghi sổ trực"), ds51 script.vi.md (hook, nhịp 2–5), outline-s2 hàng 49–51 và ghi chú ⚠ 50, season-2 §2–§5, bible §2–§7. **ds49 chưa có script** (chỉ có brief/research), nên chỉ đối chiếu được với outline hàng 49.

## Khẳng định

| # | Khẳng định (nguyên văn) | Vị trí | Loại | Nguồn | Verdict | Mức độ | Đề xuất |
|---|---|---|---|---|---|---|---|
| 1 | "Kho thiếu một bao gạo. Sổ ra vào thì trang nào cũng sạch." | Hook (VO + on-screen) | ASSUMPTION | — | Nhịp 3 chứng minh (lấy 2, sửa thành 1 → kho thiếu 1 so với sổ). Không hứa "không sửa được". Không clickbait. | — | — |
| 2 | "Thị trấn Đình Sinh, năm ấy có mười bảy nghìn người." | Nhịp 2 | ASSUMPTION | season-2 §3 | Trong khoảng ~10.000 → ~20.000. Nhưng ds51 (tập sau) mở bằng **mười lăm nghìn**: dân số giảm giữa hai tập liền nhau. | minor (F3) | Xem F3 |
| 3 | "Sổ ra vào kho cũng là sổ trực: ai vào, lấy gì, lúc nào." | Nhịp 2 | ASSUMPTION (ánh xạ) | S4 AU-3; ds29 | Khớp ds29 (logs = sự kiện + thời điểm) và AU-3 (identity, what, when). Visual "sổ trực của thầy Phúc" lệch nhẹ với ds29 (sổ trực ở từng trạm). | minor (F8) | Xem F8 |
| 4 | "Sổ để ngay trong kho, ai vào cũng tự ghi, tự sửa trang mình. Một người lạ lấy hai bao, sửa thành một. Lúc điều tra, chẳng biết trang nào bị sửa." | Nhịp 3 | ASSUMPTION | S1 §2.3.2; S4 AU-9(4) | Ánh xạ đúng: log nằm trong tay người bị ghi. Chỉ vẽ kết quả, không vẽ cách sửa. Khớp mầm outline hàng 49 ("bị chính người vào kho sửa"). | — | — |
| 5 | "Cụ Bá đổi lệ: sổ chỉ ghi thêm, đặt ở điếm canh, anh Tuần ghi thay. Người vào kho không chạm tới sổ." | Nhịp 4 | ASSUMPTION | S1 §5.1.3; S4 AU-9(2), AU-9(4) | Ánh xạ đúng cách (a) của notes §3. Anh Tuần không vào kho trong truyện, nên không thành "người bị ghi giữ sổ". | — | (xem F7 về dữ liệu demo) |
| 6 | "Mỗi trang mới ghi mã tóm tắt của trang trước. Sửa trang cũ là mã lệch. Nhưng ai cầm cả cuốn sổ vẫn tính lại được mã mọi trang sau." | Nhịp 5 | ASSUMPTION (ánh xạ) | S5 §3; S9; S6 §2; E1 kịch bản 1, 1b, 2 | Đúng. Dùng "tính lại" (không "chép lại"), khớp notes §6. Không quy lỗi cho anh Tuần. | — | — |
| 7 | "Nên mỗi tối, mã trang mới nhất gửi sang làng Lụa giữ. Giá: thêm người, thêm việc, và phải có người thật sự so." | Nhịp 6 | ASSUMPTION (ánh xạ) + cái giá | S6 §1, §2.2; S5 §5 | Đúng. Có cái giá (bible §7.3). "Phải có người thật sự so" khớp S6 §1 "Tamper-evidence requires auditing" và S5 §5. Làng Lụa chỉ giữ mảnh giấy mã, đúng bảng ẩn dụ season-2 §5. | — | — |
| 8 | "Trong hệ thống, đây là **audit log**: ghi ai làm gì, lúc nào, kết quả ra sao." · on-screen `ai · làm gì · lúc nào · kết quả` | Nhịp 7 | FACT | S4 AU-3 (A) | **verified**. AU-3: What type of event, When, Outcome, Identity. Lược bớt Where/Source là rút gọn hợp lệ, không thành sai. Câu dẫn "Trong hệ thống" đúng bible §5. Tiếng mõ chỉ ở nhịp 7. | — | — |
| 9 | "Log chỉ ghi thêm, có bản ở hệ thống khác, người bị ghi không quản log của mình: tách nhiệm vụ." · `append-only` · `separation of duties` | Nhịp 8 | FACT | S1 §5.1.3; S4 AU-9(2), AU-9(4), AC-5 (A) | **verified**. Append-only: S1 §5.1.3 "users should have append-only privileges". "Có bản ở hệ thống khác" (không phải "chỉ ở"): AU-9(2) + S1 §5.1.2 (giữ cả hai nơi). Tách nhiệm vụ dẫn SP 800-53 (AU-9(4), AC-5), không dẫn SP 800-92 làm nguồn chính, đúng ghi chú sau research. | — | — |
| 10 | "Mỗi mục mang mã tóm tắt, gọi là hash, tính từ mã mục trước và nội dung mục này. Đó là hash chain: sửa mục cũ là lệch mã." · mã `33e264a2 → a2aab424 → a9fbc78c → c351df0e` · "lấy 2 bao" → "lấy 1 bao" ⇒ LỆCH | Nhịp 9 | FACT + code output | S5 §3 (Yj = hash(Yj−1, …)); S9; E1 | **verified**. Bốn mã khớp `output.txt` kịch bản 0 (mã trang 1–4). Lệch ở mục kế = kịch bản 1b. Không nhắc tên S&K, nên không có nguy cơ "S&K phát minh". Không có chữ "dấu" cho hash. Xem F7 về trường `ai` trong dữ liệu demo. | minor (F7) | Xem F7 |
| 11 | "Hash không có khoá, nên cần một mốc ngoài tay người giữ log, như mã mới nhất." · on-screen: tự kiểm ĐÚNG · `f16b2c71` ≠ `c351df0e` ⇒ LỘ · "người ngoài chỉ giữ một mã ngắn (SHA-256: 256 bit)" · "chỉ che các mục trước lần gửi gần nhất" · "phải có người so" | Nhịp 10 | FACT + code output | S9; S6 §1, §2, §2.2; S5 §3; E1 kịch bản 2, 3 | **verified**. SHA-256 đầu vào chỉ có thông điệp (S9); S9 nói muốn thành kiểm chứng thì dùng cùng chữ ký hoặc MAC. `f16b2c71` là mã trang 4 kịch bản 2, khớp output. 256 bit: bảng §1 FIPS 180-4. Chữ "như" giữ chỗ cho cách có khoá (S5, AU-9(3)). Nhưng chữ trên màn hình quá dày cho 4 giây, và đây là chỗ duy nhất có ⚠ "mốc chỉ che các mục trước lần gửi". | minor (F5) | Xem F5 |
| 12 | "Cách này phát hiện việc sửa, không ngăn được việc sửa." · `tamper-evident` ≠ `tamper-proof` · dòng nhỏ "ngăn hẳn cần phương tiện ghi một lần" | Nhịp 11 | FACT | S5 §1; S6 §1, §2; S4 AU-9(1) (A) | **verified** cho VO và dòng ≠. Dòng nhỏ "ngăn **hẳn**" hơi tuyệt đối: S5 §1 nói phần cứng ghi một lần là cách giải bài toán *xoá*, còn S5 §1/§6 nói không gì bảo vệ được các mục ghi sau khi kẻ gian chiếm máy ghi log. | minor (F6) | Xem F6 |
| 13 | "Khác với làng ở chỗ: sổ giấy chép lại còn vết mực mới. Log sửa xong tính lại mã thì tự kiểm vẫn đúng." · on-screen "sổ giấy chép lại còn vết · log tính lại mã → tự kiểm vẫn đúng, chỉ mốc ngoài mới bắt được" | Nhịp 12 | Vế làng ASSUMPTION · vế hệ thống FACT | S9; S6 §2; E1 kịch bản 2 | Vế hệ thống **verified** (với chuỗi hash không khoá, đúng chủ đề tập). Vế làng **mâu thuẫn với chính truyện** và chỗ "không khớp" được nêu không phải chỗ truyện đã vẽ. Xem **F1**. | **major (F1)** | Xem F1 |
| 14 | "Sổ ghi việc của ai thì người đó không được giữ." | Câu kết | OPINION | S4 AU-9(4), AC-5 | Câu của series, đúng nguyên câu nháp outline. Đúng về kỹ thuật nếu hiểu "giữ" = quản (người bị ghi vẫn được ghi thêm, S1 §5.1.3); nhịp 4 đã minh hoạ đúng nghĩa đó. | — | — |
| 15 | "Nhưng rồi… người lạ đã lọt vào trong luỹ tre, kho chẳng soi lại thẻ bài: trong luỹ là người nhà." | Teaser | ASSUMPTION | outline hàng 50–51; ds51 | VO khớp outline hàng 50 và hook/nhịp 3 của ds51 ("kho chỉ tra tên tự xưng, không soi lại thẻ bài"). Visual cho người lạ "đi qua cổng làng (đã soi thẻ bài)" thì lệch ds51. | minor (F4) | Xem F4 |
| 16 | Outro "Follow kênh và ấn thích để không bỏ lỡ video mới!" | Đuôi tập | — | outro.vi.txt | Nguyên văn, không gắn nhãn, không tính vào độ dài. Đúng bible §5. | — | — |

## Danh sách lỗi và đề xuất sửa

| # | Mức độ | Nhịp | Vấn đề | Đề xuất sửa (scriptwriter quyết câu chữ) |
|---|---|---|---|---|
| **F1** | **major** | 12 (VO, on-screen, visual) | **Vế làng "sổ giấy chép lại còn vết mực mới" mâu thuẫn với truyện, nên nhịp "Khác với làng" không làm đúng việc của nó.** (a) Hook và nhịp 3 dựng vấn đề trên đúng điều ngược lại: người lạ sửa "2 bao" thành "1 bao" trên giấy, "trang nào cũng sạch", "chẳng biết trang nào bị sửa". (b) Nhịp 5, VO "ai cầm cả cuốn sổ vẫn tính lại được mã mọi trang sau" và visual "các sợi chỉ liền lại" đã cho thấy **trong làng**, viết lại mã cũng không để lại gì. Vậy chỗ "khác" mà nhịp 12 nêu (giấy để lộ vết, máy thì không) là thứ truyện chưa từng vẽ. Ngược lại, người xem có thể rút ra là "làng soi vết mực là bắt được, không cần làng Lụa", tức là làm yếu chính ⚠ "cần mốc ngoài". (c) Vế làng là một khẳng định về giấy thật (việc sửa giấy luôn để vết), không có nguồn, và không phải lúc nào cũng đúng (chép lại sang sổ mới). Vế hệ thống thì đúng và có nguồn A (S9, S6 §2, E1). **Về việc không dùng K1:** mình đồng ý với scriptwriter. Truyện đã chỉ gửi một mảnh giấy mã, đúng bảng ẩn dụ season-2 §5, nên K1 không còn là chỗ ẩn dụ không khớp. Ý K1 đã có trên màn hình nhịp 10. | Chọn một trong hai, đều có nguồn A, và bỏ vế "giấy còn vết": **(A, gần K2, giữ ý của scriptwriter):** "Khác với làng ở chỗ: tính lại mã cả cuốn, làng mất cả đêm. Máy làm xong rất nhanh, không ai thấy, mà tự kiểm vẫn đúng." [S9; S6 §2; E1]. Không đưa con số tốc độ (K2 ⚠). Visual: trái, một người thức cả đêm bên đèn viết lại ô mã (một việc dài, dễ bị bắt gặp); phải, chuỗi ô log tính lại trong một nhịp, "ĐÚNG" xanh, mảnh giấy làng Lụa ở góc. **(B, K3):** "Khác với làng ở chỗ: hệ thống thật có thể đóng thêm dấu lên mã tóm tắt, ai không có chìa thì không làm giả được." [S4 AU-9(3) "signed hash functions using asymmetric cryptography"; S9]. Ở đây "dấu" = chữ ký số, đúng quy ước. Dùng "có thể", không "thường". Cách này nối luôn chữ "như" ở nhịp 10. Dù chọn cách nào, giữ nguyên nhãn: vế làng ASSUMPTION, vế hệ thống FACT. |
| F2 | minor | Header | Season-2 §2.4 bắt ghi kết quả lệnh bible §6 vào header và không dùng đếm tay. Header đang ghi đếm tay 298 và "chưa chạy". Fact-checker chạy nguyên lệnh trong repo (locale mặc định): **319** (≤ 330, khớp số chủ series đo). | Thay câu đếm bằng "Lệnh bible §6 (locale mặc định): 319". Bỏ số đếm tay. Đếm lại sau khi sửa F1/F5. |
| F3 | minor | 2 | ds50 "mười bảy nghìn" nhưng ds51 "mười lăm nghìn": dân số tụt 2.000 giữa hai tập liền nhau (bible §2: dân số là để tạo cảm giác lớn dần). ds30 = 10.000; ds31–ds49 dùng "năm làng", không có số. | Hạ ds50 xuống ≤ 15.000 (vd. "mười bốn nghìn"), hoặc báo chủ series để nâng ds51. Sửa cả cartouche. |
| F4 | minor | 14 (visual) | Visual cho người lạ "đi qua cổng làng (đã soi thẻ bài, nhắc ds27)". Như vậy là cổng đã soi thẻ của người lạ và cho qua, tức người lạ có thẻ hợp lệ hoặc cổng soi hỏng. ds51 lại cố ý "không vẽ cách vào" và cho người lạ **không có thẻ bài** (nhịp 5: "Người lạ không có thẻ bài đứng lại trước cửa kho"). | Cho người lạ **đã ở bên trong luỹ** (không vẽ cách vào), ông Cổng soi thẻ của dân làng ở hậu cảnh. Tới cửa kho, người giữ kho dò sổ quyền theo một cái tên, không soi thẻ. Như vậy khớp hook ds51. VO giữ nguyên. |
| F5 | minor | 10 (on-screen) | Trong 4 giây (59–63s), màn hình có tới năm cụm chữ: tự kiểm ĐÚNG, hai mã ≠ ⇒ LỘ, "một mã ngắn (SHA-256: 256 bit)", "chỉ che các mục trước lần gửi gần nhất", "phải có người so". ⚠ "mốc chỉ che các mục trước lần gửi mã gần nhất" chỉ có ở dòng nhỏ này (cùng một ô nhạt trên hình). Không ai đọc kịp thì ⚠ coi như không có trên video. | Đưa ⚠ này vào VO (còn ~11 từ dư trần), vd. thêm vào nhịp 10: "Mốc chỉ che các mục ghi trước lần gửi." (9 từ), rồi kéo nhịp 10 thêm ~2s. Hoặc dời "một mã ngắn (SHA-256: 256 bit)" sang caption / nhịp 6. "Phải có người so" đã có ở VO nhịp 6, có thể bỏ khỏi on-screen nhịp 10. **Ngân sách:** F1 phương án A (~27 từ, hiện tại ~23) cộng câu F5 (9 từ) thì lên ~332, vượt trần 330. Nếu làm cả hai thì cắt ~3–5 từ chỗ khác, vd. nhịp 3 "Lúc điều tra," hoặc nhịp 14 "kho chẳng soi lại thẻ bài" (đã có trên hình). |
| F6 | minor | 11 (dòng nhỏ) | "ngăn **hẳn** cần phương tiện ghi một lần" hơi tuyệt đối. S5 §1 nói phần cứng ghi một lần là cách giải bài toán *xoá*. AU-9(1) chỉ yêu cầu ghi lên WORM. Không cách nào ngăn được kẻ đã chiếm máy ghi log ghi tiếp mục giả (S5 §1, §6). | "muốn ngăn sửa: phương tiện ghi một lần" [S4 AU-9(1); S5 §1]. Bỏ chữ "hẳn". |
| F7 | minor | 9 (on-screen/visual) | Dữ liệu demo E1 ghi trang 2 là **"chú Tào — lấy 2 bao gạo"**, trang 1 và 4 là **"anh Tuần — vào kho / khoá kho"**. Nếu storyboard chép nguyên các mục từ `output.txt` lên ô log thì người xem sẽ hiểu chú Tào lấy hai bao (truyện là người lạ), và anh Tuần vừa vào kho vừa giữ sổ, trái nhịp 4 và câu kết. Script chỉ ghi "lấy 2 bao" → "lấy 1 bao", nên chưa sai, nhưng dễ bị chép nhầm. | Ghi chú cho storyboard: ô log chỉ hiện mã 8 ký tự và nội dung "lấy 2 bao" / "lấy 1 bao", **không** hiện trường `ai`. Nếu muốn hiện tên thì đổi `ENTRIES` trong demo (vd. trang 2 = "người lạ"), chạy lại, rồi lấy mã mới. Mã sẽ đổi hết. |
| F8 | minor | 2 (visual) | "cuốn sổ trực của thầy Phúc (nhắc ds29)". Trong ds29 thì thầy Phúc đề ra việc ghi, nhưng sổ trực là **mỗi trạm một cuốn** (ds29 nhịp 5). Thầy Phúc có dấu hiệu "sổ bệnh" (bible §3). | "một cuốn sổ trực ở trạm (nhắc ds29)". |

## Kiểm từng ⚠ (season-2 §2.5; outline-s2 ⚠ 50 và yêu cầu kiểm)

| ⚠ / điểm kiểm | Ở đâu | Kết quả |
|---|---|---|
| tamper-evident ≠ tamper-proof (phát hiện, không ngăn) | Nhịp 11 VO + on-screen; visual không vẽ ổ khoá; hook #3 | **Đạt**, nguồn A trực tiếp (S5 §1 nguyên văn; S6 §1, §2). Chỉ có chữ "hẳn" ở F6. Nhịp 12 hiện tại làm yếu ⚠ "cần mốc ngoài" (F1). |
| Cần mốc ngoài **và** có người thật sự so | VO nhịp 6 ("phải có người thật sự so"), VO nhịp 10, visual nhịp 6 (người làng Lụa đặt mảnh giấy cạnh sổ để so) | **Đạt.** S6 §1 "Tamper-evidence requires auditing", S6 §2.2, S5 §3, §5. |
| Mốc ngoài chỉ che các mục ghi **trước** lần gửi mã gần nhất | Chỉ ở on-screen nhỏ nhịp 10 + ô nhạt trên hình | **Có, đúng** (E1 kịch bản 3; S5 §1). Nhưng gần như không đọc kịp → F5 (minor). VO không có câu nào nói ngược lại ("mỗi tối" ngầm cho thấy có khoảng trống). |
| Không nói "S&K phát minh hash chain" | Toàn tập | **Đạt.** Không nhắc tên S&K. S5 §3 dẫn [HS91, SK97a]. Cột nguồn outline hàng 50 đã ghi "dùng hash chain, không phát minh". |
| Không gắn "witness" với RFC 9162 | Toàn tập | **Đạt.** Không nhắc RFC 9162, CT hay "witness" trên video. Đã grep RFC 9162: 0 lần "witness". (Biến `witness_head` trong `hash_chain_demo.py` chỉ là tên biến, không lên video.) |
| Separation of duties dẫn SP 800-53 | Nhịp 8 [S4 AU-9(4), AC-5]; câu kết | **Đạt.** Đã đọc lại nguyên văn AU-9(4) và AC-5 trong OSCAL catalog. |
| Quy ước: hash = "mã tóm tắt", không "dấu" | Toàn bộ cột VO, on-screen, visual | **Đạt.** Grep các dòng bảng: 0 lần "dấu". Chỉ có "con ấn đỏ" theo style. Nếu chọn F1 phương án B thì "dấu" = chữ ký số, đúng quy ước. |
| Trọng tâm khác ds41 | Nhịp 4, 8 | **Đạt.** "Chỉ ghi thêm" ở đây là quyền ghi (S1 §5.1.3), không giảng lại event sourcing. |

## Tiêu chuẩn mùa 2 (season-2 §2)
- **≥1 nguồn A cho mỗi giải pháp** (đã mở lại): chỉ ghi thêm → S1 §5.1.3; bản ở hệ thống khác → S4 AU-9(2); người bị ghi không quản log → S4 AU-9(4), AC-5; hash chain → S5 §3, S9; mốc ngoài + người so → S6 §1, §2.2, S5 §3; phát hiện không ngăn → S5 §1, S6 §1. **Đạt.**
- **"Khác với làng" có nguồn:** vế hệ thống có nguồn A (S9, S6 §2, E1). Câu chữ phải sửa theo F1. Cả hai phương án đề xuất đều có nguồn A.
- **Độ dài:** lệnh bible §6 nguyên văn (locale mặc định) = **319** ≤ 330. **Đạt.** Header chưa ghi số (F2).
- Không có số liệu thống kê, không có tên sản phẩm trên video (CloudTrail, systemd, CT chỉ ở research). **Đạt.**

## Liên tục series
- **ds29:** sổ trực = logs. Nhịp 2 nối đúng ("cũng là sổ trực"). Chỉ có visual nhỏ F8.
- **ds41:** không lặp. **ds30:** làng Lụa giữ mảnh giấy mã, không phải bản sao cả sổ, nên không lẫn với backup offsite.
- **ds49 → ds50:** ds49 chưa có script. Outline hàng 49 "sổ ra vào kho tuần trước đã bị chính người vào kho sửa" khớp nhịp 3 (người lạ vào kho tự sửa trang mình). Khi có script ds49, phải soát lại teaser của ds49 (nhất là việc nó có nói "tuần trước" hay nêu tên ai sửa không).
- **ds50 → ds51:** VO teaser khớp hook và nhịp 3 của ds51. Lệch ở dân số (F3) và visual người lạ qua cổng (F4).

## Code
- File: `research/code/hash_chain_demo.py`. Môi trường: macOS, Python 3.9.6 (`/usr/bin/python3`), chỉ thư viện chuẩn. Đã chạy `python3 -I hash_chain_demo.py`, rồi `diff` với `output.txt`: **giống hệt** (output tất định).
- Khớp lời nói: **có**. Kịch bản 0: `33e264a2`, `a2aab424`, `a9fbc78c`, `c351df0e` (nhịp 9). Kịch bản 1b: lệch ở trang 3 (hình nhịp 9). Kịch bản 2: tự kiểm ĐÚNG, mã mới `f16b2c71` ≠ `c351df0e` → LỘ (nhịp 10, 12). Kịch bản 3: trang ghi sau mốc không được che (on-screen nhịp 10).
- Trên màn hình chỉ có mã rút gọn 8 ký tự, ghi "rút gọn, minh hoạ". Không có code chạy được trên video. Dữ liệu hư cấu, không nhắm hệ thống thật. Xem F7 về trường `ai`.

## Hook & tiêu đề
- Hook #1 "Kho thiếu một bao gạo. Sổ ra vào thì trang nào cũng sạch." được nhịp 3 (vấn đề) và nhịp 5–6, 9–10 (giải pháp kèm giới hạn) chứng minh. Tiêu đề "Sổ ra vào bị sửa" đúng nội dung. Không hứa "không sửa được". Không clickbait. Lưu ý: chính hook này là lý do vế làng ở nhịp 12 mâu thuẫn (F1).

## Bảo mật, PII, ẩn danh
- [x] Không có thông tin nhạy cảm / PII. Không có tên công ty, sản phẩm hay sự cố thật trên video.
- [x] Checklist ẩn danh: không áp dụng (không có EXPERIENCE).
- [x] Checklist bảo mật: có phần phòng thủ rõ (chỉ ghi thêm, tách nơi lưu, tách nhiệm vụ, hash chain + mốc ngoài + người so). Không có exploit, payload hay CVE. Việc "tính lại mã" chỉ được nêu như một điểm yếu cần chống (nhịp 5, 10, 12), chỉ vẽ kết quả, không có bước làm, công cụ hay hệ thống thật. Không có "xoá log từng bước" (ngoài phạm vi brief).
- [x] Kẻ gian là người lạ mặt trống (`nguoiLa`), không gắn làng hay nhóm người nào. Không quy lỗi cho nhân vật cố định.

## Tổng kết
- Blocker: 0 · **Major: 1** (F1) · Minor: 7 (F2–F8)
- **Verdict: failed.** Chỉ cần viết lại nhịp 12 (VO, on-screen, visual) theo F1, phương án A hoặc B, là có thể re-check nhanh. Nên sửa cùng lúc F2 (header), F3 (dân số), F4 (visual teaser) và F5 (đưa ⚠ "chỉ che trước lần gửi" vào VO). Sau khi sửa, chạy lại lệnh bible §6.

## Re-check (v2) — 2026-11-01

- **Script đã kiểm:** script.vi.md (v2). Lệnh bible §6 nguyên văn (locale mặc định), do fact-checker chạy: **325** ≤ 330, khớp số coordinator đo. Timeline kết thúc 84s, chưa tính outro.
- Phương pháp: đọc lại toàn bộ 14 nhịp, takeaway và changelog. Đối chiếu ds51 script.vi.md **v2** (hook, nhịp 1–4). Không có nguồn mới. Các câu dẫn S5 §1/§3, S6 §2/§2.2, S9, S4 AU-9(1) đã được kiểm nguyên văn ở vòng 1. Code không đổi nên không phải chạy lại.

| Lỗi vòng 1 | Trạng thái | Ghi chú |
|---|---|---|
| **F1 (major)** nhịp 12 | **resolved** | Câu mới: "Khác với làng ở chỗ: tính lại mã cả cuốn, làng mất cả đêm. Máy làm xong rất nhanh, không ai thấy, mà tự kiểm vẫn đúng." Đã bỏ vế "giấy còn vết", nên hết mâu thuẫn với hook, nhịp 3 và nhịp 5: trong làng, viết lại vẫn *được* (nhịp 5), chỉ là một việc dài, có người làm và có thể bị bắt gặp. Đây là chỗ ẩn dụ không khớp thật, và nó dẫn thẳng tới ⚠ "cần mốc ngoài". Vế hệ thống đúng và có nguồn A: S9 (hash không khoá), S6 §2 (rolling back / new fork), E1 kịch bản 2 (tự kiểm ĐÚNG). Không có con số tốc độ, đúng K2 ⚠. "Rất nhanh" chỉ là nói định tính: E1 tính lại cả chuỗi tức thì, lời đọc không cần thêm nguồn. Vế làng gắn nhãn ASSUMPTION. Hình: trái là người viết cả đêm, phải là chuỗi tính lại trong một nhịp, có mảnh giấy làng Lụa. Khớp lời đọc. |
| F2 (minor) header | **partially** → N1 | Header đã bỏ số đếm tay và ghi số đo của v1 (319), nhưng v2 vẫn ghi "ước tính 326, chưa đo". Số đo thật của v2: **325**. |
| F3 (minor) dân số | **resolved** | ds51 v2 nay cũng là "mười bảy nghìn" (17.000), nên hai tập không còn lệch. |
| F4 (minor) hình teaser | **resolved** | Người lạ đã ở trong luỹ, không vẽ cách vào, không vẽ thẻ của người lạ. Ông Cổng soi thẻ của dân làng ở hậu cảnh. Khớp ds51 v2 nhịp 1 và 4. |
| F5 (minor) ⚠ phạm vi mốc | **resolved** | Lời đọc nhịp 10 có câu "Mốc chỉ che các mục ghi trước lần gửi." (E1 kịch bản 3; S5 §1). Chữ trên màn hình rút còn hai cụm, nhịp 10 dài 7s. Ô mục mới để màu nhạt, nằm ngoài vòng khoanh, đúng kịch bản 3. ⚠ "phải có người so" vẫn ở lời đọc nhịp 6. |
| F6 (minor) "ngăn hẳn" | **resolved** | "muốn ngăn sửa: phương tiện ghi một lần" [S4 AU-9(1); S5 §1]. |
| F7 (minor) trường `ai` | **resolved** | Ô log nhịp 9 chỉ hiện mã và "lấy 2 bao", không hiện tên người. |
| F8 (minor) sổ trực | **resolved** | "một cuốn sổ trực ở trạm (nhắc ds29)". |

**Teaser mới** "Nhưng rồi… người lạ đã ở trong luỹ tre, kho chỉ hỏi tên: trong luỹ là người nhà." Đối chiếu ds51 v2: hook "Cổng soi thẻ bài kỹ. Vậy mà người lạ vẫn đi khắp thị trấn." Nhịp 3: "Kho, phường có sổ quyền, nhưng chỉ tra tên tự xưng". Nhịp 4: người lạ "đã ở bên trong luỹ (không vẽ cách vào)", "Xưng tên người có trong sổ, vào được kho". **Khớp.** "Chỉ hỏi tên" là cách nói của làng cho "chỉ tra tên tự xưng", không lẫn với thẻ bài (xác thực). Teaser chỉ nhắc kho, không nhắc phường; chuyện phường để ds51 mở ra, không mâu thuẫn. Teaser cũng khớp outline hàng 50 ("trong luỹ là người nhà"). ⚠ 51 do ds51 tự kiểm.

### Lỗi mới

| # | Mức độ | Vị trí | Vấn đề | Đề xuất sửa |
|---|---|---|---|---|
| N1 | minor | Header | Header ghi "v2 ước tính 326, chưa đo lại". Số đo thật (lệnh bible §6, locale mặc định) là **325**. | Ghi "Lệnh bible §6 (locale mặc định): v2 = 325", bỏ chữ "ước tính" và câu "chưa đo". |

Quy ước vẫn đạt: không có chữ "dấu" cho hash, tiếng mõ chỉ ở nhịp 7, không nhắc S&K, RFC 9162 hay "witness" trên video, tách nhiệm vụ vẫn dẫn AU-9(4) và AC-5. Nội dung bảo mật chỉ ở mức phòng thủ, không có PII.

**Verdict v2: passed** (0 blocker · 0 major · 1 minor, N1). Sửa N1 trước storyboard. QA bấm giờ bằng Thanh Bình (dự kiến ~84s + outro). Khi ds49 có script, soát lại teaser ds49 → hook ds50.
