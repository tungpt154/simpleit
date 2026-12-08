"""IT-20: CPython compile -> bytecode -> VM. Chay: python3 -I dis_demo.py"""
import dis, sys, io, tempfile, os, subprocess, py_compile, importlib.util

print("Python", sys.version.split()[0], sys.implementation.name)

# 1. compile() tra ve code object (bytecode) truoc khi chay
src = "x = 1 + 2\nprint(x * 10)\n"
code = compile(src, "<demo>", "exec")
assert type(code).__name__ == "code"
assert isinstance(code.co_code, bytes) and len(code.co_code) > 0
buf = io.StringIO()
dis.dis(code, file=buf)
listing = buf.getvalue()
print(listing)
assert "LOAD_NAME" in listing and "CALL" in listing
assert "STORE_NAME" in listing

# 2. exec code object -> may ao thuc thi
out = io.StringIO()
old = sys.stdout; sys.stdout = out
try:
    exec(code, {})
finally:
    sys.stdout = old
assert out.getvalue() == "30\n"
print("exec output:", repr(out.getvalue()))

# 3. Loi cu phap bao truoc khi chay dong nao
with tempfile.TemporaryDirectory() as d:
    p = os.path.join(d, "bad.py")
    with open(p, "w") as f:
        f.write("print('dong 1 - phai chay neu 'interpret tung dong'')\nprint('dong 2')\nwhile True print('x')\n")
    # file khong co loi cu phap o cac dong dau: dong 1 hop le
    with open(p, "w") as f:
        f.write("print('DONG 1 DA CHAY')\nprint('DONG 2 DA CHAY')\nwhile True print('x')\n")
    r = subprocess.run([sys.executable, "-I", p], capture_output=True, text=True)
    print("returncode:", r.returncode)
    print("stdout:", repr(r.stdout))
    print("stderr:", r.stderr.strip().splitlines()[-1])
    assert r.returncode != 0
    assert r.stdout == ""            # khong dong nao chay
    assert "SyntaxError" in r.stderr

    # 4. Loi LUC CHAY (khong phai cu phap) chi hien khi toi dong do
    p2 = os.path.join(d, "rt.py")
    with open(p2, "w") as f:
        f.write("print('DONG 1 DA CHAY')\nprint(1/0)\n")
    r2 = subprocess.run([sys.executable, "-I", p2], capture_output=True, text=True)
    print("runtime-error stdout:", repr(r2.stdout))
    assert r2.stdout == "DONG 1 DA CHAY\n" and "ZeroDivisionError" in r2.stderr

    # 5. .pyc: import module tao __pycache__/*.pyc
    modp = os.path.join(d, "mymod.py")
    with open(modp, "w") as f:
        f.write("VALUE = 42\n")
    r3 = subprocess.run([sys.executable, "-I", "-c",
        "import sys, importlib.util; sys.dont_write_bytecode = False; sys.path.insert(0, %r); import mymod; "
        "print(mymod.VALUE); print(importlib.util.cache_from_source(mymod.__file__))" % d],
        capture_output=True, text=True,
        env={k: v for k, v in os.environ.items() if k != "PYTHONDONTWRITEBYTECODE"})
    lines = r3.stdout.split("\n")
    assert lines[0] == "42", r3.stderr
    pyc_path = lines[1]   # noi .pyc duoc ghi (macOS system Python dung pycache_prefix rieng)
    print("pyc:", os.path.basename(pyc_path))
    assert os.path.exists(pyc_path) and pyc_path.endswith(".pyc")

# 6. bytecode phu thuoc phien ban: magic number gan voi ban Python
print("magic number:", importlib.util.MAGIC_NUMBER, "cache_tag:", sys.implementation.cache_tag)
print("ALL ASSERTS OK")
