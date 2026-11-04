# Thư đi qua nhiều tay — tập33

## Lựa chọn hướng dựng

Tiếp tục concept năm xóm và thiết kế Đông Hồ đã duyệt. Ba cấu trúc: (1) theo lá thư bị sửa giá, (2) theo bà Hai học cách kiểm ba thứ, (3) mở bằng một đường ống TLS. Chọn (1), dùng (2) ở đoạn giải pháp: người xem thấy thư bị đọc/sửa/nhận thay, rồi mới thấy vì sao chỉ khoá tráp chưa đủ. Không đổi VO hay claim của script v3.

Đường dây: 10 quan thành15 → bà Hai gửi thư qua bến và trạm → người lạ đọc/sửa/nhận thay → hai bên tự tạo chìa chung, không gửi chìa → giấy bảo chứng, dấu riêng trên lần trao đổi, đúng tên → đò đi về và tráp có thể bị giữ → TLS/handshake/bí mật nội dung/phát hiện sửa → certificate và danh sách CA client tin → giới hạn hai đầu và chi phí theo kết nối → phần kín không rời máy → tráp trên một chuyến đò → teaser nhiều chuyến cho nhiều câu hỏi.

## Hình đặc trưng và diễn xuất

Khung đặc trưng thứ nhất: người mang có cả hai lá trao đổi, tay còn lại trống; ở hai đầu mỗi bên có một chìa giống nhau. Không chìa nào ở giữa đường. Khung thứ hai: ba điểm kiểm xuất hiện theo thứ tự trên giấy và tập thư bắt tay, không gộp chữ ký server vào con dấu CA. Khung thứ ba: dữ liệu bị sửa chuyển đỏ, bên nhận phát hiện và đường kết nối bị cắt — không minh hoạ thành việc không ai sửa nổi tráp.

Nhân vật dùng cast hiện hành: bà Hai khăn đen/yếm đỏ, ông Sành tạp dề đen viền đỏ, Cam lớn khăn đỏ/túi chàm, người lạ mặt trống. Lái đò dùng người dân nón lá, không là kẻ xấu. Các cảnh đọc trộm/sửa/nhận thay có người lạ rõ ràng; không gán lỗi cho xóm Chài. Chỉ một đò ở teaser, qua lại theo thời gian.

## Bố cục và công cụ

Lemo Opuscar, 1080×1920,24fps, engine Đông Hồ sửa khép nét từ ds31. Giấy điệp, nét đen, màu phẳng in chồng; Engineering dùng giấy dó và nét chàm, điểm nhấn đỏ ở dữ liệu bị sửa. Chìa phiên và dấu ký có hình khác nhau. Nhân vật/thiên nhiên8fps, camera24fps; cận thư, trượt theo chuyến đò, lùi ra hai bờ, khoá khi đọc certificate. Không lật3D.

Chữ x80–880,y275–550, art y600–1240, phụ đề44px tối đa hai dòng y1300–1450. Tiêu đề Alfa64px, body Noto48px. Đo thời gian đọc từng pha; ưu tiên giữ nhãn trên sơ đồ thay vì đổi quá nhanh. Các dấu kiểm vẽ bằng hình, không phụ thuộc glyph①②③.

## Âm thanh, nguồn và kiểm chứng

Sau fact-check passed mới tổng hợp Thanh Bình từ script. Storyboard lấy vo.json thật; không lấy mốc ước lượng của script. Đàn tranh ngũ cung phối riêng nhỏ dưới VO, tiếng giấy/gỗ, mõ duy nhất lúc nhịp7. Hạ nền trước Engineering và câu kết. Cues/SRT lấy nguyên văn, ASR chỉ cung cấp mốc và nghi vấn cần nghe.

Kiểm mỗi beat và từng pha khoá/ba kiểm/cắt kết nối; soát đầy đủ đường viền. Reviewer độc lập kiểm MP4 cuối bằng frame/ffprobe/loudnorm/phụ đề; ghi pending phần nghe nếu chưa nghe trực tiếp. Mô tả giữ nguồn gốc RFC đã tự xác minh và chân hư cấu/TTS. Không publish.
