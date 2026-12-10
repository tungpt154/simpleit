# Brief — Virtual Memory hoạt động thế nào?

- **ID:** 2026-103-it13-virtual-memory-hoat-dong-the-nao
- **Series / tập:** IT-13 (chuỗi 210 tập — `backlog/ke_hoach_210_video_cong_nghe.md`)
- **Pillar:** IT
- **Format:** explainer
- **Level:** beginner → intermediate
- **Primary language:** vi (chỉ bản vi)
- **Độ dài mục tiêu:** 60–85 s lời đọc (tổng cả outro ≤ 88 s, tối đa tuyệt đối 100 s)
- **Giọng đọc:** VieNeu v3 Turbo, Hải Đăng
- **Style dự kiến (Lemo-Opuscar):** blueprint (khác style của các tập láng giềng; motion-producer được đổi nếu STYLE.md không hợp, phải ghi lý do)
- **Topic trong thư viện research:** virtual-memory (chưa có research; tạo topic sau khi qua fact-check)

## Ý chính (1 câu)
> Mỗi process thấy một không gian địa chỉ ảo riêng; hệ điều hành cùng phần cứng (MMU) ánh xạ địa chỉ ảo sang RAM vật lý theo từng trang, nhờ đó cách ly process và có thể đẩy trang ít dùng ra đĩa.

## Khán giả
Kỹ sư phần mềm mới vào nghề và người quan tâm công nghệ; đã dùng máy tính nhiều nhưng chưa biết hệ điều hành làm gì bên dưới.

## Khẳng định dự kiến (researcher PHẢI kiểm chứng, bỏ cái không có nguồn)
1. Địa chỉ ảo được dịch sang địa chỉ vật lý qua bảng trang (page table), theo đơn vị trang.
2. Kích thước trang phổ biến trên x86-64 là 4 KiB (nêu 'thường').
3. Không có trang trong RAM → page fault; hệ điều hành nạp trang (từ đĩa/swap hoặc cấp mới).
4. Virtual memory giúp cách ly giữa process và cho phép tổng bộ nhớ ảo vượt RAM, nhưng swap nhiều làm chậm rõ rệt (thrashing) — chỉ nói định tính.
5. TLB là cache cho việc dịch địa chỉ (chỉ nhắc nếu đủ thời lượng).

## Ràng buộc
- Hệ điều hành/ngôn ngữ cụ thể chỉ nêu khi có nguồn; nói rõ "thường" / "trên Linux" khi không phổ quát. Không số liệu benchmark/độ trễ nếu không có nguồn; ví dụ giả định phải ghi rõ trên hình.
- Code trên màn hình (nếu có) là Python 3, chạy được, lưu ở `research/code/`.
- Không nội dung bảo mật, không cần ẩn danh hoá.
- Không đi vào page table nhiều tầng, NUMA, huge page. Tập liên quan: IT-12, IT-14.
