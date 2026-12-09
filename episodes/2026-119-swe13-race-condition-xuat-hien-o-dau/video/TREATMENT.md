# SWE-13 · Race condition xuất hiện ở đâu — Treatment (pip-simulation, 1080×1920, 24 fps)

## 0. Chọn style và engine

Style: `pip-simulation` (Blob Simulation), theo yêu cầu của điều phối viên. Chưa dùng ở ít nhất 5 tập gần nhất; khác SWE-02..06 và các tập SWE-11/12/14/15 đang làm song song (oscilloscope-math, countdown, pen-plotter, brick-toy). Hợp nội dung: "một Pip = một cá thể" khớp "một luồng = một Pip", mô phỏng có luật và có kết quả tính ra.

**Engine tự viết.** Thư viện `~/lemo-opuscar/styles/pip-simulation/` chỉ có STYLE.md, DEMO.md, style.json (không có thư mục `demo/` và không có `blob.js`, `stage.js`, `filmsim.js`). Tập IT-22 từng loại style này vì lý do đó. Tập này viết engine three.js tối giản theo STYLE.md §2 (không chép mã nào của demo, vì không có): `src/blob.js` (Pip: thân lathe, chỏm lông, chân, mặt mực, vải flock bất trong suốt), `src/stage.js` (tấm bo giấy, lưới in, ánh sáng cố định, bóng đổ cố định), `src/film.js` (dàn cảnh và lớp chữ 2D). Lệch so với STYLE.md, có chủ ý:
- Chỉ 2 Pip nên dùng mesh thường, không InstancedMesh; không có depth-of-field hậu kỳ (siêu lấy mẫu 1,5× + MSAA thay cho 2×).
- Chữ tiêu đề, bảng bước, phụ đề nằm ở lớp 2D phủ trên, trên "tấm nền màu giấy" (STYLE §4 cho phép khi không có lề sạch); chỉ số lớn của khung (chữ số bộ đếm) và nhãn A/B in trên bo.
- Phụ đề căn giữa x=540 (STYLE ghi phụ đề trái dưới; quy tắc dự án căn giữa).
- Font: Fredoka 600 (tiêu đề, chữ số), Inter 600 (giải thích), JetBrains Mono (mã); không có chữ Hán.
- 24 fps theo STYLE.md §5.

## 1. Ba cấu trúc ứng viên
1. **Cuộc đua hai Pip chạy tới bộ đếm** (đi bộ thật). Rủi ro: choreography đi lại che chữ số, dễ đè nhau.
2. **Đám đông 100 Pip cùng đọc-ghi, đếm số cập nhật bị mất.** Cần số liệu thống kê mới chưa fact-check (tần suất mất) — loại.
3. **Hai Pip đứng cố định hai bên một thẻ bộ đếm, gửi "thẻ giá trị" bay qua lại (CHỌN).** Mỗi bước (đọc, cộng, ghi) là một thẻ bay giữa bộ đếm và đầu Pip; lịch xen kẽ đọc từ `onscreen.json`, nên đổi lịch là đổi phim. Không đè nhau vì Pip không đi qua chữ số.

## 2. Logline và vòng cung
Hai Pip cùng cộng 1 vào một bộ đếm 0: lịch tuần tự ra 2, lịch xen kẽ ra 1; khoá cho cùng lịch ra 2.
- **Mở (0 → nhịp 2):** khung rộng đủ thông tin: bộ đếm 0, hai Pip, "2 luồng, mỗi luồng +1", "Kết quả: 1 hay 2?", badge giả định. Không cận cảnh.
- **Bước ngoặt:** nhịp 3, bộ đếm lùi về 0 rồi A, B cùng đọc 0; ghi lần hai không làm đổi số (1 → 1). Pip B ngạc nhiên.
- **Kết:** khoá (mint) đi từ A sang B, B chờ (buồn ngủ), ra 2, giữ yên; cuối là bảng outro.

## 3. Benchmark
Học: video mô phỏng đa tác tử (một nhân vật = một cá thể, luật rồi kết quả), đồ chơi vinyl (chất liệu). Không lấy: nhân vật, màu hay bố cục của kênh nào.

## 4. Khác demo thư viện (DEMO.md đọc sau treatment): 5/6
1. **Cấu trúc**: demo = tiến hoá 20 thế hệ, 160 Pip, đám đông thành biểu đồ; SWE-13 = hai Pip, một ô chia sẻ, hai lịch chạy. KHÁC.
2. **Mở đầu**: demo = cận cảnh một Pip trong mưa đậu; SWE-13 = khung rộng đủ thông tin, hai Pip và bộ đếm. KHÁC.
3. **Cảnh đặc trưng**: demo = "chạy hết sức rồi gục"; SWE-13 = thẻ bay giữa Pip và bộ đếm, ghi đè không đổi số, khoá chuyển tay. KHÁC.
4. **Máy quay**: demo = rơi từ cận cảnh lên toàn cảnh, nhiều cú cắt; SWE-13 = một máy liên tục, chỉ đổi độ dốc và độ gần nhẹ, luôn đối xứng quanh x=540, không cắt cứng. KHÁC.
5. **Kết**: demo = Pip tự xếp thành cột biểu đồ, thẻ in trên bo; SWE-13 = số 2 giữ yên + thẻ outro 2D. KHÁC.
6. **Nhạc**: cùng 120 BPM Sol trưởng, bộ gõ giai điệu (kalimba, marimba…). GẦN GIỐNG, nhưng có nhịp rút nhạc trước "race condition". 

## 5. Danh sách cảnh (đối chiếu `storyboard.md`)
| # | Nhịp | Khung | Máy |
|---|---|---|---|
| 1 | Hook | Bo, hai Pip, bộ đếm 0, tiêu đề 2 dòng | khoá, thở nhẹ |
| 2 | 3 bước | A đọc 0 → cộng → ghi 1; bảng mã 3 dòng, dòng hiện tại sáng | hạ nhẹ độ dốc |
| 3 | Xen kẽ | bộ đếm lùi 0; A, B đọc 0; A ghi 1; B cộng, ghi 1; bảng bước | khoá |
| 4 | Race condition | vòng mint quanh bộ đếm, ngoặc "khoảng bị chen vào" trên bảng | kéo lên nhẹ |
| 5 | Khoá | khoá mint bay sang A; B buồn ngủ; A xong; khoá sang B; ra 2 | hạ nhẹ rồi lùi |
| 6 | Giảm dùng chung | hai thẻ chữ; bộ đếm ghi một lệnh (0 → 1 → 2) | khoá |
| 7 | Khó bắt | một dòng chữ, badge đổi "Chỉ là mô phỏng" | kéo lên chậm |
| 8 | Outro | thẻ Follow + nhãn TTS | khoá |

## 6. Âm thanh
Nhạc mẫu của thư viện (CC0/CC-BY, CREDITS), không có drum kit; 120 BPM Sol trưởng; foley từ `events.json` (thẻ hạ xuống = pop + nốt kalimba theo giá trị; bộ đếm đổi số = nốt marimba cao độ theo giá trị; khoá = tách gỗ). Nhạc rút (không phải im lặng thật) ≈ 0,85 s trước "race condition". Nhạc ≈ 14 dB dưới lời.

## 7. Ghi chú bố cục
Camera luôn nhìn vào x=0 với viewOffset chỉ dịch dọc: bộ đếm ở x=540 tuyệt đối. Pip đối xứng ±2,4. Chữ 2D căn bằng nét mực (`actualBoundingBox`). Khung chữ trong x 180–900; bảng bước y 1016–1290; phụ đề đáy ≤ 1436 (2 dòng: đỉnh 1298).
