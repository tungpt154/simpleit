"""Kiểm các dòng code lên màn hình của SWE-01 (script.vi.md, mục "Code trên màn hình"):
  requests.get(url)                     -> không timeout: không tự kết thúc (kiểm bằng luồng + giới hạn chờ)
  requests.get(url, timeout=(3, 5))     -> ReadTimeout sau ~5 s
  timeout=None                          -> cũng không kết thúc (cùng cách kiểm)
Chạy: .venv/bin/python onscreen.py   (url = server im lặng cục bộ, như demo.py)"""
import threading, time
import requests
import silent_server

stop, port = None, None
res = silent_server.start()           # xem silent_server.py: trả về (port, stop) hoặc tương tự
port = res[0] if isinstance(res, tuple) else res
stop = res[1] if isinstance(res, tuple) else None
url = f"http://127.0.0.1:{port}/"

def run(kw, out):
    t0 = time.time()
    try:
        requests.get(url, **kw); out.append(("xong", time.time() - t0))
    except requests.exceptions.RequestException as e:
        out.append((type(e).__name__, time.time() - t0))

for name, kw, wait in [("requests.get(url)", {}, 4), ("timeout=None", {"timeout": None}, 4), ("timeout=(3, 5)", {"timeout": (3, 5)}, 8)]:
    out = []; th = threading.Thread(target=run, args=(kw, out), daemon=True); th.start(); th.join(wait)
    print(f"{name:20s} ->", out[0][0] + f" sau {out[0][1]:.1f}s" if out else f"vẫn chờ sau {wait}s (không tự kết thúc)")
if stop: stop()
