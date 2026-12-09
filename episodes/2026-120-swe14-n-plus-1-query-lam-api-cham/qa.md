# QA — 2026-120-swe14-n-plus-1-query-lam-api-cham

- **Bản kiểm:** exports/swe14-n-plus-1-query-lam-api-cham.vi.mp4 (+ subtitles_vi.srt, poster.jpg), QA độc lập lần 1, 2026-12-10
- **Cách kiểm:** ffprobe/ebur128 trên mp4; trích 154 khung (2 khung/giây) + các khung đích danh ở độ phân giải đầy đủ; đo bounding box mực bằng numpy trên khung mp4 (không dùng check_center của engine); đối chiếu words.json / SRT / script / delta fact-check D1–D14.
- **Kết quả: FAILED** (0 blocker, 2 major, 8 minor). Hai lỗi major sửa nhỏ, không đụng nội dung.

## Lỗi

| # | Mức | Thời điểm | Lỗi | Đề xuất |
|---|---|---|---|---|
| 1 | major | ~17,5–29 s (cả nhịp 3; rõ nhất 21,5 / 25,8 s) | Dòng "N bản ghi → N+1 truy vấn" hiển thị thành **"N+1truy vấn"**: mất dấu cách giữa "N+1" và "truy" (script/storyboard: "N+1 truy vấn"). Vòng khoanh đỏ còn chạm vào chữ "t" của "truy" (mép phải elip ≈ x 626, chữ truy bắt đầu ≈ x 627): chồng/chạm hình ngoài ý đồ. | Sửa phép ghép đoạn chữ (đo bề rộng dấu cách khi tách "N+1" khỏi phần còn lại) và nới elip khoanh để không chạm chữ kế bên. |
| 2 | major (poster) | poster.jpg (t = 7,6 s) | Thân/đầu bút đè lên số **"6"** trong "1 + 5 = 6 truy vấn": số đáp án của hook bị che một phần ở ảnh bìa. Trong phim, khung 7,66 s (bút đã về giá, "6" xanh rõ) là khung đúng. | Lấy poster ở ~7,66–7,9 s (bút đã rời), hoặc 0 s nhưng khi đó bút chưa viết "6" xanh; kiểm lại poster sau khi lấy. |
| 3 | minor | 21,8–22,0 s | Thân dầm/xe che nửa dưới "N+1" (từ khoá của nhịp) ngay lúc bút đỏ vừa khoanh xong. | Dời xe sau khoanh hoặc giữ ≥ 0,3 s không che. |
| 4 | minor | 8,0–14,0 s (nhịp 2) | Dầm máy nằm ngay dưới hàng bút đang gạch nên luôn che 1 trong 6 câu SQL (ví dụ 9,0 / 10,0 / 11,0 / 13,0 s). Storyboard cho phép dầm lướt qua chữ, nhưng câu bị che là câu kế tiếp, người xem không đọc được trọn khung khi lời đang nhắc "với mỗi bài". Các khung 14,0 s trở đi thấy đủ 6 câu. | Cân nhắc cho dầm nằm trên hàng bút, hoặc để 6 câu hiện trọn rồi gạch; tối thiểu ghi lại là ngoại lệ đã chấp nhận. |
| 5 | minor | 21,1–21,9 s (khoanh đỏ) | Khoanh N+1 được vẽ trong lúc VO nói "thêm 1 truy vấn nữa" (21,34–21,56); VO nói "N+1" ở 17,2 và 22,4–23,2 s. Lệch ≈ 0,5–1 s so với lời; không sai nghĩa. | Tuỳ chọn: dời khoanh về 22,4 s ("tổng là N+1"). |
| 6 | minor | 0–7,68 s | Sáu nét hook: nét đầu 540 px, năm nét sau 420 px, không nhãn. Có thể đọc như "nét dài = nặng hơn"; nhịp 4 thì các nét bằng nhau. Delta D9 đã nhận xét rủi ro thấp. | Khuyến nghị cho cả sáu nét cùng độ dài (hoặc thêm nhãn "danh sách" / "tác giả"). |
| 7 | minor | 16,0–20,0 s (khung SQL) | Khung SQL x 177–902 (đo trên mp4) vượt vùng an toàn x 180–900 khoảng 3/2 px; chữ bên trong (193–888) nằm trong. Tâm 539,5. | Thu khung ≤ 720 px (180–900). |
| 8 | minor | 47,5 s (cấp giấy) | Dầm chạm mép trên khung nhãn "Ví dụ giả định" (dầm y ≈ 230–255, khung nhãn bắt đầu y 256). Thoáng qua trong 0,48 s cấp giấy. | Chấp nhận được; ghi lại. |
| 9 | minor | phụ đề | Một số cụm bị ngắt giữa cụm từ: "bao nhiêu / truy vấn?" (2→3), "Lấy N bản / ghi bằng…" (7), "kém hiệu quả / hơn lấy…" (12→13), "gây vấn đề / riêng." (22→23), "chọn." mồ côi (23). Mọi dòng ≤ 30 ký tự, ≤ 2 dòng, ≈ 40 px; không vi phạm quy tắc cứng. | Tuỳ chọn: ngắt lại theo cụm. |
| 10 | minor (nhận xét) | cả phim | Chữ Inter / IBM Plex Mono là chữ đặc quét lộ, không phải nét đơn như STYLE §4 (đã khai trong TREATMENT §4). Bàn thợ/dầm/xe vẽ bằng code, không dùng biểu tượng thật. | Chấp nhận; chỉ ghi nhận. |

## Checklist

**Nội dung**
- [x] Chữ/số/code khớp script đã pass và delta D1–D14: 6 câu SQL, "1 + 5 = 6", "5 bài → 6", "20 bài → 21", cột 6/21 nét, "N+1: 6 / JOIN: 1 / IN: 2 truy vấn", "cùng kết quả (assert trong demo)", tên bốn hàm, "Có đánh đổi: profile trước", "Theo mình: đếm truy vấn / mỗi lần xử lý", `set_trace_callback` đúng từng ký tự. **Ngoại lệ: lỗi #1 (mất dấu cách).**
- [x] Phụ đề (28 cụm) khớp lời đọc theo words.json; mốc hook đúng (cụm 3 "truy vấn? Câu trả lời là 6." 5,72–7,68 s, chữ "truy" ở 5,72 s, "6" nói 7,3–7,5 s; số 6 xanh viết xong ≈ 7,4 s). SRT trong captions/ và exports/ giống hệt. Số viết bằng chữ số.
- [ ] Giọng TTS: **chưa nghe được** (xem "Cần người nghe"). Ghi nhận từ ASR trong words.json: beat 1 nghe "code ngây thơ" thành "Cốt Ngây Thơ"; beat 3 "Tài liệu SQLAlchemy" thành "Phải liệu sqlacme".
- [~] Mô tả có dòng TTS: chưa có `publish.md` (thuộc bước publisher-prep); nhãn "Giọng đọc tạo bằng TTS (AI)" có ở cảnh cuối (đã xem khung 72,7 / 74 / 76,5 s). Không phải series Đình Sinh nên không cần dòng "làng hư cấu".
- [x] Nhãn ý kiến: VO "Theo mình" + chữ "Theo mình: đếm truy vấn" trên hình; phần FACT (`set_trace_callback`) ở dòng riêng.
- [x] Nhãn "Ví dụ giả định": có từ khung 0 và suốt tờ 1–5 (0–47,5 s); nhịp 6–7 không có (đúng D6).
- [x] Không PII/credential ở khung nào (dữ liệu giả, không terminal/tab).

**Kỹ thuật (đo)**
- [x] 1080×1920, 30/1 fps, yuv420p, H.264 + AAC 48 kHz stereo, 76,800 s (khớp báo cáo).
- [x] −14,0 LUFS (LRA 2,0 LU), true peak −2,2 dBTP: không clip. Stem: giọng −16,0, nhạc −29,7, máy −37,5 LUFS (nhạc ≈ 13,7 dB dưới giọng).
- [x] Khoảng lặng thật: silencedetect 62,80–63,10 s (0,30 s; có đoạn số 0 tuyệt đối ≈ 62,9 s). Đúng ý đồ; cần nghe xem có giống "rớt tín hiệu" không.
- Không có chớp mạnh (scene-cut > 0,25 = 0; chỉ có cuộn giấy và tắt đèn mờ dần 73,4 s).

**Khả năng xem**
- [x] **Tâm x = 540 (đo bounding box trên mp4):** nhãn giả định 539,0; tiêu đề 539,5; "5 bài viết + tác giả" 539,5; công thức hook 539,5 (và 539,5 ở 16,0 s); khung SQL 539,5; dòng N+1 (khung 24 s) 539,5; tiêu đề nhịp 4 539,5; hai cột nét 539,0 (cột 5 bài 284–430, cột 20 bài 648–794); JOIN/IN 539,5; "cùng kết quả…" ≈ 540,5; khung bảng hàm 539,5 (186–893); "Có đánh đổi" 539,5; "Theo mình" 539,5; `set_trace_callback` 538,0 (+1,5 px, nét mono mảnh — như agent báo; sai số chấp nhận được vì khung đo thô); nét đếm 539,5; nhãn TTS 539,5; thẻ phụ đề luôn 539,5 ở cả 154 khung; outro 540. Đạt (≤ 1 px, trừ `set_trace_callback` 1,5 px không ảnh hưởng thị giác).
- [x] Vùng an toàn: chữ trong x 180–900, y 250–1470 (xem lỗi #7 cho khung SQL 2–3 px); phụ đề y 1311–1432 (≤ 1440). Nhãn đầu tờ y 260–322 (≥ 250).
- [x] Cỡ chữ: nhỏ nhất ≈ 30 px ("cùng kết quả", nhãn TTS); phụ đề ≈ 40 px; code SQL ≈ 30 px. Thời gian đọc: mỗi cụm phụ đề 2–3 s.
- [x] Hook (khung 0): nhãn, tiêu đề, "5 bài viết + tác giả", sáu nét xám, "1 + 5 = 6 truy vấn", phụ đề đều trọn trong khung; không chip mã tập; nửa dưới (y 1450–1920) trống nhưng đó là vùng UI, bố cục dồn lên trên, chấp nhận.
- [~] Chồng hình: ngoài lỗi #1, #3, #4, #8, các lần bút/xe che chữ khi đang viết (7,1–7,4 s trên "6"; 62 s trên chữ "o" cuối "trước"; 70 s trên "set_trace_ca…") là hành động viết, theo ý đồ. Bảng hàm 57 s: xe che góc dưới phải ngoài khung bảng một chút (xe x 850–940, góc khung 893, y 785) nhưng không che chữ; 62 s xe đã rời. Khung SQL ở 16,0 s đầy đủ.
- [x] Các điểm cấp giấy 7,66 / 16,3 / 25,8 / 36,2 / 47,5 / 62,8 / 72,7 s đã xem khung lớn: không có chữ chồng chữ; tờ cũ/mới tách rõ.
- [x] Poster: có đủ nhãn, tiêu đề, sáu nét, công thức, đúng tâm; **lỗi #2** (bút che "6").
- [x] Outro: "Follow kênh và ấn thích / để không bỏ lỡ video mới!" tâm 540; nhãn "Giọng đọc tạo bằng TTS (AI)" (y ≈ 1181) rõ.
- [x] LICENSES.md và CREDITS: Inter, IBM Plex Mono, Noto Sans Math (OFL), mẫu nhạc CC0 (VCSL, VSCO), sfx tự tạo, giọng Hải Đăng; đủ. (Noto Sans Math ghi "dự phòng": nếu không dùng thì không cần.)

## Cần người nghe / xem trên điện thoại (không thay QA)
1. Nghe hết VO một lượt: **"API"** (đọc nguyên chữ sau lần dựng lại, từ điển chung từng đọc "ây-pi-ai"), **"code"** ở beat 1 (ASR nghe thành "Cốt"), **"joined load"** (joinedload), **selectinload**, **SQLAlchemy** ("sqlacme" trong ASR), **"IN"** (đừng nghe thành từ tiếng Việt "in"), "N cộng 1", "S Q Lite three", Django, select related, prefetch related, set trace callback. Nhịp ngắt câu tự nhiên.
2. Khoảng lặng 62,8–63,1 s: nghe có tự nhiên hay như rớt tín hiệu; tiếng máy vẽ không lấn giọng; nhạc 88 BPM nhẹ không lấn lời.
3. Xem trên điện thoại: chữ 30 px của "cùng kết quả (assert trong demo)" và nhãn TTS có đọc được; bút/xe bay 9,6–14 s có gây mỏi mắt không.
4. Sau khi sửa lỗi #1 và #2: render lại, chạy lại QA delta (hình đổi nên chưa tính qua QA độc lập cho đến lúc đó).

## Kết luận
Nội dung, kỹ thuật, âm lượng, tâm bố cục, nhãn giả định/ý kiến/TTS đạt. **Chưa qua** vì hai lỗi major hiển thị (#1 mất dấu cách và elip chạm chữ; #2 poster bị che số 6). Sau sửa, đo lại dòng N+1 và poster; phát âm chờ người nghe.

---

# QA delta lần 2 (2026-12-10)

- **Bản kiểm:** exports/swe14-n-plus-1-query-lam-api-cham.vi.mp4 dựng lại (05:12), subtitles_vi.srt (captions/ và exports/ giống hệt), poster.jpg mới. Tự đo trên mp4: numpy trên khung thô (rgb24), ebur128, silencedetect, quét dầm ở 10 khung/giây cho 8–15 s và 63,5–73 s, xem khung đầy đủ độ phân giải và hàng khung thu nhỏ cho 26–73 s. Không dùng số của agent dựng.
- **Kết quả: FAILED** (0 blocker, **1 major mới**, các minor bên dưới). Hai major lần 1 (#1, #2) đã sửa đạt; major còn lại là hồi quy do cách đặt dầm mới.

## Kết quả từng mục

| Mục | Kết quả |
|---|---|
| M1 dòng "N bản ghi → N+1 truy vấn" (17,5 / 21,5 / 22,9 / 24,5 / 25,8 s) | **Đạt.** Chữ khớp script từng ký tự, có dấu cách. Khe giữa "1" và "truy" 22 px (bước chữ 13–17 px, cạnh mũi tên 26 px): hơi thoáng hơn khoảng giữa các từ khác nhưng đọc là hai từ rõ, không dính. Elip đỏ x 528–624; "1" kết thúc x 613, "t" bắt đầu x 635 → cách chữ kế bên 11 px, không chạm; bên trái cách "N" (x 539) 11 px. Elip bắt đầu vẽ 22,8 s, xong ≈ 23,6 s (khớp 22,8–23,6). Lời "N cộng 1"/"N+1" 22,4–23,2 s → khoanh trễ đầu ≈ 0,4 s, bao trùm lời: chấp nhận. |
| Thứ tự viết mới | "5 bài → 6" viết 20,4–21,4 s, "20 bài → 21" 21,5–22,0 s, khoanh 22,8 s. Khi chúng được viết VO đang nói "rồi mỗi bản ghi thêm 1 truy vấn nữa" (20,4–21,6 s): hai ví dụ số xuất hiện trước câu "tổng là N+1" (22,4 s) chứ không đúng lúc đọc, nhưng đứng liền dưới dòng định nghĩa, không sai nghĩa, khoanh vẫn đến sau và bám "N+1". Chấp nhận. **Không có chữ/hình mới về nghĩa**: chuỗi chữ giữ nguyên "5 bài → 6", "20 bài → 21" (đã qua fact-check D1), chỉ đổi thứ tự viết → **không cần fact-check lại**. |
| M2 poster.jpg | **Đạt.** Mở xem: số "6" xanh rõ, "1 + 5 = 6 truy vấn", sáu nét xanh cùng dài, nhãn "Ví dụ giả định", tiêu đề, "5 bài viết + tác giả"; không có bút/dầm/xe; chỉ còn giá bút (hộp 4 ô) ở mép trên, trang trí cố định. Tâm tiêu đề 539,5. |
| Sáu nét hook | **Đạt.** Đo 7,0 và 7,5 s: cả sáu nét x 325/326–753 (dài 427–428 px). |
| Nhịp 2 (8–14 s), dầm trên đầu bút, bước dòng 72 px | **Đạt.** Quét 10 khung/s: cả 6 câu hiện trọn từ ≈ 8,0 s; dầm đứng sát mép trên dòng đang gạch (cách 3 px) chứ không đè dòng kế (dòng k+1 chỉ bị đè khi tới lượt gạch, 0,75–0,8 s mỗi dòng). Với mỗi câu có ≥ 1 s đọc trọn không bị dầm/bút che (câu 2–6 trước lượt gạch 1,2–5 s; câu 1 sau 9,5 s). Thân bút (xe dài ≈ 64 px) che vài ký tự của chính dòng đang gạch trong 0,75 s lúc quét ngang: chấp nhận vì là hành động viết, không làm mất câu. |
| Khung SQL | **Đạt.** Đo 16,0 s x 184–895 (tâm 539,5), nằm trong 180–900. |
| set_trace_callback | **Đạt.** Đo khi chữ đã viết xong (từ ≈ 71,0 s; 71,5 / 71,9 / 72,1 s): x 378–701, tâm **539,5** (tức 540 ± 0,5). Số 538,0 lần 1 là đo sớm/quét thô lúc bút còn đang viết hoặc bù dx; nay hết. (Lúc 70,3–70,6 s chữ chưa xong nên bbox tụt/lệch, không tính.) |
| Phụ đề | 28 cụm, ≤ 2 dòng, ≤ 30 ký tự/dòng (max 30), chữ khớp VO 261/261 từ (so với script, bỏ dấu câu). Bốn chỗ ngắt lần 1 đã sửa ("bao nhiêu truy vấn?", "Lấy N bản ghi bằng 1 truy vấn,", "kém hiệu quả hơn lấy một lần,"). Còn ngắt giữa cụm (minor, xem m-A). |
| Nhạc | **Đạt.** Stem nhạc: từ 22,0 s (d3_1) đến bút đỏ chạm 22,8 s chỉ còn đuôi nốt −42…−50 dBFS (trung bình −47 dB trong 22,1–22,75 s so với −32 bình thường), chuông glockenspiel đúng lúc bút đỏ chạm (22,85 và 23,6 s), nhạc nền trở lại 24,0 s. Không có khoảng im tuyệt đối lạ; khoảng thưa kéo dài ≈ 2 s là ý đồ bước ngoặt. Lưu ý: nhạc vốn thưa (cách nốt marimba), một số khe −58…−70 dB lẻ ở 14,5 / 16,0 / 20,0 / 21,5 s là khoảng giữa hai nốt. |
| Khoảng lặng số 0 | **Đạt.** silencedetect (−80 dB): 62,800–63,082 s (0,28 s). Phía sau là "Làm sao phát hiện?" bắt đầu 63,08 s. Cần người nghe (xem danh sách). |
| Loudness | −14,0 LUFS, LRA 2,0 LU, true peak −2,2 dBFS: không đổi. 1080×1920, 30 fps, H.264 yuv420p / AAC 48 kHz stereo, 76,8 s. Chớp mạnh: scene > 0,25 = 0. |
| Tâm bố cục (đo ink trên mp4) | Nhãn 539,5; tiêu đề hook 539,5; công thức hook 539,5; dòng định nghĩa 539,5; "5 bài → 6" 539,5; "20 bài → 21" 540,0; phụ đề 539,5 (24,5 s và 60 s); JOIN 539,5; bảng hàm 186–893, tâm 539,5; "Theo mình…" 539,5; set_trace_callback 539,5; outro 539,5. Không hồi quy (≤ 1 px). |
| Nhãn "Ví dụ giả định" | Có từ khung 0 đến 47,5 s (tờ 1–5), không có ở tờ 6–7 (đúng D6). |
| Hook khung 0 | Có nhãn, tiêu đề, "5 bài viết + tác giả", sáu nét xám, "1 + 5 = 6 truy vấn", phụ đề: đủ thông tin. |
| Điểm cấp giấy 7,66 / 16,3 / 25,8 / 36,2 / 47,5 / 62,8 / 72,7 s | Đã xem: giấy cũ/mới tách rõ, không chữ chồng chữ. Bảng hàm ở 57 s và 62 s: bảng đủ, dầm lướt qua dòng IN lúc gạch (xem m-B), 62 s dầm cách dòng "Có đánh đổi" ≈ 0 px (chạm "trước") lúc viết. |

## Lỗi còn lại

| # | Mức | Thời điểm | Lỗi | Đề xuất |
|---|---|---|---|---|
| 11 | **major (hồi quy)** | **66,3–68,8 s** (≈ 2,5 s) | Dầm máy (đặt trên đầu bút) nằm đúng trên dòng 1 "Theo mình: đếm truy vấn" khi bút viết dòng 2 "mỗi lần xử lý" (bước dòng chỉ ≈ 50 px < khoảng dầm–bút ≈ 56 px) và **đứng yên che dòng 1 đến 68,8 s** (tỉ lệ chữ còn thấy ≈ 0,03). Dòng này chính là nhãn ý kiến ("Theo mình") của nhịp 7, bị che suốt lúc VO nói "Theo mình, nên đếm số truy vấn thật mỗi lần xử lý". Chỉ hiện rõ lại từ 68,9 s (còn ≈ 3,4 s tới 72,3 s cấp giấy). Đo bằng tỉ lệ ink dòng 1: 0,77 (66,1 s) → 0,02 (66,3 s) → 0,04 (67–68,7 s) → 0,98 (68,9 s). Khung xem lớn: 67,5 s chỉ thấy vệt chữ mép trên dầm. | Với khối chữ nhiều dòng (nhịp 7 và tương tự), giữ dầm ở vị trí không phủ dòng đã viết (đưa dầm lên trên dòng 1, hoặc bước dòng ≥ khoảng dầm–bút + chiều cao chữ, hoặc cho dầm về khe trên cùng sau khi viết xong từng dòng). |
| m-A | minor | phụ đề cụm 17, 22–23, 14–15, 12–13, 25 | Vẫn ngắt giữa cụm: "các tác / giả cần thiết" (cắt từ "tác giả", cụm 17); "có thể gây / vấn đề riêng." (cụm 22→23; chỗ ngắt cũ "gây vấn đề / riêng" chỉ đổi vị trí, vẫn cắt "gây vấn đề"); "vào cùng / truy vấn" (14→15); "dữ liệu thường / kém hiệu quả" (12→13); "một / yêu cầu." (25, cụm mồ côi 8 ký tự); cụm 18 "JOIN và" chỉ 7 ký tự. Không vi phạm quy tắc cứng. | Tuỳ chọn: ngắt lại theo cụm từ; riêng cụm 17 nên tránh cắt "tác giả". |
| m-B | minor | các lúc dầm lướt qua chữ đã viết: ≈ 20,9–22,0 s (che "5 bài → 6" ≈ 1,1 s), 26,0 và 29,0 s (nhãn "5 bài"/"20 bài" bị che ≈ 0,5–1 s), 40,0 s (dòng JOIN bị che nửa trên ≈ 1 s), 48–61 s (bảng hàm: dầm cắt dòng đang gạch), 62,0 s ("trước" bị chạm), 74,0–75,0 s (outro dòng 1 bị che nửa trên ≈ 1 s) | Cùng nguyên nhân với #11 nhưng ngắn (≤ 1,1 s) và nằm trong lúc đang viết; không mất thông tin vì chữ hiện đủ sau đó. Storyboard cho dầm lướt qua chữ. | Ghi nhận; nên xử lý cùng #11 bằng một quy tắc đặt dầm chung. |
| m-C | minor | 21,5–22,0 s | Thân dầm che "5 bài → 6" khi viết dòng "20 bài → 21", đến 22,0 s bút còn đè chữ số "1" của 21 (hành động viết). | Gộp vào m-B. |
| m-D | minor (nhận xét) | 17,5–25,8 s | Khe "N+1 / truy vấn" hơi rộng hơn khoảng giữa các từ khác (22 px so với 13–17 px). | Tuỳ chọn thu 4–6 px. |

Trạng thái lỗi lần 1: #1 đạt, #2 đạt, #3 đạt (xe sau khoanh không che "N+1": khung 22,9–25,8 s sạch), #4 đạt, #5 đạt (khoanh 22,8 s), #6 đạt, #7 đạt, #8 giữ (chấp nhận), #9 sửa một phần (m-A), #10 ghi nhận.

## Cần người nghe / xem điện thoại (giữ nguyên từ lần 1, không thay QA)
1. Nghe hết VO: "API", "code", "joined load", selectinload, SQLAlchemy, "IN", "N cộng 1", "S Q Lite three", Django, select related, prefetch related, set trace callback; nhịp ngắt câu.
2. Khoảng lặng số 0 62,8–63,1 s: nghe có tự nhiên không; nhạc 88 BPM, tiếng máy không lấn lời; khoảng thưa nhạc 22,0–24,0 s có "hụt" không.
3. Xem trên điện thoại: chữ 30 px ("cùng kết quả (assert trong demo)", nhãn TTS), dầm/bút chạy ở 9–14 s và 26–72 s có gây mỏi mắt không.
4. Sau khi sửa #11: dựng lại, xem lại 63–73 s và kiểm các khối nhiều dòng khác.

## Kết luận delta
Hai major lần 1 (mất dấu cách + elip chạm chữ; poster che số 6) đã khắc phục, các tâm, loudness, nhãn, phụ đề khớp VO đều đạt. **Chưa qua**: cách đặt dầm mới tạo hồi quy major ở 66,3–68,8 s (nhãn ý kiến "Theo mình" bị che 2,5 s). Sau khi sửa chỉ cần chạy delta ngắn cho 63–73 s. Không có nội dung cần fact-check lại.

---

# QA delta lần 3 (2026-12-10)

- **Bản kiểm:** exports/swe14-n-plus-1-query-lam-api-cham.vi.mp4 dựng lại (05:29), captions/subtitles_vi.srt (giống hệt exports/), poster.jpg. Tự đo trên mp4: numpy trên khung thô (ffmpeg rgb24, 10 khung/s, có đoạn 30 khung/s quanh cấp giấy), ebur128, silencedetect, scene detect, xem khung đầy đủ độ phân giải và hàng khung crop 0,5–1 s cho 7–76 s. Không dùng số của agent dựng.
- **Kết quả: PASSED** (0 blocker, 0 major; minor ghi bên dưới; phát âm/khoảng lặng/mỏi mắt cần người nghe, xem danh sách).

## (1) Major #11 cũ — nhãn ý kiến "Theo mình: đếm truy vấn"
**Đạt.** Đo ink xanh dòng 1 (y 530–585, x 300–780) mỗi 0,1 s: viết 64,0–65,9 s (bút đang viết), từ 66,0 s ổn định 3409–3796 px; sau khi viết xong (66,1–72,2 s) dao động 3409–3511 = tỉ lệ ≥ 0,97 so với mức ổn định (≥ 0,90 so với đỉnh 3796 lúc bút còn đè) ở mọi khung. Dòng 1 đọc trọn liên tục 66,0–72,2 s (6,2 s); dầm nằm giữa dòng 1 và dòng 2 (y 605–629 khi bút ở dòng 2), không phủ dòng 1. Đã xem 64,6 / 66,0 / 66,6 / 67,4 / 68,2 / 69,0 s: 64,6 đang viết "Theo n"; 66,0 bút chạm cuối "vấn" (hành động viết); 66,6–69,0 sạch. Dòng 2 "mỗi lần xử lý": ở 68,7–68,8 s bút/xe lướt qua "xử lý" (≈ 0,15 s) rồi sạch; dòng 3 viết 68,9–70,5 s. Không còn che.

## (2) Các chỗ dầm lướt qua chữ cũ
| Chỗ | Kết quả |
|---|---|
| 20,6–23 s ("5 bài → 6", "20 bài → 21", dòng N+1) | Đạt. "5 bài → 6" hiện trọn từ 21,5 s (dầm lướt qua 21,0 s ≈ 0,3 s); "20 bài → 21" trọn từ 22,2 s; dòng "N bản ghi → N+1 truy vấn" trọn 22,2–22,7 s, elip vẽ 22,8–23,6 s, dầm quét ngang chữ 23,1–23,2 s (≈ 0,15 s), từ 23,3 s dầm nằm trên chữ không chạm, trọn đến 25,8 s. Khoảng 22,1 s dầm đè 1 khung. |
| 26,6 và 29 s (nhãn "5 bài"/"20 bài") | Đạt. Dầm nằm dưới nhãn (nhãn y ≈ 650, dầm ≥ 700 khi bút ở nét đầu); nhãn không bị che ở 26,4–30,5 s. |
| JOIN 37–40 s | Đạt. Dầm cách đáy chữ ≈ 8–10 px, chữ "JOIN: 1 truy vấn" trọn từ 39,0 s đến cấp giấy (> 1 s); bút chạm "vấn" khi viết 38,6 s. |
| Bảng hàm 48–62,5 s | Đạt. Hàng JOIN trọn từ 51 s; "prefetch_related" trọn từ 53,5 s; "selectinload" trọn từ ≈ 57,5 s, trừ 59,0 s dầm lướt qua hàng IN ≈ 0,3–0,5 s; từ 60 s cả bảng sạch đến 62,5 s. |
| "trước" ở 62 s | Đạt. 62,0 s bút ở cuối từ "trước" (đang viết); 62,2 s dầm cách dòng 25 px, đọc trọn 62,2–62,7 s. |
| Outro 72,8–76 s | Đạt, sát ngưỡng. Dòng 1 "Follow kênh và ấn thích" trọn từ 74,5 s; dòng 2 "để không bỏ lỡ video mới!" trọn từ 75,5 s đến 76,3 s (≈ 0,8 s trước fade) — hơi dưới 1 s nhưng chữ viết cùng lời đọc, VO kết thúc ≈ 76,2 s. Ghi nhận minor m-G. |

## (3) Hồi quy do dời nội dung
| Mục | Kết quả |
|---|---|
| Vùng nội dung | Mọi khối trong x 180–900 (SQL 184–895; bảng hàm 186–893; N+1 line 274–805; khác hẹp hơn), y 250–1288 (dưới 1470). |
| Tâm mực (đo mp4, khi chữ đã viết xong) | Nhãn "Ví dụ giả định" 540,0; tiêu đề hook 540,0; "5 bài viết + tác giả" 540,0; công thức 540,0; dòng N+1 540,0; "5 bài → 6" 540,0; "20 bài → 21" 540,0; "Số truy vấn tăng theo N" / "Không đo…" 540,0; hai cột nét: tâm cột 358,5 và 722,0 → trục giữa 540,25 (hộp mực chung 545 vì nhãn "20 bài" rộng hơn "5 bài", đối xứng theo cột, chấp nhận); "N+1: 6 truy vấn", "JOIN: 1 truy vấn", "IN: 2 truy vấn" 540,0–540,5; khung SQL 184–895 = 539,5; bảng hàm 186–893 = 539,5–540; "cùng kết quả" 316–763 = 539,5–540; "Có đánh đổi: profile trước" 540,0; "Theo mình" 540,0; "mỗi lần xử lý" 540,0; set_trace_callback 377–702 = 539,5; outro dòng 1 / dòng 2 540,0; nhãn TTS 540,0; thẻ phụ đề 540,0. Tất cả ≤ 1 px. |
| Chữ chồng chữ/hình | Không có chồng tĩnh. Chồng chuyển động chỉ do dầm/bút (hành động viết, xem m-B). |
| Khoảng cách tới thẻ phụ đề (y 1311) | "cùng kết quả" bottom y 1250 → 61 px đạt. **Số "21" của cột 20 bài: bottom y 1287 → khoảng cách 23 px (< 30 mục tiêu)**, đo 35,0–36,1 s; không chạm, không chồng. Ghi minor m-F. |
| "cùng kết quả" y=1230 | Sát thẻ phụ đề? Không: cách 61 px. |
| Nhãn "Ví dụ giả định" lúc cấp giấy (tờ 1–5) | Quét 30 khung/s: dầm/xe lướt qua vùng nhãn rất ngắn ở 7,6 s, 8,23–8,33 s, 16,57–16,67 s, 26,13 s, 35,67–35,73 s, 36,6–36,7 s, 48,07–48,17 s (mỗi lần ≤ 0,13 s, đang chuyển giấy). Ngoài các lúc đó nhãn rõ. Ghi minor m-E (chuyển cảnh). |
| Poster mp4 t = 7,55 s | Khung mp4 ở 7,55 s có dầm đang chạy giữa nét 1–2 và xe trên nét 2 (đang cấp giấy), "6" xanh rõ, không bị che. poster.jpg riêng (sạch, không bút/dầm): nhãn, tiêu đề, "5 bài viết + tác giả", sáu nét cùng dài (x 324–754), "1 + 5 = 6 truy vấn" số 6 xanh rõ, tâm 540. Đạt. |
| Hook 0–3 s và nhịp 2 | Hook khung 0 đủ nhãn, tiêu đề, sáu nét xám, công thức, phụ đề. Dòng "N+1 truy vấn" + elip: xem hàng 2 mục (2). Sáu nét hook vẽ 1,5–7,0 s; nhịp 2 SQL: sáu câu hiện từ ≈ 8,2 s, mỗi câu có > 1 s đọc trọn không bị che trước lượt gạch (15 s trở đi cả khối sạch ngoại trừ dầm ở nét cuối). Đạt. |

## (4) Phụ đề
29 cụm (28 + outro), ≤ 2 dòng, ≤ 30 ký tự/dòng (kiểm bằng script, không vi phạm). Chữ khớp script 265/265 từ (so sánh difflib, bỏ dấu câu; thêm 11 từ outro "Follow kênh…" đúng). Cụm ngắn: 14 (1,52 s), 28 (1,58 s), 20 (2,56 s) — một dòng, không mồ côi. Ngắt giữa cụm còn lại: 12→13 "…cùng một tập dữ / liệu thường…" (cắt "dữ liệu", agent dựng đã nói giới hạn 30 ký tự); các chỗ cũ đã gộp tốt ("các tác giả cần thiết", "gây vấn đề riêng", "vào cùng truy vấn", "một yêu cầu"). Đánh giá: minor m-A (còn 1 chỗ), chấp nhận.

## (5) Kỹ thuật
1080×1920, 30 fps, H.264 High yuv420p / AAC LC 48 kHz stereo, 76,8 s. ebur128: −14,0 LUFS, LRA 2,0, true peak −2,3 dBFS. Khoảng lặng số 0: 62,800–63,082 s (0,28 s), sau đó "Làm sao phát hiện?" bắt đầu 63,08 s. Scene > 0,25: 0 (không chớp mạnh). Nhạc d3_1 giữ (mix.py không đổi đoạn này); VO 76,8 s; phụ đề và hình ghép đúng thời điểm lời ("Theo mình" viết 64,0–65,9 s khi VO nói; "N+1" khoanh 22,8–23,6 s). Poster 1080×1920.

## Lỗi/ghi nhận còn lại (đều minor)
| # | Mức | Thời điểm | Mô tả |
|---|---|---|---|
| m-A | minor | cụm 12–13 | Ngắt "dữ / liệu" |
| m-B | minor | 21,0 / 22,1 / 23,1–23,2 / 59,0 s và lúc bút gạch/viết | Dầm lướt qua chữ đã viết ≤ 0,5 s mỗi lần; luôn có ≥ 1 s đọc trọn trong lúc VO nói |
| m-E | minor | 7,6; 8,2–8,3; 16,6; 26,1; 35,7; 36,6–36,7; 48,1 s | Dầm/xe lướt qua nhãn "Ví dụ giả định" khi cấp giấy, ≤ 0,13 s |
| m-F | minor | 35–36,2 s | "21" cách thẻ phụ đề 23 px (dưới 30 mục tiêu), không chạm |
| m-G | minor | 75,5–76,3 s | Dòng 2 outro trọn ≈ 0,8 s trước fade |

Các lỗi lần 2: #11 đạt; m-B/m-C đạt (ngắn, ghi nhận); m-D (khe "N+1 / truy vấn") không còn đáng kể.

## Cần người nghe / xem điện thoại (không thay QA)
1. Nghe hết VO: "API", "code" (ASR từng nghe "Cốt"), "joined load", selectinload, SQLAlchemy, "IN" (không thành từ tiếng Việt "in"), "N cộng 1", "S Q Lite three", Django, select related, prefetch related, set trace callback; nhịp ngắt câu. pronunciation.tsv đều ở trạng thái `ear?`.
2. Khoảng lặng số 0 62,8–63,1 s: nghe tự nhiên hay như rớt tín hiệu; nhạc d3_1 thưa 22–24 s có hụt không; tiếng máy vẽ không lấn giọng.
3. Xem trên điện thoại: chữ 30 px ("cùng kết quả (assert trong demo)", nhãn TTS) đọc được; dầm/bút chạy ở 9–14 s, 26–72 s có gây mỏi mắt không.

## Kết luận delta lần 3
Major #11 đã sửa đạt (dòng "Theo mình" đọc trọn 66,0–72,2 s); các minor cũ về dầm lướt chữ đều có ≥ 1 s đọc trọn; không hồi quy bố cục (tâm ≤ 1 px, trong vùng, không chồng tĩnh) ngoài khoảng cách "21" tới thẻ phụ đề 23 px. Kỹ thuật không hồi quy. **QA nội dung/hình/kỹ thuật PASSED**; còn chờ người nghe VO và xem điện thoại trước publish-ready.
