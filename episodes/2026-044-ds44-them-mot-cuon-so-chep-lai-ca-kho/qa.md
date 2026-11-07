# QA — 2026-044-ds44-them-mot-cuon-so-chep-lai-ca-kho

> **Bản sửa căn giữa 2026-11-08:** đã render lại hình theo yêu cầu người dùng; báo cáo và hash hiện hành ở [qa-centering.md](qa-centering.md). Phần dưới lưu lịch sử QA của bản cũ `0e27c32fd8c67b78395bd44a99cef5b2`; lời duyệt bản cũ không phải lời duyệt bản MP4 mới.


- Ngày: 2026-11-08.
- Reviewer: Codex `qa_ds44`, độc lập với người dựng; chỉ báo lỗi, không sửa video.
- Script: v1.4, fact-check passed 2026-11-08.
- Bản kiểm: `exports/2026-044-ds44-them-mot-cuon-so-chep-lai-ca-kho.vi.all.mp4`.
- MD5: `0e27c32fd8c67b78395bd44a99cef5b2`, khớp render-log.json.
- **Gate: passed** (0 blocker, 0 major; Q3–Q5 là ghi chú minor chấp nhận). Các phép đo máy và lượt xem frame dưới đây không phát hiện lỗi chặn. Ngày 2026-11-08, sau khi xem/nghe bản MP4 đang hiển thị với MD5 trên, người dùng xác nhận: **“Đã nghe hết, duyệt bản này”**. Bằng chứng người nghe này đóng Q1/Q2; không coi ASR là nghe xác nhận. Không thay video hoặc script sau duyệt.

## Xác nhận nghe và duyệt bản cuối — 2026-11-08

Người dùng trả lời câu hỏi xác nhận sau lượt xem/nghe toàn bộ bản MP4: **“Đã nghe hết, duyệt bản này”**. Duyệt áp dụng cho đúng bản `0e27c32fd8c67b78395bd44a99cef5b2`; đã đo lại MD5 và vẫn trùng. Lượt nghe là của người dùng, không phải tuyên bố agent có khả năng nghe cảm quan. Q1/Q2 được đóng theo xác nhận này. Các lưu ý Q3–Q5 giữ làm ghi chú chất lượng được chấp nhận trên bản đã duyệt.

## Kỹ thuật — đã đo độc lập trên MP4

| Mục | Kết quả |
|---|---|
| Khung hình | 1080×1920, 9:16, yuv420p, progressive, BT.709 |
| Video | H.264 High, 24/1 fps, 1870 frame |
| Audio | AAC-LC, stereo, 48 kHz |
| Thời lượng | Video 77.916667s; audio 77.914s; VO gốc 77.42s, content.json 77.92s |
| Âm lượng | `ffmpeg -af ebur128=peak=true`: **−14.0 LUFS**, LRA **2.2 LU**, true peak **−1.7 dBFS**; đạt mục tiêu máy |
| Đoạn đen | `blackdetect=d=0.04:pix_th=0.10` chạy hết 1870 frame, không báo đoạn đen |
| Quy ước fps | 24fps là ngoại lệ Lemo của repo; vẫn cần preview bản nháp sau nền tảng mã hoá lại |

## Nội dung, phụ đề và bố cục

- Đọc độc lập CLAUDE.md, vai trò QA, docs/04–05, bible, mùa 2, hàng 44 và liên tục 43→44→45, script, fact-check, storyboard, main.js/scene.js, VO/cue hiện hành.
- 32 cue: nối chữ từng beat **khớp tuyệt đối** với vo.json.text, gồm outro cố định. Mọi cue nằm trong beat tương ứng; không chồng cue; tối đa hai dòng. Caption dùng chữ gốc, không lấy chính tả ASR.
- Layout report hiện hành: **608 phase**, duration **77.92s**, 0 layout error, 0 tight, 0 cue overlap, 0 cue dưới 1.2s, 0 cue quá hai dòng. Nhãn số in trong marker là chồng có chủ ý; vòng/marker/mũi tên thuộc cùng sơ đồ. Báo cáo máy không thay lượt xem frame.
- Hook rõ khi tắt tiếng: sáu sổ, giấy/mũi tên rối và tiêu đề “Thêm 1 cuốn sổ, gần hết các hộ phải chép lại”. Không số dân, địa danh thật hoặc PII.
- Không hiện phần dư 0–4 cạnh sổ 1–5; tránh được F3. Mô hình vòng theo chiều kim đồng hồ, điểm sổ không đều. Đoạn trước máy mới được tô đỏ; không chuyển khoá giữa hai máy cũ ở cảnh vòng.
- B8/B12: nhiều marker cùng số là cùng một sổ/máy; các đoạn đỏ mới rải quanh vòng. B11 giữ chữ **trung bình**, công thức `1/(N+1)` và ví dụ 1/6 có S2. Không phần trăm mô phỏng lên hình.
- B14 đã sửa đúng: mỗi vòng có năm điểm cũ và một điểm mới, phần dời bắt đầu ở predecessor thực tế; ba đoạn ngắn/vừa/dài khác rõ. Đây là minh hoạ, không phải số đo hệ thống thật.
- Outro có “Làng Đình Sinh là làng hư cấu”, “Giọng đọc được tạo bằng TTS” và phụ đề CTA đúng nguyên văn. publish.md có hai dòng chân mô tả nguyên văn ở thông tin chung và cả ba caption (4 lần); có nguồn A, metadata và checklist nghe từ vo.json hiện hành. Credits/license có trong CREDITS.md và assets/LICENSES.md.

## Lượt xem hình có bằng chứng

Trích MP4 bằng `ffmpeg -vf fps=2 -q:v 2` thành **156 frame 1080×1920** trong `exports/qa-frames/`. Đã xem riêng ở độ phân giải đầy đủ các frame số:

`1, 2, 7, 9, 13, 15, 22, 25, 28, 31, 34, 39, 45, 50, 53, 59, 65, 72, 76, 80, 85, 88, 95, 96, 101, 104, 106, 112, 114, 118, 123, 124, 127, 131, 136, 137, 141, 143, 147, 151, 153, 156`.

Các ảnh phủ hook, mọi beat, các trạng thái chính, đầu/cuối phần giải thích, B14 cả hai plaque, trao thẻ và outro; xem cả các frame sát chuyển cảnh (6.0, 37.5, 47.5, 51.5, 56.5, 68.0, 75.0s theo mốc lấy mẫu gần đúng). Không khẳng định đã xem riêng hết 156 ảnh hoặc đã xem liên tục video. Hiệu ứng in/rửa giấy tạo khung hình chưa hiện đủ trong khoảng ~0.3s là có chủ ý; soát mép khi hình hiện đủ không thấy nét bị xén/hở ngoài ý đồ ở các ảnh đã xem. Không thấy chữ chồng nhân vật, tràn safe zone hoặc nhấp nháy mạnh trong các mẫu.

## Theo dõi QA và ghi chú chấp nhận

| ID | Mức độ | Mốc | Nhận xét / điều kiện đóng |
|---|---|---|---|
| Q1 | Đã đóng | 0–77.92s | Người dùng đã xem/nghe bản MP4 và xác nhận “Đã nghe hết, duyệt bản này” ngày 2026-11-08. Áp dụng đúng MD5 trên. Môi trường reviewer không có khả năng nghe cảm quan; bằng chứng đóng là xác nhận người nghe, không phải ASR. |
| Q2 | Đã đóng theo người nghe | B4 10.82–13.70; B7 24.92–29.24; B11 47.56–51.32; B12 51.62–56.34; B16 71.22–74.50s | Các điểm ASR không chắc “Năm cuốn đầy”, “Sổ khác để yên”, “N cộng một”, virtual nodes và tên chị Lái đã được bao gồm trong bản người dùng nghe và duyệt. Consistent hashing, virtual nodes, rebalancing được duyệt theo bản thu cụ thể; cập nhật pronunciation.tsv không có nghĩa mọi lần tổng hợp sau đều được duyệt. |
| Q3 | minor, chấp nhận | B5 14.00–16.94; B12 51.62–56.64; B14 61.90–68.12s | Một số plaque đổi nhanh hơn quy ước 0.3s/từ. B12 trạng thái đầu ~12 từ/2.5s; B14 trạng thái sau ~16 từ/3.1s. Chữ lớn, phụ đề và hình vẫn giải thích cùng ý. Giữ ghi chú trên bản người dùng đã duyệt; có thể cải thiện nhịp chữ ở vòng sửa sau nếu được yêu cầu. |
| Q4 | minor, chấp nhận | B14 66.86–68.06s | Cue “có lần rất nhiều.” dài 1.20s: đạt ngưỡng 1.2s nội bộ, dưới mốc 1.8s của style. Cụm ngắn và ý tiếp nối rõ; giữ bản đã duyệt. |
| Q5 | minor, chấp nhận | B10 42.30–47.56s | Dòng nguồn/ý tưởng gốc cỡ36px, dưới cỡ44px nội dung; không phải thông tin chính, nguồn đầy đủ có trong caption. Giữ bản đã duyệt; vẫn kiểm preview trên điện thoại trước đăng. |

### Lỗi phát hiện trước render — đã đóng

Source B14 trước đó tô key theo predecessor cố định và đặt sách quá sát nhau. Reviewer báo, producer sửa thành predecessor theo từng vòng, marker nhỏ và ba phần dời khác nhau. Bản MP4 hash trên đã có sửa; không còn ghi là lỗi mở.

## Kết luận

**QA passed**, stage `publish-ready`. Người dùng đã nghe và duyệt đúng bản MD5 trên ngày 2026-11-08; Q1/Q2 đóng, Q3–Q5 giữ ghi chú minor chấp nhận. Fact-check v1.4 passed; bản tiếng Anh/localize tạm dừng theo quy định, publish.md đã chuẩn bị đủ. Agent chưa đăng video; các URL published vẫn để trống.
