# TREATMENT — SEC-09 "CORS có phải cơ chế bảo mật API?" (pictogram-motion · 1080×1920 · 24 fps)

Viết TRƯỚC khi mở `DEMO.md` của style (DIRECTOR §4, §11). Nguồn sự thật cho hình: `storyboard.md` (23 nhịp con, bảng chữ Δ). Đọc: STYLE.md, DIRECTOR.md, TECHNIQUE.md, `production-lemo.md`. fps của STYLE: **24** → dựng và mux 24 (không phải 30).

## 1. Benchmark (ngữ pháp, không sao chép)
- Biển báo/ký hiệu hình học kiểu Aicher: mọi vật đọc được ở cỡ 60 px (round-cap, đĩa, capsule). Tự vẽ, không logo (không rắn Python, không logo trình duyệt/hãng).
- Đồ hoạ nhận diện "look of the games": một bộ hoa văn lưới + bộ màu dùng cho mọi thứ; mỗi chương một hue.
- Đồ hoạ truyền hình thể thao Thuỵ Sĩ: chữ mono nhỏ như HUD, thanh tick tiến độ **không có chữ số** (tránh giống chip mã tập).
- Kết cấu kể chuyện: "ai đang gọi API?" — ba người gọi = ba hue (ngoài trình duyệt / trình duyệt / kiểm quyền).

## 2. Ba cấu trúc ứng viên
1. **Danh mục**: 8 thẻ "một vật + tiêu đề lớn" lần lượt. Loại: tập có code, header, sơ đồ; không phải danh mục các món cùng loại.
2. **Truyện bằng pictogram theo chương, "một yêu cầu đi và quay về"**: một xung (yêu cầu ↓, phản hồi ↑) đi qua các vật; chương đổi hue theo *ai gọi*. Cái chặn (chốt) là nhân vật phụ chỉ có ở chương trình duyệt. **Chọn.**
3. **Lắp ráp**: mỗi thẻ thêm một mảnh vào một cỗ máy ở góc. Loại: nhịp 3–5 cần so sánh cùng bố cục (đơn giản vs preflight), lắp dần làm lệch so sánh.

## 3. Cấu trúc chọn: "một yêu cầu, ba người gọi"
- **Chương B đất nung (nhịp 1, 3)** = client ngoài trình duyệt (curl, Python): không có chốt chặn nào trên đường đi.
- **Chương A chàm (nhịp 2, 4, 5, 7)** = trình duyệt: có origin, có chốt chặn (mô phỏng), có preflight.
- **Chương C lục rêu (nhịp 6)** = kiểm quyền: token là chìa mở.
- **Nhịp 8 + outro: nền trung tính tối + vàng nghệ** = lời kết; một thẻ giữ lâu.
- **Mở đầu: giữa hành động** — xung yêu cầu đã đang chạy lên API ở frame 0; đủ mọi chữ/số/code theo luật 1 (không mở bằng thẻ trống, không cận cảnh).
- **Kết: một thẻ giữ lâu** — khung ý kiến (viền đứt) giữ nguyên trong khi các hàng hoa văn dừng lần lượt từng hàng; thanh tick đầy.
- **Máy quay**: khoá phẳng. Chuyển động đến từ hàng hoa văn trượt (chuyển cảnh trong khoảng lặng 0,3 s giữa các nhịp VO, không che lời), xung/mũi tên, chữ trượt lên theo mặt nạ.

## 4. Chỗ lệch có chủ ý khỏi STYLE (và lý do)
| Chỗ | STYLE nói | Tập này | Lý do |
|---|---|---|---|
| Phụ đề | dải mực trái-dưới | **căn giữa x=540**, dải đặc tông tối nhất của chương, ≤ 2 dòng × 30 ký tự, 40 px, y 1330–1440 | luật 10 CLAUDE.md |
| Lượng chữ | "một pictogram + tiêu đề rất lớn" | nhiều chữ/code hơn (code 4–7 dòng, lệnh curl 3 dòng, header, bảng) trên **tấm mực đặc**; hoa văn chỉ ở nền, độ tương phản thấp | nội dung kỹ thuật phải đọc được và đúng nguyên văn |
| Tiêu đề 900 lớn | mọi thẻ | chỉ cho kết quả chính: `đọc được`, `401`, `dữ liệu giả` | tránh nuốt chỗ của code |
| HUD "07 / N" | chỉ số mono | **không** có chữ số; chỉ thanh 8 vạch tick | không chip mã tập (quy tắc người dùng) |
| Ngôn ngữ thứ hai | dòng chữ thứ hai dưới tiêu đề | không dùng (chỉ một ngôn ngữ, tiếng Việt) | bản vi; chữ là biến, sau này làm bản en |
| Hoa văn động | hàng nhảy ¼ ô theo nhịp trên thẻ chương | hàng trôi chậm đối hướng; dừng lần lượt ở outro | giữ cho chữ/code đứng yên dễ đọc |
| Pictogram người | khi cần | không dùng người; chỉ vật (máy chủ, thẻ ID, khoá, chốt) | tập không có nhân vật |
| Nhạc | trống là xương sống | bộ gõ điện tử + pluck/mallet, tổng hợp bằng code; lời đọc ≈ 14 dB trên nhạc | có giọng đọc |

## 5. Danh sách cảnh (23 nhịp con; mốc giây từ `timeline.json`, Whisper)
B1 hook · B2a thẻ origin ≠ · B2b mũi tên đọc bị chắn ✗ · B2c header + ✓ · B3a code server (a) · B3b code client (b) + `b'{}'` · B3c Python không phải trình duyệt · B4a yêu cầu đơn giản tới máy chủ · B4b chốt chặn (mô phỏng) · B5a hỏi trước (preflight) · B5b tick · B5c yêu cầu thật · B6a `/private` không token → 401 · B6b có token → dữ liệu · B6c kiểm quyền (OWASP) · B7a quá rộng ✗ + CORS ≠ chống CSRF · B7b chỉ origin cần thiết ✓ · B8a hai dòng tóm lại · B8b ý kiến "Theo mình" · B9 outro.

## 6. Pictogram (hình học round-cap, ≤ 2 tông)
Máy chủ = 3 capsule chồng + đĩa trạng thái · curl/terminal = khung bo + chevron + gạch · trình duyệt = khung bo + 3 đĩa + thanh · client Python = tờ giấy có dòng + tam giác chạy · khoá/token = đĩa + thanh + răng · chốt chặn = thanh + 2 đĩa · thẻ ID = khung + đĩa + 2 thanh · ✓ ✗ ≠ → = thanh round-cap (không dựa vào màu; luôn kèm chữ).

## 7. Cue map hình ↔ lời (mốc từ `words.json`, không ước lượng theo tỉ lệ ký tự)
Xung yêu cầu ≈1,8 · phản hồi ≈3,0 · ✓ ≈3,2 · badge CORS nháy ở "CORS làm gì" · `≠` ở "origin khác" · ✗ ở "đọc dữ liệu" · header ở "CORS là cách" · gõ code (a) ở "chỉ cho origin" · `b'{}'` ở "vẫn đọc được" · chốt hạ ở "chặn JavaScript đọc" · tick ở "tới máy chủ" · `401` slam ở "trả 401" (nửa nhịp lặng ngay trước) · khoá ở "có token" · cổng thu hẹp ở "chỉ cho origin cần thiết" · khung ý kiến ở "Theo mình".

## 8. Âm thanh
| Hàng | Nội dung | Mốc |
|---|---|---|
| Nhạc | bộ gõ điện tử (kick mềm, rim, clap, hat thưa) 108 BPM + pluck (Karplus–Strong) Sol thứ + mallet; pad rất nhẹ; nhạc ≈ 14 dB dưới lời, duck theo lời | cả phim; nhạc xuống pedal ở lặng trước `401` và trước outro; tắt dần ở đuôi |
| Hit chuyển cảnh | clap + whoosh lọc, mỗi lần hàng trượt | 7 điểm cắt giữa các nhịp |
| Foley theo chương | B: tick curl/máy chủ; A: click bàn phím + thump chốt; C: chìa khoá "tách"; trung tính: mallet đầy | theo cue map |
| ✓ / ✗ | ding mallet / thump khô | mỗi dấu |
| Lặng thật (nhạc+foley = 0) | ngay trước `401` (≈0,15 s) và 72,82→73,72 trước outro | |
Không sample ngoài, không có bản quyền; ghi `CREDITS` + `assets/LICENSES.md`.

## 9. So với DEMO (đọc SAU khi viết các mục trên; DIRECTOR §11: khác ≥ 4/6)
| Mục | DEMO "Left Behind" | SEC-09 | Khác? |
|---|---|---|---|
| Cấu trúc | một vật (cây dù) đi hết một ngày: truyện một nhân vật vật thể, chương = thời tiết | một yêu cầu đi và quay về qua ba loại người gọi; chương = người gọi (curl/Python · trình duyệt · kiểm quyền); không nhân vật | khác |
| Mở đầu | tuyết/mưa, ô bật mở ở nhịp đầu, một ô hoa văn thành khung | giữa hành động: xung yêu cầu đã chạy ở frame 0, mọi chữ/code đã đủ trên tấm mực | khác |
| Cú máy đặc trưng | "bức tường 313 ô dù thành hoa văn" (đếm lên, kéo xa) | chốt chặn hạ trước JS: phản hồi chạy ngược lên rồi dừng (chỉ nhịp trình duyệt) | khác |
| Máy quay | track ngang, kéo xa/đẩy vào, split screen | khoá phẳng tuyệt đối; chỉ hàng hoa văn trượt trong khoảng lặng 0,3 s | khác |
| Nhạc | 120 BPM, marimba/glock thật (VCSL…), đổi tông theo thời tiết (Rê thứ → Fa trưởng → Rê trưởng) | 108 BPM, bộ gõ điện tử + pluck tổng hợp, Sol thứ cố định, không sample ngoài; đổi màu qua foley | khác |
| Kết | thẻ cuối có tên + hoa văn dừng từng hàng | giữ lâu khung ý kiến + nhãn TTS; hoa văn dừng từng hàng (cùng một thủ pháp kết) | giống một phần |
Kết luận: 5/6 khác (kết giống một phần). Lưới ô 270 px (DEMO 180), thanh tick 8 vạch (DEMO 12), bảng màu chàm/đất nung/lục rêu/vàng nghệ (DEMO navy/teal/sky/coral/yellow) đều riêng.
