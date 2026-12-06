# QA — 2026-083-alg16-lru-cache-xoa-phan-tu-nao

**Verdict lần 3 (delta sau render lại VO, 2026-12-07): FAILED** (1 major: hộp CacheInfo bị cắt, chưa bao giờ hiện đủ). Xem mục "QA lần 3" cuối file. Các verdict bên dưới là lịch sử.

**Verdict lần 2 (delta, 2026-12-06): PASSED** (0 blocker, 0 major, 1 minor còn lại: dấu mũ CHỖ/ĐẦY cách đỉnh khung ~5 px, chưa đạt ngưỡng 12 px). Xem mục "QA lần 2" cuối file. Verdict lần 1 bên dưới là lịch sử.

**Verdict: FAILED** (0 blocker, 3 major, 7 minor). QA độc lập 2026-12-06 trên `exports/alg16-lru-cache-biet-xoa-phan-tu-nao.vi.mp4` (tên file lệch slug thư mục: ghi nhận, không phải lỗi nội dung). Không sửa video; chỉ báo lỗi. Sau khi sửa major cần QA delta phần hình. Timestamp là gần đúng (±0,3 s).

## Major
- **M1. Nhãn bắt buộc "kết quả chạy trên Python 3.9.6" (nhịp 6) không bao giờ hiện đủ.** Chữ gõ dần, ở ~48,0 s mới "kết quả", ở ~48,5 s chỉ "kết quả chạy trên Py" thì phòng đã trượt khỏi khung (bắt đầu nghiêng sang nhịp 7). Không frame nào có "Python 3.9.6". Fact-check yêu cầu nhãn này (m2). Đề xuất: cho nhãn hiện sớm (cùng lúc hộp CacheInfo, ~47 s) và giữ đủ ≥ 1,5 s trước khi nghiêng.
- **M2. Hook 0 đến ~5,7 s: chân chữ "p" của "phần" chạm/chồng viền đáy biển tiêu đề** (đuôi p kéo tới y~462, đúng đường viền; hở 0 px, đo trên crop phóng 2x ở t=0 và poster). Cũng ở poster. Đề xuất: tăng cao biển/đẩy chữ lên ≥ 12 px hở.
- **M3. Cụm lệch tâm 540 khi mới có một phần cụm.** (a) Nhịp 6, 44,8–47,5 s: hàng thẻ lời gọi `1,2,1,3,2,1` xếp từ trái; với 2–5 thẻ cụm x 180–410 … 180–778 (tâm ~295–479), chỉ đủ 6 thẻ mới đúng 540. (b) Nhịp 2, 8,0–10,3 s: chỉ có chip "lâu chưa dùng" (x 180–450, tâm 315), chip "mới dùng" tới ~10,5 s mới hiện; storyboard khai đối xứng. Đề xuất: đặt chỗ từng thẻ/chip theo vị trí cuối (thẻ ẩn nhưng chừa chỗ, hoặc căn lại tâm cụm khi thêm thẻ).

## Minor
- m1. Nhịp 2, 10,5–12,7 s: dòng phụ "đoán tốt lần dùng sắp tới" cách hai chip chú giải ~9–10 px (< 12).
- m2. Nhịp 6: băng chuyền 2 ô x 313–776, tâm 544,5 (lệch +4,5 px); hai ô 2 và 1 đối xứng 540 nhưng thùng bên trái làm cụm thùng+băng nằm lệch trái (x 178–776), không ghi ngoại lệ trong storyboard. Các nhịp khác đo 539,5.
- m3. Nhịp 6, ~45,5–47,5 s (hoạt hoạ): ô "1" đè lên ô "2" (46,0 s), thẻ trắng rơi che chữ số ô "3"/"2" (46,5–47,0 s). Nghĩa vẫn đúng ở mọi frame (thứ tự [1],[1,2],[2,1],[1,3],[3,2],[2,1]; nhãn hit/miss khớp "gọi 1,2,1,3,2,1"), nhưng chồng ~0,3 s mỗi lần.
- m4. Hook: dấu mũ "Ỗ"/"Ầ" trong "CACHE: 3 CHỖ, ĐÃ ĐẦY" cách đỉnh khung ~5–8 px; chân giá đỡ băng chui vào đỉnh khung nhãn.
- m5. Nhịp 2 (7 s): chip "LUẬT LRU" cách dòng "LRU = least recently used" ~3–4 px.
- m6. Chuyển cảnh: ở 5,6–5,9 s thẻ phụ đề cũ lướt qua chân băng/thùng của nhịp 2; ~48,6 s và ~63,0 s thẻ phụ đề đè lên nội dung phòng kế (lưới 12 thùng, băng chuyền). Chỉ 1–4 frame.
- m7. Phụ đề/ chữ gõ dần: mỗi lần đổi cụm có ~0,1–0,3 s thẻ rỗng rồi nửa chữ (vd. ~17,2 s, 34 s, 63,3 s); cụm chữ gõ dần ("map: tìm theo key,", "put key đ…", "allkeys-lru = xấp xỉ LR") lệch tâm trong lúc gõ. Cùng kiểu đã chấp nhận ở tập 084; ghi nhận.

## Kết quả theo mục
**(1) Kỹ thuật (đo thật):** 1080×1920, H.264, yuv420p, AAC 48 kHz stereo, **24 fps** (series Lemo, ngoại lệ so với docs/04, chấp nhận như 080/084), 74,67 s (≤ 100 s). ebur128: tích hợp **−14,0 LUFS**, LRA 1,8 LU, **true peak −2,1 dBFS** (≤ −1,5: đạt, không clip). poster.jpg đúng khung hook.
**(2) Nội dung:** Chữ/số/code đối chiếu storyboard, script, `output.txt`: khớp (`put A…put D [C, A, D] · bỏ B`, 8 dòng code nguyên văn, `CacheInfo(hits=1, misses=5, maxsize=2, currsize=2)`, `1 hit / 5 miss`, "Python docs 3.15.2", "trích từ lớp LRU tự cài", "ví dụ giả định, dung lượng 3", "xấp xỉ", "trong mẫu", subline nhịp 8 "Bản Python thuần của lru_cache dùng khóa (RLock)…"). Không thấy "CPython". Lỗi: nhãn 3.9.6 (M1). Nhãn giả định có ở VO và hình (nhịp 1, 3). Không có OPINION/EXPERIENCE trong tập. Mô tả/ghi chú TTS thuộc bước publish-prep, chưa kiểm ở đây.
**(3) Quy tắc người dùng:** frame 0 đủ tiêu đề, A B C D, nhãn giả định (đạt); không chip mã tập (đạt); số bằng chữ số trong phụ đề/hình (đạt); outro "Follow kênh và ấn thích để không bỏ lỡ video mới!" + "Giọng đọc tạo bằng TTS (AI)" (đạt, ~70,5 s đến hết; biển x 190–890, tâm 539,5).
**(4) Bố cục (đo ink bbox trên frame mp4):** biển tiêu đề 189–890 (539,5); băng chuyền hook/nhịp 3/9 173–906 (539,5); nhịp 8 283–796 (539,5); nhịp 5 băng 233–846 (539,5), khung code 179–900 (539,5, ngoại lệ đã ghi: code căn trái trong khung đối xứng); sơ đồ nhịp 4 head…tail 180–900 và ô map 318–762 (540); thẻ phụ đề 539,5 ở mọi mẫu đo; lưới 12 thùng 216–864 (540). Ngoại lệ lỗi: M3, m2. Chữ trong vùng an toàn 180–900; chữ nhỏ nhất ~30 px (đạt theo ghi chú series). Đã xem toàn phim mỗi 1 s, nhịp 4–7 và mọi chuyển cảnh ở độ phân giải đầy đủ/crop phóng.
**(5) Phụ đề:** 30 cụm, ≤ 2 dòng × 30 ký tự (kiểm bằng script: 0 vi phạm), khớp lời đọc, ngắn nhất 1,46 s (đạt).
**(6) Màu:** bạc hà = mới dùng, son = bị bỏ/lâu chưa dùng, vàng = con trỏ/mẫu. Chip "lâu chưa dùng" và thùng bị bỏ cùng son (agent tự khai): chấp nhận, cùng nghĩa "đi ra khỏi cache". Thanh "lâu chưa truy cập" ở nhịp 7 cũng son (cùng nghĩa); vòng vàng khoanh mẫu: không xung đột.
**(7) Nghĩa hình:** thứ tự C,A,D đúng; B rơi khi D vào; A nhấc về đầu "mới dùng" khi get; map trỏ thẳng node, tháo A rồi nối prev.next/next.prev; nhịp 7: thùng bị bỏ là thùng dài nhất trong 4 thùng khoanh mẫu, thùng dài nhất toàn lưới (hàng 3 cột 1) ở lại: đúng ý "xấp xỉ". Không thấy frame hình sai nghĩa (chỉ m3 chồng ngắn).
**(8) License:** `assets/LICENSES.md` có Be Vietnam Pro, Big Shoulders Display, JetBrains Mono (OFL 1.1), sample CC0, foley tự tạo, VieNeu (tham chiếu voice.md), art tự vẽ. Đạt.

## Cần người nghe (chưa đo được bằng số)
Toàn bộ VO: `pronunciation.tsv` vẫn `ear?` (O(1), allkeys-lru, functools.lru_cache, maxsize, "1, 2, 1, 3, 2, 1", Redis, LRU, thread), nhịp ngắt câu, ba khoảng lặng (12,34–12,80 · 27,85–28,32 · 57,40–57,94), nhạc không lấn lời. Thử phát 24 fps trên nền tảng thật.


## QA lần 2 (delta) — 2026-12-06
Đo trên frame mp4 (4 fps toàn phim, xem 2 s/lần toàn phim + 0,25 s quanh nhịp 2 và 6).
- **M1 đã sửa.** Nhãn "kết quả chạy trên Python 3.9.6": hiện ~45,0 s (đang gõ), đủ chữ ~45,25 s, còn ở 48,25 s (~3 s), không chồng thẻ phụ đề.
- **M2 đã sửa.** Chân chữ p hook: đáy chữ y464, viền biển y482 = hở 17 px (hook và poster giống nhau). **Còn lại (minor, chưa đạt yêu cầu 12 px):** dấu mũ Ỗ/Ầ trong "CACHE: 3 CHỖ, ĐÃ ĐẦY" y1062, đáy viền đỉnh khung y1057 = hở ~5 px (hook + poster). Không chạm/chồng; đề xuất tăng đệm trên khung ≥ 7 px.
- **M3 đã sửa.** Nhịp 6: 6 ô lời gọi chừa chỗ từ đầu (ô đứt nét), cụm x178–901, tâm 539,5 từ 45,0 đến 46,75 s; từ 47,0 s tâm 541,5 (+1,5 px do phòng bắt đầu nghiêng sang nhịp 7, chấp nhận). Nhịp 2: hai chip hiện cùng lúc ~8,5 s (8,25 s chưa có), x178–450 và 703–901, tâm 539,5.
- **m1 đã sửa** (dòng phụ cách chip 20 px ở 11,0 s). **m3 / hoán đổi thùng 1-2 ~46,0–46,3 s (hở ~5 px/chạm ngắn):** chấp nhận như ngoại lệ đã ghi trong storyboard, nghĩa hình đúng. **m2, m5:** không phát hiện lại ở mẫu 2 s (không đo riêng 4 px, minor). **m6/m7:** thẻ phụ đề đổi cụm và chạm mép phòng khi nghiêng ~47,5–48,5 s còn xảy ra 1–3 frame; chữ gõ dần ngắn, không làm mất phụ đề so với srt, không lệch lời đọc: chấp nhận (minor).
- **N13** "số thùng chỉ để minh hoạ": hiện đủ, đọc được (nhịp 7, ~38–41 s). **N14** khung "LRU thật tốn thêm bộ nhớ" hiện đủ. Không thẻ rỗng ở mẫu quét.
- **Kỹ thuật:** 1080×1920, H.264, AAC 48 kHz stereo, 24 fps (ngoại lệ series), 74,73 s. ebur128: **−14,0 LUFS**, LRA 1,8, **true peak −2,1 dBFS** (≤ −1,5 đạt).
- **Hình đúng nghĩa:** nhịp 6 thứ tự thùng và hit/miss khớp "gọi 1, 2, 1, 3, 2, 1" (miss, miss, hit, miss, miss, miss; CacheInfo hits=1 misses=5). Không thấy hồi quy ở nhịp 4–7 hay chuyển cảnh trong mẫu quét.
- **Cần người nghe:** toàn bộ VO/pronunciation `ear?`, nhịp ngắt, nhạc không lấn lời (chỉ kiểm bằng số đo). Lưu ý tôi quét 2 s/lần chứ không phải từng 0,5 s trên toàn phim.


## QA lần 3 (delta sau render lại VO) — 2026-12-07
Đối tượng: `exports/alg16-lru-cache-biet-xoa-phan-tu-nao.vi.mp4` (VO render lại, 74,2 s). Đã xem nguyên khổ 1080x1920 khoảng 45 khung (đầu/giữa/cuối mọi nhịp, kể cả nhịp 5, 8, 9) cộng chuỗi 24 fps quanh 48,0–48,7 s.

### Major
- **M4. Hộp `CacheInfo(hits=1, misses=5, maxsize=2, currsize=2)` (nhịp 6) không bao giờ hiện đủ.** Sau khi nhịp 6 ngắn đi 0,88 s, chữ gõ dần tới `CacheInfo(hits=1, misses=5, maxsize=2, currsize:` ở ~48,25 s (khung 8 trong chuỗi 24 fps) thì phòng đã nghiêng sang nhịp 7; không có `=2)`. Không khung nào có chuỗi đủ. Vi phạm "chữ trên màn hình khớp script/output.txt" cho giá trị `currsize=2` (số là một phần của kết quả được nhấn mạnh). Hai dòng chú thích hit/miss cũng chỉ vừa đủ khi nghiêng. Đề xuất: cho CacheInfo hiện sớm (cùng lúc câu "gọi" hoặc ngay sau thẻ cuối ~46,9 s) hoặc gõ nhanh hơn, giữ đủ >= 1,5 s trước khi nghiêng (~48,3 s).

### Minor
- m8. Nhịp 6, ~46,5 s: thẻ trắng đang rơi có dây chạm chữ "miss" của thẻ thứ 5; bóng "3" mờ chồng nắp thùng bị bỏ. Chồng ngắn, cùng loại m3 cũ (đã chấp nhận).
- m9. Nhịp 5, ~39 s: thẻ C cách thẻ A ~4 px khi làm mới. Chuyển động có chủ ý, ngắn.
- m10. Nhịp 5: chip `mới dùng` đơn lẻ lệch phải (x 703–900), không đối xứng; chủ ý nhãn đầu băng nhưng chưa ghi trong storyboard.
- m11. Hook: dấu mũ "Ỗ/Ầ" của "CACHE: 3 CHỖ, ĐẦY" vẫn cách đỉnh khung ~5 px (minor còn từ lần 2). Chân chữ p của "phần" cách đáy biển ~20 px (đạt, hook và poster).
- Chữ gõ dần/thẻ chuyển vẫn như đã chấp nhận (m6/m7): đầu nhịp 5 (33,5 s) có mảnh "ge" và code gõ dở, đầu nhịp 6 (40,5 s) "TRONG PYTHON" gõ dở: bình thường.

### Kết quả các mục kiểm lại
- **Kỹ thuật (đo thật):** 1080x1920, H.264, AAC 48 kHz stereo, 24 fps (ngoại lệ series đã chấp nhận), 74,20 s (video 74,17, audio 74,20). ebur128: **−14,0 LUFS**, LRA 1,5 LU, **true peak −2,1 dBFS** (≤ −1,5 đạt).
- **Khoảng lặng (silencedetect −45 dB trên mp4):** 12,85–13,28 · 28,73–29,11 · 56,99–57,46, khớp ba mốc dự kiến (12,82–13,28 · 28,64–29,11 · 56,92–57,46); lặng đầu nhịp 3 và nhịp 8, A nhấc lên sau 29,11 (khung 29,5 s đã nhấc, prev.next/next.prev nối đúng).
- **Phụ đề:** `subtitles_vi.srt` 30 cụm, ghép lại khớp 285/285 từ với `vo.json` (so không phân biệt dấu câu), số bằng chữ số (3, 2, 1, 3, 2, 1, 5), ≤ 2 dòng x 30 ký tự, ngắn nhất ≥ 1,5 s, mốc đầu cụm khớp start nhịp trong vo.json. Cụm nhịp 6 chia lại đúng ("Với maxsize 2, gọi / 1, 2, 1, 3, 2," rồi "1 cho 1 hit và 5 miss.").
- **Tâm x=540:** khung tiêu đề 189–890, băng chuyền 173–906, lưới thùng 216–864, thẻ phụ đề, biển outro 189–890 và nhãn TTS: đo trực quan trên khung nguyên khổ đều đối xứng quanh 540 (không đo lại từng pixel bằng công cụ; số của build: 0,00 px).
- **Nhịp 2:** hai chip hiện cùng lúc (8,0 s chưa có, 12,5 s đủ `lâu chưa dùng` trái / `mới dùng` phải), dòng phụ cách chip rõ. Không còn chip lẻ.
- **Nhịp 4:** node A nhấc lên đúng sau lặng 28,7–29,1; hai mũi `prev.next`/`next.prev` nối C–D, A vẫn ở tâm 540.
- **Nhịp 6:** khung 6 ô nét đứt từ đầu, sáu thẻ miss, miss, hit, miss, miss, miss, đúng "gọi 1, 2, 1, 3, 2, 1"; nhãn `kết quả chạy trên Python 3.9.6` hiện ~45,0 đến hết nhịp (đủ, đọc được ~3 s, cùng `Lib/functools.py ... Python docs 3.15.2`). Ngoại lệ hoán thùng 46,2–46,5 s: có (m8), đúng nghĩa. Lỗi duy nhất: M4.
- **Nhịp 5, 8, 9 (đầu–giữa–cuối):** nhịp 5 code 8 dòng đủ, dòng `_unlink(n); self._push(n)` nền bạc hà, nghĩa băng A/B/C đúng; nhịp 8 hai biển, thợ giật thùng, ổ khóa, subline RLock đủ; nhịp 9 dòng chốt, hash map + danh sách đôi, hai chip, không chồng.
- **Nhịp 7:** thùng bị bỏ là thùng có thanh dài nhất trong mẫu; `số thùng chỉ để minh hoạ` và `LRU thật tốn thêm bộ nhớ` hiện đủ.
- **Outro:** "Follow kênh và ấn thích / để không bỏ lỡ video mới!" gõ xong trước 73,5 s, nhãn `Giọng đọc tạo bằng TTS (AI)` có; biển căn giữa.
- **Poster:** khớp khung hook (tiêu đề đủ, A B C D, nhãn giả định), chân p hở ~20 px.
- **Không PII/nhạy cảm:** không có terminal/tab/tên người trong frame đã xem.
- **Nhấp nháy:** không có.

### Chưa kiểm được / cần người
- **Chưa nghe VO bản mới** (đây là QA bằng số đo + mắt): cách đọc "Cache", "least recently used", "lru cache", "all keys lru", O(1), "một hít/năm mít", ngắt câu, nhạc không lấn lời. `pronunciation.tsv` vẫn `ear?`. Phải nghe hết trước publish.
- 24 fps chưa thử trên nền tảng thật. Quét khung ~1–3 s/lần (+ chuỗi 24 fps ở 48 s), không phải 0,5 s toàn phim.

### publish.md cần đổi (không sửa ở bước này)
- Dòng 28 (checklist outro): "70,68–73,48 s" thành 70,2–73,0 s (phim 74,2 s kể cả giữ khung cuối); qa.md nay ghi nhãn TTS hiện từ ~70,5 s đến hết.
- Mọi chỗ ghi độ dài 73,48 s / 74,67 s / 74,73 s thành 74,2 s (và lời đọc 73,0 s); dòng 201 ("đo thật 73,48 s").
- Mốc ba khoảng lặng cũ (12,34–12,80 · 27,85–28,32 · 57,40–57,94) nếu có thành 12,82–13,28 · 28,64–29,11 · 56,92–57,46.
- Mọi mốc thời gian nhịp trong mô tả/chương/checklist nếu có (nhịp 2–10 lệch +0,24 · +0,48 · +0,80 · +0,80 · +0,80 · −0,08 · −0,48 · −0,48 · −0,48 s; nhịp 6 ngắn hơn 0,88 s, nhịp 7 −0,40 s).
- Mục "ear?"/cách đọc: nêu cách đọc mới (Cache, least recently used, lru cache, all keys lru đọc tiếng Anh); bước nghe vẫn chưa xong.
- Trạng thái gates: ghi `qa: failed` (M4) tới khi sửa CacheInfo và QA delta lại; bỏ chữ "qa passed" nếu có.


## QA lần 4 (delta sau sửa M4) — 2026-12-07
Đối tượng: `exports/alg16-lru-cache-biet-xoa-phan-tu-nao.vi.mp4` hiện tại (đo độc lập). Xem nguyên khổ/crop chuỗi 24 fps 46,0–46,6 s và 48,0–48,5 s, mẫu 0,25 s 45,5–48,5 s, cộng m9 (~39 s).

### Kết quả
- **M4 đã sửa.** Hộp gõ từ ~46,04 s ("Ca" ~46,2, "misses=" ~46,5), đủ `CacheInfo(hits=1, misses=5, maxsize=2, currsize=2)` từ ~46,54 s, còn nguyên đến ~48,17 s rồi mới trượt khi nghiêng sang nhịp 7: **hiện đủ ~1,6 s (>= 1,5 s đạt)**. Hai dòng `hit = lấy từ cache` / `miss = không có trong cache` hiện ~47,16 s, đọc được ~1 s, không chồng hộp (hở ~10 px) và không chồng nhãn nguồn (hở ~12 px, check_layout báo tight, không overlap).
- **Thẻ rơi ~46,5 s vs hộp (y >= 932):** thẻ và nắp thùng nằm trên băng chuyền (y < ~920), không chạm hộp. Chồng cũ **m8 vẫn còn** (46,2–46,5 s: thẻ trắng đang rơi đè thẻ "1", thẻ "2" chạm nắp thùng; check_layout: cr1/cr2 gap 5 px): minor, chồng ngắn, đúng nghĩa, đã chấp nhận như ngoại lệ. **m9 vẫn còn** (~39 s thẻ C sát thẻ A ~4 px lúc làm mới): minor, chuyển động có chủ ý.
- **Hộp hiện trước "hit":** hộp đủ ~46,54 s, phụ đề "1 cho 1 hit và 5 miss." bắt đầu 46,96 s, chữ "hit" trong VO ~47,4 s: hộp lộ kết quả sớm ~0,4 s so với câu kết, trong lúc VO còn đọc cuối dãy "1, 2, 1, 3, 2, 1". **Chấp nhận được, không spoil/lệch nghĩa:** nội dung hộp là kết quả thật (hits=1, misses=5) khớp với dãy thẻ miss/miss/hit/miss/miss/miss đang chạy; gõ dần từng chữ nên mắt đọc kịp lúc câu "1 cho 1 hit và 5 miss" vào. Ghi nhận là lựa chọn nhịp, không phải lỗi.
- **Kỹ thuật (đo thật trên mp4 hiện tại):** 1080x1920, H.264, AAC 48 kHz, 24 fps (ngoại lệ series), **74,20 s** (video 74,17, audio 74,20: không lệch, loudnorm không chạy hai lần). ebur128 peak=true: **-14,0 LUFS**, LRA 1,5, **true peak -1,9 dBFS (<= -1,5 đạt)**.
- **Ba khoảng lặng (silencedetect -45 dB):** 12,85–13,28 · 28,73–29,11 · 56,99–57,46: giữ nguyên như lần 3.
- **check_center:** mọi nhóm (gồm `ci`, `cap6`, `big6`) lệch 0,00 px quanh x=540. **check_layout:** overlap 0, outside 0, tight 2 (src62/ver gap 12 px; cr1/cr2 gap 5 px = m8).
- **Phụ đề:** srt 30 cụm, 285/285 từ khớp `vo.json` (so không phân biệt dấu câu); cụm nhịp 6 "Với maxsize 2, gọi / 1, 2, 1, 3, 2," rồi "1 cho 1 hit và 5 miss." (46,96–48,56).
- **Không có lỗi mới** ở mẫu quét toàn phim (4 s/lần) và nhịp 6–7: nhịp 7 vào bình thường sau ~48,3 s, lưới thùng, outro, hook không đổi. Không PII, không nhấp nháy.

### Còn lại (minor, không chặn)
m8, m9, m10 (chip `mới dùng` lệch phải ở nhịp 5, chưa ghi storyboard), m11 (dấu mũ hook cách khung ~5 px).

### Chưa kiểm được / cần người
- **Chưa nghe VO** (QA bằng số đo + mắt): Cache, least recently used, lru cache, all keys lru, O(1), "một hít/năm mít", ngắt câu, nhạc không lấn lời. `pronunciation.tsv` vẫn `ear?`. Phải nghe hết trước publish. 24 fps chưa thử trên nền tảng thật.
- Quét toàn phim 4 s/lần, không phải 0,5 s (chỉ nhịp 6 quanh 46–48,5 s được xem từng khung).
- publish.md cần cập nhật như danh sách lần 3 (độ dài 74,2 s, mốc lặng, mốc nhịp, gates).

**Kết luận: gates.qa = passed** (không còn major/blocker; điều kiện: người nghe VO trước publish).
