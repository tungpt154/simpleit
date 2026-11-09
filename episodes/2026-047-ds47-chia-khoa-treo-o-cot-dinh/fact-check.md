# Fact-check — 2026-047-ds47-chia-khoa-treo-o-cot-dinh

## Lần kiểm v1.3 (2026-11-09)

- **Script đã kiểm:** `script.vi.md` **v1.3** (concept xóm, 2026-11-03), toàn bộ VO + on-screen + visual + ghi chú.
- **Người/agent kiểm:** fact-checker (độc lập với scriptwriter)
- **Kết quả:** **passed** (0 blocker · 0 major · 2 minor, đều về tài liệu, không ảnh hưởng video). Không sửa `script.vi.md`.

### 1. F1–F6 của lần kiểm v1: đã áp đúng, khớp nguồn

| F | Yêu cầu | Trong v1.3 | Nguồn đối chiếu lại | Kết quả |
|---|---|---|---|---|
| F1 | "ngay" chỉ ở vế dấu hiệu lộ; vế người rời nhóm chỉ "thì đổi" | Nhịp 13 VO: "Có người rời nhóm thì đổi; có dấu hiệu lộ thì đổi ngay." On-screen: "có người rời nhóm dùng chung → đổi · có dấu hiệu lộ → **đổi ngay**". Nhịp 8 VO: "đổi khi có thợ nghỉ, và đổi ngay khi thấy dấu hiệu lộ"; on-screen "có dấu hiệu lộ → ngay" | S4 IA-5 i ("when membership… changes"), IA-5 d; S5 §5.3, §5.5, §8.3 ("becomes suspect") | **Đạt** |
| F2 | "chỉ bắt đổi khi có dấu hiệu lộ" | Dòng nhỏ nhịp 13: "mật khẩu của người dùng: không bắt đổi định kỳ, chỉ bắt đổi khi có dấu hiệu lộ" | S6 §3.1.1.2 #6 (PDF tải lại, nguyên văn) | **Đạt** |
| F3 | "canh rất kỹ" thay "kỹ nhất" | Nhịp 14 VO + on-screen, Ý chính, Takeaway đều "rất kỹ"; ghi chú gọi là suy luận | S4 IA-5(6) + Discussion ("highest security category") | **Đạt** |
| F4 | Header ghi kết quả lệnh bible §6 | Header: 315 | Chạy lại: 315 | **Đạt** |
| F5 | Nhất quán mốc dân số | Đã bỏ mốc dân số (v1.3), nhịp 2 chỉ còn xóm Chợ | season-2 §2 (không số dân) | **Đạt (hết áp dụng)** |
| F6 | Thêm [S7] vào nhãn nhịp 14; S8/S9 hạng B | Nhãn nhịp 14 có `dòng nhỏ FACT [S7], bổ trợ [S8][S9]`; sources.md S8/S9 ghi hạng B | S7 (không mở lại, xem phương pháp), S9 §3.4.1 | **Đạt** |

Các ⚠ 47 riêng:
- **"đổi định kỳ" chỉ cho bí mật service:** VO nhịp 13 mở đầu "Bí mật **của service** nên đổi định kỳ"; dòng nhỏ chặn hiểu sai cho mật khẩu người dùng; "chu kỳ do tổ chức tự định", không có con số chu kỳ ở bất kỳ đâu (kể cả "theo mùa" ở nhịp 8, là thời gian làng). **Đạt.**
- **"ngay" chỉ ở vế dấu hiệu lộ:** đã kiểm cả nhịp 8 và 13, VO lẫn on-screen. **Đạt.**
- **secret zero chỉ là nhãn:** VO không có cụm "secret zero"; chỉ có nhãn nhỏ on-screen kèm "bài toán chiếc chìa đầu tiên", dẫn [S13]. VO "service phải chứng minh mình là ai mới được trao" có nguồn A (S5 §9.1, S4 IA-5 a). Không nói bài toán đã giải xong. **Đạt.**
- **Không dạy tấn công (luật 9):** nhịp 5 và 17 không vẽ ai lấy, lấy bằng cách nào ("Không vẽ cách vào kho"); người thợ nghỉ không bị vẽ là kẻ lấy gạo; `password = ••••••` đã che; không có giá trị bí mật nào, kể cả giả; không tên sản phẩm/công ty; không CVE. **Đạt.**

### 2. Lời đọc (VO) ↔ `assets/audio/vo.vi/vo.original.json`

So sánh tự động từng chữ (chuẩn hoá khoảng trắng, bỏ `**` và nhãn *(tiếng mõ)*) cột VO của script với trường `text` của 17 nhịp trong JSON: **17/17 khớp từng chữ**. Nhịp 18 (outro) = "Follow kênh và ấn thích để không bỏ lỡ video mới!", khớp `series/dinh-sinh/outro.vi.txt`. Riêng nhịp 9, `tts_text` viết lại "API" thành "ây-pi-ai" cho TTS đọc, đây là chỉnh phát âm có chủ ý, không phải lệch lời; `text` vẫn là "API key". Tổng thời lượng JSON: 80,28s (trong khoảng 70–90s).

Lưu ý cho QA (không phải lỗi nội dung): `asr_diffs` ghi nhận ASR nghe sai ở nhiều nhịp (vd. nhịp 9 "API" → "ipi", nhịp 15 ASR không nghe ra "Khác với làng ở chỗ", nhịp 7 "Phường trình" → "vâng trên"). Phần lớn là nhiễu ASR với tiếng Việt, nhưng QA nên nghe lại nhịp 7, 9, 15 để chắc giọng đọc rõ chữ.

### 3. Tính liên tục

- **Concept xóm / season-2:** nhịp 2 "Ở xóm Chợ, bốn phường ngày ngày lấy hàng ở kho." khớp season-2 §1, §3 (xóm Chợ = lõi cũ: chợ, đình, kho lương, các phường). Không còn "thị trấn", không số dân (script không có chữ "thị trấn", "nghìn", "vùng"). Không "trưởng làng" ở lời thoại. "Làng bên" ở nhịp 17 chỉ nơi cất bản sao của ds30 (lệ mùa 1), cùng cách dùng với ds48 và outline-s2 hàng 47/48; không phải gọi một xóm là "làng bên" (season-2 §2 cấm cách sau).
- **ds27:** chú Tào thủ kho; thẻ bài = xác thực; sổ quyền / least privilege; nhịp 7 "nhắc ds27" cho chìa chỉ vừa gian của phường mình. Khớp.
- **ds36 v3:** bốn phường Than · Rèn · Nồi · Sửa xe (cartouche nhịp 2). Khớp.
- **ds46 v1.3:** teaser "các phường mở kho vẫn dùng mã khắc trên cột đình" ↔ hook + nhịp 3; dãy ký hiệu giả (không chữ số); "nơi cấp thẻ chung ở đình" và "thẻ bài" ở nhịp 7, 14 khớp. Khớp.
- **ds48 v1.3:** hook "Cửa kho khoá chắc, chìa giữ kỹ… mà nợ từng nhà vẫn lọt vào tay người lạ" ↔ visual teaser nhịp 17 (cửa đóng, ổ khoá nguyên, chỗ trống trên kệ, người lạ mặt trống ôm sổ trên bờ ruộng); "hòm giữ chìa ở đình" nhịp 16 khớp ds48 nhịp 13. Teaser không ngụ ý "cất chìa vào hòm thì sổ an toàn". **⚠ 48 đạt.**
- **Ẩn dụ (season-2 §5):** hòm giữ chìa + ghi sổ + đổi khoá theo mùa; không "hòm thư", không dùng "dấu/mã tóm tắt/thẻ tre" sai nghĩa. Lời đọc không có chữ "dấu" theo nghĩa ẩn dụ (chỉ "dấu hiệu lộ"). Bible §3: chú Tào hay quên, tốt bụng; người thợ nghỉ không bị biến thành kẻ xấu. Khớp.

### 4. Số âm tiết (lệnh bible §6)

Lệnh chạy nguyên văn trong thư mục tập, locale mặc định của shell (`LANG` rỗng): `awk -F'|' '/^\| [0-9]/{print $4}' script.vi.md | wc -w` → **315** (trần ≤ 330; còn 15). Khớp header v1.3. Dưới locale UTF-8, `wc -w` cho **301** (cũng ≤ 330). Chưa gồm outro. Số theo nhịp (locale mặc định): 9·14·16·15·13·18·30·20·27·22·19·15·22·24·22·11·18.

### 5. Phương pháp lần này

Mở lại và đối chiếu nguyên văn: S1 (CWE-798), S4 (catalog OSCAL IA-5 a/d/f/i, IA-5(6), IA-5(7)), S5 (SP 800-57: §9.1, §9.3/§5.5.2 #2, §5.3, "becomes suspect", "different keys for different purposes", "single key… one purpose", audit logs), S6 (SP 800-63B-4 §3.1.1.2 #6), S8 (draft-…-practices-08), S9 (draft-ietf-wimse-arch-08, hết hạn 2027-01-07), S11 (GitHub Docs). **Không mở lại** S2, S3, S7, S10, S12, S13 và nội dung AC-6/PS-4: các câu dùng từ các nguồn này không đổi từ v1 (đã mở ở lần kiểm 2026-11-01) và không có câu mới ở v1.1–v1.3. Câu đổi ở v1.3 (nhịp 2) không có khẳng định kỹ thuật.

### 6. Lỗi

- **Blocker: 0 · Major: 0 · Minor: 2** (không chặn gate)
  - **m1 [minor, tài liệu]** `script.vi.md` mục "Ghi chú cho fact-checker", dòng "Nếu lệnh bible §6 ra > 330, cắt theo thứ tự": mục (1) "nhịp 2 bỏ 'Bốn phường ngày ngày lấy hàng ở kho.' (−8)" đã lỗi thời vì nhịp 2 v1.3 là "Ở xóm Chợ, bốn phường ngày ngày lấy hàng ở kho." Không ảnh hưởng video (hiện 315 ≤ 330). Đề xuất khi tiện: cập nhật hoặc bỏ dòng.
  - **m2 [minor, tài liệu]** `series/dinh-sinh/outline-s2.md` hàng 47 vẫn ghi "ngay khi có người nghỉ", "ngay khi nghi lộ" và "canh kỹ nhất", trong khi script đã chủ ý hẹp lại theo F1/F3. Script đúng, outline cũ hơn. Đề xuất lead đồng bộ outline: "đổi khi có người nghỉ, và ngay khi có dấu hiệu lộ", "canh rất kỹ".
- Ghi chú (không phải lỗi, giữ từ lần kiểm trước): tên tập "Chìa khoá **treo** ở cột đình" (theo outline) còn truyện là mã **khắc** trên cột. Không sai kỹ thuật, hook được nội dung chứng minh.

### 7. Gate

`gates.fact_check: passed` (0 blocker, 0 major). `stage` giữ `fact-check`. Hai minor chỉ là tài liệu.

---

## Hạng nguồn (quyết định của fact-checker, giữ từ lần kiểm v1)

| ID | Researcher ghi | Fact-checker | Lý do |
|---|---|---|---|
| S8, S9 | A (Internet-Draft) | **B** | Phần boilerplate của chính hai I-D ghi: "It is inappropriate to use Internet-Drafts as reference material or to cite them other than as 'work in progress.'" Đây chưa phải đặc tả. Không ảnh hưởng verdict: lời đọc ở #14 đã có nguồn A đỡ (S5 §9.1, S4 IA-5 a). Dòng nhỏ "nơi đang chạy service đứng ra chứng nhận, cấp danh tính ngắn hạn" có S7 (A) làm ví dụ cụ thể (nền tảng tự cấp token ngắn hạn, tự xoay cho service account). Xem F6. |
| S12, S13 | B | B | Chỉ dùng bổ trợ, và cho nhãn `secret zero`. Đúng tiêu chuẩn mùa 2. |

## Bảng khẳng định (cập nhật theo v1.3)

| # | Khẳng định (nguyên văn) | Vị trí | Loại | Nguồn | Verdict | Mức độ | Đề xuất |
|---|---|---|---|---|---|---|---|
| 1 | "Mã khoá kho lương, khắc ngay trên cột đình." | Hook (VO + on-screen) | ASSUMPTION | — | Nhịp 3 chứng minh ngay. Khớp teaser ds46 v1 ("các phường mở kho vẫn dùng mã khắc trên cột đình"). Không clickbait. Visual dặn không khắc chữ số hay mật khẩu thật, tốt. | — | — |
| 2 | "Ở xóm Chợ, bốn phường ngày ngày lấy hàng ở kho." · cartouche **Xóm Chợ** · `Than · Rèn · Nồi · Sửa xe` | Nhịp 2 (**đổi ở v1.3**) | ASSUMPTION | — | Hết mốc dân số (season-2 §2: không số dân). Xóm Chợ = lõi cũ có kho lương, đình, các phường (season-2 §3). Bốn phường khớp ds36 v3. Không còn chữ "thị trấn". F5 cũ không còn áp dụng. | — | — |
| 3 | Chú Tào hay quên, khắc mã lên cột, chép vào sổ mọi phường; thợ đông dần, người nghỉ vẫn thuộc mã; một mã mở cả kho; kho hao gạo, "không biết lộ từ đâu" | Nhịp 3–5 | ASSUMPTION | (S1, S2, S4 IA-5 i, S12 §1) | Truyện ánh xạ đúng: cột ≈ mã nguồn, sổ ≈ file cấu hình chép khắp nơi, thợ nghỉ ≈ thành viên nhóm thay đổi, một mã mở cả kho ≈ thiếu least privilege, không biết lộ từ đâu ≈ S12 §1 "services share the same secrets, which makes identifying the source of compromise or leak challenging". Chú Tào giữ đúng tính cách theo bible §3. Người thợ nghỉ không bị vẽ thành kẻ lấy gạo. Không vẽ cách lấy. | — | — |
| 4 | Chú Tào bào chữ trên cột. Cụ Bá: "Sổ các phường còn đó. Phải đổi khoá." | Nhịp 6 | ASSUMPTION | (S11) | Ánh xạ đúng F8. S11: "as a first step you need to revoke and/or rotate that secret". Lịch sử và bản clone "may still be accessible elsewhere". | — | — |
| 5 | Hòm giữ chìa có người giữ; trình thẻ bài → lấy chìa → ghi sổ; mỗi phường một chìa riêng, chỉ mở gian mình cần | Nhịp 7 | ASSUMPTION | (S5 §9.1; S4 AC-6) | Đúng hình ẩn dụ của season-2 §5 ("Hòm giữ chìa khoá, ghi sổ người mượn, đổi khoá theo mùa"). Không gọi là "hòm thư". "Thẻ bài" = xác thực, khớp ds27/ds46. Hai ý chìa riêng và chỉ mở gian mình cần đã được tách rõ (F4). | — | — |
| 6 | "Chìa đổi theo mùa, đổi khi có thợ nghỉ, và đổi ngay khi thấy dấu hiệu lộ. Giá: phiền hơn." · on-screen "Đổi chìa: theo mùa · có thợ nghỉ · có dấu hiệu lộ → ngay" | Nhịp 8 (đã sửa v1.1) | ASSUMPTION (ánh xạ FACT ở #12) | (S4 IA-5 f, i; S5 §5.3, §5.5) | "Theo mùa" là thời gian của làng, không phải chu kỳ thật. Chữ "ngay" chỉ còn ở vế "dấu hiệu lộ" (VO và on-screen), vế thợ nghỉ gắn sự kiện, khớp IA-5 i ("when membership… changes"). Khớp nhịp 13. **F1 đã áp đúng.** | — | — |
| 7 | "Trong hệ thống, đây là **secrets management**. Bí mật là mật khẩu, khoá, API key mà chương trình dùng để vào hệ thống khác." | Nhịp 9 | FACT | S1, S8 (B), S12 (B) | **verified**. S1 Description: "hard-coded credentials, such as a password or cryptographic key". Chiều Outbound: "connects to another system or component". S8 §1: "static client credentials (e.g., passwords, API keys)". Có câu dẫn cố định "Trong hệ thống" (bible §5). Ghi chú: cụm "secrets management" là tên dùng ở S12 (B). Nguồn A chỉ có "secrets manager" (S1 Ex. 6). Đủ cho một tên gọi. | — | — |
| 8 | "Mã trên cột là bí mật viết chết vào mã nguồn, file cấu hình: ai đọc được là vào được." · `hard-coded credentials` · CWE-798 · `password in config file` · CWE-260 | Nhịp 10 | FACT | S1, S2, S4 IA-5(7) | **verified**. S1 Ex. 4: "will allow anyone who can read the file access to the resource". S1 Consequences: "anybody with knowledge of this password can access the product". S2: "might be accessible to actors who do not know the password". Mã CWE và tên gọi đúng (CWE-798 "Use of Hard-coded Credentials", CWE-260 "Password in Configuration File"). Lời đọc gom cả mã nguồn lẫn file cấu hình vào "mã trên cột", trong khi truyện cho sổ phường ứng với file cấu hình. Visual đã tách đúng (cột ↔ code, sổ ↔ config), nên chấp nhận được. Dòng `password = ••••••` đã che, ghi là minh hoạ, đạt. | — | — |
| 9 | "Hòm chìa là nơi cất bí mật, kiểm bên xin là ai rồi mới trao, ghi mọi lần lấy." · `secrets manager` · "kiểm danh tính + quyền → trao" · `audit log` | Nhịp 11 | FACT | S1, S5 §9.1, §9.3, §5.5.2 #6; S12 (B) | **verified**. S5 §9.1: "only after verifying the identity and authorization of the requesting entity". "All access to keys should be recorded in audit logs … including both successful and failed attempts" (visual có dòng "từ chối", đúng ý). S1 Mitigation: cất ngoài code ở nơi "strongly-protected". Không nói "một kho duy nhất" hay "cất vào là xong" (F6 notes). | — | — |
| 10 | "Mỗi service một bí mật riêng, chỉ đủ quyền cho việc của nó: **least privilege**." · `one secret per service` · `least privilege` | Nhịp 12 | FACT | S5 §5.2, §5.5; S4 AC-6; S1; S8 (B) | **verified**. AC-6: "allowing only authorized accesses … necessary to accomplish assigned organizational tasks", "also applied to system processes". S5 §5.5: "using different keys for different purposes (e.g., different applications…)". Dấu ":" dồn cả câu vào nhãn least privilege. Nhưng on-screen đã tách hai nhãn, và vế "chỉ đủ quyền" đứng sát nhãn, nên ở mức beginner thì chấp nhận được. Nhắc ds27 đúng. | — | — |
| 11 | "Bí mật của service nên đổi định kỳ: **rotation**." · "định kỳ (chu kỳ do tổ chức tự định)" | Nhịp 13 | FACT | S4 IA-5 f; S5 §5.3; S7; S12 (B) | **verified.** IA-5 f: "Changing or refreshing authenticators [Assignment: organization-defined time period by authenticator type]…". S5 §5.3: cryptoperiod "Limits the amount of exposure if a single key is compromised". Không có con số chu kỳ nào. "đổi định kỳ" chỉ gắn với "Bí mật của service", có "nên". **⚠ 47 (đổi định kỳ chỉ cho bí mật service) đạt.** | — | — |
| 12 | "Có người rời nhóm thì đổi; có dấu hiệu lộ thì đổi ngay." · "có người rời nhóm dùng chung → đổi · có dấu hiệu lộ → **đổi ngay**" | Nhịp 13 (đã sửa v1.1) | FACT | S4 IA-5 i, d; S5 §5.3, §5.5, §8.3 | **verified.** Vế người rời nhóm: IA-5 i "Changing authenticators for group or role accounts when membership to those accounts changes" (đối chiếu lại catalog OSCAL), VO không có chữ "ngay", đúng nguồn. Vế dấu hiệu lộ: S5 "If a key is compromised, its cryptoperiod shall no longer be considered valid"; khoá "becomes suspect" cũng phải thu hồi (§8.3, đã tìm lại cụm "becomes suspect" trong S5); IA-5 d (thủ tục cho authenticator lost/compromised). "Ngay" chỉ ở vế này. **⚠ 47 (đổi khi có người nghỉ dẫn SP 800-53 IA-5 i, không dẫn SP 800-57): đạt.** | — | — |
| 13 | Dòng nhỏ: "mật khẩu của người dùng: không bắt đổi định kỳ, chỉ bắt đổi khi có dấu hiệu lộ" · "xoá bí mật khỏi code chưa đủ, phải đổi" | Nhịp 13 on-screen (đã sửa v1.1) | FACT | S6 §3.1.1.2 #6; S11; S12 §2.7.2 (B) | **verified.** S6 (tải lại PDF, mục 6): "Verifiers and CSPs SHALL NOT require subscribers to change passwords periodically. However, verifiers SHALL force a change if there is evidence that the authenticator has been compromised." "Bắt" khớp "require/force", không nói người dùng bị cấm tự đổi. Vế 2: S11 "as a first step you need to revoke and/or rotate that secret" (khớp). **F2 đã áp đúng.** | — | — |
| 14 | "Cái giá: nơi giữ bí mật thành chỗ phải canh rất kỹ." · on-screen "secrets manager = chỗ phải canh rất kỹ" | Nhịp 14 (đã sửa v1.1) | FACT (suy luận) | S4 IA-5(6) + Discussion; S12 §2.2 (B) | **verified (ở mức suy luận có đánh dấu).** IA-5(6): "Protect authenticators commensurate with the security category of the information to which use of the authenticator permits access"; Discussion: "…protected commensurate with the highest security category of information on the systems" (xác nhận lại trong catalog). "Rất kỹ" không so sánh tuyệt đối như "kỹ nhất". Ghi chú script đã gọi đây là suy luận. **F3 đã áp đúng** (VO, on-screen, Ý chính, Takeaway đều "rất kỹ"). | — | — |
| 15 | "Và service phải chứng minh mình là ai mới được trao." · "bài toán chiếc chìa đầu tiên (`secret zero`)" · dòng nhỏ "thường: nơi đang chạy service đứng ra chứng nhận, cấp danh tính ngắn hạn" · visual "thẻ bài lấy từ đâu?" | Nhịp 14 | FACT | S5 §9.1; S4 IA-5 a (A); S7 (A); S8, S9 (B); S13 (B, thuật ngữ) | **verified.** VO chỉ nói điều có nguồn A: S5 §9.1 "only after verifying the identity and authorization of the requesting entity"; S4 IA-5 a "…identity of the individual, group, role, service, or device receiving the authenticator". `secret zero` chỉ là nhãn nhỏ trên màn hình (S13; chưa mở lại lần này, đã kiểm 2026-11-01). Ý "cần một credential để lấy credential": S8 §4.2 "avoiding the bootstrapping problem of requiring a credential to obtain a credential" (khớp). Dòng nhỏ: S9 §3.4.1 "Workloads often obtain their credentials without relying on pre-provisioned long-lived secrets. Instead, short-lived credentials are established through mechanisms provided by the infrastructure…" (khớp, dòng 1092–1095); có chữ "thường"; không nói bài toán đã giải xong. Nhãn script đã có [S7], S8/S9 hạng B. **F6 đã áp đúng. ⚠ 47 (secret zero) đạt.** | — | — |
| 16 | "Khác với làng ở chỗ: trong hệ thống, người giữ hòm là chương trình; tốt nhất không ai nhìn thấy chìa." · on-screen "tốt nhất **không người nào** nhìn thấy chìa" | Nhịp 15 | FACT | S5 §5.5.2 #2, §9.3 (A); S12 §2.4 (B) | **verified.** S5 §9.3: "it is preferred that no humans be able to view keys". Chữ "tốt nhất" giữ đúng sắc thái "preferred". On-screen viết "không người nào" cho rõ là con người. Nhịp "Khác với làng" có nguồn A, **đạt season-2 §2.1**. Đúng chỗ ẩn dụ dễ làm hiểu sai (người giữ hòm cầm mọi chìa). | — | — |
| 17 | "Chìa khoá ai cũng biết thì không còn là chìa khoá." | Câu kết | OPINION | (S1 Consequences) | Câu của series, khớp outline hàng 47. Đúng về kỹ thuật. | — | — |
| 18 | "Nhưng rồi… không lấy được chìa, kẻ gian trộm luôn bản sao sổ nợ ở làng bên." · "Tập sau: Mất sổ là lộ cả làng" | Teaser | ASSUMPTION | — | Khớp outline hàng 47 (teaser) và hàng 48. Khớp ds48 v1: hook "Cửa kho khoá chắc, chìa giữ kỹ… mà nợ từng nhà vẫn lọt vào tay người lạ", nhịp 2 "bản sao mọi sổ, kể cả sổ nợ, đều cất ở làng bên". Không ngụ ý "cất chìa vào hòm thì sổ an toàn" (**⚠ 48 đạt**). Visual không vẽ cách vào kho. | — | — |
| 19 | Header: số âm tiết 315 | Header script | — | season-2 §2 #4 | Chạy lại nguyên lệnh bible §6 trong repo (locale mặc định): **315** ≤ 330. Khớp header. (Dưới locale UTF-8 `wc -w` ra 301, cũng ≤ 330.) **F4 đã áp đúng.** | — | — |

## Kiểm các ⚠ (season-2 §2 #5) — kết quả với v1.3

| ⚠ | Nội dung | Kết quả |
|---|---|---|
| 47 · secret zero | Cụm từ chỉ có ở nguồn B, khái niệm có nguồn A | **Đạt.** Lời đọc chỉ nói "service phải chứng minh mình là ai" [S5 §9.1, S4 IA-5 a]. `secret zero` là nhãn nhỏ [S13]. Không nói bài toán đã được giải hoàn toàn ("thường"). |
| 47 · đổi định kỳ | Áp cho chìa của dịch vụ, không cho mật khẩu người (SP 800-63B-4) | **Đạt.** VO nói "Bí mật của service". Dòng nhỏ chặn hiểu sai [S6], F2 đã áp. |
| 47 · đổi khi có người nghỉ | Dẫn SP 800-53 IA-5 i, không dẫn SP 800-57 | **Đạt.** F1 đã áp: "ngay" không còn ở vế người nghỉ. |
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
- Blocker: 0 · Major: 0 · Minor: 2 (m1, m2, tài liệu)
- Gate: **passed** (v1.3, 2026-11-09). Không cần sửa script để qua gate. Mọi thay đổi nội dung sau này → reset `fact_check: pending` (docs/03 Gate rules).
