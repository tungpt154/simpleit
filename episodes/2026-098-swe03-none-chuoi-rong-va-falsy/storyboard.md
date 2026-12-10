# Storyboard · SWE-03

Công cụ Lemo Opuscar, Rhythm Game Show phóng tác dọc 1080×1920, 24 fps. Giọng Hải Đăng dài 47,68 giây trước khi dời nhịp. Bản dựng 54 giây trên lưới 120 BPM. Ba bộ màu phân biệt lượt đặt câu hỏi, thử giá trị và chạy lại.

| Cảnh | Mốc | Hình và hành động |
|---|---:|---|
| Hook | 00,0–05,5 | “Xóa lời chào, nó lại hiện?” ở trên. Thấy đủ hai thẻ “Để trống” và “Xin chào” ngay từ frame đầu. “Ví dụ giả định” phía dưới tiêu đề. Nhân vật dẫn chỉ vào kết quả. |
| Quy ước | 05,5–11,5 | Bảng “Cài đặt lời chào” có hai lựa chọn. `None` đi với “Chưa đặt”, `''` đi với “Để trống”. Thẻ thứ hai nảy khi lời đọc chuyển ý. |
| Hàm cũ | 11,5–20,0 | “Vì sao lại hiện?” và hàm `old_title` nguyên văn. Hiện giá trị `DEFAULT` từ demo. Sáng dòng `if not title:`, rồi hiện “Xin chào” từ lần chạy nhận chuỗi rỗng. |
| Phép thử | 20,0–28,0 | Trên bảng riêng “Cùng kết quả khi thử đúng sai”, lần lượt đóng dấu `False` cạnh `bool(None)`, `bool('')`, `bool(0)`. Các kết quả lấy từ demo. Sau khi cả ba đã hiện, nhãn `falsy` nảy ở giữa. |
| Hàm sửa | 28,0–35,5 | “Kiểm tra đúng None” và hàm `new_title` nguyên văn. Nhấn dòng kiểm tra định danh ở điểm lời đọc “Chỉ kiểm tra trường hợp chưa đặt”. |
| Chạy lại | 35,5–42,0 | Bảng “Chạy lại”. `None` dùng “Xin chào” như cũ. `''` giữ “Để trống” đúng như lựa chọn trong ví dụ. Hai kết quả lần lượt hiện. |
| Câu chốt | 42,0–50,0 | “Rỗng vẫn có thể hợp lệ”. Thẻ `is None` đi với nhãn “Trong ví dụ này”. Giữ thẻ sau khi lời đọc chấm dứt. |
| Outro | 50,0–54,0 | CTA cố định và nhãn “Giọng đọc tạo bằng TTS (AI)”. Phụ đề rời vẫn chứa lời outro. |

Các khung căn giữa x=540. Mảng nội dung trong x=180–900 và phụ đề ở phía trên y=1440. Không đưa mã tập vào video. Số `0` chỉ hiện ở bảng phép thử đúng/sai. Các kết quả không dựa riêng vào dấu hay màu.

## Metadata đăng bài (nháp)

- **Tiêu đề:** Vì sao Python gộp None, chuỗi rỗng và 0 khi thử đúng sai?
- **Mô tả:** Demo giả định về cài đặt lời chào. Khi để trống là lựa chọn hợp lệ, dùng `is None` nếu chỉ muốn lấy mặc định khi chưa đặt.
- **Hashtag:** #python #laptrinh #falsy #python3 #softwareengineering
