# Fact-check — 2026-052-ds52-bay-lop-rao-quanh-kho-luong

- **Script đã kiểm:** script.vi.md **v1.2** (concept xóm, 2026-11-03). Kiểm lại toàn bộ lần 2.
- **Người/agent kiểm:** fact-checker (độc lập)
- **Ngày:** 2026-11-10 (lần 1: v1, 2026-11-01, passed 0/0/6 minor)
- **Kết quả (v1.2):** **passed** (0 blocker · 0 major · 3 minor mới: G1–G3; F1–F6 của v1 đã được sửa ở v1.1, xác nhận lại bên dưới)

## Phạm vi kiểm lại v1.2 (2026-11-10)
**Kiểm lại:** (a) nhịp 2 (bỏ câu mốc dân số, cartouche mới); (b) nhịp 14 + on-screen (teaser) so outline-s2 hàng 52 cột "Mầm tập sau" và tên tập hàng 53; (c) nhất quán xóm/làng với ds45–ds51 (mở lại script hiện tại; ds51 là v2.3, vẫn `pending`); (d) grep "thị trấn", "nghìn", "dân số", "17.000", "mười bảy" trong script; (e) đo lại số âm tiết; (f) luật 9, luật 2, quy ước ẩn dụ; (g) xác nhận F1–F6 của v1 đã được xử lý trong v1.1.
**Giữ kết luận v1 (nội dung không đổi, đã tự mở nguồn S1–S11 ngày 2026-11-01):** mọi dòng FACT nhịp 7–12 (VO và on-screen không đổi ở v1.2); không mở lại nguồn lần này. Diff v1.1 → v1.2 theo "Lịch sử sửa" chỉ chạm nhịp 2, 14 và chữ trong visual; mình đối chiếu lại các nhịp FACT bằng mắt, không thấy đổi lời đọc hay chữ on-screen.

### Kết quả kiểm v1.2
- **Nhịp 2:** VO "Mỗi lần có chuyện, làng lại mong một lệ chặn hết." không còn mốc dân số; khớp brief ("Mỗi lần có chuyện, làng lại mong một cách duy nhất chặn hết") và season-2 §3 (không số dân). Cartouche "Làng Đình Sinh · mỗi chuyện một lệ" đúng quy ước (làng = Đình Sinh). Bảy hình nhắc lại vẫn khớp ds45–ds51; "xóm Lụa" khớp ds50 nhịp 6; "cả các xóm dựa vào đình" khớp concept xóm.
- **Nhịp 14:** VO "Nhưng rồi… cụ Bá ban cách cân mới cho chợ cả năm xóm cùng một sáng." khớp từng chữ cột "Mầm tập sau" hàng 52 (có thêm "Nhưng rồi…" theo bible §6). On-screen "Tập sau: Luật mới ban cùng một sáng" đúng tên tập hàng 53. Hình năm xóm Chợ, Gốm, Chè, Chài, Lụa đúng season-2 §3; không vẽ quả cân lệch (ds53 tự mở); khớp ds53 ("cụ Bá chốt… cả năm xóm cùng một sáng").
- **Xóm/làng:** grep không còn "thị trấn", mốc dân số hay "nghìn" (trừ dòng lịch sử sửa và ghi chú nói rõ đã bỏ). "Xóm Chợ", "cổng Đình Sinh", "xóm Lụa" khớp ds50/ds51. ds51 hiện tại (v2.3): nhịp 1 "người lạ vẫn đi khắp xóm Chợ", nhịp 2 luỹ tre bao xóm Chợ, trạm ở cổng xóm Chợ (cổng Đình Sinh), nhịp 13 teaser "Đêm, dãy cửa trong luỹ xóm Chợ… cửa nhỏ sau kho lương không có người, đèn lồng chao nhẹ (khớp hook ds52)". ds52 nhịp 1 và nhịp 3 khớp. "Làng bên" ở nhịp 5, 9 là nơi cất bản sao theo ds30/ds47/ds48 (canon mùa 1, không phải một xóm), không vi phạm season-2 §3.
- **Luật 9:** không đổi; không có cách vào, cách mở khoá, payload. **Luật 2:** không có số liệu mới; nhịp 14 là truyện. **Ẩn dụ:** "dấu" chỉ chữ ký (tờ có dấu, dấu đỏ trên bản kê); "luỹ tre" chỉ biên bao xóm Chợ đúng ds36/ds51; không có "thẻ tre", "mã tóm tắt" trong lời đọc; tiếng mõ chỉ ở nhịp 7.

### Phát hiện mới (v1.2), đều minor
| # | Mức độ | Vị trí | Vấn đề | Đề xuất |
|---|---|---|---|---|
| G1 | minor (tài liệu) | Header | Dòng số âm tiết ghi "chạy trong thư mục tập 2026-11-01" nhưng con số 311 là của v1.2 (sửa 2026-11-03). Số 311 đúng (mình đo 2026-11-10: 311, cả locale mặc định lẫn LC_ALL=C), chỉ sai ngày. | Đổi thành "chạy lại 2026-11-10: 311" hoặc bỏ ngày. |
| G2 | minor (thời lượng) | Cột "Thời điểm" | Cột thời điểm kết thúc ở 81s, còn header ước ~85s (311 âm tiết ở ~220/phút) + outro ~3s = ~88s. Trong 70–90s nhưng sát trần; nhịp 2 (3–9s) và 14 (77–81s) có thể căng khi thu giọng. | Không phải lỗi sự thật. Bấm giờ Thanh Bình ở QA; nếu quá 90s thì cắt vế phụ, không cắt ⚠. |
| G3 | minor (liên tục) | Nhịp 3, 5 | ds51 hiện v2.3 vẫn `pending`; ds52 phụ thuộc hình teaser/cổng của ds51. Hiện khớp, nhưng nếu ds51 đổi tiếp nhịp 13 hoặc cảnh trạm ở cổng thì phải đối chiếu lại. | Khi ds51 passed, soát lại nhịp 1, 3, 5 của ds52 với ds51 một lần. |

### Số âm tiết
Chạy đúng lệnh bible §6 trong thư mục tập: `awk -F'|' '/^\| [0-9]/{print $4}' script.vi.md | wc -w` → **311** (locale mặc định và LC_ALL=C đều 311). Khớp header, dưới trần ≤ 330 (còn dư 19). Chưa gồm outro.

---
# Phần dưới: kết quả kiểm v1 (2026-11-01), đã đối chiếu lại với v1.2 ở trên
- **Ghi chú 2026-11-03:** script đổi theo concept xóm; các dòng #2 và #15 bên dưới đã cập nhật; số âm tiết 323 là của v1.1, nay là 311.

Phương pháp: mình tự mở lại nguồn, không dựa vào phần tóm tắt của researcher.
- S1 (NIST CSRC glossary "defense in depth"): tải HTML bằng `curl` vào `/tmp/fc52dl/` (ngoài repo). Định nghĩa "integrates people, technology, and operations capabilities to establish variable barriers across multiple layers and missions of the organization" có ghi nguồn **NIST SP 800-53 Rev. 5**. Định nghĩa "layering heterogeneous security technologies … attacks missed by one technology are caught by another" có ghi nguồn **NISTIR 8183**. Cả hai đều nguyên văn.
- S2–S7 (SP 800-53 Rev. 5, PDF nvlpubs): chuyển bằng `pdftotext`, nối dòng rồi grep từng câu. Có nguyên văn: PL-8(1) "organization-defined locations and architectural layers", "operate in a coordinated and mutually reinforcing manner", "increases the likelihood of detection", "system lockout and cascading alarms" (câu bị ngắt bởi chân trang 199). SA-8(24) "the additional protection may be illusory", "significantly different", "increased resource usage and adverse effects", "detect and repair any security breaches", "Additional analyses are conducted as the complexity…". SC-29 "common mode failures", "complexity and management overhead that could ultimately lead to mistakes". SA-8(27) "users may disable them, avoid them". SA-8(8) "no guarantee that its emergent behavior". SA-8(9) "do not increase the trustworthiness of the whole". SA-8(25) "not costlier than the potential damage". SA-8(7) "less prone to error". IR-4 "containment, eradication, and recovery". CP-10 "recovery and reconstitution of the system to a known state".
- S9 (CSF 2.0, CSWP 29): có nguyên văn "prevent or lower the likelihood and impact", "are found and analyzed", "contain the effects of cybersecurity incidents", "are restored", "should be addressed concurrently", "does not imply the sequence or importance". Grep toàn văn **không thấy** "defense in depth" hay "defense-in-depth". Kết quả này khớp với ghi chú của researcher.
- S10 (Reason, BMJ 2000;320(7237):768–770, PMC1117770): tải HTML và đối chiếu. Có nguyên văn: "High technology systems have many defensive layers…", "there are always weaknesses", "these holes are continually opening, shutting, and shifting their location", "does not normally cause a bad outcome. Usually, this can happen only when the holes in many layers momentarily line up…", "latent conditions can be identified and remedied…". Chú thích hình là "The Swiss cheese model…". Bài nằm trong bối cảnh an toàn y khoa và tai nạn hệ thống.
- S11 (SP 800-63B-4): có nguyên văn "Length and complexity requirements beyond those recommended here significantly increase user frustration…" và "users often work around these restrictions counterproductively".
- **Độ dài:** chạy đúng lệnh bible §6 trong thư mục tập, locale mặc định: `awk -F'|' '/^\| [0-9]/{print $4}' script.vi.md | wc -w` → **323**, dưới trần ≤ 330. Số này khớp với số người giao việc đo được.
- **Liên tục:** đối chiếu bảng kịch bản của ds27, ds29, ds30, ds36 và ds45–ds51. Status của các tập ds45–51 đều là `fact_check: passed`.

## Khẳng định

| # | Khẳng định (nguyên văn) | Vị trí | Loại | Nguồn | Verdict | Mức độ | Đề xuất |
|---|---|---|---|---|---|---|---|
| 1 | "Cửa nào cũng soi tờ. Riêng cửa nhỏ sau kho thì không." | Hook (VO + on-screen) | ASSUMPTION | — | Nối đúng hình teaser ds51 nhịp 13 (dãy cửa trong làng có người soi tờ (bản fact-check 2026-11-01; ds51 nay có thể ghi "xóm Chợ"), cửa nhỏ cuối dãy không người, đèn lồng chao). Nhịp 4–5 chứng minh hook. ds51 không nói cửa nhỏ nằm "sau kho", ds52 thêm chi tiết này và không mâu thuẫn. | — | — |
| 2 | [đã bỏ 2026-11-03: câu mốc dân số "Thị trấn Đình Sinh năm ấy có mười bảy nghìn người" + cartouche "17.000 người"; concept xóm không dùng mốc dân số] | Nhịp 2 | ASSUMPTION | season-2 §3 | Khớp mốc chương III (ds47 trở đi ≈ 17.000) và khớp ds47, ds50, ds51. Lưu ý của scriptwriter về ds48 ("gần hai mươi nghìn") và ds49 ("hơn mười nghìn") là chuyện ngoài tập này. Bảng ds48/ds49 mình đọc lại hiện đều ghi "mười bảy nghìn", có thể đã được sửa. | — | — |
| 3 | Bảy hình nhắc lại, mỗi hình kèm lỗ của tập ấy: ds45 giấy rơi ngoài cửa kho · ds46 đình sáng như cái trục · ds47 hòm giữ chìa · ds48 ông Lành đọc được sổ · ds49 bác Thiết bẻ thử sắt · ds50 mảnh giấy mã gửi xóm Lụa · ds51 người cầm tờ thật qua đúng cửa | Nhịp 2 visual | ASSUMPTION | script ds45–51 | Khớp: ds45 nhịp 6, ds46 nhịp 7, ds47 nhịp 7/14, ds48 nhịp 11, ds49 nhịp 6/13, ds50 nhịp 6/11, ds51 nhịp 8. Mỗi lỗ đúng với ⚠ của tập ấy và không nói quá vai trò. Có hai chỗ nhỏ (F5). | minor (F5) | Xem F5 |
| 4 | "Quanh kho lương có bảy lớp: trạm ở cổng, tờ có dấu, sổ quyền, hòm giữ chìa, sổ mật mã, sổ ra vào, tuần đêm." | Nhịp 3 | ASSUMPTION | script ds27/29/36/45–51 | Từng lớp khớp với tập gốc: trạm, ông Cổng, ghế tre, luỹ tre (ds36 nhịp 6/12, ds51 nhịp 1–2) · tờ có dấu so với mẫu dấu treo sẵn (ds46 nhịp 5–6, ds51 nhịp 5) · sổ quyền (ds27 nhịp 6) và giấy uỷ quyền "lấy hàng" (ds45 nhịp 5) · hòm giữ chìa ở đình, dải vải màu từng phường (ds47 nhịp 7) · sổ là hàng ký hiệu đều (ds48 nhịp 5) · sổ ra vào ở điếm canh, anh Tuần ghi (ds50 nhịp 4) · anh Tuần với đèn lồng (ds29; bible §2 "Điếm canh = monitoring"). Hình không đánh số, không có nhãn "tầng", nên không gợi tới OSI. "Bảy" chỉ là chi tiết truyện. Lớp "tuần đêm" có một chỗ lệch nhẹ với ds29 (F4). | minor (F4) | Xem F4 |
| 5 | "Một đêm, người lạ lọt qua cửa nhỏ. Gian kho khoá, hắn không có chìa. Sổ hắn mang đi viết mật mã, không đọc được." · on-screen "**Lọt một lớp**" | Nhịp 4 | ASSUMPTION | (S3, S7 SC-28) | Đúng ⚠ 48: hắn không có quyền đọc, không có chìa giải, không chiếm chương trình nào. Hình không chỉ cách vào hay cách mở (luật 9). Riêng on-screen "Lọt một lớp" thì đếm thiếu (F2). | minor (F2) | Xem F2 |
| 6 | "Anh Tuần thấy bóng lạ, đánh trống. Làng đóng cửa nhỏ, chép lại sổ từ bản sao ở làng bên." | Nhịp 5 | ASSUMPTION | (S7 IR-4, CP-10; S9 RESPOND/RECOVER) | **Có lớp ứng phó và khôi phục.** Trống báo khớp ds29 nhịp 5 và ds30 nhịp 4. Hòm bản sao qua cầu sang làng bên và cảnh chép lại dưới mái đình khớp ds30 nhịp 6. Chìa giải để riêng khớp ds48 nhịp 5. Đóng cửa nhỏ là khoanh vùng (containment). | — | — |
| 7 | "Cụ Bá bảo: lớp nào cũng có lỗ, nhưng mỗi lớp một loại, lỗ ở chỗ khác nhau. Giá: tốn người, tốn công. Phiền quá, thợ chèn cửa để ngỏ cho khỏi trình tờ." | Nhịp 6 | ASSUMPTION | (S10, S3, S4, S5) | **Viết "lỗ ở chỗ khác nhau", không viết "không trùng".** Nhịp 10 cho thấy lỗ có lúc thẳng hàng, nên không tuyệt đối hoá. Có nói cái giá (bible §7.3). Người thợ chèn cửa là dân làng, không phải kẻ gian. | — | — |
| 8 | "Trong hệ thống, đây là defense in depth, phòng thủ nhiều lớp, gồm người, công nghệ và cách vận hành." | Nhịp 7 | FACT | S1 (SP 800-53r5), S2 PL-8(1) | **verified.** Diễn đạt lại sát với "integrates people, technology, and operations capabilities … across multiple layers". Cách ánh xạ bảy khối khớp research §3 (SC-7, IA-2, AC-3/6, IA-5(7)/SC-12, SC-28, AU-9, SI-4). | — | — |
| 9 | "Xếp các lớp khác loại, để lớp này sót thì lớp khác bắt." · on-screen `heterogeneous` · "lớp giống nhau: lớp thêm có thể chỉ là ảo" · "khác loại ≠ không liên quan: vẫn phải phối hợp" | Nhịp 8 | FACT | S1 (NISTIR 8183), S3, S4, S2 PL-8(1)(b) | **verified.** Chữ "để" chỉ mục đích, khớp "to ensure that attacks missed by one technology are caught by another". "May be illusory" và "common mode failures" có nguyên văn. Có ý **phối hợp** ("coordinated and mutually reinforcing"), nên không có câu nào nói các lớp "không liên quan". | — | — |
| 10 | "Có lớp để ngăn, lớp để phát hiện, cách để ứng phó, khôi phục. Chỉ ngăn thì chưa đủ." · on-screen `protect · detect · respond · recover` · "tên các loại việc theo NIST CSF 2.0 · làm song song, không theo thứ tự" | Nhịp 9 | FACT | S9, S3, S2 PL-8(1), S7 | **verified.** CSF chỉ được dùng cho nghĩa của từng chữ, không có câu nào nói CSF định nghĩa "lớp". Ghi "song song" là đúng với "addressed concurrently". Đặt ứng phó/khôi phục là "việc làm khi có chuyện" chứ không phải khối rào, đúng như notes §5 #1. Câu "chỉ ngăn thì chưa đủ" khớp S3 "detect and repair". Có một chỗ diễn đạt nhỏ (F3). | minor (F3) | Xem F3 |
| 11 | "James Reason, ngành an toàn, ví mỗi lớp như lát pho mát nhiều lỗ. Sự cố thường chỉ xảy ra khi lỗ nhiều lớp tạm thẳng hàng." · on-screen "James Reason (BMJ, 2000)" | Nhịp 10 | FACT | S10 | **verified.** "Thường chỉ" khớp "does not normally… Usually, this can happen only when…". "Tạm" khớp "momentarily". Có ghi rõ ngành an toàn. Không nêu năm ra đời mô hình, chỉ ghi năm bài báo (xem F6). | minor (F6) | Xem F6 |
| 12 | "Cái giá: tốn hơn, phức tạp hơn, có thể chậm hơn. Lớp quá phiền thì người dùng lách, như luật mật khẩu quá rắc rối." · dòng nhỏ "phối hợp kém → khoá cứng hệ thống, chuông báo dây chuyền" | Nhịp 11 | FACT | S3, S4, S6, S2 PL-8(1); S5 SA-8(27); S11 A.5 | **verified.** Mọi vế đều có nguyên văn. Ví dụ mật khẩu là ví dụ thật có nguồn A (S11). Không có con số, không có tên sản phẩm. Không có ý "nhiều lớp yếu = một lớp mạnh" (S6 SA-8(9) bác ý này, và script cũng không nói). | — | — |
| 13 | "Khác với làng ở chỗ: lỗ trong hệ thống không đứng yên. Mỗi lần thay đổi, lỗ có thể mở ra, dời chỗ, nên phải kiểm lại thường xuyên." | Nhịp 12 | FACT | S10, S6 SA-8(8), S3 | **verified** (K1 theo brief). S10 nói lỗ "continually opening, shutting, and shifting". S6 SA-8(8) đỡ vế "thay đổi thì không có gì bảo đảm". S3 và S10 ("latent conditions can be identified and remedied") đỡ vế "kiểm lại". Ghi chú: Reason so với miếng pho mát, không so với rào vật lý. Vế "làng thì lỗ đứng yên" chỉ đúng với cửa nhỏ trong truyện ("xưa nay vẫn trống", nhịp 1 và 12). Vì nhịp này nói chỗ ẩn dụ của tập không khớp nên chấp nhận được. | — | — |
| 14 | "Không có hàng rào nào kín. Nhiều hàng rào hở khác chỗ nhau thì kín hơn." | Câu kết | OPINION | (S10 "always weaknesses"; S6 SA-8(8)) | Đúng nguyên văn outline. Dùng dạng so sánh "**kín hơn**", không tuyệt đối. Đúng về kỹ thuật. | — | — |
| 15 | "Nhưng rồi… cụ Bá ban cách cân mới cho chợ cả năm xóm cùng một sáng." (đổi 2026-11-03 theo concept xóm; trước đó: "thị trấn ban … cả năm làng") · "Tập sau: Luật mới ban cùng một sáng" | Teaser | ASSUMPTION | outline-s2 hàng 52/53 | Khớp nguyên văn cột teaser hàng 52 và tên tập hàng 53. Hình không lộ quả cân lệch. ⚠ của ds53 để ds53 kiểm. | — | — |
| 16 | Outro "Follow kênh và ấn thích để không bỏ lỡ video mới!" | Đuôi tập | — | outro.vi.txt | Đúng nguyên văn, không tính vào số âm tiết, đúng bible §5. | — | — |

## Danh sách lỗi và đề xuất sửa

| # | Mức độ | Nhịp | Vấn đề | Đề xuất sửa (scriptwriter quyết câu chữ) |
|---|---|---|---|---|
| F1 | minor | Header | Header vẫn ghi "đếm tay 305; lệnh bible §6 chưa chạy". season-2 §2 #4 bắt ghi kết quả lệnh vào header. | Thay bằng: "Lệnh bible §6 (locale mặc định): **323** (fact-checker chạy 2026-11-01), ≤ 330". Bỏ phương án cắt dự phòng. |
| F2 | minor | 4 (on-screen) | "**Lọt một lớp**" đếm thiếu. Cửa nhỏ nằm trong thị trấn (nhịp 1, teaser ds51), nên người lạ đã ở trong luỹ, tức là đã qua lớp trạm/luỹ (truyện không nói cách nào, giống ds50/51). Cửa không có người thì cũng không có ai soi tờ và tra sổ quyền. Bài học không sai, vì các lớp sau vẫn đỡ, nhưng con số "một" không khớp với chính truyện. | Đổi thành "**Lọt qua cửa nhỏ**" hoặc "**Lọt vài lớp**". VO giữ nguyên. |
| F3 | minor | 9 (dòng nhỏ) | "tên các loại việc theo NIST CSF 2.0" mà chỉ liệt kê bốn chữ, người xem dễ hiểu là CSF có bốn nhóm. Thực ra CSF có sáu Function (thêm GOVERN, IDENTIFY) (S9). | Ví dụ: "nghĩa từng chữ theo NIST CSF 2.0 (4 trong 6 nhóm) · làm song song, không theo thứ tự". |
| F4 | minor (liên tục) | 3, 7 (visual) | Lớp "tuần đêm" và khối `monitoring` dùng hình "anh Tuần cầm đèn lồng đi một vòng (ds29)". Trong ds29, cảnh đi vòng này diễn ra **ban ngày** và chính là cách kiểm **nông** đã thất bại (ds29 nhịp 3, nhịp 11 "Anh Tuần với đèn lồng (kiểm tra nông) mờ đi"). Hình monitoring đúng của ds29 là bắt mạch, sổ trực và trống. Bible §2 vẫn ánh xạ đội tuần của anh Tuần = monitoring, và một lớp "có lỗ" cũng khớp với bài học, nên không sai. Chỉ là chú thích "(ds29)" dẫn về đúng cảnh phản ví dụ. | Visual nhịp 3: anh Tuần đi tuần **đêm** từ điếm canh (ds50) với đèn lồng, cạnh cái trống (ds29 nhịp 5, ds30 nhịp 4), và dẫn "ds29, ds30, ds50". Nhịp 7: thêm biểu tượng trống cạnh `monitoring` (alerting). |
| F5 | minor (visual) | 2 | (a) Lỗ ds47 được tả là "chỗ phải canh **kỹ nhất**", còn ds47 nhịp 14 viết "chỗ phải canh **rất kỹ**". Chi tiết này chỉ nằm trong visual, không lên chữ, nhưng nên giữ đúng ý gốc. (b) Bảy hình ở nhịp 2 (ds45–51, có ds49, không có tuần đêm) là bộ **khác** với bảy lớp ở nhịp 3. Hai bộ cùng con số bảy có thể khiến người xem tưởng chúng tương ứng một–một. | (a) Sửa thành "rất kỹ". (b) Ghi chú cho storyboard: nhịp 2 không hiện số đếm và không để hình nào biến thẳng thành một lớp ở nhịp 3. Hoặc bớt ds49 khỏi dãy nhịp 2. |
| F6 | minor | 10 (on-screen) + mô tả video | "James Reason (BMJ, 2000)" có thể bị đọc thành năm mô hình ra đời. Đây là năm của bài báo, nên chấp nhận được (research cho phép dạng này). season-2 §2.2 yêu cầu link S10 phải nằm trong mô tả video. | Tuỳ chọn: "James Reason · bài trên BMJ, 2000". Publisher-prep: đưa doi:10.1136/bmj.320.7237.768 và ít nhất một link A của NIST vào caption. |

## Kiểm từng ⚠ (season-2 §2.5)

| ⚠ / yêu cầu | Ở đâu trong script | Kết quả |
|---|---|---|
| 52: "lỗ không trùng nhau" sai nếu nói tuyệt đối; sự cố xảy ra khi lỗ tạm thẳng hàng | Nhịp 6 ("lỗ ở chỗ khác nhau"), nhịp 10 ("tạm thẳng hàng") | **Đạt.** Không có chữ "không trùng". Visual nhịp 10 vẽ cả lúc lỗ thẳng hàng. |
| 52: "bảy" chỉ là chi tiết truyện | Nhịp 3 visual, ghi chú | **Đạt.** Không đánh số, không gắn nhãn tầng, không nhắc OSI. Chỉ có F5(b) cho storyboard. |
| 52: nhiều lớp yếu không thành một lớp mạnh | Toàn tập | **Đạt.** Không có câu nào như vậy. Câu kết so sánh "kín hơn" nói về độ khó lọt, không nói về độ tin cậy của một thành phần. |
| 52: CSF 2.0 không định nghĩa "lớp" | Nhịp 9 | **Đạt.** CSF chỉ dùng cho nghĩa từng chữ, có ghi "song song". F3 là chuyện diễn đạt nhỏ. |
| 52: pho mát là mô hình của James Reason (an toàn), nêu tên phải ghi nguồn | Nhịp 10 | **Đạt.** Có ghi ngành an toàn và S10. Cần đưa link vào mô tả (F6). |
| Outline 52: có lớp ứng phó/khôi phục (trống báo, bản sao làng bên) | Nhịp 5, 9 | **Đạt.** |
| Outline 52: khác loại nhưng vẫn phối hợp | Nhịp 8 (dòng nhỏ), nhịp 11 | **Đạt.** |
| Brief: không con số tỉ lệ ngăn chặn | Toàn tập | **Đạt.** Chỉ có năm 2000 (năm bài báo). |
| ⚠ 45 bearer · 46 phụ thuộc IdP · 47 secret · 48 không che người có quyền đọc · 49 dấu ≠ hàng tốt · 50 phát hiện ≠ ngăn (sổ ra vào xếp vào nhóm phát hiện) · 51 không chặn hết | Nhịp 2, 3, 4, 9 | **Đạt.** Mỗi lỗ chỉ nói đúng ⚠ của tập ấy. Sổ ra vào nằm trong nhóm "phát hiện". |
| Quy ước ẩn dụ (dấu, thẻ bài/tờ, tiếng mõ) | Toàn tập | **Đạt.** "Dấu" chỉ dùng cho chữ ký. Ở cửa thì trình "tờ" (theo ds46/51), thẻ bài chỉ trình ở đình. Tiếng mõ chỉ có ở nhịp 7. |

## Tiêu chuẩn mùa 2 (season-2 §2)
- **§2.1 Nguồn A cho từng giải pháp:** nhiều lớp (S1, S2), khác loại (S1, S3, S4), phối hợp (S2), ngăn/phát hiện/ứng phó/khôi phục (S9, S7 IR-4/CP-10, S3), cái giá (S3, S4, S6, S2), quá phiền thì lách (S5, S11). Nhịp "Khác với làng" có S10, S6, S3. **Đạt.** Mình đã tự mở lại tất cả.
- **§2.4 Độ dài:** 323 ≤ 330. **Đạt.** Ước lượng ~81s, cộng outro ~3s. QA sẽ bấm giờ.
- **§2.5 ⚠:** đã kiểm từng mục ở bảng trên.

## Liên tục series
- ds51 → ds52: hook và nhịp 1 nối đúng teaser ds51 (dãy cửa có người soi tờ, cửa nhỏ cuối dãy không người, đèn lồng chao). Lệ của ds51 nhịp 5 (cửa nào cũng soi tờ có dấu và tra sổ quyền) được giữ.
- ds29/ds30: trống báo, bản sao ở làng bên, chép lại dưới mái đình đều khớp. Riêng hình đèn lồng đi vòng, xem F4.
- ds36: trạm ở cổng (bản 2026-11-01 ghi "cổng thị trấn"), ông Cổng, luỹ tre phải tự dựng đều khớp.
- ds45–ds50: mọi hình nhắc lại đều có trong script đã pass (xem #3, #4).
- ds52 → ds53: teaser khớp outline hàng 52/53.

## Code
- Không có code trên màn hình. `research/code/README.md` ghi rõ điều này. Không có gì để chạy lại. Các thuật ngữ trên màn hình là tên khái niệm chuẩn.

## Hook & tiêu đề
- Hook #1 được nhịp 4–5 chứng minh. Tiêu đề "Bảy lớp rào quanh kho lương" được nhịp 3 chứng minh. Không có chỗ nào hứa "chặn hết". Không clickbait.

## Bảo mật, PII, ẩn danh
- [x] Không có thông tin nhạy cảm hay PII. Không có tên sản phẩm, hãng hay vụ xâm nhập thật.
- [x] Checklist ẩn danh: không áp dụng (không có EXPERIENCE).
- [x] Checklist bảo mật: nội dung chỉ ở mức phòng thủ (ngăn, phát hiện, ứng phó, khôi phục). Không có exploit, payload hay CVE. Không vẽ cách vào, cách mở khoá hay cách lấy sổ. Mũi tên trên sơ đồ là đường đi trừu tượng. Người lạ mặt trống, không gắn với làng nào.

## Tổng kết
- Blocker: 0 · Major: 0 · Minor: 6 (F1–F6)
- **Verdict: passed.** Nên sửa các mục minor trước hoặc trong lúc làm storyboard: F1 (header) và F2, F3 (on-screen) chỉ vài chữ; F4, F5 là ghi chú visual; F6 dành cho publisher-prep.
