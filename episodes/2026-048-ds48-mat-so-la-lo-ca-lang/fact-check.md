# Fact-check — 2026-048-ds48-mat-so-la-lo-ca-lang

> **Ghi chú 2026-11-03 (concept xóm):** các trích dẫn VO/tên cũ bên dưới (thị trấn, mốc dân số, "làng Lụa"...) là lịch sử của lần kiểm trước; script đã đổi (xem "Lịch sử sửa" trong `script.vi.md`). Kết luận kỹ thuật không đổi nhưng cần fact-check lại các câu VO đã đổi.

- **Script đã kiểm:** script.vi.md (v1)
- **Người/agent kiểm:** fact-checker (độc lập)
- **Ngày:** 2026-11-01
- **Kết quả:** **passed** (0 blocker · 0 major · 4 minor)

Phương pháp: tự mở lại nguồn, không dựa vào tóm tắt của researcher.
- **PDF NIST tải lại** từ nvlpubs.nist.gov (HTTP 200) vào thư mục tạm, chuyển bằng `pdftotext -layout`, nối dòng rồi grep từng câu trích. **Mọi câu trích S1, S2, S4, S5 mà script dùng đều có nguyên văn**, gồm: S1 chú thích 1 "servers, storage area networks, enterprise backup tapes … outside the scope"; §1.2 "does not address the encryption of data in motion"; §3.2 "any process being run on the device", "partially or wholly ineffective", "including (in most cases) the device's administrators"; §4.2.1 "used to decrypt another key", "often stored encrypted within the volume or container itself", "centralized, secured key repository"; §4.3 "lost or forgotten authenticators, lost keys"; App. A "cannot be decrypted by forensic tools". S2 Exec. Summary "the strongest safe provides no security", "Poor key management may easily compromise strong algorithms"; B.1 "cannot be transformed back into plaintext information if the decryption key is lost"; B.3.4 "available for as long as any data…", "In many cases, the key is protected and stored with the encrypted data. When archived, the key should be wrapped…"; §8.3.1 "stored separately from operational data"; "physically separate locations". S5 EN-SS-R6 "compromise in case of media loss or theft", "not considered an effective control against", "presenting only ciphertext", "protected for a similar duration", "data and encryption keys should not be kept together"; DP-SS-R1(c) "at least as secure as"; DP-SS-R5; §3.1.7 "being physically transported between locations". S4 SC-28 "not in process or in transit", SC-28(3), CP-9(8) "at both primary and alternate locations".
- **Bản hiện hành (CSRC, mở 2026-11-01):** SP 800-111 Document History chỉ có "11/15/07: SP 800-111 (Final)" → chưa sửa. SP 800-57 Pt1: Rev. 5 Final 05/04/20 là bản chính thức; Rev. 6 chỉ là dự thảo (IPD 2025-12-05, góp ý đóng 2026-02-05; Planning Note 03/02/2026 chỉ đăng góp ý), câu B.3.4 vẫn còn trong dự thảo ("…stored with the encrypted data (see Appendix B.8)"). SP 800-209: Final 10/26/20 là bản chính thức; Rev. 1 IPD 2026-07-22. Đã xác nhận như researcher: câu "data and encryption keys should not be kept together" **không còn** trong dự thảo Rev. 1, còn câu "plaintext once it passes through the point of encryption" (GN-C02) có. S5 bản final vẫn là căn cứ đúng. SP 800-53 Rev. 5 upd1 là bản hiện hành.
- **S8 (HHS, GovInfo)** tải lại: có "a separate device from the data that they encrypt or decrypt" và "decryption tools should be stored on a device or at a location separate…". Chỉ bổ trợ nhịp 9.
- **Liên tục:** đã đọc ds30 script (sổ kho, lệ cất bản sao ở làng bên), ds47 script (đã có `script.vi.md`, stage script), ds44/ds50/ds51 (mốc dân số), ds49 brief (chưa có script), outline-s2 hàng 47–49 và ⚠ 48, season-2 §2–§5, bible §6–§7.
- **Độ dài:** chạy nguyên lệnh bible §6 trong thư mục tập, locale mặc định → **309** (≤ 330). Khớp số của lead.

## Khẳng định

| # | Khẳng định (nguyên văn) | Vị trí | Loại | Nguồn | Verdict | Mức độ | Đề xuất |
|---|---|---|---|---|---|---|---|
| 1 | "Cửa kho khoá chắc, chìa giữ kỹ… mà nợ từng nhà vẫn lọt vào tay người lạ." | Hook (VO + on-screen) | ASSUMPTION | — | Được nhịp 3–4 chứng minh (bản sao bị mang ra khỏi kho, khoá cửa không giúp được gì) và nhịp 5/13 trả lời. Không clickbait. Lệch hình với teaser ds47 → F2. | minor (F2) | Xem F2 |
| 2 | "Thị trấn Đình Sinh năm ấy đã gần hai mươi nghìn người." · "~20.000 người" | Nhịp 2 | ASSUMPTION | season-2 §3 | Nằm trong khoảng ~10.000 → ~20.000, nhưng lệch thứ tự với các tập kề → F1. | minor (F1) | Xem F1 |
| 3 | "Bản sao mọi sổ, kể cả sổ nợ, đều cất ở làng bên." · on-screen "lúc đầu **sổ kho** (ds30), nay **mọi sổ**" | Nhịp 2 | ASSUMPTION | ds30 v2 nhịp 2, 6 | Khớp ds30 (bản sao là **sổ kho** của chú Tào) và quyết định của lead trong brief/outline hàng 48. Lời đọc không gắn "(ds30)" vào sổ nợ. | — | — |
| 4 | "Một đêm, bản sao sổ nợ biến khỏi kho làng bên. Ai cầm được cũng đọc được nợ từng nhà." | Nhịp 3 | ASSUMPTION | (S5 §3.1.7; S1 §2) | Ánh xạ đúng: phương tiện bị lấy khỏi nơi cất; ai cầm phương tiện thì đọc thẳng, bỏ qua kiểm soát truy cập. Không tên thật. | — | — |
| 5 | "Khoá cửa kho lúc này chẳng giúp gì: sổ đã ra khỏi kho." | Nhịp 4 | ASSUMPTION | (S1 §2 "circumventing the protections applied by the device's OS") | Đúng ý của nguồn. | — | — |
| 6 | "mọi sổ, kể cả bản sao, viết bằng mật mã" · on-screen "**mật mã đã được kiểm chứng**" · "Chìa giải sổ cất ở hòm giữ chìa, không đi cùng sổ. Chìa cũng có bản sao, cất nơi thứ ba." | Nhịp 5 | ASSUMPTION | (S5 EN-SS-R6, §4.9; S8; S2 §6.2.2.2, §8.3.1; S1 §4.2.1) | Ánh xạ đúng. Không có chữ "không bao giờ". "Chìa giải sổ" là cái **mở được** sổ, khớp S5/S8. Có bản sao chìa ở nơi riêng, khớp S2. "Đã được kiểm chứng" chặn được cách hiểu "mật mã tự chế" (notes §8). Hòm giữ chìa có người giữ, ở Đình Sinh, khớp ds47 nhịp 7 ("hòm gỗ có khoá đặt ở đình, một người giữ hòm ngồi cạnh"). | — | — |
| 7 | "Cái giá: thêm thứ phải canh. Mất mọi bản chìa thì sổ thành giấy lộn." · "phải thử mở lại" | Nhịp 6 | ASSUMPTION | (S2 B.1; S1 §4.2.1, §4.3) | Có cái giá (bible §7.3). Có chữ "**mọi** bản". "Giấy lộn" là cách nói của truyện cho ý "còn sổ mà không đọc được". Phần thử mở lại nối với ds30. | — | — |
| 8 | "Trong hệ thống, đây là **encryption at rest**: mã hoá dữ liệu lúc nằm yên, không phải lúc đang truyền." · "≠ lúc đang truyền (đó là việc khác, TLS)" | Nhịp 7 | FACT | S4 SC-28; S1 §1.2 | **verified**. SC-28: "not in process or in transit". S1 dùng ở đây chỉ để phân biệt at rest với in motion, không phải để nói về backup. Visual không có tráp thư (season-2 §5, ds33). Tiếng mõ chỉ là tín hiệu chuyển phần. | — | — |
| 9 | "Mã hoá đúng cách, mất ổ đĩa hay bản sao, kẻ không có khoá cũng không đọc được." · `media loss / theft` | Nhịp 8 | FACT | S5 EN-SS-R6, §3.1.7; S4 SC-28(1), CP-9(8) | **verified**. "Đúng cách" giữ điều kiện của nguồn ("Properly designed and implemented…"). Không có chữ "mãi mãi". Trong nhãn nhịp có [S1], mà S1 tự loại trừ server và enterprise backup tapes → F3. | minor (F3) | Xem F3 |
| 10 | "Bản sao lưu phải mã hoá không kém bản chính." | Nhịp 8 | FACT | S5 DP-SS-R1(c), DP-SS-R5; S4 CP-9(8) | **verified**. Nguyên văn: "at least as secure as encryption of the protected data"; "at both primary and alternate locations". | — | — |
| 11 | "Lộ khoá thì mã hoá chắc mấy cũng vô ích." | Nhịp 9 | FACT | S2 Exec. Summary | **verified**. Diễn ý đúng: "If a safe combination is known to an adversary, the strongest safe provides no security". | — | — |
| 12 | "Khoá dữ liệu thường được mã hoá lần nữa, cất cạnh dữ liệu. Thứ phải cất riêng là khoá mở được nó." · on-screen "khoá dữ liệu (đã mã hoá) → để cạnh dữ liệu · khoá mở được nó → **cất riêng**" | Nhịp 9 | FACT | S2 B.3.4; S1 §4.2.1; S5 EN-SS-R6; S8 | **verified**. "Thường" ứng với "In many cases" (S2) và "often" (S1). S1 §4.2.1 viết rõ "stored **encrypted** within the volume", S2 B.3.4 có "wrapped (i.e., encrypted)". Thứ phải tách là thứ mở được khoá (S5 "should not be kept together"; S8 "decryption tools … separate from the data"). Demo E1 bước [2] cho thấy đúng điều này. **⚠ 48 (khoá thường được lưu cùng dữ liệu ở dạng đã khoá) đạt.** | — | — |
| 13 | "mất mọi bản khoá là không mở lại được dữ liệu, nên khoá phải có bản sao, giữ lâu bằng bản sao lưu." · on-screen "bản sao khoá cất riêng · giữ khoá lâu bằng backup · thử khôi phục cả khi mất khoá" | Nhịp 10 | FACT | S2 B.1, B.3.4, §6.2.2.2, §8.3.1; S5 EN-SS-R6; S1 §4.2.1, §4.3 | **verified**. Có điều kiện "**mọi** bản". "Lâu bằng" khớp "protected for a similar duration" (S5) và "available for as long as any data… may need to be decrypted" (S2). S5 còn nêu cách khác là mã hoá lại bằng khoá mới (re-key); cách đó vẫn cần một khoá sống lâu bằng bản sao, nên chữ "phải" không sai. | — | — |
| 14 | "Nó chỉ che lúc dữ liệu nằm yên, không che người có quyền đọc." | Nhịp 11 | FACT | S1 §3.2; S5 EN-SS-R6 | **verified**. Không có câu "admin luôn đọc được"; "người có quyền đọc" là người được phép đọc chính dữ liệu ấy, nên đúng với mọi tầng mã hoá. **⚠ 48 (không chống người có quyền đọc; không "admin luôn đọc được") đạt.** | — | — |
| 15 | "Khác với làng ở chỗ: máy tự giải mã mỗi khi chương trình được phép đọc. Ai chiếm được chương trình ấy cũng có thể đọc." | Nhịp 12 | FACT | S1 §3.2; S5 EN-SS-R6 (in-band); bổ trợ S6 GN-C02 (dự thảo) | **verified**. Nhịp "Khác với làng" có hai nguồn A bản final, đạt season-2 §2.1. Chữ "có thể" đúng mức "may become partially or wholly ineffective". Không mô tả cách chiếm (luật 9). **⚠ 48 (kẻ chiếm chương trình đang được phép đọc) đạt.** | — | — |
| 16 | "Khoá cửa kho chưa đủ. Cuốn sổ cũng phải tự giữ được bí mật." | Nhịp 13 | OPINION | (S1 §2, ES) | Câu kết của series, đúng outline. "Tự giữ được bí mật" chỉ đúng lúc sổ nằm yên, nhưng nhịp 11–12 đã nói rõ ngay trước đó. Chấp nhận được. | — | — |
| 17 | "Nhưng rồi… lô sắt phường rèn mua bị trộn sắt kém, dao gãy hàng loạt." | Nhịp 14 | ASSUMPTION | outline-s2 hàng 48 (teaser), hàng 49; ds49 brief | Khớp cột teaser hàng 48 và phần mở đầu của ds49 brief ("một lô bị trộn sắt kém; dao gãy hàng loạt"). Visual "qua nhiều tay trung gian" nối được với hàng 49. ds49 chưa có script; ⚠ 49 để ds49 kiểm. | — | — |
| 18 | Outro "Follow kênh và ấn thích để không bỏ lỡ video mới!" | Đuôi tập | — | outro.vi.txt | Không tính vào số âm tiết, không gắn nhãn, đúng bible §5. | — | — |

## Danh sách lỗi và đề xuất sửa

| # | Mức độ | Nhịp | Vấn đề | Đề xuất sửa (scriptwriter quyết câu chữ) |
|---|---|---|---|---|
| F1 | minor (liên tục) | 2 (VO + cartouche) + ghi chú | "Gần hai mươi nghìn người" (~20.000) đi **ngược** mốc của các tập sau: ds50 "mười bảy nghìn", ds51 "mười lăm nghìn"; ds44 "chừng mười lăm nghìn". Mốc ~20.000 cũng là mức cuối mùa (season-2 §3), mà đây mới là tập 48/60. Ghi chú trong script nói "ds47 chưa có script.vi.md" — giờ đã có (ds47: "hơn mười nghìn"). | Đổi thành một mốc giữa ds44 và ds50, ví dụ "mười sáu nghìn người" (VO ít hơn 1 âm tiết, cartouche "~16.000 người"). Sửa ghi chú cho đúng. (Ghi riêng cho lead: ds47 "hơn mười nghìn" và ds51 "mười lăm nghìn" cũng thấp hơn ds44/ds50. Nên đồng bộ mốc cả chương 4; đây không phải lỗi của ds48.) |
| F2 | minor (liên tục hình) | 1, 4 (visual) ↔ ds47 nhịp 17 | Teaser ds47 vẽ "cửa kho **hé**, một cuốn sổ biến mất khỏi kệ". ds48 lại vẽ cửa kho đóng, "ổ khoá nguyên vẹn" (nhịp 1), "ổ khoá kho vẫn khoá" (nhịp 4), và hook nói "Cửa kho khoá chắc". Hai tập liền nhau đang cho hai hình khác nhau của cùng một cảnh. Lời đọc ds47 ("không lấy được chìa, kẻ gian trộm luôn bản sao sổ nợ ở làng bên") thì khớp. Hòm giữ chìa (ở đình, có người giữ) khớp ở cả hai tập. | Nên sửa ở **ds47** (chưa qua fact-check): đổi visual teaser thành "cửa kho vẫn đóng, ổ khoá nguyên; trên kệ một chỗ trống", vì hook ds48 dựa vào chi tiết này. Nếu muốn giữ ds47, ds48 phải bỏ "khoá chắc"/"ổ khoá nguyên", nhưng như vậy hook yếu đi. Có thể tả rõ thêm ở visual nhịp 5/13 "hòm giữ chìa **ở đình**" cho khớp đúng ds47 nhịp 7/16. |
| F3 | minor (gán nguồn) | 8 (nhãn) | Nhãn nhịp 8 là `FACT [S5][S4][S1]`, áp cho cả câu "Bản sao lưu phải mã hoá không kém bản chính". S1 (SP 800-111) tự loại trừ "servers, storage area networks, enterprise backup tapes" (chú thích 1). Ghi chú trong script đã nói S1 không dùng cho backup, nhưng chỉ nhìn nhãn thì publisher-prep vẫn có thể dẫn SP 800-111 cho phần backup trong caption. Không đổi verdict, vì S5 và S4 (A, bản final) đã đỡ đủ. | Đổi nhãn thành `FACT [S5][S4]`, hoặc ghi rõ "[S1] chỉ cơ chế chung, thiết bị đầu cuối; không dùng cho backup". Caption không dẫn SP 800-111 cho phần bản sao lưu. |
| F4 | minor | Header | Header ghi lệnh bible §6 "Chưa chạy… dự kiến ~320–330". Số đo thật là **309** (locale mặc định). season-2 §2.4 yêu cầu ghi kết quả lệnh vào header. | Ghi "lệnh bible §6: 309". Bỏ kế hoạch cắt dự phòng, hoặc ghi là không cần. QA vẫn bấm giờ bằng giọng Thanh Bình. |

## Kiểm từng ⚠ (season-2 §2.5, outline-s2 hàng 48 + ghi chú)

| ⚠ | Ở đâu | Kết quả |
|---|---|---|
| Không chống người có quyền đọc | Nhịp 11, Takeaway | **Đạt** — S1 §3.2, S5 EN-SS-R6. |
| Không chống kẻ chiếm chương trình đang được phép đọc | Nhịp 12 ("Khác với làng") | **Đạt** — S1 §3.2, S5 in-band; "có thể đọc"; không mô tả cách chiếm. |
| Khoá thường **được** lưu cùng dữ liệu ở dạng đã khoá; thứ phải để riêng là cái mở được khoá | Nhịp 5 (làng: "không đi cùng sổ", không "không bao giờ"), nhịp 9 (nói thẳng) | **Đạt** — S2 B.3.4, S1 §4.2.1; S5, S8. |
| Không "admin luôn đọc được" | Toàn tập | **Đạt** — không có câu nào như vậy. |
| SP 800-111 không áp cho bản sao lưu doanh nghiệp | Nhịp 8, 10 | **Đạt về nội dung** (căn cứ backup là S4 CP-9(8), S5). Chỉ còn nhãn [S1] ở nhịp 8 → F3 (minor). |
| "Mất **mọi** bản chìa" (outline) | Nhịp 6, 10 | **Đạt** — có bản sao chìa ở nơi thứ ba. |
| Không lẫn tráp thư (in-transit, ds33) | Nhịp 7 | **Đạt** — có dòng nhỏ "≠ lúc đang truyền (TLS)", visual cấm tráp thư. |
| Liên tục ds30 (sổ kho → mọi sổ) | Nhịp 2 | **Đạt.** |

## Tiêu chuẩn mùa 2 (season-2 §2)
- Mỗi giải pháp có ≥ 1 nguồn A bản final đã mở lại: mật mã at rest (S4 SC-28, S5); tách cái mở được khoá (S5, S2, S8); mã hoá bản sao lưu (S4 CP-9(8), S5); bản sao khoá và cái giá (S2, S5); giới hạn (S1 §3.2, S5). Nhịp "Khác với làng" có S1 và S5. Dự thảo (S3, S6) chỉ dùng để xác nhận/bổ trợ, không lên màn hình. **Đạt.**
- Không tên sản phẩm, tên công ty, tên thuật toán, con số kỹ thuật (bible §7.6; S10/S11 không lên video). **Đạt.**
- Độ dài: 309 ≤ 330. **Đạt** (F4 chỉ là ghi header).
- Quy ước ẩn dụ: "chìa giải sổ" tách khỏi chìa cửa kho của ds47; không dùng "dấu", "mã tóm tắt", "hòm thư", "tráp thư"; tiếng mõ chỉ ở nhịp 7. **Đạt.**

## Code
- File: `research/code/at_rest_demo.py` · Môi trường: macOS, Python 3.9.6, `cryptography` 50.0.1 (như README) · Chạy lại 2026-11-01: exit 0; `diff` với `output.txt` **giống hệt** (output không in hex, nên không đổi giữa các lần chạy). Khớp lời nói: **có**. Bước [1] cho thấy khoá sai thì không mở được (nhịp 8). Bước [2] cho thấy DEK đã bọc nằm cùng file (nhịp 9). Bước [4] cho thấy chương trình có KEK đọc ra bản rõ (nhịp 11–12). Bước [3] chỉ đúng theo cách dựng, README đã ghi rõ. Không có code trên màn hình. Demo dùng dữ liệu giả, không mạng.

## Hook & tiêu đề
- Được nội dung chứng minh: **có**. Hook #1 được nhịp 3–4 chứng minh, nhịp 5 và 13 trả lời. Tiêu đề "Mất sổ là lộ cả làng" đúng với nhịp 3 (bản sao **rõ** bị lấy); sau lệ mới thì không còn đúng, mà đó chính là bài học. Không clickbait.

## Bảo mật, PII, ẩn danh
- [x] Không có thông tin nhạy cảm hay PII. Dòng sổ nợ trên hình là chữ mờ, không tên thật. Không có sự cố, công ty hay sản phẩm thật trên video.
- [x] Checklist ẩn danh: không áp dụng (không có EXPERIENCE).
- [x] Checklist bảo mật: chỉ có nội dung phòng thủ (mã hoá, tách khoá, bản sao khoá, giới hạn). Không có exploit, payload hay CVE. Không vẽ cách vào kho (nhịp 1, 3), không vẽ cách chiếm chương trình (nhịp 12). Demo chạy trên dữ liệu giả, máy cục bộ.
- [x] Kẻ gian là người lạ mặt trống (`nguoiLa`), không gắn với làng hay nhóm người nào.

## Tổng kết
- Blocker: 0 · Major: 0 · Minor: 4 (F1–F4)
- **Verdict: passed.** Nên sửa F1, F3, F4 trước storyboard. F2 cần sửa ở ds47 (hoặc ds48) trước khi dựng hai tập liền nhau.
