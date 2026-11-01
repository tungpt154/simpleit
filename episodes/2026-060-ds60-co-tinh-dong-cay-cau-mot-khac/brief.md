# Brief — Cố tình đóng cây cầu một khắc

- **ID:** 2026-060-ds60-co-tinh-dong-cay-cau-mot-khac
- **Series:** Chuyện làng Đình Sinh — mùa 2, tập 60/60, **kết mùa** (xem `series/dinh-sinh/bible.md`, `series/dinh-sinh/season-2.md`, `series/dinh-sinh/outline-s2.md` hàng 60)
- **Pillar:** SYS
- **Format:** series (explainer dạng truyện ẩn dụ)
- **Level:** intermediate
- **Primary language:** vi
- **Languages:** vi (bản EN tạm dừng)
- **Độ dài mục tiêu:** 70–90s

## Ý chính (1 câu)
> Sau khi xem, người xem hiểu: chaos engineering (kỹ thuật hỗn loạn có kiểm soát) không phải phá bừa mà là một thí nghiệm — có số đo "bình thường" (steady state), có giả thuyết rằng nó sẽ giữ nguyên khi có sự cố, giới hạn tác động nhỏ (blast radius), nên có điều kiện dừng, rồi ghi lại chỗ hỏng để sửa; đổi lại tốn công và có rủi ro thật nên phải kiểm soát.

## Khán giả
Người không học IT lẫn kỹ sư mới vào nghề. Không bắt buộc đã xem các tập trước; người đã xem cả mùa sẽ nhận ra các lệ cũ (giờ hẹn, gửi lại có giãn cách, cầu dao, cách bán khi đường đứt) được đem ra thử thật.

## Ví dụ thực tế mở đầu
Cụ Bá chọn một ngày, báo trước cả vùng, cố tình đóng cây cầu sang làng Chài **một khắc**; có người đứng sẵn mở lại ngay nếu chợ bắt đầu ùn. Làng xem các lệ đã đặt có chạy thật không. (Chuyện làng — `ASSUMPTION`.)

## Khẳng định dự kiến (cần researcher kiểm chứng)
1. Chaos engineering là kỷ luật thử nghiệm trên một hệ thống để xây niềm tin rằng nó chịu nổi điều kiện xấu (Basiri et al., IEEE Software 2016; principlesofchaos.org).
2. Thí nghiệm gồm: định nghĩa steady state (số đo đầu ra bình thường) → giả thuyết rằng steady state giữ nguyên → đưa vào biến số giống sự kiện thật → tìm sự khác biệt để bác bỏ giả thuyết.
3. Giữ blast radius nhỏ; nên có điều kiện dừng; có cách khôi phục.
4. Kết quả: hoặc thêm niềm tin, hoặc tìm ra chỗ yếu để sửa.
5. ⚠ Không phải phá bừa: có giả thuyết, có số đo, có giới hạn, có điều kiện dừng.
6. Nhịp "Khác với làng ở chỗ…": hệ thống đổi liên tục nên niềm tin vào kết quả thí nghiệm cũ giảm dần → phải chạy lại, về sau tự động hoá (làng chỉ thử một ngày).
7. Cái giá: tốn công, có rủi ro thật (phải kiểm soát).

## Tiêu chuẩn mùa 2 (season-2.md §2)
- Mỗi giải pháp → ít nhất **một nguồn hạng A** đã mở và đọc; nhịp "Khác với làng ở chỗ…" cũng có nguồn.
- Kiểm ⚠ của tập này trong `outline-s2.md` (hàng 60 + "Ghi chú cho người viết": "chaos engineering có kiểm soát, không phá bừa").
- Độ dài: lệnh bible §6 nguyên văn ≤ 330 (đếm tay thường thấp hơn 20–30).
- Quy ước ẩn dụ: "dấu" = chữ ký số; "mã tóm tắt" = hash; "bảng" = cache; "hòm thư" = message queue; "thẻ tre" = rate limit; "số hiệu" chỉ cho idempotency key; tiếng mõ chỉ là tín hiệu chuyển phần Engineering.
- Mốc dân số chương IV (season-2 §3): ds60 ≈ 20.000, không đi lùi.

## Ngoài phạm vi
Tên công cụ/sản phẩm chaos cụ thể (Chaos Monkey…), tên công ty, con số tỉ lệ/ngưỡng khuyến nghị, hướng dẫn chạy thí nghiệm từng bước trên hệ thống thật, game day như một thực hành riêng, so sánh với penetration testing/red team.

## Ràng buộc
- Nội dung kinh nghiệm cần ẩn danh? không
- Nội dung bảo mật? không (vận hành & độ tin cậy; nói ở mức khái niệm)
- Series / tập liên quan: ds05 (giờ hẹn), ds06–08 (gửi lại, giãn cách), ds13 (cách bán khi đường đứt), ds23 (cầu dao) — nhắc bằng hình; ds29 (bắt mạch/đánh trống, nếu cần làm số đo); ds53 (canary — thử nhỏ trước), ds59 (teaser: "sao không tự tạo chuyện nhỏ?").
- **Kết mùa:** chủ series **chưa quyết** có teaser "Mùa 3" hay không (season-2 §6) → **không** viết teaser mùa 3; nhịp cuối là một dòng kết mùa trung tính (nhìn lại từ một làng đến năm làng). Teaser cần chủ series quyết.

## Ghi chú sau research (2026-11-01)
- Nguồn đã mở: bài gốc Basiri et al. (IEEE Software 2016), principlesofchaos.org, AWS Well-Architected REL12-BP04/BP05, AWS FIS stop conditions. Không có nguồn trung lập nào ngoài hai phía (tác giả thuật ngữ, tài liệu AWS) — fact-checker quyết xếp hạng (xem `research/sources.md`).
- "Điều kiện dừng" là hướng dẫn của AWS (S3, S4) + ý "kết thúc sớm" trong bài gốc (S1); **không** phải một phần của định nghĩa chaos engineering → trong lời đọc dùng "nên có".
- "Chaos engineering ưa chạy ở production" (S2) nhưng AWS khuyến nghị thử ở môi trường không-production trước (S3) → không nói tuyệt đối nơi chạy.
- "Báo trước" là việc báo các bên liên quan (S3, S5), không có nghĩa mỗi lần chạy tự động đều báo.
- Thí nghiệm **xây niềm tin**, không chứng minh hệ thống an toàn (S1, S2).
