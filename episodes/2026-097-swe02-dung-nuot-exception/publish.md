# Publish — 2026-097-swe02-dung-nuot-exception

Bản tiếng Việt · SWE-02 (mã tập chỉ ghi ở đây, không đưa vào tiêu đề hay caption) · Agent chỉ chuẩn bị nội dung. Người phụ trách kênh tự đăng và điền liên kết vào `status.yaml` (`published` hiện để trống). Chỉ có bản `vi`.

## Điều kiện đầu vào

- **Gate theo `status.yaml`:** `fact_check: passed`, `qa: passed`. `stage` vẫn là `localize`, chưa chuyển sang `publish-ready`. Chỉ chuyển khi người nghe xong danh sách bên dưới và xác nhận.
- **Fact-check:** passed, kể cả hai lượt delta telestrator (lượt 1 và lượt 2). Xem [fact-check](fact-check.md).
- **QA:** bản telestrator đạt ở lượt 3 (0 blocker, 0 major; M1, M2, m6, m8, m9, m2' đã đóng). Phần video đạt, nhưng QA không nghe được âm thanh. Xem [QA](qa.md) (mục "Bản telestrator", "Lượt 2", "Lượt 3").
- Giọng đọc là Hải Đăng (VieNeu TTS, chạy cục bộ). Outro dùng câu cố định của series.

### Danh sách nghe (làm trước khi đăng)

Mốc theo `qa.md` bản telestrator (chưa tự đo lại trong lượt này). Lời đọc giữ nguyên bản đã render; hình, nhạc và foley là bản mới. `pronunciation.tsv` chỉ có một dòng: `Python` pass trên Whisper-en.

1. **"Python" ~4,34 s.** Nghe cách đọc tiếng Anh. ASR nhận đúng.
2. **"tệp báo cáo" ~6,18 s.** ASR trên MP4 từng ghi "tệ" ở chỗ "tệp".
3. **"mô phỏng" ~8,16 s.** `words.json` từng ghi "mô phòng". Có thể chỉ là sai ASR, cần tai người xác nhận.
4. **"sửa quyền ghi" ~28 s.** ASR trên MP4 từng ghi "sở".
5. **"ghi được tệp" ~35,6 s.** ASR từng ghi "tẹp". Phụ đề hiển thị "tệp".
6. **Các nhát kèn và timpani ở ba lần đóng băng** (~8,5 s, ~12,8 s, ~15,1 s). Nghe không đè lời.
7. **Hai khoảng im thật:** 47,58–48,27 s (trước outro) và 51,1–52,1 s (cuối clip). Nghe tự nhiên, không bị đứt tiếng.
8. **Foley và nhạc không lấn lời** trong cả clip. QA chỉ có số đo tổng (LRA 2,0 LU), không tách được stem.

## Thông tin chung

- **MP4:** `exports/2026-097-swe02-dung-nuot-exception.vi.all.mp4`
- **Thông số (theo qa.md lượt 3, tự đo bởi QA):** 52,07 giây · 1080×1920 · 30 fps · H.264/AAC · −14,1 LUFS · true peak −2,2 dBTP.
- **Ảnh bìa:** `exports/poster.jpg` (bản mới, lấy frame 0: tiêu đề "Tệp đâu rồi?", code `export_bad`, kết quả "Đã xuất báo cáo", tỉ số 1–0, nhãn "Ví dụ giả định"). **Phụ đề rời:** `captions/subtitles_vi.srt` (21 cue). Bản MP4 đã gắn phụ đề.
- **Ví dụ:** mô phỏng lỗi thiếu quyền trước khi tạo tệp. Bản bắt rồi bỏ qua lỗi báo thành công sai. Bản sửa truyền lỗi lên tầng gọi.
- **Nguồn:** [S1 · Python Tutorial, Handling Exceptions](https://docs.python.org/3/tutorial/errors.html#handling-exceptions) và [S3 · Python Language Reference, pass](https://docs.python.org/3/reference/simple_stmts.html#the-pass-statement). Chưa kiểm link bằng công cụ web trong lượt này.
- **Nhãn AI:** dùng công cụ khai báo AI trên TikTok và Facebook Reels. Với Shorts, giữ chân mô tả TTS và đối chiếu mục AI use khi tải. [TikTok Help](https://support.tiktok.com/en/using-tiktok/creating-videos/ai-generated-content) · [Meta](https://about.fb.com/news/2026/02/meta-prepares-for-2026-us-midterms/) · [YouTube Help](https://support.google.com/youtube/answer/14328491). Link nền tảng giữ từ bản trước, chưa kiểm lại.
- **Ghi công bắt buộc (CC BY 4.0), đặt trong mô tả cả ba nền tảng:**
  ```
  Nhạc nền có dùng mẫu trống "MuldjordKit" của Lars Muldjord (drumgizmo.org), CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/), có chuyển cao độ/chỉnh âm lượng.
  ```
  Theo `video/CREDITS` và `assets/LICENSES.md`. Font Inter, JetBrains Mono, Barlow Condensed (OFL 1.1) và mẫu nhạc cụ CC0 (FreePats, VSCO 2 CE, VCSL) không bắt buộc ghi công trong mô tả. Dòng CC BY 4.0 không được bị cắt khi rút caption.
- **Quy tắc cắt ký tự:** cắt đoạn diễn giải và bớt nguồn phụ trước. Luôn giữ ít nhất một link hạng A, dòng chân mô tả TTS và dòng ghi công CC BY 4.0. Giới hạn ký tự từng nền tảng chưa kiểm lại; người đăng xem khi dán.

## TikTok

**Tiêu đề**  
Vì sao báo đã xuất mà tệp vẫn chưa có?

**Caption**  
Một tác vụ Python báo đã xuất dù lỗi ghi khiến tệp chưa được tạo. Xem chuyện gì xảy ra sau dòng `except PermissionError: pass` trong ví dụ giả định.

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

Nhạc nền có dùng mẫu trống "MuldjordKit" của Lars Muldjord (drumgizmo.org), CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/), có chuyển cao độ/chỉnh âm lượng.

https://docs.python.org/3/tutorial/errors.html#handling-exceptions

#python #laptrinh #xulyloi #exception #softwareengineering

Bật nhãn nội dung AI-generated khi đăng.

## YouTube Shorts

**Tiêu đề**  
Vì sao không nên dùng `except` rồi bỏ qua lỗi?

**Mô tả**  
Một tác vụ giả định báo “Đã xuất báo cáo” mặc dù thao tác ghi thất bại. Cùng đọc khối `except PermissionError` có thân là `pass` để thấy vì sao dòng báo thành công vẫn chạy và cách để lỗi truyền lên tầng gọi.

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

Nhạc nền có dùng mẫu trống "MuldjordKit" của Lars Muldjord (drumgizmo.org), CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/), có chuyển cao độ/chỉnh âm lượng.

https://docs.python.org/3/tutorial/errors.html#handling-exceptions  
https://docs.python.org/3/reference/simple_stmts.html#the-pass-statement

#python #laptrinh #xulyloi #exception #Shorts

Mục AI use khi tải: trả lời trung thực (giọng TTS, hình tự vẽ bằng code).

## Facebook Reels

**Tiêu đề**  
Vì sao đừng bắt lỗi rồi bỏ qua?

**Caption**  
Màn hình báo đã xuất báo cáo, nhưng tệp vẫn chưa được tạo. Trong ví dụ Python giả định này, chương trình bỏ qua lỗi ghi rồi chạy tới thông báo thành công. Nếu hàm xuất chưa xử lý được lỗi, hãy để tầng gọi nhận lỗi. Chỉ báo xong khi tệp đã được ghi.

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

Nhạc nền có dùng mẫu trống "MuldjordKit" của Lars Muldjord (drumgizmo.org), CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/), có chuyển cao độ/chỉnh âm lượng.

https://docs.python.org/3/tutorial/errors.html#handling-exceptions

#python #laptrinh #xulyloi #exception #softwareengineering

Bật khai báo nội dung AI khi đăng.

## Bình luận ghim

Bạn sẽ bắt lỗi ở hàm ghi hay ở tầng gọi? Tầng bạn chọn có thể làm gì khi ghi thất bại?

Khi trả lời, phân biệt tác vụ bắt buộc với bước tùy chọn có cách tiếp tục hợp lệ.

## Tập tiếp theo

Theo lịch luân phiên, sau SWE là IT-02, “DNS là gì và vì sao cần nó?”. [Backlog, §9](../../backlog/ke_hoach_210_video_cong_nghe.md#9-lịch-đăng-đề-xuất)

## Việc con người làm trước khi đăng

1. Nghe toàn bộ MP4 ở tốc độ bình thường theo 8 mục trong danh sách nghe, đối chiếu với phụ đề. Nếu có mục không đạt, báo lại để sửa; không đăng khi chưa xong. Sau đó mới chuyển `stage` sang `publish-ready`.
2. Xem thử trên điện thoại thật: code cỡ 36 px (đạt mức `docs/04-platform-specs.md`), nhưng cần người xác nhận đọc được cùng phụ đề (đáy y 1438) và nút giao diện không che chữ.
3. Xác nhận điều kiện giấy phép của thư viện Lemo-Opuscar (mã dựng phim và mẫu âm thanh lấy qua thư viện này). `video/CREDITS` ghi chưa có xác nhận chính thức từ LemoLab và LICENSE của thư viện ghi "xem LICENSE"; cần người xác nhận trước khi đăng.
4. Minor còn mở của QA (không chặn đăng, mốc theo `qa.md`, chưa đo lại): ô nét đứt ở ~43,3–45,3 s là khung rỗng trong lúc VO đọc cả câu; chớp trắng đóng băng ở ~8,5 / 12,8 / 15,1 / 33,2 s khá chói trên nền tối.
5. Dán caption từng nền tảng, giữ chân mô tả TTS, dòng ghi công CC BY 4.0 và nhãn AI theo nền tảng. Kiểm các link nguồn và link nền tảng bằng tay.
6. Đăng thủ công, rồi điền liên kết vào `status.yaml`. Agent không đăng bài và không dùng credentials.
