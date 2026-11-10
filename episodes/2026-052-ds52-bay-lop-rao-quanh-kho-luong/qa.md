# QA — tập 52 «Bảy lớp rào quanh kho lương»

## QA lần 1 (2026-11-10) — bản MD5 `48ad5a640c1f43379bf82c04591e3c22`

**Kết quả: PENDING — chờ người nghe VO + bản mix.** Hình và kỹ thuật: **0 blocker, 0 major, 7 minor**. Gate **không được `passed`** vì VO chưa ai nghe; Whisper `medium` (ghi trong `vo.json`) nhận lệch nhiều từ lõi (nặng nhất nhịp 10 «James Reason», «pho mát»; nhịp 14 «cụ Bá»; nhịp 5 «Anh Tuần»; nhịp 8 «Xếp các»), và bản mix (trống, tinh, chuông, nhạc ducking) chưa ai nghe.

Người kiểm độc lập, không phải người dựng; chỉ đọc và đo, không sửa video/script/storyboard. Kết quả chỉ áp dụng cho hash trên. Không có công cụ nghe; ASR chỉ để ước phát âm, **không thay cho nghe**.

### Kỹ thuật (tự đo)
- MD5 `8ac70153…78c` **khớp** `exports/render-log.json`. `ffprobe`: H.264, **1080×1920, 24 fps** (ngoại lệ Lemo theo `docs/06`), AAC 48 kHz stereo; video **88,958 s**, audio 88,957 s. **≤ 90 s đạt** (lề 1,04 s, hơi sát; không cắt).
- `ebur128`: **−14,0 LUFS**, LRA 3,7 LU, **true peak −1,7 dBFS** (`volumedetect` max −1,7 dB; không clip). Mean −17,8 dB.
- Cuối phim không cắt: nhịp 14 hết 85,32 s, outro 86,15–88,47 s (cue SRT hết 88,71 s), video hết 88,96 s: đuôi ~0,25–0,5 s.
- `layout-check.json` (người dựng chạy, chỉ tham khảo): 36 cue (khớp SRT 36 cue), ≤ 2 dòng, 0 cue < 1,2 s, 0 chồng cue, 15 nhịp, 34 plaque, 0 lỗi lệch tâm.
- Số âm tiết: chạy lại lệnh bible §6 (`awk -F'|' '/^\| [0-9]/{print $4}' script.vi.md | wc -w`) = **311** (≤ 330), khớp header script.

### Nội dung
- **VO ↔ script v1.2**: `text` trong `vo.json` khớp cột VO của 14/14 nhịp (nhịp 7 chỉ khác ghi chú «(tiếng mõ)»; kiểm tay). Outro đúng nguyên văn «Follow kênh và ấn thích để không bỏ lỡ video mới!».
- **Phụ đề ↔ VO**: ghép chữ SRT (bỏ khoảng trắng/dấu câu) so với toàn bộ `text` `vo.json`: **998/998 ký tự trùng khít**. Mỗi cue bắt đầu trong khoảng nhịp tương ứng (±0,06 s), không cue nào nhảy sang nhịp khác. Thứ tự nhịp đúng 1→15.
- **Chữ on-screen ↔ script** (`overlays.json` đối chiếu cột «On-screen» + xem frame): khớp từng nhịp: «Cửa nào cũng soi tờ · một cửa nhỏ bỏ trống», «Làng Đình Sinh · mỗi chuyện một lệ», «Bảy lớp quanh kho lương» + bảy nhãn, «Lọt qua cửa nhỏ / gian kho: khoá / sổ: mật mã, không đọc được», «Thấy → đánh trống / đóng cửa nhỏ / chép lại từ bản sao ở làng bên», nhịp 6 bốn chunk, `DEFENSE IN DEPTH` + `people/technology/operations` + bảy thuật ngữ, nhịp 8 (kể cả ⚠ và dòng nhỏ), nhịp 9 (4 nhóm + «nghĩa từng chữ theo NIST CSF 2.0 (4 trong 6 nhóm)» + «làm song song…»), nhịp 10 (`Swiss cheese model`, James Reason, bài trên BMJ, 2000), nhịp 11, 12, cartouche nhịp 13 nguyên văn, «Tập sau: Luật mới ban cùng một sáng». Không có khẳng định mới ngoài fact-check; không có số liệu, tên hãng/sản phẩm.
- **Nhãn opinion**: nhịp 13 là câu kết series (OPINION trong script, đúng kỹ thuật), không đổi so với các tập trước. Không có kể trải nghiệm cá nhân.
- **Luật 9**: nhịp 4 người lạ «đã ở sau cửa nhỏ», sờ khoá bằng tay không rồi bỏ đi, sổ toàn hàng ký hiệu (không bảng thay chữ): không cách vào/mở khoá. Nhịp 8, 10 mũi tên đỏ trừu tượng, không công cụ. Nhịp 6/11 người thợ chèn gạch là dân làng. **Đạt.**
- **Quy ước**: không đánh số 1–7, không nhãn «tầng» (bảy khung nhịp 3 lồng nhau, nhãn theo từng từ); không quả cân lệch ở teaser (năm quầy, năm quả giống nhau; xem 85,5 s); «Trong hệ thống» ở nhịp 7 đúng; «dấu» chỉ nghĩa chữ ký (tờ có dấu); không «thị trấn», không số dân.
- **Outro**: ấn đỏ x≈457–623 (tâm 540), plaque «Làng Đình Sinh là làng hư cấu / Giọng đọc được tạo bằng TTS» (`disclaimer_fiction` + `disclaimer_tts`), phụ đề lời kêu gọi nguyên văn. **Đạt.** Mô tả đăng bài/dòng TTS: chưa có `publish.md` (kiểm khi `publisher-prep` làm); nguồn S10 (BMJ 2000;320:768–770) phải có trong mô tả.
- **PII/nhạy cảm**: không có tên thật, terminal, tab, mã. Đạt.
- **Hook** (0–3 s): dãy bốn cửa, ba cửa có người giữ cửa, cửa thứ tư trống với đèn lồng; tiêu đề tâm 540; hiểu được khi tắt tiếng. Nối đúng hình teaser ds51.
- **Liên tục**: teaser ds51 nhịp 13 («Nhưng rồi… kiểm nhiều cửa rồi, một cửa sơ hở thì sao?», hình cửa nhỏ sau kho không người, đèn lồng, «Tập sau: Bảy lớp rào quanh kho lương») **khớp** hook ds52 và tên tập. Teaser ds52 «Tập sau: Luật mới ban cùng một sáng» đúng tên tập 53 theo fact-check. **G3 của fact-check còn mở:** ds51 (v2.3) hiện `stage: storyboard`, `qa: pending`, còn phải thu lại VO nhịp 1, 5; khi ds51 chốt phải soát lại nhịp 1, 3, 5 của ds52 (cửa nhỏ, trạm ở cổng, ông Cổng, tờ có dấu) với bản ds51 cuối.

### Bố cục, khả năng xem (xem frame 1080×1920 đầy đủ, 2 fps toàn phim, thêm dải 4–8 fps ở nhịp 3, 7, 8, 13 và các lần lật mặt)
- **Luật 10, tâm x=540**: plaque tiêu đề/phụ đề/outro mép 138–942 (tâm 540) ở mọi frame đã xem. Cụm hình: nhịp 1 dãy cửa 203–878; nhịp 3 khung lồng 220–860; nhịp 4 mặt cắt kho 188–892; nhịp 6 bảy phên 195–890; nhịp 7 bảy hàng 230–850, chip 190–890; nhịp 8 sơ đồ 188–892; nhịp 9 lưới (hai ô 208–872); nhịp 10 lát 245–835; nhịp 12 hai panel 190–511 / 569–891; nhịp 13 hàng rào 238–838, người hai bên 190–890; nhịp 14 năm quầy 190–890; outro 457–623. Tất cả đối xứng quanh 540 (sai số mắt ≤ vài px; tôi **không** chạy đo pixel ≤ 1 px riêng, tin `layout-check.json` ở phần đó). Không hình nào đến x>900 (nhịp 13 người phải hết x≈890). Không lệch có chủ ý.
- **Safe zone**: tiêu đề từ y≈275 (≥ 250), phụ đề y≈1300–1450 (trên vùng 450 px dưới đáy 1470), không chữ nào > x 942.
- **Cỡ chữ**: tiêu đề ~64+ px; phụ đề ~46 px; chữ mono trên hàng nhịp 7 ~36–40 px; dòng nhỏ (nhịp 8, 9, 11) ~40 px; cartouche đỏ nhịp 13 ~50 px (chữ trắng trên đỏ son, tương phản tốt). Nhìn ở khung đầy đủ, mọi chữ đọc được; 40 px (≈ 3,7 % chiều rộng) trên điện thoại ~6 inch vẫn đọc được nhưng là mức tối thiểu, **người xem nên thử trên app thật** (ví dụ dòng nhỏ nhịp 8 và `technology`/`operations` nhịp 7). Chữ 50 px (ô đỏ) dưới ngưỡng 64 px của tiêu đề nhưng trên ngưỡng 44 px nội dung: **chấp nhận** (3 dòng, một cartouche).
- **Chồng hình/chữ**: không thấy hình hay chữ chồng nhau ngoài ý đồ ở các frame đã xem (xem minor m3, m4, m5 về sát nhau/bóng ma, không chạm).
- **Chuyển cảnh**: hoà tan nhịp 6→7 (lật mặt sau 36,9 s) và 12→13 (78,1 s) qua nền giấy sáng ~0,2–0,4 s, không nhấp nháy mạnh. Không thấy tofu/vỡ chữ.
- **Hình nhỏ (nhịp 4, 5, 9, 12, 14)**: nhịp 4 mặt cắt rộng 704 px (khá lớn), nhịp 5 cảnh cao ~290 px, nhịp 14 hàng quầy cao ~140 px giữa khoảng trống lớn (y 560–850 và 1200–1580 trống), nhịp 12 panel trái gần trống. Nhỏ hơn mức lý tưởng nhưng đọc được, không tràn, không lệch tâm: ghi nhận, không phải lỗi.

### Lỗi còn lại
**Blocker: 0. Major: 0.** Tất cả dưới đây là minor.

| Mức | Khoảng / nhịp | Phát hiện | Đề xuất |
|---|---|---|---|
| Minor (m1) | 10–15 s, nhịp 3 | **Nét hở của hình kín.** Bảy khung lồng nhau vẽ mỗi cạnh một nét riêng, ở góc nét lệch/không khít: khung vàng, xanh, đỏ có chỗ cạnh ngang và dọc chạm nhau lệch ~2–4 px và đầu nét hở ở góc; các khung xám mảnh hở góc rõ hơn (cạnh dưới/trái dài ngắn không đều, xem crop 3×). Ở khung đầy đủ nhìn như nét in khắc lệch tay, **không làm sai nghĩa** (vẫn thành bảy khung) và khó thấy trên điện thoại. Nhịp 7, 8, 10, 12: không có hình kín nào hở đáng kể (hàng/ô/lát/panel đóng kín, kể cả khung `hộp` nét kép). | Ghi nhận; nếu muốn khít, bù cạnh cuối hoặc dùng một path đóng cho mỗi khung. |
| Minor (m2) | 9–16 s, nhịp 3 (nhãn); nhịp 9 | **Thời gian hiện chữ ngắn hơn 1,2 s (ngoại lệ ghi trong storyboard).** Bảy nhãn nhịp 3 hiện ~0,55 s mỗi nhãn (nhãn cuối 0,9 s), mỗi nhãn 2–3 từ kèm biểu tượng; chunk nhịp 9 ~0,9 s. Lời đọc đọc đúng nhãn ấy cùng lúc, phụ đề hiện đủ bảy lớp, và nhịp 7 hiện lại cả bảy thuật ngữ lâu hơn (1,5 s+); nhãn cuối «tuần đêm» lưu 0,9 s. Đọc **không thể kịp riêng chữ** (0,55 s cho 2–3 từ vượt 0,3 s/từ chút), nhưng đóng vai trò đồng bộ với VO, không phải mang thông tin duy nhất. Chấp nhận như ngoại lệ có chủ ý. | Giữ; nếu muốn an toàn hơn, nới 0,15–0,2 s mỗi nhãn bằng cách chèn nghỉ sau nhịp 3 (hiện nghỉ 8,62→…). |
| Minor (m3) | 44–47 s, nhịp 8 | **Dòng nhỏ khó đọc/sát.** (a) «khác loại ≠ không liên quan»: ký hiệu `≠` (Noto Sans Math) in thành «=/» **dính liền chữ «không»**, không khoảng trắng (đọc như «khác loại =/không liên quan»). (b) Dòng nhỏ đầu cách hàng 7 ô cảnh đối chiếu chỉ ~15 px; hai dòng nhỏ («…phối hợp» và «lớp thêm có thể chỉ là ảo» thuộc ⚠ ở tiêu đề trên cùng) xếp liền nhau cùng kiểu chữ nên dễ đọc thành một đoạn liền, và ⚠ nằm xa dòng chú thích của nó. (c) Có vệt «ghost» mờ dạng ngoặc hai bên dòng đầu. Không chồng, không chạm. | Thêm khoảng trống hai bên `≠`; tách hai dòng nhỏ (khoảng cách hoặc gạch ngăn), đưa dòng ⚠ lên sát tiêu đề. |
| Minor (m4) | 40–42 s, nhịp 7 | Bảy hàng + ô đỏ + ba chip + phụ đề xếp sát: ô đỏ «phòng thủ nhiều lớp» cách hàng đầu ~12 px; chip `people/technology/operations` (y≈1205–1275) cách phụ đề (y 1300) ~22 px; chữ `technology`/`operations` gần chạm viền chip (~8 px). Chip bỏ biểu tượng (production báo khác storyboard): chữ vẫn đọc rõ, biểu tượng bỏ là hợp lý vì hết chỗ. Không chồng. | Ghi nhận; nếu có thể, thu hàng 7 thêm vài chục px hoặc giảm cỡ chip. |
| Minor (m5) | 37–78 s (mặt sau) | **Bóng mờ của tranh mặt trước** (nhà/người/hàng rào, ghost hộp chữ) xuyên qua nền mặt sau: rõ nhất dưới hàng nhịp 7 (y 1100–1150), nhịp 9 (hai bóng người sau ô «ứng phó», ô vuông mờ sau dòng «nghĩa từng chữ…»), nhịp 10, 12 (hai bóng chữ nhật + một bóng ngoặc giữa hai panel). Độ đậm thấp, chữ đọc dễ, nhưng bóng người cạnh ô «ứng phó» nhịp 9 có thể bị hiểu là phần tử thật trên điện thoại. Cùng lỗi m2 đã ghi ở ds50. | Giảm độ đậm bóng ma hoặc né vùng nhãn. |
| Minor (m6) | 6,06–8,62 s; 45,1–47,85 s; 52,7–54,09 s; 68,3–70,72 s | Khoảng không lời, không phụ đề, 1,3–2,7 s, ở nhịp 2 (bảy thẻ lật), 8→9 (⚠ lớp giống nhau), 9→10, 11→12. Chủ ý để người xem đọc/xem hình; 2,5–2,7 s hơi dài trong phim 89 s, **người nghe quyết định** có hẫng không (đặc biệt 45,1–47,85 s, 2,75 s sau câu «…lớp khác bắt»). | Người nghe quyết định; có thể rút 0,5–1 s mỗi chỗ nếu hẫng. |
| Minor (tài liệu) | `storyboard.md`; `CREDITS.md`; `video/` | (a) Storyboard vẫn ghi «Chưa có VO … mọi mốc là ước lượng», ước ≈ 85 s trong khi bản thực 88,96 s; các thay đổi khi dựng (biểu tượng nhịp 3 chuyển xuống khe nhãn thay vì đặt trên cạnh khung; chip nhịp 7 bỏ biểu tượng; hình nhịp 4, 5, 9, 12, 14 nhỏ hơn thiết kế) chưa ghi vào storyboard. Cả ba thay đổi **đều chấp nhận được** (không chồng, tâm đúng, đọc rõ). (b) `CREDITS.md` tiêu đề «2026-050-ds52-…» (sai số tập). (c) `video/` chưa có `ds52` bản `words.json`/công cụ kiểm đồng bộ trong thư mục này (tôi tự so SRT với `vo.json`; không thấy lệch). | Đồng bộ storyboard với mốc thật; sửa tiêu đề CREDITS. |

### Âm thanh — BẮT BUỘC NGHE (tôi không nghe được; không khẳng định)
Mốc ASR do `vo.json` ghi (`asr_diffs`), VO sinh bằng VieNeu-TTS v3 Turbo giọng Thanh Bình:

| Nhịp | ASR nhận | Script | Ghi chú |
|---|---|---|---|
| 1 | «giương» | «Riêng» | Hook; nghe. |
| 2 | «của»; «lễ chẳng» | «Mỗi»; «lệ chặn» | Nghe «lệ chặn hết». |
| 4 | «khỏi»; «chia» | «kho»; «chìa» | Nghe «gian kho khoá», «chìa». |
| 5 | «trang»; «chống làm» | «anh»; «trống làng» | Nghe «Anh Tuần … đánh trống». |
| 6 | «bác»; «thờ» | «Bá»; «thợ» | Nghe «Cụ Bá», «thợ chèn». |
| 7 | «indep phong» | «in depth, phòng» | **`defense in depth`**: nghe trực tiếp (pronunciation.tsv hàng `ear?`). |
| 8 | «kếp con» | «Xếp các» | Nghe. |
| 10 | «games reson nành»; «phao mắt»; «vì»; «thương» | «James Reason ngành»; «pho mát»; «ví»; «thường» | **Nặng nhất tập**: nghe «James Reason», «pho mát», «ví mỗi lớp», «thường chỉ xảy ra». |
| 11 | «đại»; «phiên» | «Cái giá»; «phiền» | **Nghe «Cái giá»** (đầu câu). |
| 12 | «là người»; «rời» | «làng ở»; «dời» | Nghe «Khác với làng ở chỗ», «dời chỗ». |
| 14 | «cô báo bàn» | «cụ Bá ban» | **Nghe «cụ Bá ban cách cân mới»** (teaser). |
| 3, 9, 13, 15 | khớp (nhịp 3 chỉ «chia»/«chìa») | — | Vẫn nghe nhịp 3 (bảy nhãn) và 9 (4 thuật ngữ). |

`pronunciation.tsv` mới có 4 hàng `ear?` (defense in depth, James Reason, anh Tuần, luỹ tre), chưa có hàng cho «pho mát», «Cái giá», «cụ Bá». Còn cần nghe: tiếng **trống ba tiếng** (nhịp 5, mẫu VCSL trống khung), **tiếng mõ/log drum** nhịp 7, **tiếng «tinh»** nhịp 8, **chuông nhỏ** nhịp 10 (không hù doạ), lạch cạch bánh răng nhịp 11, giấy lật nhịp 13; nhạc đàn tranh/sáo có lấn lời không; hai quãng im dài (m6). Không clip (true peak −1,7 dBFS).

### Metadata, license
- `assets/LICENSES.md` và `CREDITS.md`: VieNeu-TTS v3 Turbo (Apache-2.0; chủ series xác nhận 2026-10-26), engine Lemo Opuscar (MIT), Alfa Slab One + Noto Serif + Noto Sans Mono + Noto Sans Math + Noto Sans Symbols 2 (SIL OFL 1.1), VCSL (CC0; đàn tranh, sáo, chiêng nhỏ, trống khung), VSCO CE log drum (CC0, ghi rõ «không phải bản thu mõ Việt Nam»), SFX giấy/gỗ/gió tổng hợp bằng mã. **Đủ cho mọi asset đã thấy**, không có tranh/nhạc/ảnh bên thứ ba khác. Chưa kiểm hash hay phiên bản thư viện mẫu; chỉ lỗi tiêu đề CREDITS (minor, bên trên).
- `publish.md` chưa có.

### Việc cần làm
1. **Nghe toàn bộ VO + bản mix (88,96 s)**, nhất nhịp **10, 14, 11, 7, 5, 12, 8, 4**, rồi 1, 2, 3, 6, 9; kiểm các âm hiệu (trống, mõ/log drum, tinh, chuông) và hai quãng im 2,5–2,75 s. Nếu có từ lõi đọc sai (đặc biệt «James Reason», «defense in depth», «Cái giá», «cụ Bá»), thu lại nhịp đó, chạy lại `build.sh` rồi QA lại. Cập nhật `pronunciation.tsv`.
2. Nếu tai nghe ổn: đổi `gates.qa` thành `passed`; cân nhắc m1–m6.
3. Xem thử trên app thật dòng nhỏ 40 px (nhịp 8, 9, 11) và chip nhịp 7.
4. Đồng bộ storyboard/CREDITS (m tài liệu).
5. Khi ds51 chốt: soát lại nhịp 1, 3, 5 của ds52 (G3). Khi `publish.md` có: kiểm mô tả, nhãn AI/TTS, dòng «làng hư cấu», nguồn S10.

### Cách kiểm
- `md5`, `ffprobe`, `ffmpeg ebur128=peak=true` và `volumedetect` trên MP4; chạy lại lệnh đếm âm tiết (311).
- So `script.vi.md` ↔ `vo.json` (14/14 nhịp), SRT ↔ `vo.json` (998/998 ký tự, mốc cue ↔ khoảng nhịp), `overlays.json` ↔ cột On-screen.
- Trích 178 frame 2 fps + dải 4–8 fps (nhịp 3, 7, 8, 13) từ MP4, **xem ở 1080×1920 đầy đủ** các nhịp 1, 2, 3 (3 khung), 4, 5, 6, 7 (2), 8, 9, 10, 12, 13, 14, outro; crop 3× góc khung nhịp 3 và dòng nhỏ nhịp 8.
- **Chưa làm**: nghe thật; đo pixel tâm từng frame (≤ 1 px; tin `layout-check.json`); xem hết mọi trạng thái giữa giây của hoạt ảnh (mẫu 2–8 fps); chạy `check-layout.mjs`.

## Sau sửa (2026-11-10) — bản MD5 `8ac701533089ee358c1e832653d1e78c`
Production sửa m1, m3, m4, m5, dựng lại (lời đọc, thời lượng 88,958 s, 24 fps, −14 LUFS không đổi; layout-check 695 khung 0 lỗi 0 tight; check-sync 0 cue lệch; extents 0 cờ). `gates.qa` vẫn **pending** chờ người nghe VO/mix (m6). Các mục QA ở trên ghi MD5 `48ad5a64…` là bản trước sửa.
- **m1 (nhịp 3):** mỗi khung vẽ bằng hai hình kín (vòng ngoài tô màu, vòng trong khoét), nên bốn góc khít. Đã xem lại frame, không còn hở/lệch.
- **m3 (nhịp 8):** dòng ⚠ «lớp thêm có thể chỉ là ảo» chuyển lên ngay dưới tiêu đề ⚠; dòng «khác loại ≠ không liên quan» cách xa hàng cảnh đối chiếu hơn. Ký hiệu ≠ vẫn là glyph Noto Sans Math (nét gạch mảnh), đọc được nhưng nhỏ — chưa đổi được.
- **m4 (nhịp 7):** tiêu đề DEFENSE IN DEPTH co còn một dòng; ô đỏ cách tiêu đề và hàng đầu ≥ 24 px, chip cách hàng 7 ≥ 24 px và cách phụ đề > 50 px; chip rộng 222 px, chữ chip 32 px (nhỏ hơn 36 px quy định) để không chạm viền; cụm trong x 183–897.
- **m5 (nhịp 7–12):** bỏ hẳn bóng mờ mặt trước trên mặt sau.
