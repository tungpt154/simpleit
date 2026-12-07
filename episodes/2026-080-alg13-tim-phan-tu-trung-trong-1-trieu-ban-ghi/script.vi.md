# Script (vi) — Tìm phần tử trùng trong 1 triệu bản ghi

- **ID:** 2026-080-alg13-tim-phan-tu-trung-trong-1-trieu-ban-ghi
- **Phiên bản:** v1 (2026-12-06)
- **Số từ (VO):** 267 từ (sau delta m5, m6) viết (đếm từ cách nhau bởi dấu cách trong cột VO; `1`, `1.0`, `O(n)` tính 1 từ; chưa tính outro). **Ước lượng:** ≈ 78 s ở 3,3 từ/s, cộng outro ≈ 3 s. VO có nhiều ký hiệu `O(...)` (đọc thành nhiều âm tiết: "ô của n bình phương"), nên **rủi ro vượt 82 s**: cắt theo mục "Thứ tự cắt". Chưa tổng hợp giọng thử; đo `vo.json` sau fact-check.
- **Ý chính:** Tìm phần tử trùng: so từng cặp tốn n(n-1)/2 phép so sánh, tức O(n^2); dùng `set` thì mỗi phần tử tra một lần, O(n) trung bình; cái giá là bộ nhớ thêm và phần tử phải hashable.
- **Mọi dữ liệu (id khách, danh sách 6 id) là ví dụ giả định** (nói ở nhịp 1, nhãn trên hình suốt video).

## Phương án hook
1. **(tình huống + con số tính được)** "Bảng có 1 triệu id khách, và vài id bị nhập hai lần. Làm sao tìm ra?" Hình hiện ngay hai con số: so từng cặp = 499.999.500.000 cặp (công thức) vs set = 1.000.000 lần tra [E1]. Chứng minh ở nhịp 2–4. Rủi ro: người xem hiểu "500 tỉ" là số giây; đã chặn ở nhịp 3 ("không phải số giây"); số này tính bằng công thức, không chạy thật (nhãn "tính bằng công thức, n = 1.000.000, quét hết mọi cặp").
2. **(mini-demo chạy thật)** "6 id, hai cách tìm trùng, cùng ra 3 và 7. Một cách so 15 cặp, một cách tra 6 lần." Hiện đủ code và dòng `so cap: 15 | so lan tra set: 6` [E1]. Chứng minh ở nhịp 2 và 4. Rủi ro: 15 vs 6 quá nhỏ, thiếu sức nặng; cần nhịp 2 đẩy lên 1 triệu.
3. **(cảnh báo)** "`if x in list` trong vòng lặp trông gọn, nhưng là vòng lặp lồng nhau trá hình." Chứng minh ở nhịp 6 [S1]. Rủi ro: trừu tượng ở giây 0, cần người xem đã biết `in` trên list.

**Chọn:** #1. Lý do: cụ thể, hiện trọn trên frame đầu, mọi con số trên hình kiểm lại được bằng công thức đã assert trong E1. #2 dùng làm cảnh code ở nhịp 2; #3 là nhịp 6.

## Kịch bản

Thời điểm ước lượng ở ~3,3 từ/s; storyboard lấy thời điểm thật từ `vo.json`. Không hiện mã tập. Style Lemo ứng viên theo brief: `archive-lighttable` (quyết sau script).

| # | Thời điểm | VO (lời đọc) | On-screen (chữ/code) | Visual gợi ý | Nhãn |
|---|---|---|---|---|---|
| 1 | 0–8s | Bảng có 1 triệu id khách, và vài id bị nhập hai lần. Làm sao tìm ra? Dữ liệu trong video đều là ví dụ giả định. | Tiêu đề: `Tìm phần tử trùng trong 1 triệu bản ghi`<br>Dòng: `ids = [7, 3, 9, 3, 5, 7]` (ví dụ thu nhỏ)<br>Nhãn: "Mọi dữ liệu trong video là ví dụ giả định"<br>Hai thẻ số: `so từng cặp: 499.999.500.000 cặp` · `dùng set: 1.000.000 lần tra` (nhãn nhỏ: "n = 1.000.000, quét hết mọi cặp, tính bằng công thức") | `statement` + bảng nhiều dòng id; hai thẻ số hiện trọn khung ngay frame đầu | ASSUMPTION (nhãn "giả định") · FACT [E1] |
| 2 | 8–18s | Cách thứ nhất: so từng cặp bằng hai vòng lặp lồng nhau. 6 id đã phải so 15 cặp. Với 1 triệu id khác nhau, công thức cho khoảng 500 tỉ cặp. | Code `snippet.py` dòng 1–9 (cách 1) hiện trọn khung (xem mục Code)<br>Kết quả: `trung: 7` · `trung: 3` (hai id trùng 3 và 7, so `ids`)<br>Bảng: `n = 6 → 15 cặp` · `n = 1.000 → 499.500` · `n = 1.000.000 → 499.999.500.000`<br>Công thức: `n(n-1)/2`<br>SourceTag: chạy thử Python 3.9.6; dòng n = 1.000.000 "tính bằng công thức, không chạy" | `code` + `table`: highlight `pairs += 1` rồi bảng số cặp tăng | FACT [E1] |
| 3 | 18–24s | Số cặp tăng cỡ bình phương của n, gọi là O(n²). Đó là tốc độ tăng, không phải số giây. | Dòng lớn: `O(n^2)`<br>Subline: "Big O nói về tốc độ tăng, không phải số giây"<br>Chip: "đã nói ở tập Big O" | `statement`: `n^2` nhấn | FACT [E1] (n(n-1)/2, bỏ hằng số 1/2 khi viết Big O) |
| 4 | 24–36s | Cách thứ hai: dùng set. Duyệt một lần, mỗi id hỏi set đã thấy chưa, rồi thêm vào. 1 triệu id thì 1 triệu lần tra. Mỗi lần tra trung bình O(1), nên tổng trung bình O(n). | Code `snippet.py` dòng 11–16 (cách 2) hiện trọn khung<br>Dòng cuối: `so cap: 15 \| so lan tra set: 6`<br>Dòng lớn: `1.000.000 id → 1.000.000 lần tra`<br>Subline: "O(1) mỗi lần tra là trung bình" (mặt xấu xem nhịp 9)<br>SourceTag: "Python docs, Time complexity; tổng trung bình O(n): suy ra từ nguồn" | `code`: highlight `x in seen` rồi `seen.add(x)`; số lần tra đếm lên 6 | FACT [S1, E1] |
| 5 | 36–43s | Cái giá là bộ nhớ: set phải giữ mọi id đã thấy. Con số trên hình chỉ là một lần đo trên một máy. | Hai dòng: `list 1.000.000 int: 8.000.056 byte` · `set 1.000.000 int: 33.554.648 byte`<br>Nhãn: "sys.getsizeof, Python 3.9.6, chỉ vùng chứa, một lần đo trên một máy, không phải quy luật chung" | `compare`: hai thanh không gắn tỉ lệ bằng chữ | FACT [E1] (số đo) · ASSUMPTION (không tổng quát hoá) |
| 6 | 43–50s | Cẩn thận: if x in list trong vòng lặp trông gọn, nhưng mỗi lần tra là O(n), nên tổng vẫn là O(n²). | Khung code có nhãn "PSEUDO-CODE" ngay trong khung (tiêu đề khung, ≥ 30 px, không chỉ chú thích nhỏ): `for x in ids:` / `    if x in seen_list:`<br>Chữ: `x in list = O(n)` · `n lần x O(n) = O(n^2)`<br>Chú thích: "suy luận từ bảng độ phức tạp của Python docs" | `code` + `statement`: vòng lặp thứ hai "ẩn" hiện mờ sau `in` | FACT [S1] (`x in l` O(n)) · suy luận (n lần O(n)) |
| 7 | 50–62s | Phần tử của set phải hashable, tức có giá trị băm không đổi. List không phải, nên bỏ vào set sẽ báo TypeError. Đổi bản ghi sang tuple (nếu mọi phần tử trong tuple hashable), hoặc chỉ lấy trường id. Set không giữ thứ tự. | `{[1, 2]}` → `TypeError: unhashable type: 'list'` (ký hiệu lỗi hiện từ output thật)<br>`tuple` hashable nếu phần tử hashable<br>Nhãn: "Set không ghi thứ tự chèn" | `code`: dòng lỗi màu danger, rồi dòng tuple màu success; chip "không giữ thứ tự" | FACT [S2, S3, E1] |
| 8 | 62–72s | Trùng là gì cũng cần định nghĩa: 1, 1.0 và True là cùng một phần tử, còn "a" và "A" thì khác. Theo mình, cắt khoảng trắng hay đổi chữ thường là quyết định nghiệp vụ. | `{1, 1.0, True}` → `{1}`<br>`"a" != "A"` · `"a" != "a "`<br>Dòng: "chuẩn hoá (trim, lower) = quyết định nghiệp vụ"<br>Nhãn: "Khuyến nghị kỹ thuật, tuỳ bài toán" | `code` + `compare`: ba giá trị hợp thành một; cặp chuỗi khác nhau | FACT [E1, S3] · OPINION (chuẩn hoá là quyết định nghiệp vụ, khuyến nghị) |
| 9 | 72–80s | Tóm lại: tìm trùng bằng set, trung bình O(n), đổi lại tốn bộ nhớ. O(1) chỉ là trung bình, xấu nhất vẫn có thể thành O(n). | Dòng lớn: `Set: trung bình O(n) · đổi bằng bộ nhớ và phần tử hashable`<br>Subline: "Xấu nhất: khi mọi khoá cùng hash, mỗi thao tác có thể là O(n)"<br>SourceTag: "Python docs, Time complexity; tổng trung bình O(n): suy ra từ nguồn" | `takeaway` | FACT [S1, S2, S3, E1] · tổng trung bình O(n) là suy ra từ S1 |

Nhãn: `FACT [S#]` · `OPINION` · `EXPERIENCE` · `ASSUMPTION` · `[UNVERIFIED]`. Tập này không có EXPERIENCE hay UNVERIFIED. "Cắt khoảng trắng hay đổi chữ thường là quyết định nghiệp vụ" là OPINION (khuyến nghị kỹ thuật, `research/notes.md` ghi rõ "không có nguồn"); "Đổi bản ghi sang tuple, hoặc chỉ lấy trường id" là cách xử lý đã chạy được trong E1, không phải quy định.

Câu outro cố định do `render.py` tự thêm sau nhịp 9, không nằm trong bảng.

## Thứ tự cắt nếu `vo.json` > 82 s (chỉ xoá/rút ngắn, không thêm khẳng định)
1. Nhịp 3: bỏ câu "Đó là tốc độ tăng, không phải số giây." khỏi VO (giữ trên hình, subline).
2. Nhịp 5: rút còn "Cái giá là bộ nhớ: set phải giữ mọi id đã thấy." (giữ nhãn "một lần đo, một máy" trên hình).
3. Nhịp 7: bỏ câu "Set không giữ thứ tự." khỏi VO (giữ trên hình).
4. Nhịp 8: bỏ vế "Cắt khoảng trắng hay đổi chữ thường" (giữ "là quyết định nghiệp vụ" nếu còn chỗ, hoặc chuyển cả câu lên hình).
Không cắt: "đều là ví dụ giả định" (nhịp 1), "công thức cho khoảng" (nhịp 2), "trung bình" (nhịp 4, 9), "trong một lần đo trên một máy" nếu giữ số byte trên hình (nhịp 5), "hashable, tức có giá trị băm không đổi" (nhịp 7), "O(1) chỉ là trung bình" (nhịp 9).

## Code trên màn hình
Python 3, ASCII. Bản chạy được: `research/code/snippet.py` (Python 3.9.6; đầu ra `research/code/snippet_output.txt`, có assert trong `dedup_demo.py`; số khác lấy từ `research/code/output.txt`) [E1]. Mỗi khung ≤ 12 dòng: chia **cách 1** (dòng 1–9) ở nhịp 2 và **cách 2** (dòng 11–16, cộng dòng 1 `ids`) ở nhịp 4. Dòng `print` cuối dài 55 ký tự: storyboard tách khung hoặc giảm cỡ chữ (không đổi nội dung code).

```python
ids = [7, 3, 9, 3, 5, 7]

# cach 1: so sanh moi cap
pairs = 0
for i in range(len(ids)):
    for j in range(i + 1, len(ids)):
        pairs += 1
        if ids[i] == ids[j]:
            print("trung:", ids[i])

# cach 2: dung set
seen = set()
for x in ids:
    if x in seen:
        print("trung:", x)
    seen.add(x)

print("so cap:", pairs, "| so lan tra set:", len(ids))
```

Đầu ra thật: `trung: 7` · `trung: 3` (cách 1), `trung: 3` · `trung: 7` (cách 2; thứ tự in khác nhau), `so cap: 15 | so lan tra set: 6` [E1].

Số liệu khác trên hình (mọi số lấy từ `research/code/output.txt` hoặc công thức đã assert trong E1):
- Số cặp (quét hết mọi cặp): n=6 → 15; n=100 → 4.950; n=1.000 → 499.500; n=1.000.000 → 499.999.500.000 (công thức n(n-1)/2, không chạy) vs 1.000.000 lần tra [E1].
- `{[1, 2]}` → `TypeError: unhashable type: 'list'`; `{1, 1.0, True}` → `{1}`; tuple chứa list vẫn lỗi [E1].
- `sys.getsizeof`: list 1.000.000 int = 8.000.056 byte; set 1.000.000 int = 33.554.648 byte (chỉ vùng chứa, Python 3.9.6) [E1].

Bỏ khỏi hình/VO (không có nguồn hoặc ngoài phạm vi): số giây ngoại suy (kể cả "~19.000 s" và "~5 giờ"), "nhanh gấp N lần", "tốn gấp N lần bộ nhớ", ngưỡng n để set có lợi, `DISTINCT`/`UNIQUE`/`GROUP BY` của database, Bloom filter, dữ liệu không vừa RAM, sort rồi so kề nhau, sự cố thật hay tên công ty/sản phẩm, "set luôn O(1)", tên lớp suy biến `__hash__ = 1` (605.201 lần `__eq__`, chỉ nói "mọi khoá cùng hash" ở nhịp 9).

## Takeaway (1 câu)
Tìm trùng bằng `set`: mỗi phần tử tra một lần, trung bình O(n) thay vì O(n^2) của so từng cặp, đổi lại tốn thêm bộ nhớ và phần tử phải hashable.

## Ghi chú cho TTS
Xem `pronunciation.tsv` (chưa nghe thử, đánh dấu `ear?`). Cần kiểm `tts_text` ở nhịp 1 (1 triệu), nhịp 2 (15, 500 tỉ), nhịp 3–4–6–9 (O(n²), O(1), O(n)), nhịp 7 (hashable, TypeError, tuple), nhịp 8 (1.0, True).

## Ghi chú cho fact-checker (các khẳng định cần soi kỹ)
- **500 tỉ / 499.999.500.000**: công thức n(n-1)/2 với n = 1.000.000, **tính bằng công thức, không chạy** [E1]. Chỉ đúng khi mọi id khác nhau, quét hết, không thoát sớm. Kiểm 1.000.000 × 999.999 / 2 = 499.999.500.000.
- **"Số cặp tăng cỡ bình phương của n, gọi là O(n²)"**: n(n-1)/2 là Θ(n²), bỏ hằng số 1/2; xác nhận cách nói "cỡ bình phương" chấp nhận được.
- **"Mỗi lần tra trung bình O(1), tổng trung bình O(n)"**: [S1] ghi O(1) cho `x in s` và `s.add(x)` (add là amortized, chú thích [1]); "trung bình" dựa trên phần dict "average-case ... assume the hash function ... robust" và phần set "same caveats apply"; "tổng O(n) trung bình" là suy luận (n lần O(1)) trong notes. Kiểm VO nhịp 4 có nói "trung bình" ở cả hai chỗ, không nói "luôn".
- **Nhịp 9 "xấu nhất vẫn có thể thành O(n)"**: [S1] "In the worst case, O(1) operations instead take O(n) time". Kiểm cụm "khi mọi khoá cùng hash" ở subline khớp S1.
- **Nhịp 6 `x in list` là O(n)** [S1]; **"tổng vẫn là O(n²)"** là suy luận (n lần mỗi lần O(n)) từ S1, không phải câu trong docs. Đoạn code nhịp 6 là pseudo-code, không nằm trong `snippet.py`; nếu muốn hiện code chạy được cần thêm vào E1 (đề nghị fact-checker quyết: giữ pseudo-code có nhãn, hay yêu cầu researcher bổ sung).
- **Nhịp 5, số byte**: chỉ là `sys.getsizeof` trên Python 3.9.6, chỉ vùng chứa, không tính object `int`; VO không nói tỉ lệ, không nói "tốn gấp X"; kiểm hình không tự thêm tỉ lệ.
- **Nhịp 7**: "hashable, tức có giá trị băm không đổi" rút gọn S3 ("hash value which never changes during its lifetime", cần `__eq__`, bằng nhau thì cùng hash); kiểm cách diễn đạt không sai nghĩa. "List không phải" [S3]. "Set không giữ thứ tự" [S2: "do not record element position or order of insertion"]. "Đổi sang tuple" chỉ đúng khi phần tử trong tuple hashable (E1: tuple chứa list vẫn lỗi); hình ghi điều kiện này, VO chưa nói, đề nghị fact-checker xem có cần thêm "nếu phần tử trong tuple hashable" vào VO.
- **Nhịp 8**: `{1, 1.0, True}` → `{1}` [E1; cơ chế S3]; `"a"`/`"A"`/`"a "` khác nhau [E1]. "Chuẩn hoá là quyết định nghiệp vụ" là **OPINION/khuyến nghị**, không có nguồn (notes ghi rõ).
- **Nhịp 1 và hình**: "vài id bị nhập hai lần" và "1 triệu id khách" là ví dụ giả định; không nói về hệ thống thật. Hình ghi rõ.
- **Phạm vi không nói**: không nói "set luôn nhanh hơn" (không có số đo n nhỏ trong E1), không số giây, không database/Bloom filter. Trên hình `O(n)`/`O(n^2)` chỉ nói về số phép tra/so sánh, không là số giây.
- **Tham chiếu tập trước**: chip "đã nói ở tập Big O" ở nhịp 3 chỉ là liên kết, không lặp giải thích; fact-checker kiểm tập đó tồn tại và tên chip đúng khi storyboard.
- **CPython**: bảng độ phức tạp nói về CPython [S1]; docs 3.15.2, code chạy 3.9.6; kết quả big-O không đổi, số byte có thể khác giữa phiên bản (nhãn trên hình).
- **[UNVERIFIED]:** không có.
