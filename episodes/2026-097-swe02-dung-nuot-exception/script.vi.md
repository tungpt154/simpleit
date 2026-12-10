# SWE-02 · Vì sao không nên `except` rồi bỏ qua exception?

**Ý chính:** lỗi ghi báo cáo vẫn tồn tại dù chương trình đã bắt và bỏ qua nó.

| # | Thời điểm | VO (lời đọc) | On-screen (chữ/code) | Nhãn |
|---|---|---|---|---|
| 1 | Theo VO | Màn hình báo đã xuất báo cáo. Nhưng tệp đâu rồi? Xem thử một tình huống giả định trong Python. | Báo thành công / Tệp chưa được tạo / Đã xuất báo cáo / Ví dụ giả định | ASSUMPTION · D1 |
| 2 | Theo VO | Tác vụ cần ghi một tệp báo cáo. Lần này, mình mô phỏng việc thiếu quyền ghi. Hàm ghi phát sinh lỗi ngay trước khi tạo tệp. | Ghi báo cáo / PermissionError / Không có quyền ghi / Ví dụ giả định | ASSUMPTION · S2 · D1 |
| 3 | Theo VO | Chương trình bắt lỗi ở đây. Bên trong khối xử lý chỉ có một dòng, và dòng đó chẳng làm gì. Thế là chương trình chạy tiếp đến lệnh in thông báo thành công. | Lỗi bị bỏ qua / Trích hàm xuất / thân hàm export_bad / Đã xuất báo cáo | FACT · S1 · S3 · D1 |
| 4 | Theo VO | Người chạy thấy báo thành công dù báo cáo chưa được tạo. Từ thông báo đó, họ cũng chẳng biết rằng sự cố nằm ở quyền ghi. | Cùng một lần chạy / Tác vụ báo thành công / Đã xuất báo cáo / Tệp chưa được tạo | FACT · D1 |
| 5 | Theo VO | Ở đây, hàm xuất không thể tự sửa quyền ghi. Bỏ khối bắt lỗi đi để lỗi truyền lên. Khi hàm ghi thất bại, dòng báo thành công bên dưới sẽ không chạy. | Để lỗi truyền lên / Trích hàm xuất / thân hàm export_fixed / PermissionError / Không có quyền ghi | FACT · S1 · S2 · D1 |
| 6 | Theo VO | Chạy lại khi ghi được tệp thì thông báo thành công mới xuất hiện. Nếu tầng gọi có thể báo lỗi cho người dùng hoặc chọn một cách xử lý phù hợp, đó là nơi để bắt lỗi. | Ghi được tệp / Đã xuất báo cáo / Tệp đã được tạo | FACT · S1 · D1 |
| 7 | Theo VO | Với việc bắt buộc như ghi báo cáo, hãy chỉ báo xong sau khi việc đó thực sự hoàn tất. | Báo xong sau khi ghi xong | FACT · khuyến nghị cho tình huống D1 |
