# Publish — 2026-101-swe06-early-return-giam-long-nhau

Bản tiếng Việt · SWE-06 · Người phụ trách kênh đăng và cập nhật các link.

## Điều kiện đầu vào

- `gates.fact_check: passed` (kể cả mục Delta circuit-board) và `gates.qa: passed` (bản circuit-board, 0 major, 8 minor M1–M8). Xem [fact-check](fact-check.md) và [QA, mục "Bản circuit-board"](qa.md).
- Chưa publish-ready: còn chờ người nghe VO và xem trên điện thoại (xem "Danh sách nghe" và "Trước khi đăng"). `status.yaml` giữ `stage: localize`.
- Giọng Hải Đăng (VieNeu TTS). Early Return và các giá trị trả về bằng tiếng Anh nằm trên hình. Lời giải thích dùng tiếng Việt.

## Danh sách nghe (chưa ai nghe bằng tai)

QA chỉ đo số, chưa nghe. Nghe bản MP4 hiện hành trên loa điện thoại:

- Phát âm gần đúng (nghe lại vì nền âm mới): 00:37 (“ví dụ”), 00:59, 01:13 (“quá nhiều, rải rác, tài nguyên”).
- Từ tiếng Anh: “early return”, “guard”, “with”, “try…finally”. `pronunciation.tsv` của tập chưa có mục nào.
- Hum/drone nền và nhạc/foley không lấn lời.
- Khoảng lặng 32,0–32,65 s: lặng thật (RMS −35 dB, chỉ còn hum).
- Khoảng 58,15–58,88 s: KHÔNG lặng thật. Lời vẫn nói tới 58,74 s, chỉ nhạc/foley rút; lặng thật chỉ ~0,1 s (58,8–58,9 s). Đừng kỳ vọng im lặng ở đây (QA M2).

## Thông tin chung

- 85,0 giây · 1080×1920 · 30 fps · H.264/AAC · −14,1 LUFS · true peak −2,1 dBTP · ~37,5 MB (theo qa.md, bản circuit-board).
- Phong cách hình: circuit-board (Lemo Opuscar). Nhạc nền, foley và hum tự tổng hợp bằng mã. Font Inter và JetBrains Mono (SIL OFL 1.1). Giọng Hải Đăng (VieNeu-TTS). Theo `video/CREDITS` và `assets/LICENSES.md`, không có asset nhạc ngoài nên không cần dòng ghi công bổ sung trong caption.
- [Video MP4](exports/2026-101-swe06-early-return-giam-long-nhau.vi.all.mp4) · [Ảnh bìa](exports/poster.jpg) (frame 3,4 s, bản circuit-board) · [Phụ đề SRT](captions/subtitles_vi.srt). MP4 có sẵn phụ đề.
- Ví dụ là phép kiểm tra đăng ký lớp giả định. Phần mở rộng từ 00:37 giải thích cách trả về sớm giúp giảm lồng nhau, dễ đọc, giảm độ phức tạp khi lần theo luồng, dễ bảo trì và mở rộng, và bỏ qua xử lý không cần thiết. Tập cũng nêu khi nào nên dùng và lưu ý dọn tài nguyên.
- Các mốc trong video: 00:37 lợi ích, 00:59 khi nào nên dùng, 01:13 điểm trả về rải rác và dọn tài nguyên.
- Nguồn [Python Language Reference · return](https://docs.python.org/3/reference/simple_stmts.html#the-return-statement) và [Replace Nested Conditional with Guard Clauses](https://refactoring.com/catalog/replaceNestedConditionalWithGuardClauses.html).
- Bật nhãn AI trên TikTok và Facebook Reels theo quy trình series. Giữ dòng TTS và đối chiếu mục khai báo AI khi tải lên YouTube.

## TikTok

**Tiêu đề**  
Còn chỗ mà lớp đã đóng thì hàm trả về gì?

**Caption**  
Lớp còn chỗ nhưng đã đóng đăng ký. Đưa nhánh từ chối lên đầu để các điều kiện bớt lồng nhau và thấy ngay kết quả của mỗi điều kiện dừng. Video cũng chỉ ra lúc nên dùng và cách chú ý dọn tài nguyên. Ví dụ Python giả định.

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

https://docs.python.org/3/reference/simple_stmts.html#the-return-statement

#python #laptrinh #earlyreturn #guardclause #refactoring

## YouTube Shorts

**Tiêu đề**  
Early Return giúp code Python dễ đọc thế nào?

**Mô tả**  
Ví dụ giả định về đăng ký lớp học. Các điều kiện bớt lồng nhau, mỗi điều kiện dừng có kết quả ngay bên dưới, và nhánh có thể đăng ký nằm ở dòng cuối. Video đối chiếu kết quả trước và sau rồi nêu các tình huống nên cân nhắc trả về sớm, như đầu vào sai, thiếu quyền, sai trạng thái hoặc trường hợp biên. Khi lớp vừa đóng vừa hết chỗ, kết quả vẫn là “Đã đóng” vì điều kiện này được kiểm tra trước.

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

https://docs.python.org/3/reference/simple_stmts.html#the-return-statement  
https://refactoring.com/catalog/replaceNestedConditionalWithGuardClauses.html

#python #laptrinh #earlyreturn #guardclause #Shorts

## Facebook Reels

**Tiêu đề**  
Khi nào nên đưa nhánh trả về lên đầu hàm?

**Caption**  
Trong ví dụ đăng ký lớp, hãy xử lý trường hợp đã đóng và hết chỗ trước. Mỗi điều kiện dừng đi cùng kết quả, còn nhánh có thể đăng ký nằm ở dòng cuối. Thử cả ca có hai lý do dừng để kiểm tra thứ tự ưu tiên. Giữ các điểm thoát dễ theo dõi và dọn tài nguyên trên mọi đường thoát.

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

https://docs.python.org/3/reference/simple_stmts.html#the-return-statement

#python #laptrinh #earlyreturn #guardclause #refactoring

## Bình luận ghim

Bạn sẽ kiểm ca nào khi chuyển một hàm lồng nhiều nhánh sang cách trả về sớm? Hai điều kiện dừng có thể cùng đúng không?

## Tập tiếp theo

Theo lịch luân phiên, sau SWE-06 là IT-06, “HTTP Status Code 200, 301, 404, 500”. [Backlog, §9](../../backlog/ke_hoach_210_video_cong_nghe.md#9-lịch-đăng-đề-xuất)

## Trước khi đăng

1. Nghe lại bản MP4 ở tốc độ bình thường theo "Danh sách nghe" ở trên, gồm hai khoảng lặng và độ lấn của nhạc.
2. Xem trên điện thoại và xem trước khung dọc trên từng ứng dụng. Xác nhận đọc được chữ Việt trên bảng in lụa (38 px) và nhãn “Ví dụ giả định” (nhỏ, xám nhạt, QA M6).
3. Xác nhận điều kiện giấy phép của thư viện Lemo-Opuscar (CREDITS ghi “xem LICENSE”, chưa chép vào bảng).
4. So dung lượng ~37,5 MB với giới hạn tải của từng nền tảng (chưa kiểm). Nếu vượt hoặc tải chậm, giảm bitrate.
5. Giữ dòng mô tả TTS và dùng nhãn AI phù hợp.
6. Đăng thủ công và điền các link vào `status.yaml`.
