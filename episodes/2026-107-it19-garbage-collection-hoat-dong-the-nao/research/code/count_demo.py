import gc
class Node:
    def __init__(self): self.other = None
gc.disable(); gc.collect()
gc.set_debug(gc.DEBUG_SAVEALL)
x, y = Node(), Node(); x.other, y.other = y, x
del x, y
print("collect ->", gc.collect())
print([type(o).__name__ for o in gc.garbage])
gc.set_debug(0)
