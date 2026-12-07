# QA — ALG-12 Autocomplete tìm từ bằng trie (2026-079)

**VERDICT: FAILED** (0 blocker, 3 major, 6 minor). Ngày QA: 2026-12-06. Reviewer độc lập; không sửa video.
Phạm vi: `exports/alg12-autocomplete-tim-tu-bang-trie.vi.mp4`, `subtitles_vi.srt`, `poster.jpg`. Âm thanh chỉ kiểm bằng số đo (xem "Cần người nghe").

## Major
- **M1 (50,5–54,0 s, Fig. 4)** Cụm một cột lệch tâm. Cột trái (26 từ / 104 ký tự / 30 node) được vẽ trước, cột phải vẽ sau. Ink bbox thân hình = x 199–796, tâm lệch **−42 px** so với x=540, kéo dài khoảng 3,5 s (47,5–48,5 s cũng lệch −32 px). Storyboard nói "hai cột đối xứng quanh 540" nhưng không giữ đối xứng khi mới có một cột. Đề xuất: hiện sẵn dấu giữ chỗ (khung mờ/đường tâm) cho cột phải, hoặc vẽ hai cột đồng thời.
- **M2 (57,2–58,0 s, Fig. 4)** SourceTag bắt buộc `Sedgewick & Wayne, slide 18: "sublinear space possible if many short strings share common prefixes"` chưa viết xong khi lướt sang Fig. 5 bắt đầu (~58,0 s). Ở 57,9 s mới tới "short string". Người xem không đọc được trọn câu trích. Đề xuất: viết sớm hơn (ngay sau "hai tập khác cỡ") hoặc giữ Fig. 4 thêm ≥ 1,5 s sau khi viết xong.
- **M3 (72,9–73,4 s, dấu đóng đỏ)** Dấu "CHƯA GỒM XẾP HẠNG" hiện trọn chỉ ~0,3–0,4 s rồi bị lướt ngang đưa ra khỏi khung (từ ~73,25 s); đây là phán quyết duy nhất của phim. Chữ tương đương vẫn còn ở NOTE 34 và nhãn Fig. 5 nên không mất thông tin, nhưng dấu gần như không đọc được. Đề xuất: giữ dấu ≥ 1,0 s trước khi lướt (dùng 1,2 s giữ cuối hoặc dời lướt muộn hơn).

## Minor
- **m1 (11,5–19,5 s, Fig. 3 đang vẽ cây)** Cây vẽ dần nên ink bbox lệch tâm: −40 px (11,5–12 s), −25 px (14–15 s), −17 px (15,5–16,5 s); từ 17 s về sau +7 px. Dấu tâm "+" mờ không đủ sáng để tính là mực. Lệch ngắn, hình đối xứng khi xong. Khi xong: tâm các node = 540, nhưng nhãn `e` bên phải kéo bbox +7 px (> ngưỡng 1 px nếu tính cả nhãn).
- **m2 (26,5–34 s)** Vùng gạch chéo/đường nét đứt quanh cây con `car` (4 node) cắt qua nhãn cạnh `d`, `e`, `t` (chữ nằm trong vùng gạch). Vẫn đọc được nhưng là chồng hình không có chủ ý; viền nét đứt chạm chữ `d` và `t`. Đề xuất: đẩy viền gạch ra ngoài nhãn hoặc dịch nhãn.
- **m3 (60,0–66,5 s, Fig. 5)** Thân hình lệch −3,5 px (đo bbox, dải 24 ô + code); trong ngưỡng nhìn thấy nhưng > 1 px.
- **m4 (cỡ chữ)** Code 24 px, nhãn mono nhỏ nhất 26 px, nhiều nhãn Patrick Hand ~28–30 px (vd. nhãn Fig. 4, "Demo dùng ASCII…", "tìm node: …" ở khung 1080 gốc). Dưới tối thiểu 30 px/34 px của series. Đọc được ở độ phân giải gốc nhưng trên điện thoại nhỏ sẽ khó (code khối C/D/E dày 8–15 dòng). **Ghi nhận để chủ kênh quyết**, không coi là blocker.
- **m5 (hở 11 px g|ndog)** Agent tự báo 11 px (< 12). Tôi chỉ kiểm lại vùng lân cận (t=20 s, nhãn `g`, `n`, `d` rõ, không chạm nhau) và không thấy chạm/đè; không đo được 11 px chính xác. Giữ như ghi nhận.
- **m6 (6,3–7,0 s; 45,7–46,5 s; 58,1–58,6 s; 67,4–68 s; 73,4–74 s)** Các lần lướt ngang (0,5–0,6 s) đi qua giấy trống có nhãn đầu tờ "Mọi từ…" và NOTE cũ trôi ngang; chữ bị cắt ở mép khung chỉ trong khung lướt (đúng khai báo, hợp lệ). Ở 6,3 s và 67,6 s khung gần như trống (chỉ nhãn + NOTE đang viết): ~0,5 s mỗi lần, chấp nhận.

## Kiểm theo checklist
1. **Kỹ thuật**: 1080×1920, H.264 yuv420p, AAC 48 kHz stereo, 24 fps (ngoại lệ Lemo đã khai báo, chưa thử nền tảng), 77,708 s (≤ 100 s). Loudness −14,0 LUFS (I), LRA 2,1 LU; true peak ebur128 **−1,9 dBTP** (≤ −1,5 đạt, biên 0,4 dB); sample peak −1,93 dB. Đạt.
2. **Nội dung**: số/code khớp `research/code/output.txt` và script (8 từ, 27 ký tự, 13 node, 3 bước, `cx` dừng sau 1, 7/13 node, 26/104/30, 1000/10000/8509, 973 từ, 9 tiền tố, seed 12). Nhãn `gốc` có hiện (~19,2–20,3 s, khớp "tính cả gốc"), nhãn `x` ở nhánh `cx` (có, nét đứt + dấu ×), `bisect_left` (có, Fig. 5), dấu đỏ có (xem M3). Nhãn "Mọi từ trong video là dữ liệu giả định" hiện suốt phim. Nhãn "suy luận từ thuật toán, không phải kết luận của sách" hiện đủ trước bước 5. Không OPINION/EXPERIENCE nên không có nhãn loại này. Cây trie vẽ đúng 8 từ (13 node); hình cây con/gạch chéo tô đúng tiền tố (`car` 4 node, `c` 7 node, `ca` 6 node); chấm `is_word` hiện ở car, card, care, cart, cat, do, dog, done và không ở `ca`: đúng nghĩa ở mọi frame đã xem. Fig. 5: dải ô chỉ minh hoạ (đã khai báo). Không phát hiện hình mang nghĩa sai.
3. **Quy tắc người dùng**: frame đầu (và poster) đủ tiêu đề, ô gõ, 4 kết quả, lưới 8 từ, nhãn giả định, NOTE 1; không chip mã tập; số bằng chữ số; outro "Follow kênh và ấn thích để không bỏ lỡ video mới!" + "Giọng đọc tạo bằng TTS (AI)" hiện trọn từ ~76 s. Đạt. Ghi chú: mô tả/caption TTS thuộc `publish.md` (chưa có, ngoài phạm vi QA này).
4. **Bố cục/an toàn**: thẻ NOTE (y 1292–1438) tâm 540 ± 3 px ở mọi mẫu 0,5 s (đo ink bbox), không đè nội dung (khoảng cách tới khối code ≥ ~34 px), nằm trên vùng tránh đáy 450 px của docs/04 (y ≤ 1470). Chữ/hình nằm trong x 180–900 trừ khung lướt; code Fig. 5 chạm ~903 px (chênh 3 px, bỏ qua). Tiêu đề, FIG, nhãn đầu tờ, outro tâm 540 (±1,5 px). Lỗi lệch tâm: M1, m1, m3. Chữ đè lên nhau không chủ ý: m2.
5. **Phụ đề (thẻ NOTE)**: 35 cụm = 35 thẻ, ≤ 2 dòng × ≤ 30 ký tự (dòng dài nhất 30), khớp lời đọc/script, đúng chính tả thuật ngữ. Cụm ngắn nhất 1,40 s (cue 29 "9 tiền tố thử.") — đúng ngưỡng. Thẻ viết ra trong ~0,35 s nên ở khung giữa chừng có thẻ nửa chữ (hợp lệ theo thiết kế, ~0,35 s mỗi thẻ). Tên thuật ngữ đúng.
6. **Khoảng lặng**: ở −45 dB chỉ tìm thấy 2 đoạn: 71,42–71,78 s (0,36 s, trước dấu đóng) và đuôi 77,43–77,7 s. Hai khoảng lặng còn lại (trước nhịp 6 ~38,5 s) có nhạc/foley nền nên số đo không xác nhận; cần người nghe.
7. **License**: `assets/LICENSES.md` đủ Patrick Hand, JetBrains Mono (OFL, file OFL có trong `video/fonts/`), sample VCSL/VSCO CC0, foley tổng hợp, VieNeu (đã chốt), Lemo, Whisper. Style `blueprint` khác tập kề (078 và 080 không dùng blueprint). Đạt.
8. **Nhấp nháy**: không thấy flash mạnh; chỉ có rung giấy 5 px lúc đóng dấu.

## Cần người nghe (không kiểm được bằng số)
`pronunciation.tsv` còn toàn trạng thái `ear?`: nghe thử "Trie → trai", "car → ca", "card → các", "care → ke", "cart → cát", "node → nốt", "dict → đích", "bisect → bai-sếch", "cx → xê ích-xì", "pre → pri", "như c thường kéo", 8509/104/1000; nhịp ngắt câu; hai khoảng lặng (38,5 s; 71,4 s) có đúng chỗ nghỉ; nhạc không lấn lời; âm thanh dấu đóng. Mốc từ lấy từ chỉ số Whisper (agent báo Whisper nghe sai car/card/care/cart): đối chiếu hình khớp lời ở các điểm "car, card, care, cart" (0–2,6 s) và "tính cả gốc".

## Việc cần làm trước khi qua gate
Sửa M1, M2, M3 (đổi hình) rồi chạy lại QA delta; xử lý m1–m3 nếu tiện. Không đủ để `passed`.
