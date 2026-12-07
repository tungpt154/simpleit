# SWE-06 · Early Return giúp code dễ đọc thế nào?

**Ý chính:** đưa các điều kiện dừng lên đầu giúp giảm lồng nhau trong ví dụ này. Mỗi điều kiện đi kèm kết quả và nhánh có thể đăng ký nằm ở dòng cuối.

| # | Thời điểm | VO (lời đọc) | On-screen (chữ/code) | Nhãn |
|---|---|---|---|---|
| 1 | Theo VO | Lớp còn chỗ, nhưng đã đóng đăng ký. Hàm trả lời gì? Thử đọc ví dụ giả định này nhé. | Còn chỗ, nhưng đã đóng / Kết quả nào? / Ví dụ giả định | ASSUMPTION · D1 |
| 2 | Theo VO | Ở bản đầu, điều kiện còn chỗ nằm bên trong điều kiện đang mở. Muốn đọc tới nhánh có thể đăng ký, bạn đi qua hai tầng kiểm tra. | Hai tầng kiểm tra / nguyên hàm nested / nhấn hai if rồi return OK | FACT · S2 · D1 |
| 3 | Theo VO | Đổi cách viết. Nếu đăng ký đã đóng, trả kết quả ngay. Lần gọi hàm kết thúc ở đó, nên nó bỏ qua bước kiểm tra số chỗ. | Đã đóng? Trả về ngay / nguyên hàm guarded, nhấn not opened và return CLOSED / Early return · trả về sớm | FACT · S1 · S3 · D1 |
| 4 | Theo VO | Nếu vẫn mở mà hết chỗ, trả kết quả hết chỗ. Qua cả hai bước, dòng cuối báo có thể đăng ký. Dòng này bớt thụt vào. | Hết chỗ? Trả về / nguyên hàm guarded, nhấn seats và return FULL rồi return OK | FACT · S1 · S2 · D1 |
| 5 | Theo VO | Chạy thử bản trước và sau. Với lớp đang mở, hết chỗ vẫn báo hết chỗ, còn chỗ vẫn báo có thể đăng ký. | Cùng kết quả / trạng thái hai ca đang mở, lấy từ lần chạy | FACT · D1 |
| 6 | Theo VO | Quay lại câu đầu. Đã đóng thì báo đã đóng. Ngay cả khi lớp cũng hết chỗ, kết quả vẫn vậy, vì điều kiện đóng được kiểm tra trước. | Ca mở đầu và ca vừa đóng vừa hết chỗ / cùng CLOSED từ demo / Kiểm tra đóng trước | FACT · D1 |
| 7 | Theo VO | Trong ví dụ này, hai điều kiện nằm cùng cấp. Mỗi điều kiện dừng đi kèm kết quả, còn dòng cuối dành cho ca hợp lệ. Nhìn từ trên xuống dễ hiểu hơn. | Giảm độ lồng nhau / Dễ đọc hơn | FACT · S1–S3 · D1 |
| 8 | Theo VO | Ít tầng lồng giúp luồng xử lý bớt phức tạp. Khi sửa hay thêm điều kiện dừng, theo mình, để chúng cùng một chỗ sẽ dễ bảo trì hơn. Nhớ kiểm lại thứ tự ưu tiên. | Giảm độ phức tạp khi đọc luồng / Dễ bảo trì và mở rộng / Giữ thứ tự ưu tiên | OPINION · S1 · S3 · S4 · D1 |
| 9 | Theo VO | Trả về sớm còn giúp bỏ qua phần xử lý phía sau. Ví dụ, khi lớp đã đóng, hàm bỏ qua phép kiểm tra số chỗ. | Bỏ qua phần không cần chạy / nhấn CLOSED và đoạn kiểm số chỗ | FACT · S1–S3 · D1 |
| 10 | Theo VO | Theo mình, nên trả về sớm khi đầu vào sai, người dùng thiếu quyền, hoặc trạng thái chưa cho phép làm tiếp. Ví dụ, lớp đã đóng đăng ký. | Đầu vào không hợp lệ / Thiếu quyền / Trạng thái chưa phù hợp | OPINION · S1 · S3 · S4 · D1 |
| 11 | Theo VO | Cách này cũng hợp với trường hợp biên có kết quả riêng, hoặc hàm có nhiều điều kiện buộc phải dừng. Hãy kiểm cả ca có nhiều lý do cùng đúng. | Trường hợp biên / Nhiều điều kiện buộc dừng | OPINION · S1 · S3 · S4 · D1 |
| 12 | Theo VO | Quá nhiều điểm trả về rải rác có thể làm luồng khó theo dõi. Nếu đã mở tệp hay giữ khóa, hãy bảo đảm tài nguyên được giải phóng trên mọi đường thoát. | Điểm trả về rải rác / Dọn tài nguyên trên mọi đường thoát | OPINION · S1 · S3 · S4 · D1 |
