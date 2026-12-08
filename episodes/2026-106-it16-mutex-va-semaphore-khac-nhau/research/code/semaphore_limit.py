"""Semaphore(3): toi da 3 luong dung 'may in' cung luc (vi du gia dinh)."""
import threading, time

sem = threading.Semaphore(3)
guard = threading.Lock()
active = 0
peak = 0

def use_printer(i):
    global active, peak
    with sem:
        with guard:
            active += 1
            peak = max(peak, active)
        time.sleep(0.1)
        with guard:
            active -= 1

threads = [threading.Thread(target=use_printer, args=(i,)) for i in range(8)]
for t in threads: t.start()
for t in threads: t.join()
print("peak concurrent =", peak, "(toi da 3)")
