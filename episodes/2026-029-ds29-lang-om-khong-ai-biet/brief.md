# Brief — Làng ốm mà không ai biết

- **ID:** 2026-029-ds29-lang-om-khong-ai-biet
- **Series:** Chuyện làng Đình Sinh — tập 29/30
- **Pillar:** SYS
- **Format:** series (explainer dạng truyện ẩn dụ)
- **Level:** beginner
- **Primary language:** vi
- **Languages:** vi, en
- **Độ dài mục tiêu:** 80–90s

## Ý chính (1 câu)
> Sau khi xem, người xem hiểu: "mọi thứ còn chạy" không có nghĩa là hệ thống khoẻ; observability dựa trên metrics, logs, traces để hỏi được "hỏng ở đâu, vì sao", và cảnh báo nên bám vào triệu chứng người dùng thấy.

## Khán giả
Người không học IT lẫn kỹ sư mới vào nghề.

## Ví dụ thực tế mở đầu
Một sáng chợ chậm hẳn, nhưng đội tuần tra đi một vòng vẫn báo "mọi thứ ổn".

## Khẳng định dự kiến (cần researcher kiểm chứng)
1. Observability: hiểu hệ thống từ bên ngoài bằng cách đặt câu hỏi; cần instrument để phát ra traces, metrics, logs.
2. Metrics = số đo lúc chạy; logs = bản ghi sự kiện có thời điểm; traces = đường đi của một request qua nhiều service (span chung trace_id).
3. Bốn golden signals: latency, traffic, errors, saturation.
4. Cảnh báo (page) nên dựa vào triệu chứng người dùng bị ảnh hưởng; mỗi cảnh báo phải hành động được.
5. Health check nông chỉ biết process còn trả lời, chưa biết có phục vụ tốt không.

## Ngoài phạm vi
Công cụ cụ thể (Prometheus, Grafana…), SLO/error budget chi tiết, sampling.

## Ràng buộc
- Nội dung kinh nghiệm cần ẩn danh? không
- Nội dung bảo mật? không
- Series / tập liên quan: tập 2 (health check), 23 (cầu dao), 30
