# Metadata tập 31 — bản nháp chờ QA

Chưa publish-ready khi QA chưa passed. Chỉ con người đăng bài. Bản tiếng Việt; không sản xuất bản Anh.

## Tiêu đề YouTube Shorts

Thư gửi làng không biết đường | Chuyện làng Đình Sinh #31

## Mô tả YouTube / Facebook Reels

Thư ghi đúng tên ông Sành, vậy mà người đưa tin vẫn đến quầy trống. Khi mỗi xóm tự giữ chỗ quầy của mình, sổ đình chỉ cần ghi nơi phải hỏi.

Trong hệ thống, DNS tra tên theo phân cấp. Resolver nhớ tạm kết quả; TTL là hạn nhớ tối đa. Địa chỉ đổi rồi, nơi đã nhớ bản cũ vẫn có thể dùng tới hết hạn. DNS cho biết địa chỉ; định tuyến chọn đường.

Nguồn chính:
- RFC 1034 — Domain Names: https://www.rfc-editor.org/rfc/rfc1034.html
- RFC 1035 — DNS implementation: https://www.rfc-editor.org/rfc/rfc1035.html
- RFC 2181 §8 — TTL là mức tối đa: https://www.rfc-editor.org/rfc/rfc2181.html#section-8
- RFC 1122 §1.3.3 — name/address/route: https://www.rfc-editor.org/rfc/rfc1122.html#section-1.3.3

Tập sau: Quầy mở rồi lại đóng.

Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#ChuyenLangDinhSinh #DNS #SystemDesign #CongNghe

## Caption TikTok

Biết tên chưa đủ biết chỗ ở. DNS tra tên theo phân cấp và nhớ kết quả có hạn. #ChuyenLangDinhSinh #DNS #SystemDesign

Nguồn: https://www.rfc-editor.org/rfc/rfc1034.html

Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

## Bàn giao cho người đăng

- Chờ QA passed, đặc biệt nghe trọn lời đọc và thuật ngữ mới.
- Giữ ít nhất một URL hạng A trong mọi caption khi rút gọn; nguồn đầy đủ ở mô tả YouTube hoặc comment ghim do con người đăng.
- Khai báo AI/TTS theo quy ước series và giao diện nền tảng lúc đăng; quy ước ở series/dinh-sinh/publish-notes.md.
- Thử bản nháp trên nền tảng để xem UI/safe zone; Lemo dùng 24fps theo ngoại lệ dự án.
