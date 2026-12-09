"""Mo phong xac dinh: log DEBUG moi request, khong xoay vong vs RotatingFileHandler.
Chi ghi vao thu muc tam (toi da vai MB). Khong lam day dia that.
Phan ENOSPC dung 'o dia ao' (stream gia) -- khong phai o dia that."""
import errno, io, logging, os, sys, tempfile
from logging.handlers import RotatingFileHandler

N_REQUESTS = 10_000
FMT = "%(asctime)s %(levelname)s %(name)s %(message)s"

def fake_asctime(i):
    return 0  # khong dung; formatter dung created co dinh ben duoi

class FixedTimeFormatter(logging.Formatter):
    def formatTime(self, record, datefmt=None):
        return "2027-01-01 00:00:00,000"  # do dai co dinh -> ket qua xac dinh

def handle_request(log, i):
    log.debug("request start id=%d method=GET path=/api/items/%d", i, i % 500)
    log.debug("cache lookup key=items:%d hit=%s", i % 500, i % 3 == 0)
    log.debug("db query rows=%d took_ms=%d", i % 20, 3 + i % 7)
    log.debug("serialize response bytes=%d", 400 + i % 300)
    log.info("request done id=%d status=200", i)

def run(level, handler):
    log = logging.getLogger(f"sim.{id(handler)}")
    log.propagate = False
    log.setLevel(level)
    handler.setFormatter(FixedTimeFormatter(FMT))
    log.addHandler(handler)
    for i in range(N_REQUESTS):
        handle_request(log, i)
    handler.close()
    log.removeHandler(handler)

def total_size(d):
    return sum(os.path.getsize(os.path.join(d, f)) for f in os.listdir(d))

def main():
    print(sys.version.split()[0], sys.platform)
    res = {}
    with tempfile.TemporaryDirectory() as d:
        for name, level, mk in [
            ("DEBUG, khong xoay vong", logging.DEBUG,
             lambda p: logging.FileHandler(p)),
            ("INFO, khong xoay vong", logging.INFO,
             lambda p: logging.FileHandler(p)),
            ("DEBUG, Rotating maxBytes=200000 backupCount=3", logging.DEBUG,
             lambda p: RotatingFileHandler(p, maxBytes=200_000, backupCount=3)),
        ]:
            sub = os.path.join(d, str(len(res))); os.mkdir(sub)
            run(level, mk(os.path.join(sub, "app.log")))
            files = sorted(os.listdir(sub))
            res[name] = total_size(sub)
            print(f"{name}: {res[name]} bytes, {len(files)} file: {files}")
    dbg, info = res["DEBUG, khong xoay vong"], res["INFO, khong xoay vong"]
    print(f"bytes/request DEBUG = {dbg / N_REQUESTS:.1f}; INFO = {info / N_REQUESTS:.1f}; ty le = {dbg / info:.2f}x")
    bound = 200_000 * (3 + 1)
    print(f"can tren ly thuyet cua Rotating = maxBytes*(backupCount+1) = {bound} bytes; dat {res['DEBUG, Rotating maxBytes=200000 backupCount=3']} <= {bound}")

    # Giai thich bien: gia dinh 1_000_000 request/ngay (GIA DINH), o 10 GB trong (GIA DINH)
    per_req = dbg / N_REQUESTS
    per_day = per_req * 1_000_000
    print(f"[gia dinh] 1,000,000 request/ngay x {per_req:.1f} B = {per_day/1e6:.1f} MB/ngay; "
          f"o 10 GB day sau ~{10e9 / per_day:.1f} ngay")

    # ENOSPC tren o dia ao
    class FullDisk(io.TextIOBase):
        def __init__(self, cap): self.cap, self.used = cap, 0
        def write(self, s):
            n = len(s.encode())
            if self.used + n > self.cap:
                raise OSError(errno.ENOSPC, os.strerror(errno.ENOSPC))
            self.used += n; return len(s)
        def flush(self): pass
    disk = FullDisk(50_000)
    h = logging.StreamHandler(disk)
    log = logging.getLogger("sim.full"); log.propagate = False
    log.setLevel(logging.DEBUG); log.addHandler(h)
    err = io.StringIO(); old = sys.stderr; sys.stderr = err
    try:
        done = 0
        for i in range(N_REQUESTS):
            handle_request(log, i); done += 1   # ung dung KHONG nhan exception tu logging
    finally:
        sys.stderr = old
    print(f"o dia ao 50000 B: ung dung chay het {done}/{N_REQUESTS} request; "
          f"da ghi {disk.used} B; logging.raiseExceptions={logging.raiseExceptions}")
    print("stderr dong dau:", err.getvalue().splitlines()[1] if err.getvalue() else "(rong)")
    print("so lan 'Logging error' =", err.getvalue().count("--- Logging error ---"))
    print("errno.ENOSPC =", errno.ENOSPC, "(gia tri phu thuoc he dieu hanh)", errno.errorcode[errno.ENOSPC])

main()
