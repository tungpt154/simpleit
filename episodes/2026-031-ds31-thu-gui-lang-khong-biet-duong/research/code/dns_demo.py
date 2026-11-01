#!/usr/bin/env python3
"""Demo cho ds31 (chỉ để kiểm chứng; không bắt buộc lên màn hình).

1. `dig +trace`: chuỗi uỷ quyền root -> com -> example.com. Mỗi tầng trên
   chỉ trả "hỏi máy chủ nào" (NS = referral); chỉ máy chủ authoritative của
   example.com trả bản ghi A (địa chỉ).
2. Hỏi thẳng máy chủ authoritative: TTL luôn là giá trị gốc do bên giữ
   vùng đặt.
3. Hỏi một recursive resolver vài lần: TTL <= giá trị gốc và giảm dần
   -> câu trả lời lấy từ cache. (Resolver công cộng dùng nhiều máy/cache
   phía sau một địa chỉ, nên con số có thể nhảy giữa các lần hỏi.)

Tên dùng: example.com (tên dành cho tài liệu, RFC 2606).
Cách chạy: python3 -I dns_demo.py [name] [resolver]
"""
import subprocess, sys, time

NAME = sys.argv[1] if len(sys.argv) > 1 else "example.com"
RESOLVER = sys.argv[2] if len(sys.argv) > 2 else "1.1.1.1"
WAIT, ROUNDS = 5, 3

def dig(*args):
    cmd = ["dig", *args]
    print("$ " + " ".join(cmd), flush=True)
    out = subprocess.run(cmd, capture_output=True, text=True, timeout=60)
    text = out.stdout.rstrip() or out.stderr.rstrip()
    print(text + "\n", flush=True)
    return text

dig("+trace", "+nodnssec", f"@{RESOLVER}", NAME, "A")

ns = dig(f"@{RESOLVER}", "+short", NAME, "NS").split()[0]
dig(f"@{ns}", "+noall", "+answer", "+norecurse", NAME, "A")

for i in range(ROUNDS):
    if i:
        print(f"# chờ {WAIT} giây...\n", flush=True)
        time.sleep(WAIT)
    dig(f"@{RESOLVER}", "+noall", "+answer", NAME, "A")
