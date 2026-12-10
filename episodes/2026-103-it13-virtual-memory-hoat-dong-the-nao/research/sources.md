# Sources — 2026-103-it13-virtual-memory-hoat-dong-the-nao

Tất cả nguồn đã được mở và đọc ngày 2026-12-08. Chưa có research trong thư viện cho topic `virtual-memory`, nên toàn bộ nghiên cứu mới. Hạng B áp dụng cho sách kinh điển (OSTEP).

| ID | Hạng | Tiêu đề | URL | Truy cập | Hỗ trợ khẳng định |
|----|------|---------|-----|----------|-------------------|
| S1 | B | OSTEP ch.13 "The Abstraction: Address Spaces" (Arpaci-Dusseau, bản 2008–23) | https://pages.cs.wisc.edu/~remzi/OSTEP/vm-intro.pdf | 2026-12-08 | Mỗi process có không gian địa chỉ riêng (ảo); cách ly/bảo vệ giữa process |
| S2 | B | OSTEP ch.18 "Paging: Introduction" | https://pages.cs.wisc.edu/~remzi/OSTEP/vm-paging.pdf | 2026-12-08 | Page table theo process, ánh xạ trang ảo (VPN) sang khung vật lý (PFN); offset giữ nguyên; ví dụ 4KB = 12-bit offset |
| S3 | B | OSTEP ch.19 "Paging: Faster Translations (TLBs)" | https://pages.cs.wisc.edu/~remzi/OSTEP/vm-tlbs.pdf | 2026-12-08 | TLB là cache phần cứng của bản dịch địa chỉ, nằm trong MMU |
| S4 | B | OSTEP ch.21 "Beyond Physical Memory: Mechanisms" | https://pages.cs.wisc.edu/~remzi/OSTEP/vm-beyondphys.pdf | 2026-12-08 | Swap space, present bit, page fault, OS xử lý, truy cập không hợp lệ thì thường kết thúc process |
| S5 | B | OSTEP ch.22 "Beyond Physical Memory: Policies" (mục 22.11 Thrashing) | https://pages.cs.wisc.edu/~remzi/OSTEP/vm-beyondphys-policy.pdf | 2026-12-08 | Thrashing là hệ thống liên tục phải paging khi nhu cầu vượt RAM |
| S6 | A | Linux kernel docs — Concepts overview (Virtual Memory Primer) | https://docs.kernel.org/admin-guide/mm/concepts.html | 2026-12-08 | VM trừu tượng hoá bộ nhớ vật lý, demand paging, bảo vệ/chia sẻ có kiểm soát; kích thước trang phụ thuộc kiến trúc; TLB |
| S7 | A | Linux kernel docs — Page Tables | https://docs.kernel.org/mm/page_tables.html | 2026-12-08 | "usual 4KB" page; PAGE_SIZE = 1 << PAGE_SHIFT, PAGE_SHIFT = 12 với trang 4KB |
| S8 | A | Intel 64 and IA-32 Architectures SDM, Combined Volumes, Order Number 325462-093US, September 2026, Vol.3A ch.5 | https://cdrdv2.intel.com/v1/dl/getContent/671200 | 2026-12-08 | Trên x86-64 (4-level paging) mỗi PTE ánh xạ trang 4-KByte; entry P=0 gây page-fault; CR3 trỏ tới paging structures |
| S9 | A | man7.org sysconf(3) | https://man7.org/linux/man-pages/man3/sysconf.3.html | 2026-12-08 | _SC_PAGESIZE trả về kích thước trang; code minh hoạ lấy page size |
| S10 | A | man7.org getrusage(2) | https://man7.org/linux/man-pages/man2/getrusage.2.html | 2026-12-08 | ru_minflt / ru_majflt: page fault không I/O vs có I/O (dùng cho code minh hoạ) |
| S11 | A | man7.org mmap(2) | https://man7.org/linux/man-pages/man2/mmap.2.html | 2026-12-08 | MAP_ANONYMOUS: ánh xạ không có file, khởi tạo 0; offset là bội của page size |

## Trích dẫn nguyên văn

- S1: "the program behaves as if it has its own private physical memory. Behind the scenes, the OS (and hardware) does all the work to multiplex memory among many different jobs, and hence implements the illusion."
- S1: "The VM system is responsible for providing the illusion of a large, sparse, private address space to each running program"
- S1: "The OS will provide this service for many processes at once, making sure to protect programs from one another, as well as protect the OS."
- S2: "the operating system usually keeps a per-process data structure known as a page table. The major role of the page table is to store address translations for each of the virtual pages of the address space"
- S2: "If another process were to run in our example above, the OS would have to manage a different page table for it"
- S2: "imagine a typical 32-bit address space, with 4KB pages. This virtual address splits into a 20-bit VPN and 12-bit offset" (ví dụ minh hoạ 32-bit, không phải x86-64)
- S2: "Note the offset stays the same (i.e., it is not translated)"
- S3: "A TLB is part of the chip's memory-management unit (MMU), and is simply a hardware cache of popular virtual-to-physical address translations; thus, a better name would be an address-translation cache."
- S3: "if so, the translation is performed (quickly) without having to consult the page table"
- S4: "we swap pages out of memory to it and swap pages into memory from it" ; "the OS can read from and write to the swap space, in page-sized units."
- S4: "if it is set to zero, the page is not in memory but rather on disk somewhere." (present bit)
- S4: "The act of accessing a page that is not in physical memory is commonly referred to as a page fault."
- S4: "Virtually all systems handle page faults in software; even with a hardware-managed TLB, the hardware trusts the OS to manage this important duty."
- S4: "the OS must find a physical frame for the soon-to-be-faulted-in page ... the handler then issues the I/O request to read in the page from swap space. Finally, when that slow operation completes, the OS updates the page table and retries the instruction."
- S4: "the access could be to an invalid page, due for example to a bug in the program ... the hardware traps this invalid access, and the OS trap handler runs, likely terminating the offending process."
- S4: "page faults to disk are slow ... the disk operation itself is traditionally so slow"
- S4: "it is odd that we call what is definitely a legal access ... a 'fault' at all; really, it should be called a page miss."
- S4: "Terminology in virtual memory systems can be a little confusing and variable across machines and operating systems."
- S5: "the memory demands of the set of running processes simply exceeds the available physical memory ... the system will constantly be paging, a condition sometimes referred to as thrashing"
- S6: "The virtual memory abstracts the details of physical memory from the application software, allows to keep only needed information in the physical memory (demand paging) and provides a mechanism for the protection and controlled sharing of data between processes."
- S6: "The size of each page is architecture specific."
- S6: "These mappings are described by page tables that allow translation from a virtual address used by programs to the physical memory address."
- S6: "CPUs maintain a cache of such translations called Translation Lookaside Buffer (or TLB)."
- S7: "Linux supports larger page sizes than the usual 4KB (i.e., the so called huge pages)."
- S7: "with 4KB pages the page base address uses bits 12-31 of the address, and this is why PAGE_SHIFT in this case is defined as 12"
- S8: "Because a PTE is identified using bits 47:12 of the linear address, every PTE maps a 4-KByte page"
- S8: "If a paging-structure entry's P flag (bit 0) is 0 or if the entry sets any reserved bit, the entry is used neither to reference another paging-structure entry nor to map a page. There is no translation for a linear address whose translation would use such a paging-structure entry; a reference to such a linear address causes a page-fault exception"
- S8: "The base physical address of the paging-structure hierarchy is contained in control register CR3."
- S8: "all code, data, stack, and system segments ... can be paged with only the most recently accessed pages being held in physical memory."
- S9: "PAGESIZE - _SC_PAGESIZE Size of a page in bytes."
- S10: "ru_minflt The number of page faults serviced without any I/O activity" ; "ru_majflt The number of page faults serviced that required I/O activity."
- S11: "MAP_ANONYMOUS The mapping is not backed by any file; its contents are initialized to zero."

## Code
`research/code/page_fault_demo.py` (Python 3.9.6, macOS arm64, Darwin 27.2.0). Output ở `research/code/output-macos-arm64.txt`. Xem `research/code/README.md`.

## Không tìm được nguồn (phải bỏ khỏi script)
- Mọi con số độ trễ/tốc độ (RAM vs SSD vs đĩa, chi phí page fault, TLB hit/miss): không dùng, brief cũng cấm.
- Câu "x86-64 mặc định luôn 4 KiB": không nói tuyệt đối. Chỉ có nguồn cho "mỗi PTE ánh xạ trang 4 KiB" (S8) và "usual 4KB" (S7); kích thước trang phụ thuộc kiến trúc (S6).
- Tên thuật ngữ "swap" trên Windows/macOS (pagefile, compressed memory): không có nguồn đã đọc, bỏ.
