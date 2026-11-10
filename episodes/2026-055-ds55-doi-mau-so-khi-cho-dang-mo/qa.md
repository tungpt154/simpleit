# QA — tập 55 «Đổi mẫu sổ khi chợ đang mở»

## QA lần 1 (2026-11-11) — bản MD5 `e3f12e05c392577742181c191c35a1fa`

**Kết quả: PENDING — chờ người nghe VO + mix, và chờ quyết định về M1.** Hình/kỹ thuật: **0 blocker, 1 major (M1), 9 minor**. Không đặt `passed` thay chủ kênh: tôi không nghe được âm thanh và `pronunciation.tsv` toàn `ear?`.

Người kiểm độc lập; chỉ đọc và đo, không sửa video/script. Kết quả chỉ áp dụng cho hash trên.

### Kỹ thuật (tự đo)
- MD5 khớp `render-log.json`. H.264, **1080×1920, 24 fps** (ngoại lệ Lemo; chưa xác nhận từng nền tảng), AAC 48 kHz stereo; video 85,917 s (≤ 90 s đạt).
- `ebur128`: **−14,0 LUFS**, LRA 3,1 LU, **true peak −1,7 dBFS** (không clip).
- `layout-check.json` (người dựng chạy, tham khảo): 35 cue, 0 cue > 2 dòng, 0 cue < 1,2 s, 0 chồng, 24 plaque, 0 lỗi. Lưu ý: công cụ này **không bắt** M1 (chữ trễ/thiếu).
- **Đo pixel tâm x=540**: plaque phụ đề (viền 138–941) **tâm 539,5 ở 82/86 frame 1 fps** (4 frame còn lại là khoảng lặng/chuyển cảnh không có plaque: t=33, 65, 72, 73). Khung tiêu đề (viền 138–941) **539,5 ở mọi frame có tiêu đề**. Bbox vùng hình (y 500–1285) **tâm 539,5–540 ở hầu hết frame**; ngoại lệ: nhịp 8 (42,5–50 s) **534** (−6 px, xem m2), nhịp 9 cuối (63–66 s tính theo frame 1 fps) **543,5** (+3,5 px, hàng viền đỏ, xem m2), nhịp 1 (t=2) 538. Outro: ấn đỏ + hộp giữa trục (xem frame).

### Nội dung
- **Script ↔ VO ↔ SRT**: cột VO script v1.3 (bỏ «(tiếng mõ)») + câu outro = `vo.json` = SRT, **1054/1054 ký tự khớp**. Outro «Follow kênh và ấn thích để không bỏ lỡ video mới!» **có đủ** (83,11 s, hiện cả phụ đề). Thuật ngữ (zero-downtime schema migration, expand, contract, backfill, backward compatibility, parallel change) viết đúng.
- **Chữ trên hình ↔ script**: khớp, **trừ M1**. Không có `%`, `⚠`, `✗`, `⇄`; «→» hiển thị đúng (nhịp 3 «Tên → Tên + Xóm», nhịp 10 «bỏ dở bước cuối → …»). Không có «N bước» cố định, không gọi là chuẩn; nhãn truyện «Trước hết / Rồi / Cuối cùng». Nhãn trình tự nhịp 8 trong script ghi **hạng B** [S8][S10][S11][S15] (đạt); trên màn hình nhịp 8 chỉ có tên bước + `parallel change`, không khẳng định chuẩn. Không con số mẻ/thời gian. Không tên thật, không PII, không terminal/tab.
- **Mẫu phiếu ds22 (nhịp 3, t=8–10)**: hai mẫu cạnh nhau, mẫu cũ có nhãn chữ **SẮP BỎ**, không con dấu. Đạt.
- **Nhịp 8**: `expand` bao hai bước đầu, `contract` bao hai bước cuối (ngừng ghi cũ + bỏ cũ), khớp script.
- **Nhịp 9** (49,72–56,41 s; 27 từ/6,7 s): chữ trên hình đi cùng lời (tiêu đề «backward compatibility = tương thích ngược» → «bản cũ và bản mới cùng chạy» → «bước bỏ cuối: chỉ khi bản cũ đã hết»). Chip cuối hiện ~53–56 s ≈ **3 s** cho 6 từ: đủ. Hàng 6 viền đỏ, mũi tên «bản cũ» đứt nét, chấm đỏ: đúng ý (bản cũ không còn chạm sổ).
- **Nhịp 11**: dòng nhỏ «thêm cột có DEFAULT không-volatile: không chép lại table, nên nhanh (PostgreSQL 11 trở lên)» hiện ~3,5 s (4 dòng, ~17 từ) và «tuỳ lệnh, tuỳ hệ thống»: đọc kịp nhưng sát (m4). Nội dung khớp script/fact-check (không viết «luôn nhanh»).
- **Nhịp 12 vs «ô cũ»**: cuốn sổ cuối có «Tên | Xóm». Ở nhịp 5 bước «bỏ ô cũ» gạch ô **bên trái chưa gắn nhãn** (ô tên cũ) rồi nhịp 12 lại có «Tên». Người xem có thể hỏi «ô Tên bị bỏ rồi sao còn?». Vì nhịp 3 ghi «Tên → Tên + Xóm» và nhịp 4 «ô Tên giữ nguyên», tôi đánh giá **không sai sự thật nhưng hơi mơ hồ** (m5, gốc ở script: «ô cũ» không được gắn nhãn).
- **Nhãn opinion**: nhịp 12 là câu kết series (OPINION trong script, đúng kỹ thuật); không kể trải nghiệm cá nhân. Luật 9: không có nội dung tấn công. Đạt.
- **Mô tả/TTS/«làng hư cấu»**: chưa có `publish.md` (để `publisher-prep`). Trong video outro có «Làng Đình Sinh là làng hư cấu / Giọng đọc được tạo bằng TTS» + ấn đỏ giữa trục. Đạt.
- **Teaser nhịp 13 (77,95–83 s)**: bốn quầy (2 cũ trắng, 2 mới xanh–vàng), mỗi quầy **một tấm biển phủ vải** (vải trắng rũ, mép răng cưa, không chữ), người đưa tin cầm thư đứng ở giữa dưới; **không công tắc, không vén vải**. Khớp ds56 nhịp 1 theo TREATMENT/storyboard (ds56 đã có qa riêng). Tiêu đề «Tập sau: Công tắc ở quầy bà Hai» đúng script. Biển phủ vải không để lộ chữ «bán chịu xóm khác» (lời đọc nói; hình chỉ gợi): chấp nhận, ghi nhận.
- **Hook (0–3 s)**: tiêu đề «Thêm một ô · không đóng chợ được» + ông Lành cạnh sổ có ô nét đứt, quầy phía sau bán: hiểu được khi tắt tiếng. Đạt.
- **Liên tục với ds54** (so frame ds54 t=17, 73): cùng dãy quầy cũ (trắng, mái gạch chéo) / mới (xanh–vàng), cùng ông Lành, sổ có ô nét đứt, cùng bà đen–nón. Khác: nhịp 3 ds55 **không có «người chỉ lối ở đầu chợ»** như ghi chú visual (m7).

### Lỗi và phát hiện

**Blocker: 0.**

| Mức | Khoảng | Phát hiện | Đề xuất |
|---|---|---|---|
| **Major (M1)** | nhịp 5, ~20,9–23,1 s và ~26,3–27,9 s | **Chữ trên hình trễ so với lời và hình, và hai dòng chữ trong script không bao giờ hiện.** (a) Khi lời nói «Quầy mới ghi cả hai ô» (20,91 s) và hình đã vẽ bà ghi vào hai ô, tiêu đề vẫn là «Trước hết: thêm ô mới» (bước 1) đến ~23 s. (b) `overlays.json` có hai dòng nhỏ `small`: «Rồi: quầy mới ghi cả hai ô» và «Cuối cùng: bỏ ô cũ» — **không xuất hiện ở frame nào** (đã xem 22,0 / 26,0 / 27,2 s và dải 4 fps 20,5–28,5 s; vùng dưới dải icon trống). Hệ quả: cột on-screen script nhịp 5 không khớp từng chữ (thiếu 2/6 nhãn), và «Cuối cùng» (bước bỏ) chỉ nằm ở lời đọc. Không sai nội dung, nhưng vi phạm «chữ khớp script». | Người dựng bật lại 2 dòng `small` (hoặc đổi tiêu đề chunk 1 thành «Rồi: quầy mới ghi cả hai ô»), render lại, QA lại nhịp 5. |
| Minor m1 | 0–3 s (nhịp 1); 11–14 s (nhịp 3b) | Nhân vật chồng nhau: nhịp 1 đầu/mũ ông Lành che thân bà bán hàng giữa quầy (xếp lớp, đọc được); nhịp 3b đám đông 6 người chen sát, người nón thứ 3 chạm áo bà đen đầu tiên. Nhịp 3c: tay chỉ của người ngoài chạm sát má người bên trong (mỗi bên). Biển «Đóng chợ» (nhịp 3b): hai nét X **cắt qua chữ «Đóng chợ»** — chữ vẫn đọc được, đúng ý «bị gạch bỏ», X tràn ra ngoài viền biển ~14 px. Không bị đọc nhầm thành «được». | Nới 6–10 px giữa người; có thể giảm độ đè của X lên chữ. |
| Minor m2 | 42,5–50 s (nhịp 8); 63–66 s (nhịp 9) | Tâm bbox hình nhịp 8 là **534** (−6 px: cột bước + nhãn `expand`/`contract` lệch trái, hàng đầu «thêm ô mới» **không có nhãn chữ** trong khi 5 hàng còn lại có); nhịp 9 hàng viền đỏ tâm 543,5 (+3,5 px). Lệch hình, không lệch plaque/tiêu đề. Luật 10 yêu cầu ≤ 1 px cho cụm hình chính; chưa ghi lệch có chủ ý trong storyboard. | Căn lại cụm theo x=540 hoặc ghi lệch có chủ ý. |
| Minor m3 | 5 chunk (24,5 s; ~26,25 s; ~28,5 s...) | Chuyển giữa phase của nhịp 5: có 1–2 frame (0,25–0,5 s) chỉ còn tiêu đề trên nền trống (và một frame hình tan thành hạt ~26 s); nhịp 4 ~14,5–16 s chưa có tiêu đề; nhịp 8 40,4–42 s nền trống. Không nhấp nháy mạnh. Nhịp 11→12 (74,2–75 s): cartouche đỏ **mờ vào–ra–vào** (~0,8 s), nhẹ. Ở 27,2 s một nét mảnh đen cắt qua nón của người ở quầy (nhịp 5, bước ngừng ghi). | Ghi nhận; xem trên điện thoại. |
| Minor m4 | nhịp 6, 8, 9, 10, 11 | **Chữ phụ 34–40 px, dưới mức 44 px** của `docs/05`: nhãn `expand`/`contract`/bước (~40), «còn gọi parallel change» (~34), «ví dụ PostgreSQL», 4 dòng DEFAULT (~38), «tuỳ lệnh, tuỳ hệ thống» (~38), tiêu đề cột «bản cũ/bản mới» (~36). Tiêu đề chính 52–64 px và phụ đề ~46 px (đạt). **Người dựng báo plaque 50–56 px: đúng với tiêu đề 52** (đo bằng mắt, không đo ký tự). Mọi chữ nhỏ đều lặp lại lời đọc/phụ đề. | Chấp nhận; nâng ≥ 44 nếu nới được. Xem trên app thật. |
| Minor m5 | nhịp 5 (t≈26–28) → nhịp 12 | Ô «cũ» bị gạch (bên trái, không nhãn) rồi cuối truyện sổ vẫn có «Tên | Xóm»: mơ hồ nhẹ (xem trên). | Gắn nhãn ô cũ hoặc ghi chú trong mô tả. |
| Minor m6 | 78–83 s (nhịp 13) | Tay cầm thư của người đưa tin gần chạm cân/váy bà ở quầy mới bên phải (~5–10 px). Biển phủ vải đúng yêu cầu, chân biển chạm mái quầy (do gắn). Không chữ nào bị che. | Nới nhẹ. |
| Minor m7 | nhịp 3 | Thiếu «người chỉ lối ở đầu chợ» so với ghi chú visual (liên tục ds54). | Chấp nhận hoặc thêm. |
| Minor m8 | toàn phim | 24 fps (ngoại lệ Lemo). Đã gặp ở ds53: **vòng nét chạm viền, gạch chéo đọc nhầm, dải hoạ tiết vỡ trước outro — không tái diễn** (dải dưới nguyên vẹn ở 82–83 s; chuyển 11→12 và 12→13 là hoà tan sạch). | Thử đăng nháp. |
| Minor m9 | nhịp 8 hàng 6 / nhịp 9 hàng 6 / nhịp 10 dải 6 ô / nhịp 13 | **Soi phóng đại nét hở `carve()`** (crop ≥ 1,5×): cột 6 nhịp 8, bảng 6 hàng nhịp 9, dải 6 ô nhịp 10, biển phủ vải nhịp 13: **các nét đóng kín, không hở góc, không vòng chạm viền**. Hộp chữ nhật đỏ hàng 6 nhịp 9 cắt qua thanh sổ xanh (ý đồ). Không có lỗi. | — |

### Các mục người dựng "chưa xem" — kết quả
- Chuyển cảnh lật 11→12: hoà tan sạch (m3 về cartouche).
- Chunk 5b nét hỏi: thuộc nhịp 10 (dải 6 ô, ô thứ 6 nét đứt + dấu hỏi) — đóng kín, đọc được; không có nét hỏi trong nhịp 5.
- Nhịp 9b hàng 4–5 sáng dần: hàng 4–5 hiện đủ mũi tên xanh, không vỡ; không lỗi.
- Khung cuối nhịp 12 ở mp4 cuối: đủ cartouche, ba nhân vật, «Tên | Xóm», ấn đỏ; tâm 539,5.
- Nhịp 3b: X + «Đóng chợ» (m1).

### Âm thanh — BẮT BUỘC NGHE (tôi không nghe được)
Chưa ai nghe VO/mix; `pronunciation.tsv` 7 hàng `ear?`. Cần nghe: **«xóm»** (có thể nghe «sóm»; nhịp 2, 3, 4, 13), **«cụ Bá bảo»** (ds53 ASR nghe «bạo»), **zero-downtime schema migration** (nhịp 7), **expand / contract / backfill** (nhịp 8), **backward compatibility** (nhịp 9), **«Khác với làng»** (đồng âm lỗi/lối nếu có), ngắt câu nhịp 5 và 8 (dày), log drum thay mõ nhịp 7, nhạc nền có lấn lời không, các khoảng lặng (14,2–14,5; 40–41; 72–74 s). Loudness −14 LUFS, không clip (đã đo).

### Metadata, license
`assets/LICENSES.md` và `CREDITS.md`: VieNeu-TTS v3 Turbo (Apache-2.0, chủ series xác nhận 2026-10-26), Lemo (MIT), Alfa Slab One + Noto (SIL OFL), VCSL/VSCO CE (CC0), SFX tổng hợp. Đủ. `publish.md` chưa có: khi có, kiểm dòng TTS, «làng hư cấu», ghim S1 `/docs/18/` hoặc S12 làm link hạng A (N3 fact-check).

### Việc cần làm
1. Người dựng xử lý M1 (nhịp 5), cân nhắc m2; render lại, QA lại nhịp 5.
2. Chủ kênh nghe VO + mix (danh sách trên), điền `pronunciation.tsv`.
3. Nếu nghe ổn và M1 xong: `gates.qa` → `passed`.

### Cách kiểm
`md5`, `ffprobe`, `ffmpeg ebur128=peak=true`; so script ↔ `vo.json` ↔ SRT; trích 86 frame 1 fps + dải 4 fps nhịp 5 + dải 5 fps 11→12; đo pixel tâm plaque/tiêu đề/bbox hình bằng PIL; crop phóng đại nhịp 3, 4, 5, 8, 9, 10, 11, 13; so ds54 (3 frame). **Chưa làm**: nghe; xem từng frame 24 fps; đo ≤ 1 px riêng từng cụm.
