# Notes — IT-14 Context Switching có tốn chi phí?

Không có code cho tập này. Phiên bản: OSTEP v1.10; Linux kernel docs bản "latest" truy cập 2026-12-08. Không nêu tên thuật toán lập lịch (brief cấm).

## Khẳng định đã kiểm chứng (dùng được)

| # | Khẳng định (cách nói an toàn) | Nguồn | Trạng thái |
|---|---|---|---|
| K1 | Khi đổi sang luồng/tiến trình khác, OS lưu thanh ghi (gồm PC, con trỏ stack) của cái cũ và nạp của cái mới. | S1, S3 | verified |
| K2 | Chi phí trực tiếp: là công việc của OS (S4 định nghĩa: thời gian lưu trạng thái cái này, nạp cái kia). Trong lúc đó CPU không chạy code người dùng. | S1, S4 | verified; vế sau là suy ra hiển nhiên |
| K3 | Chi phí gián tiếp: cache còn dữ liệu của luồng cũ, luồng mới có thể phải nạp lại từ bộ nhớ (cache miss). lmbench: nếu tổng working set lớn hơn cache thì mỗi lần chuyển kèm cache miss. | S4 | verified, định tính |
| K3b | TLB: bản dịch địa chỉ chỉ đúng cho tiến trình đang chạy; đổi tiến trình thì một cách xử lý là flush TLB; một số phần cứng có ASID để giữ lại. | S2 | verified |
| K4 | Thread cùng process: không đổi address space, không cần đổi page table, nên bớt việc so với chuyển giữa process. Nói "thường nhẹ hơn", không nói bao nhiêu lần. | S3, S2 | verified |
| K5 | Chi phí phụ thuộc phần cứng và đổi nhiều theo thời gian. S1 nêu 1996 khoảng 6 µs, máy hiện đại "sub-microsecond" (đo bằng lmbench). Khuyến nghị KHÔNG đưa số lên video; nếu cần chỉ nói "phụ thuộc phần cứng". | S1 | verified, hạn chế dùng |
| K6 | Đo context switch khó: phải ghim 2 tiến trình vào cùng CPU; phép đo tối thiểu có thể gây hiểu lầm vì bỏ qua cache. | S1, S4 | verified |
| K7 | Kernel Linux chủ ý tránh chuyển quá dày để khỏi "trash the cache". | S5 | verified, minh hoạ định tính |

## Khẳng định 5 của brief (quá nhiều luồng runnable so với lõi)

- Cơ sở: hai luồng trên một CPU thì phải context switch (S3); thực tế nhiều tiến trình hoạt động với working set lớn nên kèm cache miss (S4).
- Trạng thái: partially. Không nguồn nào nói nguyên câu "luồng quá nhiều thì tốn thêm thời gian chuyển"; đây là suy luận trực tiếp từ S3 + S4. Dùng được nếu nói "nhiều luồng chạy được hơn số lõi thì CPU phải chuyển qua lại nhiều hơn, mỗi lần đều có chi phí", không nêu mức độ. Fact-checker nên ghi là suy luận có cơ sở.

## Sắc thái cần giữ

- Không phải "luôn đắt": chỉ là "không tự động nhanh hơn". Chi phí phụ thuộc phần cứng, OS, khối lượng công việc (S1).
- Chi phí cache phụ thuộc working set so với kích thước cache; nếu vừa cache thì context switch gần như không kèm cache miss (S4).
- Không phải CPU nào cũng flush TLB mỗi lần (ASID, S2).
- "Luồng" ở đây là luồng cấp OS; green thread/goroutine/async chuyển ở user space, ngoài phạm vi nguồn; nếu nhắc phải ghi không bàn.
- Chỉ chắc những gì S1 nêu về Linux (lmbench, sched_setaffinity). Chi tiết cài đặt switch_mm/PCID của Linux chưa kiểm chứng.

## Ví dụ mở đầu

- Không tìm được postmortem công khai đủ tin cậy. Đề nghị ví dụ GIẢ ĐỊNH ghi rõ "ví dụ minh hoạ" trên hình: một máy 4 lõi, 4 luồng tính toán so với 40 luồng tính toán; không kèm số thời gian/hiệu năng. Hoặc ẩn dụ đọc sách bị ngắt, ghi rõ là ẩn dụ.

## Không được nói

- Bất kỳ con số micro-giây, "% chậm hơn", "nhanh hơn N lần" cho máy hiện đại.
- "Thread switch rẻ hơn process switch X lần".
- "Context switch luôn flush cache" (sai; S4 nói là cache miss khi working set vượt cache).
- "Luôn flush TLB" (sai nếu có ASID, S2).
- "Nhiều thread luôn làm chương trình chậm đi".
- Tên/chi tiết thuật toán lập lịch (CFS/EEVDF...).
- Khẳng định về Windows/macOS cụ thể.

## Không tìm được nguồn (phải bỏ khỏi script)

- Số độ trễ context switch hiện đại cho một máy/OS cụ thể.
- Tỷ lệ thread switch rẻ hơn process switch.
- Li, Ding, Shen, "Quantifying the Cost of Context Switch" (ExpCS 2007): tồn tại nhưng không đọc được nội dung (403), không dùng.
- "Chuyển luồng khi chờ I/O là có lợi": chưa trích được đoạn nguồn.
- Postmortem/case study công khai về quá nhiều thread gây chậm.
