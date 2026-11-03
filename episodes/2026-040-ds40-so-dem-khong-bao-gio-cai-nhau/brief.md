# Brief — Sổ đếm không bao giờ cãi nhau

- **ID:** 2026-040-ds40-so-dem-khong-bao-gio-cai-nhau
- **Series:** Chuyện làng Đình Sinh — mùa 2, tập 40/60 (xem `series/dinh-sinh/bible.md`, `series/dinh-sinh/season-2.md`, `series/dinh-sinh/outline-s2.md` hàng 40)
- **Pillar:** SYS
- **Format:** series (explainer dạng truyện ẩn dụ)
- **Level:** beginner
- **Primary language:** vi
- **Languages:** vi (bản EN tạm dừng)
- **Độ dài mục tiêu:** 70–90s

## Ý chính (1 câu)
> Sau khi xem, người xem hiểu: CRDT là kiểu dữ liệu được thiết kế để các bản sao ghi độc lập rồi gộp lại luôn hội tụ về cùng kết quả, không cần phối hợp — ví dụ bộ đếm mỗi bên một ô; nhưng chỉ hợp với một số kiểu dữ liệu và KHÔNG giữ được ràng buộc toàn cục như 'không bán quá số trong kho'.

## Khán giả
Người không học IT lẫn kỹ sư mới vào nghề. Không bắt buộc đã xem các tập trước.

## Ví dụ thực tế mở đầu
Đếm số bao gạo bán ra ở cả năm xóm: mỗi xóm sửa chung một con số → lệch khi gộp.

## Khẳng định dự kiến (cần researcher kiểm chứng)
1. CRDT (Conflict-free Replicated Data Type): các bản sao cập nhật độc lập, gộp theo phép toán giao hoán, kết hợp, luỹ đẳng → hội tụ (strong eventual consistency) (Shapiro et al. 2011).
2. G-Counter: mỗi replica một ô chỉ tăng; gộp = lấy max từng ô; giá trị = tổng các ô.
3. PN-Counter: hai G-Counter (tăng, giảm) để hỗ trợ trừ.
4. CRDT không đảm bảo các bất biến toàn cục (vd. số dư không âm, không bán quá kho) nếu không có phối hợp.
5. Cái giá: chỉ một số kiểu dữ liệu; tốn chỗ theo số replica.

## Tiêu chuẩn mùa 2 (season-2.md §2)
- Mỗi giải pháp → ít nhất **một nguồn hạng A** đã mở và đọc; nhịp "Khác với làng ở chỗ…" cũng có nguồn.
- Kiểm các ⚠ của tập này trong `outline-s2.md` (hàng 40 + "Ghi chú cho người viết").
- Độ dài: lệnh bible §6 nguyên văn ≤ 330 (đếm tay thường thấp hơn 20–30).
- Quy ước ẩn dụ: "dấu" = chữ ký số; "mã tóm tắt" = hash; "bảng" = cache; "hòm thư" = message queue; "tráp thư" = thư được TLS bảo vệ; "thẻ bài" = xác thực; "thẻ tre" = rate limit; "người lạ" = kẻ gian; tiếng mõ chỉ là tín hiệu chuyển phần Engineering.

## Ngoài phạm vi
Các loại CRDT phức tạp (sequence, map), sản phẩm cụ thể.

## Ràng buộc
- Nội dung kinh nghiệm cần ẩn danh? không
- Nội dung bảo mật? không
- Series / tập liên quan: ds39 (xung đột ghi), ds41 (sổ chỉ ghi thêm)

## Ghi chú sau research (2026-11-01)
- KĐ4 thu hẹp: **bộ đếm này** không giữ được luật kiểu "không vượt kho / không âm" nếu không phối hợp (G-Counter cũng đủ để vượt — không ngụ ý "chỉ khi có trừ mới hỏng"). Không nói "CRDT không giữ được luật nào" (có bất biến giữ được không cần phối hợp; Bounded Counter chia trước phần bán).
- "Không bao giờ cãi nhau" = không có xung đột phải phân xử; **không** phải lúc nào cũng cùng số — các sổ tạm lệch tới khi nhận đủ thư.
- Ba tính chất giao hoán/kết hợp/luỹ đẳng là của kiểu gộp trạng thái; hội tụ khi mọi lần ghi tới mọi bản.
- PN-Counter: giải thích vì sao không trừ thẳng vào ô (gộp bằng max làm mất lần trừ).
- Cái giá: "không phải kiểu dữ liệu nào, luật nào cũng gộp tự động được"; mỗi bản một ô, phải biết trước có những bản nào.
- "Khác với làng": khuyến nghị K1 (research/notes.md). Tên G-Counter/PN-Counter dẫn S2/S3, không phải S1.
