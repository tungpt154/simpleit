# Storyboard — 2026-061-alg01-0-1-cong-0-2

> **Bản hiện hành (2026-11-28): Lemo-Opuscar, style `dark-keynote`**. Người dùng yêu cầu đổi style vì bản Remotion "đơn điệu", bỏ chip "ALG · 01" và hiện số bằng chữ số trong phụ đề. Cấu trúc, cảnh và nhạc ở `video/TREATMENT.md`. Dựng lại bằng `cd video && sh build.sh`. Export: `exports/alg01-0-1-cong-0-2.vi.mp4` (1080×1920, 24 fps, 83,0 s; đã đạt −14,1 LUFS và −1,4 dBTP), `exports/subtitles_vi.srt`, `exports/poster.jpg`.
> Bản Remotion cũ (mục bên dưới) **không còn dùng**. Vẫn render lại được từ `shared/remotion` (composition `ALG01`).

## Chữ trên màn hình của bản Lemo (cần delta fact-check)

| Cảnh | Mốc (s) | Chữ / code trên màn hình |
|---|---|---|
| S1–S3 | 0–13.3 | cửa sổ `python3`: `>>> 0.1 + 0.2` / `0.30000000000000004` (chữ `4` đỏ) / `>>> 0.1 + 0.2 == 0.3` / `False`; cửa sổ `node` (mở lúc "không phải bug", ≈9,4 s): `> 0.1 + 0.2` / `0.30000000000000004` / `> 0.1 + 0.2 === 0.3` / `false` |
| S4 | 13.3–22.8 | `float`; "số dấu phẩy động · 64 bit"; "cách máy mã hoá 0.1 thành 64 bit:" + lưới 8×8 = `0011111110111001100110011001100110011001100110011001100110011010`; "trên hầu hết máy · IEEE 754 binary64" |
| S5 | 22.8–33.5 | "1/3 = 0.333…"; "hệ 10 · viết mãi không hết"; "1/10 (hệ 2) = 0.0" rồi một cột khối `0011` (dải lặp) bị cắt ngang; "dừng ở số bit có hạn, làm tròn"; "≈ giá trị gần đúng" |
| S6 | 33.5–39.5 | `0.1`; ba dòng `0.10000000000000000` / `5551115123125782702` / `1181583404541015625` (từ `55511…` tô đỏ); "giá trị thật đang lưu cho 0.1"; "↑ hơi lớn hơn 0.1" |
| S7 | 39.5–51.7 | thẻ `0.1` ↑, `0.2` ↑, `0.3` ↓; "lưu hơi lớn hơn" (dưới 0.1, 0.2), "lưu hơi nhỏ hơn" (dưới 0.3); thẻ `0.1 + 0.2` cạnh thẻ `0.3`, giữa là `==`; `False`; đóng băng |
| S8 | 51.7–60.2 | `>>> x = 0.1 + 0.2` / `>>> import math` / `>>> math.isclose(x, 0.3)` / `True` (màu nhấn, lần đầu); "đủ gần nhau → coi là bằng" |
| S9 | 60.2–68.7 | `>>> from decimal import Decimal` / `>>> a = Decimal("0.1")` / `>>> b = Decimal("0.2")` / `>>> a + b` / `Decimal('0.3')`; cửa sổ dưới: `>>> Decimal(0.1)` → `Decimal('0.1000000000000000055511151231257827021181583404541015625')`; "✗ chép luôn cả phần lệch" |
| S10 | 68.7–78.7 | cửa sổ S1 (chữ `4` hết đỏ); "Số thực: so có đủ gần không, / thay vì =="; "tính tiền → tập riêng" |
| S11 | 78.7–83.0 | ô `≈` màu nhấn; "Follow kênh và ấn thích để / không bỏ lỡ video mới!"; "Giọng đọc tạo bằng TTS (AI)" |
| Phụ đề | toàn phim | chữ của cột VO script v1.3 (số viết bằng chữ số), cụm ≤ 2 dòng × 30 ký tự; 0–5,34 s (nhịp 1: cảnh số khổng lồ rồi kéo lùi) không đè phụ đề, vẫn có trong `.srt` |

Các chuỗi số do máy tính ra (`research/code/onscreen_lemo.py`, có assert), không gõ tay.

---

# (Cũ) Bản Remotion

- **Công cụ chính:** remotion. Template chung `shared/remotion/` (style `series/tech-shorts/style.md`). Composition `ALG01`.
- **Dữ liệu dựng:** `video/beats.json` (layout từng nhịp) + `assets/audio/vo.vi/vo.json` (thời gian). Mốc giờ dưới đây lấy từ `vo.json`, không lấy từ cột ước lượng của script.
- **Block/component tái sử dụng:** `code`, `statement`, `compare`, `takeaway`, tiêu đề cố định, phụ đề cụm, outro.
- **Nhạc / SFX:** không dùng.
- **Giọng đọc:** VieNeu v3 Turbo, Hải Đăng, `render.py --voice "Hải Đăng" --outro --verify 3`. Tổng 80,0s, khung giữ thêm 1,2s sau outro, nên video dài **81,2s**.

## Beats

| Beat | Thời gian (vo.json) | Layout | Chuyển động | Chữ trên màn hình | Vị trí |
|---|---|---|---|---|---|
| 1 hook | 0.00–5.04 | `code` (REPL) | gõ `0.1 + 0.2` ở 0,3s; kết quả hiện ở 3,0s (màu nhấn) | `>>> 0.1 + 0.2` / `0.30000000000000004` | thẻ giữa, x=180–900 |
| 2 | 5.34–12.46 | cùng thẻ nhịp 1 | gõ `0.1 + 0.2 == 0.3` ở 5,6s; `False` (màu sai) ở 8,2s; dòng ghi chú sau đó | dòng ghi chú "Không phải bug · JavaScript cũng ra 0.30000000000000004, false"; nguồn "Python docs · chạy thử Node" | như trên |
| 3 | 12.76–22.04 | `statement` | thẻ hiện dần, dòng phụ sau 0,5s | "float = số 64 bit, / hệ nhị phân" (tô "hệ nhị phân"); "trên hầu hết máy / IEEE 754 binary64"; nguồn Python docs | giữa |
| 4 | 22.34–32.74 | `statement` mono | như trên | "1/10 (hệ 2) = / 0.0 0011 0011 0011…" (tô 3 khối `0011`); "giống 1/3 = 0.333… (hệ 10): dừng ở đâu cũng chỉ gần đúng" | giữa |
| 5 | 33.04–38.72 | `statement` mono | như trên | "0.1000000000000000055511…" (tô `55511…`); "giá trị thật đang lưu cho 0.1" | giữa |
| 6 | 39.02–49.90 | `statement` mono | như trên | "0.1 ↑   0.2 ↑   0.3 ↓" (tô `0.3 ↓`); "↑ lưu hơi lớn hơn / ↓ lưu hơi nhỏ hơn / → == ra False" | giữa |
| 7 | 50.20–58.36 | `compare` | khối ✗ hiện ngay; khối ✓ hiện ở 2,4s (lúc đọc "thay vì hai dấu bằng") | ✗ So sánh bằng == / `>>> x = 0.1 + 0.2` `>>> x == 0.3` `False`; ✓ So sánh gần đúng / `>>> import math` `>>> math.isclose(x, 0.3)` `True` | hai khối xếp dọc |
| 8 | 58.66–66.90 | `code` (REPL) | gõ từng dòng ở 0,2 / 1,2 / 2,0 / 2,8s; kết quả ở 3,4s | `from decimal import Decimal` … `Decimal('0.3')`; ghi chú `✓ Decimal("0.1")   ✗ Decimal(0.1)` | giữa |
| 9 takeaway | 67.20–76.64 | `takeaway` | thẻ hiện, dòng phụ sau 0,6s | GHI NHỚ / "Số thực: so có đủ gần không, thay vì ==" / "Tính tiền: tập riêng" | giữa |
| outro | 77.24–81.24 | outro | câu outro hiện dần | "Follow kênh và ấn thích để không bỏ lỡ video mới!"; nhãn "Giọng đọc tạo bằng TTS (AI)" | giữa |

Phụ đề: cụm ≤ 2 dòng × 30 ký tự, 40px, đáy cụm ở y≈1280. Nhịp outro không có phụ đề vì chữ đã trên thẻ.

**Khác so với cột On-screen của script, chỉ về cách trình bày:**
- Nhịp 3, 6 và các dòng phụ chỉ thêm ngắt dòng (dấu "·" thành xuống dòng ở nhịp 6).
- Nhịp 4 viết dãy nhị phân có khoảng trắng tách khối, "0.0 0011 0011 0011…", để thấy khối lặp. Các chữ số không đổi so với `0.0001100110011…` đã fact-check.
- Nhịp 1–2 dùng chung một thẻ để dòng lệnh trước vẫn còn trên màn hình.

## Metadata đăng bài (nháp)
- **Tiêu đề:** Vì sao 0.1 + 0.2 != 0.3 trong Python?
- **Mô tả:** Gõ 0.1 + 0.2 vào Python, kết quả là 0.30000000000000004. Đây không phải bug: máy lưu số thực ở hệ nhị phân, và 0.1 ở hệ này lặp mãi nên chỉ lưu được giá trị gần đúng. So sánh số thực thì dùng math.isclose. Cần số thập phân chính xác thì dùng Decimal("0.1"). Nguồn: Python docs, Floating-Point Arithmetic: Issues and Limitations. Giọng đọc được tạo bằng TTS.
- **Hashtag:** #python #laptrinh #floatingpoint #ieee754 #hoclaptrinh #alg01 #Shorts

## Ghi chú cho motion-producer / QA
- Render: `cd shared/remotion && npx remotion render src/index.ts ALG01 ../../episodes/2026-061-alg01-0-1-cong-0-2/exports/alg01-0-1-cong-0-2.vi.mp4`
- Sau render: `python3 scripts/loudnorm.py episodes/2026-061-alg01-0-1-cong-0-2/exports/alg01-0-1-cong-0-2.vi.mp4`. Bản render gốc đo được −16,8 LUFS, đỉnh 0,0 dBFS; sau chuẩn hoá là −14,1 LUFS, −1,4 dBTP.
- Kiểm tâm x=540: mọi khối dùng `left = 540 − 360`, `width = 720`, chữ căn giữa. QA đo trên frame.
- ASR (`--verify 3`) còn báo vài từ có thể đọc lệch: "gõ", "phẩy" (nhịp 3, 9), "lặp", "chênh", "False", "isclose", "phân", "truyền". **QA phải nghe hết** để phân biệt lỗi nhận dạng với lỗi phát âm thật.

## Sửa sau QA lần 3 (2026-11-28)
- Hook: chữ `4` căn đúng tâm x=540 (trước đó lệch 89 px do sai cách đo).
- S7: sau khi gộp, hai thẻ rộng 300 px và khe 80 px nằm đúng giữa x=540; `==`, `False` và đường đứt nằm ở x=540; máy đẩy vào x=540, zoom tối đa 1,42 để chữ `0.3` vẫn ở x ≤ 900. Ở cú đẩy vào và lúc đóng băng (zoom 1,42), mép ngoài hai thẻ ra **ngoài vùng an toàn** nhưng vẫn trong khung (đo: x 57 / 1021). Chữ trong thẻ ở x 125–884. Đây là cận cảnh có chủ ý.
- S9: bỏ lia ngang. Chỉ kết quả `Decimal('0.3')` màu nhấn (chuỗi tô trắng). S8: chỉ `True` màu nhấn.
- S1: cận cảnh số và cú lặn vào chữ `4` cố ý cắt ra ngoài khung (máy quay), không phải lỗi căn giữa.
- `.srt` có thêm câu outro. Poster lấy ở 59,6 s (`True`).

## Sửa theo yêu cầu người dùng (2026-11-28): mở đầu hiện đủ thông tin
- Bỏ cận cảnh ×9 cắt ngang con số. Từ frame 0, khung hiện trọn cửa sổ `python3` (phóng ×1,4 quanh x=540, cửa sổ ở x≈36–1044). Dòng `>>> 0.1 + 0.2` gõ ngay khi lời đọc nói "Gõ 0.1 cộng 0.2". Kết quả `0.30000000000000004` khoá từ nhiễu glyph, chữ `4` đỏ trước. Từ 1,9 s máy kéo lùi về ×1 (tới 4,4 s).
- Ở ×1,4 khung cửa sổ vượt vùng an toàn trái/phải (chỉ là viền trang trí); chữ trong cửa sổ vẫn trong vùng an toàn.
- (sau QA lần 5) Thứ tự như REPL thật: `0.1 + 0.2` gõ theo mốc từng từ của lời đọc (0,26 / 0,86 / 1,28 s). Kết quả chỉ chạy sau "Enter" (1,72 s), khoá nhanh (xong ≈2,6 s). Máy kéo lùi 2,9–4,9 s.
