# Quy trình dựng bằng Lemo-Opuscar (rút ra từ ALG-01, 2026-11-28)

Mẫu làm việc: `episodes/2026-061-alg01-0-1-cong-0-2/video/` (dark-keynote, đã qua QA). **Chép cấu trúc, không chép nội dung**: treatment, cảnh, nhạc và camera của mỗi tập phải riêng và khác demo của style ≥ 4/6 mục (DIRECTOR §11). Đọc trước: `series/tech-shorts/style.md` (quy tắc của người dùng), `~/lemo-opuscar/styles/<style>/STYLE.md`, `~/lemo-opuscar/DIRECTOR.md`.

## Trình tự

1. **Giọng đọc trước**: `scripts/tts/tts.sh scripts/tts/render.py episodes/<id> --voice "Hải Đăng" --outro --verify 3 [--gap-before N=giây ...]`. Mục tiêu lời đọc kết thúc ≤ 82 s, tổng ≤ 88 s. Kiểm `vo.json`: `tts_text` không còn chữ số, ký hiệu `\u0001`, hay số đếm "(NN)". Khoảng lặng của phim (đóng băng, trước bước ngoặt) thêm bằng `--gap-before`.
2. **`video/tools/align.py`** (copy từ ALG-01): mốc từng từ bằng Whisper → `words.json`. Chỉ số từ dùng trong `prepare.py` (bảng `A`) phải kiểm lại theo từng tập.
3. **`video/tools/prepare.py`**: mốc hình (`K`) + phụ đề (`cues`) → `timeline.json`. Phụ đề: ≤ 2 dòng × 30 ký tự, mỗi cụm ≥ 1,5 s (mục tiêu 1,8 s), không ngắt giữa cụm cố định (`GLUE`: "hai dấu bằng", "64 bit", …), nhớ chuẩn hoá NFC và dùng `split(' ')` (không `split()` vì tách cả NBSP).
4. **`video/TREATMENT.md`** trước khi viết cảnh: 3 cấu trúc ứng viên + lựa chọn, benchmark, danh sách cảnh, cue map, bảng âm thanh. Đọc DEMO.md của style **sau** treatment.
5. **`video/film.js`** (+ `engine.js` chép từ demo, khổ 1080×1920): `render(t)` thuần theo `t`; mọi mốc lấy từ `timeline.json`. Chuỗi số trên màn hình tính bằng code ở `research/code/onscreen_*.py` (có assert), không gõ tay.
6. **`video/mix.py`**: nhạc theo sample CC0 của thư viện + foley + lời đọc, nhạc ≈ 14 dB dưới lời, duck −10/−6 dB; khoảng lặng thật (digital zero) ở đóng băng.
7. **`video/build.sh`**: dựng lại toàn bộ bằng một lệnh; mux có `LEMO_COLOR=bt709` để ra yuv420p (tv range). Xuất `exports/<slug>.vi.mp4`, `subtitles_vi.srt` (có cả outro), `poster.jpg` (khung có thông tin chính, không phải khung giữa chuyển động).

## Luật bố cục đã bị QA bắt (đừng lặp lại)

- **Căn giữa x=540 bằng đo, không bằng mắt.** Máy nhắm vào một chữ phải dùng tâm **nét mực** (`actualBoundingBox`), không phải tâm ô ký tự; đo `letterSpacing`/tracking giống hệt lúc vẽ. Các cụm hai thẻ phải đối xứng quanh 540 ngay cả khi mới có một thẻ.
- Chữ trong vùng an toàn: x 180–900, y 250–1470 (phụ đề đáy ≤ 1440). Cận cảnh và chuyển cảnh được phép tràn nhưng phải ghi trong `storyboard.md`.
- **Mở đầu hiện đủ thông tin** (quy tắc 1 của người dùng); không chip mã tập; số bằng chữ số.
- Mono: tắt ligature (canvas: `letterSpacing` ≠ 0). Không dùng hai phần tử cùng màu nhấn một lúc; màu "lỗi" chỉ có trước bước ngoặt.
- Nhãn chữ nhỏ ≥ 30 px (dưới thế vẫn đọc kém trên điện thoại); các cỡ dưới `docs/04` (phụ đề 40 px, code 34 px) do khung đối xứng 720 px, đã ghi là mục mở chờ chủ kênh.

## Gate

- Chữ mới trên hình (nhãn, chú thích) phải qua **delta fact-check** (viết bảng "chữ trên màn hình" ở đầu `storyboard.md`).
- Sửa sau QA mà đổi hình: ghi vào `qa.md` là chưa qua QA độc lập, hoặc cho QA chạy delta. `status.yaml` chỉ chuyển `publish-ready` sau khi người nghe xong danh sách nghe trong `publish.md`.
- Không agent nào đăng bài.
