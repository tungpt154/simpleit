# Thư viện research dùng chung

Nơi gom những gì đã research để các tập sau **dùng lại** thay vì tìm lại từ đầu. Áp dụng cho mọi series (Đình Sinh, 210 tập công nghệ, các tập lẻ).

| File | Nội dung | Ai cập nhật |
|---|---|---|
| [catalog.md](catalog.md) | Mọi nguồn trong `episodes/*/research/sources.md`, gộp theo URL, trỏ về tập gốc | **Tự sinh**: `python3 scripts/research-catalog.py` |
| [topic-map.md](topic-map.md) | 210 tập của backlog → topic → research có sẵn → trạng thái | Researcher, sau mỗi tập |
| `topics/<topic>.md` | Kiến thức đã kiểm chứng của một chủ đề: khẳng định + nguồn + sắc thái + điều **không** được nói | Researcher; fact-checker xác nhận |
| [topics/_template.md](topics/_template.md) | Mẫu cho file topic | — |

## Quy trình

**Trước khi research một tập**
1. Tìm topic của tập trong `topic-map.md`. Mở `topics/<topic>.md` nếu đã có.
2. Tìm theo từ khoá trong `catalog.md` (vd. `grep -i "rfc 9110" research-library/catalog.md`). Mở bảng nguồn của tập gốc để đọc trích dẫn nguyên văn.
3. Chỉ research thêm phần mà tập mới cần nhưng chưa có.

**Sau khi tập qua FACT-CHECK GATE**
1. Tạo hoặc bổ sung `topics/<topic>.md`, chỉ với khẳng định **đã qua fact-check**.
2. Đổi trạng thái của tập thành `●` trong `topic-map.md`.
3. Chạy `python3 scripts/research-catalog.py`.

## Quy tắc dùng lại

1. **Dùng lại nguồn không có nghĩa là bỏ qua bước kiểm chứng.** Khẳng định mới phải được đối chiếu với đúng đoạn trong nguồn. Fact-checker vẫn kiểm tra như bình thường.
2. **Tài liệu cố định** (RFC, bài báo khoa học, chuẩn đã ban hành có số phiên bản): dùng lại được, không cần mở lại trang.
3. **Tài liệu sống** (docs của sản phẩm, trang cloud, OWASP cheat sheet, trang giá, docs của API AI): truy cập lần cuối **quá 3 tháng**, hoặc khẳng định phụ thuộc phiên bản, thì phải mở lại. Cập nhật ngày truy cập trong `sources.md` của tập mới. Riêng nhóm AI thay đổi rất nhanh, nên **luôn mở lại**.
4. Nguồn được **chép** sang `research/sources.md` của tập mới với ID riêng của tập đó (S1, S2…). Ghi thêm "(dùng lại từ ds31 S1)". Script và fact-check chỉ tham chiếu nguồn trong tập của mình.
5. Mục "Không được nói" của topic là ràng buộc: muốn dùng một khẳng định từng bị bác thì phải có nguồn mới và ghi rõ lý do.
6. Không đưa vào thư viện thông tin bí mật, PII hay chuyện nội bộ chưa ẩn danh hoá (luật 7–8 của `CLAUDE.md`).

## Research của series Đình Sinh

Research của 60 tập Đình Sinh dùng ẩn dụ làng, nhưng **nguồn** là tài liệu kỹ thuật thật (RFC, NIST, docs của cloud…). Nguồn dùng lại được. Khẳng định thì phải viết lại theo ngữ cảnh kỹ thuật trực tiếp. Mục `## Không tìm được nguồn` trong từng `sources.md` cũng đáng đọc, vì nó ghi những cách nói từng bị bác.
