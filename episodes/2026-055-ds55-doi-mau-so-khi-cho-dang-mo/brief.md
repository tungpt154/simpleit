# Brief — Đổi mẫu sổ khi chợ đang mở

- **ID:** 2026-055-ds55-doi-mau-so-khi-cho-dang-mo
- **Series:** Chuyện làng Đình Sinh — mùa 2, tập 55/60, chương IV (vận hành thị trấn: phát hành & vận hành). Xem `series/dinh-sinh/bible.md`, `series/dinh-sinh/season-2.md`, `series/dinh-sinh/outline-s2.md` hàng 55
- **Pillar:** SYS
- **Format:** series (explainer dạng truyện ẩn dụ)
- **Level:** intermediate
- **Primary language:** vi
- **Languages:** vi (bản EN tạm dừng)
- **Độ dài mục tiêu:** 70–90s

## Ý chính (1 câu)
> Sau khi xem, người xem hiểu: đổi cấu trúc dữ liệu khi hệ thống đang chạy (zero-downtime schema migration) phải làm từng bước nhỏ, bước nào cũng dùng được cho cả bản chương trình cũ lẫn mới — thêm cấu trúc mới trước (expand), ghi cả hai nơi, chép dần dữ liệu cũ (backfill), chuyển sang đọc cấu trúc mới, bỏ cấu trúc cũ cuối cùng (contract); đổi lại nhiều bước, kéo dài, và bước bỏ cũ khó quay lại nhất.

## Khán giả
Người không học IT lẫn kỹ sư mới vào nghề. Không bắt buộc đã xem các tập trước (ds22 mẫu phiếu và ds54 hai dãy quầy chỉ nhắc bằng hình).

## Ví dụ thực tế mở đầu
Muốn tách ô "tên" trong sổ nợ thành "tên" + "làng" (cả vùng có người trùng tên), mà chợ không đóng được và hai dãy quầy (cũ, mới — ds54) vẫn cùng đọc, ghi một cuốn sổ.

## Khẳng định dự kiến (cần researcher kiểm chứng)
1. Đổi cấu trúc dữ liệu khi hệ thống chạy cần các bước nhỏ, tương thích ngược, để bản cũ và bản mới của chương trình cùng chạy được.
2. Trình tự expand → (ghi cả hai) → backfill → chuyển đọc → contract; thêm trước, bỏ sau.
3. Backfill: chép dữ liệu đã có sang cấu trúc mới, nên chia mẻ/chạy nền.
4. Cái giá: nhiều bước, kéo dài; giữ hai cấu trúc một thời gian; quên bước cuối thì có thể tệ hơn; bước bỏ cũ khó quay lại.
5. Khác với làng: trong cơ sở dữ liệu thật, một số lệnh đổi cấu trúc khoá hoặc chép lại cả bảng — tuỳ lệnh, tuỳ hệ thống (PostgreSQL ALTER TABLE chỉ minh hoạ mức khoá).

## Tiêu chuẩn mùa 2 (season-2.md §2)
- Mỗi giải pháp → ít nhất **một nguồn hạng A** đã mở và đọc; nhịp "Khác với làng ở chỗ…" cũng có nguồn.
- Kiểm các ⚠ của tập này trong `outline-s2.md` (hàng 55: "cần thêm nguồn A cho expand/contract" + "Ghi chú cho người viết").
- Độ dài: lệnh bible §6 nguyên văn ≤ 330 (đếm tay thường thấp hơn 20–30).
- Quy ước ẩn dụ: "dấu" = chữ ký số; "mã tóm tắt" = hash; "bảng" = cache; "hòm thư" = message queue; "tráp thư" = thư được TLS bảo vệ; "thẻ bài" = xác thực; "thẻ tre" = rate limit; "số hiệu" chỉ cho idempotency key; "sổ" = database; "ô" = cột (chi tiết truyện); tiếng mõ chỉ là tín hiệu chuyển phần Engineering.

## Ngoài phạm vi
Tên công cụ migration cụ thể (Flyway, Liquibase, gh-ost…), cú pháp SQL, đổi cấu trúc NoSQL, blue-green (ds54), feature flag (ds56), cơ chế riêng của một hãng (Oracle EBR), con số mẻ backfill / thời gian giữa các bước.

## Ràng buộc
- Nội dung kinh nghiệm cần ẩn danh? không
- Nội dung bảo mật? không
- Series / tập liên quan: ds22 (mẫu phiếu, backward compatibility — nhắc bằng hình), ds39–ds41 (sổ nợ chị Lái), ds54 (hai dãy quầy dùng chung sổ), ds56 (mầm tập sau: công tắc)

## Ghi chú sau research (2026-11-01)
- **Nguồn A cho expand/contract:** không có nguồn A dùng đúng tên; A phủ từng mảnh (S12, S13, S4, S5, S1–S3), B cho tên gọi và chuỗi đầy đủ (S8, S10, S11, S7, S6, S9). Chờ fact-checker quyết (xem `research/notes.md` §6 và `research/sources.md`).
- Không nói "expand/contract gồm N bước" (nguồn khác nhau 3/4/6/7 bước). Không nói "zero-downtime = không bao giờ khoá". Không nói "thêm cột luôn nhanh".
- Khác với làng: K1 (khoá / viết lại cả bảng, tuỳ lệnh, tuỳ hệ thống — S1–S4).
- Cái giá: nhiều bước, giữ hai cấu trúc, quên bước cuối thì tệ hơn (S8), bước bỏ cũ khó quay lại (S6, S10).
