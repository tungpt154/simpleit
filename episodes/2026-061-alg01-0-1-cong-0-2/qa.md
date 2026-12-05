# QA — 2026-061-alg01-0-1-cong-0-2

- **File kiểm:** exports/alg01-0-1-cong-0-2.vi.mp4
- **Ngày:** 2026-11-28
- **Người/agent kiểm:** qa-reviewer (độc lập; không sửa video/code)
- **Kết quả:** Lần 1 failed (0 blocker · 1 major · 11 minor) → **Lần 2 passed kèm ghi chú** (0 blocker · 0 major · 3 minor mới + 3 mục mở chờ chủ kênh) — xem mục "Lần 2" cuối file
- **Lần 3 (bản Lemo dark-keynote, 2026-11-28): failed** — 0 blocker · 2 major · 13 minor. Xem mục "Lần 3" cuối file. Lần 1–2 là bản Remotion cũ, không còn dùng.
- **Lần 4 (sau vòng sửa Lần 3, 2026-11-28): passed kèm ghi chú** — 0 blocker · 0 major · 6 minor + 2 mục mở chờ chủ kênh. Xem mục "Lần 4" cuối file.
- **Lần 5 (delta mở đầu ×1,4, 2026-11-28): passed kèm ghi chú** — 0 blocker · 0 major · 2 minor mới (gõ đi trước VO; kết quả hiện trước khi nhập xong). Xem mục "Lần 5" cuối file.

## Spec (ffprobe / ebur128)
- Kích thước: 1080×1920 · FPS: 30/1 (CFR) · Codec: H.264 High, yuv420p / AAC LC 48 kHz stereo · Độ dài: 81,27s video / 81,30s audio (mục tiêu 30–90s, storyboard 81,2s) · Loudness: −14,1 LUFS integrated, true peak −1,4 dBTP, LRA 2,2 LU (mục tiêu −14 / ≤ −1) · Không nhạc nền.
- Audio khớp mốc `vo.json`: khoảng lặng giữa các nhịp (silencedetect) rơi đúng 4,9–5,4s, 12,36–12,84s, 21,94–22,40s, 32,64–33,12s, 38,64–39,07s…

## Lỗi

| Timestamp | Mô tả | Hạng mục | Mức độ |
|---|---|---|---|
| 08.44, 25.61, 38.51, 48.77, 54.86, 61.96, 66.62, 67.20, 73.33 | **Phụ đề có cụm mồ côi hiện quá ngắn**: "False." 0,32s · "không hết." 0,53s · "một." 0,21s · "dấu bằng trả về False." 1,13s · "module math." 0,67s · "Decimal." 0,45s · "lệch." 0,28s · "Tóm lại:" 0,44s · "bằng." 0,28s. Dưới mức tối thiểu 1,2s/overlay (docs/04 §Khả năng đọc); người tắt tiếng mất đuôi câu, phụ đề nháy liên tục. Nguyên nhân chung ở `shared/remotion/src/captions.ts` (`chunk()` cắt câu 3 dòng thành 2+1; thời lượng chia theo số ký tự). Đề xuất: cân lại dòng trong câu (vd. 3 dòng → chia đều 2 cụm, hoặc gộp dòng lẻ ngắn vào cụm trước khi đủ ≤ 2×30), hoặc đặt sàn thời lượng; tốt nhất lấy mốc từ word timestamps Whisper. Sửa ở code chung nên ảnh hưởng mọi tập sau. | khả năng xem | **major** |
| 00:00.0–81.2 | Tiêu đề trên màn hình là "Vì sao 0.1 + 0.2 != 0.3?" trong khi cột On-screen (đã fact-check) ghi `0.1 + 0.2 != 0.3 ?`. Nội dung vẫn đúng và khớp `status.yaml: title`, nhưng là khác biệt không được khai trong storyboard. Đề xuất: ghi vào mục "Khác so với script" hoặc cập nhật script. | nội dung | minor |
| 08.8–12.7 | Dòng ghi chú nhịp 2 "Không phải bug · JavaScript **cũng ra** 0.30000000000000004, false" khác script "JavaScript: 0.30000000000000004, false" (đổi chữ, không chỉ ngắt dòng). Nghĩa giữ nguyên, khớp VO "JavaScript cũng cho đúng kết quả này". Chưa khai trong danh sách khác biệt. | nội dung | minor |
| 22.3–32.7 | Nhịp 4: dòng lớn đảo "(hệ 2)" lên trước ("1/10 (hệ 2) =") và dòng phụ đổi "→" thành ":"; "..." → "…" (cả nhịp 5). Chữ số đúng (13 chữ số `0001100110011`, khối `0011` tô đúng). Khác biệt nhỏ chưa khai (chỉ khai khoảng trắng tách khối). | nội dung | minor |
| 50.2–58.4 | Nhịp 7 thêm nhãn "✗ So sánh bằng ==" / "✓ So sánh có sai số" không có trong script (script chỉ có ✗/✓). Nội dung đúng (isclose so trong một dung sai), storyboard có ghi ở bảng beat nhưng không ở mục khác biệt và không qua fact-check. | nội dung | minor |
| 62.7–66.9 | Ghi chú nhịp 8 `✓ Decimal("0.1")   ✗ Decimal(0.1)` render bằng font sans: 3 dấu cách bị gộp còn 1 (thiếu `white-space: pre`), ✗ dính sát ")" ; dấu " của Be Vietnam Pro trông như dấu nháy cong. Đây là identifier/code nên nên dùng `MONO` (docs/05). | khả năng xem | minor |
| toàn bài | Cỡ chữ dưới mức docs/04: tiêu đề 58px (< 64), phụ đề 40px (< 44), code 34px (< 36). Phụ đề/code đã được series style ghi là quyết định đo trên frame, nhưng tiêu đề 58px thì chưa; docs/04 và style.md chưa thống nhất. Đề xuất người duyệt chốt và ghi lại. | khả năng xem | minor |
| toàn bài | Identifier trong phụ đề ("isclose", "math", "Decimal", "float", "False") hiển thị font thường, không mono/highlight (docs/05 §Phụ đề). | khả năng xem | minor |
| 61.96, 66.62 | Phụ đề lệch nhịp lời đọc tới ~0,5s do chia theo ký tự (vd. ASR nghe "Decimal" 61,40–61,92s, phụ đề "Decimal." hiện 61,96s). Cùng gốc với lỗi major. | nội dung (sync) | minor |
| 77.2–81.2 | Câu outro ngắt 3 dòng, chữ "mới!" mồ côi ở dòng 3. | khả năng xem | minor |
| 81.23 (frame cuối 2437) | Frame cuối mất thẻ outro và nhãn TTS (Sequence outro 120 frame kết thúc trước frame cuối) — còn 1 frame chỉ có tiêu đề. Không đáng kể khi xem, ảnh hưởng nếu nền tảng lấy frame cuối làm thumbnail/loop. | kỹ thuật | minor |
| — | `assets/LICENSES.md`: JetBrains Mono thiếu tên designer (Google Fonts ghi "JetBrains, Philipp Nurullin, Konstantin Bulenkov"); cột ghi chú "QA mở trang xác nhận" nên cập nhật kết quả. License OFL 1.1 của cả hai font **đã xác nhận** (google/fonts `ofl/*/METADATA.pb` + `OFL.txt`, 2026-11-28). | kỹ thuật | minor |

Ghi chú không tính lỗi: script gợi ý "highlight `4` ở cuối" (nhịp 1) và "highlight chuỗi `"0.1"`" (nhịp 8) — render tô cả dòng kết quả, không tô chuỗi; đây là cột Visual gợi ý, không phải chữ trên màn hình.

## Checklist

### Nội dung
- [x] **Chữ/code/số khớp script** — đối chiếu từng nhịp trên frame (0.5, 1.5, 3.4, 9.5, 13–14, 23, 34, 40–47, 51–57, 59–65, 70, 80s):
  - Nhịp 1–2 (chung thẻ, đã khai): `>>> 0.1 + 0.2` / `0.30000000000000004` / `>>> 0.1 + 0.2 == 0.3` / `False` — khớp từng ký tự; `onscreen.py` output khớp.
  - Nhịp 3, 6: chỉ thêm ngắt dòng, "·" → xuống dòng (đã khai) — chấp nhận.
  - Nhịp 4: khoảng trắng tách khối nhị phân (đã khai) — chấp nhận, chữ số không đổi. Đảo "(hệ 2)" và "→"→":" chưa khai (minor).
  - Nhịp 5: `0.1000000000000000055511…` = tiền tố đúng của giá trị đầy đủ (16 số 0 sau "1"), kiểm bằng script.
  - Nhịp 7, 8: code khớp; `from decimal import Decimal` vừa một dòng (mép phải ink ~x=850 < mép trong thẻ 864), không xuống dòng.
  - Nhịp 9: "Số thực: so có đủ gần không, thay vì ==" / "Tính tiền: tập riêng" — khớp.
  - Khác biệt chưa khai: tiêu đề, ghi chú nhịp 2, nhãn nhịp 7 (minor, xem bảng).
- [x] **Hai sửa minor của fact-check có trên màn hình:** nhịp 2 "Nguồn: Python docs · chạy thử Node" (thấy từ 0,5s); nhịp 9 "Số thực: so có đủ gần không, thay vì ==" (67,2–77,2s).
- [x] **Phụ đề khớp lời đọc**: chữ phụ đề sinh trực tiếp từ `vo.json.text`, trùng VO trong script v1.1; chính tả thuật ngữ đúng (Python, JavaScript, False, isclose, Decimal). Vấn đề thời lượng/sync: xem lỗi major.
- [~] **Giọng TTS** — không nghe được. Đã chạy Whisper medium (lib `get_asr`, `scripts/tts/tts.sh`) độc lập trên audio **của file export**: không có câu thiếu/thừa; các chỗ lệch nghi do nhận dạng hoặc phát âm, cần người nghe (danh sách dưới).
- [x] **Ghi chú TTS**: trên màn hình outro "Giọng đọc tạo bằng TTS (AI)" (77,6–81,2s); mô tả nháp trong storyboard có "Giọng đọc được tạo bằng TTS." Không áp dụng dòng "làng hư cấu" (không phải Đình Sinh).
- [x] **Nhãn opinion/experience**: script không còn OPINION/EXPERIENCE (nhịp 9 đã đổi sang FACT [S1, S2]) — không cần cụm đánh dấu.
- [x] **Không lộ PII/nhạy cảm**: nền phẳng, thẻ REPL dựng (tiêu đề "python3"), không terminal/tab thật.

### Kỹ thuật
- [x] 1080×1920, 30fps, H.264/AAC, 81,3s (trong 30–90s; dài hơn ước lượng script 71s, storyboard đã ghi 81,2s).
- [x] −14,1 LUFS, TP −1,4 dBTP, không clip (max_volume −1,4 dB). Không nhạc.

### Khả năng xem
- [x] **Căn giữa x=540** — đo bbox pixel khác nền trên 163 frame (2 fps) + frame chuyển cảnh: chip x=446–633 (tâm 540,0 theo mép hình học); thẻ chính mọi nhịp x=180–899 → mép 180/900, tâm **540,0**; thẻ compare nhịp 7 cũng 180–900; khối outro 188–891 (tâm 540,0); nhãn TTS 344–735 (540,0); phụ đề ink 538,5–540,5 (chữ căn giữa, chênh do side-bearing glyph); tiêu đề ink 199–878 (tâm hình học 539,0; chênh 1px do glyph "V"/"?") — đạt sai số ≤1px.
- [x] **Safe zone**: không phần tử nào ở y<250 hay y≥1465 (163/163 frame); mép phải lớn nhất x=899 (≤ 900); phụ đề y 1344–1447 (< 1470).
- [x] **Không chồng hình**: tiêu đề kết thúc y=384, thẻ cao nhất bắt đầu y=536 (nhịp 7), thẻ thấp nhất kết thúc y=1221 + nguồn, phụ đề bắt đầu y≥1344 — không va chạm ở mọi frame kiểm, kể cả lúc Reveal (12,8s, 52,7s, 77,35s). Thẻ nhịp 1–2 giữ chỗ cho 4 dòng nên không nhảy bố cục khi dòng mới hiện.
- [x] **Phụ đề ≤ 2 dòng, ≤ 30 ký tự/dòng** (chiều cao ink ≤ 103px ≈ 2 dòng ở mọi frame).
- [x] **Code ASCII, tắt ligature**: mọi dòng code trong `beats.json` là ASCII (kiểm bằng script); crop phóng to: `==` hiện hai dấu `=` rời, `>>>` rời (`fontVariantLigatures: none`). `!=` ở tiêu đề và `==` ở nhãn/takeaway dùng font sans, hiện hai ký tự.
- [ ] **Đủ thời gian đọc** — không đạt do cụm phụ đề mồ côi (major).
- [x] **Hook 3s đầu, tắt tiếng**: tiêu đề "Vì sao 0.1 + 0.2 != 0.3?" có từ frame 0; thẻ REPL hiện 0,35s, gõ `0.1 + 0.2` từ 0,3s; kết quả `0.30000000000000004` ở 3,0s.
- [x] **Không nhấp nháy mạnh**: chỉ fade/trượt 24px, cắt thẻ giữa nhịp; không strobe.

### Sync
- Code reveal khớp VO: `False` hiện 8,2s (ASR nghe "false" 8,14–8,56s); ghi chú "Không phải bug" hiện 8,8s (VO "Đây không phải bug" từ ~8,8s); khối ✓ nhịp 7 hiện 52,6s (VO "Thay vì hai dấu bằng" ~51,8–52,6s, "isclose" 54,0s); ghi chú ✓/✗ nhịp 8 hiện 62,7s (VO "Nhớ tạo nó từ chuỗi" 62,4–63,5s). Đạt.
- Phụ đề: lệch tới ~0,5s ở vài cụm (minor), cụm mồ côi (major).

### License
- Be Vietnam Pro, JetBrains Mono: SIL OFL 1.1 — xác nhận qua google/fonts (METADATA.pb `license: "OFL"`, OFL.txt). TTS VieNeu v3 Turbo: dựa trên xác nhận của người dùng 2026-11-27 (QA không kiểm lại được). Không nhạc/SFX/icon ngoài glyph font.

## Người phải tự nghe / kiểm (QA không nghe được)

ASR độc lập trên file export (Whisper medium) — từng chỗ:
| Thời điểm | Chữ đúng | ASR nghe | Cần nghe |
|---|---|---|---|
| 0,00–0,24 | "Gõ" | "Gỡ" | dấu thanh (vo.json cũng báo "rõ") |
| 15,4–15,9 | "hiện nay" | "hiện này" | thanh điệu "nay" |
| **17,38–17,72** | "số dấu phẩy động" | "số **dấu dấu** phải động" | **nghi lặp từ "dấu"** (vấp TTS) — ưu tiên nghe |
| 28,34–28,54 | "lặp" | "lập" | thanh điệu |
| 46,40–46,52 | "chênh" | "trên" | phụ âm đầu |
| 49,30–49,70 / 8,14–8,56 | "False" | "false" (vo.json: "force") | cách đọc tiếng Anh |
| 51,00–51,10 | "số thực" | "số thức" | thanh điệu |
| 54,04–54,56 | "isclose" | "exclose" | cách đọc tên hàm |
| 59,26–59,46 | "thập phân" | "thập phần" | thanh điệu |
| 63,82–63,96 | "Truyền" | "chuyên" | phụ âm đầu + thanh |
| 68,58–68,68 (và 17,64 nhịp 3) | "phẩy" | "phải" | "không phẩy một" có nghe thành "không phải một" không — đổi nghĩa |

Ngoài ra: nghe nhịp ngắt câu tự nhiên toàn bài; xem preview trên app thật (TikTok/Shorts/Reels) xác nhận UI không che; bật nhãn AI của Facebook khi đăng (giọng TTS thuộc diện bắt buộc, docs/04); chốt cỡ chữ tiêu đề 58px vs docs/04.

---

## Lần 2 — 2026-11-28 (sau sửa)

- **File kiểm:** exports/alg01-0-1-cong-0-2.vi.mp4 (render lại + `scripts/loudnorm.py`)
- **Kết quả:** **passed** kèm ghi chú (0 blocker · 0 major · 3 minor mới · 3 mục mở chờ chủ kênh). Chỉ còn minor → được pass theo docs/03.

### Spec đo lại
1080×1920 · 30/1 CFR · 2438 frame · H.264 High yuv420p / AAC LC 48 kHz stereo · 81,27s video / 81,30s audio · −14,1 LUFS, TP −1,4 dBTP, LRA 2,2 LU. Không đổi so với lần 1, không clip.

### Xác minh các sửa (trên frame render)

| Lỗi lần 1 | Kiểm lần 2 | Kết quả |
|---|---|---|
| **Major** cụm phụ đề mồ côi < 1,2s | Self-check `node captions.check.ts …/vo.json`: "cụm ngắn nhất 1.33s, lỗi 0". **Đo độc lập trên video** (vùng phụ đề y 1290–1490, cả 2438 frame, tách đoạn theo thay đổi pixel): 35 cụm, ngắn nhất **1,33s** (63,60–64,93 "Truyền thẳng float vào,"), kế tiếp 1,50s (37,23), 1,53s (7,23); khớp mốc `timed()` ±1 frame. Không cụm nào > 2 dòng (chiều cao ink ≤ 103px). Không mất chữ (self-check so ghép lại = `vo.json.text`). | **đạt** |
| Tiêu đề khác script | Script v1.2 cột On-screen = "Vì sao 0.1 + 0.2 != 0.3?"; delta fact-check D1 verified. | đạt |
| Ghi chú nhịp 2 | Script v1.2 = chữ render (9,5s); D2 verified. | đạt |
| Nhịp 4 cách viết | Script v1.2 = "1/10 (hệ 2) = 0.0 0011 0011 0011…"; render (23s) khớp, chỉ thêm ngắt dòng sau "="; D3 verified. | đạt |
| Nhãn nhịp 7 | Render (54s): "✗ So sánh bằng ==" / "✓ So sánh gần đúng" = script v1.2 = đề xuất D4 nguyên văn. | đạt |
| Ghi chú nhịp 8 font sans | Render (65,5s): `✓ Decimal("0.1")   ✗ Decimal(0.1)` bằng JetBrains Mono, giữ 3 dấu cách, dấu `"` thẳng. | đạt |
| Outro "mới!" mồ côi | Render (78–81s): "Follow kênh và ấn / thích để không / bỏ lỡ video mới!" — 3 dòng cân, không mồ côi. | đạt |
| Frame cuối mất outro | Đo 8 frame cuối (2430–2437): đều có thẻ outro (x 274–806, y 769–980) + nhãn TTS (344–735). Frame 2437 (81,23s) xem trực tiếp: đủ. | đạt |
| LICENSES JetBrains Mono | Đã có "JetBrains, Philipp Nurullin, Konstantin Bulenkov". | đạt |

### Đo lại chống thoái lui
- **Tâm x=540** (163 frame 2 fps + 8 frame cuối): thẻ chính mọi nhịp ink 180–899 → mép hình học 180/900, tâm **540,0**; chip 446–633; tiêu đề ink 199–878 (chênh do glyph "V"/"?", như lần 1); outro 274–806 (540,0); nhãn TTS 344–735 (539,5); phụ đề: container `CX − CONTENT_W/2`, chữ căn giữa, ink 538,5–541,5 (chênh do side-bearing glyph, không phải khung). Đạt.
- **Safe zone**: ink y 250–1447 mọi frame (≥ 250, < 1470); mép phải lớn nhất 899 (≤ 900). Đạt.
- **Không chồng hình**: tiêu đề kết thúc y=384; thẻ chính y 537–1221 (nhịp 7 cao nhất) + nguồn; phụ đề từ y≥1344. Xem full-res 0,5/3,5/7,5/9,5/13,5/18/23/34/40/51/54/60/64/65,5/70/74/78/81,23s: không đè/chạm.
- **Code ASCII / ligature**: `==`, `>>>` vẫn tách ký tự (54s, 65,5s).
- **Hook 3s, nhấp nháy**: không đổi so với lần 1, đạt.

### Lỗi còn lại

| Timestamp | Mô tả | Hạng mục | Mức độ |
|---|---|---|---|
| 05.37–08.77 | Cắt cụm tách câu hỏi "…có bằng không phẩy ba / **không**, Python trả lời False." Cụm 2 bắt đầu bằng "không," — người tắt tiếng dễ đọc thành "Không, Python trả lời False" (câu trả lời phủ định) thay vì trợ từ nghi vấn của câu trước. Nghĩa vẫn lần ra được. Đề xuất: không cho cắt ngay trước "không," cuối câu hỏi, hoặc ưu tiên cắt sau dấu phẩy ("…không, / Python trả lời False."). | khả năng xem | minor |
| 67.20–69.93 (và 12.77–17.30) | Ngắt **dòng** trong cụm còn tách cụm số/cụm từ: "máy lưu không / phẩy một" (quy tắc "không cắt quanh phẩy" chỉ chặn được ở `wrap()` khi có phương án khác — ở câu này không có nên vẫn cắt); "sáu mươi tư / bit", "một phần / mười", "thật / sự", "thế / nào?", "Trên hầu hết / máy tính" (tách sang cụm sau). Hai dòng hiện cùng lúc nên đọc được; là chất lượng ngắt, không phải lỗi thời lượng. | khả năng xem | minor |
| storyboard.md dòng beat 7 | Storyboard vẫn ghi "✓ So sánh có sai số" trong khi render + script v1.2 là "So sánh gần đúng". Tài liệu cũ, không ảnh hưởng video; nên cập nhật để localizer/publisher-prep không chép nhầm. | nội dung (tài liệu) | minor |

### Mục mở — chờ chủ kênh (không tính lỗi mới, theo chỉ đạo)
- Cỡ chữ tiêu đề 58px / phụ đề 40px / code 34px < docs/04 (64/44/36). `series/tech-shorts/style.md` ghi lý do cho phụ đề 40px và code 34px; **tiêu đề 58px vẫn chưa được ghi** trong style.md. Cần chốt và ghi lại (hoặc sửa docs/04).
- Identifier trong phụ đề (isclose, math, Decimal, float, False) không mono/highlight (docs/05 §Phụ đề).
- Thời gian phụ đề chia theo ký tự (shortcut đã ghi trong `captions.ts`), lệch lời đọc tới ~0,5s.

### Người phải tự nghe
VO không đổi (mốc cụm phụ đề đo trên video khớp `vo.json`, khoảng lặng giữa nhịp giữ nguyên), nên danh sách nghe ở lần 1 vẫn nguyên giá trị — QA không nghe được. Ưu tiên: 17,38–17,72 nghi lặp "dấu dấu"; "phẩy" nghe như "phải" (17,64; 68,58); "isclose" (54,04); "False" (8,14; 49,30); "chênh" (46,40); "Truyền" (63,82); thanh điệu "Gõ" (0,0), "nay" (15,4), "lặp" (28,34), "thực" (51,0), "phân" (59,26). Thêm: nghe một lượt sau loudnorm để chắc không méo; xem preview trên app thật; bật nhãn AI của Facebook khi đăng.

---

## Lần 3 — bản Lemo dark-keynote (2026-11-28)

- **File kiểm:** `exports/alg01-0-1-cong-0-2.vi.mp4`, `exports/subtitles_vi.srt`, `exports/poster.jpg`; đối chiếu `script.vi.md` v1.3, `storyboard.md` (bảng "Chữ trên màn hình của bản Lemo"), `video/TREATMENT.md`, `video/film.js`, `video/timeline.json`, `video/tools/prepare.py`, `video/mix.py`, `video/CREDITS`; luật `~/lemo-opuscar/styles/dark-keynote/STYLE.md`, `DIRECTOR.md` §7 §11, `CLAUDE.md` luật 10, `docs/04`, `series/tech-shorts/style.md`.
- **Cách kiểm:** contact sheet 1 fps để định vị, rồi xem frame full-res 1080×1920 tại 0,0/0,5/1,0/1,5/2,5/3,5/4,5/6/9,6/11,4/12,4/12,6/12,9/13,2/13,5/17/20,5/22,5/24,5/27,5/29,6/30,6/32,8/33,4/34,2/36,5/38,6/39,4/42,5/45,5/47,0/48,0/49,2/50,0/51,2/51,75/51,9/56/58/59,5/62,5/66/67,9/68,6/68,8/70,5/74/77/78,5/79,5/82 s, crop phóng to các chỗ nghi; đo bbox pixel (ngưỡng 40 và 90), mép khung (bước nhảy độ sáng theo hàng), vị trí pixel đỏ; luma trung bình cả 1993 frame; ebur128, silencedetect, astats; mức stem trước duck; Whisper medium trên **audio của file export** (`scripts/tts/tts.sh`, faster-whisper, từng nhịp theo `vo.json`). Không sửa nội dung/code.
- **Kết quả: failed** — 0 blocker · **2 major** · 13 minor.

### Spec (ffprobe / ebur128)
1080×1920 · **24/1** CFR (1993 frame; style dark-keynote cố định 24 fps, docs/04 có dòng Lemo 24 fps) · H.264 High L5.0 **yuvj420p, color_range=pc** / AAC LC 48 kHz stereo · 83,04 s (trong 30–90 s) · **−14,1 LUFS**, true peak **−1,4 dBTP**, LRA 2,2 LU · poster 1080×1920.

### Lỗi

| Timestamp | Mô tả | Hạng mục | Mức độ |
|---|---|---|---|
| 00.00–01.90 (khung hook) | **Chữ `4` đỏ, tâm điểm của hook, lệch trái 89 px.** Đo pixel đỏ: x=384–518, tâm **451** (cần 540); cụm "004" chiếm x≈20–518, nửa phải khung trống ở mọi frame 0–1,9 s. `camA()` nhắm máy vào `four()` để chữ `4` ra giữa nên lệch này không có chủ ý, và storyboard không ghi gì. Nghi nguyên nhân: `four()` đo bằng `mw(..., 'mono')` có `letterSpacing 0.5px` (18 ký tự ≈ 9 px thế giới), còn `E.scramble` vẽ với `tracking: 0`. Ở zoom 9, 9 px thành ≈ 80–90 px trên màn hình. Đề xuất: đo `four()` cùng tracking với scramble, rồi đo lại để tâm chữ `4` = 540 ±1 px. | khả năng xem (căn giữa, luật 10) | **major** |
| 44.06–51.70 (S7, gồm cả khoảnh khắc đóng băng) | **Cụm thẻ S7 không đối xứng nên cú đẩy máy cắt mất chữ ở cao trào.** Sau khi gộp thẻ: thẻ `0.1 + 0.2` ở x 200–520, thẻ `0.3` ở 640–840. Cả cụm có tâm **520** (đo 199–839, tâm 519,5), lệch 20 px trong 44,1–46,7 s. Đường đứt, `==` và `False` đặt ở x thế giới 560, không nằm giữa khe 520–640 (tâm 580), và máy đẩy vào 560. Ở frame đóng băng 50,0–51,7 s (zoom ≈2,05; im lặng, khoảnh khắc chính của phim): mép trái thẻ tổng ra ngoài khung, **chữ "0" đầu bị cắt**, màn hình đọc thành "**.1 + 0.2** == 0.3" (xem 51,2 s). Thẻ `0.3` ở x≈704–1114 bị mép phải cắt, chữ "0.3" ở x≈790–1000 nằm **trong vùng UI phải (x>900)**. `==` và `False` ở đúng x=540, nhưng khe hai bên không đều (≈82 px trái, ≈162 px phải). Máy lia/đẩy cận là ngôn ngữ của style, nhưng STYLE/docs/04 không cho phép mất ký tự của nội dung chính hoặc đặt nó dưới nút UI, và storyboard không ghi lệch có chủ ý. Đề xuất: dựng cụm đối xứng quanh tâm khe (vd. khe đúng ở 540/560, hai thẻ cách đều), giảm zoom cuối để "0.1 + 0.2" và "0.3" nằm trong x 180–900, đặt nhãn "lưu hơi nhỏ hơn" (đang ở x 760) ngay dưới tâm thẻ 0.3 (780). | khả năng xem (căn giữa, safe zone, cắt chữ) | **major** |
| toàn phim | Video là **yuvj420p, color_range=pc** (full range, bt470bg). 62 export khác trong repo đều là yuv420p (limited). Phim nền gần đen, xám tối 14–30, nên nếu trình phát hoặc nền tảng hiểu sai range thì lưới, mặt thẻ và chữ mờ có thể bệt hoặc bạc màu. Đề xuất: mux với `-pix_fmt yuv420p -color_range tv` (sửa ở `mux.sh` hoặc build.sh), rồi kiểm preview trên app. | kỹ thuật | minor |
| 00.0–05.0, 33.3–33.8, 44.1 | **Lời đọc trên bản mix khó nhận hơn VO sạch.** Whisper trên file export nghe nhịp 1 là "và không phải 1 cộng không phải 2 **vòng với thần**…", còn trên VO sạch (`words.json`) là "Gọi 0,1 0,2 vào Python…". Tức "vào Python" bị át trong cảnh hook, nơi có tiếng gõ, hạt chữ số, glitch, sine và marimba. Cùng kiểu: 33,3–33,8 "Python" → "phai thần"; 44,1 "cộng" → "cậu". Mức đo: nhạc sau duck ≈ 10 dB dưới lời ở S1–S3 (stem −20,4 dB, duck −8; lời ≈ −18). Hợp âm `True` 59,0–59,3 s ≈ 6 dB dưới lời. Không vượt lời, nhưng đây là chỗ sát nhất. Cần người nghe (danh sách dưới). Nếu nghe thấy lấn thì hạ foley S1 hoặc tăng duck. | âm thanh | minor |
| 13.26–16.70; 33.54–34.50 | Sân khấu gần trống: S4 chỉ có lưới 8×8 tối (ô chưa sáng) và toast trong ≈3,4 s, tới khi "float" hiện ở 16,7 s. S6 trống hẳn (chỉ toast "Python vẫn in ra 0.1 cho gọn.") ≈1 s, tới khi `0.1` hiện ở 34,5 s. Không phải frame đen (luma trung bình nhỏ nhất 14,2/255, không frame phẳng), nhưng trái tinh thần STYLE §6 ("no blank frames") và §8 ("nothing stays dark"). | khả năng xem / style | minor |
| 29.8–31.2 | Máy tilt theo dải `0011` đẩy "1/3 = 0.333…" và "hệ 10 · viết mãi không hết" lên y≈200–230, **trên biên an toàn 250**. Chữ đã mờ và chỉ thoáng qua. | safe zone | minor |
| 60.16–68.70 (S9) | Lia ngang `dx` +8 → −8 px: tâm cửa sổ chạy 548 → 532 (đo 62,5 s: mép 182–903, tâm 542,5). TREATMENT có ghi "trượt ngang", nhưng storyboard không ghi lệch có chủ ý theo luật 10. Đề xuất: ghi vào storyboard, hoặc giảm biên độ còn ±1 px. | căn giữa | minor |
| toàn phim | Nhiều cỡ chữ dưới docs/04 (nội dung ≥ 44, code ≥ 36). Toast 40 px (style cho phép ~40, như lần 1–2). Các nhãn mono 32 px: "trên hầu hết máy · IEEE 754 binary64", "hệ 10 · viết mãi không hết", "dừng ở số bit có hạn, làm tròn", "tính tiền → tập riêng", nhãn TTS. Dòng repr `Decimal('0.1000…')` 30 px màu xám mute (66,8–68,7 s), tương phản thấp. "hệ 10 · …" còn mờ thêm ×0,6 sau 27,3 s. Đọc được ở full-res, nhưng trên điện thoại khó. | khả năng xem | minor |
| 58.9–60.2; 64.5–68.7 | Hai phần tử cùng màu nhấn lime một lúc: `True` và dòng "đủ gần nhau → coi là bằng" (đổi sang lime cùng lúc). Ở S9 thì chuỗi `"0.1"`, `"0.2"` và `Decimal('0.3')` cùng lime. STYLE §3 viết "If two things are accent-coloured, one is wrong". | style | minor |
| 51.70–54.68; 73.98–78.66 | Ngắt phụ đề: "Vậy so sánh số thực **thế / nào?**" tách cụm từ qua dòng. Câu hỏi "Còn tính tiền / thì sao?" bị tách qua **hai cụm** (cụm 30 kết bằng "Còn tính tiền", cụm 31 mở bằng "thì sao?"). Người tắt tiếng dễ đọc hụt. | khả năng xem | minor |
| 78.74–81.54 | `subtitles_vi.srt` không có câu outro "Follow kênh và ấn thích để không bỏ lỡ video mới!" (có trong lời đọc và trên hình). .srt chưa đủ toàn bộ VO. | nội dung (phụ đề) | minor |
| poster.jpg | Poster lấy ở 4,6 s, giữa cú kéo lùi (zoom ≈1,08): cửa sổ ở x 149–924 (tâm **536,5**), 55 % dưới khung trống. Ảnh bìa yếu và lệch 3,5 px. Đề xuất: lấy frame tĩnh (vd. ≈11,5 s có cả `False`/`false`, hoặc frame S6/S7). | khả năng xem | minor |
| 00.0–03.3 | Khi tắt tiếng: 0–2,5 s chỉ thấy "004" (không có tiêu đề, và phụ đề không burn trước 5,34 s theo thiết kế). Cụm "0.1 + 0.2 → 0.30000000000000004" đọc trọn được từ khoảng 3,3–3,6 s. Hook vẫn gợi tò mò nhưng sát giới hạn "rõ trong 3 giây". Sửa lỗi major tâm `4` sẽ giúp phần này. | hook | minor |
| CREDITS / TREATMENT | CREDITS thiếu link nguồn cho Inter Tight và VCSL. Giấy phép VieNeu-TTS chỉ dựa trên xác nhận của người dùng (vẫn là mục mở trong memory dự án). TREATMENT S1/§8 ghi số khổng lồ dùng **Inter Tight**, nhưng render là dòng REPL JetBrains Mono phóng to (đúng storyboard), nên tài liệu không khớp. | kỹ thuật (tài liệu) | minor |

Ghi chú (không tính lỗi): 12,4–12,9 s toast "JavaScript cũng cho…" mờ dần đè lên cửa sổ đang lặn khoảng 0,45 s. Ở frame match-cut 12,9 s, ô lưới S4 nở ra ngay cạnh chữ `4` (nguồn expand cố định ở `[CX−60, 900]`). Cả hai là chuyển cảnh thoáng qua, đúng ngữ pháp "UI expand".

### Checklist

**Nội dung**
- [x] **Chữ/code/số khớp storyboard và script v1.3**, đối chiếu trên frame full-res:
  - S1–S3: `>>> 0.1 + 0.2` / `0.30000000000000004` (chỉ `4` đỏ) / `>>> 0.1 + 0.2 == 0.3` / `False`. Cửa sổ `node`: `> 0.1 + 0.2` / `0.30000000000000004` / `> 0.1 + 0.2 === 0.3` / `false`. Khớp.
  - S4: "float", "số dấu phẩy động · 64 bit", nhãn L4 **"cách máy mã hoá 0.1 thành 64 bit:"** đúng từng ký tự. Lưới 8×8 đọc từng hàng ở 22,5 s: `00111111 10111001 10011001 10011001 10011001 10011001 10011001 10011010`, trùng `struct.pack('>d', 0.1)` (chạy lại độc lập). "trên hầu hết máy · IEEE 754 binary64" khớp.
  - S5: "1/3 = 0.333…", "hệ 10 · viết mãi không hết", "1/10 (hệ 2) = 0.0", cột `0011`, "dừng ở số bit có hạn, làm tròn", "≈ giá trị gần đúng". Khớp.
  - S6: ba dòng `0.10000000000000000` / `5551115123125782702` / `1181583404541015625`, ghép lại đúng `repr(Decimal(0.1))`. Đỏ bắt đầu đúng ở `555…` (ký tự thứ 20). "giá trị thật đang lưu cho 0.1", "↑ hơi lớn hơn 0.1" khớp.
  - S7: `0.1` ↑, `0.2` ↑, `0.3` ↓; "lưu hơi lớn hơn", "lưu hơi nhỏ hơn"; `0.1 + 0.2` `==` `0.3`; `False`. Khớp, nhưng bị cắt chữ khi đẩy máy (major).
  - S8: `>>> x = 0.1 + 0.2` / `>>> import math` / `>>> math.isclose(x, 0.3)` / `True`; "đủ gần nhau → coi là bằng". Khớp.
  - S9: 4 dòng + `Decimal('0.3')`. Cửa sổ dưới `>>> Decimal(0.1)` và repr ngắt 27 ký tự/dòng, ghép lại đúng giá trị đầy đủ. "✗ chép luôn cả phần lệch" khớp.
  - S10: cửa sổ S1, `4` đã hết đỏ (70,5 s). "Số thực: so có đủ gần không, / thay vì ==", "tính tiền → tập riêng" khớp. S11: ô `≈` lime, câu outro 2 dòng, "Giọng đọc tạo bằng TTS (AI)" khớp.
  - Màu đỏ không quay lại sau bước ngoặt (từ 51,7 s không còn pixel đỏ của nội dung). Lime xuất hiện lần đầu ở `True`, ngoài chấm "đang nói" của toast.
- [x] **Cửa sổ node: `false` đọc được > 1 s.** Hiện từ ≈11,25 s (typeEnd + 0,15), máy bắt đầu lặn ở 12,46 s, tức ≈1,2 s đứng yên (xem 11,4 s và 12,4 s).
- [x] **Không có chip "ALG · 01"**: không thấy ở frame nào. `grep "ALG ·"` trong `video/*.js|html` không ra kết quả.
- [x] **Phụ đề hiện chữ số** 0.1, 0.2, 0.3, 64 bit, 1/3, 0.333…, 1/10, "0 và 1". **Khớp VO**: chữ của 31 cụm ghép lại đúng `vo.json` nhịp 1–9 (self-check `prepare.py`), và `vo.json` trùng cột VO script v1.3. Thiếu câu outro trong .srt (minor).
- [~] **Giọng TTS**: QA không nghe được. Whisper trên bản mix: không thiếu/thừa câu, nhưng nhịp 1 nghe kém hơn VO sạch (minor, danh sách nghe dưới).
- [x] **Ghi chú TTS** trên hình ở outro (78,7–83 s). Không áp dụng dòng "làng hư cấu".
- [x] **Nhãn opinion/experience**: script v1.3 không có OPINION/EXPERIENCE.
- [x] **PII/nhạy cảm**: không có. Cửa sổ REPL vẽ bằng code (chỉ glyph + "python3"/"node"), không terminal hay tab thật.

**Kỹ thuật**
- [x] 1080×1920, 24 fps (theo style; docs/04 ghi rõ là chưa xác nhận với từng nền tảng, nên thử đăng nháp), H.264/AAC, 83,0 s. Range màu yuvj (minor).
- [x] −14,1 LUFS / −1,4 dBTP, không clip (limit 0,95).
- [x] **Đóng băng 50,22–51,70 s là digital zero**: silencedetect −80 dB cho 1,474 s; astats 50,6–51,5 s có peak −inf, min/max 0,000000.
- [x] Nhạc duck dưới lời: trung vị nhạc trước duck −40,5 dB khi có lời (lời −19 dB), cộng duck 8 dB. Chỗ sát nhất xem bảng lỗi.
- [x] **Không frame đen/NaN**: luma trung bình nhỏ nhất 14,2 (frame cuối), không frame phẳng (std > 1 ở cả 1993 frame).

**Khả năng xem**
- [~] **Căn giữa x=540**:
  - Đạt: cửa sổ S2/S3/S8/S10 mép 180/900, tâm **540,0** (8, 11, 55, 70, 76 s); toast (viên thuốc) tâm **539,5–540,0** mọi frame, chữ trong toast lệch +12 px để cân với chấm nhấn (thành phần bên trong, docs/04 cho phép); S4 lưới/tiêu đề ink 178–899 (tâm 538,5, do glyph), nhãn 348–731 (540,0); S5 ink tâm 539,5–540,5; S6 tâm 536,5–539,5 (glyph); S10 takeaway; outro ô `≈` 463–618 (540,5), chữ outro 269–811 (540,0), nhãn TTS 276–799 (537,5, glyph mono có dấu cách cuối). Nguồn expand `[CX−60, 900, 120, 80]` đối xứng.
  - **Không đạt**: hook (major), S7 (major), S9 lia ±8 px (minor), poster (minor). Cận cảnh S1 và cú lặn S4 cố ý cắt ra ngoài khung, chấp nhận theo STYLE §6. Riêng hook thì tâm điểm phải ở 540 mà không ở.
- [~] **Safe zone** (trên 250 / dưới 450 / phải 180): toast y 1296–1440 (≤ 1440 theo style.md, < 1470). Nội dung thường nằm y 366–1280, x 180–900. Vi phạm: S7 đóng băng (major), S5 tilt (minor).
- [x] **Thời lượng phụ đề**: 29 cụm burn: 27 cụm ≥ 1,8 s (ngắn nhất 1,80 s), còn hai cụm **1,70 s** (65,30–67,00 "Truyền thẳng float vào," và 67,00–68,70 "Decimal sẽ chép / luôn cả phần lệch.") trên sàn cứng 1,5 s. `prepare.py` giải thích: câu 3,4 s không vừa 2 dòng thì không chia nổi 2 × 1,8 s. Vẫn ≥ 1,2 s của docs/04. Mỗi cụm ≤ 2 dòng × ≤ 30 ký tự (dài nhất "Ở hệ thập phân, 1/3 là 0.333…," = 30).
- [x] **.srt khớp cụm burn**: 31 cụm .srt = 31 cụm `timeline.json` (t0/t1 ±2 ms, chữ đúng từng ký tự). 2 cụm `burn=false` (0–5,34 s) chỉ có trong .srt, trên video không có toast trước 5,34 s (đo).
- [x] **Phụ đề không che nội dung chính**: nội dung cao nhất y ≤ 1280 (nhãn S4 1262, cửa sổ S9 dưới tới 1240), toast từ 1296. Chỉ chạm thoáng qua khi chuyển cảnh (ghi chú trên).
- [x] **Ligature tắt**: crop phóng to `== 0.3` (9,6 s), `===` (11,4 s), `==` S7 (48–51 s, mono 700) đều hiện ký tự `=` rời; `>>>` rời.
- [~] **Hook 3 s tắt tiếng**: xem bảng (minor).
- [x] **Không nhấp nháy mạnh**: chữ `4` đỏ khoá và glitch nhẹ; không strobe; chuyển cảnh nở UI 0,32 s.

**DIRECTOR §11**
- [x] **Không lặp demo**: poster demo là khung ngang 16:9, tiêu đề lớn + con trỏ, lưới sản phẩm dày icon màu. Phim này là REPL dọc, zoom ladder, số trước, dải bit bị cắt, ô `≈` cuối. 6/6 mục TREATMENT liệt kê đều khác thật trên frame (cấu trúc, mở đầu, cảnh chữ ký, đường máy, nhạc chia phách, kết "one tile left"). Chung với demo chỉ có các nước của style (freeze, light reveal, scramble, dive + match cut).
- [x] **Không có chữ ký LemoLab**: `grep -rniE "lemo ?lab|opus 5\.5" video/` (bỏ `fonts/`, `out/`) không ra kết quả nào kể cả dòng `LIB=`. Đã xem 3 giây cuối (79,5–83 s): chỉ có ô `≈`, câu outro, nhãn TTS, rồi CRT-off còn một điểm sáng.
- [x] **Đủ bàn giao**: mp4, poster.jpg, `subtitles_vi.srt` (đặt tên đúng vì phụ đề đã burn), TREATMENT.md, CREDITS, build.sh một lệnh.
- [~] CREDITS: đủ mục (font, VCSL CC0, foley tổng hợp, giọng, engine), nhưng thiếu link Inter Tight/VCSL (minor).

### Người phải tự nghe / kiểm (QA không nghe được)

ASR (Whisper medium) chạy trên **bản mix cuối**, mốc là giây trên video:

| Thời điểm | Chữ đúng | ASR nghe (mix) | Cần nghe |
|---|---|---|---|
| **0,0–2,3** | "Gõ không phẩy một cộng không phẩy hai vào Python" | "và không phải 1 cộng không phải 2 **vòng với thần**" | **ưu tiên**: "Gõ" (VO sạch nghe "Gọi"; trước đây "Gỡ"), "phẩy" hay "phải", "vào Python" có bị foley/nhạc hook át không |
| 3,0–3,5 | "không phẩy ba" | "không phải 3" | "phẩy" |
| 15,9 | "hiện nay" | "hiện này" | thanh điệu |
| 18,1 (≈17,6 theo VO sạch) | "dấu phẩy động" | "dấu phê động" (VO sạch: "phải") | "phẩy" |
| 28,9 | "lặp" | "lập" | thanh điệu |
| 33,3–33,8 | "Python" | "phai thần" | onset nhịp 5 có bị shimmer J-cut át không |
| 44,1 | "phép cộng" | "phép cậu" | chỉ sai trên mix, nghe kỹ |
| 46,7 | "chênh" | "chênh" (lần 2 nghe "trên") | phụ âm đầu |
| 49,5–49,7 | "trả về False" | "trà về force" | cách đọc "False" |
| 52,5 | "số thực" | "số thức" | thanh điệu |
| 55,6 | "isclose" | "Exclose" | cách đọc tên hàm |
| 60,8 | "thập phân" | "thập phần" | thanh điệu |
| 65,3 | "Truyền" | "chuyên" | phụ âm đầu + thanh |
| **70,0** | "máy lưu không phẩy một" | "máy lưu không phải một" | **ưu tiên**: đọc thành "không phải một" là đổi nghĩa |

Ngoài ra: (1) xem một lượt đủ tốc độ có tiếng, nhất là 0–5 s (foley hook có lấn lời không) và 50,2–51,7 s (im lặng có tự nhiên không); (2) xem preview trên app thật (TikTok/Shorts/Reels) để kiểm 24 fps, range màu và nút UI phải so với thẻ "0.3" lúc đóng băng; (3) bật nhãn AI của Facebook khi đăng (giọng TTS, docs/04).

### Sửa tối thiểu để pass
1. Hook: tâm chữ `4` = 540 ±1 px trong 0–1,9 s (đồng bộ tracking giữa `four()` và `scramble`).
2. S7: cụm thẻ đối xứng quanh điểm máy đẩy vào. Ở frame đóng băng, "0.1 + 0.2" còn đủ chữ "0" và "0.3" nằm trong x ≤ 900.
3. Sửa kèm các minor rẻ: `-pix_fmt yuv420p`, thêm outro vào .srt, ghi lia S9 vào storyboard, poster frame tĩnh.

## Lần 4 — sau vòng sửa Lần 3 (2026-11-28)

- **File kiểm:** `exports/alg01-0-1-cong-0-2.vi.mp4` (01:36), `exports/subtitles_vi.srt`, `exports/poster.jpg`; đối chiếu `storyboard.md` → "Sửa sau QA lần 3", `video/timeline.json`, `video/mix.py`, `video/CREDITS`, `video/TREATMENT.md`, `script.vi.md` v1.3.
- **Cách kiểm:** frame 2 fps toàn phim, cộng frame seek chính xác tại 0,0/0,3/0,6/1,0/1,5/1,9/2,5/3,0/3,3/3,6/5,5/7/9,6/11,4/12,4/12,9/13,3/13,6/14,5/15,5/16,5/17,5/20,5/22,5/29,0–31,2 (mỗi 0,4 s, cộng quét 24 fps 29,4–31,6)/33,4–35,0 (mỗi 0,1–0,2 s)/39,4–44,0 (mỗi 0,2–0,5 s)/44,5/46,5/48,5/50,3/51,0/51,6/51,75/52,5/53/55/56,5/58/59–60,1/60,5–68,5/70,5/74/74,5/76,5/77–82,9 s. Xem ở 1080×1920 và crop phóng to (chữ `4`, `==`/đường đứt, lưới S4 + nhãn, dải `0011` khi tilt, repr Decimal, phụ đề câu hỏi). Đo bbox ink (ngưỡng 40/60/90/150), mép thẻ/cửa sổ theo bước nhảy độ sáng của hàng (bỏ cột lưới nền), mặt nạ pixel đỏ và lime. Thời điểm phụ đề lấy từ chính video (diff mặt nạ chữ vùng toast, 24 fps). ebur128, silencedetect −80 dB, astats; mức nhạc/foley sau duck tính lại từ stem theo đúng công thức `mix.py`. Whisper medium (faster-whisper, `scripts/tts/tts.sh`) trên **audio của file export**, từng nhịp theo `vo.json`. Không sửa nội dung/code.
- **Kết quả: passed kèm ghi chú** — 0 blocker · 0 major · 6 minor (đều không chặn) + 2 mục mở chờ chủ kênh. Cả 2 major của Lần 3 đã sửa và đo đạt.

### Spec (ffprobe / ebur128)
1080×1920 · 24/1 CFR (1993 frame) · H.264 High **yuv420p, color_range=tv, bt709** (primaries/transfer/space) / AAC LC 48 kHz stereo · 83,04 s (30–90 s) · **−14,1 LUFS**, true peak **−1,4 dBTP**, LRA 2,1 LU · poster 1080×1920.

### Kiểm từng mục sửa

| Mục Lần 3 | Kết quả đo trên bản mới | Trạng thái |
|---|---|---|
| **M1** hook: chữ `4` lệch 89 px | Mặt nạ đỏ x=473–606, **tâm 539,5** ở 0,3/0,6/1,0/1,5/1,9 s (y 844–1066). Frame 0,0 (glyph scramble, chưa khoá) tâm 545,5, chỉ 1 frame. Từ 2,5 s máy kéo lùi nên chữ `4` rời tâm, đúng thiết kế. | **đạt** |
| **M2** S7: cụm lệch + cắt chữ khi đóng băng | Thẻ sau khi gộp: 200–499 và 580–879 (44,5/46,5 s) → cụm **539,5**, khe 80 px, tâm khe 539,5; đường đứt x=539–540. Đẩy vào: 48,5 s thẻ 96–486 / 593–982 (tâm cụm 539); 51,6 s (đóng băng) thẻ 57–482 / 597–1021, **tâm 539**, thẻ rộng 425 px = zoom 1,42. Chữ sáng x 125–884: còn đủ "0.1 + 0.2" (có chữ "0" đầu), "0.3" ≤ 884 < 900. `False` và `==` ở x≈540. Mũi tên ↓ dưới tâm thẻ 0.3 (729,5 / 787,5). Ghi chú: thực tế mép thẻ **không** ra ngoài khung (57 và 1021 vẫn trong khung), khác câu "mép ngoài hai thẻ ra ngoài khung" trong storyboard; không ảnh hưởng hình. | **đạt** |
| Range màu yuvj/pc | yuv420p, tv, bt709 cả ba trường. | đạt |
| Lời bị át ở hook | Nhạc sau duck so với lời (lúc có tiếng): 0–2,4 s −25 dB, 2,4–5,0 s −20 dB; foley hook −27 dB. Cả phim nhạc thấp hơn lời 19–51 dB. Whisper trên mix: nhịp 5 "Python" và 44,1 s "cộng" nay nghe đúng. Nhịp 1 vẫn kém VO sạch: mix "Và không phải 1 cộng không phải 2 **vào với thần**" (Lần 3: "vòng với thần"), VO sạch "Gọi 0,1 0,2 vào Python". Bed không còn gần lời ở đây, nên nghi phần còn lại do chính giọng TTS ("Gõ" → "Gọi/Và") hoặc transient foley ngắn. Cần người nghe. | cải thiện, còn mục nghe |
| S4/S6 sân khấu trống | S4: lưới 8×8 có từ 13,3 s, nhãn "trên hầu hết máy · IEEE 754 binary64" hiện từ 14,5 s (trước VO 15,06 s). S6: trống 33,55–33,85 s (≈0,3 s, chỉ có toast), `0.1` mờ dần vào từ 33,9 s (Lần 3: ≈1 s). | đạt |
| S5 tilt vượt y=250 | Quét 24 fps 29,4–31,6 s: chỉ 4 frame (29,98–30,03 và 30,73–30,78 s) còn ink ở y 230–249, độ sáng ≤ 90/255 (đã mờ, nền ≈12). Lần 3: chữ rõ ở y≈200. | đạt (còn vệt mờ, ghi chú) |
| S9 lia ngang ±8 px | Cửa sổ trên 180–899 (tâm 539,5) ở mọi frame 60,5–68,5 s; cửa sổ dưới cũng 180–899. | đạt |
| Hai phần tử lime | Mặt nạ lime: S8 chỉ `True` (202–341 × 687–752) + chấm toast; nhãn "đủ gần nhau → coi là bằng" trắng. S9 chỉ `Decimal('0.3')` (214–497) + chấm toast; chuỗi `"0.1"`, `"0.2"` trắng. | đạt |
| Cỡ repr Decimal 30 px, xám mờ | Bước ký tự ≈20,7 px → JetBrains Mono ≈34 px; độ sáng chữ p99 ≈149/255 trên nền ≈20. Ghép 3 dòng `Decimal('0.1000000000000000` / `055511151231257827021181583` / `404541015625')` trùng `repr(Decimal(0.1))` (chạy lại độc lập, ngắt 27 ký tự). Vẫn < 36 px: thuộc mục mở cỡ chữ. | đạt (mục mở) |
| Phụ đề "thế / nào?", "Còn tính tiền / thì sao?" | **Chưa sửa.** `timeline.json` và frame burn 53,0 s: "Vậy so sánh số thực thế / nào? Thay vì hai dấu bằng," (vẫn tách "thế" và "nào?" qua dòng). 74,5 s cụm 30 kết bằng "Còn tính tiền", 76,5 s cụm 31 mở bằng "thì sao?" (chỉ thêm NBSP trong "thì sao", câu hỏi vẫn bị tách qua hai cụm). | **chưa đạt** (minor) |
| .srt thiếu outro | Cụm 32 78,74–82,14 "Follow kênh và ấn thích / để không bỏ lỡ video mới!" có trong `.srt` (burn=false; trên hình đã có chữ outro). | đạt |
| Poster 4,6 s lệch | Poster = frame 59,6 s (`True`): cửa sổ 180–899, nhãn "đủ gần nhau → coi là bằng" tâm 540, frame tĩnh, không phụ đề. | đạt |
| CREDITS / TREATMENT | CREDITS có link Inter, Inter Tight, JetBrains Mono, VCSL. TREATMENT §font (dòng 78) đã ghi S1 dùng JetBrains Mono, nhưng **bảng cảnh dòng 33 vẫn ghi S1 "(Inter Tight)"**. Giấy phép VieNeu-TTS vẫn chỉ dựa trên xác nhận của người dùng (mục mở dự án). | gần đạt (minor tài liệu) |

### Lỗi còn lại

| Timestamp | Mô tả | Hạng mục | Mức độ |
|---|---|---|---|
| 51.70–54.68; 73.98–78.66 | Phụ đề vẫn tách "thế / nào?" qua dòng và tách câu hỏi "Còn tính tiền / thì sao?" qua hai cụm (xem bảng trên). Báo là đã sửa nhưng frame và `timeline.json` chưa đổi. Đề xuất: ngắt dòng cụm 21 thành "Vậy so sánh số thực / thế nào? Thay vì hai dấu bằng," (dòng 2 = 30 ký tự) hoặc cắt cụm sau "thế nào?"; dời "Còn tính tiền thì sao?" trọn vào cụm 31. | khả năng xem (phụ đề) | minor |
| 39.5–41.9 (S7, trước khi thẻ 0.3 hiện) | **Cụm thẻ lệch trái khi mới có 2 thẻ** (sót ở Lần 3). Hàng 3 ô cố định: thẻ `0.1` 200–399, `0.2` 440–639, ô `0.3` còn trống tới ≈41,9 s → cụm hiện trên màn **200–639, tâm 419,5** (lệch 120 px) trong ≈2,4 s, nhãn "lưu hơi lớn hơn" theo cụm này (tâm ≈420). Khi có thẻ 0.3 thì cả hàng 200–879, tâm **539,5**. Đây là trạng thái dựng dần của hàng ô cố định (thẻ không nhảy chỗ), nhưng storyboard chưa ghi lệch có chủ ý theo luật 10 / docs/04 ("kiểm các trạng thái animation"). Đề xuất: ghi chủ ý vào storyboard, hoặc cho cặp 0.1/0.2 đứng giữa rồi trượt sang khi 0.3 vào. | căn giữa | minor |
| 22.0–22.8 (S4, cuối cú đẩy chậm) | Nhãn mono "trên hầu hết máy · IEEE 754 binary64" lớn dần theo máy: 185–892 (14,5 s) → 173–**904** (22,5 s), vượt biên phải 900 khoảng 4 px (chữ "4" cuối). Tâm 538,5 (glyph). Khoảng cách lưới–nhãn ≈14 px, nhãn–toast ≈15 px: sát nhưng không chạm. Đề xuất: thu nhãn hoặc giảm zoom cuối S4 một chút. | safe zone | minor |
| 48.0–51.7 (S7) | Đường đứt đỏ dọc x=540 chạy **xuyên giữa hai ký tự `=` của `==`** (khe ≈10 px giữa hai glyph, đường ≈3 px, không chạm nét). Ở cỡ điện thoại `==` có thể đọc thành "= ¦ =". Đề xuất: ngắt đường đứt quanh `==` (chừa ±30 px) hoặc đặt nó sau một nền nhỏ. | chồng hình | minor |
| 00.0–05.0 | Whisper trên mix vẫn nghe nhịp 1 sai nhiều hơn VO sạch ("vào Python" → "vào với thần"). Mức bed đã thấp (−20…−27 dB dưới lời), nên không còn là lỗi mix rõ ràng; cần người nghe xác nhận. | âm thanh | minor |
| storyboard / TREATMENT | Tài liệu chưa khớp hình: storyboard ghi "mép ngoài hai thẻ ra ngoài khung" ở S7, nhưng đo được mép thẻ 57/1021 vẫn trong khung. TREATMENT bảng cảnh S1 còn ghi "(Inter Tight)". Storyboard dòng đầu còn ghi export "1080×1920, 24 fps, 83,0 s; đã đạt −14,1 LUFS và −1,4 dBTP", vẫn đúng. | kỹ thuật (tài liệu) | minor |

**Mục mở chờ chủ kênh (không tính lỗi, theo quyết định chưa có):**
1. Cỡ chữ dưới docs/04 (nội dung ≥ 44, code ≥ 36): toast 40 px, nhãn mono 32 px, code REPL và repr ≈34 px; lý do là bề rộng đối xứng 720 px (180–900). Đọc được ở full-res, khó hơn trên điện thoại.
2. Hook khi tắt tiếng: 0–2,5 s chỉ thấy "…0004" (chữ `4` đỏ, nay ở đúng tâm), cụm "0.1 + 0.2 → 0.30000000000000004" đọc trọn từ ≈3,3 s; không có tiêu đề, phụ đề 0–5,34 s không burn theo thiết kế. Sát giới hạn "rõ trong 3 giây".

Ghi chú (không tính lỗi): 12,4–12,9 s toast "JavaScript cũng cho…" mờ dần đè lên cửa sổ đang lặn; 30,4–31,0 s các khối `0011` rơi xuống đi sau toast "Máy phải dừng ở một / số bit nhất định," và sát nhãn "dừng ở số bit có hạn, làm tròn" khi nhãn đang hiện; 33,5 s khung lặn S5→S6 phủ cột `0011`. Đều là chuyển cảnh/hạt rơi ≤ 0,6 s, chữ chính vẫn đọc được. Không nhấp nháy mạnh: luma trung bình mỗi frame 12,5–30,7, bước nhảy lớn nhất 5,2/255 (13,29 s, chuyển cảnh nở UI); không frame phẳng.

### Checklist

**Nội dung**
- [x] Chữ/code/số khớp storyboard và script v1.3 (xem lại frame full-res mọi cảnh): S1–S3 Python + node, S4 lưới 64 bit (không đổi so với Lần 3, đọc lại 22,5 s đúng `struct.pack('>d', 0.1)`), S5, S6, S7 (`0.1` ↑ `0.2` ↑ `0.3` ↓, "lưu hơi lớn hơn", "lưu hơi nhỏ hơn", `0.1 + 0.2` `==` `0.3`, `False`), S8, S9 (+ repr đúng từng ký tự), S10 (`4` hết đỏ ở 70,5 s; "Số thực: so có đủ gần không, / thay vì =="; "tính tiền → tập riêng"), S11. `research/code/onscreen_lemo.py` chạy lại: assert qua.
- [x] Phụ đề khớp lời đọc: 32 cụm `.srt` = 32 cụm `timeline.json` (chữ và mốc). Thời điểm đổi cụm đo trên video sớm hơn `t0` 0,04–0,09 s (lúc bắt đầu crossfade), toast đầu tiên ở 5,42 s. Ngắn nhất 1,70 s (cụm 26, 27), còn lại ≥ 1,8 s; tất cả ≥ 1,2 s (docs/04). Ngắt câu hỏi chưa sửa (minor).
- [~] Giọng TTS: QA không nghe được; ASR trên mix xem danh sách nghe.
- [x] Ghi chú TTS trên hình outro (78,8–82,9 s, "Giọng đọc tạo bằng TTS (AI)"). Không áp dụng dòng "làng hư cấu".
- [x] Nhãn opinion/experience: script không có.
- [x] PII/nhạy cảm: không có; cửa sổ REPL vẽ bằng code.

**Kỹ thuật**
- [x] 1080×1920, 24 fps (style Lemo; docs/04 cho phép, nên thử đăng nháp), H.264/AAC, 83,0 s, yuv420p tv bt709.
- [x] −14,1 LUFS / −1,4 dBTP, không clip.
- [x] Đóng băng: silencedetect −80 dB **50,224–51,698 s** (1,474 s); astats 50,6–51,5 s peak −inf, max 0,000000.
- [x] Nhạc không lấn lời: nhạc sau duck thấp hơn lời 19–51 dB theo đoạn. Cửa sổ sát nhất là 51,75–52,25 s (cú hit sau đóng băng trùng "Vậy so sánh…": bed −4 đến −10 dB dưới lời) và 58,75–59,25 s (hợp âm `True`, −10 đến −12 dB). Đưa vào danh sách nghe.

**Khả năng xem**
- [~] Căn giữa x=540: hook `4` 539,5; cửa sổ S2/S3/S8/S9/S10 180–899 (539,5); S7 sau gộp và đóng băng 539–539,5; toast tâm khung ≈540 (chữ trong toast lệch để cân chấm, như Lần 3); outro ô `≈` 470–609 (539,5), câu outro 269–811 (540,0), nhãn TTS 276–799 (537,5, glyph mono); takeaway 216–862 (539,0); poster 180–899. Còn: S7 lúc 2 thẻ (minor).
- [~] Safe zone (trên 250 / dưới 450 / phải 180): toast chữ y ≤ 1415; nội dung chính ≤ 1280. Còn: nhãn S4 tới x=904 ở 22,5 s (minor); vệt mờ S5 tilt 4 frame (ghi chú).
- [x] Hình/chữ chồng nhau: không có chồng rõ ngoài các chuyển cảnh đã ghi; `==` có đường đứt đi giữa (minor).
- [~] Hook 3 s tắt tiếng: mục mở 2.
- [x] Không nhấp nháy mạnh.

### Người phải tự nghe / kiểm (QA không nghe được)

Whisper medium trên **bản mix cuối** (mốc là giây trên video):

| Thời điểm | Chữ đúng | ASR nghe (mix) | Cần nghe |
|---|---|---|---|
| **0,0–2,3** | "Gõ không phẩy một cộng không phẩy hai vào Python" | "Và không phải 1 cộng không phải 2 vào với thần" (VO sạch: "Gọi … vào Python") | **ưu tiên**: "Gõ" có thành "Gọi/Và" không; "phẩy" hay "phải"; "Python" có bị foley hook che không |
| 3,0–3,8 | "không phẩy ba" | "Kết quả không phải không phải 3" (cụm sau = "không phẩy ba") | "phẩy" |
| 15,9 | "hiện nay" | "hiện này" | thanh điệu |
| 18,1 | "dấu phẩy động" | "dấu phê động" | "phẩy" |
| 28,9 | "lặp" | "lập" | thanh điệu |
| 49,7 | "trả về False" | "trả về force" | cách đọc "False" |
| 51,7–52,5 | "Vậy so sánh số thực" | "Vậy so sánh số thức" | cú hit sau đóng băng có che chữ đầu câu không; thanh "thực" |
| 55,6 | "isclose" | "xclose" | cách đọc tên hàm |
| 60,8 | "thập phân" | "thập phần" | thanh điệu |
| 65,3 | "Truyền" | "chuyên" | phụ âm đầu + thanh |
| **69,9–70,2** | "máy lưu không phẩy một" | "máy lưu không phải một" (VO sạch cũng vậy) | **ưu tiên**: nếu đọc thành "không phải một" là đổi nghĩa |

Đã nghe đúng trên mix (khác Lần 3): 33,5 s "Python", 44,1 s "phép cộng", 46,7 s "chênh".

Ngoài ra: (1) xem một lượt đủ tốc độ có tiếng, nhất là 0–5 s, 50,2–51,7 s (im lặng) và 51,7–52,3 s (cú hit vào câu "Vậy so sánh…"); (2) preview trên app thật (TikTok/Shorts/Reels): 24 fps, nút UI phải so với "0.3" lúc đóng băng (chữ tới x=884) và nhãn S4 (x=904); (3) bật nhãn AI khi đăng (giọng TTS, docs/04); (4) quyết định 2 mục mở (cỡ chữ, hook tắt tiếng).

## Sau lần 4: sửa minor (người dựng tự đo, CHƯA qua QA độc lập), 2026-11-28
- #1 phụ đề: "thế nào?" không còn bị tách dòng (lỗi do `str.split()` tách cả NBSP); "Còn tính tiền thì sao?" nằm trọn một dòng (luật mới: không cắt bên trong câu vừa một dòng). Cụm ngắn nhất vẫn 1,70 s.
- #2 S7: trước khi có thẻ 0.3, hai thẻ 0.1/0.2 đối xứng quanh x=540 (tâm chữ đo được 544,5; lệch 4,5 px do nét chữ, ô thẻ đối xứng theo thiết kế).
- #3 S4: nhãn rào cỡ 30 px, mép x 195–882 (≤ 900).
- #4 S7: đường đứt chừa chỗ cho `==`.
- #6 tài liệu: storyboard (mép thẻ lúc đóng băng) và TREATMENT (font S1) đã sửa.
- Đo lại: hook chữ `4` tâm 539,5; −14,1 LUFS / −1,4 dBTP; yuv420p; `.srt` 32 cụm.
- Còn để người nghe: #5 (0–2,3 s "vào Python" trên bản mix) và danh sách nghe ở Lần 4.
- Sau lần 4 (tiếp): mở đầu đổi từ cận cảnh ×9 sang ×1,4 thấy trọn cửa sổ (yêu cầu người dùng). Người dựng tự xem frame, chưa qua QA độc lập.

## Lần 5 (delta mở đầu), 2026-11-28 — QA độc lập

- **Phạm vi:** chỉ hook 0–5,4 s của `exports/alg01-0-1-cong-0-2.vi.mp4` (sau khi đổi cận cảnh ×9 → ×1,4 thấy trọn cửa sổ), chỗ nối sang phần còn lại của cảnh A (5–13 s), và quét nhanh quy tắc 2, 3 của `series/tech-shorts/style.md` trên cả phim. Phần còn lại giữ kết quả Lần 4.
- **Cách kiểm:** trích **mọi frame** 0–5,5 s (132 frame, 24 fps) và frame 5–13,5 s mỗi 0,5 s; xem ở độ phân giải đầy đủ (crop vùng cửa sổ 1080×900) và sheet 540×960; đo mép cửa sổ theo hàng luma qua thân cửa sổ, bbox chữ (luma > 110) từng frame; đường bao âm lượng `out/stem_voice.wav` theo bước 50 ms; đối chiếu `video/film.js` (gõ 12 ký tự/s từ 0,05 s; khoá kết quả từ 0,3125 s, bước 0,078 s, phải → trái).
- **Kết quả: passed kèm ghi chú** — 0 blocker · 0 major · 2 minor mới. `status.yaml` giữ `gates.qa: passed`.

### Checklist delta
- [x] **Quy tắc 1 (mở đầu hiện đủ thông tin):** frame 0 thấy trọn cửa sổ `python3`, hai mép x 36–1043 và cả 4 góc bo (y 786–1345). Mọi chữ đọc được nằm trọn trong khung từ frame 0 tới 5,4 s: bbox chữ x 72–627, y 813–1027 lúc ×1,4; x 206–599, y 459–672 lúc ×1. Không có cận cảnh cắt ngang số. Dòng kết quả lúc 0–1,7 s là nhiễu glyph đang khoá (không phải thông tin bị cắt). Cú lặn vào `4` lúc ~12,5 s diễn ra sau khi số đã hiện trọn từ 1,75 s, đúng ngoại lệ "chuyển cảnh".
- [x] **Căn giữa x=540 (cửa sổ):** tâm cửa sổ `(trái+phải)/2` = **539,5** (mép pixel 36/1043 → mép hình học 36/1044 = 540,0) ở **mọi** frame 0–5,4 s, kể cả giữa lúc kéo lùi. Ở ×1 cửa sổ là 180–899, khớp Lần 4.
- [~] **Căn giữa (khối chữ):** code căn trái trong cửa sổ (đúng REPL), tâm ink 348 (×1,4) → 402,5 (×1). Đây là thành phần bên trong khung được phép lệch theo docs/04, không tính lỗi. Ghi chú: lúc ×1,4 nửa phải cửa sổ (x ≈ 630–1040) trống, khối thông tin nặng về bên trái.
- [x] **Safe zone chữ:** chữ x ≤ 627 (≤ 900), y 459–1027 (trong 250–1470). Ở ×1,4 khung cửa sổ ra tới x=1044, lấn vùng nút bên phải 900–1080, nhưng trong phần lấn chỉ có nền và viền trang trí, không có chữ. **Chấp nhận** như storyboard ghi.
- [x] **Đọc được:** chữ code lúc ×1,4 cao ≈ 48 px, rõ trên điện thoại. Sau kéo lùi về 34 px (mục mở cỡ chữ ở Lần 4, không tính lại). `4` đỏ tách màu rõ. Tắt tiếng: `>>> 0.1 + 0.2` đọc trọn từ 0,80 s, `0.30000000000000004` từ **1,75 s**. Hook rõ trong 3 s, tốt hơn Lần 4 (khi đó 3,3–3,6 s). Phụ đề không burn trước 5,34 s (theo thiết kế, như Lần 4).
- [~] **Đồng bộ với VO:** VO bắt đầu ở 0,05 s. Theo đường bao âm lượng, các âm tiết ≈ "Gõ" 0,05–0,2 · "không phẩy một" 0,3–0,7 · "cộng" 0,85–0,95 · "không phẩy hai" 1,1–1,65 · "vào Python" 1,7–2,1 · nghỉ 2,15–2,6 · "Kết quả" 2,6–2,95 · "không phải 0.3" 3,05–4,0 · "mà là số này" 4,25–4,85. Gõ: `0.1` xong 0,30 s, `+` 0,47 s, `0.2` xong **0,80 s**. Kết quả: `4` khoá 0,31 s, đủ số 1,75 s. Xem minor #1, #2.
- [x] **Kéo lùi 1,9–4,4 s không giật:** bắt đầu 1,92 s, dừng 4,33 s. Mép trái đi đơn điệu 36 → 180, mỗi frame +0…+5 px theo ease-in-out. Mép trên của chữ đi 813 → 459, mỗi frame −1…−9 px, không nhảy, không đổi chiều. Tâm giữ 539,5. Luma trung bình mỗi frame đổi tối đa 0,14/255, không nhấp nháy. Dòng `>>> |` hiện mờ dần từ 4,4 s, không đè dòng trên.
- [x] **Không hồi quy khi nối sang phần còn lại của cảnh A (5–13 s):** 5,0–5,4 s cửa sổ đứng yên ở 180–899. Từ 5,4 s gõ `0.1 + 0.2 == 0.3` vào dòng 3; `False` hiện ở 7,5 s; cửa sổ `node` hiện dưới từ 9,0 s, kết quả JS và `false` ở 10,5–11,5 s; cú lặn vào `4` ở 12,0–12,5 s. Toast mở đầu ở 5,375 s, không chạm cửa sổ (toast y ≥ 1296, cửa sổ ≤ 1240). Không có chồng hình mới. Lúc lặn có toast đè cửa sổ `node`, đã ghi chú ở Lần 4 (chuyển cảnh).
- [x] **Quy tắc 2 (không mã tập):** không có chip "ALG · 01" ở frame nào đã xem (0–13,5 s và các beat ở Lần 4). Trong code dựng hình, "ALG-01" chỉ có trong comment `film.js`/`engine.js` và `<title>` của `index.html`, không được vẽ lên hình.
- [x] **Quy tắc 3 (số bằng chữ số trong phụ đề):** cả 31 cụm burn và `.srt` đều viết số bằng chữ số: 0.1, 0.2, 0.3, 64 bit, 0 và 1, 1/3, 0.333…, 1/10. Không còn "không phẩy". Các chữ "hai dấu bằng", "hai bên", "chỉ dùng hai chữ số", "một chút xíu", "một tập riêng" là từ đếm trong câu, không phải giá trị số. Ghi chú: nếu muốn chặt, có thể cân nhắc "chỉ dùng 2 chữ số 0 và 1" (20,4 s); không tính lỗi.

### Lỗi mới
| Thời điểm | Mô tả | Loại | Mức |
|---|---|---|---|
| 0,05–1,65 | **Gõ đi trước lời đọc.** `0.1 + 0.2` gõ xong lúc 0,80 s, trong khi VO mới nói tới "cộng" (0,85 s); "không phẩy hai" ở 1,1–1,65 s. Lệch tăng dần từ ~0 (`0.1` khớp "không phẩy một") tới ~0,85 s ở `0.2`. Comment trong `film.js` ghi "gõ đúng lúc lời đọc", nhưng thực tế chưa khớp. Đề xuất: bám mốc từng từ (vd. `0.1` ở 0,3–0,7, `+` ở 0,85, `0.2` ở 1,1–1,65), hoặc giảm tốc gõ còn ≈ 6 ký tự/s. | đồng bộ | minor |
| 0,00–1,75 | **Kết quả hiện trước khi nhập xong lệnh.** Dòng kết quả đã nhảy nhiễu từ frame 0 khi dòng trên mới là `>>>`. Chữ `4` đỏ khoá ở 0,31 s, lúc mới gõ tới `0.`. Đủ số ở 1,75 s, trước "Kết quả" của VO (2,6 s) khoảng 0,9 s. Có lợi cho người xem tắt tiếng, nhưng trái thứ tự thật của REPL (gõ → Enter → in kết quả). Người dùng kỹ thuật có thể thấy lạ. Đề xuất: bắt đầu nhiễu và khoá số sau khi gõ xong `0.2` (≈ 1,65 s), cho số đủ trước khoảng 2,6 s; nếu giữ như hiện tại, ghi là ý đồ trong storyboard. | nội dung / khả năng xem | minor |

### Còn để người nghe (không đổi so với Lần 4)
- 0,0–2,3 s: "Gõ" có nghe thành "Gọi" không (`words.json` ASR vẫn ghi "Gọi"); "phẩy" hay "phải"; foley gõ phím/glitch (0,05–1,17 s, 0,31 s) có che "Python" không.
- Danh sách nghe ở Lần 4 vẫn nguyên giá trị (VO không đổi).
- Sau lần 5: sửa minor 1 (gõ bám mốc từ) và minor 2 (kết quả chỉ in sau Enter, 1,72 s). Người dựng tự xem frame 0,7 / 1,5 / 1,9 / 2,7 / 3,8 s, CHƯA qua QA độc lập. Đo lại: xem publish.md.
