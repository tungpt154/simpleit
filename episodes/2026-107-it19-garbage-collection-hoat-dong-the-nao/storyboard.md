# Storyboard — IT-19 Garbage Collection hoạt động thế nào?

Chi tiết cảnh, cue map, âm thanh: `video/TREATMENT.md`. Style `whiteboard` (đổi từ `data-physical`, lý do ở TREATMENT §0), 1080×1920, 24 fps, tâm x=540.

## Chữ trên màn hình (cần delta fact-check; ngoài lời đọc và script)

| Nhịp | Chữ | Nguồn / ghi chú |
|---|---|---|
| 1 | `x.other, y.other = y, x` / `del x, y` | nguyên dòng từ `onscreen_demo.py` (script ghi 3 dòng `x.other = y` / `y.other = x` / `del x, y`, không có trong tệp đã chạy). **MỚI so với script** |
| 1 | "Ví dụ minh hoạ, Python 3.9.6" / "đã gc.disable()" | script; 3.9.6 từ `env.txt` |
| 1 | "còn sống: True True" | kết quả `onscreen_demo.out` dòng 1 |
| 1 | nhãn nam châm `x`, `y` | tên biến trong code |
| 2 | "GARBAGE COLLECTION", "chương trình", "không còn truy cập được", "→ có thể bị thu hồi" | script; "chương trình" là nhãn ô nguồn (mới, lấy từ VO "từ chương trình") |
| 3 | "CÁCH 1: TRUY VẾT", "gốc", "gốc: cách hiểu chung", "mark-and-sweep (McCarthy, 1960)" | script (dấu `:` thay `·`) |
| 4 | "CÁCH 2: ĐẾM THAM CHIẾU", "bộ đếm", số 2 → 1 → 0, "về 0 → giải phóng", "CPython" | script |
| 5 | "ĐIỂM YẾU: CHU TRÌNH", "A", "B", số 1, "mỗi bên đếm = 1", "+ bộ phát hiện chu trình", "(CPython)" | script (hai mũi tên thay `A ⇄ B`) |
| 6 | "Ví dụ minh hoạ", `gc.disable()`, "sau del: True True", `gc.collect()` "→ 4", "Python 3.9.6", "sau collect: False False", "đã tắt GC tự động để minh hoạ" | script; "sau del:", "sau collect:" là nhãn mới; giá trị từ `.out`; không giải thích `__dict__` |
| 7 | `keep`, `z`, `keep.append(z); del z`, `gc.collect()`, "còn sống: True", `keep.clear()`, "còn sống: False" | dòng từ `cycle_demo.py`, kết quả từ `cycle_demo.out` mục 3; `keep`/`z` là nhãn khối (mới) |
| 8 | "TẮT ĐƯỢC BỘ THU CHU TRÌNH", "gc tự động" (nhãn công tắc, **chữ mới sau QA lần 1, cần delta fact-check**), `gc.disable()`, "chỉ khi chắc / không có chu trình" | script; công tắc = "tắt tự động" (xem fact-check lần 2) |
| 9 | (sau QA lần 1: một khối còn nối ở giữa x=540, hai khối cô lập đối xứng hai bên, tẩy cả hai) "GC thu cái", "KHÔNG CÒN TRUY CẬP ĐƯỢC", `keep`, "còn giữ tham chiếu", "→ còn sống", "Giọng đọc tạo bằng TTS (AI)" | script + nhãn TTS bắt buộc |

## Nhịp (thời điểm theo vo.json)

| # | Giờ | Vùng bảng | Việc chính |
|---|---|---|---|
| 1 | 0–6,2 | A | **hiện sẵn từ frame 0**: code, hai khối trỏ nhau, nhãn tên bị gỡ, kết quả True True |
| 2 | 6,5–14,1 | B | định nghĩa: nối được thì ở lại, cô lập thì có thể bị thu hồi |
| 3 | 14,4–26,7 | C | truy vết từ gốc, đánh dấu xanh, cục tẩy quét phần không đánh dấu |
| 4 | 27,0–37,9 | D | số đếm 2→1→0, khối bị tẩy, CPython |
| 5 | 38,2–46,7 | E | chu trình A, B đếm 1; bộ phát hiện chu trình |
| 6 | 47,0–55,7 | F | "màn hình" ví dụ chạy thật; im lặng thật 53,25–53,90 |
| 7 | 56,0–63,0 | G | list giữ khối, `gc.collect()` không thu, `keep.clear()` thì mất |
| 8 | 63,3–67,4 | H | công tắc gc gạt sang tắt, cảnh báo |
| 9 | 67,7–72,2 | I | tổng kết; kéo ra toàn bảng ở 67,9–68,05; im lặng 72,25–72,83; outro + nhãn TTS |

Lệch có chủ ý: chữ lớn viết tay không dùng `·`/`⇄`; hook 2 dòng code; cú kéo ra toàn bảng (zoom 0,27) và whip có mờ chuyển động là chuyển cảnh được phép vượt vùng an toàn.
