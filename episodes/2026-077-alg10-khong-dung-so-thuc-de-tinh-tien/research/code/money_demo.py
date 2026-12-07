"""ALG-10 research demo: why not float for money. Python 3. All amounts are hypothetical."""
import sys
from decimal import Decimal, ROUND_HALF_EVEN, ROUND_HALF_UP, ROUND_DOWN, ROUND_UP, getcontext

print("Python", sys.version.split()[0])

# A. 0.1 three times, and sum of 10 items of 0.10
a = 0.1 + 0.1 + 0.1
print("A1 0.1+0.1+0.1 =", repr(a), "| == 0.3:", a == 0.3)
assert a == 0.30000000000000004 and a != 0.3

total_f = 0.0
for _ in range(10):
    total_f += 0.1
print("A2 ten x 0.1 (loop) =", repr(total_f), "| == 1.0:", total_f == 1.0)
assert total_f == 0.9999999999999999 and total_f != 1.0

# B. Hypothetical cart: 3 items of 19.99, 1 item of 0.10 x 7 ... keep it simple
prices = ["19.99", "5.05", "0.10", "0.20", "0.30"]
f_total = 0.0
for p in prices:
    f_total += float(p)
d_total = sum((Decimal(p) for p in prices), Decimal("0"))
cents = sum(int(round(float(p) * 100)) for p in prices)   # parse to int cents
print("B float  =", repr(f_total))
print("B decimal=", d_total)
print("B cents  =", cents)
assert d_total == Decimal("25.64") and cents == 2564

# B2. Many small items: 1,000,000 items at 0.10
n = 1_000_000
f_big = 0.0
for _ in range(n):
    f_big += 0.10
int_big = 10 * n                 # cents
print("B2 float 1e6 x 0.10 =", repr(f_big), "| exact = 100000.00")
print("B2 int cents        =", int_big, "->", Decimal(int_big) / 100)
assert f_big != 100000.0
assert int_big == 10_000_000

# C. Decimal from float vs from string
df = Decimal(0.1)
ds = Decimal("0.1")
print("C Decimal(0.1)   =", df)
print("C Decimal('0.1') =", ds)
assert str(ds) == "0.1"
assert str(df) == "0.1000000000000000055511151231257827021181583404541015625"
assert ds + ds + ds == Decimal("0.3")
assert Decimal(0.1) + Decimal(0.1) + Decimal(0.1) != Decimal("0.3")
assert Decimal(0.1) == Decimal(float("0.1"))
assert Decimal(0.1) != Decimal("0.1")
assert Decimal("0.1") + Decimal("0.1") + Decimal("0.1") - Decimal("0.3") == 0
# str(0.1) gives '0.1', so Decimal(str(0.1)) == Decimal('0.1')
assert Decimal(str(0.1)) == Decimal("0.1")

# D. Float constructor trap: 2.675
print("D round(2.675, 2) =", round(2.675, 2), "| Decimal(2.675) =", Decimal(2.675))
assert round(2.675, 2) == 2.67
assert Decimal(2.675) < Decimal("2.675")        # stored value is slightly below
assert Decimal("2.675").quantize(Decimal("0.01"), rounding=ROUND_HALF_UP) == Decimal("2.68")
assert Decimal("2.675").quantize(Decimal("0.01"), rounding=ROUND_HALF_EVEN) == Decimal("2.68")  # 7 odd -> up to 8
assert Decimal("2.665").quantize(Decimal("0.01"), rounding=ROUND_HALF_EVEN) == Decimal("2.66")  # tie -> even
assert Decimal("2.665").quantize(Decimal("0.01"), rounding=ROUND_HALF_UP) == Decimal("2.67")

# E. Rounding mode is a business decision: same 1.005... tie, hypothetical 7.325 (docs example)
x = Decimal("7.325")
modes = {"ROUND_HALF_EVEN": ROUND_HALF_EVEN, "ROUND_HALF_UP": ROUND_HALF_UP,
         "ROUND_DOWN": ROUND_DOWN, "ROUND_UP": ROUND_UP}
res = {k: x.quantize(Decimal("0.01"), rounding=m) for k, m in modes.items()}
for k, v in res.items():
    print("E", k, v)
assert res == {"ROUND_HALF_EVEN": Decimal("7.32"), "ROUND_HALF_UP": Decimal("7.33"),
               "ROUND_DOWN": Decimal("7.32"), "ROUND_UP": Decimal("7.33")}

# E2. Percentage (hypothetical 8% fee) on 3 line items: round each line vs round total
lines = [Decimal("0.35")] * 3
rate = Decimal("0.08")
tw = Decimal("0.01")
per_line = sum(((l * rate).quantize(tw, rounding=ROUND_HALF_UP) for l in lines), Decimal("0"))
on_total = (sum(lines, Decimal("0")) * rate).quantize(tw, rounding=ROUND_HALF_UP)
print("E2 round per line =", per_line, "| round on total =", on_total)
assert per_line == Decimal("0.09") and on_total == Decimal("0.08")

# F. Integer minor units; splitting 100 among 3 must not lose/gain a unit
amount = 10000  # 100.00 in cents (hypothetical)
q, r = divmod(amount, 3)
parts = [q + (1 if i < r else 0) for i in range(3)]
print("F split 10000 cents in 3 =", parts, "sum =", sum(parts))
assert parts == [3334, 3333, 3333] and sum(parts) == amount
naive = [round(100.00 / 3, 2)] * 3
print("F naive float split =", naive, "sum =", repr(sum(naive)))
assert sum(naive) != 100.0

# G. Decimal pitfalls: context precision 28, division needs quantize
assert getcontext().prec == 28 and getcontext().rounding == ROUND_HALF_EVEN
print("G prec/rounding:", getcontext().prec, getcontext().rounding)
print("G Decimal(1)/Decimal(3) =", Decimal(1) / Decimal(3))
assert str(Decimal(1) / Decimal(3)) == "0.3333333333333333333333333333"
assert (Decimal("10.00") / Decimal(3)).quantize(tw) == Decimal("3.33")

# H. Integer cents arithmetic stays exact (Python int unbounded) but multiplication by rate needs rounding rule
price_c = 1999
tax_c = (price_c * 8 + 50) // 100     # round half up in integers, hypothetical 8%
print("H 1999 cents * 8% =", price_c * 8 / 100, "-> int round half up:", tax_c)
assert tax_c == 160   # 159.92 -> 160

# I. Binary fractions exact only if denominator power of two
assert (0.5).as_integer_ratio() == (1, 2)
assert (0.25 + 0.5) == 0.75
assert (0.1).as_integer_ratio() == (3602879701896397, 36028797018963968)
print("I (0.1).as_integer_ratio() =", (0.1).as_integer_ratio())

# J. Minor-unit scaling per currency (ISO 4217 list-one, 2026-09-17): USD/EUR 2, VND/JPY 0, KWD 3
minor = {"USD": 2, "EUR": 2, "VND": 0, "JPY": 0, "KWD": 3}
for ccy, k in minor.items():
    print("J", ccy, "10**-minor =", Decimal(10) ** -k)
assert Decimal(10) ** -2 == Decimal("0.01") and Decimal(10) ** 0 == 1 and Decimal(10) ** -3 == Decimal("0.001")

print("ALL ASSERTS PASSED")
