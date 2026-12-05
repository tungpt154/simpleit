# ALG-01 demo: why 0.1 + 0.2 != 0.3 (Python 3, ASCII only)
import math
import platform
import sys
from decimal import Decimal
from fractions import Fraction


def binary_digits(frac, n):
    """First n binary digits after the point of a Fraction in [0, 1), by long division."""
    out = []
    for _ in range(n):
        frac *= 2
        bit = int(frac)  # 0 or 1
        out.append(str(bit))
        frac -= bit
    return "".join(out), frac


def terminates(num, den, base):
    """True if num/den has a finite expansion in the given base."""
    f = Fraction(num, den)
    for _ in range(200):
        if f.denominator == 1:
            return True
        f = (f * base) % 1
    return False


print("python", sys.version.split()[0], platform.platform())
print("float_info.mant_dig =", sys.float_info.mant_dig, "radix =", sys.float_info.radix)
print()

print("[1] 0.1 + 0.2        ->", 0.1 + 0.2)
print("[2] 0.1 + 0.2 == 0.3 ->", 0.1 + 0.2 == 0.3)
print()

print("[3] Decimal(0.1)              ->", Decimal(0.1))
print("    Decimal(0.2)              ->", Decimal(0.2))
print("    Decimal(0.3)              ->", Decimal(0.3))
print("    Decimal(0.1 + 0.2)        ->", Decimal(0.1 + 0.2))
print("    Decimal(0.1)+Decimal(0.2) ->", Decimal(0.1) + Decimal(0.2))
print("    Decimal('0.1')+Decimal('0.2') ->", Decimal("0.1") + Decimal("0.2"))
print("    Decimal('0.1')+Decimal('0.2') == Decimal('0.3') ->",
      Decimal("0.1") + Decimal("0.2") == Decimal("0.3"))
print()

print("[4] math.isclose(0.1 + 0.2, 0.3) ->", math.isclose(0.1 + 0.2, 0.3))
print("    abs((0.1 + 0.2) - 0.3)       ->", abs((0.1 + 0.2) - 0.3))
print("    math.isclose(1e-20, 0.0)     ->", math.isclose(1e-20, 0.0), "(near zero needs abs_tol)")
print("    math.isclose(1e-20, 0.0, abs_tol=1e-12) ->", math.isclose(1e-20, 0.0, abs_tol=1e-12))
print()

print("[5] Fraction(1, 10) + Fraction(2, 10) == Fraction(3, 10) ->",
      Fraction(1, 10) + Fraction(2, 10) == Fraction(3, 10))
print("    Fraction('0.1') + Fraction('0.2') ->", Fraction("0.1") + Fraction("0.2"))
print("    Fraction(0.1)                     ->", Fraction(0.1))
print()

print("[6] round(0.1 + 0.2, 2) == 0.3 ->", round(0.1 + 0.2, 2) == 0.3)
print("    round(2.675, 2)            ->", round(2.675, 2), "(not 2.68; Decimal(2.675) =", Decimal(2.675), ")")
print("    round(0.5), round(1.5), round(2.5) ->", round(0.5), round(1.5), round(2.5), "(half to even)")
print("    round(0.1,1)*3 == round(0.3,1) ->",
      round(0.1, 1) + round(0.1, 1) + round(0.1, 1) == round(0.3, 1))
# round() to a fixed number of digits can split two values that are 1e-12 apart:
a, b = 0.125 + 1e-12, 0.125 - 1e-12
print("    a=0.125+1e-12, b=0.125-1e-12: round(a,2), round(b,2) ->", round(a, 2), round(b, 2),
      "| isclose(a, b) ->", math.isclose(a, b))
print()

print("[7] (0.1).hex()               ->", (0.1).hex())
print("    (0.1).as_integer_ratio()  ->", (0.1).as_integer_ratio())
n, d = (0.1).as_integer_ratio()
print("    denominator == 2**55      ->", d == 2 ** 55)
print("    stored 0.1 > 1/10         ->", Fraction(0.1) > Fraction(1, 10))
print("    stored - 1/10 (exact)     ->", Fraction(0.1) - Fraction(1, 10))
print()

bits, rest = binary_digits(Fraction(1, 10), 60)
print("[8] 1/10 in binary (computed, 60 digits): 0." + bits + "...")
# after digit 1 the remainder is 1/5; it comes back after digit 5, so '0011' repeats forever
r1 = binary_digits(Fraction(1, 10), 1)[1]
r5 = binary_digits(Fraction(1, 10), 5)[1]
print("    remainder after digit 1:", r1, "| after digit 5:", r5, "| same ->", r1 == r5)
print()

print("[9] finite expansion?  (base 10 | base 2)")
for num, den in [(1, 2), (1, 4), (5, 8), (1, 10), (2, 10), (3, 10), (1, 3)]:
    print("    %d/%d: %s | %s" % (num, den, terminates(num, den, 10), terminates(num, den, 2)))

# self-checks
assert 0.1 + 0.2 != 0.3
assert repr(0.1 + 0.2) == "0.30000000000000004"
assert str(Decimal(0.1)) == "0.1000000000000000055511151231257827021181583404541015625"
assert Decimal("0.1") + Decimal("0.2") == Decimal("0.3")
assert math.isclose(0.1 + 0.2, 0.3)
assert (0.1).as_integer_ratio() == (3602879701896397, 2 ** 55)
assert bits.startswith("0001100110011001100110011")
assert r1 == r5  # period-4 cycle proven, not just observed
print("all asserts passed")
