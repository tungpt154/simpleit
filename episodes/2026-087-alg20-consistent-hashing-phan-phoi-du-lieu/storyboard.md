# Storyboard — ALG-20 "Consistent Hashing giúp phân phối dữ liệu ra sao?"

Công cụ: Lemo-Opuscar, style `risograph` (lý do và treatment: `video/TREATMENT.md`). 1080×1920, 24 fps (ngoại lệ Lemo), 77,42 s (lời đọc 76,22 s kể cả outro + 1,2 s giữ khung cuối). Mốc từng nhịp theo `assets/audio/vo.vi/vo.json`; mốc từng từ theo `video/timeline.json`.

Ba mực: **xanh** = chữ, nút cũ, khung; **vàng** = khoá giữ nguyên; **san hô** = đổi / nút mới E. Căn trục x=540 (đo bằng nét mực, `video/tools/check_center.mjs`). Nhãn "mô phỏng, dữ liệu giả định" hiện suốt (nhịp 2–7 ở đầu khung; nhịp 1 và 8 có nhãn dài).

## Chữ trên màn hình (nguồn cho delta fact-check)

Cột "Nguồn": **S** = nguyên văn bảng "Kịch bản" của `script.vi.md`; **C** = chạy từ `research/code/` bởi `video/tools/make_onscreen.py` (có assert); **MỚI** = chữ mới của phim, cần delta fact-check.

| Nhịp | Chữ | Nguồn |
|---|---|---|
| 1 | `Consistent Hashing giúp phân phối dữ liệu ra sao?` (3 dòng) | S (tiêu đề) |
| 1 | `mod N : 7955 / 10000` · `ring  : 2049 / 10000` | C (`snippet_output.txt`) |
| 1 | `79,5%` · `20,5%` (trên hai thanh) | S (hai thanh 79,5% vs 20,5%), C |
| 1 | `khoá đổi nút` · `khoá giữ nguyên` (chú giải ô san hô / vàng) | **MỚI** (cũng ở nhịp 6) |
| 1 | `Mô phỏng, dữ liệu giả định:` / `10.000 khoá, 4 → 5 nút,` / `vòng 100 điểm/nút` (→ vẽ bằng nét) | S |
| 1 | `chạy thử Python 3.9.6` | S (SourceTag) |
| 2–7 | `mô phỏng, dữ liệu giả định` (nhãn đầu khung) | S |
| 2 | `nút = h(khoá) % N` · `h % 4 → h % 5` · `(khoá đổi nút khi hai kết quả khác nhau)` | S |
| 2 | `h % 4` · `h % 5` (nhãn hai hàng ô) | **MỚI** |
| 2 | `minh hoạ, không phải số đo: h = 0..19` (thay cho `minh hoạ: 20 khoá, h = 0..19`; hai hàng 20 ô; ô san hô = `h % 4` khác `h % 5`: 16/20, ô vàng 4/20 tính bằng `i % 4 == i % 5`, i = 0..19) | **MỚI** (hình minh hoạ, ghi rõ "minh hoạ") |
| 2 | `“adding or removing a shard reassigns most keys”` · `(Azure Architecture Center, Sharding pattern)` | S |
| 2 | `N/(N+1) = 80% khi N = 4` · `(N = số nút cũ)` | S |
| 3 | `mod N: 7955 khoá đổi nút` · `→ 5980 chuyển giữa các nút cũ` | S |
| 3 | nút `A` `B` `C` `D` `E`; 4 mũi tên san hô dày giữa A–D (phía 5980) và 2 mũi tên mảnh vào E (ít hơn) | **MỚI** (hình; độ dày chỉ biểu thị "phần lớn" so với "ít", không đúng tỉ lệ) |
| 4 | `h(key)` → `một điểm trên vòng` (→ vẽ bằng nét); nhãn `h(key)` cạnh chấm vàng | S |
| 4 | `giá trị băm lớn nhất quay về nhỏ nhất` (3 dòng, trong vòng) | S |
| 4 | nút `A` `B` `C` `D` trên vòng 1 điểm/nút: vị trí = `h(n + "#0")` thật; chấm vàng = khoá `key-0` (kết quả đi theo chiều kim đồng hồ tới B, qua điểm quay về 0) | **MỚI** (hình, tính bằng code) |
| 4 | `minh hoạ: 1 điểm/nút` (nhãn nhỏ dưới vòng, cạnh khối code) | **MỚI** (nhãn) |
| 4 | khối code `lookup` (3 dòng của `snippet.py`, dòng `i = bisect.bisect(ring, (h(key), ""))` xuống dòng hiển thị, nội dung không đổi) | C |
| 5 | `nút cũ` · `nút E` (chú giải trong vòng) | **MỚI** |
| 5 | `ring: 2049 khoá chuyển` · `(mỗi nút 100 điểm)` | S |
| 5 | `mod N: 5980` (gạch mờ) · `chuyển giữa nút cũ: 0` | S (số 5980 từ nhịp 3) |
| 5 | vòng: 720 ô, ô xanh bán sắc = nút cũ, ô san hô = đổi chủ sang E (147/720 ô, tính từ `lookup` thật, assert: mọi ô đổi chủ đều sang E); vòng tròn nhỏ ngoài vòng = 100 điểm của E | **MỚI** (hình) |
| 6 | `1/(N+1)` · `≈ 1/(N+1) là kỳ vọng,` / `N = số nút cũ (N = 4 → 20%);` / `20 bộ khoá giả định:` / `19,1%–20,7% (N = 4 → 5)` | S |
| 6 | `N = 99 → 100` · `mod N: 99,0%` · `vòng (100 điểm/nút): 0,9%` + hai thanh san hô/vàng | S, C |
| 7 | `1 điểm/nút: nút nặng nhất = 1,81 ×` / `trung bình (nút nhẹ nhất 0,30)` | S |
| 7 | `100 điểm/nút (virtual node): 1,10` / `(nhẹ nhất 0,88)` | S |
| 7 | `đổi lại: vòng có 400 điểm thay vì 4` | S |
| 7 | vòng 4 cung (tải thật 1 điểm/nút) rồi 400 điểm; khối code `build_ring` (dòng `return sorted(...)` ~80 ký tự xuống dòng hiển thị, nội dung không đổi) | C, **MỚI** (hình) |
| 8 | `Chia dư:` · `đổi N → xáo gần hết` · `Vòng băm + virtual node:` · `khoảng 1/(N+1) khoá` · `(N = số nút cũ),` · `chỉ sang nút mới` (gạch chân san hô) | S |
| 8 | `Mô phỏng, dữ liệu giả định` · `kiến thức lập trình` (bỏ dấu "·" đầu dòng 2) | S |
| 9 | `Follow kênh và ấn thích` · `để không bỏ lỡ video mới!` · `Giọng đọc tạo bằng TTS (AI)` | outro cố định |
| 1–8 | Phụ đề đốt vào hình = lời đọc (số bằng chữ số), 31 cụm, `subtitles_vi.srt` | `vo.json` |

Chữ nhỏ ≥ 30 px (nhãn, chú giải, nguồn); phụ đề 40 px; code 32 px (dưới 34 px của `docs/04`, mục mở đã ghi ở `series/tech-shorts/production-lemo.md`); vòng 1 điểm/nút ở nhịp 4 là minh hoạ khái niệm (vị trí thật nhưng chỉ 4 điểm), nhịp 5 mới là vòng 100 điểm/nút.

## Nhịp (thời điểm theo `vo.json`)

| # | Giây | Hình | Máy | Ghi chú căn giữa / bố cục |
|---|---|---|---|---|
| 1 | 0–9,66 | Tiêu đề 3 dòng, hai dòng kết quả + hai thanh 720 px (x 180–900), chú giải, nhãn mô phỏng, SourceTag | khung đứng yên; bản in lăn mực 0,25–1,6 s | khung thanh đối xứng quanh 540; chữ ở hai đầu thanh căn trái/phải trong khung 720 |
| 2 | 9,66–18,12 | hai hàng 20 ô, thẻ trích Azure, N/(N+1) | top-down, quét chuyển cảnh | tâm 540 |
| 3 | 18,12–25,7 | hình thoi A–D + E ở giữa | khoá cảnh (bỏ parallax ngang theo QA M1) | tâm ink 540 mọi khung |
| 4 | 25,7–34,08 | vòng, khoá, mũi tên cung, khối `lookup` | khoá cảnh | khối code căn giữa theo khung thẻ |
| 5 | 34,08–44,06 | vòng 720 ô, bản san hô quét, 2049 / 0 | đẩy sâu 2,35× vào dải bán sắc (có khung cửa sổ), rồi lùi | cụm vòng tâm (540, 700); chú giải `nút cũ`/`nút E` (ô + chữ) đặt tâm 540 |
| 6 | 44,06–54,04 | `1/(N+1)`, hai thanh 99,0% / 0,9% | khoá cảnh | thanh 720 px |
| 7 | 54,04–65,86 | vòng 4 cung → 400 điểm, ba khối chữ, khối `build_ring` | đẩy chậm ×1,00 → ×1,12 (chỉ vòng), lệch bản đá + snap lúc cân | tâm (540, 545); nhãn nút A–D đặt trong lòng vòng (bbox = vòng) |
| 8 | 65,86–73,42 | hai dòng chốt | khoá | tâm 540; vàng tắt, chỉ xanh + một gạch chân san hô |
| 9 | 73,42–77,42 | outro, double-hit xanh + san hô | khoá | bản xanh lệch -2 px, bản san hô +6 px (double-hit) để bbox hai bản, đo trên mp4, tâm 540 |

Chuyển cảnh = **trục lăn quét** trái → phải (cảnh mới được in lên trên cảnh cũ), không mờ dần.
