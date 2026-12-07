exec(open("snippet_short.py").read())
c = LRU(3)
for k, v in [("A", 1), ("B", 2), ("C", 3)]:
    c.put(k, v)
assert c.get("A") == 1
c.put("D", 4)
assert c.get("B") is None and list(c.d) == ["C", "A", "D"]
print("short ok:", list(c.d))
