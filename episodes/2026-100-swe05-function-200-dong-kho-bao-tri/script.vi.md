# SWE-05 · Vì sao function 200 dòng khó bảo trì?

**Ý chính:** tách theo công việc có ý nghĩa và chạy lại những ca đã biết để kiểm tra đầu ra.

| # | Thời điểm | VO (lời đọc) | On-screen (chữ/code) | Nhãn |
|---|---|---|---|---|
| 1 | Theo VO | Sếp nhờ đổi cách trình bày báo cáo. Bạn mở ra, thấy một hàm 200 dòng làm đủ việc. Nên sửa ở đâu? Ví dụ giả định nhé. | Hàm 200 dòng, sửa ở đâu? / Đổi cách trình bày / Ví dụ giả định | ASSUMPTION · D1 |
| 2 | Theo VO | Đây là bản rút gọn. Cùng một hàm vừa làm sạch tên, vừa tính tổng số món, vừa ghép thành dòng báo cáo. | Một hàm, nhiều việc / nguyên hàm before / Làm sạch tên / Tính số món / Trình bày | FACT · D1 |
| 3 | Theo VO | Muốn đổi câu chữ, bạn phải tìm đoạn trình bày giữa các bước kia. Theo mình, số dòng là dấu hiệu để xem lại. Hãy nhìn vào các việc đang bị trộn với nhau. | Sửa câu chữ ở đâu? / làm nổi dòng return của before | FACT trong ví dụ · OPINION |
| 4 | Theo VO | Thử tách mỗi phần có việc riêng thành một hàm có tên rõ. Hàm xuất chỉ còn gọi các bước theo thứ tự cũ. | Tách theo công việc / nguyên hàm after / clean_names / count_items / format_report | FACT · S1 · D1 |
| 5 | Theo VO | Giờ muốn sửa cách hiển thị thì tìm hàm trình bày. Muốn kiểm tra cách tính tổng, gọi riêng hàm tính, khỏi tạo dòng báo cáo. | Kiểm tra riêng phép tính / count_items(orders) → kết quả chạy thật | FACT · S2 · D1 |
| 6 | Theo VO | Mình chạy bản trước và sau với cùng dữ liệu. Trong những ca đã thử, đầu ra khớp. Đây là bước kiểm xem việc tách có đổi hành vi không. | Cùng dữ liệu thử / Trước và Sau cùng kết quả chạy thật | FACT · S2 · D1 |
| 7 | Theo VO | Theo mình, khi sửa một hàm dài, thử hỏi phần nào có lý do thay đổi riêng. Tách phần đó, đặt tên theo việc nó làm, rồi chạy lại các ca kiểm tra. | Tách theo công việc / Chạy lại ca kiểm tra | OPINION / khuyến nghị theo ví dụ · S1 · S2 |
