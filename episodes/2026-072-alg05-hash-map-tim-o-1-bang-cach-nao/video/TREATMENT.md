# TREATMENT — ALG-05 "Hash Map tìm dữ liệu O(1) bằng cách nào?" (Lemo-Opuscar, style `blueprint`, 1080×1920, 24 fps)

Viết **trước** khi mở `DEMO.md` của style (thư viện máy này là sparse clone, không có mã demo; chỉ đọc `STYLE.md`). Lời đọc cố định: `assets/audio/vo.vi/vo.json` 72,52 s (+ giữ khung cuối 1,1 s = phim 73,62 s). Chữ trên hình: bảng "Chữ trên màn hình" ở đầu `storyboard.md`.

## 0. Vì sao không dùng `precise-mechanism` (ứng viên đã gán)
`precise-mechanism` là một cơ cấu 3D thật (bánh răng thân xoắn, cắt mặt cắt, shader cel + viền, camera quỹ đạo) và STYLE.md bất biến. Tập này có (a) 14 dòng code, một bảng 5 hàng, hai thẻ so sánh, nhiều nhãn ≥ 30 px — trái nguyên tắc "một nhãn chính mỗi lúc"; (b) bảng băm không phải cơ cấu truyền lực, ép thành "máy" sẽ bịa vật cơ khí; (c) thư viện cục bộ không có mã demo 3D (sparse clone), dựng lại bộ shader cel + viền cho khổ dọc là rủi ro lớn, không đáng với nội dung. Chọn `blueprint` (chưa dùng): ngôn ngữ vẽ kỹ thuật 2D, FIG. n làm chuyển cảnh, khối tiêu đề làm "câu chuyện", dấu xác nhận làm bước ngoặt — hợp một cấu trúc dữ liệu có nhãn số, ví dụ và mã.

## 1. Ba cấu trúc ứng viên
**A. "Một bản vẽ, chín hình" (chọn).** Tờ cyanotype duy nhất; mỗi nhịp là một FIG. đánh số, máy pan ngang giữa các hình, cắt cứng ở ba bước ngoặt (collision, hàm băm tệ, tóm lại). Hình chính = dải 8 thùng; khoá chạy qua hộp "hàm băm" rồi rơi vào thùng. Dấu xác nhận xanh lục đóng ở câu chốt.
**B. "Bản vẽ ngược".** Mở bằng dấu xác nhận rồi xoá dần chi tiết về đường tâm. Đảo trật tự lời đọc, bỏ.
**C. "Một thùng, phóng to dần".** Từ một thùng pull-out tới bảng 4.096 ô: không vẽ nổi 4.096 ô mà đọc được; nhiễu. Bỏ.
**Chọn A:** hook đủ thông tin từ khung 0 (luật 1), hình trùng nhịp lời đọc, "FIG. 2 → 3" gạch và viết lại là chuyển cảnh bản địa của style.

## 2. Logline và cung
*Một hàm băm cho biết ngay khoá nằm ở thùng nào, nên không phải duyệt cả danh sách; hàm tệ hay bảng chật thì thùng thành hàng dài.* Setup (0–7 s): hai số 500,5 và 1,07. Turn (7–43 s): khoá → hộp hàm băm → thùng; tra dog; collision ở thùng 2; code; bảng 8→4.096 ô. Ngoặt (43,48 s, sau lặng): hàm tệ dồn mọi khoá vào thùng 0. Đóng (50–69 s): dict thật ≠ mô hình; tóm lại; dấu xác nhận; outro.

## 3. Benchmark
Học: bản vẽ sáng chế/kỹ thuật (Fig. 1/Fig. 2, quả bóng đánh số, khối tiêu đề, dấu "APPROVED"): mỗi hình một ý, người xem đọc được từng nhãn. Không học: bất kỳ bản vẽ, tên, chữ ký hay logo cụ thể.

## 4. Danh sách cảnh
| Cảnh | Cỡ | Máy | Giờ | Vì sao |
|---|---|---|---|---|
| Hook, tờ 0 | wide, khoá | khoá | 0–6,9 | đủ thông tin khung 0 |
| FIG.2–3 | medium | pan ngang 0,5 s vào; khoá | 6,9–19,1 | khoá rơi vào thùng; mũi tên nhảy thẳng |
| FIG.4 | medium | **cắt cứng ×1,5 vào ô 2, kéo ra 1,4 s** | 19,14–28,7 | va chạm là chỗ "cận cảnh" |
| FIG.5 code | medium | pan | 28,7–33 | giải thích put/get |
| FIG.6 bảng | medium | pan; **đẩy ×1,05** | 33–43,2 | O(1) trung bình ở hàng 4.096 |
| FIG.7 | medium | **cắt cứng** sau lặng | 43,48–50,4 | bước ngoặt |
| FIG.8 | medium | pan; **quét mặt cắt A–A** | 50,4–63,4 | dict thật: phần trong mảng hiện dần |
| FIG.9 | medium | **cắt cứng**; dấu xác nhận | 63,68–69,3 | kết lặp lại hai số hook |
| Outro | wide | pan | 69,3–73,6 | ghi chú bản vẽ chứa câu outro |
Máy: pan ×5, cắt cứng ×3, kéo ra từ cận cảnh, đẩy vào, quét mặt cắt (≥ 4 loại).

## 5. Beat sheet và cue map
Tempo 100 BPM, lưới tính lại ở mỗi mốc cắt/pan (phách 1 = mốc chuyển cảnh). Nhạc: harpsichord (arpeggio Rê thứ – Si♭ – Fa – La), bassoon (bass), kalimba (đối âm, canon trễ 1 phách ở FIG.4 và luân phiên ở FIG.8), glockenspiel (mỗi chip rơi một nốt theo số thùng, thang ngũ cung), cellos pizz, harp ở FIG.7 và outro; dấu xác nhận = hợp âm Rê trưởng + bassoon. Mốc hành động gắn vào **từ** (`prepare.py` bảng `A`, assert chữ Whisper); mốc còn lại ghi trong `X`.
**Hai lặng thật** (nhạc + foley + nền = 0): 43,18–43,48 và 63,38–63,68 (khoảng nghỉ của lời đọc). Âm đầu sau lặng: tiếng chặn giấy + bassoon thấp.

## 6. Bảng âm thanh
| Đoạn | Nền | Foley | Nhạc |
|---|---|---|---|
| Hook | phòng yên | bút kẽo kẹt vẽ dải ô, tick đánh dấu số | harpsichord thưa + bassoon |
| FIG.2–3 | — | bút/gõ chữ, "nuốt" khi chip vào hộp, click đồng + glockenspiel khi rơi | arpeggio móc đơn |
| FIG.4 | — | chặn giấy, click collision, tick đếm | thêm kalimba canon + pizz |
| FIG.5–6 | — | click theo dòng, blip hạ dần theo 5 hàng, ratchet quét | thưa → móc đơn |
| FIG.7 | — | chặn giấy, chip rơi trầm | bassoon thấp, harp |
| FIG.8 | — | quét mặt cắt, click mũi tên | harpsichord ⇄ kalimba |
| FIG.9 | — | tick hai thẻ, dấu thump | xây lại, hợp âm trên dấu |
| Outro | — | bút theo từng từ | harp tan, một nốt bassoon |
Nhạc ≈ 14 dB dưới lời, duck −10/−6 dB; −14 LUFS; trần limiter −1,9 dBFS.

## 7. Phụ đề và tiêu đề
Phụ đề = ghi chú bản vẽ: khung mờ viền đôi, chữ viết tay (Patrick Hand, OFL, có tiếng Việt) 40 px, căn x = 540, đáy y 1436, hiện dần 0,35 s; cụm ≤ 2 dòng × 30 ký tự, ≥ 1,5 s. Nhãn: Inter; mã: IBM Plex Mono (tắt ligature bằng letterSpacing). Tiêu đề phim = đầu tờ 0 (Patrick Hand 68 px). Khác STYLE: không có ô "NOTE n", không chép phụ đề vào cột GENERAL NOTES ở cảnh cuối, nhãn tiếng Việt thay tiếng Trung.

## 8. Đối chiếu với DEMO.md
Không có DEMO.md/mã/poster demo của `blueprint` trên máy này (sparse clone, đã chọn không tải). Từ STYLE.md §10–11 và `style.json`: demo là "Patent Pending: The Cloud Catcher" (máy, bản vẽ sáng chế, tấm vải lau mưa). Bảng so (theo mô tả style, chưa mở demo):
| Mục | Demo (một cỗ máy sáng chế) | Phim này | Khác? |
|---|---|---|---|
| Cấu trúc | một vật thiết kế vẽ theo thứ tự soạn thảo | giải thích thuật toán qua 9 FIG. | khác |
| Mở đầu | vẽ dần từ đường tâm | hai con số đủ thông tin khung 0 | khác |
| Bước ngoặt | vật "thành thật" rời giấy | lặng thật + cắt cứng hàm băm tệ | khác |
| Cao trào / máy | camera ôm cơ cấu | bảng + dấu xác nhận; pan/cắt/đẩy/quét | khác |
| Nhạc | đối âm máy móc | đối âm harpsichord–kalimba, đoạn lưới riêng | gần (cùng họ nhạc) |
| Kết | (xem DEMO sau) | dấu xanh lục + ô outro | không rõ |
Ít nhất 4/6 khác theo mô tả; cần người mở DEMO.md/poster thật để xác nhận.
