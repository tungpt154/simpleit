# Fact-check — 2026-057-ds57-loi-hua-voi-xom-ben

- **Script đã kiểm:** script.vi.md (v1)
- **Lưu ý 2026-11-03:** script đã đổi sang v1.2 (concept xóm: bỏ "thị trấn", số dân 19.000; đổi tên nhân vật/xóm; VO nhịp 2, 3, 5 đổi). Kết luận kỹ thuật bên dưới không đổi; các trích dẫn cũ giữ làm lịch sử. Cần fact-check lại bản v1.2.
- **Người/agent kiểm:** fact-checker (độc lập)
- **Ngày:** 2026-11-01
- **Kết quả:** vòng 3 (script v1.2, 2026-11-11) **passed** (0 blocker · 0 major · 2 minor, xem mục "Vòng 3" cuối file) · vòng 1 **passed** (0 blocker · 0 major · 8 minor) · vòng 2 (script v1.1) **passed** (0 blocker · 0 major · 1 minor mới N1 + 3 ghi chú) — xem mục "Vòng 2" cuối file

Phương pháp: mình tự mở lại cả 10 nguồn, không dựa vào phần tóm tắt của researcher. Bản tải nằm ngoài repo (thư mục tạm), không commit. HTML chuyển sang văn bản bằng Python. PDF chuyển bằng `pdftotext`. Sau đó đối chiếu từng trích dẫn bằng chuỗi nguyên văn (chuẩn hoá khoảng trắng và dấu nháy).
- **S1** (NIST SP 500-307, PDF, "April 2018", de Vaulx/Simmon/Bohn): có nguyên văn "binding agreement between the provider and customer", "Service Level Agreement (SLA) and Service Level Objectives (SLO), which are constituents of the SA" (§4.1.2), "pre-determined remedy", "A standard of measurement that describes the conditions and the rules for performing a measurement…" (§3.6), "reproducibility and verification", "through both its definition (e.g., expression, unit, rules)", "daily mean valid request response time" (Annex A.1). Mục §3.6, §4.1.2, §4.1.3 và A.1 có trong mục lục. **verified.**
- **S2** (NIST CSRC glossary SLA): ba định nghĩa, nguồn gắn đúng cho từng định nghĩa (CNSSI 4009-2022 → "Defines the specific responsibilities…"; SP 800-152 → "A service contract between an FCKMS…"; SP 800-47 Rev.1 → "Represents a commitment between a service provider and one or more customers… expected performance level…"). **verified.** Đúng như researcher ghi, glossary **không** nói đến hậu quả hay "đền". Script chỉ dùng S2 cho vế "cam kết", còn vế "hậu quả" dựa vào S3/S4/S6. Như vậy là đúng.
- **S3** (Amazon S3 SLA, "Last Updated: November 28, 2023"): có "commercially reasonable efforts", "Service Credit", "5-minute interval", "sole and exclusive remedy", "will not entitle you to any refund", "submit a claim", mục loại trừ "caused by factors outside of our reasonable control… actions or inactions of you… your equipment". **verified.** Chỉ dùng làm nguồn nghiên cứu, **không có tên hãng hay con số nào lên video**: mình soát toàn bộ cột VO, on-screen và visual của bảng thì không thấy.
- **S4** (Microsoft Learn RE:04, `ms.date` 2024-08-16): có định nghĩa SLI/SLO/SLA nguyên văn ("A contractual agreement… Failure to meet the agreement might have financial consequences"), "direct financial and legal implications", "their intent is different", "SLOs must be measurable and measured within an observability window", "Conversely, SLOs can be higher". **verified.** Đoạn "SLOs can be higher" của S4 hơi tối nghĩa (ví dụ trong bài là SLA đặt cao theo mục đích kinh doanh), nên script **không** dựa vào S4 cho ý "SLO chặt hơn SLA" mà dựa vào S5.
- **S5** (Google Cloud "Concepts in service monitoring", "Last updated 2026-10-26 UTC"): có nguyên văn "An SLI, which measures the performance of the service", "compliance period", "What's left over in the compliance period becomes the error budget", "(1 − SLO goal) × (eligible events in compliance period)", "If the error budget is close to depleted, then taking risky actions like pushing new updates might result in your violating an SLO", "A service required to meet a 100% SLO goal has no error budget. Setting such an SLO is bad practice.", "The higher value is more expensive to meet, and it won't make a difference to your users", "SLOs are typically more stringent than public or contractual commitments", "calendar periods like a week or a month". **verified.** Mình không thấy chữ "freeze" hay "halt" trong S5, đúng như researcher nói: S5 (A) chỉ đỡ vế "tránh việc rủi ro".
- **S6** (SRE Book ch.4): có "a carefully defined quantitative measure", "a target value or range of values", "explicit or implicit contract… consequences… a rebate or a penalty—but they can take other forms", "if there is no explicit consequence, then you are almost certainly looking at an SLO", chú thích "Most people really mean SLO when they say 'SLA'… A real SLA violation might trigger a court case", "SLOs should specify how they're measured and the conditions under which they're valid", "or disagreements will arise", "It's both unrealistic and undesirable to insist that SLOs will be met 100% of the time… error budget—a rate at which the SLOs can be missed". Có thêm "Using a tighter internal SLO than the SLO advertised to users" và "Choosing and publishing SLOs to users sets expectations". **verified.**
- **S7** (SRE Book ch.3): có "100% is probably never the right reliability target: not only is it impossible to achieve, it's typically more reliability than a service's users want or notice", "quarterly error budget", "releases are temporarily halted while additional resources are invested…", "More subtle and effective approaches are available than this simple on/off technique… slowing down releases or rolling them back". **verified.**
- **S8** (SRE Workbook ch.2): có "the error budget is 100% minus the SLO", "you need a policy outlining what to do when your service runs out of budget", "Common policies include stopping feature launches until the service is once again within SLO or devoting some or all engineering time to working on reliability-related bugs", "production freeze halts certain changes", "written policy". **verified.**
- **S9** (SRE Workbook App. B): có "halt all changes and releases other than P0 issues or security fixes until the service is back within its SLO", "not intended to serve as a punishment", "Halting change is undesirable", "Example Game Service", ngày 2018-02-19. **verified.** Đây là chính sách **ví dụ** của một dịch vụ minh hoạ.
- **S10** (Google Cloud Blog, 2018-07-20): có "the availability SLO in the SLA is normally a looser objective than the internal availability SLO… 99.9%… 99.95%", "out of quota", "partial refund… additional subscription time", "some kind of penalty will be paid". **verified.** (Researcher ghi chú rõ chưa mở bản 2021 mới hơn: không ảnh hưởng, vì script chỉ dùng S10 làm bổ trợ.)
- **Độ dài:** chạy đúng lệnh bible §6 (locale mặc định) trong thư mục tập: `awk -F'|' '/^\| [0-9]/{print $4}' script.vi.md | wc -w` → **317**, khớp header, dưới trần ≤ 330 (`season-2.md` §2 #4). Khi đếm số token thuần bằng `awk '{s+=NF}'` thì ra 297. Chênh 20 do cách `wc -w` tách từ ở locale UTF-8, giống ds52 (323 so với 305). Lệnh chuẩn của dự án cho 317, nên lấy số này.
- **Liên tục:** đối chiếu script ds56 (teaser), ds53, ds58, ds29. Chi tiết ở mục "Liên tục series".

## Quyết định cho những điểm researcher để lại cho fact-checker

| # | Điểm | Quyết định | Lý do |
|---|---|---|---|
| D1 | Nhịp 10: "hết ngân sách, theo luật định từ trước, thường tạm ngừng cái mới để lo sửa" chỉ có nguồn B (S7, S8, S9); A (S5) chỉ nói "tránh việc rủi ro như đẩy bản cập nhật" | **Chấp nhận hạng B, có điều kiện.** Không phải đổi sang câu theo S5. | (1) `docs/07` cho phép hạng B với best practice/kiến trúc. Câu này không phải số liệu, benchmark, CVE hay thông tin sự cố, là những loại bắt buộc A hoặc B. Hạng B cũng thoả. (2) `season-2.md` §2.1 đòi mỗi **kỹ thuật** có ít nhất một nguồn A: error budget có S5 (định nghĩa và công thức), SLO/SLI/SLA có S1, S2, S4, S5. Riêng câu hệ quả "ngừng cái mới" có A **một phần** (S5: nên tránh việc rủi ro) cộng B trực tiếp (S7 "releases are temporarily halted", S8 "stopping feature launches", S9 chính sách mẫu). (3) Câu chữ của script khớp đúng độ mạnh của nguồn: "theo luật định từ trước" (S8 "written policy", "a policy outlining what to do"), "thường" (S8 "Common policies include", S7 nói có cách mềm hơn), dòng nhỏ "luật do các bên định trước · có ngoại lệ" (S9: P0, vá bảo mật). **Điều kiện:** giữ nguyên "thường" và "theo luật định từ trước" ở mọi bản sửa và bản caption; không viết "phải/luôn dừng". Caption nên có link S8 hoặc S9 cho vế này, kèm S5 làm link hạng A. |
| D2 | Script bỏ chữ "nội bộ" của SLO (outline hàng 57 ghi "SLO là mục tiêu nội bộ") | **Chấp nhận, bỏ là đúng.** | S1 (A) dùng SLO như mục tiêu **nằm trong** thoả thuận; S6 nói SLO có thể được công bố cho người dùng ("Choosing and publishing SLOs to users"). "Nội bộ" chỉ đúng với **SLO chặt hơn lời hứa** (S5 "typically more stringent than public or contractual commitments"; S6 "tighter internal SLO"; S10 "internal availability SLO"), không đúng như định nghĩa chung. Lời đọc và chữ trên màn hình của script không có chữ "nội bộ" (mình soát cột VO, on-screen, visual: chỉ nói "mục tiêu của làng mình", "mục tiêu cho số đo ấy"). Lời đọc cũng không nói "SLA gồm SLO" hay "SLO nằm ngoài SLA", đúng như yêu cầu tránh hai cách dùng chữ SLO (notes §6). Cũng không có cụm "vi phạm SLA". **Đề xuất ngoài tập:** sửa mô tả outline hàng 57 thành "mục tiêu của mình, thường chặt hơn lời hứa" (xem F của mục "Ngoài phạm vi tập"). |
| D3 | "error budget" chỉ có định nghĩa ở S5 (tài liệu của chính Google, nơi đặt ra khái niệm) và B | **Chấp nhận S5 là hạng A.** | `docs/07` xếp "docs chính thức" vào A; hạng A không đòi "độc lập với nơi khởi nguồn". S5 là tài liệu sản phẩm đang bảo trì (cập nhật 2026-10-26), định nghĩa và công thức khớp S8 (B). Chưa có A của bên thứ ba, nhưng không cần cho một khái niệm đã được tài liệu chính thức định nghĩa. |

## Khẳng định

| # | Khẳng định (nguyên văn) | Vị trí | Loại | Nguồn | Verdict | Mức độ | Đề xuất |
|---|---|---|---|---|---|---|---|
| 1 | "Hứa giao trong ngày. Mà đơn nằm lại bến tới tối." · "Mọi đơn giao trong ngày" · đơn nằm lại bến | Hook (nhịp 1) | ASSUMPTION | — | Hook được nội dung chứng minh: nhịp 3 cho thấy đơn trễ, nhịp 4–7 cho thấy cách làng sửa. Không hứa "không bao giờ trễ". Không clickbait. | — | — |
| 2 | [bản cũ, đã đổi 2026-11-03] "Thị trấn Đình Sinh năm ấy có mười chín nghìn người." · cartouche "19.000 người" → nay: "Làng giờ có năm xóm." (không số dân) | Nhịp 2 | ASSUMPTION | season-2 §3 | Chương IV 17.000–20.000, không đi lùi. Chuỗi ds53 17.500 → ds54 18.000 → ds55 18.000 → ds56 "gần mười chín nghìn" → **ds57 19.000** → ds58 19.000 → ds59 19.000 → ds60 20.000: đơn điệu, không lùi. | — | — |
| 3 | [nay] "Làng hứa với bốn xóm: mọi đơn giao trong ngày." | Nhịp 2 | ASSUMPTION | outline hàng 57; script ds56 nhịp 12 | Nối đúng teaser ds56 ("các xóm hỏi: Đình Sinh hứa giao hàng trong bao lâu?"; ông Sành, bà Thơm, ông Kình đứng cùng nhau). Cast khớp bảng `season-2.md` §4 (ông Sành tạp dề đen viền đỏ). Quy ước tránh trùng khung: chị Lái không chung khung Dừa, bà Tơ không chung khung Mít. | — | — |
| 4 | "Hôm đẹp trời thì giữ được. Hôm mưa, đò chậm. Hôm lò hỏng, thiếu hàng. Đơn trễ, các xóm nhớ. Rồi chẳng xóm nào tin lời hứa nữa." [bản cũ: "các làng nhớ… chẳng làng nào"] | Nhịp 3 | ASSUMPTION | — | Là truyện. "Chẳng xóm nào" hơi tuyệt đối so với hình (chỉ bà Thơm bỏ phiếu quay về), nhưng là hư cấu, không phải khẳng định kỹ thuật. Nhịp 13 đã khôi phục lòng tin (trưởng xóm gật đầu). | — | — |
| 5 | "Cụ Bá bảo: đếm trước đã. Mỗi ngày, anh Tuần ghi vào sổ trực bao nhiêu đơn kịp trong ngày." | Nhịp 4 | ASSUMPTION | S4, S5, S6 (gốc ẩn dụ SLI) | Ánh xạ SLI đúng: "một khía cạnh chất lượng, đo định lượng". Ghi "bao nhiêu đơn kịp" rồi hứa "98 trên 100" ở nhịp 5 là tỉ lệ tốt/tổng, đúng dạng SLI thông dụng (S8 "SLI ranges from 0% to 100%"). Chú ý "sổ trực" so với bảng ẩn dụ bible (xem F6). | minor (F6) | Xem F6 |
| 6 | "Lời hứa với xóm bên thì nhẹ hơn: chín mươi tám trên một trăm đơn, tính theo tháng. Trễ quá mức thì đền." | Nhịp 5 | ASSUMPTION | S5 (kỳ theo tháng hợp lệ), S3/S4/S6 (SLA có hậu quả) | Số 98 và "theo tháng" là minh hoạ, đúng như header ghi. SLA nhẹ hơn SLO, khớp "typically more stringent" (S5). Con dấu đỏ của cụ Bá là chữ ký của cụ Bá (trưởng làng), đúng quy ước "dấu = chữ ký số" (không dùng cho mã tóm tắt). "Đền" chỉ vẽ thúng gạo, không nói mức: không khái quát mọi SLA (xem F7). | minor (F7) | Xem F7 |
| 7 | "Mục tiêu của làng mình chặt hơn: chín mươi chín. Một đơn trên trăm được phép trễ. Mỗi đơn trễ bỏ một vạch trên thanh gỗ. Hết vạch, dừng đổi luật mới, lo sửa." | Nhịp 6 | ASSUMPTION | S5, S8 | 100% − 99% = 1% khớp công thức (1 − SLO) × số sự kiện [S5][S8]. Ngân sách tính từ SLO (99), không từ SLA (98): đúng (notes §5 #4). Vạch = thanh gỗ khắc, không dùng hạt gạo (retry budget) hay thẻ tre (rate limit). Quả cân (ds53) và công tắc/cần gạt (ds56) là hai thứ **có thật** trong các tập đó. Vế "dừng đổi luật mới" trong truyện không có "thường" (hư cấu), vế FACT ở nhịp 10 có hedge. | minor (F5) | Xem F5 |
| 8 | "Cái giá: ngày nào cũng phải đếm. Hết vạch, việc mới phải chờ." | Nhịp 7 | ASSUMPTION | S4, S5 (đo đều), S6 ("daily or weekly basis") | Có cái giá (bible §7.3). "Ngày nào cũng" là chi tiết truyện; S6 nói theo dõi "daily or weekly". Hình ảnh khớp: anh Tuần ghi mỗi ngày. | — | — |
| 9 | "Trong hệ thống, đây là SLI, SLO, SLA và error budget." · tiếng mõ | Nhịp 8 | FACT | S4, S5, S6 | **verified.** Đúng câu dẫn cố định của bible; tiếng mõ chỉ dùng một lần ở đây. | — | — |
| 10 | "SLI là số đo." · `SLI` = số đo | Nhịp 9 | FACT | S4, S5, S6 | **verified.** S4 "A quantitative measurement of a particular aspect of a service's performance"; S6 "a carefully defined quantitative measure". | — | — |
| 11 | "SLO là mục tiêu cho số đo ấy, trong một kỳ." · `SLO` = mục tiêu cho SLI, trong một kỳ | Nhịp 9 | FACT | S5, S4, S6 | **verified.** S5: SLO = SLI + performance goal + compliance period. S6 chỉ nói "target value or range for a service level measured by an SLI", không nhắc kỳ, nhưng S5 (A) nói rõ. | — | — |
| 12 | "SLA là cam kết với khách, có hậu quả nếu không đạt." · `SLA` = cam kết, **có hậu quả** | Nhịp 9 | FACT | S2, S3, S4, S6 | **verified.** "Cam kết": S2, S4, S6. "Hậu quả": S4 (financial and legal implications), S6 ("consequences… can take other forms"), S3 (Service Credit, có điều kiện yêu cầu). Không nói "luôn là tiền". | — | — |
| 13 | Dòng nhỏ: "Không có hậu quả rõ → thường chỉ là SLO" | Nhịp 9 | FACT | S6 | **verified.** S6 "if there is no explicit consequence, then you are almost certainly looking at an SLO". "Thường" khớp "almost certainly". Dòng này đúng nguồn B duy nhất, không có A; nhưng đây là mẹo phân biệt, không phải số liệu, nên B chấp nhận được. | — | — |
| 14 | ⚠ SLA ≠ SLO | Nhịp 9 (on-screen) | FACT | S4, S6 | **verified.** S4 "their intent is different"; S6 chú thích "Most people really mean SLO when they say 'SLA'". Dấu "≠" ở đây là "hai thứ khác nhau", đúng; script không nói "SLO nằm ngoài SLA" hay "SLA không chứa SLO" (S6 nói SLA có chứa SLO). Chi tiết ở mục "Kiểm từng ⚠". | — | — |
| 15 | "SLO thường chặt hơn SLA." · `SLO` **chặt hơn** `SLA` *(thường)* | Nhịp 10 | FACT | S5 (A), S6, S10 (B) | **verified** có "thường". S5 "SLOs are typically more stringent than public or contractual commitments". S4 cho thấy SLA có thể đặt cao vì kinh doanh nên không nói "luôn". | — | — |
| 16 | "Phần được phép không đạt là error budget." · `error budget` = 100% − SLO | Nhịp 10 | FACT | S5 (A), S8, S6 | **verified.** S5 "the degree to which a service can fail to perform… and still meet the SLO", S8 "the error budget is 100% minus the SLO". Lời đọc không nêu "của SLO" (xem F2). | minor (F2) | Xem F2 |
| 17 | "Hết ngân sách, theo luật định từ trước, thường tạm ngừng cái mới để lo sửa." · hết → theo luật định từ trước: thường **tạm ngừng cái mới** | Nhịp 10 | FACT | S7, S8, S9 (B); S5 (A, một phần) | **verified** ở hạng B, có hedge đúng. Xem D1. S7 "releases are temporarily halted while additional resources are invested…", S8 "stopping feature launches until the service is once again within SLO". "Cái mới" = bản phát hành mới/tính năng mới, khớp S8 "feature launches" và S9 "changes and releases". | — | — |
| 18 | Dòng nhỏ: "luật do các bên định trước · có ngoại lệ" | Nhịp 10 | FACT | S8, S9, S7 | **verified.** S8 "written policy", S9 ngoại lệ P0 và vá bảo mật, S7 nói có cách mềm hơn. Hình "cổng phát hành mới đóng lại" là hình minh hoạ cho chính sách mẫu, không khẳng định phổ quát. | — | — |
| 19 | "Một trăm phần trăm gần như luôn là mục tiêu sai" · ⚠ 100% gần như luôn là mục tiêu sai | Nhịp 11 | FACT | S5 (A), S7, S6 (B) | **verified.** S5 "Setting such an SLO is bad practice" (A); S7 "100% is probably never the right reliability target". "Gần như luôn" khớp "probably never". Không viết "không bao giờ". Chi tiết ở mục "Kiểm từng ⚠". | — | — |
| 20 | "…đắt, khó đạt, mà khách ít phân biệt." | Nhịp 11 | FACT | S5, S7 | **verified.** Đắt: S5 "more expensive to meet" (và S7 "dramatically increases their cost"). Khó đạt: S7 "impossible to achieve", S6 "100% availability is impossible"; "khó" nhẹ hơn nguồn, an toàn. Khách ít phân biệt: S5 "won't make a difference to your users", S7 "more reliability than a service's users want or notice". | — | — |
| 21 | "100% → không còn error budget" | Nhịp 11 | FACT | S5 | **verified.** S5 "A service required to meet a 100% SLO goal has no error budget". | — | — |
| 22 | "Khác với làng ở chỗ: trong hệ thống, 'trễ' không tự hiểu. Phải ghi rõ cách đo: đếm gì, trong kỳ nào, trường hợp nào không tính." | Nhịp 12 | FACT | S1, S3, S5 (A); S6, S10 (B) | **verified** (K1 theo brief). "Đếm gì": S1 (metric = expression, unit, rules), S3 (Error Rate = InternalError/ServiceUnavailable chia số yêu cầu, theo khoảng 5 phút). "Kỳ nào": S5 (compliance period), S3 (monthly cycle). "Không tính gì": S3 (loại trừ), S10 (loại "out of quota"). "Phải" là hơi mạnh hơn S6 ("should specify"), nhưng S1 gọi đó là "essential" và S6 nói "or disagreements will arise". Chấp nhận. Nhãn dòng nhỏ chưa khớp cột on-screen (F8). | minor (F8) | Xem F8 |
| 23 | "Hứa điều mình đo được. Và chừa chỗ cho những ngày không như ý." | Nhịp 13 | OPINION | S4 ("measurable"), S5/S7 (error budget) | Là câu kết của series, đúng nguyên văn outline, đúng về kỹ thuật. "Những ngày không như ý" = phần được phép không đạt, không nói "luôn có ngày xấu". Nhãn OPINION đúng. | — | — |
| 24 | "Nhưng rồi… một đêm, đơn trễ hàng loạt. Cả làng chạy ra, mỗi người sửa một kiểu." · "Tập sau: Đêm ai cũng chạy đi sửa" | Nhịp 14 | ASSUMPTION | outline hàng 57/58 | Khớp cột "Mầm tập sau" hàng 57 và tên tập hàng 58. Khớp script ds58 nhịp 1–3 (đêm, trống dồn, dân chạy ra, lời hứa "mọi đơn giao trong ngày" treo ở trạm, ds58 tự viết là "nhắc ds57"). Hình không vẽ ai bị trách (để ds59). | — | — |
| 25 | Outro "Follow kênh và ấn thích để không bỏ lỡ video mới!" | Đuôi tập | — | outro.vi.txt | Đúng bible §5, không tính vào số âm tiết, không đặt trong bảng. | — | — |
| 26 | Takeaway: "…dùng hết thì thường tạm dừng cái mới để lo sửa; đổi lại phải đo đều đặn và việc mới có lúc bị chậm." | Header / Takeaway | FACT | S4, S5, S7, S8 | **verified**, giữ "thường", "có lúc". Không tuyệt đối hoá. | — | — |

## Danh sách lỗi và đề xuất sửa

| # | Mức độ | Nhịp | Vấn đề | Đề xuất sửa (scriptwriter quyết câu chữ) |
|---|---|---|---|---|
| F1 | minor | Header | Header ghi "~80s ở ~220 âm tiết/phút". Với số do lệnh chuẩn cho (317) thì 317/220 ≈ 86s, cộng outro ~3s ≈ 89s; bảng thời điểm kết thúc ở 88s, cộng outro ≈ 91s, hơi quá mốc 90s của brief. Nhịp 10 (29 từ/7s) và nhịp 14 (17 từ/4s) tính ra khoảng 250 từ/phút, sát giới hạn đọc nhanh. Cách ước lượng này giống ds52 (đã pass), nên chưa phải lỗi nội dung. | Ghi rõ cơ sở ước lượng trong header (hoặc đổi thành "~86s ở 220/phút, ~76s ở 250/phút"). Nếu Thanh Bình đọc quá 90s ở QA thì cắt bớt phần dòng nhỏ chứ không cắt nhịp 12. Việc bấm giờ là của QA. |
| F2 | minor | 10 (VO) | "Phần được phép không đạt là error budget" ngay sau câu "SLO thường chặt hơn SLA" không nói phần ấy thuộc **SLO**. Người nghe dễ gắn vào SLA (lời hứa 98). Chữ trên màn hình (`error budget` = 100% − SLO) và hình thanh đỏ của SLO đã đúng, nhưng lời đọc đứng riêng thì mơ hồ (notes §5 #4). | Đổi thành "Phần SLO cho phép không đạt là error budget" hoặc "…phần mục tiêu cho phép không đạt…". Thêm 2–3 âm tiết vẫn dưới trần 330. Nếu không sửa lời đọc thì storyboard phải giữ hình khoảng đỏ gắn vào thanh SLO. |
| F3 | minor | 10, 11 (visual/on-screen) | Hình nhịp 10 có "thanh SLA (98), thanh SLO (99)", nhịp 11 có "thanh 99, thanh 100", đều nằm trong khung nhãn FACT. Các số 98/99/100 là ASSUMPTION của truyện (header, mục "Code trên màn hình"). Người xem có thể hiểu là mức thật hoặc mức chuẩn. | Nhãn các thanh bằng "ví dụ trong truyện" hoặc để thanh không số (chỉ dài/ngắn). Giữ đúng quy tắc "không ghi con số tiền, thời gian, số chín" ở nhịp 11. |
| F4 | minor (visual) | 8 | Visual nhịp 8 ghi ô đỏ "error budget" là "điểm nhấn đỏ duy nhất" nhưng cùng khung lại có biểu tượng "tờ lời hứa có dấu đỏ (SLA)". Hai chỉ dẫn mâu thuẫn. | Vẽ biểu tượng tờ lời hứa với dấu bằng mực chàm, hoặc bỏ câu "điểm nhấn đỏ duy nhất". Storyboard quyết. |
| F5 | minor (visual) | 6 | "Ông Lành và bác Thiết quay sang sửa **xe đò**". "Xe đò" trong tiếng Việt thường là xe khách đường dài, lệch bối cảnh làng (bến đò là đò qua sông, hàng chở bằng đò/xe hàng). | Đổi thành "sửa đò" hoặc "sửa xe hàng". Chỉ là chi tiết hình. |
| F6 | minor (ẩn dụ) | 4, 7, 8 (visual) | Bảng ẩn dụ chuẩn ds29: "bắt mạch/đếm" = metrics, "sổ trực" = logs. Script dùng "sổ trực" cho việc **đếm** đơn kịp trong ngày và cho biểu tượng SLI, trong khi notes §3 lại viện dẫn "bắt mạch/đếm" của ds29. SLI dựng từ log vẫn đúng kỹ thuật (S6 "periodic log analysis… HTTP 500 responses as a fraction of all requests"), nên không sai khái niệm, chỉ lệch bảng ẩn dụ. | Dùng hình "bắt mạch/đếm" (anh Tuần đếm bằng thẻ hoặc vạch) làm biểu tượng SLI, để sổ trực là nơi ghi từng sự kiện. Hoặc giữ nguyên và chấp nhận vì anh Tuần ghi từng đơn kịp/trễ vào sổ là ghi sự kiện, đúng cả hai. |
| F7 | minor | 5, 9 (visual) | "Đền" trong làng gợi ý bồi thường. Hợp đồng SLA thật (S3) chỉ cho tín dụng cho kỳ sau, phải yêu cầu, và là "sole and exclusive remedy"; S6 nói hậu quả "can take other forms". Lời đọc nhịp 9 chỉ nói "có hậu quả" (đúng), và hình thúng gạo không nói mức, nên chưa sai. Nhưng khung "dưới SLO để trống, không chữ đền" cũng nên tránh nghĩa "SLO không bao giờ có hậu quả" (S6: SLA chứa SLO và gắn hậu quả vào việc trượt SLO). | Tuỳ chọn: thêm dòng nhỏ ở nhịp 9 "hậu quả thường là giảm phí hay tín dụng, không phải bồi thường mọi thiệt hại [S3][S6]" nếu còn chỗ. Nhịp 9 có thể ghi "SLO một mình, không kèm cam kết" thay vì chỉ "để trống". |
| F8 | minor | 12 (nhãn) | Cột nhãn ghi "dòng nhỏ FACT [S6][S10]" nhưng cột on-screen không có dòng nhỏ nào ứng với S6/S10 (chỉ có ba nhãn đếm gì/kỳ nào/không tính gì). | Hoặc thêm dòng nhỏ có thật (vd. "ví dụ: loại lỗi do khách vượt hạn mức khỏi phép tính [S10]"), hoặc bỏ nhãn "dòng nhỏ" ở nhịp 12. |

## Kiểm từng ⚠ (season-2 §2.5)

| ⚠ / yêu cầu | Ở đâu trong script | Kết quả |
|---|---|---|
| **⚠ 100% gần như luôn là mục tiêu sai** (outline hàng 57; "Ghi chú cho người viết": "100% là mục tiêu sai") | Nhịp 11 (VO + on-screen), nhịp 10 dòng "error budget = 100% − SLO", hook ngầm ở nhịp 1–2 | **Đạt.** Dùng "gần như luôn", khớp S5 "bad practice" (A) và S7 "probably never" (B). Lý do nêu đúng: đắt, khó đạt, khách ít phân biệt (S5, S7). Không viết "không bao giờ" hay "100% luôn vô nghĩa". Không nói chung chung cho mọi loại 100% (không đụng độ bền dữ liệu hay mục tiêu khác). Hình nhịp 11 "thanh 100 không còn khoảng đỏ" khớp "100% SLO has no error budget". Chỉ F3 về nhãn số. |
| **⚠ SLA ≠ SLO** | Nhịp 9 (VO + on-screen + dòng nhỏ) | **Đạt.** SLA = cam kết với khách, có hậu quả (S2/S3/S4/S6); SLO = mục tiêu cho SLI trong một kỳ (S5). Không nói "SLO là nội bộ", không nói "SLA gồm SLO" hay "SLO nằm ngoài SLA", không dùng cụm "vi phạm SLA" (mình soát toàn bảng, không thấy). Dòng nhỏ "Không có hậu quả rõ → thường chỉ là SLO" dùng "thường" (S6 "almost certainly"). Xem D2. Chỉ F7 về nghĩa "đền" và ô trống. |
| Outline hàng 57: "SLO là mục tiêu nội bộ, thường chặt hơn SLA" | Nhịp 6, 9, 10 | **Đạt một phần có chủ ý.** Vế "thường chặt hơn" có S5 (A) và được giữ với "thường". Vế "nội bộ" bị bỏ vì chỉ đúng một phần (D2), lời đọc không dùng. |
| Outline hàng 57: "dùng hết phần ấy thì ngừng đổi luật mới, lo sửa" | Nhịp 6 (truyện), nhịp 10 (FACT) | **Đạt** với hedge "theo luật định từ trước", "thường" (D1). Notes §5 #3 yêu cầu ghi có ngoại lệ: dòng nhỏ nhịp 10 làm việc đó. |
| Outline hàng 57: "phải đếm đều đặn" (cái giá) | Nhịp 7 | **Đạt.** S4 "measurable and measured within an observability window", S5 (giám sát tuân thủ SLO), S6 ("daily or weekly basis"). |
| Outline hàng 57: "99 trên 100 đơn giao trong ngày, tính theo tháng" | Nhịp 6 | **Đạt.** Là minh hoạ (ASSUMPTION), kỳ theo tháng hợp lệ (S5 calendar month). Có 98 cho SLA, nhẹ hơn 99: nhất quán. |
| Ngân sách tính từ SLO, không từ SLA (notes §5 #4) | Nhịp 6, 10 | **Đạt.** 1/100 = 100 − 99. F2 đề nghị làm rõ trong lời đọc nhịp 10. |
| Quy ước ẩn dụ (dấu, mã tóm tắt, bảng, hòm thư, thẻ tre, số hiệu, tiếng mõ) | Toàn tập | **Đạt.** Cột VO không có "bảng/hòm thư/thẻ tre/số hiệu/mã tóm tắt/hạt gạo"; những chữ này chỉ xuất hiện trong chỉ dẫn visual dưới dạng phủ định ("không phải hạt gạo hay thẻ tre", "không phải mã tóm tắt"). "Dấu" chỉ dùng cho chữ ký của cụ Bá trên tờ lời hứa. Tiếng mõ chỉ ở nhịp 8. Thanh gỗ vạch không trùng ẩn dụ nào khác trong `bible.md` và `season-2.md` §5. "Bến đò" ở đây là chỗ giao hàng, không dùng như "đường mạng"; không gây hiểu sai. Chỉ F6 (sổ trực). |
| Không tuyệt đối hoá (bible §7.4) | Toàn tập | **Đạt.** "Luôn" chỉ xuất hiện trong "gần như luôn". Không có "không bao giờ", "hoàn toàn". |

## Tiêu chuẩn mùa 2 (season-2 §2)
- **§2.1 Nguồn hạng A cho từng giải pháp:** SLI (S4, S5, S1) · SLO + kỳ tính (S5, S4, S1) · SLA có hậu quả và khác SLO (S2, S3, S4, S1) · SLO thường chặt hơn (S5) · error budget (S5) · 100% sai (S5) · đếm đều (S4, S5, S1) · nhịp "Khác với làng" (S1, S3, S5). **Đạt**, trừ hệ quả "ngừng cái mới" chỉ A một phần (D1, chấp nhận). Mình đã tự mở lại tất cả.
- **§2.2 Link nguồn trong mô tả:** việc của publisher-prep. Caption tối thiểu một link A (đề nghị S5), đủ link ở mô tả YouTube/comment ghim. Nên có S8 hoặc S9 cho vế "ngừng cái mới" (D1). Link S3 (tên hãng) chỉ trong mô tả nguồn, không lên video, và cân nhắc dùng S4/S5/S1/S2 thay vì S3.
- **§2.3 Nét vẽ không hở, cụt:** việc của QA; ghi chú cho storyboard: hình thanh gỗ vạch, tờ lời hứa, ba khối `SLI/SLO/SLA` cần soát mép.
- **§2.4 Độ dài:** lệnh chuẩn → **317** ≤ 330. **Đạt.** Xem F1 về ước lượng thời gian.
- **§2.5 ⚠:** đã kiểm từng mục ở bảng trên.

## Liên tục series
- ds56 → ds57: teaser ds56 nhịp 12 (ba trưởng xóm đứng cạnh nhau trước quầy bà Hai, hỏi "Đình Sinh hứa giao hàng trong bao lâu?") → hook và nhịp 2 ds57 trả lời đúng ("mọi đơn giao trong ngày"). Ông Sành xuất hiện ở hook (đứng ngoài cổng), khớp dáng tạp dề đen viền đỏ.
- ds53 / ds56 (hình nhắc ở nhịp 6): quả cân mới (ds53) và công tắc/cần gạt ở quầy bà Hai (ds56) đều đúng là hai thứ có trong tập ấy. Script không ghi tên tập cũ trên màn hình. Lưu ý cho storyboard: ds53 kết thúc bằng canary (quả cân mới được thử ở một quầy, có thu về); "phủ vải đỏ" ở ds57 là hình mới, không mâu thuẫn.
- ds29: anh Tuần (gậy tre, đèn lồng), sổ trực, điếm canh, trống đều khớp ds29; xem F6.
- ds57 → ds58: nhịp 14 khớp ds58 nhịp 1–3 (đêm, trống dồn, đơn trễ ùn ở bến đò, lời hứa treo ở trạm, người chạy ra mỗi người một lệnh). (mốc 19.000 đã bỏ 2026-11-03 ở cả hai tập).
- Dân số: xem khẳng định #2.

## Code
- Không có code trên màn hình. `research/code/README.md` ghi rõ điều này. Không có gì để chạy lại. Thuật ngữ trên màn hình (`SLI`, `SLO`, `SLA`, `error budget`) là tên khái niệm chuẩn, không phải code, không có tên sản phẩm, hãng, con số thật của nhà cung cấp.

## Hook & tiêu đề
- Hook #1 ("Hứa giao trong ngày. Mà đơn nằm lại bến tới tối.") được nhịp 3 chứng minh ngay và nhịp 4–7 giải quyết. Tiêu đề "Lời hứa với xóm bên" khớp nhịp 5 (lời hứa với các xóm, có hậu quả) và nhịp 9. Không có chỗ nào hứa "không bao giờ trễ". Không clickbait.

## Bảo mật, PII, ẩn danh
- [x] Không có thông tin nhạy cảm / PII. Không tên người, công ty, khách hàng thật; nhân vật là nhân vật của series (tên theo vai).
- [x] Checklist ẩn danh: không áp dụng (không có EXPERIENCE).
- [x] Checklist bảo mật: không áp dụng (không phải tập bảo mật; không có exploit, payload, CVE).
- [x] Không có tên hãng hay con số SLA thật trên video (S3 chỉ là nguồn nghiên cứu).

## Ngoài phạm vi tập (chỉ báo, không sửa)
- **Outline hàng 57** (`outline-s2.md`): mô tả "SLO là mục tiêu nội bộ" và cột "Mô tả/Khái niệm" nên đổi thành "mục tiêu của mình, thường chặt hơn lời hứa"; cột nguồn nên bổ sung S1–S5 (hạng A) bên cạnh SRE Book. Đề xuất cho chủ outline.
- **`series/dinh-sinh/pronunciation.tsv`:** chưa có `SLI`, `SLO`, `SLA`, `error budget` (chỉ có `budget` và `retry budget`). Cần thêm cách đọc và kiểm bằng tai trước khi dựng tiếng (production).
- **Caption/publish-prep:** theo §2.2, tối thiểu một link A (S5), thêm S8 hoặc S9 cho vế ngừng phát hành.

## Tổng kết
- Blocker: 0 · Major: 0 · Minor: 8 (F1–F8)
- **Verdict: passed.** Mọi khẳng định FACT đều đã tự đối chiếu nguồn. Ba điểm researcher để lại đã được quyết (D1 chấp nhận B có điều kiện; D2 bỏ "nội bộ" là đúng; D3 chấp nhận S5 là A). Các minor không chặn bước storyboard, nhưng nên sửa F2 (lời đọc) trước khi dựng tiếng.


---

# Vòng 2 — kiểm lại script v1.1 (2026-11-01)

- **Script đã kiểm:** script.vi.md (v1.1, VO cắt 317 → 303)
- **Người/agent kiểm:** fact-checker (độc lập, vòng 2)
- **Kết quả:** **passed** (0 blocker · 0 major · 1 minor mới · 3 ghi chú, không chặn)

Phương pháp: đọc lại toàn bộ v1.1 (VO, on-screen, visual, nhãn); riêng các chỗ mới thêm ở F7/F8 mình **tải lại và tự mở S3, S6, S10** (HTML → văn bản, đối chiếu chuỗi nguyên văn). S3: "Service Credit", "sole and exclusive remedy", "will not entitle you to any refund", "5-minute interval", "submit a claim" đều có. S6: "if there is no explicit consequence", "a rebate or a penalty", "can take other forms", "almost certainly", "specify how they're measured", "tighter internal SLO" đều có. S10: "looser objective than the internal", "out of quota", "partial refund", "some kind of penalty" đều có. Các nguồn S1, S2, S4, S5, S7–S9 vòng 1 đã verified; v1.1 không thêm khẳng định mới dựa vào chúng nên không mở lại.

## 1. Kiểm từng F# đã sửa

| # | Kết quả | Bằng chứng trong v1.1 |
|---|---|---|
| F1 | **Đã sửa.** | Header ghi cơ sở: 303 âm tiết ≈ 83s ở 220/phút (≈73s ở 250/phút) + outro ~3s ≈ 86s; bảng kết thúc 85s, cộng outro ≈ 88s < 90s. Tính lại: 303/220×60 = 82,6s ✓; 303/250×60 = 72,7s ✓; 85+3 = 88s ✓. Nhịp 3 đã bỏ "Hôm đẹp trời thì giữ được" (hình "nắng, đò qua sông êm" vẫn còn, chỉ hình, không lời); nhịp 12 rút còn "Phải ghi rõ: đếm gì, kỳ nào, cái gì không tính". Ghi chú: nhịp 10 (30 từ/7s ≈ 257/phút) và nhịp 14 (≈ 255–285/phút) vẫn là hai nhịp đọc nhanh nhất; để QA bấm giờ (header đã nói). |
| F2 | **Đã sửa.** | Nhịp 10 VO: "Phần **SLO** cho phép không đạt là error budget." Visual: khoảng đỏ gắn vào thanh `SLO`, không gắn `SLA`. |
| F3 | **Đã sửa.** | Nhịp 10, 11: "số trong truyện: ví dụ"; nhịp 10 thanh SLA ngắn hơn SLO "một nấc, không ghi số chuẩn"; nhịp 11 "không ghi số tiền, thời gian, số chín". |
| F4 | **Đã sửa ở nhịp 8** (xem N2 về nhịp 9). | Nhịp 8: tờ lời hứa dấu mực chàm, không tô đỏ; ô đỏ error budget là điểm nhấn đỏ duy nhất. |
| F5 | **Đã sửa.** | Nhịp 6 visual: "quay sang sửa đò". Grep không còn "xe đò". |
| F6 | **Sửa gần đủ; còn sót 1 chỗ (N1).** | Nhịp 4 VO "anh Tuần đếm" + visual bảng đếm (bắt mạch/đếm, ds29), sổ trực chỉ để chép lại sự kiện; nhịp 8 SLI = bảng đếm. Nhưng nhịp 9 visual vẫn ghi `SLI` (sổ trực). |
| F7 | **Đã sửa, đúng nguồn.** | Nhịp 9 dòng nhỏ "hậu quả thường là giảm phí hay tín dụng, không phải bồi thường mọi thiệt hại" [S3][S6]: S3 service credit là "sole and exclusive remedy", "not entitle you to any refund"; S6 "a rebate or a penalty—but they can take other forms". "Thường" khớp. Có thể thêm [S4][S10] (service credit, partial refund) cho chắc, không bắt buộc. Dưới `SLO` ghi "một mình, không kèm cam kết": đúng với S6 ("if there is no explicit consequence… SLO"), từ "một mình" chặn nghĩa "SLO không bao giờ nằm trong SLA" (S1/S6 cho SLA chứa SLO); không có chữ "nội bộ", "vi phạm SLA", "SLA gồm/ngoài SLO". |
| F8 | **Đã sửa, đúng nguồn.** | Nhịp 12 on-screen có hai dòng nhỏ thật, khớp nhãn: "SLO nên nêu cách đo và điều kiện áp dụng" [S6: "should specify how they're measured and the conditions under which they're valid"] và "ví dụ: yêu cầu vượt hạn mức của khách có thể không tính" [S10 "out of quota"]. Xem ghi chú N3 về ngữ cảnh S10. |

## 2. VO bị cắt có làm mất sắc thái hay thành quá tay không?

Soát từng ⚠ và sắc thái trên v1.1:
- **SLA ≠ SLO (nhịp 9):** VO đủ ba vế: "SLI là số đo. SLO là mục tiêu cho số đo ấy, trong một kỳ. SLA là cam kết với khách, có hậu quả nếu không đạt." Vế "có hậu quả" còn nguyên; on-screen còn ⚠ SLA ≠ SLO + dòng "Không có hậu quả rõ → thường chỉ là SLO" + dòng F7. Không mất sắc thái. **Đạt.**
- **100% gần như luôn là mục tiêu sai (nhịp 11):** VO không đổi: "gần như luôn", đủ ba lý do (đắt, khó đạt, khách ít phân biệt), on-screen ⚠ + "100% → không còn error budget". Không viết "không bao giờ". **Đạt.**
- **"Thường chặt hơn" (nhịp 10):** VO "SLO **thường** chặt hơn SLA", on-screen "(thường)". Còn hedge. **Đạt.**
- **Error budget thuộc SLO (nhịp 10):** F2 đã sửa, VO nêu "Phần SLO…". **Đạt.**
- **"Thường tạm ngừng cái mới" (nhịp 10):** VO còn "theo luật định từ trước, thường tạm ngừng cái mới để lo sửa" + dòng nhỏ "có ngoại lệ" (điều kiện D1 vòng 1 vẫn giữ). **Đạt.**
- **Nhịp 12 sau khi rút:** VO còn "'trễ' không tự hiểu. Phải ghi rõ: đếm gì, kỳ nào, cái gì không tính." Vế "cách đo" chuyển sang on-screen ("trễ phải định nghĩa bằng cách đo"). Không thành sai; "phải" đã chấp nhận ở vòng 1 (#22). **Đạt.**
- **Nhịp 3 sau khi cắt:** là truyện (ASSUMPTION); cắt "Hôm đẹp trời thì giữ được" chỉ làm câu chuyện ngắn hơn, hình "nắng" vẫn có. Không có câu nào thành khẳng định kỹ thuật quá tay.
- Từ cấm (soát lại cột VO): không "bảng", "hòm thư", "thẻ tre", "số hiệu", "mã tóm tắt", "hạt gạo", "nội bộ", "vi phạm", "không bao giờ". "Luôn" chỉ trong "gần như luôn". Cột on-screen/visual không có tên hãng hay số của nhà cung cấp (S3, S10 chỉ là nguồn).

## 3. Độ dài và thời lượng

- Chạy **nguyên văn** lệnh bible §6 trong thư mục tập: `awk -F'|' '/^\| [0-9]/{print $4}' script.vi.md | wc -w` → **303**. Khớp header (303), ≤ 330 (`season-2.md` §2 #4). (Đếm token thuần `awk '{s+=NF}'` ra 285; chênh do cách `wc -w` tách từ ở locale mặc định, như vòng 1 và ds52. Lệnh chuẩn của dự án cho 303.)
- Thời lượng: 303/220 ≈ 83s; kể cả outro ~3s ≈ 86s; theo bảng thời điểm 85s + outro ≈ 88s, dưới mốc 90s của brief. Header ghi cơ sở đúng. Rủi ro còn lại là tốc độ đọc cục bộ ở nhịp 10 và 14; việc bấm giờ thật là của QA. **Đạt.**

## 4. Liên tục series (đối chiếu bản hiện tại)

- **ds56 → ds57:** ds56 nhịp 12: ông Sành (tạp dề đen viền đỏ), bà Thơm (nón lá), ông Kình đứng trước quầy bà Hai hỏi "Đình Sinh hứa giao hàng trong bao lâu?", teaser "Lời hứa với xóm bên". ds57 nhịp 1–2 trả lời đúng ("mọi đơn giao trong ngày"). Khớp outline hàng 56/57. Công tắc ở quầy bà Hai (ds56) đúng như nhịp 6 nhắc.
- **ds57 → ds58:** ds58 nhịp 1–3 (đêm, trống dồn, hàng ùn ở bến đò, mười lệnh ngược nhau, các xóm không ai báo). Tên tập "Đêm ai cũng chạy đi sửa" khớp hàng 58 và on-screen nhịp 14. **Điểm treo của vòng 1 đã giải quyết:** ds58 nhịp 2 hiện ghi "tấm biển gỗ 'mọi đơn giao trong ngày' ở cổng chợ (như ds57; là cổng chợ quen, không phải trạm ở cổng thị trấn)", khớp nhịp 1 và 14 của ds57. (Số dân 19.000 đã bỏ 2026-11-03 ở cả hai tập.)
- **Outline hàng 57** (`series/dinh-sinh/outline-s2.md`): đã đồng bộ ("mục tiêu của mình, thường chặt hơn lời hứa"; cột nguồn A liệt kê NIST SP 500-307, glossary NIST, Azure Well-Architected, Google Cloud Observability; B: SRE Book ch.3–4 và Workbook). Teaser cột "Mầm tập sau" khớp VO nhịp 14. Đề xuất ngoài tập ở vòng 1 về outline: **đã làm**.
- **pronunciation.tsv:** `SLI`, `SLO`, `SLA`, `error budget` đã có (trạng thái `untested`, thêm 2026-11-01). Ghi chú ở script.vi.md ("chưa có") đã cũ nhưng không ảnh hưởng nội dung; cần kiểm bằng tai trước khi dựng tiếng.

## 5. Quy ước ẩn dụ và PII

- Ẩn dụ: "dấu" chỉ chữ ký (con dấu cụ Bá nhịp 5); thanh gỗ vạch = error budget (không phải retry budget/thẻ tre); bảng đếm = đếm (ds29); sổ trực = ghi sự kiện (còn sót N1); tiếng mõ chỉ nhịp 8. Không dùng lại hạt gạo ngoài phủ định. **Đạt** (trừ N1).
- PII/ẩn danh: không EXPERIENCE; không tên người thật/công ty/khách hàng; không tên hãng hay số SLA thật trên màn hình; không tập bảo mật. Nhân vật là cast của series. **Đạt.**

## 6. Phát hiện mới ở vòng 2 (không chặn)

| # | Mức độ | Nhịp | Vấn đề | Đề xuất sửa |
|---|---|---|---|---|
| N1 | minor (ẩn dụ/visual) | 9 | F6 sửa chưa đủ: visual nhịp 9 vẫn ghi `SLI` (**sổ trực**) → trái với nhịp 4/8 (SLI = bảng đếm của anh Tuần; sổ trực chỉ để chép lại). | Đổi thành `SLI` (bảng đếm). Storyboard có thể tự áp dụng; không đổi VO, không đổi số từ. |
| N2 | ghi chú | 8 → 9 | F4 chỉ sửa nhịp 8. Nhịp 9 vẫn có khối `SLA` là "tờ có dấu đỏ", mà nhịp 9 cùng tờ giấy mặt sau với nhịp 8 ("điểm nhấn đỏ duy nhất"). Vì nhịp 9 là cảnh riêng nên không mâu thuẫn bắt buộc, nhưng dễ lệch khi dựng. | Storyboard thống nhất: tờ SLA mực chàm ở cả hai nhịp, hoặc chỉ cho dấu đỏ xuất hiện ở nhịp 9 như điểm nhấn mới. |
| N3 | ghi chú | 12 | Dòng nhỏ S10 "yêu cầu vượt hạn mức của khách có thể không tính" trong S10 là ví dụ cho **SLA accounting** ("exclude from your SLA accounting"); on-screen đặt ngay sau câu về SLO. Hedge "có thể" và "ví dụ" đủ an toàn, không sai. | Không bắt buộc. Nếu cần chặt, đổi "SLO" thành "SLO/SLA" ở dòng nhỏ, hoặc thêm tag [S3] (loại trừ do khách). |
| N4 | ghi chú (không thuộc script) | Header | Mục TTS trong "Ghi chú cho fact-checker" nói pronunciation.tsv chưa có SLI/SLO/SLA; thực tế đã có (untested). | Scriptwriter cập nhật khi sửa lần sau; production kiểm bằng tai. |

## Tổng kết vòng 2
- Blocker: 0 · Major: 0 · Minor mới: 1 (N1) · Ghi chú: 3 (N2–N4). F1–F8: 7 sửa xong, F6 còn sót N1.
- **Verdict: passed.** `status.yaml`: `gates.fact_check: passed`, `stage: fact-check`. Được sang storyboard; nên sửa N1 trước hoặc trong storyboard. QA bấm giờ nhịp 10 và 14.


---

# Vòng 3 — script v1.2 (2026-11-11)

- **Script đã kiểm:** script.vi.md v1.2 (2026-11-03, concept xóm)
- **Người/agent kiểm:** fact-checker (độc lập, vòng 3)
- **Kết quả:** **passed** (0 blocker · 0 major · 2 minor: M1 là N1 còn tồn, M2 mới · 2 ghi chú)

## 1. Phương pháp
Kiểm lại toàn bộ v1.2, không chỉ phần đổi. Tải lại 10 nguồn vào thư mục tạm ngoài repo (HTML sang văn bản; S1 bằng `pdftotext`) và đối chiếu chuỗi nguyên văn. Có trong nguồn:
- S5: "typically more stringent", "has no error budget", "bad practice", "make a difference to your users", "pushing new updates", "eligible events", "compliance period".
- S7: "100% is probably never the right reliability target", "impossible to achieve".
- S8: "the SLO is a target percentage and the error budget is 100% minus the SLO".
- S9: "we will halt all changes and releases other than P0 issues or security fixes until the service is back within its SLO"; "Halting change is undesirable; … permission to focus exclusively on reliability".
- S6: "if there is no explicit consequence, then you are almost certainly looking at an SLO", "a rebate or a penalty", "should specify how they're measured and the conditions under which they're valid".
- S4: "Failure to meet the agreement might have financial consequences", "SLOs can be higher", "observability window".
- S2: "Represents a commitment between a service provider…".
- S3: "Service Credit", "sole and exclusive remedy", "5-minute".
- S1: "binding agreement", "pre-determined remedy".
- S10: "out of quota" (ví dụ loại trừ trong SLA accounting).

Code: không có code trên màn hình; `research/code/README.md` xác nhận không có demo. Không có gì để chạy.

## 2. Khẳng định chính (lời đọc + chữ trên màn hình)

| # | Nhịp | Khẳng định | Loại | Nguồn | Verdict |
|---|---|---|---|---|---|
| 1 | 1–3 | Biển "Mọi đơn giao trong ngày", đơn trễ, các xóm mất tin | ASSUMPTION (truyện) | — | OK, nhãn đúng |
| 2 | 4 | SLI = đếm tỉ lệ đơn kịp trong ngày (bảng đếm anh Tuần) | ASSUMPTION; ẩn dụ SLI | S5, S6 | OK |
| 3 | 5 | Lời hứa 98/100, theo tháng, trễ quá mức thì đền | ASSUMPTION (số minh hoạ) | S3, S4 (đền = tín dụng/giảm phí) | OK; "đền" không nói mức, không khái quát |
| 4 | 6 | Mục tiêu 99/100; phần được phép trễ 1/100; hết thì dừng đổi luật mới | ASSUMPTION số; khái niệm FACT | S5, S8 (100% − SLO), S9 | verified |
| 5 | 7 | Cái giá: đếm đều, việc mới có lúc chờ | FACT | S4, S5, S7–S9 | verified |
| 6 | 8–9 | SLI là số đo; SLO là mục tiêu cho SLI trong một kỳ; SLA là cam kết có hậu quả | FACT | S2, S4, S5, S6 | verified |
| 7 | 9 | "hậu quả thường là giảm phí hay tín dụng, không phải bồi thường mọi thiệt hại"; "không có hậu quả rõ → thường chỉ là SLO" | FACT | S3, S6 | verified, có hedge "thường" |
| 8 | 10 | SLO thường chặt hơn SLA | FACT hedge | S5 ("typically more stringent"), S4 | verified |
| 9 | 10 | Error budget = 100% − SLO; hết ngân sách thường tạm ngừng cái mới, theo luật định trước, có ngoại lệ | FACT hedge | S5, S8 (A và B); "tạm ngừng" S7, S9 (B) | verified. Hạng B cho vế "tạm ngừng" chấp nhận được vì nguồn gốc khái niệm ở SRE book và đã hedge "thường", "có ngoại lệ" |
| 10 | 11 | 100% gần như luôn là mục tiêu sai: đắt, khó đạt, khách ít phân biệt; 100% → không còn error budget | FACT hedge | S5 (A), S7 | verified, không viết "không bao giờ" |
| 11 | 12 | "trễ" phải định nghĩa bằng cách đo (đếm gì, kỳ nào, không tính gì); ví dụ yêu cầu vượt hạn mức có thể không tính | FACT | S1, S3, S5, S6, S10 | verified (xem N3 vòng 2, vẫn là ghi chú) |
| 12 | 13 | Câu kết "Hứa điều mình đo được. Và chừa chỗ cho những ngày không như ý." | OPINION | — | Có nhãn OPINION; đúng về kỹ thuật |
| 13 | 14 | Teaser đêm đơn trễ hàng loạt | ASSUMPTION | — | OK, khớp outline hàng 57 và ds58 nhịp 1–3 |

Đơn giản hoá: không thành sai. Lời đọc không nói "SLO là nội bộ", "SLA gồm SLO", "vi phạm SLA". Ba hedge (thường chặt hơn, thường tạm ngừng, gần như luôn) còn nguyên trong VO và on-screen. Hook #1 được nhịp 3 chứng minh, không hứa điều nội dung không làm.

## 3. Các điểm riêng cho v1.2
- **Số âm tiết:** chạy nguyên văn lệnh bible §6 trong thư mục tập: `awk -F'|' '/^\| [0-9]/{print $4}' script.vi.md | wc -w` cho **294**, khớp header (294), dưới trần ≤ 330. Thời lượng 294/220 ≈ 80s, cộng outro ≈ 83s; bảng kết thúc ở 85s, cộng outro ≈ 88s, dưới mốc 90s. Bấm giờ thật ở QA.
- **Concept xóm:** grep `thị trấn|Thị trấn|làng bên|mười chín|19.000|ông Gốm|bà Chè|ông Chài|bà Lụa` trong VO, on-screen, visual và hook: không còn. Chỉ còn trong dòng "Lịch sử sửa" v1.1→v1.2 (là lịch sử, chấp nhận). `brief.md` và `research/notes.md` không có từ cũ.
- **Tên nhân vật và xóm:** ông Sành (xóm Gốm), bà Thơm (xóm Chè), ông Kình (xóm Chài), bà Tơ (xóm Lụa), xóm Chợ do cụ Bá trông: khớp `season-2.md` §1–3 và `cast.md` (trang phục nhịp 1, 2 đúng: tạp dề đen viền đỏ, tay dính đất). "Trưởng xóm", cụ Bá "trưởng làng" đúng quy ước. "Xóm bên" dùng cho xóm, không "làng bên". Cụ Bá "đã nghe các trưởng xóm góp ý" khớp quy tắc quyền quyết định (chốt 2026-11-03). Chị Lái không chung khung với Dừa, bà Tơ không chung khung với Mít: ghi đúng ở nhịp 2.
- **Nhịp 2 VO "Làng giờ có năm xóm. Làng hứa với bốn xóm":** khớp `season-2.md` §1 (nhịp 2 chỉ nói tình hình hiện tại, không mốc dân số), "năm xóm" gồm xóm Chợ nên "bốn xóm" ngoài lõi là đúng.
- **Liên tục:** ds56 nhịp 12 (ba trưởng xóm trước quầy bà Hai, teaser "Lời hứa với xóm bên") và ds58 nhịp 2 (biển "mọi đơn giao trong ngày" ở cổng chợ, "làng giờ có năm xóm") khớp ds57 v1.2. ds53 (quả cân, "cả năm xóm đã bán sai") và ds56 (công tắc) được nhắc bằng hình ở nhịp 6–7, không giảng lại. Outline hàng 57 khớp (SLO "mục tiêu của mình, thường chặt hơn lời hứa").
- **Không tên hãng:** soát VO, on-screen, visual: không tên hãng hay số SLA thật; S3, S10 chỉ là nguồn nghiên cứu.
- **Ẩn danh hoá/PII:** không có EXPERIENCE, không PII, không tên khách hàng. Pass. **Luật 9:** không phải tập bảo mật. **Luật 10:** căn giữa là việc storyboard/QA, script không nêu lệch tâm. **Luật 11:** không publish.
- **Nhãn:** mọi dòng có nhãn; nhịp 13 OPINION; nhịp 8–12 FACT có ID nguồn; số 98/99/100 ghi ASSUMPTION và có nhãn "số trong truyện: ví dụ" trên màn hình.

## 4. Finding vòng 3

| # | Mức độ | Nhịp | Vấn đề | Đề xuất sửa |
|---|---|---|---|---|
| M1 | minor (ẩn dụ/visual; là N1 vòng 2, chưa sửa ở v1.2) | 9 | Visual vẫn ghi `SLI` (sổ trực), trái với nhịp 4 và 8 (SLI = bảng đếm của anh Tuần; sổ trực chỉ chép lại sự kiện). | Đổi thành `SLI` (bảng đếm). Không đổi VO, không đổi số âm tiết. Storyboard có thể áp dụng nếu scriptwriter chưa sửa. |
| M2 | minor (tài liệu) | Header, "Ghi chú cho fact-checker" | Một số dòng cũ: header ghi "chạy trong thư mục tập 2026-11-03"; ghi chú TTS còn nói `pronunciation.tsv` chưa có SLI/SLO/SLA, thực tế đã có (dòng 192–195, `untested`); dòng cuối "Lịch sử sửa" ghi "cần thu lại VO… + fact-check lại" (nay đã xong fact-check). | Cập nhật ghi chú khi sửa lần sau; không ảnh hưởng nội dung video. |

Ghi chú (không chặn): (1) N3 vòng 2 vẫn đúng: dòng nhỏ nhịp 12 lấy từ ví dụ SLA accounting của S10; hedge "có thể", "ví dụ" đủ an toàn. (2) VO nhịp 2, 3, 5 đã đổi sau lần thu trước: **phải thu lại VO và sinh lại captions/words/cues** (`video/`, `captions/`, `assets/audio/` hiện trống); kiểm bằng tai cách đọc SLI/SLO/SLA (`untested`).

## 5. Verdict vòng 3
Blocker: 0 · Major: 0 · Minor: 2 (M1, M2) · **PASSED**. Gate `fact_check: passed`. Được sang storyboard; nên sửa M1 trong storyboard hoặc ở script v1.3. QA bấm giờ nhịp 10 và 14.
