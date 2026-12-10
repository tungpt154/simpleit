"""Python threading.Lock KHONG co ownership: luong khac van release duoc (theo docs)."""
import threading

lock = threading.Lock()
lock.acquire()                       # main thread khoa
t = threading.Thread(target=lock.release)   # luong khac mo khoa
t.start(); t.join()
print("locked sau khi luong khac release:", lock.locked())  # False

try:
    lock.release()                   # release khi dang mo -> RuntimeError
except RuntimeError as e:
    print("RuntimeError:", e)

s = threading.Semaphore(0)           # counter bat dau 0
print("acquire(blocking=False) khi counter=0:", s.acquire(blocking=False))
s.release()
print("sau release, acquire:", s.acquire(blocking=False))
