# Fact-check — 2026-020-ds20-lo-ren-lam-du-thu

- **Script đã kiểm:** script.vi.md (v1)
- **Người/agent kiểm:** fact-checker
- **Ngày:** 2026-10-26
- **Kết quả:** passed

Đã mở lại trực tiếp: S1 (Lewis & Fowler, "Microservices", 2014), S2 (Shopify Engineering, "Deconstructing the Monolith", 2019), S3 (Fowler, MonolithFirst, 2015), S4 (Fowler, MicroservicePremium, 2015), S5 (Azure, Microservices architecture style). Trích dẫn khớp nguyên văn.

## Khẳng định

| # | Khẳng định (nguyên văn) | Vị trí | Loại | Nguồn | Verdict | Mức độ | Đề xuất |
|---|---|---|---|---|---|---|---|
| 1 | Nhịp 1–5: 6.000 người; lò làm đủ thứ; thêm lửa cho nồi phải nhóm to cả lò; sửa khuôn bản lề làm hỏng mẻ dao; tắt cả lò để sửa | VO/on-screen | ASSUMPTION | — | hư cấu, có nhãn; ánh xạ đúng (scale cả khối, coupling, redeploy cả khối) | — | — |
| 2 | "chia xưởng thành từng gian… Vẫn chung một xưởng. Chỉ gian nồi, cần lửa riêng, mới dựng lò riêng." | VO 6 | ASSUMPTION → ánh xạ | S2, S3 | Gần đúng. Chỉ có ý "các gian khác vẫn **chung một lò**" (tức vẫn một đơn vị triển khai) là được ngầm hiểu chứ không nói ra. Người xem có thể nghĩ chia gian đã chữa được chuyện "một mẻ hỏng phải tắt cả lò", trong khi modular monolith vẫn triển khai lại cả khối. | minor | Đổi VO thành: "Vẫn chung một xưởng, chung một lò — sửa gian nào vẫn phải tắt lò cả xưởng. Chỉ gian nồi, cần lửa riêng, mới dựng lò riêng." (nếu thiếu thời lượng thì rút gọn nhịp 3). |
| 3 | "monolith — mọi chức năng chung một khối, triển khai cùng nhau" | VO 7 | FACT | S1, S5 | verified | — | — |
| 4 | "Monolith không xấu: một chỗ code, một đường triển khai, gọi nhau trực tiếp, không qua mạng." | VO/on-screen 8 | FACT | S2 ("only need to maintain one repository"; "one test and deployment pipeline"; "call into different components directly, rather than … web service API's") | verified | — | — |
| 5 | "Martin Fowler cho rằng phần lớn hệ thống nên như vậy." | VO 8 | FACT (quan điểm có ghi tên người nói) | S4 ("The majority of software systems should be built as a single monolithic application") | verified. Câu gốc viết năm 2015 và đi kèm lời khuyên "pay attention to good modularity within that monolith". | minor | Nói rõ là quan điểm, có mốc thời gian: "Martin Fowler từng viết: phần lớn hệ thống nên bắt đầu như vậy." Chú thích on-screen: "Martin Fowler — MicroservicePremium (2015)". |
| 6 | "coupling. Sửa một chỗ, vỡ chỗ không liên quan." | VO 9 | FACT | S2 ("extremely high coupling"; "seemingly innocuous change could trigger a cascade of unrelated test failures") | verified | — | — |
| 7 | "Đổi một phần nhỏ cũng phải build và deploy lại cả khối. Cần thêm sức cho một phần, phải nhân cả khối lên." | VO 10 | FACT | S1 ("requires the entire monolith to be rebuilt and deployed"; "Scaling requires scaling of the entire application") | verified | — | — |
| 8 | "modular monolith: vẫn một khối, nhưng ranh giới… giữ nghiêm, mỗi phần có cửa riêng và tự giữ dữ liệu" / on-screen "vẫn 1 lần triển khai" | VO/on-screen 11 | FACT | S2 ("strictly enforced boundaries"; "increased modularity without increasing the number of deployment units"; "public API and took exclusive ownership of its associated data") | verified. Sắc thái ⚠ "modular monolith vẫn triển khai như một khối" có trên on-screen; nên nói thêm bằng VO hoặc trong truyện (#2). | — | — |
| 9 | "Phần nào thật sự cần triển khai hay scale riêng, mới tách ra." | VO 12 | FACT | S3 ("gradually peel off microservices at the edges"), S5 ("deployed independently"; "scaled independently") | verified | — | — |
| 10 | "vách trong phần mềm là vách vô hình. Không có công cụ kiểm tra, rất dễ bị khoét." | VO 13 | FACT | S2 (Shopify phải làm công cụ Wedge để phát hiện vi phạm ranh giới), S3 (Fowler: thiết kế monolith có modularity cẩn thận ít khi thành công) | partially: nguồn ủng hộ ý "ranh giới cần được kiểm tra", còn "rất dễ" là cách nói mạnh | — | (Không bắt buộc) "…thường bị khoét dần." |
| 11 | Câu kết "Làm chung một lò không có lỗi. Lỗi là khi một mẻ hỏng làm tắt cả lò." | cartouche 14 | OPINION | S1, S4 | đúng về kỹ thuật, không tuyệt đối hoá monolith | — | — |
| 12 | Teaser "cả làng thi nhau tách phường" → "Bảy phường cho một cái đinh" | 15 | ASSUMPTION | outline #21 | khớp tập 21 | — | — |
| 13 | Thời lượng: nhịp cuối kết thúc ở 96s; header ước lượng "~90–95s" | metadata | — | bible §6 (70–90s) | vượt khung 90s | minor | Rút nhịp 3 (10–17s) xuống khoảng 4s (ví dụ: "Lúc đầu, chung một lò là nhanh nhất.") để kết thúc trong khoảng 90–92s. |

## Ẩn dụ
- Sắc thái ⚠ "monolith không xấu mặc định": đạt. Video nói rõ lợi ích, đã ghi tên người nói khi nêu quan điểm và không tuyệt đối hoá.
- Sắc thái ⚠ "modular monolith vẫn triển khai một khối": đạt trên on-screen, nhưng truyện nên nói rõ "chung một lò" (#2) để câu kết không bị hiểu là việc chia gian đã giải quyết chuyện tắt cả lò.

## Code
- Không có code.

## Hook & tiêu đề
- Được nội dung chứng minh: có (nhịp 5, 10).

## Nhất quán series
- Bác Thiết đúng vai (bible: tập 20–23). Bà Hai chờ con dao "đặt từ tập 7" là một callback hợp lý. Dân số 6.000 nằm trong khung chương III. Tên Shopify chỉ có trong nguồn, không lên video. Không có tục ngữ bịa.

## Bảo mật, PII, ẩn danh
- [x] Không có thông tin nhạy cảm / PII
- [x] Checklist ẩn danh — không áp dụng
- [x] Checklist bảo mật — không áp dụng

## Tổng kết
- Blocker: 0 · Major: 0 · Minor: 3

## Re-check (v2) — 2026-10-26

Tự mở lại S4 (martinfowler.com/bliki/MicroservicePremium.html) bằng curl. Trang ghi ngày **13 May 2015**. Nguyên văn đoạn liên quan: "So my primary guideline would be don't even consider microservices unless you have a system that's too complex to manage as a monolith. **The majority of software systems should be built as a single monolithic application.** Do pay attention to good modularity within that monolith, but don't try to separate it into separate services."

**Kiểm câu Fowler ở nhịp 8.** VO viết: "Martin Fowler từng viết: phần lớn hệ thống nên là một monolith." On-screen: "Martin Fowler — MicroservicePremium (2015)".
- Đây là **diễn đạt trung thành** câu "The majority of software systems should be built as a single monolithic application". Tên người viết, tên bài và năm đều đúng.
- Câu gốc đi kèm hai ý: chỉ cân nhắc microservices khi hệ thống quá phức tạp, và phải chú ý tính module bên trong monolith. Ý thứ hai chính là nhịp 11 (modular monolith), nên ngữ cảnh không bị bóp méo. Câu được gán đúng là quan điểm của một người, không trình bày như sự thật chung. → **verified**.

**Các lỗi vòng 1:**
- #2 (minor, chia gian không có nghĩa là triển khai độc lập) → **đã sửa** ("Nhưng vẫn chung một xưởng, chung một lò — sửa gian nào vẫn phải tắt lò"; nhịp 11 "vẫn triển khai một khối").
- #5 (minor, nói rõ là quan điểm, có năm) → **đã sửa**, xem phần trên.
- #13 (minor, thời lượng 96s) → **đã sửa.** Giờ kết thúc ở 90s, VO 318 âm tiết.

**Lỗi mới:** không có.
- Ghi chú biên tập, không tính là lỗi: glossary dùng "monolith (khối liền)". Có thể thêm chữ nhỏ "khối liền" cạnh MONOLITH trên on-screen nhịp 7.

**Nhất quán:** Teaser dẫn đúng sang tập 21. Bác Thiết đúng vai. Mốc 6.000 người nằm trong khung chương III.

**Verdict:** Blocker 0 · Major 0 · Minor 0 → **passed**.

## Changelog script v2.1 — 2026-10-29
- Script v2 → v2.1: nhịp 7 "Trong phần mềm" → "Trong hệ thống" (câu dẫn cố định, bible §5). Chỉ đổi cụm cố định, không đổi khẳng định kỹ thuật; `gates.fact_check` giữ `passed`.
