"""Deterministic simulation of two threads doing counter = counter + 1 (Python 3).
Each thread is split into explicit steps: read, add, write. A schedule is the
order in which a (single-threaded) scheduler advances the threads, so the result
does not depend on real timing. The locked version uses a real threading.Lock,
taken with acquire(blocking=False) so the scheduler never actually blocks."""
import threading


def worker(name, shared, lock=None):
    """Generator: each yield = one step. Yield 'blocked' while the lock is busy."""
    if lock is not None:
        while not lock.acquire(blocking=False):
            yield (name, 'wait')
        yield (name, 'lock')
    tmp = shared['counter']; yield (name, 'read', tmp)
    tmp = tmp + 1;           yield (name, 'add', tmp)
    shared['counter'] = tmp; yield (name, 'write', tmp)
    if lock is not None:
        lock.release();      yield (name, 'unlock')


def run(order, use_lock=False):
    """order: preferred thread per tick, e.g. 'ABAABB'. A blocked thread's tick is
    handed to the other thread. Returns (final counter, log of steps)."""
    shared = {'counter': 0}
    lock = threading.Lock() if use_lock else None
    gens = {'A': worker('A', shared, lock), 'B': worker('B', shared, lock)}
    done, log = set(), []
    for who in order:
        if who in done:
            who = 'B' if who == 'A' else 'A'
        if who in done:
            break
        try:
            step = next(gens[who])
        except StopIteration:
            done.add(who); continue
        if step[1] == 'wait':
            other = 'B' if who == 'A' else 'A'
            if other not in done:
                try:
                    step = next(gens[other])
                except StopIteration:
                    done.add(other); continue
        log.append(step)
    for who in 'AB':          # drain whatever is left, in order
        for step in gens[who]:
            if step[1] != 'wait':
                log.append(step)
    return shared['counter'], log


INTERLEAVED = 'ABAABB'   # A.read, B.read, A.add, A.write, B.add, B.write
SERIAL = 'AAABBB'


def real_threads(n_per_thread=1000):
    """Locked version with real threads: result is guaranteed to be 2 * n."""
    box = {'c': 0}
    lock = threading.Lock()

    def go():
        for _ in range(n_per_thread):
            with lock:
                box['c'] = box['c'] + 1
    ts = [threading.Thread(target=go) for _ in range(2)]
    [t.start() for t in ts]; [t.join() for t in ts]
    return box['c']
