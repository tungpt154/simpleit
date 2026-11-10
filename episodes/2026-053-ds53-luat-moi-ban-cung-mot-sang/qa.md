# QA — tập 53 «Luật mới ban cùng một sáng»

## QA lần 1 (2026-11-10) — bản MD5 `614e4113fe2109e5e72a3442b2880f01`

**Kết quả: PENDING — chờ người nghe VO + bản mix.** Hình và kỹ thuật: **0 blocker, 0 major, 9 minor**. Gate **không được `passed`** vì tôi không nghe được âm thanh, `pronunciation.tsv` toàn hàng `ear?`, và ASR (Whisper) nhận lệch nhiều từ lõi (xem bảng "Âm thanh").

Người kiểm độc lập; chỉ đọc và đo, không sửa video/script/storyboard. Kết quả chỉ áp dụng cho hash trên.

### Kỹ thuật (tự đo)
- MD5 khớp `exports/render-log.json`. `ffprobe`: H.264, **1080×1920, 24 fps** (ngoại lệ Lemo, `docs/04`/`docs/06`; chưa xác nhận từng nền tảng), AAC 48 kHz stereo; video **86,000 s**, audio 85,982 s. **≤ 90 s đạt** (lề 4 s).
- `ebur128`: **−14,0 LUFS**, LRA 2,5 LU, **true peak −1,7 dBFS** (không clip).
- Cuối phim: lời outro hết ~85,7 s (cue SRT hết 85,72 s), video hết 86,0 s: đuôi ~0,3 s.
- `layout-check.json` (người dựng chạy, chỉ tham khảo): 35 cue, 0 cue > 2 dòng, 0 cue < 1,2 s, 0 chồng cue, 13 nhịp, 24 plaque, 0 lỗi.
- **Tự đo tâm x=540**: quét pixel viền plaque phụ đề (y=1345) trên 81/86 frame trích 1 fps: tâm **539,5 ở cả 81 frame** (5 frame còn lại là chuyển cảnh/outro, không có plaque phụ đề). Tiêu đề, cụm hình và outro đo bằng mắt trên frame đầy đủ (bên dưới), không đo pixel ≤ 1 px riêng từng cụm; tin `layout-check.json` ở phần đó.

### Nội dung
- **Script ↔ VO**: ghép cột VO của `script.vi.md` (bỏ «(tiếng mõ)») + câu outro = toàn bộ `text` trong `vo.json`: **khớp 100 %**. Outro «Follow kênh và ấn thích để không bỏ lỡ video mới!» **có đủ**, hiện cả phụ đề và nói (beat `kind: outro`, 83,16 s).
- **Phụ đề ↔ VO**: SRT so với `vo.json` (bỏ dấu câu/khoảng trắng): **1070/1070 ký tự trùng khít**. Thuật ngữ (canary release, control, progressive rollout, rollback, blast radius) viết đúng.
- **Chữ on-screen ↔ script** (`overlays.json` + xem frame): khớp từng nhịp: «Một sáng · năm chợ · một quả cân mới», «Cụ Bá ban · chợ cả năm xóm · một sáng», «Quả cân lệch → cả năm xóm bán sai một ngày», «Thử ở một quầy nhỏ trước» / «bắt mạch: so riêng, cùng buổi», «Ổn → mở thêm quầy · Lệch → thu về», «Giá: phải có cách đo để so», `CANARY RELEASE` + «phát hành thử» + `canary`/`control` + «một phần nhỏ người dùng thật nhận bản mới trước», nhịp 7 (`canary so với control`, «so riêng từng nhóm», «số chung · loãng», `ổn → progressive rollout`, `lệch → rollback`, «bản cũ»), nhịp 8 («lỗi chạm phần nhỏ hơn», «phạm vi ảnh hưởng của lỗi», `blast radius`), nhịp 9 («Giá: mỗi lần mất thêm thời gian», «cần hệ thống đo», «phần thử đủ lớn, đủ lâu», «quá ít», «chưa chắc bắt mọi lỗi»), nhịp 10 (đủ 4 chunk + «làng»/«hệ thống», `canary`/`control`, «dữ liệu chung», «bản cũ / bản mới»), cartouche đỏ nhịp 11 nguyên văn, «Tập sau: Không quay lại được».
  - **Không có** `%`, `⚠`, `✗`, `⇄`; chỉ dùng `→` (có trong script). **«(ds29)» không hiện** (đạt). Không số liệu, không tên công cụ/hãng.
- **Nhãn opinion/experience**: nhịp 11 là câu kết series (OPINION trong script, đúng kỹ thuật, giống các tập trước, không thêm nhãn trên màn hình). Không có kể trải nghiệm cá nhân.
- **Không khẳng định kỹ thuật ngoài script**: chữ và hình chỉ lặp lại nội dung đã fact-check. Hình nhịp 9d: xem m5. Hình nhịp 10 không vẽ lỗi lan (đúng ghi chú K1). Hình nhịp 3/5 không vẽ con số độ lệch; nhịp 5 dừng ở lệnh thu về, không vẽ đổi lại cân (đúng F4).
- **Luật 9**: không có nội dung tấn công. Đạt.
- **PII/nhạy cảm**: không tên thật, terminal, tab, mã. Đạt.
- **Hook (0–3 s)**: năm quầy (Chợ, Gốm, Chè, Chài, Lụa) cùng đặt một quả cân; mặt trời sáng; tiêu đề «Một sáng · năm chợ · một quả cân mới» tâm 540; sang ~3 s cân ở cả năm quầy nghiêng giống hệt (mặt trời lên cao) — hiểu được khi tắt tiếng, nối đúng hình teaser ds52. Hình khá nhỏ (cao ~230 px) nhưng rõ.
- **Mô tả/TTS/«làng hư cấu»**: chưa có `publish.md` (để `publisher-prep`). Trong video: outro hiện «Làng Đình Sinh là làng hư cấu / Giọng đọc được tạo bằng TTS» + ấn đỏ x≈457–623 (tâm 540). Đạt. Khi có `publish.md`: kiểm dòng TTS, dòng làng hư cấu, link hạng A (S3 hoặc S10) + S12 (F8b).
- **Liên tục**: (a) hook nối ds52 nhịp 14 (năm quầy, năm quả cân giống hệt, người đưa tin mang lệnh): khớp theo `qa.md` ds52 và frame ds53. (b) Quả cân cũ: nhịp 4 quầy cũ có quả cân đen **có vết trắng/xước**, quầy thử quả cân đen trơn; nhịp 12 quả cân cũ **có vết xước** cùng kiểu → nhất quán; chú Tào + kho dùng lại được cho ds54 nhịp 3a (ds54 storyboard đã ghi «quả cân cũ nhỏ, góc kho, không vẽ lệch»). (c) Teaser đúng tên «Không quay lại được». (d) Đầu nhịp 5 cũng đã đưa tranh cân lệch ở nhịp 3 (cân nghiêng, vòng chấm đỏ) — không mâu thuẫn ds52.

### Bố cục, khả năng xem (trích 86 frame 1 fps toàn phim + dải 4 fps ở nhịp 6 cuối, 12→outro; xem ở 1080×1920 đầy đủ các nhịp 1, 2, 3, 4, 5 (4 trạng thái), 6 (3), 7 (3), 8 (3), 9 (5), 10 (3), 11, 12 (2), outro (2))
- **Luật 10**: plaque phụ đề tâm 539,5 mọi frame. Cụm hình (đo mắt trên frame): nhịp 1 dãy quầy 205–877; nhịp 2 năm người 185–895; nhịp 4 quầy–thầy–sổ 188–892 / cụm sau 198–880; nhịp 6 lưới 15 ô 233–847 (tâm 540); nhịp 7 hai ô 228–852, dãy bước 248–832; nhịp 8 lưới 233–847, khối 6 người 372–708 (vòng đỏ 330–748); nhịp 9 chuỗi ô 188–892, đồng hồ cát x=540; nhịp 10 hai panel 188–890; nhịp 11 năm vật 185–895; nhịp 12 người đưa tin–kho–quả cân 185–900; outro 457–623. Đối xứng quanh 540; **không lệch có chủ ý**. Một cụm hơi lệch nhẹ: nhịp 12 quả cân ở x 833–900 (giữ trong 900).
- **Safe zone**: tiêu đề từ y≈275, phụ đề y≈1300–1450, không chữ nào > x 942. Đạt.
- **Chồng hình/chữ**: không thấy chồng ngoài ý đồ trên các frame đã xem; xem m3, m4 về sát nhau.
- **Nét hở `carve()` / hình kín**: lưới 15 ô nhịp 6–8 (đã xem ở 1080×1920 + frame nhịp 8): mọi ô đóng kín, viền khít, không hở góc. Năm quả cân nhịp 1: kín, đủ. Vòng thu nhỏ nhịp 8 (đầu: bo tròn bao 12 ô, ~58 s: vòng tròn đỏ quanh ô `canary`): nét đỏ liền, không hở; xem m3. Hộp dữ liệu chung/nhịp 10 và cartouche đỏ: kín. Đạt (ngoài m3).
- **Cỡ chữ**: tiêu đề ~64 px; phụ đề ~46 px; cartouche đỏ nhịp 11 ~50 px. **Chữ mặt sau (nhịp 6, 7, 9, 10) cỡ ~32–40 px**: `canary`/`control` (mono) ~36 px, «một phần nhỏ người dùng thật…» và «so riêng từng nhóm» ~40 px, «số chung · loãng» ~36, «quá ít» ~40, «làng»/«hệ thống» ~40, `canary`/`control` trong hộp nhịp 10 ~34 px, **«bản cũ»/«bản mới» ~30–32 px** (nhỏ nhất). Thấp hơn mức tối thiểu 44 px của `docs/05`, **đánh giá: minor (m2)**, vì (i) mọi chữ ấy đều lặp lại lời đọc và phụ đề cỡ lớn cùng lúc, không mang thông tin duy nhất, (ii) đọc rõ ở khung đầy đủ, nét đậm, tương phản tốt, (iii) cùng mức đã được chấp nhận ở ds52. Riêng «bản mới» (≈30 px) là nhỏ nhất và sát viền (m4); cần xem trên app thật.
- **Thời gian đọc chữ**: tiêu đề nhịp 3 hiện ~14,8 s (trước đó nhịp 3 ~5 s không có tiêu đề, chỉ hình + phụ đề); nhịp 5 chữ tiêu đề hiện từ ~29 s (khoảng 24–29 s chỉ hình + phụ đề). Chunk mặt sau đều ≥ ~1,5 s. Chấp nhận.
- **Chuyển cảnh**: lật mặt sau nhịp 5→6 (~33,5 s) hoà tan qua nền giấy sáng ~0,5 s; nhịp 11→12 và 12→outro hoà tan (khung dưới vỡ thành hạt ~82–83 s). Không nhấp nháy mạnh. Không thấy tofu/vỡ chữ.
- **Hình nhỏ**: nhịp 1, 2, 3, 4, 5 cảnh cao ~230–300 px giữa khoảng trống lớn (y 500–800 và 1100–1280 trống); nhịp 6–8 nửa dưới trống. Nhỏ hơn mức lý tưởng nhưng không tràn, không lệch tâm: ghi nhận.

### Lỗi còn lại
**Blocker: 0. Major: 0.** Tất cả minor.

| Mức | Khoảng / nhịp | Phát hiện | Đề xuất |
|---|---|---|---|
| Minor (m1) | Toàn phim | **24 fps** thay 30 (ngoại lệ Lemo theo `docs/04`, «chưa xác nhận từng nền tảng»). | Thử đăng nháp trước (người). |
| Minor (m2) | 34–51 s (nhịp 6, 7); 59–76 s (nhịp 9, 10) | **Chữ mặt sau 30–40 px dưới mức 44 px** (chi tiết ở trên). Không chữ nào là thông tin duy nhất. | Chấp nhận; nếu nới được, nâng `canary`/`control` mono và «bản cũ/bản mới» lên ≥ 40 px. Xem trên điện thoại thật. |
| Minor (m3) | 50,7–58 s, nhịp 8 | Vòng đỏ bao 12 ô khi thu nhỏ (mid-animation) cắt qua viền ô; vòng cuối quanh ô `canary` (đường kính ~170 px, ô 115 px) **chạm viền ô trái và ô dưới và tràn ra x 873** (lưới ngoài 847). Chủ ý là vòng ôm ô; chạm viền có thể nhìn như «lỗi lan sang ô bên». Khối 6 người ở 58 s: 2/6 tối màu (≈ 1/3) — là hình minh hoạ «vài người chịu lỗi», **không phải tỉ lệ** nhưng đừng đọc như số liệu. | Thu vòng sát ô hơn (đường kính ≈ 135–140 px). |
| Minor (m4) | 66–75 s, nhịp 10 | Chữ **«bản mới»** trong hộp nhỏ chạm viền (chừng 4 px mỗi bên); `control` cách viền hộp ~14 px; gạch chéo «/» giữa bản cũ/bản mới có thể đọc như «cũ **hoặc** mới» hơn là «không chạy song song» (lời đọc giải thích đủ). Tiêu đề nhịp 10 ba dòng (66,8–69 s) cao hơn các tiêu đề khác ~10 px (top y≈265 thay 275). | Rộng hộp «bản mới» hoặc giảm chữ; có thể thay gạch chéo bằng nét gạch ngang/chéo khắc. |
| Minor (m5) | 64,5–67 s, nhịp 9d | **Hình «bóng lỗi lọt qua»** (đồng hồ + 6 ô xéo gạch + vòng đỏ nét đứt + một quầy giữa hai người): vòng đỏ trôi qua khe giữa hai hàng ô, gần chạm mép ô thứ ba hàng trên (~3–5 px, thoáng qua). **Không có nhãn «vắng khách/đông khách»**, đồng hồ không đọc được là «giờ vắng»; người xem sẽ chỉ hiểu «có cái lọt qua lưới thử», đúng với lời đọc có hedge («chưa chắc») nhưng **không thể hiện điều kiện** của F5. Hình **không bị hiểu thành quy luật** (không có chữ «luôn», không có số); chấp nhận được, nhưng nếu muốn đúng ý F5 cần cue «vắng khách». | Thêm cue giờ vắng (đồng hồ ban đêm/ít người) hoặc giữ nguyên và chấp nhận; không sửa để «cho qua». |
| Minor (m6) | 34–41 s, nhịp 6 | Chữ «control» + dấu ngoặc kéo dưới **cả 15 ô, kể cả ô `canary`** (nên là 14 ô còn lại); nhãn `canary` căn phải, nhô ~10 px ra ngoài lưới (857 so 847). | Ngoặc `control` bỏ ô `canary`; căn nhãn `canary` theo ô. |
| Minor (m7) | 28,5–30,5 s, nhịp 5→tờ lệnh | Trong khung tờ lệnh/ô nét đứt đang vẽ (bước carve) frame ~29–30 s **không thấy dải viền hoạ tiết dưới cùng** và ô nét đứt thứ 4 còn dang dở — thoáng qua (bước chuyển, ~1 khung đã xem). Vẫn trong bố cục, không tâm lệch. | Ghi nhận; người xem thử lúc chạy. |
| Minor (m8) | 81–83 s | Dải hoạ tiết dưới **vỡ thành hạt** vào lúc 82–83 s trước outro (nền hoà tan). Thoáng ~0,5 s; có thể nhìn như lỗi render. | Chủ ý? xác nhận; nếu không, đơn giản hóa chuyển cảnh. |
| Minor (m9, tài liệu) | `storyboard.md`; `TREATMENT.md` | (a) Storyboard còn ghi «Chưa có VO … mọi mốc ước lượng» (VO đã có: 85,48 s, 12 nhịp + outro); cần đồng bộ với mốc thật. (b) `pronunciation.tsv` toàn `ear?` (13 hàng) chưa ai nghe. (c) Điều người dựng thừa nhận «chưa xem nhịp 6 cuối, 11, 12, giữa 3–5»: tôi đã xem — không phát hiện lỗi mới ngoài m3–m8. | Đồng bộ storyboard; điền `pronunciation.tsv` sau khi nghe. |

### Âm thanh — BẮT BUỘC NGHE (tôi không nghe được; không khẳng định)
VO sinh bằng VieNeu-TTS v3 Turbo giọng Thanh Bình; mốc ASR trong `vo.json` (`asr_diffs`):

| Nhịp (start) | ASR nhận | Script | Ghi chú |
|---|---|---|---|
| 1 (0 s) | «cho» | «chiều» | **Hook**; nghe «Chiều đến». |
| 3 (9,56 s) | «và»; «nhậm kính» | «bà»; «nhẩm tính» | **Nghe «bà Hai nhẩm tính»**. |
| 4 (16,17 s) | «bạo thừa» | «bảo thử ở» | Nghe «cụ Bá bảo: thử ở một quầy nhỏ». |
| 5 (23,98 s) | «cần»; «quay»×2; «khi» | «cân»; «quầy»×2; «thì» | Nghe «cân lại lệch», «quầy thử», «ổn thì». |
| 6 (33,48 s) | «connery» | «canary» | **Nghe «canary release»** + tiếng mõ. |
| 8 (50,72 s) | «vì»; «lỗ»; «với»; «lối» | «nhờ»; «lỗi»; «vi»; «lỗi» | **Nặng: nghe «Nhờ vậy», «phạm vi», «blast radius», «lỗi»** (từ đồng âm lỗi/lối). |
| 9 (58,78 s) | «kể»; «lối» | «cái»; «lỗi» | **Nghe «Cái giá»** (đầu câu) và «mọi lỗi». |
| 10 (67,16 s) | «khao»; «lặng»; «quay»×2; «trung» | «khác»; «làng»; «quầy»; «chung» | **Nặng: nghe «Khác với làng ở chỗ», «dùng chung dữ liệu»**. |
| 11 (74,82 s) | «học»; «quay» | «luật»; «quầy» | **Nghe «Luật mới»** (câu kết). |
| 2, 7, 12, outro | khớp | — | Vẫn nghe: «cụ Bá», `control`, `progressive rollout`, `rollback`, «Nhưng rồi…». |

Còn cần nghe: nhịp ngắt câu tự nhiên (nhịp 5 dày nhất, ~40 âm tiết trong 9,5 s); tiếng mõ/log drum nhịp 6; các âm hiệu khác; nhạc nền có lấn lời không; khoảng nghỉ sau nhịp 6 (40,4–41,9 s không phụ đề) và các khoảng không lời khác (3,5 s đầu nhịp 3→…). Loudness −14 LUFS, không clip (đã đo).

### Metadata, license
- `assets/LICENSES.md` và `CREDITS.md`: VieNeu-TTS v3 Turbo (Apache-2.0; chủ series xác nhận 2026-10-26), engine Lemo Opuscar (MIT), Alfa Slab One + Noto Serif + Noto Sans Mono + Noto Sans Math + Noto Sans Symbols 2 (SIL OFL 1.1), VCSL (CC0), VSCO CE log drum (CC0), SFX tổng hợp bằng mã. Đủ cho mọi asset đã thấy. `publish.md` chưa có.

### Việc cần làm
1. **Nghe toàn bộ VO + bản mix (86 s)**, nhất nhịp **8, 10, 6, 9, 3, 11, 5, 1**; điền `pronunciation.tsv`. Nếu từ lõi đọc sai (canary, blast radius, «Cái giá», «Khác với làng», «Luật mới», «bà Hai nhẩm tính»), thu lại nhịp đó, chạy lại `build.sh`, QA lại.
2. Nếu tai nghe ổn: đổi `gates.qa` thành `passed`; cân nhắc m2–m8 (không chặn).
3. Xem thử trên app thật: chữ 30–40 px nhịp 6, 7, 9, 10 («bản cũ/bản mới», `canary`/`control`).
4. Đồng bộ storyboard (m9). Khi có `publish.md`: kiểm dòng TTS, «làng hư cấu», link hạng A.

### Cách kiểm
- `md5`, `ffprobe`, `ffmpeg ebur128=peak=true` trên MP4; so `script.vi.md` ↔ `vo.json` ↔ SRT (1070/1070 ký tự); `overlays.json` ↔ cột On-screen.
- Trích 86 frame 1 fps + dải 4 fps, **xem ở 1080×1920**; đo pixel tâm plaque phụ đề 81 frame.
- **Chưa làm**: nghe thật; đo pixel ≤ 1 px từng cụm hình và tiêu đề; chạy `check-layout.mjs`; xem mọi trạng thái giữa giây của hoạt ảnh.
