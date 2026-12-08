# Sources — 2026-102-it11-process-va-thread-khac-nhau-the-nao

Truy cập tất cả: 2026-12-08. Phiên bản: Linux man-pages 6.19 (trang man7.org); OSTEP bản online (pages.cs.wisc.edu/~remzi/OSTEP, © 2008–23). Python 3.9.6 cho code demo.

| ID | Hạng | Tiêu đề | URL | Truy cập | Hỗ trợ khẳng định |
|----|------|---------|-----|----------|-------------------|
| S1 | A | Linux man-pages 6.19 — pthreads(7) (trang 2026-02-08) | https://man7.org/linux/man-pages/man7/pthreads.7.html | 2026-12-08 | K2: thread chung global memory, mỗi thread có stack riêng; K3: signal disposition là thuộc tính process-wide |
| S2 | A | Linux man-pages 6.19 — fork(2) (trang 2026-06-05) | https://man7.org/linux/man-pages/man2/fork.2.html | 2026-12-08 | K1: process cha/con chạy trong memory space riêng |
| S3 | A | Linux man-pages 6.19 — clone(2) | https://man7.org/linux/man-pages/man2/clone.2.html | 2026-12-08 | K2: với CLONE_VM, hai bên chạy cùng memory space (cơ chế Linux) |
| S4 | A | Linux man-pages 6.19 — shm_overview(7) (trang 2025-05-17) | https://man7.org/linux/man-pages/man7/shm_overview.7.html | 2026-12-08 | K1: POSIX shared memory cho phép process chia sẻ vùng nhớ |
| S5 | A | Linux man-pages 6.19 — signal(7) (trang 2026-02-08) | https://man7.org/linux/man-pages/man7/signal.7.html | 2026-12-08 | K3: SIGSEGV do truy cập bộ nhớ sai gửi tới đúng thread gây ra; hành động mặc định "terminate the process and dump core" |
| S6 | B | OSTEP — ch.4 The Abstraction: The Process (Arpaci-Dusseau) | https://pages.cs.wisc.edu/~remzi/OSTEP/cpu-intro.pdf | 2026-12-08 | K1: định nghĩa process, address space, registers |
| S7 | B | OSTEP — ch.26 Concurrency: An Introduction | https://pages.cs.wisc.edu/~remzi/OSTEP/threads-intro.pdf | 2026-12-08 | K2, K4: thread chung address space, stack/register riêng; race condition |
| S8 | B | OSTEP — ch.13 The Abstraction: Address Spaces (vm-intro.pdf) | https://pages.cs.wisc.edu/~remzi/OSTEP/vm-intro.pdf | 2026-12-08 | K1, K3: nguyên lý isolation giữa process |
| S9 | A | Code demo `research/code/share_demo.py` (tự chạy, Python 3.9.6, macOS arm64) | — | 2026-12-08 | Minh hoạ K1/K2 (output.txt) |

## Trích dẫn nguyên văn

- **S1** "A single process can contain multiple threads, all of which are executing the same program. These threads share the same global memory (data and heap segments), but each thread has its own stack (automatic variables)." Cũng: danh sách thuộc tính process-wide gồm "process ID", "open file descriptors", "signal dispositions"; thuộc tính riêng mỗi thread gồm "thread ID", "signal mask", "the errno variable" ("As well as the stack, POSIX.1 specifies that various other attributes are distinct for each thread").
- **S2** "The child process and the parent process run in separate memory spaces. At the time of fork() both memory spaces have the same content. Memory writes, file mappings (mmap(2)), and unmappings (munmap(2)) performed by one of the processes do not affect the other." Notes: "Under Linux, fork() is implemented using copy-on-write pages".
- **S3** "If CLONE_VM is set, the calling process and the child process run in the same memory space. In particular, memory writes performed by the calling process or by the child process are also visible in the other process."
- **S4** "The POSIX shared memory API allows processes to communicate information by sharing a region of memory."
- **S5** "A thread-directed signal is one that is targeted at a specific thread. A signal may be thread-directed because it was generated as a consequence of executing a specific machine-language instruction that triggered a hardware exception (e.g., SIGSEGV for an invalid memory access, or SIGFPE for a math error)". "Core   Default action is to terminate the process and dump core". Bảng: "SIGSEGV      P1990      Core    Invalid memory reference".
- **S6** "The definition of a process, informally, is quite simple: it is a running program." "The program itself is a lifeless thing: it just sits there on the disk". Machine state: "the memory that the process can address (called its address space) is part of the process", cùng "registers".
- **S7** "each thread is very much like a separate process, except for one difference: they share the same address space and thus can access the same data." "Each thread has its own private set of registers it uses for computation". "Instead of a single stack in the address space, there will be one per thread." "threads share an address space and thus make it easy to share data". "Processes are a more sound choice for logically separate tasks where little sharing of data structures in memory is needed." Về race: "what we have demonstrated here is called a race condition (or, more specifically, a data race): the results depend on the timing of the code's execution." "we may get a different result each time" ... "A critical section is a piece of code that accesses a shared variable ... and must not be concurrently executed by more than one thread." "mutual exclusion".
- **S8** "Operating systems strive to isolate processes from each other and in this way prevent one from harming the other." "If two entities are properly isolated from one another, this implies that one can fail without affecting the other." "it should not be able to access or affect in any way the memory contents of any other process or the OS itself".

## Không tìm được nguồn (phải bỏ khỏi script)
- Số liệu "thread nhẹ hơn process X lần", thời gian tạo thread/process, kích thước stack mặc định cụ thể làm số chung: không dùng. (pthread_create(3) nêu 8 MB là mặc định trên Linux phụ thuộc RLIMIT_STACK; cũng không cần trong video.)
- Mọi khẳng định "crash một process không bao giờ ảnh hưởng process khác": không có nguồn tuyệt đối. Chỉ nói "được cách ly bộ nhớ" (S2, S8); process vẫn có thể ảnh hưởng nhau qua file, shared memory, IPC.
- "Thread ghi đè bộ nhớ thì chắc chắn làm crash cả process": không có nguồn; chỉ nói "có thể" (hậu quả không xác định/nhiều khi lỗi âm thầm). Nguồn chỉ xác nhận: lỗi truy cập bộ nhớ phát SIGSEGV và hành động mặc định kết thúc cả process (S5).
- Ví dụ thực tế công khai (postmortem) về lỗi do thread chia sẻ dữ liệu: chưa tìm/đọc được nguồn hạng A/B. Hook dùng ví dụ giả định (ghi rõ trên hình) hoặc bộ đếm OSTEP S7 (counter 50 -> 51 thay vì 52).
