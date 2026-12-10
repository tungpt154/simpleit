import gc, sys, weakref

class Node:
    def __init__(self, name):
        self.name = name
        self.other = None

gc.disable()          # tắt GC tự động để kết quả ổn định
gc.collect()          # dọn sẵn

# 1) Không có vòng: refcount về 0 là bị thu ngay
a = Node("a")
ra = weakref.ref(a)
print("1. còn sống trước del:", ra() is not None)
del a
print("1. sau del (không vòng), còn sống:", ra() is not None)

# 2) Có vòng: del không đủ
x, y = Node("x"), Node("y")
x.other, y.other = y, x
rx, ry = weakref.ref(x), weakref.ref(y)
del x, y
print("2. sau del (có vòng), còn sống:", rx() is not None, ry() is not None)
n = gc.collect()
print("2. gc.collect() trả về:", n)
print("2. sau gc.collect(), còn sống:", rx() is not None, ry() is not None)

# 3) Rò rỉ logic: vẫn giữ tham chiếu -> không bao giờ bị thu
keep = []
z = Node("z"); rz = weakref.ref(z)
keep.append(z); del z
gc.collect()
print("3. còn được list giữ, còn sống sau gc.collect():", rz() is not None)
keep.clear()
print("3. sau khi bỏ tham chiếu cuối, còn sống:", rz() is not None)

# 4) weakref không giữ đối tượng sống; list thuần không weakref được
try:
    weakref.ref([1,2,3])
except TypeError as e:
    print("4. TypeError:", e)
