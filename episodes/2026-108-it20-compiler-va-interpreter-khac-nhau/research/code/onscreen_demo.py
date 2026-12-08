"""IT-20: kiem chu tren hinh nhip 1 va 5 (dung chuoi 'dong 1'). Chay: python3 -I onscreen_demo.py"""
import subprocess, sys, tempfile, os
with tempfile.TemporaryDirectory() as d:
    a = os.path.join(d, "bad.py"); b = os.path.join(d, "rt.py")
    open(a, "w").write("print('dong 1')\nprint('dong 2')\nwhile True print('x')\n")
    open(b, "w").write("print('dong 1')\nprint(1/0)\n")
    r = subprocess.run([sys.executable, "-I", a], capture_output=True, text=True)
    assert r.stdout == "" and r.returncode != 0 and r.stderr.strip().splitlines()[-1] == "SyntaxError: invalid syntax"
    r = subprocess.run([sys.executable, "-I", b], capture_output=True, text=True)
    assert r.stdout == "dong 1\n" and "ZeroDivisionError" in r.stderr
print(sys.version.split()[0], "OK")
