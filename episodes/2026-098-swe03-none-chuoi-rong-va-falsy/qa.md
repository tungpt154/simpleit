# QA · SWE-03

- **Bản kiểm tra:** `exports/2026-098-swe03-none-chuoi-rong-va-falsy.vi.all.mp4`
- **Ngày:** 2026-12-07
- **Người kiểm:** QA độc lập
- **Kết quả:** passed · bản dựng cuối, 0 blocker và 0 major. Ghi chú phát âm minor bên dưới.

## Hình và nội dung

- Hook xuất hiện ngay ở khung đầu, gồm lựa chọn “Để trống”, kết quả “Xin chào” và nhãn “Ví dụ giả định”. So sánh hai trạng thái có thể đọc được khi tắt tiếng.
- Hai hàm trên hình khớp AST của `research/code/demo.py` và giữ đúng thụt lề. Chạy lại `verify.py`, khớp kết quả lưu trong `output.txt` và JSON trong timeline. Bảng thử hiện `False` cho `None`, `''` và `0`. Cảnh chạy lại phân biệt câu mặc định cho `None` và lựa chọn để trống.
- Phụ đề cháy duy trì chính tả `None`, `Python`, `falsy` khi các từ xuất hiện trong lời. Hai file SRT giống nhau và các cue khớp timeline cùng kịch bản. Có 21 cue, dài ít nhất 1,80 giây, tối đa 2 dòng và 33 ký tự mỗi dòng. CTA cuối có thẻ chữ riêng trên hình và vẫn nằm trong SRT.
- Xem từng cảnh ở 1080×1920, lấy mẫu mỗi giây và xem dải ảnh quanh các điểm chuyển. Bố cục tự động kiểm mọi khung hình, báo sai lệch tâm tối đa 0 px so với x=540, chữ trong vùng nội bộ y=250–1440. Đã sửa giao nhau giữa vành tai nghe và bóng bảng CTA ở bản đầu. Bản cuối có khoảng hở khoảng 46 px tại 00:50,25 khi nhân vật lên cao. Khoảng hở ở hook khoảng 15 px tại 00:00,25. Không phát hiện chồng hình ngoài chủ ý hoặc nháy mạnh.
- Outro có nhãn “Giọng đọc tạo bằng TTS (AI)”. Đồ họa minh họa không chứa dữ liệu thật, thông tin định danh hoặc trải nghiệm cá nhân. Ảnh bìa là cảnh mở đầu.

## Kỹ thuật bản xuất

- 1080×1920, 9:16, 24 fps theo Lemo Opuscar, 1.296 frame, 54,00 giây. H.264 BT.709 yuv420p và AAC stereo 48 kHz. −14,1 LUFS tích hợp, true peak −1,5 dBTP. Blackdetect không báo đoạn đen.
- Đối chiếu tám WAV với track VO lắp theo `timeline.beats`. Vị trí mẫu đầu của từng nhịp khớp lưới 120 BPM. Sáu mốc tương tác nằm trên bước 0,5 giây và có xung hiệu ứng ở đúng mốc. So âm thanh AAC giải mã với mix ở tám điểm vào nhịp, độ lệch tối đa 0 mẫu. Đo RMS trong các nhịp trước master cho thấy lời đọc cao hơn nhạc và hiệu ứng ít nhất 22,0 dB.

## Ghi chú phát âm

Whisper trên bản MP4 cuối nhận đúng “Python” ở nhịp 4 và “mặc định” ở nhịp 5 sau khi đổi take. `falsy` còn trên bảng minh họa, còn giọng đọc diễn giải kết quả kiểm tra đúng sai. Ghi chú minor dưới đây phản ánh các tiếng nhận dạng khác kịch bản, với chữ và mã đúng trên hình.

| Mốc | Cụm cần nghe | Tín hiệu kiểm tra |
|---|---|---|
| 00:00,30 | xóa lời chào | ASR ghi “xó”. |
| 00:06,58 và 00:47,66 | None | ASR tiếng Việt ghi “Năn” ở nhịp 2 và “none” ở nhịp 7. Thử từ riêng bằng Whisper tiếng Anh nhận đúng `None`. |
| 00:10,40, 00:28,94 và 00:39,44 | để trống | ASR ghi “để chống” ở các nhịp 2, 5 và 6. |
| 00:11,84 và 00:16,82 | hàm cũ, chuỗi rỗng | ASR từng chữ là “cố” và “dẫm”. |
| 00:20,34 | Python | ASR nhận đúng trong câu tiếng Việt của bản MP4. |
| 00:31,24–00:34,12 | hàm dùng câu mặc định, trả về nguyên vẹn | Bản mới nhận đúng “mặc định”. ASR ghi “ham dúng” và “trả với”. |
| 00:35,88 và 00:42,54 | chạy lại nhé, giá trị rỗng | ASR ghi “nha” và “giống”. |

Môi trường kiểm tra không cung cấp khả năng nghe trực tiếp. Các nhận xét về âm thanh dựa trên ASR của bản xuất, so khớp tín hiệu và phụ đề. Khi nghe lại trước khi đăng, ưu tiên các mốc đã ghi.
