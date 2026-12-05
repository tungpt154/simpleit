"""Toy demo (educational): string-built SQL vs parameterized SQL.
In-memory SQLite, fake data. Not aimed at any real system."""
import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE users (name TEXT, password TEXT)")
# Toy only: plaintext password. Real apps must store password hashes.
db.execute("INSERT INTO users VALUES ('alice', 's3cret')")


def login_vulnerable(name, password):
    sql = f"SELECT * FROM users WHERE name = '{name}' AND password = '{password}'"
    print("  SQL:", sql)
    try:
        return db.execute(sql).fetchone() is not None
    except sqlite3.Error as e:
        return f"{type(e).__name__}: {e}"


def login_safe(name, password):
    sql = "SELECT * FROM users WHERE name = ? AND password = ?"
    print("  SQL:", sql, "| params:", (name, password))
    try:
        return db.execute(sql, (name, password)).fetchone() is not None
    except sqlite3.Error as e:
        return f"{type(e).__name__}: {e}"


cases = [
    ("alice", "s3cret"),       # correct password
    ("alice", "wrong"),        # wrong password
    ("alice", "' OR '1'='1"),  # textbook input
    ("alice", "it's"),         # lone single quote
]
for fn in (login_vulnerable, login_safe):
    print(fn.__name__)
    for n, p in cases:
        print(f"- password={p!r}")
        print("  ->", fn(n, p))
