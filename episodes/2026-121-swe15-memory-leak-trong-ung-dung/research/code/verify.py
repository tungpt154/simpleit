"""Kiểm các khẳng định bằng assert; không phụ thuộc số byte tuyệt đối."""
import gc, weakref
from demo import cache_global, profile_leaky, profile_bounded, measure, run

# 1. gc.collect() không thu hồi object còn được tham chiếu
run(profile_leaky, 1000)
assert len(cache_global) == 1000
gc.collect()
assert len(cache_global) == 1000

# 2. tăng gấp 5 lần request -> cache lỗi tăng theo, cache có giới hạn thì không
run(profile_leaky, 5000)
assert len(cache_global) == 5000
run(profile_bounded, 5000)
info = profile_bounded.cache_info()
assert info.currsize == info.maxsize == 128

# 3. tracemalloc: chênh lệch tương đối
cache_global.clear(); profile_bounded.cache_clear()
d_leaky = measure(profile_leaky)
d_bounded = measure(profile_bounded)
assert d_leaky > 5 * max(d_bounded, 1), (d_leaky, d_bounded)

# 4. xoá tham chiếu cuối -> object được thu hồi (weakref chết)
class Blob: pass
b = Blob(); w = weakref.ref(b); holder = [b]
del b; gc.collect()
assert w() is not None      # danh sách toàn cục còn giữ
holder.clear(); gc.collect()
assert w() is None
print("verify ok")
