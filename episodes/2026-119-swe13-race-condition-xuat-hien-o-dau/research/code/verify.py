"""Run: python3 -B verify.py [--json]. Asserts the claims used in the script."""
import json, sys
from demo import run, real_threads, INTERLEAVED, SERIAL

def cases():
    out = []
    for label, order, lock in [('serial', SERIAL, False), ('interleaved', INTERLEAVED, False), ('interleaved_lock', INTERLEAVED, True)]:
        c, log = run(order, lock)
        out.append({'case': label, 'counter': c, 'steps': [' '.join(map(str, s)) for s in log]})
    return out

if __name__ == '__main__':
    res = cases()
    d = {r['case']: r for r in res}
    assert d['serial']['counter'] == 2
    assert d['interleaved']['counter'] == 1          # lost update
    assert d['interleaved_lock']['counter'] == 2     # lock removes the bad interleaving
    # in the bad schedule both threads read 0 before either writes
    reads = [s for s in d['interleaved']['steps'] if ' read ' in s]
    assert reads == ['A read 0', 'B read 0']
    assert real_threads(1000) == 2000
    if '--json' in sys.argv:
        print(json.dumps(res, ensure_ascii=False))
    else:
        for r in res:
            print(r['case'], '->', r['counter']); print('  ', r['steps'])
        print('real threads with Lock:', real_threads(1000)); print('ALL ASSERTS OK')
