# 07 — Quy trình kiểm chứng (fact-check)

## Thứ bậc nguồn

| Hạng | Loại nguồn | Ví dụ | Dùng được cho |
|---|---|---|---|
| **A** | Nguồn gốc | Docs chính thức, RFC, spec, source code, changelog, paper peer-reviewed, NVD/advisory của vendor | Mọi khẳng định |
| **B** | Chuyên gia uy tín | Engineering blog của công ty công bố về chính hệ thống của họ, sách kinh điển, talk tại hội nghị lớn | Kiến trúc, case study, best practice |
| **C** | Cộng đồng | Stack Overflow, blog cá nhân, Reddit, Medium | Chỉ để **tìm hướng**, phải truy về A/B |
| **X** | Không dùng | Nội dung AI-generated không nguồn, video ngắn khác, "nghe nói" | — |

Số liệu / benchmark / CVE / thông tin sự cố bắt buộc nguồn hạng **A hoặc B**.

## Định dạng `research/sources.md`

```markdown
| ID | Hạng | Tiêu đề | URL | Truy cập | Hỗ trợ khẳng định |
|----|------|---------|-----|----------|-------------------|
| S1 | A | PostgreSQL 16 Docs — Indexes | https://... | 2026-10-26 | "B-tree là loại index mặc định" |
```

Agent phải **tự mở và đọc** nguồn trước khi ghi vào bảng. Không được ghi URL từ trí nhớ mà chưa truy cập.

## Quy trình fact-checker

1. Trích từng khẳng định trong script (lời đọc **và** text trên màn hình **và** code) thành danh sách đánh số.
2. Phân loại: `FACT` / `OPINION` / `EXPERIENCE` / `ASSUMPTION`.
3. Với mỗi `FACT`: đối chiếu nguồn → `verified` / `partially` / `unsupported` / `wrong`.
4. Với code: chạy được không? Đúng phiên bản? Output khớp lời nói? Lưu bằng chứng trong `research/code/`.
5. Kiểm tra đơn giản hoá: có biến thành sai không?
6. Kiểm tra hook & tiêu đề: có được nội dung chứng minh không?
7. Kiểm tra bảo mật/PII/ẩn danh (checklist dưới).
8. Ghi `fact-check.md` và cập nhật `status.yaml`.

Mức độ lỗi: **blocker** (sai sự thật, lộ thông tin, nội dung tấn công nguy hiểm) · **major** (gây hiểu lầm, thiếu nguồn cho số liệu) · **minor** (diễn đạt, thuật ngữ).

## Ẩn danh hoá

Cho mọi nội dung `EXPERIENCE` / `EXP`:

- [ ] Không tên người, công ty, khách hàng, sản phẩm nội bộ, dự án nội bộ.
- [ ] Không tên miền, IP, tên service/repo, tên bảng DB nội bộ.
- [ ] Thời gian làm mờ ("vài năm trước", không ghi ngày cụ thể).
- [ ] Quy mô làm tròn/khái quát ("vài triệu request mỗi ngày"), không lộ số liệu kinh doanh.
- [ ] Không ảnh chụp màn hình thật (dashboard, Slack, Jira, code) — dựng lại bằng mock.
- [ ] Không thể ghép các chi tiết lại để đoán ra công ty/người (kiểm tra tổ hợp, không chỉ từng chi tiết).
- [ ] Không vi phạm NDA hay chính sách công ty (con người xác nhận).
- [ ] Chi tiết thay đổi **không làm sai bài học kỹ thuật**; nếu có chi tiết dựng thêm để kể chuyện → ghi "câu chuyện đã được thay đổi chi tiết".

## Nội dung bảo mật — kiểm tra thêm

- [ ] Có phần phòng thủ / khắc phục rõ ràng.
- [ ] Không có exploit/payload chạy được nhắm vào phần mềm thật chưa vá.
- [ ] CVE nhắc tới: mã đúng, mô tả khớp NVD/advisory, đã có bản vá công bố.
- [ ] Demo chỉ trên môi trường lab/giả lập, địa chỉ dành cho tài liệu.
