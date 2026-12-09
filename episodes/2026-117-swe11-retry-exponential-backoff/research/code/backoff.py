"""Minh hoa (gia dinh) retry voi exponential backoff + jitter. Python 3, khong sleep that."""
import random

RETRYABLE = {408, 429, 500, 502, 503, 504}   # loi tam thoi (vi du, theo S3)


def backoff_ceiling(attempt, base=1.0, cap=30.0):
    """Tran cho lan cho thu `attempt` (0,1,2,...): min(cap, base * 2**attempt)."""
    return min(cap, base * 2 ** attempt)


def next_wait(attempt, rng, base=1.0, cap=30.0, jitter=True):
    ceiling = backoff_ceiling(attempt, base, cap)
    return rng.uniform(0, ceiling) if jitter else ceiling


def call_with_retry(send, sleep, rng, max_attempts=5, base=1.0, cap=30.0):
    """send() -> (status, retry_after or None). sleep(s) la dong ho gia."""
    for attempt in range(max_attempts):
        status, retry_after = send()
        if status < 400:
            return status, attempt + 1
        if status not in RETRYABLE:        # loi vinh vien: khong thu lai
            return status, attempt + 1
        if attempt == max_attempts - 1:    # het luot
            return status, attempt + 1
        wait = next_wait(attempt, rng, base, cap)
        if retry_after is not None:        # ton trong Retry-After (S2)
            wait = max(wait, retry_after)
        sleep(wait)
    raise AssertionError("unreachable")
