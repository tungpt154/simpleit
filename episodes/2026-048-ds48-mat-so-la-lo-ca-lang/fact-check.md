# Fact-check — 2026-048-ds48-mat-so-la-lo-ca-lang

## Lần kiểm v1.3 (2026-11-10)

- **Script đã kiểm:** `script.vi.md` **v1.3** (concept xóm, 2026-11-03): toàn bộ lời đọc (VO), chữ on-screen, visual, nhãn, ghi chú, hook, takeaway.
- **Người/agent kiểm:** fact-checker (độc lập với scriptwriter)
- **Kết quả:** **passed** (0 blocker · 0 major · 4 minor, đều về tài liệu/ghi chú, không ảnh hưởng nội dung kỹ thuật). Không sửa `script.vi.md`.
- Bản kiểm v1 (2026-11-01) giữ nguyên ở phần "Lần kiểm v1 (lịch sử)" bên dưới; các trích dẫn "thị trấn", mốc dân số, F1 trong đó đã hết hiệu lực.

### 0. Phương pháp (làm lại, không dựa vào fact-check cũ)

- **Tải lại PDF NIST** từ nvlpubs.nist.gov (HTTP 200): SP 800-111 (S1), SP 800-57 Pt1 Rev.5 (S2), SP 800-53 Rev.5 (S4), SP 800-209 (S5), SP 800-209 Rev.1 IPD (S6); chuyển `pdftotext -layout`, chuẩn hoá khoảng trắng, **grep 34 câu trích** mà script/sources dựa vào. **33/34 có nguyên văn**; câu còn lại ("data and encryption keys should not be kept together") **không có trong S6 (dự thảo)**, đúng như sources.md đã ghi, và **có trong S5 (bản final)** là căn cứ của script. S8 (GovInfo, Federal Register 2009-08-24) tải lại: có "separate from the data they are used to encrypt" và "separate device from the data that they encrypt or decrypt".
  - Nguyên văn đã khớp (rút gọn): S1 chú thích 1 ("servers, storage area networks, enterprise backup tapes … outside the scope"), §1.2 ("does not address the encryption of data in motion"), §2 ("circumventing the protections applied by the device's OS"), §3.2 ("any process being run on the device", "partially or wholly ineffective", "malware acquiring a copy of a storage encryption key from the device's memory", "including (in most cases) the device's administrators"), §4.2.1 ("those keys are used to decrypt another key", "often stored encrypted within the volume or container itself", "storing duplicates of keys in a centralized, secured key repository", "it may not be possible to recover the encrypted data"), §4.3 ("lost or forgotten authenticators, lost keys"), App. A ("cannot be decrypted by forensic tools"). S2 Exec. Summary ("the strongest safe provides no security", "Poor key management may easily compromise strong algorithms"), §6.2.2.2 ("one or more copies of the key information should be maintained in physically separate locations"), §6.2.2.3 ("approved algorithm in a FIPS 140-validated cryptographic module"), §8.3.1 ("Archived key information shall be stored separately from operational data"), B.1, B.3.4 ("available for as long as any data…", "In many cases, the key is protected and stored with the encrypted data"). S4 SC-28 ("not in process or in transit"), SC-28(3), CP-9(8) ("at both primary and alternate locations"). S5 EN-SS-R6 ("compromise in case of media loss or theft", "not considered an effective control against", "In-band attacks", "Privilege escalation", "protected for a similar duration", "data and encryption keys should not be kept together"), DP-SS-R1(c) ("at least as secure as"), §3.1.7 ("being physically transported between locations").
- **Bản hiện hành (CSRC, mở 2026-11-10):** SP 800-111 Document History chỉ có "11/15/07 Final". SP 800-57 Pt1: Rev.5 Final 05/04/20 là bản chính thức; Rev.6 là IPD (12/05/25, góp ý tới 2026-02-05, Planning Note 03/02/2026). SP 800-209: Final 10/26/20; Rev.1 chỉ là IPD (07/22/26). SP 800-53 Rev.5: Planning Note 2025-08-27 (release 5.2.0) liệt kê thay đổi SA, SI; **không** có SC-28 hay CP-9. Script không dùng bản dự thảo làm căn cứ chính: **đạt**.
- **Chạy lại code:** `research/code/at_rest_demo.py` (python3, exit 0); `diff` với `output.txt` **giống hệt**. Khớp lời nói: [1] khoá sai → `InvalidUnwrap` (nhịp 8); [2] DEK đã bọc nằm cùng file (nhịp 9); [4] chương trình có KEK đọc ra bản rõ (nhịp 11–12). Bước [3] chỉ đúng theo cách dựng (README đã ghi). Không có code trên màn hình.
- **Độ dài:** chạy nguyên lệnh bible §6 trong thư mục tập, locale mặc định → **297** (≤ 330), khớp header.
- **Đã đọc để đối chiếu liên tục:** `CLAUDE.md`, `docs/07-fact-check-protocol.md`, `bible.md`, `season-2.md` (§1, §2, §4, §5), `outline-s2.md` hàng 47–49 + ⚠ 48, `brief.md`, `research/notes.md`, ds30 script, ds47 script v1.3 + fact-check (mẫu), ds49 script v1.3 + brief.

### 1. Lời đọc (VO) ↔ `assets/audio/vo.vi/vo.original.json`

- So sánh tự động từng chữ cột VO của script (bỏ `**`, bỏ nhãn *(tiếng mõ)*) với trường `text` của JSON: **14/14 nhịp khớp từng chữ**; nhịp 15 (outro) = "Follow kênh và ấn thích để không bỏ lỡ video mới!" khớp `series/dinh-sinh/outro.vi.txt`. `tts_text` = `text` ở mọi nhịp (không viết lại phát âm).
- **VO được thu từ bản v1.3, không phải bản cũ:** JSON/WAV tạo 2026-11-09 (sau khi script đổi 2026-11-03 17:54); nhịp 2 là "Bản sao mọi sổ, kể cả sổ nợ, đều cất ở làng bên." (không còn câu "Thị trấn Đình Sinh năm ấy có mười bảy nghìn người."); không có chữ "thị trấn", "nghìn", "vùng" trong VO. Tổng 73,3s (gồm outro).
- Bản MP4 trong `exports/` (md5 `0bfc19ec…`, 79,5s, render 2026-11-09) và 10 khung QA (t = 1,5 · 5,8 · 10,5 · 12,8 · 23,5 · 38,5 · 47,2 · 55,5 · 60,2 · 73,8) đã xem: chữ on-screen/phụ đề khớp script ở các nhịp 1, 3, 5, 8, 9, 10, 11, 14; không có số dân hay chữ "thị trấn". (Khung t=5,8 mới hiện nửa cartouche nhịp 2 do đang gõ chữ, nên **chưa thấy** dòng "nay mọi sổ"; QA nên xác nhận khung cuối của nhịp 2.)
- Lưu ý cho QA (nhiễu ASR, không phải lỗi lời): `asr_diffs` nghe lệch ở nhịp 1 ("cửa kho khóa"→"được hữu quá"), nhịp 5 ("Cụ Bá", "chìa giải", "hòm giữ chìa"), nhịp 6, 14 ("tráo"→"trao", "dao"→"rào"); nên người nghe lại các nhịp 1, 5, 14 (giống ghi chú của ds47 về từ "chìa").
- **Lưu ý quy trình:** `exports/*.mp4` và `video/out/` đã có từ 2026-11-09 trong khi gate lúc đó còn `pending` và `stage: fact-check`. Không ảnh hưởng nội dung, nhưng điều phối viên nên ghi nhận: gate qua hôm nay, còn bản dựng này sẽ phải được soát lại theo storyboard/QA.

### 2. Bảng khẳng định (v1.3)

Loại: FACT / OPINION / ASSUMPTION. Verdict: verified / partially / unsupported / wrong.

| # | Khẳng định (nguyên văn / on-screen) | Nhịp | Loại | Nguồn (đã mở lại) | Verdict | Mức | Ghi chú |
|---|---|---|---|---|---|---|---|
| 1 | "Cửa kho khoá chắc, chìa giữ kỹ… mà nợ từng nhà vẫn lọt vào tay người lạ." · on-screen "Khoá chắc, chìa kỹ, vẫn lộ nợ từng nhà" | 1 (hook) | ASSUMPTION | — | Được nhịp 3–4 chứng minh, nhịp 5 và 13 trả lời. Ánh xạ: kiểm soát truy cập bị vượt khi phương tiện bị lấy (S1 §2). Không clickbait (luật 6). | — | — |
| 2 | "Bản sao mọi sổ, kể cả sổ nợ, đều cất ở làng bên." · cartouche "lúc đầu **sổ kho** (ds30), nay **mọi sổ**" | 2 | ASSUMPTION | ds30 v2.1 nhịp 2, 6 | Khớp ds30 (bản sao là **sổ kho** của chú Tào, cất ở làng bên) + quyết định của lead trong brief/outline. Lời đọc không gắn "(ds30)" vào sổ nợ. Không số dân/"thị trấn" (season-2 §1). | — | — |
| 3 | "Một đêm, bản sao sổ nợ biến khỏi kho làng bên. Ai cầm được cũng đọc được nợ từng nhà." | 3 | ASSUMPTION | (S5 §3.1.7; S1 §2) | Ánh xạ đúng: phương tiện bị lấy khỏi nơi cất, kẻ cầm đọc thẳng. Không tên thật (dòng sổ chỉ "nhà… nợ… quan"). Không vẽ cách vào kho. | — | — |
| 4 | "Khoá cửa kho lúc này chẳng giúp gì: sổ đã ra khỏi kho." | 4 | ASSUMPTION | (S1 §2) | Đúng ý nguồn ("circumventing the protections applied by the device's OS"). Tách rõ chìa cửa kho (ds47) với chìa giải sổ. | — | — |
| 5 | "Cụ Bá lập lệ: mọi sổ, kể cả bản sao, viết bằng mật mã. Chìa giải sổ cất ở hòm giữ chìa, không đi cùng sổ. Chìa cũng có bản sao, cất nơi thứ ba." · on-screen "mật mã đã được kiểm chứng", "Bản sao chìa ở nơi thứ ba" | 5 | ASSUMPTION (ánh xạ FACT) | S5 EN-SS-R6; S8; S2 §6.2.2.2, §8.3.1, §6.2.2.3; S1 §4.2.1 | **verified**. Không có chữ "không bao giờ". "Chìa giải sổ" = thứ **mở được** sổ, khớp S5/S8. Bản sao chìa ở nơi riêng khớp S2. "Đã được kiểm chứng" nhắm tới "approved algorithm in a FIPS 140-validated module" (S2 §6.2.2.3): chấp nhận được, nhưng ghi chú chưa dẫn → M2. Visual cấm "bảng thay chữ tự chế". "Cụ Bá lập lệ" hợp season-2 §1 (cụ Bá chốt việc chung). | minor (M2, tài liệu) | Xem M2 |
| 6 | "Cái giá: thêm thứ phải canh. Mất mọi bản chìa thì sổ thành giấy lộn." · "phải thử mở lại" · "Mất mọi bản chìa = sổ không mở lại được nữa" | 6 | ASSUMPTION (ánh xạ FACT) | S2 B.1; S1 ES, §4.2.1, §4.3 | **verified**. Có "**mọi** bản" (không tuyệt đối). "Giấy lộn" = "còn sổ mà không đọc được", không ngụ ý dữ liệu bị xoá. Có cái giá (bible §7.3). | — | — |
| 7 | "Trong hệ thống, đây là **encryption at rest**: mã hoá dữ liệu lúc nằm yên, không phải lúc đang truyền." · "≠ lúc đang truyền (đó là việc khác, TLS)" | 7 | FACT | S4 SC-28; S1 §1.2; (RFC 8446 §1 đã mở: TLS "designed to prevent eavesdropping, tampering, and message forgery") | **verified**. Định nghĩa "at rest" theo SC-28 ("not in process or in transit"). Dòng nhỏ "TLS" đúng và chỉ để tách khỏi ds33; `sources.md` của ds48 chưa có nguồn cho chữ TLS → M3. Visual không dùng tráp thư (season-2 §5). | minor (M3, nguồn) | Xem M3 |
| 8 | "Mã hoá đúng cách, mất ổ đĩa hay bản sao, kẻ không có khoá cũng không đọc được." · `media loss / theft` | 8 | FACT | S5 EN-SS-R6, §3.1.7; S4 SC-28(1); S1 §2, App. A | **verified**. Giữ điều kiện "đúng cách" ("Properly designed and implemented…"). Không "mãi mãi". Nhãn `[S5][S1]` ổn: S1 chỉ dùng ở mức cơ chế (không áp backup doanh nghiệp). | — | — |
| 9 | "Bản sao lưu phải mã hoá không kém bản chính." · "backup: mã hoá không kém bản chính" | 8 | FACT | S5 DP-SS-R1(c) ("at least as secure as"); S4 CP-9(8) ("at both primary and alternate locations"); S5 DP-SS-R5 | **verified**. Nhãn `[S5][S4]`, **không** dẫn S1 (đúng, S1 loại trừ enterprise backup tapes). Caption sau này **không** dẫn SP 800-111 cho ý này. | — | — |
| 10 | "Lộ khoá thì mã hoá chắc mấy cũng vô ích." | 9 | FACT | S2 Exec. Summary | **verified** (diễn ý "If a safe combination is known to an adversary, the strongest safe provides no security"). | — | — |
| 11 | "Khoá dữ liệu thường được mã hoá lần nữa, cất cạnh dữ liệu. Thứ phải cất riêng là khoá mở được nó." · "khoá dữ liệu (đã mã hoá) → để cạnh dữ liệu · khoá mở được nó → **cất riêng**" | 9 | FACT | S2 B.3.4; S1 §4.2.1; S5 EN-SS-R6; S8; demo E1 [2] | **verified**. "Thường" ứng với "In many cases"/"often". S1 viết rõ "stored **encrypted** within the volume", S2 "wrapped (i.e., encrypted)". Thứ phải tách là cái mở được khoá (S5 "should not be kept together"; S8). **⚠ 48 (khoá thường được lưu cùng dữ liệu ở dạng đã khoá) đạt.** | — | — |
| 12 | "Cái giá: mất mọi bản khoá là không mở lại được dữ liệu, nên khoá phải có bản sao, giữ lâu bằng bản sao lưu." · "thử khôi phục cả khi mất khoá" | 10 | FACT | S2 B.1, B.3.4, §6.2.2.2, §8.3.1; S5 EN-SS-R6; S1 §4.2.1, §4.3 | **verified**. Có điều kiện "**mọi** bản". "Lâu bằng" khớp "protected for a similar duration"; S5 còn nêu cách khác (re-key) nhưng cách đó vẫn cần một khoá sống lâu bằng bản sao, nên "phải" không sai. | — | — |
| 13 | "Nó chỉ che lúc dữ liệu nằm yên, không che người có quyền đọc." | 11 | FACT | S1 §3.2; S5 EN-SS-R6 | **verified**. Không có "admin luôn đọc được" (S5: mã hoá ở ứng dụng giấu được khỏi quản trị kho; S1: "in most cases" khỏi admin máy). **⚠ 48 (không che người có quyền đọc) đạt.** | — | — |
| 14 | "Khác với làng ở chỗ: máy tự giải mã mỗi khi chương trình được phép đọc. Ai chiếm được chương trình ấy cũng có thể đọc." | 12 | FACT | S1 §3.2; S5 EN-SS-R6 (in-band attacks); bổ trợ S6 GN-C02 (dự thảo) | **verified**. Hai nguồn A bản final (season-2 §2.1 đạt). "Có thể" đúng mức "may become partially or wholly ineffective". Không mô tả cách chiếm. **⚠ 48 (kẻ chiếm chương trình đang được phép đọc) đạt.** | — | — |
| 15 | "Khoá cửa kho chưa đủ. Cuốn sổ cũng phải tự giữ được bí mật." | 13 | OPINION | (S1 §2, ES) | Câu kết của series, đúng outline hàng 48; "tự giữ được bí mật" chỉ đúng lúc sổ nằm yên, nhưng nhịp 11–12 đã nói ngay trước đó. Có nhãn OPINION (luật 3). | — | — |
| 16 | "Nhưng rồi… lô sắt phường rèn mua bị tráo sắt kém, dao gãy hàng loạt." · "Tập sau: Lô sắt bị đánh tráo" | 14 | ASSUMPTION | outline-s2 hàng 48/49; ds49 script v1.3 | Khớp tiêu đề ds49 và nhịp 1–3 của ds49 (xem mục 3). | — | — |
| 17 | Outro "Follow kênh và ấn thích để không bỏ lỡ video mới!" | đuôi tập | — | outro.vi.txt | Nguyên văn; không tính vào âm tiết; đúng bible §5. | — | — |

### 3. Tính liên tục

- **ds47 ↔ ds48 (v1.3 cả hai):**
  - Teaser ds47 nhịp 17 (VO: "không lấy được chìa, kẻ gian trộm luôn bản sao sổ nợ ở làng bên." · on-screen "Tập sau: Mất sổ là lộ cả làng") ↔ tiêu đề ds48 và hook ds48. **Khớp.** F2 của lần kiểm v1 (cửa kho hé vs cửa kho đóng) **đã được xử lý**: ds47 nhịp 17 nay vẽ "cửa kho vẫn đóng, ổ khoá nguyên; trên kệ một chỗ trống; người lạ mặt trống ôm sổ đi trên bờ ruộng (khớp hook ds48)", đúng với visual nhịp 1, 3, 4 của ds48.
  - Hòm giữ chìa: ds47 nhịp 7 "hòm gỗ có khoá đặt ở đình, một người giữ hòm"; ds48 nhịp 5 "có người giữ ở đình (nhắc ds47)", nhịp 13 "hòm giữ chìa ở đình". **Khớp.**
  - Hai nghĩa của "chìa" được tách: ds47 = mã khoá **cửa kho** (secret); ds48 = "chìa giải sổ" (khoá mã hoá). Lời đọc ds48 luôn nói "chìa giải sổ"/"khoá" ở phần Engineering; hook "chìa giữ kỹ" nối lệ ds47 và nhịp 4 nói rõ khoá cửa không giúp được gì. **⚠ 48 và ⚠ 47 (teaser không ngụ ý "cất chìa vào hòm thì sổ an toàn") đều đạt.**
  - Chiều ngược lại: ds47 (đã passed) không còn mốc dân số; ds48 cũng không. Cùng dùng "làng bên" cho nơi cất bản sao của ds30 (season-2 §1 cấm gọi một **xóm** là "làng bên"; ds48 không làm vậy).
- **ds30 ↔ ds48:** bản sao là **sổ kho** ở ds30; ds48 nói rõ "lúc đầu sổ kho (ds30), nay mọi sổ, kể cả sổ nợ" (khớp ghi chú sau research trong brief và outline hàng 48). Nhắc "thử dựng lại" (ds30 nhịp 11) ở nhịp 6. Khớp.
- **ds48 ↔ ds49 (teaser ↔ hook):** teaser ds48 nhịp 14 "lô sắt phường rèn mua bị tráo sắt kém, dao gãy hàng loạt" ↔ ds49 hook "Dao gãy cả loạt… mà không ai biết làm từ lô sắt nào" và nhịp 2–3 ("Phường rèn mua sắt lò xa… Giữa đường, một lô bị tráo bằng sắt kém. Dao gãy hàng loạt"). Cùng từ "tráo", cùng nhân vật bác Thiết, cùng cảnh thanh dao gãy/chồng dao. **Khớp**; ds49 không hứa điều teaser chưa nói. (Outline hàng 48 viết "mua của xóm khác… trộn"; ds48 v1.3 đã chuyển "tráo", không nói "xóm khác", hợp với ds49 để lò sắt "không gắn với xóm nào".) ds49 chưa qua gate (⚠ 49 do ds49 kiểm).
- **Concept xóm / season-2:** grep không có "thị trấn", "vùng", "nghìn", "trưởng làng", tên xóm hay mốc dân số trong lời đọc, on-screen, visual, ghi chú hiện hành (chỉ còn trong phần **lịch sử sửa**, hợp lệ). Nhân vật: cụ Bá, ông Lành (kính, bút lông), người lạ mặt trống `nguoiLa`: đúng bible §3 / season-2 §4; không nhân vật nào bị biến thành kẻ xấu.
- **Ẩn dụ (season-2 §5, bible §4):** "sổ viết mật mã, chìa giải cất riêng" = encryption at rest, key management; không dùng "dấu" (không có chữ ký số trong tập), "mã tóm tắt", "hòm thư", "tráp thư" (chỉ nhắc để loại ở visual nhịp 7), "bảng", "thẻ tre". Tiếng mõ chỉ ở nhịp 7. "Hòm sổ ở làng bên" = backup offsite (bible §4). Khớp.

### 4. Kiểm từng ⚠ (season-2 §2.5, outline-s2 hàng 48 + ghi chú)

| ⚠ | Ở đâu | Kết quả |
|---|---|---|
| Không che người có quyền đọc hợp lệ | Nhịp 11, Takeaway | **Đạt** (S1 §3.2, S5 EN-SS-R6). |
| Không che kẻ chiếm chương trình/nơi đang mở sổ | Nhịp 12 | **Đạt** (S1 §3.2, S5 in-band); "có thể đọc"; không mô tả cách chiếm. |
| Khoá thường **được** lưu cùng dữ liệu ở dạng đã khoá; thứ phải để riêng là cái mở được khoá | Nhịp 5 (làng, không "không bao giờ"), nhịp 9 (nói thẳng) | **Đạt** (S2 B.3.4, S1 §4.2.1, S5, S8). |
| Không "admin luôn đọc được" | Toàn tập | **Đạt**. |
| SP 800-111 không áp cho backup doanh nghiệp | Nhịp 8, 10 | **Đạt**: câu backup chỉ nhãn [S5][S4]; ghi chú dặn caption không dẫn SP 800-111. |
| "Mất **mọi** bản chìa" | Nhịp 6, 10 | **Đạt**: có bản sao chìa ở nơi thứ ba. |
| Không lẫn tráp thư (in-transit, ds33) | Nhịp 7 | **Đạt**: có dòng nhỏ tách ra, visual cấm tráp thư. |
| Liên tục ds30 (sổ kho → mọi sổ) | Nhịp 2 | **Đạt**. |

### 5. Luật bất biến, hook, bảo mật

- **#9 (không dạy tấn công):** chỉ phòng thủ (mã hoá, tách khoá, bản sao khoá, giới hạn). Không exploit, payload, CVE, tên công cụ. Nhịp 1, 3, 4 không vẽ cách vào kho; nhịp 12 "Không vẽ cách chiếm". Người lạ chỉ là hình minh hoạ kẻ cầm sổ. **Đạt.**
- **#2 (không bịa):** không con số, thuật toán, sản phẩm, công ty, sự cố có tên (S10, S11 không lên video). Chữ trên màn hình đều nằm trong phạm vi nguồn đã mở. `[UNVERIFIED]`: không có. **Đạt.**
- **#3:** chỉ có một OPINION (câu kết, đã đánh nhãn). Không dùng EXPERIENCE nên #7, #8 không áp dụng; dòng sổ trong hình là chữ mờ, không tên thật. **Đạt.**
- **#5/#6:** thuật ngữ tiếng Anh được giải nghĩa ngay (encryption at rest, backup, key management); hook được chứng minh (nhịp 3–4) và trả lời (nhịp 5, 13). Tiêu đề "Mất sổ là lộ cả làng" đúng với nhịp 3 (bản sao **rõ** bị lấy), sau lệ mới thì không còn đúng, đó chính là bài học. **Đạt.**
- **Tiêu chuẩn mùa 2:** mỗi giải pháp ≥ 1 nguồn A bản final đã mở (S4, S5, S2, S1; S8 cho tách khoá); nhịp "Khác với làng" có S1 + S5; dự thảo (S3, S6) chỉ bổ trợ, không lên màn hình; không con số; độ dài 297 ≤ 330. **Đạt.**

### 6. Danh sách lỗi và đề xuất sửa

| # | Mức | Nhịp / vị trí | Vấn đề | Đề xuất (scriptwriter quyết câu chữ) |
|---|---|---|---|---|
| M1 | minor (tài liệu) | "Ghi chú cho fact-checker" bullet "Liên tục với ds47"; "Lịch sử sửa" v1.3 | Ghi chú còn nói hình cửa kho "so với teaser ds47 (F2) do điều phối viên chỉnh phía ds47", trong khi ds47 v1.3 nhịp 17 đã khớp. Dòng v1.3 vẫn ghi "Cần thu lại VO… và fact-check lại" dù VO đã thu 2026-11-09 và fact-check lại 2026-11-10. | Cập nhật: "teaser ds47 nhịp 17 đã khớp hook (cửa đóng, ổ khoá nguyên, chỗ trống trên kệ)"; ghi VO đã thu lại từ v1.3 (2026-11-09) và fact-check v1.3 passed (2026-11-10). |
| M2 | minor (nguồn trong ghi chú) | Nhịp 5, on-screen "mật mã đã được kiểm chứng" | Cụm "đã được kiểm chứng" không có chú giải nguồn trong ghi chú (chỉ có ở `notes.md` §8). Nguồn A thật là "approved algorithm in a FIPS 140-validated cryptographic module" (S2 §6.2.2.3; S1 §4.2.1 "FIPS-approved algorithms … validated cryptographic modules"). Nghĩa đúng, chỉ thiếu dẫn. | Thêm một dòng vào ghi chú: nhịp 5 "mật mã đã được kiểm chứng" ← S2 §6.2.2.3, S1 §4.2.1 (không nêu tên thuật toán). Không cần đổi chữ trên màn hình. |
| M3 | minor (nguồn) | Nhịp 7, dòng nhỏ "TLS" | Chữ TLS trên màn hình không có ID nguồn trong `research/sources.md` của ds48 (ghi chú chỉ nói "để tách khỏi ds33"). Luật mùa 2: chữ trên màn hình cần nguồn. Mình đã mở RFC 8446 §1: TLS "allows client/server applications to communicate … designed to prevent eavesdropping, tampering, and message forgery", nên nội dung đúng. | researcher thêm một dòng nguồn (RFC 8446 hoặc RFC 9846 như ds33) vào `sources.md` và gắn vào nhãn nhịp 7, hoặc scriptwriter ghi "TLS: xem nguồn của ds33" trong ghi chú. |
| M4 | minor (tài liệu) | Header "Ước lượng ~82s + outro"; cột "Thời điểm" | VO thực tế (`vo.original.json`) dài 73,3s gồm outro; mốc cột "Thời điểm" là kế hoạch (nhịp 14 ghi 78–82s, thực tế VO nhịp 14 bắt đầu 66,9s). Video đã render dài 79,5s. Không sai nội dung, nhưng dễ gây hiểu nhầm cho storyboard. | Ghi trong header: "VO thực đo 73,3s (Thanh Bình, gồm outro); cột Thời điểm là kế hoạch, storyboard theo mốc `vo.original.json`". |

Không có blocker hay major.

### 7. Ghi chú cho storyboard/QA (không phải lỗi của script, không tính vào số lỗi)

- Khung t=1,5: cửa kho vẽ ô đen trống như đang mở, không thấy ổ khoá; trong khi hook/visual và ds47 nhịp 17 nói "cửa đóng, ổ khoá nguyên vẹn". Nên kiểm khi dựng (khung t=5,8 thì kho có ổ khoá nhỏ).
- Khung t=23,5: biểu tượng chìa đè lên nhãn "bản sao chìa"; khung t=12,8: chữ "nhà…" trong sổ cắt vào mép khung (khung t=10,5 thì ổn, có vẻ lỗi chuyển cảnh). Theo season-2 §2.3, QA soát mép nét/chữ.
- Nên nghe lại VO các nhịp 1, 5, 14 (xem mục 1) và xác nhận khung cuối cartouche nhịp 2 hiển thị đủ "nay **mọi sổ**".
- Caption/mô tả: giữ ≥ 1 link nguồn hạng A (season-2 §2.2); không dẫn SP 800-111 cho ý "mã hoá bản sao lưu" (dùng SP 800-53 CP-9(8) hoặc SP 800-209).

### 8. Tổng kết

- Blocker: **0** · Major: **0** · Minor: **4** (M1–M4, đều tài liệu/ghi chú).
- **Verdict: passed.** Nên sửa M1–M4 trong lượt chỉnh tài liệu kế tiếp; không chặn storyboard.

---

# Lần kiểm v1 (2026-11-01) — lịch sử, không còn hiệu lực với v1.3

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
