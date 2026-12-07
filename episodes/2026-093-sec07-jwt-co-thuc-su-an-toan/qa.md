# QA — SEC-07 JWT có thực sự an toàn? (render 2026-12-07, 70,50 s, 30 fps, security-xray)

- **Người kiểm:** qa-reviewer độc lập. Chỉ đo và xem trên `exports/sec07-jwt-co-thuc-su-an-toan.vi.mp4`, `subtitles_vi.srt`, `poster.jpg`; không sửa video/nội dung.
- **Phương pháp:** ffprobe/ffmpeg (ebur128 peak=true, silencedetect), trích 141 khung 2 fps ở 1080×1920 + khung 10 fps/30 fps theo vùng để đo thời gian hiện của từng mảnh chữ, 13 khung giữa các lần quét chuyển cảnh, xem bằng mắt đầu/giữa/cuối mọi nhịp (B1, B2a–c, B3a–b, B4a–b, B5, B6, B7a–b, B8a–b, B9a–b, outro), crop phóng 2–4 lần các chỗ nghi chồng, đo mực (ink bbox) bằng PIL/numpy trên chính khung mp4, đo tương phản WCAG trên khung, đối chiếu SRT với `vo.json`/`words.json`/script v1.1, cross-correlation giữa mix và `vo.vi.wav`. Không dùng số của producer.

## KẾT LUẬN VÒNG 1 (đã thay thế bởi mục "QA delta" cuối file): KHÔNG ĐẠT (0 blocker, 1 major, 10 minor)

Một major, thuộc loại hiển thị (nhãn tách ví dụ của kênh khỏi nguồn OWASP hiện quá ngắn), không phải lỗi nội dung kỹ thuật. Nội dung, token/code, hedge, nhãn OPINION, kỹ thuật video/âm thanh, căn giữa x=540, phụ đề đều đạt. Sửa M1 rồi chạy QA delta (chỉ B3b, 22,5–24,7 s). `status.yaml: gates.qa = failed`.

---

## Lỗi

### MAJOR

| # | Thời điểm | Lỗi | Bằng chứng | Cách sửa đề xuất |
|---|---|---|---|---|
| M1 (= fact-check d1) | 22,7–24,7 s (B3b) | **Nhãn bắt buộc "Ví dụ của kênh: mật khẩu" hiện quá ngắn và đến sau.** Thứ tự trên hình: `✗ password` vào 22,70; `Nguồn: OWASP JWT Cheat Sheet` vào 23,0 (ngay dưới ô password); `Ví dụ của kênh: mật khẩu` (tấm riêng cách 85 px bên dưới) chỉ vào 23,53. Chữ đặc đến 24,40, bị quét 24,36–24,67 ⇒ **0,87 s đặc, 1,17 s cả quét** (nhãn 5 từ cần ≥ 1,5 s theo 0,3 s/từ; docs/04 tối thiểu 1,2 s). Trước đó người xem đã thấy `password` nằm sát dòng nguồn OWASP ≥ 0,5 s và không có gì tách khỏi OWASP. Đây là nhãn m2 của fact-check (ví dụ của kênh, không thuộc S5) nên là nhãn bắt buộc (luật 3). Cùng loại với M4a của SEC-06 (nhãn bắt buộc 0,9 s = major). | Đo pixel 30 khung/s vùng y 985–1070: first 23,53, last 24,67. Khung 23,5/24,0 crop 2× (ô `✗ password` → nguồn → tấm "Ví dụ của kênh" ngăn cách bởi khoảng trống 85 px). Tương phản chữ nhãn 9,9:1 (đạt) nhưng tấm nền đen tuyền nhạt hơn nội dung chính. | Cho `ex_channel` vào cùng lúc `✗ password` (≈ 22,7) và giữ đến hết nhịp (≥ 1,7 s); hoặc đặt ngay dưới ô password, đẩy dòng nguồn xuống dưới nó (đúng đề xuất d1 của fact-checker). Nếu chủ kênh chấp nhận 1,17 s thì hạ xuống minor, nhưng nên sửa vì chỉ cần đổi mốc vào. |

### MINOR

| # | Thời điểm | Lỗi | Cách sửa đề xuất |
|---|---|---|---|
| m1 | 52,70–55,57 s (B8a) | `still_valid` "Chưa hết hạn → vẫn dùng được, nếu server không lưu thêm gì" (56 ký tự, 14 từ) hiện **2,9 s** (quy tắc ký tự ÷ 4,5 + 1,5 ⇒ 14 s; 0,3 s/từ ⇒ 4,2 s). Mất khỏi hình lúc 55,57 trong khi VO nói "vẫn dùng được" đến ≈ 55,94. Chữ này mang hedge "nếu server không lưu thêm gì" nhưng phụ đề cùng lúc có "Nếu máy chủ không lưu / thêm gì thì token chưa hết hạn vẫn dùng được" nên không mất thông tin với người tắt tiếng. Đọc gấp ≈ 4,8 từ/s. | Giữ đến 56,0; hoặc rút còn "Chưa hết hạn → vẫn dùng được" (hedge nằm ở phụ đề), hoặc dùng phương án `--gap-before` đã ghi ở storyboard. |
| m2 | 21,0–24,4 s (B3b) | `owasp_rule` "Theo OWASP: đừng đưa thông tin nhạy cảm vào payload" (52 ký tự, 12 từ) hiện **3,4 s** (cần 13 s theo quy tắc ký tự; 3,6 s theo 0,3 s/từ). Đọc được ở tốc độ ≈ 3,5 từ/s vì cùng nội dung với VO và phụ đề; đánh giá: đọc kịp nhưng sát. | Chấp nhận, hoặc kéo vào sớm ≈ 0,5 s (VO "Theo OWASP" bắt đầu 20,98; chữ hiện đặc từ 21,0). |
| m3 | 19,5–21,0 s (B3a) | `payload_read` "Ai cầm token cũng đọc được payload" (8 từ) chỉ hiện ≈ **1,4 s** (cần 2,4 s theo 0,3 s/từ) và vào chậm hơn VO ≈ 1,0 s (VO "Nên ai cầm token" từ 18,52; chữ vào 19,53, ra 21,0, từ ngữ dòng 2 chỉ còn "payload" ở dòng riêng). Lặp lại điều VO vừa nói, nên không mất thông tin. | Vào ≈ 18,9 (cùng lúc thẻ JSON nở). Chữ "payload" đơn độc ở dòng 2 (khung 20,5 s): thu dòng cho vừa 1 dòng hoặc ngắt "…đọc được / payload" cân hơn. |
| m4 | 30,40–31,87 s (B4b) | Tem `✗ verify: False` hiện **1,47 s tính cả quét**, đặc 30,40–31,54 = **1,14 s** (< 1,5 s mục tiêu của style, < 1,2 s docs/04 nếu chỉ tính đặc). `Kết quả thật từ demo` 30,70–31,87 = 1,17 s. VO nói "báo sai" 30,5–31,3 cùng lúc nên tem ăn khớp lời; BUILD-NOTES đã ghi trước. | Chấp nhận (phán xét trùng VO, có `✗` + chữ + khung đứt); hoặc dời tem sớm 0,2 s (≈ 30,2, nhưng khi đó chạm lời "báo sai" 30,56) hoặc làm quét B4→B5 muộn hơn 0,3 s (phải dựng lại TTS). |
| m5 | 41,63–43,43 s (B6) | `no_pick` "Không để token tự chọn (alg)" 1,8 s; `src_rfc` "Nguồn: RFC 8725" 1,2 s; `✗` cạnh mũi tên chỉ hiện **1,3 s** (42,10–43,43) trong khi mũi tên lên (token → danh sách server) đã hiện trước đó ≈ 1,8 s mà chưa có `✗` (khung 41,5 s), nên trong 1,8 s đó hình có thể đọc ngược ý "token quyết định". `✗` đứng cạnh mũi tên chứ không gạch ngang mũi tên như storyboard ("mũi tên bị gạch ✗"). | Cho `✗` vào cùng lúc mũi tên (≈ 40,3); gạch chéo lên chính mũi tên. |
| m6 | 29,32–29,44 → 28,68 s; 15,11; 58,35 (SRT) | Phụ đề lệch lời: cụm 14 "Đổi 1 ký tự thôi là bước kiểm tra báo sai." hiện từ 28,68 trong khi "Đổi" nói ở ≈ 29,44 (**sớm 0,76 s**, và cụm 13 "…chưa bị sửa." kết thúc 28,68, tức tắt **0,64 s trước khi** "sửa" đọc xong); cụm 8 và cụm 26 sớm 0,51 s. Còn lại ≤ 0,5 s. 29 cụm, ngắn nhất 1,61 s, tốc độ tối đa 23,4 ký tự/s (cụm 2 "Trông như chuỗi ngẫu nhiên, nhưng phần giữa chỉ cần", 2,18 s). Đã được BUILD-NOTES báo. Đánh giá: không gây hiểu sai, chấp nhận. | Nếu dựng lại: ngắt cụm 13/14 theo lời ("mà cho biết nội dung chưa bị sửa. Đổi 1 ký tự" không cần vì quy tắc ≥ 1,5 s). |
| m7 | 29,6–31,0 s; 38,5–41,6 s | Không còn chữ vật nào đè lên chữ, nhưng khoảng cách giữa các khối nhỏ ở B4: `sig_role` đáy y≈505 → đỉnh thẻ A y=520 (**15 px**); nhãn `payload gốc` đỉnh ≈ 538, cách viền thẻ ≈ 17 px; đáy thẻ B y=1121 → `Kết quả thật từ demo` đỉnh y=1135 (**14 px**). Khung đứt nét quanh ký tự đã sửa (`A`, x≈412–440, 31–32 s) **chạm lề phải của `d` và lề trái của `I`** (crop 4×): không che nét chữ nhưng sát. | Giãn dọc ≥ 24 px giữa các khối B4; khung ký tự đã sửa hẹp hơn 4 px mỗi bên. |
| m8 | tương phản | Đo trên khung mp4: chữ chính 13–17:1; nhãn phụ (`Ví dụ giả định`, nguồn, `demo: chỉ kiểm…`) 8,7–9,4:1; dải header/payload/signature 12,1/9,7/9,2:1, chữ cam khối payload B4 8,9:1; nhãn TTS 9,7:1; tem True 12,9:1. **Dưới 7:1:** chữ đỏ tem False **5,7:1** (fill (246,129,119) trên nền tem (45,39,51); BUILD-NOTES ghi ≈ 7:1 nhưng chưa đo); thẻ `JWT mã hoá (JWE): ngoài phạm vi` 5,6:1 (cố ý làm mờ); `phần đầu`/`chữ ký` và hai khối header/signature bị mờ 30% ở B2b–c (11,4–18,2 s) **3,1:1**; `STANDBY` 3,1:1 lúc tắt dần (outro). Tem False vẫn có `✗` + chữ "False" + viền nên không dựa vào màu. | Đỏ tem sáng thêm (≥ (255,150,140)) hoặc nền tem tối hơn để ≥ 7:1; B2 mờ 30% → 45–50% nếu muốn nhãn còn đọc. |
| m9 | 6,13–6,47; 31,53–31,87; 37,67; 51,47 | Khung chuyển cảnh: đường quét đi qua chữ, chữ cũ bị cắt đột ngột khi đường quét ra mép (khoảng 31,83→31,87: trung bình độ sáng nhảy 11,9/255 trong 1 khung, lớn nhất toàn phim). Không nhấp nháy: nền tối (độ sáng 7–36/255), mỗi lần chỉ 1 sự kiện, ≥ 6 s giữa hai lần; không có nháy trắng. Đây là minor kỹ thuật dựng, không ảnh hưởng gate. | Làm mờ dần phần cũ trong 2 khung cuối của quét. |
| m10 | 8,6–18,2 s (B2) | Bố cục B2 trống ½ dưới (từ y≈740 đến phụ đề) và ba khối nằm cao; hai dấu chấm giữa khối nằm thấp hơn tâm khối 17 px (y≈537 so với 520), đúng ý "dấu chấm" nhưng nhìn lệch. Không phải lỗi quy phạm. | Tuỳ chọn: dấu chấm lên giữa khối. |
| m11 | 56–59 s (B8b) | `thẻ ghi` thả từ mốc `đăng xuất` xuống ô `danh sách thu hồi` (storyboard) không nhìn thấy ở 56,3/57,0/57,5/58,0 s; đoạn thanh sau `đăng xuất` chuyển nét đứt (fact-check d2) và không có chú giải. Thanh đứt không ngụ ý hơn VO ("thêm danh sách thu hồi cũng được") nhưng cũng không giải thích. | Chú giải "bị từ chối" 2–3 chữ, hoặc bỏ nét đứt (đề xuất cũ của fact-check). |

### Mở / ghi nhận (không tính vào gate)
- **fps 30** (style security-xray, STYLE.md §5); `docs/04` chưa xác nhận fps theo nền tảng. Ghi là ngoại lệ so với dark-keynote 24.
- Cỡ chữ nhãn phụ ≈ 28–30 px (nguồn, nhãn nhỏ), `✓`/`✗` ≈ 25–30 px, dưới mức docs/04 (nội dung ≥ 44 px, code ≥ 36 px) trong khung 720 px đối xứng. Code 34 px (< 36). Đã ghi ở BUILD-NOTES/storyboard "chrome ≥ 30 px"; chờ chủ kênh duyệt.
- Tấm soi B9a và B1 khi camera đẩy 2,8% rộng 170–910 (chữ token 312–768 vẫn trong 180–900); đúng ghi chú storyboard ("B9a token rộng").
- Chưa có `publish.md`. Nháp storyboard có câu "Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS)" ✓; series này không phải Đình Sinh nên không cần dòng "làng hư cấu".
- `pronunciation.tsv`: `JWT → jay double-u tee`, `OWASP → oh wasp` đều `ear?`.

---

## Checklist

### Nội dung
- [x] **Chữ/code/số trên hình khớp script đã pass và fact-check Delta:** token 7 dòng khớp từng ký tự `output.txt` dòng [1] (so với `onscreen.json` và khung 0,5 s); JSON `{"sub": "42", "role": "user", "exp": 2000000000}`; payload B4 3 dòng khớp (`eyJzdWIiOiAiNDIiLCAicm` / `9sZSI6ICJ1c2VyIiwgImV` / `4cCI6IDIwMDAwMDAwMDB9`), thẻ B đổi đúng 1 ký tự (chỉ số 5, `W`→`A`); `verify: True` / `verify: False`; 9 dòng code `verify` khớp storyboard (dòng dài nhất 27 ký tự, lệ thuộc `snippet.py`); `Nguồn: RFC 8725`, `Theo RFC 7519: đều là tuỳ chọn (OPTIONAL)`, `HS256` + nhãn `ví dụ`, `"alg": "HS256"`, `exp/iss/aud` + `hết hạn/bên cấp/bên nhận`, mốc `token phát/đăng xuất/hết hạn`, `danh sách thu hồi`, `Nguồn: OWASP`, `Chữ ký: nội dung chưa bị sửa, không phải nội dung bị giấu`, `Theo mình: kiểm xong rồi mới tin`. d1 → M1; d2 → m11.
- [x] **Phụ đề khớp lời đọc:** SRT 29 cụm ghép lại = đúng văn bản 10 nhịp `vo.json` (kể cả outro), thay `ba phần→3 phần`, `một ký tự→1 ký tự` (NFC, khớp từng từ); VO 9 nhịp của `vo.json` = cột VO script v1.1 từng ký tự. Số bằng chữ số; `JWT`, `OWASP`, `token`, `Python` giữ Latin; không lộ `jay double-u tee`/`oh wasp` lên hình.
- [~] **Giọng TTS:** không nghe được; xem danh sách nghe ở mục "Phát âm". Đo được: mix khớp `vo.vi.wav` (lệch 0,06 ms), lời không bị cắt (đuôi lời có mặt ở mọi nhịp).
- [~] **Mô tả TTS / "làng hư cấu":** chưa có `publish.md`; nháp storyboard có dòng TTS; N/A "làng hư cấu".
- [x] **Nhãn opinion/experience:** "Theo mình" có trong VO (64,5 s) và trên hình (khung đứt nét hổ phách, 64,43–67,27 s ≈ 2,9 s). Hedge "Theo OWASP", "Theo chuẩn, chúng là tuỳ chọn", "ứng dụng yêu cầu", "nếu máy chủ không lưu thêm gì" còn đủ trong VO/SRT. Không có EXPERIENCE.
- [x] **PII/nhạy cảm:** token/khoá giả; `Ví dụ giả định` có trên mọi khung có token (kiểm 141 khung: chỉ thiếu ở 68–70 s lúc tắt dần, không còn token); `fake-lab-key-` không có trong `strings.vi.json`, `onscreen.json`, `timeline.json`, `film.js`, SRT, và không thấy ở khung nào; ô `password` không có giá trị; không alg=none, không thư viện/CVE/tên công ty; không chip mã tập; không terminal/tab trình duyệt.
- [x] **Nhãn TTS-AI cuối:** `Giọng đọc tạo bằng TTS (AI)` 67,5–70,4 s (tâm 540,0; y 1265–1296; cách tấm phụ đề y 1320 là 24 px).
- [x] **Outro cố định:** SRT cue 29 (66,84–70,14) và khung 67,5 s: "Follow kênh và ấn thích / để không bỏ lỡ video mới!" đúng nguyên văn.

### Kỹ thuật (đo trên mp4)
- [x] **Container/codec:** H.264 High (level 5.0), **1080×1920**, `yuv420p`, `color_range=tv`, bt709 (space/trc/primaries), **30/1 fps** (2115 khung = 70,50 s, CFR), AAC-LC 48 kHz stereo (≈ 189 kb/s). Không có lỗi `yuvj444p` (bài học SEC-05). Nền khung: (8–12, 13–22, 19–33) ≈ thiết kế #080F1A có gradient; poster nền (14,23,32) vs mp4 (11,21,32): sai khác ≈ 3 mức (JPEG), cùng range.
- [x] **Thời lượng:** video = audio = **70,500 s**; VO hết 66,24 s (≤ 82), outro 66,84–69,64, tổng 70,5 s (≤ 88; tối đa 100). Đuôi im 69,56–70,5 s (0,94 s, đúng 0,8 s "STANDBY" + đệm).
- [x] **moov ở đầu file:** `moov` offset 40 trước `mdat` (faststart ✓). File 40,8 MB.
- [x] **Âm lượng (ebur128 trên AAC):** **−14,0 LUFS** integrated, LRA 2,8 LU, **true peak −2,0 dBTP** (≤ −1,5). Không clip.
- [x] **Khoảng lặng/lời không bị cắt:** silencedetect −40 dB/0,25 s chỉ báo đuôi 69,56–70,5 s (khe 0,3 s giữa các nhịp được nhạc/foley/quét lấp, nên không im tuyệt đối; xem ghi chú nhạc dưới). Cross-correlation mix↔`vo.vi.wav` lag −0,06 ms; tail từng nhịp có mức lời.
- [~] **Nhạc không lấn lời:** trong khoảng có lời, nhạc/foley thấp (≈ −31 dB RMS ở đuôi lời so với lời); **nhưng trong 9 khe nối nhịp (6,16/18,22/24,36/31,54/37,36/43,10/51,16/61,14/66,24) mức RMS khối 100 ms của tiếng quét/whoosh/nhạc ≈ −11…−13 dBFS, cao hơn lời trung bình (−14,3 dB, trung vị khối có lời) khoảng 2–3 dB, tối đa −4,8 dBFS** (khối quanh 24,36–24,6 s) → cần người nghe xem có "giật/chói" không (xem mục Phát âm số 8). Tem False có "thump khô" và nhạc về hum 30,2–31,6 s (như storyboard): chưa nghe.
- [x] **SRT:** khớp `vo.json` (xem trên); ≤ 2 dòng × ≤ 27 ký tự; ngắn nhất 1,61 s; lệch so với từ ≤ 0,76 s (m6).

### Khả năng xem
- [x] **Safe zone / khung:** chữ nội dung nằm trong x 180–900 (đo: chrome 455–624, tag 326–754, legend 254–825, tấm soi 180–899, thẻ JSON 300–779, note 326–753, thẻ B4 210–869, code 226–853, ba thẻ B7 180–899, B8 trục 253–826, ghi chú B8 197–882, ý kiến B9 190–889, TTS 313–766), y 262–1297 (nội dung) và phụ đề đáy y ≤ 1439. Ngoại lệ ghi sẵn: camera đẩy B1/B9a (viền tấm 170–910, chữ trong khung).
- [x] **Phụ đề:** ≤ 2 dòng × 30 ký tự (tối đa 27), đáy y=1440, tấm đen rộng ≤ 585 px; tâm mực chữ **539,5–540,5** ở mọi khung (128 khung có phụ đề; 4 khung ngoại lệ là lúc quét/trượt, 6,0/15,0/18,0/51,0 s, đo nhiễu do đường quét/cú trượt thẻ JWE, đã xem bằng mắt).
- [~] **Không chồng chữ/vật ngoài ý đồ:** không thấy chữ đè chữ hay vật đè chữ ở khung nào đã xem (kể cả crop 3–4× B3b, B4, B6, B8). Chỉ có: hai khoảng cách sát ở B4 và khung ký tự đã sửa chạm hai chữ liền kề (m7); đường quét đi qua chữ lúc chuyển cảnh (ý đồ, ≤ 0,5 s). Không có hình 3D nên không có vật ẩn dưới công cụ layout.
- [x] **Căn giữa x=540 (đo mực trên khung mp4):** chrome 540,0 (`SCANNING/REVIEW/VERIFY` 455–624…); tag `Ví dụ giả định` 540,0–540,5; legend 540,0; tấm soi 540,0; hộp JSON 540,0; note 540,0; ba khối B2 (220–859) 540,0; caption B2 540,0; thẻ JWE 540,0; B3 JSON/owasp/pw/src/ex 540,0; B4 sig_role/thẻ 540,0; code panel 540,0; B6 ô server/token/rule/no_pick/src 540,0–540,5; B7 ba thẻ 540,0, `app_req` 540,0, luật 540,0; B8 trục/ghi chú/ô thu hồi/nguồn 540,0; B9 sum/opinion 540,0; outro `STANDBY` 539,5, TTS 540,0; phụ đề 539,5–540,5. **Chỗ lệch có chủ ý đúng như ghi:** B2 tên `phần đầu/phần nội dung/chữ ký` ink 252–804 ⇒ **528,5** (mỗi tên căn tâm khối: 315/535/760, ba khối đối xứng quanh 540); B8 nhãn mốc `token phát/đăng xuất/hết hạn` ink 196–860 ⇒ **528,5** (căn theo mốc 270/540/810); B9a/B1 tấm soi + camera đẩy 2,8% rộng 170–910 tâm 540,0 (chữ token 312–768). Không có lệch ngoài ghi chú. (Ghi chú: lệnh nói 526/528, đo thực tế cả hai 528,5.)
- [x] **Hook 0–3 s (tắt tiếng):** từ khung 0: `SCANNING`, `Ví dụ giả định: token và khoá giả`, legend `header payload signature`, token 7 dòng ba màu trọn trong tấm soi, hộp khoanh payload, mũi tên, thẻ JSON `{"sub": "42", "role": "user", "exp": 2000000000}`, `Chỉ đổi dạng (base64url), không cần khoá`, phụ đề "Đây là một JWT." Người xem tắt tiếng hiểu: "token này đọc ra được mà không cần khoá". Không cận cảnh cắt chữ.
- [x] **Không nhấp nháy:** xem m9 (không có đảo chiều sáng > 12/255 trong < 1 s; không flash trắng).
- [~] **Thời gian đọc:** xem M1 và m1–m5 (các nhãn dài/nguồn). Phụ đề đủ 1,61–3,4 s mỗi cụm.

### Phát âm tiếng Anh — DANH SÁCH NGHE (KHÔNG chặn gate; tôi không nghe được audio, ASR-en không đáng tin: `pronunciation.tsv` đều `ear?`)
Mốc giây theo `words.json` (Whisper-vi) và SRT; nghe trên mp4 xuất ra.

| Ưu tiên | Từ (cột tts) | Mốc | Nghe gì |
|---|---|---|---|
| 1 | **OWASP** ("oh wasp") nhịp 3 | từ ≈ 21,08–21,72 s ("Theo OWASP, cách đơn giản nhất…"; cụm SRT 20,64–22,44) | ASR-en nghe ra `OWASD`; có ra "ô-oát-xp"/"oh wasp" hay "ô-oát"? Có dính "Theo" không? Lưu ý: lệnh nói ≈ 19–21 s, thực đo là ≈ 21,1 s |
| 2 | **OWASP** nhịp 8 | ≈ 57,7–58,7 s ("nhưng theo OWASP, khi đó phiên…"; cụm SRT 55,94–58,35 và 58,35–61,44); ASR-vi nghe ra "OWAS" | Như trên; kiểm "khi đó" không bị nuốt sau OWASP (ngắt dấu phẩy) |
| 3 | **JWT** ("jay double-u tee") nhịp 1 | 0,56–1,58 s (ASR nghe cả "JWT," tới 1,58 s: dài ≈ 1,0 s, ngắt ≈ 0,44 s trước "Trông") | Có nghe đúng 3 chữ "jay – đáp-bờ-liu – ti" không; nhịp "Đây là một JWT. [ngắt] Trông…" tự nhiên |
| 4 | **JWT** nhịp 2 (lần 1) | 6,88–7,5 s ("JWT đã ký gồm 3 phần…") | Như trên; có ngập ngừng đầu nhịp 2 (6,46 bắt đầu, từ đầu 6,88) không |
| 5 | **JWT** nhịp 2 (lần 2) | 11,82–12,76 s ("Với JWT đã ký, nội dung chỉ…"; từ JWT dài 0,78 s) | Có kéo dài/lơ lửng lạ không |
| 6 | **token** | 19,18–19,5 s; 42,08–42,48 s; 53,96–54,3 s; 36,88–37,16 s | Có đọc "tô-ken" kiểu Việt hay "tâu-kừn" |
| 7 | **Python** | 32,96–33,44 s ("bằng Python, khoá giả") | /ˈpaɪθɑːn/ — "pai-thon" |
| 8 | **Nhạc/quét lấn lời / nhịp ngắt** | 9 khe nối nhịp: 6,16–6,6; 18,22–18,7; 24,36–24,8; 31,54–32,0; 37,36–37,8; 43,10–43,5; 51,16–51,6; 61,14–61,5; 66,24–66,9 s | Tiếng quét/whoosh (đo ≈ −11…−13 dBFS, cao hơn lời ≈ 2–3 dB) có chói/giật không; nhạc nền có lấn lời đầu nhịp kế tiếp không; thump khô lúc tem False ≈ 30,5 s |
| 9 | Từ Việt ASR-vi báo lệch "sửa" | nhịp 4 ≈ 28,5–28,7 s ("chưa bị sửa", ASR nghe "xửa"); nhịp 9 ≈ 63,2–63,5 s ("chưa bị sửa", ASR nghe "sửa" đúng) | "sửa" có bị nuốt âm s? |
| 10 | "chữ ký" nhịp 6 | 37,66–38,3 s ("Chữ ký đúng vẫn chưa đủ", ASR nghe "Trước khi") | Có thật là "chữ ký" hay "trước khi"? Đây là chỗ nội dung có thể đổi nghĩa |
| 11 | "hạn" nhịp 7 | ≈ 46,3–46,8 s ("thời điểm hết hạn", ASR nghe "hạng"); nhịp 8 54,66 s ("chưa hết hạn", ASR nghe đúng) | "hết hạn" vs "hết hạng" |
| 12 | "xong" nhịp 9 | 65,46 s ("hãy kiểm xong rồi mới tin", ASR nghe "song") | "xong" vs "song" |
| 13 | "giấu" nhịp 2/4/9 | 14,92 s (ASR nghe "dấu"); 26,56; 63,7 s | "giấu" vs "dấu" — đổi nghĩa ("không bị giấu" vs "không bị dấu") |
| 14 | Ngắt nhịp quanh "Theo mình," | 64,5–65,4 s ("Theo mình, hãy kiểm xong rồi mới tin" kết thúc 66,24) | Có ngắt đúng sau "Theo mình," |

`pronunciation.tsv` và `research/tts-notes.md`: `OWASP` mọi biến thể FAIL ASR-en, `oh wasp` gần nhất; `JWT` chỉ `jay double-u tee`/`jay dub tee` PASS. Nếu nghe thấy sai: thử `jay dub tee` (JWT) hoặc biến thể `O wasp` (OWASP), dựng lại TTS (mốc `vo.json` sẽ đổi ⇒ chạy lại `prepare.py`).

### License
- [x] `assets/LICENSES.md`: Inter Tight, IBM Plex Mono (SIL OFL 1.1, có `OFL-*.txt`), nhạc/foley tổng hợp bằng numpy (không sample), hình vẽ Canvas 2D (không chép mã demo Lemo), giọng Hải Đăng VieNeu (giấy phép gốc của mô hình chưa có trong repo, đã ghi để chủ kênh bổ sung). `video/CREDITS` khớp. `video/fonts/` đã bị `.gitignore` (dòng 4); `exports/` bị `.gitignore` (dòng 2).

---

## Cách sửa tóm tắt (để motion-producer làm; QA sẽ chạy delta)
1. **M1** (bắt buộc): `ex_channel` vào cùng `✗ password` (≈ 22,7 s) hoặc đặt sát ô password; giữ ≥ 1,7 s (đến 24,4 s); cân nhắc dời `Nguồn: OWASP JWT Cheat Sheet` xuống dưới nó.
2. Khuyến nghị cùng lần dựng: m1 (giữ `still_valid` đến ≈ 56,0 hoặc rút chữ), m3 (vào sớm `payload_read` ≈ 18,9), m5 (`✗` vào sớm và gạch lên mũi tên), m8 (đỏ tem False ≥ 7:1), m7 (giãn B4).
3. Danh sách nghe (mục Phát âm) làm trước khi publish; `publish.md` phải có dòng TTS.

Delta cần QA lại sau sửa: B3b (22,5–24,7 s) và các nhịp đã chỉnh; không cần đo lại âm lượng nếu không đổi mix.


---

## QA delta (2026-12-07, qa-reviewer độc lập, trên mp4 mới 70,50 s / 30 fps)

**KẾT LUẬN: ĐẠT** (0 blocker, 0 major; 5 minor còn lại). `status.yaml: gates.qa = passed`. Mục NGƯỜI NGHE bên dưới chưa đóng (không chặn gate).
Phương pháp: trích lại 141 khung 2 fps + khung 30 fps theo vùng, xem full-res 22,5–24,7 / 29–32 / 40–44 / 52–59 s, các khung quét chuyển cảnh, crop 4× ký tự sửa; đo mực, tương phản, thời gian hiện, SRT↔`words.json`, mức âm theo khối 100 ms trên chính mp4 (không dùng số producer).

### Đo kỹ thuật
H.264 High yuv420p tv/bt709, 1080×1920, 30/1 fps (2115 khung), AAC 48 kHz; 70,500 s; `moov` offset 40 trước `mdat` (faststart ✓); ebur128 **−14,0 LUFS**, LRA 2,8, **true peak −2,3 dBTP** (≤ −1,5 ✓); lag mix↔vo 0,06 ms; silencedetect chỉ đuôi 69,56–70,5 s.

### Xác nhận từng mục
| # | Kết quả | Đo/xem trên mp4 |
|---|---|---|
| M1 | **ĐẠT** | `✗ password` vào 22,63–22,67, `Ví dụ của kênh: mật khẩu` cùng lúc (22,63), đặc đến quét 24,36 (**≈ 1,7 s đặc, 2,0 s kể cả quét**). Nằm ngay dưới ô password (khe ≈ 20 px, tấm nền riêng); `Nguồn: OWASP JWT Cheat Sheet` nay nằm dưới `owasp_rule` (y 757–781) và **trên** ô password, tách khỏi nhãn ví dụ; không còn chữ "OWASP" cạnh "password". Tương phản nhãn 14,1:1. Khung chuyển (22,6 s) ô password trượt vào cách dòng nguồn ≈ 12 px rồi dừng ở 30 px; không chồng. |
| m1 | ĐẠT | `still_valid` 52,70–55,97 (3,3 s, qua hết câu VO 55,94); `deny_box` vào ≈ 56,15, khung 55,9 và 56,2 không chồng. Vẫn chỉ 3,3 s cho 14 từ: đọc gấp ≈ 4,2 từ/s (minor, phụ đề cùng lúc có đủ). |
| m2/m3 | ĐẠT | `payload_read` 18,97–20,97 (2,0 s ≥ 2,4 s×0,83; vào cùng thẻ JSON nở, không còn dòng "payload" đơn độc); `owasp_rule` hiện đặc 20,5–24,36 (≈ 3,9 s). |
| m4 tem False | **CHẤP NHẬN, minor** | Hiện 30,40 (đặc ≈ 30,51) đến 31,62 = **≈ 1,1 s đặc**, 1,5 s kể cả quét (31,62–31,96). Giới hạn do khe lặng VO (30,47–30,56) và VO nhịp 5 bắt đầu 31,84: không thể kéo dài mà không đè giọng hoặc dựng lại TTS. Chấp nhận được vì tem có `✗` + chữ "False" + viền đỏ, trùng đúng lúc lời "báo sai" và phụ đề, `Kết quả thật từ demo` giữ 29,90–31,93 (2,0 s). Hạ còn minor, không cần sửa. |
| m5 | ĐẠT | B6: mũi tên + `✗` **gạch chéo đè lên mũi tên** (khung 41,0/41,9 s) từ ≈ 40,95 đến 43,43 (**≈ 2,5 s ≥ 1,8**); `no_pick` 41,37–43,43 (2,1 s); `Nguồn: RFC 8725` 41,63–43,43 (1,8 s). |
| m6 phụ đề | ĐẠT | SRT 29 cụm khớp `vo.json` từng từ (NFC, có 3 phần/1 ký tự, outro); ≤ 2 dòng × 27 ký tự; ngắn nhất 1,61 s (cả cụm ≥ 1,5 s ✓); lệch so với từ (`words.json`): sớm tối đa 0,45 s (cụm "được đổi dạng…"), tắt trước từ cuối tối đa 0,45 s (cụm 11,70–13,31); cụm "Đổi 1 ký tự…" nay từ 29,34 (trước 28,68), cụm "mà cho biết nội dung chưa bị sửa." giữ đến 29,34 (đã qua "sửa"). Tâm mực chữ 539,5–540,5 ở mọi khung có phụ đề (ngoại lệ 3 khung 6,0/18,0/51,0 s là nhiễu đo do đường quét). Tốc độ tối đa 23,4 ký tự/s (cụm 2, theo nhịp lời). |
| m7 B4 | ĐẠT | `sig_role` đáy 505 → thẻ A đỉnh 540 (**35 px**); thẻ A 540–852, thẻ B 872–1184 (khe 20 px giữa hai thẻ, nội dung thẻ cách xa nhau), `Kết quả thật từ demo` đỉnh ≈ 1211, cách đáy thẻ B ≈ 27 px. Khung ký tự `A` (crop 4×): chỉ còn nền tối + gạch đứt trên/dưới, **không chạm `d` và `I`**. |
| m8 tương phản | ĐẠT | Chữ tem False (249,175,167) trên nền tem (33,13,16) **10,4:1** (trước 5,7); thẻ JWE 13,9:1; tên B2 dưới khối 16,6:1, chữ khối header/signature (không còn mờ 30%) 12,6:1; nhãn nhỏ nguồn 9,4:1, `bị từ chối` 14,8:1. Còn dưới 7:1 chỉ `STANDBY` lúc tắt dần (3,1:1, ≤ 1 s, cố ý). |
| d2 `bị từ chối` | ĐẠT (vị trí/đọc được) | Nhãn trên đoạn thanh nét đứt, y ≈ 533–560, x 612–737 (tâm 675 theo đoạn thanh giữa `đăng xuất` và `hết hạn`; không chạm vòng/nhãn mốc, cách chữ `hết hạn` ≈ 70 px); hiện 56,5–59,97 s (≈ 3,5 s), CR 14,8:1. **Nội dung chữ mới đang delta fact-check song song**, QA không kết luận đúng/sai. `danh sách thu hồi`, `deny_note`, `src_owasp2` hiện 57,4–61,2 s. |
| Âm: tiếng quét | ĐẠT (cần nghe) | Mức khối 100 ms ngay sau 9 khe nối nhịp thấp hơn lời trung vị (−13,8 dB) từ 4,9 đến 9,5 dB (mức cao nhất 31,54–31,9 s: −18,7 dB, thấp hơn 4,9 dB); trước đó cao hơn lời 2–3 dB. (Producer nói ≈ 13 dB; số đo của tôi dùng khối chồng lời nên nhỏ hơn.) |

### Kiểm không phát sinh lỗi mới
- Căn giữa x=540 (đo mực): chrome 540,0; tag 540,0–540,5; legend 540,0; tấm soi 540,0; JSON 540,0; B3 JSON/owasp/pw/src 540,0; B4 thẻ 540,0; code 540,0; B6 ô/rule/no_pick/src 540,0–540,5; B7 540,0; B8 trục/ghi chú/ô thu hồi/nguồn 540,0; B9 540,0; TTS 540,0. Ngoại lệ có chủ ý vẫn đúng: tên B2 và nhãn mốc B8 mực **528,5** (căn theo khối/mốc đối xứng), tấm soi B9a 176–903 (camera đẩy 2,8%, chữ trong 180–900). Không lệch ngoài ghi chú.
- Không có chữ/vật đè chữ ở các khung đã xem; chuyển cảnh quét qua chữ chỉ trong 0,34 s (ý đồ). `Ví dụ giả định` có trên mọi khung có token (kiểm 141 khung). Khoá demo không xuất hiện; không PII; không chip mã tập; nhãn TTS-AI và outro cố định đúng; B1 hook không đổi (đủ ý khi tắt tiếng).
- Poster khung 31,2 s cả hai tem hiện (mp4 mới 12:39, poster cùng thời điểm).

### Minor còn lại (không chặn)
| # | Mô tả |
|---|---|
| m1' | `still_valid` 3,3 s/14 từ và `owasp_rule` 3,9 s/12 từ: đọc gấp nhưng cùng nội dung với phụ đề/VO (như vòng 1, producer đã ghi). |
| m4' | Tem False đặc ≈ 1,1 s (chấp nhận, xem trên). |
| m9 | Cú cắt cứng sau mỗi lần quét (độ sáng trung bình nhảy ≤ 12/255 một khung, không nhấp nháy). |
| m10 | Dấu chấm B2 thấp hơn tâm khối ≈ 17 px (đúng ý "dấu chấm"). |
| m12 | **Mới, cần nghe:** vài âm báo/click đứng riêng trong khe lời (không đè lời) mức khối 100 ms cao hơn lời: ≈ 5,2 s (−10,8 dBFS), 11,4–11,5 s (−7,5), **27,2 s (−4,3 dBFS, tone tem True, cao hơn lời trung vị ≈ 9 dB)**, 64,3 s (−9,0). Không clip (true peak −2,3). Nên nghe xem tone 27,2 s có chói không; nếu có thì hạ 4–6 dB. |

### Danh sách NGƯỜI NGHE (cập nhật; mốc không đổi vì lời đọc không dựng lại: `vo.vi.wav`/`vo.json` giữ nguyên)
Thứ tự ưu tiên như vòng 1: (1) OWASP ≈ 21,1–21,7 s; (2) OWASP ≈ 57,7–58,7 s; (3) JWT 0,56–1,58 s; (4) JWT 6,88 s; (5) JWT 11,82–12,76 s; (6) token 19,2 / 36,9 / 42,1 / 54,0 s; (7) Python 33,0 s; (8) tiếng quét ở 9 khe nối nhịp (6,16; 18,22; 24,36; 31,54; 37,36; 43,10; 51,16; 61,14; 66,24 s) nay thấp hơn lời, chỉ cần xác nhận không còn giật và nhạc không lấn lời đầu nhịp kế; (8b) tone 27,2 s và các âm 5,2 / 11,4 / 64,3 s (m12); (9) "sửa" ≈ 28,6 s; (10) "chữ ký" 37,7 s (ASR nghe "Trước khi"); (11) "hạn" ≈ 46,4 s; (12) "xong" 65,5 s; (13) "giấu" 14,9 / 26,6 / 63,7 s; (14) ngắt sau "Theo mình," 64,5–65,4 s. `pronunciation.tsv` vẫn `ear?`.
