# TREATMENT — ALG-07 "Stack và Queue có gì đặc biệt?" (Lemo-Opuscar, style `paper-popup`, 1080×1920, 24 fps)

Viết **trước** khi mở `DEMO.md` và mã demo (DIRECTOR §4). Ghi trung thực: thư viện chỉ còn bản sparse, `DEMO.md` nằm sẵn trong thư mục style nên tôi đã liếc phần mở đầu (câu chuyện nhân vật Pip, sách mở trên bàn) trước khi viết treatment; các lựa chọn dưới đây cố ý đi hướng khác (không nhân vật, không câu chuyện, sách đã mở từ frame 0). Lời đọc cố định: `assets/audio/vo.vi/vo.json` 72,86 s (Hải Đăng, gồm outro) + giữ khung cuối ≈ 1,1 s → phim ≈ 73,96 s. Mọi chữ theo bảng "Chữ trên màn hình" ở đầu `storyboard.md`; treatment chỉ quyết **cách dựng**.

## 0. Vì sao `paper-popup` hợp (STYLE.md §8, §11)
Chủ đề là hai **cơ chế** đối xứng: một cái hộp chỉ có một miệng (lấy ra cái vào sau cùng) và một cái ống hai đầu (lấy ra cái vào trước). Đồ vật của sách pop-up chính là cơ chế: hộp giấy dựng đứng, ống trượt, dải kéo (pull-tab), thẻ lật. Không cần nhân vật; "diễn viên" là các thẻ số 1, 2, 3 bằng giấy cắt viền trắng. Điểm vướng đã tính: (a) mở đầu phải hiện đủ code 29 ký tự → thẻ chữ vẽ ở lớp phủ 2D (bảng giấy có viền, đổ bóng), còn máy quay 3D chỉ làm nền và cơ chế; (b) STYLE nói 60 fps, tập này 24 fps theo quy ước của chuỗi (chuyển động giấy cứng nên chịu được); (c) khung dọc: trang sách dựng **dọc** (rộng 0,30 m × sâu 0,36 m) thay cho trang ngang của demo.

## 1. Ba cấu trúc ứng viên
**A. "Hai máy, ba thẻ" (chọn).** Quyển sách đã mở sẵn, hook là bảng chữ đủ thông tin; rồi mỗi ý một cơ chế đứng lên từ trang: hộp stack (B2) gập xuống nhường chỗ ống queue (B3); lật trang sang trang cam (hàng list dịch ô, B4–5); lật trang sang trang tím (đồ thị, B6); thẻ "hành vi" lật trên hai hộp list/deque (B7); sách gập lại (B8–outro). Giữ **cùng ba thẻ 1, 2, 3** xuyên suốt: người xem theo thẻ, không theo nhân vật.
**B. "Cuốn lịch" (almanac).** Mỗi tháng một trang, mỗi trang một ví dụ đời thường. Loại: ví dụ đời thường ở tập này chỉ là "giả định" ngắn, không đủ chất liệu cho 8 trang, và đồ thị BFS/DFS không có chỗ.
**C. "Hai quyển sách đối mặt".** Quyển trái là stack, quyển phải là queue, thẻ trao đổi qua khe giữa. Loại: khung dọc không đủ chỗ cho hai quyển, và bảng 45 / 499.500 / 4.999.950.000 mất chỗ.

**Chọn A** vì: (1) thông tin đủ ngay frame 0 (luật 1 của người dùng) mà vẫn là sách pop-up; (2) "nhập sau, ra trước" nhìn thấy được bằng thẻ chui vào hộp rồi thẻ trên cùng bay ra; (3) mỗi nhịp lời đọc ứng một cơ chế nên cảnh đổi theo lời; (4) lật trang = chuyển cảnh nên không cần hiệu ứng ngoài môi trường.

## 2. Logline và cung
*Cùng ba thẻ 1, 2, 3 đẩy vào hai cái máy bằng giấy: một cái trả 3, 2, 1; cái kia trả 1, 2, 3.*
- **Setup (0–6,2 s):** bảng đủ thông tin (code 14 dòng, hai thẻ kết quả).
- **Turn 1 (6,2–26,4 s):** hộp stack, ống queue: hai quy tắc lấy ra.
- **Turn 2 (26,4–47,8 s):** lật sang trang cam: `pop(0)` làm cả hàng dịch; bảng đếm lên 4.999.950.000 (mô hình), deque lấy ở đầu không dịch.
- **Mở rộng (48,1–59,3 s):** trang tím: đồ thị BFS bằng queue, DFS bằng stack tường minh; undo.
- **Kết (59,6–74 s):** thẻ "hành vi" lật trên hai hộp, takeaway, sách gập lại, bảng outro rơi xuống trên dây.

## 3. Benchmark
- **Học:** (a) sách pop-up kỹ thuật/giải phẫu (Sabuda, Reinhart): mỗi cơ chế chỉ làm **một** việc rõ ràng khi mở, các lớp dựng từ sau ra trước, cơ chế kéo-tab đọc được ở kích thước thumbnail; (b) hợp đồng nhịp của hướng dẫn gấp giấy (origami diagram): mỗi bước một nét, mũi tên cho hướng đi.
- **Không học:** nhân vật, bố cục, chữ, nhạc của bất kỳ cuốn sách hay trò chơi nào; cách kể của demo Pip.

## 4. Danh sách cảnh (shot list)
Máy quay macro ảo 3D (keyframe vị trí / mục tiêu / fov / khẩu / tiêu cự, nội suy đơn điệu), ngắm bằng lookAt sao cho phần 3D nằm dưới các bảng chữ. Mọi chữ là lớp phủ 2D nên **không** bị mờ bởi DoF.

| Cảnh | Cỡ cảnh | Máy | Dài | Vì sao |
|---|---|---|---|---|
| S1 hook | medium, khoá gần frontal | dolly lên rất chậm (đẩy ×1,02) | 6,2 s | bảng chữ đủ thông tin; sách và bàn ở nền, thấy trọn hai mép bảng |
| S2 hộp stack | medium-close, thấp | hạ xuống tầm trang (descending dolly) | 11 s | theo mắt: thẻ vào từng cái, thẻ 3 ra trước |
| S3 ống queue | medium, ngang | track sang phải theo thẻ | 9 s | thẻ đi xuyên ống, thẻ 1 ra đầu bên phải |
| S4 hàng list | top-down 70° | kéo lên nhìn xuống hàng thẻ | 6 s | `pop(0)` làm hàng dịch trái: đọc rõ nhất từ trên cao |
| S5 bảng đếm | medium | đẩy vào hàng số (rack focus giấy → số) | 12 s | từ 45 lên 4.999.950.000 |
| S6 hàng deque + số lớn | wide 3/4 | kéo lên 3/4 | 8 s | hai thẻ so sánh (deque/list) |
| S7 đồ thị | 3/4 cao | lật trang rồi dừng khoá | 11 s | năm nút, hai lần duyệt tô theo thứ tự |
| S8 hai hộp "hành vi" | close | đẩy vào thẻ lật | 4 s | lật thẻ stack ↔ queue |
| S9 takeaway + sách gập | wide → crane lên | cần cẩu lên nhìn cả bàn | 11 s | "một quyển sách giữa phòng": sách gập, đèn bàn |

Có ≥ 4 kiểu máy thật sự khác (hạ dolly, track ngang, top-down, đẩy+rack focus, kéo 3/4, crane lên) và ≥ 3 cú lật/chuyển trang.

## 5. Beat sheet và Cue map
Tempo **120 BPM**, 4/4 (1 phách = 12 khung = 0,5 s; móc đơn = 6 khung; móc kép = 3 khung), lưới tính từ 0,00 s. Mốc hành động gắn vào **từ** trong `words.json` (bảng `A` của `prepare.py`); mốc không gắn từ làm tròn về lưới móc kép. Phụ đề: ≤ 2 dòng × 30 ký tự, ≥ 1,5 s mỗi cụm.

- **Nhạc (CC0, mẫu thư viện + tổng hợp):** hộp nhạc (`music_box`, tổng hợp), pizzicato vĩ cầm/cello (VSCO CC0), kèn clarinet staccato, glockenspiel, kalimba (FreePats CC0); không piano/dây kéo dài. Ostinato pizzicato 4 nốt (Do trưởng add9 → Fa → Sol → La thứ), thưa ở hook, thêm một lớp mỗi ý mới (B2 pizz, B3 + clarinet, B4 + kalimba, B5 hộp nhạc đếm theo hàng số, B6 xylophone đi theo thứ tự duyệt), **lặng thật** trước câu chốt B7 (≈ 0,3 s tại khoảng nghỉ 63,40–63,70 giữa nhịp 7 và 8) và một **lặng thật** ngay trước B5 ở khoảng nghỉ nhịp 4–5 (39,14–39,44). Âm đầu tiên sau lặng 1 là tiếng **thẻ rơi vào hộp** (quan trọng), sau lặng 2 là cú **thump bìa sách** khi lật sang tóm tắt.
- **Âm thanh chuyển cảnh:** J-cut: tiếng lật trang bắt đầu 0,2 s trước chuyển cảnh B4 và B6; L-cut: tiếng thẻ trượt trong ống B3 chạy đè lên câu đầu B4.

## 6. Bảng âm thanh
| Đoạn | Nền | Foley chính | Nhạc |
|---|---|---|---|
| S1 | phòng yên + đồng hồ | tick bảng giấy rơi, phím nhấp ở hai thẻ kết quả | hộp nhạc hai nốt, bass pizz thưa |
| S2 | — | thẻ chui vào hộp (snap + sột soạt), thẻ 3 bay ra, pop-up của hộp | + pizz |
| S3 | — | thẻ trượt xuyên ống (swish), tab kéo | + clarinet staccato |
| S4 | — | lật trang (J-cut), thẻ rút, hàng trượt | + kalimba |
| S5 | — | tick đếm, số lớn "pop", lặng 0,3 s trước | hộp nhạc đếm tăng cao độ |
| S6 | — | đồ thị: mỗi nút bật một tiếng cao dần | xylophone theo thứ tự duyệt |
| S7 | — | thẻ lật (clack nan hoa) | thưa |
| S8 | — | thump bìa, sách gập, tiếng gió nhẹ | nốt Do kéo dài tan dần |

Nhạc ≈ 14 dB dưới lời, duck −10 dB (nhạc) / −6 dB (foley) khi có lời; −14 LUFS; limiter trần −1,9 dBFS.

## 7. Phụ đề và tiêu đề
Phụ đề: Baloo 2 700 40 px kem `#fffaf0`, viền nâu 8 px, bóng nhẹ, **căn giữa x=540**, ≤ 2 dòng × 30 ký tự, đáy ≤ y 1436. Tiêu đề: tấm bìa treo trên hai sợi dây (STYLE §4), Baloo 2. Code: IBM Plex Mono (OFL) trên thẻ giấy kem. Chữ nhỏ ≥ 30 px. Số bằng chữ số.

## 8. Đối chiếu với DEMO.md (đọc SAU treatment; DIRECTOR §11)
Demo: *Pip's Paper Adventure* (133 s, 1920×1080, 60 fps).

| Mục | Demo | Phim này | Khác? |
|---|---|---|---|
| Cấu trúc | truyện có nhân vật, 4 chương, nhiều cơ chế kể chuyện | giải thích kỹ thuật, không nhân vật: 2 cơ chế đối xứng + 2 trang lật, ba thẻ số xuyên suốt | khác |
| Mở đầu | sách đóng trên bàn, dolly xuống, bìa mở, pop-up từng mảnh | sách đã mở, khoá gần frontal, bảng chữ đủ thông tin ngay frame 0 | khác |
| Bước ngoặt / signature | nhân vật nhảy khỏi trang vào phòng thật | khoảnh khắc thẻ 3 bay ra khỏi hộp rồi thẻ 1 trượt ra khỏi ống: hai quy tắc đối nhau; sau đó cả hàng dịch trái | khác |
| Máy quay | một kênh 16:9 fov 30, đi theo nhân vật, cú đảo cảnh nhìn ra phòng | khung dọc, ngắm lệch để phần 3D nằm dưới bảng chữ, kéo lên 3/4, top-down, đẩy + rack focus, crane lên | khác |
| Nhạc | ba bài Kevin MacLeod (CC BY) | hộp nhạc + pizzicato + clarinet + kalimba (CC0), hai lặng thật | khác |
| Kết | nhân vật rơi ra bàn thật, thẻ "The End?" | sách gập lại, bảng outro rơi trên dây, còn lại cái hộp (một mảnh còn dựng) | gần (cùng bàn thật và đèn) nhưng khác sự kiện |

5/6 mục khác. Đối chiếu bằng mắt `styles/paper-popup/poster.jpg` với `exports/poster.jpg` trước khi giao.
