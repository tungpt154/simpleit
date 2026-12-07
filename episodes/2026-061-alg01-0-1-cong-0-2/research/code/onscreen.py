# ALG-01: exact REPL lines shown on screen in script.vi.md (Python 3, ASCII only).
# Each block mirrors one beat; repr() is what the REPL echoes.
import math
from decimal import Decimal  # on screen as-is (27 chars; card at 34px fits 27 after ">>> ")

# beat 1:  >>> 0.1 + 0.2
print(repr(0.1 + 0.2))
assert repr(0.1 + 0.2) == "0.30000000000000004"

# beat 2:  >>> 0.1 + 0.2 == 0.3
print(repr(0.1 + 0.2 == 0.3))
assert (0.1 + 0.2 == 0.3) is False

# beat 7 (compare)
x = 0.1 + 0.2
print(repr(x == 0.3))
print(repr(math.isclose(x, 0.3)))
assert (x == 0.3) is False
assert math.isclose(x, 0.3) is True

# beat 8
a = Decimal("0.1")
b = Decimal("0.2")
print(repr(a + b))
assert repr(a + b) == "Decimal('0.3')"

print("all asserts passed")
