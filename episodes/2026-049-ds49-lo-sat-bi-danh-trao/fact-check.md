# Fact-check — 2026-049-ds49-lo-sat-bi-danh-trao

## Kiểm lại v1.3 — 2026-11-09

- **Script đã kiểm hiện hành:** script.vi.md **v1.3** (concept xóm 2026-11-03)
- **Người/agent kiểm lại:** fact-checker (độc lập với người viết)
- **Ngày kiểm lại:** 2026-11-09
- **Kết quả hiện hành:** **passed** (0 blocker · 0 major · 2 minor mới, không chặn storyboard)

Phạm vi: đối chiếu các câu VO / chữ trên màn hình / visual đã đổi từ v1.2 → v1.3; chạy lại lệnh bible §6; đối chiếu liên tục ds48 và ds50; tự mở lại nguồn hạng A dùng trên video. Không sửa `script.vi.md`.

### Thay đổi v1.3 đã kiểm

| Vị trí | Trước (v1.2, lịch sử) | Nay (v1.3) | Kết quả |
|---|---|---|---|
| Nhịp 2 VO | "Thị trấn Đình Sinh năm ấy mười bảy nghìn người. Phường rèn mua sắt lò xa…" | "Phường rèn mua sắt lò xa. Lô về ngày một nhiều, qua nhiều tay buôn." | **Đạt.** Bỏ mốc dân số và từ cấm "thị trấn" (`season-2.md` §1). Nhịp 2 vẫn mô tả tình hình hiện tại (bible §6). |
| Nhịp 2 cartouche | có mốc dân số + `chợ làng bên` | `Lò sắt → tay buôn → đò → chợ xóm khác → phường rèn` | **Đạt.** Không còn số dân. "chợ xóm khác" không phải cụm cấm "làng khác/làng bên (cho các xóm)". Lò "không gắn với xóm nào" — không xóm nào thành "xóm xấu" (`season-2.md` §4). |
| Nhịp 2 visual | "không gắn với làng nào trong vùng" | "không gắn với xóm nào" | **Đạt.** Bỏ "vùng". |
| Toàn tập | F1 dân số | không còn số dân / "thị trấn" / "vùng" trên VO hay on-screen | **Đạt.** Grep chỉ còn chữ cũ trong "Lịch sử sửa" và ghi chú. F1 lịch sử **đã xử lý**. |
| Khẳng định kỹ thuật nhịp 7–14 | không đổi | không đổi | **verified lại** (xem nguồn bên dưới). |

Các minor lịch sử 2026-11-01 đã xử lý trên script: F2 (dòng nhỏ ghim), F3 (teaser trang sổ sạch), F4 (header ghi số lệnh), F5 (rút thuật ngữ on-screen), F6 (chỉ hiện hai dòng mã). F7: `outline-s2.md` hàng 49 đã dùng câu kết mới.

### Độ dài

Chạy nguyên lệnh bible §6 trong thư mục tập, locale mặc định, 2026-11-09:

```
awk -F'|' '/^\| [0-9]/{print $4}' script.vi.md | wc -w
```

→ **318** (khớp header v1.3; trần mùa 2 ≤ 330). Chưa gồm outro. QA vẫn phải bấm giờ bằng Thanh Bình.

### Nguồn gốc (tự mở lại 2026-11-09)

Không dựa vào tóm tắt researcher. PDF tải về thư mục tạm, `pdftotext -layout`, grep nguyên văn. HTML mở trực tiếp.

- **S1 SSDF v1.1** (nvlpubs NIST.SP.800-218.pdf): "does not introduce new practices or define new terminology"; PS.2.1 Ex.1 "Post cryptographic hashes for release files on a well-secured website"; PS.3.1 Ex.2 "in a separate location from the release files or by signing the data"; PS.3.2 Ex.4 "Update the provenance data every time any of the software's components are updated"; PW.4.1 "software libraries, modules…". Khớp.
- **S3/S4 SLSA v1.2** (slsa.dev/spec/v1.2/about, /terminology): "Risk for code modification exists at each link… from source to build through packaging and distribution"; "Code quality…"; "Producer trust…"; "One artifact's supply chain is a combination of its dependencies' supply chains…"; Dependency = "input to a build process but that is not a source". Khớp.
- **S5 NTIA 2021** (PDF): "formal record containing the details and supply chain relationships…"; "quickly and accurately assess the risk associated with a newly uncovered vulnerability"; Depth "all their transitive dependencies listed. At a minimum, all top-level…"; Known Unknowns; "Not all vulnerabilities in components create risks…"; Frequency "a new SBOM must be created". Khớp.
- **S7 FIPS 186-5** (PDF): Abstract "detect unauthorized modifications… authenticate the identity of the signatory"; "A hash function is often used…"; §3 "a verifier requires assurance that the signatory is the actual owner… President of the United States". Khớp.
- **S8 FIPS 180-4** (PDF): "with a very high probability, result in a different message digest". Khớp.
- **S9 pip docs** (trang hiện hành ghi v26.3; câu dùng không đổi so với bản v26.2.2 trong sources): "By default, pip does not perform any checks…"; "Requirements must be pinned (… using == )"; "Since this hash originates remotely, it is not a useful guard against tampering". Khớp.
- **S10 Go Modules Reference** (go.dev/ref/mod, mục Authenticating modules): "reports a security error and deletes the downloaded file"; checksum database / `GOSUMDB=off`. Khớp.
- **S11 ASF verification**: "File hashes are used to check that a file has been downloaded correctly. They do not provide any guarantees as to the authenticity"; "Any attacker can create a public key…". Khớp.
- **S12 NIST CSWP 2018** (PDF): "who was in control of the code at the time it was signed"; "malicious or unauthorized code to be inadvertently signed… insider attack or a successful intrusion". Khớp.

S15 (CSRB Log4j) không mở lại lần này: script không nêu sự cố; vế điều kiện SBOM đã có S5 Frequency/Depth/Known Unknowns đỡ. CISA 2025 (S6) vẫn không lên video.

### Code

Chạy lại `python3 supply_chain_demo.py` trong `research/code/` ngày 2026-11-09: `diff` với `output.txt` **rỗng**, exit 0. Đối chiếu độc lập phần A bằng `hashlib.sha256`: `e595562a…373c` / `9410c906…3866` khớp. Demo vẫn thêm ký tự `!` (F6 lịch sử); on-screen nhịp 8 chỉ hiện hai dòng mã, không hiện chuỗi gốc — chấp nhận.

### Liên tục series

- **ds48 → ds49:** teaser ds48 v1.3 VO "lô sắt phường rèn mua bị **tráo** sắt kém, dao gãy hàng loạt" + on-screen "Tập sau: Lô sắt bị đánh tráo" khớp hook/nhịp 2–3 ds49. (Ghi chú cũ về chữ "trộn" ở ds48 **đã hết** trên script ds48 hiện hành.)
- **ds49 → ds50:** teaser VO "lần theo sổ, mới thấy sổ ra vào kho tuần trước đã bị chính người vào kho sửa"; visual trang sổ **sạch**, bàn tay cầm bút rút khỏi khung. Khớp hook ds50 ("trang nào cũng sạch") và nhịp 3 ds50 (người lạ sửa trang mình). ⚠ tập 50 để ds50 kiểm.
- **ds21/ds28:** bốn phường, mẫu dấu ở đình, "dấu" = chữ ký — không đổi, vẫn đúng.

### ⚠ 49 (season-2 §2.5)

Giữ nguyên kết luận 2026-11-01: chữ ký ≠ hàng an toàn; checksum ≠ chữ ký / hash cùng kênh không chống tráo; cần khoá đúng; SBOM tra nhanh hơn nếu đủ và cập nhật; ghim không làm bản đã chọn tốt lên (đã nói ở dòng nhỏ nhịp 10); tráo giữa đường. **Đạt.**

### Minor còn lại (không chặn gate)

| # | Mức độ | Vị trí | Vấn đề | Đề xuất (scriptwriter / lead quyết) |
|---|---|---|---|---|
| N1 | minor (chỉ ghi chú script) | Ghi chú cho fact-checker, ⚠ khoá công khai | Còn câu "on-screen ghi `public key`", nhưng on-screen nhịp 9 từ v1.1 đã viết "khoá để kiểm" (F5). Không lên video. | Sửa ghi chú cho khớp on-screen hiện hành. Không đổi VO. |
| N2 | minor (TTS / từ điển) | VO nhịp 7, 11 | `pronunciation.tsv` chưa có `software supply chain`, `SBOM`, `dependency`. `hash` và `digital signature` đã `ok`. | Thêm 3 dòng vào `series/dinh-sinh/pronunciation.tsv` rồi nghe thử trước khi dựng VO. Gợi ý: SBOM đọc từng chữ (ét-bi-ô-em) hoặc "ét-bom"; software supply chain giữ nguyên hoặc ngắt nhịp. |

Không có blocker/major. Cho phép qua storyboard với script v1.3. Vẫn cần thu lại VO các nhịp đã đổi (ít nhất nhịp 2) và QA bấm giờ.

---

> **Ghi chú 2026-11-03 (concept xóm):** các trích dẫn VO/tên cũ bên dưới (thị trấn, mốc dân số, "làng Lụa"...) là lịch sử của lần kiểm trước; script đã đổi (xem "Lịch sử sửa" trong `script.vi.md`). Kết luận kỹ thuật không đổi. Đã kiểm lại 2026-11-09 (mục đầu file).

- **Script đã kiểm (báo cáo gốc):** script.vi.md (v1)
- **Người/agent kiểm:** fact-checker (độc lập)
- **Ngày:** 2026-11-01
- **Kết quả:** **passed** (0 blocker · 0 major · 7 minor)

Phương pháp: mình tự tải lại nguồn, không dựa vào tóm tắt của researcher. PDF được chuyển sang chữ bằng `pdftotext -layout`, trang HTML bỏ thẻ, rồi grep nguyên văn từng câu trích. Mọi câu được script dùng đều còn nguyên văn trong nguồn.
- **S1 SSDF v1.1** (nvlpubs PDF; bìa ghi "Version 1.1"): PW.4.1 ("software libraries, modules, middleware, frameworks… commercial, open-source, and other third-party developers"), PW.4.1 Ex.7 ("update deployed software components to newer versions"), PW.4.4 Ex.6 ("Confirm the integrity of software components through digital signatures or other mechanisms"), PS.2.1 Ex.1 ("Post cryptographic hashes for release files on a well-secured website"), PS.3.1 Ex.2 ("in a separate location from the release files or by signing the data"), PS.3.2 ("[SBOM]") và Ex.4 ("Update the provenance data every time any of the software's components are updated"), §1 ("does not introduce new practices or define new terminology"). Bảng PDF bị xuống dòng lẫn cột, nhưng chữ thì khớp.
- **S3/S4 SLSA v1.2** (slsa.dev/spec/v1.2/about, "Status: Approved"; /terminology): "Risk for code modification exists at each link… from source to build through packaging and distribution"; "Code quality: SLSA does not tell you…"; "Producer trust: SLSA does not address organizations that intentionally produce malicious software"; "One artifact's supply chain is a combination of its dependencies' supply chains plus its own sources and builds." Đều khớp.
- **S5 NTIA 2021** (PDF, "July 12, 2021"): định nghĩa "formal record…", "more quickly and accurately assess the risk associated with a newly uncovered vulnerability", Depth ("all their transitive dependencies listed. At a minimum, all top-level dependencies must be listed…"), Known Unknowns ("the SBOM author must explicitly identify 'known unknowns'"; "the default interpretation of the data should be that the data is incomplete"), "Not all vulnerabilities in components create risks…", và hash nằm ở mục Recommended Data Fields. Đều khớp.
- **S7 FIPS 186-5** (PDF): Abstract ("detect unauthorized modifications to data and to authenticate the identity of the signatory"); "Only the user that possesses the private key can perform signature generation"; "A hash function is often used…"; §3 ("a verifier requires assurance that the signatory is the actual owner… bound together, such as in a certificate"; ví dụ "President of the United States"). Đều khớp.
- **Nguồn bổ trợ, cũng tự mở lại:** S8 FIPS 180-4 ("with a very high probability"), S9 pip docs v26.2.2 ("By default, pip does not perform any checks…", "Requirements must be pinned… ==", "Since this hash originates remotely, it is not a useful guard against tampering"), S10 Go modules ("reports a security error and deletes the downloaded file", "untrusted proxies"), S11 ASF ("File hashes are used to check that a file has been downloaded correctly. They do not provide any guarantees as to the authenticity", "Any attacker can create a public key…"), S12 NIST CSWP 2018 ("who was in control of the code at the time it was signed", "inadvertently signed… insider attack or a successful intrusion"), S15 CSRB Log4j (bản Wayback: "or even a list of where it is integrated as a sub-system", "none reported having leveraged them"). Đều khớp.
- **Không mở lại** S2, S6, S13, S14, S16–S23, vì script không dùng chúng làm nhãn cho câu nào trên video (sự cố thật bị loại theo quyết định của lead).
- **Độ dài:** mình chạy nguyên lệnh bible §6 trong thư mục tập, locale mặc định, ra **323**, không vượt trần 330 và khớp số lead đo. Ước lượng ~76–81s, cộng outro thì vẫn dưới 90s. QA vẫn phải bấm giờ bằng giọng Thanh Bình.
- **Liên tục:** đã đối chiếu ds28 script (con dấu, mẫu dấu treo ở đình, "Khác với làng: dấu không gắn với chữ"), ds48 script v1.1 (teaser), ds50 script (hook, nhịp 2–3), ds47 (dân số), bible §6–§7, season-2 §2–§5, outline-s2 hàng 48–50 và ghi chú ⚠ 49.

## Hạng nguồn (quyết định của fact-checker)

Mình giữ đúng hạng researcher ghi cho mọi nguồn được dùng làm nhãn. S1, S3, S4, S5, S7, S8 là đặc tả hoặc tiêu chuẩn chính thức. S9, S10, S11 là tài liệu chính thức của chính dự án về hệ thống của họ. S12 là white paper của NIST. S15 là báo cáo chính thức của CSRB (DHS). Cả 11 nguồn này đều hạng **A**. Lưu ý: S15 chỉ đọc được qua Wayback vì cisa.gov trả 403. Bản lưu là PDF gốc nên mình chấp nhận.

## Khẳng định

| # | Khẳng định (nguyên văn) | Vị trí | Loại | Nguồn | Verdict | Mức độ | Đề xuất |
|---|---|---|---|---|---|---|---|
| 1 | "Dao gãy cả loạt… mà không ai biết làm từ lô sắt nào." | Hook (VO + on-screen) | ASSUMPTION | — | Nhịp 3 (không rõ mẻ nào → thu hồi hết) và nhịp 5, 11 (sổ mẻ nào dùng lô nào) chứng minh được hook. Không clickbait. | — | — |
| 2 | "Thị trấn Đình Sinh năm ấy hơn mười nghìn người." · cartouche "hơn 10.000 người" | Nhịp 2 | ASSUMPTION | season-2 §3 | Câu đúng về chữ, nhưng season-2 §3 chốt chương III là "ds47 trở đi ≈ 17.000, không được đi lùi". Kẹp giữa ds48 ("gần hai mươi nghìn") và ds50 ("mười bảy nghìn"), con số này nghe như dân số tụt mạnh. | minor (F1) | Xem F1 |
| 3 | "Phường rèn mua sắt lò xa. Lô về ngày một nhiều, qua nhiều tay buôn." · `Lò sắt → tay buôn → đò → chợ làng bên → phường rèn` | Nhịp 2 | ASSUMPTION | — | Khớp outline hàng 49 (qua nhiều tay trung gian). Lò "ở xa", không gắn với làng nào nên không làng nào thành "làng xấu" (season-2 §4). Bốn phường khớp ds21/ds36. | — | — |
| 4 | "Giữa đường, một lô bị tráo bằng sắt kém. Dao gãy hàng loạt, không rõ mẻ nào, thu hồi hết." | Nhịp 3 | ASSUMPTION | (S3 "each link") | Đúng yêu cầu brief "Ghi chú sau research": lô bị tráo **giữa đường**, nên dấu có tác dụng mà không bị hiểu là chặn được sắt kém do chính lò làm. Cách tráo chỉ thấy qua kết quả. | — | — |
| 5 | "Lò sắt ghi mã tóm tắt từng lô vào bản kê, đóng dấu. Phường rèn so dấu với mẫu ở đình, so lô với bản kê." · visual: mẫu dấu ở đình (hình ds28), mẫu do tay buôn mang tới bị gạch chéo | Nhịp 4 | ASSUMPTION | (S1 PS.2.1, PS.3.1; S7 §3) | Ánh xạ đúng: ký lên bản kê mã tóm tắt, rồi kiểm bằng khoá lấy từ nơi tin cậy. "Dấu" chỉ dùng cho chữ ký, mã tóm tắt vẽ thành dòng ký hiệu chứ không vẽ thành con dấu, đúng season-2 §5. Dấu vật lý không gắn với nội dung bản kê. Điều này đã được nói ở nhịp "Khác với làng" của ds28, còn phần Engineering nhịp 9 nói đúng ý ngược lại (sửa ở tay nào cũng lộ). Không gây hiểu sai. | — | — |
| 6 | "Bản kê không dấu thì tráo lô, tráo luôn bản kê." · "Bản kê không dấu = không chứng minh gì" | Nhịp 5 | ASSUMPTION | (S9; S11; E1-B) | Đúng ⚠ "hash cùng kênh không chống tráo". | — | — |
| 7 | "Phường ghi sổ: mẻ nào dùng lô nào." · "Sổ: mẻ dao ↔ lô sắt" | Nhịp 5 | ASSUMPTION | (S5) | Đúng ánh xạ SBOM. | — | — |
| 8 | "Giá: tốn công ghi chép. Dấu đúng, sắt vẫn phải thử." · "Dấu đúng ≠ sắt tốt" | Nhịp 6 | ASSUMPTION | (S12; S3; S1 PS.3.2 Ex.4) | Có nói cái giá (bible §7.3). Câu sau nói đúng ⚠ "dấu chứng minh nguồn gốc, không chứng minh hàng tốt". | — | — |
| 9 | "Trong hệ thống, đây là **software supply chain**, chuỗi cung ứng phần mềm. Phần mềm dùng thư viện bên khác; mỗi khâu có thể bị sửa." · `dependency` = thành phần của bên khác · mã nguồn → build → đóng gói → phân phối | Nhịp 7 | FACT | S3, S4, S1 | **verified**. S3: "Risk for code modification exists at each link… from source to build through packaging and distribution". S1 PW.4.1 nói về thư viện của bên thứ ba, cả thương mại lẫn mã nguồn mở. Câu không đổ cho riêng mã nguồn mở và không có số liệu. Định nghĩa chuỗi lấy từ SLSA, đúng ghi chú (SSDF không định nghĩa thuật ngữ, S1 §1). Định nghĩa `dependency` = "thành phần của bên khác" hẹp hơn SLSA một chút (SLSA: "input to a build process but that is not a source", tức gồm cả thành phần nội bộ). Ở mức beginner thì chấp nhận được. Câu dẫn "Trong hệ thống" đúng quy định. | — | — |
| 10 | "Bản kê là danh sách mã tóm tắt, **hash**. Mã phải lấy qua kênh tin cậy, hoặc được ký." · on-screen "đổi một chữ → mã khác hẳn" · "mã tải cùng đường với file: chống file hỏng, **không chống bị tráo**" | Nhịp 8 | FACT | S1 PS.2.1 Ex.1, PS.3.1 Ex.2; S9; S11; S8; E1-A/B | **verified**. "kênh tin cậy, hoặc được ký" là cách nói gọn của PS.3.1 Ex.2 ("separate location… or by signing the data"). Dòng nhỏ khớp nguyên ý S9 ("not a useful guard against tampering"; "protection against download corruption") và S11. Câu "đổi một chữ → mã khác hẳn" chỉ là chữ minh hoạ trên màn hình, VO không nói "luôn", nên chấp nhận được (S8 "with a very high probability"). Riêng cặp mã của demo A là **thêm** một ký tự, không phải đổi (xem F6). **⚠ đạt.** | minor (F6, chỉ ở demo) | Xem F6 |
| 11 | "Dấu là **chữ ký số** của nơi làm; khoá để kiểm phải lấy từ nơi tin cậy." · `public key` → **lấy từ nơi tin cậy** · "bản kê có ký: sửa ở tay nào, kiểm là lộ" | Nhịp 9 | FACT | S7 Abstract, §3; S11; S12; E1-C/D | **verified**. S7 §3 nói người kiểm cần chắc khoá công khai đúng là của người ký. S11: "Any attacker can create a public key… it would succeed because the key was not the 'real' key". Câu "sửa ở tay nào, kiểm là lộ" đúng với S7 ("detect unauthorized modifications") và E1-C, với điều kiện dùng đúng khoá, mà điều kiện này đã nằm ngay trong cùng nhịp. Không nói "hash kiểm toàn vẹn còn chữ ký thì không". **⚠ "cần khoá công khai đúng" đạt.** | — | — |
| 12 | "Ghim phiên bản kèm mã tóm tắt để máy từ chối file không khớp." · `pin version` + `hash` · "file lệch → **từ chối**" · "có công cụ phải tự bật chế độ kiểm" · cấu hình `thu-vien == 1.2` · `hash: ••••` (ghi rõ pseudo-code) | Nhịp 10 | FACT | S9, S10 | **verified**. S9: hash-checking mode, "Requirements must be pinned (… using == )". S10: "reports a security error and deletes the downloaded file". Câu "có công cụ phải tự bật" khớp S9 ("By default, pip does not perform any checks…"). Chữ "có công cụ" đúng, vì Go mặc định có kiểm (S10). Câu không hứa ghim "chặn được tấn công". Có điều ⚠ "ghim không chặn được bản vốn đã xấu" chưa được nói ra ở đâu (xem F2). | minor (F2) | Xem F2 |
| 13 | "Sổ mẻ dao là **SBOM**, danh mục thành phần. Lỗ hổng mới thì tra được nhanh sản phẩm nào có nó, nếu danh mục đủ và cập nhật." · "tra **nhanh hơn**" · "có thành phần ≠ chắc chắn bị ảnh hưởng" | Nhịp 11 | FACT | S5; S15; S1 PS.3.2 | **verified**. S5: "formal record…" và "more quickly and accurately assess the risk associated with a newly uncovered vulnerability". Vế điều kiện "nếu đủ và cập nhật" có S15 ("none reported having leveraged them") và S5 Depth/Known Unknowns đỡ. Script không nói "biết ngay" hay "tự động", và nói "sản phẩm nào **có** nó" chứ không nói "bị ảnh hưởng", kèm dòng nhỏ theo S5 ("Not all vulnerabilities in components create risks…"). Script cũng không nói hash là trường bắt buộc. **⚠ SBOM "tra nhanh hơn, không biết ngay" đạt.** | — | — |
| 14 | "Giá: thành phần đổi là phải cập nhật danh mục." · "ghim rồi → phải **tự nâng bản vá**" | Nhịp 12 | FACT | S1 PS.3.2 Ex.4; S1 PW.4.1 Ex.7, PW.4.4 Ex.1; S5 | **verified**. S1 PS.3.2 Ex.4 nguyên văn. Cái giá của việc ghim khớp PW.4.1 Ex.7. Thêm một nguồn A nữa: S5 Frequency ("a new SBOM must be created" khi có build/release mới). | — | — |
| 15 | "Chữ ký hợp lệ chưa có nghĩa phần mềm an toàn." · "chữ ký chỉ nói: ai giữ khoá đã ký, và chưa bị sửa từ lúc ký" | Nhịp 13 | FACT | S12; S3; S7 | **verified**. S12: "source authentication to identify who was in control of the code at the time it was signed" và Threats "malicious or unauthorized code to be inadvertently signed… insider attack or a successful intrusion". S3: "Code quality", "Producer trust". Câu dùng "chưa có nghĩa", không nói "không bao giờ". **⚠ "chữ ký ≠ hàng an toàn" đạt.** Không nhắc xz hay bất kỳ sự cố thật nào. | — | — |
| 16 | "Khác với làng ở chỗ: thư viện có thể dùng thư viện khác, nhiều tầng. Danh mục nên ghi cả lô của lô; chỗ chưa biết, ghi chưa biết." · `transitive dependencies` | Nhịp 14 | FACT | S5 Depth, Known Unknowns; S4 Terminology; S15 | **verified**. S5 Depth: "should contain all primary (top level) components, with all their transitive dependencies listed". S5 Known Unknowns: "must explicitly identify 'known unknowns'". S4: "a combination of its dependencies' supply chains". Script dùng chữ "nên" (đúng mức "should") và "có thể" (không phải "luôn"). Nhịp này có nguồn A, đạt season-2 §2.1. Đây đúng là chỗ ẩn dụ không khớp (một lô sắt không chứa lô khác). | — | — |
| 17 | "Mình làm cẩn thận chưa đủ. Phải biết cái mình nhận vào từ đâu, và đã dùng vào đâu." | Câu kết | OPINION | (S1 PW.4, PS.3.2; S5) | **Vững về kỹ thuật**. Vế đầu là kiểm nguồn gốc và toàn vẹn (nhịp 8–10), vế thêm "đã dùng vào đâu" là SBOM (nhịp 11). Câu không hứa an toàn. Câu này khác câu kết trong outline-s2 hàng 49 (xem F7). | minor (F7, chỉ ở outline) | Xem F7 |
| 18 | "Nhưng rồi… sổ ra vào kho tuần trước đã bị chính người vào kho sửa." · visual "một trang có vệt tẩy và nét chữ mới đè lên" | Teaser | ASSUMPTION | — | VO khớp outline hàng 49 cột "Mầm tập sau" và nhịp 3 của ds50 (người lạ vào kho tự sửa "2 bao" thành "1 bao"). Visual thì lệch với hook ds50 ("Sổ ra vào thì trang nào cũng sạch"; "Chẳng ai biết trang nào bị sửa"). | minor (F3) | Xem F3 |
| 19 | Outro "Follow kênh và ấn thích để không bỏ lỡ video mới!" | Đuôi tập | — | outro.vi.txt | Đúng nguyên văn, không gắn nhãn, không tính vào số đếm, đúng bible §5. | — | — |
| 20 | Header: "Lệnh bible §6 chưa chạy… dự kiến ~325–330" | Header | — | — | Lệnh đã chạy ra **323**. Header phải ghi đúng con số này (season-2 §2.4). | minor (F4) | Xem F4 |
| 21 | Thuật ngữ trên màn hình phần Engineering: `software supply chain` (chính) + `dependency`, `hash`, `digital signature`, `public key`, `pin version`, `SBOM`, `transitive dependencies` | Nhịp 7–14 | — | bible §6 | Tất cả đều đúng chính tả và đúng nghĩa. Nhưng bible §6 chỉ cho "2–4 khái niệm liên quan (nhỏ)", còn tập này có 7. Đây không phải lỗi chính xác. | minor (F5) | Xem F5 |

## Danh sách lỗi và đề xuất sửa

| # | Mức độ | Nhịp | Vấn đề | Đề xuất sửa (scriptwriter quyết câu chữ) |
|---|---|---|---|---|
| F1 | minor | 2 (VO + cartouche) | "hơn mười nghìn" trái mốc season-2 §3 (chương III, ds47 trở đi ≈ 17.000, "không được đi lùi"). Ghi chú cho fact-checker viết "giữ như ds47", nhưng chính ds47 đã bị fact-check gắn cờ (F5 của ds47). ds50 ghi 17.000. | "Thị trấn Đình Sinh năm ấy **mười bảy nghìn** người." Cartouche: "**Thị trấn Đình Sinh · 17.000 người**". Câu mới có số token bằng câu cũ (vẫn 323). **Báo lead, ngoài phạm vi tập này:** ds48 (đã passed) ghi "gần hai mươi nghìn", vượt khung chương III và làm ds49/ds50 (17.000) thành đi lùi. Nên hạ ds48 về ~17.000. |
| F2 | minor | 10 hoặc 12 (on-screen) | ⚠ 49 "ghim phiên bản không chặn được bản vốn đã xấu". Script không nói sai điều này, nhưng cũng không nói ra ở đâu. Người xem có thể hiểu "ghim + mã tóm tắt = an toàn": nếu lần ghi mã đầu tiên đã là bản xấu, công cụ sẽ giữ chặt chính bản xấu đó. | Thêm một dòng nhỏ trên màn hình, không thêm VO. Ví dụ ở nhịp 10: "*(dòng nhỏ)* ghim giữ đúng bản đã chọn, **không làm bản ấy tốt lên**", hoặc ở nhịp 12: "bản đã ghim vốn xấu → ghim không cứu". Căn cứ là suy luận từ định nghĩa ở S9/S10 (notes §8). Nên ghi nhãn ASSUMPTION/suy luận, hoặc gắn với S12/S3 như nhịp 13. |
| F3 | minor | 16 (visual; tùy chọn VO) | Visual teaser "trang có vệt tẩy và nét chữ mới đè lên" cho thấy chỗ sửa **nhìn ra được**, trái với hook ds50 ("trang nào cũng sạch") và nhịp 3 ds50 ("Chẳng ai biết trang nào bị sửa"). Ngoài ra, VO bỏ cụm "Khi điều tra" của outline nên mạch "lần theo sổ của tập này → sổ khác bị sửa" yếu đi. | Visual: trang sổ sạch, mực ngay ngắn, chỉ có bàn tay cầm bút lông rút khỏi khung. Không vệt tẩy, không nét đè. Tùy chọn VO: "Nhưng rồi… lần theo sổ, mới thấy sổ ra vào kho tuần trước đã bị chính người vào kho sửa." (+4 token, lên 327, vẫn ≤ 330.) |
| F4 | minor | Header | Câu đếm vẫn ghi "Lệnh bible §6 chưa chạy… ~325–330". | Ghi "Lệnh bible §6 (locale mặc định): **323**". Bỏ đoạn "Phải chạy nguyên lệnh…" và thứ tự cắt dự phòng. |
| F5 | minor (bible §6, không phải lỗi chính xác) | 7–14 (on-screen) | Có 7 thuật ngữ liên quan trên màn hình, trong khi bible §6 cho 2–4. Lời đọc giữ được ≤ 2 thuật ngữ mới (software supply chain, SBOM, cộng hash đã quen), nên chuyện này chỉ là mật độ chữ. | Để storyboarder hoặc QA quyết. Gợi ý: `dependency` và `transitive dependencies` giữ (gắn với nhịp 7 và 14); `public key` gộp vào ô `digital signature`; `pin version` viết thành chữ Việt "ghim phiên bản" kèm `hash`. |
| F6 | minor (chỉ ở research/code, áp dụng nếu storyboard dùng cặp mã) | 8 (visual) | Demo phần A ghi "doi 1 byte", nhưng thật ra là **thêm** ký tự "!" vào chuỗi (`…100 thanh\n` → `…100 thanh!\n`). On-screen nhịp 8 ghi "đổi một chữ → mã khác hẳn". Nếu dựng hai dòng mã này cạnh hai chuỗi gốc, người xem sẽ thấy chữ "đổi" mà ví dụ lại là "thêm". | Sửa demo A để đổi đúng một ký tự (ví dụ `100` → `101`), chạy lại rồi lấy hai mã mới. Hoặc giữ demo như cũ và chỉ hiện hai dòng mã, không hiện chuỗi gốc. Kết luận kỹ thuật không đổi. |
| F7 | minor (chỉ ở outline) | Câu kết | outline-s2 hàng 49 vẫn ghi câu kết cũ "…Phải biết cái mình nhận vào từ đâu." | Lead cập nhật outline-s2 hàng 49 theo câu mới để storyboard, publish và bản EN dùng đúng câu. Câu mới đã được kiểm là đúng. |

## Kiểm từng ⚠ (season-2 §2.5)

| ⚠ (outline-s2) | Ở đâu trong script | Kết quả |
|---|---|---|
| 49: chữ ký ≠ hàng an toàn | Nhịp 6 (VO + on-screen), 13 (VO + on-screen) | **Đạt.** Có nguồn A (S12, S3, S7). On-screen nhịp 13 nói đúng phạm vi của chữ ký. |
| 49: checksum ≠ chữ ký; hash lấy cùng kênh với hàng không chống được tráo | Nhịp 5 (truyện), 8 (VO + dòng nhỏ) | **Đạt.** S9, S11, S1 PS.2.1/PS.3.1, E1-B. Script không đẩy sang hướng sai ngược lại: nhịp 9 nói bản kê có ký thì sửa ở tay nào kiểm cũng lộ. |
| 49: chữ ký chỉ chứng minh người giữ khoá đã ký, cần khoá công khai đúng | Nhịp 4 (mẫu dấu ở đình, mẫu do tay buôn mang tới bị gạch chéo), 9, 13 on-screen | **Đạt.** S7 §3, S11, S12, E1-D. Nối đúng hình ds28. |
| 49: SBOM giúp tra **nhanh hơn**, không "biết ngay" | Nhịp 11 | **Đạt.** "tra được nhanh… nếu danh mục đủ và cập nhật" / "tra nhanh hơn", có S5 và S15. Không có chữ "ngay" hay "tự động". |
| 49: ghim phiên bản không chặn được bản vốn đã xấu | Nhịp 10, 12 | **Không vi phạm** (không có câu nào hứa ghim chặn được tấn công), nhưng **chưa nói ra** → F2 (minor). |
| Brief: lô bị tráo **giữa đường** | Nhịp 3 (VO + on-screen + visual), nhịp 2 (tuyến đường) | **Đạt.** |
| Quy ước "dấu" = chữ ký, "mã tóm tắt" = hash, tiếng mõ chỉ ở nhịp 7 | Toàn tập | **Đạt.** VO và on-screen không dùng "dấu" cho hash. Riêng visual có viết "dấu ✕", "dấu '!'", "dấu '?'", "dấu tích" cho ký hiệu đồ hoạ. Đây không phải chữ trên màn hình, nhưng storyboard nên gọi là "ký hiệu" để khỏi lẫn. |

## Tiêu chuẩn mùa 2 (season-2 §2)
- **§2.1 nguồn A cho từng giải pháp** (mình đã mở lại từng nguồn): kiểm toàn vẹn bằng hash có S8, S1 PS.2.1/PS.3.1, S9, S11. Chữ ký và khoá công khai đúng có S7, S12, S11, S1 PW.4.4 Ex.6. Ghim kèm hash có S9, S10. SBOM có S5, S1 PS.3.2. Cái giá có S1 PS.3.2 Ex.4, PW.4.1 Ex.7, S5. "Khác với làng" có S5, S4. **Đạt.**
- **§2.4 độ dài:** 323 ≤ 330. **Đạt**, nhưng header phải ghi số này (F4).
- **§2.5 ⚠:** đã kiểm từng mục ở bảng trên.
- Phiên bản nguồn đúng là bản hiện hành: SSDF v1.1 (v1.2 vẫn là dự thảo), SLSA v1.2 (Approved), NTIA 2021 (CISA 2025 là dự thảo, script không nhắc), FIPS 186-5.

## Code
- **File:** `research/code/supply_chain_demo.py`. **Môi trường:** macOS, Python 3.9.6, `cryptography` 50.0.1 (user site-packages). Ghi chú: chạy với `python3 -I` thì không thấy `cryptography` vì cờ này bỏ qua user site. Phải chạy bình thường như README hướng dẫn.
- **Kết quả chạy lại** (2026-11-01): exit 0, `diff` với `output.txt` **rỗng** (giống hệt). Đối chiếu độc lập phần A bằng `shasum -a 256`: hai mã khớp.
- **Khớp lời nói:** có. A ứng với nhịp 8 (mã khác hẳn; về chữ "đổi" và "thêm" xem F6). B ứng với nhịp 5, 8 (mã đi cùng đường vẫn "khớp", so với kênh tin cậy thì lộ). C ứng với nhịp 9 (bản kê có ký bắt được file tráo; sửa bản kê thì chữ ký hỏng). D ứng với nhịp 4, 9 (khoá do người lạ đưa kèm thì kiểm "đúng" mà vô nghĩa). E ứng với nhịp 13 (người giữ khoá ký nội dung xấu, chữ ký vẫn hợp lệ). F ứng với nhịp 11 (tra ngược thành phần ra sản phẩm, kèm ghi chú "chỉ đúng khi SBOM đầy đủ").
- **Code trên màn hình:** không có code chạy được. Dòng `thu-vien == 1.2` · `hash: ••••` đã ghi rõ là pseudo-code, không phải cú pháp của công cụ nào. Đúng quy ước CLAUDE.md.
- Demo chỉ dùng dữ liệu giả lập trong bộ nhớ, không gọi mạng, không có mã khai thác.

## Hook & tiêu đề
- Hook #1 được chứng minh (nhịp 3, 5, 11). Các phương án #2 và #3 cũng được nội dung đỡ (nhịp 5, 8 và nhịp 6, 13).
- Tiêu đề "Lô sắt bị đánh tráo" khớp nhịp 3 (tráo giữa đường) và teaser ds48 ("**Tập sau:** Lô sắt bị đánh tráo"). Ghi chú nhỏ cho lead, không tính lỗi cho ds49: VO teaser ds48 nói "bị **trộn** sắt kém". Chữ "trộn" có thể gợi là trộn ngay ở lò. ds49 đã nói rõ "giữa đường" nên không gây hiểu sai, nhưng nếu còn sửa ds48 thì nên đổi thành "bị tráo".

## Liên tục series
- **ds28:** con dấu, mẫu dấu treo ở đình, khoá công khai lấy từ nơi tin cậy. Nhịp 4 và 9 dùng lại đúng hình. Không mâu thuẫn với nhịp "Khác với làng" của ds28 (dấu vật lý không gắn với chữ).
- **ds21/ds36:** bốn phường Than · Rèn · Nồi · Sửa xe, bác Thiết ở phường rèn. Đúng.
- **ds48 → ds49:** teaser ds48 ("lô sắt phường rèn mua… dao gãy hàng loạt"; hình thỏi sắt qua nhiều tay trung gian, dao gãy trên đe) khớp hook và nhịp 2–3 của ds49. Lệch về dân số: xem F1.
- **ds49 → ds50:** VO teaser khớp nhịp 3 ds50 (người vào kho tự sửa trang của mình) và nhịp 2 ds50 (sổ ra vào = sổ trực, nhắc ds29). Visual lệch với hook ds50: xem F3. Các ⚠ của tập 50 để ds50 kiểm.

## Bảo mật, PII, ẩn danh
- [x] Không có thông tin nhạy cảm hay PII. Không có tên dự án, công cụ, sản phẩm, sự cố có thật hay CVE nào trên video (xz, Log4j, SolarWinds, TanStack chỉ nằm trong research). Tên công cụ (pip, Go) chỉ có trong nguồn, không lên màn hình.
- [x] Checklist ẩn danh: không áp dụng (không có EXPERIENCE).
- [x] Checklist bảo mật: có phần phòng thủ rõ ràng (mã tóm tắt qua kênh tin cậy, chữ ký với khoá đúng, ghim kèm mã, SBOM). Không có exploit hay payload. Không có bước tấn công: cảnh tráo lô (nhịp 3, 5) và cảnh sửa sổ (nhịp 16) chỉ cho thấy kết quả. Demo chạy trên dữ liệu giả lập.
- [x] Kẻ tráo là người lạ mặt trống. Lò sắt không gắn với làng nào. Không làng nào là "làng xấu" (season-2 §4).

## Tổng kết
- Blocker: 0 · Major: 0 · Minor: 7 (F1–F7)
- **Verdict: passed.** Mọi khẳng định FACT đều có nguồn A, đã mở lại và đúng nguyên văn. Các ⚠ đều đạt hoặc không bị vi phạm. Độ dài 323 ≤ 330. Nên sửa F1 (dân số), F3 (visual teaser) và F4 (header) trước khi làm storyboard. F2 chỉ cần thêm một dòng chữ nhỏ, không tốn âm tiết. F5 và F6 để storyboarder quyết. F7 là việc của lead với outline.
