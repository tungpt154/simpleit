# Publish — 2026-100-swe05-function-200-dong-kho-bao-tri

Bản tiếng Việt · SWE-05 · Người phụ trách kênh đăng và cập nhật link trong `status.yaml`.

## Điều kiện đầu vào

- `gates.fact_check: passed` (kể cả mục Delta assembly-line, 0 blocker, 0 major, 0 minor) và `gates.qa: passed` (lượt 2 assembly-line, 2026-12-08: 0 blocker, 0 major, còn minor n1–n6). Xem [fact-check](fact-check.md) và [QA, mục "Lượt 2 (assembly-line)"](qa.md).
- Chưa publish-ready: còn chờ người nghe VO/foley và xem preview trên app thật (xem "Danh sách nghe" và "Trước khi đăng"). `status.yaml` giữ `stage: qa`.

## Danh sách nghe (chưa ai nghe bằng tai)

QA chỉ đo số và đối chiếu ASR, chưa nghe. Nghe bản MP4 hiện hành bằng tai nghe rồi loa điện thoại:

- Phát âm: “trình bày” (~00:01), “giả định nhé” (~00:06–00:07), “thứ tự cũ” (~00:25–00:26). ASR bản cũ ghi lệch dấu hoặc âm gần (“trình bay”, “giả định nghe”, “thử tự cũ”). Lời đọc dùng lại từ bản trước nên các mốc này lấy từ `qa.md`, chưa đối chiếu lại với `vo.json`. Cũng nghe tên hàm “format_report”, “count_items” và “hai trăm” (phụ đề ghi `200`; `pronunciation.tsv` chỉ có mục này, trạng thái pass).
- Đỉnh giọng có thể méo hoặc pumping nhẹ do `compress` + `limit` trong `mix.py`: 1,5–2 s, 18,25 s, 44,5 s, 46,75 s (QA m7, lượt 2). Số đo chưa thấy clip, chỉ tai nghe mới kết luận.
- Cú “sàn rơi” ở 21,25 s (đến ~21,75 s): foley đã bị hạ đỉnh nên nhẹ hơn bản cũ. Nghe xem còn đủ lực không.
- Khoảng lặng ~0,25 s trước nhịp 4 (QA chưa kiểm được).
- Nhạc và foley không lấn lời (theo số đo, giọng hơn nhạc ~14 dB).

## Thông tin chung

- Video `exports/2026-100-swe05-function-200-dong-kho-bao-tri.vi.all.mp4`. 52,00 giây · 1080×1920 · 24 fps · H.264/AAC · −14,0 LUFS · true peak −2,0 dBTP (theo qa.md, lượt 2).
- [Ảnh bìa](exports/poster.jpg) (frame 0, không phụ đề, bản assembly-line; chưa mở lại file trong lượt chuẩn bị này, qa.md ghi đủ ba thông tin hook) · [Phụ đề SRT](captions/subtitles_vi.srt), 22 cue. MP4 có phụ đề gắn vào hình.
- Phong cách hình: assembly-line-diagram (Lemo Opuscar). Ghi công theo `video/CREDITS` và `assets/LICENSES.md`:
  - Nhạc: mẫu VSCO 2 Community Edition (Versilian Studios) và Versilian Community Sample Library, đều CC0 1.0. CC0 không bắt buộc ghi công; CREDITS không có asset CC BY nên không thêm dòng CC BY 4.0 vào caption. Foley và nền xưởng tự tổng hợp bằng mã.
  - Font Big Shoulders Display, Archivo, JetBrains Mono (SIL OFL 1.1, nhúng trong hình, không cần ghi công trong caption).
  - Giọng Hải Đăng (VieNeu-TTS), nhãn “Giọng đọc tạo bằng TTS (AI)” ở cảnh cuối. Giữ dòng TTS trong mô tả.
  - Engine từ thư viện Lemo Opuscar; chưa có xác nhận chính thức từ LemoLab, không viết là được LemoLab duyệt.
- Demo là báo cáo đơn hàng giả định. Nhãn “Ví dụ giả định” có suốt video (trên xe ở hook, thẻ góc, chip). Giữ phạm vi kết luận ở các đầu vào đã thử (“Khớp trong các ca đã thử”). Hai lời khuyên đánh dấu “Theo mình”.
- Nguồn [Extract Function](https://refactoring.com/catalog/extractFunction.html) và [Python unittest](https://docs.python.org/3/library/unittest.html).
- Bật khai báo AI trên TikTok và Facebook Reels. Giữ chân mô tả TTS trên Shorts và khai báo theo câu hỏi của nền tảng khi tải.

## TikTok

**Tiêu đề**  
Vì sao hàm 200 dòng có thể khó sửa?

**Caption**  
Muốn đổi cách trình bày nhưng phải tìm giữa phần làm sạch dữ liệu và tính tổng? Đây là một ví dụ giả định. Tách phần trình bày, đặt tên rõ và chạy lại cùng dữ liệu để kiểm tra kết quả.

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

https://docs.python.org/3/library/unittest.html

#python #laptrinh #baotri #refactoring #softwareengineering

## YouTube Shorts

**Tiêu đề**  
Vì sao một hàm 200 dòng có thể khó bảo trì?

**Mô tả**  
Trong báo cáo đơn hàng giả định này, cùng một hàm làm sạch tên, tính số món và trình bày báo cáo. Xem cách tách từng công việc, thử riêng phép tính và đối chiếu đầu ra trước và sau trên cùng dữ liệu.

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

https://docs.python.org/3/library/unittest.html  
https://refactoring.com/catalog/extractFunction.html

#python #laptrinh #baotri #refactoring #Shorts

## Facebook Reels

**Tiêu đề**  
Sửa một hàm dài thì nên tách phần nào?

**Caption**  
Trong ví dụ giả định, cách trình bày báo cáo thay đổi riêng với cách tính tổng. Đặt tên cho hai phần giúp tìm đúng chỗ sửa và thử phép tính riêng. Sau khi tách, chạy lại các ca đã biết và so đầu ra.

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

https://docs.python.org/3/library/unittest.html

#python #laptrinh #baotri #refactoring #softwareengineering

## Bình luận ghim

Nếu chỉ đổi cách ghi “Tổng” trên báo cáo, phần nào trong đoạn mã của bạn sẽ phải sửa? Bạn dùng ca nào để kiểm lại?

## Tập tiếp theo

Theo lịch luân phiên, sau SWE-05 là IT-05, “HTTP và HTTPS khác gì nhau?”. [Backlog, §9](../../backlog/ke_hoach_210_video_cong_nghe.md#9-lịch-đăng-đề-xuất)

## Trước khi đăng

1. Nghe theo "Danh sách nghe" ở trên, ưu tiên các đỉnh giọng (QA m7) và cú “sàn rơi” 21,25 s.
2. Xem trên điện thoại và preview app thật (Reels, TikTok, Shorts). Chip “Ví dụ giả định” ở y 1430–1465 sát mốc UI đáy 1470 và có thể bị giao diện che (QA n2). Nếu bị che, phương án QA đề xuất là bỏ chip và giữ nhãn ở thẻ góc khung code.
3. Chấp nhận hoặc sửa các minor cỡ chữ dưới ngưỡng 44 px của `docs/04`: phụ đề 34–40 px (n3), chip 30 px (n2). Chữ code đo ≈ 36 px, sát giới hạn.
4. Xác nhận điều kiện dùng engine Lemo Opuscar: chưa có xác nhận từ LemoLab, không ghi là đã được duyệt.
5. Giữ dòng mô tả TTS và chọn nhãn AI tương ứng.
6. Đăng thủ công và cập nhật link trong `status.yaml`.
