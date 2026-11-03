# Tập 31 — Thư gửi làng không biết đường

## Hướng dựng

Tiếp tục brief và thiết kế mùa 2 đã duyệt, không đổi kịch bản đã pass. Ba cách tổ chức hình: (1) theo chân người đưa tin, từ quầy trống tới trang sổ của từng làng; (2) nhìn toàn cảnh suốt tập; (3) mở thẳng bằng sơ đồ DNS. Chọn (1): rắc rối hiện rõ ngay khi tắt tiếng, rồi mở rộng ra vùng và lật sang giải thích. (2) khiến nhân vật quá nhỏ; (3) bỏ mất câu chuyện nối mùa 1.

## Câu chuyện và dấu ấn

Thư có tên nhưng quầy đã dời → sổ chung không theo kịp → đình chỉ nơi cần hỏi, làng tự giữ chỗ quầy → bản chép có hạn → DNS phân cấp và TTL → trao được thư → quầy đóng mở theo mẻ lò.

Khung đặc trưng: hai trang sổ trên cùng tờ tranh; sổ đình chỉ ghi nơi hỏi, trang làng mới chứa địa chỉ. Phần kỹ thuật dùng cây ba tầng, không vẽ một sổ DNS trung tâm. Dữ liệu trong cache cũ trong khi bản gốc đã đổi là hình đối chiếu quan trọng thứ hai.

## Hình và chuyển động

1080×1920, 24 fps, engine Đông Hồ của series. Giấy điệp, màu phẳng in chồng, nét khắc đầy đủ; Cam đã lớn và ông Sành dùng bộ cast mùa 2. Dùng cận thư, toàn cảnh, trung cảnh hai quầy, cận sổ, cây phân cấp và cảnh trao thư. Máy quay tiến chậm, lùi ra toàn cảnh, trượt ngang giữa trang, rồi khoá khi cần đọc sơ đồ. Nhân vật có chuyển động nhỏ theo nhịp 8 fps; máy quay 24 fps. Chữ nằm trong x=60–900, y=250–1470. Mỗi lớp màu in vào khoảng 0,3 giây; chuyển qua giấy, không lật 3D.

## Âm thanh và thời gian

VieNeu Thanh Bình tạo từ nguyên văn script; mốc thật lấy vo.json trước storyboard. Từ điển phát âm chỉ tác động âm thanh. Phụ đề lấy nguyên văn, chia theo cụm ngắn tối đa hai dòng; cùng cue cho SRT và burned-in. Nền đàn tranh ngũ cung nhỏ dưới giọng, tiếng giấy khi đổi trang, tiếng mõ duy nhất lúc sang Engineering. Hạ nền về im lặng trước Engineering và trước câu kết. Không thêm lời kể hay khẳng định kỹ thuật.

## Kiểm tra

Kiểm từng beat tại khung đã hiện đủ hình và các bước chuyển; kiểm mép hình, chữ, safe zone, thời gian, codec và âm lượng trên bản MP4. QA độc lập theo vai qa-reviewer; không tự cho qua khi chưa nghe được toàn bộ lời đọc. Không publish; chỉ tiếng Việt. Metadata giữ chân mô tả hư cấu/TTS và ít nhất hai URL nguồn hạng A.
