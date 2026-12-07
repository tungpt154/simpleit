# QA — 2026-090 SEC-04 Authentication khác Authorization thế nào? (vi)

- Bản kiểm: `exports/sec04-authentication-khac-authorization.vi.mp4` (77,3 s), `exports/subtitles_vi.srt`, `exports/poster.jpg`.
- Người kiểm: qa-reviewer (độc lập). Ngày 2026-12-07. Tự đo bằng ffmpeg/ffprobe, trích 155 frame (mỗi 0,5 s) ở 1080×1920 và crop vùng nghi ngờ; không dùng số của producer.
- **Kết quả: FAILED** (0 blocker, 3 major, 9 minor). `status.yaml: gates.qa = failed`. Không sửa video. Sau khi sửa phải render lại và chạy lại QA (delta) cho các mục major.

## Tóm tắt các mục được yêu cầu
| # | Mục | Kết quả |
|---|---|---|
| 1 | Mở đầu, chữ trên hình, M1/M2, 404 | ĐẠT (không lỗi) |
| 2 | Căn x=540 | ĐẠT một phần: tĩnh đạt, khi máy rung lệch tới −3,5 px (xem MAJ-1) |
| 3 | Vùng an toàn, phụ đề, che chữ, reading time, frame ~28 s | ĐẠT trừ MAJ-2/MAJ-3; frame ~28 s không đè |
| 4 | Kỹ thuật | ĐẠT |
| 5 | Khớp script v1.1 | ĐẠT |
| 6 | Phát âm tiếng Anh | CHƯA KẾT LUẬN: cần người nghe (danh sách ở dưới) |
| 7 | License | ĐẠT (ghi nhận) |

## Major (phải sửa trước khi qua gate)

**MAJ-1. Tâm nét mực lệch x=540 quá ≤ 1 px khi máy rung (0–6,9 s và mọi nhịp có "hand").**
- Đo tâm nét mực tiêu đề `Authentication` / `Authorization` (y 430–530 / 640–725) mỗi 0,5 s: t=0–1,0 → 540,5 / 541,0 (đạt); t=1,5 → 538,5; t=2,0 → 537,5; **t=2,5 → 536,5 / 537,0 (lệch −3,5 px)**; t=3,0 → 538,5; từ t=3,5 trở đi 540–541,5.
- Cụm slip + tiêu đề B1 (ink x 204–877): 540,5 (t=0), 538,5 (t=3), 540,0 (t=6). Cụm B3 t=21,5: 538,0; B4 t=28,5: 542,0; B7 t=51: 537,5; B9 t=74,5: 537,5.
- Đánh giá: producer khai rung ≤ 3 px, nhưng đo được −3,5 px (vượt cả mức tự khai) và `docs/04` + CLAUDE.md luật 10 yêu cầu ≤ 1 px, kể cả ở trạng thái animation. Storyboard chỉ ghi "tay rung ≤ 3 px" ở bảng Beats, không đưa vào mục "Chỗ lệch có chủ ý" và nói "một cú rung duy nhất của cả phim" (B4), tức là rung liên tục mâu thuẫn chính storyboard. Không chấp nhận theo mốc ≤ 1 px.
- Ghi chú: các khung nghỉ có tâm đạt (t=0: 540,5; poster t=67,5–75: dải kết luận 541 và thẻ outro/nhãn TTS 540,5; B8 540,5; phụ đề 540 đúng, panel x 180–900).
- Cách sửa (nguyên văn): trong `video/film.js` đặt `hand=0` cho toàn phim (hoặc tối đa 1 px), giữ duy nhất cú giật 6 px ở con dấu B4 và ghi cú giật đó vào "Chỗ lệch có chủ ý" của storyboard; chạy lại `node video/tools/check_layout.mjs` với hand như bản render rồi đo lại trên mp4. Nếu chủ kênh muốn giữ rung ≤ 3 px thì phải ghi rõ vào storyboard mục "Chỗ lệch có chủ ý" và được duyệt; khi đó hạ MAJ-1 xuống minor.

**MAJ-2. Nam châm (đinh ghim) và khung đè lên chữ/ nhãn dính hộp.** Xem crop ở t=16–19, 22,5–23,5, 28,5, 37–47, 52–57.
1. B2 (7,66–19,98 s; cũng lộ ra ở 28 s): đầu nam châm phía trên phải của thẻ `Authorization` che đỉnh chữ số `2` (chạm/đè khoảng 6–8 px); nam châm trái đè chóp chữ `A` của `Authentication` và `Authorization`.
2. B3 (20,3–24,4 s): nam châm trái trên slip 1 đè chữ `l` của `login`; nam châm phải đè dấu `)` của `('an', 'user')`; slip 2 nam châm trái đè chữ `l` của `login`. Dấu `)` cuối `return (name, u[1])` chạm cạnh phải khung bút (≈ 3 px). Đây là chữ code người xem cần đọc.
3. B6 (36,6–49,8 s): nam châm trái đè chữ `h` của `handle` ở cả hai slip.
4. B7 (50–58 s): thẻ `Kiểm quyền ở server / mỗi request` đè lên cạnh đáy hộp `Server` (cạnh đáy hộp biến mất, hộp hở đáy; storyboard đặt khoảng cách 20 px giữa hộp y 700–830 và thẻ y 850–930). Dòng đầu ghi chú `Ẩn nút = chỉ cải thiện UX` cách đáy thẻ chỉ ≈ 17 px.
- Cách sửa (nguyên văn): (a) dời vị trí ghim: với mọi slip/thẻ có chữ bắt đầu sát mép, đặt nam châm ra ngoài vùng chữ (đỉnh thẻ lùi 14–16 px lên trên, hoặc chuyển nam châm trái sang x = mép thẻ + 8 px và thêm padding trái chữ ≥ 30 px, padding phải ≥ 36 px cho slip có `)` cuối dòng); (b) B2: đẩy chữ số `1`/`2` xuống dưới nam châm ≥ 12 px hoặc bỏ nam châm phải của thẻ có số; (c) B7: đặt thẻ `Kiểm quyền…` cách đáy hộp `Server` ≥ 20 px (đúng storyboard) và thẻ ghi chú cách thẻ ≥ 30 px; (d) thêm padding trong khung bút ở B3/B4/B5 ≥ 12 px mỗi phía chữ; (e) chạy lại `check_layout.mjs` với ngưỡng "nam châm không chồng bounding box chữ" (hiện check chỉ báo 0 chạm, tức là không tính nam châm/khung bút/cạnh hộp).

**MAJ-3. B7: dòng ghi chú cuối `client dễ bị vượt qua` chỉ hoàn thành trong lúc máy quay đã rời ô (t≈57,6–58,0 s, đang mờ do chuyển động).**
- Frame 57,5: dòng 3 mới viết tới `client dễ bị vượt` (chữ cuối chưa xong); frame 58,0: đã mờ ngang (nhoè chuyển cảnh). Người xem không bao giờ thấy trọn khối 3 dòng khi máy quay tĩnh (chỉ thấy lại ở poster ở chữ ≈ 16 px, vượt cỡ nhỏ). Lời đọc câu này kết thúc ≈ 58,6 s.
- Cách sửa (nguyên văn): kéo mốc viết ghi chú sớm hơn ≥ 1,2 s (bắt đầu viết `Ẩn nút = chỉ cải thiện UX` ở ≈ 53,6 thay vì ≈ 54,6) và trễ chuyển ô B7 → B8 thêm ≥ 0,6 s (rời ở 58,2 thay vì 57,6), hoặc viết ba dòng nhanh hơn để dòng 3 xong trước 57,0 s; ghi chú phải tĩnh đủ ≥ 1,0 s trước khi máy quay rời.

## Minor (nên sửa, không chặn)
- **MIN-1 (B1, 3,0–7,4 s):** vòng đỏ quanh `ghi chu Binh` quá sát, nét vòng cắt qua `g` đầu và `h` cuối. Sửa: mở rộng elip thêm ≥ 10 px mỗi phía.
- **MIN-2 (B5, 35,0–35,8 s):** dấu ✓ của `deny by default` không có trong frame 35,5 (khung cuối trước khi rời ô); chỉ thấy ✓ ở frame 36,5 trở đi, khi máy quay đã rời (thấy lại ở mép trên khi ở B7). Sửa: vẽ ✓ ở ≈ 35,2 hoặc trễ rời ô B5 thêm ≥ 0,5 s. Ghi nhận M2 vẫn đạt: ✓ ở B7 chỉ là ✓ của B5 nằm ở ô lân cận phía trên (y 195–255), không phải ✓ cho request; sơ đồ B7 không có Server trả dữ liệu.
- **MIN-3 (nhiều nhịp):** ô lân cận lộ chữ đọc được ở mép trên khi máy quay nghỉ, một phần trong vùng y ≥ 250 (ví dụ 28 s: `NIST · OWASP` y 277–333, `Authorization 2` y 40–100; 54 s: `deny by default ✓ OWASP` y 195–255, slip `PermissionError` y 15–150). Storyboard #6 đã khai, nhưng chữ `NIST · OWASP` nằm cạnh thẻ `dữ liệu giả` dễ bị đọc là một nhãn liên quan. Sửa: giảm độ đậm/blur các ô lân cận ngoài ô đang nói, hoặc đẩy máy quay thêm 60 px xuống để ô trên ra khỏi y 250.
- **MIN-4 (B7, B8, 50–64 s):** khay bút dưới bảng (y 1230–1370) bị dải phụ đề phủ lên các cây bút. Đã khai ở BUILD-NOTES #9; chấp nhận được, ghi để chủ kênh biết.
- **MIN-5 (B9, 70,9–73,2 s):** ghi chú `Theo mình: …` hiện trọn ≈ 2,3 s (xong ≈ 71,8 s, tẩy ở ≈ 73,2 s); ≈ 58 ký tự cần ≈ 4 s theo quy tắc style. Lời đọc đã nói xong cùng lúc nên hiểu được; nhãn OPINION vẫn còn cả ở lời đọc (`Theo mình`) và chữ. Sửa nếu có thể: bắt đầu viết ghi chú ở 69,4 s thay vì 70,9 s, hoặc trễ tẩy ≥ 1 s.
- **MIN-6 (cỡ chữ, mục mở đã biết):** code 34 px (< 44 px), chữ code poster ≈ 16 px, subtitle 40 px; nhãn `quy tắc của demo` (≈ 28 px, xám nhạt) và `NIST · OWASP` (≈ 32 px, xám) dưới 30 px/độ tương phản thấp. Ghi nhận là mục mở chờ chủ kênh; không chặn.
- **MIN-7 (B3, 20,3–24,4 s, reading):** 4,1 s cho ≈ 200 ký tự; thẻ code hạ trước ≈ 0,9 s và slip 1 đã hiện ở B1, nên đọc "theo câu nói" kịp cho đúng ý (login, user, None), nhưng đọc kỹ từng dòng code thì không đủ. Chấp nhận ở mức minor như storyboard dự kiến; nếu muốn tốt hơn: kéo dài nhịp bằng 0,3 s khoảng lặng sau B3.
- **MIN-8 (căn giữa trong slip):** chữ trong slip B6 canh trái; tâm nét mực của `handle sai pw -> 401` ≈ 492 (thẻ giấy tâm 541, đạt). Mốc đo theo cụm thẻ nên chấp nhận; nếu chủ kênh muốn đo theo nét mực thì canh giữa chữ trong slip. B5 hàng cuối (`deny by default` + `OWASP`) tâm cụm ≈ 556 (lệch +16 px), đã khai là bất đối xứng trong cụm; ink B2 (ảnh thẻ trái và tủ phải) ≈ 536 theo nét mực nhưng 540,5 theo mép giấy.
- **MIN-9 (poster, 65,6–68,9 s):** phụ đề phủ lên các ô B5/B6 (chữ `tex t`, `Permis|sion` thấy mờ qua mép acrylic ở 71 s). Theo ngữ pháp style; chấp nhận. Không có chữ cần đọc bị che: các ô bị phủ chỉ là kết cấu, chữ cần đọc là dải kết luận (đạt, ≈ 30 px ở z 0,48; ≈ 41 px sau đẩy).

## Kiểm theo checklist
**Nội dung**
- [x] Chữ trên hình khớp bảng đã fact-check, không chữ lạ: so sánh từng nhịp bằng mắt ở độ phân giải đủ: B1 (`Authentication`, `≠` nét mực, `Authorization`, `Demo · dữ liệu giả`, 3 dòng slip, ✓, vòng đỏ), B2 (1/2, `bạn là ai?`, `bạn được làm gì?`, `thông thường`, `NIST · OWASP`), B3 (5 dòng code, 2 slip, 2 dòng nhãn), B4 (code 2 dòng, slip, con dấu `✗ thiếu kiểm quyền`, `dữ liệu giả`), B5 (7 dòng code + `quy tắc của demo`, slip, `deny by default` + ✓, `OWASP`), B6 (401/403 + nhãn), B7 (Client/Server/request/Xem, thẻ, 3 dòng ghi chú), B8, B9, outro. Không có mã tập/chip, số bằng chữ số, không có chữ 404 trên hình (404 chỉ xuất hiện trong phụ đề, đúng storyboard).
- [x] Dữ liệu demo có nhãn "dữ liệu giả" trên mọi ô B1, B3, B4, B5, B6 (B3: `Dữ liệu giả / password plain text chỉ vì là đồ chơi`). B7 là sơ đồ `Client (giao diện giả)`.
- [x] M1: thẻ nhân viên có khung ảnh người + dòng tên, không thẻ quẹt cửa. M2: ✓ chỉ cạnh dòng `login` (B1) và `deny by default` (B5); sơ đồ B7 không có Server trả dữ liệu/✓; mũi tên `request` không có ✓.
- [x] Nhãn OPINION: `Theo mình` còn trong lời đọc và chữ trên hình (B9); không có EXPERIENCE.
- [x] Không PII/credentials thật, không URL/tab/terminal; tên An/Bình là dữ liệu giả. Không logo.
- [ ] Mô tả có dòng ghi chú TTS: `publish.md` chưa có ở bước này; storyboard có nháp (dòng TTS) → kiểm lại ở publisher-prep. Series này không phải Đình Sinh nên không cần dòng "làng hư cấu".
- [x] Phụ đề khớp lời đọc: `subtitles_vi.srt` 31 cue khớp `vo.json` từng nhịp (kể cả `None`, `OWASP`, `401/403/404`, `Top 10 bản 2025`); không cue nào > 30 ký tự/dòng hoặc > 2 dòng (đo bằng script); cue ngắn nhất 1,48 s ("Đó là deny by default."). Phụ đề cháy trên video khớp SRT ở các frame đã xem.

**Kỹ thuật (đo trên mp4 xuất ra)**
- H.264 High, yuv420p, 1080×1920, **24 fps** (chuẩn Lemo, `docs/04` chấp nhận, chưa xác nhận từng nền tảng), AAC-LC 48 kHz stereo, 1855 frame, **77,3 s** (≤ 100 s, trong mục tiêu 30–90 s).
- Loudness (ebur128 trên chính bản AAC): **I = −14,0 LUFS**, LRA 1,9 LU, **true peak −2,1 dBTP** (≤ −1,5): đạt. Cuối phim nhạc xuống ≈ −54 dB (xuống dần, không chiếm lời); trong nhịp có lời mean ≈ −16,6/−18,7 dB, không clip.
- Nhạc không át lời: chưa nghe được; số đo cho thấy giới hạn mức hợp lý, cần người nghe xác nhận một lần (đưa vào danh sách nghe).

**Khả năng xem**
- Phụ đề: panel x 180–900 (tâm 540), y 1324–1440, ≤ 2 dòng × 30 ký tự: đạt; tâm nét mực phụ đề trung bình 539,6 (dao động theo glyph, 536,5–550,5 chỉ ở các frame fade).
- Nội dung chính y 415–1150 trong vùng an toàn (250–1470); phần lộ của ô lân cận: MIN-3.
- Nhịp 9–10 (z≈0,48–0,68): ô trái/phải bị cắt mép và phụ đề phủ chữ ô lân cận (MIN-9). Xác nhận không có chữ cần đọc bị che; dải kết luận không bị phụ đề che (y 795–1010, phụ đề y ≥ 1324).
- Frame ~28 s (sau khi hạ đường nối R0→L1 xuống y=895): đã xem lại ở t=28,0 và 28,5. Đường nối nét đứt cách thẻ `NIST · OWASP` ≈ 17 px và thẻ `dữ liệu giả` ≈ 14 px, không đè. Đạt (chỉ chật, xem MIN-3). Hook rõ trong 3 s đầu (kể cả tắt tiếng): có đủ tiêu đề, slip, nhãn demo từ frame 0.
- Không nhấp nháy mạnh: chuyển ô là mờ chuyển động ≈ 1 s, không có chớp trắng/tần số cao; cú giật 6 px ở con dấu B4 một lần.

## Phát âm tiếng Anh (yêu cầu người dùng): ASR chỉ là kiểm sơ bộ, KHÔNG kết luận "đọc đúng"
Cách làm: Whisper `language=en` trên các cửa sổ tại mốc từ (`words.json` do align tiếng Việt, mốc thô nên cửa sổ có thể lệch). Kết quả:
- Nghe ra đúng: authentication, authorization (B1, B2 cuối, B9: "Authentication.", "Authorization."; B2 đầu ra "authentication channel"/"authorization" — lệch cửa sổ), password ("Password.", "and password."), admin ("or admin"), deny-by-default ("All are denied by default."), server ("a server"), Top 10 ("Top 10").
- Không rõ/rỗng (cửa sổ lệch hoặc ASR không nhận): login (B3: "Hamlok in"), user (B3 "The user side", B4 "and user is chat", B9 "user name"), owner (B5 ra "See you on the next one" — nhiễu), HTTP (B6 rỗng), request (B6 "the requests", B7 rỗng), client (B7 rỗng), Broken Access Control (B8 "broken access", "Control" nhiễu), OWASP "Owe wasp" (B8, không bắt được).
- **Danh sách người nghe bắt buộc (đưa vào `publish.md`):** (1) `None` đọc "Nunn" ở 24,0 s (B3) — nghe phải ra /nʌn/ "nân", không ra "nần" (ASR vo.json ghi "nần"; Whisper-en "nâng"); (2) `Owe wasp Top ten` (B8, 58,9–62 s) — phải nghe là "OWASP", không lạ tai; (3) `HTTP` (B6, 37,0 s); (4) `Broken Access Control` (B8); (5) `owner`, `admin`, `deny-by-default` (B5 31,9–36 s); (6) `login`, `user` (B3, B4, B9); (7) `client`, `server`, `request` (B6, B7); (8) `password` (B1–B3); (9) `authentication`/`authorization` (B1, B2, B9) vì dễ lẫn nhau; (10) `Bình` (B1, B4: ASR nghe ra "trú"/"mình"); (11) số 401/403/404, "số một", "hai nghìn không trăm hai mươi lăm" (B6, B8); (12) nhịp ngắt câu ở B6 (13 s, một nhịp dài) và nhạc không lấn lời. Cột `status` trong `pronunciation.tsv` đang `ear?` cho tất cả: đúng, chưa ai nghe.

## License asset
- Be Vietnam Pro, JetBrains Mono, Mali Bold: SIL OFL 1.1; `video/fonts/` có `OFL-mali.txt`, `OFL-jetbrainsmono.txt`, `bevietnampro_OFL.txt`; ghi trong `assets/LICENSES.md` và `video/CREDITS`: đạt.
- Nhạc: mẫu CC0 (FreePats, Karoryfer, Versilian; `video/out/instruments.txt`): `LICENSES.md` ghi CC0 1.0, không CC BY. Ghi nhận; QA không mở lại LICENSE từng pack mẫu (chỉ đối chiếu danh sách).
- Không ảnh bên thứ ba, không ảnh AI: hai hình vẽ bằng code. Giọng TTS Hải Đăng: nhãn `Giọng đọc tạo bằng TTS (AI)` có ở cảnh cuối (frame 74–77 s).

## Kết luận và việc cần làm
- Gate QA: **failed**. Sửa MAJ-1/2/3 (cùng kỹ thuật dựng lại một lần), render lại, rồi chạy QA delta cho: tâm x=540 ở t=1–7 s, B2/B3/B6/B7 ở các frame nghỉ, và chữ đè (nam châm/khung bút).
- Sửa minor MIN-1, 2, 5 nếu rẻ; các minor còn lại ghi nhận.
- Sau khi qua QA: người nghe xong danh sách phát âm trên trước `publish-ready` (nguyên tắc series).

## Sửa sau QA (motion-producer, 2026-12-07) — chưa qua QA độc lập, cần QA chạy delta
Không đổi chữ nội dung, không đổi giọng đọc. Dựng lại bằng `sh video/build.sh`, loudnorm lại (LOUDNORM_TP=-2.5): −14,0 LUFS, true peak −2,1 dBFS, 77,3 s.
- **MAJ-1 (căn giữa):** `hand=0` (bỏ rung tay liên tục). Đo lại nét mực trên mp4 xuất ra: tiêu đề `Authentication` / `Authorization` ở t = 0,5; 1,5; 2,5; 3; 6 s → 539,5 / 540,0 (trước đây 536,5–541); dòng dải kết luận t=66 → 539,5; phụ đề t=22 → 539,5; ghi chú B7 t=57 → 539,5. Khi máy quay đang chuyển ô (1,0 s mỗi lần) và ngay sau cú giật 6 px của con dấu B4 (≈ 0,4 s) tâm dời khỏi 540 theo chuyển động, đó là chuyển cảnh/cú rung duy nhất. Storyboard đã sửa: bỏ "tay rung ≤ 3 px", thêm mục 7 trong "Chỗ lệch có chủ ý", câu "một cú rung duy nhất" nay đúng.
- **MAJ-2 (chồng hình):** nam châm dời lên mép (tâm cách góc 16×8 px, bán kính 14), phần đệm trên của mọi thẻ code/slip tăng lên 34 px, hàng chữ B2 hạ 6 px, số `1`/`2` thu còn 58/56 px và hạ xuống dưới nam châm; khung bút đệm 18–20 px mỗi phía; thẻ `Kiểm quyền ở server` cách đáy hộp Server 20 px, ghi chú B7 hạ xuống cách thẻ ≥ 30 px; B3/B4/B5/B6 dời lại để giữ khoảng ≥ 12 px. `check_layout.mjs` mở rộng: tính nam châm và từng dòng chữ của thẻ (nam châm phải cách chữ của chính thẻ ≥ 20 px). Kết quả: 0 chồng, 0 chạm, 0 ngoài vùng an toàn, tâm ≤ 1 px. Khung bút và cạnh hộp (B7) chưa có kiểm tra tự động: chỉ đảm bảo bằng số đo lúc dựng; QA nên xem lại bằng mắt.
- **MAJ-3 (B7):** ba dòng ghi chú viết sớm hơn (bắt đầu ≈ 53,4 / 54,9 / 56,35 s, mỗi dòng 0,9–1,1 s) và máy rời B7 trễ 0,6 s (58,68 s thay vì 58,08 s; tới B8 ở 59,58 s): khối 3 dòng tĩnh ≈ 1,3 s trước khi rời.
- **MIN-1:** vòng đỏ B1 mở rộng thêm 8 px mỗi phía, không còn cắt `g`/`h`.
- **MIN-2:** ✓ của `deny by default` vẽ ngay sau khi nhãn đóng (≈ 35,4–35,7 s) và máy rời B5 trễ 0,25 s.
- **MIN-5:** ghi chú "Theo mình" viết sớm hơn (xong ≈ 71,2 s), tẩy trễ ≈ 0,35 s (tới 73,3 s): hiện trọn ≈ 2,1 s.
- **MIN-3 (ô lân cận lộ chữ ở mép trên):** chưa sửa; muốn xử lý phải tăng khoảng cách hàng hoặc làm mờ ô lân cận (đổi bố cục tường). Đề nghị QA/chủ kênh cân nhắc.
- MIN-4, MIN-6, MIN-7, MIN-8: không đổi (mục mở/đã khai).
Việc còn lại cho QA delta: xem lại frame B2, B3, B6, B7, B9 sau khi dời bố cục; kiểm lại tâm trên mp4 mới; nghe lại phát âm (người).

## QA delta (qa-reviewer độc lập, 2026-12-07) — sau "Sửa sau QA"
Đo/xem lại trên `exports/sec04-authentication-khac-authorization.vi.mp4` mới (1080x1920, 24 fps, 77,29 s, H.264/AAC). Không sửa video.

**Kết quả: MAJ-1, MAJ-2, MAJ-3 đều ĐẠT. Không còn blocker/major ngoài mục người nghe và mục chờ chủ kênh. `gates.qa = passed`.**

### MAJ-1 (căn giữa) — đạt
- Tâm mực tiêu đề `Authentication` / `Authorization` ở t = 0,2; 0,5; 1; 1,5; 2; 2,5; 3; 4; 5; 6; 6,5 s: **539,5 / 540,0 không đổi** (trước: 536,5–541). Hết rung tay.
- Phụ đề (panel x 178–900): 539–539,5 ở mọi mốc kể cả 57,6; 58,2; 58,6; 59,2; 60.
- Ghi chú B7 (57,6–58,6 s): 539,5. Dải kết luận poster (70–77 s): 539–539,5. Thẻ outro `Follow kênh…` (x 262–818) và nhãn TTS (x 283–797): đều tâm 540.
- Ngay sau con dấu B4 (stamp 28,58 s): đo tại 28,5; 28,6; 28,7; 28,8; 29,0; 29,2: phụ đề 539,5 không đổi; cạnh slip B4 cùng độ lệch hệ thống −1,5 px so với thẻ B1 đã hiệu chuẩn (538,0 so với 538,5), ổn định từ 28,8 trở đi; con dấu tâm ≈ 539. Không thấy dư chấn sau 0,4 s.
- Ngoại lệ chuyển động (đã khai mục 7 storyboard): khung camera đang chuyển ô (ví dụ 7,0 s tâm 492; 58,8 s; 59,2 s) tâm dời theo chuyển động ≈ 1 s mỗi lần; không đánh lỗi. Mốc ≤ 1 px đạt ở mọi khung nghỉ.

### MAJ-2 (chồng hình) — đạt (xem bằng mắt, crop gốc)
- B2 (t=16): nam châm ở góc, số `1`/`2` nằm dưới nam châm ≥ 40 px, không đè chóp `A`.
- B3 (22–23,8): nam châm cách `login`, dấu `)` của `('an', 'user')` ≥ 25 px; khung bút cách `)` của `return (name, u[1])` ≈ 25 px, cách `def` ≈ 20 px; đầu mũi tên nối chỉ chạm cạnh slip (có chủ ý).
- B5 (35,2): khung bút cách chữ ≥ 18 px.
- B6 (46 s): nam châm cách chữ `handle` ≈ 50 px theo y.
- B7 (57 s): đáy hộp `Server` y 802, đỉnh thẻ `Kiểm quyền ở server` y 823 = **21 px**; thẻ → ghi chú ≈ 30 px; hộp Server còn nguyên viền.

### MAJ-3 (B7) — đạt
Ba dòng ghi chú viết xong ở ≈ 57,4 s, tĩnh đến ≈ 58,6 s (≈ 1,2 s) rồi máy mới rời (mờ từ 58,8 s). Đạt ≥ 1,0 s.

### Minor đã sửa
- MIN-2: ✓ của `deny by default` thấy từ 35,6 s, có ở 35,8 và 36,0 trước khi máy rời (36,2): đạt.
- MIN-5: "Theo mình…" xong ≈ 71,2 s, tẩy ≈ 73,3 s (≈ 2,1 s, lời đọc cùng lúc): chấp nhận.
- MIN-1: vòng đỏ không còn cắt `g`/`h`, nhưng **chưa sạch hẳn**: mép trái vòng chạm đầu `>` của `->` và đuôi `g` sát mép vòng (crop 3x). Minor, không chặn.

### Phát hiện mới (đều minor, không chặn)
- NEW-1 (B7, ≈ 53,2–53,4 s): thẻ `Xem` bật lên che 3 chữ `gia` của `Client (giao diện giả)` khoảng 0,2 s khi bị gỡ ra. Đây là cử chỉ "gỡ nút" đã ghi ở beat B7 (pop ở ≈ 54,1 theo storyboard; thực tế ≈ 53,3), thông tin hiện trọn ≥ 1 s trước đó và sau đó. Chấp nhận như hiệu ứng có chủ ý; đề nghị producer ghi một dòng vào "Chỗ lệch có chủ ý" cho đủ quy trình.
- NEW-2: nét bắt đầu của mũi tên nối ở B3 (≈ 22 s) hiện thành chấm đen lẻ ở mép trái thẻ code trước khi vẽ ra (khoảng 0,3 s). Vô hại.

### MIN-3 (ô lân cận lộ chữ) — đánh giá: chấp nhận được
Ở y < 250 (B3, B4, B5, B7) là vùng ngoài safe zone, nơi UI nền tảng che. Phần lộ vào y ≥ 250 chỉ là mép dưới: `NIST · OWASP` ở B4 (chữ y ≈ 235–265, thẻ mờ xám, tách khỏi `dữ liệu giả` ≈ 35 px bởi đường nét đứt) và `deny by default ✓ OWASP` ở B7 (y ≈ 225–290, cách hộp Client ≈ 125 px, xám nhạt hơn nhãn chính). Không có chữ cần đọc cho nhịp hiện tại nằm ngoài vùng nội dung; không mâu thuẫn với M2 (✓ không nằm cạnh `request`/Server). Giữ như minor đã khai; nếu chủ kênh muốn, lùi máy xuống ≈ 40 px ở B4/B7.

### Kiểm không phát sinh lỗi mới
- Chữ trên hình khớp bảng đã fact-check ở các nhịp xem lại (B1–B9, outro); M1 thẻ nhân viên có ảnh + tên; M2 ✓ chỉ cạnh `login` / `deny by default`, sơ đồ B7 không có Server trả dữ liệu/✓; không `404` trên hình; nhãn `dữ liệu giả` có ở B1/B3–B6; hook B1 hiện trọn từ frame 0; thông tin hiện trọn trước mọi cận cảnh (B4 z=1,12).
- Phụ đề: 31 cue = SRT, không dòng > 30 ký tự, không cue > 2 dòng; panel x 178–900, y ≈ 1324–1440.
- Loudness (ebur128 trên AAC): I = −14,0 LUFS, LRA 1,8 LU, true peak −2,1 dBFS (≤ −1,5): đạt. Giọng đọc không đổi so với bản trước (cùng `assets/audio`).
- Chuyển ô là mờ chuyển động ≈ 1 s, không chớp.

### Mục NGƯỜI NGHE bắt buộc trước publish-ready (không chặn gate; ASR không đáng tin, align tiếng Việt lệch cửa sổ từ)
Ưu tiên cao → thấp:
1. `None` ≈ 24,0 s (B3): phải ra /nʌn/, không "nần".
2. `OWASP Top 10` (B8, ≈ 58,9–62 s): ra "Ô-oát-sờ-p", không "Owe wasp".
3. `HTTP` (B6, ≈ 37 s).
4. `Broken Access Control` (B8).
5. `owner`, `admin`, `deny by default` (B5, 31,9–36 s).
6. `login`, `user` (B3, B4, B9).
7. `client`, `server`, `request` (B6, B7).
8. `authentication` / `authorization` (B1, B2, B9): đừng lẫn nhau.
9. `Bình` (B1, B4).
10. `401` / `403` / `404`, "hai nghìn không trăm hai mươi lăm" (B6, B8).
11. Nhịp ngắt câu B6 (nhịp dài 13 s).
12. Nhạc có lấn lời hay không (số đo cho thấy ổn, cần nghe thật).
`pronunciation.tsv` giữ `ear?` cho đến khi có người nghe.

### Mục chờ chủ kênh (không chặn)
Cỡ chữ dưới docs/04: code 34 px (< 44), chữ code poster ≈ 16–17 px, phụ đề 40 px, `quy tắc của demo` / `NIST · OWASP` nhỏ, xám; 24 fps chuẩn Lemo (chưa xác nhận từng nền tảng); `publish.md` chưa có (dòng ghi chú TTS kiểm ở publisher-prep).

### Kết luận delta
`gates.qa: passed`. Điều kiện trước publish-ready: người nghe xong danh sách trên; chủ kênh quyết các mục cỡ chữ.
