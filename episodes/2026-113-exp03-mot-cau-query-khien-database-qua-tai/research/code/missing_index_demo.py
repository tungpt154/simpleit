"""Mo phong: cung mot query, khong index vs co index (SQLite). Du lieu gia lap, xac dinh (seed co dinh)."""
import os, random, sqlite3, sys, tempfile, time

SIZES = [1_000, 10_000, 100_000, 1_000_000]
QUERY = "SELECT count(*), sum(total) FROM orders WHERE customer_id = ?"
CUSTOMER = 42

def build(path, n):
    rnd = random.Random(113)
    con = sqlite3.connect(path)
    con.execute("CREATE TABLE orders (id INTEGER PRIMARY KEY, customer_id INTEGER, email TEXT, total INTEGER)")
    rows = ((i, rnd.randrange(1, n // 10 + 1) if n >= 10 else 1, "User%d@Example.test" % i, rnd.randrange(1, 1000))
            for i in range(1, n + 1))
    con.executemany("INSERT INTO orders VALUES (?,?,?,?)", rows)
    con.commit()
    return con

def plan(con, sql, args=()):
    return [r[3] for r in con.execute("EXPLAIN QUERY PLAN " + sql, args)]

def vm_steps(con, sql, args=()):
    box = [0]
    def tick():
        box[0] += 1
        return 0
    con.set_progress_handler(tick, 1)   # moi 1 lenh VM goi 1 lan -> dem xac dinh
    out = con.execute(sql, args).fetchall()
    con.set_progress_handler(None, 0)
    return box[0], out

def best_ms(con, sql, args, reps=5):
    best = 1e9
    for _ in range(reps):
        t = time.perf_counter(); con.execute(sql, args).fetchall()
        best = min(best, time.perf_counter() - t)
    return best * 1000

def main():
    print("python", sys.version.split()[0], "sqlite", sqlite3.sqlite_version)
    d = tempfile.mkdtemp()
    print("== A. Truoc/sau index (customer_id), query:", QUERY)
    for n in SIZES:
        p = os.path.join(d, "t%d.db" % n)
        con = build(p, n)
        p1 = plan(con, QUERY, (CUSTOMER,))
        s1, r1 = vm_steps(con, QUERY, (CUSTOMER,))
        t1 = best_ms(con, QUERY, (CUSTOMER,))
        t0 = time.perf_counter()
        con.execute("CREATE INDEX idx_orders_customer ON orders(customer_id)"); con.commit()
        build_ms = (time.perf_counter() - t0) * 1000
        p2 = plan(con, QUERY, (CUSTOMER,))
        s2, r2 = vm_steps(con, QUERY, (CUSTOMER,))
        t2 = best_ms(con, QUERY, (CUSTOMER,))
        assert r1 == r2
        print(f"N={n:>9,} | khong index: {p1} VMsteps={s1:>9,} {t1:8.3f}ms"
              f" | co index: {p2} VMsteps={s2:>5,} {t2:8.3f}ms | ket qua={r1[0]} | tao index {build_ms:.0f}ms")
        con.close()

    print("\n== B. Chi phi ghi + dung luong (N=100,000)")
    n = 100_000
    for with_idx in (False, True):
        p = os.path.join(d, "w%d.db" % with_idx)
        con = sqlite3.connect(p)
        con.execute("CREATE TABLE orders (id INTEGER PRIMARY KEY, customer_id INTEGER, email TEXT, total INTEGER)")
        if with_idx:
            con.execute("CREATE INDEX idx_orders_customer ON orders(customer_id)")
        rnd = random.Random(113)
        rows = [(i, rnd.randrange(1, n // 10 + 1), "u%d@example.test" % i, rnd.randrange(1, 1000)) for i in range(1, n + 1)]
        t = time.perf_counter()
        con.executemany("INSERT INTO orders VALUES (?,?,?,?)", rows); con.commit()
        ms = (time.perf_counter() - t) * 1000
        pages = con.execute("PRAGMA page_count").fetchone()[0] * con.execute("PRAGMA page_size").fetchone()[0]
        print(f"co index={with_idx!s:5} insert {n:,} dong: {ms:7.0f}ms | file {pages/1024:,.0f} KiB")
        con.close()

    print("\n== C. Index co the khong duoc dung (N=100,000, index tren email thuong)")
    p = os.path.join(d, "c.db"); con = build(p, 100_000)
    con.execute("CREATE INDEX idx_email ON orders(email)"); con.commit()
    qs = [("email = ? (khop cot)", "SELECT id FROM orders WHERE email = ?", "User5@Example.test"),
          ("lower(email) = ? (ham boc cot)", "SELECT id FROM orders WHERE lower(email) = ?", "user5@example.test"),
          ("email LIKE '%x' (wildcard dau)", "SELECT id FROM orders WHERE email LIKE ?", "%5@Example.test")]
    for name, sql, a in qs:
        print(f"{name:34}", plan(con, sql, (a,)))
    con.execute("CREATE INDEX idx_email_lower ON orders(lower(email))"); con.commit()
    print(f"{'lower(email)=? + index bieu thuc':34}", plan(con, qs[1][1], (qs[1][2],)))
    con.close()

main()
