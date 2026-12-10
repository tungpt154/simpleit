"""typing.Final không chặn gán lại lúc chạy (chỉ trình kiểm tra kiểu như mypy báo lỗi)."""
import sys
from typing import Final

RETURN_WINDOW_DAYS: Final = 14
print("python", sys.version.split()[0])
print("trước:", RETURN_WINDOW_DAYS)
RETURN_WINDOW_DAYS = 30  # trình kiểm tra kiểu sẽ báo lỗi; runtime thì không
print("sau  :", RETURN_WINDOW_DAYS)
print("không có ngoại lệ nào được ném ra khi gán lại")
