# QA — bản hiện hành 2026-11-09

**Gate: pending** · MP4 MD5 `ed8081d37842a8d4746255a1fcd48eff`. Kiểm độc lập lần này chỉ rà thay đổi phụ đề nhịp 9 và 13, đối chiếu kỹ thuật. Bằng chứng bản trước nằm bên dưới; cần kiểm đầy đủ bản hiện hành trước khi kết luận.

- `ffprobe`: H.264 1080×1920, 24 fps, AAC, 86,625s. `ebur128`: −14,0 LUFS integrated, true peak −1,7 dBTP.
- Mốc `cues.json` hiện dựa trên `words.json` (nhận dạng từng beat), không còn chỉ nội suy. Các cue nối theo từng nhịp khớp nguyên văn `content.json`. Trong frame thực 44–48s, cụm “từng ứng dụng” hiện liền nhau; ở 70–73s “identity provider” nằm cùng cue. Những frame này tương ứng với SRT hiện hành. Nhận dạng tự động là ước lượng: chưa nghe để xác nhận đồng bộ hay phát âm.
- Layout checker ghi 678 trạng thái, 0 lỗi; chưa tự xem đủ toàn bộ frame 1 fps/chuyển cảnh của bản này. Kết quả hình của bản 739258… bên dưới là bằng chứng tham khảo, không tự động chứng minh bản mới.
- Chưa nghe toàn bộ VO/mix trực tiếp, chưa xác nhận phát âm, ngắt nghỉ, nhạc không lấn lời; chưa xem đủ toàn bộ frame, kiểm bố cục hình chính và chuyển cảnh; cần kiểm metadata đăng bài. Các điều kiện còn mở nên không đặt passed.

---

# QA — tập 46, kiểm lại bản 2026-11-09

**Trạng thái: pending.** Đã kiểm một phần bản MP4 MD5 `7392589819ec66b82444c6bc3b46443d`; việc cân chỉnh phụ đề đang được thực hiện và sẽ tạo bản render khác. Gate không thể passed khi chưa nghe toàn bộ VO, kiểm phụ đề theo lời đọc, kiểm mọi khung ở độ phân giải đủ lớn và kiểm mô tả. Bản QA failed dưới đây áp dụng riêng cho hash cũ.

## Kết quả kiểm lại bản 739258…

- `ffprobe`: 1080×1920 H.264/AAC, 24fps, 86,625s; `ebur128`: −14,0 LUFS integrated, true peak −1,7 dBTP.
- Thẻ che mặt nhịp 5 và vệt đen che IdP nhịp 12 đã sửa ở các frame tương ứng. Federation, OpenID Connect/SAML, nonce, hướng phòng thủ và các dòng nội dung từng thiếu được bổ sung. Thời lượng overlay theo hàm phân bổ trong `main.js` đều ≥1,2s và ≥0,3s/từ; chưa kết luận cảm nhận đọc khi xem thật.
- Đã trích 1 frame/giây và xem khoảng 40 frame rải khắp 16 nhịp ở 1080×1920, gồm hook và outro; không thấy chồng lấn mới rõ tại các frame đó. Chưa kiểm hết mọi frame và trạng thái giữa giây. Layout checker báo 678 trạng thái không lỗi; không thay thế xem frame.
- Khung title/subtitle đã xem rộng 800px với tâm 540; chưa đo mọi cụm hình và trạng thái chuyển cảnh.
- Văn bản cues ghép lại trùng text VO cho 16 nhịp, song chưa xác nhận thời gian khớp lời đọc; `words.json` chưa có khi bản này dựng, timing là nội suy. SRT đã xuất và cả cues cùng nguồn, chưa chứng minh mọi frame phụ đề theo SRT và audio.
- Không thể nghe trực tiếp VO hoặc mix trong lượt QA: phát âm, độ tự nhiên, cân bằng nhạc/lời chưa kiểm; ASR không thay thế nghe. Cần nghe toàn bộ, nhất là các nhịp trong `assets/audio/vo.vi/asr-review.md`.
- Chưa có `publish.md` khi kiểm, nên chưa kiểm mô tả, disclaimer và nguồn ở từng nền tảng. Outro đã thấy hai dòng hư cấu/TTS và phụ đề câu chốt.

---

## Báo cáo lịch sử: bản trước

# QA — tập 46, bản kiểm 2026-11-09

**Kết quả: failed.** Bản kiểm `exports/2026-046-ds46-nam-xom-nam-cai-the.vi.all.mp4`, MD5 `bef86fdfa775e94a34eceb233d5f6612`. Người kiểm độc lập với người dựng. Kết quả này chỉ áp dụng cho hash trên; render lại phải kiểm lại.

## Lỗi

| Mức | Khoảng | Phát hiện / yêu cầu |
|---|---|---|
| Major | 19.2–24.9s, nhịp 5 | Tấm thẻ vàng đè mặt chị Lái; thấy rõ ở frame 20–24s. Bố trí lại vật và nhân vật; kiểm frame thực. |
| Major | 58.4–63.3s, nhịp 12 | Vệt đen làm chữ `IdP` gần như không đọc được; cần giữ nhãn có tương phản. |
| Major | 35.7–42.96s, 47.02–53.48s, 58.42–63.28s | Chữ trên video bỏ các nội dung script đã kiểm yêu cầu: `federation`, OpenID Connect/SAML; `nonce`, chống dùng lại; và hướng phòng thủ giữ kỹ khoá ký, ứng dụng theo dõi. Khôi phục nội dung hoặc xử lý theo quy trình kiểm chứng khi thay đổi nội dung. |
| Minor | 63.28–71.02s | Phụ đề tách cụm `identity provider` qua hai cue: một cue kết bằng `identity`, cue sau bắt đầu `provider`; giữ nguyên cụm, đồng bộ lời đọc. |
| Minor | 42.96–47.02s | Một cue kết thúc bằng `từng`, cue kế tiếp bắt đầu `ứng dụng`; nên ngắt cụm tự nhiên. |

## Đã kiểm và giới hạn

- `ffprobe`: 1080×1920, H.264/AAC, 24 fps (ngoại lệ Lemo theo docs/04), 82.166667s. `ebur128`: −14.0 LUFS integrated, true peak −1.7 dBTP.
- Đã trích frame 1 fps từ MP4 và xem một số khung 1080×1920 gồm hook, nhiều nhịp kỹ thuật và outro; chưa xem toàn bộ 83 khung ở độ phân giải đủ lớn hoặc các trạng thái giữa giây. Chưa thể kết luận không có lỗi chồng khác; checker báo 642 trạng thái, 0 lỗi nhưng đã bỏ sót hai lỗi nêu trên.
- Các khung plaque được thấy có mép 140 và 940, tâm 540; chưa xác nhận toàn bộ animation, mọi cụm hình và chuyển cảnh.
- Outro khoảng 80–82s có dòng làng hư cấu, giọng TTS và phụ đề câu chốt. Phụ đề các frame đã xem phần lớn khớp văn bản script nhưng chưa đối chiếu toàn bộ SRT với âm thanh.
- Không có khả năng nghe trực tiếp trong kiểm tra này: chưa xác nhận phát âm, ngắt nghỉ, cân bằng nhạc/lời; ASR không thay thế nghe. Cần người nghe toàn bộ VO, nhất là các nhịp ghi trong `assets/audio/vo.vi/asr-review.md`.
- Metadata `publish.md` chưa có khi QA; chưa kiểm mô tả và nguồn trong caption. Chưa kết luận PII/nhấp nháy cho toàn bộ video. Các mục chưa kiểm không được coi là đạt.

Sửa các major, render lại, rồi QA độc lập lại bản mới và hoàn tất các mục còn mở trước khi nâng gate.


## Thu lại nhịp 13 theo phản hồi người dùng — 2026-11-09

Người dùng xác nhận “token” ở B13 bản cũ sai. Đã tạo lại nguyên B13, văn bản giữ nguyên, seed 3; bản ASR có từ token. Cần nghe bản mới đối chiếu B9; không coi ASR là duyệt nghe. Các nhịp WAV khác giữ nguyên. Mốc VO và phụ đề đã đồng bộ lại. QA bản mới pending.

Bản thu lại đã xuất: MD5 `47245db1f640445f11b54ef0531c9995`, 86.916667s, −14 LUFS, peak −1,7 dBFS. Kiểm layout 680 trạng thái: 0 lỗi; 35 cue, không quá 2 dòng hoặc dưới 1,2s. Chưa xác nhận nghe tai bản thu lại.
