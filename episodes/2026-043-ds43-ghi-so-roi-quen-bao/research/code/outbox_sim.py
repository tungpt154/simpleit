"""Mô phỏng kiểm chứng cho ds43 — dual-write vs transactional outbox.

Chỉ dùng để kiểm chứng (không phải code lên màn hình). Chạy: python3 -I outbox_sim.py
Dùng sqlite3 (thư viện chuẩn) làm "cuốn sổ"; "đầu mối" (broker) là một list trong bộ nhớ.
"Hỏng giữa chừng" được giả lập bằng ngoại lệ Crash ở một điểm chọn trước.
"""
import sqlite3


class Crash(Exception):
    pass


def new_db():
    db = sqlite3.connect(":memory:", isolation_level=None)  # tự quản BEGIN/COMMIT
    db.execute("CREATE TABLE orders (id TEXT PRIMARY KEY, item TEXT)")
    db.execute("CREATE TABLE outbox (msg_id TEXT PRIMARY KEY, payload TEXT, sent INTEGER DEFAULT 0)")
    return db


def count(db, table):
    return db.execute(f"SELECT COUNT(*) FROM {table}").fetchone()[0]


def show(title, db, broker):
    print(f"  -> {title}: orders={count(db, 'orders')}, broker={len(broker)} tin")


# ---------- 1. Dual-write: ghi sổ, rồi gửi tin — hai việc riêng ----------
def dual_write(crash_between):
    db, broker = new_db(), []
    try:
        db.execute("BEGIN")
        db.execute("INSERT INTO orders VALUES ('Hai-73', '10 bao gao')")
        db.execute("COMMIT")                     # việc 1 xong
        if crash_between:
            raise Crash("bi goi di truoc khi gui tin")
        broker.append({"msg_id": "m1", "order": "Hai-73"})  # việc 2
    except Crash as e:
        print(f"  [crash] {e}")
    return db, broker


def dual_write_publish_first(db_fails):
    db, broker = new_db(), []
    broker.append({"msg_id": "m1", "order": "Hai-73"})       # gửi tin trước
    try:
        db.execute("BEGIN")
        db.execute("INSERT INTO orders VALUES ('Hai-73', '10 bao gao')")
        if db_fails:
            raise Crash("ghi so hong, rollback")
        db.execute("COMMIT")
    except Crash as e:
        db.execute("ROLLBACK")
        print(f"  [crash] {e}")
    return db, broker


# ---------- 2. Hai dòng ghi tay KHÔNG trong transaction (giống làng) ----------
def two_lines_no_tx():
    db = new_db()  # autocommit: mỗi lệnh tự commit
    try:
        db.execute("INSERT INTO orders VALUES ('Hai-73', '10 bao gao')")
        raise Crash("bi goi di giua hai dong")
        db.execute("INSERT INTO outbox (msg_id, payload) VALUES ('m1', 'Hai-73')")
    except Crash as e:
        print(f"  [crash] {e}")
    print(f"  -> orders={count(db, 'orders')}, outbox={count(db, 'outbox')}  (lech: co dong chinh, khong co dong 'can bao')")


# ---------- 3. Transactional outbox ----------
def outbox_write(db, crash_before_commit):
    try:
        db.execute("BEGIN")
        db.execute("INSERT INTO orders VALUES ('Hai-73', '10 bao gao')")
        if crash_before_commit:
            raise Crash("hong giua hai dong, truoc COMMIT")
        db.execute("INSERT INTO outbox (msg_id, payload) VALUES ('m1', 'Hai-73')")
        db.execute("COMMIT")
    except Crash as e:
        db.execute("ROLLBACK")
        print(f"  [crash] {e}")


def relay_once(db, broker, crash_after_publish):
    rows = db.execute("SELECT msg_id, payload FROM outbox WHERE sent = 0 ORDER BY rowid").fetchall()
    for msg_id, payload in rows:
        broker.append({"msg_id": msg_id, "order": payload})   # gửi cho đầu mối
        if crash_after_publish:
            raise Crash("relay hong sau khi gui, truoc khi danh dau")
        db.execute("UPDATE outbox SET sent = 1 WHERE msg_id = ?", (msg_id,))


# ---------- 4. Bên nhận ----------
def consume(broker, idempotent):
    inv = sqlite3.connect(":memory:", isolation_level=None)
    inv.execute("CREATE TABLE stock (order_id TEXT, delta INTEGER)")
    inv.execute("CREATE TABLE processed (msg_id TEXT PRIMARY KEY)")
    for m in broker:
        inv.execute("BEGIN")
        try:
            if idempotent:
                inv.execute("INSERT INTO processed VALUES (?)", (m["msg_id"],))  # trùng → lỗi PK
            inv.execute("INSERT INTO stock VALUES (?, -10)", (m["order"],))
            inv.execute("COMMIT")
        except sqlite3.IntegrityError:
            inv.execute("ROLLBACK")
            print(f"  [consumer] bo qua tin trung {m['msg_id']}")
    total = inv.execute("SELECT COALESCE(SUM(delta),0) FROM stock").fetchone()[0]
    return total


if __name__ == "__main__":
    print(f"sqlite3 {sqlite3.sqlite_version}")

    print("\n1a. Dual-write, khong hong:")
    show("ket qua", *dual_write(False))
    print("1b. Dual-write, hong sau khi ghi so, truoc khi gui:")
    show("ket qua (so co, tin mat)", *dual_write(True))
    print("1c. Dual-write kieu gui tin truoc, roi ghi so hong:")
    show("ket qua (tin co, so khong)", *dual_write_publish_first(True))

    print("\n2. Hai dong ghi rieng, khong transaction, hong giua chung:")
    two_lines_no_tx()

    print("\n3a. Outbox, hong truoc COMMIT:")
    db = new_db(); outbox_write(db, True)
    print(f"  -> orders={count(db, 'orders')}, outbox={count(db, 'outbox')}  (ca hai cung khong co)")
    print("3b. Outbox, COMMIT xong roi tien trinh chinh chet ngay (chua ai gui tin):")
    db, broker = new_db(), []
    outbox_write(db, False)
    print(f"  -> orders={count(db, 'orders')}, outbox chua gui={count(db, 'outbox')}, broker={len(broker)}")
    relay_once(db, broker, False)
    print(f"  -> relay chay sau: broker={len(broker)} tin, outbox sent={db.execute('SELECT sent FROM outbox').fetchone()[0]}")

    print("\n4. Relay hong sau khi gui nhung truoc khi danh dau -> chay lai:")
    db, broker = new_db(), []
    outbox_write(db, False)
    try:
        relay_once(db, broker, True)
    except Crash as e:
        print(f"  [crash] {e}")
    relay_once(db, broker, False)  # khởi động lại
    print(f"  -> broker={len(broker)} tin, msg_id: {[m['msg_id'] for m in broker]}")
    print(f"  consumer KHONG idempotent: ton kho thay doi {consume(broker, False)} (dung ra -10)")
    print(f"  consumer idempotent:       ton kho thay doi {consume(broker, True)}")
