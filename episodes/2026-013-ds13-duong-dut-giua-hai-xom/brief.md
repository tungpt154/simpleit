# Brief — Đường đứt giữa hai xóm

- **ID:** 2026-013-ds13-duong-dut-giua-hai-xom
- **Series:** Chuyện làng Đình Sinh — tập 13/30
- **Pillar:** SYS
- **Format:** series (explainer dạng truyện ẩn dụ)
- **Level:** intermediate
- **Primary language:** vi
- **Languages:** vi, en
- **Độ dài mục tiêu:** 80–90s

## Ý chính (1 câu)
> Sau khi xem, người xem hiểu: khi mạng bị chia cắt (partition), hệ thống không thể vừa luôn trả lời vừa luôn nhất quán — phải chọn, và có thể chọn khác nhau cho từng loại việc; CAP chỉ nói về lúc có partition, còn "chọn 2 trong 3" là cách hiểu dễ sai.

## Khán giả
Người không học IT lẫn kỹ sư từng nghe "CAP: chọn 2 trong 3". Nối tiếp tập 12.

## Ví dụ thực tế mở đầu
Đường giữa xóm Đông (kho gạo) và xóm Chợ (quầy bà Hai) bị nước cắt: bán tiếp thì có thể bán quá số gạo trong kho, ngừng bán thì dân đói chờ.

## Khẳng định dự kiến (cần researcher kiểm chứng)
1. Khi có partition, nếu một bên vẫn nhận cập nhật thì hai bên lệch (mất C); nếu giữ C thì một bên phải hành xử như không sẵn sàng (mất A). [S1][S3]
2. C trong CAP = linearizability, không phải C của ACID; A = mọi node không hỏng đều phải trả lời. [S2]
3. "2 trong 3" gây hiểu sai; partition không phải thứ ta chọn bỏ; khi không có partition, CAP không ép phải bỏ C hay A (dù nhiều hệ thống vẫn nới C vì độ trễ). [S1][S2]
4. Có thể chọn khác nhau theo từng thao tác/dữ liệu; partition mode có thể giới hạn thao tác (ATM giới hạn rút tiền), sau đó khôi phục và bù sai sót. [S1]
5. Không có khái niệm partition "toàn cục"; phát hiện partition dựa trên giới hạn thời gian do người thiết kế đặt. [S1]

## Ngoài phạm vi
PACELC, các mô hình nhất quán khác, CRDT, chi tiết quá trình merge. Không gắn nhãn "CP/AP" cho sản phẩm cụ thể.

## Ràng buộc
- Nội dung kinh nghiệm cần ẩn danh? không
- Nội dung bảo mật? không
- Series / tập liên quan: tập 12, tập 14
