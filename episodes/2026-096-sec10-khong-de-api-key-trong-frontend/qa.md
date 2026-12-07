# QA — SEC-10 Vì sao không nên để API Key trong frontend? (render 2026-12-07, 63,50 s, 30 fps, instruction-manual)

- **Người kiểm:** qa-reviewer độc lập. Chỉ đo và xem `exports/sec10-khong-de-api-key-trong-frontend.vi.mp4`, `subtitles_vi.srt`, `poster.jpg`. Không sửa video/script/storyboard.
- **Phương pháp:** ffprobe, ffmpeg (ebur128 peak=true, silencedetect, signalstats), trích 127 khung 2 fps full-res 1080×1920 + 635 khung 10 fps (đo thời gian giữ chữ) + crop phóng to các chỗ nghi ngờ (hook, B2a, B3, B4a, B4b, B5b + cận cổng/✗, B6, B7a, B7b); đo tâm mực x (luma < 120 và < 200) bằng PIL, theo từng dải chữ và theo cụm hình; đối chiếu `text.vi.json`/`onscreen.json` với `research/code/output.txt`; chạy lại `python3 -I research/code/onscreen_sec10.py` (OK, 14 dòng code, 38 nhãn); so SRT với `vo.json`; đối chiếu `mix.py` với thư viện Lemo để kiểm nguồn nhạc.
- **Không làm được:** không nghe audio (không có thiết bị nghe). Mọi nhận định về giọng đọc và nhạc chỉ dựa trên số đo và `vo.json`; phần phát âm tiếng Anh là danh sách nghe ở mục 6, không chặn gate.

## KẾT LUẬN: ĐẠT (gates.qa = passed) — 0 blocker, 0 major, 8 minor

Nội dung trên hình khớp từng ký tự với script v1.1 và bảng delta đã pass; mọi khung có key đều có nhãn "Ví dụ giả định ... key giả"; hook đủ thông tin khi tắt tiếng; số đo kỹ thuật đạt (true peak −1,7 dBTP đạt nhưng sát ngưỡng). Không có chồng chữ/nét đè lên chữ. Các lỗi còn lại là minor về bố cục và nhịp, không đổi sự thật và không ảnh hưởng độ an toàn của nội dung. Còn việc con người phải làm trước khi đăng: **nghe toàn phim** theo danh sách mục 6 (mọi thuật ngữ trong `pronunciation.tsv` vẫn `ear?`).

---

## Lỗi

### BLOCKER
Không có.

### MAJOR
Không có.

### MINOR

| # | Thời điểm | Lỗi | Bằng chứng | Gợi ý |
|---|---|---|---|---|
| m1 | 26,5–28,9 s (B4b) | Hàng ba khối Trình duyệt / Server / Dịch vụ không cân đối quanh 540: riêng ba vật vẽ x 203–849 (tâm **526**, lệch −14 px); hộp bao gồm cả nhãn x 203–879 (tâm 541) nên số đo tổng của producer (540,5) đúng nhưng hàng vật bị lệch trái (khoảng hở laptop–server ≈ 93 px, server–khối phải ≈ 123 px; nhãn `Dịch vụ ngoài` rộng hơn khối). Storyboard (risk 5) đã báo nhãn bất đối xứng, chưa báo vật. | band đo khung 28,0 s; crop B4b | Dời khối phải sang trái ≈ 14 px hoặc ghi lệch vào storyboard. |
| m2 | 36,5–38,4 s (B6a) và 44,0–46,4 s (B7a) | Trạng thái giữa chừng của hiệu ứng vào cảnh lệch trục: B6a chỉ có thẻ trái (tâm **344,5**) khoảng 1,9 s trước khi thẻ phải vào; B7a trước khi khung nét đứt vẽ (đến ≈ 46,4 s) cụm hai vật tâm **519,5** (−20 px), sau đó 541,5. Trạng thái cuối đều cân. Storyboard không ghi đây là lệch có chủ ý. | đo cụm y 385–1275 mỗi 0,5 s | Ghi vào storyboard "lệch có chủ ý khi reveal", hoặc cho đối tượng đối xứng vào cùng lúc / vẽ khung nét đứt sớm. |
| m3 | 9,4–11,15 s (B2a) | `Network trong DevTools: xem request/response` + `Nguồn: MDN` (8 từ, 2 dòng dài, không còn VO nâng đỡ) chỉ hiện đủ đậm ≈ **1,6 s** (đo 10 fps). Đọc được nhưng nhanh, thấp hơn quy tắc ~0,3 s/từ (~2,4 s). Chữ này không quyết định nội dung (nguồn phụ). | đo 10 fps: t=9,5 dur=1,6 | Vào sớm ≈ 0,5 s hoặc giữ qua B2b (có chỗ trống ở cửa sổ này). |
| m4 | 46,8–48,5 s; 52,6–54,1 s; 48,9–50,5 s | `old_copy` "Bản cũ có thể đã bị tải (suy luận)" (8 từ) 1,7 s; `commit_note` 1,6 s; `sum_not_file` 1,5 s; `revoke`/`src_revoke` 1,6 s. Đều ≥ 1,5 s (đạt ngưỡng của series, ≥ 1,2 s của docs/04) và trùng với lời đọc nên đọc kịp, chỉ ghi nhận. Không có mảnh nào < 1,5 s (ngoại trừ reveal từng số của `[200, 200, 200, 429]`, có chủ ý). | đo 10 fps | Không bắt buộc. |
| m5 | 30,0–36,0 s (B5) | Bốn dòng chữ xếp sát nhau ở đáy: `Giới hạn 3 lần/client ...` (y 1184–1215), `Nguồn: OWASP` (1236–1267), nhãn `Ví dụ giả định · key giả` (1282–1310), rồi phụ đề (1347). Khoảng hở 21 / 15 / 37 px; khác độ đậm nên đọc được và không chạm nhau, nhưng `Nguồn: OWASP` dính nhãn giả định (15 px) dễ đọc như một khối. | band 34,5 s | Tăng khoảng hở ≥ 24 px hoặc dời nguồn lên gần `need_server`. |
| m6 | 23,8–25,9 s (B4a) | Đáy vòng kính lúp (y 1266) cách đỉnh nhãn `Ví dụ giả định · key giả` (y 1282) chỉ **16 px**; mốc ≥ 20 px chỉ áp cho B1 nên không vi phạm, nhưng sát hơn B1 (B1: vòng đáy 1299–1305 → nền phụ đề 1333: 28–34 px, đạt). B1: nhãn phụ `Người dùng của trang...` (đáy y 390) cách vòng nhỏ quanh key (đỉnh y 400–406) ≈ 10–16 px. | band 24,0 s, 0 s | Thu bán kính vòng B4a ≈ 8 px. |
| m7 | toàn phim | Cỡ chữ thấp hơn docs/04 (nội dung ≥ 44, code ≥ 36): nhãn/nguồn/stamp ≈ 30 px, code 34 px, phụ đề 40 px, chữ trích 36 px. Đây là lệch đã biết do khung nội dung 720 px, có ghi ở storyboard; giống ghi nhận m5 của SEC-06. Kết hợp với hook (chữ 30 px) là rủi ro đọc trên điện thoại. | crop hook, B2a, B5 | Chủ kênh duyệt; nếu muốn khắc phục: tăng stamp và nhãn phụ lên ≥ 34 px. |
| m8 | 10,5 s; 34,6 s; 54,0 s | Chi tiết hình nhỏ: (a) B2a lúc tệp dừng ở laptop có một mảnh trắng hình bình hành (dấu vết mũi tên/tệp) nằm sau key và tệp đè mép đáy laptop; (b) B5b dấu ✗ đỏ chạm đỉnh trụ phải của thanh chắn (ở lần 4, đúng ý đồ "bị từ chối" nhưng đè lên nét vật), đồng hồ đếm vắt qua mép trái máy chủ; (c) B7a/B7b key cũ và tệp nằm đè mép laptop trong khung nét đứt (đúng ý đồ "bản cũ ở máy"); (d) khung 54,0 s (đang tilt) có một vệt key mờ và nhãn `Ví dụ giả định` không hiện trong 1 khung. Không có chồng chữ lên chữ hay nét lên chữ. | crop `z_gate`, `z_b2a_full`, `c_b7a` | Không bắt buộc; (a) nên làm sạch trước khi đăng. |

---

## Checklist

### Nội dung
- [x] **Chữ/code/số trên màn hình khớp script v1.1 và bảng delta:** `text.vi.json` 38 nhãn đối chiếu từng chuỗi với cột Δ; code BAD/REGEX/GOOD khớp `demo.py` (đã chạy lại `onscreen_sec10.py`: OK); `['demo-key-7f3a9c21']`, `[GOOD] key trong bundle: []` (27 ký tự), `[200, 200, 200, 429]` khớp `output.txt`; regex `r"demo-key-[0-9a-f]{8}",`; `OWASP ASVS 5.0.0, mục 13.3.1`; `Tham khảo: MITRE CWE-798`. Đã đọc crop full-res hook, B2b, B3, B4a, B4b, B5b, B6, B7a, B7b, B8b, outro. Không có `demo-key-5b8e0d44`, tên nhà cung cấp, URL thật, key thật.
- [x] **Nhãn "Ví dụ giả định · key giả" có trên mọi khung có key**: B1, B2–B7 (chân trang), B8–outro ("Ví dụ giả định, key giả"); trừ các khung đang tilt (50,5, 54,0: mờ 1 khung, xem m8d). Key luôn là `demo-key-7f3a9c21`.
- [x] **Nhãn opinion/assumption:** `suy luận` (B3 khung nét đứt; B7a khung nét đứt) có cả ở VO ("đây là suy luận của mình"; "có thể đã bị tải") lẫn hình; `Theo mình:` khung nét đứt ở B8b + VO "Theo mình"; "Ví dụ giả định" cho `Giới hạn 3 lần/client`. Hedge vẫn còn: "Một số dịch vụ", "quyền rất hẹp", "chưa chắc", "có thể", "không phải bảo vệ tuyệt đối".
- [x] **B6 không vẽ key bí mật to hơn key công khai:** hai thẻ cùng kích thước (x 180–510 / 570–900); key bí mật chỉ lộ vành ra khỏi thùng kín, nhỏ hơn key công khai; không chữ "quyền rộng", "dễ vượt"; hàng rào hở một đoạn ở 41,6 s kèm `≠`.
- [x] **B5b không thành hướng dẫn tấn công:** người không mặt, tay bấm gửi 4 lần, 3 lần cổng mở, lần 4 thanh chắn hạ + ✗ `bị từ chối`; không payload, không tên công cụ, không cách vượt giới hạn; nhãn "ví dụ giả định" đi kèm số 3. Hình người đơn giản, đứng nghiêng, không mặt.
- [x] **Không chip mã tập** (không "SEC · 10"); số bước 1–7 chỉ là thứ tự.
- [x] **Phụ đề khớp lời đọc:** 26 cụm, ghép lại = đúng văn bản 9 nhịp của `vo.json` (so NFC từng từ: True); ≤ 2 dòng × 30 ký tự (tối đa 30); không có hai cụm đã cắt; chữ Latin giữ nguyên (API key, JavaScript, OWASP, ASVS, server, file, build, key); VO không có số nên không có chữ số. Cụm ngắn nhất 1,57 s (cue 5), 1,61 s (cue 20). Cue 8 và 9 tách "thuộc nhóm | đó" giữa hai cụm (minor, đọc nối được). Cue outro kéo đến 62,56 s (VO hết 62,06; chấp nhận).
- [x] **Nhãn TTS-AI cuối:** `Giọng đọc tạo bằng TTS (AI)` hiện từ 59,0 s đến hết (63,5 s), căn tâm 539,5.
- [~] **Mô tả TTS:** chưa có `publish.md`; nháp trong `storyboard.md` đã có câu "Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS)". Không áp dụng "làng hư cấu" (không phải Đình Sinh). `publisher-prep` phải đưa danh sách nghe (mục 6) vào `publish.md`.
- [x] **PII/nhạy cảm:** không có PII, credentials thật, tên khách hàng/công ty, terminal hay tab trình duyệt ở bất kỳ khung nào. Nội dung chỉ ở mức giáo dục/phòng thủ; regex chỉ khớp tiền tố giả; không hướng dẫn tìm key trên site thật.
- [~] **Giọng TTS:** *chưa nghe được* (xem mục 6). Dựa trên `vo.json`: VO 58,66 s (≤ 82 s), tổng 62,06 s (≤ 88 s); khoảng ngắt 0,3 s giữa nhịp; không thấy lời bị cắt (xem mục kỹ thuật).

### Kỹ thuật (đo lại trên mp4, không dùng số của producer)
- [x] **Video:** H.264 High, **1080×1920**, **30/1 fps** CFR (1905 khung), yuv420p, color_range tv, bt709 (space/transfer/primaries), progressive. fps 30 theo style instruction-manual (docs/04 ghi Lemo 24: ngoại lệ đã ghi trong storyboard "Chỗ lệch có chủ ý" mục 4 và BUILD-NOTES; chưa xác nhận với từng nền tảng).
- [x] **Audio:** AAC-LC 48 kHz stereo, 189 kb/s. Container mov/mp4, **moov ở byte 36 (trước mdat)** = faststart. Bitrate tổng 606 kb/s, file 4,81 MB.
- [x] **Thời lượng:** video 63,500 s, audio 63,500 s (khớp nhau). VO đến 58,66 s, outro 59,26–62,06 s, đuôi nhạc đến 63,5 s. Đạt: VO ≤ 82 s, tổng ≤ 88 s (và trong khung 30–90 s).
- [x] **Âm lượng** (ebur128 trên AAC xuất ra): integrated **−14,1 LUFS** (mục tiêu −14 ± 1, đạt), LRA 2,0 LU, **true peak −1,7 dBTP** (ngưỡng ≤ −1,5: **đạt, dư 0,2 dB, sát ngưỡng**; sample peak −2,2 dBFS; không clip). Ghi nhận: nền tảng có thể re-encode làm TP nhích lên; nếu muốn dư an toàn, hạ 0,5 dB.
- [x] **Khoảng lặng:** silencedetect −45 dB chỉ có 58,79–59,33 s (giữa VO và outro, 0,53 s, đúng thiết kế). Ở −38 dB: 17,13–17,49 s (ngắt câu trong nhịp 3, ≈ 0,36 s), 60,36–60,54 s, và đuôi 62,74–63,5 s (chuông tắt dần). Lời không bị cắt: năng lượng cuối mỗi nhịp tắt tự nhiên, tail của nhịp 8 đến ≈ 58,75 s; câu đầu "Trang" bắt đầu ngay sau 0,05 s (cú vào lời trực tiếp, mẫu đầu ≈ 0, không click).
- [x] **Nhạc không lấn lời:** theo `mix.py` lời hơn nhạc 14 dB, hơn foley 12 dB, duck theo mask lời (đo từ nguồn, không đo được stem trong mp4). Nhạc dừng cứng: 16,5 s (20 ms fade-out, im 0,9 s, nhạc vào lại squared 0,4 s) và 34,2 s (im 0,75 s); foley cũng lặng 0,19 s quanh mốc; con dấu ✗ rơi sau 0,2 s (H.b3_x, H.b5_x). Cả hai chỗ lời đang nói, nhạc nền nhỏ (−14 dB so với lời) nên không đoán được độ "giật": cần nghe (mục 6).
- [x] **Nền thật:** thiết kế `#F4F1EA` (244,241,234); đo trên mp4 (vùng 40×40 ở 4 khung): (240,239,232) → lệch (4, 2, 2) ≤ 5, đạt. Lỗi yuvj444p đã được sửa (không còn nền xám/đậm). Độ sáng trung bình 218,3–223,0; khác biệt độ sáng giữa 2 khung liền kề lớn nhất 0,87/255 → không nhấp nháy.
- [x] **Nhạc và license:** `assets/LICENSES.md` ghi "marimba, glockenspiel, hand_chimes (VCSL); cellos_pizz, upright (VSCO 2 CE), CC0". **Đã kiểm thật:** `mix.py` gọi đúng các nhạc cụ đó (`cellos_pizz`, `marimba`, `glockenspiel`, `upright`, `hand_chimes`) qua `core.audio.sampler`; registry của Lemo (`sampler.py` dòng 76, 112, 114, 119, 126) cho: `cellos_pizz` và `upright` thuộc `vsco2ce/` (VSCO 2 CE), `marimba`, `glockenspiel`, `hand_chimes` thuộc `vcsl/` (VCSL); bảng license của sampler: VSCO 2 CE = CC0 1.0, VCSL = CC0 1.0. Không dùng piano Salamander (CC BY). Foley tổng hợp bằng code (đúng với "tự tạo"). Không có lỗi ghi sai nguồn nhạc như một số tập trước. `video/CREDITS` khớp. Font Inter, JetBrains Mono OFL, có file `OFL-*.txt`. Ghi chú: giấy phép gốc của mô hình VieNeu vẫn "chưa có trong repo" (mục mở đã ghi, không thuộc tập này).

### Khả năng xem
- [x] **Hook (0–3 s), khi tắt tiếng:** frame 0 đã có `Ví dụ giả định · key giả`, `Người dùng của trang có thể đọc file này`, tệp `app.js` có key vàng, vòng kính lúp với 6 dòng code, dòng `"demo-key-7f3a9c21";` được tô, và phụ đề "Trang web này gọi dịch vụ ngoài, và API key nằm ngay". Hiểu được ý "key nằm trong file người dùng đọc được" mà không cần lời. Không cận cảnh cắt chữ (push ≤ 2,8 %: vòng đáy 1299–1305). Highlight vàng ở frame 0 nhạt, đậm lên từ ≈ 2 s. Poster: khung 4,5 s, đủ thông tin, tâm 539,5, nhưng phụ đề trên poster ở giữa câu ("trong file JavaScript. Ví dụ giả định, key giả,") và không có tiêu đề chữ (minor, publisher-prep có thể đổi khung).
- [x] **Safe zone/khung:** chữ nằm trong x 214–879 ở mọi khung đo (hai thẻ B6: 178–901, lệch 2 px so với 180/900); y chữ nội dung 252–1315; phụ đề ≤ 2 dòng, đáy chữ **y = 1433 ≤ 1440**; số bước góc trên trái (ngoại lệ ghi trong storyboard); khung đầu hook đỉnh stamp y 252–271 ≥ 250.
- [x] **Phụ đề:** căn tâm 539,0–539,5 ở mọi cụm đo; vạch vàng 8 px mép trái (ngoại lệ ghi trong storyboard); cps cao nhất 24,3 (cue 8, 24; cụm 1,85 s), còn lại ≤ 22,8.
- [~] **Không chồng nhau ngoài ý đồ:** không có chữ đè chữ, không nét đè lên chữ, không nhãn dính hộp ở bất kỳ khung 2 fps nào, kể cả các khung tilt (13,5, 21,5, 29,0, 36,0, 43,5, 50,5, 54,0: chữ đang mờ chuyển động, không cần đọc). Chỉ ghi nhận các chi tiết nhỏ ở m6, m8: chạm/đè nét vật với vật có ý đồ. Vòng kính lúp B1 cách nền phụ đề 28–34 px (đạt ≥ 20); B4a vòng cách nhãn stamp 16 px (m6).
- [x] **Căn giữa x=540 (đo tâm mực):** tiêu đề tấm nhãn B1 539,5; dòng giải thích 539,5; vòng kính lúp B1 539,5 (cả sau push); cụm hình B1/B2b/B3/B4a/B5/B8/outro **539,5–541,0** ở mọi trạng thái nghỉ; cụm B4b 541,0 (xem m1); B5a/B5b 540,0; hai thẻ B6 539,5; ô ý kiến B8b 539,5 (key + dấu `?` đặt cạnh; key ở 540 theo storyboard, nhóm key+`?` tâm 606: có chủ ý); key outro 539,5; nhãn TTS 539,5; stamp 539,5; phụ đề 539,0–539,5. Lệch ngoài ±1 px chỉ còn các trạng thái giữa chừng và m1, m2. Số bước (x 180–260) là ngoại lệ đã ghi. Hộp chữ ở hook (caption + `chip_fake_prefix`) 539,5; thanh `bị từ chối` đặt dưới `429` (tâm 695,5) là phụ thuộc vào số, có chủ ý.
- [x] **Thời gian đọc chữ (đo 10 fps, trừ fade):** không mảnh chữ nào < 1,5 s (trừ reveal `[200` / `, 200` / `, 200` / `, 429]` từng 0,5 s theo từng lần bấm, đúng thiết kế); ngắn nhất ≈ 1,5–1,7 s (m3, m4). `res_regex` 11,7→13,35 s (1,65 s), `chip_fake_prefix` cùng mốc. `Nguồn: OWASP` luôn có trong cả B5 (29,3–36,0 s), đủ lâu.
- [x] **Tương phản:** mực `#1E1D1B` trên nền ≈ 16:1; nhãn nhỏ (`Tham khảo: MITRE CWE-798`, `Nguồn: OWASP`, `Thu hồi: OWASP`) dùng cùng màu mực, đủ nét ở 100 % (nhãn `Tham khảo` hơi nhạt hơn, vẫn đọc được).
- [x] **Vàng:** một key vàng mỗi lúc: B1–B2 (trong tệp), B3 (bay vào hộp, ✗), B4 (vàng → trắng trên máy chủ), B6 (key công khai vàng → trắng), B7 (key cũ xám + ✗, key mới vàng), B8b/outro (một key vàng). Highlight vàng nhạt dòng key ở B1/B2b là cùng khái niệm "key".
- [x] **Không nhấp nháy mạnh:** xem trên.

### 6. Phát âm tiếng Anh (YÊU CẦU BẮT BUỘC của người dùng; không nghe được audio; ASR Anh không đáng tin; KHÔNG chặn gate)

Mốc giây lấy từ `video/words.json` (Whisper-vi căn từ, ± 0,2 s) và cue SRT khi ASR thiếu từ. Cột "nghe" là việc cần người làm; cột "ASR" là bằng chứng sơ bộ có sẵn từ `research/tts-notes.md` / `vo.json`.

**Danh sách nghe theo ưu tiên (1 = quan trọng nhất)**

| Ưu | Thuật ngữ (cột tts) | Mốc nghe (s) | ASR đã có | Cần nghe gì |
|---|---|---|---|---|
| 1 | **OWASP** (`oh wasp`) | **12,86–13,42** (nhịp 3, "Theo tiêu chuẩn OWASP ASVS") | mọi biến thể FAIL (OWASP, O W A S P, owasp, oh-wasp, oh wosp, oh waasp); `oh wasp` nghe ra "OWASD"; Whisper-vi: "owasprhts" | đọc ra "oh wasp" hay "ô quát/ô-oát" hay đánh vần lệch; còn xuất hiện lại ở chữ trên hình/phụ đề (không đọc) và ở nhịp 3 duy nhất |
| 2 | **A P I key** | **1,88–2,62** (nhịp 1, câu hook) | "A P I key" PASS, "API key" FAIL (IPI key); Whisper-vi: "a phía iKey" | nghe rõ A–P–I (đánh vần), và key = "kee" không thành "kê/ki" ngay ở 3 giây đầu |
| 3 | **ASVS** | **13,42–14,62** (nhịp 3) | "ASVS" PASS, "A S V S" FAIL; Whisper-vi "ASTS" | nghe đánh vần chữ cái hay đọc liền "ác-vơ-s"; dài 1,2 s |
| 4 | **key** (cô lập) | nhịp 6: ≈ **38,0** ("loại key thiết kế", cue 16 36,46–38,93); nhịp 7: ≈ **45,2** ("Xoá key khỏi mã", cue 19), ≈ **49,3** ("thu hồi key cũ"), ≈ **50,0** ("key mới", cue 21); nhịp 3 **14,84**; nhịp 4 **22,74**, **25,5**; nhịp 8 **51,74**, **56,02**, **57,0** | ASR-vi nghe "khi"/"ký" ở nhịp 6 và 7 (3 lần "ký" dù đã chọn seed 1); ASR-en "keys" (coi PASS) | có ra /kiː/ ("kee") ở mọi chỗ, nhất là nhịp 7 (bốn lần liên tiếp), có thành "kê/ký/khi" không |
| 5 | **file** | **3,18** (nhịp 1), **16,68**, **17,86** (nhịp 3), **53,62** (nhịp 8) | ASR-en nghe "files" (coi PASS); "a file" FAIL | /faɪl/ "phai" hay "phi-lờ"/"fi" |
| 6 | **server** | **23,14**, **26,8**, **27,78** (nhịp 4); **29,58**, **34,4** (nhịp 5); **52,3** (nhịp 8) | PASS | "SUR-ver" tự nhiên, không "sơ-vơ" quá Việt |
| 7 | **build** | **16,84** ("file build") | PASS | /bɪld/ |
| 8 | **JavaScript** | **3,32–3,94** (nhịp 1), **8,56–9,2** (nhịp 2, Whisper tách "Java Script"), **18,02–18,54** (nhịp 3) | PASS | "JAH-vuh-script", không đọc rời "Java / Script" cách xa |
| 9 | Ngắt nhịp | 0,3 s giữa nhịp; ngắt câu trong nhịp 1 sau "JavaScript." (3,94→4,34, 0,4 s); nhịp 3 sau "file build." (17,13–17,49 im) | — | tự nhiên, không đứt giữa cụm "nằm trong mã nguồn hay file build" |
| 10 | Nhạc dừng cứng | **16,5 s** (trước ✗) và **34,2 s** (trước 429) | cắt 20 ms, im 0,9 / 0,75 s | có giật không khi nhạc biến mất ngay lúc VO đang nói ("hay file build" / "người lạ vẫn có thể gọi server"); nếu giật, nới fade ≥ 80 ms |
| 11 | Nốt chuông cuối | **61,0 s** | — | chuông (hand_chimes C6) rơi trong lúc VO outro "ấn thích để" (59,26–62,06): kiểm không át chữ "để / không"; sau 62,06 chuông tắt dần đến 63,5 s |
| 12 | Outro cố định | 59,26–62,06 | — | "Follow kênh và ấn thích để không bỏ lỡ video mới!" đúng như cố định |

Lưu ý riêng: ba chỗ "key" ở nhịp 7 cạnh nhau (≈ 45,2, 49,3, 50,0) là nơi ASR-vi báo lệch 3 lần ("ký"), cần nghe đầu tiên cùng OWASP. Mọi dòng của `pronunciation.tsv` còn `ear?`; sau khi nghe hãy cập nhật status.

### 7. License và tài sản
- [x] `assets/LICENSES.md` khớp thực tế (xem mục kỹ thuật "Nhạc và license"); không có asset ngoài; `video/fonts/*.ttf` (OFL) nằm trong thư mục tập; `publisher-prep`/người commit kiểm `.gitignore` (không commit mp4).
- [x] Không có logo, ảnh, footage bên thứ ba; mọi hình vẽ bằng code (canvas 2D).

---

## Tóm tắt số đo (từ chính mp4)

| Mục | Kết quả | Ngưỡng |
|---|---|---|
| Độ phân giải / fps | 1080×1920, 30/1 | 1080×1920; 30 (style) |
| Codec / pix_fmt / range | H.264 High, yuv420p, tv, bt709; AAC-LC 48 kHz stereo | H.264/AAC |
| moov | byte 36 (đầu file) | đầu file |
| Thời lượng | 63,500 s (VO 58,66 s) | VO ≤ 82, tổng ≤ 88 |
| Integrated / LRA | −14,1 LUFS / 2,0 LU | −14 ± 1 |
| True peak (AAC) | −1,7 dBTP (sample peak −2,2 dBFS) | ≤ −1,5 |
| Nền | (240,239,232) vs (244,241,234): lệch ≤ 4 | ≤ 5 |
| Phụ đề | 26 cụm, ≤ 2 dòng, ≤ 30 ký tự, đáy y 1433 | ≤ 2 × 30; y ≤ 1440 |
| Tâm mực (trạng thái nghỉ) | 539,0–541,0 (B4b hàng vật riêng 526) | 540 ± 1 |
| Giữ chữ ngắn nhất | ≈ 1,5 s | ≥ 1,5 s (series), ≥ 1,2 s (docs/04) |

## Việc con người cần làm trước khi đăng (không phải lỗi của gate)
1. Nghe toàn phim theo mục 6 (ưu tiên OWASP 12,9 s, "A P I key" 1,9 s, ASVS 13,4 s, "key" nhịp 7, hai chỗ nhạc dừng 16,5/34,2 s, chuông 61,0 s).
2. `publish.md`: đưa dòng TTS và danh sách nghe; cân nhắc đổi khung poster (phụ đề giữa câu).
3. Quyết định có sửa m1/m2/m3 hay chấp nhận (không ảnh hưởng gate).

---

## QA delta (2026-12-07, sau bản sửa của producer; đo lại trên mp4 mới 63,50 s)

**Kết luận delta: ĐẠT (gates.qa = passed).** 0 blocker, 0 major. Các minor m2, m3, m5, m6, m8 đã sửa đạt. m1 sửa đạt cho phần vật nhưng hàng nhãn lệch phải (minor mới, m9). Không có chồng chữ mới, không mất nhãn giả định.

### Đo lại kỹ thuật
| Mục | Kết quả mới | Ngưỡng |
|---|---|---|
| Container | moov byte 36, mdat byte 70786 (moov trước mdat) | đầu file |
| Video | H.264, 1080×1920, 30/1 fps, 1905 khung, yuv420p, tv; 63,500 s (audio 63,500 s) | đạt |
| Loudness | −14,4 LUFS, LRA 1,8 LU | −14 ± 1: đạt |
| True peak (AAC) | −2,6 dBTP; sample peak −2,9 dBFS | ≤ −1,5: đạt, dư 1,1 dB |
| Khoảng lặng | chỉ 58,80–59,33 s (giữa VO và outro) và đuôi 62,74–63,5 s | đạt |
| Limiter | không thấy dấu hiệu méo/pumping qua số đo: LRA giảm nhẹ (2,0 → 1,8), crest 4,8, chỉ 181 mẫu > 0,63; lời không bị cắt (silencedetect không thêm chỗ lặng nào trong VO). Cần nghe để chắc | — |
| Poster | khung mp4 ≈ 6,4 s, có stamp + `Người dùng của trang có thể đọc file này` + key + code đủ; phụ đề đủ câu "nhưng người dùng của trang / có thể đọc được."; tâm 540 (mực 539,5 ở bản cũ, bố cục không đổi) | đạt |

### Từng mục đã sửa
| # | Kết quả | Bằng chứng |
|---|---|---|
| m1 B4b | **Đạt phần vật:** laptop + máy chủ + khối ngoài x 223–857, tâm **540,0** (đo y 400–560 loại nhãn). **Minor mới m9:** hàng nhãn x 235–887 tâm ≈ 561 (Trình duyệt dưới laptop tâm 310, Dịch vụ ngoài dưới khối tâm 798), nên cụm gồm nhãn tâm 555 (trước 541). Nhãn ≤ 900 và đọc rõ; chỉ vi phạm nếu tính nhãn vào cụm. | band khung 27,5 s; crop |
| m2 B6a | **Đạt:** ô phải luôn có khung (mờ → rõ), cụm 178–901 tâm 539,5 ở 36,5, 37,0, 37,5, 38,0 s (đo ink nhạt <238). Khung 36,5 s ink đậm chỉ thấy ô trái đang fade-in (khung phải mờ), chấp nhận. | crop 36,5/37,5/38,0 |
| m2 B7a | **Đạt:** khung nét đứt có từ 44,0 s, cụm tâm 540,0 ở 44,0–46,4 s (không còn dòng nào trong danh sách lệch). Ghi nhận: 49,0–50,0 s (B7b) cụm 252–824 tâm 538,0 (−2 px, trạng thái nghỉ, trước đó 540,0) — vượt 1 px nhẹ, minor. | đo 2 fps |
| m3 | **Đạt:** `Nguồn: MDN` hiện 8,8–11,1 s = **2,3 s**; `lbl_net` từ 8,8 s. `res_regex` + `chip_fake_prefix` hiện đủ đậm 11,8–13,35 s ≈ **1,55–1,65 s** (không đổi; đạt ≥ 1,5 s của series, hơi dưới mong muốn 1,6 s ở mép dưới). Mảnh ngắn nhất toàn phim vẫn ≥ 1,5 s (ngoài reveal từng số 0,5 s có chủ ý). | đo 10 fps |
| m5 | **Đạt:** `Nguồn: OWASP` đáy 1253 → nhãn `Ví dụ giả định` đỉnh 1282 = **29 px** (≥ 24). Dòng `Giới hạn 3 lần/client` ↔ `Nguồn` hở 15 px (tách bạch, không chạm). | band 34,5 s |
| m6 | **Đạt:** đáy vòng B4a y 1246 → stamp y 1282 = **36 px** (≥ 20). | band 24,5–25,5 s |
| m8 | **Đạt:** (a) mảnh trắng B2a đã hết (khung 8,5/9,0/10,0 s; mũi tên mờ dần); khi file đang trượt (8,5 s) mép tệp còn sát nhãn `Server` ≈ 13 px (chuyển động, producer đã ghi, chấp nhận); (b) ✗ B5b dời lên, cách trụ chắn rõ rệt, không chạm. | crop |
| Nhạc | `mix.py`: fade-out nhạc **100 ms** (`r = int(.10*SR)`) trước 16,5 s và 34,2 s; foley im 0,19 s quanh mốc; im nhạc 0,9/0,75 s rồi vào lại 0,4 s. Giật hay không vẫn cần nghe. | mã nguồn |
| Chuông 61,0 s | hạ gain còn .22 (≈ −7 dB). RMS cửa sổ 0,2 s ở 60,8–61,8 s là −13,7…−18,6 dB, không cao hơn các cửa sổ chỉ có VO (−15…−18) nên không che "ấn thích để" theo số đo; đuôi chuông sau 62,06 s chỉ còn −42…−48 dB (rất nhỏ, gần như không nghe: chuông giờ chủ yếu mang tính "mốc"). | đo mp4 |
| Nhãn giả định | `Ví dụ giả định ...` có ở mọi khung từ 7,2 s trở đi trừ 8 khung tilt (13,5, 21,5, 29,0, 36,0, 43,5, 50,5, 54,0, 58,5 s), giống bản trước. Hook 0–7 s có. | quét ink vùng y 1278–1314 |
| Chồng hình mới | Không có chữ đè chữ / nét đè chữ ở các khung 2 fps đã xem lại (B2a, B4a, B4b, B5, B6, B7a). | crop full-res |

### Minor còn lại sau sửa
- m9 (mới): hàng nhãn B4b lệch phải (xem trên); gợi ý: căn nhãn theo cột vật (tâm 310/540/798 đã đúng với vật) hoặc ghi lệch vào storyboard.
- 49,0–50,0 s tâm cụm 538,0 (−2 px).
- Chuông cuối gần như không nghe sau khi giảm; nốt chuông có thể không còn đóng vai "kết".
- Poster 6,4 s: gạch chấm dưới caption mới vẽ nửa chừng (x 262–636). Chọn khung 6,5 s (đủ gạch) nếu muốn.
- m4, m7 (cỡ chữ < docs/04) giữ nguyên là mục đã biết.

### Danh sách người nghe cập nhật
Mốc giây không đổi (VO không dựng lại; thời lượng, `vo.json`, SRT giữ nguyên). Thêm: kiểm limiter mới (không méo/pumping ở lời và nhạc), fade 100 ms ở 16,5 s và 34,2 s có còn "giật" không, và chuông 61,0 s (giờ nhỏ) có nghe thấy không. Thứ tự ưu tiên của mục 6 giữ nguyên.

---

## QA delta (sửa phát âm API, 2026-12-07)

**Kết luận: ĐẠT (gates.qa giữ `passed`, stage không đổi).** 0 blocker, 0 major. Phát âm "ay pee eye" chưa nghe bằng tai: đó là việc của người nghe, không chặn gate.

| # | Kiểm | Kết quả |
|---|---|---|
| 1 | Kỹ thuật (đo lại trên mp4) | moov byte 36 trước mdat 70786; H.264 1080×1920 30/1, 1905 khung, 63,500 s (audio 63,500 s); AAC. Integrated **−14,4 LUFS** (như trước), LRA 1,8. True peak / sample peak **−3,4 dBFS** (astats, volumedetect, ebur128 khớp producer; trước −2,6): đạt ≤ −1,5, dư 1,9 dB. Nguyên nhân hợp lý: `mix.py` chuẩn hoá theo đỉnh toàn mix rồi limiter, nên VO nhịp 1 mới đổi đỉnh; LUFS không đổi nên không ảnh hưởng nghe. Thay đổi không có chủ ý riêng, vô hại. |
| 2 | Chỗ nối nhịp 1 → 2 | `beat_01.wav` 7,30 s: VO dứt ở ≈7,2 s (7,10 s −19 dB, 7,20 s −42 dB, 7,25 s −51 dB), 8 ms cuối max 0,0027 (≈ −51 dB), mẫu cuối ≈ 0: **không cụt âm giữa từ, không bước nhảy**. Trên mp4: 7,0–7,15 s ≈ −11 dB (VO), 7,20–7,50 s −27…−15 dB (chỉ nhạc/foley, VO đã im), nhịp 2 vào 7,50 s. Khoảng im VO 0,2 s đúng (7,3→7,5). Bước nhảy mẫu lớn nhất trong 7,0–7,8 s = 0,44 tại 7,67 s (giữa lời nhịp 2, không phải mối nối); không có gai ở 7,2–7,5. Không thấy click. Cần nghe để chắc. |
| 3a | Hình nhịp 1 | Frame 0,5/1,5/2,6/3,0/3,5/4,5/5,5/6,2/6,8 s xem full-res: chữ khớp (`Ví dụ giả định · key giả`, `Người dùng của trang có thể đọc file này`, `app.js`, code `demo-key-7f3a9c21`, `JavaScript minh hoạ (rút gọn)`). **Nhãn giả định có ở mọi khung 0–7,2 s (≈7,2 s ≥ 1,5 s)**; hết ở 7,3–7,5 s (cảnh chuyển, trống; nhãn đáy nhịp 2 vào lại 7,6 s: khe 0,3 s, đúng lịch storyboard B1 0–7,2 / B2 7,2–, mốc nhịp 2 không đổi). Nhấp vàng key đã khớp "API key" (2,48 s); khung 6,2 s thấy gạch chấm dưới `Người dùng...` đang vẽ khớp "người dùng" (6,10 s). Không chồng hình: nhãn/caption/vòng/tệp cách nhau, không đè. |
| 3b | Tâm mực x=540 | 0,5 / 1,5 / 3,0 / 6,2 s: cụm 223–856 / 222–857 / 220–859 / 215–864 → tâm **539,5** (±0,5, đạt ≤1 px; cụm nở dần do push ≤3%, chủ ý). Mọi mốc 0–6,8 s: 539,5. 7,4 s tâm 461,5 là khung chuyển cảnh mờ (hình mờ dần), không phải trạng thái nghỉ. |
| 3c | Phụ đề nhịp 1 | Cụm 1 `Trang web này gọi dịch vụ / ngoài, và API key nằm ngay` (0,00–3,27), cụm 2 (3,30–5,91), cụm 3 (5,94–7,47): ≤ 2 dòng × 30 ký tự, đáy y **1433** ≤ 1440, tâm 540 (caption căn giữa; thanh vàng bên trái là trang trí chung). Whisper-vi (medium) trên đoạn 0–7,6 s của mp4: "API" 2,02–2,46, "key" 2,46–2,86, "ngay" 3,14–3,30, "trong" 3,30 (cụm 2 vào 3,30 ✓), "những" 5,96 (cụm 3 vào 5,94 ✓), "người" 6,08 (user_read 6,10 ✓). Whisper nghe "API key" bình thường (nhận ra "API"), "đọc được" → "đạt lực" (nhiễu ASR cuối đoạn, chỉ gợi ý; chữ trong phụ đề đúng script). |
| 4 | SRT | **26 cụm** (không phải 30: bản QA trước cũng 26, producer không đổi số cụm); chữ nhịp 1 đúng script; mốc tăng dần, không chồng (khe 0,03 s giữa cụm), cụm ngắn nhất 1,53 s (cụm 3), không cụm > 2 dòng / > 30 ký tự. |
| 5 | Hồi quy | `vo.json`: nhịp 2…9 start 7,50 / 12,12 / 21,78 / 29,28 / 36,46 / 43,88 / 50,74 / 59,26; dur 4,32 / 9,36 / 7,20 / 6,88 / 7,12 / 6,56 / 7,92 / 2,80; tổng 62,06; wav nhịp 2–9 mtime 11:29–11:32 (không dựng lại), chỉ `beat_01.wav`/`vo.json` đổi 15:15. Mốc SRT các cụm 4–26 khớp các mốc nhịp (7,50; 12,12; 21,78; 29,28; 36,46; 43,88; 50,74; 59,26). Hình sau 7,6 s: mép dưới nhãn giả định luôn có (7,6–8,5 s ink ổn định). Chưa có mp4 trước để so điểm ảnh; kết luận hồi quy dựa trên mốc và mtime, không có dấu hiệu đổi. |

### Ghi chú
- Lỗi thao tác của reviewer: lệnh nền `scripts/tts/setup.sh` bị chạy nhầm khi tìm môi trường Whisper; đã dừng ngay, môi trường `~/.local/share/anthon-tts/venv` đã có sẵn nên không có thay đổi trong repo (git status không thêm file).
- Người nghe cần quyết: "ay pee eye key" nhịp 1 (≈2,0–2,9 s, "key" không thành "kê"), đuôi "được" ≈7,0–7,2 s, mối nối 7,2–7,5 s. Các mục nghe còn lại như mục 6 / danh sách trước.
- Minor chưa đổi: m9 và các minor còn lại của QA delta trước.
