"""Mo phong (khong dung mang that): 100 cau hoi tuan tu vs 1 lo vs song song.

Moi so trong file nay la GIA DINH (ASSUMPTION) de minh hoa ty le, khong phai
benchmark. RTT_S va PER_ITEM_S chon tuy y. Chay: python3 -I batch_sim.py
"""
import asyncio
import time

RTT_S = 0.05        # ASSUMPTION: mot luot di ve (round trip) = 50 ms
PER_ITEM_S = 0.0005 # ASSUMPTION: server xu ly moi mon = 0.5 ms
N = 100
BROKEN = {42, 77}   # ASSUMPTION: hai mon trong danh sach bi loi


async def server(items):
    """Gia lap mot request: nua RTT di, xu ly tung mon, nua RTT ve.
    Tra ve ket qua TUNG MON (mon nao xong, mon nao loi)."""
    await asyncio.sleep(RTT_S / 2)
    results = []
    for i in items:
        await asyncio.sleep(PER_ITEM_S)
        if i in BROKEN:
            results.append({"index": i, "ok": False, "error": "NOT_FOUND"})
        else:
            results.append({"index": i, "ok": True, "price": 10 + i % 7})
    await asyncio.sleep(RTT_S / 2)
    return results


async def sequential():
    out = []
    for i in range(N):
        out += await server([i])  # cho tra loi roi moi gui la tiep theo
    return out


async def one_batch():
    return await server(list(range(N)))


async def parallel(limit):
    sem = asyncio.Semaphore(limit)

    async def one(i):
        async with sem:
            return await server([i])

    parts = await asyncio.gather(*(one(i) for i in range(N)))
    return [r for p in parts for r in p]


async def batch_with_linger(linger_s, first_arrival_gap_s):
    """Mon dau phai cho gom: cac mon den cach nhau first_arrival_gap_s,
    lo chi gui sau linger_s ke tu mon dau. Do do tre cua MON DAU."""
    t0 = time.perf_counter()
    arrived = []
    while time.perf_counter() - t0 < linger_s and len(arrived) < N:
        arrived.append(len(arrived))
        await asyncio.sleep(first_arrival_gap_s)
    await server(arrived)
    return time.perf_counter() - t0, len(arrived)


def timed(coro_fn, *a):
    t = time.perf_counter()
    res = asyncio.run(coro_fn(*a))
    return time.perf_counter() - t, res


if __name__ == "__main__":
    print(f"ASSUMPTION: RTT={RTT_S*1000:.0f} ms, xu ly={PER_ITEM_S*1000:.1f} ms/mon, N={N}")
    t, r = timed(sequential)
    print(f"Tuan tu {N} request : {t:6.2f} s  (~N x RTT = {N*RTT_S:.2f} s)")
    t, r = timed(one_batch)
    print(f"Mot lo {N} mon      : {t:6.2f} s  (~1 x RTT + N x xu ly = {RTT_S + N*PER_ITEM_S:.2f} s)")
    t, r = timed(parallel, 10)
    print(f"Song song 10 luong  : {t:6.2f} s  (~N/10 x RTT = {N/10*RTT_S:.2f} s)")
    failed = [x for x in r if not x["ok"]]
    t, r = timed(one_batch)
    ok = sum(1 for x in r if x["ok"])
    bad = [x for x in r if not x["ok"]]
    print(f"Lo: {ok} mon xong, {len(bad)} mon loi -> {bad}")
    t, n = asyncio.run(batch_with_linger(0.03, 0.001))
    print(f"Gom 30 ms roi gui    : mon dau cho {t*1000:5.0f} ms (lo {n} mon) vs gui ngay ~{RTT_S*1000+PER_ITEM_S*1000:.0f} ms")
