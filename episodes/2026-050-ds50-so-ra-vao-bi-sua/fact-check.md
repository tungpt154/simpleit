# Fact-check — 2026-050-ds50-so-ra-vao-bi-sua

## Lần kiểm (2026-11-10)

- **Script đã kiểm:** `script.vi.md` **v2.2** (concept xóm, 2026-11-03), toàn bộ 14 nhịp: VO + on-screen + visual + nhãn + "Ghi chú cho fact-checker" + header + takeaway.
- **Người/agent kiểm:** fact-checker (độc lập với scriptwriter)
- **Kết quả:** **passed** (0 blocker · 0 major · 5 minor; m1–m2 là tài liệu, m3–m5 là gợi ý làm rõ, không chặn gate). Không sửa `script.vi.md`.

### 1. Phương pháp (tự mở nguồn, không dựa vào tóm tắt của researcher)

Tải lại 2026-11-10 và đối chiếu nguyên văn:
- **S4** (SP 800-53 Rev.5, OSCAL catalog chính thức, release 5.2.0): AU-3 (what/when/where/source/outcome/identity), AU-9, AU-9(1) "hardware-enforced, write-once media", AU-9(2) "physically different system or system component", AU-9(3) "signed hash functions using asymmetric cryptography", AU-9(4) (thảo luận: người có đặc quyền mà cũng là đối tượng bị audit "may affect the reliability of the audit information by … modifying audit records"), AC-5 ("security personnel who administer access control functions do not also administer audit functions"). Khớp sources.md. AU-9(4) có tên "Access by Subset of Privileged Users", không dùng chữ "separation of duties"; chữ này nằm ở AC-5. Nhịp 8 dẫn cả hai là đúng.
- **S5** (Schneier & Kelsey, PDF bản tác giả): có nguyên văn "This is not a system to prevent all possible manipulations of the audit log; this is a system to detect such manipulations after the fact"; "no security measure can protect the audit log entries written after an attacker has gained control"; "no cryptographic method can be used to actually prevent the deletion of log entries: solving that problem requires write-only hardware such as … a WORM disk"; "Each log entry contains an element in a hash chain … [HS91, SK97a] … remotely verify all previous log entries by authenticating a single hash value"; "Yj = hash(Yj−1, EKj(Dj), Wj)"; "Audit logs are useless unless someone reads them". Bài dẫn [HS91] cho hash chain, nên S&K **không** phát minh hash chain; video không nhắc tên S&K.
- **S6** (Crosby & Wallach 2009, PDF USENIX): "Tamper-evidence requires auditing. If the log is never examined, then tampering cannot be detected."; "At least one auditor is assumed to be incorruptible."; "It is impractical to prevent the destruction or alteration of digital records that are in the custody of a Byzantine logger."; "rolling back the log, creating a new fork"; "must immediately redistribute them to auditors"; "publish its commitment in a public fashion".
- **S9** (FIPS 180-4, PDF): "computationally infeasible …", "with a very high probability, result in a different message digest", "used with a digital signature algorithm or a keyed-hash message authentication algorithm". SHA-256 là hàm của riêng thông điệp (không có khoá) → "Hash không có khoá" là suy ra từ định nghĩa S9 và E1, chính xác.
- **S1** (SP 800-92, 2006, PDF): §2.3.2 ("many rootkits are specifically designed to alter logs …"), §5.1.3 ("users should have append-only privileges and no read access if possible"), §4.1 (separation of duties, "might want to consider"), "usually the attacker will not have any access to the infrastructure logs". Rev.1 vẫn chưa final: `csrc.nist.gov/pubs/sp/800/92/r1/final` trả 404 (2026-11-10); script không dẫn Rev.1.
- **Không mở lại:** S2, S3, S7 (RFC 9162), S8, S10–S14. Không câu nào trên video dùng chúng (đã grep: không có "witness", RFC, CloudTrail, systemd, Cliff Stoll, blockchain, SIEM trên video). Kết quả RFC 9162 "0 lần witness" ở lần kiểm trước vẫn là lịch sử, không ảnh hưởng.
- **Code (E1):** chạy lại `python3 -I research/code/hash_chain_demo.py`, `diff` với `output.txt`: **giống hệt** (output tất định). Mã trên màn hình: `33e264a2 → a2aab424 → a9fbc78c → c351df0e` (kịch bản 0, trang 1–4), `f16b2c71` (kịch bản 2, trang 4 sau khi tính lại) ≠ `c351df0e` (mã người ngoài giữ) → LỘ. Kịch bản 1b: lệch ở trang 3. Kịch bản 3: trang 5 không được mốc ngoài che. Tất cả khớp lời đọc/on-screen.

### 2. Khẳng định (VO + on-screen + visual)

| # | Khẳng định (rút gọn) | Nhịp | Loại | Nguồn | Verdict | Mức độ |
|---|---|---|---|---|---|---|
| 1 | "Kho thiếu một bao gạo. Sổ ra vào thì trang nào cũng sạch." | 1 (hook) | ASSUMPTION | — | Nhịp 3 chứng minh (lấy 2, sửa thành 1 → kho thiếu 1 so với sổ, trang vẫn sạch). Không hứa "không sửa được". Không clickbait. | — |
| 2 | "Sổ ra vào kho cũng là sổ trực: ai vào, lấy gì, lúc nào." | 2 | ASSUMPTION (ánh xạ) | S4 AU-3; ds29 nhịp 5, 8 | Khớp ds29 ("mỗi trạm ghi sổ trực: chuyện gì, lúc nào"; logs = sự kiện + thời điểm) và AU-3 (identity/what/when). | — |
| 3 | Sổ trong kho, ai vào cũng sửa trang mình; người lạ lấy 2 sửa thành 1; "Chẳng ai biết trang nào bị sửa." | 3 | ASSUMPTION | S1 §2.3.2; S4 AU-9(4) | Ánh xạ đúng (log nằm trong tay người bị ghi). Chỉ vẽ kết quả "2 → 1 bao", không vẽ cách sửa. Kẻ sửa là `nguoiLa` (bible §3). | — |
| 4 | Cụ Bá đổi lệ: chỉ ghi thêm, sổ ở điếm canh, anh Tuần ghi thay; người vào kho không chạm tới sổ. | 4 | ASSUMPTION | S1 §5.1.3; S4 AU-9(2), AU-9(4) | Ánh xạ đúng. Anh Tuần không vào kho trong tập này. Xem **m4** (hình "nói việc mình"). | minor (m4) |
| 5 | Mỗi trang mới ghi mã tóm tắt của trang trước; sửa trang cũ là mã lệch; ai cầm cả cuốn vẫn tính lại được mã mọi trang sau. | 5 | ASSUMPTION (ánh xạ) | S5 §3; S6 §2; S9; E1 kịch bản 1, 1b, 2 | Đúng. "Tính lại" (không "chép lại"). Chỉ hình kết quả (sợi chỉ liền lại), không có bước. | — |
| 6 | Mỗi tối gửi mã trang mới nhất sang xóm Lụa giữ. Giá: thêm người, thêm việc, phải có người thật sự so. | 6 | ASSUMPTION (ánh xạ) + cái giá | S6 §1 "Tamper-evidence requires auditing", §2.2; S5 §5 | Đúng, có cái giá (bible §7.3). Xóm Lụa chỉ giữ mảnh giấy mã (khớp season-2 §5 "mã mới nhất do người ngoài giữ"); "bên kia cánh đồng" khớp season-2 §3; xóm Lụa không bị vẽ thành xóm xấu. | — |
| 7 | "Trong hệ thống, đây là audit log: ghi ai làm gì, lúc nào, kết quả ra sao." · `ai · làm gì · lúc nào · kết quả` | 7 | FACT | S4 AU-3 (A) | **verified.** AU-3: type of event, when, outcome, identity; lược Where/Source là rút gọn hợp lệ. Tiếng mõ chỉ ở nhịp này. | — |
| 8 | "Log chỉ ghi thêm, có bản ở hệ thống khác, người bị ghi không quản log của mình: tách nhiệm vụ." | 8 | FACT | S1 §5.1.3; S4 AU-9(2), AU-9(4), AC-5 (A) | **verified.** Append-only: S1 (quyền ghi thêm). "Có bản ở hệ thống khác" (không "chỉ ở"): AU-9(2). Người bị audit không quản log: AU-9(4) trực tiếp; tên "separation of duties": AC-5. Hình mũi tên một chiều service → log, quản trị service đứng ngoài khối log: đúng. | — |
| 9 | "Mỗi mục mang mã tóm tắt, gọi là hash, tính từ mã mục trước và nội dung mục này. Đó là hash chain: sửa mục cũ là lệch mã." · bốn mã · "lấy 2 bao" → "lấy 1 bao" ⇒ LỆCH | 9 | FACT + code | S5 §3; S9; E1 | **verified.** Bốn mã khớp output kịch bản 0. "Nội dung mục này" đơn giản hoá hợp lệ (S5 băm cả dữ liệu mã hoá và mặt nạ quyền; E1 băm entry). Ô log không hiện trường `ai` (demo ghi tên nhân vật trái truyện): đúng; khung contact sheet cũng không có tên. | — |
| 10 | "Hash không có khoá, nên cần một mốc ngoài tay người giữ log, như mã mới nhất. Mốc chỉ che các mục ghi trước lần gửi." · `f16b2c71 ≠ c351df0e ⇒ LỘ` | 10 | FACT + code | S9; S6 §1, §2, §2.2; S5 §1, §3; E1 kịch bản 2, 3 | **verified.** Chữ "như" không loại trừ cách khác (khoá/chữ ký ngoài tay, S5 §3, AU-9(3)). ⚠ "chỉ che trước lần gửi" nằm trong VO, đúng E1 kịch bản 3. | — |
| 11 | "Cách này phát hiện việc sửa, không ngăn được việc sửa." · `tamper-evident ≠ tamper-proof` · "muốn ngăn sửa: phương tiện ghi một lần" | 11 | FACT | S5 §1; S6 §1, §2; S4 AU-9(1) | **verified.** Khớp nguyên văn S5 §1 và S6 §1 ("tamper-resistance … might be impossible, tamper-detection should be guaranteed"). Không "hẳn". Hình không vẽ ổ khoá/"sổ không sửa được". | — |
| 12 | "Khác với làng ở chỗ: tính lại mã cả cuốn, làng mất cả đêm. Máy làm xong rất nhanh, không ai thấy, mà tự kiểm vẫn đúng." | 12 | Vế làng ASSUMPTION · vế hệ thống FACT | S9; S6 §2; E1 kịch bản 2 | Vế hệ thống **verified** (chuỗi hash không khoá, tính lại cả chuỗi → tự kiểm "ĐÚNG (không lộ!)"). "Rất nhanh" định tính, không có số tốc độ (K2 ⚠ đạt). On-screen "chỉ mốc ngoài mới bắt được" nối đúng về nhịp 10. Xem **m3** ("tự kiểm" chưa được định nghĩa trong VO). | minor (m3) |
| 13 | "Sổ ghi việc của ai thì người đó không được giữ." | 13 | OPINION | S4 AU-9(4), AC-5 | Câu kết series. Đúng về kỹ thuật nếu hiểu "giữ" = quản (người bị ghi vẫn được ghi thêm theo S1 §5.1.3; nhịp 4 minh hoạ đúng nghĩa đó). | — |
| 14 | "Nhưng rồi… người lạ đã ở trong luỹ tre, kho chỉ hỏi tên: trong luỹ là người nhà." | 14 (teaser) | ASSUMPTION | outline hàng 50–51 | Khớp ds51 (xem §4). Không vẽ cách vào, không vẽ thẻ bài của người lạ. | — |
| 15 | Outro "Follow kênh và ấn thích để không bỏ lỡ video mới!" | đuôi | — | `outro.vi.txt` | Khớp nguyên văn `outro.vi.txt` và JSON nhịp 15. | — |

### 3. Lời đọc (VO) ↔ `assets/audio/vo.vi/vo.original.json`

So sánh tự động từng chữ (bỏ `**`, nhãn *(tiếng mõ)*, chuẩn hoá khoảng trắng) cột VO của script với trường `text` của JSON: **14/14 nhịp khớp từng chữ**; nhịp 15 (outro) khớp `outro.vi.txt`; `text` = `tts_text` ở cả 15 nhịp (không có chỉnh phát âm).
- **VO audio được tạo từ bản script mới (xóm), không phải bản cũ.** JSON/`vo.vi.mp3` sinh 2026-11-09 16:57 (sau script.vi.md 2026-11-03 17:54). Nhịp 6 là "xóm Lụa", không còn câu "Thị trấn Đình Sinh, năm ấy có mười bảy nghìn người" ở nhịp 2, không có "làng Lụa"/"cổng thị trấn". Vậy "Cần thu lại VO nhịp đã đổi" (ghi trong lịch sử v2.2 và trong comment `status.yaml` cũ) **đã được thực hiện**.
- Tổng thời lượng JSON: 76,26s (trong 70–90s); bản render `exports/…vi.all.mp4` dài 79,96s.
- Lưu ý cho QA (không phải lỗi nội dung): `asr_diffs` ghi ASR nghe sai ở nhịp 1 ("kho"→"câu"), 2 ("sổ ra"→"bộ giao"), 3 ("sổ"→"giồn"), 4 ("tuần"→"tuấn"), 9 ("mỗi"→"gối"), 10 ("hash"→"hatch", "mục"→"màu"), 14 ("luỹ tre"→"lưới che"). Phần lớn là nhiễu ASR với tiếng Việt, nhưng QA nên nghe lại nhịp 3, 9, 10, 14 để chắc giọng đọc rõ "sổ", "mỗi mục", "hash", "luỹ tre". Từ "luỹ" chưa có dòng trong `pronunciation.tsv` (chỉ ghi nhận, không phải lỗi).
- Chỉ xem sơ `exports/qa-frames/contact.jpg` và `t_67_5.jpg` (không phải QA): chữ trên khung khớp bảng script (không còn "thị trấn", mã `f16b2c71 ≠ c351df0e`, nhãn "xóm Lụa", teaser "Tập sau: Trong luỹ tre là người nhà?").

### 4. Tính liên tục

- **ds49 → ds50 (teaser ↔ hook): khớp.** ds49 v1.3 nhịp 16: VO "Nhưng rồi… lần theo sổ, mới thấy sổ ra vào kho tuần trước đã bị chính người vào kho sửa."; visual: kho đêm, cuốn sổ ra vào mở, trang sổ **sạch**, mực ngay ngắn, bàn tay không mặt rút khỏi khung ("khớp hook ds50 'trang nào cũng sạch'"). ds50 hook: "Kho thiếu một bao gạo. Sổ ra vào thì trang nào cũng sạch." và nhịp 3 (người lạ vào kho, sửa trang mình) ứng với "bị chính người vào kho sửa". Không mâu thuẫn: ds49 chỉ nói có chuyện sửa, ds50 trả lời cách sổ bị sửa mà trang vẫn sạch. ds50 không nhắc "tuần trước" (không cần). Ghi chú "ds49 chưa có script" trong script ds50 đã lỗi thời (m1).
- **ds50 → ds51 (teaser ↔ hook): khớp.** ds51 v2.3 hook: "Cổng soi thẻ bài kỹ. Vậy mà người lạ vẫn đi khắp xóm Chợ."; nhịp 3: "Kho, phường có sổ quyền, nhưng chỉ tra tên tự xưng. Đình không hỏi ai."; nhịp 4: người lạ đã ở bên trong luỹ (không vẽ cách vào); nhịp 5: thẻ bài mang tên khác (khớp teaser ds50, ds51 đã bỏ chi tiết "tấm hắn trình ở trạm"). ds50 nhịp 14: VO "kho chỉ hỏi tên"; visual người lạ đã ở trong luỹ, không vẽ thẻ bài của người lạ, ông Cổng soi thẻ dân làng ở trạm cổng Đình Sinh (ds36), người giữ kho dò sổ quyền theo cái tên, không soi thẻ. Cổng ds50 ("cổng Đình Sinh") = trạm cổng xóm Chợ của ds51. Teaser chỉ nhắc kho (phường, đình để ds51 mở ra). Luỹ tre ở ds50 không nói bao cả vùng, khớp quyết định "luỹ chỉ bao xóm Chợ". ⚠ 51 do ds51 tự kiểm.
- **Concept xóm / season-2:** VO/on-screen/visual không có "thị trấn", "nghìn", "làng bên", "làng Lụa", "vùng", mốc dân số. "Khác với làng ở chỗ" ở nhịp 12 dùng "làng" = Đình Sinh (đúng bible §6 nhịp 6), không gọi xóm là làng. Xóm Lụa là "bên kia cánh đồng" (season-2 §3). Cụ Bá/anh Tuần/chú Tào đúng bible §3; anh Tuần = điếm canh (bible §2).
- **ds29, ds41:** sổ trực = logs khớp ds29; không lặp trọng tâm ds41 ("chỉ ghi thêm" ở đây là quyền ghi + chống sửa, không giảng event sourcing); ds30: xóm Lụa chỉ giữ mảnh giấy mã, không lẫn với bản sao offsite.

### 5. Luật bất biến (CLAUDE.md) và quy ước

- **#9 (không dạy tấn công):** đạt. "Tính lại mã" xuất hiện ở nhịp 5 và 12 như điểm yếu cần phòng (theo outline hàng 50 và notes), chỉ hình kết quả (bàn tay không mặt, sợi chỉ liền lại; người thức cả đêm), không có bước làm, công cụ, hệ thống thật, payload hay CVE. Kịch bản 4 của E1 (cắt đuôi sổ) không lên video. Demo chạy được chỉ nằm ở `research/code/`, dữ liệu hư cấu, thư viện chuẩn, không nhắm hệ thống nào; trên màn hình chỉ có mã rút gọn 8 ký tự ghi "rút gọn, minh hoạ".
- **#2 (không bịa):** đạt. Không con số thống kê/benchmark/CVE/trích dẫn/tên sản phẩm. "Rất nhanh" định tính, "mất cả đêm" là thời gian của làng (ASSUMPTION). Mọi mã trên màn hình có trong `output.txt`.
- **#3:** câu kết gắn OPINION với căn cứ AU-9(4)/AC-5; vế làng nhịp 12 gắn ASSUMPTION.
- **#6 (hook):** được nội dung chứng minh (nhịp 3, 5–6, 9–11); tiêu đề "Sổ ra vào bị sửa" đúng nội dung; không hứa "không sửa được".
- **#7, #8:** không PII/credentials/tên công ty; không EXPERIENCE nên không cần ẩn danh.
- **Quy ước thuật ngữ:** hash = "mã tóm tắt", `grep` cột bảng: **0** lần "dấu" (trừ "con ấn đỏ"); "thẻ bài" = xác thực (nhịp 14 visual); tiếng mõ chỉ nhịp 7; không "hòm thư"/"bảng"/"thẻ tre" sai nghĩa; không nói "S&K phát minh hash chain"; không gắn "witness" với RFC 9162.
- **Kiểm từng ⚠ của ds50** (outline-s2 + season-2 §2.5): tamper-evident ≠ tamper-proof — đạt (nhịp 11, S5 §1, S6 §1); cần mốc ngoài **và** có người thật sự so — đạt (VO nhịp 6, 10; S6 §1, §2.2); mốc ngoài chỉ che các mục trước lần gửi — đạt (VO nhịp 10; E1 kịch bản 3); kẻ giữ cả cuốn tính lại được — đạt (nhịp 5, 12; E1 kịch bản 2); separation of duties dẫn SP 800-53 AU-9(4), AC-5 — đạt; "phát hiện, không ngăn" xuyên suốt từ header đến takeaway — đạt.
- **Mỗi giải pháp ≥1 nguồn A (season-2 §2.1):** chỉ ghi thêm → S1 §5.1.3; bản ở hệ thống khác → S4 AU-9(2); người bị ghi không quản log → S4 AU-9(4), AC-5; hash chain → S5 §3, S9; mốc ngoài + người so → S6 §1, §2.2, S5 §3; phát hiện không ngăn → S5 §1, S6 §1. "Khác với làng" có nguồn A (S9, S6 §2, E1). **Đạt.**
- **Độ dài:** lệnh bible §6 nguyên văn (`awk -F'|' '/^\| [0-9]/{print $4}' script.vi.md | wc -w`, locale mặc định) chạy ngày 2026-11-10: **313** ≤ 330, khớp header (cũng 313 dưới UTF-8). Chưa gồm outro.

### 6. Lỗi

**Blocker: 0 · Major: 0 · Minor: 5** (không chặn gate)

| # | Mức độ | Vị trí | Vấn đề | Đề xuất (scriptwriter/lead quyết) |
|---|---|---|---|---|
| m1 | minor (tài liệu) | `script.vi.md` "Ghi chú cho fact-checker", dòng "Hạt giống vào (ds49)" | Ghi "ds49 chưa có script trong repo; … cần soát lại khi có script ds49". Lỗi thời: ds49 v1.3 đã có script, và đã soát khớp (mục 4). | Cập nhật: "ds49 v1.3 nhịp 16 khớp hook (đã soát 2026-11-10)". Không đổi VO. |
| m2 | minor (tài liệu) | `series/dinh-sinh/outline-s2.md` hàng 50, cột "Mầm tập sau" | Ghi "Kẻ gian đã lọt vào trong luỹ tre thì đi đâu cũng được — vì 'trong luỹ là người nhà'", trong khi script/ds51 nay là "kho chỉ hỏi tên" (hàng 51 đã đồng bộ). Script đúng, outline cũ hơn. | Lead đồng bộ hàng 50 với teaser hiện tại. Không ảnh hưởng video. |
| m3 | minor (rõ nghĩa) | Nhịp 12 VO | "tự kiểm vẫn đúng": "tự kiểm" lần đầu xuất hiện trong lời đọc ở nhịp 12 mà chưa được định nghĩa (nhịp 10 chỉ có chữ "ĐÚNG" trên hình). Người xem không biết "tự kiểm" là chính người giữ sổ soi lại chuỗi mã. Không sai kỹ thuật. | Không cần thu lại VO. Ở storyboard/caption nhịp 10 hoặc 12 thêm nhãn nhỏ "tự kiểm = soi lại chuỗi mã trong sổ". Nếu sau này thu lại nhịp 12 thì đổi thành "mà chuỗi mã vẫn khớp". |
| m4 | minor (visual) | Nhịp 4 visual | "Người vào kho đứng ngoài ô cửa điếm **nói việc mình**, anh Tuần viết": người xem có thể hiểu log chỉ ghi lời khai tự khai, trong khi truyện vừa có người lạ gian lận. Không sai nguồn nhưng làm yếu bài học "log đáng tin". | Sửa visual (không đổi VO): anh Tuần **nhìn** người ra vào và ghi (kèm đèn lồng), người vào kho đứng ngoài ô cửa, không chạm sổ. |
| m5 | minor (style) | Nhịp 7–11 on-screen | Thuật ngữ tiếng Anh trên màn hình: `audit log` + `append-only`, `separation of duties`, `hash`, `hash chain`, `tamper-evident`, `tamper-proof` = 1 chính + 6 liên quan, vượt gợi ý bible §6 nhịp 5 ("2–4 khái niệm liên quan") và dễ nặng cho người ngoài ngành (CLAUDE.md #5). Mỗi thuật ngữ đều chính xác và có nguồn. | Nếu muốn nhẹ hơn: coi `tamper-evident ≠ tamper-proof` là một cặp, giữ chữ nhỏ ở các thuật ngữ còn lại. Quyết định của storyboard; không chặn gate. |

### 7. Gate

`gates.fact_check: passed` (0 blocker, 0 major). `stage` chuyển `storyboard`. Lưu ý quy trình: thư mục tập đã có sẵn VO (2026-11-09), video render `exports/…vi.all.mp4` và `qa-frames` từ lần dựng trước (trước khi gate này được pass lại); các artifact ấy khớp script v2.2 ở những khung đã xem, nhưng bước storyboard/QA chính thức vẫn cần chạy theo pipeline (`qa-reviewer` bấm giờ bằng Thanh Bình, nghe lại nhịp 3, 9, 10, 14, kiểm mép nét theo season-2 §2.3). Nếu sửa m4 (visual) thì chỉ cần dựng lại cảnh nhịp 4; nếu sửa lời đọc ở bất kỳ nhịp nào thì phải thu lại nhịp đó và báo fact-check đối chiếu lại JSON.

---

## Lịch sử: lần kiểm 2026-11-01 (v1 failed → v2 passed)

> **Ghi chú 2026-11-03 (concept xóm):** các trích dẫn VO/tên cũ bên dưới (thị trấn, mốc dân số, "làng Lụa"...) là lịch sử của lần kiểm trước; script đã đổi (xem "Lịch sử sửa" trong `script.vi.md`). Kết luận kỹ thuật không đổi nhưng cần fact-check lại các câu VO đã đổi.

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
