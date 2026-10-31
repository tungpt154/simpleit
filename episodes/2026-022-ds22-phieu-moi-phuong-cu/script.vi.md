# Script (vi) — Phiếu mới, phường cũ

- **ID:** 2026-022-ds22-phieu-moi-phuong-cu
- **Series:** Chuyện làng Đình Sinh — tập 22/30 (xem `series/dinh-sinh/bible.md`)
- **Phiên bản:** v2.2
- **Số âm tiết (VO):** ~320 → **Ước lượng:** ~88–90s
- **Ý chính:** Thêm thì được; xoá, đổi tên, đổi nghĩa thì phá vỡ — muốn đổi lớn, phải cho hai mẫu cùng sống một thời gian và báo trước.

## Phương án hook
1. (Hình) Một tờ phiếu đặt hàng bị đóng dấu "TRẢ LẠI" đỏ son, bay ngược về tay người gửi. VO: "Phiếu đặt hàng gửi đúng chỗ… mà vẫn bị trả về."
2. "Bà Hai đặt con dao cỡ vừa. Nhận về một con dao dài như kiếm."
3. "Phường rèn chỉ sửa một ô trên tờ phiếu. Cả làng đặt hàng sai."
**Chọn:** #1 — hình con dấu "trả lại" rõ khi tắt tiếng; #2 dùng ở nhịp 5 làm điểm hài.

## Kịch bản

| # | Thời điểm | VO (lời đọc) | On-screen (chữ/code) | Visual gợi ý | Nhãn |
|---|---|---|---|---|---|
| 1 | 0–3s | Phiếu đặt hàng gửi đúng chỗ… mà vẫn bị trả về. | **Gửi đúng chỗ — vẫn bị trả về** | Phiếu giấy dó đóng dấu đỏ "TRẢ LẠI", bay ngược qua cổng phường rèn. | ASSUMPTION |
| 2 | 3–9s | Làng Đình Sinh, năm ấy có bảy nghìn người. Đặt phường rèn phải điền phiếu: số hiệu, món, cỡ. | Cartouche: **Làng Đình Sinh · 7.000 người** · Phiếu: `Số hiệu · Món · Cỡ` | Mẫu phiếu treo ở cổng phường rèn: ba ô kẻ mực (ô số hiệu đơn quen từ tập 7). | ASSUMPTION |
| 3 | 9–14s | Phường rèn thấy ô "cỡ" mơ hồ, bèn bỏ đi, thay bằng "dài" và "rộng". | **Bỏ ô "Cỡ" → thêm "Dài", "Rộng"** | Tay gạch ô "Cỡ" trên mẫu phiếu; hai ô mới được kẻ thêm. | ASSUMPTION |
| 4 | 14–21s | Lúc vài khách quen: chạy sang dặn là xong. Giờ các phường khác, cả năm xóm vẫn giữ phiếu cũ. | **Vài khách: dặn là xong · Cả làng: không dặn xuể** | Chồng phiếu cũ trong tay đủ người: bà Hai, phường than, phường nồi, phường sửa xe, người các xóm. | ASSUMPTION |
| 5 | 21–28s | Phiếu cũ đến: bị trả lại, hoặc đoán bừa mà rèn. Bà Hai đặt con dao cỡ vừa, nhận về con dao dài như kiếm. | **Trả lại — hoặc làm sai** | Bà Hai cầm con dao dài quá đầu, mặt ngơ ngác. | ASSUMPTION |
| 6 | 28–43s | Cụ Bá ra lệ: chỉ thêm ô mới; bỏ trống thì làm như cũ. Không xoá, không đổi nghĩa ô cũ. Đổi lớn thì in mẫu hai, nhận cả hai mẫu ít lâu, đóng dấu "sắp bỏ" lên mẫu cũ, treo bảng báo ngày thôi nhận. Cái giá: phải đọc cả hai mẫu. | **Chỉ thêm · không xoá · không đổi nghĩa** · **Mẫu 1 + Mẫu 2 · dấu "sắp bỏ" · báo ngày thôi nhận** · *cái giá: đọc cả hai mẫu* | Phiếu mẫu 1 (đóng dấu đỏ "sắp bỏ") và mẫu 2 nằm cạnh nhau trên bàn phường rèn; bảng ở đình ghi "Thôi nhận mẫu 1 từ rằm tháng Chạp". | ASSUMPTION |
| 7 | 43–48s | *(tiếng mõ)* Trong hệ thống, mẫu phiếu ấy là **API contract** — giao ước giữa service và những bên gọi nó. | **API CONTRACT** · giao ước API | Mặt sau tờ giấy: ô "Service" (biểu tượng phường rèn) và nhiều ô "Client" (bà Hai, các phường), nối bằng một tờ phiếu. | FACT [S1] |
| 8 | 48–53s | Giữ được giao ước gọi là **backward compatibility**: bên gọi cũ vẫn chạy khi bên kia lên bản mới. | `backward compatibility` · client cũ ↔ service mới ✓ | Phiếu cũ đi vào service mới, đèn xanh. | FACT [S2] |
| 9 | 53–58s | Thêm trường mới thường an toàn — miễn là không bắt buộc, và thiếu nó thì mọi việc như cũ. | ✓ thêm trường (không bắt buộc, mặc định = như cũ) | Một ô mới viền nét đứt trên phiếu, dấu ✓. | FACT [S1][S2][S3] |
| 10 | 58–63s | Xoá trường, đổi tên, hay đổi nghĩa một trường là **breaking change** — làm hỏng bên gọi cũ. | ✗ xoá · ✗ đổi tên · ✗ đổi nghĩa = `breaking change` | Ba dấu ✗ đỏ son trên ba ô phiếu. | FACT [S1][S2] |
| 11 | 63–71s | Buộc phải phá vỡ thì ra **phiên bản mới**, giữ bản cũ chạy song song, đánh dấu sắp bỏ — **deprecation** — và báo trước ngày tắt hẳn. | `v1` + `v2` song song · `deprecation` = sắp bỏ, vẫn chạy · `sunset` = ngày tắt hẳn · (HTTP: `Deprecation`, `Sunset`) | Hai ô "v1", "v2" cạnh nhau; ô v1 mang dấu "sắp bỏ" nhưng vẫn sáng đèn; lịch treo có một ngày khoanh đỏ — ngày v1 tắt. | FACT [S1][S5][S6] |
| 12 | 71–78s | Khác với làng ở chỗ: người đọc phiếu lạ còn biết hỏi lại. Phần mềm thì không — như Protocol Buffers, bản cũ gặp trường lạ thì lặng lẽ bỏ qua. | **Khác với làng:** máy không hỏi lại — trường lạ có thể bị bỏ qua lặng lẽ | Biểu tượng người thợ có dấu "?" bên cạnh máy không biểu cảm, ô lạ trên phiếu mờ đi. | FACT [S3] |
| 13 | 78–84s | Đổi luật thì dễ. Bắt cả làng đổi theo cùng một lúc thì không. | Cartouche đỏ son: *"Đổi luật thì dễ. Bắt cả làng đổi theo cùng một lúc thì không."* | Mặt trước tờ tranh: hai mẫu phiếu cùng treo ở cổng phường rèn, người làng xếp hàng đổi dần; dấu đỏ góc tranh. | OPINION (câu kết của series, đúng về kỹ thuật) |
| 14 | 84–89s | Nhưng rồi… lò than chậm, phường rèn ngồi chờ, kéo theo cả làng. | **Tập sau:** Một lò than tắt, cả làng đứng chờ | Phường than khói leo lét; phường rèn ngồi chờ; phía sau, xe và chợ cũng dừng. | ASSUMPTION |

Nhãn: `FACT [S#]` · `OPINION` · `EXPERIENCE` · `ASSUMPTION` (hư cấu / minh hoạ)

## Code trên màn hình
Không có code. Tên header `Deprecation`, `Sunset` (RFC 9745, RFC 8594) chỉ xuất hiện nhỏ ở on-screen nhịp 11, không kèm giá trị ngày. Thuật ngữ: `API contract`, `backward compatibility`, `breaking change`, `v1`/`v2`, `deprecation`.

## Takeaway (1 câu)
Muốn đổi API mà không làm hỏng ai: thêm thì được, xoá/đổi tên/đổi nghĩa thì không — nếu buộc phải đổi, ra bản mới, chạy song song và báo trước ngày bỏ bản cũ.

## Ghi chú cho fact-checker
- Mốc 7.000 người, "rằm tháng Chạp", "dao dài như kiếm" là **minh hoạ**.
- Nhất quán series (v2): tập 21 kết thúc với bốn phường độc lập Than · Rèn · Nồi · Sửa xe; nhịp 4 nói "các phường khác" (than, nồi, sửa xe) thay cho "cả chục phường".
- ⚠ Sắc thái chính: thay đổi **thêm** thường tương thích; **xoá / đổi tên / đổi nghĩa** là breaking. Nguồn: S2 (AIP-180) "Removing a component is a backwards incompatible change"; "Renaming … equivalent to remove and add"; "must not change visible behavior or semantics"; S1 "avoid removing a field … Adding a field doesn't break compatibility".
- Nhịp 9 có điều kiện "không bắt buộc, thiếu nó thì như cũ" — S2: "New required fields must not be added to existing request messages"; "Any field being populated by clients must have a default behavior matching the behavior before the field was introduced"; S1: "the service must handle requests from older clients that omit the new field". Không nói "thêm trường luôn an toàn". Lưu ý thêm (không đưa lên video): S3 cảnh báo thay đổi an toàn ở mức wire vẫn có thể phá code ứng dụng ở một số ngôn ngữ.
- Trong truyện, phường rèn **bỏ** ô "cỡ" (xoá trường) → hỏng; lệ của cụ Bá ("chỉ thêm, không xoá, không đổi nghĩa"; "nhận cả hai mẫu một thời gian"; "báo trước ngày thôi nhận") khớp S1 ("Continue to support the previous version, and let clients select which version to call") và S5/S6.
- Nhịp 11 (v2): VO tách hai khái niệm — **deprecation** = đánh dấu sắp bỏ, bản cũ vẫn chạy; **ngày tắt hẳn** = sunset. Trong truyện: dấu "sắp bỏ" trên mẫu cũ (deprecation) và bảng báo ngày thôi nhận (sunset). Deprecation (RFC 9745, Standards Track) báo tài nguyên sẽ/đã bị deprecated và "does not change any behavior of the resource"; Sunset (RFC 8594, Informational) báo thời điểm URI "likely to become unresponsive". Tức "deprecated" ≠ "đã tắt" — khớp hình "báo trước ngày bỏ". Cái giá của nhiều phiên bản: S1 "Multiple versions add cost in terms of developer time, testing, and operational overhead".
- Nhịp 12: chỉ khẳng định cho Protocol Buffers (S3: "old binaries simply ignore the new field when parsing"); S1 nói client "should ignore fields that they don't recognize". Không khái quát cho mọi định dạng.
- S4 (Stripe) là ví dụ tham khảo về phiên bản theo ngày và ghim phiên bản cho từng tài khoản — không đưa lên video để giữ một ý chính; có thể dùng cho caption/bài viết kèm.

## Lịch sử sửa
- **v2 (2026-10-26)** — theo `fact-check.md` và quyết định của lead:
  - minor #2 (nhất quán với tập 21 v2): nhịp 4 "cả chục phường" → "các phường khác"; visual nhịp 4 đổi thành phường than, phường nồi, phường sửa xe (bỏ "phường nông cụ").
  - minor #8: nhịp 11 tách deprecation ("đánh dấu sắp bỏ", vẫn chạy) với ngày tắt hẳn (sunset); on-screen và visual tương ứng; nhịp 6 thêm dấu "sắp bỏ" trên mẫu cũ để truyện khớp với hai khái niệm.
  - Thời lượng: rút gọn nhịp 2, 3, 4, 6, 7, 8, 9, 11; căn lại thời điểm, kết thúc ~89s.
- v2.1 (2026-10-26, lead) — theo re-check: "giao kèo" → "giao ước" theo docs/glossary.md.
- v2.2 (2026-10-29) — nhịp 7: "Trong phần mềm" → "Trong hệ thống" theo bible §5 (câu dẫn cố định). Chỉ đổi cách dẫn, không đổi khẳng định kỹ thuật. Tạo lại VO (thêm nhịp outro). (Nhãn "v2.1" đã dùng cho đổi "giao ước" ở trên nên đây là v2.2.)
