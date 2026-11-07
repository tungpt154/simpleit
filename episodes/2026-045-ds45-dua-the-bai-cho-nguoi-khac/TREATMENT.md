# Treatment — Đưa thẻ bài cho người khác

Kịch bản v1.3, phong cách Đông Hồ đã được duyệt cho series, giọng Thanh Bình. Bản Việt; 1080×1920, 24fps theo style. Không thay lời kịch bản. Chỉ bắt đầu production sau fact-check passed.

## Ba cấu trúc
1. Theo đường đi của thẻ: cận cảnh trao thẻ, hậu quả, thay bằng giấy giới hạn; giấy trở thành token. Chọn: vật thể xuyên suốt giúp nhìn ra uỷ quyền mà không cần biết IT.
2. Ba bức trước/sau/Engineering: dễ so, nhưng chia ba dễ ngắt câu chuyện.
3. Theo người giữ kho: kiểm thẻ rồi kiểm giấy; rõ nơi kiểm nhưng giảm vai trò đồng ý của chị Lái.

## Logline và vòng cung
Nhờ một việc mà trao hết quyền; chị Lái học cách giữ thẻ và chỉ cho phép việc cần nhờ. Kết đúng như hook nhưng giấy thay thẻ, rồi năm thẻ hé lộ SSO.

## Benchmark
Học nhịp đối chiếu vật thể và sơ đồ từ các tập 27 và 44 của chính series; dùng engine, nhân vật cố định. Không lấy lại bố cục vòng chia hộ, nhạc hay hành động của tập 44. Không sao chép một bức tranh dân gian có tên.

## Shot list và beat sheet
Mốc giây chính xác được sinh ở storyboard.md sau khi có vo.json; không lấy thời điểm dự kiến trong script để đặt hình.
|Beat|Khung và camera|Hành động / mục đích|
|---|---|---|
|1|Cận, kéo ra nhẹ|Hai bàn tay trao thẻ: nhìn thấy ngay trao quá quyền|
|2|Toàn, tĩnh|Năm xóm minh hoạ, kho và hai người|
|3|Trung, lướt nhẹ|Ba việc được làm bằng cùng thẻ, qua nhiều ngày|
|4|Trung, tĩnh|Ba thẻ giống nhau cùng bị vô hiệu khi đổi thẻ|
|5|Trung rồi insert giấy, đẩy nhẹ|Chị Lái xác thực, đồng ý; Tào trao giấy trực tiếp cho người được nhờ|
|6|Trung, tĩnh|Thẻ vẫn ở chị; gạch sổ thu hồi; kiểm từng tờ, giấy rơi|
|7|Giấy rửa về mặt sau|Mõ; bốn vai OAuth, token tới ứng dụng|
|8|Insert token, đẩy chậm|Scope và expiry; bạn → nơi cấp → ứng dụng|
|9|Toàn sơ đồ, tĩnh|Rút riêng một token, hai token khác còn; chậm truyền tin|
|10|Cận token, kéo nhẹ|Bearer cầm là dùng được; giữ kín, hạn ngắn; xin mới|
|11|Hai lớp sơ đồ, tĩnh|OAuth trao quyền; OIDC thêm lớp định danh, không biến OAuth thành xác thực ứng dụng|
|12|Trung, kéo ra|Giấy đúng việc và thẻ vẫn giữ; câu chốt trên plaque đỏ|
|13|Cận năm thẻ|Năm kiểu thẻ, teaser SSO|
|14|Ấn và disclaimer|Outro cố định|

## Cue map
Nhịp đàn tranh 1.95s, nốt ngũ cung D/F/G/A/C; tránh buộc lời đọc vào lưới. Mốc cắt từ vo.json, hành động chia nội bộ theo tỷ lệ lời đọc. In khối khoảng0.3s; hình bước8fps, camera24fps. Mõ vào khoảng nghỉ trước B7; sáo thưa từ B7 tới B11. Nhạc nghỉ B5 (đồng ý trước khi phát giấy) và B12 (câu chốt). L-cut tiếng giấy qua ranh giới B5/B6; J-cut mõ trước B7.

## Âm thanh
|Phần|Nền|Foley|Nhạc|
|---|---|---|---|
|B1–4|Gió nhẹ|Gỗ trao thẻ, giấy|Đàn tranh nhịp ngắn|
|B5–6|Nền thấp, nghỉ trướcB5|Gỗ, giấy và bút|Đàn tranh thưa|
|B7–11|Gió rất thấp|Mõ, giấy in|Đàn tranh và flute thay sáo, không ghi âm sáo thật|
|B12–14|Nghỉ trướcB12|Ấn/gỗ, giấy|Nốt đuôi nhẹ|
Nhạc và nền duck dưới giọng; mục tiêu-14LUFS, true peak≤-1dBFS. Mẫu CC0 đã có; không tải media mới.

## Typography và bố cục
Noto Serif cho chữ tiếng Việt và kỹ thuật; Alfa Slab One dùng khi thích hợp. Title64px tại y275, chữ phụ và phụ đề≥44px. Plaque x140–940; art dưới đáy title+12 tới1288; subtitle y1300–1450, tối đa2dòng. Khung, giấy điệp, mảng5màu và khắc gỗ đúng STYLE.md. Engineering chỉ token là điểm đỏ; nhãn nằm trong hộp có chủ ý, mũi tên không chạy xuyên chữ. Dòng DPoP/mTLS nhỏ ở script cho phép bỏ nếu chật: bỏ khỏi hình để dành thời gian cho bearer và hạn token; không thêm VO.

## Giới hạn kỹ thuật
Ba ngày chỉ ở câu chuyện, không ở Engineering. Token vẽ như vật thể tượng trưng, không ngụ ý JWT hoặc nội dung đọc được bởi client. Thu hồi không biến mất tức thì ở mọi resource server. Nơi cấp xác thực người dùng; OAuth tự nó không xác thực danh tính người dùng cho ứng dụng. Không vẽ dấu ký lên giấy để tránh lẫn token với chữ ký số.

## Sửa theo phản hồi 2026-11-08
Căn giữa bố cục chung theo trục x540 của video1080px, thay trục480 trước đây. Dịch hình và nhãn+60px; plaque/title/subtitle/outro đều căn giữa540. Giữ giấy, khung và hoa văn tại chỗ. Đây là yêu cầu trực tiếp của người dùng, thay bố cục né UI lệch trái trước đây; vùng art ngang120–960.
Cụm access token đổi TTS từ “ác xét tô ken” thành “ác xét token”, dùng nguyên từ token như các lần đọc độc lập. Chỉ tạo lại toàn nhịp7; lời kịch bản không đổi.
