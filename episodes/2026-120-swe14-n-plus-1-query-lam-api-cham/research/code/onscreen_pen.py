"""Chuoi tren hinh do code sinh, co assert. Chay: python3 onscreen_pen.py"""
from demo import make_db, count_queries, list_n_plus_1, list_join, list_batch_in

N = 5
db = make_db(N)
_, l1 = count_queries(db, list_n_plus_1)
_, l2 = count_queries(db, list_join)
_, l3 = count_queries(db, list_batch_in)
assert (len(l1), len(l2), len(l3)) == (N + 1, 1, 2)
assert l1[0] == "SELECT id, title, author_id FROM posts"
assert all(s.startswith("SELECT name FROM authors WHERE id = ") for s in l1[1:])

formula = f"1 + {N} = {len(l1)} truy vấn"
rows = [
    ("N+1", len(l1)),
    ("JOIN", len(l2)),
    ("IN", len(l3)),
]
# N tang -> so truy van N+1 tang theo
growth = []
for n in (5, 20):
    d = make_db(n)
    growth.append((n, len(count_queries(d, list_n_plus_1)[1])))
assert growth == [(5, 6), (20, 21)]

if __name__ == "__main__":
    print(formula)
    for k, v in rows:
        print(f"{k}: {v} truy vấn")
    print("tăng theo N:", " | ".join(f"{n} bài -> {q} truy vấn" for n, q in growth))
    print("--- 6 câu SQL thật (N+1) ---")
    for s in l1:
        print(s)
