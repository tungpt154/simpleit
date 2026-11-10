# QA — tập 49 «Lô sắt bị đánh tráo»

## QA lần 2 (2026-11-10) — bản MD5 `9b42fd2091f84c41e441d3b79ea438bc`

**Kết quả: PENDING — chờ người nghe VO + bản mix.** Lỗi hình và kỹ thuật: **0 blocker, 0 major**, còn 5 minor mới/còn lại (bên dưới) và các minor cũ chỉ còn m5, m9. Hai major lần 1 (M-A độ dài, M-B nhịp 6a lệch tâm) **đã sửa thật**. Gate **không được `passed`**: VO chưa được ai nghe, mà Whisper vẫn nhận lệch cùng các từ lõi như lần 1 (VO không thu lại, `beat_NN.wav` không đổi), xem bảng ASR.

Người kiểm độc lập, không phải người dựng; chỉ đọc và đo, không sửa video/script/storyboard. Kết quả chỉ áp dụng cho hash trên. Không có công cụ nghe; Whisper `medium` (faster-whisper trong `~/.local/share/anthon-tts`) chỉ để ước phát âm, **không thay cho nghe**.

### Kỹ thuật (tự đo lại)
- MD5 `9b42fd2091f84c41e441d3b79ea438bc` khớp `exports/render-log.json`. `ffprobe`: H.264 yuv420p, **1080×1920, 24 fps** (ngoại lệ Lemo theo `docs/04`), AAC 48 kHz stereo; video **89,458s**, audio 89,448s. **≤ 90s: đạt (M-A đã sửa)**; storyboard ghi đúng «Tổng 89.46s (≤90s)».
- `ebur128`: **−14,0 LUFS**, LRA 4,0 LU, **true peak −1,7 dBFS** (≤ −1 dBTP đạt, không clip).
- `exports/layout-check.json` (người dựng chạy, tôi chỉ đọc): 32 cue (khớp 32 cue SRT), 17 nhịp, 702 khung, 35 plaque, 0 lỗi. Chỉ tham khảo.
- **extend-pauses (10,67s, lần 1 là 13,38s)**: tương quan Pearson giữa `vo.original.wav` và `vo.vi.wav` theo từng nhịp (đúng mốc `start` trong hai file `vo*.json`): **0,9885–1,000 ở cả 17 nhịp** (nhịp 5, 8, 16 ≈0,99, còn lại 1,000), tức mẫu giọng giữ nguyên, **không cắt, không kéo giãn**. Tổng độ dài VO 78,30 → 88,97s (+10,67s), im lặng chỉ chèn **sau** mỗi nhịp, không xen giữa câu nên không làm đứt/lệch nhịp. Mốc nhịp trong `vo.json` khớp storyboard «Mốc hiện hành».

### Đối chiếu lỗi lần 1
| Lỗi lần 1 | Kết quả lần 2 |
|---|---|
| **M-A** 92,17s > 90s | **Đã sửa**: 89,458s (rút 2,71s, tổng im chèn thêm còn 10,67s). |
| **M-B** nhịp 6a tâm +24,5 px | **Đã sửa**: nhịp 6a (24,7–26,2s) bbox x 227–851 → **tâm 539,0**; 6b (26,5–27,7s) x 222–857 → **539,5**. Ảnh 26s: người thợ + sổ nhìn cân. |
| m1 lệch nhẹ 3a/3b/5a/9 | **Đã sửa** (xem bảng tâm). |
| m2 hình x>900 | **Đã sửa**: nhịp 4 còn x 182–897, nhịp 16 đèn lồng ≤880, 3b ≤875, camera nhịp 1 ≤885. Chỉ 3a chạm 900 (đầu hàng rào), chữ vẫn ≤900. |
| m3 dòng nhỏ nhịp 8 cách phụ đề ~18 px | **Đã sửa**: đáy chữ y≈1245, plaque phụ đề bắt đầu y=1298 → **~53 px** (≥24). |
| m4 ngắt dòng mồ côi «phần» | **Đã sửa**: «dependency = / thành phần / của bên khác» và «Lô của lô = / thành phần / của thành phần» cân. |
| m6 icon sổ nhìn như tofu | **Đã sửa**: icon cuốn sổ mở rõ ở ô SBOM (nhịp 11–14). `≠` vẫn sát chữ liền kề trong dòng nhỏ nhịp 11 «có thành phần ≠ chắc chắn…» (thấy ở 49–52s), nhẹ, xem n3. |
| m7 thiếu tay buôn nhịp 7 / mũi tên thứ hai nhịp 8 | **Đã bổ sung**: nhịp 7 ô «phân phối» có bến đò + tay buôn nhỏ; nhịp 8c hàng file → người mang → file ≠ cột thanh ← đình (mã gốc). Khớp VO «mã phải lấy qua kênh tin cậy». |
| m8 chấm đen nhịp 7 | Storyboard đã ghi chấm là mực, không đỏ. Chấp nhận. |
| m9 cue cắt giữa cụm | **Còn nguyên** (SRT không đổi ngắt): cue 12|13, 25|26, 28|29. Nội dung đúng. |
| m5 im lặng 1,6–2,0s | Đã rút nhưng xem n2. Vẫn cần người nghe. |
| 13,38s im → 10,67s | Đạt, không làm đứt nhịp (xem trên). |

### Đo tâm cụm hình chính (bbox pixel màu/đen y 560–1290, 537 khung 6 fps, x 80–1000)
Mọi nhịp **539–541** (≤1 px quanh 540, tính theo bbox pixel +0,5): nhịp 1 539,5–540; 2 **541** (x 215–867, đúng ngưỡng +1); 3a 539,5 (x 179–900); 3b 540,5 (206–875); 4a/4b 540 (223–857); 4c 539,5 (182–897); 4d 540,5; 5a 540,5 (245–836)/540 (204–876); 5b 540 (218–862); 6a 539; 6b 539,5; 7 540,5 (320–761) / 540 (188–892); 8a 540,5; 8b/8c 540 (197–883); 9 mục đầu 540 (278–802), hàng icon 540,5 (200–881); 10 540; 11 539,5–540; 12 540; 13 539; 14 539; 16 540 (cả đèn lồng). Tất cả khung ổn định ≥0,5s; vài khung 1 nhịp bắt đầu/kết thúc (15,33s; 18,33s; 27,83s; 77,17s…) lệch vì **đang hoà tan chuyển cảnh**, không giữ.
- **Nhịp 15 (75,3–81,0s): lệch có chủ ý** — con ấn đỏ cố định góc trái dưới (x 120–210); bỏ ấn thì người + sổ + bản kê x 223–855, **tâm 539**. Storyboard **đã ghi** «Lệch tâm có chủ ý: nhịp 15». Chấp nhận.
- Plaque tiêu đề/phụ đề: x 138–942 → **tâm 540** ở mọi khung đo; chữ trong plaque ≤900. Plaque tiêu đề đỉnh y≈273 (≥250). Outro (88–89,4s): ấn đỏ x 457–623, hai plaque cùng trục 540.

### Hình, chồng chữ/hình (xem ~30 khung 1080×1920: nhịp 1, 2, 3a, 3b, 4a, 4c, 6a, 7, 8 (cả 8b, 8c), 9, 10, 11, 12×2, 13, 14, 15, 16×2, outro, chuyển cảnh 10,5s)
- Không thấy hình/chữ chồng nhau ngoài ý đồ. Bóng mờ mặt trước xuyên giấy dó (cuốn sổ, bác Thiết) rất nhạt, nằm sau/ở khoảng trống; chữ nhịp 8 hai dòng SHA-256, chip «minh hoạ», dòng nhỏ nhịp 8/10/11/13 đọc sạch.
- Nhịp 8 (37–41s): plaque tiêu đề → nhãn «bản gốc» → hai dòng 64 ký tự → chip «minh hoạ» → hàng icon sơ đồ → dòng nhỏ 3 dòng → plaque phụ đề; mỗi lớp có khoảng trắng, không chạm. Icon cuối hàng (bàn đình) nằm x 810–862, <900.
- Chuyển cảnh (10,5s): mảnh vỡ pixel ở dải hoa văn dưới, ~0,25s, không chữ. Không nhấp nháy mạnh.
- Hook 0–3s: chiếu đỏ, chồng dao gãy, năm lô giống hệt, bác Thiết búa; tiêu đề «Dao gãy cả loạt — lô sắt nào?» + phụ đề; hiểu được khi tắt tiếng.

### Chữ trên hình vs script v1.3
Tự động: mọi chunk `t` và `small` trong `overlays.json` (16 nhịp) đều là chuỗi con (bỏ markdown, in thường) của ô «Chữ trên hình» tương ứng trong `script.vi.md` — **không đổi chữ**. Phần thêm: chip «minh hoạ» (nhịp 8), «suy luận» (10, 12). Hai SHA-256 trên màn hình (`e595562a…373c`, `9410c906…73866`) **khớp từng ký tự** với `research/code/output.txt` (grep nguyên chuỗi 64 ký tự: 1 dòng mỗi chuỗi). Pseudo-code `thu-vien == 1.2` · `hash: ••••` che bốn chấm. Câu nhịp 15 và «Tập sau: Sổ ra vào bị sửa» đúng script.

### Phụ đề ↔ VO
- 32 cue, ≤2 dòng, không chồng, không cue <1,2s. Ghép các cue **trùng từng ký tự** (1354 ký tự) với lời đọc ghép từ `vo.json`.
- Thời điểm đổi vùng phụ đề trên khung hình (6 fps) khớp `start` trong SRT ±1 khung (đo các mốc 3,17; 4,67; 6,83; 9,17; 12,5; 16,33; 19,67; 22,5; 24,5; 28,0; 30,5; 31,67; 35,83; 38,33; 41,17; 43,0; …; 89,33s).

### Whisper `medium` trên `beat_NN.wav` (VO không đổi so với lần 1)
Khác văn bản **không có nghĩa TTS sai**, nhưng là điểm bắt buộc nghe (khớp lần 1, nhận lệch y hệt):
| Nhịp | Nhận dạng (beam 5 / greedy) | Khác script |
|---|---|---|
| 1 | «học ấy cả loạt…» | «Dao gãy»→«học ấy» (hook) |
| 3 | «một **lobby** tráo… **giao** gãy hàng loạt» | «lô bị»→«lobby», «Dao»→«giao» |
| 5 | «**Ngoài/Hoặc** kê không dấu thì **cháu** lô, **cháu** luôn bản kê, **phương gí** sổ» | «Bản»→«Ngoài/Hoặc», «tráo»→«cháu» ×2 (chữ lõi) |
| 6 | «**Dạ**, tổn công nghị chẹp. Dấu đúng, **sắp** vẫn phải **thư**» | «Giá»→«Dạ», «sắt»→«sắp», «thử»→«thư» |
| 8 | «**Toàn** kê là danh sách mã tóm tắt, hash» | «Bản»→«Toàn» |
| 9 | «**Giống như trước khi số** của nơi làm» / «Đúng là chứa ký số» | «Dấu là chữ ký»: **cụm lõi, ưu tiên nghe** |
| 10 | «**Kiếm/Ký** phiên bản… **phai** không khớp» | «Ghim»→«Kiếm/Ký», «file»→«phai» |
| 11 | «Sổ mẻ **giao** là **S-B-O-M**» (greedy «SPOM») | `SBOM` beam đúng từng chữ |
| 13 | «**Chưa** ký hợp lệ…» | «Chữ»→«Chưa» |
| 14 | «**Ấp/Áp** với làng ở chỗ…» | «Khác»→«Ấp/Áp» |
| 15, 16, 17 | đúng (lần 1) | — |

### Lỗi minor (mới/còn)
| # | Khoảng / nhịp | Phát hiện | Đề xuất |
|---|---|---|---|
| n1 | 62–67s (nhịp 13) | Dòng nhỏ 2 dòng «chữ ký chỉ nói: ai giữ khoá đã ký, và chưa bị sửa từ lúc ký» đáy chữ y≈1279, cách plaque phụ đề (1298) **~19 px**; chật nhưng không chạm. Nhịp 8 đã sửa, nhịp 13 thì chưa. | Nới 5 px hoặc rút chữ. |
| n2 | 59,9–62,0s; 64,2–67,0s | Hai khoảng im dài nhất: ~2,1s sau nhịp 12 và ~2,3–2,8s (theo `silencedetect −45 dB`; hơn lần 1 một chút) sau nhịp 13, **không nhạc đệm**; phụ đề tắt (cue 24 kết 64,9s, cue 25 vào 67,0s), hình còn plaque + dòng nhỏ. Các khoảng 1,6s ở 34,1 và 85,5–86,5 cũng thế. | Người nghe quyết định có hẫng không; nếu hẫng thì chèn nhạc nền ngắn hoặc rút 0,5s. |
| n3 | 49–52s (nhịp 11) | `≠` trong dòng nhỏ «có thành phần ≠ chắc chắn bị ảnh hưởng» và trong tiêu đề nhịp 13 «hợp lệ ≠» sát chữ liền kề, glyph mảnh nhìn như «=/». | Thêm khoảng trắng hai bên `≠`. |
| n4 | 3a (6,9–10,5s) | Bbox 179–900 do đầu hàng rào vượt 900 (không phải chữ); hàng ba lô nằm x 179–643 và hàng rào/người lạ lệch phải nên nhìn nghiêng phải, dù bbox tâm 539,5. | Tuỳ chọn: thu hàng rào ≤880, hoặc ghi chú ý đồ. |
| n5 | `captions/ds49.vi.srt` | (m9 lần 1, chưa đổi) cue cắt giữa cụm: 12|13, 25|26, 28|29, 30|31. | Ngắt theo cụm nếu muốn. |

### Luật bất biến
- **#9**: nhịp 3a chỉ thấy ba lô (một lô xám nứt), người lạ khuất sau hàng rào, **không có tay/dụng cụ/động tác tráo**; nhịp 8c sơ đồ file — người mang — file, không có bước hay công cụ; nhịp 16 sổ sạch, không vẽ cách sửa. **Đạt.**
- **#2**: số trên hình chỉ là hai SHA-256 từ demo đã chạy (gắn «minh hoạ») và pseudo-code; không CVE, phiên bản thật, benchmark. **Đạt.**
- **#7**: không PII, terminal, tab, tên thật. **Đạt.**
- **#3**: nhịp 15 là câu kết series (OPINION), giữ nguyên chữ script.
- **#10**: plaque, phụ đề, outro tâm 540; cụm hình ≤1 px mọi nhịp trừ nhịp 15 (chủ ý, ghi storyboard). **Đạt.**
- Điểm nhấn đỏ: ô SBOM (nhịp 11–14), dấu đỏ của lò (nhịp 9), chấm trong ô file (nhịp 13); chấm nhịp 7 là mực.
- Outro: «Làng Đình Sinh là làng hư cấu» + «Giọng đọc được tạo bằng TTS» + câu kêu gọi đúng `outro.vi.txt`. Mô tả nháp trong storyboard có cả hai dòng.
- Liên tục ds48/ds50: hook, nhịp 16 và tiêu đề «Tập sau: Sổ ra vào bị sửa» không đổi so với lần 1, vẫn khớp.

### Việc cần làm trước khi `passed`
1. **Nghe toàn bộ VO + bản mix** (đặc biệt nhịp 1 «Dao gãy cả loạt», 3 «lô bị tráo», «Dao gãy», 5 «tráo lô, tráo luôn bản kê», 6 «Giá»/«thử», 9 «Dấu là chữ ký số», 10 «Ghim phiên bản», «file», 11 `SBOM`, 13 «Chữ ký hợp lệ», 14 «Khác với làng»), nhạc không lấn lời, tiếng mõ 27,64 / 27,86s, hai khoảng im n2. Thu lại beat đọc sai từ lõi thì render và QA lại. Người nghe ghi xác nhận vào `status.yaml`/`qa.md`.
2. Quyết n1–n5 (không chặn).
3. Khi có `publish.md`: kiểm mô tả, nhãn TTS/AI, nguồn hạng A.

### Cách kiểm lần 2
- Trích 89 khung 1 fps + 537 khung 6 fps từ MP4 (thư mục tạm), **đã mở xem ở 1080×1920** ~30 khung (nhịp 1, 2, 3a, 3b, 4a, 4c, 6a, 7 ×2, 8b, 8c, 9, 10, 11, 12 ×2, 13, 14, 15, 16 ×2, outro, hoà tan 10,5s) cộng đo pixel: tâm cụm hình (537 khung), tâm plaque, đáy chữ so với plaque phụ đề (mọi giây), thời điểm đổi cue, tương quan VO.
- **Chưa làm:** nghe thật; xem từng 1/6 giây mọi hoạt ảnh; chạy lại `check-layout`; kiểm hash/phiên bản mẫu VCSL/VSCO.

---

## Lần QA 1 — 2026-11-10, bản MD5 `78e4a1f2dc8eaab807a5a346683ed452`

**Kết quả: FAILED — 0 blocker, 2 major, 9 minor.** Hai lỗi major (độ dài 92,17s vượt trần 90s; cụm hình nhịp 6a lệch trục +24,5 px) cần sửa rồi render lại và QA lại. Ngoài ra, dù sửa xong, gate **không được `passed`** cho tới khi có người nghe hết VO và bản mix: Whisper nhận lệch nhiều từ lõi (xem bảng ASR) mà chưa ai nghe thật.

Người kiểm độc lập, không phải người dựng. Chỉ đọc và đo; không sửa video, script, storyboard. Kết quả chỉ áp dụng cho hash trên. Không có công cụ nghe; có dùng Whisper `medium` của repo (`scripts/tts`) để ước phát âm, **không thay cho nghe**.

### Lỗi major

| Mức | Khoảng / nhịp | Phát hiện | Đề xuất |
|---|---|---|---|
| **Major (M-A)** | Cả tập, 0–92,17s | **Độ dài 92,167s vượt mục tiêu 30–90s** (`docs/04`; bible §6 và `season-2.md` ghi 70–90s). Nội dung chính hết 89,36s, outro 89,36–92,17s. Storyboard tự ghi «Tổng 92.18s» nhưng không ghi là ngoại lệ đã được duyệt. Các tập trước nằm ≤ 89,33s (ds47). Nguyên nhân: VO gốc 78,3s + 13,38s im lặng thêm bởi `extend-pauses.py`. | Rút ≥ 2,2s (ví dụ cắt bớt vài khoảng nghỉ 1,6–2,0s dưới đây, hoặc hợp nhất plaque để đọc nhanh hơn) rồi render lại; hoặc người quyết định ghi duyệt ngoại lệ vào storyboard (khi đó hạ xuống minor). |
| **Major (M-B)** | 24,6–26,4s, nhịp 6a «Giá: tốn công ghi chép» | Cụm hình chính (người thợ cặm cụi bên trái + sổ bên phải) chiếm **x 248–881, tâm 564,5 (+24,5 px)**, giữ ổn định ~1,7s (10 khung 6 fps liên tiếp, đo lại ở 1 fps: 25–26s). Vi phạm luật bất biến #10 (≤1 px). Storyboard không ghi lệch có chủ ý; `layout-check.json` báo 0 lỗi, tức công cụ bỏ sót (giống ds47 lần 1: −30,5 px là major). Xem frame 26s: lề trái 248 so với lề phải 199 px, thấy rõ nghiêng phải. | Đặt bbox cụm tâm 540 (dịch ~−24 px) hoặc ghi lý do trong storyboard và xin duyệt. |

### Kỹ thuật (tự đo)
- MD5 `78e4a1f2dc8eaab807a5a346683ed452` khớp `exports/render-log.json`. `ffprobe`: H.264 yuv420p, **1080×1920, 24 fps** (ngoại lệ Lemo theo `docs/04`), AAC 48 kHz stereo; video 92,167s, audio 92,147s (chênh 0,02s).
- `ebur128`: **−14,0 LUFS**, LRA 4,2 LU, **true peak −1,7 dBFS** (≤ −1 dBTP đạt).
- `layout-check.json` (người dựng chạy, tôi chỉ đọc): 32 cue (khớp 32 cue SRT), 17 nhịp, 723 khung, 35 plaque, 0 lỗi. Chỉ tham khảo: nó bỏ sót M-B.
- **VO ↔ vo.json**: 17 nhịp. `text` trong `vo.json` khớp chữ trong bảng `script.vi.md` v1.3 từng ký tự (chỉ khác ghi chú «(tiếng mõ)» của nhịp 7, không phải lời). Câu outro đúng `series/dinh-sinh/outro.vi.txt`.
- **extend-pauses**: kiểm bằng tương quan giữa `vo.original.wav` và `vo.vi.mp3` theo từng nhịp (đúng mốc): hệ số 0,988–1,000 ở cả 17 nhịp, tức mẫu giọng giữ nguyên, **không cắt, không kéo giãn**. Im lặng chỉ chèn **sau** mỗi nhịp (tổng 91,68 − 78,3 = 13,38s), không xen giữa câu trong cùng nhịp nên không làm đứt nhịp. Mốc nhịp trong `vo.json` khớp độ dài khoảng lặng: nhịp 5 (19,58s), nhịp 15 (77,98s) và các nhịp khác trùng ±0,1s với `silencedetect`.

### Khoảng im lặng (`silencedetect −45 dB`, ≥0,8s)
18,7–19,5 · 34,1–35,7 (1,6s) · 44,4–46,5 (có tiếng động nhỏ giữa chừng) · 49,7–51,35 (1,6s) · 59,1–60,4 · 63,1–64,7 (1,6s) · 66,9–68,9 (**2,0s**) · 76,8–78,0 · 82,6–83,8 · 88,5–89,4. Đo mix: ở 50,6–51,3s nhạc nền cũng tắt hẳn (−72 dB), nên đây là im thật, không có nhạc đệm; phụ đề tắt, hình vẫn còn plaque để đọc. **Chờ người nghe** quyết định có hẫng không (minor m5).

### Hình, bố cục, chữ (xem 92 khung 1 fps + 552 khung 6 fps ở 1080×1920, cộng crop phóng to)
- **Tâm plaque tiêu đề và phụ đề**: mép trái 138, mép phải 941, **tâm 539,5 ở cả 92 khung** (một vài khung chuyển cảnh 137–942). Plaque tiêu đề bắt đầu y≈261–273 (≥250 ngoài chuyển động); đáy plaque phụ đề y≈1451. Chữ trong plaque ≤900 theo x; tiêu đề ≥64 px, phụ đề ~46 px.
- **Outro** (89,4–92,2s): ấn đỏ x 440–639 tâm 539,5, plaque hai dòng và phụ đề cùng trục 539,5. Có đủ «Làng Đình Sinh là làng hư cấu» và «Giọng đọc được tạo bằng TTS», và câu kêu gọi đúng văn bản.
- **Hook** 0–3s: chiếu đỏ, chồng dao gãy, năm lô sắt giống hệt, bác Thiết búa; tiêu đề «Dao gãy cả loạt — lô sắt nào?» tâm 539,5; hiểu được khi tắt tiếng.
- **Tâm cụm hình chính** (bbox các pixel màu/đen trong y 560–1290, quét 6 fps):
  - Đạt ≤1 px: nhịp 1 (539,5), 2 (538,5), 4a/4b (539,5), 5b/6b (539), 7 (540), 8a–8c (539,5–540), 9 mục 1 (539), 10–13 (538,5–540), 14, 16, 17 (539,5), sơ đồ nhịp 12 (539,5).
  - Lệch (xem minor m1, và M-B ở trên).
  - Nhịp 15 (78,2–83,7s) bbox x120–855 (tâm 487,5) chỉ vì **con ấn đỏ cố định ở góc trái dưới** (x120–210, theo storyboard «con ấn đỏ góc trái dưới»); bỏ ấn, cụm người + sổ + sổ trên cao x225–855 tâm 540. Chấp nhận.
- **Không thấy hình hay chữ chồng nhau ngoài ý đồ** ở các khung đã xem. Bóng mờ «mặt trước xuyên qua» ở mặt sau (cuốn sổ, bác Thiết ma) rất nhạt, nằm sau nhãn `app A ← …`, «mã tải cùng đường…», «có thành phần ≠ chắc chắn…»; chữ vẫn đọc sạch (xem minor m6). Khung chuyển cảnh/hoà tan (12,0s, 12,3s, 47–50s, 82,6s) hiện mảnh vỡ pixel khoảng 0,25s, không có chữ chồng; một lần cắt cứng sang nền xanh đêm ở ~82,6s.
- **Thời gian đọc plaque** (từ `chunks.json`): mọi chunk ≥1,2s (nhỏ nhất 1,2s cho «SBOM», «hash = mã tóm tắt»); chunk 3–5 từ ≥1,5s; đạt 0,3s/từ.

### Chữ trên hình vs script v1.3 (so `overlays.json` với bảng script)
Khớp nội dung ở cả 16 nhịp, kể cả: nhịp 8 hai dòng SHA-256 nguyên văn `research/code/output.txt` phần A (`e595562a…373c`, `9410c906…73866`, đã so từng ký tự trên frame 41s); nhịp 10 pseudo-code `thu-vien == 1.2` · `hash: ••••` (che bốn chấm, không có giá trị thật); nhịp 11 chữ «Lỗ hổng mới → tra nhanh hơn sản phẩm nào có nó», «Nếu đủ và cập nhật» và dòng nhỏ «có thành phần ≠ chắc chắn bị ảnh hưởng»; nhịp 12; nhịp 13 dòng nhỏ «chữ ký chỉ nói: ai giữ khoá đã ký, và chưa bị sửa từ lúc ký»; nhịp 14; nhịp 15; nhịp 16 «Tập sau: Sổ ra vào bị sửa». Thêm chip «minh hoạ» (nhịp 8) và «suy luận» (nhịp 10, 12) theo xử lý minor của fact-check; không đổi chữ script. Thuật ngữ đúng chính tả. Không tên công ty, dự án, sản phẩm, sự cố có thật.

### Phụ đề `.srt` ↔ VO ↔ burned-in
- 32 cue, tối đa 2 dòng khi cháy (đã xem), không cue chồng, không cue <1,2s. Văn bản ghép các cue **khớp từng ký tự** lời đọc ghép của `vo.json`.
- Thời điểm đổi cue ở khung hình (đo thay đổi vùng phụ đề 6 fps) khớp `start` SRT trong sai số 1 khung (≤0,17s).

### Luật bất biến
- **#9 (bảo mật giáo dục):** cảnh tráo chỉ cho thấy kết quả. Nhịp 3a: ba lô, một lô xám có vết nứt chen giữa, người lạ mặt trống chỉ thấy nón sau hàng rào, **không có tay, dụng cụ, động tác tráo**. Nhịp 8c sơ đồ file — người mang — file, không có bước hay công cụ. Nhịp 16: trang sổ sạch, bàn tay cầm bút lông rút khỏi khung, không vẽ cách sửa sổ. Không có exploit, payload, hay bước từng bước. Đạt.
- **#2 (không bịa):** mọi số liệu trên hình là hai mã SHA-256 từ demo đã chạy, gắn nhãn «minh hoạ»; pseudo-code gắn rõ ở storyboard/script; không có CVE, phiên bản, benchmark thật; `thư viện X 1.2/1.3` là minh hoạ. Đạt.
- **#7 (không PII, không tên khách hàng/công ty):** không PII, không terminal, không tab trình duyệt, không tên thật. Đạt.
- **#8 (ẩn danh hoá):** truyện hư cấu, không có kinh nghiệm thật. Không áp dụng.
- **#3 (nhãn opinion):** nhịp 15 là câu kết series (OPINION) viết bằng cartouche, giữ nguyên chữ script; không có phát biểu kinh nghiệm cá nhân mới.
- **Nhãn fiction/TTS:** outro có cả hai dòng; mô tả nháp trong storyboard có dòng «làng hư cấu» và dòng TTS.
- **#10 (căn giữa):** plaque, phụ đề, outro đạt; cụm hình có lỗi M-B và các minor m1.
- **#6 (không clickbait):** hook «không ai biết làm từ lô sắt nào» được nhịp 3, 5, 11 chứng minh.
- Điểm nhấn đỏ mặt sau: ô SBOM (nhịp 11–14) đỏ; **dấu đỏ của lò** (nhịp 9) và **chấm đỏ trong ô file** (nhịp 13) theo script. Các «chấm đỏ nhỏ» ở nhịp 7 (người dựng báo là đỏ): **đo pixel thấy chấm màu nâu đen mực (RGB ≈ 45,33,15), không đỏ** và có hai mũi tên/chấm nhỏ nằm trên đầu mũi tên; nên không có đỏ nào ngoài SBOM, dấu của lò và chấm nhịp 13. Chấp nhận (khác script một chút nhưng đúng tinh thần «đỏ chỉ ở SBOM»; ghi minor m8).
- **Đối chiếu ghi chú đã biết của người dựng:** (1) thiếu mũi tên thứ hai (từ biểu tượng đình mang mã gốc tới) ở nhịp 8: xác nhận thiếu; chỉ còn dòng nhỏ «mã tải cùng đường với file…» và sơ đồ file — người mang — file; VO «Mã phải lấy qua kênh tin cậy, hoặc được ký» vẫn đúng và đủ nghĩa, nên là minor (m7), cần người duyệt. (2) Thiếu icon tay buôn ở nhịp 7: xác nhận thiếu; nhịp 7 có icon lò (mã nguồn) và bến đò (phân phối) nhưng không có tay buôn; minor (m7). (3) Chấm đỏ nhịp 7/9: xem trên. (4) extend-pauses: xác nhận không làm lệch hay đứt nhịp (xem phần Kỹ thuật).

### Liên tục với ds48 / ds50
- **ds48 → ds49:** nhịp teaser ds48 «Nhưng rồi… lô sắt phường rèn mua bị tráo sắt kém, dao gãy hàng loạt» ↔ hook ds49 «Dao gãy cả loạt… mà không ai biết làm từ lô sắt nào» và nhịp 3 «Giữa đường, một lô bị tráo bằng sắt kém. Dao gãy hàng loạt»: khớp; bác Thiết, lò rèn, dao gãy cả đống giống nhau. ds48 vẫn `qa: pending`.
- **ds49 → ds50:** teaser nhịp 16 «lần theo sổ, mới thấy sổ ra vào kho tuần trước đã bị chính người vào kho sửa» + tiêu đề «Tập sau: Sổ ra vào bị sửa» ↔ ds50 hook «Kho thiếu một bao gạo. Sổ ra vào thì trang nào cũng sạch» (ds50 `script.vi.md` nhịp 1) và nhịp 3 «Một người lạ lấy hai bao, sửa thành một»: khớp; hình teaser là trang sổ **sạch**, mực ngay ngắn, không vệt tẩy, đúng ý «trang nào cũng sạch»; tay cầm bút không mặt.

### Âm thanh
- **Chưa nghe VO hay bản mix thật.** Nhạc ducking theo `mix.py` (speech gain 0,8); tiếng mõ 27,64 và 27,86s (trước nhịp 7 ở 27,94s) theo `audio-design.json`; chưa kiểm tai nhạc có lấn lời không.
- Không clip: true peak −1,7 dBFS.

### Whisper `medium` trên từng `beat_NN.wav` gốc (beam 5 / greedy), 2026-11-10
Khác văn bản **không có nghĩa TTS sai**, nhưng là điểm bắt buộc nghe.

| Nhịp | Nhận dạng | Khác script |
|---|---|---|
| 1 | «học ấy cả loạt, mà không ai biết làm từ lô sắt nào» | «Dao gãy»→«học ấy» (hook, cần nghe) |
| 2 | «Phương rèn mua sắt lò xa, lâu về ngày một nhiều quá nhiều tay buồn» | «Phường»→«Phương», «Lô»→«lâu», «qua»→«quá», «buôn»→«buồn» |
| 3 | «một **lobby** tráo… **giao** gãy hàng loạt» | «lô bị»→«lobby», «Dao»→«giao» |
| 4 | «**Lo sách** ghi mã… **phương ren** so dấu với **máu** ở đình» (greedy «mẫu» đúng) | lò sắt/phường rèn/mẫu |
| 5 | «**Hoặc** kê không dấu thì **cháu** lô, **cháu** luôn bản kê» | «Bản»→«Hoặc», «tráo»→«cháu» (hai lần): `tráo` là chữ lõi |
| 6 | «**Dạ**, tổn công nghị chẹp. Dấu đúng, sắt vẫn phải **thư**» | «Giá»→«Dạ», «thử»→«thư» |
| 7 | «software Supply Chain, chuỗi cung ứng phần mềm… mỗi khâu có thể bị sửa» (greedy «Chú ấy cung ứng») | beam đúng |
| 8 | «**Toàn** kê là danh sách mã tóm tắt, hash» | «Bản»→«Toàn» |
| 9 | «**Giống/Chúng** là **trước khi** số của nơi làm, khóa để kiểm phải lấy từ nơi tin cậy» | «Dấu là chữ ký»→«Giống là trước khi»: **cụm lõi, ưu tiên nghe** |
| 10 | «**Kiếm/Ký** phiên bản kèm mã tóm tắt… **phai** không khớp» | «Ghim»→«Kiếm», «file»→«phai» |
| 11 | «Sổ mẻ **giao** là S-B-O-M» (greedy «SPOM») | `SBOM` beam đọc từng chữ cái đúng |
| 12 | «Giá thành phần đổi là phải cập nhật danh mục» | đúng |
| 13 | «**Chưa** ký hợp lệ, chưa có nghĩa phần mềm an toàn» | «Chữ»→«Chưa» |
| 14 | «**Ấp/áp** với làng ở chỗ, thư viện có thể dùng…» | «Khác»→«Ấp»: cần nghe |
| 15, 16, 17 | đúng (nhịp 17 chỉ khác hoa/thường «follow») | — |

### Lỗi minor
| # | Khoảng / nhịp | Phát hiện | Đề xuất |
|---|---|---|---|
| m1 | 6,9–10,5s (3a); 10,5–12,3s (3b); 19,8–22,2s (5a); 46–50s (9, hàng icon) | Cụm hình chính lệch trục nhẹ: 3a tâm **538** (hàng ba lô + thuyền tâm ~410, người lạ sau hàng rào lệch phải), 3b **544** (x175–913), 5a **543**, nhịp 9 hàng icon **542,5**. Đều do nội dung bất đối xứng; nhỏ hơn M-B nhiều; storyboard không ghi chủ ý. | Căn bbox 540 hoặc ghi chủ ý vào storyboard. |
| m2 | 1,7–3s; 10,5–12,3s; 15,5–18,2s; 84–89s | Hình vượt x>900: 3b đến 913, nhịp 4 (dấu đỏ trên bản kê cạnh con dấu cắm) đến **937**, nhịp 16 hai đèn lồng đến 931, camera đẩy nhịp 1 đến 910. Chữ vẫn ≤900. Không phải chữ. | Thu vào ≤900 nếu muốn khít safe zone; cần xem trên app thật. |
| m3 | 40–42s, nhịp 8 | Dòng nhỏ ba dòng «mã tải cùng đường với file: …không chống bị tráo» đáy chữ y≈1280 so với plaque phụ đề y=1298: khoảng cách **~18 px**, chật nhưng không chạm. | Nới hoặc rút chữ. |
| m4 | 36,9–38,5s (nhịp 7); 72–76s (nhịp 14) | Plaque tiêu đề ngắt dòng mồ côi: «dependency = thành / **phần** / của bên khác», «Lô của lô = thành / **phần** / của thành phần» (chữ «phần» đứng một mình). | Đặt ngắt dòng thủ công. |
| m5 | các khoảng im ở bảng trên | Im lặng 1,6–2,0s, không nhạc đệm, ở 4 chỗ (34,1; 49,7; 63,1; 66,9). | Chờ người nghe; cũng là nơi rút thời lượng cho M-A. |
| m6 | 56–62s; 44–47s | Biểu tượng sổ ở ô `SBOM` là hình chữ nhật có cạnh trái đen, nhìn như ký tự thiếu glyph (tofu), không đọc ra «sổ». Ký hiệu `≠` ở «Dấu đúng ≠ sắt tốt», «chắc chắn» sát chữ liền kề. Bóng mờ phía sau đè nhẹ vùng chữ nhỏ. | Dùng icon sổ rõ hơn; thêm khoảng trắng quanh `≠`. |
| m7 | 7 (28–34s); 8 (36–41s) | Thiếu hai chi tiết visual script (icon tay buôn nhịp 7; mũi tên thứ hai từ đình mang mã gốc nhịp 8). Storyboard đã ghi «Chưa dựng». Nội dung vẫn đúng; ý «so ra lệch với mã lấy từ nơi tin cậy» chỉ còn nằm ở VO và dòng nhỏ. | Người duyệt chấp nhận hoặc bổ sung. |
| m8 | 28–34s (nhịp 7) | «Chấm đỏ nhỏ ở mỗi mũi tên» trong script là chấm nâu đen trong bản render. | Ghi lại trong storyboard hoặc sửa đúng script. |
| m9 | `captions/ds49.vi.srt` | Một số cue cắt giữa cụm từ: cue 12|13 («phần mềm dùng | thư viện bên khác»), 25|26 («dùng thư viện | khác, nhiều tầng»), 28|29 («Phải biết cái | mình nhận vào»), 30|31. Nội dung vẫn đúng. | Ngắt theo cụm nếu có thể. |

### Tài liệu, giấy phép, metadata
- `storyboard.md` có mục **Metadata đăng bài (nháp)**: tiêu đề, mô tả (có dòng «làng hư cấu» và dòng TTS), hashtag, và ghi `publish.md` sẽ do `publisher-prep` làm. Có mục «Chưa dựng» ghi lại hai thiếu sót visual. **Chưa ghi** mức lệch tâm (m1, M-B) và tổng độ dài 92,18s vượt 90s như ngoại lệ.
- `assets/LICENSES.md` (VieNeu-TTS, engine Lemo, ba font OFL có file OFL trong `video/fonts/`, VCSL, VSCO, SFX mã) và hai file `CREDITS.md`, `video/CREDITS` đủ cho mọi asset đã thấy. Không kiểm hash/phiên bản mẫu VCSL/VSCO.
- `publish.md` chưa có (chưa đến bước).

### Việc cần làm
1. **Sửa M-A** (rút ≥2,2s hoặc duyệt ngoại lệ) và **M-B** (căn nhịp 6a về 540 hoặc duyệt), render lại, chạy lại `check-layout` và **đo lại tâm** các cụm ở 6 fps, QA lại.
2. **Nghe toàn bộ VO + bản mix** nhất là nhịp 1 («Dao gãy cả loạt»), 3 («lô bị tráo», «Dao gãy»), 5 («tráo lô, tráo luôn bản kê»), 9 («Dấu là chữ ký số»), 10 («Ghim phiên bản», «file»), 11 (`SBOM`, «mẻ dao»), 13 («Chữ ký hợp lệ»), 14 («Khác với làng ở chỗ»); nhạc không lấn lời, tiếng mõ, các khoảng im (m5). Thu lại beat đọc sai từ lõi (thu lại thì render và QA lại).
3. Quyết m1–m9; xác nhận bằng văn bản đã nghe VO.
4. Khi có `publish.md`: kiểm mô tả, nhãn AI/TTS (Facebook Reels bắt buộc khai báo với giọng TTS), nguồn hạng A.

### Cách kiểm
- Trích 92 khung 1 fps và 552 khung 6 fps từ MP4 vào thư mục tạm; **đã mở xem ở 1080×1920** khoảng 45 khung: hook (1, 2s), mọi nhịp đầu/giữa/cuối (1–16), 4a–4d, 5a/5b, 6a/6b, 7 (đủ 4 trạng thái), 8 (3 trạng thái), 9, 10, 11 (4 trạng thái), 12, 13, 14, 15 (2 trạng thái), 16 (2 trạng thái), outro (2 trạng thái), cộng crop phóng to ô SBOM, mũi tên nhịp 7, hàng chữ `≠`, icon nhịp 8, và sheet nhiều khung ở các điểm chuyển cảnh (12,0s, 12,3s, 46,6s, 47–48s, 82,6s, 83,8s).
- Đo pixel: tâm plaque (92 khung), tâm cụm chính (552 khung), đáy chữ so với plaque phụ đề, thời điểm đổi cue (6 fps), pixel đỏ theo nhịp.
- **Chưa làm:** nghe thật; xem giữa 1/6 giây mọi hoạt ảnh; chạy lại `check-layout`; kiểm hash/phiên bản mẫu VCSL/VSCO.
