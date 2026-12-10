"""Minh hoa deadlock voi threading.Lock. Moi acquire thu hai co timeout nen KHONG treo vinh vien.
Vi du gia dinh (khong phai he thong that). Dung: python3 deadlock_demo.py [buggy|fixed]"""
import sys
import threading
import time

TIMEOUT = 1.0  # giay


def worker(name, first, second, log):
    with first:                       # lay khoa thu nhat (khong timeout: khong ai giu no luc nay)
        time.sleep(0.1)               # de luong kia kip lay khoa cua no
        if second.acquire(timeout=TIMEOUT):
            log.append(f"{name}: lay duoc ca hai khoa")
            second.release()
        else:
            log.append(f"{name}: HET GIO khi cho khoa thu hai (van giu khoa thu nhat)")
            time.sleep(0.5)           # van giu khoa them chut de luong kia cung het gio


def run(fixed):
    lock_1, lock_2 = threading.Lock(), threading.Lock()
    log = []
    order_b = (lock_1, lock_2) if fixed else (lock_2, lock_1)
    ts = [threading.Thread(target=worker, args=("A", lock_1, lock_2, log)),
          threading.Thread(target=worker, args=("B", *order_b, log))]
    t0 = time.perf_counter()
    for t in ts: t.start()
    for t in ts: t.join(timeout=10)
    return sorted(log), time.perf_counter() - t0


if __name__ == "__main__":
    fixed = len(sys.argv) > 1 and sys.argv[1] == "fixed"
    log, dt = run(fixed)
    print("SUA: A va B deu 1->2" if fixed else "LOI: A lay 1->2, B lay 2->1")
    for line in log: print(" ", line)
    print(f"  tong thoi gian ~{dt:.1f}s")
