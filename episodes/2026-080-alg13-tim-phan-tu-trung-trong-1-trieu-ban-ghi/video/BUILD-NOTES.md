# BUILD-NOTES — ALG-13 (spreadsheet, 1080×1920, 24 fps, 76,6 s)

Dựng lại: `sh video/build.sh` (≈ 1,5 phút; 1838 khung; không render lại lời đọc; Whisper chỉ khi `ALIGN=1`). Ra `exports/alg13-tim-phan-tu-trung-trong-1-trieu-ban-ghi.vi.mp4`, `subtitles_vi.srt` (32 cụm, có outro), `poster.jpg` (t = 5,5 s: hook, ô trùng đã đổi màu, không phụ đề). Sau build chạy `LOUDNORM_TP=-2.5 python3 scripts/loudnorm.py <mp4>` (đã chạy: −14,0 LUFS, LRA ~1,7, true peak −2,3 dBTP đo bằng ebur128 sau lần chuẩn hoá cuối).

## Kiểm đã chạy
- `make_onscreen.py`: chạy lại `snippet.py` và `list_in_demo.py` bằng `python3 -I` (rc 0, đầu ra khớp), `output.txt`, byte `sys.getsizeof` chạy lại (8.000.056 / 33.554.648), `TypeError: unhashable type: 'list'`, `{1, 1.0, True}` → `{1}`; assert n(n-1)/2 = 15 / 499.500 / 499.999.500.000; Python đúng 3.9.6.
- `prepare.py`: assert chỉ số từ Whisper, phụ đề ghép lại = lời đọc, ≤ 2 dòng × 30 ký tự. Cụm < 1,5 s: 1,34 · 1,30 · 1,18 (cuối nhịp 1, 7, 8).
- `check_center.mjs` (1545 khung): mọi khối ctr=540 lệch 0,00 px (số đo mã vẽ). `check_clusters.mjs`: khung code, thẻ hook, ma trận, bảng, dải quét, cặp ô: tâm 540,00. Cần đo lại ink bbox trên mp4 (xem mục mở).
- `check_layout.mjs`: chồng 0, ngoài vùng 0, sát 5 (đều là khoảng cách dòng trong cùng một ô ghi chú, 7–10 px). 108 khung đang chuyển máy bị bỏ qua.
- Hai lặng thật (nhạc + foley + nền = 0): 35,84–36,14 và 64,74–65,04.

## Khung đã xem (mp4 cuối, nguyên khổ extract; ghép 540 px/khung để duyệt)
1,5 · 6,7 (giữa hop) · 14,4 (`####`) · 14,9 · 36,3 (giữa hop) · 49 · 59,7 · 60,4 · 72,9 (ô gộp đang nở) · 75 · 76,5. Từ `still.mjs`: 0 · 3 · 8 · 10,8 · 14,9 · 19 · 24 · 29 · 33 · 35 · 41 · 42,5.
**Chưa xem nguyên khổ:** 20,5 (kéo về ×1) · 28 · 44–47 · 52–58 · 62–71 (hầu hết chỉ xem qua still ghép, chưa xem trên mp4).

## Lệch / rủi ro
- Đẩy ×1,06 ở `O(n²)` đã đổi tâm đẩy về mép trên sheet (cy 352) sau khi thấy hàng đầu bảng bị cắt; build cuối dùng bản đã sửa, chưa xem lại khung 17,5–18,3 và 20,4–20,9 trên mp4.
- Nhãn `chạy thử Python 3.9.6` ở S1/S6 và các chữ D1–D10 trong `storyboard.md` cần delta fact-check.
- Phụ đề căn giữa x=540 (khác "góc dưới trái" của style); cỡ chữ code 32 · phụ đề 40 · tiêu đề 56.
- Chưa nghe toàn phim; `pronunciation.tsv` vẫn `ear?` (Whisper nghe "ai đi" cho id, "xét" cho set, "tai-pờ e-rờ"; xem `asr_diffs` trong `vo.json`).
- 24 fps chưa thử trên nền tảng thật.

## Sửa sau QA FAILED + delta fact-check (2026-12-06)
Build lại bằng `sh video/build.sh`, rồi `LOUDNORM_TP=-2.5 python3 scripts/loudnorm.py <mp4>`. Đo SAU lần chuẩn hoá cuối (ebur128): −14,0 LUFS, LRA 1,6 LU, true peak −2,2 dBTP (≤ −1,5). check_layout: overlap 0, tight 0, outside 0; check_center/check_clusters: 0,00 px.
- **M1** (nhịp 8): thẻ `{1, 1.0, True}` gõ ở x=540 (ink 332–747, tâm 539,5), trượt sang x=415 trong 59,65–59,95 s, ngay trước khi mũi tên + thẻ `{1}` hiện (59,98); cụm hai thẻ 215–865 tâm 540 (đo ink trên mp4 ở 62 s: 215–864, tâm 539,5). Trước: 215–620, tâm ~417. Còn 1–2 khung (59,95–59,98) thẻ đơn ở 415 giữa cuối trượt và lúc mũi tên hiện (đang chuyển động, đo 59,9 s: 208–622, tâm 415). Hero rim (viền chọn) trên `{1}` làm ink 215–872 lúc 60,5 s (tâm 543,5): là viền chọn ô, không phải cụm. `moving()` đã tính đoạn trượt.
- **M2** (khung code): bước dòng 42 → 60 px; dải sáng và viền chọn thu còn cao 40 px, rộng 204–876 (trước 184–896, cao 40/42 sát dòng kề). Đo trên mp4: viền ngoài cách chữ dòng kề 16–19 px (9,2 s; 22,5 s; 24,0 s), trước 0–3 px. Nội dung code không đổi. Các khối dưới khung code (kết quả, nhãn `chạy thử`, `O(...)`, ô S6) dời xuống theo (S1 +162, S4 +144, S6 sắp xếp lại gọn hơn, ghi chú S6 hết ở y ≈ 1314, cách phụ đề 2 dòng ≥ 18 px).
- **m2**: nhãn nguồn (`tag()`) 30 → 32 px (co tối thiểu 30 nếu không vừa ô). Khoảng cách hai dòng trong ô ghi chú 41 → 48 px; hai dòng ở `sub3`, `s9`, `nm` cũng giãn (check_layout: tight 6 → 0).
- **m3**: giữ đẩy ×1,06; ghi ngoại lệ vào `storyboard.md` (mục "Ngoại lệ bố cục có chủ ý").
- **m4/n4**: nhãn `sys.getsizeof…, không phải quy luật chung` hiện đủ chữ cùng lúc số byte (31,3 s), giữ tới hết nhịp (36,14 s): ~4,8 s thay vì ~0,9 s; bỏ hiệu ứng gõ ở nhãn này (và sự kiện gõ trong `buildEvents`).
- **m5**: thanh `list`/`set` dời xuống, khoảng hở với nhãn byte 10 → 14 px; khung `t1`/`t2` của nhịp 9 hiện ngay khi cuộn bắt đầu (65,04 s) nên không còn lưới trống ~0,8 s (còn hai ô rỗng ~0,9 s trước khi chữ gõ vào).
- **License**: bỏ hàng mẫu trống, điền link VS Chamber Orchestra (versilian-studios.com/vsco-community/) trong `assets/LICENSES.md`.
- **Chữ mới (cần delta fact-check)**: D8 thẻ `Tìm trùng bằng set: trung bình O(n)` (co chữ cho vừa ô, ≥ 30 px); D11 chú giải ma trận `1 = hai id bằng nhau` (hiện từ 10,26 s). Đã ghi vào bảng B `storyboard.md`.
- Vẫn mở: m1 (style spreadsheet trùng ALG-03, chủ kênh quyết), tai nghe VO, 24 fps trên nền tảng thật. `status.yaml`: `gates.qa: failed` giữ nguyên chờ QA delta.

## Dựng lại sau khi đổi giọng đọc (2026-12-07)
Lý do: `vo.vi/` render lại để "TypeError" đọc "Type Error" và "list" đọc "list" (tổng lời 76,04 → 75,4 s; nhịp 6 −0,24 s, nhịp 7 −0,4 s; nhịp 1–5 không đổi). Chữ trên hình, script, bố cục không đổi.
- `ALIGN=1` (Whisper) chạy lại → `words.json`. Sửa `prepare.py`: assert tổng 75,4 và `DUR == 76,6`; bảng A/CUES: nhịp 6 `b6_if` 'if', `b6_o` 'o'; nhịp 7 các chỉ số từ đổi (hard=5, tức=7, List=14, báo=22, Đổi=25, tupple=29, hard=36, Set=43; Whisper tách "Type Error" thành 2 từ nên lệch +1 sau đó, cụm tuple hashable neo vào "hard" thứ hai). Mốc X sau nhịp 6 dời theo nhịp (nhịp 7 −0,24 s; nhịp 8 và 9 −0,64 s): H7–H9, h7*, te1, to1, tu1, ord1, a1, mg1, ne2, nm1, t1_1, t2_1, tag9, sub9_1, ding9, merge0/1, tts0, sil2 = 64,10–64,40. `make_onscreen.py` assert tổng 75,4.
- Kết quả: dài 76,6 s (1838 khung, 24 fps, 1080×1920), 31 cụm phụ đề burn-in + outro (32 trong srt), cụm < 1,5 s vẫn là 1,34 · 1,34 · 1,18 s. check_center/check_clusters 0,00 px; check_layout overlap 0, tight 0, outside 0.
- Âm thanh sau `LOUDNORM_TP=-2.5 scripts/loudnorm.py` (chạy một lần; build.sh không gọi): −14,0 LUFS, LRA 1,7, true peak −2,3 dBTP. silencedetect trên mp4: 35,84–36,14 và 64,10–64,40 (khớp lời nghỉ trong vo.json).
- Ngoại lệ cũ: nhịp 3 đẩy ×1,06 17,5–18,3 / kéo về 20,4–20,9 (không đổi, nhịp 3 không dời); nhịp 8 thẻ `{1, 1.0, True}` trượt 59,01–59,31 s (trước 59,65–59,95), cụm hai thẻ ink 215–864 tâm 539,5 đo trên mp4 ở 62,5 và 64,2 s.
- Đo ink trên mp4: cụm hai thẻ, hàng ne 230–849, khối ghi chú 183–896, khối hashable 190–889, O(n²) 322–757: tâm 539,5 (±0,5 px).
- Khung mp4 đã xem nguyên khổ: 18,0 · 20,6 · 36,3 · 47 · 49 · 53 · 56,5 · 59,3 · 62,5 · 64,2 · 66 · 74 (12 khung).
- Còn mở: chưa nghe tai bản mới (cách đọc "Type Error"/"list"); `pronunciation.tsv` các mục `ear?` giữ nguyên; chưa xem nguyên khổ 44–46, 52, 58, 68–71.
