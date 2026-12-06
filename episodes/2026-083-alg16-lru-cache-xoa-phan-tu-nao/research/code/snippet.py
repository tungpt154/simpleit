class Node:
    def __init__(self, k=None, v=None):
        self.k, self.v = k, v
        self.prev = self.next = None

class LRU:
    def __init__(self, cap):
        self.cap, self.map = cap, {}
        self.head, self.tail = Node(), Node()
        self.head.next, self.tail.prev = self.tail, self.head

    def _unlink(self, n):
        n.prev.next, n.next.prev = n.next, n.prev

    def _push(self, n):
        last = self.tail.prev
        last.next, n.prev, n.next = n, last, self.tail
        self.tail.prev = n

    def get(self, k):
        n = self.map.get(k)
        if n is None:
            return None
        self._unlink(n); self._push(n)
        return n.v

    def put(self, k, v):
        n = self.map.get(k)
        if n:
            n.v = v
            self._unlink(n); self._push(n)
            return
        if len(self.map) == self.cap:
            old = self.head.next
            self._unlink(old)
            del self.map[old.k]
        n = self.map[k] = Node(k, v)
        self._push(n)
