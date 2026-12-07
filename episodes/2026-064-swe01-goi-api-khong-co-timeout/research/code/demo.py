import subprocess, sys, time, platform, requests, urllib3
from concurrent.futures import ThreadPoolExecutor
import silent_server

HARD_KILL = 8  # giây: giới hạn cứng để demo không treo thật
print(f"python {platform.python_version()} | requests {requests.__version__} | urllib3 {urllib3.__version__} | {platform.platform()}")

# 1) KHÔNG timeout: chạy trong subprocess, cha kill sau HARD_KILL giây
port, stop = silent_server.start()
t0 = time.perf_counter()
p = subprocess.Popen([sys.executable, "child_no_timeout.py", str(port)])
try:
    p.wait(timeout=HARD_KILL); print("1) không timeout: tự kết thúc?!")
except subprocess.TimeoutExpired:
    p.kill(); p.wait()
    print(f"1) requests.get(url) KHÔNG timeout: vẫn đang chờ sau {time.perf_counter()-t0:.1f}s -> bị kill (kill sau {HARD_KILL}s)")
stop()

# 2) timeout=(3, 5): server chấp nhận nhưng im lặng
port, stop = silent_server.start()
t0 = time.perf_counter()
try:
    requests.get(f"http://127.0.0.1:{port}/", timeout=(3, 5))
except requests.exceptions.Timeout as e:
    print(f"2) timeout=(3, 5): {type(e).__module__}.{type(e).__name__} sau {time.perf_counter()-t0:.2f}s")
    print("   isinstance Timeout:", isinstance(e, requests.exceptions.Timeout),
          "| ReadTimeout:", isinstance(e, requests.exceptions.ReadTimeout),
          "| ConnectTimeout:", isinstance(e, requests.exceptions.ConnectTimeout))
    print("   MRO:", [c.__name__ for c in type(e).__mro__][:5])
stop()

# 3) Chờ giữ luồng: pool 3 luồng, 6 việc, không timeout; hard-kill bằng cách đếm
port, stop = silent_server.start()
started, lock = [], __import__("threading").Lock()
def job(i):
    with lock: started.append(i)
    try: requests.get(f"http://127.0.0.1:{port}/", timeout=(3, 5))
    except requests.exceptions.Timeout: pass
t0 = time.perf_counter()
ex = ThreadPoolExecutor(max_workers=3)
futs = [ex.submit(job, i) for i in range(6)]
time.sleep(2)
print(f"3) pool 3 luồng, 6 việc, server im lặng (mỗi việc timeout=(3,5)): ở giây thứ 2 mới có {len(started)}/6 việc bắt đầu (3 luồng đang bị giữ)")
ex.shutdown(wait=True)
print(f"   cả 6 việc xong sau {time.perf_counter()-t0:.1f}s (2 đợt x ~5s), luồng được giải phóng")
stop()

# 4) timeout KHÔNG phải giới hạn tổng: server nhỏ giọt 1 byte/2s trong 10s
port, stop = silent_server.start(drip=True)
t0 = time.perf_counter()
r = requests.get(f"http://127.0.0.1:{port}/", timeout=(3, 5))
print(f"4) timeout=(3, 5), server nhỏ giọt 1 byte/2s: KHÔNG lỗi, status {r.status_code}, body {r.text!r}, tổng {time.perf_counter()-t0:.1f}s (> 5s)")
stop()
