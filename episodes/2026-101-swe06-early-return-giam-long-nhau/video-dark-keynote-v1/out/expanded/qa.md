# QA · SWE-06

- **Bản kiểm tra:** `exports/2026-101-swe06-early-return-giam-long-nhau.vi.all.mp4`
- **Ngày:** 2026-12-07
- **Người kiểm:** QA độc lập
- **Kết quả:** passed. Không có blocker hay major. Bản cập nhật thêm cảnh lợi ích. Có ghi chú minor từ nhận dạng giọng nói.

## Hình và nội dung

- Khung đầu và ảnh bìa hiện “Ví dụ giả định”, “Còn chỗ”, “Đã đóng đăng ký” và câu hỏi về kết quả. Hook đọc được trong 3 giây đầu khi tắt tiếng. Phần chốt giữ “Theo mình”. Hình dựng và dữ liệu đăng ký đều là minh họa.
- Hai đoạn mã khớp các hàm `nested` và `guarded` trong AST của `research/code/demo.py` và giữ nguyên thụt lề. Đã chạy lại 6 ca trong `verify.py`, khớp `output.txt` và 4 ca đưa lên hình. Lớp mở cho `FULL` hoặc `OK` theo số chỗ. Lớp đóng luôn cho `CLOSED` ở các ca này, kể cả ca đã hết chỗ. Các cột trước và sau khớp.
- Hai file SRT giống nhau và khớp timeline cùng lời đọc. Có 24 cue, dài ít nhất 1,80 giây, tối đa 2 dòng và 32 ký tự mỗi dòng. 23 cue chính có trên hình. CTA cuối có thẻ riêng và nằm trong SRT. Outro có nhãn “Giọng đọc tạo bằng TTS (AI)”. Giữ câu này trong mô tả đăng bài.
- Đã xem ảnh từ MP4 mỗi giây. Ở bản cập nhật, đã xem khung 1080×1920 ở cảnh lợi ích và các chuyển cảnh bị ảnh hưởng quanh 00:36,83, 00:44,17 và 00:51,58. Cảnh lợi ích nhấn lần lượt hai dòng điều kiện cùng cấp, điều kiện liền với kết quả trả về và dòng cuối `return "OK"`. Kiểm bố cục trên cả 1.330 frame báo lệch tâm tối đa 0 px so với x=540. Nội dung và phụ đề nằm trong vùng an toàn nội bộ. Không thấy chồng hình ngoài chủ ý hoặc nhấp nháy mạnh.

## Kỹ thuật bản xuất

- MP4 1080×1920, dọc 9:16, 24 fps theo Lemo Opuscar, 1.330 frame, 55,42 giây. H.264 BT.709 yuv420p và AAC stereo 48 kHz. −14,2 LUFS tích hợp, LRA 2,3 LU và true peak −1,5 dBTP. Blackdetect không báo đoạn đen.
- Lời đọc cao hơn hiệu ứng ít nhất 25,75 dB RMS theo nhịp trước master. Tám điểm nhấn âm thanh bắt đầu ở mốc trong timeline. So PCM giải mã AAC với mix tại chín điểm vào nhịp cho độ trễ đo được 0 mẫu.

## Ghi chú phát âm

Whisper nhận đúng “đã đóng đăng ký” và “ví dụ giả định” ở hook. Đối chiếu nhịp 1–6 theo bản trước. ASR bản xuất mới ở nhịp 7 nhận đúng các cụm chính về điều kiện và kết quả. Nhịp 9 khớp lời outro. Những khác biệt dưới đây được xếp minor. Các thuật ngữ tiếng Anh của bài xuất hiện trên hình.

| Mốc | Cụm cần nghe | ASR trên bản xuất |
|---|---|---|
| 00:02,10 | hàm trả lời gì | Ghi “ham”. |
| 00:07,88 | đọc tới nhánh | Ghi “đọc tờ nhánh”. |
| 00:19,18 | trả kết quả hết chỗ | Ghi “chả kết quả hết chỗ”. |
| 00:27,26 và 00:28,44 | vẫn báo | Ghi “vân báo”. |
| 00:41,66 | còn nhánh | Ghi “con nhánh”. |
| 00:46,66 và 00:50,38 | lý do dừng | Ghi “lý do rừng”. |

Môi trường QA không có chế độ nghe trực tiếp. Các nhận xét về âm thanh dựa trên nhận dạng giọng nói, đo tín hiệu và đối chiếu phụ đề. Khi nghe lại trước lúc đăng, có thể dùng các mốc trong bảng.
