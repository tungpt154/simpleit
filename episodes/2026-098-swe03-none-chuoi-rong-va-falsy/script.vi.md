# SWE-03 · None, chuỗi rỗng và giá trị falsy

**Ý chính:** khi chuỗi rỗng là lựa chọn hợp lệ, chỉ dùng mặc định nếu cài đặt là `None`.

| # | Thời điểm | VO (lời đọc) | On-screen (chữ/code) | Nhãn |
|---|---|---|---|---|
| 1 | Theo VO | Bạn xóa lời chào để nó biến mất. Vừa lưu xong, chữ Xin chào lại hiện ra. Bạn đoán vì sao? | Xóa lời chào, nó lại hiện? / Để trống / Xin chào / Ví dụ giả định | ASSUMPTION · D1 |
| 2 | Theo VO | Trong ví dụ này, None nghĩa là chưa đặt lời chào, nên dùng câu mặc định. Chuỗi rỗng nghĩa là bạn đã chọn để trống. | Cài đặt lời chào / None · Chưa đặt / Chuỗi rỗng · Để trống | ASSUMPTION · D1 |
| 3 | Theo VO | Hàm cũ kiểm tra theo kiểu: nếu giá trị được xem là sai, dùng câu mặc định. Thế là nó thay cả chuỗi rỗng bằng Xin chào. | Vì sao lại hiện? / Nguyên hàm old_title / Khi title là chuỗi rỗng / Xin chào | FACT · S1 · S2 · D1 |
| 4 | Theo VO | Trong Python, cả ba giá trị trên bảng đều cho kết quả sai khi thử đúng sai. Chúng có cùng kết quả kiểm tra dù ý nghĩa khác nhau. | Cùng kết quả khi thử đúng sai / bool(None), bool(''), bool(0) với output False / falsy | FACT · S1 · D1 |
| 5 | Theo VO | Muốn giữ lựa chọn để trống? Chỉ kiểm tra trường hợp chưa đặt. Hàm dùng câu mặc định khi điều kiện này khớp. Các chuỗi được trả về nguyên vẹn. | Kiểm tra đúng None / Nguyên hàm new_title | FACT · S3 · S4 · D1 |
| 6 | Theo VO | Chạy lại nhé. Nếu bạn chưa đặt lời chào, vẫn thấy Xin chào. Nếu đã chọn để trống, lời chào biến mất như mong muốn. | Chạy lại / None → Xin chào / Chuỗi rỗng → Để trống | FACT trong ví dụ · D1 |
| 7 | Theo VO | Khi giá trị rỗng vẫn hợp lệ, hãy kiểm tra đúng điều kiện thiếu dữ liệu của bạn. Với ví dụ này, điều kiện đó là None. | Rỗng vẫn có thể hợp lệ / Trong ví dụ này: is None | FACT có điều kiện · S4 · D1 |
