"""Mo phong gia dinh: debounce va throttle tren dong event co dau thoi gian (ms), dong ho gia, khong sleep.
Day KHONG phai thu vien that. Python 3."""

def debounce_runs(events, wait):
    """Trailing-edge: chay 1 lan sau khi event cuoi cua dot, cach event do dung `wait` ms,
    neu trong khoang do khong co event moi."""
    runs = []
    for i, t in enumerate(events):
        nxt = events[i + 1] if i + 1 < len(events) else None
        if nxt is None or nxt - t >= wait:
            runs.append(t + wait)
    return runs

def throttle_runs(events, wait):
    """Leading-edge: chay ngay o event dau; bo qua event cho den khi da qua `wait` ms ke tu lan chay truoc."""
    runs, last = [], None
    for t in events:
        if last is None or t - last >= wait:
            runs.append(t)
            last = t
    return runs

# Gia dinh: event moi 100 ms tu 0 den 1200, nghi, roi 2 event o 3000 va 3100.
EVENTS = list(range(0, 1300, 100)) + [3000, 3100]
WAIT = 500

if __name__ == "__main__":
    print("events  :", EVENTS)
    print("debounce:", debounce_runs(EVENTS, WAIT))
    print("throttle:", throttle_runs(EVENTS, WAIT))
