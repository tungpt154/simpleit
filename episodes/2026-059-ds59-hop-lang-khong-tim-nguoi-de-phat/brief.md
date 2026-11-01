# Brief — Họp làng không tìm người để phạt

- **ID:** 2026-059-ds59-hop-lang-khong-tim-nguoi-de-phat
- **Series:** Chuyện làng Đình Sinh — mùa 2, tập 59/60 (xem `series/dinh-sinh/bible.md`, `series/dinh-sinh/season-2.md`, `series/dinh-sinh/outline-s2.md` hàng 59)
- **Pillar:** SWE
- **Format:** series (explainer dạng truyện ẩn dụ)
- **Level:** beginner
- **Primary language:** vi
- **Languages:** vi (bản EN tạm dừng)
- **Độ dài mục tiêu:** 70–90s

## Ý chính (1 câu)
> Sau khi xem, người xem hiểu: blameless postmortem là biên bản sau sự cố ghi chuyện gì xảy ra, tác động, các yếu tố góp phần (vì sao cách làm để nó xảy ra được) và việc cần sửa; không buộc tội cá nhân vì đổ lỗi khiến người ta giấu lỗi và không đổi được cách làm; nhưng "không đổ lỗi" không có nghĩa là không ai chịu trách nhiệm: mỗi việc sửa có chủ, có ưu tiên, được theo dõi đến khi xong. Cái giá: tốn thời gian, và phải làm cả khi sự cố đã yên.

## Khán giả
Người không học IT lẫn kỹ sư mới vào nghề. Không bắt buộc đã xem các tập trước.

## Ví dụ thực tế mở đầu
Bác Thiết đổi quả cân bị cả làng trách (khớp teaser ds58); lần sau ai cũng giấu lỗi. (Truyện làng — hư cấu.)

## Khẳng định dự kiến (cần researcher kiểm chứng)
1. Postmortem là bản ghi bằng văn bản về sự cố: tác động, việc đã làm để giảm/xử lý, nguyên nhân gốc, và việc tiếp theo để ngăn tái diễn (Google SRE Book ch. 15 — B).
2. Blameless: tập trung vào các yếu tố góp phần, không buộc tội cá nhân hay nhóm; giả định mọi người có thiện chí và làm đúng với thông tin họ có (B).
3. Đổ lỗi khiến người ta không đưa vấn đề ra ánh sáng vì sợ bị phạt; đổ lỗi một người không đổi được các yếu tố góp phần nên lỗi dễ lặp lại (B + nguồn A nếu tìm được: Reason, BMJ 2000; IOM *To Err Is Human*).
4. Việc cần sửa có người nhận (owner), ưu tiên, được theo dõi tới khi xong (B). (Outline nói "hạn": cần kiểm có nguồn không.)
5. Cái giá: tốn thời gian/công sức; phải viết cả khi sự cố đã xong (B).
6. ⚠ Không đổ lỗi ≠ không ai chịu trách nhiệm (owner cho việc sửa; hành vi cố ý gây hại là chuyện khác).
7. Nhịp "Khác với làng ở chỗ…": biên bản viết ra, chia sẻ rộng, việc sửa theo dõi đến khi xong.

## Tiêu chuẩn mùa 2 (season-2.md §2)
- Mỗi giải pháp → ít nhất **một nguồn hạng A** đã mở và đọc; nhịp "Khác với làng ở chỗ…" cũng có nguồn. **Tập này: nguyên lý có A, thực hành "blameless postmortem / owner / tracking" chỉ có B** — ghi rõ trong `research/sources.md` để fact-checker quyết (không hạ chuẩn ngầm).
- Kiểm ⚠ của tập này trong `outline-s2.md` (hàng 59 + "Ghi chú cho người viết").
- Độ dài: lệnh bible §6 nguyên văn ≤ 330 (đếm tay thường thấp hơn 20–30).
- Quy ước ẩn dụ: "dấu" = chữ ký số; "mã tóm tắt" = hash; "bảng" = cache; "hòm thư" = message queue; "thẻ tre" = rate limit; "số hiệu" chỉ cho idempotency key; tiếng mõ chỉ là tín hiệu chuyển phần Engineering. "Biên bản" = tờ giấy ghi sau họp (không phải "sổ" — cuốn sổ là database).

## Ngoài phạm vi
Tên công ty/sản phẩm, sự cố thật cụ thể; mẫu biên bản chi tiết từng mục; kỹ thuật phân tích nguyên nhân gốc (5 Whys, fault tree…); con số "bao nhiêu % tổ chức/sự cố"; chaos engineering (ds60); incident commander (ds58).

## Ràng buộc
- Nội dung kinh nghiệm cần ẩn danh? không (truyện hư cấu)
- Nội dung bảo mật? không
- Series / tập liên quan: ds29 (sổ trực, đánh trống — nhắc bằng hình), ds53 (quả cân mới), ds58 (đêm ai cũng chạy đi sửa — teaser dẫn sang), ds60 (tập sau)

## Ghi chú sau research (2026-11-01)
- **Nguồn:** A cho nguyên lý (S4 Reason BMJ 2000; S5 IOM 2000 — đều y khoa; S6 NIST SP 800-61r3 cho "lessons learned" sau sự cố). **Không có A** cho cụm "blameless postmortem", "owner/priority/tracking" (chỉ Google, B).
- **"Hạn" không có nguồn** (không nguồn nào đã đọc nói deadline cho action item). Phần Engineering chỉ nói "chủ + ưu tiên + theo dõi"; "hạn" chỉ xuất hiện như chi tiết truyện (ASSUMPTION).
- Không nói "không bao giờ phạt": S5 tr. 56 / S4 cho phép xử riêng hành vi cố ý gây hại.
- Không nêu kết quả "blameless → tin cậy hơn" như sự thật chung (chỉ là tự báo cáo của Google).
- "Phạt một người thì lần sau cả làng giấu": câu kết (OPINION của series), vế "cả làng giấu" là hình ảnh, không phải số liệu; nói "dễ giấu" ở phần FACT.
- "Khác với làng": khuyến nghị K1 (notes §4).
