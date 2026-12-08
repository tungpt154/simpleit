"""Lock bao ve bo dem dung chung (vi du gia dinh)."""
import threading

counter = 0
lock = threading.Lock()

def work(n):
    global counter
    for _ in range(n):
        with lock:          # chi 1 luong trong vung gang
            counter += 1

threads = [threading.Thread(target=work, args=(100_000,)) for _ in range(4)]
for t in threads: t.start()
for t in threads: t.join()
print("counter =", counter, "(ky vong 400000)")
