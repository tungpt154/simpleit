"""SEC-10: vi sao khong de API key trong frontend. Python 3 stdlib.
Moi key o day la GIA (vi du gia dinh), khong phai key that cua dich vu nao.
Chay: python3 demo.py
"""
import os
import re
import sys

print("Python", sys.version.split()[0])

# ---- 1. 'Bundle' JavaScript GIA: file nay duoc gui toi may nguoi dung ----
BUNDLE_BAD = (
    'const API_KEY="demo-key-7f3a9c21";'
    'async function ask(q){'
    'return fetch("https://api.example.com/v1/chat",'
    '{method:"POST",'
    'headers:{Authorization:"Bearer "+API_KEY},'
    'body:JSON.stringify({q})});}'
)

# Ai tai bundle ve deu doc duoc no nhu van ban thuong.
# Regex nay chi khop tien to GIA 'demo-key-' cua bai demo.
KEY_RE = re.compile(r"demo-key-[0-9a-f]{8}")
found = KEY_RE.findall(BUNDLE_BAD)
print("\n[BAD] key trong bundle:", found)
assert found == ["demo-key-7f3a9c21"]

# ---- 2. Backend/proxy GIA: key nam trong bien moi truong cua server ----
# (mo phong: tren server that, bien nay do he thong deploy dat, khong nam trong code)
os.environ["DEMO_API_KEY"] = "demo-key-5b8e0d44"


def fake_upstream(key, question):
    """Dich vu ben thu ba GIA: chi kiem tra key roi tra loi."""
    if not KEY_RE.fullmatch(key):
        return {"status": 401, "answer": None}
    return {"status": 200, "answer": "tra loi cho: " + question}


LIMIT = 3
calls = {}


def proxy(client_id, question):
    """Backend cua minh. Client chi gui client_id + cau hoi, khong bao gio thay key."""
    calls[client_id] = calls.get(client_id, 0) + 1
    if calls[client_id] > LIMIT:
        return {"status": 429, "answer": None}      # gioi han toc do o backend
    key = os.environ["DEMO_API_KEY"]                # key chi ton tai o server
    up = fake_upstream(key, question)
    return {"status": up["status"], "answer": up["answer"]}  # khong tra key ve


# Bundle moi: chi goi backend cua minh, khong chua key.
BUNDLE_GOOD = (
    "async function ask(q){"
    'return fetch("/api/chat",{method:"POST",'
    "body:JSON.stringify({q})});}"
)
found_good = KEY_RE.findall(BUNDLE_GOOD)
print("\n[GOOD] key trong bundle:", found_good)
assert found_good == []
assert "demo-key" not in BUNDLE_GOOD

resp = proxy("client-1", "xin chao")
print("[GOOD] phan hoi cho client:", resp)
assert resp == {"status": 200, "answer": "tra loi cho: xin chao"}
assert "demo-key" not in repr(resp)                 # client khong nhan key

# Gioi han toc do: lan thu 4 bi tu choi
codes = [proxy("client-2", "q")["status"] for _ in range(4)]
print("[GOOD] ma trang thai 4 lan goi lien tiep:", codes)
assert codes == [200, 200, 200, 429]

# Sac thai: request tu trinh duyet toi proxy van xem duoc trong DevTools;
# proxy phai tu co xac thuc/gioi han (o day: gioi han 3 lan/client).

# ---- 3. Dong code tren hinh (neu chia dong): moi dong <= 27 ky tu ----
ON_SCREEN_BAD = [
    'const API_KEY =',
    '  "demo-key-7f3a9c21";',
    'fetch(url, {headers: {',
    '  Authorization:',
    '    "Bearer " + API_KEY',
    '}});',
]
ON_SCREEN_GOOD = [
    'key = os.environ[',
    '  "DEMO_API_KEY"]',
    'up = call(key, question)',
    'return up["answer"]',
]
ON_SCREEN_REGEX = [
    'import re',
    're.findall(',
    '  r"demo-key-[0-9a-f]{8}",',
    '  bundle)',
]
for line in ON_SCREEN_BAD + ON_SCREEN_GOOD + ON_SCREEN_REGEX:
    assert len(line) <= 27, (line, len(line))
print("\n[SCREEN] so dong:", len(ON_SCREEN_BAD + ON_SCREEN_GOOD + ON_SCREEN_REGEX),
      "| dong dai nhat:",
      max(len(x) for x in ON_SCREEN_BAD + ON_SCREEN_GOOD + ON_SCREEN_REGEX), "ky tu")
print("\nALL ASSERTS PASSED")
