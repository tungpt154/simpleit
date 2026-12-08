# Nguồn — IT-16 Mutex và Semaphore khác nhau?

Ngày truy cập tất cả: 2026-12-08. Đã mở và đọc bản tải về.

| ID | Hạng | Tiêu đề | URL | Truy cập | Hỗ trợ khẳng định |
|----|------|---------|-----|----------|-------------------|
| S1 | A/B | OSTEP ch.31 "Semaphores" (v1.10) — Arpaci-Dusseau | https://pages.cs.wisc.edu/~remzi/OSTEP/threads-sema.pdf | 2026-12-08 | Định nghĩa semaphore; wait giảm/post tăng; semaphore làm lock = binary semaphore; giá trị âm = số luồng chờ |
| S2 | A/B | OSTEP ch.28 "Locks" | https://pages.cs.wisc.edu/~remzi/OSTEP/threads-locks.pdf | 2026-12-08 | POSIX gọi lock là mutex, loại trừ tương hỗ |
| S3 | A | Python 3.15.2 docs — threading (Lock, Semaphore, BoundedSemaphore) | https://docs.python.org/3/library/threading.html | 2026-12-08 | Lock không có owner; Semaphore là bộ đếm; ví dụ giới hạn kết nối |
| S4 | A | POSIX.1-2017 (Issue 7, 2018) — pthread_mutex_lock/unlock | https://pubs.opengroup.org/onlinepubs/9699919799/functions/pthread_mutex_unlock.html | 2026-12-08 | Mutex POSIX có owner; unlock khi không phải owner: undefined/error tuỳ loại |
| S5 | A | POSIX.1-2017 — sem_wait / sem_trywait | https://pubs.opengroup.org/onlinepubs/9699919799/functions/sem_wait.html | 2026-12-08 | sem_wait chờ khi giá trị 0 |
| S6 | A | POSIX.1-2017 — sem_post | https://pubs.opengroup.org/onlinepubs/9699919799/functions/sem_post.html | 2026-12-08 | sem_post tăng giá trị / đánh thức luồng chờ |

## Trích dẫn nguyên văn

- S1 §31.1: "A semaphore is an object with an integer value that we can manipulate with two routines; in the POSIX standard, these routines are sem_wait() and sem_post()".
- S1: "sem_wait() will either return right away (because the value of the semaphore was one or higher when we called sem_wait()), or it will cause the caller to suspend execution waiting for a subsequent post."
- S1: "[sem_post] simply increments the value of the semaphore and then, if there is a thread waiting to be woken, wakes one of them up."
- S1 §31.2: "Because locks only have two states (held and not held), we sometimes call a semaphore used as a lock a binary semaphore." Và: "initial value should be 1".
- S1: "the value of the semaphore, when negative, is equal to the number of waiting threads" (cách cài đặt kiểu OSTEP; KHÔNG trùng Python/POSIX, xem notes).
- S2 §28.2: "The name that the POSIX library uses for a lock is a mutex, as it is used to provide mutual exclusion between threads, i.e., if one thread is in the critical section, it excludes the others from entering until it has completed the section."
- S3 (Lock): "A primitive lock is a synchronization primitive that is not owned by a particular thread when locked."
- S3 (Lock.release): "This can be called from any thread, not only the thread which has acquired the lock." / "When invoked on an unlocked lock, a RuntimeError is raised."
- S3 (Lock): "Once a thread has acquired a lock, subsequent attempts to acquire it block, until it is released; any thread may release it."
- S3 (Semaphore): "A semaphore manages an internal counter which is decremented by each acquire() call and incremented by each release() call. The counter can never go below zero; when acquire() finds that it is zero, it blocks, waiting until some other thread calls release()."
- S3 (BoundedSemaphore): "In most situations semaphores are used to guard resources with limited capacity." Ví dụ: "Semaphores are often used to guard resources with limited capacity, for example, a database server." (maxconnections = 5; BoundedSemaphore).
- S3 (Semaphore.acquire): "The order in which threads are awoken should not be relied on."
- S4: "This operation shall return with the mutex object referenced by mutex in the locked state with the calling thread as its owner." Và: "If a thread attempts to unlock a mutex that it has not locked or a mutex which is unlocked, pthread_mutex_unlock() shall behave as described in the Unlock When Not Owner column". Bảng: NORMAL non-robust = "undefined behavior"; ERRORCHECK và RECURSIVE = "error returned"; DEFAULT non-robust = "undefined behavior".
- S5: "If the semaphore value is currently zero, then the calling thread shall not return from the call to sem_wait() until it either locks the semaphore or the call is interrupted by a signal."
- S6: "If the semaphore value resulting from this operation is positive, then no threads were blocked waiting for the semaphore to become unlocked; the semaphore value is simply incremented."

## Phiên bản
Python docs 3.15.2 (đọc); code chạy thử trên Python 3.9.6. POSIX Issue 7, 2018 edition (IEEE 1003.1-2017). OSTEP v1.10.

## Không tìm được nguồn
Xem `notes.md`.
