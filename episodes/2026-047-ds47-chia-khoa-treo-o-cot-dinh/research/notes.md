# Notes — 2026-047-ds47-chia-khoa-treo-o-cot-dinh

> Researcher, 2026-11-01. Nguồn: `sources.md` (S1–S13). Mọi nguồn đã mở và đọc nguyên văn. Không viết script ở đây. Nội dung chỉ ở mức phòng thủ: không mô tả cách tìm/khai thác bí mật bị lộ.

## 1. Tóm tắt dễ hiểu

- **"Bí mật" (secret) là gì.** Mật khẩu, khoá mã hoá, API key, token… mà một chương trình dùng để chứng minh nó được phép vào một hệ thống khác [S1 Description, S12 §1]. Trong tập này, "chìa/mã khoá kho" = bí mật mà **phường (dịch vụ)** dùng để mở **kho (database, dịch vụ khác)**.
- **Vấn đề: viết chết bí mật vào mã hoặc cấu hình.** CWE-798 mô tả đúng điểm yếu này: "The product contains hard-coded credentials, such as a password or cryptographic key" [S1]. Ở chiều "outbound" — chương trình kết nối tới hệ thống khác và mang sẵn mật khẩu trong mã — giống phường mang mã kho [S1 Technical Nuance]. Hậu quả: nếu mật khẩu "is ever discovered or published (a common occurrence on the Internet), then anybody with knowledge of this password can access the product" [S1]. Chép mật khẩu vào file cấu hình cũng là một điểm yếu riêng (CWE-260) [S2]; ai đọc được file là vào được tài nguyên [S1 Ex. 4]. NIST cũng có control riêng: không nhúng authenticator tĩnh chưa mã hoá vào ứng dụng hay "other forms of static storage" [S4 IA-5(7)].
- **Dời sang file khác chưa đủ.** CWE-798 nói rõ chuyển mật khẩu ra file cấu hình riêng "is not a complete fix" vì vẫn là chữ rõ trên máy; dùng "a secrets manager in addition to proper file permissions would be a significant improvement", và giải pháp đầy đủ "would depend on the specific context" [S1 Ex. 6]. → không nói "cứ cất vào kho bí mật là xong".
- **Cất ở một nơi được bảo vệ, có kiểm soát ai lấy.** CWE: cất bí mật "outside of the code in a strongly-protected, encrypted configuration file or database that is protected from access by all outsiders" [S1 Mitigation]. NIST SP 800-57: chỉ cấp quyền "after verifying the identity and authorization of the requesting entity" [S5 §9.1]; bảo vệ nội dung authenticator khỏi lộ/sửa [S4 IA-5 g]. OWASP: nhu cầu "centralize the storage, provisioning, auditing, rotation and management of secrets" [S12 §1] — lưu ý "tập trung" có thể là **nhiều** hệ thống được chuẩn hoá, không bắt buộc đúng một cái [S12 §2.2].
- **Ghi sổ ai lấy.** "All access to keys should be recorded in audit logs … including both successful and failed attempts" [S5 §9.1]; mọi truy cập khoá dạng rõ "shall be traceable to the entity accessing them, regardless of whether the entity is a human, device, application, or process" [S5 §9.3]. OWASP liệt kê tối thiểu: ai xin bí mật, cho hệ thống/vai nào, được duyệt hay bị từ chối, dùng lúc nào, ai sửa [S12 §2.6].
- **Mỗi phường một chìa riêng.** Một khoá cho một mục đích; "Limiting the use of a key limits the damage that could be done if the key is compromised" [S5 §5.2]; dùng khoá khác nhau cho các ứng dụng khác nhau thu hẹp phần bị lộ [S5 §5.5]. OWASP: khi các dịch vụ dùng chung bí mật thì khó biết lộ từ đâu [S12 §1]. Thực hành workload identity: "use a separate credential for each target" [S8 §4.2].
- **…và mỗi chìa chỉ mở đúng chỗ phường cần (least privilege).** "allowing only authorized accesses … necessary to accomplish assigned organizational tasks", áp cả cho process [S4 AC-6]. CWE: bí mật front-end dùng "should be limited at the back end to only performing actions valid for the front end, as opposed to having full access" [S1]. Chìa riêng **mà mở được cả kho** thì vẫn sai một nửa — xem §5 F4.
- **Đổi khoá định kỳ (rotation).** Với khoá mật mã, NIST dùng khái niệm **cryptoperiod** — khoảng thời gian một khoá được phép dùng; cryptoperiod hợp lý "Limits the amount of exposure if a single key is compromised" và giới hạn thời gian kẻ gian có để vượt các lớp bảo vệ khoá [S5 §5.3]; "In general, short cryptoperiods enhance security" [S5 §5.3.1]. Với authenticator nói chung (mật khẩu, khoá, chứng chỉ…): đổi hoặc làm mới theo chu kỳ **do tổ chức tự định** "or when [organization-defined events] occur" [S4 IA-5 f]. OWASP: xoay đều để bí mật bị trộm "will only work for a short time" [S12 §2.7.2]. Không có chu kỳ chung — tuỳ loại bí mật, từ phút tới năm [S12 §2.7.2; S5 §5.3.1].
- **Đổi ngay khi có người nghỉ.** Đây là chỗ tập này khớp nhất với nguồn: NIST SP 800-53 yêu cầu "Changing authenticators for group or role accounts when membership to those accounts changes" [S4 IA-5 i] — mã kho **dùng chung** mà một thợ nghỉ thì phải đổi mã, vì không "thu hồi" được trí nhớ của người đó. Credential **riêng** của người nghỉ thì thu hồi [S4 PS-4 b]. SP 800-57 xếp "Personnel turnover" là một yếu tố khi chọn độ dài cryptoperiod [S5 §5.3.1 #4].
- **Lộ hoặc nghi lộ thì đổi ngay, không đợi tới mùa.** "If a key is compromised, its cryptoperiod shall no longer be considered valid" [S5 §5.3]; khoá bị lộ "shall be revoked" [S5 §5.5]; có thủ tục cho authenticator "lost or compromised" [S4 IA-5 d]. GitHub: lỡ đẩy bí mật lên repo thì bước đầu tiên là "revoke and/or rotate that secret" — xoá khỏi lịch sử thôi thì bản cũ "may still be accessible elsewhere" [S11].
- **Cái giá 1: hòm chìa thành nơi phải canh kỹ nhất.** Authenticator phải được bảo vệ "commensurate with the security category of the information to which use of the authenticator permits access" [S4 IA-5(6)] → hòm giữ chìa của mọi kho thì phải canh theo mức của kho quý nhất (đây là **suy luận** từ IA-5(6), không phải câu trích). OWASP: chính "primary secret" của kho bí mật cũng phải cất ở nơi khác [S12 §2.2].
- **Cái giá 2: phiền hơn, và hòm phải luôn mở.** Phường phải đi lấy chìa, phải có quy trình đổi khoá; nếu kho bí mật ngừng thì có thể không lấy được bí mật để khôi phục dịch vụ [S12 §2.1, §2.9 — **hạng B**, không tìm được A].
- **⚠ Secret zero: phường phải chứng minh mình là ai với người giữ hòm.** Người giữ hòm chỉ đưa chìa sau khi xác minh danh tính bên xin [S5 §9.1; S4 IA-5 a "Verifying … the identity of the … service, or device receiving the authenticator"]. Nhưng để chứng minh, phường lại cần **một thứ gì đó** — nếu đó lại là một mật khẩu thì vòng lặp quay lại: "protecting access to one secret results in a new secret you need to protect" [S13]. IETF gọi đây là "the bootstrapping problem of requiring a credential to obtain a credential" [S8 §4.2]. Cách làm phổ biến: **nền tảng đang chạy chương trình** chứng nhận chương trình (attestation) và cấp danh tính ngắn hạn, thay cho bí mật dài hạn cài sẵn [S8 §1, §4.2; S9 §3.4.1; S7]. Nối với ds46 (một nơi cấp thẻ mà các làng cùng tin).

## 2. Khẳng định dự kiến trong brief — kết quả

| # | Khẳng định (brief) | Kết quả | Nguồn | Ghi chú |
|---|---|---|---|---|
| 1 | Hard-coded credentials là điểm yếu được liệt kê (CWE-798) | **verified** | S1; thêm S2, S3, S4 IA-5(7) | CWE 5.0 (2026-10-28). Không dùng thứ hạng Top 25. |
| 2 | Bí mật nên lưu tập trung, mã hoá, có kiểm soát truy cập và audit (OWASP) | **verified** — nhưng brief chỉ dẫn nguồn **B** | A: S1 Mitigation, S5 §9.1, §9.3, §5.5.2, S4 IA-5 g; B: S12 §1, §2.3, §2.6 | Phải dẫn thêm nguồn A (F2). "Tập trung" = chuẩn hoá, có thể nhiều hệ thống [S12 §2.2]. |
| 3 | Rotation định kỳ và khi nghi lộ / nhân sự rời đi (NIST SP 800-57 cryptoperiod) | **partially** (sai chỗ dẫn một phần) | định kỳ: S5 §5.3, S4 IA-5 f; nghi lộ: S5 §5.3, §5.5, S4 IA-5 d; **người rời đi: S4 IA-5 i, PS-4 b** | SP 800-57 chỉ nói về **khoá mật mã** và chỉ coi "personnel turnover" là yếu tố ảnh hưởng độ dài cryptoperiod — không có quy tắc "đổi khi người rời đi" (F1). Không áp "đổi định kỳ" cho mật khẩu người dùng [S6] (F3). |
| 4 | Least privilege: mỗi dịch vụ chỉ có bí mật nó cần | **verified** | S4 AC-6; S1 Mitigation; S5 §5.2; S7; B: S12 §2.3 | Nên tách hai ý: (a) dịch vụ chỉ lấy được bí mật của nó; (b) bí mật đó chỉ mở đúng việc nó cần (F4). |
| 5 | "Secret zero": dịch vụ cần một danh tính ban đầu để xác thực với kho bí mật | **verified (khái niệm)**; **thuật ngữ chỉ có nguồn B** | khái niệm: S5 §9.1, S4 IA-5 a, S8 §1/§4.2, S9 §3.4.1; thuật ngữ: S13 | S8, S9 là Internet-Draft (chưa phải RFC). |

## 3. Ánh xạ làng → kỹ thuật (outline hàng 47)

| Trong làng | Kỹ thuật | Khớp? | Nguồn |
|---|---|---|---|
| Chú Tào khắc mã khoá kho lên cột đình | bí mật viết chết trong mã nguồn | khớp | S1, S4 IA-5(7) |
| Chép mã vào sổ mọi phường | bí mật trong file cấu hình chép đi khắp nơi | khớp | S2; S1 Ex. 4; S12 §1 "littered throughout configuration files" |
| Thợ đã nghỉ vẫn biết mã | bí mật dùng chung không đổi khi thành viên thay đổi | khớp | S4 IA-5 i, PS-4 b |
| Hòm giữ chìa có người giữ | kho bí mật (secrets manager) có kiểm soát truy cập | khớp, có sắc thái K1 (người giữ là chương trình) | S1, S5 §9.1 |
| Phường cần thì đến lấy, ghi sổ | lấy lúc chạy + audit log | khớp | S5 §9.1, §9.3; S12 §2.6 |
| Mỗi phường một chìa riêng | bí mật riêng mỗi dịch vụ | khớp | S5 §5.2, §5.5; S8 §4.2 |
| Đổi khoá theo mùa | rotation định kỳ | khớp (cho bí mật của dịch vụ; không cho mật khẩu người dùng — S6) | S5 §5.3; S4 IA-5 f |
| Đổi ngay khi có người nghỉ | đổi authenticator nhóm khi thành viên đổi | khớp chính xác | S4 IA-5 i |
| Hòm chìa thành nơi phải canh kỹ nhất | kho bí mật là mục tiêu giá trị cao | khớp (suy luận) | S4 IA-5(6); S12 §2.2; S13 |
| Phường phải chứng minh mình là ai với người giữ hòm | secret zero / bootstrap identity | khớp | S5 §9.1; S8 §4.2; S9 §3.4.1; S13 |

Lưu ý ẩn dụ: theo bảng mùa 2, "**Hòm giữ chìa khoá, ghi sổ người mượn, đổi khoá theo mùa**" = secrets management. Đừng gọi là "hòm thư" (= message queue). "Thẻ bài" (= xác thực, ds46) là thứ phường trình cho người giữ hòm — dùng đúng hình này cho secret zero.

## 4. Nhịp "Khác với làng ở chỗ…" — các phương án có nguồn

- **K1 (khuyến nghị): người giữ hòm là một chương trình, và tốt nhất không ai nhìn thấy chìa.** "Khác với làng ở chỗ: trong hệ thống, người giữ hòm là một chương trình, và tốt nhất là không người nào phải nhìn thấy chìa — phường lấy chìa tự động." Nguồn A: S5 §5.5.2 #2 ("Preventing humans from viewing plaintext secret … keys"), S5 §9.3 ("it is preferred that no humans be able to view keys"); B: S12 §2.4 ("limit or remove the human interaction with the actual secrets"). Lợi: chỉ đúng chỗ ẩn dụ "chú giữ hòm" dễ khiến người xem nghĩ có một người cầm mọi mật khẩu.
- **K2: phường không có mặt để trình — chính nền tảng chứng nhận nó là ai.** "Khác với làng ở chỗ: phường là chương trình, không có mặt mũi để trình; thường chính nơi đang chạy nó đứng ra chứng nhận, và cấp cho nó một thẻ ngắn hạn." Nguồn A: S8 §1, §4.2; S9 §3.4.1; S7. Lợi: trực tiếp xử lý ⚠ secret zero. Rủi ro: dài, nhiều ý — khó gói trong 3–5 giây; S8/S9 là Internet-Draft (dựa thêm S7 là tài liệu chính thức).
- **K3: "đổi theo mùa" không áp cho mật khẩu của người.** "Khác với làng ở chỗ: đổi định kỳ là cho chìa của phường; mật khẩu của người thì NIST khuyên chỉ đổi khi có dấu hiệu lộ." Nguồn A: S6 §3.1.1.2 mục 6; B: S12 §2.7.2. Lợi: chặn hiểu sai phổ biến (bắt người dùng đổi mật khẩu 90 ngày/lần). Rủi ro: lệch khỏi chuyện chính (phường, kho).
- **K4: chìa không cần cất lâu — có thể cấp mới mỗi lần, tự hết hạn.** "Khác với làng ở chỗ: kho bí mật có thể làm chìa mới cho mỗi lần lấy, dùng xong tự hết hạn." Nguồn A: S7 ("short-lived, automatically rotating token"), S8 §3.2; B: S12 §2.4 (dynamic secrets). Rủi ro: không phải bí mật nào cũng làm được vậy (S12 §6.2: vẫn cần bí mật tĩnh dài hạn cho một số trường hợp) → phải nói "có thể", không nói "luôn".

Chọn **một** (bible §6: một câu, 3–5 giây). Đề xuất K1; nếu phần chính chưa nói rõ secret zero thì cân nhắc K2.

## 5. Đề xuất sửa brief / outline (những chỗ nguồn bác hoặc thiếu)

- **F1 [major] Brief khẳng định 3 & outline cột nguồn: gán "đổi khi nhân sự rời đi" cho NIST SP 800-57.** SP 800-57 Part 1 chỉ bàn **khoá mật mã**, và chỉ nêu "Personnel turnover" là *yếu tố ảnh hưởng độ dài cryptoperiod* [S5 §5.3.1 #4] — không có quy tắc "đổi khoá khi có người nghỉ". Quy tắc đúng ở **NIST SP 800-53 Rev. 5 IA-5 i** ("Changing authenticators for group or role accounts when membership to those accounts changes") và **PS-4 b** [S4]. Đề xuất: thêm SP 800-53 (IA-5, IA-5(7), AC-6, PS-4) vào cột nguồn của outline hàng 47; giữ SP 800-57 cho "cryptoperiod / đổi định kỳ / lộ thì thu hồi / ghi sổ truy cập".
- **F2 [major] Brief khẳng định 2 chỉ dẫn OWASP (hạng B).** Season-2 §2.1 bắt buộc nguồn A cho mỗi giải pháp → dẫn thêm S1 (CWE-798 Mitigation), S5 §9.1/§9.3, S4 IA-5 g. OWASP giữ làm bổ trợ.
- **F3 [minor] "Đổi khoá theo mùa".** Đúng cho bí mật của dịch vụ/khoá mật mã [S5 §5.3; S4 IA-5 f]. **Không** được khái quát thành "mọi mật khẩu nên đổi định kỳ": NIST cấm bắt người dùng đổi mật khẩu định kỳ, chỉ bắt đổi khi có bằng chứng lộ [S6]; OWASP cũng loại "user credentials" khỏi xoay định kỳ [S12 §2.7.2]. Không nêu chu kỳ cụ thể (không có nguồn). Thêm vào lời: lộ/nghi lộ thì đổi **ngay**, không đợi mùa [S5 §5.3, §5.5].
- **F4 [minor] "Mỗi phường một chìa riêng" chưa đủ nói least privilege.** Chìa riêng giúp khoanh vùng và truy ra chỗ lộ [S5 §5.2; S12 §1], nhưng least privilege còn đòi chìa **chỉ mở đúng gian kho phường cần** [S4 AC-6; S1]. Vụ FTC–Uber cho thấy cả hai lỗi cùng lúc: một khoá chung cho mọi chương trình và kỹ sư, **lại** có "full administrative privileges over all data" [S10 ¶18.a.i]. Đề xuất thêm vào giải pháp: "…mỗi phường một chìa riêng, chìa chỉ mở gian kho của phường ấy" (nhắc ds27).
- **F5 [minor] Thuật ngữ "secret zero".** Không có trong nguồn A đã đọc; chỉ ở S13 (B). Khái niệm có nguồn A (S5 §9.1, S4 IA-5 a, S8, S9). Nếu dùng chữ "secret zero" trên màn hình: nhãn nhỏ, dẫn S13 + S8; có thể kèm cách nói "bài toán chiếc chìa đầu tiên".
- **F6 [minor] Brief *Ý chính* "cất ở một kho bí mật".** Đúng, nhưng tránh ngụ ý "đúng một kho duy nhất" hay "cất vào kho là đủ": OWASP nói tập trung có thể là nhiều hệ thống chuẩn hoá [S12 §2.2]; CWE nói giải pháp đầy đủ tuỳ bối cảnh [S1 Ex. 6].
- **F7 [minor] Cái giá "phiền hơn; hòm phải luôn chạy"** chỉ có nguồn B [S12 §2.1, §2.9]. Có thể nói "phiền hơn" (hiển nhiên từ mô tả quy trình) và "hòm thành nơi phải canh kỹ nhất" (suy từ S4 IA-5(6)); nếu nói "hòm hỏng thì cả làng không lấy được chìa" → đánh dấu nguồn B.
- **F8 [ghi chú] Cảnh xoá chữ khắc trên cột.** Nếu script cho chú Tào bào mã trên cột đi: phải cho thấy **vẫn phải đổi khoá**, vì bản chép trong sổ các phường (≈ lịch sử git, bản clone) vẫn còn [S11: "as a first step you need to revoke and/or rotate that secret"; S12 §9.2].

## 6. Kiểm các ⚠ của tập 47 (outline-s2 "Ghi chú cho người viết")

- **⚠ 47 (secret zero) — "phường phải chứng minh mình là ai với người giữ hòm — nhắc tập 46".** **Đúng** và có nguồn: kho chỉ cấp sau khi xác minh danh tính bên xin [S5 §9.1; S4 IA-5 a]; vòng lặp "cần một bí mật để lấy bí mật" [S8 §4.2; S13]; hướng giải: danh tính do nền tảng chứng nhận, thẻ ngắn hạn [S8 §1; S9 §3.4.1; S7]. Lưu ý không nói "secret zero đã được giải hoàn toàn": S9 liệt kê **nhiều** cách (cấp thẳng, bootstrap credential, attestation) và mỗi cách có giả định riêng (vd. Local API "relies heavily on network isolation" [S8 §3.2]). Nối ds46: "thẻ bài" do nơi cấp thẻ chung phát — đúng hình cho danh tính của phường.
- Các ⚠ liên quan ở tập kề (để không lấn): ds48 (mã hoá lúc nghỉ không chống người có quyền đọc) — tập 47 đừng nói "đã cất chìa vào hòm thì sổ an toàn"; mầm tập sau (trộm bản sao sổ nợ) khớp với vụ FTC–Uber: dữ liệu lộ "stored in unencrypted database backup files" [S10 ¶24].

## 7. Ví dụ thực tế (cho phần đối chiếu / mô tả video)

- **FTC – Uber (cáo buộc trong Revised Complaint, 10/2018) [S10]** — có thật, nguồn A, khớp gần như từng chi tiết của chuyện làng:
  - Tới khoảng 09/2014, mọi chương trình và kỹ sư dùng **một** access key chung có toàn quyền quản trị trên kho dữ liệu [¶18.a.i] → "một mã khoá cho cả làng, mở được cả kho".
  - 2014: kẻ xâm nhập dùng access key mà một kỹ sư đã đăng **công khai** lên GitHub [¶21] → "mã khắc trên cột đình".
  - 2016: lại một access key, "in plain text in code" trong một repo GitHub **riêng tư**; kẻ xâm nhập vào được repo bằng mật khẩu đã lộ từ các vụ khác, rồi thấy khoá [¶24] → "chép vào sổ mọi phường; sổ để trong nhà vẫn bị đọc".
  - Dữ liệu lộ: ~25,6 triệu tên + email, 22,1 triệu tên + số điện thoại, 607.000 tên + số giấy phép lái xe; phần lớn nằm trong bản sao lưu không mã hoá [¶24] → nối ds48.
  - Cách dùng: đây là **cáo buộc** của FTC trong hồ sơ, vụ việc kết thúc bằng lệnh đồng thuận (consent order). Ghi "theo hồ sơ của FTC (Mỹ)". Series dạy bằng chuyện làng; nếu đưa vào video thì nên ở mô tả/caption hoặc một dòng nhỏ, không bắt buộc nêu tên công ty trong VO. Số liệu nếu dùng phải ghi [S10].
- Không dùng các thống kê "số bí mật lộ trên GitHub mỗi năm" của các hãng quét (chưa kiểm).

## 8. Hiểu lầm phổ biến & sắc thái

- **"Repo riêng tư thì để mật khẩu trong code cũng được."** Sai: vụ 2016 trong S10 xảy ra với repo **riêng tư** [S10 ¶24]. CWE: bất kỳ ai đọc được mã/file là có mật khẩu [S1 Ex. 4, 6].
- **"Xoá dòng mật khẩu khỏi code là xong."** Sai: lịch sử và bản clone vẫn còn; phải thu hồi/đổi bí mật trước [S11]. (Không mô tả cách tìm bí mật trong lịch sử.)
- **"Chuyển sang file cấu hình / biến môi trường là an toàn."** Chưa đủ: file cấu hình chữ rõ vẫn là CWE-260 [S2; S1 Ex. 6]; biến môi trường hay bị ghi vào log, công cụ giám sát [S8 §5.1.4; S12 §5.1]. Tốt hơn nhưng không phải đích.
- **"Có kho bí mật là hết lo."** Không: kho thành mục tiêu giá trị cao [S4 IA-5(6) suy luận; S12 §2.2], vẫn cần least privilege bên trong kho [S12 §2.3], vẫn còn bài toán secret zero [S13; S8].
- **"Mọi mật khẩu nên đổi định kỳ."** Không cho mật khẩu người dùng [S6]; đúng cho khoá/bí mật của máy theo chính sách tổ chức [S4 IA-5 f; S5 §5.3].
- **"Rotation chống được việc đã lộ."** Chỉ **giới hạn thời gian** bí mật lộ còn dùng được [S5 §5.3; S12 §2.7.2]; lộ thì phải đổi **ngay** [S5 §5.5], không chờ chu kỳ.
- **"Mỗi dịch vụ một bí mật = least privilege."** Chưa đủ — xem F4 [S4 AC-6; S10 ¶18.a.i].
- **"Đổi khoá theo mùa" có thể làm vỡ dịch vụ** nếu chỗ dùng không cập nhật kịp; đổi khoá mã hoá có thể kéo theo mã hoá lại dữ liệu [S12 §2.4]. Đây là lý do nguồn khuyên **tự động hoá** việc đổi [S12 §2.4; S1 "changed automatically"]. (Có thể dùng làm một phần "cái giá".)
- **Phạm vi:** không nêu tên sản phẩm kho bí mật (brief); S7 (Kubernetes) chỉ làm nguồn khái niệm. Không nói cách khai thác bí mật lộ.

## 9. Phiên bản & ngày

- CWE 5.0 (2026-10-28) cho S1–S3. Thứ hạng CWE-798 trong Top 25: **không dùng** (trang S1 chỉ cho thấy có mặt trong view Top 25 2019–2024; không xác nhận được 2025).
- NIST SP 800-53 Rev. 5 (09/2020, cập nhật 12-10-2020), đối chiếu OSCAL release 5.2.0; SP 800-57 Pt 1 Rev. 5 (05/2020); SP 800-63B-4 (07/2025).
- IETF: draft-ietf-wimse-arch-08 (06/07/2026, hết hạn 07/01/2027); draft-ietf-wimse-workload-identity-practices-08 (30/10/2026) — **Internet-Draft, work in progress**, có thể đổi; fact-checker nên mở lại bản mới nhất.
- Kubernetes docs: trang Service Accounts, last modified 2026-03-16.
- OWASP cheat sheet: commit `920293be` (2026-10-28).
- Mọi truy cập: 2026-11-01.

## 10. Code

Brief không có code trên màn hình → không có code chạy được. `research/code/README.md` ghi lý do. Không làm demo tìm bí mật trong lịch sử git (ngoài phạm vi: "cách khai thác bí mật lộ").

## Không tìm được nguồn (phải bỏ khỏi script)

- Cụm "secret zero" trong nguồn **A** — chỉ có ở S13 (B); khái niệm thì có A (xem F5).
- "SP 800-57 yêu cầu đổi khoá khi nhân sự rời đi" — không có; dùng SP 800-53 IA-5 i / PS-4 b (F1).
- Chu kỳ đổi cụ thể (90 ngày, 1 năm…) — không có nguồn chung; không dùng.
- Thứ hạng CWE-798 trong CWE Top 25 — không dùng.
- Thống kê số bí mật lộ trên GitHub — chưa kiểm, không dùng.
- "Hòm hỏng thì không ai lấy được chìa" như một sự thật có nguồn A — chỉ có B (S12 §2.1, §2.9).
