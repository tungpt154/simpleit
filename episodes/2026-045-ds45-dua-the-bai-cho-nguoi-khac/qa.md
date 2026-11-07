# QA — 2026-045-ds45-dua-the-bai-cho-nguoi-khac

- Reviewer: qa_ds45 độc lập với người dựng; ngày2026-11-08.
- Script v1.3; fact-check passed. Bản Việt, EN tạm dừng.
- Bản hiện hành: `exports/2026-045-ds45-dua-the-bai-cho-nguoi-khac.vi.all.mp4`.
- **MD5: `dea4a6325b8cbb3ae8ce56f39e07f702`**.
- **Kết luận: QA pending — chỉ còn bước con người xem/nghe toàn bộ bản này và xác nhận.** Hình/codec/đo âm lượng đã kiểm; không dùng ASR hay số đo để tuyên bố đã nghe bằng tai. Chưa chuyển publish-ready.

## Phạm vi và bằng chứng

Đã đọc script, fact-check, storyboard, treatment, source dựng, captions/SRT, pronunciation.tsv riêng tập, publish.md và license. Đọc quy tắc series và QA; reviewer không sửa script/hình/âm thanh.

Vòng đầu: trích và xem **77 frame ở1fps, nguyên1080×1920**, bao phủ0.5–76.5s, không chỉ contact sheet. Tìm lỗi ở nền kho, chữ, mũi tên, kích thước hộp. Người dựng đã sửa trong một vòng rồi render lại.

Bản hiện hành: trích lại77frame; xem **18frame đầy đủ** của các cảnh đã đổi (4.5,6.5,11.5,13.5,16.5,18.5,20.5,23.5,26.5,28.5,30.5,33.5,35.5,64.5,66.5,68.5,69.5,75.5s), cộng **25frame hành động/chuyển cảnh** (0.2,0.4,1.6,2.8,15.5,16,18,20,21.5,26.8,27.4,28.6,29.15,29.35,29.55,29.75,64.2,64.4,69.6,69.8,70,74,74.2,74.4,74.6s). Kiểm rõ trao giấy, giấy rơi, wash sang Engineering, câu chốt và outro. Các frame tạm ở `/tmp/qa-ds45/`; không phải asset đầu ra.

`exports/layout-check.json`:600trạng thái,0lỗi,0khoảng cách chật;33cue,0cuequá2dòng,0cue<1.2s,0overlap. Check có bổ sung nhãn/warehouse và padding16px của B7. Đây là kiểm bổ sung; kết luận hình còn dựa vào xem frame trực tiếp.

Đo độc lập MP4 bằng ffprobe và ffmpeg ebur128/blackdetect, không chỉ chép render-log. Log kiểm tạm `/tmp/qa-ds45-final-scan.log`.

## Checklist

|Mục|Kết quả|Bằng chứng / giới hạn|
|---|---|---|
|Nội dung kỹ thuật và thứ tự|Đạt|Bạn→nơi cấp→ứng dụng→nơi giữ dữ liệu; nơi cấp xác thực/nhận đồng ý; giấy trao trực tiếp từ Tào; thẻ vẫn ở chị Lái. OAuth là uỷ quyền, OIDC thêm lớp định danh.|
|Scope/thời hạn/thu hồi/bearer|Đạt về hình và chữ|Ba ngày chỉ ở truyện;≤1giờ có chữ “khuyến nghị” và[S2]; rút riêng một ứng dụng, có cảnh báo chưa hiệu lực ngay mọi nơi; không vẽ token thật/JWT/secret.|
|Chữ/phụ đề|Đạt về văn bản|Ghép cue theo beat khớp tuyệt đối vo.json của cả14beat, kể cả outro; chữ lấy từ script, không lấy chính tả ASR. SRT33cue; tối đa2dòng. Một số nhãn sơ đồ là rút gọn/paraphrase đã ghi ở storyboard, không thêm khẳng định.|
|Phát âm, nhịp và độ rõ|**Chưa xác nhận nghe tai**|Q1/Q2 bên dưới; ASR chỉ hỗ trợ timing/điểm cần nghe. Không thể kết luận nhạc có lấn lời theo cảm nhận chỉ bằng LUFS.|
|Disclaimers/CTA|Đạt về chữ và hình|Outro74.10–76.42s có câu nguyên văn; hiện làng hư cấu và TTS; publish.md giữ nguyên chân mô tả đủ4lần.|
|Thông tin nhạy cảm|Đạt trong source và các frame kiểm|Toàn bộ hình vẽ bằng mã, không có dữ liệu thật, màn hình máy tính, token thật hay PII.|
|Khung/codec|Đạt|1080×1920;24fps ngoại lệ Lemo;1846frame;H.264High,yuv420p,progressive,BT709;AAC-LC,stereo48kHz.|
|Thời lượng|Đạt|ffprobe76.916667s; VO76.42s; content76.92s.|
|Loudness/clip|Đạt số đo|Integrated-14.0LUFS;LRA2.6LU;truepeak-1.7dBFS.|
|Frame đen/hỏng|Đạt phép đo|blackdetect d=.04,pix_th=.10 không có đoạn black_start/black_end; decode hết1846frame không lỗi.|
|Safezone/khả năng đọc|Đạt, có minorQ3/Q4|Title64px; nội dung/caption44px trở lên; art không lấn phụ đề. Khung chốt64.10–69.74s đủ5.64s để đọc.|
|Hook/chuyển cảnh|Đạt hình|Trao thẻ xuất hiện ngay, chữ nêu đúng vấn đề; reveal/wash ngắn có chủ ý, không nhấp nháy lặp nhanh.|

## Điều kiện còn mở và minor

|ID|Mức độ / trạng thái|Timestamp|Nội dung và cách đóng|
|---|---|---|---|
|Q1|Điều kiện bắt buộc, pending|0–76.916667s|Con người xem/nghe hết đúng MD5 trên, xác nhận lời đúng/rõ, nhịp tự nhiên và nhạc không lấn. Ghi xác nhận vào đây rồi mới nâng QA.|
|Q2|Cần nghe đối chiếu, pending|0–7.08;15.28–42.90;48.46–63.80s|Chú ý chị Lái/chú Tào/uỷ quyền; OAuth2.0,OAuth,access token,scope,bearer đều ear? ở lexicon riêng. ASR ghi B6 “không phải kiểm từng tờ” thay cho “kho phải kiểm từng tờ”; phải nghe đoạn22.54–29.10s vì có thể đổi nghĩa. ASR cũng ghi “hủy quyền”/“Xcode” ở B7/B8. Đây là nghi ngờ ASR, chưa phải kết luận tiếng thật sai. Nếu âm thật sai thì tạo lại VO/render và QA bản mới; không sửa phụ đề theo lời sai.|
|Q3|minor, chấp nhận có ghi chú|24.83–27.11s xấp xỉ|Plaque giữa B6 có9từ/~2.29s, hơi nhanh so với0.3s/từ(2.7s). Cùng ý được VO và phụ đề nhắc; vẫn≥1.2s. Cảnh báo B9~2.63s chỉ thiếu~0.07s so cùng quy tắc.|
|Q4|minor, chấp nhận có ghi chú|0–1.20;5.30–7.02;9.16–10.36;27.76–29.34;66.54–67.78s|5cue ngắn hơn mốc1.8s của style nhưng đều≥mốc1.2s nội bộ. Câu cuối còn hiện trên plaque chốt5.64s. Không tràn2dòng.|

## Lỗi vòng đầu đã đóng

Bản lịch sử MD5`2b126f4349a57cc318f060959e6e758d`, cùng thời lượng, không phải bản để duyệt:

- B2~3.8–6.8s: chữ Chè nằm trên cửa kho lớn; đã bỏ kho nền ở B2.
- B4~10.8–14.98s: mũi tên chạm chữ “đổi thẻ”; chữ đã chuyển xuống1050, có khoảng hở.
- B5~15.6–22.24s: nhãn cắt ngang mái kho; kho thu nhỏ/hạ xuống, giấy590→660 tránh đầu Tào/nón người nhận.
- B6~22.9–29.1s: nhãn cắt nền kho và mép giấy; bỏ kho nền, hạ chữ “thẻ chị vẫn giữ” xuống885.
- B7~29.7–36.36s: “access token” vượt hộp đỏ, “nơi giữ dữ liệu” dính khung; hộp đã mở rộng, đủ padding16px.
- B12~64.4–69.74s: plaque che mái kho; kho thu nhỏ/hạ, bỏ con ấn phụ khỏi vùng title.

Đã xem lại các lỗi trên ở bản hiện hành; không còn major hình được phát hiện. Pending chỉ do chưa có bằng chứng nghe tai toàn bộ, không phải giấy phép tự bỏ qua bước đó.
