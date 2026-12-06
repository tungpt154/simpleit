# BUILD-NOTES — ALG-03 (spreadsheet, 1080×1920, 24 fps, 72,30 s)

Dựng lại: `sh video/build.sh` (≈ 1,5 phút; 1735 khung, 2 worker; không render lại lời đọc; Whisper chỉ khi `ALIGN=1`). Ra `exports/alg03-binary-search-nhanh-den-vay.vi.mp4`, `subtitles_vi.srt` (30 cụm, có outro), `poster.jpg` (t = 46,6 s: bảng đủ 4 hàng + hàng 20 ô + chú thích + `O(log n)` và `O(n)`, không phụ đề).

## Kiểm đã chạy
- `ffprobe`: h264 yuv420p tv bt709, 1080×1920, 24 fps, 72,29 s; AAC. Loudnorm −14,1 LUFS (LRA 1,5), peak mẫu −1,8 dBFS (trần limiter −1,9; true peak chưa đọc riêng được từ ebur128, nhưng limiter có oversample của mux.sh đặt ≤ −1,5 dBTP). `silencedetect −55 dB`: 47,10–47,40 và 60,90–61,20 (đúng hai lặng thật; mix.py in nhạc/foley/nền = 0 trong hai đoạn).
- `tools/make_onscreen.py`: chạy lại `research/code/onscreen_alg03.py`, so với `output.txt`, assert mảng 16 số, 4 bước (mid 7/11/13/12), 13 lần tuần tự, bảng 5/10/20/30, `2^19 … 2^20`, `bisect_left = 12`, mảng chưa sắp xếp và `[8, 14]`, câu outro = `series/dinh-sinh/outro.vi.txt` → `onscreen.json`. film.js lấy số từ file này (nhãn chữ là literal của storyboard).
- `prepare.py`: assert lời đọc 71,16 s, từng chỉ số từ Whisper trong bảng `A` và danh sách cụm (đúng chữ nghe được), ghép phụ đề từng nhịp = lời đọc (số bằng chữ số; không phân biệt hoa/thường/dấu câu), ≤ 2 dòng × 30 ký tự, NFC, NBSP trong cụm cố định, mỗi cụm ≥ 1,5 s (ngắn nhất 1,52 s).
- `check_center.mjs` (mọi khung, bước 0,05 s, nét mực `actualBoundingBox`; gõ dở không đo): tiêu đề, ô gộp, khung ô, phụ đề, SourceTag, câu outro, nhãn TTS: lệch 0,00 px. `check_clusters.mjs`: khối code B1/B5 (x 296,1–783,9), cặp thẻ hook B1/B9, dải mini 16 ô, hàng 13 ô, hàng 20 ô, mảng 8 ô, hàng 3 ô, cặp ô B8, bảng 3 cột: tâm 540,00.
- `check_layout.mjs` (khoảng hở ≥ 12 px): chồng 0, ngoài vùng an toàn 0, sát 1 (`tk3a | tk3b` hở 12 px ở ô chốt B9, mép dưới). 105 khung đang cuộn (7 cú hop) bỏ qua.
- Font: Inter có `→ ₂ ² ≠ · “ ”` và đủ tiếng Việt; **Inter và IBM Plex Mono thiếu `⌊ ⌋`** (kiểm bằng fontTools trên bản tải về) → thêm `Noto Sans Math` (OFL) làm font dự phòng chỉ cho hai ký tự này trong chuỗi font (`UI`, `MONO`). **Lưu ý:** công thức `⌊log₂ n⌋ + 1` hiện ở thanh công thức (cỡ nhỏ); cần nhìn kỹ trên frame render (xem mục mở).

## Khung đã xem
Nguyên khổ 1080×1920 từ mp4 cuối (extract bằng ffmpeg): 0,5 · 4,6 · 6,4 (giữa hop) · 15,6 · 22,3 · 44,9 · 47,6 (giữa hop) · 55,8 · 67,9 · 71,9 · poster. Từ `still.mjs` (cùng mã vẽ, trước vài sửa cỡ/giãn dòng cuối): 0 · 2,2 · 6,9 · 8,5 · 10,4 · 11,6 · 14,9 · 19,5 · 21,0 · 22,0 · 23,4 · 25,5 · 29 · 33,9 · 39,5 · 42 · 45 · 49 · 51 · 55,6 · 60,5 · 64 · 67,8 · 69,5 · 71,5 (xem dạng tấm ghép 540 px/khung, không nguyên khổ).
Lỗi đã sửa sau khi xem: mã `find` lệch phải (đo `textAlign` sai); phụ đề frame 0 bị mờ hết; `find bỏ sót` gõ lệch tâm (đổi sang căn theo chuỗi đầy đủ); đẩy ×1,10 cắt thẻ 1 ở mép trên (đổi ×1,06, tâm đẩy y 700); dòng chữ sát nhau ở tiêu đề, nhãn n, thẻ, ô khoảng, `bn0/bn1`, SourceTag; ô `=` sát ô lime B9.
**Chưa xem nguyên khổ:** 36,2 · 61,4 (đã extract, chưa mở), và mọi khung ngoài danh sách trên (kể cả 52 · 59,4 · 60,6 trên mp4 cuối).

## Lệch khỏi storyboard (ghi để QA)
1. **7b không cuộn 420 px/phóng ×1,15**: toàn bộ B7 vừa một khung (thẻ 1, thẻ 2, nhãn, mảng, nhãn bỏ sót, SourceTag đều trong y 380–1070); thay bằng đẩy nhẹ ×1,06 (53,2–54,2 s) quanh y 700, trả về ×1 trong cú hop sang B8. Kéo ×0,94 ở 68,2–69,2 s khi ô gộp outro mở (nhãn TTS 32 px → 30 px sau kéo).
2. Cuộn giữa các nhịp (hop 0,46 s) đặt ở khoảng nghỉ giữa hai nhịp lời đọc; các hop H5 (47,40) và H7 (61,20) bắt đầu ngay sau hai lặng thật. Thêm nhoè dọc 5 mẫu khi cuộn.
3. Hook: hộp tiêu đề cao 150, nhãn n cao 92, hai thẻ y 266–486, hộp code y 498–… (bước dòng 41 px thay cho 43) để giữ khoảng hở ≥ 12 px giữa các dòng; tiêu đề 56 px (storyboard 60), số trong thẻ vừa 300 px nên ≈ 62–64 px.
4. Hero ở B1 nằm trên thẻ chia đôi (storyboard: ô `20`), không hop sang A1 cuối nhịp (hop cuộn đã đưa sheet đi).
5. B3: ô kết quả gõ hai lần (`a[mid]=23 < 38`, rồi ` → lo = mid + 1`); B4: ô này thành ô "Khoảng cần xét…" (cùng vị trí). Thanh công thức cỡ 26 px mono để vừa 35 ký tự `lo=12 hi=12 mid=12 · 38 = 38 → thấy`. Các bước 2–4 gõ ~0,8–0,9 s mỗi chuỗi (34–41 ký tự/s, nhanh hơn dải 14–30 của STYLE).
6. B5: highlight theo mốc Whisper (Phần 31,40 → `mid`; rời 32,58 → `lo = mid + 1`; kéo 33,66 → `hi = mid - 1`; Lo 34,64 → `while`), dòng 2 được tô từ 26,50.
7. Phụ đề căn giữa x = 540, ô ghi chú vàng nhạt cao 62 hoặc 104 px (một hay hai dòng), đáy y 1436 (≤ 1440), Inter 40 px; không phụ đề trong outro (câu đã trên ô gộp); `.srt` có cả câu outro.
8. Chữ mới/giá trị trình bày: bảng "Chữ mới khi dựng" cuối `storyboard.md` (D1–D10) cần delta fact-check.
9. Cỡ chữ dưới `docs/04`: tiêu đề 56, phụ đề 40, code 34 (khung đối xứng 720 px; mục mở chờ chủ kênh như các tập trước). Chữ nhãn ≥ 30 px; số trong ô đếm/dải 24 px (giá trị ô, không phải chữ đọc theo lời).
10. Ô của vỏ (số hàng x 0–60, chữ cột, thanh công cụ y 56–230, thẻ sheet/thanh trạng thái y ≥ 1800) không đối xứng và có thể bị UI nền tảng che; không có chữ quan trọng ở đó.

## Còn mở
- Chưa nghe toàn bộ phim, chưa chạy ASR lại trên mp4 cuối; nghe "lô/hai/vượt" (nhịp 5), "ô của lốc en" (nhịp 6), "bai-sếch" (nhịp 8) theo `asr_diffs` của `vo.json`. Chưa đo `readcheck.mjs` (nhiều chữ hold ngắn: `O(n)` 1,1 s, SourceTag Java 1,4 s, ô bound/note 1,2–3 s).
- Chưa nhìn nguyên khổ `⌊log₂ n⌋ + 1` trên thanh công thức (t ≈ 39,2–41,7) để xác nhận glyph `⌊ ⌋` từ Noto Sans Math; chưa so sánh contact sheet cạnh poster demo theo DIRECTOR §11 (chỉ đối chiếu bảng 6 mục ở TREATMENT §8).
- True peak chưa đọc trực tiếp (chỉ peak mẫu −1,8 dBFS).
