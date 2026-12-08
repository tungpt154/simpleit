import gc, weakref
class Node:
    def __init__(self, name):
        self.name = name
        self.other = None
gc.disable()
gc.collect()
x, y = Node("x"), Node("y")
x.other, y.other = y, x
rx, ry = weakref.ref(x), weakref.ref(y)
del x, y
print(rx() is not None, ry() is not None)  # True True
print(gc.collect())                         # 4 (3.9.6)
print(rx() is not None, ry() is not None)  # False False
