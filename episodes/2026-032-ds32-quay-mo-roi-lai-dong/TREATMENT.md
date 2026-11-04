# Quầy mở rồi lại đóng — hướng dựng tập 32

## Câu chuyện và lựa chọn

Tiếp tục thiết kế mùa 2 đã duyệt: làng Đình Sinh có năm xóm, ông Sành trông xóm Gốm; không dùng tên làng riêng hay mốc dân số. Ba cách dàn cảnh: theo người đưa tin tới quầy đóng; theo ông Sành chép sổ; mở bằng sơ đồ máy bật/tắt. Chọn cách thứ nhất, rồi chuyển sang ông Sành: thấy ngay hậu quả khi tắt tiếng, thấy sổ tay không theo kịp trước khi gặp giải pháp. Không đổi VO hay khẳng định đã qua fact-check.

## Đường dây hình

Mít trước quầy đóng, trang ghi vẫn còn dòng tên → ông Sành giữ trang ở xóm Gốm → ba quầy ít đổi → hai mươi quầy mở đóng theo mẻ → chị Lái gửi thư tới quầy đã đóng, quầy mới vắng khách → đầu mối nhận báo và gạch dòng → cái giá khi đầu mối ốm/danh sách trễ → mặt sau giải thích service discovery → tự đăng ký + heartbeat, tách riêng bên thứ ba → bên gọi tự hỏi hoặc bộ định tuyến hỏi thay → dự phòng và dữ liệu trễ → có tên không chứng minh là thật → heartbeat không chứng minh phục vụ được → trở về dãy quầy và teaser người lạ.

Khung đặc trưng: tên một quầy còn nguyên trên tờ danh sách, cùng lúc cửa quầy đã đóng. Sau khi quá hạn, gạch ngang dòng, vẫn đọc được; không xoá biến mất. Không mang dòng “dùng đến ngày…” hoặc biểu tượng TTL từ tập31 sang tập32. Câu chuyện về thời gian đăng ký còn hiệu lực, không phải hạn cache của bên hỏi.

## Hình và chữ

Engine Đông Hồ đã sửa đóng ribbon ở tập31, khung1080×1920,24fps. Nhân vật bộ cast hiện hành: Mít khăn đen, ông Sành tạp dề đen viền đỏ, chị Lái khăn xanh, người lạ mặt trống. Đầu mối dùng người giữ sổ đình như nhân vật giữ danh sách; không đặt tên hay quyền mới cho nhân vật. Danh sách là tờ giấy, không phải bảng cache.

Máy quay: tiến nhẹ vào quầy đóng; lùi ra dãy quầy; trượt giữa hai quầy cũ/mới; khoá lúc đọc sơ đồ. Chuyển động nhân vật và khói ở8fps, máy quay24fps. Nét khép kín; mỗi hình nằm cách mép cắt đủ xa. Chữ chính x80–880,y275–535; sơ đồ y600–1235; phụ đề44px tối đa hai dòng y1300–1450. Tiêu đề Alfa64px; thuật ngữ và giải thích Noto Serif48px, chia pha để không dồn chữ.

## Guard cho sơ đồ

Client-side: bên gọi hỏi registry, nhận danh sách, sau đó gọi thẳng máy. Server-side: bên gọi gửi router; router hỏi registry và chuyển request tới máy. Registry không nằm trên đường request tới máy. Nếu hai sơ đồ cạnh nhau khó đọc ở44px, dùng hai pha toàn chiều ngang để giữ rõ đường đi; giữ nguyên thuật ngữ và nội dung.

Tự đăng ký và heartbeat cùng một pha. Đăng ký bên thứ ba là pha riêng; không vẽ heartbeat từ máy trong pha ấy. Chỉ điểm kiểm kết nối ở nhịp12 nhấn đỏ trong Engineering. Các hình khác đen/xanh; gạch dòng vẫn thấy chữ. Đầu mối/danh sách có thể trễ; không vẽ heartbeat như kiểm tra xử lý request thành công.

## Nhịp, âm thanh, kiểm tra

Sau gate fact-check: tạo VO Thanh Bình từ script, lấy vo.json làm mốc storyboard. Nền đàn tranh ngũ cung nguyên bản rất thấp; giấy khi đổi cảnh; mõ duy nhất lúc mở Engineering. Hạ nhạc trước Engineering và câu kết. Cues/SRT lấy nguyên văn script, ASR chỉ làm mốc và đánh dấu đoạn cần nghe.

Kiểm mỗi beat và các pha đăng ký/router/gạch dòng sau khi hình hiện đầy đủ; kiểm nét viền, chữ và đường request. Kiểm MP4 bằng ffprobe/loudnorm, quét đen; QA reviewer độc lập. Ghi rõ phần nghe chưa xác nhận nếu không có khả năng nghe trực tiếp. Chỉ giao file cho người dùng; không publish.
