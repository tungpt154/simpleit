"""ALG-04 - Array va Linked List. Moi so tren video do file nay dem va assert.
Don vi dem: "buoc" = 1 lan doc/di chuyen 1 phan tu (array: doc a[i] hoac dich 1 phan tu;
linked list: 1 lan nhay con tro .next) hoac 1 lan gan con tro khi noi lai. Khong do giay."""
import platform, sys

# ---------------- CODE TREN MAN HINH (ASCII, exec that) ----------------
SNIP_GET = '''\
class Node:
  def __init__(s, v, nxt):
    s.v, s.next = v, nxt

def get_ll(head, i):
  hops = 0
  while i > 0:
    head = head.next
    hops += 1
    i -= 1
  return head.v, hops
'''
SNIP_INSERT = '''\
def insert_array(a, k, x):
  shifts = len(a) - k
  a.insert(k, x)
  return shifts

def insert_after(node, x):
  new = Node(x, node.next)
  node.next = new
  return 2  # 2 phep gan
'''
# Rang buoc hien thi: moi canh <= 12 dong, moi dong <= 28 ky tu
for _s in (SNIP_GET, SNIP_INSERT):
    _lines = _s.splitlines()
    assert len(_lines) <= 12 and max(len(l) for l in _lines) <= 28
ns = {}
exec(SNIP_GET, ns)
exec(SNIP_INSERT, ns)
Node, get_ll, insert_array, insert_after = (ns[k] for k in ("Node", "get_ll", "insert_array", "insert_after"))

def build(n):
    head = None
    for v in range(n - 1, -1, -1):
        head = Node(v, head)
    return head

def to_list(head):
    out = []
    while head:
        out.append(head.v); head = head.next
    return out

def node_at(head, i):
    for _ in range(i):
        head = head.next
    return head

# ---------------- thao tac co dem ----------------
def array_get(a, i):
    return a[i], 1

def array_delete(a, k):
    shifts = len(a) - 1 - k
    del a[k]
    return shifts

def ll_delete_head(head):
    return head.next, 1            # 1 phep gan: head = head.next

def ll_insert_at(head, k, x):
    """Chen x de co chi so k (k>=1): di k-1 buoc toi nut truoc, roi noi lai."""
    hops = k - 1
    prev = node_at(head, hops)
    return hops, insert_after(prev, x)

if __name__ == "__main__":
    print("Python", platform.python_version(), platform.system(), platform.machine())

    # A. truy cap theo chi so
    print("\n[A] get phan tu thu i")
    for n, i in [(10, 7), (1000, 900), (1_000_000, 900_000)]:
        a = list(range(n)); h = build(n)
        va, sa = array_get(a, i)
        vl, sl = get_ll(h, i)
        assert va == vl == i and sa == 1 and sl == i
        print(f"  n={n:>9,} i={i:>8,}: array {sa} buoc | linked list {sl:,} buoc")

    # B. chen vao giua
    print("\n[B] chen vao giua (k = n//2)")
    for n in (10, 1000, 1_000_000):
        k = n // 2
        a = list(range(n)); h = build(n)
        sh = insert_array(a, k, -1)
        hops, ptr = ll_insert_at(h, k, -1)
        assert sh == n - k
        assert a == to_list(h) and a[k] == -1 and len(a) == n + 1
        assert hops == k - 1 and ptr == 2
        print(f"  n={n:>9,}: array dich {sh:,} | linked list: tim {hops:,} + noi {ptr} phep gan")

    # C. chen khi DA CO nut (con tro)
    print("\n[C] chen sau mot nut DA CO san con tro")
    for n in (10, 1000, 1_000_000):
        h = build(n); node = node_at(h, n // 2)
        before = to_list(h) if n <= 1000 else None
        cost = insert_after(node, -1)
        assert cost == 2 and node.next.v == -1
        if before is not None:
            exp = before[:n // 2 + 1] + [-1] + before[n // 2 + 1:]
            assert to_list(h) == exp
        print(f"  n={n:>9,}: {cost} phep gan (khong phu thuoc n)")

    # D. xoa/chen o dau
    print("\n[D] xoa phan tu dau")
    for n in (10, 1000, 1_000_000):
        a = list(range(n)); h = build(n)
        sa = array_delete(a, 0)
        h, sl = ll_delete_head(h)
        assert sa == n - 1 and sl == 1 and a == to_list(h) and len(a) == n - 1
        print(f"  n={n:>9,}: array dich {sa:,} | linked list {sl}")

    # E. chen o cuoi array (append): dem lan cap phat lai (mo phong tang cap phat cua CPython)
    print("\n[E] append o cuoi list Python: so lan 'allocated' tang khi append 1.000.000 lan (cong thuc listobject.c)")
    def grow(newsize):
        return (newsize + (newsize >> 3) + 6) & ~3
    alloc, size, resizes, seq = 0, 0, 0, []
    for _ in range(1_000_000):
        size += 1
        if size > alloc:
            alloc = grow(size); resizes += 1
            if len(seq) < 10: seq.append(alloc)
    assert seq[:7] == [4, 8, 16, 24, 32, 40, 52]   # khop comment "0, 4, 8, 16, 24, 32, 40, 52, 64, 76"
    assert resizes < 1_000_000 // 50
    print(f"  chuoi cap phat dau: {seq}; {resizes} lan cap phat lai cho 1.000.000 append")

    # F. Python list that su la mang (khong phai linked list): chi so O(1) ve mat cau truc - kiem tra hanh vi
    import collections
    d = collections.deque(range(10))
    d.appendleft(-1)
    assert list(d)[:2] == [-1, 0]
    print("\n[F] deque.appendleft OK (deque dung de them/bo o hai dau, khong phai de truy cap giua)")
    print("\nTat ca assert PASS")
