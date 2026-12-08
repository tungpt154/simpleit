# Sources — 2026-104-it14-context-switching-co-ton-chi-phi

Ngày truy cập tất cả: 2026-12-08. Đã tải PDF/HTML về và trích văn bản (pdftotext) để đọc, không dựa trí nhớ.

| ID | Hạng | Tiêu đề | URL | Truy cập | Hỗ trợ khẳng định |
|----|------|---------|-----|----------|-------------------|
| S1 | A (sách giáo khoa kinh điển, tài liệu mở) | OSTEP, ch.6 "Mechanism: Limited Direct Execution" (Arpaci-Dusseau, v1.10) | https://pages.cs.wisc.edu/~remzi/OSTEP/cpu-mechanisms.pdf | 2026-12-08 | K1, K2 (lưu/nạp trạng thái); chi phí phụ thuộc phần cứng, đổi theo thời gian |
| S2 | A | OSTEP, ch.19 "Paging: Faster Translations (TLBs)", mục 19.5 | https://pages.cs.wisc.edu/~remzi/OSTEP/vm-tlbs.pdf | 2026-12-08 | K3b, K4 (đổi process: flush TLB hoặc dùng ASID) |
| S3 | A | OSTEP, ch.26 "Concurrency: An Introduction" | https://pages.cs.wisc.edu/~remzi/OSTEP/threads-intro.pdf | 2026-12-08 | K1, K4 (thread cùng address space, không đổi page table) |
| S4 | A (paper USENIX ATC 1996) | McVoy & Staelin, "lmbench: Portable Tools for Performance Analysis", mục 6.6 | https://www.usenix.org/legacy/publications/library/proceedings/sd96/full_papers/mcvoy.pdf | 2026-12-08 | K2, K3 (cache miss khi tổng working set lớn hơn cache), định nghĩa context switch time |
| S5 | A | Linux kernel docs, "CFS Scheduler" (bản "latest") | https://www.kernel.org/doc/html/latest/scheduler/sched-design-CFS.html | 2026-12-08 | K7: kernel tránh "over-schedule ... trash the cache" (định tính) |

## Trích dẫn nguyên văn

**S1 (OSTEP ch.6, mục "Saving and Restoring Context")**
- "A context switch is conceptually simple: all the OS has to do is save a few register values for the currently-executing process (onto its kernel stack, for example) and restore a few for the soon-to-be-executing process (from its kernel stack)."
- "the OS will execute some low-level assembly code to save the general purpose registers, PC, and the kernel stack pointer of the currently-running process, and then restore said registers, PC, and switch to the kernel stack for the soon-to-be-executing process."
- Aside "How Long Context Switches Take": "Results have improved quite a bit over time, roughly tracking processor performance. For example, in 1996 running Linux 1.3.37 on a 200-MHz P6 CPU, system calls took roughly 4 microseconds, and a context switch roughly 6 microseconds [MS96]. Modern systems perform almost an order of magnitude better, with sub-microsecond results on systems with 2- or 3-GHz processors."
- Cùng aside: "many OS operations are memory intensive, and memory bandwidth has not improved as dramatically as processor speed over time".
- Phần bài tập đo: "By ensuring both processes are on the same processor, you are making sure to measure the cost of the OS stopping one process and restoring another on the same CPU."

**S2 (OSTEP ch.19, mục 19.5)**
- "the TLB contains virtual-to-physical translations that are only valid for the currently running process; these translations are not meaningful for other processes."
- "One approach is to simply flush the TLB on context switches, thus emptying it before running the next process."
- "some hardware systems provide an address space identifier (ASID) field in the TLB."

**S3 (OSTEP ch.26)**
- "when switching from running one (T1) to running the other (T2), a context switch must take place. The context switch between threads is quite similar to the context switch between processes, as the register state of T1 must be saved and the register state of T2 restored before running T2."
- "There is one major difference, though, in the context switch we perform between threads as compared to processes: the address space remains the same (i.e., there is no need to switch which page table we are using)."

**S4 (lmbench, mục 6.6)**
- "Context switch time is defined here as the time needed to save the state of one process and restore the state of another process."
- "Typical context switch benchmarks measure just the minimal context switch time ... We feel that this is misleading because there are frequently more than two active processes, and they usually have a larger working set (cache footprint) than the benchmark processes."
- "If the total size of all of the benchmark processes is larger than the cache size, the cost of each context switch will include cache misses."

**S5 (kernel.org CFS)**
- "(plus a small amount of "granularity" distance relative to the leftmost task so that we do not over-schedule tasks and trash the cache)"

## Không tìm được nguồn (phải bỏ khỏi script)
- Số độ trễ context switch hiện đại cho một máy/OS cụ thể.
- Tỷ lệ thread switch rẻ hơn process switch.
- Bài Li, Ding, Shen "Quantifying the Cost of Context Switch" (ExpCS 2007, DOI 10.1145/1281700.1281702): tồn tại (metadata Crossref) nhưng không mở được nội dung (403), nên không dùng.
- Claim "chuyển sang luồng khác khi một luồng chờ I/O là có lợi": chưa trích được đoạn nguồn.
