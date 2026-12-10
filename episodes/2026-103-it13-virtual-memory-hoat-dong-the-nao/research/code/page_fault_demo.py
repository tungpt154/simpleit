"""Minh hoạ: cấp phát bộ nhớ ảo chưa tốn RAM; chạm vào từng trang mới sinh page fault.
Chạy: python3 page_fault_demo.py
Lưu ý: ru_minflt là số page fault "nhẹ" (không cần đọc đĩa); số chính xác phụ thuộc OS.
"""
import mmap
import resource

page = mmap.PAGESIZE
n_pages = 1000
m = mmap.mmap(-1, n_pages * page)  # ánh xạ ẩn danh, chưa chạm vào


def minflt():
    return resource.getrusage(resource.RUSAGE_SELF).ru_minflt


print(f"page size = {page} bytes ({page // 1024} KiB)")
before = minflt()
for i in range(n_pages):
    m[i * page] = 1  # chạm 1 byte mỗi trang
after = minflt()
print(f"chạm {n_pages} trang -> minor page fault tăng {after - before}")
before = minflt()
for i in range(n_pages):
    m[i * page] = 2  # chạm lại: trang đã có mặt
print(f"chạm lại {n_pages} trang -> minor page fault tăng {minflt() - before}")
