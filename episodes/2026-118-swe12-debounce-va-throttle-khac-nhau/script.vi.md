# Script (vi) — Debounce và Throttle khác nhau thế nào?

- **ID:** 2026-118-swe12-debounce-va-throttle-khac-nhau
- **Phiên bản:** v1
- **Số từ (VO):** 264 từ viết (ít số nhưng nhiều thuật ngữ Anh) → **Ước lượng:** ~75–82 s (cần TTS thử để đo)
- **Ý chính:** debounce chạy sau khi event ngừng đến một khoảng yên lặng; throttle chạy tối đa một lần mỗi khoảng.

## Phương án hook
1. "Cùng một chuỗi event, debounce chạy 2 lần, throttle chạy 4 lần. Vì sao?"
2. "Gõ vào ô tìm kiếm, nên gọi tìm mỗi phím hay chỉ khi dừng gõ?"
3. "Debounce và throttle đều giới hạn event, nhưng không giống nhau."
**Chọn:** #1 — lý do: con số và câu hỏi hiện đủ ngay frame đầu, nội dung chứng minh bằng mô phỏng (D1). Con số 2 và 4 phải hiện cùng nhãn "Ví dụ giả định".

## Kịch bản

| # | Thời điểm | VO (lời đọc) | On-screen (chữ/code) | Visual gợi ý | Nhãn |
|---|---|---|---|---|---|
| 1 | Theo VO | Cùng một chuỗi event, debounce chạy 2 lần, còn throttle chạy 4 lần. Vì sao? Xem ví dụ giả định này nhé. | Debounce: 2 lần / Throttle: 4 lần / Ví dụ giả định | Hai đồng hồ đếm ngược cạnh nhau; nhãn "Ví dụ giả định" suốt phần ví dụ | ASSUMPTION · D1 |
| 2 | Theo VO | Giả định có 13 event, cách nhau 100 mili giây. Rồi im lặng một lúc, và thêm 2 event nữa. Cả hai cách đều dùng khoảng chờ 500 mili giây. | 13 event · mỗi 100 ms / nghỉ / thêm 2 event / wait = 500 ms | Trục thời gian 0 đến 3100 ms, 15 vạch event | ASSUMPTION · D1 |
| 3 | Theo VO | Debounce gộp các lần gọi sát nhau thành một. Nó chờ đến khi event ngừng đến. Mỗi event mới làm đồng hồ đếm lại từ đầu. | Debounce / event mới = đếm lại | Đồng hồ bị reset mỗi vạch event | FACT · S1 |
| 4 | Theo VO | Event cuối của đợt đầu ở 1200. Yên lặng đủ 500 mili giây, debounce mới chạy, ở 1700. Đợt sau chạy ở 3600. | Chạy ở: 1700, 3600 | Đồng hồ về 0 ở 1700 và 3600 | FACT · S1 · D1 |
| 5 | Theo VO | Throttle thì khác. Event vẫn đến liên tục, nhưng nó chỉ cho chạy tối đa một lần trong mỗi khoảng 500 mili giây. | Throttle / tối đa 1 lần mỗi 500 ms | Nhịp cố định, event giữa nhịp bị bỏ | FACT · S2 · S3 |
| 6 | Theo VO | Trong mô phỏng này, nó chạy ngay ở event đầu tiên: 0, 500 và 1000. Đợt sau chạy ở 3000. | Chạy ở: 0, 500, 1000, 3000 | Bốn vạch sáng trên trục | FACT · D1 |
| 7 | Theo VO | Theo tài liệu MDN, ô tìm kiếm là ví dụ điển hình của debounce: chờ người dùng dừng gõ rồi mới xử lý. | Ô tìm kiếm → debounce / MDN | Thẻ ô tìm kiếm | FACT · S1 |
| 8 | Theo VO | Còn sự kiện scroll là ví dụ điển hình của throttle. | Scroll → throttle / MDN | Thẻ thanh cuộn | FACT · S2 |
| 9 | Theo VO | Lưu ý, đây là mô hình đơn giản: debounce chỉ chạy ở cuối đợt, throttle chỉ chạy ở đầu. Lodash cho chọn chạy ở đầu, ở cuối, hoặc cả hai, nên kết quả thư viện thật có thể khác. | Mô hình đơn giản, không phải lodash / leading · trailing / lodash: throttle mặc định chạy cả đầu và cuối | Chú thích nhỏ, 2 nhãn leading, trailing | FACT · S1 · S3 |
| 10 | Theo VO | Tóm lại: debounce chờ yên lặng rồi chạy một lần. Throttle chạy đều, tối đa một lần mỗi khoảng. Chọn cái nào là tuỳ bạn cần phản hồi vào lúc nào. | Debounce: chờ yên lặng / Throttle: tối đa 1 lần mỗi khoảng | Hai đồng hồ cạnh nhau, câu chốt | FACT · S1 · S2 (hai câu đầu); câu "Chọn cái nào…" = DIỄN GIẢI/ĐIỀU KIỆN, không phải FACT |

Nhãn: `FACT [S#]` · `OPINION` · `EXPERIENCE` · `ASSUMPTION` · `[UNVERIFIED]`. Không có OPINION/EXPERIENCE. Câu "chọn cái nào là tuỳ…" là mệnh đề điều kiện, không phải xếp hạng.

## Code trên màn hình
Python 3 (xem `research/code/sim.py`, đã chạy; số trên hình do `onscreen_sim.py` sinh và assert, `onscreen.json`):
```python
def debounce_runs(events, wait):
    runs = []
    for i, t in enumerate(events):
        nxt = events[i + 1] if i + 1 < len(events) else None
        if nxt is None or nxt - t >= wait:
            runs.append(t + wait)
    return runs

def throttle_runs(events, wait):
    runs, last = [], None
    for t in events:
        if last is None or t - last >= wait:
            runs.append(t)
            last = t
    return runs
# events 0,100..1200, 3000, 3100 · wait 500
# debounce [1700, 3600] · throttle [0, 500, 1000, 3000]
```
Nếu storyboard không cần hiện code, chỉ hiện kết quả; code là mô phỏng giả định, không phải thư viện.

## Takeaway (1 câu)
Debounce chờ yên lặng rồi chạy một lần; throttle chạy tối đa một lần mỗi khoảng.

## Ghi chú cho fact-checker
- Chỗ đã đơn giản hoá: debounce = chỉ trailing, throttle = chỉ leading (cách "thường dùng" theo S1/S2); đã nói rõ ở nhịp 9. Lodash mặc định throttle là cả hai edge (S3), nên số lần chạy 4 chỉ đúng cho mô hình này.
- "Mỗi event mới làm đồng hồ đếm lại" suy từ S1 (batch tính từ lần gọi trước, trailing edge tính từ lần gọi cuối); câu nguyên văn lodash về "kể từ lần gọi cuối" chưa đọc được trong đoạn đã mở.
- "Đồng hồ" trong lời đọc là hình ảnh hoá, không có trong nguồn.
- Số 13, 100, 500, 1200, 1700, 3000, 3600... đều giả định/lấy từ D1; không phải "giá trị chuẩn".
- Cụm "MDN" chỉ đại diện tài liệu S1/S2.
