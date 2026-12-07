"""Fact-check: chay lenh curl THAT vao server demo local (du lieu gia). Chay: python3 curl_check.py"""
import subprocess, sys, threading
sys.path.insert(0, ".")
import importlib.util
src = open("demo.py").read().split("def main")[0] if "def main" in open("demo.py").read() else None
spec = importlib.util.spec_from_file_location("demo_mod", "demo.py")
import re
code = open("demo.py").read()
# chi lay phan dinh nghia Handler/ALLOWED/TOKEN, khong chay phan demo
head = code.split("def browser_exposes")[0]
ns = {"__name__": "demo_head"}
exec(head, ns)
from http.server import HTTPServer
S = HTTPServer(("127.0.0.1", 0), ns["Handler"])
threading.Thread(target=S.serve_forever, daemon=True).start()
base = "http://127.0.0.1:%d" % S.server_port
def curl(*a):
    r = subprocess.run(["curl", "-s", "-i", *a], capture_output=True, text=True)
    return r.stdout.replace("\r", "")
print("curl version:", subprocess.run(["curl","-V"],capture_output=True,text=True).stdout.splitlines()[0])
print("== [1] curl /public, Origin: http://other.example (khong token) ==")
print(curl("-H", "Origin: http://other.example", base + "/public"))
print("== [2] curl /private khong token, Origin duoc phep ==")
print(curl("-H", "Origin: http://app.example", base + "/private"))
print("== [3] curl /private co token ==")
print(curl("-H", "Authorization: Bearer demo-token-123", base + "/private"))
S.shutdown()
