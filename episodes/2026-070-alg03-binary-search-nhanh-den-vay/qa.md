# QA — 2026-070-alg03-binary-search-nhanh-den-vay (Vì sao Binary Search nhanh đến vậy?)

## Lần 1 — bản Lemo `spreadsheet` (2026-12-06), QA độc lập

- **File kiểm:** `exports/alg03-binary-search-nhanh-den-vay.vi.mp4`, `exports/subtitles_vi.srt`, `exports/poster.jpg`; đối chiếu `script.vi.md` v1, `fact-check.md` (passed + delta), `storyboard.md`, `video/BUILD-NOTES.md`, `video/words.json`, `assets/LICENSES.md`, `pronunciation.tsv`; luật `series/tech-shorts/style.md`, `production-lemo.md`, `docs/04-platform-specs.md`.
- **Cách kiểm:** ffprobe, ebur128 (true peak), silencedetect; trích frame nguyên khổ 1080×1920 từ chính mp4 tại 0 / 1 / 4,5 / 15 / 22 / 25,6 / 34,5 / 40 / 47 / 56 / 61 / 62 / 68 / 70,3 / 72 s + poster, và tấm ghép 1 khung/giây toàn phim (kể cả các khung hop/chuyển cảnh); đo tâm bằng nét mực (PIL) trên các frame đã xem; chạy lại `check_center.mjs`, `check_clusters.mjs`, `check_layout.mjs`; đối chiếu mốc cụm phụ đề với `words.json`; chạy lại Whisper medium (`scripts/tts`) trên **audio của mp4 cuối**, từng nhịp theo `vo.json`. Không sửa video/code.
- **Kết quả: PASSED kèm ghi chú** — 0 blocker · 0 major · 7 minor · 5 nit, và danh sách "người phải tự nghe" (QA không nghe được âm thanh; chỉ có ASR).

## Spec
1080×1920 · 24/1 CFR (1735 khung; style Lemo cố định 24 fps, docs/04 cho phép) · H.264 High yuv420p, tv, bt709 / AAC 48 kHz stereo · **72,292 s** (30–90 s) · **−14,1 LUFS**, LRA 1,5 LU, **true peak −1,8 dBTP** (≤ −1,5) · silencedetect −55 dB / 0,3 s: **47,10–47,40** và **60,90–61,20** (đúng hai lặng thiết kế) · poster 1080×1920 (bảng đủ 4 hàng, `O(log n)`/`O(n)`, "theo công thức").

## Công cụ của dự án (chạy lại)
- `check_center.mjs` (1447 khung): khung, tiêu đề, phụ đề, ô, SourceTag, outro, nhãn TTS: lệch lớn nhất **0,00 px**.
- `check_clusters.mjs`: code B1/B5 x 296,1–783,9; thẻ hook, dải mini, hàng 13/20 ô, mảng 8 ô, bảng 3 cột: tâm **540,00**.
- `check_layout.mjs`: chồng 0 · ngoài vùng an toàn 0 · sát 1 (`tk3a | tk3b`, hở 12 px, 66,85–68,15 s; không chạm). 105 khung đang cuộn tool bỏ qua, tôi xem tay trên tấm ghép.
- Đo nét mực độc lập trên frame mp4: tiêu đề 190–889, ghi chú n 310–769, phụ đề (0 / 15 / 40 / 47 / 56 / 61 s), tiêu đề bảng 330–750, ô chốt B9 315–764, code 296–783, câu outro 301–778, nhãn TTS 350–729: **tâm 539,5–540,0** (= x=540 theo toạ độ pixel). Đạt.

## Đối chiếu nội dung
- **Mở đầu hiện đủ thông tin (frame 0):** tiêu đề, nhãn n, hai thẻ "tối đa 1.000.000" và "tối đa 20", code `find` 11 dòng trọn khung, phụ đề đã có chữ. Hiểu được khi tắt tiếng. Đạt.
- **Không chip mã tập** (không "ALG · 03") ở frame nào đã xem. Đạt.
- **Số bằng chữ số** trên hình và phụ đề ("1 triệu", "20 lần", "13 lần"). Đạt.
- **Không "đúng một nửa"**: grep `.srt` không có; trên hình chỉ "ít nhất khoảng một nửa" (68 s) và phụ đề "nhiều nhất một nửa". Đạt.
- **Nhãn "(theo công thức)"** ở hàng n = 1.000.000.000 → 30: có ở 40 s, 47 s và poster. Đạt.
- **Nhãn "Giọng đọc tạo bằng TTS (AI)"** ở khung cuối (72 s) đọc được, tâm 540. Đạt.
- **Chữ/code/số khớp script + delta**: code `find` khớp từng ký tự `research/code/onscreen_alg03.py`; mảng 16 số, bước lo/hi/mid, `16 → 8 → 4 → 1`, "chia đôi: 4 lần", "tuần tự: 13 lần", bảng 5/10/20/30, `⌊log₂ n⌋ + 1` (glyph hiện ở thanh công thức 40 s), `2^19 = 524.288 < 1.000.000 < 2^20 = 1.048.576`, "20 là trường hợp xấu nhất; tìm 38 chỉ cần 4", hai thẻ điều kiện, mảng `[8, 2, 14, 5, 11, 17, 20, 23]` với 8 và 14 đỏ, "find bỏ sót: 8 và 14", SourceTag Java, `bisect_left(a, 38)` → `12`, "có hay không: kiểm i < len(a) và a[i] == x", ô chốt B9 (m1). Khớp. Từ "vượt" được giữ.
- **Không có nhịp 8b** (không Bloch/Java mid overflow). Đạt. Không OPINION/EXPERIENCE trong script nên không có nhãn cần giữ.
- **License asset** (`assets/LICENSES.md`): Inter, IBM Plex Mono, Noto Sans Math (OFL), sample VCSL và VSCO CC0, foley tự tạo, giọng Hải Đăng (đã xác nhận 2026-11-27, nhãn AI). Đủ. SourceTag Javadoc là trích dẫn ngắn có nguồn, không cần mục riêng.
- **Phụ đề**: 30 cụm, ≤ 2 dòng × 30 ký tự, mỗi cụm ≥ 1,5 s (kiểm bằng script), mốc đầu cụm khớp `words.json` (±0,1 s) ở cả nhịp 1–9; srt có cả câu outro, outro không burn thêm phụ đề (chữ đã trên bảng).
- **Mô tả có dòng ghi chú TTS**: thuộc `publish.md`, chưa có ở bước này (chưa kiểm được; xem "Chưa kiểm được").
- **PII / nhạy cảm**: không có (chỉ vỏ bảng tính generic, địa chỉ ô, "Sheet 1"). Đạt.

## ASR (Whisper medium trên audio của mp4 cuối)
| Nhịp | Chữ đúng (`tts_text`) | ASR nghe | Kết luận |
|---|---|---|---|
| 1 | một số trong một triệu… hai mươi lần | khớp ("20 lần") | Đạt |
| 2–4 | khớp từng chữ (có "Hử/Bỗi/cân" là lỗi nhận dạng ở âm đầu) | | Nghe lại âm đầu "Thử", "Mỗi", "cần" |
| 5 | "lô … hi … vượt hi" | "Lô … Hy … Lô vượt Hy" | "lô" và "vượt" nghe đúng; "hi" nghe ra /hai/ nhất quán (Hy), không bị đọc thành số 2. Vẫn cần người nghe xác nhận |
| 6 | "ô của lốc en; … ô của en" | "ô của LOKN", "ô của N" | **Cần nghe**: "lốc en" có bị dính thành một âm ("lốc-kờn") không; `words.json` cũng nghe "LOC N" |
| 7 | "phần tử giữa ngay, như mảng hay list Python" | "phần tử **dẫn** ngay … list python" | **Cần nghe** "giữa" (ASR nghe "dẫn", ở 51,3–51,5 s); "list" nghe ra "list" (không đọc "lít") |
| 8 | "Python … mô-đun bisect … trả vị trí chèn" | "Python … mô đun **BX** … vị trí **trèn**" | **Cần nghe** (ưu tiên): "bisect" bị nghe thành "BX" (57,64–58,0 s, 0,36 s) có thể là đọc nuốt âm; "chèn" nghe "trèn" (phụ âm đầu) |
| 9, outro | khớp ("20 lần", "Follow kênh…") | | Đạt |

## Lỗi

| Timestamp | Mô tả | Hạng mục | Mức |
|---|---|---|---|
| 57,6–58,0 | ASR nghe "bisect" thành "BX" (quá ngắn 0,36 s). Nếu thật sự đọc nuốt, người nghe không nhận ra tên module (khớp ghi chú `asr_diffs`). Chưa kết luận được bằng ASR. | giọng TTS | minor (chờ người nghe; nâng major nếu nghe sai) |
| 44,8–45,3 | "ô của lốc en" ASR nghe "LOC N/LOKN". Cần nghe xem "lốc" và "en" có tách rõ. | giọng TTS | minor (chờ người nghe) |
| 51,3–51,5 | "giữa" nghe "dẫn" ở nhịp 7 ("phần tử giữa ngay"). Nghĩa của câu phụ thuộc từ này; phụ đề vẫn đúng. | giọng TTS | minor (chờ người nghe) |
| 59,2–59,6 | "chèn" nghe "trèn". Phụ đề đúng. | giọng TTS | nit (chờ người nghe) |
| 61,5–62,0 và 6,0–6,9 và 47,4–47,9 | Sau mỗi hop cuộn, khung gần trống ≈ 0,5–0,75 s (chỉ vỏ bảng + phụ đề). Có chủ ý (hop 0,46 s ở khoảng nghỉ) nhưng ở 61,2–62,0 phụ đề "Tóm lại" đã chạy khi hình chưa có gì. | hình / nhịp | minor |
| 25,6 | Cặp chip "chia đôi: 4 lần" / "tuần tự: 13 lần": lúc mới có chip trái, cụm không đối xứng quanh 540 (luật production-lemo: cụm hai thẻ phải đối xứng ngay cả khi mới một thẻ). Khi đủ cặp thì đối xứng. | bố cục | minor |
| 22,0 | Chuỗi `16 → 8 → 4` đang gõ nên ink lệch trái 26 px (tâm 514) cho đến khi gõ `→ 1`. Chuỗi đủ thì tâm 540. Tương tự outro 70,3 s: dòng 2 đang gõ lệch trái so với dòng 1 đã căn giữa. Chỉ là gõ dở. | bố cục | nit |
| 56,0 | Zoom ×1,06 ở nhịp 7: viền hộp SourceTag/"find bỏ sót" ra x 165–915 (ngoài x 180–900), chữ bên trong vẫn trong vùng. Cận cảnh được phép, nhưng cần có trong storyboard (BUILD-NOTES mục 1 đã ghi). | vùng an toàn | nit |
| 25,6 | Khung chọn ô hero (gạch vàng) của ô đếm "1" đè lên mép ô "2". | chồng hình nhỏ | nit |
| toàn phim | Cỡ chữ dưới docs/04: tiêu đề 56 px, phụ đề 40 px, code 34 px, nhãn ≥ 30 px, số trong ô đếm/dải 24 px (ô `2 5 8…` dải mini ở 61 s ≈ 24 px). Đã ghi là mục mở chờ chủ kênh như ALG-01/02; số trên dải mini/ô đếm không phải chữ cần đọc theo lời. Trên điện thoại vẫn đọc được các chữ chính. | khả năng xem | minor |
| poster.jpg | Poster là khung bảng (44 s), có thông tin chính nhưng **không có tiêu đề/câu hỏi** của video nên đứng riêng thiếu ngữ cảnh. Đề xuất: lấy khung 0 s (có tiêu đề + hai con số) hoặc khung ghép. | poster | minor |
| 68,4–72,3 | Hộp outro có khoảng trống phía dưới lớn hơn phía trên (chữ lệch lên ≈ 25 px trong hộp). Chỉ thẩm mỹ. | thẩm mỹ | nit |
| 44,5–47,1 | Thẻ `O(n)`/`O(log n)` chỉ hiện ≈ 1,1 s (BUILD-NOTES: chưa chạy `readcheck`). Tôi thấy ở 47 s cả hai nhãn đọc được; đề nghị giữ ≥ 1,5 s nếu còn chỗ. | thời gian đọc | minor |

Ghi chú: không có nhấp nháy mạnh (marching ants nhẹ, con trỏ nháy 4 Hz ở thanh công thức, tần số < 5 Hz, diện tích nhỏ); không có chồng hình rõ nào ở các frame đã xem (nhãn `lo`/`mid`/`hi` cách ô ≥ 8 px; ô a[mid] và mid sát nhưng không đè).

## Chưa kiểm được / người phải tự nghe
1. Nghe một lượt toàn phim có tiếng (QA chỉ có ASR): ưu tiên 44,5–45,5 s ("ô của lốc en"), 51,2–51,6 s ("giữa"), 57,3–58,0 s ("mô-đun bisect"), 59,0–59,6 s ("chèn"), 26–35 s ("lô", "hi", "vượt"), nhịp ngắt ở các khoảng lặng 47,1–47,4 và 60,9–61,2 s, và "một triệu" / "hai mươi" ở 0–6 s.
2. Cách đọc "Python", "list" nghe đúng theo ASR; "n" đọc "en" nghe được ở 38–47 s.
3. `publish.md` (mô tả có dòng ghi chú TTS) chưa tồn tại ở bước này; kiểm ở publisher-prep. Bật nhãn AI khi đăng.
4. Preview trên app thật: 24 fps, UI nền tảng so với thanh trạng thái/thẻ sheet ở y ≥ 1800 và phụ đề đáy y 1336–1436.

## Khuyến nghị (không bắt buộc cho pass)
1. Nếu người nghe xác nhận "bisect" nuốt âm: thêm cách đọc vào `pronunciation.tsv` (vd. "bai-sếch") rồi render lại nhịp 8 bằng `render.py` (nhịp độc lập), hoặc ghi "bisect" bằng phiên âm trong `tts_text`.
2. Giữ chip trái 25,6 s ở vị trí đối xứng khi có một thẻ, hoặc để hai chip hiện cùng lúc.
3. Poster: dùng khung có tiêu đề.
4. Rút khoảng trống sau hop 61,2 s (đưa ô "Đã sắp xếp" lên sớm 0,3 s).


## Thay đổi sau gate (2026-12-06): đổi tên biến `lo`→`low`, `hi`→`high`
- Theo yêu cầu của chủ kênh: đổi ở lời đọc (nhịp 5), chữ trên hình (code `find`, thẻ, dải mini, nhãn bất biến `a[low..high]`, thanh công thức) và phụ đề. `research/code/onscreen_alg03.py` + `output.txt` được tính lại (assert vẫn đạt, số liệu không đổi); dòng code ≤ 27 ký tự.
- Chỉ là đổi tên biến, không đổi khẳng định nào; chưa chạy lại QA/ASR độc lập trên mp4 mới. Lời đọc nhịp 5 tổng hợp lại (hạt giống 8, đệm đuôi 0,08 s để giữ nguyên mốc các nhịp sau, tổng 71,16 s). Hộp code và thẻ `low`/`high` được nới rộng cho vừa chữ dài hơn. Cần người nghe lại nhịp 5 ('low', 'high' đọc tiếng Anh).

- (2026-12-06, sau đó) Đồng bộ cách đọc "high" ở nhịp 5 theo yêu cầu của chủ kênh: lấy mẫu "high" ở câu "nó nằm trong khoảng từ low đến high" (4,385–4,60 s trong beat_05.wav, crossfade 6 ms) ghép vào 3 chỗ còn lại ("low và high", "kéo high xuống", "Low vượt high"). Tổng nhịp 5 vẫn 9,76 s (bớt khoảng lặng đuôi), tổng 71,16 s. Whisper căn mốc nghe đủ 4 chỗ là "high". Chưa QA nghe độc lập.
