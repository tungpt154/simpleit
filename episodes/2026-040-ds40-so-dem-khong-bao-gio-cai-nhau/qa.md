# QA cập nhật — đổi tên xóm nhịp1/7 — 2026-11-07

**Bản hiện tại: pending nghe; không phát hiện lỗi hình/chữ major ở hai cảnh đã sửa.** Phần báo cáo bên dưới ghi bằng chứng của bản trước; hash và các mốc thời gian cũ không áp dụng nguyên trạng cho MP4 mới.

- MP4 hiện tại: `exports/2026-040-ds40-so-dem-khong-bao-gio-cai-nhau.vi.all.mp4`; SHA-256 **`06fdc4ccce01cf86cffb1e6d50855a9414872290f37637553ad75f6be2929cf5`**.
- ffprobe độc lập bản mới: **84.200000s**,1080×1920,H.264,24fps,AAC48kHz stereo (`exports/qa-probe-xom-cho.json`). Producer báo mux exit0,−14LUFS/peak−1.7; vòng đổi tên này reviewer không đo lại âm lượng toàn file.
- Nội dung chỉ sửa tên **Đình Sinh → xóm Chợ** ở nhịp1/7, đã có fact-check bổ sung passed. Đã thu lại hai nhịp; content/VO text và captions khớp nhau ở hai nhịp; không còn Đình Sinh trong hai lời đọc đó.
- Đã xem **6 ảnh đủ kích thước** trích từ chính MP4 mới: 0.400s, 2.190s, 4.300s, 28.920s, 31.390s, 34.180s. Ảnh lưu `exports/qa-xom-cho/beat1-{start,mid,end}.jpg` và `beat7-{start,mid,end}.jpg`. Nhãn hình đều **xóm Chợ**, phép tính3/5 và8+2→12>10 giữ đúng. Không chồng/tràn chữ mới.
- Layout mới do producer chạy: 36cue,240pha,0errors/0tight; các báo cáo layout trong exports. Không lặp toàn bộ review ở lượt sửa tên này.
- ASR nhịp1 nhận “xóm”→“sống”; nhịp7 nhận “xóm Chợ”→“gióng trợ”, “xóm Chè”→“gióng trẻ”, “gộp”→“vụt”. Đây là cảnh báo **cần nghe**, không phải kết luận sai âm thanh.
- `stage: qa`, `gates.qa: pending` giữ nguyên yêu cầu nghe/xem trọn bản cuối trước phát hành. Review các cảnh còn lại kế thừa từ bản trước vì không đổi nội dung/hình; mốc thời gian đã dịch theo VO mới.

---

## Báo cáo bản trước (lịch sử, không phải hash hiện tại)

# QA độc lập — ds40 — 2026-11-07

**Gate: pending — chưa xác nhận nghe trực tiếp toàn bộ lời đọc.** Bản dựng đã xuất thành công; các phép kiểm kỹ thuật đạt. Trong các frame đã xem không phát hiện blocker/major còn mở. Không coi ASR là thay thế việc nghe.

## Bản được kiểm

- File: `exports/2026-040-ds40-so-dem-khong-bao-gio-cai-nhau.vi.all.mp4`.
- SHA-256: `868e1ee9102ecc2ad8a4830ea5dc2e89b6c2c30d5f3d1f799fe400ab320993bc`.
- Thời lượng MP4: **84.666667s**; 1080×1920, H.264 yuv420p, **24fps** (ngoại lệ Lemo của dự án), AAC stereo 48kHz.
- Âm lượng đo trên chính file trên: **−14.0 LUFS integrated**, true peak **−1.7 dBFS**; không clip theo phép đo. Bằng chứng `exports/qa-probe.json`, `qa-loudness.txt`.
- Decode/blackdetect chạy hết file, exit0; **0 khoảng đen ≥0.04s** (`qa-blackdetect.txt`).

## Nội dung, phụ đề, bố cục

| Mục | Kết quả |
|---|---|
| Script / VO text / captions | Ghép cue của từng beat khớp `vo.json` và script đã duyệt, bỏ Markdown/chỉ dẫn âm thanh. Thuật ngữ phụ đề giữ nguyên chữ gốc; có outro cố định. |
| Cues | 36 cue; 0 cue dưới1.2s, 0 chồng thời gian, 0 cue vượt2dòng theo font thật. |
| Layout tự động | Chạy độc lập 240 pha: **0 errors,0 tight**. Kiểm chữ/nhân vật/đồ vật/title/subtitle; không thay thế kiểm mắt. |
| Frame kiểm bằng mắt | Xem ảnh trích từ MP4 cuối ở kích thước đủ lớn: midpoint **mọi beat** (kể cả outro), các mốc chuyển Engineering/cảnh kỹ thuật/outro; ds41 xem thêm đầu/cuối beat1–6. Danh sách chính xác bên dưới. Không thấy chồng hình/chữ ngoài ý đồ hoặc tràn vùng an toàn trong mẫu này. |
| Hook / kết | Hook hiểu được khi tắt tiếng; có câu kết, teaser và hai dòng Làng hư cấu/Giọng đọc TTS ở outro. |
| Publish | `publish.md` có mô tả vi cho3nền tảng, nguồn chính thống, disclaimer làng hư cấu và TTS; con người đăng. |
| License | `assets/LICENSES.md` liệt kê nhạc/mẫu thu CC0, font OFL, engine MIT, đồ hoạ dự án và TTS. |
| PII / bí mật | Hình dựng, số minh hoạ; không phát hiện thông tin nhạy cảm trong source hoặc các frame đã xem. |

### Mốc frame đã xem của MP4 cuối

- Giữa từng beat: 2.470, 7.250, 12.070, 17.730, 22.630, 26.730, 31.910, 37.450, 44.470, 51.370, 57.510, 64.210, 69.710, 74.660, 79.560, 83.270s.
- Chuyển cảnh: 34.820, 48.860, 61.140, 81.940s.

Các ảnh đủ kích thước ở `exports/review-frames/`; đã trích **187 mốc** gồm mỗi giây + đầu/giữa/cuối beat và chuyển cảnh. **Chỉ danh sách `qa-viewed-times.json` là ảnh reviewer đã thực sự xem**; không khẳng định đã xem hết 187 ảnh. Kết quả hình ở đây là kiểm mẫu cộng kiểm240pha bằng công cụ, chưa phải duyệt xem liên tục toàn bộ video.

## Lỗi đã sửa trong production

- Beat12: đã thay cặp8+2 của tình huống vượt kho bằng bảng5phần quyền2 khi chuyển sang escrow; mẫu10=5×2 đúng, không còn ngụ ý chia trước mà cả hai vẫn dùng chung phần còn2.
- Beat10: hàng giảm ghi **ô giảm**, title PN-Counter áp cho cả hai hàng. Không gọi riêng hàng giảm là PN-Counter.
- Phụ đề cân hai dòng; câu chốt được giữ5.2s, không kéo caption sang teaser.

## Cần nghe trước khi duyệt gate

Nghe **toàn bộ MP4**, đối chiếu script; kiểm nhạc có lấn lời, từ đồng âm, phát âm và nhịp ngắt. Các mốc ASR dưới đây chỉ là danh sách ưu tiên nghe, **không phải lỗi đã được xác nhận**. Nhận dạng có thể sai ngay cả khi âm thanh đúng.

| Beat | Khoảng VO | Chênh lệch ASR ghi trong vo.json |
|---|---|---|
| 1 | 0.00–4.64s | gốm → cố; số → sổ |
| 3 | 9.56–14.28s | sổ → tôi |
| 5 | 20.88–24.08s | xóm → sóng |
| 6 | 24.38–28.78s | bao → sau |
| 7 | 29.08–34.44s | cái → cây; chè → trẻ; hai → hài |
| 8 | 34.74–39.86s | crdt → c r d t; sao → so |
| 9 | 40.16–48.48s | gộp → group |
| 10 | 48.78–53.66s | mỗi → nối; p → phê |
| 11 | 53.96–60.76s | cái giá → (bỏ) |
| 13 | 67.36–71.76s | khác → các |
| 14 | 72.06–74.06s | nấy → đấy |
| 15 | 77.26–81.26s | lái → lại; chỉ → chị |

Sau khi nghe/xem trọn bản cuối và xác nhận không còn lỗi major, reviewer mới chuyển `gates.qa: passed`. Hiện `stage: qa`, `gates.qa: pending`; không đánh dấu publish-ready.
