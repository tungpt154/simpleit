#!/usr/bin/env python3
"""Mô phỏng rời rạc, xác định (seed cố định): retry vs retry có kiểm soát.

Đây là MÔ HÌNH ĐƠN GIẢN HOÁ, không phải đo thực. Giả định (ghi rõ trên video):
- N client, mỗi client gửi 1 yêu cầu MỚI mỗi giây  -> tải bình thường = N req/s.
- Dịch vụ lỗi hoàn toàn trong T giây (outage), sau đó khoẻ lại.
- Khi khoẻ: xử lý được tối đa CAPACITY req/s. Nếu tải > CAPACITY (quá tải),
  dịch vụ tốn tài nguyên cho yêu cầu hỏng nên chỉ còn OVERLOAD_GOODPUT req/s
  thành công (giả định giống ví dụ trong Bronson et al., HotOS 2021, mục 2.1).
- Bước thời gian 1 giây; retry sớm nhất sau 1 bước.
"""
import math
import random
import sys

N = 100                 # số client = tải bình thường (req/s)
OUT_START, OUT_END = 10, 15   # lỗi ở các giây 10..14 (T = 5 s)
CAPACITY = 150          # req/s xử lý được khi khoẻ
OVERLOAD_GOODPUT = 40   # req/s thành công khi bị quá tải (giả định)
TICKS = 45
SEED = 42


def run(name, max_retries, delay_fn, budget=None):
    """max_retries: số retry tối đa/yêu cầu (math.inf = vô hạn).
    delay_fn(attempt, rng) -> số giây chờ (>=1) trước lần retry thứ `attempt`.
    budget: None hoặc (tỉ lệ token mỗi yêu cầu mới, trần token)."""
    rng = random.Random(SEED)
    pending = {}            # tick -> list[số retry đã dùng]
    tokens = budget[1] if budget else 0.0
    rows = []
    dropped = 0
    for t in range(TICKS):
        retries_in = pending.pop(t, [])
        new = N
        if budget:
            tokens = min(budget[1], tokens + budget[0] * new)
        batch = [0] * new + retries_in          # 0 = yêu cầu mới, k = đã retry k lần
        offered = len(batch)
        if OUT_START <= t < OUT_END:
            ok = 0
        elif offered <= CAPACITY:
            ok = offered
        else:
            ok = OVERLOAD_GOODPUT
        rng.shuffle(batch)
        failed = batch[ok:]
        for used in failed:
            if used < max_retries and (not budget or tokens >= 1):
                if budget:
                    tokens -= 1
                d = delay_fn(used + 1, rng)
                pending.setdefault(t + d, []).append(used + 1)
            else:
                dropped += 1
        rows.append((t, len(retries_in), offered, ok))
    # tồn đọng cuối mô phỏng
    backlog = sum(len(v) for v in pending.values())
    return name, rows, dropped, backlog


def backoff_jitter(attempt, rng, base=2, cap=8):
    top = min(cap, base * 2 ** (attempt - 1))
    return max(1, round(rng.uniform(0, top)))


def backoff_no_jitter(attempt, rng, base=2, cap=8):
    return min(cap, base * 2 ** (attempt - 1))


POLICIES = [
    ("A  retry NGAY, vô hạn", math.inf, lambda a, r: 1, None),
    ("B  retry NGAY, tối đa 3 lần", 3, lambda a, r: 1, None),
    ("C  tối đa 3 lần + backoff mũ (2,4,8 s), KHÔNG jitter", 3, backoff_no_jitter, None),
    ("D  tối đa 3 lần + backoff mũ + jitter", 3, backoff_jitter, None),
    ("E  như D + ngân sách retry (0,1 token/yêu cầu mới, trần 10)", 3, backoff_jitter, (0.1, 10)),
]


def main():
    global OVERLOAD_GOODPUT
    if len(sys.argv) > 1 and sys.argv[1] == "graceful":
        # biến thể: quá tải KHÔNG làm giảm goodput (vẫn xử lý được CAPACITY req/s)
        OVERLOAD_GOODPUT = CAPACITY
    print("MÔ PHỎNG (không phải đo thực) | Python", sys.version.split()[0], "| seed", SEED)
    print(f"N={N} client x 1 req/s | lỗi hoàn toàn giây {OUT_START}..{OUT_END-1} (T={OUT_END-OUT_START} s)"
          f" | sức chứa khoẻ={CAPACITY} req/s | goodput khi quá tải={OVERLOAD_GOODPUT} req/s")
    results = [run(n, k, d, b) for n, k, d, b in POLICIES]
    print()
    for name, rows, dropped, backlog in results:
        offered = [r[2] for r in rows]
        peak = max(offered)
        # "về bình thường": từ giây này trở đi, tải <= 1.1*N cho đến hết
        back = None
        for t in range(OUT_END, TICKS):
            if all(o <= 1.1 * N for o in offered[t:]):
                back = t
                break
        print("=" * 78)
        print(name)
        print("giây:   " + " ".join(f"{r[0]:>4}" for r in rows[:25]))
        print("tải vào:" + " ".join(f"{r[2]:>4}" for r in rows[:25]))
        print("   (từ giây 25)  " + " ".join(f"{r[2]:>4}" for r in rows[25:]))
        print("OK:     " + " ".join(f"{r[3]:>4}" for r in rows[:25]))
        print("   (từ giây 25)  " + " ".join(f"{r[3]:>4}" for r in rows[25:]))
        print(f"đỉnh tải = {peak} req/s = {peak/N:.1f}x bình thường; "
              f"tải cuối (giây {TICKS-1}) = {offered[-1]} req/s = {offered[-1]/N:.1f}x")
        total = sum(offered)
        print(f"tổng yêu cầu mới = {N*TICKS}; tổng lần gọi vào dịch vụ = {total} "
              f"-> hệ số nhân trung bình {total/(N*TICKS):.2f}x")
        if back is None:
            print("KẾT QUẢ: KHÔNG về bình thường trong thời gian mô phỏng "
                  f"(còn {backlog} retry đang chờ cuối mô phỏng)")
        else:
            print(f"KẾT QUẢ: tải về mức bình thường (<=1,1x) từ giây {back} "
                  f"= {back-OUT_END} s sau khi dịch vụ khoẻ lại")
        print(f"yêu cầu bị bỏ cuộc (hết lượt/ngân sách) = {dropped}")


if __name__ == "__main__":
    main()
