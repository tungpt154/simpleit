# Publish — 2026-093-sec07-jwt-co-thuc-su-an-toan

> Agent chỉ chuẩn bị. Con người nghe, kiểm tra và tự đăng; `published` trong `status.yaml` để trống. Chỉ có bản vi, bản en đang tạm dừng.

## Điều kiện đầu vào

- Fact-check: **passed** theo `status.yaml`. Vòng gốc kiểm script v1: passed (0 blocker, 0 major, 6 minor m1–m6); script lên **v1.1** áp dụng m1–m6 (nhịp 2 "JWT đã ký gồm ba phần", nhịp 3 cắt "như mật khẩu" khỏi VO, nhịp 6 và 7 "phải" thành "nên", nhãn nhịp 8 thêm "suy luận từ S1 §4.1.4", hình nhịp 5 thêm "demo: chỉ kiểm chữ ký và exp"). **Delta chữ trên hình** (2026-12-07): passed, 0 blocker, 0 major, 2 minor mới (d1 nhãn "Ví dụ của kênh: mật khẩu" nằm gần dòng nguồn OWASP; d2 thanh nét đứt sau "đăng xuất" thiếu chú giải). **Delta bổ sung sau QA** (2026-12-07): passed, 0 blocker, 0 major, 0 minor mở; d1 và d2 đã đóng (nhãn `bị từ chối` trên đoạn nét đứt, B3b tách nhãn ví dụ khỏi nguồn). Lưu ý: dòng "Script đã kiểm" ở đầu `fact-check.md` vẫn ghi v1; phần delta xác nhận SRT khớp VO v1.1.
- QA: `status.yaml` ghi **passed**, dựa trên mục **"QA delta"** (2026-12-07) ở cuối `qa.md`: 0 blocker, 0 major, 5 minor còn lại. Phần đầu `qa.md` vẫn ghi kết luận **vòng 1: KHÔNG ĐẠT** (1 major M1: nhãn "Ví dụ của kênh: mật khẩu" hiện quá ngắn; 10 minor). Vòng 1 **đã bị thay thế**; số đo của vòng 1 (true peak −2,0 dBTP; tem False 1,4 s; còn dòng "payload" đơn độc; tương phản đỏ tem False 5,7:1; nhãn ví dụ 0,87 s) **không dùng** trong tài liệu này.
- **Phát âm tiếng Anh vẫn mở, ngoài gate, và BẮT BUỘC có người nghe trước khi đăng.** `pronunciation.tsv` của tập chỉ có 4 dòng (JWT, OWASP, token, Python), **cả 4 còn `ear?`**. QA agent không nghe được âm thanh; ASR-en không ổn định ở từ viết tắt: `OWASP` mọi biến thể FAIL (`oh wasp` nghe ra "OWASD", gần nhất), `JWT` nguyên chữ, `J W T`, `jot` đều FAIL, chỉ `jay double-u tee` và `jay dub tee` PASS. ASR **không thay cho nghe bằng tai**.
- `stage` giữ nguyên **`production`**. **Không chuyển `publish-ready`** cho đến khi người nghe xong danh sách bên dưới và ghi kết quả vào cột `status` của `pronunciation.tsv`. Tài liệu này chỉ chuẩn bị nội dung, không phải xác nhận được phép đăng.
- Số đo kỹ thuật lấy **theo QA delta** của `qa.md` (bản render mới 2026-12-07): 1080×1920, H.264 High yuv420p (tv/bt709), **30 fps** CFR (2115 khung; 30 fps là ngoại lệ so với chuẩn 24 fps của Lemo vì style `security-xray` quy định, xem "Việc chủ kênh quyết"), AAC-LC 48 kHz, video = audio = **70,50 s** (VO kết thúc **66,24 s**, outro 66,84–69,64 s, đuôi im 69,56–70,5 s), ebur128 trên AAC: **−14,0 LUFS**, LRA 2,8 LU, true peak **−2,3 dBTP** (đạt ≤ −1 dBTP của docs/04), `moov` offset 40 **trước** `mdat` (faststart đạt). Kích thước file và md5 của bản mới: qa.md delta **không ghi**; số 40,8 MB trong `BUILD-NOTES.md` là của bản dựng đầu, publisher-prep không có shell nên **chưa đo lại**.
- Mốc nhịp lấy theo `assets/audio/vo.vi/vo.json` hiện hành (giọng Hải Đăng, gap 0,3 s, tổng 69,64 s gồm outro; phim 70,50 s). `vo.json` chỉ có mốc theo **nhịp**; mốc từng thuật ngữ bên dưới lấy từ mục "QA delta" và bảng "Phát âm tiếng Anh" của `qa.md` (cắt theo `words.json`, lệch vài trăm ms), người nghe canh dư ±0,5 s. Cột "planned" trong `vo.json` (0–8s, 8–22s ...) là kế hoạch cũ, không dùng.

| Nhịp | Bắt đầu (s) | Dài (s) | Nội dung chính |
|---|---|---|---|
| 1 | 0,00 | 6,16 | "Đây là một JWT. Trông như chuỗi ngẫu nhiên, nhưng phần giữa chỉ cần đổi dạng là đọc ra, không cần khoá." |
| 2 | 6,46 | 11,76 | JWT đã ký gồm 3 phần cách nhau bằng dấu chấm; với JWT đã ký, nội dung chỉ được đổi dạng chứ không bị giấu; có loại mã hoá thật, video này nói loại đã ký |
| 3 | 18,52 | 5,84 | ai cầm token cũng đọc được nội dung; theo OWASP, cách đơn giản nhất là đừng để thông tin nhạy cảm trong đó |
| 4 | 24,66 | 6,88 | chữ ký không giấu nội dung, cho biết nội dung chưa bị sửa; đổi 1 ký tự thì bước kiểm tra báo sai (demo) |
| 5 | 31,84 | 5,52 | bản tối giản bằng Python, khoá giả: tính lại chữ ký, so sánh, rồi mới đọc thông tin trong token |
| 6 | 37,66 | 5,44 | chữ ký đúng vẫn chưa đủ; máy chủ nên tự quy định thuật toán được phép, không để token tự chọn |
| 7 | 43,40 | 7,76 | kiểm các thông tin ứng dụng yêu cầu: thời điểm hết hạn, bên cấp, bên nhận; theo chuẩn là tuỳ chọn, ứng dụng nên tự định rõ cái nào bắt buộc |
| 8 | 51,46 | 9,68 | thu hồi sớm: nếu máy chủ không lưu thêm gì thì token chưa hết hạn vẫn dùng được; thêm danh sách thu hồi cũng được, theo OWASP khi đó phiên không còn hoàn toàn không lưu trạng thái |
| 9 | 61,44 | 4,80 | tóm lại: chữ ký cho biết nội dung chưa bị sửa, không giấu nó; "Theo mình, hãy kiểm xong rồi mới tin." (OPINION) |
| 10 (outro) | 66,84 | 2,80 | "Follow kênh và ấn thích để không bỏ lỡ video mới!" (kết thúc 69,64) |

Khoảng cách giữa các nhịp 0,3 s; riêng nhịp 9 → outro là 0,6 s (66,24 → 66,84). Chuyển cảnh bằng đường quét ở các khe 6,16; 18,22; 24,36; 31,54 (quét B4→B5 đã dời sang 31,62–31,96 sau QA, theo BUILD-NOTES); 37,36; 43,10; 51,16; 61,14; 66,24 s. Khe lặng VO duy nhất được dùng có chủ ý: 30,47–30,56 s (tem `verify: False` và một tiếng thump khô đặt đúng khe này; nhạc/foley về hum 30,2–31,6 s theo storyboard và BUILD-NOTES). silencedetect −40 dB của qa.md chỉ báo đuôi 69,56–70,5 s, nên các khe 0,3 s giữa nhịp **không** im tuyệt đối (được tiếng quét/nhạc lấp).

## DANH SÁCH NGHE BẮT BUỘC (ưu tiên cao nhất, theo yêu cầu của người dùng: thuật ngữ tiếng Anh phải phát âm chuẩn)

Nghe **liền toàn bộ 0–70,5 s có tiếng** (tai nghe và loa ngoài điện thoại), rồi xem lại một lượt tắt tiếng. Với từng thuật ngữ, câu hỏi là: có nghe ra **âm tiếng Anh đúng** không, không phải phiên âm kiểu Việt, không thừa/thiếu âm, không bị nuốt hay lẫn từ. Lời đọc không dựng lại ở vòng sửa sau QA (`vo.vi.wav`/`vo.json` giữ nguyên), nên mốc dưới đây vẫn đúng với mp4 mới. Thứ tự là thứ tự ưu tiên của mục "Danh sách NGƯỜI NGHE (cập nhật)" trong QA delta.

| Ưu tiên | Thuật ngữ / điểm cần nghe (cột `tts` trong lời đọc) | Mốc (s) | Âm đúng cần nghe | ASR nghe ra theo qa.md / `pronunciation.tsv` / `vo.json` / `tts-notes.md` | Ghi nhận khi nghe |
|---|---|---|---|---|---|
| 1a | **OWASP** (`oh wasp`; nhịp 3, "Theo OWASP, cách đơn giản nhất...") | ≈ 21,1–21,7 (cụm phụ đề 20,64–22,44) | "ô-wasp" (oh + wasp), một từ tiếng Anh, không đánh vần từng chữ, không tách "owe" + "wasp" lạc nhịp, không dính "Theo" | tsv/tts-notes: mọi biến thể FAIL (`OWASP`, `O W A S P`, `O wasp`, `oh wass p`...); `oh wasp` nghe ra **"OWASD"** (gần nhất); `vo.json` nhịp 3: "oh wasp" thành "owasp" | [ ] |
| 1b | **OWASP** (nhịp 8, "nhưng theo OWASP, khi đó phiên...") | ≈ 57,7–58,7 (cụm phụ đề 55,94–58,35 và 58,35–61,44) | như 1a; kiểm "khi đó" sau dấu phẩy không bị nuốt | `vo.json` nhịp 8: "oh wasp" thành **"owasd"**; qa.md: ASR-vi nghe "OWAS" | [ ] |
| 2 | **JWT** (`jay double-u tee`; 3 lần, dùng nhất quán) | 0,56–1,58 (nhịp 1, "Đây là một JWT. [ngắt] Trông..."); 6,88 (nhịp 2, "JWT đã ký gồm 3 phần"); 11,82–12,76 (nhịp 2, "Với JWT đã ký") | "jay – double-u – tee": ba chữ cái J–W–T đọc tiếng Anh, tự nhiên; nhịp 1 dài ≈ 1,0 s rồi ngắt ≈ 0,44 s trước "Trông"; lần 2 ở đầu nhịp 2 không ngập ngừng; lần 3 không kéo dài/lơ lửng lạ (từ dài ≈ 0,78 s) | tts-notes/tsv (ASR-en): `JWT` FAIL ("JVCapti"), `J W T` FAIL ("JV-Capti"), `jot` FAIL, **`jay double-u tee` PASS**, `jay dub tee` PASS; `vo.json`: "jay double u tee" so với "jwt" báo lệch ở nhịp 1 và nhịp 2 (×2), đó là hệ quả của cột `tts`, không phải lỗi | [ ] |
| 3 | **token** (lướt, nhưng nghe đủ 4 lần) và **Python** | token ≈ 19,2 (nhịp 3); 36,9 (nhịp 5); 42,1 (nhịp 6); 54,0 (nhịp 8). Python ≈ 33,0 ("bằng Python, khoá giả") | token: "tô-kừn" /ˈtoʊkən/ kiểu Anh, không "tô-ken" đánh vần Việt; Python: "pai-thơn" /ˈpaɪθɑːn/ | tsv: token ASR-en PASS, Python ASR-en PASS (chưa nghe) | [ ] |
| 4 | **Tiếng quét ở 9 khe nối nhịp** và **âm báo đứng riêng** | Khe: 6,16; 18,22; 24,36; 31,54 (quét thực 31,62–31,96); 37,36; 43,10; 51,16; 61,14; 66,24. Âm báo: **27,2 (tone tem `True`, cao hơn lời ≈ 9 dB, −4,3 dBFS)**, 5,2 (−10,8 dBFS), 11,4–11,5 (−7,5), 64,3 (−9,0); thump khô 22,65 (`✗ password`) và 30,51 (tem `False`) | tiếng quét/whoosh không còn giật hay chói; nhạc không lấn lời đầu nhịp kế; tone 27,2 s không chói (nếu chói: hạ 4–6 dB theo qa.md); hai tiếng thump khô không đè giọng | Số đo qa.md delta (khối 100 ms): sau 9 khe, tiếng quét **thấp hơn lời 4,9–9,5 dB** (cao nhất 31,54–31,9 s: −18,7 dB), trước đó cao hơn lời 2–3 dB; `BUILD-NOTES.md` ghi ≈ 13 dB thấp hơn (đo khác phương pháp, qa.md cho rằng số của mình nhỏ hơn vì khối chồng lời). Chưa ai nghe | [ ] |
| 5a | **"sửa"** (nhịp 4, "chưa bị sửa") | ≈ 28,6 (28,5–28,7); lặp ở nhịp 9 ≈ 63,2–63,5 | "sửa" rõ âm "s", không bị nuốt thành "xửa" | `vo.json` nhịp 4: "sửa" thành **"xửa"**; ở nhịp 9 ASR nghe "sửa" đúng | [ ] |
| 5b | **"chữ ký"** (nhịp 6, "Chữ ký đúng vẫn chưa đủ") | ≈ 37,7 (37,66–38,3) | đúng "chữ ký" (nếu nghe "trước khi" thì đổi nghĩa) | `vo.json` nhịp 6: "chữ ký" thành **"trước khi"** | [ ] |
| 5c | **"hạn"** (nhịp 7, "thời điểm hết hạn") | ≈ 46,4 (46,3–46,8); nhịp 8 "chưa hết hạn" ≈ 54,66 | "hết hạn", không thành "hết hạng"/"hết hạ" | `vo.json`/tts-notes nhịp 7: "hạn" thành **"hạ"**; qa.md ghi **"hạng"** (hai tài liệu lệch nhau); ở nhịp 8 ASR nghe đúng | [ ] |
| 5d | **"xong"** (nhịp 9, "hãy kiểm xong rồi mới tin") | 65,5 (65,46) | "xong", không thành "song" | `vo.json`: "xong" thành **"song"** | [ ] |
| 5e | **"giấu"** (nhịp 2, 4, 9; đổi nghĩa nếu nghe "dấu") | 14,9 (14,92); 26,6 (26,56); 63,7 | "không bị **giấu**" / "không giấu nội dung", không thành "dấu" | `vo.json` nhịp 2: "giấu" thành **"dấu"**; qa.md chỉ ghi lệch ở 14,92 | [ ] |
| 6 | **Ngắt nhịp sau "Theo mình,"** (nhịp 9; OPINION) | ≈ 64,5–65,4 (câu kết thúc 66,24) | ngắt hơi tự nhiên sau "Theo mình,"; câu ý kiến nghe rõ là ý kiến, tách khỏi câu sự thật trước đó | (không phải thuật ngữ; qa.md yêu cầu nghe) | [ ] |
| 7 | **Nhạc nền lấn lời** (nhạc pizzicato thưa + hum + tone console) | toàn phim, đặc biệt đầu mỗi nhịp sau khe quét và 30,2–31,6 (nhạc về hum quanh tem `False`) | nhạc/foley không át lời; khoảng lặng quanh tem `False` (30,2–31,6) nghe tự nhiên, không giống lỗi mất tiếng | qa.md: trong khoảng có lời nhạc/foley thấp (≈ −31 dB RMS ở đuôi lời so với lời); cross-correlation mix↔`vo.vi.wav` lag 0,06 ms, lời không bị cắt; **chưa nghe** | [ ] |

Ghi chú bắt buộc về danh sách trên:

- **ASR không thay cho nghe.** Mọi cột "ASR nghe ra" chỉ để xếp thứ tự ưu tiên. ASR báo FAIL có thể là nhiễu của cửa sổ ngắn; ASR báo PASS cũng chưa chứng minh tai nghe đúng. `pronunciation.tsv` hiện toàn `ear?`, chưa có người nghe.
- **Lựa chọn mở về cách đọc JWT:** dự án dùng `jay double-u tee` nhất quán ở cả 3 lần, vì mọi biến thể khác bị ASR-en báo FAIL. RFC 7519 §1 (S1) gợi ý đọc "jot"; chủ kênh có thể thích "jot" hơn (ngắn, đúng gợi ý của chuẩn) nhưng ASR-en đã FAIL, nên chỉ đổi sau khi nghe thử. Nếu đổi: đổi cột `tts` trong `pronunciation.tsv` và dựng lại **cả 3 lần** (nhịp 1 và nhịp 2). Lưu ý: `script.vi.md` mục "Phát âm" còn ghi chọn "J W T"; bản thực tế dùng `jay double-u tee` (tsv, vo.json) vì ASR báo FAIL cho "J W T".
- **Không thuật ngữ nào được cắt khỏi lời** để "né" lỗi phát âm; nếu một thuật ngữ nghe sai thì sửa cách đọc, không xoá khỏi lời hay phụ đề. Phụ đề và hình luôn viết `JWT`, `OWASP` (không bao giờ hiện `jay double-u tee`, `oh wasp`).
- **Nhịp 8 đúng nguyên văn v1.1** (nội dung hedge phải nghe đủ): "Còn thu hồi sớm? Nếu máy chủ không lưu thêm gì thì token chưa hết hạn vẫn dùng được. Thêm danh sách thu hồi cũng được, nhưng theo OWASP, khi đó phiên không còn hoàn toàn không lưu trạng thái." Nhịp 7: "...Theo chuẩn, chúng là tuỳ chọn, vì vậy ứng dụng nên tự định rõ cái nào bắt buộc." Nhịp 6: "Máy chủ **nên** tự quy định thuật toán được phép". Nhịp 2 mở bằng "JWT **đã ký** gồm ba phần".
- **Outro từ 66,84 s:** đúng nguyên văn "Follow kênh và ấn thích để không bỏ lỡ video mới!", không có tiếng thừa. Nhãn "Giọng đọc tạo bằng TTS (AI)" hiện 67,5–70,4 s.
- **Xem tắt tiếng:** frame đầu (0–3 s) phải thấy đủ `SCANNING`, `Ví dụ giả định: token và khoá giả`, chú giải `header payload signature`, token 7 dòng ba màu, hộp khoanh phần giữa, mũi tên, thẻ JSON `{"sub": "42", "role": "user", "exp": 2000000000}`, dòng `Chỉ đổi dạng (base64url), không cần khoá`, phụ đề "Đây là một JWT." Ở B3b (≈ 22,6–24,4 s) nhãn `Ví dụ của kênh: mật khẩu` phải hiện **cùng lúc** với ô `✗ password`, nằm ngay dưới ô và tách khỏi dòng `Nguồn: OWASP JWT Cheat Sheet` (nằm phía trên ô password). Ô `password` không có giá trị; không có khoá demo hay `none` trên hình; `Ví dụ giả định` có trên mọi khung có token.

**Nếu nghe sai (một thuật ngữ nghe ra âm khác, thừa/thiếu âm, nuốt chữ, hoặc phiên âm kiểu Việt):**

1. Ghi lại thuật ngữ, mốc giây và nghe ra gì vào cột `note` của `pronunciation.tsv`; đổi `status` từ `ear?` sang `fail` cho dòng đó. Từ tiếng Việt báo lệch (mục 5) không có dòng trong tsv: ghi vào `note` của tập hoặc `research/tts-notes.md`.
2. Đổi biến thể ở cột `tts` của dòng đó. OWASP: thử cách tách khác của `oh wasp`; qa.md còn ghi ứng viên `O wasp` nhưng tts-notes đã ghi ASR-en FAIL, nên chỉ quyết sau khi nghe. JWT: thử `jay dub tee` (ASR PASS) hoặc `jot` (ASR FAIL, nhưng là cách đọc RFC 7519 gợi ý). Xem `series/tech-shorts/style.md` mục "Phát âm tiếng Anh của thuật ngữ" và công cụ kiểm `scripts/tts/en_check.py` (cú pháp: xem `research/tts-notes.md` và kiểm lại trước khi chạy); chỉ dùng phiên âm Việt khi mọi biến thể tiếng Anh đều FAIL. Với từ tiếng Việt (sửa, chữ ký, hạn, xong, giấu): thử seed khác của nhịp đó (`vo.json` ghi `seed` từng nhịp) rồi nghe lại.
3. Tạo lại **chỉ nhịp liên quan** (OWASP: nhịp 3 và 8; JWT: nhịp 1 và 2; sửa: nhịp 4; chữ ký: nhịp 6; hạn: nhịp 7; xong và ngắt "Theo mình": nhịp 9; giấu: nhịp 2, 4, 9; token/Python: nhịp tương ứng), tạo lại `vo.json`, chạy lại `align.py` (`ALIGN=1 sh video/build.sh` chạy lại Whisper), **dựng lại mọi mốc con** (đổi một nhịp là đổi mốc các nhịp sau, kể cả 9 khe quét và tem `False` vốn nằm đúng khe lặng 30,47–30,56 s), render lại, đo lại tâm x=540 và loudness, rồi **QA lại (delta)**. Nhạc/âm báo (mục 4, 7): chỉnh `video/mix.py` (ví dụ hạ tone 27,2 s 4–6 dB) rồi nghe lại, không cần tạo lại TTS. Không sửa phụ đề cho khớp một lời đọc sai.
4. Sau khi nghe đạt: ghi `ok` vào cột `status` của từng dòng, rồi mới chuyển `stage` sang `publish-ready`.

## Thông tin chung

- **Nội bộ (không đưa lên caption):** mã tập SEC-07, tập 7/30 của series SEC, đồng thời là tập 93 trong thư mục episode (chuỗi 210 tập công nghệ). Pillar An ninh mạng & bảo mật, công cụ Lemo-Opuscar, style `security-xray` (màn hình soi hai mức năng lượng; token giả chia ba khối `header`/`payload`/`signature`). Khái niệm: **JWT đã ký (JWS)** có ba phần cách nhau bằng dấu chấm; phần nội dung (payload) chỉ được đổi dạng base64url chứ không bị giấu, ai cầm token cũng đọc được, nên (theo OWASP) đừng để thông tin nhạy cảm trong đó; chữ ký cho biết nội dung chưa bị sửa, không giấu nội dung (demo Python, token và khoá giả: đổi 1 ký tự payload thì `verify` ra `False`); máy chủ nên tự quy định thuật toán được phép, không để token tự chọn (RFC 8725); kiểm các thông tin ứng dụng yêu cầu như `exp`, `iss`, `aud` (theo RFC 7519 đều là tuỳ chọn, ứng dụng nên tự định rõ cái nào bắt buộc); thu hồi sớm: nếu máy chủ không lưu thêm gì thì token chưa hết hạn vẫn dùng được, thêm danh sách thu hồi (theo OWASP) thì phiên không còn hoàn toàn không lưu trạng thái. JWT mã hoá (JWE) là loại khác, ngoài phạm vi. Demo chạy thật bằng Python 3.9.6, chỉ dùng thư viện chuẩn (`hmac`, `json`, `base64`), không thư viện bên thứ ba.
- **File:** `exports/sec07-jwt-co-thuc-su-an-toan.vi.mp4`. Số đo xem mục "Điều kiện đầu vào" (theo `qa.md` QA delta): 1080×1920, 30 fps, 70,50 s, −14,0 LUFS, true peak −2,3 dBTP, `moov` trước `mdat`. Kích thước và md5 bản mới **chưa đo**. Tên file không theo quy ước `<id>.<lang>.<platform|all>.mp4` của docs/04 (không ảnh hưởng việc đăng).
- **SRT:** `exports/subtitles_vi.srt` (tên theo qa.md và BUILD-NOTES; người đăng xác nhận trong `exports/`), **29 cụm** gồm cả outro, khớp `vo.json` từng từ (NFC; `3 phần`, `1 ký tự` bằng chữ số), mỗi cụm ≤ 2 dòng × 27 ký tự, ngắn nhất 1,61 s (đạt ≥ 1,5 s), tốc độ tối đa 23,4 ký tự/s. Phụ đề đã burn vào hình. Phụ đề lệch lời tối đa ≈ 0,45 s (cụm sớm hoặc tắt trước từ cuối).
- **Giọng:** VieNeu v3 Turbo, Hải Đăng, chạy local. Giấy phép: xem "Việc chủ kênh quyết". Font Inter Tight và IBM Plex Mono (SIL OFL 1.1), nhạc/foley tự tổng hợp bằng numpy (không sample), hình vẽ bằng code Canvas 2D (không chép mã demo của thư viện Lemo): `assets/LICENSES.md` của tập.
- **Ảnh bìa:** `exports/poster.jpg`, lấy ở t ≈ 31,2 s của mp4 mới (nhịp con B4b, **cả hai tem `✓ verify: True` và `✗ verify: False` cùng hiện**, theo qa.md delta). Storyboard dặn poster lấy khung có thông tin chính (B1 frame 0 hoặc B4b), không chọn khung giữa chuyển động hay cú quét. Chọn khung 31,2 s là hợp lệ, nhưng tem `False` ở khung này có thể bị đọc như "JWT sai"; nếu muốn bìa nhấn vào ý "payload đọc được", dùng B1 (frame 0) thay thế. Xem lại crop từng nền tảng vì phụ đề nằm ở y ≈ 1330–1440.
- **Nhãn AI (giọng TTS)** theo `series/tech-shorts/publish-notes.md` và docs/04:
  - Facebook Reels: **bật** công cụ khai báo AI (giọng TTS thuộc diện "realistic-sounding audio that was digitally created or altered").
  - TikTok: **bật** nhãn AI-generated (chưa xác minh điều kiện bắt buộc; lựa chọn an toàn).
  - YouTube Shorts: không bắt buộc với hoạt hình đồ hoạ theo tiêu chí hiện tại; vẫn giữ dòng TTS trong mô tả và trả lời trung thực nếu Studio hỏi về giọng tổng hợp.
  - Trên hình đã có nhãn "Giọng đọc tạo bằng TTS (AI)" ở cảnh cuối (67,5–70,4 s). Chính sách nền tảng đổi thường xuyên; kiểm lại giao diện lúc đăng, publisher-prep không xác minh lại chính sách.
- **Lịch đăng:** con người chọn, giờ Việt Nam. Theo lịch xoay vòng (§9 của backlog), SEC đăng vào **thứ 4**. Agent không lên lịch, không đăng.
- **Thứ tự phát hành:** theo backlog SEC-05 → SEC-06 → SEC-07 → SEC-08. **Không có phụ thuộc mềm vào tập khác**: VO tập này không nhắc "tập trước" hay "tập sau" và không hứa ngày (khác SEC-06, có câu "như trong tập về lưu mật khẩu"). Chỉ khi trả lời comment mới dẫn sang tập khác, và chỉ khi tập đó đã đăng.
- **Chân mô tả bắt buộc**, nguyên văn trên cả ba nền tảng (không biến thể). Đây không phải tập EXP nên không thêm dòng "tình huống giả định" của EXP; không dùng dòng "làng hư cấu".

```text
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).
```

- **Khi phải cắt vì giới hạn ký tự** (giới hạn từng nền tảng chưa xác minh, theo docs/04): cắt đoạn diễn giải và nguồn phụ trước. Luôn giữ **ít nhất một link hạng A (S5, OWASP JWT Cheat Sheet, hoặc S1, RFC 7519)** và dòng chân mô tả. Nếu chỉ giữ một link thì giữ S5 (nguồn của câu "đừng để thông tin nhạy cảm trong payload"). Nguồn đầy đủ để ở mô tả YouTube và comment ghim.
- **Hashtag:** 5 thẻ (TikTok, Facebook), 6 thẻ với YouTube; không dấu, chữ thường; riêng `#Shorts` viết hoa (chỉ YouTube). Chưa có hashtag kênh, không tự đặt, không có thẻ mã tập. Bộ thẻ dùng (lấy từ nháp storyboard): `#baomat #jwt #authentication #python #laptrinh`.
- **Quy tắc nội dung (bắt buộc cho caption):** khung giáo dục và phòng thủ; **không** đưa chuỗi token (kể cả token giả trên hình), khoá demo hay giá trị `password`; không `alg=none`, không hướng dẫn giả token hay vượt xác thực; không số thời hạn token, không mức phổ biến của JWT hay của lỗi JWT, không thống kê, không tên thư viện/công ty, không CVE (S7 có trong `sources.md` nhưng **không dùng**); không so sánh HS256/RS256; không mã tập SEC-07 trong caption.
- **Số và tên:** tập không có số liệu thật, tên công ty/thư viện, CVE hay thống kê nào. Token, khoá và `password` là giả (`Ví dụ giả định` trên hình); `42`, `2000000000`, `3 phần`, `1 ký tự` là của demo. Tên dùng được: JWT, JWS, JWE, payload, header, signature, base64url, HS256 (chỉ như ví dụ trên hình, không đưa vào caption trừ khi cần), RFC 7519, RFC 7515, RFC 8725, OWASP, Python, `hmac`, `exp`, `iss`, `aud`.

### Nguồn

ID và URL lấy từ `research/sources.md` của tập này (sources.md ghi các trang đã mở ngày 2026-12-07). Publisher-prep không có công cụ web nên **chưa kiểm link** ở lượt này; người đăng mở lại trước khi dán (OWASP và docs Python là tài liệu sống; sources.md khuyên mở lại nếu quá 3 tháng).

| ID | Hạng | Nguồn / URL | Hỗ trợ |
|---|---|---|---|
| S1 | A | RFC 7519, JSON Web Token (JWT) — https://www.rfc-editor.org/rfc/rfc7519.txt | §1: JWT là payload của cấu trúc JWS (ký) hoặc plaintext của JWE (mã hoá); §4.1: không claim nào bắt buộc ở mọi trường hợp, "Applications using JWTs should define which specific claims they use and when they are required or optional"; §4.1.1/4.1.3/4.1.4: `iss`, `aud`, `exp` đều "OPTIONAL"; §4.1.4: `exp` có mặt thì phải kiểm trước khi chấp nhận. §1: cách đọc gợi ý của JWT là "jot" |
| S2 | A | RFC 7515, JSON Web Signature (JWS) — https://www.rfc-editor.org/rfc/rfc7515.txt | §1: JWS cung cấp bảo vệ tính toàn vẹn (integrity); §2/§7.1: base64url, Compact Serialization gồm ba phần cách nhau bằng dấu chấm |
| S3 | A | RFC 8725, JWT Best Current Practices — https://www.rfc-editor.org/rfc/rfc8725.txt | §3.1: thư viện MUST cho phép người gọi chỉ định tập thuật toán; §3.2 (trích RFC 7515 §5.2): ứng dụng quyết định thuật toán nào được chấp nhận, nếu không chấp nhận SHOULD coi JWS không hợp lệ |
| S5 | A | OWASP Cheat Sheet Series, JSON Web Token — https://cheatsheetseries.owasp.org/cheatsheets/JSON_Web_Token_Cheat_Sheet.html | JWS cho integrity và authenticity, không cho confidentiality; payload chỉ là base64url, không mã hoá, ai cầm token đọc được mọi claim; "Omitting privacy-sensitive information from a JWT is the simplest way of minimizing privacy issues"; phiên dùng JWT cần cách vô hiệu hoá phiên, deny list làm phiên không còn hoàn toàn stateless; iss/aud không bắt buộc |
| S6 | A | Python docs, `hmac` — https://docs.python.org/3/library/hmac.html | `hmac.compare_digest(a, b)` dùng cách so sánh chống phân tích thời gian, phù hợp cho mật mã |
| S8 | A (tự chạy) | `research/code/demo.py`, `snippet.py`, `output.txt` (Python 3.9.6) | token ba phần; payload đọc được không cần khoá; đổi 1 ký tự payload thì `verify` ra `False`; `exp` đã qua thì `False`; khoá khác thì `False`. Không có URL |

Không dùng trong publish: S4 (RFC 7518, không có trong lời) và S7 (NVD, CVE: brief ngoài phạm vi, không lên video). Không dùng nguồn nào ngoài `sources.md`; không dùng jwt.io (hạng C).

Caption dùng S5 (bắt buộc) và thêm S1 nếu còn chỗ; mô tả YouTube thêm S3, S2, S6.

### Bám fact-check

- **Chỉ nói về JWT đã ký (JWS).** Luôn giữ "JWT đã ký" hoặc "JWS" ở câu nói payload đọc được. **Không** viết "JWT không mã hoá" chung chung: JWE là loại mã hoá thật (S1 §1), video nhắc và để ngoài phạm vi. Không mô tả cấu trúc JWE; JWE compact có 5 phần nên "3 phần" chỉ đúng cho JWS.
- **Không gọi base64url là mã hoá.** Dùng "đổi dạng" hoặc "encoding". Payload "chỉ được đổi dạng chứ không bị giấu" (S5, S2).
- **"Đừng để thông tin nhạy cảm trong payload" là của OWASP, không phải của RFC.** Luôn mở bằng "Theo OWASP" (S5 là nguồn duy nhất; RFC 8725 không có câu này). Ví dụ "mật khẩu" trên hình là **ví dụ của kênh**, không thuộc S5: caption không nên viết "OWASP liệt kê mật khẩu"; tốt nhất không nhắc mật khẩu trong caption.
- **Chữ ký = toàn vẹn, không phải che giấu.** Viết "chữ ký cho biết nội dung chưa bị sửa" (S2 §1, S5). Không viết "chữ ký chống mọi giả mạo", "HS256 an toàn", "RS256 tốt hơn", "chữ ký đúng là token đáng tin". Video không nói ai tạo token.
- **Demo:** "đổi 1 ký tự payload thì `verify` báo `False`" là **kết quả của demo HS256 với khoá giả**, không phải khẳng định chung cho mọi thuật toán. Code là **bản tối giản**: chỉ kiểm chữ ký và `exp`, không kiểm `iss`/`aud`, cố định HS256; không viết "đoạn code này dùng được cho sản xuất".
- **Thuật toán:** viết "máy chủ **nên** tự quy định thuật toán được phép, không để token tự chọn" (RFC 8725; §3.1 là MUST lên **thư viện**, §3.2 là SHOULD lên **ứng dụng**). Không viết "phải", không viết "không bao giờ đọc `alg`" (verify vẫn đọc header). **Không** nhắc `none`/`alg=none` dạng khai thác, tên thư viện hay CVE.
- **exp/iss/aud:** theo RFC 7519 **đều là tuỳ chọn (OPTIONAL)**; "ứng dụng **nên** tự định rõ cái nào bắt buộc" (§4.1, "should"). **Không** viết "JWT luôn có exp", "phải có exp", "mọi JWT đều có iss/aud". Khung đúng: "kiểm các thông tin ứng dụng yêu cầu". Nếu `exp` có mặt thì phải kiểm (S1 §4.1.4); không nêu thời hạn cụ thể, không nêu leeway.
- **Thu hồi token:** vế "nếu máy chủ không lưu thêm gì thì token chưa hết hạn vẫn dùng được" là **suy luận có nguồn** (từ định nghĩa `exp` của RFC 7519 §4.1.4 và câu OWASP "you will need a solution for managing session invalidation"), **không phải câu trích nguyên văn**; chỉ nói thận trọng đúng như vậy. Vế "danh sách thu hồi... phiên không còn hoàn toàn không lưu trạng thái" là **theo OWASP** (S5), giữ "theo OWASP". Không viết "đừng dùng JWT cho phiên", không so sánh session với JWT, không nêu thời hạn token "chuẩn" (RFC và OWASP không đưa con số; OWASP chỉ nói "short expiration time").
- **Không phóng đại tiêu đề:** tiêu đề là câu hỏi; câu trả lời của video là "chữ ký bảo vệ tính toàn vẹn, không che nội dung, và phải kiểm đủ điều kiện". Không viết "JWT không an toàn", "JWT dở", "JWT an toàn" tuyệt đối. Không viết "luôn", "chắc chắn", "mọi", "tuyệt đối", "không bao giờ".
- **Token/khoá:** token trên hình, khoá demo và ô `password` đều giả; khoá `fake-lab-key-...` **không** lên hình và không đưa vào caption; không đưa chuỗi token vào caption.
- **Phần OPINION:** duy nhất câu "Theo mình, hãy kiểm xong rồi mới tin." (VO nhịp 9, hình có tấm viền đứt nét "Theo mình"). Mọi câu ý kiến thêm vào caption phải mở bằng "Theo mình". Không có EXPERIENCE. Phần giả định/suy luận: token/khoá/`password` giả; vế "vẫn dùng được nếu máy chủ không lưu thêm gì".

## TikTok

Caption vi:

```text
JWT đã ký (JWS) có chữ ký, nhưng phần nội dung (payload) chỉ được đổi dạng base64url chứ không bị giấu: ai cầm token cũng đọc được (demo Python, token và khoá giả).

Theo OWASP, cách đơn giản nhất là đừng để thông tin nhạy cảm trong payload. Chữ ký chỉ cho biết nội dung chưa bị sửa. Máy chủ nên tự quy định thuật toán được phép và kiểm các thông tin ứng dụng yêu cầu như exp, iss, aud (theo RFC 7519 đều là tuỳ chọn).

Theo mình, hãy kiểm xong rồi mới tin.

Nguồn hạng A: OWASP https://cheatsheetseries.owasp.org/cheatsheets/JSON_Web_Token_Cheat_Sheet.html
RFC 7519: https://www.rfc-editor.org/rfc/rfc7519.txt

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#baomat #jwt #authentication #python #laptrinh
```

Bật nhãn AI-generated. Bản en tạm dừng.

## YouTube Shorts

Tiêu đề: **JWT có thực sự an toàn?**

Biến thể: **JWT có thực sự an toàn? Chữ ký không giấu nội dung (demo Python)**

Mô tả vi:

```text
JWT đã ký (JWS) có chữ ký, nhưng phần nội dung (payload) chỉ được đổi dạng base64url chứ không bị giấu: ai cầm token cũng đọc được, không cần khoá. Theo OWASP, cách đơn giản nhất là đừng để thông tin nhạy cảm trong payload. Chữ ký chỉ cho biết nội dung chưa bị sửa.

Demo Python (token và khoá giả, bản tối giản): đổi 1 ký tự của payload thì bước verify báo False. Đây là kết quả của demo này, không phải khẳng định chung cho mọi thuật toán. Code trong video chỉ kiểm chữ ký và exp.

Chữ ký đúng vẫn chưa đủ. Theo RFC 8725, máy chủ nên tự quy định thuật toán được phép, không để token tự chọn. Sau đó kiểm các thông tin ứng dụng yêu cầu như thời điểm hết hạn (exp), bên cấp (iss), bên nhận (aud). Theo RFC 7519, các claim này đều là tuỳ chọn, vì vậy ứng dụng nên tự định rõ cái nào bắt buộc.

Thu hồi sớm: nếu máy chủ không lưu thêm gì thì token chưa hết hạn vẫn dùng được (suy luận từ định nghĩa exp của RFC 7519, không phải câu trích nguyên văn). Thêm danh sách thu hồi cũng được, nhưng theo OWASP, khi đó phiên không còn hoàn toàn không lưu trạng thái.

Video nói về JWT đã ký (JWS). JWT mã hoá (JWE) là loại khác, ngoài phạm vi video.

Theo mình, hãy kiểm xong rồi mới tin.

Nguồn:
S5 — OWASP, JSON Web Token Cheat Sheet: https://cheatsheetseries.owasp.org/cheatsheets/JSON_Web_Token_Cheat_Sheet.html
S1 — RFC 7519, JSON Web Token: https://www.rfc-editor.org/rfc/rfc7519.txt
S3 — RFC 8725, JWT Best Current Practices: https://www.rfc-editor.org/rfc/rfc8725.txt
S2 — RFC 7515, JSON Web Signature: https://www.rfc-editor.org/rfc/rfc7515.txt
S6 — Python docs, hmac: https://docs.python.org/3/library/hmac.html

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#baomat #jwt #authentication #python #laptrinh #Shorts
```

Ghi chú: mô tả có 5 nguồn (S5, S1, S3, S2, S6); nếu YouTube cắt, bỏ S6 rồi S2, S3 trước, rồi bớt đoạn "Video nói về JWT đã ký" và đoạn "Demo Python", giữ S5 (và S1 nếu còn chỗ) cùng dòng TTS. Tiêu đề chính 23 ký tự, biến thể 64 ký tự (cả hai dưới 100; theo đếm tay, đếm lại khi dán). Phụ đề đã burn vào hình; chỉ upload SRT làm phụ đề rời nếu cần, và xem preview để tránh hai lớp phụ đề chồng nhau. Khai báo giọng tổng hợp trung thực nếu Studio hỏi. Bản en tạm dừng.

## Facebook Reels

Caption vi:

```text
JWT đã ký (JWS) có chữ ký, nhưng phần nội dung (payload) chỉ được đổi dạng base64url chứ không bị giấu: ai cầm token cũng đọc được (demo Python, token và khoá giả). Theo OWASP, cách đơn giản nhất là đừng để thông tin nhạy cảm trong payload.

Chữ ký chỉ cho biết nội dung chưa bị sửa. Máy chủ nên tự quy định thuật toán được phép (RFC 8725) và kiểm các thông tin ứng dụng yêu cầu như exp, iss, aud; theo RFC 7519, các claim này đều là tuỳ chọn. Thu hồi sớm: nếu máy chủ không lưu thêm gì thì token chưa hết hạn vẫn dùng được; thêm danh sách thu hồi thì theo OWASP, phiên không còn hoàn toàn không lưu trạng thái.

Theo mình, hãy kiểm xong rồi mới tin.

Nguồn hạng A: OWASP https://cheatsheetseries.owasp.org/cheatsheets/JSON_Web_Token_Cheat_Sheet.html
RFC 7519: https://www.rfc-editor.org/rfc/rfc7519.txt

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#baomat #jwt #authentication #python #laptrinh
```

Bật công cụ khai báo AI khi đăng. Bản en tạm dừng.

## Câu hỏi ghim và nội dung ghim

Câu hỏi: **Trong dự án của bạn, payload của JWT đang chứa những gì, và phía nhận kiểm những thông tin nào (chữ ký, thuật toán, exp, iss, aud) trước khi tin token?**

Nội dung ghim:

> Tóm tắt (video nói về JWT đã ký, JWS; token, khoá và `password` trên hình là giả): payload chỉ được đổi dạng base64url, không bị giấu, ai cầm token cũng đọc được; theo OWASP, cách đơn giản nhất là đừng để thông tin nhạy cảm trong payload. Chữ ký cho biết nội dung chưa bị sửa (demo HS256, khoá giả: đổi 1 ký tự thì verify báo False). Máy chủ nên tự quy định thuật toán được phép, không để token tự chọn (RFC 8725). exp, iss, aud đều là tuỳ chọn theo RFC 7519; ứng dụng nên tự định rõ cái nào bắt buộc. Thu hồi sớm: nếu máy chủ không lưu thêm gì thì token chưa hết hạn vẫn dùng được (suy luận từ định nghĩa exp); thêm danh sách thu hồi thì theo OWASP phiên không còn hoàn toàn không lưu trạng thái. JWT mã hoá (JWE) là loại khác, ngoài phạm vi. Nguồn A: S5 https://cheatsheetseries.owasp.org/cheatsheets/JSON_Web_Token_Cheat_Sheet.html ; S1 https://www.rfc-editor.org/rfc/rfc7519.txt ; S3 https://www.rfc-editor.org/rfc/rfc8725.txt ; S2 https://www.rfc-editor.org/rfc/rfc7515.txt ; S6 https://docs.python.org/3/library/hmac.html

Khi trả lời comment:
- Giữ khung giáo dục và phòng thủ. Không hướng dẫn tạo hay giả token, không đưa chuỗi token hay khoá, không bàn cách vượt xác thực của hệ thống thật.
- Ai hỏi "vậy JWT không an toàn à / có nên dùng JWT không": video không kết luận "không an toàn"; chỉ nói chữ ký bảo vệ tính toàn vẹn, không che nội dung, và cần kiểm đủ điều kiện. Không so sánh JWT với session, không "đừng dùng JWT".
- Ai hỏi "có mã hoá payload được không": video chỉ nhắc có loại mã hoá thật là JWE (RFC 7519 §1, S1) và để ngoài phạm vi; không mô tả cấu trúc hay cách dùng. Không nói "JWT nào cũng đọc được".
- Ai hỏi "dùng HTTPS rồi thì payload có bí mật không": video không nói. Nếu cần, dẫn OWASP (S5): TLS ngăn đọc token trên đường truyền, nhưng claim vẫn lộ ở nơi khác như log ứng dụng, bộ nhớ trình duyệt, header referrer. Chi tiết TLS: dẫn tập về HTTPS (SEC-08) **chỉ khi đã đăng**.
- Ai hỏi `alg=none` hoặc "đổi thuật toán trong header": video không nói. Không mô tả cách khai thác; chỉ dẫn RFC 8725 (S3) để họ đọc phần phòng thủ; không nêu tên thư viện hay CVE.
- Ai hỏi "HS256 hay RS256 tốt hơn", "thuật toán nào nên chọn": video không nói; không so sánh, không khuyến nghị (HS256 trên hình chỉ là ví dụ của demo).
- Ai hỏi "token nên sống bao lâu": RFC và OWASP không đưa con số; OWASP chỉ nói nên dùng thời hạn ngắn. Không đưa con số "15 phút", "1 giờ".
- Ai hỏi "bắt buộc phải có exp/iss/aud không": theo RFC 7519 §4.1 chúng đều là tuỳ chọn; ứng dụng nên tự định rõ cái nào bắt buộc; nếu `exp` có mặt thì phải kiểm (S1 §4.1.4). Không nói "JWT luôn có exp". Không thêm quy tắc ngoài S1, S3, S5.
- Ai hỏi "thu hồi token thế nào / đăng xuất rồi token còn dùng được không": chỉ nói thận trọng như video (nếu máy chủ không lưu thêm gì thì token chưa hết hạn vẫn dùng được; danh sách thu hồi theo OWASP làm phiên không còn hoàn toàn không lưu trạng thái). Refresh token, cookie, chỗ lưu token: video không nói, không trả lời sâu (backlog có tập riêng về refresh token và cookie, nhưng chưa làm).
- Ai hỏi "đoạn Python này dùng được không": là bản tối giản, chỉ kiểm chữ ký và exp, khoá giả; không kiểm iss/aud; không khuyên dùng trong sản xuất. Không đưa khoá demo.
- Ai hỏi tên thư viện JWT hay lỗ hổng cụ thể: không đưa tên thư viện, CVE hay vụ việc (không có nguồn hạng A/B đã mở cho vụ việc nào).
- Không đưa thống kê, mức phổ biến, tên công ty.
- Nếu người xem kể sự cố thật: không trích tên khách hàng, tên công ty hay dữ liệu nội bộ.

## Gợi ý tập tiếp theo

- **Cùng series SEC (backlog, SEC-08):** **"HTTPS có bảo vệ mọi thứ?"** (TLS bảo vệ dữ liệu trên đường truyền, không sửa lỗi ứng dụng), dự kiến thứ 4 tuần sau theo lịch xoay vòng §9. **Trạng thái thật** (`episodes/2026-094-sec08-https-co-bao-ve-moi-thu/status.yaml`, 2026-12-07): `fact_check: passed`, `qa: passed`, `stage: production`. Tập này **chưa `publish-ready`** (còn chờ nghe phát âm); SEC-02 (XSS) phải đăng trước nó; tiêu đề và caption theo `publish.md` của tập đó khi có.
- **Tập đứng ngay trước trong series:** SEC-06 "Hashing và Encryption có giống nhau?" (`episodes/2026-092-sec06-hashing-va-encryption-co-giong-nhau/`): `fact_check` và `qa` passed, `stage` còn `production`, danh sách nghe phát âm còn mở (theo `status.yaml` và `publish.md` của tập đó; đối chiếu lại khi đăng). Nên đăng SEC-05 và SEC-06 trước SEC-07 theo thứ tự backlog; không bắt buộc về nội dung. Đối chiếu `status.yaml` của SEC-05 khi đăng.
- **Lịch xoay vòng (§9):** SEC đăng thứ 4, video kế tiếp trong tuần là SWE ngày thứ 5; **tập SWE kế tiếp chưa đăng theo thứ tự backlog**. Người điều phối xác nhận tập SWE nào đã đăng; publisher-prep không có danh sách đã đăng nên không tự chọn.

## Việc chủ kênh quyết

1. **Cỡ chữ nhãn phụ dưới docs/04:** docs/04 yêu cầu nội dung ≥ 44 px, code ≥ 36 px. Theo qa.md: nhãn phụ (nguồn, `Ví dụ giả định`, `demo: chỉ kiểm...`) ≈ 28–30 px, `✓`/`✗` ≈ 25–30 px, code 34 px (< 36), trong khung đối xứng 720 px; storyboard và BUILD-NOTES ghi "chrome ≥ 30 px". Mục mở đã biết của chuỗi, QA chỉ ghi nhận, chờ chủ kênh duyệt. Chủ kênh quyết: chấp nhận cho tập này, hay yêu cầu motion-producer tăng cỡ chữ rồi QA lại. Xem trên điện thoại thật.
2. **30 fps chưa thử nền tảng thật:** docs/04 ghi 30 fps là chuẩn chung và 24 fps là chuẩn của Lemo, chưa xác nhận với từng nền tảng; tập này dùng 30 fps vì style `security-xray` (STYLE.md §5) quy định. Theo ghi chú của người điều phối, SEC-08 và SEC-10 cũng 30 fps theo style, SEC-09 là 24 fps (publisher-prep chưa tự đối chiếu các tập đó). Đăng nháp/riêng tư trên từng nền tảng và xem phim sau khi nền tảng mã hoá lại (đường quét chuyển cảnh, tem phán xét).
3. **Giấy phép VieNeu-TTS:** `assets/LICENSES.md` của tập ghi hai xác nhận của người dùng: (a) **2026-10-26**, `series/dinh-sinh/publish-notes.md`; (b) **2026-11-27**, ghi ở `episodes/2026-063-*/assets/LICENSES.md` và SEC-03. **Tên và phiên bản giấy phép gốc của mô hình chưa có trong repo** (không tự ghi tên giấy phép); chủ kênh nên bổ sung nếu có, vì hiện chỉ dựa vào xác nhận của người dùng.
4. **Cách đọc JWT:** giữ `jay double-u tee` hay đổi sang `jot` sau khi nghe (xem ghi chú ở danh sách nghe). Lựa chọn mở, ảnh hưởng 3 lần đọc (nhịp 1, 2).
5. **Minor còn mở của QA delta (không chặn gate; chưa ai quyết sửa hay chấp nhận):**
   - **m4'** tem `✗ verify: False` đặc ≈ 1,1 s (30,51 → 31,62; 1,5 s kể cả quét) < 1,5 s mục tiêu của style, trên mức 1,2 s của docs/04 nếu tính cả quét; QA chấp nhận vì tem có `✗` + chữ "False" + viền đỏ, trùng lời "báo sai" và phụ đề, và `Kết quả thật từ demo` giữ ≈ 2,0 s. Giới hạn do khe lặng VO.
   - **m1'** `still_valid` ("Chưa hết hạn → vẫn dùng được, nếu server không lưu thêm gì") hiện 3,3 s cho 14 từ (52,70–55,97) và `owasp_rule` ("Theo OWASP: đừng đưa thông tin nhạy cảm vào payload") hiện ≈ 3,9 s cho 12 từ (20,5–24,36): đọc gấp ≈ 4,2 từ/s, cùng nội dung với VO và phụ đề (người tắt tiếng vẫn có đủ hedge qua phụ đề). Sửa cần thêm `--gap-before` và dựng lại TTS (storyboard "Giữ hình để đọc").
   - **m9** cú cắt cứng sau mỗi lần quét (độ sáng trung bình nhảy ≤ 12/255 trong 1 khung; không nhấp nháy, không flash trắng).
   - **m10** hai dấu chấm giữa ba khối B2 (8,6–18,2 s) thấp hơn tâm khối ≈ 17 px (đúng ý "dấu chấm", nhìn hơi lệch).
   - **m12 (cần nghe)** âm báo đứng riêng trong khe lời cao hơn lời: 5,2 s (−10,8 dBFS), 11,4–11,5 s (−7,5), **27,2 s (−4,3 dBFS, tone tem True, ≈ 9 dB trên lời trung vị)**, 64,3 s (−9,0); không clip. Nếu tone 27,2 s chói thì hạ 4–6 dB (chỉnh `mix.py`).
   - `STANDBY` tương phản 3,1:1 lúc tắt dần (≤ 1 s, cố ý, hiệu ứng tắt máy).
   - Tâm mực lệch có chủ ý đã ghi trong storyboard: tên `phần đầu/phần nội dung/chữ ký` ở B2 và nhãn mốc `token phát/đăng xuất/hết hạn` ở B8 có tâm mực **528,5** (căn theo khối/mốc đối xứng quanh 540); tấm soi B9a rộng 176–903 do camera đẩy 2,8% (chữ trong 180–900).

## Việc con người làm trước khi đăng

1. **Nghe hết "DANH SÁCH NGHE BẮT BUỘC"** ở trên (toàn bộ 0–70,5 s, kèm nhạc), theo thứ tự: **OWASP** (≈ 21,1–21,7 và ≈ 57,7–58,7 s), **JWT** (0,56–1,58; 6,88; 11,82–12,76 s), **token** (19,2; 36,9; 42,1; 54,0 s) và **Python** (33,0 s), **tiếng quét ở 9 khe nối nhịp** (6,16; 18,22; 24,36; 31,54; 37,36; 43,10; 51,16; 61,14; 66,24 s) cùng **âm báo** (27,2; 5,2; 11,4; 64,3 s), từ Việt **"sửa"** (≈ 28,6), **"chữ ký"** (37,7), **"hạn"** (≈ 46,4), **"xong"** (65,5), **"giấu"** (14,9; 26,6; 63,7 s), **nhịp ngắt sau "Theo mình,"** (64,5–65,4 s), **nhạc có lấn lời không**. Nếu có lỗi: làm theo "Nếu nghe sai" (đổi `tts`, tạo lại nhịp, dựng lại mốc, QA delta lại).
2. Cập nhật cột `status` của `pronunciation.tsv` (hiện cả 4 dòng `ear?`). **Chưa đổi `stage` sang `publish-ready` khi bước 1 chưa xong.**
3. Quyết các mục ở "Việc chủ kênh quyết": cỡ chữ nhãn phụ và `✓/✗`, 30 fps, giấy phép TTS, cách đọc JWT, và các minor m4', m1', m9, m10, m12 (sửa hoặc chấp nhận).
4. Xem preview trên ba app: safe zone (chữ nội dung nằm trong x 180–900, y 262–1297; phụ đề y ≈ 1330–1440 so với vùng caption/tên kênh ở dưới và nút UI bên phải); nhãn `Ví dụ của kênh: mật khẩu` hiện cùng ô `✗ password` (≈ 22,6–24,4 s); tem `True`/`False` ở B4 (27,2 và 30,5 s) đọc kịp; nhãn TTS ở outro (67,5–70,4 s) không dính phụ đề; 30 fps sau khi mã hoá lại.
5. Bật nhãn AI: Facebook Reels bật, TikTok bật AI-generated, YouTube trả lời trung thực nếu Studio hỏi. Giữ nguyên dòng chân mô tả và ít nhất link S5 trên mỗi caption.
6. Mở lại S5, S1, S3, S2, S6 trước khi dán (publisher-prep chưa kiểm link; OWASP và docs Python là tài liệu sống). Đối chiếu caption với mục "Bám fact-check": chỉ nói JWT đã ký (JWS), "Theo OWASP" cho câu đừng để thông tin nhạy cảm, "nên" (không "phải") cho thuật toán và claim, exp/iss/aud là tuỳ chọn (không "luôn có exp"), thu hồi nói thận trọng, không `alg=none`, không token hay khoá, không số thời hạn/mức phổ biến/CVE/tên thư viện, "Theo mình" chỉ cho câu ý kiến.
7. Đo và ghi lại những gì qa.md delta chưa có cho `exports/`: kích thước file, md5 của bản render mới; xác nhận tên file SRT (`subtitles_vi.srt`) và `poster.jpg` có đúng bản mới (khung 31,2 s).
8. Chọn bìa: `exports/poster.jpg` (khung 31,2 s, cả hai tem hiện) hoặc khung B1 (frame 0) nếu muốn nhấn vào ý "payload đọc được"; xem crop từng nền tảng.
9. Chọn lịch đăng (SEC vào thứ 4). Theo thứ tự backlog nên đăng SEC-05 và SEC-06 trước nếu chưa đăng. Con người tự đăng. Đăng xong mới ghi URL vào `status.yaml` (`published`) và chuyển stage. Agent không publish.
