"""Ví dụ GIẢ ĐỊNH: cache toàn cục không giới hạn vs cache có giới hạn (Python 3)."""
import functools
import gc
import tracemalloc

# --- bản lỗi: dict toàn cục chỉ thêm, không bao giờ bớt ---
cache_global = {}


def profile_leaky(user_id):
    if user_id not in cache_global:
        cache_global[user_id] = [user_id] * 100
    return cache_global[user_id]


# --- bản sửa: giới hạn kích thước, bỏ mục cũ nhất ít dùng ---
@functools.lru_cache(maxsize=128)
def profile_bounded(user_id):
    return [user_id] * 100


def run(fn, n):
    for i in range(n):
        fn(i)


def measure(fn, n=2000):
    """Trả về (số mục cache, chênh lệch tracemalloc theo khối nhớ) sau n request khác nhau."""
    gc.collect()
    tracemalloc.start()
    before = tracemalloc.take_snapshot()
    run(fn, n)
    gc.collect()  # thu gom xong vẫn còn: object còn được tham chiếu
    after = tracemalloc.take_snapshot()
    tracemalloc.stop()
    diff = sum(s.size_diff for s in after.compare_to(before, "filename"))
    return diff


if __name__ == "__main__":
    d_leaky = measure(profile_leaky)
    d_bounded = measure(profile_bounded)
    print("leaky entries:", len(cache_global))
    print("bounded entries:", profile_bounded.cache_info().currsize)
    print("leaky grows more than bounded:", d_leaky > 5 * max(d_bounded, 1))
