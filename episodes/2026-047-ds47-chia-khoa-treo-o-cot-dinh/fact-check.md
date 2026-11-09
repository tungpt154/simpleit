# Fact-check — 2026-047-ds47-chia-khoa-treo-o-cot-dinh

## Kiểm lại độc lập v1.3 — 2026-11-09

- **Script đã kiểm:** script.vi.md **v1.3** (concept xóm 2026-11-03; F1–F6 của v1 đã vào v1.1)
- **Người/agent kiểm lại:** fact-checker (độc lập; không sửa script)
- **Ngày:** 2026-11-09
- **Kết quả hiện hành:** **passed** (0 blocker · 0 major · 2 minor mới, không chặn storyboard)

Phạm vi lần này: đọc lại toàn bộ cột VO / on-screen / visual của v1.3; đối chiếu chỗ đổi sau fact-check 2026-11-01 (nhịp 2 + cartouche, F1–F6 đã áp, teaser khớp ds48); tự mở lại nguồn gốc dùng trên video; chạy lệnh bible §6; đối chiếu liên tục với ds46 v1.3 và ds48 v1.3 (chỉ đọc, không đụng file tập khác).

### Chỗ đổi sau lần kiểm 2026-11-01

| Vị trí | Trước (v1 / ghi chú 2026-11-03) | v1.3 hiện tại | Kết quả |
|---|---|---|---|
| Nhịp 2 VO | "Thị trấn Đình Sinh năm ấy đã chừng mười bảy nghìn người. Bốn phường…" (v1.1/v1.2; v1 còn "hơn mười nghìn") | "Ở xóm Chợ, bốn phường ngày ngày lấy hàng ở kho." | **verified (ASSUMPTION).** Đúng season-2 §1 (cấm thị trấn / số dân) và §3 (kho lương, đình, bốn phường thuộc xóm Chợ). F5 cũ (lệch mốc dân số với ds44/ds48) **không còn áp dụng**. |
| Nhịp 2 on-screen | cartouche mốc dân số ("hơn 10.000" / "~17.000") | **Xóm Chợ** · `Than · Rèn · Nồi · Sửa xe` | **verified.** Bốn phường khớp ds21 v2.2 / ds36. Không còn số dân trên màn hình. |
| Nhịp 8 VO + on-screen | "đổi ngay khi có thợ nghỉ hay thấy dấu hiệu lộ" | "đổi khi có thợ nghỉ, và đổi ngay khi thấy dấu hiệu lộ" · "có thợ nghỉ · có dấu hiệu lộ → ngay" | **F1 đã sửa.** Chữ "ngay" chỉ còn ở vế lộ. |
| Nhịp 13 VO + on-screen | "Người rời nhóm, hay có dấu hiệu lộ, thì đổi ngay." | "Có người rời nhóm thì đổi; có dấu hiệu lộ thì đổi ngay." · "rời nhóm dùng chung → đổi · lộ → **đổi ngay**" | **F1 đã sửa.** Khớp IA-5 i ("when membership … changes"), không dẫn PS-4 cho chữ "ngay". |
| Nhịp 13 dòng nhỏ | "chỉ đổi khi có dấu hiệu lộ" | "chỉ **bắt** đổi khi có dấu hiệu lộ" | **F2 đã sửa.** Khớp S6 "SHALL NOT require … SHALL force". |
| Nhịp 14 VO + on-screen, Ý chính, Takeaway | "canh kỹ nhất" | "canh rất kỹ" | **F3 đã sửa.** Không còn so sánh tuyệt đối ngoài nguồn. |
| Header bible §6 | "chưa chạy / dự kiến ~325–334" | ghi **315**, đo lại 2026-11-03 trên v1.3 | **F4 đã sửa.** Mình chạy lại lệnh 2026-11-09: **315** (≤ 330). |
| Nhịp 14 nhãn | thiếu [S7]; S8/S9 ghi A | dòng nhỏ FACT [S7], bổ trợ [S8][S9]; `sources.md` đã hạ S8/S9 xuống B | **F6 đã sửa.** |

Không phát hiện "thị trấn", "vùng Đình Sinh", "cả vùng", hay mốc dân số nào còn trong VO / on-screen hiện hành. "làng bên" ở nhịp 17 là kho bản sao offsite của ds30/ds48, **không** gọi các xóm mùa 2 là làng — đúng ngoại lệ của season-2 §1.

### Nguồn gốc mở lại (2026-11-09)

Không tin tóm tắt researcher / lần kiểm 2026-11-01. Tự mở:

- **S1 CWE-798 (5.0, 2026-10-28):** Description, Outbound, Consequences, Mitigation outbound, Ex. 4 ("anyone who can read the file access to the resource"), Ex. 6 ("secrets manager … significant improvement") còn nguyên văn. Mapping ALLOWED-WITH-REVIEW.
- **S2 CWE-260 (5.0):** Description và Mitigation khớp. Mapping ALLOWED.
- **S6 SP 800-63B-4** (HTML `pages.nist.gov/800-63-4`): §3.1.1.2 mục 6 nguyên văn "SHALL NOT require subscribers to change passwords periodically. However, verifiers SHALL force a change if there is evidence…".
- **S7 Kubernetes Service Accounts:** "short-lived, automatically rotating token using the TokenRequest API"; RBAC / least privilege. Không nêu tên sản phẩm trên video.
- **S8** `draft-ietf-wimse-workload-identity-practices-08` (30/10/2026, hết hạn 3/5/2027): vẫn bản mới nhất trên datatracker. §1 static client credentials (passwords, API keys); §4.2 "bootstrapping problem of requiring a credential to obtain a credential"; "best practice to use a separate credential for each target". Boilerplate I-D → **hạng B**, giữ như 2026-11-01.
- **S9** `draft-ietf-wimse-arch-08` (06/07/2026, hết hạn 07/01/2027): vẫn bản mới nhất. §3.4.1 "Workloads often obtain their credentials without relying on pre-provisioned long-lived secrets. Instead, short-lived credentials…" — chữ "thường" trên màn hình đúng sắc thái "often". Hạng B.
- **S11 GitHub Docs** (Article Body API): "as a first step you need to revoke and/or rotate that secret"; "If you only rewrite your history and force push it, the commits with sensitive data may still be accessible elsewhere".
- **S12 OWASP Secrets Management** (bản master): §1 hardcode / config / share secrets; §2.2 nhiều hệ thống; §2.4 hạn chế người nhìn thấy chìa; §2.7.2 user credentials loại khỏi xoay định kỳ. Hạng B, chỉ bổ trợ.
- **S4 / S5:** lời control IA-5 a/d/f/g/i, IA-5(6)(+Discussion "highest security category"), IA-5(7), AC-6, PS-4 và các câu SP 800-57 §5.2–§5.5, §9.1, §9.3 đã được lần kiểm 2026-11-01 đối nguyên văn OSCAL/PDF; v1.3 không thêm khẳng định mới dựa trên hai nguồn này. Không mở lại toàn văn PDF lần này.

S3, S10 không dùng trên video — không mở lại.

### Tính liên tục

- **ds46 v1.3 teaser** ("các phường mở kho vẫn dùng mã khắc trên cột đình"; cột + phường rèn chép mã + chú Tào hay quên) khớp hook / nhịp 1–3. Thẻ bài nhịp 7 = tờ do nơi cấp thẻ ở đình (ds46), không phải thẻ chung đem đi khắp xóm.
- **ds48 v1.3 hook** ("Cửa kho khoá chắc, chìa giữ kỹ…"; cửa đóng, ổ nguyên, người lạ ôm sổ trên bờ ruộng) khớp teaser nhịp 17 (đã chỉnh ở v1.2). Không nói "cất chìa vào hòm thì sổ an toàn" (**⚠ 48 đạt**).
- **ds21 / ds36:** bốn phường Than · Rèn · Nồi · Sửa xe. **ds27:** thẻ bài, sổ quyền, chìa chỉ mở gian cần. **ds30:** làng bên = chỗ cất bản sao, không phải một xóm mùa 2.

### ⚠ 47 (season-2 §2 #5) — kiểm lại trên v1.3

| ⚠ | Kết quả |
|---|---|
| secret zero chỉ nguồn B; khái niệm có A | **Đạt.** VO chỉ "service phải chứng minh mình là ai" [S5 §9.1, S4 IA-5 a]. `secret zero` là nhãn nhỏ [S13]. Có chữ "thường". |
| đổi định kỳ chỉ cho bí mật dịch vụ (SP 800-63B-4) | **Đạt.** VO "Bí mật của service". Dòng nhỏ đã có "chỉ bắt đổi". |
| đổi khi người nghỉ dẫn IA-5 i, không dẫn SP 800-57 | **Đạt.** "ngay" không còn ở vế rời nhóm. |
| lộ / dấu hiệu lộ thì đổi ngay | **Đạt** [S5 §5.3, §5.5; S11]. |
| least privilege = chìa chỉ mở gian cần | **Đạt** (nhịp 7 + 12). |
| ⚠ 48 (tập kề) | **Đạt** (teaser). |

### Độ dài

Chạy nguyên lệnh bible §6 trong thư mục tập, locale mặc định:

`awk -F'|' '/^\| [0-9]/{print $4}' script.vi.md | wc -w` → **315** (trần mùa 2 ≤ 330). Khớp header v1.3. Chưa gồm outro. QA bấm giờ bằng Thanh Bình.

### Minor mới (không chặn gate; nên xử lý trước khi thu VO / storyboard)

- **R1 [minor, TTS]** Thuật ngữ tiếng Anh trong **lời đọc** chưa có trong `series/dinh-sinh/pronunciation.tsv`: **secrets management**, **API key**, **rotation**. (`least privilege` đã có, status `ok`. `API` đã có `ây-pi-ai`.) `secret zero` / `hard-coded credentials` / `audit log` / `secrets manager` chỉ trên màn hình — không cần dòng TTS trừ khi sau này đưa vào VO. Đề xuất thêm 3 dòng `untested` vào pronunciation.tsv (scriptwriter / voice; fact-checker không sửa file series).
- **R2 [minor, sản xuất]** Tên tập / teaser ds46 vẫn "Chìa khoá **treo** ở cột đình" trong khi truyện là mã **khắc**. Đã ghi ở lần kiểm 2026-11-01; không sai kỹ thuật, hook vẫn được nhịp 3 chứng minh. Không bắt đổi.

Không có minor nội dung kỹ thuật chưa xử lý. F1–F6 của v1 đã vào script.

### Gate

**passed.** Cho phép sang storyboard với script v1.3. Phải thu lại VO nhịp đã đổi (ít nhất nhịp 2; an toàn hơn là cả tập vì F1/F3 cũng đổi lời so với bản thu nếu có). QA nghe lại thuật ngữ mới sau khi thêm pronunciation.

---

## Báo cáo lịch sử — v1, 2026-11-01

> Các trích dẫn VO/tên cũ bên dưới (thị trấn, mốc dân số, "làng Lụa"…) là lịch sử của lần kiểm v1. Kết luận kỹ thuật gốc giữ nguyên; trạng thái hiện hành ở mục 2026-11-09.

- **Script đã kiểm:** script.vi.md (v1)
- **Người/agent kiểm:** fact-checker (độc lập)
- **Ngày:** 2026-11-01
- **Kết quả:** **passed** (0 blocker · 0 major · 6 minor). Các minor là đề xuất cho scriptwriter, nên sửa trước storyboard. Không cần kiểm lại nếu chỉ sửa đúng như đề xuất dưới đây.

Phương pháp: mình tự mở lại toàn bộ nguồn, không dựa vào tóm tắt của researcher. Tải về `/tmp` (thư mục riêng), PDF chuyển bằng `pdftotext -layout`, HTML bỏ thẻ, rồi tìm từng câu trích.
- **S4** (SP 800-53 Rev.5): đọc lời control trong catalog OSCAL (`usnistgov/oscal-content`, nhánh main). IA-5 a, d, f, g, i, IA-5(6), IA-5(7), AC-6, PS-4 a/b đều khớp nguyên văn. Có thêm một câu chưa được trích, quan trọng cho #14: phần Discussion của IA-5(6) viết "authenticators used to grant access to the systems are protected commensurate with the **highest** security category of information on the systems" (áp cho hệ thống chứa nhiều hạng thông tin mà không tách biệt tin cậy được). Lưu ý cho #13: PS-4 a là "Disable system access **within [Assignment: organization-defined time period]**", tức tổ chức tự định hạn, không bắt "ngay".
- **S5** (SP 800-57 Pt1 Rev.5): tất cả câu trích (§5.2, §5.3, §5.3.1 #4, §5.5, §5.5.2 #2/#6, §9.1, §9.3, §9.4) đều có nguyên văn. Thêm: §5.5 "Reporting a possible key compromise is the responsibility of anyone **suspecting**…". §8.3 có nhiều chỗ "compromise … becomes suspect or is confirmed. In this case, the key … shall be revoked". Tức là khoá nghi lộ cũng phải thu hồi.
- **S6** (SP 800-63B-4): §3.1.1.2 mục 6 khớp nguyên văn ("SHALL NOT require subscribers to change passwords periodically. However, verifiers SHALL force a change if there is evidence…").
- **S1, S2** (CWE-798, CWE-260, bản 5.0): mọi câu trích đều có (Description, Consequences, Mitigation outbound/front-end, Ex. 4, Ex. 6). CWE-260: Usage "ALLOWED". CWE-798: "ALLOWED-WITH-REVIEW".
- **S7** (Kubernetes Service Accounts, last modified 2026-03-16): khớp ("short-lived, automatically rotating token", "non-human account", least privilege).
- **S8, S9** (IETF WIMSE): đã kiểm datatracker, đây vẫn là bản mới nhất (practices-08 ngày 2026-10-30, arch-08 ngày 2026-07-06, chưa có -09). Câu trích khớp.
- **S11** (GitHub Docs), **S12** (OWASP, bản md trên master), **S13** (sách SPIFFE): câu trích khớp. S13 có đúng cụm "solve secret zero…". S12 §2.7.2 còn có câu "These should only be rotated if there is **suspicion or evidence** that they have been compromised".
- **S3, S10:** script không dùng nên mình không mở lại (S10 là vụ FTC; lead đã quyết không nêu tên công ty).
- **Độ dài:** mình chạy nguyên lệnh bible §6 trong repo: `awk -F'|' '/^\| [0-9]/{print $4}' script.vi.md | wc -w` ra **319**, dưới trần 330.
- **Tính liên tục:** đã đối chiếu ds27 (thẻ bài, sổ quyền, least privilege, chú Tào thủ kho), ds36 (bốn phường Than · Rèn · Nồi · Sửa xe), ds46 script v1 (teaser), ds48 script v1 (hook, nhịp 2), ds44 (mốc dân số), bible §3–§7, season-2 §2–§5, outline-s2 hàng 46–48 và ghi chú ⚠ 47, ⚠ 48.

## Hạng nguồn (quyết định của fact-checker)

| ID | Researcher ghi | Fact-checker | Lý do |
|---|---|---|---|
| S8, S9 | A (Internet-Draft) | **B** | Phần boilerplate của chính hai I-D ghi: "It is inappropriate to use Internet-Drafts as reference material or to cite them other than as 'work in progress.'" Đây chưa phải đặc tả. Không ảnh hưởng verdict: lời đọc ở #14 đã có nguồn A đỡ (S5 §9.1, S4 IA-5 a). Dòng nhỏ "nơi đang chạy service đứng ra chứng nhận, cấp danh tính ngắn hạn" có S7 (A) làm ví dụ cụ thể (nền tảng tự cấp token ngắn hạn, tự xoay cho service account). Xem F6. |
| S12, S13 | B | B | Chỉ dùng bổ trợ, và cho nhãn `secret zero`. Đúng tiêu chuẩn mùa 2. |

## Khẳng định

| # | Khẳng định (nguyên văn) | Vị trí | Loại | Nguồn | Verdict | Mức độ | Đề xuất |
|---|---|---|---|---|---|---|---|
| 1 | "Mã khoá kho lương, khắc ngay trên cột đình." | Hook (VO + on-screen) | ASSUMPTION | — | Nhịp 3 chứng minh ngay. Khớp teaser ds46 v1 ("các phường mở kho vẫn dùng mã khắc trên cột đình"). Không clickbait. Visual dặn không khắc chữ số hay mật khẩu thật, tốt. | — | — |
| 2 | "Thị trấn Đình Sinh năm ấy đã hơn mười nghìn người. Bốn phường ngày ngày lấy hàng ở kho." · cartouche "hơn 10.000 người" · `Than · Rèn · Nồi · Sửa xe` | Nhịp 2 | ASSUMPTION | — | Bốn phường khớp ds21/ds36. Câu "hơn mười nghìn" đúng về chữ, nhưng ds44 đã ghi "chừng mười lăm nghìn" và ds48 ghi "gần hai mươi nghìn". Đặt giữa hai tập đó, con số này nghe như dân số tụt lại. | minor (F5) | Xem F5 |
| 3 | Chú Tào hay quên, khắc mã lên cột, chép vào sổ mọi phường; thợ đông dần, người nghỉ vẫn thuộc mã; một mã mở cả kho; kho hao gạo, "không biết lộ từ đâu" | Nhịp 3–5 | ASSUMPTION | (S1, S2, S4 IA-5 i, S12 §1) | Truyện ánh xạ đúng: cột ≈ mã nguồn, sổ ≈ file cấu hình chép khắp nơi, thợ nghỉ ≈ thành viên nhóm thay đổi, một mã mở cả kho ≈ thiếu least privilege, không biết lộ từ đâu ≈ S12 §1 "services share the same secrets, which makes identifying the source of compromise or leak challenging". Chú Tào giữ đúng tính cách theo bible §3. Người thợ nghỉ không bị vẽ thành kẻ lấy gạo. Không vẽ cách lấy. | — | — |
| 4 | Chú Tào bào chữ trên cột. Cụ Bá: "Sổ các phường còn đó. Phải đổi khoá." | Nhịp 6 | ASSUMPTION | (S11) | Ánh xạ đúng F8. S11: "as a first step you need to revoke and/or rotate that secret". Lịch sử và bản clone "may still be accessible elsewhere". | — | — |
| 5 | Hòm giữ chìa có người giữ; trình thẻ bài → lấy chìa → ghi sổ; mỗi phường một chìa riêng, chỉ mở gian mình cần | Nhịp 7 | ASSUMPTION | (S5 §9.1; S4 AC-6) | Đúng hình ẩn dụ của season-2 §5 ("Hòm giữ chìa khoá, ghi sổ người mượn, đổi khoá theo mùa"). Không gọi là "hòm thư". "Thẻ bài" = xác thực, khớp ds27/ds46. Hai ý chìa riêng và chỉ mở gian mình cần đã được tách rõ (F4). | — | — |
| 6 | "Chìa đổi theo mùa, đổi ngay khi có thợ nghỉ hay thấy dấu hiệu lộ. Giá: phiền hơn." · on-screen "Đổi chìa: theo mùa · có thợ nghỉ · có dấu hiệu lộ → ngay" | Nhịp 8 | ASSUMPTION (ánh xạ FACT ở #13) | (S4 IA-5 f, i; S5 §5.3, §5.5) | "Theo mùa" là thời gian của làng, không phải chu kỳ thật, đúng. "Phiền hơn" là cái giá hiển nhiên của quy trình đã kể (bible §7.3). Chữ "ngay" gắn cho vế thợ nghỉ: xem F1. Nhịp 8 phải sửa cùng nhịp 13 cho hai chỗ khớp nhau. | minor (F1) | Xem F1 |
| 7 | "Trong hệ thống, đây là **secrets management**. Bí mật là mật khẩu, khoá, API key mà chương trình dùng để vào hệ thống khác." | Nhịp 9 | FACT | S1, S8 (B), S12 (B) | **verified**. S1 Description: "hard-coded credentials, such as a password or cryptographic key". Chiều Outbound: "connects to another system or component". S8 §1: "static client credentials (e.g., passwords, API keys)". Có câu dẫn cố định "Trong hệ thống" (bible §5). Ghi chú: cụm "secrets management" là tên dùng ở S12 (B). Nguồn A chỉ có "secrets manager" (S1 Ex. 6). Đủ cho một tên gọi. | — | — |
| 8 | "Mã trên cột là bí mật viết chết vào mã nguồn, file cấu hình: ai đọc được là vào được." · `hard-coded credentials` · CWE-798 · `password in config file` · CWE-260 | Nhịp 10 | FACT | S1, S2, S4 IA-5(7) | **verified**. S1 Ex. 4: "will allow anyone who can read the file access to the resource". S1 Consequences: "anybody with knowledge of this password can access the product". S2: "might be accessible to actors who do not know the password". Mã CWE và tên gọi đúng (CWE-798 "Use of Hard-coded Credentials", CWE-260 "Password in Configuration File"). Lời đọc gom cả mã nguồn lẫn file cấu hình vào "mã trên cột", trong khi truyện cho sổ phường ứng với file cấu hình. Visual đã tách đúng (cột ↔ code, sổ ↔ config), nên chấp nhận được. Dòng `password = ••••••` đã che, ghi là minh hoạ, đạt. | — | — |
| 9 | "Hòm chìa là nơi cất bí mật, kiểm bên xin là ai rồi mới trao, ghi mọi lần lấy." · `secrets manager` · "kiểm danh tính + quyền → trao" · `audit log` | Nhịp 11 | FACT | S1, S5 §9.1, §9.3, §5.5.2 #6; S12 (B) | **verified**. S5 §9.1: "only after verifying the identity and authorization of the requesting entity". "All access to keys should be recorded in audit logs … including both successful and failed attempts" (visual có dòng "từ chối", đúng ý). S1 Mitigation: cất ngoài code ở nơi "strongly-protected". Không nói "một kho duy nhất" hay "cất vào là xong" (F6 notes). | — | — |
| 10 | "Mỗi service một bí mật riêng, chỉ đủ quyền cho việc của nó: **least privilege**." · `one secret per service` · `least privilege` | Nhịp 12 | FACT | S5 §5.2, §5.5; S4 AC-6; S1; S8 (B) | **verified**. AC-6: "allowing only authorized accesses … necessary to accomplish assigned organizational tasks", "also applied to system processes". S5 §5.5: "using different keys for different purposes (e.g., different applications…)". Dấu ":" dồn cả câu vào nhãn least privilege. Nhưng on-screen đã tách hai nhãn, và vế "chỉ đủ quyền" đứng sát nhãn, nên ở mức beginner thì chấp nhận được. Nhắc ds27 đúng. | — | — |
| 11 | "Bí mật của service nên đổi định kỳ: **rotation**." · "định kỳ (chu kỳ do tổ chức tự định)" | Nhịp 13 | FACT | S4 IA-5 f; S5 §5.3; S7; S12 (B) | **verified**. IA-5 f: "Changing or refreshing authenticators [Assignment: organization-defined time period…]". S5 §5.3: cryptoperiod "Limits the amount of exposure if a single key is compromised". Không có con số chu kỳ nào, đạt. Có chữ "của service" và chữ "nên", không tuyệt đối hoá. **⚠ 47 (đổi định kỳ chỉ áp cho bí mật của dịch vụ) đạt.** | — | — |
| 12 | "Người rời nhóm, hay có dấu hiệu lộ, thì đổi ngay." · "có người rời nhóm dùng chung · có dấu hiệu lộ → **đổi ngay**" | Nhịp 13 | FACT | S4 IA-5 i, PS-4; S5 §5.3, §5.5, §8.3; S4 IA-5 d | **Vế "dấu hiệu lộ → đổi ngay": verified.** S5: "If a key is compromised, its cryptoperiod shall no longer be considered valid", "shall cease … shall be revoked", và khoá chỉ bị nghi ("becomes suspect") cũng phải thu hồi. **Vế "người rời nhóm → đổi ngay": partially.** IA-5 i viết "Changing authenticators for group or role accounts **when** membership … changes", tức là gắn với sự kiện, không có chữ "ngay". PS-4 "Upon termination" thì áp cho credential **của chính người nghỉ** (b), chứ không áp cho bí mật dùng chung. Và PS-4 a còn để tổ chức tự định hạn ("within [organization-defined time period]"). Chữ "ngay" vì vậy chặt hơn nguồn. Hướng đi thì an toàn, nhưng nó khiến hai mức khẩn cấp nghe như nhau. "Dấu hiệu lộ": xem quyết định Q2. **⚠ 47 (đổi khi có người nghỉ dẫn SP 800-53 IA-5 i, không dẫn SP 800-57): đạt.** Nhãn script dẫn [S4] đúng. | minor (F1) | Xem F1 |
| 13 | Dòng nhỏ: "mật khẩu của người dùng: không bắt đổi định kỳ, chỉ đổi khi có dấu hiệu lộ" · "xoá bí mật khỏi code chưa đủ, phải đổi" | Nhịp 13 on-screen | FACT | S6 §3.1.1.2 #6; S11; S12 §2.7.2 (B) | **Vế 1: partially (diễn đạt).** S6 cấm **bắt** đổi định kỳ, và "SHALL **force** a change if there is evidence". Nguồn chỉ nói về việc **bắt** đổi. Viết "chỉ đổi khi…" thì đọc thành người dùng không được tự đổi, nguồn không nói vậy. **Vế 2: verified** (S11). **⚠ 47 (SP 800-63B-4): đạt** về ý. | minor (F2) | Xem F2 |
| 14 | "Cái giá: nơi giữ bí mật thành chỗ phải canh kỹ nhất." · on-screen "secrets manager = chỗ phải canh kỹ nhất" | Nhịp 14 | FACT (suy luận) | S4 IA-5(6) + Discussion; S12 §2.2 (B); S13 (B) | **partially.** Từ IA-5(6) chỉ suy ra được: nơi giữ chìa của mọi gian phải được canh **ít nhất ngang gian quý nhất mà nó mở được** ("commensurate with the highest security category"). Nguồn không nói đó là chỗ phải canh kỹ **nhất** trong cả hệ thống. Chữ "nhất" là so sánh tuyệt đối, bible §7.4 khuyên tránh. Xem quyết định Q1. | minor (F3) | Xem F3 |
| 15 | "Và service phải chứng minh mình là ai mới được trao." · "bài toán chiếc chìa đầu tiên (`secret zero`)" · dòng nhỏ "thường: nơi đang chạy service đứng ra chứng nhận, cấp danh tính ngắn hạn" · visual "thẻ bài lấy từ đâu?" | Nhịp 14 | FACT | S5 §9.1; S4 IA-5 a (A); S7 (A); S8, S9 (B); S13 (B, thuật ngữ) | **verified.** Lời đọc chỉ nói điều có nguồn A (S5 §9.1, S4 IA-5 a "identity of the … service, or device receiving the authenticator"). Cụm `secret zero` chỉ là nhãn nhỏ trên màn hình, có nguồn S13. Ý "cần một bí mật để lấy bí mật" có ở S8 §4.2 và S13. Dòng "thường…" khớp S9 §3.4.1 ("often … short-lived credentials … provided by the infrastructure"). Có chữ "thường", không nói bài toán đã được giải hoàn toàn. Nhãn chưa ghi S7, tài liệu chính thức duy nhất mô tả cụ thể việc nền tảng cấp token ngắn hạn: xem F6. **⚠ 47 (secret zero) đạt.** | minor (F6, chỉ ở nhãn) | Xem F6 |
| 16 | "Khác với làng ở chỗ: trong hệ thống, người giữ hòm là chương trình; tốt nhất không ai nhìn thấy chìa." · on-screen "tốt nhất **không người nào** nhìn thấy chìa" | Nhịp 15 | FACT | S5 §5.5.2 #2, §9.3 (A); S12 §2.4 (B) | **verified.** S5 §9.3: "it is preferred that no humans be able to view keys". Chữ "tốt nhất" giữ đúng sắc thái "preferred". On-screen viết "không người nào" cho rõ là con người. Nhịp "Khác với làng" có nguồn A, **đạt season-2 §2.1**. Đúng chỗ ẩn dụ dễ làm hiểu sai (người giữ hòm cầm mọi chìa). | — | — |
| 17 | "Chìa khoá ai cũng biết thì không còn là chìa khoá." | Câu kết | OPINION | (S1 Consequences) | Câu của series, khớp outline hàng 47. Đúng về kỹ thuật. | — | — |
| 18 | "Nhưng rồi… không lấy được chìa, kẻ gian trộm luôn bản sao sổ nợ ở làng bên." · "Tập sau: Mất sổ là lộ cả làng" | Teaser | ASSUMPTION | — | Khớp outline hàng 47 (teaser) và hàng 48. Khớp ds48 v1: hook "Cửa kho khoá chắc, chìa giữ kỹ… mà nợ từng nhà vẫn lọt vào tay người lạ", nhịp 2 "bản sao mọi sổ, kể cả sổ nợ, đều cất ở làng bên". Không ngụ ý "cất chìa vào hòm thì sổ an toàn" (**⚠ 48 đạt**). Visual không vẽ cách vào kho. | — | — |
| 19 | Header: "Lệnh bible §6 chưa chạy… dự kiến ~325–334" | Header script | — | season-2 §2 #4 | Lệnh chạy trong repo ra **319**. Header chưa ghi kết quả lệnh như season-2 §2 #4 yêu cầu. | minor (F4) | Xem F4 |

## Quyết định cho các câu scriptwriter hỏi

- **Q1: "canh kỹ nhất" hay "canh rất kỹ"?** Chọn **"canh rất kỹ"**. IA-5(6) chỉ đỡ được ý "ngang mức gian quý nhất mà nó mở". Nó không đỡ ý "kỹ nhất trong cả hệ thống". Nếu muốn giữ nghĩa mạnh mà vẫn đúng nguồn, có thể viết "phải canh kỹ như gian quý nhất". Xem F3.
- **Q2: "có dấu hiệu lộ" hay "nghi lộ"?** **Giữ "có dấu hiệu lộ".** Cách nói này khớp S6 ("evidence") cho dòng mật khẩu người dùng, và với bí mật của service thì "dấu hiệu" đủ rộng để bao cả trường hợp nghi (S5 §5.5 "anyone suspecting", §8.3 "becomes suspect … shall be revoked"; S12 "suspicion or evidence"). Dùng một cụm cho cả nhịp 8, nhịp 13 và dòng nhỏ thì nhất quán. Không cần đổi theo chữ "nghi lộ" của outline.
- **Q3: "ngay" cho vế người rời nhóm có quá chặt không?** **Có, hơi chặt.** Lấy phương án scriptwriter đã đề xuất: "Có người rời nhóm thì đổi; có dấu hiệu lộ thì đổi ngay" (+2 âm tiết, tổng 321 ≤ 330). Xem F1.

## Danh sách lỗi & đề xuất (scriptwriter sửa; fact-checker không sửa script)

- **F1 [minor] Nhịp 13 (VO + on-screen) và nhịp 8 (VO + on-screen): chữ "ngay" gắn cho vế người rời nhóm.** IA-5 i viết "when membership … changes", không có chữ "ngay". PS-4 áp cho credential riêng của người nghỉ và cho tổ chức tự định hạn. Đề xuất:
  - Nhịp 13 VO: "Có người rời nhóm thì đổi; có dấu hiệu lộ thì đổi ngay."
  - Nhịp 13 on-screen: "có người rời nhóm dùng chung → đổi · có dấu hiệu lộ → **đổi ngay**".
  - Nhịp 8 VO, cho khớp: "Chìa đổi theo mùa, đổi khi có thợ nghỉ, và đổi ngay khi thấy dấu hiệu lộ."
  - Nhịp 8 on-screen: "theo mùa · có thợ nghỉ · có dấu hiệu lộ → ngay".
  Nhãn nguồn nhịp 13 vẫn là [S4][S5]. Ghi chú cho fact-checker: thôi dẫn "PS-4 Upon termination" làm căn cứ cho chữ "ngay".
- **F2 [minor] Nhịp 13, dòng nhỏ:** "mật khẩu của người dùng: không bắt đổi định kỳ, chỉ đổi khi có dấu hiệu lộ" → **"…không bắt đổi định kỳ, chỉ bắt đổi khi có dấu hiệu lộ"**. Nguồn chỉ nói về việc **bắt** đổi (S6 "SHALL NOT require… SHALL force"), không cấm người dùng tự đổi.
- **F3 [minor] Nhịp 14 (VO + on-screen) và các chỗ Ý chính, Takeaway trong script:** "chỗ phải canh kỹ nhất" → **"chỗ phải canh rất kỹ"** (hoặc "canh kỹ như gian quý nhất"). Số âm tiết không đổi. Ghi chú nguồn: S4 IA-5(6) kèm Discussion ("highest security category").
- **F4 [minor] Header script:** ghi kết quả lệnh bible §6: **319** (fact-checker chạy ngày 2026-11-01 trên v1). Nếu áp F1 và F5 thì chạy lại lệnh, dự kiến khoảng 322. Xoá dòng "dự kiến ~325–334" và câu "Phải chạy nguyên lệnh…".
- **F5 [minor] Nhịp 2, mốc dân số:** ds44 ghi "chừng mười lăm nghìn", ds48 ghi "gần hai mươi nghìn". Đề xuất "Thị trấn Đình Sinh năm ấy đã hơn mười lăm nghìn người", cartouche "hơn 15.000 người" (+1 âm tiết). Ngoài phạm vi tập này, mình báo cho lead: ds50 (17.000) và ds51 (15.000) đi lùi so với ds48 (gần 20.000). Nên thống nhất một đường dân số cho ds44–ds52.
- **F6 [minor, chỉ ở nhãn] Nhịp 14:** thêm **[S7]** vào nhãn nguồn của dòng nhỏ "nơi đang chạy service đứng ra chứng nhận, cấp danh tính ngắn hạn". S8 và S9 là Internet-Draft, mình xếp hạng B. S7 là tài liệu chính thức có mô tả cụ thể ("short-lived, automatically rotating token"). Trên video vẫn không nêu tên sản phẩm. Nếu `research/sources.md` được sửa, đổi hạng S8/S9 thành B (work in progress).

**Ghi chú (không phải lỗi):** tên tập "Chìa khoá **treo** ở cột đình" (theo outline) mà truyện lại là mã **khắc** trên cột. Không sai kỹ thuật, và hook được nội dung chứng minh. Nếu lead muốn tên khớp hình hơn thì đổi ở outline. Fact-checker không yêu cầu.

## Kiểm các ⚠ (season-2 §2 #5)

| ⚠ | Nội dung | Kết quả |
|---|---|---|
| 47 · secret zero | Cụm từ chỉ có ở nguồn B, khái niệm có nguồn A | **Đạt.** Lời đọc chỉ nói "service phải chứng minh mình là ai" [S5 §9.1, S4 IA-5 a]. `secret zero` là nhãn nhỏ [S13]. Không nói bài toán đã được giải hoàn toàn ("thường"). |
| 47 · đổi định kỳ | Áp cho chìa của dịch vụ, không cho mật khẩu người (SP 800-63B-4) | **Đạt.** VO nói "Bí mật của service". Dòng nhỏ chặn hiểu sai [S6], nên sửa câu chữ theo F2. |
| 47 · đổi khi có người nghỉ | Dẫn SP 800-53 IA-5 i, không dẫn SP 800-57 | **Đạt** về nguồn. Chữ "ngay" chặt hơn nguồn, xem F1. |
| 47 · lộ thì đổi ngay (brief) | Lộ hoặc nghi lộ thì đổi ngay | **Đạt** [S5 §5.3, §5.5, §8.3; S11]. |
| 47 · least privilege theo gian kho (brief, F4 notes) | Chìa chỉ mở gian phường cần | **Đạt** (nhịp 7 visual + VO, nhịp 12) [S4 AC-6]. |
| 48 (tập kề) | Không nói "đã cất chìa vào hòm thì sổ an toàn" | **Đạt** (teaser). |

## Code
- Không có code chạy được trên màn hình. `research/code/README.md` ghi lý do. Dòng `password = ••••••` ở nhịp 10 là minh hoạ đã che, không phải cú pháp của ngôn ngữ nào. Script ghi rõ điều này, đạt quy ước CLAUDE.md.

## Hook & tiêu đề
- Được nội dung chứng minh: **có**. Hook ↔ nhịp 3 (khắc mã) và nhịp 10 (bí mật viết chết trong mã). Teaser ds46 v1 dẫn thẳng vào hook. Xem ghi chú tên tập ở trên (không phải lỗi).

## Bảo mật, PII, ẩn danh
- [x] Không có thông tin nhạy cảm / PII. Không có giá trị bí mật nào, kể cả giá trị giả, trên màn hình.
- [x] Không tên công ty, không tên sản phẩm. Vụ FTC (S10) không vào video, đúng quyết định của lead.
- [x] Checklist ẩn danh: không áp dụng (không có EXPERIENCE).
- [x] Checklist bảo mật (SEC): có phần phòng thủ rõ (cất ngoài code, kiểm danh tính, audit, least privilege, rotation, đổi khi lộ). Không có exploit hay payload. Không mô tả cách tìm hoặc dùng bí mật bị lộ: nhịp 5 và 17 không vẽ ai lấy, lấy bằng cách nào. Không CVE. Không nêu chu kỳ đổi cụ thể.

## Tổng kết
- Blocker: 0 · Major: 0 · Minor: 6 (F1–F6)
- Gate: **passed**. Scriptwriter nên áp F1–F6 vào script v1.1 trước storyboard. Các sửa này chỉ thu hẹp câu chữ về đúng nguồn, không thêm khẳng định mới, nên không cần kiểm lại. Riêng F4 thì phải chạy lại lệnh bible §6 sau khi sửa và ghi số mới vào header.
