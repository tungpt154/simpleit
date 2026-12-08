# Sources — 2026-105-it15-deadlock-xay-ra-khi-nao

| ID | Hạng | Tiêu đề | URL | Truy cập | Hỗ trợ khẳng định |
|----|------|---------|-----|----------|-------------------|
| S1 | B | OSTEP (Arpaci-Dusseau), chương 32 "Common Concurrency Problems", VERSION 1.20 | https://pages.cs.wisc.edu/~remzi/OSTEP/threads-bugs.pdf | 2026-12-08 | Bốn điều kiện; ví dụ L1/L2; prevention (lock ordering, trylock, hold-and-wait); livelock; "không nhất thiết xảy ra" |
| S2 | A | Coffman, Elphick, Shoshani, "System Deadlocks", ACM Computing Surveys 3(2):67-78, 1971-06, DOI 10.1145/356586.356588 (metadata qua Crossref API) | https://doi.org/10.1145/356586.356588 | 2026-12-08 | Bài gốc về deadlock; OSTEP trích bài này cho 4 điều kiện. CHỈ xác nhận metadata + abstract; toàn văn KHÔNG mở được (ACM 403) |
| S3 | A | Python 3 docs — threading (trang ghi 3.15.2) — Lock.acquire / Lock.release | https://docs.python.org/3/library/threading.html | 2026-12-08 | Ngữ nghĩa `acquire(timeout=)`, trả về False khi hết giờ |

## Trích dẫn nguyên văn
- S1 (đúng chữ, tr. 32.3): "Four conditions need to hold for a deadlock to occur [C+71]:" — "Mutual exclusion: Threads claim exclusive control of resources that they require (e.g., a thread grabs a lock)." — "Hold-and-wait: Threads hold resources allocated to them (e.g., locks that they have already acquired) while waiting for additional resources (e.g., locks that they wish to acquire)." — "No preemption: Resources (e.g., locks) cannot be forcibly removed from threads that are holding them." — "Circular wait: There exists a circular chain of threads such that each thread holds one or more resources (e.g., locks) that are being requested by the next thread in the chain." — "If any of these four conditions are not met, deadlock cannot occur."
- S1: "Note that if this code runs, deadlock does not necessarily occur; rather, it may occur, if, for example, Thread 1 grabs lock L1 and then a context switch occurs to Thread 2."
- S1: "Probably the most practical prevention technique (and certainly one that is frequently employed) is to write your locking code such that you never induce a circular wait. ... if there are only two locks in the system (L1 and L2), you can prevent deadlock by always acquiring L1 before L2."
- S1: "ordering is just a convention, and a sloppy programmer can easily ignore the locking protocol".
- S1 (trylock): "two threads could both be repeatedly attempting this sequence and repeatedly failing to acquire both locks. In this case ... it is not a deadlock, but progress is not being made, hence the name livelock." Giải pháp nêu: "add a random delay".
- S1 (Hold-and-wait): "acquiring all locks at once, atomically" qua một khoá "prevention"; nhược điểm: "likely to decrease concurrency".
- S1 (vì sao xảy ra): "complex dependencies arise between components"; ví dụ Java Vector `v1.AddAll(v2)` vs `v2.AddAll(v1)` "potential for deadlock".
- S2 abstract: "A problem of increasing importance in the design of large multiprogramming systems is the, so-called, deadlock or deadly-embrace problem. In this article we survey the work that has been done on the treatment of deadlocks from both the theoretical and practical points of view."
- S3: "When invoked with the timeout argument set to a positive value, block for at most the number of seconds specified by timeout and as long as the lock cannot be acquired. A timeout argument of -1 specifies an unbounded wait." / "The return value is True if the lock is acquired successfully, False if not (for example if the timeout expired)."

## Không tìm được nguồn (phải bỏ khỏi script)
- Việc "chính Coffman 1971 đặt tên 4 điều kiện theo đúng 4 tên này": không đọc được toàn văn; chỉ có OSTEP gán [C+71]. Nói "theo Coffman và cộng sự (1971), qua OSTEP".
- Số liệu tần suất deadlock ngoài đời, case study công khai cụ thể: chưa tìm/mở nguồn; không dùng.
