# Fact-check — 2026-107-it19-garbage-collection-hoat-dong-the-nao

- **Script đã kiểm:** script.vi.md (v1.0)
- **Người/agent kiểm:** fact-checker
- **Ngày:** 2026-12-08
- **Kết quả:** lần 1 failed (1 major); lần 2 (v1.1) passed, xem mục "Lần kiểm 2" cuối file

Nguồn đã tự mở lại 2026-12-08: S1 (gc, bản "3"), S4 (datamodel 3.1), S6 (InternalDocs), S7 (McCarthy). Các nguồn S2, S3, S5 dựa trích dẫn của researcher, không mở lại vì chỉ hỗ trợ khẳng định phụ (S2 chỉ để giải thích số 4 trên 3.9).

## Khẳng định

| # | Khẳng định | Vị trí | Loại | Nguồn | Verdict | Mức độ | Đề xuất |
|---|---|---|---|---|---|---|---|
| 1 | Hai đối tượng trỏ nhau, `del x, y`, vẫn còn sống (GC tự động đã tắt) | VO+hình nhịp 1 | ASSUMPTION + FACT | code | verified (3.9.6) | — | Giữ "trong ví dụ này" + nhãn `gc.disable()` |
| 2 | Không còn truy cập được thì "có thể" bị thu hồi | VO nhịp 2, 9 | FACT | S4 (mở lại, nguyên văn "may be garbage-collected") | verified | — | Giữ "có thể" |
| 3 | Truy vết từ gốc, đánh dấu cái với tới được, thu phần không đánh dấu | VO nhịp 3 | FACT | S7 (mở lại) | verified | — | Nguyên văn McCarthy: "finds all registers accessible from the base registers and makes their signs negative" và "puts all the registers whose signs were not changed ... back on the free-storage list" |
| 4 | "Mark-and-sweep, có từ ý tưởng của McCarthy năm 1960" | VO+hình nhịp 3 | FACT | S7 | verified, có sắc thái | minor | Bài là "Recursive Functions of Symbolic Expressions..., Part I", mục 4 (trang ghi April 1960). Bài chưa dùng tên "mark-and-sweep", tên là thuật ngữ về sau. Câu "có từ ý tưởng của McCarthy" đủ hedge, giữ được. Nên ghi nguồn trong sources.md là mục 4 "The LISP Programming System" (hiện ghi "mục c. Free-Storage List", chưa xác nhận tên mục "c.") |
| 5 | "Gốc, thường hiểu là biến toàn cục và biến trên stack" | VO + chú thích hình nhịp 3 | FACT (diễn giải chung) | S7 chỉ có "base registers"; S6 nói về biến C toàn cục/cục bộ trong ngữ cảnh khác | partially | minor | Chấp nhận: đã có hedge "thường hiểu" cộng chú thích "gốc: cách hiểu chung". Không được bỏ chú thích khi dựng. Nhãn trong script đang gắn [S7]; nên đổi thành "ASSUMPTION/cách hiểu chung, không có nguồn trực tiếp" cho trung thực |
| 6 | Đếm tham chiếu: về 0 thì giải phóng | VO nhịp 4 | FACT | S5 (trích của researcher) | verified | — | |
| 7 | "CPython dùng cách này, nên phần lớn đối tượng được thu ngay khi không còn ai với tới" | VO nhịp 4 | FACT | S4 (mở lại: "collects most objects as soon as they become unreachable") | verified; hedge "phần lớn" đủ | — | Khớp S4 gần nguyên văn; không nói mọi trường hợp, không nói mọi ngôn ngữ |
| 8 | Chu trình là điểm yếu; A trỏ B, B trỏ A thì không bộ đếm nào về 0 | VO nhịp 5 | FACT | S6 (mở lại: "does not handle reference cycles") | verified | — | Đơn giản hoá không thành sai |
| 9 | CPython có thêm bộ phát hiện chu trình | VO nhịp 5 | FACT | S1, S4 | verified | — | |
| 10 | Sau `del` còn True True; `gc.collect()` rồi False False | hình nhịp 6 | FACT (chạy code) | `onscreen_demo.py` | verified (3.9.6) | — | |
| 11 | `gc.collect()` → 4, chú thích "4 = 2 Node + 2 `__dict__` (kết quả trên 3.9.6)" | hình nhịp 6 | FACT (chạy code) | `count_demo.out` | verified cho 3.9.6 | minor | Docs bản mới: "sum of collected objects and uncollectable objects" (S1), docs 3.9: "number of unreachable objects found" (S2). Giá trị 4 gồm `__dict__` là chi tiết cài đặt 3.9; bản mới (3.11+ lưu thuộc tính khác) có thể ra số khác, chưa chạy được (xem mục Code). Giữ nhãn "3.9.6" cạnh con số; VO không đọc số này. Tốt nhất bỏ phần giải thích "2 Node + 2 `__dict__`" hoặc để nhỏ, không khái quát |
| 12 | List `keep` còn giữ tham chiếu thì `gc.collect()` không thu; `keep.clear()` thì mất | VO+hình nhịp 7 | FACT | S4, `cycle_demo.out` mục 3 | verified | — | Lưu ý: dòng hình `keep.clear()` → False chạy được vì refcount về 0 (không cần collect). Khớp output |
| 13 | "Thu gom có chi phí, tuỳ thuật toán." | VO nhịp 8 | FACT (đang gắn ASSUMPTION) | không nguồn | unsupported | **major** | Không nguồn đã đọc nào mô tả hay đo chi phí GC (S1 chỉ cho phép tắt/chỉnh). Là câu khẳng định đưa vào VO như sự thật, trái luật 2. Đề xuất xoá cả câu |
| 14 | "Nên Python cho tắt bộ thu chu trình, nếu bạn chắc chương trình không tạo chu trình." | VO nhịp 8 | FACT | S1 (nguyên văn: "you can disable the collector if you are sure your program does not create reference cycles") | verified phần tắt; từ "Nên" nối nhân quả với chi phí là unsupported | major (gộp với #13) | Sửa nguyên câu thành: "Python cho phép tắt bộ thu chu trình, nếu bạn chắc chương trình không tạo chu trình." (bám S1, không nêu lý do). Hoặc cắt hẳn nhịp 8 (script đã cho phép cắt nhịp này nếu quá thời lượng). Hình nhịp 8: bỏ tiêu đề "CÓ CHI PHÍ, TUỲ THUẬT TOÁN"; thay bằng "TẮT ĐƯỢC BỘ THU CHU TRÌNH" |
| 15 | GC không chống rò rỉ nếu còn giữ tham chiếu | VO nhịp 7 | FACT | S4 + code | verified | — | |
| 16 | Takeaway: GC thu thứ không còn truy cập được; giữ tham chiếu thì còn sống | VO nhịp 9 | FACT | S4 | verified | — | |
| 17 | Tiêu đề "Garbage Collection hoạt động thế nào?" / hook #1 | tiêu đề, nhịp 1 | — | — | verified | — | |

## Code
- Files: `research/code/cycle_demo.py` (+`.out`), `count_demo.py` (+`.out`), `onscreen_demo.py` (+`.out`, mới do fact-checker tạo: đúng bản rút gọn trong script, byte-for-byte từng dòng).
- Môi trường: Python 3.9.6 (macOS system, arm64). Chạy lại với `timeout 30 python3 -I`. Python 3.12+ không có sẵn trên máy; cố tải qua `uv` bị chặn, nên **chưa chạy trên 3.12+**.
- Kết quả: `onscreen_demo.py` in `True True` / `4` / `False False`, đúng như comment trên hình. `cycle_demo.py` output trùng `cycle_demo.out` (diff rỗng). `count_demo.py` in `collect -> 4`, `['Node','Node','dict','dict']`.
- Khớp lời nói: có. VO không đọc số 4, không nói "mọi bản Python". Số 4 phụ thuộc phiên bản; hình bắt buộc ghi 3.9.6. Khuyến nghị: nếu có điều kiện, con người chạy thêm trên 3.12/3.13 trước khi lên hình; nếu số khác, hoặc ghi cả hai hoặc bỏ số.
- Lưu ý khi dựng hình: dòng `gc.collect()` đầu và `gc.disable()` phải hiện trên hình (đã có trong bản rút gọn).

## Hook & tiêu đề
- Được nội dung chứng minh: có. "Trong ví dụ này" + nhãn `gc.disable()` ngăn khái quát; nhịp 5-6 trả lời "vì sao" (chu trình, bộ đếm không về 0). Không clickbait.

## Bảo mật, PII, ẩn danh
- [x] Không có thông tin nhạy cảm / PII
- [x] Không có EXPERIENCE nên không cần ẩn danh
- [x] Không phải nội dung SEC

## Hedge "phần lớn đối tượng được thu ngay"
Đủ: khớp S4 ("most objects as soon as they become unreachable"), không nói luôn luôn, không nói mọi ngôn ngữ. Không cần sửa.

## Tổng kết
- Blocker: 0 · Major: 1 (#13/#14, nhịp 8) · Minor: 3 (#4, #5, #11)
- `gates.fact_check: failed` cho tới khi nhịp 8 được sửa/xoá. Sau khi sửa, chỉ cần fact-checker đọc lại nhịp 8 (và đối chiếu lại nhãn nhịp 3), không cần chạy lại code.

---

## Lần kiểm 2 (delta, script v1.1) — 2026-12-08
- **Kết quả:** passed (0 blocker, 0 major)
- Đã mở lại S1 (docs.python.org/3/library/gc.html, bản "3"). Nguyên văn: "Since the collector supplements the reference counting already used in Python, you can disable the collector if you are sure your program does not create reference cycles." và "Disable automatic garbage collection." (gc.disable()).

| # | Mục kiểm | Verdict | Ghi chú |
|---|---|---|---|
| 13/14 | Nhịp 8: "Python cho phép tắt bộ thu chu trình, nếu bạn chắc chương trình không tạo chu trình." | verified (đã sửa major) | Bám sát S1 ("can disable" = "cho phép tắt"; "if you are sure ... does not create reference cycles"). Không còn khẳng định chi phí, không còn "Nên". Hình "TẮT ĐƯỢC BỘ THU CHU TRÌNH" / `gc.disable()` / "chỉ khi chắc không có chu trình" khớp S1. Lưu ý nhỏ khi dựng: `gc.disable()` theo docs tắt thu gom tự động, bộ thu chu trình vẫn gọi tay được bằng `gc.collect()`; công tắc trên hình nên hiểu là "tắt tự động", không nói "gỡ hẳn". |
| 5 | Nhịp 3: "gốc = biến toàn cục + stack" | verified (minor đã xử lý) | Nhãn đã tách: FACT [S7] chỉ cho truy vết/đánh dấu/thu phần không đánh dấu; phần gốc là "cách hiểu chung, không có nguồn trực tiếp". VO giữ hedge "thường hiểu", hình giữ chú thích. Khi dựng không được bỏ chú thích. |
| 11 | Nhịp 6: số 4 | verified cho 3.9.6 | Còn nhãn "Python 3.9.6", bỏ giải thích `__dict__`, VO không đọc số. Code đã chạy ở lần 1, nhịp 6 không đổi nên không chạy lại. |
| 4 | sources.md S7 | verified | Đã ghi "mục 4 (The LISP Programming System)". |
| — | Bảng khẳng định #3, #10, #12 trong script | khớp | Khớp với VO/hình v1.1; không có khẳng định mới. Rà các nhịp 1-7, 9: VO không đổi so với bản đã verified. |

- Còn tồn đọng (không chặn gate): chưa chạy trên Python 3.12+ (khuyến nghị con người chạy trước khi lên hình, hoặc giữ nhãn 3.9.6); TTS cần nghe lại theo quy tắc phát âm.
- Tổng kết lần 2: Blocker 0 · Major 0 · Minor 0 mới. `gates.fact_check: passed`.

## Thay đổi sau gate
- 2026-12-08 (bước giọng đọc): không cắt cụm VO nào. Lời đọc kết thúc 72.84 s, tổng gồm outro 75.6 s (≤ 82 / ≤ 88). VO không đọc số 4; "gc.disable()" đọc kèm "tắt G C tự động" (nhịp 6) nên đúng nghĩa tắt thu gom tự động.
- Chỉ thay đổi kỹ thuật: bảng "Khẳng định cần fact-check" trong script.vi.md đổi cột # thành C1..C13 (tránh render.py đọc nhầm thành nhịp VO). Cách đọc: del -> "delete", "garbage collection" -> "garbage, collection" (dấu phẩy để ASR PASS); nội dung không đổi.

---

## Delta fact-check chữ trên hình (style whiteboard) — 2026-12-08
- **Kết quả:** passed (0 blocker, 0 major, 3 minor). Không sửa script/storyboard/video.
- Chạy lại `python3 -I` (timeout 60, Python 3.9.6): `onscreen_demo.py` in `True True` / `4` / `False False` (khớp `onscreen_demo.out`); `onscreen_whiteboard.py` chạy qua mọi assert, `onscreen.json` khớp từng ký tự với `onscreen_demo.py` và `cycle_demo.out` mục 3 (`True` / `False`). Đã đối chiếu chuỗi trong `video/film.js` với bảng "Chữ trên màn hình" của storyboard và `exports/subtitles_vi.srt`.

| Dòng chữ trên hình | Verdict | Bằng chứng |
|---|---|---|
| Nhịp 1: `x.other, y.other = y, x` / `del x, y` (2 dòng, thay 3 dòng trong script) | verified, minor (script chưa đồng bộ) | Hai dòng khớp nguyên văn `onscreen_demo.py`; tương đương ngữ nghĩa với `x.other = y` / `y.other = x`. Script bảng nhịp 1 vẫn ghi 3 dòng. Sửa: scriptwriter cập nhật script, hoặc ghi nhận lệch có chủ ý |
| Nhịp 1: "còn sống: True True", "Ví dụ minh hoạ, Python 3.9.6", "đã gc.disable()", nhãn `x`, `y` | verified | `.out` dòng 1; `env.txt`; cờ giả định còn nguyên |
| Nhịp 2: nhãn ô "chương trình" | verified | Khớp VO "từ chương trình"; không thêm khẳng định |
| Nhịp 3: "CÁCH 1: TRUY VẾT", "gốc", "gốc: cách hiểu chung", "mark-and-sweep (McCarthy, 1960)" | verified (gate giữ) | film.js dòng 84-85 còn chú thích "gốc: cách hiểu chung" |
| Nhịp 4: "CÁCH 2: ĐẾM THAM CHIẾU", 2→1→0, "về 0 → giải phóng", "CPython" | verified | Như script đã pass (S5, S4, S6); đổi `·` thành `:` chỉ là hình thức |
| Nhịp 5: A, B hai mũi tên thay `A ⇄ B`, "mỗi bên đếm = 1", "+ bộ phát hiện chu trình" | verified | Cùng nghĩa với script (S6); nhịp 6/5 không có thêm số hay mệnh đề mới |
| Nhịp 6: "sau del:", "sau collect:", `gc.collect()` `→ 4`, "Python 3.9.6" cạnh → 4, "đã tắt GC tự động để minh hoạ" | verified (gate giữ) | Giá trị từ `onscreen.json`; film.js dòng 144-146 đặt nhãn "Python 3.9.6" ngay dưới → 4; không có `__dict__` trong film.js; SRT/VO không đọc số 4 |
| Nhịp 7: `keep`, `z`, `keep.append(z); del z`, `gc.collect()`, `keep.clear()`, còn sống True/False | verified | Dòng từ `cycle_demo.py`, kết quả `cycle_demo.out` mục 3 |
| Nhịp 8: công tắc `gc`, `gc.disable()`, "chỉ khi chắc" / "không có chu trình" (2 dòng) | verified, minor (xem dưới) | Hai dòng cộng lại đúng câu bám S1 "if you are sure ... does not create reference cycles" |
| Nhịp 9: "GC thu cái KHÔNG CÒN TRUY CẬP ĐƯỢC", `keep`, "còn giữ tham chiếu", "→ còn sống", nhãn TTS | verified | Như script (S4); có nhãn TTS |

### Minor
1. Script v1.1 (bảng nhịp 1 và nhịp 5) chưa đồng bộ với hình: 3 dòng so với 2 dòng, `A ⇄ B` so với hai mũi tên. Không sai về nội dung. Sửa: cập nhật script hoặc ghi nhận.
2. Công tắc nhịp 8: hình chỉ ghi "gc" và `gc.disable()`, **không có chữ "tắt tự động"** như producer báo (storyboard cũng không liệt kê). Docs: `gc.disable()` chỉ tắt thu gom tự động, `gc.collect()` vẫn gọi tay được (nhịp 6 vừa chứng minh). Công tắc "gc" gạt tắt cùng tiêu đề "TẮT ĐƯỢC BỘ THU CHU TRÌNH" có thể gây hiểu là gỡ hẳn bộ thu. VO bám S1 nên không chặn gate. Sửa đề xuất: thêm nhãn nhỏ "tự động" dưới công tắc (hoặc đổi nhãn thành "gc tự động").
3. Ẩn dụ "cục tẩy = bộ thu rác": ở nhịp 4 và 7 cục tẩy xoá khối khi số đếm về 0 / `keep.clear()` (do đếm tham chiếu, không do `gc.collect()`). Với người xem có thể hiểu tẩy = collector ở mọi chỗ. Hiện VO không nói sai (nhịp 7 chỉ nói `gc.collect()` không thu khi còn giữ). Chấp nhận; nếu muốn chặt hơn, ở nhịp 7 tẩy mũi tên bằng tay (bút) thay vì cục tẩy hoặc khối biến mất theo kiểu "đếm về 0", không mang vai bộ thu.

### Gate
- 'gốc: cách hiểu chung' nhịp 3: giữ. 'Python 3.9.6' cạnh → 4 nhịp 6: giữ. VO không đọc số 4: giữ (SRT không có). Không `__dict__`: giữ.
- `gates.fact_check` giữ `passed`.

---

## Delta fact-check lần 2 (sau QA) — 2026-12-08
- **Kết quả:** passed (0 blocker, 0 major, 0 minor mới). Không sửa script/storyboard/video.
- Chạy lại `python3 -I` (timeout 60, Python 3.9.6) `research/code/onscreen_whiteboard.py`: qua mọi assert, `onscreen.json` = `True True` / `4` / `False False`, keep `True`/`False`. Không đổi so với lần trước. Mở lại `video/film.js` (dòng 56-70, 160-179), `storyboard.md`, `captions/*.srt`.

| Mục | Verdict | Bằng chứng |
|---|---|---|
| Nhịp 8: nhãn công tắc "gc tự động" | verified (đóng minor #2 lần trước) | film.js dòng 165. S1: `gc.disable()` = "Disable automatic garbage collection". Tiêu đề "TẮT ĐƯỢC BỘ THU CHU TRÌNH" và `gc.disable()` giữ nguyên, bám S1 ("you can disable the collector if you are sure ... does not create reference cycles"). Nhãn "tự động" cộng với nhịp 6 (SRT: "mình đã tắt GC tự động") không phủ nhận `gc.collect()` gọi tay; không có chữ nào trên hình nói bộ thu bị gỡ hẳn hay `gc.collect()` không dùng được. |
| Nhịp 1: hook hiện sẵn từ frame 0 | verified | film.js dòng 58-67: mọi phần tử đánh dấu `pre:1`; chuỗi lấy từ `ONS` (onscreen.json), không đổi chữ/code so với bản đã duyệt. Không có khẳng định mới. Nhãn "Ví dụ minh hoạ, Python 3.9.6" và "đã gc.disable()" còn. |
| Nhịp 9: ba khối (giữa nối `keep`, hai bên cô lập đối xứng quanh x=540), tẩy cả hai khối bên | verified | Khối giữa (540,805) có mũi tên từ `keep` còn lại; khối (290,805) và (790,805) không có mũi tên, bị tẩy bằng `eraseAt` (vùng 160-380 và 700-920, đối xứng quanh 540). Khớp VO "GC thu thứ không còn truy cập được. Còn giữ tham chiếu thì còn sống" và chữ "KHÔNG CÒN TRUY CẬP ĐƯỢC" / "còn giữ tham chiếu → còn sống". Khối bị tẩy là khối KHÔNG truy cập được, không do đếm tham chiếu (không có số đếm ở nhịp 9) và không gắn nhãn `gc.collect()`, nên không gây hiểu sai nguyên nhân. Khớp code/kết quả đã chạy: ở nhịp 7 khối còn nối thì `gc.collect()` không thu (True), chỉ mất khi `keep.clear()` (False). Vai trò bộ thu của cục tẩy ở nhịp 9 chính là "GC thu cái không còn truy cập được", đúng ý. |
| Script bảng nhịp 1 (2 dòng) và nhịp 5 (hai mũi tên) | khớp hình | Đóng minor #1 lần trước. |
| Khẳng định mới | không có | Không thêm số liệu, API, phiên bản hay mệnh đề nào. |

- Còn tồn đọng (không chặn gate): storyboard mô tả nhịp 9 có 3 khối, script bảng nhịp 9 còn viết "hai khối" (chung ý, lệch chi tiết hình; scriptwriter có thể đồng bộ). Chưa chạy Python 3.12+ (giữ nhãn 3.9.6). Lưu ý cũ: cục tẩy ở nhịp 4/7 (đếm về 0, `keep.clear()`) không phải bộ thu; VO không nói sai.
- `gates.fact_check` giữ `passed`.
