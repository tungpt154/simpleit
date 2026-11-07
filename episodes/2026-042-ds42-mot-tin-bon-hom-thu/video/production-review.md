# Kiểm tra của người dựng — bản nháp 2026-11-07

Đây không phải QA độc lập và không xác nhận gate. Bản được kiểm có SHA-256 `a6622638eb7e354d75980c25e61342694db4e56fbf66bc9acc4574514efbc55c`.

- ffprobe: H.264 1080×1920 24 fps, AAC, 79,458 giây. Log mux: −14,0 LUFS, peak −1,7 dBFS. Blackdetect không báo đoạn đen dài từ 0,1 giây.
- Kiểm tra phụ đề máy: 33 cue, không quá 2 dòng, không cue ngắn dưới 1,2 giây, không chồng thời gian. Mốc từ nhận dạng giọng nói, chữ từ kịch bản; vẫn cần xem và nghe toàn bộ để xác nhận đồng bộ.
- `exports/layout-check.json` ghi 40 cảnh báo giao cắt và 4 khoảng cách sát. Các cảnh báo bao gồm chữ trong sổ ở nhịp 4, mũi tên nối ô ở nhịp 6–8 và vạch cắt mốc thời gian ở nhịp 10; cần xem đầy đủ từng frame và kết luận độc lập, không coi công cụ đã pass.
- Đã bổ sung sổ đăng ký bốn xóm, người xóm Chài tới hòm, đường biên nhận về broker, và hai thứ tự cũ/mới. Cần xem bản xuất để đánh giá các hình thể hiện đủ rõ, đặc biệt nhịp 4, 5, 8 và 9.
- `vo.json` có ASR khác lời script tại các nhịp 1–7, 9–10, 12; đặc biệt nhịp 6 `publish/subscribe`, nhịp 7 `fan-out`, và tên chú Tào ở nhịp 12. ASR không chứng minh nghe sai hoặc nghe đúng; cần nghe toàn bộ giọng thật, sửa nguồn phát âm rồi dựng lại nếu cần.
- Chưa xem liền toàn bộ bản xuất với âm thanh, chưa hoàn tất QA độc lập. Stage vẫn `production`; `qa: pending`. Không chuyển publish-ready trước gate.
