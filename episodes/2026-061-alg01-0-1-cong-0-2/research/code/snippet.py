from decimal import Decimal
import math

print(0.1 + 0.2)             # 0.30000000000000004
print(0.1 + 0.2 == 0.3)      # False
print(Decimal(0.1))          # exact value stored
print(math.isclose(0.1 + 0.2, 0.3))           # True
print(Decimal("0.1") + Decimal("0.2"))        # 0.3
