# Notes — 2026-048-ds48-mat-so-la-lo-ca-lang

> Researcher, 2026-11-01. Nguồn: `sources.md` (S1–S11, E1). Mọi nguồn NIST đã tải PDF chính thức và đọc nguyên văn; đã kiểm bản hiện hành trên CSRC. Không viết script ở đây.

## 0. Bản hiện hành của các tài liệu (kiểm 2026-11-01)

| Tài liệu | Bản chính thức hiện hành | Bản mới hơn | Dùng |
|---|---|---|---|
| SP 800-111 | 11/2007 (chưa từng sửa) | không có | S1 — nhưng **chỉ cho thiết bị đầu cuối** (laptop, điện thoại, USB/ổ rời), xem §5.1 |
| SP 800-57 Pt1 | Rev. 5 (05/2020) | Rev. 6 **dự thảo** (2025-12-05) | S2 chính; S3 chỉ để xác nhận các câu dùng vẫn còn |
| SP 800-209 | 10/2020 | Rev. 1 **dự thảo** (2026-07-22) | S5 chính; S6 bổ trợ (ghi rõ dự thảo) |
| SP 800-53 | Rev. 5 (release 5.2.0, 2025-08-27 không đổi SC-28/CP-9) | — | S4 |
| SP 800-88 | Rev. 2 (09/2025) | — | S7 (chỉ cho sắc thái) |

## 1. Tóm tắt dễ hiểu

- **Mã hoá lúc lưu trữ (encryption at rest) là gì.** "At rest" = dữ liệu đang nằm yên trên ổ đĩa, thiết bị lưu trữ, cơ sở dữ liệu — không phải đang được xử lý hay đang truyền đi [S4 SC-28]. Mã hoá lúc lưu trữ biến dữ liệu đó thành dạng không đọc được nếu không có khoá [S8 trích định nghĩa của HIPAA; S5 §4.9].
- **Nó chống được gì.** Mối đe doạ chính là **thiết bị/phương tiện bị mất hoặc bị trộm** [S1 §3.2; S5 EN-SS-R6]. Kẻ cầm được ổ đĩa có thể bỏ qua mọi quyền truy cập của hệ điều hành bằng cách đọc thẳng phương tiện lưu trữ [S1 §2]; mã hoá đúng cách thì công cụ pháp y cũng không giải được [S1 App. A]. Bản sao lưu cũng là dữ liệu trên phương tiện vật lý và **có thể bị lấy lúc đang cất hoặc lúc đang chở đi** cất nơi khác [S5 §3.1.7]. → khớp đúng cảnh "bản sao ở làng bên bị trộm khỏi kho". → Câu kết nháp "Khoá cửa kho chưa đủ" có cơ sở: kiểm soát truy cập của hệ thống bị vượt qua khi kẻ gian cầm được phương tiện [S1 §2].
- **Bản sao lưu cũng phải mã hoá, và mã hoá không kém bản chính.** NIST yêu cầu bảo vệ bằng mật mã cho thông tin sao lưu "at both primary and alternate locations" [S4 CP-9(8)]; mã hoá dữ liệu sao lưu "should be at least as secure as" bản được bảo vệ [S5 DP-SS-R1(c)]; bản replica giữ cùng mức bảo vệ [S5 DP-SS-R5].
- **Khoá là tất cả.** "Khoá giống như mã số két sắt: kẻ gian biết mã thì két chắc mấy cũng vô ích" (diễn ý S2, Executive Summary: "analogous to the combination of a safe"). Quản lý khoá kém có thể phá hỏng thuật toán mạnh [S2; S6 KM-C01].
- **Khoá cất tách khỏi dữ liệu.** "data and encryption keys should not be kept together" [S5 EN-SS-R6]; cơ quan quản lý y tế Mỹ yêu cầu cất "decryption tools … on a device or at a location separate from the data" thì dữ liệu mã hoá mới được coi là an toàn khi bị lộ [S8]. Khoá lưu trữ dài hạn phải "stored separately from operational data", nhiều bản ở nhiều nơi [S2 §8.3.1].
- **Sắc thái quan trọng: thực tế có "chìa trong hộp khoá".** Hệ thống thật thường dùng **hai tầng khoá**: khoá dữ liệu mã hoá sổ, rồi khoá dữ liệu được **bọc (mã hoá) bằng một khoá khác**; khoá dữ liệu đã bọc thường **nằm ngay cùng dữ liệu** [S2 B.3.4: "In many cases, the key is protected and stored with the encrypted data"; S1 §4.2.1: "often stored encrypted within the volume or container itself"; S3 B.8]. Thứ **không được** để cùng dữ liệu là cái mở được khoá (khoá bọc, mật khẩu, "dụng cụ giải mã") [S5, S8]. Demo E1 cho thấy đúng như vậy.
- **Mất khoá là mất dữ liệu.** "encrypted information cannot be transformed back into plaintext information if the decryption key is lost or modified" [S2 B.1]; "If a key is lost or damaged, it may not be possible to recover the encrypted data" [S1 ES, §4.2.1]. Vì vậy khoá phải được **sao lưu** suốt thời gian còn dữ liệu cần mở [S2 B.3.4], bản sao khoá cũng phải ở nơi riêng [S2 §6.2.2.2, §8.3.1], và phải **giữ khoá lâu bằng bản sao lưu** [S5 EN-SS-R6]; nên thử khôi phục cả trường hợp mất khoá [S1 §4.3]. Mặt ngược lại được dùng có chủ đích: muốn "xoá" dữ liệu mã hoá thì huỷ mọi bản của khoá — **cryptographic erase** [S7 §3.2].
- **Không che được ai.** Mã hoá chỉ có tác dụng khi dữ liệu nằm yên; mỗi lần được đọc qua "điểm giải mã" thì nó là bản rõ [S6 GN-C02]. Sau khi người dùng mở khoá, **mọi chương trình đang chạy có quyền đọc tệp** (kể cả mã độc) đều lấy được bản đã giải mã [S1 §3.2]. Mã hoá ở tầng ổ đĩa/kho lưu trữ **không** chống được kẻ chiếm được máy đang được nối với kho, hay quản trị viên/kẻ leo thang quyền — họ có thể tắt mã hoá hoặc giải mã [S5 EN-SS-R6]. Máy bị chiếm thì mã hoá có thể "partially or wholly ineffective", kể cả mã độc lấy khoá từ bộ nhớ [S1 §3.2].
- **Nối với ds33.** ds33 kết luận: TLS lo đường đi, "tới nơi rồi thì thư được mở ra" (research ds33). ds48 là nửa còn lại: dữ liệu **nằm yên** ở nơi cất. Hai thứ khác nhau — SP 800-111 tự nói chỉ bàn "data at rest", không bàn "data in motion" [S1 §1.2]; S4 SC-28 định nghĩa at rest là "not in process or in transit".

## 2. Khẳng định dự kiến trong brief — kết quả

| # | Khẳng định (brief) | Kết quả | Nguồn | Ghi chú |
|---|---|---|---|---|
| 1 | Storage encryption bảo vệ tính bí mật của dữ liệu lưu trữ khi phương tiện bị mất/đánh cắp (NIST SP 800-111) | **verified** (sửa phạm vi nguồn) | S1 §3.2, §2; S5 EN-SS-R6; S4 SC-28(1) | S1 chỉ cho **thiết bị đầu cuối**; nó loại trừ "servers, storage area networks, enterprise backup tapes" (chú thích 1). Với ổ đĩa/bản sao lưu của hệ thống → dẫn S5, S4. Xem §5.1. |
| 2 | Bảo mật phụ thuộc vào quản lý khoá; khoá cần lưu tách khỏi dữ liệu được mã hoá (NIST SP 800-57) | **verified, có sắc thái** | S2 Exec. Summary, §8.3.1; S5 EN-SS-R6; S8; S4 SC-28(3) | Câu "tách khỏi dữ liệu" rõ nhất ở **S5** và **S8**; S2 nói rõ cho **khoá lưu trữ dài hạn (archive)** và bản sao khoá; đồng thời S2 B.3.4 nói khoá dữ liệu **đã bọc** thường nằm cùng dữ liệu. Không gán nguyên văn "khoá phải để riêng" cho riêng SP 800-57. |
| 3 | Mất khoá có thể làm mất vĩnh viễn khả năng đọc dữ liệu | **verified** | S2 B.1, B.3.4; S1 ES, §4.2.1; S7 §3.2.3; (S6 §4.6) | Điều kiện: mất **mọi bản** của khoá (và không có cách dựng lại). Chữ "có thể" của brief là đúng mức. |
| 4 | Không bảo vệ trước truy cập hợp lệ hay hệ thống đang chạy đã bị xâm nhập (dữ liệu đã giải mã khi dùng) | **verified** | S1 §3.2; S5 EN-SS-R6; (S6 GN-C02) | Sắc thái: tuỳ **tầng** mã hoá. Mã hoá ở ứng dụng (end-to-end) giấu được dữ liệu khỏi quản trị kho lưu trữ [S5 EN-SS-R6]; mã hoá theo từng người dùng giấu được khỏi người dùng khác, "in most cases" cả admin của máy [S1 §3.2]. Không nói "admin luôn đọc được". |
| 5 | Bản sao lưu cũng cần được mã hoá | **verified** | S4 CP-9(8); S5 §4.2.1 DP-SS-R1(c), DP-SS-R5, EN-SS-R6, §3.1.7 | Kèm: khoá của bản sao lưu phải được giữ lâu bằng bản sao lưu [S5]. |

Không có khẳng định nào **unsupported**. Hai chỗ diễn đạt cần sửa: dẫn nguồn khẳng định 1 (phạm vi S1) và chữ "không bao giờ để cùng sổ" của outline (xem §5).

## 3. Ánh xạ làng → kỹ thuật (đối chiếu outline hàng 48)

| Trong làng (outline) | Kỹ thuật | Khớp? | Nguồn |
|---|---|---|---|
| Bản sao sổ cất ở kho làng bên bị trộm khỏi kho | backup offsite, phương tiện bị lấy khi đang cất/chở | khớp | S5 §3.1.7; (S6 §3.1.3) |
| Ai cầm được cũng đọc được nợ của từng nhà | dữ liệu rõ trên phương tiện: kẻ cầm đọc thẳng, bỏ qua quyền truy cập | khớp | S1 §2 |
| Viết sổ bằng mật mã | encryption at rest | khớp; **đừng** vẽ thành "mật mã tự chế" (xem §8) | S4 SC-28(1); S5 §4.9 |
| Chìa giải cất riêng | khoá (khoá bọc) tách khỏi dữ liệu; key management | khớp | S5 EN-SS-R6; S8; S2 |
| "không bao giờ để cùng sổ" | — | **khớp một phần** — khoá dữ liệu đã bọc thường nằm cùng dữ liệu; thứ phải tách là chìa mở được | S2 B.3.4; S1 §4.2.1 |
| Mất chìa = mất sổ | mất mọi bản khoá → không giải mã được | khớp (thêm: phải có bản sao chìa ở nơi riêng) | S2 B.1, B.3.4, §8.3.1; S1 §4.2.1 |
| ⚠ không che được người đã có quyền đọc hợp lệ | sau khi mở khoá, chương trình/người có quyền đọc bản rõ | khớp | S1 §3.2; S5 EN-SS-R6 |
| ⚠ không che được kẻ chiếm được nơi đang mở sổ ra dùng | hệ thống đang chạy bị xâm nhập; mã độc lấy bản rõ/khoá trong bộ nhớ | khớp | S1 §3.2; S5 EN-SS-R6 (in-band, privilege escalation) |
| (gợi ý thêm) Chìa giải cất trong hòm giữ chìa của ds47 | kho khoá tập trung (key repository / centralized key management) | khớp | S1 §4.2.1 ("centralized, secured key repository"); S1 ES; (S6 KM-C04) |
| Câu kết "Khoá cửa kho chưa đủ. Cuốn sổ cũng phải tự giữ được bí mật." | kiểm soát truy cập bị vượt khi mất phương tiện → cần mã hoá dữ liệu | khớp | S1 §2, ES ("Securing other components … is also necessary, but in many cases additional measures are needed") |

Chú ý chữ "tự giữ được bí mật" chỉ đúng **khi sổ đang nằm yên**; lúc mở ra dùng thì không (⚠ của tập). Câu kết vẫn ổn nếu nhịp ⚠ đã nói rõ phần này.

## 4. Nhịp "Khác với làng ở chỗ…" — các phương án có nguồn

- **K1 (khuyến nghị): máy tự giải mã mỗi lần được đọc.** "Khác với làng ở chỗ: máy giải mã tự động mỗi khi chương trình được phép đọc. Ai chiếm được chương trình ấy thì đọc như thường." Nguồn: S1 §3.2 ("any process being run on the device … can get the decrypted information"; "malware could access decrypted files"), S5 EN-SS-R6 (in-band attacks), S6 GN-C02 ("plaintext once it passes through the point of encryption, which occurs any time the data are accessed"). Ưu điểm: chữa đúng ⚠ của tập (trong làng, giải sổ là việc chậm, có người ngồi giải — dễ khiến người xem nghĩ chỉ "người giải" mới đọc được).
- **K2: chìa thật ra có nằm cạnh sổ — nhưng nằm trong một hộp khoá khác.** "Khác với làng ở chỗ: máy thường cất luôn chìa giải ngay trong sổ, nhưng chìa ấy bị khoá bằng một chìa thứ hai, cất ở nơi khác." Nguồn: S2 B.3.4, S1 §4.2.1, S3 B.8, E1. Ưu điểm: sửa chữ "không bao giờ để cùng sổ" cho đúng. Nhược: thêm một tầng khái niệm (khoá bọc) vào video ngắn.
- **K3: mật mã không giữ được mãi.** "Khác với làng ở chỗ: sổ bị trộm thì kẻ gian giữ được lâu — nếu sau này cách mã hoá bị phá hoặc chìa bị lộ, sổ cũ vẫn đọc được." Nguồn: S1 §3.2 ("a vulnerability … discovered in the future"), S7 §3.2.2 (điểm yếu thuật toán, năng lực tính toán tương lai), S2 B.3 (1) (khoá có thể đã lộ phải thay ngay). Ưu điểm: chống ngộ nhận "đã mã hoá = an toàn vĩnh viễn".
- (Phụ) **K4: mất chìa có khi là cố ý** — huỷ mọi bản chìa để xoá sổ (cryptographic erase) [S7 §3.2, §3.2.3; S2 §6.2.2.1]. Hay nhưng lệch trọng tâm; để dành.

Chọn **một** (bible: một câu, 3–5 giây). K1 khớp nhất với ⚠ của outline; nếu scriptwriter giữ chữ "không bao giờ để cùng sổ" trong phần chuyện thì nên dùng K2 thay K1, hoặc sửa phần chuyện (xem §5.2).

## 5. Đề xuất sửa brief / outline

1. **[major] Brief khẳng định 1 — dẫn SP 800-111 cho "ổ đĩa/bản sao lưu".** SP 800-111 chỉ cho thiết bị đầu cuối và ổ rời; nó **loại trừ** "servers, storage area networks, enterprise backup tapes" [S1 chú thích 1]. Bản sao lưu ở "kho làng bên" là backup của hệ thống → phải dẫn **S4 CP-9(8)** và **S5** (EN-SS-R6, §3.1.7). Giữ S1 cho ý chung "phương tiện bị mất/trộm" và cho cơ chế (sau khi mở khoá thì bản rõ lộ). Cột nguồn outline hàng 48 nên thêm "NIST SP 800-209; SP 800-53 Rev. 5 SC-28, CP-9(8)".
2. **[major] Outline cột giải pháp: "chìa giải cất riêng, không bao giờ để cùng sổ".** Nếu "chìa" hiểu là khoá dữ liệu thì **sai với thực tế**: khoá dữ liệu thường được bọc rồi lưu cùng dữ liệu [S2 B.3.4; S1 §4.2.1]. Nguồn chỉ yêu cầu thứ mở được khoá không để cùng dữ liệu [S5; S8]. Đề xuất (chọn một): (a) bỏ "không bao giờ", nói "chìa giải **không cất cùng chỗ với sổ**" — đúng với S5/S8 ở mức chuyện; hoặc (b) giữ hình nhưng dùng K2 ở nhịp "Khác với làng". Tránh trên màn hình chữ tuyệt đối "never store key with data".
3. **[minor — liên tục] "Bản sao sổ nợ (ds30…)".** ds30 v2 nói rõ cuốn được sao ra làng bên là **sổ kho** của chú Tào (xuất nhập gạo), **không phải sổ nợ** — đây chính là lỗi đã sửa ở fact-check ds30 (#2). Brief/outline hàng 48 (và mầm của ds47 "bản sao sổ nợ cất ở làng bên") viết "sổ nợ (ds30)" → mâu thuẫn. Đề xuất: (a) "bản sao **sổ kho** cất ở làng bên (ds30)" — vẫn lộ "ai đã nhận gạo"; hoặc (b) "lệ ds30 nay áp cho cả sổ nợ: bản sao sổ nợ cũng cất ở làng bên" — khi đó đừng ghi "(ds30)" như thể ds30 đã có cảnh ấy. Chủ series/scriptwriter quyết; nhớ đồng bộ câu mầm ở ds47.
4. **[minor] Brief khẳng định 2 — gán nguồn.** "Khoá cần lưu tách khỏi dữ liệu" nên dẫn S5 (EN-SS-R6) và S8 là chính; S2 (SP 800-57) hỗ trợ "bảo mật phụ thuộc quản lý khoá" (Exec. Summary) và "khoá lưu trữ dài hạn để riêng khỏi dữ liệu vận hành" (§8.3.1).
5. **[minor] Cái giá "mất chìa = mất sổ".** Đúng khi mất **hết** các bản chìa. Gợi ý thêm vào phần làng xoay xở một chi tiết đúng nguồn: chìa cũng có **bản sao cất ở một nơi riêng thứ ba** (không phải cùng chỗ với sổ, không phải cùng chỗ với bản sao sổ) [S2 §6.2.2.2, §8.3.1; S1 §4.2.1] — và phải giữ chìa lâu bằng bản sao sổ [S5]. Cái giá thật: thêm một thứ phải giữ, phải canh, phải thử mở lại (nối ds30 "thử dựng lại sổ") [S1 §4.3].

## 6. Kiểm các ⚠ của tập 48 (outline-s2 hàng 48 + "Ghi chú cho người viết")

- ⚠ "mã hoá lúc nghỉ không chống người có quyền đọc" → **đúng** [S1 §3.2; S5 EN-SS-R6; S6 GN-C02]. Thêm sắc thái tầng mã hoá (bảng §2, dòng 4).
- ⚠ "không che được … kẻ chiếm được nơi đang mở sổ ra dùng" → **đúng** [S1 §3.2: "if an end user device is compromised at any time, any storage encryption technologies on it may become partially or wholly ineffective"; S5 EN-SS-R6 "In-band attacks"].
- "mất chìa = mất sổ" → **đúng có điều kiện** (§5.5).
- "không bao giờ để cùng sổ" → **cần sửa** (§5.2).

## 7. Ví dụ thực tế (cho mở đầu / ghi chú caption)

- **Quy định thật dựa đúng vào ý của tập (A):** Bộ Y tế Mỹ (HHS) coi dữ liệu y tế đã mã hoá theo hướng dẫn NIST (SP 800-111 cho data at rest) là "không đọc được" — **với điều kiện khoá không bị lộ**, và yêu cầu cất khoá/dụng cụ giải mã ở thiết bị hoặc nơi **tách khỏi dữ liệu** [S8; bản đầu S9]. Dùng được cho một câu đối chiếu hoặc caption: "Có nơi luật hẳn hoi: sổ mã hoá mà chìa để riêng thì mới tính là chưa lộ." (Không cần nêu tên luật trên video; nếu nêu: "quy định về dữ liệu y tế ở Mỹ".)
- **Sự cố công khai (B) — cho researcher/fact-checker hiểu sắc thái, không bắt buộc lên video:** LastPass 2022. Kẻ tấn công sao được **bản sao lưu** kho dữ liệu khách hàng từ kho lưu trữ đám mây [S10]. (a) Các trường nhạy cảm được mã hoá bằng khoá suy ra từ mật khẩu chính mà công ty không giữ → vẫn được mã hoá [S10]; (b) nhưng một số trường **không** mã hoá (vd. URL website) → lộ [S10]; (c) với một bản sao lưu khác (MFA/Federation), dữ liệu đã mã hoá nhưng "the separately-stored decryption key was included in the secrets stolen" — khoá **có** để riêng, nhưng kẻ gian chiếm được máy của một kỹ sư có quyền truy cập cả hai [S11]. Bài học khớp tập: khoá để riêng là cần nhưng chưa đủ nếu người/máy giữ quyền tới cả hai bị chiếm (ds47, ⚠ ds48); mã hoá phải phủ cả "siêu dữ liệu" [S5 §4.9]. **Lưu ý biên tập:** series không đánh giá sản phẩm (bible §7.6); nếu nhắc thì chỉ như ví dụ có nguồn, không số liệu, không chi tiết chưa đọc được (tài liệu "Incident 2 details" không mở được).
- **Demo E1** (tự chạy): bản sao chỉ chứa dữ liệu mã hoá + khoá dữ liệu đã bọc; khoá sai thì không mở; chương trình có khoá đọc ra bản rõ. Không lên màn hình (brief: thuật toán ngoài phạm vi).
- Không tìm/không dùng vụ trộm băng sao lưu cụ thể nào kèm con số (brief để con số ngoài phạm vi; các thông cáo HHS về từng vụ trả 403 khi truy cập, không đọc được).

## 8. Hiểu lầm phổ biến & sắc thái (để không đơn giản hoá sai)

- **"Đã mã hoá ổ đĩa là dữ liệu an toàn"** → sai. Chỉ an toàn khi dữ liệu nằm yên và máy/khoá chưa bị chiếm [S1 §3.2; S6 GN-C02]. NIST (dự thảo) còn nói mã hoá ở tầng lưu trữ "should not be the primary confidentiality protection for sensitive data" [S6 GN-C02] — đừng trình bày nó như lớp bảo vệ duy nhất (nối ds52 "nhiều lớp rào").
- **"Mã hoá at rest chống được hacker"** → tuỳ: chống người **cầm** phương tiện; không chống kẻ đã vào hệ thống đang chạy [S5 EN-SS-R6].
- **"Khoá không bao giờ nằm cạnh dữ liệu"** → khoá dữ liệu đã bọc thường nằm cạnh dữ liệu; tách là tách cái mở được nó [S2 B.3.4; S1 §4.2.1].
- **"Mất khoá thì gọi nhà cung cấp lấy lại"** → không có gì đảm bảo; nếu không có bản sao khoá thì có thể không mở lại được [S1 §4.2.1; S2 B.1]. Ngược lại, nếu còn bản sao khoá ở đâu đó thì "huỷ khoá để xoá dữ liệu" không đáng tin [S7 §3.2.2].
- **"Mã hoá là vĩnh viễn"** → không; lỗ hổng/thuật toán yếu đi trong tương lai có thể mở được sổ cũ đã bị trộm [S1 §3.2; S7 §3.2.2].
- **"Mã hoá = toàn bộ dữ liệu được giấu"** → có thể còn **siêu dữ liệu** hoặc **phần dư** không được mã hoá (tên tệp, đường dẫn; mảnh tệp đã xoá) [S5 §4.9; S1 §3.2; S10 (URL không mã hoá)].
- **"Mã hoá chống được mất/xoá/tống tiền"** → không: kẻ trộm vẫn **lấy mất** hoặc **phá** bản sao; mã hoá lo tính bí mật, không lo việc còn hay mất dữ liệu. Ransomware còn tự mã hoá dữ liệu của nạn nhân [S5 §3.2.5]. (Không cần lên video; tránh câu kiểu "mã hoá là sổ không bao giờ mất".)
- **"Tự nghĩ ra cách mã hoá"** → nguồn chỉ công nhận thuật toán/module đã được phê duyệt, kiểm định [S2 §6.2.2.3; S8 "tested by NIST"]. Hình "viết sổ bằng mật mã" đừng vẽ như bảng thay chữ tự chế; nếu cần, một câu "dùng cách mã hoá đã được kiểm chứng" là đủ (không nêu tên thuật toán — ngoài phạm vi).
- **Nhầm với TLS (ds33)** → TLS bảo vệ lúc truyền; at rest bảo vệ lúc nằm yên; hai việc khác nhau, thường dùng cùng nhau [S1 §1.2; S4 SC-28; S5 §4.9].
- **Quy ước ẩn dụ:** "chìa" ở ds33 là chìa chung của **tráp thư** (TLS), ở ds47 là **mã khoá kho** (secret). Ở ds48 "chìa giải sổ" là khoá mã hoá. Nên nói "chìa **giải sổ**" để khỏi lẫn với mã khoá cửa kho; gợi ý cất chìa giải sổ trong **hòm giữ chìa** của ds47 (kho khoá tập trung) [S1 §4.2.1] — nối đúng mạch "giải pháp tập trước dùng ở tập sau". Không dùng "dấu" (= chữ ký số) hay "mã tóm tắt" (= hash) cho khoá.

## 9. Code

Không có code trên màn hình. Demo kiểm chứng ở `research/code/` (`at_rest_demo.py`, `output.txt`, `README.md`; Python 3.9.6, `cryptography` 50.0.1, macOS 15.5; chạy 2026-10-31T22:00Z). Bước [3] (mất KEK) chỉ đúng theo cách dựng, bằng chứng thực là bước [1].

## Không tìm được nguồn (phải bỏ khỏi script)

- SP 800-111 làm căn cứ cho mã hoá **bản sao lưu của hệ thống / ổ đĩa máy chủ** — ngoài phạm vi tài liệu đó (S1 chú thích 1) → dùng S4/S5.
- "Khoá không bao giờ nằm cùng dữ liệu" (nghĩa đen) — bị S2 B.3.4 / S1 §4.2.1 làm rõ ngược lại → sửa theo §5.2.
- "Mã hoá giữ an toàn mãi mãi" — không có nguồn; S1, S7 nói ngược lại.
- "Mất khoá thì chắc chắn mất dữ liệu" (không điều kiện) — chỉ đúng khi mất mọi bản khoá.
- Mọi con số (số vụ, %, chi phí, kích thước khoá, thời hạn đổi khoá) — ngoài phạm vi brief, không dùng. (S6 có "typically no more than 2 years" cho cryptoperiod — dự thảo, không dùng.)
- Chi tiết LastPass chỉ có trong "Incident 2 details" (keylogger, máy ở nhà, tên dịch vụ đám mây) — không đọc được → không dùng.
