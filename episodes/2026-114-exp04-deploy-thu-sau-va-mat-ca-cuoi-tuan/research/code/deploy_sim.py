"""Mô phỏng (GIẢ ĐỊNH, không phải số đo thực): so ba cách phát hành một bản lỗi.

A  : phát hành 100% ngay, không rollback (phải sửa tiến lên - fix forward).
A2 : phát hành 100% ngay, có rollback đã thử (quay lại sau ROLLBACK_MIN phút kể từ lúc phát hiện).
B  : triển khai dần 5% -> 25% -> 100%, kiểm tra tỉ lệ lỗi sau mỗi bước, tự rollback nếu vượt ngưỡng.

Mọi tham số là GIẢ ĐỊNH của ví dụ, in ra ở đầu output. Chỉ dùng thư viện chuẩn.
"""
import math
import random
import statistics

# --- Tham số giả định -------------------------------------------------
USERS = 20_000            # người dùng hoạt động
REQ_PROB = 0.05           # xác suất mỗi người gửi 1 request trong 1 phút
STAGES = [0.05, 0.25, 1.0]  # tỉ lệ người dùng thấy bản mới
STAGE_MIN = 10            # phút theo dõi mỗi bước (bước cuối: không cần chờ)
THRESHOLD = 0.01          # ngưỡng tỉ lệ lỗi để dừng/rollback (1%)
MIN_REQ = 100             # tối thiểu số request bản mới để dám kết luận
ROLLBACK_MIN = 10         # phút để rollback đã thử (A2, B)
FIX_FORWARD_MIN = 240     # phút để sửa tiến lên khi không có rollback (A) - giả định
HORIZON = 24 * 60         # chỉ đếm 24 giờ đầu
SEEDS = range(100, 120)   # 20 lần chạy, hạt giống cố định


LOG_Q = math.log(1.0 - REQ_PROB)


def n_exposed(cohort_sorted, exposure):
    """Số người dùng có ngưỡng < exposure (danh sách đã sắp xếp)."""
    import bisect
    return bisect.bisect_left(cohort_sorted, exposure)


def run(process, bug_rate, detect_min, seed):
    rng = random.Random(seed)
    # mỗi người dùng có "ngưỡng" cố định -> thuộc nhóm bản mới khi ngưỡng < tỉ lệ stage
    cohort = [rng.random() for _ in range(USERS)]
    order = sorted(range(USERS), key=lambda u: cohort[u])      # người dùng sắp theo ngưỡng
    cohort_sorted = [cohort[u] for u in order]
    hit = set()          # người dùng đã gặp ít nhất 1 lỗi
    failed = 0           # tổng request lỗi
    bad_minutes = 0      # số phút còn chạy bản lỗi
    stage_i = 0
    stage_start = 0
    detected_at = None
    end_bad = None       # phút bản lỗi bị gỡ
    new_req = new_err = 0
    for minute in range(HORIZON):
        if process == "A":
            exposure = 1.0
            if detected_at is None and minute >= detect_min:
                detected_at = minute
                end_bad = minute + FIX_FORWARD_MIN
        elif process == "A2":
            exposure = 1.0
            if detected_at is None and minute >= detect_min:
                detected_at = minute
                end_bad = minute + ROLLBACK_MIN
        else:  # B
            exposure = STAGES[stage_i]  # giữ tỉ lệ của bước hiện tại trong lúc rollback
        if end_bad is not None and minute >= end_bad:
            break
        bad_minutes += 1
        # Mỗi phút: mỗi người dùng đang thấy bản mới gửi request với xác suất REQ_PROB.
        # Dùng "nhảy theo phân phối hình học" để chỉ duyệt các người dùng có request
        # (kết quả tương đương lấy mẫu từng người, nhưng nhanh hơn ~20 lần).
        n_exp = n_exposed(cohort_sorted, exposure)
        i = -1
        while True:
            i += 1 + int(math.log(1.0 - rng.random()) / LOG_Q)
            if i >= n_exp:
                break
            new_req += 1
            if rng.random() < bug_rate:
                new_err += 1
                failed += 1
                hit.add(order[i])
        if process == "B" and end_bad is None and minute + 1 - stage_start >= STAGE_MIN:
            rate = new_err / new_req if new_req else 0
            if new_req >= MIN_REQ and rate > THRESHOLD:
                detected_at = minute + 1
                end_bad = minute + 1 + ROLLBACK_MIN
            elif stage_i < len(STAGES) - 1:
                stage_i += 1
                stage_start = minute + 1
                new_req = new_err = 0
            else:
                # đã 100% và qua kiểm tra: sau đó chỉ còn phát hiện qua báo cáo người dùng
                stage_start = minute + 1
                new_req = new_err = 0
                if detected_at is None and minute + 1 >= detect_min:
                    detected_at = minute + 1
                    end_bad = minute + 1 + ROLLBACK_MIN
    return len(hit), failed, bad_minutes, detected_at


def main():
    print("MÔ PHỎNG - tham số giả định, không phải số đo thực")
    print(f"USERS={USERS} REQ_PROB={REQ_PROB}/phút STAGES={STAGES} STAGE_MIN={STAGE_MIN} "
          f"THRESHOLD={THRESHOLD} MIN_REQ={MIN_REQ} ROLLBACK_MIN={ROLLBACK_MIN} "
          f"FIX_FORWARD_MIN={FIX_FORWARD_MIN} seeds={SEEDS.start}..{SEEDS.stop-1}")
    print("Trung bình 20 lần chạy; 'detect' = phút (kể từ lúc phát hành) mà người trực/ báo cáo người dùng phát hiện ở A, A2 và là phương án dự phòng của B")
    print()
    for bug_rate in (0.30, 0.05, 0.003):
        for detect_min in (30, 180):
            print(f"bug_rate={bug_rate:.1%} detect={detect_min} phút")
            for p in ("A", "A2", "B"):
                rs = [run(p, bug_rate, detect_min, s) for s in SEEDS]
                users = statistics.mean(r[0] for r in rs)
                failed = statistics.mean(r[1] for r in rs)
                mins = statistics.mean(r[2] for r in rs)
                print(f"  {p:2s} người bị ảnh hưởng={users:8.0f} ({users/USERS:6.1%})  "
                      f"request lỗi={failed:9.0f}  phút chạy bản lỗi={mins:6.0f}")
        print()


if __name__ == "__main__":
    main()
