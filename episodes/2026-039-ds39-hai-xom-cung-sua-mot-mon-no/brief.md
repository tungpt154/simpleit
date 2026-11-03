# Brief — Hai làng cùng sửa một món nợ

- **ID:** 2026-039-ds39-hai-lang-cung-sua-mot-mon-no
- **Series:** Chuyện làng Đình Sinh — mùa 2, tập 39/60 (xem `series/dinh-sinh/bible.md`, `series/dinh-sinh/season-2.md`, `series/dinh-sinh/outline-s2.md` hàng 39)
- **Pillar:** SYS
- **Format:** series (explainer dạng truyện ẩn dụ)
- **Level:** beginner
- **Primary language:** vi
- **Languages:** vi (bản EN tạm dừng)
- **Độ dài mục tiêu:** 70–90s

## Ý chính (1 câu)
> Sau khi xem, người xem hiểu: khi hai nơi đều được phép ghi (multi-leader) và mất liên lạc, cả hai có thể sửa cùng một dữ liệu → xung đột ghi; 'ghi sau cùng thì thắng' (LWW) làm mất một lần sửa và lại phụ thuộc vào đồng hồ lệch; phải định trước cách phát hiện và gộp.

## Khán giả
Người không học IT lẫn kỹ sư mới vào nghề. Không bắt buộc đã xem các tập trước.

## Ví dụ thực tế mở đầu
Đường sang làng Chài ngập (nhắc ds13). Làng Chài và Đình Sinh được phép cùng ghi sổ nợ của chị Lái; cả hai sửa ô 'số dư': bên này 7 quan, bên kia 12 quan. Thông đường: hai số khác nhau.

## Khẳng định dự kiến (cần researcher kiểm chứng)
1. Multi-leader (multi-master) replication: nhiều node cùng nhận ghi và đồng bộ với nhau, có thể bất đồng bộ.
2. Khi hai node sửa cùng một mục một cách đồng thời → write conflict, phát hiện khi đồng bộ.
3. Last-write-wins (LWW) chọn bản có timestamp lớn nhất, làm mất các lần ghi khác; timestamp có thể sai do clock skew.
4. Cách khác: giữ nhiều phiên bản (siblings) cho ứng dụng/người gộp; hoặc thủ tục gộp theo ứng dụng (Bayou: dependency check + merge procedure).
5. Khác split brain (ds12): ở đây cố ý cho nhiều nơi ghi; ở split brain là lỗi khi hai bên cùng tưởng mình là nơi ghi duy nhất.

## Tiêu chuẩn mùa 2 (season-2.md §2)
- Mỗi giải pháp → ít nhất **một nguồn hạng A** đã mở và đọc; nhịp "Khác với làng ở chỗ…" cũng có nguồn.
- Kiểm các ⚠ của tập này trong `outline-s2.md` (hàng 39 + "Ghi chú cho người viết").
- Độ dài: lệnh bible §6 nguyên văn ≤ 330 (đếm tay thường thấp hơn 20–30).
- Quy ước ẩn dụ: "dấu" = chữ ký số; "mã tóm tắt" = hash; "bảng" = cache; "hòm thư" = message queue; "tráp thư" = thư được TLS bảo vệ; "thẻ bài" = xác thực; "thẻ tre" = rate limit; "người lạ" = kẻ gian; tiếng mõ chỉ là tín hiệu chuyển phần Engineering.

## Ngoài phạm vi
So sánh sản phẩm CSDL; chi tiết thuật toán đồng bộ.

## Ràng buộc
- Nội dung kinh nghiệm cần ẩn danh? không
- Nội dung bảo mật? không
- Series / tập liên quan: ds12 (split brain), ds13 (CAP, đường đứt), ds37 (trống lệch), ds40 (CRDT)

## Ghi chú sau research (2026-11-01)
- **Cả 7 lẫn 12 đều sai**: nợ gốc 10 (minh hoạ), trả 3, vay thêm 2 → đúng là 9; chỉ gộp đúng nếu biết số gốc và từng thay đổi. Chốt rõ nợ gốc và lý do mỗi bên sửa.
- Multi-leader = "mỗi nơi ghi trước, báo nhau sau"; **không** định nghĩa là "đứt đường vẫn ghi được" như tính chất chung.
- LWW so mốc giờ, nhưng không phải hệ nào cũng chọn bản thắng theo giờ.
- Nhiều xung đột gộp tự động theo luật ứng dụng (Bayou); chỉ cần người khi không tự gộp được.
- Câu kết: "sẽ có lúc ghi khác nhau" (bớt tuyệt đối).
- Hình: ds12 = hai người giành **một** sổ chính; ds39 = **hai** sổ, sổ nào cũng được ghi.
- "Khác với làng": khuyến nghị K1, giữ chữ "thường". Không số liệu tỉ lệ xung đột. Không gọi Cassandra là multi-leader.
