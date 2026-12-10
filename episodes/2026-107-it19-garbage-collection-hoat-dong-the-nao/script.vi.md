# Script (vi) — Garbage Collection hoạt động thế nào?

- **ID:** 2026-107-it19-garbage-collection-hoat-dong-the-nao
- **Phiên bản:** v1.1 (2026-12-08, sau fact-check lần 1)
- **Số từ (VO):** khoảng 265 từ viết (đã bớt 8 từ ở nhịp 8; tách bằng dấu cách, chưa gồm outro cố định). Có 3 con số (0, 1960; số 4 không đọc) và vài thuật ngữ đọc theo chữ cái/tiếng Anh. **Ước lượng:** 78–86 s lời đọc; bắt buộc đo lại bằng TTS (`render.py --verify 3`). Nếu quá 82 s, cắt theo thứ tự: nhịp 8, nửa sau nhịp 4, nhịp 3.
- **Ý chính:** Garbage Collection thu hồi bộ nhớ của đối tượng không còn truy cập được; cách tìm "rác" khác nhau (truy vết từ gốc, đếm tham chiếu), và việc đó có chi phí.
- **Style (Lemo, gợi ý từ brief):** `data-physical`; motion-producer được đổi nếu STYLE.md không hợp, phải ghi lý do.

## Phương án hook
1. "Hai đối tượng trỏ vào nhau. Mình xoá cả hai tên bằng del. Vậy mà trong ví dụ này, chúng vẫn còn sống. Vì sao?" (tình huống cụ thể; được chứng minh bởi nhịp 5–6 và `cycle_demo.out` dòng 3)
2. "`del` có giải phóng bộ nhớ không? Với hai đối tượng trỏ vào nhau trong ví dụ này thì chưa." (câu hỏi, cùng bằng chứng)
3. "Bạn xoá biến, nhưng đối tượng không biến mất. Xem một ví dụ giả định trong Python." (nhẹ hơn, ít cụ thể hơn)

**Chọn:** #1. Lý do: mở bằng tình huống cụ thể trong 3 giây, không hứa gì ngoài nội dung (chu trình vẫn sống sau `del` khi GC tự động tắt, chạy thật trên Python 3.9.6). Hook đặt "trong ví dụ này" để không khái quát cho mọi hoàn cảnh (GC tự động có thể chạy bất kỳ lúc nào, notes mục Sắc thái).

## Kịch bản

| # | Thời điểm | VO (lời đọc) | On-screen (chữ/code) | Visual gợi ý | Nhãn |
|---|---|---|---|---|---|
| 1 | 0–6s | Hai đối tượng trỏ vào nhau. Mình xoá cả hai tên bằng del. Vậy mà trong ví dụ này, chúng vẫn còn sống. Vì sao? | `x.other, y.other = y, x` / `del x, y` / còn sống: True True / "Ví dụ minh hoạ, Python 3.9.6, đã gc.disable()" | Frame đầu hiện trọn code 2 dòng và kết quả `True True` cùng nhãn ví dụ; hai khối trỏ vòng vào nhau, hai nhãn tên `x`, `y` bị gỡ nhưng khối vẫn còn | ASSUMPTION (ví dụ do mình viết) · FACT [S4] (phần "còn sống sau del" = kết quả chạy `research/code/cycle_demo.py`) |
| 2 | 6–15s | Đây là chuyện của garbage collection, tức là tự thu hồi bộ nhớ. Quy tắc chung: đối tượng không còn truy cập được từ chương trình thì có thể bị thu hồi. | GARBAGE COLLECTION / không còn truy cập được → có thể bị thu hồi | Hai nhóm khối: nhóm nối được tới chương trình (sáng), nhóm bị cô lập (mờ, nhãn "rác") | FACT [S4] |
| 3 | 15–26s | Cách thứ nhất là truy vết. Đi từ các gốc, thường hiểu là biến toàn cục và biến trên stack, đánh dấu mọi thứ với tới được. Phần không được đánh dấu thì thu hồi. Đó là mark-and-sweep, có từ ý tưởng của McCarthy năm 1960. | CÁCH 1 · TRUY VẾT / gốc → đánh dấu → thu phần còn lại / mark-and-sweep (McCarthy, 1960) / "gốc: cách hiểu chung" | Từ ô "gốc" các mũi tên chạy dọc đồ thị, khối được tới thì sáng, khối không sáng bị quét đi. Chú thích nhỏ "gốc = cách hiểu chung" | FACT [S7] (truy vết, mark rồi thu phần không đánh dấu) · "gốc = biến toàn cục + stack": cách hiểu chung, không có nguồn trực tiếp |
| 4 | 26–37s | Cách thứ hai là đếm tham chiếu. Mỗi đối tượng có một bộ đếm số nơi đang trỏ tới nó. Bộ đếm về 0 thì giải phóng. CPython dùng cách này, nên phần lớn đối tượng được thu ngay khi không còn ai với tới. | CÁCH 2 · ĐẾM THAM CHIẾU / bộ đếm: 2 → 1 → 0 / về 0 → giải phóng / CPython | Một khối có số đếm nhỏ ở góc; mũi tên đến bị gỡ từng cái, số giảm 2, 1, 0, khối biến mất | FACT [S5, S4, S6] |
| 5 | 37–46s | Nhưng có điểm yếu: chu trình. A trỏ B, B trỏ A, nên không bộ đếm nào về 0, dù không ai ngoài còn với tới. Vì thế CPython có thêm bộ phát hiện chu trình. | ĐIỂM YẾU: CHU TRÌNH / A, B (hai mũi tên trỏ nhau): mỗi bên đếm = 1 / + bộ phát hiện chu trình (CPython) | Hai khối A, B trỏ vòng, mỗi khối giữ số 1 dù bị cô lập; sau đó một vòng quét bao quanh cả hai | FACT [S6, S1, S4] |
| 6 | 46–56s | Trong ví dụ giả định này, mình đã tắt GC tự động bằng gc.disable(). Sau del, hai đối tượng vẫn còn. Gọi gc.collect() thì mới biến mất. | `gc.disable()` / sau del: True True / `gc.collect()` → 4 (Python 3.9.6) / sau collect: False False / Ví dụ minh hoạ | Màn hình terminal mô phỏng hiện đủ code và kết quả chạy thật; con số `4` luôn hiện kèm nhãn "Python 3.9.6", không giải thích `__dict__`, VO không đọc số 4. Chú thích "đã tắt GC tự động để minh hoạ" | ASSUMPTION (ví dụ do mình viết) · FACT [S1, S2] · FACT (kết quả chạy `cycle_demo.py`, `count_demo.out`) |
| 7 | 56–66s | Nhưng GC không chống được rò rỉ. Nếu một list vẫn giữ tham chiếu, đối tượng còn truy cập được, nên gc.collect() cũng không thu. | `keep.append(z); del z` / `gc.collect()` / còn sống: True / `keep.clear()` → còn sống: False | List `keep` vẫn có mũi tên tới khối `z`; khối vẫn sáng sau khi quét; gỡ mũi tên cuối thì khối mới mất | FACT [S4] · FACT (kết quả chạy `cycle_demo.py` mục 3) |
| 8 | 66–72s | Python cho phép tắt bộ thu chu trình, nếu bạn chắc chương trình không tạo chu trình. | TẮT ĐƯỢC BỘ THU CHU TRÌNH / `gc.disable()` / chỉ khi chắc không có chu trình | Một công tắc `gc` gạt sang tắt, kèm cảnh báo nhỏ "chỉ khi chắc không có chu trình" | FACT [S1] |
| 9 | 72–78s | Nhớ nhé: GC thu thứ không còn truy cập được. Còn giữ tham chiếu thì còn sống. | GC thu cái KHÔNG CÒN TRUY CẬP ĐƯỢC / còn giữ tham chiếu → còn sống | Hai khối: khối nối được thì sáng "còn sống", khối cô lập thì mờ "bị thu". Sau đó outro cố định tự nối | FACT [S4] |

Nhãn: `FACT [S#]` · `OPINION` · `EXPERIENCE` · `ASSUMPTION` · `[UNVERIFIED]`

Ghi chú hình thức: không có `OPINION`/`EXPERIENCE` trong tập này. Thời điểm là ước lượng, cần đo lại sau TTS. Không có `[UNVERIFIED]` nào.

## Code trên màn hình
Python 3, chạy được, lưu ở `research/code/cycle_demo.py` (chạy trên Python 3.9.6; kết quả ở `cycle_demo.out`, `count_demo.out`). Hiển thị rút gọn, nhất quán với file gốc (mọi dòng lấy nguyên văn, bỏ phần in):

```python
import gc, weakref
class Node:
    def __init__(self, name):
        self.name = name
        self.other = None
gc.disable()
gc.collect()
x, y = Node("x"), Node("y")
x.other, y.other = y, x
rx, ry = weakref.ref(x), weakref.ref(y)
del x, y
print(rx() is not None, ry() is not None)  # True True
print(gc.collect())                         # 4 (3.9.6)
print(rx() is not None, ry() is not None)  # False False
```

Lưu ý: bản rút gọn trên không nằm trong file gốc dạng liền khối; production phải chạy lại đúng đoạn hiển thị, lưu thành tệp trong `research/code/` và đối chiếu output trước khi lên hình (không gõ tay kết quả).

## Takeaway (1 câu)
GC thu hồi thứ không còn truy cập được; còn giữ tham chiếu thì đối tượng vẫn sống.

## Khẳng định cần fact-check

| ID | Khẳng định (trong VO/hình) | Nguồn | Mức chắc chắn |
|---|---|---|---|
| C1 | Đối tượng không còn truy cập được thì "có thể" bị thu hồi (spec không bắt buộc, không đảm bảo thời điểm) | S4 | verified |
| C2 | Truy vết: đi từ gốc, đánh dấu cái với tới được, thu phần không đánh dấu = mark-and-sweep từ McCarthy 1960 | S7 | verified (nguồn do công cụ fetch tóm tắt, cần mở lại đối chiếu) |
| C3 | "Gốc thường hiểu là biến toàn cục và biến trên stack" | Không có nguồn trực tiếp (S7 chỉ có "base registers"); cách hiểu chung, không gắn [S7] | partial (không phải định nghĩa của Python; VO và hình đều ghi "thường hiểu"/"cách hiểu chung") |
| C4 | Đếm tham chiếu: về 0 thì giải phóng | S5 | verified |
| C5 | CPython dùng đếm tham chiếu, "phần lớn đối tượng thu ngay khi không còn ai với tới" (không đảm bảo mọi trường hợp) | S4, S6 | verified |
| C6 | Chu trình là điểm yếu của đếm tham chiếu; "A trỏ B, B trỏ A thì không bộ đếm nào về 0" (diễn đạt đơn giản hoá) | S6 | verified |
| C7 | CPython có bộ phát hiện chu trình bổ sung | S1, S4, S6 | verified |
| C8 | `gc.disable()` tắt thu gom tự động; tắt được nếu chắc không có chu trình | S1 | verified |
| C9 | Trong ví dụ: sau del (có vòng) còn sống True True; sau `gc.collect()` còn False False (Python 3.9.6, đã gc.disable) | code `cycle_demo.py`/`.out` | verified (chạy thật 3.9.6; chưa chạy 3.12+, VO/hình không nói "mọi bản") |
| C10 | `gc.collect()` trả 4 trên 3.9.6 (chỉ hiện số kèm nhãn "Python 3.9.6"; không giải thích `__dict__`, VO không đọc số) | S2, `count_demo.out` | verified cho 3.9.6; docs mới nói khác ([S1]), không khái quát |
| C11 | Còn tham chiếu (list giữ) thì `gc.collect()` không thu; bỏ tham chiếu cuối thì mất | S4, `cycle_demo.py` mục 3 | verified |
| C12 | Python cho phép tắt bộ thu chu trình, nếu chắc không tạo chu trình (đã xoá câu "Thu gom có chi phí" và chữ "Nên") | S1 (nguyên văn "you can disable the collector if you are sure your program does not create reference cycles") | verified |
| C13 | weakref dùng trong code để kiểm tra "còn sống"; không giữ đối tượng sống | S3 | verified (chỉ nằm trong code; VO không nói tới weakref) |

## Ghi chú cho fact-checker (điểm rủi ro)
- **Nhịp 8 (khẳng định 12):** đã bỏ mọi nói về chi phí GC; chỉ còn câu bám S1. Cần fact-checker đọc lại nhịp 8 và nhãn nhịp 3.
- **"Gốc = biến toàn cục + stack" (nhịp 3):** chỉ là cách hiểu chung; đã ghi "thường hiểu" và chú thích trên hình.
- **`gc.collect()` trả 4 (nhịp 6):** chỉ nêu trên 3.9.6 kèm giải thích 2 Node + 2 `__dict__`; VO không đọc con số. Docs bản mới mô tả giá trị trả về khác (S1 vs S2).
- **"CPython dùng cách này" (nhịp 4):** không nói mọi ngôn ngữ dùng đếm tham chiếu; không nhắc JVM/Go/.NET; không nêu ngưỡng generation; không nhắc generational.
- **Mark-and-sweep (nhịp 3):** Python không dùng mark-sweep thuần, VO không nói như vậy (chỉ giới thiệu như một cách, sau đó chuyển sang CPython). Cần xác nhận S7 từng chữ vì nguồn qua tóm tắt.
- **Hook:** "vẫn còn sống" đúng chỉ khi GC tự động tắt hoặc chưa kịp chạy; đã ghi "trong ví dụ này" và nhãn `gc.disable()` ngay frame đầu.
- Không nhắc `__del__`, finalizer.

## Thay đổi sau fact-check lần 1
1. Nhịp 8 (major #13/#14): xoá câu "Thu gom có chi phí, tuỳ thuật toán" và chữ "Nên". VO mới: "Python cho phép tắt bộ thu chu trình, nếu bạn chắc chương trình không tạo chu trình." Tiêu đề hình đổi thành "TẮT ĐƯỢC BỘ THU CHU TRÌNH". Nhãn còn `FACT [S1]`. Thời điểm nhịp 8–9 dịch lại (66–72s, 72–78s).
2. Nhịp 3 (minor #5): "gốc = biến toàn cục + stack" ghi là cách hiểu chung, không có nguồn trực tiếp, không gắn [S7]. Chú thích "gốc: cách hiểu chung" trên hình giữ nguyên.
3. Nhịp 6 (minor #11): giữ nhãn "Python 3.9.6" cạnh `gc.collect()` → 4; bỏ chú thích "2 Node + 2 `__dict__`"; VO không đọc số 4.
4. `research/sources.md` S7: "mục c. Free-Storage List" đổi thành "mục 4 (The LISP Programming System)" (theo fact-check #4).
5. Bảng khẳng định (mục 3, 10, 12) và ghi chú rủi ro cập nhật cho khớp. Cần fact-checker đọc lại nhịp 8 và nhãn nhịp 3; không cần chạy lại code.

## Danh sách thuật ngữ tiếng Anh cho `pronunciation.tsv`
Giữ nguyên chữ Latin trong VO và phụ đề; thử biến thể bằng `en_check.py` nếu ASR không ổn.

| Thuật ngữ | Đề xuất ghi ban đầu (tts) | Ghi chú |
|---|---|---|
| garbage collection | garbage collection | đọc cả cụm |
| GC | G C | tách chữ cái |
| del | del | đọc "del" (từ khoá Python); thử "delete" nếu ASR sai |
| stack | stack | |
| mark-and-sweep | mark and sweep | bỏ gạch nối |
| McCarthy | McCarthy | tên riêng, cần nghe |
| CPython | C Python | thử biến thể |
| gc.disable() | G C dot disable | đọc phần mã; thử |
| gc.collect() | G C dot collect | đọc phần mã; thử |
| list | list | |
| Node / `__dict__` | không đọc (chỉ trên hình) | |
| Python | Python | |

Số trong VO (viết chữ số): `0` (nhịp 4), `1960` (nhịp 3). `pronunciation.tsv` chuyển thành "không", "một nghìn chín trăm sáu mươi". Các số 2, 1 nằm trên hình, không đọc.
