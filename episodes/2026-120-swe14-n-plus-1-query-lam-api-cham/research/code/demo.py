"""N+1 query: dem so cau SQL that bang sqlite3.set_trace_callback.
Du lieu GIA DINH, DB trong bo nho. Khong do thoi gian. Python 3 (stdlib)."""
import sqlite3


def make_db(n_posts, n_authors=3):
    db = sqlite3.connect(":memory:")
    db.executescript(
        "CREATE TABLE authors(id INTEGER PRIMARY KEY, name TEXT);"
        "CREATE TABLE posts(id INTEGER PRIMARY KEY, title TEXT, author_id INTEGER);"
    )
    db.executemany("INSERT INTO authors VALUES(?,?)",
                   [(a, f"author{a}") for a in range(1, n_authors + 1)])
    db.executemany("INSERT INTO posts VALUES(?,?,?)",
                   [(p, f"post{p}", (p - 1) % n_authors + 1) for p in range(1, n_posts + 1)])
    db.commit()
    return db


def list_n_plus_1(db):
    posts = db.execute("SELECT id, title, author_id FROM posts").fetchall()
    out = []
    for _id, title, author_id in posts:
        name = db.execute("SELECT name FROM authors WHERE id = ?", (author_id,)).fetchone()[0]
        out.append((title, name))
    return out


def list_join(db):
    return db.execute(
        "SELECT p.title, a.name FROM posts p JOIN authors a ON a.id = p.author_id ORDER BY p.id"
    ).fetchall()


def list_batch_in(db):
    posts = db.execute("SELECT id, title, author_id FROM posts").fetchall()
    ids = sorted({p[2] for p in posts})
    marks = ",".join("?" * len(ids))
    names = dict(db.execute(f"SELECT id, name FROM authors WHERE id IN ({marks})", ids).fetchall())
    return [(title, names[aid]) for _id, title, aid in posts]


def count_queries(db, fn):
    log = []
    db.set_trace_callback(log.append)
    result = fn(db)
    db.set_trace_callback(None)
    return result, log


if __name__ == "__main__":
    for n in (5, 20):
        db = make_db(n)
        r1, l1 = count_queries(db, list_n_plus_1)
        r2, l2 = count_queries(db, list_join)
        r3, l3 = count_queries(db, list_batch_in)
        assert len(l1) == n + 1, (n, len(l1))
        assert len(l2) == 1
        assert len(l3) == 2
        assert r1 == r2 == r3  # cung ket qua
        print(f"N={n}: N+1={len(l1)} JOIN={len(l2)} IN={len(l3)}")
    db = make_db(5)
    _, log = count_queries(db, list_n_plus_1)
    for s in log:
        print(s)
