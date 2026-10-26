# QA — 2026-004-ds04-hom-thu-tran

- **File kiểm:** exports/2026-004-ds04-hom-thu-tran.vi.all.mp4 · captions/ds04.vi.srt · so với script.vi.md (v2, fact_check passed), storyboard.md, video/vo.json, video/words.json, exports/_build/events.json
- **Ngày:** 2026-10-26 · **Vòng 1**
- **Kết quả vòng 1: failed; vòng 2, 3, 4 (cuối file): passed** — 0 blocker, **2 major**, 7 minor, vài info. Hai lỗi major đều là lỗi dựng/hiển thị (không phải lỗi kỹ thuật nội dung hay lời đọc), sửa trong `video/` rồi dựng lại là xong. Có các mục chỉ người nghe được (cuối file). QA không sửa video.

## Spec (ffprobe / ffmpeg ebur128 / volumedetect)
- 1080x1920, yuv420p · **24 fps** (ngoại lệ Lemo theo docs/04, chưa xác nhận với nền tảng) · H.264 + AAC 48 kHz stereo.
- Độ dài: video 82.667s (**1984 frame**), audio 82.700s. Storyboard ghi 1985 frame (lệch 1 frame, 0.04s, không ảnh hưởng). Nằm trong 30–90s.
- Loudness **-14.0 LUFS**, LRA 2.9 LU, true peak **-1.0 dBTP** (đúng ngưỡng ≤ -1, không còn dư địa; ds03 là -1.1/-1.2), max sample -1.0 dB. Không clip. Im lặng chỉ ở đuôi 80.95–82.7.
- Mõ: `events.json` có đúng 1 sự kiện `mo` ở t=36.03 (khớp storyboard, LICENSES.md). Chỉ xác nhận qua dữ liệu dựng, không nghe được.
- Chớp sáng: quét độ sáng trung bình từng frame (24 fps), không có bước nhảy đột ngột nào ngoài chuyển cảnh/lật giấy (35.9–36.0, 75.8–75.9) và mờ chuyển từ cảnh đêm B14 sang đuôi (78.9–79.1, 118 -> 209, trong ~0.2s). Riêng lỗi chớp ở B6 xem dòng major #2 (chớp ở vùng cục bộ, không phải toàn khung).

## Lỗi

| # | Timestamp | Mô tả | Hạng mục | Mức độ |
|---|---|---|---|---|
| 1 | 00:44.2–47.3 (B8) | **Plaque `arrival rate > processing rate` hiện sai ký tự.** Script/storyboard: `arrival rate > processing rate`. Trên hình, plaque ngắt dòng thành "arrival rate >" / "> processing rate": dấu `>` bị lặp (đọc thành `arrival rate > > processing rate`). Người xem kỹ thuật dễ đọc thành `>>` (toán tử khác). Vi phạm "chữ trên hình khớp từng ký tự". Ngoài ra mũi tên script `→` hiện là `↓` (chấp nhận được), và con ấn đỏ nằm sát chữ dòng 2 (ký tự `>` cách ấn vài px). Đề xuất: đặt `arrival rate` / `> processing rate` thành hai dòng mà dấu `>` chỉ xuất hiện một lần (hoặc giảm cỡ để vừa một dòng), kiểm khoảng cách với ấn. | nội dung (chữ trên hình) | **major** |
| 2 | 00:35.00–35.85 (cuối B6, "kho tốn thêm người") | **Khối "nhấp" thứ hai vẽ ra thành hình chữ nhật màu kem đục, che mất kho lương + ba người đọc thư + chú Tào** (vùng x≈90–560, y≈890–1280), và **chớp tắt**: hiện 35.00–35.25, tắt 35.25–35.38, hiện 35.38–35.62, tắt 35.62–35.75, hiện 35.75–35.85 (~3 chu kỳ trong 0.85s, quanh ngưỡng khó chịu). Đúng vào lúc VO nói "kho tốn thêm người" nên hình minh hoạ cho câu đó biến mất. Khối thứ nhất (hình elip quanh người dân ôm thư, từ ~33.4) cũng vẽ bằng màu kem trắng thay vì khối vàng như storyboard ("khối vàng phẳng nhấp"), viền elip lấn sang x≈1020 (qua safe zone phải 900 và gần sát mép giấy), nhưng elip chỉ viền nên không che gì. Dấu vết còn lại: ở mặt sau B7–B12, ảnh mờ xuyên qua (8%) của tờ F có một hình chữ nhật kem nhạt ở phần dưới-phải (x≈520–1030, y≈830–1270) trông như vật thể lạ. Đề xuất: sửa chế độ pha trộn/màu của hai khối nhấp (vàng, không đục), bỏ chớp; nếu không sửa kịp thì bỏ khối nhấp (storyboard flag #9 đã cho phép). | khả năng xem / lỗi dựng | **major** |
| 3 | 00:03.5–11.3 (B2) | Cartouche `Làng Đình Sinh` + dòng hai ngắt thành "1.000 người ·" / "1 người đọc thư": dấu `·` bị treo cuối dòng. Chữ đúng, chỉ xấu. | khả năng xem | minor |
| 4 | 00:18.0–19.5 (B4) | Camera "nghiêng xuống đáy hòm" làm cả tờ lệch trái: mép giấy ngoài khung bị lộ bên phải (~x>1000), plaque trượt trái và có mảnh mây (hình cắt) nằm sát mép trái plaque ở khoảng 18.7–19.3. Nhãn `hôm kia` chỉ thấy ~18.9–19.6, treo bằng sợi trên nền đất ngay dưới bàn chú Tào, **không gắn vào hòm hay lá thư cũ**; lá thư cũ dưới đáy hòm không thấy rõ. Ý "thư từ hôm kia nằm dưới đáy" truyền đạt yếu (phụ đề có đủ chữ nên không mất thông tin). Chữ nhãn ~36–40px (<44px). | khả năng xem | minor |
| 5 | 00:23.4–26.0 (B5) | Bà cụ (danQuaiThao) đứng chắn trước cửa kho, che gần hết chú Tào, mảng mực nhoè xanh lục trước người bà; đọc được nhưng hơi rối. | khả năng xem | minor |
| 6 | B6 (29–31s) | Người dân "quay về" mặc đồ và đội khăn giống hệt Quýt (áo đen, khăn có băng vàng, túi xanh). Storyboard ghi là `danNonLa`. Người xem có thể đọc là Quýt; không mâu thuẫn nội dung, nhưng cần xác nhận có chủ ý. B13 (74–76s) có Quýt, Dừa (áo đỏ, khăn xanh) và một người nón lá đứng sát hàng bàn đọc thư; Dừa (áo đỏ) đứng gần người đọc thư mặc yếm đỏ — storyboard dặn tránh ở cạnh nhau (chỉ gần chứ không kề sát). | nhất quán nhân vật | minor |
| 7 | B11 (58–66s), B8–B10 | Nhãn `producer`, `Bên gửi` đè lên vạch viền trong của tờ (box trái x≈40; quy ước chừa trái 60px). Ds03 báo cùng lỗi ở "Bên gọi/Bên gửi" (x≈56). | safe zone | minor |
| 8 | B8 (45–47s) | Cột thư và dấu ngoặc `}` "tồn đọng" đều tô đỏ cùng lúc (hai thực thể đỏ), cộng con ấn đỏ của plaque/phụ đề. Storyboard cho phép "hòm/cột/vạch" đỏ nên chấp nhận như một nhóm; những nhịp khác (B7, B9, B10, B11) đúng một điểm nhấn đỏ (hòm/cột). Không có đỏ trong B12 (hộp chủ màu xanh lục, đúng ý "máy"). | luật một điểm nhấn đỏ | minor / info |
| 9 | 78.9–79.1 | Chuyển từ cảnh đêm B14 (teal đậm) sang đuôi giấy trắng chỉ trong ~0.2s: nhảy độ sáng mạnh, hơi gắt khi xem trong tối. | khả năng xem | minor |
| 10 | B14 (76–78.7s) | Bóng tối là một khối đen phẳng đậm phủ từ phải, nuốt cả bến đò; hợp storyboard ("3 nấc 8 fps") và tạo đúng ý "trời tối". Không có Cam trong khung. Đạt. Ghi nhận để người xem thật đánh giá độ gắt của khối đen. | mưa/đêm | info |
| 11 | LICENSES.md | Có đủ: VCSL (CC0), VSCO 2 CE (CC0), mõ xấp xỉ (ghi rõ không phải mõ VN thật, đúng mốc 36.03s), foley tổng hợp, hình vẽ bằng mã, font OFL (Alfa Slab One, Noto Serif, Noto Sans Mono). Dòng TTS còn ghi "còn mở" trong khi `storyboard.md` và `publish-notes.md` ghi đã xác nhận được phép dùng (2026-10-26). Cần đồng bộ. | giấy phép | info |
| 12 | publish.md | Chưa có, nên không kiểm được dòng mô tả "làng hư cấu" + ghi chú TTS. Trên video đuôi (79.0–82.7) có đủ hai dòng, đúng nguyên văn `publish-notes.md`. Nhãn AI nền tảng do `publisher-prep`. | nội dung | không chặn QA |
| 13 | N/A | FPS 24 chưa xác nhận trên 3 nền tảng; true peak -1.0 dBTP ở sát ngưỡng. Đăng nháp thử, cân nhắc hạ ~0.5 dB nếu nền tảng re-encode. | kỹ thuật | minor |

## Checklist

**Nội dung**
- [~] Chữ trên hình khớp script: đã đối chiếu `Hòm thư tràn`, `Làng Đình Sinh · 1.000 người · 1 người đọc thư`, `Ngày thường — hòm vơi`, `Giáp hạt — thư đến nhanh hơn đọc`, `Phiên chợ — hòm tràn, thư hỏng`, `Hòm có giới hạn · biển "khoan đã" · thêm người đọc`, biển `khoan đã`, nhãn `hôm kia`, `QUEUE BACKLOG · việc tồn đọng`, `bounded queue = hàng đợi có giới hạn`, `backpressure = đẩy ngược để bên gửi chậm lại`, `producer` / `consumer` / `×3`, `Khác với làng: không ướt mưa — nhưng vẫn có thể mất`, cartouche đỏ (nguyên văn nhịp 13), `Tập sau: Chờ đến bao giờ?`, đuôi hư cấu + TTS. Đều khớp, **trừ lỗi major #1 (B8)**. Ghi chú: script ghi `producer → queue → consumer ×3` nhưng hình chỉ có nhãn `producer`, `consumer`, `×3` (queue là hình hòm, không có chữ) — theo bảng biến của storyboard nên chấp nhận.
- [x] Phụ đề khớp lời đọc: ghép 32 cue của `ds04.vi.srt` == ghép `text` 14 nhịp trong `vo.json` (so máy, khớp 100% sau chuẩn hoá khoảng trắng); video cháy phụ đề đúng nội dung và mốc SRT ở các khung kiểm (0.1–75s). Thuật ngữ đúng chính tả (`queue backlog`, `bounded queue`, `backpressure`, `producer`, `consumer`, `message`). Phụ đề cháy không có ở đuôi (79–82.7), SRT cũng không có cue đuôi — khớp nhau.
- [ ] Giọng TTS: **chưa kiểm được** (xem phần cần người nghe). Nhận dạng giọng nói (Whisper) trong `words.json` nghe ra: B7 "Cư Bách Lốc", B9 "Bao Địt Kiều", B12 "mê xích" (message), B13 "Bám thư", B1 "Học thư". Có thể là sai số ASR nhưng không có bằng chứng ai đã nghe.
- [~] Mô tả (`publish.md`): chưa có; đuôi video đủ dòng "làng hư cấu" + TTS.
- [x] Nhãn: nhịp 13 là câu kết series (OPINION kỹ thuật) trong cartouche, không có tiền tố "Theo mình…" như ds01–03 (storyboard điểm #10). Nhịp 9 có "thường từ chối" (đúng v2 sau fact-check), nhịp 6 có đủ "cái giá" hai vế, nhịp 8 nói "chỉ là chỗ chờ". Không có EXPERIENCE.
- [x] PII/nhạy cảm: toàn bộ hình vẽ bằng mã; thư chỉ có nét, không chữ thật; không terminal/tab/ảnh thật. "1.000 người", "ba người đọc" là minh hoạ có nhãn ASSUMPTION trong script.
- [x] Nhất quán nhân vật: chú Tào **không kính** ở mọi khung (B1–B6, B13 cận cảnh đã kiểm); **Cam vắng** ở thân tập và ở teaser B14 (không có ai ở bến đò), không có nhân vật khăn đỏ nào (Dừa khăn xanh áo đỏ, người đọc yếm đỏ là danQuaiThao). Không có ông Lành, bà Hai, bác Thiết.
- [x] Ẩn dụ: hòm thư = hàng đợi, thư dồn = backlog, biển "khoan đã" = backpressure (mũi tên chàm ngược từ hòm về "Bên gửi"), 3 người đọc = consumer ×3 và kho lương phía sau ở B11 (đúng ý "miễn là chỗ phía sau chịu nổi"), tia sét/máy sập ở B12 (đúng "không lưu bền thì mất"). Không có hình nào gợi ý sai về kỹ thuật.

**Kỹ thuật**
- [x] 1080x1920, H.264/AAC, 24 fps (ngoại lệ Lemo), 82.7s trong 30–90s, -14.0 LUFS, không clip. True peak -1.0 dBTP sát ngưỡng (xem #13).
- [ ] Nhạc không lấn lời: **cần người nghe**.

**Khả năng xem**
- [x] Safe zone: plaque y≥260; phụ đề 2–3 dòng nằm y 1248–1461 (≤1470); cartouche đỏ y≈1277–1400, x 100–900; sơ đồ mặt sau trong x≤900. Ngoại lệ: #2 (elip B6 tới x≈1020), #7 (nhãn trái).
- [x] **Phụ đề 3 dòng** ở B6 (26.1–29.1), B10 (53.0–55.8), B11 (58.1–60.7 và 63.97–65.9), B12 (65.9–68.4 và 68.4–71.9): cỡ 44px, hộp cao ~210px, đáy y≈1461 (trong 1470), đỉnh ≈1248. Đọc được, ngắt dòng hợp lý.
- [x] **Chồng lấn plaque–phụ đề**: đo từng khung (29, 45, 54, 56, 63.5, 69s): đáy plaque nhãn ≤ y 1288 (B8/B9/B10 dòng 2), đỉnh phụ đề ≥ y 1306 (2 dòng) hoặc 1248 (3 dòng, khi plaque nằm cao hơn, đáy plaque ≤ 1223 ở B10 và ≤ 1194 ở B12). Khoảng hở nhỏ nhất ~18px (B8, B9 phụ đề 2 dòng), không chồng lấn. Chặt nhưng đạt.
- [~] Thời gian đọc: phụ đề ngắn B1 (1.45s), B2 (10.15–11.52 "Một mình chú Tào đọc.", 1.4s), B3/B4 ổn; "Hòm có giới hạn / là bounded queue:" (47.6–49.55, 1.95s) và "Biển khoan đã là backpressure…" (3 dòng, 2.7s) vừa đủ. Plaque `QUEUE BACKLOG` xuất hiện ~36.45 và giữ tới ~41; plaque B8 `arrival rate` ~3s. Đạt ở tốc độ VO.
- [x] Hook: 0–3s có mưa, hòm đầy, thư rơi xuống vũng, plaque `HÒM THƯ TRÀN` (từ ~0.4s) và phụ đề; hiểu được khi tắt tiếng. Khung 0 là bản nét đen chưa tô, chưa có chữ (nếu nền tảng lấy khung 0 làm bìa thì bìa kém; như ds03).
- [x] Mặt sau: giấy dó trơn, mực chàm/đen/xanh lục, **một điểm nhấn đỏ** hòm/cột (xem #8 về B8). Lật 2D (co scaleX, không phối cảnh).
- [x] Mưa B1/B5 (12 fps) là vệt xéo mảnh, không gây chói; thư rơi xuống vũng nước ở B1 hiểu được; thư ướt nhoè ở B5 thấy rõ (mảng xanh lục).
- [ ] Chuyển động liên tục (mưa, thư rơi, lật giấy, nhấp, đồng hồ quay nhanh ở B8): **cần người xem** trên điện thoại thật. Đồng hồ B8 mặt trơn không số (đúng storyboard).

## Phần cần người thật kiểm (tôi không nghe/xem chuyển động được)
1. **Nghe toàn bộ VO**, đặc biệt:
   - B7 "queue backlog" (đọc là "kiu bách-lốc"), B8 "backlog" ("bách-lốc"), B9 "bounded queue" (đọc là "bounded kiu"): `text` khác `tts_text`; phụ đề cháy là "queue/backlog/bounded queue" nhưng giọng đọc không đọc đúng chữ — kiểm ba chỗ này nghe thành thuật ngữ nhận ra được, nhất quán giữa B7→B9, và không nghe như từ vô nghĩa. Trong `pronunciation.tsv`, `backlog`/`queue` mang trạng thái `ear-ok` "suy từ" lựa chọn khác, chưa phải nghe trực tiếp cụm này; Whisper nghe ra "Cư Bách Lốc" (B7) và "Bao Địt Kiều" (B9).
   - "backpressure", "producer", "consumer" (B10–B11), "message" (B12, Whisper nghe "mê xích"), "chú Tào" (Whisper nghe "chú tạo"), "xóm Bến" (B14).
   - Từ đồng âm/dấu: "giáp hạt", "nhoè mực", "khoan đã", "thôi cần".
   - Nhịp ngắt ở các dấu ":" "—" "…" và độ chậm của B8 ("mãi,").
2. **Nghe mix**: nhạc/foley không lấn lời, mõ chỉ **một** tiếng lúc lật sang mặt sau (36.03) và không có tiếng "cộp/cạch" nào giống mõ, mưa không át lời, sấm xa/tia sét B12.
3. **Xem chuyển động** trên điện thoại: chớp ở B6 (sau khi sửa), mưa 12 fps, đồng hồ B8, chuyển cảnh đêm B14.
4. Quyết định của người: đồng bộ license TTS trong `LICENSES.md` với `publish-notes.md`; ảnh bìa riêng thay khung 0; tạo `publish.md`; có giữ nhãn `hôm kia` (tag treo lơ lửng) hay không (storyboard #7).

## Đề xuất cho người sửa (không tự sửa)
1. **(major #1)** Sửa ngắt dòng plaque B8 để dấu `>` chỉ hiện một lần; kiểm khoảng cách chữ–ấn.
2. **(major #2)** Sửa hai khối nhấp ở cuối B6 (màu vàng, không đục, không che tableau, không chớp); hoặc bỏ chúng. Kiểm lại ảnh mờ xuyên qua ở mặt sau (hình chữ nhật kem nhạt dưới-phải B7–B12).
3. Tuỳ chọn: ghim nhãn `hôm kia` vào lá thư cũ/đáy hòm; dịch nhãn `producer`/`Bên gửi` vào trong x≥60; thêm ~0.3s mờ cho chuyển B14→đuôi; cân nhắc hạ true peak xuống -1.3 dBTP.
4. Sau khi dựng lại: QA vòng 2 chỉ cần xem lại 35.0–36.0s, B8 (44–47s), true peak và nghe VO/mix.

## Kết luận gate
`gates.qa: failed`. Lý do: 2 lỗi major trong lúc dựng (ký tự `>` lặp ở plaque B8; khối nhấp B6 che hình và chớp). Không có blocker về nội dung/độ chính xác kỹ thuật: phụ đề = VO = script v2, thuật ngữ đúng, ẩn dụ đúng, nhân vật đúng (chú Tào không kính, Cam vắng), đủ nhãn "làng hư cấu" + TTS ở đuôi. Sau khi xử lý hai lỗi và có người nghe VO/mix (nhất là B7–B9) thì đánh giá lại.

## Vòng 2 — 2026-10-26 (sau khi motion-producer dựng lại)

**Kết quả vòng 2: passed.** Blocker 0, major 0. Hai major vòng 1 đã hết. Còn các mục chỉ người nghe/xem kết luận được (cuối mục), không phải điều kiện chặn theo docs/03.

### 1. Xác nhận các lỗi vòng 1
- **#1 (B8) đã hết:** khung 45.5s hiện "arrival rate" / "> processing rate" / "↓" / "hàng đợi dài mãi", dấu `>` chỉ một lần; ấn đỏ cách chữ dòng 2 rõ hơn.
- **#2 (B6 cuối, 33–36s) đã hết:** quét 5 khung/giây từ 33.0 đến 36.4 và đo vùng kho (x 100–400, y 900–1100): không còn hình chữ nhật kem đục, không chớp, kho + ba người đọc + chú Tào thấy rõ suốt cuối nhịp. Hai khối nhấp nay là vòng chấm đỏ (elip quanh người dân ôm thư, rồi khung chấm quanh hàng bàn đọc thư), không che hình. Pixel đỏ lớn nhất ở x>880 trong 33–36s là x=909 (mép tay áo người dân; vòng chấm tự nó ≤ ~905), sát biên 900 nhưng là nét trang trí mảnh; chấp nhận. Người dân quay về nay đội nón lá, áo xanh lục, không còn giống Quýt (đã giải quyết minor #6). Mặt sau B7–B12 không còn hình chữ nhật kem nhạt dưới-phải (khung 38s).
- **#3 (B2):** cartouche nay 2 dòng "1.000 người" / "1 người đọc thư", không còn `·` treo cuối dòng (chỉ còn chấm nhỏ giữa hai dòng, vô hại).
- **#4 (B4):** nhãn `hôm kia` nay treo bằng sợi vào đáy hòm, nằm gần bàn chú Tào; còn đọc được cùng phụ đề. Tình trạng nghiêng camera chấp nhận được.
- **#5 (B5):** bà cụ vẫn đứng trước cửa kho nhưng lệch xuống, chú Tào còn thấy mặt và tay; đạt.
- **#7:** nhãn `producer`/`Bên gửi` nay có mép trái x≈88 (đo ở 61s), đạt lề trái 60px.
- **#9 (chuyển B14 sang đuôi):** đã thành một đợt "rửa mực" kéo dài ~1.2s (khoảng 78.4–79.6), không còn cắt gắt; chỉ còn bước sáng cuối 78.96–79.12 (128 -> 206) trong lúc nền đã gần hết teal. Chấp nhận.
- **#8, #10, #11 (info):** B8 giữ hai thực thể đỏ cùng nhóm "tồn đọng" (storyboard cho phép). **#11 đã giải quyết:** `assets/LICENSES.md` dòng TTS nay ghi người dùng đã xác nhận cho phép dùng (2026-10-26), dẫn `publish-notes.md`, khớp storyboard. Mõ vẫn ghi đúng 36.03s.

### 2. Spec đo lại (ffprobe, `ebur128=peak=true`)
- 1080x1920, H.264 + AAC 48 kHz stereo, 24 fps, 1984 frame / 82.667s (audio 82.700s).
- Integrated **-14.0 LUFS**, LRA 3.0 LU, **true peak -1.6 dBTP** (đo bằng ebur128 peak=true; volumedetect max sample -1.6 dB). Đạt ngưỡng ≤ -1 dBTP, có dư địa 0.6 dB (vòng 1 là -1.0, #13 đã giải quyết).

### 3. SRT vs vo.json
- Ghép 32 cue `captions/ds04.vi.srt` == ghép `text` 14 nhịp `vo.json` (so máy: khớp 100%). Khung kiểm B8, B5, B11, B13, B14 hiện đúng phụ đề.

### 4. Quét toàn video tìm lỗi mới
- Quét độ sáng từng frame: chỉ có bước nhảy ở lật giấy (35.92–35.96, 75.83–75.88), cartouche đỏ (71.83, 72.25: ±10, nhỏ) và rửa mực cuối (78.96–79.12). Không có chớp ở vùng B6.
- Xem lại các khung B1–B14 và đuôi (0–82.5s): không có chữ mới, không thấy khối đục/lỗi hình mới. Chú Tào không kính; Cam vắng ở thân tập và B14; đuôi vẫn đủ "Làng Đình Sinh là làng hư cấu. Giọng đọc được tạo bằng TTS." Phụ đề 3 dòng và khoảng hở plaque–phụ đề không thay đổi so với vòng 1 (đã đo, ≥18px).

### 5. Còn cần người nghe/xem (không chặn gate)
1. **Nghe toàn bộ VO**, nhất là B7–B9: `tts_text` khác `text` ("kiu bách-lốc", "bách-lốc", "bounded kiu"); nghe ra thuật ngữ nhận ra được và nhất quán không. Whisper nghe "Cư Bách Lốc" (B7), "Bao Địt Kiều" (B9), "mê xích" (B12 "message"), "chú tạo", "xóm Bến" (B14). Trạng thái `ear-ok` của `backlog`/`queue` trong `pronunciation.tsv` là suy từ lựa chọn khác, chưa nghe trực tiếp các cụm này.
2. **Nghe mix:** nhạc/foley không lấn lời; mõ chỉ **một** tiếng lúc lật sang mặt sau (36.03) và không có tiếng "cộp/cạch" nào giống mõ; mưa không át lời; sấm/tia sét ở B12; nhịp ngắt ở ":" "—" "…".
3. **Xem chuyển động trên điện thoại:** mưa 12 fps, vòng chấm đỏ nhấp ở B6, đồng hồ quay nhanh ở B8, rửa mực B14->đuôi.
4. **Quyết định của người:** ảnh bìa riêng thay khung 0 (nét đen chưa tô); tạo `publish.md` (dòng "làng hư cấu" + TTS + khai báo AI do `publisher-prep`); FPS 24 chưa xác nhận trên ba nền tảng, nên đăng nháp thử.

### Kết luận gate vòng 2
`gates.qa: passed`. Hai major đã sửa, các minor chính đã sửa, spec đạt (-14.0 LUFS, -1.6 dBTP), phụ đề = VO = script v2. Phần nghe VO/mix vẫn do con người xác nhận trước khi publish.

## Vòng 3 — 2026-10-26 (render 82.86s / 1989 frame: script v3 nhịp 7, tách màu, Cam ở B14)

**Kết quả vòng 3: passed.** Blocker 0, major 0, minor 3 (mới), info 2. Phần nghe/xem của người giữ nguyên (cuối mục).

### 1. Spec (ffprobe, `ebur128=peak=true`)
- 1080x1920, H.264 + AAC 48 kHz, 24 fps, 1989 frame / 82.875s video, audio 82.856s. Trong 30–90s.
- Integrated **-14.0 LUFS**, LRA 3.0 LU, **true peak -1.7 dBTP** (ebur128 peak=true; volumedetect max sample -1.7 dB). Đạt ≤ -1 dBTP.

### 2. Chữ, phụ đề, script v3, mốc dời +0.16s
- Script `v3`, nhịp 7 = "Trong hệ thống, hòm thư là hàng đợi. Thư dồn trong hòm là **queue backlog** — phần việc tồn đọng."; `fact-check.md` có mục re-check v3 (phạm vi chỉ nhịp 7, `fact_check: passed`). `vo.json` beat 7 `text` = "Trong hệ thống…", `tts_text` = "Trong hệ thống, … kiu bách-lốc …".
- SRT (32 cue) ghép == ghép `text` 14 nhịp của `vo.json` (so máy: khớp 100%). Cue 17: "Trong hệ thống, hòm thư là hàng đợi." (36.28–38.08).
- Mốc `vo.json`: B1–B7 không đổi (B7 dài 4.64s); B8 41.22, B9 47.76, B10 53.18, B11 58.28, B12 66.02, B13 72.40, B14 76.14 (đều +0.16s). SRT khớp các mốc này.
- Kiểm hình–phụ đề–cue cứng ở B8–B14 (các khung 41.4, 43, 45.5, 47.5, 49.5, 51.5, 53.5, 55, 57, 59, 61.5, 64, 66.5, 68.5, 70.5, 72.8, 74.5, 76.6): phụ đề đúng cue SRT; plaque `arrival rate` hiện kèm cue "backlog cứ dài ra" và mờ dần khi sang B9 (≈47.5); `bounded queue` + dấu ✗ ở B9; `backpressure` + mũi tên chàm ngược + thư bật ra ở B10; `producer`, rồi `consumer`, rồi `×3` ở B11; plaque `Khác với làng` kèm mưa nhẹ ở B12 rồi tia sét (≈70.3) và dấu "…" ở message lúc VO nói "máy sập… mất message"; cartouche đỏ B13 một dòng rồi hai dòng. Không phát hiện cue hình nào lệch rõ so với phụ đề (nhìn tĩnh; độ khớp với tiếng thật vẫn cần nghe).
- Mõ: `events.json` có đúng 1 sự kiện `mo` ở 36.03s, nằm trong khoảng lặng giữa B6 (kết thúc 35.98) và B7 (bắt đầu 36.28); lật giấy ở 35.92–36.0 vẫn đúng chỗ. Tổng thời lượng sự kiện `dur` = 82.86 khớp video.

### 3. Màu (tách màu)
- Nền giấy trắng kem; kho lương tường chàm/xanh lục, mái đỏ; bàn đọc thư và hòm chàm; vàng chỉ còn dải đất (~15–20% khung) và vài chi tiết. Không khung nào đơn sắc vàng như vòng 1–2. Chú Tào (áo vàng) tách rõ khỏi tường chàm và cửa kho đen ở B2–B6, B13. Người dân/người đọc thêm áo xanh lục tách khỏi nền. Đạt.
- Mặt sau B7–B12 giữ giấy dó, ảnh mờ xuyên qua nay đã theo màu mới (hơi xanh/đỏ nhạt), không còn khối lạ. Một điểm nhấn đỏ vẫn: hòm/cột (B7–B11), riêng B8 hòm + dấu ngoặc cùng nhóm "tồn đọng" (đã chấp nhận ở vòng 2), B12 tia sét đỏ thoáng. Mặt trước (B1–B6, B13–B14) không áp luật một điểm nhấn: nhiều đỏ hơn (mái, hoa văn viền, đò, đèn lồng) là chủ ý của phong cách.

### 4. B14 và chuyển sang đuôi
- Cam (khăn đỏ, áo xanh lục, túi) đứng trên cầu/bờ bến, nhìn rõ ở 77.0s (cao ~230px, khăn đỏ thấy rõ). Bến đò vẽ lại: bờ gỗ, thuyền đỏ, sóng nước, đọc được là bến. Chợ đêm có đèn lồng đỏ. Phụ đề "Nhưng rồi… Cam đi xóm Bến, trời tối mà chưa về." + plaque "TẬP SAU: Chờ đến bao giờ?" khớp script.
- Bóng tối nay nhỏ hơn: khối đen phủ dần từ phải, che cầu tàu/thuyền (còn thấy thuyền một phần ở 76.6–77.5) nhưng không che Cam; vẫn đủ ý "tối". Chuyển sang đuôi bằng đợt rửa mực (≈78.7–79.6), bước sáng cuối 79.12–79.29 (135 -> 207) mềm hơn trước; đuôi có ấn đỏ + "Làng Đình Sinh là làng hư cấu. Giọng đọc được tạo bằng TTS." từ ~79.9s tới hết.
- Safe zone B14: Cam x≈750–870, bến/thuyền tới x≈890, plaque/phụ đề trong y 260–440 và 1310–1460; khối đen kéo ra tới mép tranh (trang trí, không chữ).

### 5. Safe zone, cỡ chữ, chớp
- Quét lại: plaque y≥260, phụ đề ≤ y 1461, cartouche đỏ y≈1277–1400 x 100–900, nhãn trái ≥ 60 (đã đo vòng 2, không đổi). Phụ đề 3 dòng ở B6/B10/B11/B12 vẫn 44px, không chồng plaque (khoảng hở ≥ 18px, đã đo vòng 1 và hình không đổi).
- Chớp: quét độ sáng từng frame, chỉ có bước nhảy ở lật giấy (35.92–35.96), B13 sang B14 (75.96–76.04, 183 -> 137, chuyển cảnh sang đêm trong ~0.1s) và rửa mực về đuôi (79.12–79.29). Không có chớp lặp. Vòng chấm đỏ B6 vẫn sạch (không còn hình đục).

### 6. Lỗi/ghi nhận mới
| Timestamp | Mô tả | Mức độ |
|---|---|---|
| 75.96–76.04 | Chuyển B13 (sáng, mặt trước) sang B14 (teal đậm) trong ~0.1s: bước tối đột ngột (độ sáng 183 -> 137). Có ý "trời tối" nhưng hơi gắt; có thể làm chậm ~0.3s. | minor |
| 76.1–78.7 (B14) | Script v3 cột visual của nhịp 14 vẫn ghi "…không thấy Cam" (và `outline`/bible nếu có), trong khi video nay có Cam (storyboard đã cập nhật theo yêu cầu người dùng 2026-10-26). Phụ đề "chưa về" vẫn đúng (Cam ở bến, chưa về nhà). Cần đồng bộ cột visual của `script.vi.md` (không phải sửa nội dung lời đọc). | minor (tài liệu) |
| 76.6–78.7 | Khối bóng tối đen phẳng che dần cầu tàu và thuyền; ở 78.5 chỉ còn Cam + chợ. Cam nhỏ so với khung (~230px cao); ở màn điện thoại vẫn nhận ra nhờ khăn đỏ. Chấp nhận. | info |
| storyboard.md | Bảng cũ (dòng "B15 78.70–82.70", "1985 frame") giữ số v1 để đối chiếu, đã ghi chú đầu file; không gây nhầm cho dựng. | info |

### 7. Còn cần người nghe/xem (không chặn gate)
1. **Nghe VO nhịp 7 đã tạo lại** ("Trong hệ thống, hòm thư là hàng đợi. Thư dồn trong hòm là kiu bách-lốc — phần việc tồn đọng."), cùng B8 "bách-lốc" và B9 "bounded kiu". Whisper trước đây nghe ra "Cư Bách Lốc" (B7) và "Bao Địt Kiều" (B9); chưa có `words.json` kiểm lại cho bản VO mới (chưa kiểm được trong vòng này).
2. Các thuật ngữ khác: "backpressure", "producer", "consumer", "message", "chú Tào", "xóm Bến"; nhịp ngắt ở ":" "—" "…".
3. **Nghe khớp tiếng–hình sau dời +0.16s** ở B8–B14: tiếng tick/giấy/sét có trùng khung hình tương ứng không (tôi chỉ kiểm hình–phụ đề, không nghe được), mõ chỉ một tiếng ở 36.03s, nhạc không lấn lời.
4. **Xem chuyển động trên điện thoại:** mưa, vòng chấm đỏ B6, đồng hồ B8, chuyển cảnh đêm B14 và rửa mực sang đuôi.
5. Quyết định của người: ảnh bìa (khung 0 là nét đen chưa tô), tạo `publish.md` (dòng "làng hư cấu", ghi chú TTS, khai báo AI), đồng bộ cột visual nhịp 14 của script, đăng nháp thử vì 24 fps chưa xác nhận.

### Kết luận gate vòng 3
`gates.qa: passed`. Số liệu kỹ thuật, chữ/phụ đề/SRT/script v3 khớp nhau, màu đã tách, B14 đạt ý (Cam rõ, bến đọc được, vẫn "tối, chưa về"), không có lỗi nghiêm trọng mới. Việc nghe VO/mix vẫn do con người xác nhận trước khi publish.

## Vòng 4 — 2026-10-26 (nhịp 14, chuyển B13->B14 và đuôi làm lại)

**Kết quả vòng 4: passed.** Blocker 0, major 0, minor 0 mới. Phạm vi: 75.7–82.86s; phần còn lại video không đổi (độ sáng từng frame và các mốc khớp vòng 3).

- **Spec:** 1080x1920, 24 fps, 1989 frame / 82.875s video, audio 82.856s (tổng 82.86s đúng). **-14.0 LUFS**, LRA 3.0, **true peak -1.6 dBTP** (ebur128 peak=true; vòng 3 là -1.7, đều đạt, không đổi đáng kể).
- **Phụ đề/SRT:** 32 cue ghép == `text` 14 nhịp `vo.json` (so máy, khớp 100%); B14 vẫn bắt đầu 76.14s. Phụ đề "Nhưng rồi… Cam đi xóm Bến, trời tối mà chưa về." hiện đúng.
- **Khung B14 (77.5s) vs ds03 B5 (22s):** bố cục lấy đúng ô "bến đò" của ds03 B5 (người đưa tin đứng trên sàn gỗ bên trái, nước và thuyền bên phải, cùng khung chữ nhật viền kép), phóng to ra thành một tranh duy nhất; Cam thay Na (khăn đỏ, áo xanh lục, túi vàng cầm thư), nhìn rất rõ (cao ~320px). Trăng khuyết rõ (hình lưỡi liềm vàng, hướng mở sang trái, khác hẳn mặt trời có tia ở các cảnh ngày); quầng đèn lồng vàng nhỏ ôm đèn lồng đỏ trên cột, kích thước và vị trí khác trăng nên không đọc thành mặt trời/trăng thứ hai. Không còn khối đen phẳng; "tối" truyền bằng nền chàm sao và trăng.
- **Màu:** nền chàm xanh lục, sàn bến vàng, thuyền đỏ, nước trắng, đèn đỏ + quầng vàng; không đơn sắc vàng hay chàm. Một chi tiết nhỏ: khung tranh viền kép cùng tông chàm với nền nên viền hơi chìm (không ảnh hưởng đọc).
- **Safe zone:** plaque `TẬP SAU: Chờ đến bao giờ?` y≈260–440; nội dung tranh (Cam, đèn, trăng, thuyền) trong x≈135–850; viền khung tranh chạy tới x≈965 (đường viền trang trí, không chữ); phụ đề y≈1310–1460. Đạt.
- **Chuyển cảnh:** cartouche đỏ B13 mờ đi (~75.8), tờ trượt sang tranh đêm trong ~0.1s (76.0–76.1), plaque rồi phụ đề hiện bằng mực; độ sáng chỉ đổi nhẹ (166 -> 145), mượt hơn vòng 3 (183 -> 137). Rút về đuôi bằng rửa mực ~78.7–79.6 (bước sáng 79.12–79.29, 138 -> 207, như vòng 3); đuôi có ấn đỏ và "Làng Đình Sinh là làng hư cấu. Giọng đọc được tạo bằng TTS." Không có chớp lặp.
- **Ghi chú tài liệu (đã nêu vòng 3):** cột visual nhịp 14 của `script.vi.md` còn ghi "không thấy Cam", cần đồng bộ chữ (người dùng đã chọn có Cam).
- **Còn cần người nghe/xem (không đổi):** nghe VO nhịp 7 làm lại + B8 "bách-lốc", B9 "bounded kiu", các thuật ngữ, khớp tiếng–hình sau +0.16s, mix/mõ; xem chuyển động trên điện thoại (đặc biệt chuyển B13->B14 và rửa mực về đuôi); ảnh bìa, `publish.md`, đăng nháp thử 24 fps.

**Kết luận gate vòng 4:** `gates.qa: passed`.
