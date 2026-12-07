# SWE-02 · Biên nhận xuất báo cáo

**Phong cách:** Dark Tech Keynote theo Lemo Opuscar. Một cửa sổ biên nhận cho biết tác vụ thành công trong lúc báo cáo vẫn chưa tồn tại. Sau khi nhìn luồng chạy đến dòng in, người xem thấy cùng thao tác thất bại được báo đúng và lần ghi được tệp có biên nhận đúng.

## Ba cấu trúc

1. **Lần theo biên nhận.** Mở bằng kết quả mâu thuẫn rồi lần ngược đến dòng đã nuốt lỗi. Chạy lại sau khi sửa và quay về cùng bố cục. **Chọn** vì người xem nhận ra hậu quả từ frame đầu và thấy bằng chứng khép vòng.
2. **Đọc code theo thời gian.** Hiện chương trình trước và theo lần lượt từng lệnh. Trình tự rõ nhưng người xem phải đọc code trước khi biết tác vụ gặp vấn đề gì.
3. **Hai phiên bản chạy song song.** So sánh trực tiếp nhưng phải giảm cỡ chữ để hai khối code đầy đủ nằm cạnh nhau trong khung dọc.

Tham chiếu cho đồ họa giải thích là [GitHub Primer · Blankslate](https://primer.style/product/components/blankslate/) để học cách để trạng thái trống nói rõ nội dung, và [Material Design · Motion](https://m2.material.io/design/motion/understanding-motion.html) để tham khảo cách giữ liên hệ giữa hai trạng thái giao diện qua chuyển động. Giao diện, nhịp, ký hiệu và âm thanh do tập tự dựng.

## Hình và nhịp

Xem bảng thời gian và cỡ khung trong [storyboard](../storyboard.md). Mở tĩnh, rọi một dải sáng mảnh trên biên nhận, kéo lùi vào thẻ ghi, đẩy ngắn vào cửa sổ lỗi, nối cùng hình từ biên nhận sang code, lặp lại vị trí cũ khi sửa, rồi thu cửa sổ về một thẻ. Cảnh đặc trưng là con trỏ dừng tại `pass`, sau đó nhảy qua tới dòng `print` và biên nhận bật ra bên dưới. Khung tiêu đề không bị kéo theo cửa sổ.

Nền xanh đen, lưới 48 px và ánh sáng trên tâm. Mint là màu của điểm dẫn mắt. Sắc đỏ chỉ đánh dấu lần ghi lỗi trước khi chạy thành công. Inter cho chữ tiếng Việt, JetBrains Mono cho code. Phụ đề Inter 40 trên thẻ tối ở phía dưới và dùng thời điểm từ giọng thật. Outro là thẻ CTA tĩnh sau chuyển cảnh.

## Âm thanh

Các mốc từ trong `timeline.json` quyết định điểm rơi hình và âm. Đầu mỗi cảnh là một tiếng gõ bảng ngắn. Tiếng ở hai lần ghi lỗi có phần âm bên trên lệch nhẹ, rồi gọn thành âm gõ một cao độ khi luồng ghi thành công. Các điểm dừng ở lệnh ghi, `pass` và dòng in có tiếng riêng; nốt thành công ngân sang phần chốt. Giữ khoảng nghỉ trước khi code sửa xuất hiện và trước outro. Giọng luôn ở trước âm nền, master khoảng −14 LUFS.

| Phần | Nền | Điểm nhấn |
|---|---|---|
| Hook và lỗi ghi | Âm trầm rất nhẹ, đứt ở chỗ ngắt câu | Tiếng cửa sổ mở, nhịp lỗi lệch nhẹ |
| Code trước và biên nhận | Các tiếng gõ cách quãng | Lệnh ghi, pass, print, rồi tiếng thông báo |
| Code sau và chạy lại | Cùng tiếng gõ ở cao độ ổn định | Lỗi bị trả ra, rồi tiếng thành công khi có tệp |
| Chốt và outro | Nốt ngân ngắn rồi im | Cú thu cửa sổ, tiếng mở thẻ cuối |

## Đối chiếu với demo của thư viện

Demo dùng cấu trúc ra mắt sản phẩm, mở bằng cận con trỏ, gom nhiều cửa sổ trong một cú kéo lùi, dùng hai bè nhạc lệch pha và kết lại ở con trỏ. SWE-02 đi từ kết quả về nguyên nhân rồi chạy lại. Khung đầu cung cấp trọn tình huống. Điểm nhấn là đường thực thi nhảy từ `pass` đến `print`. Máy quay giữ các khung theo trục dọc và trở lại cùng tầm nhìn để đối chiếu. Nhạc hiệu chỉ gắn vào lần ghi, dòng code và các kết quả. Cảnh cuối là thẻ CTA của series.
