# Brief — Đêm ai cũng chạy đi sửa

- **ID:** 2026-058-ds58-dem-ai-cung-chay-di-sua
- **Series:** Chuyện làng Đình Sinh — mùa 2, tập 58/60, chương IV (vận hành & phát hành). Xem `series/dinh-sinh/bible.md`, `series/dinh-sinh/season-2.md`, `series/dinh-sinh/outline-s2.md` hàng 58.
- **Pillar:** SYS (vận hành hệ thống; cùng pillar với ds29, ds30). Lý do không chọn SEC: tập dạy cách *tổ chức* ứng phó sự cố nói chung (ứng phó khẩn cấp, vận hành), không phải kỹ thuật an ninh; nguồn NIST SP 800-61r3 chỉ bàn sự cố an ninh mạng — xem `research/notes.md` §5.
- **Format:** series (explainer dạng truyện ẩn dụ)
- **Level:** beginner
- **Primary language:** vi
- **Languages:** vi (bản EN tạm dừng)
- **Độ dài mục tiêu:** 70–90s

## Ý chính (1 câu)
> Sau khi xem, người xem hiểu: khi có sự cố, mười người cùng chạy đi sửa mà không ai điều phối thì càng rối; ứng phó sự cố (incident response) có tổ chức nghĩa là một người chỉ huy (incident commander, mượn từ Incident Command System của hệ thống NIMS), mỗi người chỉ nghe một người, có người lo báo tin, có người ghi lại việc đã làm, có người trực tiếp xử lý; ưu tiên chặn thiệt hại lan ra trước, tìm nguyên nhân gốc sau; đổi lại phải định vai, giao quyền và tập từ trước.

## Khán giả
Người không học IT lẫn kỹ sư mới vào nghề. Không bắt buộc đã xem các tập trước (nhắc ds29: anh Tuần, trống báo; ds57: lời hứa giao hàng trong ngày — bằng hình, không giảng lại).

## Ví dụ thực tế mở đầu
Nối thẳng mầm tập ds57: một đêm giao trễ hàng loạt; cả làng chạy ra, mỗi người sửa một kiểu — người bảo đóng cửa kho, người bảo mở; các làng không ai được báo.

## Khẳng định dự kiến (cần researcher kiểm chứng)
1. Khi nhiều người ứng phó cùng lúc mà không có điều phối thì lệnh chồng chéo; ICS/NIMS đặt nguyên tắc "unity of command" (mỗi người chỉ báo cáo cho một người) để giảm nhầm lẫn do lệnh mâu thuẫn.
2. Vai incident commander có nguồn gốc từ ICS/NIMS (FEMA); NIST SP 800-61r3 **không** mô tả vai này (chỉ nói "incident lead" ở mức "consider") — outline ⚠ 58.
3. Phân vai: chỉ huy; người lo báo tin/điều phối với bên ngoài; người ghi lại việc đã làm; người trực tiếp xử lý (operations).
4. Chặn thiệt hại lan ra (containment) là việc ưu tiên sớm; tìm nguyên nhân gốc đi sau/đi kèm — đây là *ưu tiên*, không phải "không điều tra".
5. Cái giá: phải định vai và giao quyền từ trước (NIST GV.RR), phải tập (NIST ID.IM-02; NIMS).
6. Khác với làng: sự cố lớn thì người chỉ huy lo điều phối, không tự tay sửa; sự cố nhỏ một người có thể giữ nhiều vai.

## Tiêu chuẩn mùa 2 (season-2.md §2)
- Mỗi giải pháp → ít nhất **một nguồn hạng A** đã mở và đọc; nhịp "Khác với làng ở chỗ…" cũng có nguồn. Hạng B (Google SRE Book) chỉ bổ trợ; nếu chỉ có B thì ghi rõ để fact-checker quyết.
- Kiểm ⚠ 58 trong `outline-s2.md` ("NIST SP 800-61r3 không mô tả vai incident commander — dùng NIMS/ICS").
- Độ dài: lệnh bible §6 nguyên văn ≤ 330.
- Quy ước ẩn dụ: "dấu" = chữ ký số; "mã tóm tắt" = hash; "bảng" = cache; "hòm thư" = message queue; "tráp thư" = thư được TLS bảo vệ; "thẻ bài" = xác thực; "thẻ tre" = rate limit; "số hiệu" chỉ cho idempotency key; "người lạ" = kẻ gian; tiếng mõ chỉ là tín hiệu chuyển phần Engineering. Trống báo của anh Tuần = alerting (ds29).

## Ngoài phạm vi
Sự cố an ninh cụ thể và kỹ thuật điều tra số (forensics); tên công ty/sản phẩm/công cụ ứng phó; con số thời gian khôi phục; postmortem (ds59); diễn tập có chủ đích (ds60); toàn bộ cấu trúc ICS (Planning/Logistics/Finance, Unified Command… chỉ nhắc vai cần để hiểu).

## Ràng buộc
- Nội dung kinh nghiệm cần ẩn danh? không (truyện hư cấu; không kể sự cố có thật)
- Nội dung bảo mật? có — chỉ ở mức phòng thủ/ứng phó; không nêu cách tấn công
- Series / tập liên quan: ds29 (trống báo, sổ trực), ds30 (bản sao), ds57 (mầm tập), ds59 (teaser), ds13, ds27
