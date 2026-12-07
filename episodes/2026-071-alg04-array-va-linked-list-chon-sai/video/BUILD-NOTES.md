# BUILD-NOTES — ALG-04 (brick-toy 2D plan view, 1080×1920, 24 fps, 74,12 s)
Dựng lại: `sh video/build.sh` (≈ 2,5 phút). Sau đó `LOUDNORM_TP=-2.5 python3 scripts/loudnorm.py exports/alg04-array-va-linked-list-chon-sai.vi.mp4` (đã chạy: −14,1 LUFS, peak mẫu −2,1 dBFS). Poster: t = 38,9 s.
## Đã kiểm
- `check_center`: mọi khối chữ/thẻ khai ctr=540 lệch 0,00 px (nét mực, mọi khung không đang trượt). `check_layout`: chồng 0, ngoài vùng an toàn 0, sát 1 (`gn0|gn1` hở ≈ 12 px, mép dưới ngưỡng). 134 khung đang trượt/kéo bỏ qua.
- `silencedetect −55 dB`: đúng hai lặng 31,84–32,14 và 45,64–45,94. ffprobe: h264 yuv420p tv, 24 fps, 74,125 s; AAC.
- `prepare.py`: assert chữ Whisper tại từng chỉ số, phụ đề ghép = lời đọc, ≤ 2 dòng × 30 ký tự, mọi cụm ≥ 1,5 s (ngắn nhất 1,52 s).
## Khung đã xem nguyên khổ (mp4 cuối): 0 (still), 10,2 · 17 · 24,6 · poster; dạng tấm ghép 540 px: 0,5 · 4,6 · 9 · 17 · 24,6 · 29 · 34 · 38 · 40,5 · 47,5 · 49 · 56 · 59 · 60 · 62 · 66 · 68,6 · 71,5 · 72,8 · 73,9.
**Chưa xem nguyên khổ:** hầu hết khung giữa hop; nhịp 8 giữa lúc ô đầu bay đi; nhịp 10 khi cả ba thẻ đã hiện (chỉ xem 1 thẻ ở 66 s).
## Lệch / mở
- Không phải 3D (xem TREATMENT §1). Chưa nghe toàn phim, chưa chạy ASR lại trên mp4 cuối; chưa so cạnh poster demo (DIRECTOR §11).
- Nhịp 1: gạch "nảy" 0–0,33 s ngay frame đầu; chữ và số đủ từ khung 0.
- Cỡ chữ: tiêu đề 52 px, phụ đề 40 px, code 34 px, nhãn ≥ 30 px (như các tập trước; sau kéo ra cuối nhãn TTS 44→≈31,7 px).
- Thanh gạch nhịp 6–7 là 24 ô minh hoạ (không phải 500.000 ô); `≠ giây` và các nhãn mới đã liệt kê ở `storyboard.md` để delta fact-check.
