# QA độc lập — ds41 — 2026-11-07

**Gate: pending — chưa xác nhận nghe trực tiếp toàn bộ lời đọc.** Bản dựng đã xuất thành công; các phép kiểm kỹ thuật đạt. Trong các frame đã xem không phát hiện blocker/major còn mở. Không coi ASR là thay thế việc nghe.

## Bản được kiểm

- File: `exports/2026-041-ds41-so-chi-ghi-them-khong-tay.vi.all.mp4`.
- SHA-256: `e00bd48bba26f1ed8566442f3f70951a0b3ae2da34db9a8aabac0f8c7d7fd93a`.
- Thời lượng MP4: **81.291667s**; 1080×1920, H.264 yuv420p, **24fps** (ngoại lệ Lemo của dự án), AAC stereo 48kHz.
- Âm lượng đo trên chính file trên: **−14.0 LUFS integrated**, true peak **−1.7 dBFS**; không clip theo phép đo. Bằng chứng `exports/qa-probe.json`, `qa-loudness.txt`.
- Decode/blackdetect chạy hết file, exit0; **0 khoảng đen ≥0.04s** (`qa-blackdetect.txt`).

## Nội dung, phụ đề, bố cục

| Mục | Kết quả |
|---|---|
| Script / VO text / captions | Ghép cue của từng beat khớp `vo.json` và script đã duyệt, bỏ Markdown/chỉ dẫn âm thanh. Thuật ngữ phụ đề giữ nguyên chữ gốc; có outro cố định. |
| Cues | 38 cue; 0 cue dưới1.2s, 0 chồng thời gian, 0 cue vượt2dòng theo font thật. |
| Layout tự động | Chạy độc lập 240 pha: **0 errors,0 tight**. Kiểm chữ/nhân vật/đồ vật/title/subtitle; không thay thế kiểm mắt. |
| Frame kiểm bằng mắt | Xem ảnh trích từ MP4 cuối ở kích thước đủ lớn: midpoint **mọi beat** (kể cả outro), các mốc chuyển Engineering/cảnh kỹ thuật/outro; ds41 xem thêm đầu/cuối beat1–6. Danh sách chính xác bên dưới. Không thấy chồng hình/chữ ngoài ý đồ hoặc tràn vùng an toàn trong mẫu này. |
| Hook / kết | Hook hiểu được khi tắt tiếng; có câu kết, teaser và hai dòng Làng hư cấu/Giọng đọc TTS ở outro. |
| Publish | `publish.md` có mô tả vi cho3nền tảng, nguồn chính thống, disclaimer làng hư cấu và TTS; con người đăng. |
| License | `assets/LICENSES.md` liệt kê nhạc/mẫu thu CC0, font OFL, engine MIT, đồ hoạ dự án và TTS. |
| PII / bí mật | Hình dựng, số minh hoạ; không phát hiện thông tin nhạy cảm trong source hoặc các frame đã xem. |

### Mốc frame đã xem của MP4 cuối

- Giữa từng beat: 1.630, 5.010, 8.350, 12.650, 18.430, 24.210, 30.150, 36.330, 42.150, 48.250, 54.110, 58.930, 65.310, 71.490, 75.980, 79.890s.
- Chuyển cảnh: 33.460, 51.560, 61.200, 78.560s.
- Thêm đầu/cuối beat1–6: 0.400, 3.180, 3.660, 6.680, 7.160, 9.860, 10.340, 15.280, 15.760, 21.420, 21.900, 26.840s.

Các ảnh đủ kích thước ở `exports/review-frames/`; đã trích **184 mốc** gồm mỗi giây + đầu/giữa/cuối beat và chuyển cảnh. **Chỉ danh sách `qa-viewed-times.json` là ảnh reviewer đã thực sự xem**; không khẳng định đã xem hết 184 ảnh. Kết quả hình ở đây là kiểm mẫu cộng kiểm240pha bằng công cụ, chưa phải duyệt xem liên tục toàn bộ video.

## Lỗi đã sửa trong production

- Beat7/11: bỏ metatext “Các trang trước/vẫn còn nguyên”, “Các ô vẫn hiện”; thay bằng các event đã duyệt. Frame30.15/54.11 xác nhận lịch sử vẫn hiện, snapshot không thay event.
- Teaser có chú Tào và bốn người đưa tin; không để Cam chạy.
- Đã thu lại beat4/7 rồi căn lại captions; phép kiểm kỹ thuật áp cho bản mới.

## Cần nghe trước khi duyệt gate

Nghe **toàn bộ MP4**, đối chiếu script; kiểm nhạc có lấn lời, từ đồng âm, phát âm và nhịp ngắt. Các mốc ASR dưới đây chỉ là danh sách ưu tiên nghe, **không phải lỗi đã được xác nhận**. Nhận dạng có thể sai ngay cả khi âm thanh đúng.

| Beat | Khoảng VO | Chênh lệch ASR ghi trong vo.json |
|---|---|---|
| 2 | 3.26–6.46s | làng → nàng |
| 3 | 6.76–9.64s | chị lái → chư lãi |
| 4 | 9.94–15.06s | cãi → trãi |
| 5 | 15.36–21.20s | mở → mờ |
| 9 | 39.28–44.72s | mỗi → bối; trạng → trang; suy → xuy |
| 10 | 45.02–51.18s | sổ → số |
| 12 | 56.74–60.82s | cái → kẻ |
| 15 | 73.48–77.88s | đưa tin → đầu tiên |

Sau khi nghe/xem trọn bản cuối và xác nhận không còn lỗi major, reviewer mới chuyển `gates.qa: passed`. Hiện `stage: qa`, `gates.qa: pending`; không đánh dấu publish-ready.
