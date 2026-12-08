# Notes — IT-11 Process và Thread

Thư viện research: topic `process-thread` chưa có; không tập nào trước có nguồn liên quan (đã grep catalog). Toàn bộ nguồn mới, mở và đọc ngày 2026-12-08.

## Khẳng định đã kiểm chứng (dùng được)
1. **Process = chương trình đang chạy**; chương trình trên đĩa chỉ là dãy lệnh "lifeless". Process có address space, registers là một phần trạng thái. [S6]
2. **Process có bộ nhớ riêng, ghi của bên này không ảnh hưởng bên kia.** Trên Linux, fork(): cha và con "run in separate memory spaces", ghi bộ nhớ không ảnh hưởng nhau. [S2] Hệ điều hành cố cách ly process: "one can fail without affecting the other". [S8] Ngoại lệ: process có thể chủ động chia sẻ vùng nhớ qua POSIX shared memory. [S4]
3. **Thread cùng process chung global memory (data + heap), mỗi thread có stack riêng.** [S1][S7] Mỗi thread có bộ thanh ghi riêng và program counter riêng. [S7] Thread cũng chung open file descriptors, process ID, signal disposition. [S1]
4. **Trên Linux, thread thực chất là tác vụ tạo với cờ chia sẻ bộ nhớ (CLONE_VM)**: hai bên "run in the same memory space". [S3] (Chỉ nói nếu cần; không bắt buộc.)
5. **Chia sẻ rẻ vì cùng address space**; OSTEP: "threads share an address space and thus make it easy to share data"; còn tác vụ tách biệt, ít chia sẻ thì process hợp hơn. [S7]
6. **Cái giá: race condition.** Hai thread cùng tăng một biến chung có thể cho kết quả sai, khác nhau giữa các lần chạy, vì phụ thuộc thời điểm chuyển ngữ cảnh. Vùng code đó gọi là critical section, cần mutual exclusion. [S7] Ví dụ OSTEP: counter bắt đầu 50, hai thread cùng chạy, kết quả 51 thay vì 52 (Figure 26.7).
7. **Lỗi truy cập bộ nhớ trong một thread -> SIGSEGV nhắm đúng thread đó, nhưng hành động mặc định của tín hiệu là kết thúc cả process (dump core).** [S5][S1: disposition là process-wide] Ghép S1+S5 là suy luận hợp lý, nhưng đã có trong tài liệu: disposition là thuộc tính process-wide, và default action là "terminate the process".
8. **Demo Python** (`code/share_demo.py`): thread sửa dict toàn cục -> hiện 1; process con sửa -> cha vẫn 1. Đã chạy, output trong `code/output.txt`. [S9]

## Sắc thái
- "Cách ly" ≠ tuyệt đối: process vẫn tương tác qua shared memory, file, pipe, socket (IPC). Brief đã có "trừ khi dùng IPC/shared memory".
- Sau fork, hai bên khởi đầu cùng nội dung bộ nhớ, rồi tách; Linux dùng copy-on-write [S2]. Đừng nói "fork copy toàn bộ ngay".
- Thread chung heap/dữ liệu toàn cục nhưng **không** chung stack: biến cục bộ riêng mỗi thread (về nguyên tắc, vì stack nằm trong cùng address space nên thread khác vẫn có thể truy cập nếu có con trỏ; OSTEP chỉ nói "one per thread". Tránh nói "không thể truy cập").
- Nói "thường"/"trên Linux" khi nêu cơ chế (fork, clone, SIGSEGV); POSIX là chuẩn chung (S1), nhưng chi tiết Windows/macOS không có nguồn trong tập này.
- Race condition cần có **ghi** vào dữ liệu chung; chỉ đọc chung thì không sao (suy luận từ định nghĩa critical section: truy cập biến chung; chưa có trích dẫn trực tiếp, nên chỉ dùng "dễ đụng nhau", không khẳng định chi tiết).
- Demo Python không minh hoạ race (GIL, ngoài phạm vi); không nói đó là bằng chứng race.

## Không được nói
- Không GIL, coroutine, scheduler, context switch cost (IT-14), mutex/semaphore chi tiết (IT-16).
- Không "thread nhanh hơn process N lần", không con số thời gian/bộ nhớ.
- Không "crash một thread luôn làm sập cả process" tuyệt đối; không "crash một process không bao giờ ảnh hưởng process khác".
- Không "thread nhẹ hơn nên luôn tốt hơn"; OSTEP nêu process hợp hơn khi ít cần chia sẻ [S7].
- Không nói chung "mỗi trình duyệt tab là một process" (không có nguồn trong tập này).
- Ví dụ mở đầu: chỉ dùng ví dụ giả định (ghi rõ trên hình) hoặc bộ đếm OSTEP; không bịa postmortem.

## Gợi ý mở đầu (có nguồn)
Hai thread cùng cộng 1 vào biến đếm đang là 50: kỳ vọng 52, có thể ra 51 vì cả hai đọc 50 trước khi ghi (OSTEP Fig 26.7) [S7]. Ghi trên hình: "Ví dụ minh hoạ theo OSTEP".

## Không tìm được nguồn
Xem cuối `sources.md`.
