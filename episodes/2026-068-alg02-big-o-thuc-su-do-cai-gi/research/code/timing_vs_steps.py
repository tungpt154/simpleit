"""ALG-02 - minh hoa: cung O(n) nhung thoi gian that khac nhau (chi de GHI CHU, video KHONG neu giay).

Hai cach tinh tong n so, deu lam ~n buoc: vong lap Python va ham sum() co san.
Do bang timeit (min cua repeat, theo khuyen cao trong tai lieu timeit).
So giay phu thuoc may; chi assert ket qua bang nhau va ti le > 1.
Python 3 (thu vien chuan).
"""
import timeit
import platform

N = 1_000_000
data = list(range(N))


def loop_sum(xs):
    total = 0
    for x in xs:
        total += x
    return total


assert loop_sum(data) == sum(data) == N * (N - 1) // 2

t_loop = min(timeit.repeat(lambda: loop_sum(data), number=5, repeat=5))
t_sum = min(timeit.repeat(lambda: sum(data), number=5, repeat=5))
print("Python", platform.python_version(), platform.platform())
print(f"vong lap Python : {t_loop:.4f} s / 5 lan (n = {N})")
print(f"sum() co san    : {t_sum:.4f} s / 5 lan (n = {N})")
print(f"ti le           : {t_loop / t_sum:.1f}x")
assert t_loop / t_sum > 1.5  # cung O(n), thoi gian that khac nhau
print("all asserts passed")
