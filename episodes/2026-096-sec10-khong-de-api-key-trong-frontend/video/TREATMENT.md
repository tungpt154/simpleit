# TREATMENT — SEC-10 "Vì sao không nên để API Key trong frontend?" (instruction-manual, 1080×1920, 30 fps)

Viết TRƯỚC khi mở `DEMO.md` của style. Nguồn sự thật cho hình: `storyboard.md` (bảng nhịp, bảng chữ, rủi ro 1–9). Mốc thời gian: `assets/audio/vo.vi/vo.json` + `video/words.json` (Whisper medium) → `tools/prepare.py` → `timeline.json`.

## Logline và cung
Một tờ hướng dẫn in, một chìa khoá vàng đi qua bảy bước: chìa nằm trong tệp gửi cho người dùng (sai), được lắp vào máy chủ (đúng), có cổng giữ, có loại chìa công khai, lỡ lộ thì thu hồi; còn lại một chìa vàng trên giấy trống.
Cung: hook (chìa nằm trong tệp, ai cũng đọc được) → vì sao (tải về) → trích chuẩn + ✗ → lắp vào máy chủ → cổng từ chối lần 4 → hai loại chìa → bản cũ + chìa mới → tóm tắt + câu hỏi → mảnh vàng cuối.

## Ba cấu trúc ứng viên
1. **Bảy bước thẳng** (bìa → bước 1…7): tuần tự, dễ kiểm chữ, nhưng đều nhịp.
2. **Sai → đúng lặp lại qua một vật vàng** (chọn): mỗi bước là một hộp đúng/sai quanh cùng một chìa; chìa vàng là sợi chỉ xuyên suốt, chuyển trắng khi lắp xong; ✗ làm nhạc dừng. Hợp với luật "vàng = thứ mới".
3. **Đếm ngược "mức lộ"**: không hợp, thêm số liệu không có trong script.

Chọn (2): mở bằng bìa + vòng kính lúp chứa code (không phải bung linh kiện), kết bằng một mảnh vàng trên giấy trống (không phải toàn trang), camera tilt dọc theo hàng giấy, nhạc: marimba/glockenspiel/pizzicato/piano nỉ đếm bước, im lặng gần như ở kết.

## Benchmark
Học: thẻ hướng dẫn an toàn hàng không và tờ lắp ráp đồ phẳng (một ký hiệu một ý, hộp đúng/sai, vòng phóng đại, mũi tên nằm trong mặt đẳng cự). Không lấy: nhân vật, logo, mã sản phẩm, bố cục cụ thể của hãng nào.

## Chỗ lệch STYLE.md (ghi và chịu)
1. **Chữ ngoài số/đếm**: nhãn "Ví dụ giả định · key giả", "suy luận", "Theo mình", dòng nguồn (OWASP, MDN, GitHub Docs, MITRE), code và output thật. Luật dự án (giả định/suy luận/ý kiến/nguồn, code chạy được) đè lên "chữ chỉ là số". Giữ chất giấy in: chữ mực Inter/JetBrains Mono trên giấy, ô nét đứt cho suy luận và ý kiến; ≤ 4 nhóm chữ cùng lúc; chữ không bao giờ nằm trên mặt đẳng cự của vật (code nằm trong vòng kính lúp phẳng).
2. **Phụ đề** căn giữa x=540, một thứ tiếng (vi), ≤ 2 dòng × 30 ký tự, nền giấy mềm, đáy ≤ y=1440, vạch vàng 8 px ở mép trái nền (STYLE: góc dưới trái, hai thứ tiếng).
3. **Số bước** 1–7 ở góc trên trái (đúng STYLE), cỡ 96 px thay vì 150 vì khung nội dung 720 px; lệch có chủ ý khỏi trục 540 (đã ghi storyboard).
4. **fps 30** theo STYLE §5 (docs/04 ghi Lemo 24; cả hai trong khung nền tảng); mux 30 fps.
5. Nhãn "Ví dụ giả định · key giả" được giữ trên mọi khung có chìa (hook ở đầu, các bước ở chân trang trên nền phụ đề, outro) theo yêu cầu bổ sung; chữ đã có trong script, chỉ thêm vị trí/thời gian.

## Danh sách hàng giấy (một hàng = một cú tilt, cách nhau 2000 px)
H0 hook · H1 B2a/B2b · H2 B3 · H3 B4a/B4b · H4 B5a/B5b · H5 B6a/b/c · H6 B7a/b · H7 B8a · H8 B8b · H9 outro. Tilt/whip đặt trong khoảng lặng 0,3 s giữa các nhịp; push chỉ ≤ 3% ở hook; vòng kính lúp mở "xuyên" ở B2b/B4a. Camera không xoay.

## Cue map (nhạc theo sự kiện, chốt từ timeline.json)
Nốt marimba/glockenspiel đặt đúng khung của sự kiện hình (key bay, settle, ✗, kết quả); pizzicato đếm nền ≈ 100 BPM neo lại ở mỗi tilt; **nhạc dừng cứng** trước ✗ ở B3 (≈ 16,5 s) và trước 429 ở B5b (≈ 34,2 s); kết gần như im lặng, một nốt chuông ≈ 61,0 s. Foley: giấy trượt, click lắp, con dấu ✗/✓, thanh chắn, lật trang.

## Bảng âm thanh
| Đoạn | Nền | Foley | Nhạc |
|---|---|---|---|
| H0–H1 | giấy | marimba nốt cao khi nét vẽ hiện; tick vòng; giấy trượt | thưa |
| H2 | giấy | con dấu ✗ | dừng cứng trước ✗, về rất nhỏ |
| H3–H4 | giấy | click lắp, thanh chắn, tick kim | nốt đi lên |
| H5–H7 | giấy | con dấu ✗, lật trang, key trượt | pizzicato |
| H8–H9 | gần im | — | một nốt kính, chuông cuối |
Mix: lời hơn nhạc ≈ 14 dB, foley −6 dB dưới lời, duck; −14 LUFS, true peak ≤ −1,5 dBTP sau AAC (`LOUDNORM_TP=-2.5`).

## Phụ đề
Inter 500 40 px, ink `#1E1D1B` trên nền `#F4F1EA`, căn giữa, vạch vàng 8 px; mỗi cụm ≥ 1,5 s (cụm nào ngắn hơn ghi BUILD-NOTES); số bằng chữ số (VO không có số).

## Kiểm
`check_layout.mjs` (chữ + hộp bao vật vẽ), `check_center.mjs`, đo tâm mực trên khung mp4 (cụm chính, tiêu đề, phụ đề, outro, vòng kính lúp), xem full-res đầu/giữa/cuối từng nhịp và các khung tilt; đo màu nền và range trên mp4 (yuv420p tv, không yuvj444p).
