# Research notes — Virtual Memory hoạt động thế nào? (IT-13)

Ngày: 2026-12-08. Nguồn: xem `sources.md`.

## Ví dụ mở đầu (thực tế, kiểm chứng được)
- Trong Python/mọi ngôn ngữ, in địa chỉ một biến ra thì đó là địa chỉ ảo: "when you print out an address in a program, it's a virtual one, an illusion of how things are laid out in memory" (OSTEP ch.13 [S1]; nguyên văn: "if you print out an address in a program, it's a virtual one, an illusion of how things are laid out in memory; only the OS (and the hardware) knows the real truth."). Hai process chạy cùng chương trình có thể in cùng địa chỉ ảo nhưng dữ liệu khác nhau (ý này theo [S1][S2]: mỗi process một page table khác nhau). Không cần chạy máy nào cụ thể.
- Ví dụ giả định (ghi rõ trên hình): "Process A và B cùng dùng địa chỉ ảo 0x1000 nhưng trỏ tới hai khung RAM khác nhau".

## Khẳng định đã kiểm chứng

| # | Khẳng định brief | Trạng thái | Nguồn | Cách nói an toàn |
|---|---|---|---|---|
| 1 | Địa chỉ ảo dịch sang vật lý qua page table, theo đơn vị trang | Dùng được | S2, S6, S8 | "Bộ nhớ được chia thành các trang; bảng trang ghi trang ảo nào nằm ở khung vật lý nào. Phần offset trong trang giữ nguyên." Page table là cấu trúc riêng của mỗi process [S2]. |
| 2 | Trang x86-64 thường 4 KiB | Dùng được, kèm "thường" | S7, S8, S6 | "Trên x86-64 thường là 4 KiB." Intel: mỗi PTE ở 4-level paging ánh xạ trang 4 KByte [S8]. Kích thước trang phụ thuộc kiến trúc [S6]. |
| 3 | Không có trang trong RAM thì page fault; OS nạp trang | Dùng được, cần sắc thái | S4, S8 | Phần cứng thấy trang chưa có mặt (present bit / bit P = 0) rồi chuyển quyền cho OS; OS tìm khung trống, đọc trang từ swap rồi chạy lại lệnh [S4][S8]. Với trang cấp mới (anonymous), "cấp mới" có thể không cần đọc đĩa: ru_minflt vs ru_majflt [S10]; MAP_ANONYMOUS khởi tạo 0 [S11]. |
| 4a | Cách ly giữa process | Dùng được | S1, S6 | [S1] "protect programs from one another"; [S6] bảo vệ và chia sẻ có kiểm soát. |
| 4b | Tổng bộ nhớ ảo có thể vượt RAM nhờ swap | Dùng được | S4, S6 | [S4] swap space cho phép ảo hoá bộ nhớ lớn hơn RAM; [S6] demand paging: chỉ giữ phần cần trong RAM. |
| 4c | Swap nhiều gây chậm rõ rệt (thrashing), định tính | Dùng được, chỉ định tính | S4, S5 | [S5] thrashing = liên tục paging khi nhu cầu vượt RAM; [S4] truy cập đĩa chậm. Không nêu con số. |
| 5 | TLB là cache cho việc dịch địa chỉ | Dùng được | S3, S6 | "TLB là bộ nhớ đệm trong CPU (MMU) lưu các bản dịch gần đây, tránh phải tra bảng trang mỗi lần." |

## Sắc thái / hiểu lầm cần tránh
1. Page fault không có nghĩa là lỗi/chương trình sai. Truy cập hợp lệ vào trang chưa nằm trong RAM cũng gây fault; OS xử lý và chạy lại lệnh. Chỉ truy cập không hợp lệ mới thường bị kết thúc process (segfault) [S4]. OSTEP còn nói đáng ra phải gọi là "page miss" [S4]. Từ "fault" ở đây là cơ chế (exception), không phải bug.
2. Không phải page fault nào cũng đọc đĩa: có fault nhẹ (không I/O) và fault nặng (có I/O) [S10]. Nói "nạp từ swap hoặc cấp trang mới".
3. Địa chỉ ảo không phải "RAM giả hay ổ đĩa": là cách đánh địa chỉ riêng cho mỗi process; RAM vẫn là nơi dữ liệu nằm khi đang dùng.
4. Ảo hoá không đồng nghĩa luôn dùng swap. Swap chỉ khi RAM thiếu; phần lớn truy cập thường trúng trong RAM (không số liệu).
5. Kích thước trang: x86-64 "thường" 4 KiB, nhưng không phổ quát. Máy đo của tập này là arm64 macOS: 16 KiB (kết quả code, không phải nguồn bên ngoài). Linux còn hỗ trợ huge page [S6][S7], nhưng brief cấm đi vào huge page, chỉ cần tránh nói "luôn".
6. Page table trong thực tế là nhiều tầng (S6, S8). Brief không muốn đi sâu: nói "bảng trang" chung chung và không vẽ thành bảng phẳng một tầng như thật. Ví dụ đơn giản kiểu OSTEP (bảng 1 tầng) chỉ là mô hình; nếu có hình, ghi "mô hình đơn giản hoá".
7. Thuật ngữ OSTEP: VPN/PFN (virtual page number / page frame number); "frame" = khung RAM vật lý [S2].
8. MMU và OS chia việc: phần cứng dịch từng truy cập (TLB/bảng trang), OS lập bảng và xử lý fault [S2][S3][S4]. Đừng nói "OS dịch từng địa chỉ".
9. Intel dùng thuật ngữ "linear address"; với x86-64 ở chế độ thường, nó coi như địa chỉ ảo mà chương trình thấy. Trong video dùng "địa chỉ ảo" cho dễ hiểu (đơn giản hoá được chấp nhận, ghi chú nếu bị hỏi) [S8].

## Không được nói
- Mọi số về độ trễ/tốc độ/"chậm gấp N lần", tỷ lệ TLB hit, dung lượng swap khuyến nghị.
- "Mọi hệ điều hành/CPU dùng trang 4 KiB" hoặc "luôn 4 KiB".
- "Page fault = lỗi chương trình" hoặc "page fault luôn đọc đĩa".
- "Swap = RAM mở rộng nhanh như RAM", "thêm swap thì máy nhanh hơn".
- Chi tiết riêng Windows/macOS (pagefile, nén bộ nhớ): không có nguồn đã đọc.
- Page table nhiều tầng, NUMA, huge page (brief cấm đi sâu).
- Ví dụ Python in `id()` như địa chỉ vật lý/ảo chung: `id()` là chi tiết CPython, chưa có nguồn, bỏ.

## Không tìm được nguồn (loại)
- Con số độ trễ RAM/SSD/HDD, chi phí page fault, tỉ lệ TLB hit điển hình.
- "x86-64 mặc định luôn 4 KiB" (chỉ có nguồn cho "thường/mỗi PTE 4 KiB").
- Hành vi swap/pagefile trên Windows và macOS.
- Chưa chạy được code trên Linux x86-64 (chỉ có kết quả macOS arm64, 16 KiB).

## Gợi ý cấu trúc (cho scriptwriter, không bắt buộc)
Hook: hai chương trình in cùng địa chỉ mà không đè nhau (giả định, ghi rõ) -> mỗi process một không gian ảo [S1] -> chia trang + bảng trang [S2] -> page fault [S4] -> swap và thrashing định tính [S4][S5] -> (nếu còn thời lượng) TLB [S3].
