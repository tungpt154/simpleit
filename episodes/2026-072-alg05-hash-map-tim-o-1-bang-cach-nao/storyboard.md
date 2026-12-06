# Storyboard — ALG-05 "Hash Map tìm dữ liệu O(1) bằng cách nào?" (production, Lemo-Opuscar `blueprint`)

## Chữ trên màn hình (bảng cho delta fact-check)
Nguồn số: `research/code/onscreen_alg05.py` → `video/onscreen.json` (assert với `output.txt`). "Script" = đã có trong `script.vi.md` (đã qua gate). "Mới" = chữ của phim (nhãn, tiêu đề FIG., trạng thái) cần delta fact-check.

| Hình | Chữ/số trên hình | Nguồn | Trạng thái |
|---|---|---|---|
| Hook (0–6,9 s) | `Hash Map tìm dữ liệu O(1) bằng cách nào?` · `Tìm lần lượt (list)` `500,5` `lần so sánh (trung bình)` · `Bảng băm (hash table)` `1,07` `lần so sánh (trung bình)` · `n = 1.000 khoá mẫu user0…user999` / `bảng 4.096 ô · hàm băm nhân 31` / `số lần so sánh do code đếm` | script nhịp 1; E1 | Script (nhãn xuống dòng) |
| FIG.2 | `FIG. 2 · KHOÁ → Ô` | — | Mới |
| FIG.2 | `cat dog ant bee fox owl` · `khoá → số → số mod 8 → ô` · `cat → 312 → 312 mod 8 = 0 → ô 0` (và dòng tương tự cho dog 314→2, ant 323→3, bee 300→4, fox 333→5) · `ví dụ giả định · hàm minh hoạ:` / `tổng mã ký tự,` / `không phải hàm dùng thực tế` · số `0`–`7` | script nhịp 2; E1 mục B | Script (dòng của dog/ant/bee/fox lấy từ E1) |
| FIG.3 | `FIG. 3 · TRA KHOÁ` (mới) · `get("dog")` · `314 mod 8 = 2 → nhảy tới ô 2` · `không duyệt cả 6 khoá` | script nhịp 3 | Script; tiêu đề FIG. mới |
| FIG.4 | `FIG. 4 · COLLISION` (mới) · `owl → 338 → 338 mod 8 = 2 → ô 2` · `collision = hai khoá khác nhau, cùng ô` · `mỗi ô giữ một chuỗi (chaining)` · `so với dog (≠) → so với owl (=)` · `2 lần so sánh` · hàng `cat 1 · dog 1 · ant 1 · bee 1 · fox 1 · owl 2` (hiện `?` ở owl trước khi tra xong) · `tổng 7 · trung bình 1,17` | script nhịp 4; E1 | Script; `?` là trạng thái chờ |
| FIG.5 | `FIG. 5 · MÃ NGUỒN` (mới) · 14 dòng code (`SNIPPET` của E1, không gõ lại) · 8 cột nhỏ (không chữ) | script nhịp 5; E1 mục A | Script |
| FIG.6 | `FIG. 6 · VÌ SAO O(1)?` · `n = 1.000 khoá · hàm băm nhân 31` · cột `số ô` `trung bình` `nhiều nhất` · `8 · 63,00 · 127` / `64 · 15,13 · 40` / `512 · 2,60 · 7` / `1.024 · 2,18 · 6` / `4.096 · 1,07 · 2` · `hàm băm chia khá đều · bảng đủ rộng` · `O(1) trung bình` · `list 1.000 phần tử: trung bình 500,5` / `nhiều nhất 1.000` · `MIT 6.006 · Sedgewick–Wayne` | script nhịp 6; E1 mục C; S1, S2 | Script; tiêu đề FIG. mới; "n = …· hàm băm nhân 31" ở đầu bảng là nhãn mới (trùng nội dung hook) |
| FIG.7 | `FIG. 7 · HÀM BĂM TỆ` (mới) · `h(k) = 0 → mọi khoá vào ô 0` · `1.000 khoá: trung bình 500,5` / `nhiều nhất 1.000` · `xấu nhất: O(n)` · cột ô 0 chứa 6 khoá minh hoạ và ba chấm (ý: còn nữa) | script nhịp 7; E1 | Script; 6 khoá là hình minh hoạ, 1.000 khoá là số E1 |
| FIG.8 | `FIG. 8 · PYTHON DICT` (mới) · `Python dict (theo mã nguồn CPython):` `open addressing (ô khác trong mảng)` · `vị trí ô chỉ minh hoạ` (dòng nhỏ dưới mảng, QA m5) · mảng 8 ô với `dog` ở ô 2, `owl` ở ô 5 (mũi tên: ô khác; **vị trí ô 5 chỉ minh hoạ, không nói quy tắc dò**) · `mô hình ≠ dict thật` (mới) · `Mô hình trong video:` `chaining (chuỗi trong ô)` · `ô 2: dog → owl` · `{[1, 2]: "x"}` · `TypeError: unhashable type: 'list'` · `tuple (1, 2) làm khoá được;` / `list, dict, set thì không` · `CPython dictobject.c · Python docs` | script nhịp 8; E1 mục D; S3, S4, S6 | Script; mảng dict và `mô hình ≠ dict thật` mới |
| FIG.9 | `Hàm băm chọn ô` / `→ nhảy thẳng tới ô` / `→ O(1) trung bình` · hai thẻ `500,5 list` và `1,07 bảng băm` · `hàm băm tệ: xấu nhất O(n)` (đã rút gọn theo QA m3) · dấu `O(1) TRUNG BÌNH` | script nhịp 9 | Script; dấu xác nhận lặp lại câu chốt |
| Khối tiêu đề (mọi FIG.) | `HASH TABLE` · `HÌNH n / 9` · `TÌNH TRẠNG` · `bản nháp` (FIG.1–5) · `hàm băm đều · bảng đủ rộng` (FIG.6) · `xấu nhất: O(n)` (FIG.7) · `mô hình ≠ dict thật` (FIG.8) · `O(1) trung bình` (FIG.9) | trích từ nhịp tương ứng | Mới (trạng thái), nội dung trích |
| Outro | `Follow kênh và ấn thích để không bỏ lỡ video mới!` · `Giọng đọc tạo bằng TTS (AI)` | `series/dinh-sinh/outro.vi.txt` | cố định |
| Phụ đề | khớp lời đọc từng nhịp (kiểm tự động trong `prepare.py`), số bằng chữ số | vo.json | — |

Lưu ý fact-check đã đáp ứng: nhịp 1 có nhãn hàm băm nhân 31/4.096 ô/khoá mẫu; nhịp 2–4 có nhãn "ví dụ giả định … không phải hàm dùng thực tế"; bảng nhịp 6 chỉ đổi cột số ô (không có cột n); hình tuple chỉ nêu `(1, 2)`; "trung bình" luôn đi cùng O(1); hình chaining ghi "mô hình"; "theo mã nguồn CPython" ở nhịp 8.

## Bố cục và ngoại lệ vùng an toàn
Mọi chữ trong x 180–900, y 250–1440 (kiểm `check_layout.mjs`, 0 chồng, 0 ngoài vùng; khoảng hở ≥ 12 px trừ khung đang chuyển máy). **Cận cảnh/chuyển cảnh có tràn:** (1) cắt cứng vào FIG.4 ở ×1,5 (19,14–20,7 s), khối tiêu đề chưa hiện lúc này; (2) đẩy vào ×1,05 ở FIG.6 (36,4–41,8 s): mép bảng ra x ≈ 162–918 khi đẩy; (3) pan ngang 0,5 s giữa các FIG. (hai tờ cùng thấy). Khung ngoài vùng an toàn 1470–1920 chỉ có viền giấy.
