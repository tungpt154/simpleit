# Publish — 2026-098-swe03-none-chuoi-rong-va-falsy

Bản tiếng Việt · SWE-03 · Người phụ trách kênh đăng bài và điền liên kết vào `status.yaml`.

## Điều kiện đầu vào

- Fact-check và QA đạt. Xem [fact-check](fact-check.md) và [QA](qa.md).
- Nghe lại các mốc ghi trong QA, nhất là “None” ở phần cài đặt và kết luận, “Python” ở phần thử đúng/sai, và cụm “chuỗi rỗng”. Thuật ngữ `falsy` hiển thị trên bảng đáp án. Giọng Hải Đăng (VieNeu TTS).
- Đối chiếu các cụm trên với phụ đề khi nghe ở tốc độ bình thường.

## Thông tin chung

- **MP4:** `exports/2026-098-swe03-none-chuoi-rong-va-falsy.vi.all.mp4`
- **Thông số:** 54 giây · 1080×1920 · 24 fps · H.264/AAC · −14,1 LUFS · −1,5 dBTP.
- **Ảnh bìa:** `exports/poster.jpg`. **Phụ đề rời:** `captions/subtitles_vi.srt`. Bản MP4 đã gắn phụ đề.
- **Ví dụ:** ứng dụng giả định lấy mặc định khi lời chào chưa đặt. Chuỗi rỗng là lựa chọn hợp lệ để ẩn lời chào. Số `0` xuất hiện trong phép thử đúng/sai.
- **Nguồn:** [S1 · Python Truth Value Testing](https://docs.python.org/3/library/stdtypes.html#truth-value-testing) và [S4 · PEP 8](https://peps.python.org/pep-0008/#programming-recommendations).
- **Nhãn AI:** bật khai báo AI trên TikTok và Facebook Reels. Với Shorts, giữ chân mô tả TTS và đối chiếu mục AI use khi tải. [TikTok Help](https://support.tiktok.com/en/using-tiktok/creating-videos/ai-generated-content) · [Meta](https://about.fb.com/news/2026/02/meta-prepares-for-2026-us-midterms/) · [YouTube Help](https://support.google.com/youtube/answer/14328491)

## TikTok

**Tiêu đề**  
Vì sao xóa lời chào mà ứng dụng lại hiện “Xin chào”?

**Caption**  
Trong ví dụ Python này, chuỗi rỗng là lựa chọn để ẩn lời chào. Vậy tại sao `if not title` lại đưa câu mặc định trở về? Cùng đoán kết quả trước khi xem bản sửa.

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

https://docs.python.org/3/library/stdtypes.html#truth-value-testing

#python #laptrinh #falsy #python3 #softwareengineering

## YouTube Shorts

**Tiêu đề**  
Vì sao None, chuỗi rỗng và 0 cho cùng kết quả khi thử đúng/sai?

**Mô tả**  
`None`, chuỗi rỗng và số `0` đều cho `False` trong phép thử `bool()` của Python. Nhưng trong ví dụ cài đặt lời chào, `None` và chuỗi rỗng có ý nghĩa khác nhau. Xem cách dùng `is None` để chỉ lấy mặc định khi cài đặt chưa được chọn.

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

https://docs.python.org/3/library/stdtypes.html#truth-value-testing  
https://peps.python.org/pep-0008/#programming-recommendations

#python #laptrinh #falsy #python3 #Shorts

## Facebook Reels

**Tiêu đề**  
Vì sao chuỗi rỗng lại bị thay bằng lời chào mặc định?

**Caption**  
Bạn muốn để trống lời chào, nhưng ứng dụng lại hiện “Xin chào”. Trong ví dụ giả định này, `if not title` gộp chuỗi rỗng với `None` khi chọn câu mặc định. Khi rỗng là dữ liệu hợp lệ và chỉ `None` có nghĩa là chưa đặt, dùng `is None` để giữ lựa chọn đã lưu.

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

https://docs.python.org/3/library/stdtypes.html#truth-value-testing  
https://peps.python.org/pep-0008/#programming-recommendations

#python #laptrinh #falsy #python3 #softwareengineering

## Bình luận ghim

Trong chương trình của bạn, trường nào được phép để trống? Điều gì xảy ra nếu dùng `if not x` để chọn mặc định cho trường đó?

## Tập tiếp theo

Theo lịch luân phiên chặng 03, sau SWE là IT-03, “TCP 3-Way Handshake trong 60 giây”. [Backlog, §9](../../backlog/ke_hoach_210_video_cong_nghe.md#9-lịch-đăng-đề-xuất)

## Việc con người làm trước khi đăng

1. Nghe MP4 ở tốc độ bình thường. Đối chiếu các mốc phát âm trong QA.
2. Xem trước trên từng ứng dụng để đối chiếu vị trí phụ đề với giao diện thật.
3. Dùng caption, chân mô tả TTS và nhãn AI tương ứng.
4. Đăng thủ công và điền các liên kết vào `status.yaml`.
