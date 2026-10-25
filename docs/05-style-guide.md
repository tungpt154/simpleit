# 05 — Style guide

## Giọng văn

- **Người anh/chị đi trước nói chuyện với đồng nghiệp**: thân thiện, thẳng, không giảng bài, không khoe chữ.
- Xưng hô tiếng Việt mặc định: "mình" – "bạn". Tiếng Anh: "I/we" – "you".
- Câu ngắn (≤ 15–18 từ khi đọc). Mỗi câu một ý.
- Động từ chủ động, cụ thể: "cache giữ kết quả để lần sau khỏi tính lại" thay vì "cache được sử dụng nhằm tối ưu hoá hiệu năng".
- Thừa nhận giới hạn: "cách này không phải lúc nào cũng đúng", "tuỳ hệ thống".

## Cấu trúc script chuẩn (60s)

| Thời điểm | Beat | Mục tiêu |
|---|---|---|
| 0–3s | **Hook** | Một câu hỏi/tình huống cụ thể. Hook bằng hình + chữ, không chỉ lời. |
| 3–10s | **Context** | Vì sao người xem nên quan tâm. |
| 10–45s | **Core** | Giải thích bằng ví dụ / visual, tối đa 3 bước. |
| 45–55s | **Takeaway** | Một câu người xem nhớ được và dùng được. |
| 55–60s | **Close** | CTA nhẹ (câu hỏi gợi comment, hoặc "phần 2"). Không xin like/follow quá lố. |

Tốc độ đọc tham khảo (ước lượng nội bộ, hãy hiệu chỉnh bằng giọng đọc thật): tiếng Việt đếm theo **âm tiết**, ~210–240 âm tiết/phút; tiếng Anh ~140–160 từ/phút. Ví dụ 60s ≈ 210–240 âm tiết (vi) hoặc ≈ 140–160 từ (en). Viết xong hãy đọc to và bấm giờ.

## Thuật ngữ

- Giữ thuật ngữ tiếng Anh phổ biến trong ngành (cache, database, API, deploy); giải thích tiếng Việt lần đầu xuất hiện.
- Không dịch gượng ("bộ nhớ đệm" có thể dùng; "giao diện lập trình ứng dụng" thì không cần).
- Danh sách chuẩn: `docs/glossary.md`. Gặp thuật ngữ mới → thêm vào glossary.

## Visual

- Tối giản: 1 ý / 1 khung. Ưu tiên sơ đồ, animation trạng thái, code highlight hơn stock footage.
- Bảng màu, font, logo: `brand/` (tokens trong `brand/tokens.json`).
- Code trên màn hình: theme tối, font monospace, highlight dòng đang nói, **không** hiển thị secrets dù là giả nếu trông giống thật.
- Sơ đồ kiến trúc: nhãn ngắn, mũi tên có hướng, không quá 6 khối mỗi khung.
- Mỗi số liệu trên màn hình có chú thích nguồn nhỏ (vd. "Nguồn: PostgreSQL docs").

## Âm thanh

- Lời đọc rõ, nhạc nền thấp hơn lời rõ rệt (ducking), không dùng nhạc có lời khi đang giải thích.
- Chỉ dùng nhạc/SFX có license phù hợp cho cả 3 nền tảng; ghi vào `assets/LICENSES.md`.

## Phụ đề

- Burned-in, tối đa 2 dòng, ~32–42 ký tự/dòng.
- Thuật ngữ trong phụ đề viết đúng chính tả gốc (`PostgreSQL`, `JavaScript`, `Kubernetes`).
- Code/identifier trong phụ đề dùng font monospace hoặc highlight.

## Kết thúc video

Nếu có nội dung giả định, đơn giản hoá đáng kể, hoặc AI-generated visual/voice → thêm ghi chú ngắn trên màn hình hoặc trong caption (xem `docs/04-platform-specs.md` về nhãn AI).
