from decimal import Decimal

print(0.1 + 0.1 + 0.1)
print(0.1 + 0.1 + 0.1 == 0.3)

d = Decimal("0.1")
print(d + d + d == Decimal("0.3"))
print(Decimal(0.1))

cents = 10 + 10 + 10
print(cents == 30)
