# QA độc lập — ds36 (bản render 83.00s, kiểm 2026-11-05, sau trim đuôi nhịp 13 / rút khoảng lặng / teaser "xóm ấy")

- Bản xem: `exports/2026-036-ds36-moi-phuong-mot-cai-cong.vi.all.mp4` (mtime 2026-11-05 02:12). Không dùng ảnh/json/log cũ trong exports; frame/audio trích mới vào /tmp/ds36qa4.
- **Gate: PENDING. Hình đạt (không blocker/major). Chờ nghe lại đoạn 72–77s của bản này.**
- QA không nghe được audio và không có ASR trong môi trường này (không cài whisper). Bản này CHƯA ai nghe. Người dùng đã duyệt lời đọc / chỗ "kiểm tra" ở bản TRƯỚC và giữ "giờ Mão / giờ Thìn"; không ghi là đã nghe bản này.

## (a) Đoạn 72–77s, đo máy
- silencedetect (-40 dB, cả mix có nhạc): im lặng **74.02–74.995 (0.975s)**. Không có đoạn có tiếng nào xen trong khoảng này (bản trước có 0.15s tiếng lạ ở 74.65–74.80 nay không còn như một đoạn ồn riêng).
- RMS mỗi 0.1s (mono 16k): VO nhịp 13 hết ~74.0 (-17 dB -> -44.7 dB); 74.1–74.6 từ -76 đến -90 dB (im tuyệt đối); **74.7 -53.6, 74.8 -62.1, 74.9 -65.1 dB** (gợn rất nhỏ, thấp hơn lời ~38 dB, cuối khoảng lặng ngay trước 75.0, trùng thời điểm lật trang; nhiều khả năng là foley "paper rustle" fade-in); 75.0 -18.6 dB: "Nhưng rồi" vào (-14 -> -10 dB). Nghi ngờ nhỏ, cần tai người xác nhận gợn 74.7–74.9 không nghe như "tiếng lạ"; về mức (-53 dB) khó nghe thấy ở âm lượng bình thường.
- Không thấy burst nào cùng kiểu tiếng lạ cũ; "water" nhịp 14 không tạo đột biến trong 75–76.6s (mức liên tục theo nhạc/VO).
- Nhịp 13 kết thúc sạch: mức giảm đơn điệu -17 -> -44 -> -76 dB, không đuôi bật.

## (b) Đồng bộ hình–lời sau khi dịch mốc
- Không có ASR để đo mốc từng từ; dùng mốc im lặng của VO + SRT + frame. Mốc VO khớp SRT: các khoảng lặng (vd. 33.9–34.6, 43.2–43.7, 52.8–53.5, 65.4–66.2, 71.05–71.5, 74.0–75.0, 79.1–79.8) trùng ranh giới cue (cue 8->... 33.88, cue 35 bắt đầu 75.02, cue 37 bắt đầu 79.86 = CTA). Cue 34 kết thúc 74.51, VO ngắt 74.02: phụ đề nán 0.5s, chấp nhận.
- Nhịp 14 (frame 5 fps 74.6–76.4): 74.6 còn nhịp 13; ~74.8 lật trang (nền trống + cartouche teaser); phụ đề "Nhưng rồi…" hiện cùng lúc audio vào (75.0); ~75.2 hai lá thư/giờ Mão/giờ Thìn, hai trống hiện. Không chồng, khớp lời trong ~0.2s.
- Các nhịp khác: nội dung cartouche/phụ đề theo thứ tự khớp lời (đã xem 84 frame 1 fps). Mốc nhịp 10–12 không đổi so với bản trước (chỉ nhịp 13 đổi wav; mốc dịch từ nhịp 14). Tồn tại từ trước: m8 plate "chạy nhiều bản" sớm ~1s (minor).
- Outro (mốc 79.86 -> 82.04 có tiếng; 82.04–83.0 im): dấu ấn "Làng hư cấu / Giọng đọc TTS" + cue "Follow kênh và ấn thích để không bỏ lỡ video mới!" hiện đủ (80–82s), kết gọn.

## (c) Teaser mới
- Full-res 76s (crop 1080x900): "Tập sau: Trống xóm nào giờ xóm ấy" 2 dòng, nằm trong khung cartouche, cách viền trái/phải rõ, không chạm ấn đỏ; "Đình Sinh / xóm Chè", phong bì, "giờ Mão / giờ Thìn", trống, nhân vật không chồng nhau; phụ đề "Nhưng rồi… trạm ghi giờ theo / trống Đình" trọn trong khung (crop 1080x420).
- Outro đọc rõ, trong safe zone. Teaser = đúng "xóm ấy" ở video, storyboard.md (hàng 14), script.vi.md (bảng), fact-check.md (hàng 152), publish.md (dòng 57).

## (d) Chồng hình / safe zone / phụ đề
- Frame 1 fps toàn phim (84, ghép 4/ảnh 540px) + crop full-res 74.6–76.4 (5 fps) + 76s, 77s. Không thấy chồng ngoài ý đồ; không hồi quy các lỗi cũ: X nhịp 10 ngoài ô gateway, nhãn nhịp 11, mũi tên nhịp 12 cạnh luỹ tre, nhịp 13 không kẹp nhãn. Người lạ chồng mái cổng nhịp 1 (chủ ý), bóng mờ cảnh trước ở nhịp 7–12 (chủ ý), mảnh vụn khi lật trang ~19/24/51/75s (chủ ý).
- Hạn chế: không trích 0.5s toàn phim; chuyển cảnh chỉ soi sâu ở 74.6–76.4.
- SRT: `captions/ds36.vi.srt` giống hệt `exports/*.srt` (cmp). 38 cue, đọc lại 24–38 khớp lời script (có "kiểm tra", "Nhưng rồi…", CTA). Cue 1 ngắt "…kiểm tra / thẻ" (m9, minor). Phụ đề cháy <=2 dòng, trong khung.

## (e) Kỹ thuật
- ffprobe: H.264, 1080x1920, **24 fps** (ngoại lệ Lemo theo docs/04, đã ghi trước), AAC 48 kHz stereo, **83.00s** (<=90s).
- ebur128: integrated ~ -14 LUFS (LRA 2.4 LU, LRA low -15.8/high -13.4), true peak **-1.6 dBFS**, không clip.

## (f) Tài liệu
- publish.md khớp teaser "xóm ấy"; cả 3 nền tảng có dòng làng hư cấu + TTS. Không PII/credentials ở frame nào. Câu kết "nên" giữ nhãn quan điểm.

## Lỗi / việc còn lại
| ID | Mức | Thời điểm | Mô tả |
|---|---|---|---|
| **Q5** | việc mở (con người) | 72–77s | Nghe lại đoạn này trên MP4 mới: xác nhận hết tiếng lạ, khoảng lặng ~1s tự nhiên, gợn paper rustle 74.7–75.0 không nghe lạ. |
| m7 | minor (tài liệu) | 75–80s | "giờ Mão / giờ Thìn" người dùng đã giữ; nhưng `script.vi.md` (nhịp 14 chỉ ghi "hai giờ khác nhau") và `fact-check.md` không ghi hai chữ này. Nên bổ sung ghi chú vào script/fact-check (thuần minh hoạ, không phải khẳng định kỹ thuật). |
| m11 | minor (tài liệu) | — | Lịch sử sửa (script dòng 66) nói "bỏ dấu '…' ở lời đọc nhịp 14" nhưng bảng script, phụ đề và SRT vẫn có "Nhưng rồi…". Cột ghi giờ 79–84s ở bảng script lệch mốc thực (75.02–79.86). Khớp storyboard.md. |
| m1b, m8, m9, m5/6 | minor | — | Như QA trước: tương phản chữ đen trên ô gateway ~3:1; plate "chạy nhiều bản" sớm ~1s; cue 1 mồ côi "thẻ"; mảnh vụn khi lật trang (chủ ý). |

Không blocker/major; không nhấp nháy mạnh. Điều kiện đóng: Q5 (nghe 72–77s) -> đổi gates.qa thành passed. Chưa publish, chưa commit.
