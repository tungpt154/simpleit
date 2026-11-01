# Notes — 2026-049-ds49-lo-sat-bi-danh-trao

> Researcher, 2026-11-01. Nguồn ở `sources.md` (S1–S23, E1); tất cả đã tải về và đọc nguyên văn. Không viết script ở đây. Nội dung bảo mật: chỉ ở mức phòng thủ. Các sự cố có nhắc tới chỉ ở mức "chuyện gì xảy ra", **không** mô tả cách tấn công.

## 1. Tóm tắt dễ hiểu

- **Chuỗi cung ứng phần mềm.** Phần mềm hiếm khi tự làm hết: nó dùng thư viện, module, framework của bên khác (S1 PW.4.1). "Chuỗi cung ứng của một artifact là chuỗi cung ứng của các thành phần nó dùng, cộng nguồn và bước build của chính nó" (S4 Terminology). Ở mỗi khâu, từ mã nguồn, build, đóng gói tới phân phối, đều có thể bị sửa (S3). Hệ quả: mã mình chạy có thể không phải mã mình đã kiểm (S3). → Đúng cảnh phường rèn mua sắt qua nhiều tay.
- **Mã tóm tắt (hash/checksum).** Đổi một chữ thì mã tóm tắt gần như chắc chắn khác (S8; E1-A). Nhưng nó chỉ cho biết "file này có giống bản gốc không" khi **mình có mã của bản gốc từ một nơi tin cậy**. Nếu mã đi cùng đường với file thì kẻ tráo file cũng tráo luôn mã (E1-B). pip nói thẳng: mã lấy từ máy chủ tải về "is not a useful guard against tampering", chỉ chống file hỏng do đường truyền (S9). SSDF khuyên công bố mã trên "a well-secured website" và cất thông tin kiểm "in a separate location from the release files or by signing the data" (S1 PS.2.1, PS.3.1).
- **Chữ ký số (dấu).** Bên làm ký lên file hoặc lên bản kê các mã tóm tắt. Chữ ký phát hiện bị sửa **và** cho biết ai đã ký (S7, S12). Nhờ vậy bản kê có thể đi qua bất kỳ tay trung gian nào: sửa bản kê thì chữ ký hỏng (E1-C). Điều kiện: khoá công khai dùng để kiểm phải đúng là của bên làm. Ai cũng tạo được một cặp khoá rồi ký (S7 §3, S11; E1-D). Đây là chuyện "mẫu dấu treo ở chính đình làng" của ds28.
- **Ghim phiên bản (pin) và kiểm toàn vẹn khi tải.** Ghi rõ đúng phiên bản (vd. `== 1.2`) và mã tóm tắt của từng thành phần, rồi để công cụ từ chối file không khớp (S9 hash-checking mode; S10 `go.sum`). Lợi ích: lần tải sau không bị lặng lẽ đổi sang bản khác hay bị tráo nội dung (S10: "the bits associated with a specific version do not change"). Khi có bản độc hại mới ra, cách tạm thời là ghim về bản tốt đã biết (S20). Cái giá: phải chủ động cập nhật bản vá (S1 PW.4.1 Ex.7, PW.4.4 Ex.1).
- **SBOM, sổ "mẻ nào dùng lô nào".** SBOM là "a formal record containing the details and supply chain relationships of various components used in building software" (S5). Bảy trường tối thiểu: nhà cung cấp, tên thành phần, phiên bản, mã định danh khác, quan hệ phụ thuộc, người lập SBOM, thời điểm (S5). Công dụng chính: khi lộ ra một lỗ hổng mới, tra **nhanh và đúng hơn** xem sản phẩm nào có thành phần đó (S5; E1-F). Cái giá: phải lập lại mỗi khi thành phần đổi (S1 PS.3.2 Ex.4), phải liệt kê cả thành phần của thành phần (S5 Depth), và chỗ nào chưa biết phải ghi rõ là chưa biết (S5 Known Unknowns).
- **Provenance (SLSA).** Là "thông tin kiểm chứng được về artifact: làm ở đâu, khi nào, bằng cách nào" (S4). Ở Build L1, provenance có thể không ký và "trivial to bypass or forge". Từ L2 trở lên, provenance được ký và do nền tảng build có host tạo ra (S4). SBOM và provenance khác nhau: SBOM nói **bên trong có gì**, provenance nói **được build thế nào** (S14).
- **⚠ Dấu thật không có nghĩa là hàng tốt.** Chữ ký chỉ chứng minh "ai giữ khoá đã ký, và từ lúc ký chưa bị sửa" (S7, S12). NIST liệt kê rủi ro: mã độc vẫn có thể được ký, do nhầm, do quy trình lỏng, do người trong cuộc, hoặc do hệ thống phát triển/ký bị xâm nhập (S12). SLSA ghi rõ mình không đánh giá chất lượng mã và không xử lý bên làm cố tình làm phần mềm độc hại (S3). Ví dụ thật: các bản phát hành xz 5.6.0 và 5.6.1 chứa backdoor và được **chính người tạo ra chúng ký** (S17). Demo: E1-E.

## 2. Khẳng định dự kiến trong brief — kết quả

| # | Khẳng định (brief) | Kết quả | Nguồn | Ghi chú |
|---|---|---|---|---|
| 1 | Phần mềm gồm nhiều thành phần bên thứ ba; rủi ro khi bị giả mạo/xâm phạm (SP 800-218 SSDF) | **verified** | S1 PW.4.1, PW.4.4, PS.2; S3; S4; S13 | SSDF **không** định nghĩa thuật ngữ "software supply chain" (S1 §1: "does not … define new terminology"). Ý này rút từ các thực hành PW.4/PS.2. Muốn có câu định nghĩa trực tiếp thì dùng SLSA (S3, S4). Phiên bản: SSDF **v1.1**; v1.2 vẫn là dự thảo (S2). |
| 2 | Checksum phát hiện thay đổi nhưng chỉ có ý nghĩa nếu giá trị đối chiếu đến từ kênh tin cậy; chữ ký số chứng minh nguồn gốc | **verified** (có sắc thái) | S8; S9; S1 PS.2.1, PS.3.1; S11; S7; S12; E1-B/C/D | "Chứng minh nguồn gốc" phải hiểu là chứng minh **người giữ khoá** đã ký. Điều này chỉ đúng khi khoá công khai đã được xác nhận là của đúng bên ấy (S7 §3, S11). Chữ ký cũng phát hiện thay đổi (S7), nên nó không phải thứ "khác hẳn" hash: chữ ký thường được tính trên mã tóm tắt (S7 Explanation). |
| 3 | Ghim phiên bản (pin) và kiểm toàn vẹn khi tải | **verified** | S9; S10; S20; S1 PW.4.1 Ex.5/Ex.7 | Ghim **phiên bản** và ghim **mã tóm tắt** là hai việc khác nhau. pip yêu cầu cả hai (S9). Ghim không giúp gì nếu chính bản đã ghim vốn xấu (xem §6). |
| 4 | SBOM: danh mục thành phần, giúp xác định sản phẩm bị ảnh hưởng (NTIA Minimum Elements 2021) | **verified** (sửa chữ "ngay" ở *Ý chính*) | S5; S1 PS.3.2; S15; E1-F | NTIA 2021 vẫn là bản chính thức. CISA 2025 mới là dự thảo (S6). NTIA chỉ nói "more quickly and accurately assess". CSRB (S15) cho thấy SBOM thời 2021–2022 chưa giúp được trong thực tế với Log4j. |
| 5 | Provenance (SLSA) ghi lại cách/ở đâu artifact được build | **verified** | S4; S3; S14 | SLSA hiện hành là **v1.2**. Provenance L1 có thể không ký và dễ giả (S4), nên chỉ đáng tin khi đã ký và được kiểm. Ngoài ra provenance chỉ ghi đúng những gì nền tảng build quan sát được (S22, hạng B). |
| 6 | Chữ ký hợp lệ không có nghĩa thành phần không có lỗi/độc hại | **verified** | S12; S3; S7; S17 + S16; S20/S21/S22; E1-E | Ví dụ có nguồn A: xz (S17). Ví dụ mới hơn: TanStack 05/2026, phát hành qua đúng danh tính xác thực của dự án (S20 A, S21 A); chuyện provenance "cryptographically valid" chỉ có nguồn B (S22). |

Không có khẳng định nào bị **unsupported**. Có một cách diễn đạt trong *Ý chính* ("biết **ngay**") bị nguồn làm yếu đi → phải sửa (§5).

## 3. Ánh xạ làng → kỹ thuật (đối chiếu outline hàng 49 và bảng ẩn dụ season-2 §5)

| Trong làng | Kỹ thuật | Khớp? | Nguồn |
|---|---|---|---|
| Phường rèn mua sắt qua nhiều tay trung gian | dependency qua registry / mirror / proxy | khớp | S4 (Distribution, Dependency); S10 ("untrusted proxies") |
| Một lô bị trộn sắt kém | thành phần bị tráo/sửa trên đường | khớp, **nếu** truyện cho thấy lô bị tráo **sau khi** rời nơi làm (đúng tên tập "bị đánh tráo") | S3; S13 (Codecov, mirrors) |
| Dao gãy hàng loạt, không ai biết dao nào làm từ lô nào | không có SBOM, không tra được sản phẩm bị ảnh hưởng | khớp | S15 ("scrambled to discover where they used Log4j") |
| Nơi làm đóng **dấu** lên bản kê lô hàng | ký lên bản kê mã tóm tắt / ký artifact / provenance có ký | khớp | S1 PS.2.1, PS.3.1 Ex.2; S7; S12 |
| Phường rèn đối chiếu dấu với **mẫu dấu** | kiểm chữ ký bằng khoá công khai đáng tin | khớp. Nên hiện **mẫu dấu treo ở đình** (hình ds28), không dùng mẫu do người trung gian mang tới | S7 §3; S11 |
| Đối chiếu lô với bản kê | so mã tóm tắt của file với mã trong bản kê | khớp | S8; S1 PS.2.1 Ex.1; E1-C |
| Bản kê đi cùng tay trung gian mà không có dấu thì không chứng minh gì | mã tóm tắt đi cùng kênh với file | khớp, đúng nguyên văn S9 | S9; E1-B |
| Sổ "mẻ dao nào dùng lô nào" | SBOM (sản phẩm → thành phần + phiên bản) | khớp. Lưu ý: SBOM phải gồm cả "lô của lô" (thành phần bắc cầu) | S5 (Dependency Relationship, Depth) |
| Lô hỏng thì biết thu hồi dao nào | tra ngược lỗ hổng → sản phẩm bị ảnh hưởng | khớp, nhưng "tra nhanh hơn", không phải "biết ngay" | S5; S15 |
| Cái giá: tốn công ghi chép | SBOM phải cập nhật mỗi lần đổi, đủ sâu, ghi cả chỗ chưa biết | khớp | S1 PS.3.2 Ex.4; S5 |
| ⚠ dấu chứng minh nguồn gốc, không chứng minh hàng tốt | signature ≠ an toàn | khớp | S12; S3; S17 |

Lưu ý quy ước (season-2 §5): "dấu" **chỉ** là chữ ký số; "mã tóm tắt" là hash. Không gọi hash là "dấu". Bản kê có thể ghi "mã tóm tắt" của từng lô. Ở thế giới làng, nên hình dung đó là một dấu hiệu riêng của từng lô mà nơi làm ghi lại, để không đẻ ra một nghĩa mới cho "dấu".

## 4. Nhịp "Khác với làng ở chỗ…": các phương án có nguồn

- **K1 (khuyến nghị): "lô của lô".** "Khác với làng ở chỗ: một thành phần phần mềm thường lại dùng thành phần của bên khác, nhiều tầng. Sổ phải ghi được cả lô của lô, và chỗ nào chưa biết thì ghi là chưa biết." Nguồn: S5 Depth ("all primary (top level) components, with all their transitive dependencies listed"), S5 Known Unknowns, S4 Terminology ("One artifact's supply chain is a combination of its dependencies' supply chains…"), S15 ("or even a list of where it is integrated as a sub-system"). Lợi ích: nói đúng cái khó nhất của SBOM thật và không lặp lại ý ⚠.
- **K2: "phải bật kiểm, máy mới kiểm".** "Khác với làng ở chỗ: phường rèn tự nhìn từng lô, còn nhiều công cụ cài phần mềm mặc định không đối chiếu gì, phải tự bật." Nguồn: S9 ("By default, pip does not perform any checks to protect against remote tampering"), S10 (tắt checksum database → "accepts the hash … without verifying it"). Sắc thái: không phải công cụ nào cũng vậy. Go mặc định **có** kiểm (S10). Phải nói "nhiều công cụ" hoặc "có công cụ", không được nói "mọi công cụ".
- **K3: "dấu thật vẫn có thể đóng lên hàng xấu, kể cả khi nơi làm không biết".** "Khác với làng ở chỗ: con dấu phần mềm có thể bị dùng từ xa. Kẻ gian lọt vào chỗ build thì hàng xấu vẫn mang dấu thật." Nguồn: S12 (Threats: "successful intrusion into software/firmware development or code signing systems"), S13 (SolarWinds: "compromised the build platform"), S19 (B), S20/S21. Nhược điểm: gần trùng ý ⚠ của giải pháp. Chỉ dùng nếu script không nói ⚠ ở chỗ khác.

Chọn **một** (bible: một câu, 3–5 giây). K1 có lợi nhất về độ chính xác và ít trùng.

## 5. Đề xuất sửa brief / outline

1. **[major] Brief *Ý chính*: "…để khi một thành phần có lỗi biết ngay sản phẩm nào bị ảnh hưởng".** Bỏ chữ "**ngay**". NTIA chỉ nói "more quickly and accurately assess" (S5). CSRB ghi trong sự kiện Log4j "none reported having leveraged them [SBOMs]" (S15). Đề xuất: "…để khi một thành phần có lỗi thì tra được nhanh sản phẩm nào có nó, miễn là danh mục đủ và được cập nhật." Câu VO trong làng ("có lô hỏng thì biết thu hồi dao nào") vẫn được, vì làng ghi sổ đầy đủ. Phần Engineering không được nói SBOM "cho biết ngay" hay "tự động tìm ra".
2. **[minor] Brief khẳng định 2: "chữ ký số chứng minh nguồn gốc".** Nói chính xác: chữ ký chứng minh **người giữ khoá** đã ký và nội dung chưa bị sửa sau khi ký. Điều này chỉ có nghĩa khi khoá công khai đúng của bên làm (S7 §3, S11). Trong truyện: đối chiếu với **mẫu dấu ở đình** (ds28), không phải mẫu do người trung gian đưa.
3. **[minor] Brief khẳng định 1 / outline cột nguồn: "NIST SP 800-218 (SSDF)".** Ghi rõ **v1.1 (02/2022)**. v1.2 (SP 800-218r1) mới là dự thảo (S2). SSDF không định nghĩa "software supply chain". Câu định nghĩa nên lấy từ SLSA v1.2 (S3, S4), còn SSDF dùng cho các thực hành (PW.4, PS.2, PS.3).
4. **[minor] Outline cột nguồn: "SLSA spec".** Ghi rõ **SLSA v1.2** (Approved, 24/11/2025; S3).
5. **[minor] Outline cột nguồn: NTIA 2021.** Vẫn là bản chính thức. Không được gọi CISA 2025 là chuẩn "mới" đã thay thế: đó là dự thảo (S6). Không nói "SBOM bắt buộc có mã tóm tắt" (NTIA 2021 xếp hash vào trường *khuyến nghị*, S5).
6. **[minor] Outline phần chuyện: "một lô bị trộn".** Để khớp tên tập và để dấu có tác dụng trong truyện, nên cho thấy lô bị tráo/trộn **trên đường qua tay trung gian**. Nếu để mơ hồ, người xem dễ hiểu là dấu chặn được cả sắt kém do chính nơi làm làm ra, mà điều đó sai (⚠). Gợi ý: một câu ngắn ở nhịp "Làng xoay xở" như "Dấu chỉ cho biết lô ấy đúng của lò ấy, chưa bị đổi giữa đường. Sắt tốt hay không, vẫn phải thử."
7. **[minor] Câu kết nháp "Mình làm cẩn thận chưa đủ. Phải biết cái mình nhận vào từ đâu."** Câu đúng nhưng chỉ nói về nguồn gốc. Không cần sửa. Nếu muốn khớp ⚠ hơn thì có thể chỉnh nhẹ, vd. "…Phải biết cái mình nhận vào từ đâu, và đã dùng nó ở chỗ nào." (gộp cả SBOM). Để scriptwriter quyết.

## 6. Kiểm các ⚠ của tập 49 (outline-s2, "Ghi chú cho người viết")

- **⚠ "chữ ký ≠ hàng an toàn"** → **đúng**, nhiều nguồn A: S12 ("malicious or unauthorized code to be inadvertently signed… insider attack or a successful intrusion"), S3 ("Code quality…", "Producer trust…"), S7 (chữ ký chỉ cho biết có bị sửa không và ai ký). Ví dụ A: S17 (xz: bản phát hành có backdoor "created and signed by" chính người tạo). Demo E1-E.
- **⚠ "checksum ≠ chữ ký"** → **đúng**. Mã tóm tắt chỉ cho biết có giống giá trị tham chiếu hay không (S8). Bản thân nó không nói gì về ai làm ra file. Nó chỉ có ý nghĩa khi giá trị tham chiếu đến từ kênh tin cậy (S9, S1 PS.2.1, S11). Chữ ký thì gắn với khoá của người ký (S7). Sắc thái để không nói sai theo chiều ngược lại: chữ ký **cũng** phát hiện sửa đổi và thường được tính trên mã tóm tắt (S7). Vì vậy không được nói "hash kiểm toàn vẹn, còn chữ ký thì không".
- Thêm (không có trong ⚠ nhưng dễ sai): **khoá công khai phải đúng người** (S7 §3, S11). Đây là bài học ds28, nên nhắc bằng hình mẫu dấu ở đình.

## 7. Ví dụ thực tế (cho mở đầu hoặc câu đối chiếu sau phần chuyện)

Brief giữ mở đầu bằng chuyện làng. Nếu muốn một câu "chuyện thật" sau phần chuyện, có các lựa chọn sau (chọn tối đa **một**, không mô tả cách tấn công):

- **X1 (khuyến nghị cho ⚠ "dấu ≠ hàng tốt"): XZ Utils, 03/2024, CVE-2024-3094.** Những gì nói được: "Năm 2024, hai bản phát hành của xz, một bộ công cụ và thư viện nén dùng trên Linux, (5.6.0 và 5.6.1) bị phát hiện có cửa hậu. Chúng được ký bởi chính người đã tạo ra chúng, một người đồng bảo trì dự án." Nguồn: S17 (A, trang của người bảo trì), S16 (A, NVD), S18 (B). Thêm nếu cần: phần kích hoạt chỉ nằm trong gói tải về, **không** có trong kho Git (S17: "trigger code that was never included in the Git repository"; S18), nên đây cũng là ví dụ cho provenance: thứ được build có khớp với mã nguồn không. **Không được nói:** tên người, "hàng triệu máy bị nhiễm", "RHEL bị ảnh hưởng" (S18: không). Bản bị ảnh hưởng chủ yếu nằm ở các bản phân phối đang phát triển/thử nghiệm như Fedora Rawhide, Fedora 40 beta, Debian unstable (S18). Nếu cần nói thì nói "phát hiện khi mới vào các bản thử nghiệm", không nói "kịp thời trước khi ai bị ảnh hưởng".
- **X2 (cho SBOM): Log4j, 12/2021.** Những gì nói được: "Khi lỗ hổng Log4j lộ ra cuối năm 2021, nhiều nơi phải chạy đi tìm xem mình dùng Log4j ở đâu, vì không có danh sách nào ghi nó nằm trong những phần mềm nào." Nguồn: S15 (A), S23 (A). **Cẩn thận:** cùng báo cáo này nói SBOM khi đó chưa giúp được (S15). Vì vậy câu phải là "đó là lý do người ta cần SBOM", **không** được là "SBOM đã giải quyết Log4j". Không mô tả cơ chế khai thác JNDI.
- **X3 (mới, cho ⚠): TanStack trên npm, 11/05/2026, CVE-2026-45321.** Những gì nói được: "Tháng 5/2026, 84 phiên bản độc hại của 42 gói @tanstack được phát hành lên npm, qua đúng danh tính phát hành đã xác thực của dự án." Nguồn: S20 (A), S21 (A). Muốn nói "kèm chứng nhận nguồn gốc (provenance) hợp lệ" thì chỉ có nguồn B (S22), nên ghi rõ mức nguồn khi fact-check. **Không** kể chuỗi kỹ thuật tấn công (workflow, cache, token). Không nêu tên tài khoản kẻ tấn công. Hai điểm phòng thủ có nguồn A: ghim về phiên bản tốt đã biết (S20 Workarounds), và "floating refs… create standing supply-chain risk" (S21).
- **X4 (dự phòng): SolarWinds, 2020.** Các bản cập nhật bị cài mã độc "were digitally signed" (S19, **B**), do hệ thống build bị xâm nhập (S13). Chỉ có nguồn B cho chi tiết "được ký", nên xếp sau X1.

Theo mình, X1 hợp nhất với một tập beginner: một câu, có nguồn A, chứng minh đúng ⚠ (đây là `[OPINION]` của researcher).

## 8. Hiểu lầm phổ biến & sắc thái

- **"Có checksum là an toàn."** Sai nếu checksum đi cùng đường với file (S9; E1-B). MD5/SHA-1 đã bị loại hoặc không còn khuyến nghị (S9; S11: "MD5 and SHA-1… are deprecated").
- **"Có chữ ký là an toàn."** Sai: chữ ký không nói gì về chất lượng hay ý đồ (S12, S3, S17). Ngoài ra khoá có thể bị trộm, hệ thống ký hoặc build có thể bị xâm nhập (S12, S13).
- **"Chữ ký thì khỏi cần hash."** Hiểu lẫn: chữ ký thường được tính trên mã tóm tắt (S7). Hai thứ đi cùng nhau; khác nhau ở chỗ chữ ký gắn với **người giữ khoá**.
- **"Kiểm chữ ký bằng khoá đi kèm gói là được."** Sai: ai cũng tạo được khoá (S7 §3, S11; E1-D).
- **"Ghim phiên bản là chặn được tấn công chuỗi cung ứng."** Không. Ghim (kèm mã tóm tắt) chống việc bị lặng lẽ đổi sang bản khác hoặc bị tráo nội dung sau khi đã ghi (S9, S10). Nhưng nếu bản đã ghim vốn xấu ngay từ đầu, như xz 5.6.1, thì ghim chỉ giữ chặt bản xấu. Đây là *suy luận* từ định nghĩa, không phải câu trích. Lần tải **đầu tiên** cũng cần một nguồn đối chiếu (Go dùng checksum database, S10). Ghim còn có cái giá là phải chủ động cập nhật bản vá (S1 PW.4.1 Ex.7, PW.4.4 Ex.1).
- **Ghim theo số phiên bản ≠ ghim theo mã tóm tắt.** Ở một số hệ, tên/tag có thể bị trỏ sang nội dung khác (S10: "even if the module's author subsequently alters the tags"; S21 "floating refs"; S22 "pin … by digest"). Không cần lên video, chỉ để không nói "ghi số phiên bản là đủ".
- **"SBOM là danh sách lỗ hổng."** Không. SBOM là danh mục thành phần, khá tĩnh. Dữ liệu lỗ hổng thay đổi liên tục và nên để riêng (S5). Có trong SBOM cũng chưa chắc là bị ảnh hưởng thật: "Not all vulnerabilities in components create risks in the software that depends on them" (S5; VEX ngoài phạm vi).
- **"SBOM = provenance."** Khác nhau: SBOM nói có gì bên trong, provenance nói build thế nào (S14).
- **"Provenance có rồi là tin được."** L1 có thể không ký và dễ giả (S4). Provenance hợp lệ cũng chỉ ghi lại những gì nền tảng build thấy (S22, B).
- **"Chuỗi cung ứng chỉ là thư viện mã nguồn mở."** Không. SSDF nói cả thành phần thương mại (S1 PW.4.1, PW.4.4), SLSA nói cả công cụ build và kênh phân phối (S3, S13). Không gán tội cho mã nguồn mở. Không có số liệu tỷ lệ.
- **Phạm vi:** không nói Sigstore, in-toto, VEX, SLSA level chi tiết, định dạng SPDX/CycloneDX (giữ ≤ 2 thuật ngữ mới: đề xuất **software supply chain** và **SBOM**; "chữ ký số"/"mã tóm tắt" đã quen từ ds28 và bảng ẩn dụ). Provenance/SLSA nên để ở dòng chữ nhỏ trên màn hình, hoặc bỏ nếu thiếu thời lượng.

## 9. Code

Không có code trên màn hình theo brief. Demo kiểm chứng đặt ở `research/code/`: `supply_chain_demo.py`, `output.txt`, `README.md` (Python 3.9.6, cryptography 50.0.1, macOS 15.5; chạy 2026-10-31T22:00Z, chạy lại cho output giống hệt). Demo chỉ dùng dữ liệu giả lập, không tải gì từ mạng, không có mã khai thác. Nếu storyboard cần hình "đổi một ký tự → mã tóm tắt khác hẳn", lấy hai dòng SHA-256 ở phần A của `output.txt`.

## Không tìm được nguồn (phải bỏ khỏi script)

- "SBOM cho biết **ngay** sản phẩm nào bị ảnh hưởng": không có nguồn, và S15 làm yếu đi → sửa theo §5.1.
- Số liệu tổng quát về tỷ lệ mã nguồn mở hay thành phần bên thứ ba, số thư viện trung bình, mức "tăng X%" của tấn công chuỗi cung ứng: không dùng.
- "Hash là trường bắt buộc của SBOM": sai với NTIA 2021 (S5); chỉ là đề xuất trong dự thảo CISA 2025 (S6).
- "SolarWinds bị trộm khoá ký": không có nguồn → không nói.
- Số nạn nhân hoặc số máy bị ảnh hưởng của SolarWinds, xz, TanStack (ngoài "84 phiên bản / 42 gói", S20/S21): không dùng.
- "Ghim phiên bản chặn được tấn công chuỗi cung ứng" như khẳng định chung: không có nguồn → không nói (xem §8).
