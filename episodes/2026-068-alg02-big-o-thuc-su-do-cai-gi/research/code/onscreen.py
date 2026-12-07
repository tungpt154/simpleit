"""ALG-02 - code TREN MAN HINH (chi ASCII, moi dong <= 27 ky tu). Chay that, assert khop video.
(Ghi chu: a/b la ham GIA DINH tra ve so buoc, khong phai do giay. step_count.py dem that bang vong lap.)"""
import io
import contextlib


def a(n):
    return 100 * n


def b(n):
    return n * n


buf = io.StringIO()
with contextlib.redirect_stdout(buf):
    for n in (10, 100, 1000):
        print(n, a(n), b(n))

out = buf.getvalue()
print(out, end="")
assert out == "10 1000 100\n100 10000 10000\n1000 100000 1000000\n"

SNIPPET = """def a(n):
    return 100 * n
def b(n):
    return n * n
for n in (10, 100, 1000):
    print(n, a(n), b(n))"""
assert all(len(line) <= 27 for line in SNIPPET.splitlines())
assert all(ord(ch) < 128 for ch in SNIPPET)
print("all asserts passed")
