# QA — tập 48 «Mất sổ là lộ cả làng»

## Lần QA 1 — 2026-11-10, bản MD5 `593bc67a3c2c7afc9469805fca5d54be`

**Kết quả: PENDING — chờ người nghe VO + xác nhận.** Lỗi hình, chữ, phụ đề, kỹ thuật: **0 blocker, 0 major**, còn một số minor (bên dưới). Gate **không được `passed`** cho tới khi con người nghe hết VO và bản mix: tôi không nghe được, Whisper nhận lệch các từ lõi (Cửa kho khoá, chìa, Cụ Bá, hòm giữ chìa, at rest, tráo, dao) và có dấu hiệu đầu nhịp bị cắt sát (mục Âm thanh).

Người kiểm độc lập, không phải người dựng. Chỉ đọc và đo; không sửa video, script, storyboard. Kết quả chỉ áp dụng cho hash trên. Tôi tự trích frame từ chính mp4 (85 frame 1 fps, 510 frame 6 fps) và xem ở 1080×1920; **không dùng** `exports/qa-frames` của người dựng. Không chạy lại `layout-check.json` (chỉ đọc).

### Kỹ thuật (tự đo)
- MD5 `593bc67a3c2c7afc9469805fca5d54be` khớp `exports/render-log.json`.
- `ffprobe`: H.264 High, yuv420p, **1080×1920**, **24 fps** (ngoại lệ Lemo, `docs/04`), AAC LC 48 kHz stereo. Video 84,667s, audio 84,659s (trong 30–90s). Bắt đầu cùng 0,0s.
- `ebur128`: **−14,0 LUFS**, LRA 4,7 LU, **true peak −1,8 dBFS** (≤ −1 đạt). `astats`: peak −1,79 dB, flat factor 0 → không clip.
- `exports/layout-check.json` (do người dựng chạy): 33 cue, 15 nhịp, 660 frame, 0 lỗi, 28 plaque không tràn. **33 cue khớp 33 cue trong SRT**. Chỉ tham khảo; số đo bên dưới là của tôi.

### Khoảng im 10,88s (extend-pauses) — không đứt, không lệch nhịp
- So `vo.vi.wav` với `vo.original.wav` từng nhịp: 15/15 nhịp **giống từng mẫu** (nhịp 7 và 13 lệch đúng 1 mẫu = làm tròn vị trí chèn, sai số bằng 0 khi dịch 1 mẫu). Không nhịp nào bị cắt, nén hay đổi mẫu âm.
- Khoảng nghỉ chèn **chỉ ở ranh giới nhịp**, toàn số 0 (digital silence): sau nhịp 2 = 2,27s; 5 = 2,29s; 6 = 1,41s; 10 = 2,53s; 11 = 0,33s; 12 = 0,75s; 13 = 1,01s; 14 = 0,29s. Tổng = **10,88s** (khớp lệch 10,88 của nhịp 15 trong `vo.json`). Không chèn giữa câu. Mốc `start` trong `vo.json`, bảng storyboard và SRT khớp nhau.
- Mix không im tuyệt đối: nhạc đàn tranh/sáo vẫn chạy (RMS vài trăm trên 32768 ở quãng nghỉ). `silencedetect −45 dB` bắt các dải rất nhỏ: 7,45–10,12s; 12,55–13,09s; 26,46–29,14s; 32,88–34,43s (có chủ ý, trước 2 tiếng log-drum thay mõ ở 34,43 và 34,65); 59,72–62,66s; 65,52–66,26s; 69,59–70,33s; 71,86–73,17s; 75,99–77,41s; 80,80–81,89s. Dải dài nhất ~3s (59,7–62,7s). Phụ đề tắt trong các khoảng nghỉ (7,8–10,2; 26,8–29,2; 60,2–62,7s) nhưng hình/plaque vẫn đổi để đọc. Có hẫng hay không là việc của người nghe (M6).
- Nhịp plaque so với SRT: đổi cue trên khung hình lệch ≤0,12s so với `start` SRT (quét 510 frame 6 fps, 32/32 cue; cue 1 tại 0,0s). Ngoại lệ về plaque so với lời: **M1**.

### Lỗi (không blocker, không major)
| Mức | Khoảng / nhịp | Phát hiện | Đề xuất |
|---|---|---|---|
| Minor (M1) | 23,3–26,9s (nhịp 5); 31,9s (nhịp 6) | Chữ plaque **trễ so với lời**. Nhịp 5: plaque «Chìa giải sổ cất ở hòm giữ chìa…» hiện 23,33s trong khi VO nói câu đó từ ~22,25s (trễ ~1,1s); plaque «Bản sao chìa ở nơi thứ ba» hiện 26,93s, **sau khi VO nhịp 5 đã hết (26,59s)**, trong khi câu «Chìa cũng có bản sao, cất nơi thứ ba» được nói từ 25,01s (trễ ~1,3–1,9s). Lý do: hai plaque trước chiếm đủ ≥0,3s/từ nên đẩy các chunk sau (quy tắc docs/04). Nhịp 6: plaque «Mất mọi bản chìa = …» hiện 31,88s, VO nói từ ~31,2s (trễ ~0,7s). Các nhịp khác (3, 7, 8, 9, 10, 11, 12) plaque bám lời trong 0,12s. Cũng thấy ở 25,5–26,5s: phụ đề đã «Chìa cũng có bản sao…» mà plaque vẫn «Chìa giải sổ cất ở…». | Chấp nhận (khoảng nghỉ 2,29s sau nhịp 5 sinh ra đúng để bù), hoặc rút chữ nhịp 5 để chunk 3, 4 bám lời. Người nghe xem có thấy trễ không. |
| Minor (M2) | 4,3–6,4s (nhịp 2a); 15–18,4s (nhịp 4); 73,1–77,4s (nhịp 13) | Hình chạm vùng tránh nút phải (x>900), không phải chữ: nhịp 2a mép kho x≈929 (cụm x 152–929); nhịp 4 nét «cánh đồng» đến x≈948 (kho x≈132, sổ đến x≈912); nhịp 13 mép đình x≈930 (cụm x 147–930). Chữ chính đều ≤900. | Thu cụm vào ≤900 đối xứng quanh 540 nếu muốn khít safe zone; thử trên app thật. |
| Minor (M3) | rải rác | Tâm bbox cụm chính đo bằng pixel đen/màu ở 85 frame 1 fps: **538,5–540,5**; tệ nhất −1,5px ở nhịp 2b (7–9s, x 199–878), nhịp 4 (x 130–947, nhờ nét đất kéo dài; riêng kho + sổ bất đối xứng: kho ở trái x≈132–517, sổ ở phải x≈777–912), nhịp 13 (538,5). Đây là sai số khử răng cưa ±1px nên **chưa chắc vượt 1px**, nhưng không đạt ≤1px chắc chắn. Hook: kho tâm 539,5; người lạ lệch phải (x≈705 lúc đầu, lùi về trái và nhỏ dần) là chuyển động chủ ý; bbox cụm (nét đất 192–887) tâm 539,5. Storyboard không ghi «người lạ bắt đầu lệch phải» là chủ ý. | Nhích cho bbox đúng 540 hoặc ghi vào storyboard. |
| Minor (M4) | 73–77s (nhịp 13); 66–70s (nhịp 12, chunk 1) | Chữ plaque **56px** (code `main.js`: câu >50 ký tự dùng 56px, comment «beat 13»). Nhịp 13 là cartouche đỏ son 3 dòng; nhịp 12 chunk 1 («Khác với làng: máy tự giải mã mỗi lần được phép đọc», 51 ký tự) cũng rơi vào luật 56px dù không có ghi chú. `docs/04`: tiêu đề ≥64px, nội dung ≥44px. Vẫn đọc rõ, trong ngưỡng nội dung. | Ghi 56px là ngoại lệ có chủ ý trong storyboard (hiện chỉ có trong comment code), hoặc ngắt dòng để giữ 64px. |
| Minor (M5) | 35–38s (nhịp 7) | Dòng nhỏ «≠ lúc đang truyền (đó là việc khác, TLS)» có đúng như script, đọc được, nhưng đáy chữ y≈1275, cách khung phụ đề (đỉnh 1298) chỉ ~23–28px (chật như M3 của ds47). Ký tự «≠» render nhỏ, sát chữ «lúc» (trông như «=/lúc»). Tiêu đề «ENCRYPTION AT / REST» ngắt dòng để mồ côi «REST». | Nới nhẹ khoảng cách hoặc rút chữ; xem lại glyph «≠». |
| Minor (M6) | xem trên | Các dải gần im ~1–3s (59,7–62,7s dài nhất, kèm phụ đề tắt 60,2–62,7s). Có chủ ý để đọc plaque. | Người nghe quyết có hẫng không. |
| Minor (M7) | đầu nhịp 1, 10, 11, 12, 14, 15 | Mẫu đầu của file beat có biên độ lớn, không có lead-in: nhịp 1 mẫu đầu 908, 12k trong 20ms đầu; nhịp 12 mẫu đầu 3851; nhịp 14 mẫu đầu −5554. Trong mix có bước nhảy 3,1k–7,2k (16-bit) tại 62,7s, 66,29s, 77,45s, 81,86s (RMS 12–240 → 3,9k–7,3k trong 10ms). Có thể nghe tiếng «tách» hoặc cụt phụ âm đầu (đặc biệt «Cửa» ở hook, «Cái giá», «Khác»). Whisper không đệm đã **bỏ** «Cái giá» (nhịp 10) và «Khác» (nhịp 12); có đệm thì nhận lại được. | Người nghe kiểm 6 đầu nhịp này; nếu cụt, thu lại hoặc thêm fade-in ngắn ở mix. |
| Minor (M8) | 4,3–4,5s; 6,4–6,6s; 27,1s; 34,7–34,9s; 40,3s; 47,0s; 54,7s; 73,0–73,2s; 79,7–79,9s | Khung chuyển cảnh hoà tan thành mảnh (viền, hình) hoặc plaque đã hiện trong khi hình còn mờ (vd. 6,5s «lúc đầu sổ kho (ds30)…» khi hình mới chỉ còn mảnh, 54,7s viền tiêu đề đứt). 0,2–0,3s mỗi lần. Không thấy chữ chồng nhau. | Chấp nhận được. |
| Minor (M9) | tài liệu | `assets/LICENSES.md` dòng tiêu đề ghi sai ID «**2026-047**-ds48-chia-khoa-treo-o-cot-dinh» (đúng: 2026-048-ds48-mat-so-la-lo-ca-lang). Storyboard chưa ghi các ngoại lệ ở M2, M3, M4. | Sửa tiêu đề; ghi ngoại lệ nếu giữ. |
| Minor (M10) | 77,5–81,8s (nhịp 14) | Teaser ↔ hook ds49: tiêu đề «Tập sau: Lô sắt bị đánh tráo» = tiêu đề ds49; bác Thiết (khăn đỏ, búa) + chồng dao gãy ngang + dao gãy trên đe: **khớp ý**. Khác chi tiết so với hook ds49 (0,5s): ds49 mở bằng chiếu đỏ + chồng dao gãy + **năm lô sắt đen buộc lạt vàng** sau lưng bác Thiết, chữ «Dao gãy cả loạt — lô sắt nào?»; teaser ds48 không có chiếu đỏ, không có năm lô (thay bằng chuỗi thỏi sắt → người gánh → thương lái → thỏi sắt), VO khác (đúng như script hai tập). | Chấp nhận; nếu muốn nối mượt, thêm hàng lô sắt ở 14b. |

Không thấy hình hay chữ chồng nhau ngoài ý đồ ở các frame đã xem. Không phát hiện blocker, không major.

### Nội dung, an toàn, phụ đề
- **Chữ trên hình vs `script.vi.md` v1.3**: so toàn bộ `overlays.json`/`content.json` và các frame đã xem với cột On-screen: khớp từng chữ (chỉ khác ngắt dòng). Có đủ dòng nhỏ «≠ lúc đang truyền (đó là việc khác, TLS)» nhịp 7 (frame 35–38s), cartouche nhịp 2 hiện **đủ «lúc đầu sổ kho (ds30), nay mọi sổ, kể cả sổ nợ»** (frame 9–10s), chữ 56px nhịp 13 khớp nguyên câu. Nhịp 3 chunk 1 để trống 2,9s (10,15–13,03s) đúng dự kiến, vì script chỉ có chữ «Ai cầm sổ cũng đọc được».
- **Nhãn «bản sao chìa» vs chìa** (nhịp 5d, 26,9–29s): chìa ở trên «nơi thứ ba», cách nhãn ≥12px, không đè. Nhãn «Đình Sinh», «làng bên», «nơi thứ ba» rõ, nét đứt không chạm chữ.
- **Chữ trong sổ**: sổ chữ rõ (nhịp 3b, 11, 12) là nét ngắn nằm giữa trang, cách mép rõ; sổ mật mã là hàng ô vuông đều (không bảng thay chữ, không đọc ra gì). Không cắt chữ.
- **Cartouche nhịp 2** đủ dòng (3 dòng, y 273–551), không chạm hình bên dưới (nhịp 2b hình bắt đầu y≈760).
- **Không tên công ty/sản phẩm** (grep overlays, content, SRT, metadata: không có; không CWE/CVE; chữ `TLS` chỉ ở dòng nhỏ). Không PII, terminal, tab trình duyệt. Không vẽ tráp thư.
- **Luật 9 / không vẽ cách vào kho, cách chiếm chương trình**: hook, nhịp 3–4 chỉ thấy kho đóng + ba ổ khoá nguyên, chỗ trống trên kệ, người lạ trống ôm sổ đi xa; nhịp 12b chỉ biểu tượng người ngồi vào ô «chương trình», không mô tả cách chiếm. Không exploit, payload, bước tấn công.
- **Luật 2/7/8**: không số liệu, không tên thuật toán, không benchmark. Nhãn FACT/OPINION: nhịp 13 là câu kết series (OPINION) giữ nguyên như các tập trước.
- **Điểm nhấn đỏ mặt sau**: chỉ ô `encryption at rest` (nhịp 7); nhịp 8–12 không có đỏ (tick, gạch chéo, mắt đều đen/chàm). Hình mờ «bóng ma» của mặt trước không che nhãn (xem 40–74s).
- **Hook** 0–3s: kho làng bên cửa **đóng, ba ổ khoá nguyên**, tiêu đề «Khoá chắc, chìa kỹ, vẫn lộ nợ từng nhà», người lạ trống ôm sổ đi xa dần về trái: hiểu được khi tắt tiếng. **Liên tục ds47 nhịp 17**: ds47 (frame 85,2–86,0s) cũng là đêm chàm, kho ba ổ khoá nguyên ở trái, người lạ mặt trống ôm sổ đi xa về trái và nhỏ dần, tiêu đề «Tập sau: Mất sổ là lộ cả làng» = tiêu đề ds48; hook ds48 phóng to kho và đặt giữa khung (cắt/camera khác, cùng đồ vật, hướng đi và trạng thái khoá) → khớp.
- **Tâm plaque**: tiêu đề và phụ đề **mép 138–941, tâm 539,5** ở 72/85 frame 1 fps đo trực tiếp; 13 frame còn lại thuộc dải chuyển cảnh hoặc frame không có plaque (nhịp 3 chunk 1 trống, outro cuối); quét 510 frame 6 fps, chỉ 3 frame lệch 1px (mép 137 hoặc 141 lúc đang hoà tan 3,0–3,17s và 73,83s). **Outro**: con ấn x 457–623 (tâm 540), khung disclaimer x 138–941 (tâm 539,5), phụ đề outro cùng khung.
- **Cỡ chữ / safe zone**: tiêu đề 64px (56px ở M4), phụ đề ~46px, dòng nhỏ ~46px, mono ≥44px; plaque tiêu đề bắt đầu y≈273 (>250), đáy plaque phụ đề y≈1451 (<1470). Chữ ≤900 theo x (chỉ hình chạm >900: M2).
- **Phụ đề burned-in vs SRT**: đổi cue trên khung hình khớp `start` SRT (≤0,12s). SRT 33 cue, tối đa 2 dòng (≤58 ký tự/cue), cue ngắn nhất 1,2s, **không chồng nhau**. **Văn bản cue khớp từng ký tự VO** (nhịp 1–14 `vo.json`, cả `…` ở nhịp 1 và 14). Cue outro đúng câu `outro.vi.txt`.
- **VO ↔ script**: lời đọc `vo.json` khớp cột VO của `script.vi.md` v1.3 từng ký tự 14/14 nhịp (chỉ khác ký hiệu *(tiếng mõ)* ở nhịp 7, không đọc). Nhịp 15 là outro bible §5.
- **Disclaimer**: outro hiện «Làng Đình Sinh là làng hư cấu» + «Giọng đọc được tạo bằng TTS» cùng phụ đề «Follow kênh và ấn thích để không bỏ lỡ video mới!» (VO đọc nguyên văn). Metadata nháp trong `storyboard.md` có dòng làng hư cấu và dòng TTS.
- **Metadata nháp**: caption **không dẫn SP 800-111 cho ý mã hoá bản sao lưu**; ghi rõ dùng SP 800-53 CP-9(8) hoặc SP 800-209. Mô tả không hứa quá: «giữ bí mật khi ổ đĩa hay bản sao lưu bị lấy mất… không che người đã có quyền đọc». `publish.md` chưa có.
- **Assets**: `assets/LICENSES.md` và `CREDITS.md` (giống `video/CREDITS`) đủ: VieNeu-TTS v3 Turbo (Apache-2.0), engine Lemo (MIT), Alfa Slab One + Noto Serif + Noto Sans Mono (OFL, file OFL trong `video/fonts/`), VCSL (CC0), VSCO CE (CC0), SFX tổng hợp bằng mã. Khớp `mix.py` (dan_tranh, flute, gong2, frame_drum, log_drum). Chưa kiểm hash thư viện mẫu. Lỗi tiêu đề: M9.

### Âm thanh
- **Chưa nghe VO hay mix thật** (không có công cụ nghe). Chạy Whisper `medium` (faster-whisper, beam 5) từng `beat_NN.wav` (VO không đổi giữa các lần dựng). Nhận dạng, khác văn bản **không đồng nghĩa TTS sai**:

| Nhịp | Nhận dạng | Khác script | Ghi chú |
|---|---|---|---|
| 1 | «Lựa khu quá chắc, chỉ giữ kỹ, mà nợ từng nhà vẫn lọt vào tay người lạ» | «Cửa kho khoá»→«Lựa khu quá», «chìa»→«chỉ» | Hook, bắt buộc nghe |
| 2 | «bàn sao mọi sổ…» | «Bản»→«bàn» | |
| 3 | «bàn sao… ai cầm được cũng đọc được nợ từng nhà» | «Bản»→«bàn» | |
| 4 | «Có cửa kho lúc này chẳng giúp gì…» | «Khoá»→«Có» | |
| 5 | «U báo lập lệ… chia dạy sổ cất ở hòng dữ chia… Chia cũng có bản sao cất nơi thứ 3» | «Cụ Bá», «Chìa giải», «hòm giữ chìa», «chìa» | Nặng nhất; nghe |
| 6 | «…mất mọi bàn chưa thì sổ thành giấy lộn» | «bản chìa»→«bàn chưa» | Từ lõi |
| 7 | «…encryption address mà hóa dữ liệu lúc nằm yên… đăng truyền» | «at rest»→«address» | Thuật ngữ chính; nghe |
| 8 | khớp (ổ «đia») | | |
| 9 | «Đậu khóa thì mã hóa chắc mấy công vô ích…» | «Lộ khoá»→«Đậu khóa», «cũng»→«công» | |
| 10 | khớp (không đệm bỏ «Cái giá»; đệm: «Kế giá») | «Cái giá» | Nghe đầu nhịp (M7) |
| 11 | khớp | | Sạch |
| 12 | «…với làng ở chỗ…» (đệm: nhận «Khác») | «Khác» | Nghe đầu nhịp |
| 13 | khớp | | Sạch |
| 14 | «…bị trao sắt kém, rào gãy hàng loạt» | «tráo»→«trao», «dao»→«rào» | Teaser; nghe |
| 15 (outro) | khớp | | |

- Mười hai nhịp khớp thuật ngữ lõi khác (`encryption`, `mã hoá`, `khoá`, `backup`…) nhưng ASR không thay cho nghe. `pronunciation.tsv` của tập đều ở trạng thái `ear?`.
- Nhịp và khoảng nghỉ: xem mục «Khoảng im 10,88s». Đầu nhịp cụt/«tách»: M7.
- Tiếng mõ thay bằng log-drum (VSCO) hai lần ở 34,43s và 34,65s, ngay trước plaque «ENCRYPTION AT REST» (34,73s), sau khoảng im 0,58s. Nhạc ducking theo `mix.py` (`speech_gain` 0,8); chưa kiểm bằng tai.
- Không clip: true peak −1,8 dBFS.

### Việc người cần làm
1. **Nghe toàn bộ VO + bản mix (84,7s)**, nhất là: nhịp 1 («Cửa kho khoá chắc, chìa giữ kỹ» và đầu nhịp), 5 («Cụ Bá», «chìa giải sổ», «hòm giữ chìa», «Chìa cũng có bản sao»), 6 («bản chìa»), 7 («encryption at rest»), 9 («Lộ khoá»), 10 («Cái giá»), 12 («Khác với làng ở chỗ»), 14 («tráo», «dao»). Đầu nhịp 10, 11, 12, 14, 15 (M7). Nhạc không lấn lời, tiếng log-drum thay mõ, khoảng im 59,7–62,7s và 7,5–10,1s (M6). Thu lại beat nào đọc sai từ lõi.
2. Quyết M1 (plaque nhịp 5, 6 trễ lời), M2, M3, M4, M5.
3. Sửa tiêu đề `assets/LICENSES.md` (M9).
4. Xác nhận bằng văn bản đã nghe VO; khi đó có thể đổi `gates.qa` thành `passed`. Nếu thu lại VO thì render lại và QA lại.
5. Khi `publish.md` có: kiểm mô tả, nhãn AI/TTS, nguồn, không dẫn SP 800-111 cho backup.
6. Hook ds49 khi QA ds49: so lại teaser nhịp 14 (M10).

### Cách kiểm
- Trích 85 frame 1 fps và 510 frame 6 fps từ MP4 vào thư mục tạm; **mở xem ở độ phân giải đầy đủ**: hook (0–3s), đầu/giữa/cuối mọi nhịp 1–14 (gồm 2a/2b, 3a/3b, 5a–5d, 6a/6b, 7, 8a/8b, 9a–9c, 10 bốn chunk, 11, 12 hai chunk, 13, 14a/14b), điểm chuyển cảnh (4,3–4,6s; 6,5s; 27,2s; 34,7–34,9s; 40,3s; 47,0s; 54,7s; 62,7s; 73,2s; 79,8s), outro (hai trạng thái). So hook ds48 với frame cuối ds47 (82,8s, 84,3s, 85,2s, 86,0s) và frame 0,5s ds49.
- Đo pixel: mép và tâm plaque tiêu đề/phụ đề trên 85 + 510 frame; bbox cụm hình chính trên 85 frame (cả pixel đen và có màu) và quét 510 frame; vị trí đổi phụ đề/plaque theo thời gian; so SRT, `vo.json`, `chunks.json`, `overlays.json`, script bằng mã.
- Âm thanh: `ebur128`, `astats`, `silencedetect −45 dB`, so từng mẫu `vo.vi.wav` với `vo.original.wav`, Whisper medium từng beat.
- **Chưa làm**: nghe thật; xem mọi trạng thái animation giữa khung (đã lấy mẫu 6 fps); chạy lại `check-layout.mjs`; kiểm hash thư viện mẫu.
