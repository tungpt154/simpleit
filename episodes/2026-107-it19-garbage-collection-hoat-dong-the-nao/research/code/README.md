# Code — IT-19 Garbage Collection

Môi trường chạy: Python 3.9.6 (macOS system python, arm64) — xem `env.txt`. Chạy 2026-12-08, có `timeout 20`.
Lưu ý: docs Python bản mới (3.14) mô tả khác một chút ở `gc.collect()` và threshold; kết quả dưới đây chỉ chứng thực cho 3.9.6.

- `cycle_demo.py` -> `cycle_demo.out`: (1) không vòng: `del` là bị thu ngay; (2) vòng x<->y: `del` chưa thu, `gc.collect()` mới thu, trả về 4; (3) còn giữ tham chiếu (list) thì gc.collect() không thu; (4) `weakref.ref([..])` -> TypeError.
- `count_demo.py` -> `count_demo.out`: giải thích số 4 = 2 `Node` + 2 `__dict__` của chúng (dùng DEBUG_SAVEALL).
