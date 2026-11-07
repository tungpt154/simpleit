# QA độc lập — tập 42, vòng kiểm lại

Ngày 2026-11-07. Reviewer: agent `qa_reviewer`, độc lập với producer. **Gate hiện hành: pending** — các major Q1/Q2 đã được sửa trong phạm vi kiểm lại hình; chưa hoàn tất lượt nghe toàn bộ và xem liền video có âm thanh.

## Bản hiện hành

File `exports/2026-042-ds42-mot-tin-bon-hom-thu.vi.draft.mp4`, SHA-256 **ee3eadc81a66f9428f3cd7c99fcb783a0000bdf37a02ab06166a458152cccb9f**. Chỉ kết quả này áp dụng cho bản hiện hành; kết quả failed vòng 1 phía dưới là lịch sử, không phải gate của file mới.

## Kiểm lại Q1–Q5

| ID | Kết quả kiểm lại | Bằng chứng |
|---|---|---|
| Q1 (major cũ) | Đã sửa nhãn kỹ thuật lên ≥44px, subscription chia hai cột; giá cũ/mới rõ và đủ lớn. | Tự xem MP4 bản500dbc ở31.5/40.5/42.5/47.5/59.5s, đối chiếu code và xác nhận hai thay đổi cuối chỉ ở nhãn biên nhận/trang teaser. |
| Q2 (major cũ) | Đã có nguyên ý “số hiệu = idempotency key / nhận ra tin trùng, / không sắp lại thứ tự”, không dùng số hiệu xếp lại giá. | Frame50.5/54.5/57.5s, chữ44px, thời gian hiện khoảng49.12–57.5s. |
| Q3 (minor cũ) | Đăng ký mới đã nối topic; biên nhận có mũi tên đi lên hướng broker, không về publisher. Nhãn đã chuyển để tránh chạm nét. | Frame47.5s trích lại từ MP4 hash ee3ead…; nhãn còn đặt dưới publisher nên có thể đặt gần đường hồi hơn ở vòng tinh chỉnh sau, nhưng không thấy lỗi major. |
| Q4 (minor cũ) | Cảnh kết đủ bốn hòm có thư. | Frame69.5s. |
| Q5 (minor cũ) | Tên bốn xóm xuất hiện lần lượt trong sổ; teaser có dòng “xuất mười bao”, thư và nhãn “chú Tào bị gọi đi”. Trang teaser được nới rộng để chữ có khoảng trống tới viền. | Frame17.5/20.5s bản500dbc và frame74.5s bảnee3ead. Hành động vẫn được trình bày bằng sơ đồ/nhãn thay vì diễn hoạt đầy đủ, chấp nhận như đơn giản hóa hình của bản nháp. |

## Bằng chứng kỹ thuật và phạm vi xem

- ffprobe tự kiểm bản500dbc: H.264/AAC,1080×1920,24fps,79.458333s. Đo EBU R128:−14.0LUFS, true peak−1.7dBFS. Bảnee3ead chỉ sửa hình hai vị trí; cần giữ số đo máy gắn đúng hash nếu dùng cho phát hành.
- Dữ liệu33cue ghép đúng nguyên văn13beat VO; không cue chồng thời gian, không cue ngắn dưới1.2s. ASR không được dùng để thay chữ phụ đề hoặc xác nhận phát âm.
- Trích MP4 bản500dbc ở1frame/giây vào `exports/qa-v2/`; đã tự xem các frame trọng tâm ở5.5,14.5,17.5,20.5,24.5,29.5,31.5,34.5,40.5,42.5,44.5,47.5,50.5,54.5,57.5,59.5,65.5,69.5,73.5,75.5,78.5s tại kích thước gốc. Bảnee3ead trích riêng47.5/74.5s vào `exports/qa-v3/` để xác nhận sửa cuối.
- Đây là kiểm lại tập trung các thay đổi Q1–Q5, **chưa chứng nhận toàn bộ frame và chuyển cảnh đã được xem**. Các nhãn chính đã xem không tràn khung, phụ đề rõ; không thấy PII trong frame đã xem. Đường viền trang, mũi tên sơ đồ và chữ nằm trong hộp được đánh giá theo ngữ cảnh, không coi mọi bbox giao nhau là lỗi.

## Phần còn mở trước passed

- [ ] Nghe/xem liền toàn bộ0.00–79.46s của đúng hash hiện hành để kiểm đồng bộ, phát âm và nhạc không lấn lời. Công cụ hiện dùng không cung cấp khả năng nghe trực tiếp cho reviewer; chưa thực hiện mục này.
- [ ] Nghe rõ30.06–43.24s: publish/subscribe, topic, subscription, fan-out;70.50–76.02s: tên chú Tào. ASR có sai khác nhưng không kết luận TTS sai từ ASR.
- [ ] Xem các frame/chuyển cảnh còn lại ở độ phân giải đủ lớn, nhất là cửa sổ chuyển nhịp và cảnh topic→subscription.
- [ ] Đối chiếu chân mô tả/publish.md khi tài liệu chuẩn bị đăng hoàn tất. Không nâng stage publish-ready trước gate passed.

Không còn major đã xác minh trong phạm vi kiểm lại các sửa Q1–Q5. Điều này không tương đương QA passed; giữ pending đến khi hoàn tất các mục mở trên.

---

# QA vòng 1 — lịch sử (bản a662…) 

Ngày: 2026-11-07. Reviewer: agent `qa_reviewer`, không tham gia dựng. **Kết quả: failed (2 major, 3 minor)**. Không sửa video trong lượt QA.

## Bản đã kiểm và phương pháp

- File: `exports/2026-042-ds42-mot-tin-bon-hom-thu.vi.draft.mp4`.
- SHA-256: `a6622638eb7e354d75980c25e61342694db4e56fbf66bc9acc4574514efbc55c`.
- Đối chiếu script vi v1.4, storyboard, cues/SRT, mã chữ và hình để xác nhận phạm vi từng cảnh. Trích MP4 ở 1 frame/giây vào `exports/qa-frames/`. Tự xem các frame 1.5, 10.5, 20.5, 27.5, 31.5, 40.5, 46.5, 54.5, 59.5, 63.5, 69.5, 72.5, 77.5 giây ở kích thước gốc qua image viewer; đây là các frame kiểm tập trung, chưa phải xác nhận mọi frame đã được xem.
- Tự đo codec/thời lượng bằng ffprobe và loudness bằng ffmpeg EBU R128. Không dùng kết quả của producer làm bằng chứng duy nhất.
- **Chưa nghe trực tiếp toàn bộ âm thanh.** ASR và dữ liệu lời đọc không thay được việc nghe. Gate failed dựa trên lỗi hình/chữ đã xác minh, không dựa vào giả định TTS đọc sai.

## Lỗi cần xử lý

| ID | Mức độ | Thời điểm thật | Bằng chứng và ảnh hưởng | Đề xuất cho producer |
|---|---|---|---|---|
| Q1 | major | 30.06–61.12s, đặc biệt 31.5 / 40.5 / 59.5s | Các nhãn kỹ thuật cốt lõi quá nhỏ so chuẩn nội dung ≥44px trong docs/04: subscription 22px, topic 32px, publisher/broker 34px; giá cũ/mới ở nhịp9 chỉ 27px. Xác nhận trên frame MP4 và art.js. Người xem điện thoại khó đọc chính các khối mà bài đang giải thích. | Tăng chữ ≥44px và bố cục lại, có thể chia cảnh/đặt nhãn hai dòng; kiểm ảnh trên điện thoại và safe zone. |
| Q2 | major | 49.12–61.12s | Nhịp9 chỉ có Kho-16/tin trùng rồi hai giá khác nhau; không xuất hiện câu on-screen bắt buộc “số hiệu … không sắp lại thứ tự” (hoặc ý nguyên văn tương ứng) và `idempotency key` như script. VO chỉ nói “Bên nhận dùng số hiệu để nhận ra”, nên giới hạn quan trọng này không được nói rõ trong video. Kiểm frame54.5/59.5 và toàn bộ branch nhịp9 trong mã chữ. | Đưa lại dòng giới hạn đã fact-check, giữ rõ số hiệu chỉ nhận ra trùng; không dùng số hiệu để xếp lại giá. Phân cảnh để đủ thời gian đọc. |
| Q3 | minor | 43.54–49.12s, frame46.5s | Ô “đăng ký mới” hiện rời sơ đồ, không có cạnh từ topic/broker. Mũi tên biên nhận chỉ về vùng trống cạnh broker thay vì tới broker. | Nối đăng ký mới vào đúng chủ đề và đầu mũi tên biên nhận vào broker; không vẽ về publisher. |
| Q4 | minor | 67.24–70.50s, frame69.5s | Cảnh kết chỉ có hai hòm trống, trong khi storyboard yêu cầu bốn hòm có thư và script câu chuyện một tin/bốn hòm. | Khôi phục bốn hòm có thư ở cảnh kết để chốt hình đúng takeaway. |
| Q5 | minor | 16.02–22.56s và 70.50–76.62s | Cảnh đăng ký chỉ đưa danh sách tên đầy đủ, chưa có thao tác ghi/đăng ký rõ. Teaser chỉ có tờ sổ trống cùng thư, chưa có dòng ghi “xuất mười bao”/cảnh bị gọi như storyboard. Không thấy lỗi kỹ thuật mới, nhưng câu chuyện bị giản lược đáng kể. | Làm rõ hành động chính theo storyboard, hoặc ghi lại điều chỉnh storyboard nếu được chấp thuận trong phạm vi nội dung. |

## Checklist hiện hành

- **Đạt kiểm máy:** H.264/AAC; 1080×1920; 24 fps được docs/04 cho phép riêng Lemo; 79.458 giây trong mục tiêu30–90s; −14.0 LUFS integrated; true peak−1.7dBTP, không vượt mức−1dBTP.
- **Phụ đề:** kiểm chữ dữ liệu khớp VO; frame đã xem có phụ đề rõ, không thấy quá hai dòng. Chưa xác nhận đồng bộ bằng lượt nghe/xem liền toàn bộ.
- **Hook:** có một tin/bốn thư/bốn người, đọc được khi tắt tiếng. Hành động chạy còn rất ít, không đánh major.
- **Miễn trừ:** outro có “Làng hư cấu” và “Giọng đọc TTS”. Chưa có publish.md hoàn chỉnh để kiểm chân mô tả; chưa được chuyển publish-ready.
- **PII/code:** frame đã xem không có PII/credentials; không có code trên màn hình. Không chứng nhận mọi frame đã xem.
- **Bố cục:** nhiều cảnh báo máy là đường nối có chủ ý/chữ trong sổ; không tự coi toàn bộ các cảnh báo ấy là major. Q1 là lỗi đọc cụ thể đã xác nhận.
- **Nghe tai/âm nhạc:** còn mở toàn bộ lượt nghe, nhất là30.06–43.24s (publish/subscribe/topic/subscription/fan-out) và70.50–76.02s (chú Tào); không suy từ ASR rằng đọc đúng/sai. Chưa kết luận nhạc không lấn lời.

Cần producer xử lý major, render lại, ghi hash mới rồi QA lại; không tái sử dụng kết quả kiểm file cũ cho file mới. Gate không được passed khi vẫn còn major, dù các phép đo kỹ thuật đạt.
