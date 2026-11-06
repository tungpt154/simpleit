# QA độc lập — Tập 39

Ngày: 2026-11-06. Reviewer độc lập với người dựng. **Đang kiểm bản dựng; chưa có kết luận MP4 cuối.**

## Preflight
- Nội dung 15 beat (14 script + outro) trong content.json; ghép 37 cue cho từng beat khớp nguyên văn nguồn VO. Cue ngắn nhất 1.20s; chưa xác nhận đồng bộ audio cuối vì VO đang tạo lại.
- Đã đọc script v2.2, code hình/chữ, điều kiện multi-master loại bất đồng bộ, LWW giữ 7 mất khoản vay 2, gộp theo lịch sử 10 − 3 + 2 = 9. Không thấy sai lệch số hay chiều lệch giờ trong code.
- Đã xem still 1080×1920 tại 2s, 15s, 30s, 39s, 60s, 75s. Mẫu này có khung/sổ/nhân vật/đường ngập/sơ đồ khép kín, chữ dễ đọc. Cần kiểm lại file cuối và đủ các beat/chuyển cảnh.
- Asset licenses và credits có nguồn/giấy phép font, đàn tranh, log drum và TTS. publish.md có đủ hai dòng hư cấu/TTS và ít nhất một link hạng A cho mỗi nền tảng.

## Phát hiện gửi producer trước render
| ID | Mức độ | Vị trí | Phát hiện | Trạng thái |
|---|---|---|---|---|
| Q1 | major | Beat2, artLabels y1235 | Chữ “ghi trước, báo nhau sau” nằm đúng đường ground y1235; checker bỏ qua nền nên không phát hiện. Dời nhãn hoặc bỏ ground riêng beat2. | Đã báo, chờ bản sửa |
| Q2 | minor | Hầu hết title plaques | Cỡ48px thấp hơn64px quy định tiêu đề docs04. Chữ vẫn đọc được trên still. | Đã báo |
| Q3 | minor | Beat13 | Câu kết17 âm tiết / ~4s hơi ngắn hơn tham khảo0.3s/từ (~5.1s). | Đã báo |

## Chưa xác nhận
- Chưa nghe bằng tai toàn bộ VO/mix; ASR không thay thế mục này. Các thuật ngữ mới trong pronunciation.tsv còn ear?.
- Chưa có MP4 cuối để đo ffprobe, loudness/true peak, blackdetect và xem chuỗi frame đầu–giữa–cuối, chuyển cảnh.
- Không đánh dấu QA passed chỉ dựa trên code, ASR hoặc contact sheet.

## Bản sửa theo người dùng 2026-11-06
Đã bỏ đường nền nhịp 2 và tăng tiêu đề lên 64px. Hai ô nhịp 2 đổi thành Xóm Chợ · 10 quan / Xóm Chài · 10 quan; bỏ nhãn rời. Bản xuất cần QA độc lập cuối và nghe toàn bộ VO; reviewer không hoàn tất do giới hạn credits. Không đánh dấu passed.

2026-11-06: theo người dùng, nhãn trái nhịp 3 đổi Đình Sinh → xóm Chợ; VO giữ nguyên.
