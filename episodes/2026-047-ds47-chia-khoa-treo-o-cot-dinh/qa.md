# QA — tập 47 «Chìa khoá treo ở cột đình»

## Lần QA 2 — 2026-11-09, bản MD5 `4b8717595e2d8bc0c94eac69cf487722`

**Kết quả: PENDING — chờ người nghe VO + xác nhận.** Lỗi hình và kỹ thuật: **0 blocker, 0 major**, còn một số minor (bên dưới). Gate **không được `passed`** cho tới khi con người nghe hết VO và bản mix, vì Whisper nhận lệch nhiều từ lõi (mã, chìa, hòm, Tào, thợ) mà chưa ai nghe thật.

Người kiểm độc lập, không phải người dựng. Chỉ đọc và đo; không sửa video, script, fact-check. Kết quả chỉ áp dụng cho hash trên.

### Kỹ thuật (tự đo lại)
- MD5 `4b8717595e2d8bc0c94eac69cf487722` khớp `exports/render-log.json`. `ffprobe`: H.264, 1080×1920, 24 fps (ngoại lệ Lemo theo `docs/04`), AAC 48 kHz stereo; video 89,333s, audio 89,319s (nằm trong 30–90s).
- `ebur128`: **−14,0 LUFS**, LRA 4,3 LU, **true peak −1,7 dBFS** (≤ −1 dBTP đạt).
- `exports/layout-check.json` (do người dựng chạy, tôi chỉ đọc, không chạy lại): 34 cue (khớp 34 cue trong SRT), 18 nhịp, 0 lỗi. Chỉ tham khảo, vì lần trước nó bỏ sót lỗi trục.

### Kiểm lỗi lần 1 đã sửa thật chưa (đo pixel trên 89 frame 1 fps + 1072 frame 12 fps, xem lại ở 1080×1920)
| Lỗi lần 1 | Kết quả lần 2 |
|---|---|
| **Major: nhịp 13 lệch trục** | **Đã sửa.** Icon «chìa + vòng mũi tên» x 489–590, **tâm 539,5**. Hàng «nhóm người + chìa» x 349–731, **tâm 540**. Hàng «⚠ + chìa» x 443–636, **tâm 539,5**. Ô đỏ x 318–760, tâm 539. Ba hàng thẳng một trục, không còn zigzag (xem 56–64s). |
| Nhịp 8b lệch +8 | **Gần đạt.** Người thợ nghỉ + chìa x 352–724, tâm **538** (−2 px). Còn lệch nhẹ, xem minor M1. |
| Nhịp 11 tâm 521 (hòm ở trái, audit log ở phải) | **Đã sửa.** Hòm + panel `audit log` nay đối xứng x 349–730 (tâm 539,5); mọi dãy chính tâm 539,5–540. |
| Nhịp 14 dòng nhỏ mồ côi chữ «hạn», chật, vào x>900 | **Đã sửa.** Dòng nhỏ 3 dòng đủ chữ («…cấp danh tính ngắn hạn»), x 227–853 (trong ≤900), đáy chữ y≈1247, cách khung phụ đề (1298) ~51 px. Plaque tiêu đề nhịp 14 nay 3 dòng y 273–552 như các nhịp khác (không còn nhô y=265). |
| Nhịp 13 dòng nhỏ chạm x>900 | **Đã sửa.** x 255–822. |
| Nhịp 12: bốn ô service vượt 885 | **Đã sửa.** x 196–883 (tâm 539,5). |
| Nhịp 16: hòm đè chân cột | **Đã sửa.** Thấy rõ đế đá cột (y≈1000), hòm tách xuống bên dưới (y≈1060). Cột đọc ra cột đình. Tâm cột + hòm 539,5; con ấn đỏ lệch phải x 835–925 là đồ trang trí cố định theo storyboard («con ấn ở góc tranh»). |
| Bóng ma xuyên qua nhãn `database` | **Đã sửa.** Hình mờ vẫn còn nhưng chỉ lộ ở khoảng trống; nhãn `database`, `service`, `secrets manager` đọc sạch ở mọi frame đã xem (35, 42, 44, 46, 48, 50, 52, 58–64, 75–77). |
| Overlay <1,2s | **Đạt theo mốc dựng.** Mọi plaque trong `chunks.json` ≥1,2s (nhịp 8: 2,1 / 1,35 / 1,5 / 1,5s). Đo hình: cửa sổ chữ ổn định ~1,0–1,6s (đã trừ ~0,25s hoà tan hai đầu); plaque ngắn nhất 1–3 từ, vẫn ≥0,3s/từ. |
| Nhịp 8a lá cây chỉ vàng→trụi | **Đã sửa.** Có đủ ba bước xanh → vàng → trụi (28,8s xanh, 29,6–30,2s vàng, 30,8s trụi). |
| SRT 34 cue vs layout-check 33 | **Đã khớp** 34/34. |
| `video/README.md` đường dẫn ds46 | **Đã sửa** thành `episodes/2026-047-.../video/build.sh`. |
| Khung rỗng chuyển cảnh | **Còn, nhẹ** (M4). |
| Khoảng im 61–64s | **Còn**; ý đồ có chủ ý, người nghe quyết (M5). |

### Lỗi còn lại (không blocker, không major)
| Mức | Khoảng / nhịp | Phát hiện | Đề xuất |
|---|---|---|---|
| Minor (M1) | 5,7–7,6s nhịp 3a; 16,5–18,2s nhịp 6a; 31–32,2s nhịp 8b | Cụm hình chính vẫn lệch quá ngưỡng ≤1px: **nhịp 3a tâm 537 (−3 px)** (chú Tào x 288, cột nền x 787), **nhịp 6a tâm 533 (−7 px)** (x 236–830, chú Tào + bào + cột), **nhịp 8b tâm 538 (−2 px)**. Cụm có nội dung bất đối xứng (người ở trái, cột ở phải) nên mắt thường khó thấy; nhỏ hơn nhiều so với lỗi −30 px lần 1. Storyboard ghi «bù nhau để tâm bbox = 540» nên theo chữ vẫn chưa đạt ≤1 px. Đã xem frame, không thấy zigzag. | Nhích cụm cho bbox đúng 540, hoặc người quyết có chấp nhận ±7 px cho cụm bất đối xứng. |
| Minor (M2) | 2,6–5,4s (nhịp 2); 18,3–20,8s (6b); 33,8–34,9s (8c) | Hình chạm vùng tránh nút phải x>900: nhịp 2 người thợ rèn + búa đến x≈945 (cụm tâm 540,5, x 137–944); nhịp 6b râu và tay cụ Bá đến x≈927 (cụm tâm 541, x 155–927); nhịp 8c năm hình xếp ngang x 125–955 (tâm 540). Không phải chữ; chữ chính đều ≤900. | Thu cụm vào ≤900 (đối xứng quanh 540) nếu muốn khít safe zone. Cần xem thử trên app thật. |
| Minor (M3) | 56–61s nhịp 13 | Dòng nhỏ ba dòng («mật khẩu của người dùng: …») đáy chữ y≈1274 so với khung phụ đề y=1298: chỉ ~24 px (chấm dưới «lộ»), không chạm nhưng chật. Nhịp 14 đã thoáng (~51 px). | Nới nhẹ hoặc rút chữ. |
| Minor (M4) | 46,75–47,0s; 86,6–86,9s | 0,25s ba ô sơ đồ nhịp 11 hiện khung rỗng trước khi có chữ (tiêu đề `secrets manager` đã hiện); 86,6–86,9s plaque outro hoà tan còn mờ (không rỗng, nhưng chữ gần như mất ~0,3s). Khung chuyển cảnh trang trí ở viền hoà tan thành mảnh (16,3s, 77–78,5s). Không thấy chữ chồng nhau. | Chấp nhận được. |
| Minor (M5) | 61,6–64,6s | Khoảng im ~3s (silencedetect −45 dB: 61,6–63,0 và 63,3–64,6s); còn các khoảng im 1–1,6s ở 33,8–34,8 (trước mõ), 69,8–70,9, 76,8–78,4, 80,7–81,7s. Phụ đề tắt, hình vẫn chạy (chờ đọc plaque). | Người nghe quyết có hẫng không. |
| Minor | 82,0s | Cắt cứng từ nền giấy sáng sang nền xanh chàm tối (cảnh đêm). Một lần, không phải nhấp nháy. | Ghi chú. |
| Minor (tài liệu) | `storyboard.md` | Mô tả Lần dựng chưa ghi mức lệch M1/M2 là chủ ý. | Ghi nếu giữ. |

Không thấy hình hay chữ chồng nhau ngoài ý đồ ở các frame đã xem. Không phát hiện blocker, không major.

### Nội dung, an toàn, phụ đề
- **Chữ trên hình vs script v1.3**: so lại toàn bộ `overlays.json`/`content.json`; vẫn khớp (nhịp 6 bỏ mũi tên giữa hai câu; nhịp 9 chip thành tiêu đề `secret = mật khẩu · khoá · API key`; nhịp 15 «Khác với làng: / người giữ hòm là chương trình / tốt nhất không người nào / nhìn thấy chìa»). Thuật ngữ đúng chính tả. `password = ••••••` che đủ sáu chấm. Có CWE-798/CWE-260 như storyboard.
- **Không tên công ty/sản phẩm** (grep overlays, content, SRT: không có; các frame đã xem không có). Không PII, không terminal, không tab trình duyệt.
- **Không vẽ cách lấy gạo/cách vào kho**: nhịp 5 chỉ thấy bao gạo vơi 3→2→1, chú Tào đứng với «?», xung quanh không ai. Nhịp 17: kho đóng, ba ổ khoá nguyên, ô tròn nhìn kệ có chỗ trống, người lạ mặt trống ôm sổ đi xa dần (đã xem bốn frame đi xa, 84,6–86,4s). Không cửa phá, không dụng cụ.
- **Ký hiệu khắc trên cột**: ◎, ✲, ꩜, ∴ — họa tiết, không đọc được thành chữ/số/mật khẩu (xem ở full-res nhịp 1, 3, 6). Cột nhẵn ở nhịp 6 sau khi bào và nhịp 16.
- **Người thợ nghỉ** (nón lá, má đỏ, gánh bọc, chìa cũ): không bị vẽ thành kẻ trộm, không gần kho khi gạo vơi.
- **Điểm nhấn đỏ**: mặt sau nhịp 9–10 chưa có đỏ; nhịp 11–15 chỉ ô `secrets manager`. Dải màu chìa không có đỏ. Đã xem ở các frame 35, 42, 44, 48–75.
- **Hook** 0–3s: cột đình đỏ khắc, hai dân làng, tiêu đề «Mã khoá kho — khắc trên cột đình»; hiểu được khi tắt tiếng.
- **Tâm plaque**: tiêu đề và phụ đề **mép 138–941, tâm 539,5** ở cả 89 frame (đạt ≤1px); outro plaque và con ấn tâm 539,5 (x 138–941; x 452–627).
- **Phụ đề burned-in vs SRT**: thời điểm đổi cue ở khung hình khớp `start` SRT (sai ≤0,1s; đo 12 fps). 34 cue, tối đa 2 dòng, không chồng. **Văn bản cue khớp từng ký tự `vo.json`** (kiểm bằng mã: 0 lệch qua 18 nhịp).
- **Cỡ chữ / safe zone**: tiêu đề ~64+ px, phụ đề ~46 px, chữ mono ≥44 px; plaque tiêu đề bắt đầu y=273 (>250), đáy plaque phụ đề y=1451 (<1470); chữ ≤900 theo x.

### Âm thanh
- **Chưa nghe VO hay bản mix thật** (agent không nghe được). Các file `beat_*.wav` có dấu thời gian 16:41–16:49, cũ hơn lần QA 1 (21:47), nên VO không đổi; **kết quả Whisper lần 1 vẫn áp dụng** (xem bảng ở Lần QA 1 bên dưới; không chạy lại). Các từ lõi nhận lệch: mã, chìa, hòm, Tào, thợ, `API key`, «Phường trình thẻ bài», «Khác với làng ở chỗ». Nhịp 13 và `secrets management`, `least privilege`, `rotation` nhận đúng. Whisper không thay cho nghe.
- Không clip: true peak −1,7 dBFS. Nhạc ducking 0,32–0,58 theo `mix.py`; chưa kiểm tai.

### Việc người cần làm
1. **Nghe toàn bộ VO + bản mix (89s)**, nhất nhịp 1 «Mã khoá kho lương», 7 («Phường trình thẻ bài», «mở gian mình cần»), 9 («API key», `secrets management`), 10 («Mã trên cột», «mã nguồn»), 11 («Hòm chìa», «bên xin»), 12, 13, 14 («Cái giá», «được trao»), 15 («Khác với làng ở chỗ»), 16–17 («chìa khoá»); nhạc không lấn lời, tiếng mõ, các khoảng im (M5). Thu lại beat nào đọc sai từ lõi.
2. Quyết định M1 (tâm −3/−7/−2 px), M2 (x>900), M3.
3. Xác nhận bằng văn bản đã nghe VO; khi đó có thể đổi `gates.qa` thành `passed`. Nếu thu lại VO thì render lại và QA lại.
4. Khi `publish.md` có: kiểm mô tả, nhãn AI/TTS, nguồn hạng A.
5. Lưu ý: teaser nhịp 17 dựa hook ds48; ds48 còn `fact_check: pending`, cần fact-check và thu VO trước khi coi là chuẩn.

### Cách kiểm lần 2
- Trích 89 frame 1 fps và 1072 frame 12 fps từ MP4 vào thư mục tạm; **mở xem ở độ phân giải đầy đủ** các frame: hook (0, 1, 3 s), mọi nhịp ở đầu/giữa/cuối (1–17 gồm 3a/3b, 4 hai mức, 5a/5b, 6a/6b, 7a/7b/7c, 8a (xanh/vàng/trụi)/8b/8c, 9–15 hai trạng thái nhiều nhịp, 16, 17a/17b), chuyển cảnh (15,8 s; 34,9 s; 46,8 s; 78,2–78,5 s; 84,6–86,4 s) và outro.
- Đo pixel: tâm plaque (89 frame), tâm cụm chính ở 1072 frame (quét lệch >1,5 px) và trên từng dải y ở nhịp 11, 13, 14.
- Quét thay đổi phụ đề và plaque theo thời gian; đối chiếu `chunks.json`, `cues.json`, `vo.json`, SRT.
- **Chưa làm**: nghe thật; xem giữa giây hết mọi hoạt ảnh (đã lấy mẫu 12 fps); chạy lại Whisper.

---

# Lần QA 1 (lịch sử) — bản MD5 d65c1dc4, kết quả failed

**Kết quả: failed** (1 major, 0 blocker) cho bản `exports/2026-047-ds47-chia-khoa-treo-o-cot-dinh.vi.all.mp4`, MD5 `d65c1dc4004248fb748a55f069fa060d`, khớp `exports/render-log.json`. Kết quả chỉ áp dụng cho hash này; sửa và render lại phải QA lại.

Ngoài lỗi major còn có **nghi ngờ phát âm chưa giải quyết** (mục 4) và **chưa nghe thật**. Dù sửa xong bố cục, gate **không được `passed`** cho tới khi con người nghe hết VO.

Người kiểm không phải người dựng. Chỉ đọc và đo, không sửa video, script hay fact-check.

## Lỗi

| Mức | Khoảng / nhịp | Phát hiện | Đề xuất |
|---|---|---|---|
| **Major** | 56–61s, nhịp 13 | Cụm hình chính lệch trục x=540 (luật bất biến 10, `docs/04` yêu cầu ≤1px). Đo pixel: icon «chìa + vòng mũi tên» x 459–560, **tâm 509,5 (−30,5px)**. Hàng «nhóm người + chìa» x 326–735, **tâm 530,5 (−9,5px)**. Hàng «⚠ + chìa» x 431–616, **tâm 523,5 (−16,5px)**. Ba hàng nằm trên ba trục khác nhau nên thấy rõ lệch zigzag dưới ô đỏ (tâm 539). Nhìn rõ ở frame 57–61s. | Đặt cả ba hàng cùng tâm 540. Nếu giữ lệch thì ghi lý do trong storyboard. Storyboard hiện không ghi lệch có chủ ý. |
| Minor | ~29–30s, nhịp 8b | Cụm «người thợ nghỉ + chìa» x 413–683, tâm 548 (+8px). | Căn lại tâm 540. |
| Minor | 45–50s, nhịp 11 | Cụm sơ đồ tâm 521 do hòm icon ở trái (x 175–285) và `audit log` ở phải (x 700–868). Dãy chính (service, ô đỏ, database) tâm 540. Lệch theo nội dung, nhưng storyboard không ghi. | Ghi lệch có chủ ý, hoặc cân hai bên. |
| Minor | 61–70s, nhịp 14 | Dòng nhỏ ba dòng («thường: nơi đang chạy service đứng ra chứng nhận, cấp danh tính ngắn hạn») bị mồ côi chữ «hạn». Đáy chữ ở y≈1275, sát khung phụ đề (đỉnh 1298): khoảng cách ~23px. Không chạm, nhưng chật. Chữ chạy x 149–931, vào vùng tránh phải (x>900). Plaque tiêu đề 3 dòng nhô lên y=265 (các plaque khác 275). | Rút gọn dòng nhỏ hoặc nới khoảng cách. |
| Minor | 61–64s, nhịp 13 | Dòng nhỏ và ba dòng chữ (x 158–920) cũng vào vùng tránh nút phải (x>900) khoảng 20px. Khoảng cách tới phụ đề ~33px. | Thu hẹp bề rộng dòng nhỏ. |
| Minor | 78–82s, nhịp 16 | Hòm giữ chìa đè lên chân cột. Mái hòm che đế đá, cột nhìn như cái ống đứng trên hòm. Cột vẫn đọc ra cột đỏ, không có nét khắc, nhưng không còn rõ «cột đình». Storyboard ghi «hòm ở chân cột», nên không coi là lỗi ngoài ý đồ. Người dựng đã tự nêu bố cục chật. | Tách hòm ra khỏi chân cột, hoặc cho thấy đế đá. |
| Minor | 34–78s, nhịp 9–15 | Hình «mặt trước mờ xuyên qua» (cột + hòm ma) đè lên nhãn `database` (hộp chữ ở y≈1045). Nét ma mờ nhưng đi xuyên qua chữ. | Giảm độ đậm bóng mờ hoặc né vùng nhãn. |
| Minor | 13s, 16s, 49–50s, 86.3s | Frame chuyển cảnh: viền tan thành mảnh vụn; ô đỏ `secrets manager` hiện khung rỗng trước khi có chữ (~0,3s); plaque outro hiện khung rỗng ~0,3s. Không thấy chữ chồng nhau. | Chấp nhận được; ghi để dựng xem lại. |
| Minor | 50–55s, nhịp 12 | Các ô service (bốn ô) rộng x 173–907, vượt biên storyboard (195–885) và chạm vùng tránh phải (x>900) khoảng 7px. | Thu 4 ô vào ≤885. |
| Minor | 29–34s, nhịp 8 | Một số tiêu đề overlay giữ <1,2s (vd. «Có thợ nghỉ» ~1,1s; «Giá: phiền hơn» ~1,1s). `docs/04` ghi tối thiểu 1,2s. Khoảng 3 từ nên ≥0,9s theo 0,3s/từ, còn đạt. | Kéo dài nếu có dư. |
| Minor | nhịp 8a | Storyboard nói lá cây ba bước (xanh, vàng, rụng). Chỉ thấy vàng rồi trụi, không thấy xanh. | Bổ sung nếu muốn đúng storyboard. |
| Minor | 61–64s | Có khoảng im lời đọc ~3,5s (VO nhịp 13 hết 60,9s, nhịp 14 bắt đầu 64,4s); nhạc rất nhỏ (`silencedetect −45 dB`: 61,2–63,0 và 63,3–64,3). Phụ đề tắt, hình vẫn chạy. Đó là khoảng nghỉ đọc plaque có chủ ý (như ds46). Với người nghe có thể thấy hẫng. | Người nghe quyết định. |
| Minor | `video/README.md` | Đường dẫn `sh episodes/2026-046-ds47-nam-xom-nam-cai-the/video/build.sh` sai (ghi ds46). | Sửa thành thư mục tập 47. |
| Minor (tài liệu) | `captions/ds47.vi.srt` | SRT có 34 cue (gồm cue outro); `layout-check.json` ghi 33 cue (chưa tính outro?). Không ảnh hưởng nội dung. | Ghi chú. |

Không phát hiện blocker. Không thấy chữ hay hình chồng nhau ngoài ý đồ ở các frame đã xem, ngoài mục nhịp 14 và 16 nêu trên.

## Kết quả theo checklist

### Kỹ thuật (tự đo)
- `ffprobe`: H.264, 1080×1920, yuv420p, 24 fps (ngoại lệ Lemo theo `docs/04`); AAC 48 kHz stereo; 89,125s (nằm trong 30–90s).
- `ebur128`: **−14,0 LUFS** integrated, LRA 3,9 LU, **true peak −1,7 dBFS** (≤ −1 dBTP đạt). `astats`: peak −1,77 dB, flat factor 0, không NaN → không clipping.
- MD5 `d65c1dc4004248fb748a55f069fa060d` khớp `render-log.json`; hình và tiếng cùng độ dài, bắt đầu 0,0s.
- `layout-check.json` (do người dựng chạy): 697 trạng thái, 0 lỗi, 40 plaque, không tràn. Chỉ để tham khảo; nó **bỏ sót** lỗi trục nhịp 13.

### Nội dung trên hình so với script v1.3
- Đã so từng overlay `content.json`/`overlays.json` với bảng script: khớp (nhịp 6 bỏ mũi tên «→» giữa hai câu, không đổi nghĩa). Overlay nhịp 9 đưa chip thành tiêu đề «secret = mật khẩu · khoá · API key»: đúng nội dung.
- Thuật ngữ đúng chính tả: `secrets management`, `API key`, `hard-coded credentials`, CWE-798, CWE-260, `password in config file`, `secrets manager`, `audit log`, `one secret per service`, `least privilege`, `rotation`, `secret zero`.
- Dòng minh hoạ `password = ••••••` đã che (đúng sáu chấm). Không có giá trị thật.
- Không thấy tên công ty hay sản phẩm ở bất kỳ frame nào.
- Con số chu kỳ đổi bí mật: không có. Dòng nhỏ nhịp 13 («mật khẩu của người dùng: không bắt đổi định kỳ, chỉ bắt đổi khi có dấu hiệu lộ») còn nguyên. «Định kỳ (chu kỳ do tổ chức tự định)» còn nguyên.
- Outro: hai dòng «Làng Đình Sinh là làng hư cấu» và «Giọng đọc được tạo bằng TTS»; phụ đề câu kêu gọi đúng.
- Điểm nhấn đỏ: ô `secrets manager` là điểm đỏ duy nhất ở mặt sau (nhịp 11–15). Mặt sau nhịp 9–10 chưa có đỏ. Tick, gạch chéo, «?», ⚠ và rào dùng đen hay xanh. Dải màu chìa không có đỏ. Các ô trang trí ở viền khung (xoáy đỏ) và con ấn là đồ họa cố định. Mặt trước (nhịp 1–8, 16, 17) dùng đỏ bình thường.
- Ký hiệu khắc trên cột (◎, ✲, ꩜, ∴ lặp): họa tiết pictogram, **không đọc được thành chữ, số hay mật khẩu**. Cột đã bào nhẵn ở nhịp 6 sau khi bào và nhịp 16.
- Không vẽ cách lấy gạo hay cách vào kho: nhịp 5 chỉ thấy bao gạo vơi (3→2→1), chú Tào đứng với «?», xung quanh không ai. Nhịp 17: kho cửa đóng, ba ổ khoá nguyên, ô tròn nhìn kệ có chỗ trống, `nguoiLa` mặt trống ôm sổ đi xa dần. Không cửa phá, không dụng cụ.
- Người thợ nghỉ (nhịp 4, 8): nón lá, má đỏ, gánh bọc, đi thong thả; chìa cũ gạch chéo. **Không** bị vẽ thành kẻ trộm. Không đứng gần kho khi gạo vơi.
- Cột đình, hòm giữ chìa, kho ba gian, bao gạo, sổ, thẻ bài, ổ khoá, chìa buộc dải vải: nhìn ra đúng đồ vật. Hòm chìa là hòm gỗ có khoá và nắp, đọc được.
- Nhân vật: cụ Bá (râu bạc, khăn xếp), bác Thiết (búa, khăn đỏ), người giữ hòm (`giuSoDinh`, đầu hói, cầm sổ), `nguoiLa` (nón rộng, đồ đen, mặt trống), dân nón lá và quai thao. Phù hợp bible/cast ở mức nhìn. Chưa đối chiếu `cast.js` từng chi tiết.
- Teaser nhịp 17 so với ds48 (`script.vi.md` v1.3): **khớp**. Kho làng bên, cửa đóng, ổ khoá nguyên; người lạ ôm cuốn sổ đi xa dần trên bờ ruộng; tiêu đề «Tập sau: Mất sổ là lộ cả làng» trùng tiêu đề ds48. Lưu ý: ds48 vẫn `fact_check: pending` và chưa thu lại VO sau khi đổi concept xóm, nên teaser dựa trên hook chưa chốt.

### Bố cục và tâm x=540
- Plaque tiêu đề và plaque phụ đề: ở **cả 89 frame 1 fps**, mép trái 138, mép phải 941, **tâm 539,5**; đạt ≤1px.
- Cụm chính đo được tâm ~539–540: nhịp 1 (539,5), nhịp 2, nhịp 3b (sổ), nhịp 4 (hình tháp), nhịp 5a, 5b (539,5), nhịp 6 (542, bù nhau), nhịp 7, nhịp 9 (539), nhịp 10, 12, ô đỏ ở mọi nhịp 11–15 (539,5), nhịp 14, nhịp 16, nhịp 17 (539,5) và outro. Các cụm lệch đã nêu trong bảng lỗi.
- Cỡ chữ: tiêu đề ≥64px, phụ đề ~46px, dòng nhỏ ~46px, mono ≥44px: đạt (ước theo bước dòng 58–76px).
- Safe zone: plaque tiêu đề bắt đầu y≈275 (>250); đáy plaque phụ đề y≈1450 (<1470). Plaque 800px nằm 140–940 theo `docs/04`. Một số hình và dòng nhỏ vượt x=900 vài px (xem bảng).
- Hook: 0–2,4s hiện cột đình đỏ có nét khắc, hai dân làng và tiêu đề «Mã khoá kho — khắc trên cột đình»; hiểu được cả khi tắt tiếng.

### Phụ đề
- Phụ đề cháy so với `ds47.vi.srt`: thời điểm xuất hiện trùng khung hình (đo bằng khác biệt pixel vùng phụ đề, khớp giây-khung với từng `start` SRT). 34 cue, **không cue nào >2 dòng**, không có cue chồng nhau. `layout-check` ghi không cue <1,2s.
- Văn bản phụ đề khớp VO nguyên văn `vo.json` (cả dấu nháy thẳng của «Sổ các phường còn đó. Phải đổi khoá.»). Thuật ngữ đúng chính tả.
- Ranh giới cue khớp chỗ ngắt thật trong audio: `silencedetect` cho thấy khoảng nghỉ ngay trước cue 22,93s, 25,93s, 31,2s, 37,29s, 47,31s, 58,25s, 67,26s. Cụm «identity provider» kiểu ds46 không có ở tập này; cụm «hệ thống khác» không bị tách.
- Mốc `vo.json` so với âm thanh render: khoảng lặng bắt đầu nhịp 2 (~2,46s), 3 (5,48s), 7 (20,87s), 8 (28,66s), 12 (50,29s), 14 (64,38s), 15 (71,5s), 16 (78,09s), 17 (81,54s) khớp ±0,1s. Chưa thấy cắt cụt. Không thể kiểm cắt cụt bằng tai.

### Âm thanh
- **Chưa nghe VO hay bản mix thật.** Chưa xác nhận: phát âm, ngắt nghỉ tự nhiên, nhạc không lấn lời (nhạc ducking ~0,32–0,58 theo `mix.py`), tiếng mõ.
- Có tiếng mõ hai lần (33,97s và 34,19s, trước VO nhịp 9 ở 34,27s) theo `audio-design.json`.
- Whisper `medium` (xem mục dưới) dùng để ước phát âm, **không thay thế nghe**.

### Metadata, license
- `assets/LICENSES.md` + `CREDITS.md`: có giọng VieNeu-TTS v3 Turbo (Apache-2.0), engine Lemo (MIT), ba font OFL (bản font + file OFL nằm trong `video/fonts/`), VCSL (CC0), VSCO CE (CC0), SFX tổng hợp bằng mã. Texture giấy, hoa văn, con ấn do mã vẽ (`print.js`). **Đủ cho mọi asset đã thấy.** Chưa kiểm hash hay phiên bản của thư viện mẫu VCSL/VSCO trong thư mục Lemo.
- `publish.md`: chưa có. Mô tả trong `storyboard.md` (Metadata đăng bài nháp) có dòng «làng hư cấu» và dòng TTS; chưa kiểm bản cuối. Cần kiểm sau khi `publisher-prep` làm.

## Whisper chạy lại 2026-11-09 (faster-whisper `medium`, từng beat_NN.wav)

Chạy qua `scripts/tts/tts.sh` với model cache, greedy và beam=5. Kết quả mỗi beat dưới đây là chuỗi nhận dạng; **khác văn bản không có nghĩa TTS sai**, nhưng là điểm bắt buộc nghe.

| Nhịp | Nhận dạng (beam) | Khác script | Ghi chú |
|---|---|---|---|
| 1 | «Máu khóa kho lương khắc ngay trên cổ đỉnh» | «Mã»→«Máu», «cột đình»→«cổ đỉnh» | Hook; cần nghe. |
| 2 | khớp | — | |
| 3 | «Chú tộc … khắc mã …» | «Tào»→«tộc» | |
| 4 | «Ít thơ thư tiện, thơ đông dần…» | «thợ thì»→«thơ thư» | Dấu nặng/hỏi? |
| 5 | «Một má mờ cả kho» | «mã mở»→«má mờ» | |
| 6 | «Chú tao bào chữ … Cô bá …» | «Tào», «Cụ» | |
| 7 | «Cụ bá …Vâng trên thè bai … đi sổ … mở gian mình cần» | «Phường trình thẻ bài»→«Vâng trên thè bai», «ghi»→«đi» | Nặng nhất tập; cần nghe. |
| 8 | «Chờ đổi theo mùa …» | «Chìa»→«Chờ» | |
| 9 | «Secrets Management … khóa IPI key …» (greedy: «Secret Management … Y PIK») | `secrets management` đúng; `API key` ra «IPI/Y PIK» | `tts_text` «ây-pi-ai key»; cần nghe. |
| 10 | «Bã trên cột … viết chết vào mã nguồn…» | «Mã trên cột»→«Bã trên cột» | «mã nguồn» nhận đúng. |
| 11 | «Không chia là nơi cất bí mật, kiểm bensin là ai…» | «Hòm chìa»→«Không chia», «bên xin»→«bensin» | |
| 12 | «Bối service …least privilege» | «Mỗi»→«Bối»; `least privilege` đúng | |
| 13 | khớp (cả `rotation`) | — | Sạch. |
| 14 | «Thế giá … được chào» | «Cái giá»→«Thế giá», «trao»→«chào» | |
| 15 | «Học với làng ở chỗ …» (greedy: «Tọc») | «Khác»→«Học/Tọc»; phần sau đúng | Cụm «Khác với làng ở chỗ» cần nghe. |
| 16 | «Chiều khóa ai cũng biết…» | «chìa»→«chiều» | Câu kết. |
| 17 | beam «chìa» đúng; greedy «chiều» | | |
| 18 (outro) | khớp | — | |

Nhận xét: các từ lõi lặp nhiều (`mã`, `chìa`, `hòm`, `Tào`, `thợ`) bị nhận lệch ở nhiều beat nhưng đúng ở beat khác (`mã` đúng ở nhịp 3, 4, 10 «mã nguồn»). Thuật ngữ kỹ thuật `secrets management`, `least privilege`, `rotation` nhận đúng. `API key` lệch như bản gốc. Chưa thể kết luận TTS phát âm sai.

## Danh sách việc người cần làm

1. **Nghe toàn bộ VO và bản mix** (89s). Nhấn: nhịp 1 «Mã khoá kho lương», nhịp 7 («Phường trình thẻ bài», «mở gian mình cần»), nhịp 9 («API key»; «secrets management»), nhịp 10 («Mã trên cột», «mã nguồn»), nhịp 11 («Hòm chìa», «bên xin»), nhịp 12 («Mỗi service», `least privilege`), nhịp 13 (`rotation`), nhịp 14 («Cái giá», «được trao»), nhịp 15 («Khác với làng ở chỗ»), nhịp 16–17 («chìa khoá»). Xem nhạc không lấn lời, tiếng mõ, khoảng nghỉ ~3,5s ở 61–64s, nhịp ngắt.
2. Quyết định về trục nhịp 13 và các lỗi minor bố cục (nhịp 8b, 11, 14, 16).
3. Sau khi sửa: render lại, chạy lại `layout-check`, **đo lại tâm** các cụm nhịp 13, QA lại.
4. Sau khi nghe, nếu giọng đọc sai các từ lõi thì thu lại beat đó.
5. Khi `publish.md` có, kiểm mô tả, nhãn AI/TTS, nguồn hạng A.
6. Lưu ý: ds48 cần fact-check lại và thu VO trước khi dùng teaser nhịp 17 làm chuẩn.

## Frame đã xem và cách kiểm

- Trích 89 frame 1 fps từ MP4 vào thư mục tạm, xem ở 1080×1920. Đã xem: hook (0–4s), mọi nhịp ở đầu/giữa/cuối (1–17, gồm 3a/3b, 4 đủ ba mức người, 5a/5b, 6a/6b, 7a/7b/7c, 8a/8b/8c, nhịp 9 lật giấy), nhịp 11–14 (ô đỏ, rào, «?», nền tảng), nhịp 15, 16, 17 (a, b), outro (hai trạng thái), cùng contact sheet nhỏ từng nhịp 5–8 và 17–outro để xem chuyển cảnh (chỉ để định vị, không dùng để kết luận chồng hình).
- Frame cụ thể (giây): 1–2, 4, 5, 7, 9, 11–16, 18–22, 24, 26, 27, 29–31, 33, 35, 37, 39, 41, 43, 45, 47, 49, 51, 53, 55, 57, 59, 61, 63, 65, 67, 69, 71, 73, 75, 77, 79–81, 83–85, 87, 89 và các frame chuyển cảnh 28,8–35,0s, 48,6/49,4/49,9s, 84,6–85,8s.
- Đo pixel tâm plaque (89 frame), tâm cụm chính ở các frame nêu trên, quét thời điểm xuất hiện phụ đề.
- **Chưa kiểm hết mọi trạng thái giữa giây** của animation (chỉ lấy mẫu 1 fps và các chuỗi 3–4 fps ở nhịp 5, 6, 7, 8, 11, 17). Contact sheet 2 fps nhịp 7 chỉ định hướng.

## Chưa xác minh / cần người

- Nghe thật VO/mix (phát âm, nhịp, âm lượng nhạc, tiếng mõ).
- `publish.md` và mô tả bản cuối.
- Sự khớp chi tiết nhân vật với `cast.js` / bible (mới kiểm bằng mắt).
- PII/nhấp nháy toàn video: không thấy PII (không có tên thật, terminal, tab trình duyệt). Không có chuyển cảnh nhấp nháy mạnh trong các mẫu; chưa kiểm từng khung.
