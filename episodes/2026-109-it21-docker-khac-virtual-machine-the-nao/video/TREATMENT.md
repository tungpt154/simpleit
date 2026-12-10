# TREATMENT — IT-21 "Docker khác Virtual Machine thế nào?" (Lemo-Opuscar · `swiss-motion` · 1080×1920 · 24 fps)

> Viết trước khi mở `DEMO.md` của style (DIRECTOR §4). Mốc thời gian lấy từ `words.json` (Whisper, align trên VO Hải Đăng) → `timeline.json`. Phim = 79,62 s (lời đọc đến 74,72 s, outro 75,32–78,12 s, đuôi 1,5 s).

## 0. Chọn style và lý do đổi (brief gợi ý `teardown`)
`teardown` bị loại. STYLE.md đòi vật thể THẬT dựng từ file kỹ thuật của chính nó (CAD/PCB/BOM), render PBR bằng three.js, "không số nào không có file", "không thay bằng ảnh sinh ra". Chủ đề này là khái niệm phần mềm, không có sản phẩm vật lý hay file CAD; tách "ngăn xếp" bằng mô hình 3D tự bịa sẽ vi phạm đúng điều STYLE.md cấm, lại tốn công render. Đổi sang **`swiss-motion`** (chưa dùng ở IT-11…IT-20; không nằm trong danh sách dự kiến của các tập kế bên): 2D lưới, chữ một họ, đúng bài toán "tách lớp để so sánh". Màu tín hiệu duy nhất (xanh ultramarine) **dành riêng cho kernel** — đúng điều tập muốn nói: một khối xanh dùng chung (container) hay mỗi VM một khối xanh riêng. Ghi chú lệch style có chủ ý: Swiss gốc canh trái; luật 10 của dự án yêu cầu căn giữa x=540 nên chữ/khối canh giữa, lưới hairline ở x=180/900.

## 1. Ba cấu trúc ứng viên
1. **Hai cột song song suốt phim** (VM | container) — trực quan nhưng cột 340 px làm nhãn ≥ 30 px không vừa; lặp một khung.
2. **Một chồng được dựng dần theo từng nhịp, chuyển trang bằng hard pan dọc** — mỗi nhịp một trang, mỗi trang một ý, đủ rộng 720 px cho chữ ≥ 30 px.
3. **Đếm khối xanh** (một trang, thêm khối xanh dần) — gọn nhưng khó chứa namespace/cgroups, image layer, Windows.

**Chọn 2**, mở bằng hook là cấu trúc 1 thu nhỏ (cả hai ngăn xếp ngay frame đầu) và đóng bằng cấu trúc 1 (đối chiếu hai cột rồi hợp lại).

## 2. Logline và vòng cung
Một khối xanh — kernel — cho biết một ngăn xếp là container hay virtual machine. Setup: hook hỏi "VM hay container?", chỉ ra khác biệt nằm ở khối xanh. Turn: VM có khối xanh riêng trong mỗi guest OS; container dùng một khối xanh chung dưới mọi process. Ending: hai cột đối chiếu rồi hợp lại thành container nằm trong VM.

## 3. Benchmark
Học: bố cục lưới và tương phản cỡ chữ của poster Zurich thập niên 50–70; bản dựng identity chuyển động (mọi thứ vào theo wipe, không fade). Không lấy: bố cục poster cụ thể, Helvetica/Akzidenz, đồng tâm/quạt. Font: Inter (OFL).

## 4. Danh sách cảnh (9 trang, hard pan 0,45 s giữa các trang)
| Trang | Khoảng | Khung | Camera | Vì sao |
|---|---|---|---|---|
| 1 hook | 0–9,4 | toàn cảnh, hai ngăn xếp | khoá; nhấn (viền dày) theo từ | thông tin đủ ngay frame 0 |
| 2 VM | 9,4–19,15 | toàn cảnh | re-flow: hai thẻ trượt lên chừa chỗ cho hypervisor | VM có guest OS + kernel riêng |
| 3 container | –27,1 | toàn cảnh | knife cut xoá khối "OS riêng" | không boot OS riêng |
| 4 namespace/cgroups | –35,1 | hai thẻ trắng | khoá | hai cơ chế của kernel |
| 5 Docker/container/OCI | –41,15 | cận Docker → | **pull-back 1,3→1** khi khung container lớn ra | công cụ nằm trong khái niệm rộng |
| 6 image/layer | –49,7 | trung | **push-in 1,0→1,1** vào lớp ghi, rồi lùi | lớp ghi mỏng biến mất |
| 7 Mac/Windows | –59,35 | toàn cảnh | khoá; khung VM lớn ra bao quanh | container Linux trong VM Linux |
| 8 Windows | –69,4 | hai cột, cột phải có khung chờ | khoá | process isolation vs Hyper-V isolation |
| 9 tóm tắt | –79,6 | hai cột → một cột | knife cut + trượt về trục | container + VM kết hợp |

## 5. Beat sheet / cue map
BPM 100, ô nhịp 2,4 s; mốc hình bám từ trong `words.json` (làm tròn lưới móc ba mươi hai, sai số ≤ 0,04 s). Mọi mốc nằm ở `timeline.json` → `K`. Nhãn cuối mỗi trang đứng yên ≥ ~1,45 s trước khi pan (kiểm trong `film.js`: `HOLD`). Hook: tĩnh hoàn toàn từ frame đầu, chỉ có nhấn mạnh.

## 6. Âm thanh
| Đoạn | Nền | Foley | Nhạc |
|---|---|---|---|
| hook | phòng rất khẽ | tick/snap theo nhấn | vibraphone thưa (D thứ) |
| 9,4–27 | | snap khối, thunk khi khối xanh vào, knife | + vibraphone đủ, + bass điện từ 19,15 |
| 27–59 | | tick chữ, slide | + hi-hat nhẹ, + marimba off-beat (ngăn xếp dày dần) |
| 59–69 | | | bớt lớp; **khoảng lặng thật** 62,3–63,3 trước "Windows có chế độ Hyper-V"; khoảng lặng 1: 8,12–8,53 trước từ "kernel" ở hook |
| 69,4–79 | | thunk | còn vibraphone, hợp âm marimba + glockenspiel ở "có thể kết hợp" |
Nhạc ≈ 14 dB dưới lời, duck −6 dB khi có lời. Mốc nghe sau khoảng lặng là âm quan trọng nhất đoạn (glockenspiel).

## 7. Phụ đề và tiêu đề
Dải phụ đề cố định (kẻ 1 px phía trên), căn giữa, Inter 600 40 px, ≤ 2 dòng × 30 ký tự, đáy ≤ y 1440, mỗi cụm ≥ 1,5 s. Outro chỉ vào .srt. Cờ "Ví dụ giả định" cố định ở đầu khung trong suốt phần ví dụ giả định (trang 1–3), rời khung bằng clip khi pan sang trang 4.

## 8. So với DEMO.md (≥ 4/6 khác)
Cấu trúc (một chồng dựng theo 9 trang vs. poster năm luật); mở đầu (đủ thông tin ngay frame đầu, không dựng dần); cảnh đặc trưng (khối xanh dùng chung vs. riêng, hợp nhất cuối); đường camera (pan dọc, push/pull) khác khoá-và-xoay 90°; nhạc (vibraphone/bass D thứ 100 BPM, xếp lớp theo ngăn xếp; không motorik A dorian 120); kết (hai cột hợp lại, không "đường đỏ cắt"). Giữ lại từ style: lưới, một họ chữ, một màu tín hiệu, wipe/knife cut, một ease.
