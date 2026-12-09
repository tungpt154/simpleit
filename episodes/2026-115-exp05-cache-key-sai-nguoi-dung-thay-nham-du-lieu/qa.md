# QA — 2026-115 EXP-05 (bản render exports/*.vi.mp4) — 2026-12-09
Kết luận: PASSED (không blocker, không major). Còn nợ: nghe thật toàn bộ VO (mọi thuật ngữ trong pronunciation.tsv còn `ear?`), và publish.md (nhãn TTS + mô tả) chưa tồn tại nên chưa kiểm được ở bước này.

## Kỹ thuật (ffprobe/ffmpeg)
- 1080x1920, H.264 High yuv420p, 24 fps (ngoại lệ Lemo, docs/04 cho phép), AAC LC 48 kHz stereo, 79,50 s (A 79,49 s), 1908 frame. Đạt.
- Loudness: -14,1 LUFS, LRA 1,9 LU, true peak -1,6 dBTP (ebur128 peak=true, đo thật trên mp4) <= -1,5. Đạt (biên hẹp 0,1 dB).
- Không frame đen thật (blackdetect báo 76,0-76,125 s chỉ là chớp xám chuyển cảnh sang outro trên nền tối; không gây khó chịu). Không nhấp nháy mạnh.
- Đồng bộ A/V: độ dài khớp; hình/phụ đề/VO khớp tại các mốc kiểm (log bob 8 s, key 14 s, Vary 30 s, MDN 66 s).

## Nội dung
- Chữ trên hình khớp script/storyboard T01-T24 (đã xem từng nhịp): hook, 4 log, key "/profile", 1 mục, 1 lần đọc DB, method + URL, Vary, private/no-cache/no-store, code SAI/DUNG, 2 mục/2 lần đọc DB/0 lần sai, giá phải trả, ý kiến, checklist. Đạt.
- Hook: frame 0 (0,5 s) đã đủ thông tin (tiêu đề, alice/bob cùng /profile -> Alice, email giả); không chip mã tập; số bằng chữ số trên hình; không tắt tiếng vẫn hiểu. Đạt.
- Cờ "Tình huống giả định / mô phỏng" hiện suốt 0-79,5 s kể cả outro. Đạt.
- Nhãn OPINION: "Theo quan điểm của mình:" (66-72 s), "mình khuyên" + chip "khuyến nghị". Đạt. Dữ liệu giả (alice@example.com), không PII/tên công ty.
- Outro cố định "Follow kênh và ấn thích..." có trong VO/phụ đề; nhãn "Giọng đọc tạo bằng TTS (AI)" ở cảnh cuối. Đạt.
- Phụ đề: 35 cụm, đều <= 2 dòng, <= 30 ký tự/dòng, khớp text VO/script. Đạt.
- Giọng TTS: CHƯA NGHE được trong phiên QA này. Cần người nghe: Vary, no-store, Alice/Bob, Accept-Language, Cache-Control, RFC, MDN (các mục `ear?`), nhịp ngắt câu.
- Mô tả có dòng ghi chú TTS: CHƯA KIỂM (publish.md chưa có); nhắc publisher-prep.

## Khả năng xem
- Tâm x=539,5 (tâm điểm ảnh của 1080 px, tức 540) đo bằng quét pixel trên mp4 ở 15 mốc: chip, khối chính, phụ đề, outro đều 539,5. Ngoại lệ 543,5 ở khung log 8 s do dấu ✗ vẽ nhô bên trái (dòng chữ vẫn căn giữa). Đạt.
- Safe zone: nội dung chính x 179-900; phụ đề y ~1290-1440, chip y ~300. Đạt. Chữ đủ lớn, mỗi cụm phụ đề 1,5-3 s.
- Không thấy chữ/khung chồng nhau ở các khung đã xem; kiểm crop 74,5 s: chip "khuyến nghị" ngồi đè lên viền dưới thẻ (chủ ý kiểu nhãn gắn viền, đọc rõ).

## Lỗi
| # | Mức | Timestamp | Mô tả | Đề xuất |
|---|---|---|---|---|
| 1 | minor | 0-6 s | Storyboard ghi "vòng khoanh đỏ ở -> Alice + email" ở thẻ bob, nhưng khung 0,5/3 s không có tô đỏ; điểm sai (bob thấy Alice) chỉ nhờ VO | Tô đỏ "-> Alice" của bob khi nói "thấy tên..." |
| 2 | minor | 8 s | ✗ lệch trái làm bbox khối lệch +4 px | Chấp nhận hoặc ghi ngoại lệ |
| 3 | minor | 12,2 s | Cụm phụ đề #8 dài 1,48 s (<1,5 s, >= hard-min 1,3) | Ghi nhận |
| 4 | minor | 79,5 s | Cụm cuối kết thúc 79,52 s > độ dài video; outro không có đuôi lặng | Thêm ~0,3 s đuôi nếu render lại |
| 5 | minor | toàn phim | Nửa dưới (y > ~1300 ngoài phụ đề) và phần trên thưa; nội dung dồn y 350-1290 | Chấp nhận (vùng UI nền tảng); producer đã báo |
| 6 | minor | audio | True peak -1,6 dBTP sát ngưỡng -1,5 | Ổn; không cần sửa |

## Quy trình/asset
- License: font OFL, nhạc CC0 (Versilian), foley tự sinh, không ảnh/footage; LICENSES.md và CREDITS đủ. grep "lemo lab/opus 5.5" không thấy trong file gốc (kết quả khớp duy nhất là video/out/instruments.txt, tên thư viện mẫu, không phải dấu hiệu LemoLab).
- Style: visual-investigation; grep TREATMENT 108-114,116 không tập nào dùng. Đạt. 
- film.js viết trước TREATMENT, không đọc DEMO.md: vi phạm quy trình (DIRECTOR §11 yêu cầu so sánh DEMO sau treatment). Tôi đối chiếu DEMO.md (Hindenburg) sau: cấu trúc (tuyến tính sự cố->log->cơ chế->bài học vs mở đóng băng + rewind trên một đồng hồ), mở đầu, cảnh đặc trưng (không freeze/circle/loupe), camera (tĩnh vs push-in bản đồ), hình dạng nhạc (bed vs ostinato/tích tắc), kết (checklist/outro vs bản đồ bằng chứng) đều khác: ước tính >= 5/6 mục khác, không ảnh hưởng yêu cầu. Chỉ ghi nhận lỗi quy trình; nên bổ sung bảng so sánh vào TREATMENT.md mục 8.
