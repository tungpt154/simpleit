# Notes — 2026-057-ds57-loi-hua-voi-lang-ben

> Researcher, 2026-11-01. Nguồn: `sources.md` (S1–S10). Mọi nguồn đã tải và đọc nguyên văn trong phiên này. Không viết script ở đây.
> **Tình trạng hạng nguồn (theo yêu cầu "Hạng B là nguồn gốc khái niệm"):** SRE Book/Workbook (S6–S9) là hạng B. Đã tìm nguồn A **độc lập**: NIST SP 500-307 (S1), NIST glossary SLA (S2), hợp đồng SLA thật của nhà cung cấp (S3), tài liệu chính thức Microsoft (S4) và Google Cloud (S5). **Chưa tìm được** nguồn A của tổ chức tiêu chuẩn (ISO/ITIL) — xem cuối file. **Chỉ riêng chính sách "hết ngân sách thì dừng phát hành" chỉ có hạng B** (S7–S9; S5 chỉ nói "tránh việc rủi ro"): xem §7 #1, để fact-checker quyết.

## 1. Tóm tắt dễ hiểu

- **SLI (service level indicator) — số đo.** Một con số định lượng mô tả một khía cạnh chất lượng dịch vụ [S4, S6]; trong ví dụ của S5, SLI là cái "measures the performance of the service". Ví dụ có nguồn: tỉ lệ yêu cầu thành công, thời gian phản hồi [S6, S5]. Metric ở NIST gồm định nghĩa (biểu thức, đơn vị, luật đo) và giá trị đo được [S1].
- **SLO (service level objective) — mục tiêu cho số đo, trong một kỳ.** Theo S5, SLO gồm: SLI + mục tiêu hiệu năng + khoảng thời gian tính ("compliance period", ví dụ theo tuần lịch hoặc cuốn chiếu 30 ngày) [S5]. Ví dụ: "The system must have 99% availability measured over a calendar week." [S5]. SLO phải đo được, trong một cửa sổ quan sát [S4].
- **SLA (service level agreement) — lời hứa/cam kết với khách, có hậu quả.** Glossary NIST: cam kết giữa nhà cung cấp và khách về các mặt dịch vụ, gồm mức hiệu năng mong đợi và yêu cầu báo cáo, xử lý [S2]. Microsoft: "formal contract … direct financial and legal implications if the organization fails to deliver" [S4]. SRE Book: hợp đồng "that includes consequences of meeting (or missing) the SLOs they contain"; mẹo phân biệt: "what happens if the SLOs aren't met? if there is no explicit consequence, then you are almost certainly looking at an SLO." [S6]. Hợp đồng SLA thật: nhà cung cấp "will use commercially reasonable efforts", nếu không đạt thì khách "eligible to receive a Service Credit" qua yêu cầu có thủ tục, và đó là "sole and exclusive remedy" [S3].
- **SLA ≠ SLO.** "Although SLAs and SLOs might use or even present similar data, their intent is different." [S4]. SLO dùng để đánh giá xem mức trễ/ngừng có nằm trong giới hạn chấp nhận được; SLA là hợp đồng [S4]. Từ "SLA" hay bị dùng lẫn cho "SLO" [S6 chú thích 16].
- **SLO thường chặt hơn cam kết.** "SLOs are typically more stringent than public or contractual commitments … so … you are aware of and fixing the problem before it causes a violation of a commitment or contract. … An SLO is part of an early-warning system" [S5]. Cùng ý: [S6] (tighter internal SLO), [S10] (ví dụ 99,9% trong SLA, 99,95% nội bộ). **Sắc thái:** "thường", không phải luật — S4 nói SLA có thể bị đặt cao vì mục đích kinh doanh.
- **Error budget (ngân sách lỗi) — phần được phép không đạt.** "What's left over in the compliance period becomes the error budget … the degree to which a service can fail to perform during the compliance period and still meet the SLO." Công thức: (1 − SLO) × số sự kiện hợp lệ trong kỳ; SLO 85%/7 ngày → được phép 15% yêu cầu xấu [S5]. Cũng: "the error budget is 100% minus the SLO" (99,9% → 0,1%) [S8].
- **Hết ngân sách thì làm gì.** Chính sách ngân sách lỗi là văn bản thoả thuận từ trước; "Common policies include stopping feature launches until the service is once again within SLO or devoting some or all engineering time to working on reliability-related bugs" [S8]; ví dụ chính sách: "halt all changes and releases other than P0 issues or security fixes until the service is back within its SLO", **không phải để phạt** [S9]; có cách mềm hơn (chậm bớt phát hành, rollback) [S7]. S5 (A) chỉ nói khi ngân sách sắp cạn thì làm việc rủi ro như đẩy bản cập nhật có thể làm vi phạm SLO [S5].
- **100% gần như luôn là mục tiêu sai.** "A service required to meet a 100% SLO goal has no error budget. Setting such an SLO is bad practice."; mục tiêu cao hơn thì đắt hơn mà người dùng có thể không phân biệt được 99% với 99,9% [S5]. SRE Book: "100% is probably never the right reliability target: not only is it impossible to achieve, it's typically more reliability than a service's users want or notice" [S7]; đòi 100% "can reduce the rate of innovation and deployment, require expensive, overly conservative solutions, or both" [S6].
- **Phải đo đều đặn.** SLO đo được trong một cửa sổ quan sát [S4]; tuân thủ SLO được giám sát và cảnh báo [S5]; SLA cần cách đo khách quan "or disagreements will arise" [S6]. Hợp đồng thật tính theo từng khoảng 5 phút trong tháng [S3].

## 2. Khẳng định dự kiến trong brief — kết quả

| # | Khẳng định (brief) | Kết quả | Nguồn | Ghi chú |
|---|---|---|---|---|
| 1 | SLI = số đo định lượng một khía cạnh chất lượng | **verified** | S4 (A), S6 (B), S5 | |
| 2 | SLO = mục tiêu cho số đo, trong một kỳ | **verified** | S5 (A: SLI + goal + compliance period), S4, S6 | Trong S1 (NIST), SLO là mục tiêu *nằm trong* thoả thuận — cách dùng khác (xem §6). |
| 3 | SLA = cam kết với khách có hậu quả; không hậu quả → SLO | **verified** (A cho "cam kết có hậu quả"; B cho "mẹo hỏi hậu quả") | S2, S3, S4 (A); S6 (B) | Hậu quả không nhất thiết là tiền: S6 "can take other forms"; hợp đồng thật (S3) dùng tín dụng dịch vụ cho kỳ sau, không hoàn tiền. |
| 4 | SLO thường chặt hơn cam kết | **verified** ("thường") | S5 (A), S4 (A: "SLOs can be higher"), S6, S10 (B) | S4: SLA có thể cố ý đặt cao vì kinh doanh → không viết "luôn". |
| 5 | Error budget = phần được phép không đạt SLO; cần theo dõi | **verified** (khái niệm gốc của Google, S5 là tài liệu của chính Google) | S5 (A\*), S6, S7, S8 (B) | \*Chưa có nguồn A của tổ chức khác định nghĩa "error budget". |
| 6 | Hết ngân sách → ngừng thay đổi/phát hành mới, lo sửa | **partially** | S7, S8, S9 (B); S5 (A, chỉ "avoid risky actions") | Là *chính sách thoả thuận từ trước*, có ngoại lệ, có cách mềm. Chỉ B → fact-checker quyết (§7 #1). |
| 7 | ⚠ 100% gần như luôn là mục tiêu sai | **verified** | S5 (A: "bad practice"), S7 ("probably never"), S6 | Giữ "gần như luôn". Lý do đúng: không đạt nổi, đắt, người dùng ít nhận ra — *không phải* "100% là không bao giờ cần" (SLO ≠ SLA ≠ độ bền dữ liệu). |
| 8 | ⚠ SLA ≠ SLO | **verified** | S4 (A), S6 (B, chú thích 16) | |
| 9 | "Khác với làng": trễ phải được định nghĩa bằng cách đo cụ thể; SLA ghi cả trường hợp không tính | **verified** | S1, S3, S5 (A); S6, S10 (B) | Xem §4 K1. |

Không khẳng định nào **unsupported**; khẳng định 6 chỉ **partially** vì nguồn A chỉ nói sắc nhẹ hơn.

## 3. Đối chiếu với truyện (giải pháp của làng → kỹ thuật thật)

| Hình / việc trong truyện (ASSUMPTION) | Kỹ thuật | Nguồn A | Ghi chú |
|---|---|---|---|
| Đếm mỗi ngày bao nhiêu đơn giao kịp | SLI (tỉ lệ sự kiện tốt) | S4, S5 (B: S6, S8) | Tỉ lệ "tốt/tổng" là dạng SLI thông dụng: S8 ("SLI ranges from 0% to 100%"). |
| "99 trên 100 đơn giao trong ngày, tính theo tháng" | SLO = SLI + mục tiêu + kỳ tính | S5 | Con số và "theo tháng" là minh hoạ. Kỳ tính theo tháng là lựa chọn hợp lệ [S5]. |
| Lời hứa với làng bên, nhẹ hơn mục tiêu, trễ quá thì đền | SLA có hậu quả; SLO chặt hơn SLA | S2, S3, S4, S5 | "Đền" ở S3 là tín dụng cho kỳ sau, phải yêu cầu. Trên video chỉ nói "đền", không nói tiền hay tỉ lệ. |
| Phần 1 trên 100 được phép trễ; mỗi đơn trễ xoá một vạch | error budget | S5 (B: S6, S7, S8) | Dùng "thanh gỗ khắc vạch" làm hình — **không** dùng hạt gạo (đã là retry budget, bible §4) và **không** dùng "thẻ tre" (rate limit). |
| Hết vạch → ngừng đổi luật mới (quả cân, công tắc) lo sửa | chính sách error budget: tạm dừng phát hành | **chỉ B** (S7, S8, S9); S5 một phần | Xem §7 #1. Nhắc ds53 (quả cân) / ds56 (công tắc) bằng hình theo outline. |
| Không hứa "trọn một trăm" | 100% là mục tiêu sai | S5 (B: S6, S7) | |
| Đếm đều đặn, mỗi ngày | giám sát tuân thủ SLO | S4, S5 | Hình bắt mạch/đếm của ds29 (anh Tuần, thầy Phúc). |

## 4. Nhịp "Khác với làng ở chỗ…" — phương án có nguồn

- **K1 (khuyến nghị): "trễ" phải được định nghĩa bằng cách đo cụ thể.** Gợi ý: "Khác với làng ở chỗ: trong hệ thống, 'trễ' phải định nghĩa rõ bằng cách đo — đếm yêu cầu nào, đo ở đâu, trong khoảng nào, cái gì không tính. Không thì không biết ai đúng." Nguồn A: S1 (metric = định nghĩa + đơn vị + luật đo, "reproducibility and verification of measurements"), S3 (hợp đồng thật định nghĩa Error Rate theo từng khoảng 5 phút, và liệt kê trường hợp loại trừ), S5 (SLO gồm SLI + mục tiêu + khoảng tính); B: S6 ("SLOs should specify how they're measured and the conditions under which they're valid"; "or disagreements will arise"), S10 (loại mã "out of quota" khỏi tính SLA). Lợi: chữa chỗ truyện làng dễ hiểu sai là "ai cũng biết thế nào là trễ".
- **K2: ở làng "đền" nghe như bồi thường hết; trong hệ thống, SLA thường chỉ là tín dụng/giảm phí, có điều kiện, phải yêu cầu.** Nguồn A: S3 (tín dụng cho kỳ sau, không hoàn tiền, "sole and exclusive remedy", phải gửi yêu cầu), S4 ("service credit … enforcement policy"). B: S10. Lưu ý: đây là *một* hợp đồng cụ thể (S3); S6 nói hậu quả "can take other forms" → chỉ được nói "thường", không "luôn".
- **K3 (dự phòng): SLO có thể được công bố cho người dùng; không phải lúc nào cũng "nội bộ".** Nguồn: S6 ("Choosing and publishing SLOs to users sets expectations") — B; S1 (A, SLO nằm trong thoả thuận). Dùng nếu muốn sửa cách nói rút gọn của outline.

Bible yêu cầu **một** câu (3–5 giây). K1 có nguồn A vững nhất.

## 5. Đề xuất sửa brief / outline (chỗ nguồn làm yếu cách viết)

1. **[major, ngoài phạm vi tập — không sửa] Outline hàng 57 gọi SLO là "mục tiêu tự đặt cho mình… nội bộ".** Chỉ "SLO thường chặt hơn cam kết" có nguồn A [S5]; NIST (S1) dùng SLO như mục tiêu *trong* thoả thuận, SRE Book (S6) nói SLO có thể công bố. Đề xuất: nói "mục tiêu của mình" / "chặt hơn lời hứa", **không** nói "nội bộ" như định nghĩa.
2. **[major] Cột "Nguồn hạng A dự kiến" của outline chỉ ghi SRE Book (B).** Đã bổ sung A: S1–S5 (xem `sources.md`). Riêng chính sách "dừng phát hành khi hết ngân sách" vẫn chỉ có B.
3. **[minor] Outline: "dùng hết phần ấy thì ngừng đổi luật mới, lo sửa".** Dạng đúng: *theo chính sách thoả thuận từ trước*, có ngoại lệ (P0, vá bảo mật [S9]) và có cách mềm hơn ([S7]: chậm bớt, rollback). Không nói "luôn dừng". Ngừng không phải để phạt [S9].
4. **[minor] "Phần được phép trễ" là phần của *mục tiêu* (SLO), không phải của lời hứa (SLA).** Ngân sách = 100% − SLO [S5, S8]; làm tròn đúng với truyện: SLO 99/100 → ngân sách 1/100. Đừng tính ngân sách từ SLA.
5. **[minor] Câu kết nháp "Hứa điều mình đo được. Và chừa chỗ cho những ngày không như ý."** Giữ nguyên: khớp S4 ("measurable"), S5/S7 (100% sai, ngân sách). "Những ngày không như ý" = phần được phép trễ, không nói "luôn có ngày xấu" tuyệt đối.
6. **[minor] Con số "99 trên 100", "98 trên 100" và "theo tháng" là ASSUMPTION.** Không viết như chuẩn; không đổi sang phút ngừng ("99,9% ≈ 43 phút") — ngoài phạm vi.
7. **[minor] TTS:** SLI/SLO/SLA không có trong `pronunciation.tsv` (kiểm 2026-11-01) → cần thêm cách đọc trước khi dựng tiếng (ngoài phạm vi tập; báo orchestrator).

## 6. Kiểm các ⚠ của tập 57 (outline-s2 hàng 57 + "Ghi chú cho người viết")

- ⚠ **"100% gần như luôn là mục tiêu sai"** → nguồn A **S5** ("A service required to meet a 100% SLO goal has no error budget. Setting such an SLO is bad practice."; "The higher value is more expensive to meet, and it won't make a difference to your users"); B: S6, S7 ("100% is probably never the right reliability target"). Dùng "gần như luôn".
- ⚠ **"SLA là cam kết có hậu quả, SLO là mục tiêu nội bộ, thường chặt hơn SLA"** → "SLA có hậu quả" S2, S3, S4 (A); "SLO thường chặt hơn" S5, S4 (A). **"SLO là mục tiêu nội bộ" chỉ đúng một phần** (S1 SLO nằm trong thoả thuận; S6 SLO có thể công bố) → bỏ chữ "nội bộ".
- **Hai cách dùng chữ "SLO" (⚠ nhạy cho fact-check):** (a) S5/S6/S10: SLO = mục tiêu của đội, thường chặt hơn SLA; (b) S1: SLO = các mục tiêu đo được *nằm trong* hợp đồng/thoả thuận (SLA gồm SLO, có SLO "contained in the CSLA"); S6 cũng nói SLA "includes consequences of meeting (or missing) the SLOs they contain". Hai cách này không mâu thuẫn nhưng khác nhau. Script nên nói rõ: "lời hứa" (SLA) có hậu quả; "mục tiêu của mình" (SLO) thường chặt hơn; không nói "SLA gồm SLO" hay "SLO nằm ngoài SLA".

## 7. Sắc thái / hiểu lầm / chỗ để fact-checker quyết

1. **[quyết hạng] Chính sách "hết ngân sách → dừng phát hành".** Chỉ nguồn B nói rõ (S7: "releases are temporarily halted …"; S8: "stopping feature launches…"; S9: ví dụ chính sách). S5 (A) chỉ nói "taking risky actions like pushing new updates might result in your violating an SLO" khi ngân sách sắp cạn. Không tìm được nguồn A (NIST/ISO/ITIL) về chính sách này. Script an toàn: "thường tạm ngừng cái mới, lo sửa — theo luật định từ trước", gắn nhãn [S7][S8][S9]. → fact-checker quyết chấp nhận B hay đổi câu theo S5.
2. **[quyết hạng] Khái niệm "error budget" tự nó:** S5 là tài liệu chính thức của Google Cloud (A) nhưng cùng tổ chức đặt ra khái niệm; chưa có nguồn A của bên thứ ba. Tương tự cho "SLI" (S4 Microsoft là A độc lập).
3. **Ngân sách không dùng để "xin phép trễ":** S7 mô tả ngân sách là công cụ cân bằng đổi mới và độ tin cậy, "the budget also helps to highlight some of the costs of overly high reliability targets"; S9 nói chính sách "not intended to serve as a punishment". Đừng diễn đạt như "được trễ thì cứ trễ" hay "hết thì phạt".
4. **Ngân sách tính theo kỳ:** S5 (tuần/tháng/cuốn chiếu); S7 nói quý; S8 nói bốn tuần. Chọn "theo tháng" là hợp lệ [S5, S10]. Trên video chỉ nói "tính theo tháng", không nói đó là chuẩn.
5. **"SLA không bảo đảm cả sản phẩm":** S4 "SLAs don't guarantee an offering as a whole … have a good understanding of the coverage" — SLA có phạm vi, trường hợp loại trừ [S3]. Hỗ trợ K1.
6. **SLA ≠ độ tin cậy thật:** SLA hay có "commercially reasonable efforts" [S3], không phải hứa tuyệt đối; tín dụng không phải bồi thường mọi thiệt hại ("sole and exclusive remedy") [S3]. Chỉ là *một* hợp đồng; không khái quát "mọi SLA".
7. **Dịch vụ phụ thuộc:** SLO của mình bị chặn bởi SLA/SLO của thứ mình dựa vào [S4: "consider the SLAs as part of the SLO calculation, but … without understanding the SLA's scope"]. Ngoài phạm vi tập này.
8. **Hiểu lầm "SLA violation":** thường là SLO bị trượt, không phải vi phạm hợp đồng [S6 chú thích 16]. Script không dùng cụm "vi phạm SLA" bừa bãi.
9. **Không nói "SLO chặt hơn thì tốt hơn":** quá chặt thì đắt, làm chậm đổi mới [S5, S6, S7]; chặt vừa đủ ("no higher than necessary or meaningful") [S5].
10. **Số chín:** SRE Book có nói "số chín" và ví dụ 99,95% [S6]; không dùng trong script (ngoài phạm vi).

## 8. Ví dụ thực tế (cho mở đầu / câu đối chiếu)

- Ví dụ mở đầu theo brief là chuyện làng (hứa "mọi đơn giao trong ngày") — `ASSUMPTION`, hư cấu.
- **Ví dụ thật có nguồn A cho "lời hứa có hậu quả":** hợp đồng SLA của một dịch vụ lưu trữ đám mây: cam kết theo tháng, nếu không đạt thì khách nhận tín dụng cho kỳ sau, phải gửi yêu cầu [S3]. **Không đưa tên hãng/số liệu lên video** (brief). Chỉ dùng được dạng khái quát: "Trong hệ thống, lời hứa kiểu này thường ghi rõ cách đo, và nếu trễ thì đền theo điều khoản" — nguồn S3, S4.
- Không dùng sự cố công khai cụ thể: không cần cho tập này và sẽ kéo theo tên công ty.

## 9. Code

Brief không có code trên màn hình. `research/code/README.md` ghi rõ điều này.

## Không tìm được nguồn (phải bỏ khỏi script)

- ISO/IEC 19086-1 và ITIL: không đọc được nội dung → không dùng (chi tiết ở `sources.md`).
- Nguồn A của bên thứ ba (không phải Google) định nghĩa "error budget" và "dừng phát hành khi hết ngân sách".
- Con số thật về mức hứa hẹn hay SLO "phổ biến"; "số chín ↔ phút ngừng"; burn rate — ngoài phạm vi.
- Tên/ số liệu cụ thể của hãng; vụ việc thật về lời hứa giao hàng trễ.
- "SLO là mục tiêu nội bộ" như định nghĩa; "SLA luôn kèm tiền đền"; "mọi dịch vụ phải có SLA" (S6: có dịch vụ không có SLA công khai).
