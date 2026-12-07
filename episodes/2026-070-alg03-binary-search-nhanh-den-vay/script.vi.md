# Script (vi) — Vì sao Binary Search nhanh đến vậy?

- **ID:** 2026-070-alg03-binary-search-nhanh-den-vay
- **Phiên bản:** v1 (2026-12-06)
- **Số từ (VO):** 262 từ viết (đếm từ cách nhau bởi dấu cách trong cột VO; "O(log n)" tính 2 từ, "O(n)" tính 1 từ; chưa tính outro tự động; chưa tính nhịp 8b tuỳ chọn). Số trong VO đã giữ ở mức tối thiểu (1 triệu, 20, 16, 38, 13, "bốn"); phần còn lại để trên hình. **Ước lượng:** ≈ 78–88 s lời đọc (3,3 từ/s; chưa đo, xem "Độ dài lời đọc" trong `series/tech-shorts/style.md`), cộng outro ≈ 3 s. Rủi ro vượt 82 s: cắt theo thứ tự ở mục "Thứ tự cắt nếu `vo.json` dài quá".
- **Ý chính:** Binary search nhanh vì mỗi lần so sánh với phần tử giữa loại bỏ khoảng một nửa phần còn lại của danh sách đã sắp xếp, nên số lần so sánh tối đa tăng theo log₂ n (1.000.000 phần tử: tối đa 20; tìm tuần tự: tối đa 1.000.000). Điều kiện: đã sắp xếp và truy cập theo chỉ số nhanh.
- **Định nghĩa "lần so sánh" (dùng nhất quán):** mỗi lần đọc một phần tử a[i] và đối chiếu với x = 1 lần, cho cả hai thuật toán [E1, S2].

## Phương án hook
1. **(số liệu đối lập, có "tối đa")** "Tìm một số trong một triệu số đã sắp xếp. Tìm lần lượt, tối đa một triệu lần so sánh. Chia đôi, tối đa 20 lần." Chứng minh ở nhịp 3–6 (ví dụ 16 phần tử, công thức, E1 quét mọi x ở n = 1.000.000). Rủi ro: dễ bị hiểu là "luôn 20"; đã chặn bằng chữ "tối đa" ở cả hai vế và nhịp 4 nói "chỉ bốn lần" cho trường hợp cụ thể.
2. **(câu hỏi)** "Một triệu số đã sắp xếp. Cần tối đa bao nhiêu lần so sánh để tìm một số?" Chứng minh ở nhịp 6. Rủi ro: câu hỏi suông, không nêu số đối chiếu, kém tương phản.
3. **(phản trực giác)** "Gấp đôi dữ liệu, chỉ thêm một lần so sánh." Chứng minh ở nhịp 6 [S2, E1]. Rủi ro: là kết luận trừu tượng ngay giây 0, thiếu tình huống cụ thể.

**Chọn:** #1. Lý do: cụ thể nhất, hai số đều do code đếm [E1], nêu "tối đa" rõ, nội dung chứng minh được ngay; hiện đủ thông tin ở frame đầu. #3 để dành cho caption.

## Kịch bản

Thời điểm ước lượng ở khoảng 3,3 từ/s; storyboard lấy thời điểm thật từ `vo.json`. Style Lemo chọn sau script (hình chủ đạo: dải ô đã sắp xếp bị "cắt đôi" mỗi bước). Không hiện mã tập.

| # | Thời điểm | VO (lời đọc) | On-screen (chữ/code) | Visual gợi ý | Nhãn |
|---|---|---|---|---|---|
| 1 | 0–8s | Tìm một số trong một triệu số đã sắp xếp. Tìm lần lượt, tối đa một triệu lần so sánh. Chia đôi, tối đa 20 lần. | Tiêu đề: `Vì sao Binary Search nhanh đến vậy?`<br>Hai số đối lập, đủ ngay frame đầu: `Tìm lần lượt: tối đa 1.000.000 lần so sánh` · `Chia đôi: tối đa 20 lần so sánh`<br>Nhãn: "n = 1.000.000 phần tử đã sắp xếp · số lần so sánh do code đếm"<br>Code `find` 11 dòng hiện trọn khung (xem mục Code) | Hai con số lớn cạnh nhau (1.000.000 và 20), code `find` trọn khung bên dưới; không cận cảnh cắt thông tin | FACT [S2, E1] |
| 2 | 8–14s | Một lần so sánh là đọc một phần tử rồi đối chiếu với số cần tìm, cho cả hai cách. | Dòng lớn: `1 lần so sánh = đọc a[i], đối chiếu với x`<br>Subline: "bằng · nhỏ hơn · lớn hơn" | `statement`: ô a[i] sáng lên, mũi tên tới x | FACT [E1, S2] |
| 3 | 14–24s | Thử với 16 số đã sắp xếp, tìm 38. Phần tử ở giữa nhỏ hơn 38. Vì đã sắp xếp, mọi phần tử bên trái nó cũng nhỏ hơn, nên bỏ cả nửa đó. | Dải 16 ô: `2 5 8 11 14 17 20 23 26 29 32 35 38 41 44 47`<br>Bước 1: `low=0 high=15 mid=7` · `a[mid]=23 < 38 → low = mid + 1`<br>Nhãn: "tìm x = 38" | `strip`: 16 ô, mid được đánh dấu, nửa trái mờ đi (gạch bỏ) | FACT [E1, S2] |
| 4 | 24–32s | Mỗi lần so sánh, khoảng cần xét co lại còn nhiều nhất một nửa. Chỉ bốn lần là thấy. Tìm lần lượt mất 13 lần. | Khoảng cần xét trước mỗi bước: `16 → 8 → 4 → 1`<br>Bước 2: `low=8 high=15 mid=11 · 35 < 38`<br>Bước 3: `low=12 high=15 mid=13 · 41 > 38`<br>Bước 4: `low=12 high=12 mid=12 · 38 = 38 → thấy`<br>Chip: "chia đôi: 4 lần" · "tuần tự: 13 lần" | `strip`: khoảng co dần qua 3 lần cắt; bước cuối còn 1 ô sáng; bên dưới thanh 13 ô tuần tự | FACT [E1] |
| 5 | 32–46s | Hai chỉ số low và high giữ một điều: nếu số cần tìm có trong mảng, nó nằm trong khoảng từ low đến high. Phần tử giữa nhỏ hơn thì dời low lên, lớn hơn thì kéo high xuống. Low vượt high nghĩa là không có. | Code `find` (xem mục Code), highlight lần lượt: `low, high = 0, len(a) - 1` → `mid = (low + high) // 2` → `low = mid + 1` / `high = mid - 1` → `while low <= high`<br>Subline: "bất biến: x nếu có thì nằm trong a[low..high]" | `code`: highlight từng dòng theo lời đọc; cạnh code, dải ô cho low/high | FACT [S2, S4, E1] |
| 6 | 46–58s | Cứ gấp đôi danh sách, số lần so sánh tối đa chỉ tăng thêm một. Gấp đôi từ 1, phải 20 lần mới vượt một triệu, nên tối đa là 20. Đó là O(log n); tìm lần lượt là O(n). | Bảng tối đa (số lần so sánh): `n = 16: 16 · 5`<br>`n = 1.000: 1.000 · 10`<br>`n = 1.000.000: 1.000.000 · 20`<br>`n = 1.000.000.000: 1.000.000.000 · 30 (theo công thức)`<br>Cột: tuần tự · chia đôi<br>Subline: `⌊log₂ n⌋ + 1` · `2^19 = 524.288 < 1.000.000 < 2^20 = 1.048.576`<br>Chú thích: "20 là trường hợp xấu nhất; tìm 38 chỉ cần 4" | `table`: n tăng, cột chia đôi chỉ nhích 5 → 10 → 20 → 30; highlight hàng 1.000.000 | FACT [S2, E1] |
| 7 | 58–68s | Nhưng có điều kiện. Danh sách phải sắp xếp, và phải truy cập được phần tử giữa ngay, như mảng hay list Python. Nếu chưa sắp xếp, kết quả sai chứ không chỉ chậm. | Hai thẻ điều kiện: `1. đã sắp xếp` · `2. truy cập theo chỉ số nhanh (mảng, list Python)`<br>Ví dụ chưa sắp xếp: `[8, 2, 14, 5, 11, 17, 20, 23]` → "find bỏ sót: 8 và 14" (phần tử có trong mảng)<br>SourceTag: Java `Arrays.binarySearch`: "If it is not sorted, the results are undefined." | `statement`: hai thẻ, thẻ 1 phóng lên cùng mảng lộn xộn, hai ô 8 và 14 bị đánh dấu "bỏ sót" | FACT [S4, S6, E1] |
| 8 | 68–73s | Python có sẵn module bisect, nhưng nó trả vị trí chèn, không phải có hay không. | `bisect_left(a, 38)` → vị trí chèn (12)<br>Chú thích: "có hay không: kiểm i < len(a) và a[i] == x"<br>SourceTag: Python docs `bisect` | `statement`: nhãn hàm, ô số 12 sáng trên dải 16 phần tử | FACT [S3, E1] |
| 9 | 73–81s | Tóm lại: dữ liệu đã sắp xếp, mỗi lần so sánh bỏ ít nhất khoảng một nửa, nên một triệu phần tử chỉ cần tối đa 20 lần. | Dòng lớn: `Đã sắp xếp + mỗi lần bỏ ít nhất khoảng một nửa = tối đa 20 lần với 1.000.000 phần tử`<br>Subline: "tuần tự: tối đa 1.000.000 · chia đôi: tối đa 20" | `takeaway`: dải ô thu nhỏ, hai con số hook quay lại | FACT [S2, E1] |

Nhãn: `FACT [S#]` · `OPINION` · `EXPERIENCE` · `ASSUMPTION` · `[UNVERIFIED]` (phải xử lý trước fact-check). Tập này không có OPINION, EXPERIENCE, ASSUMPTION hay UNVERIFIED trong bảng.

Câu outro cố định do `render.py` tự thêm sau nhịp 9, không nằm trong bảng.

## Nhịp 8b (tuỳ chọn, chỉ thêm nếu `vo.json` ≤ ~72 s sau khi bỏ nó)
Không tính vào 262 từ. Nếu thêm, chèn giữa nhịp 8 và 9 (+≈ 9 s).

| # | VO | On-screen | Nhãn |
|---|---|---|---|
| 8b | Năm 2006, Joshua Bloch chỉ ra một lỗi: dòng tính điểm giữa, low cộng high chia 2, trong thư viện Java có thể tràn số ở mảng cỡ một tỷ phần tử. Python không bị. Lỗi nằm ở cách viết dòng đó, không phải ở thuật toán. | `mid = (low + high) / 2`: Java int 32 bit<br>`low = 2^30 = 1.073.741.824`, `high = 1.073.741.834` → `low + high = 2.147.483.658 > 2^31 − 1 = 2.147.483.647` → số âm trong int 32 bit<br>Cách sửa: `low + (high - low) // 2` = 1.073.741.829<br>SourceTag: Bloch, Google Research Blog, 2006-06-02<br>Chú thích: "Python int không giới hạn kích thước (kết quả chạy thử)" | FACT [S1, E1] |

Ràng buộc nhịp 8b: nói "theo Bloch", Java; "Python không bị" chỉ dựa vào kết quả chạy E1 (mục F), **không** gán "theo tài liệu Python". Không nêu bug ID, ngày sửa, phiên bản JDK sửa, "9 năm" nếu cần giảm số (nếu nêu thì: "theo Bloch, lỗi nằm trong bản binary search của JDK khoảng chín năm" [S1]).

## Thứ tự cắt nếu `vo.json` dài quá (chỉ xoá/rút ngắn, không thêm khẳng định)
1. Bỏ nhịp 8b (nếu đã thêm).
2. Bỏ nhịp 8 (bisect); thay bằng nhãn trên hình ở nhịp 9 hoặc để sang tập sau.
3. Rút nhịp 2 còn một câu: "Một lần so sánh là đọc một phần tử rồi đối chiếu." (giữ định nghĩa trên hình).
4. Rút nhịp 7: bỏ vế "như mảng hay list Python" (giữ trên hình).
5. Rút nhịp 6: bỏ câu "Gấp đôi từ 1, phải 20 lần mới vượt một triệu, nên tối đa là 20." (giữ `2^19 < 1.000.000 < 2^20` trên hình), nhưng khi đó câu "tối đa là 20" phải còn ở nhịp 9.
Không cắt: chữ "tối đa" ở nhịp 1 và 9, "nhiều nhất một nửa / ít nhất khoảng một nửa" ở nhịp 4 và 9, định nghĩa so sánh.

## Code trên màn hình
Python 3, ASCII, mỗi dòng ≤ 27 ký tự, dòng dài nhất 24 ký tự. Bản chạy được: `research/code/onscreen_alg03.py` (Python 3.9.6; exec đúng chuỗi này, có assert, đầu ra ở `research/code/output.txt`).

```python
def find(a, x):
  low, high = 0, len(a) - 1
  while low <= high:
    mid = (low + high) // 2
    if a[mid] == x:
      return mid
    if a[mid] < x:
      low = mid + 1
    else:
      high = mid - 1
  return -1
```

Số liệu hiện trên hình (mọi số lấy từ `research/code/output.txt` [E1]):
- Mảng 16 phần tử: `2 5 8 11 14 17 20 23 26 29 32 35 38 41 44 47`; tìm 38: bước 1 `low=0 high=15 mid=7 a[mid]=23 <`; bước 2 `low=8 high=15 mid=11 a[mid]=35 <`; bước 3 `low=12 high=15 mid=13 a[mid]=41 >`; bước 4 `low=12 high=12 mid=12 a[mid]=38 =`. Khoảng cần xét: 16, 8, 4, 1. Tuần tự: 13 lần. Tối đa n = 16: tuần tự 16, chia đôi 5.
- n = 1.000.000: tuần tự tối đa 1.000.000; chia đôi tối đa 20; log₂(1.000.000) = 19,9316; ⌊·⌋ + 1 = 20. n = 1.000: 1.000 và 10. n = 1.000.000.000: 30 **chỉ theo công thức** (không quét) — phải ghi nhãn "theo công thức" trên hình.
- Mảng chưa sắp xếp `[8, 2, 14, 5, 11, 17, 20, 23]`: `find` bỏ sót 8 và 14.
- `bisect_left(a16, 38) = 12`; `bisect_right(a16, 38) = 13`; `bisect_left(a16, 39) = 13`.
- (Nhịp 8b) mô phỏng int 32 bit: `low = 1073741824`, `high = 1073741834`, `low + high = 2147483658` → `-2147483638`; `low + (high - low) // 2 = 1073741829`; `2^31 - 1 = 2147483647`.

Chữ không phải code: `⌊log₂ n⌋ + 1`; `2^19 = 524.288 < 1.000.000 < 2^20 = 1.048.576` (E1 mục B, `assert 2**19 < N < 2**20`); `O(log n)`, `O(n)`.

Bỏ khỏi hình/VO (không có nguồn hoặc nằm ngoài phạm vi): tỉ lệ "50.000 lần" (không phải tỉ lệ giây), mọi số giây, CLRS/Knuth, bug ID JDK, "10% lập trình viên viết đúng", "công ty X dùng binary search", chi phí sắp xếp (nằm ở ghi chú, không lên video).

## Takeaway (1 câu)
Danh sách đã sắp xếp và truy cập được theo chỉ số, mỗi lần so sánh bỏ khoảng một nửa phần còn lại, nên với 1.000.000 phần tử, binary search cần tối đa 20 lần so sánh (tìm tuần tự: tối đa 1.000.000).

## Ghi chú cho TTS (`pronunciation.tsv` của tập; chưa nghe thử, đánh dấu `ear?`)
- **binary search** ("bai-nơ-ri sớt"), tên tập trên hình; VO chủ yếu dùng "chia đôi", chỉ nhịp 1–9 không có chữ binary search trong VO ngoài nhịp tiêu đề (tiêu đề không đọc).
- **bisect** ("bai-sếch"), **Python** ("pai-thơn"), **Java** ("gia-va"), **list** ("lít"), **module** ("mô-đun").
- **O(log n)** → "ô của lốc en" (log đọc "lốc"); **O(n)** → "ô của en". Cần người nghe xác nhận "lốc" so với "lô-ga".
- **n** → "en"; **low**, **high** → giữ nguyên chữ, TTS đọc tiếng Anh (tên biến; đổi từ lo/hi ngày 2026-12-06; cần nghe thử).
- **1.000.000** → "một triệu"; **20** → "hai mươi"; **16** → "mười sáu"; **38** → "ba mươi tám"; **13** → "mười ba"; **"1"** ở "Gấp đôi từ 1" → "một".
- **a[mid]**, **mid** ("mít") chỉ ở trên hình; VO không đọc.
- **Joshua Bloch** (nhịp 8b): "Giô-sờ-ua Blốt" (chưa nghe thử).
- Kiểm `tts_text` trong `vo.json` ở các câu có số và "O(log n)".

## Ghi chú cho fact-checker (rủi ro fact-check)
- **"20" là tối đa**: đã nêu "tối đa" ở nhịp 1, 6, 9 và chú thích "tìm 38 chỉ cần 4" ở nhịp 6. Kiểm: không câu nào ngụ ý 20 là số lần thường gặp. Nguồn: S2 Proposition B, E1 (quét mọi x kể cả không có trong mảng).
- **Tuần tự 1.000.000 cũng là tối đa** (x ở cuối hoặc không có) [E1]; nhịp 1 và 9 đã ghi "tối đa". Nhịp 4 "13 lần" là trường hợp cụ thể (x = 38), không phải tối đa.
- **"Khoảng một nửa", không "đúng một nửa"**: nhịp 4 và 9 dùng "khoảng một nửa". Hình ghi 16 → 8 → 4 → 1 (bước cuối 4 → 1, không phải 2) [E1]; cần đảm bảo không có chữ "đúng một nửa" nào trên hình hoặc phụ đề.
- **Nhịp 3 "bỏ cả nửa đó"**: ở bước 1 (16 phần tử, mid = 7) bỏ 8 phần tử bên trái kể cả mid = đúng một nửa; đây là diễn đạt của ví dụ n = 16, đối chiếu E1 mục A. Suy luận "phần tử giữa nhỏ hơn 38 và đã sắp xếp nên mọi phần tử bên trái cũng nhỏ hơn" là logic từ định nghĩa sắp xếp, không phải câu trích từ nguồn.
- **Nhịp 6 "gấp đôi danh sách, chỉ thêm một lần so sánh tối đa"**: suy ra từ ⌊log₂ n⌋ + 1 [S2, E1 đối chiếu bằng đếm với n = 1, 2, 3, 4, 7, 8, 15, 16, 17, 100, 1000, 1.000.000]. Công thức n = 2n' → +1 đúng với ⌊log₂ 2n'⌋ + 1 = ⌊log₂ n'⌋ + 2; cần fact-checker xác nhận cách nói "gấp đôi" cho đúng với n lẻ không bị hiểu sai (nói về giá trị tối đa theo công thức, không theo từng n).
- **Nhịp 6 "gấp đôi từ 1, phải 20 lần mới vượt một triệu"**: 2^19 = 524.288 < 1.000.000 < 2^20 = 1.048.576 [E1]. Chú ý: đây là cách giải thích trực giác, không phải chứng minh; công thức chính là S2.
- **Dòng n = 1.000.000.000 → 30**: chỉ theo công thức, E1 không quét [E1 mục C]; hình phải ghi "theo công thức".
- **O(log n), O(n)** chỉ nhắc, không giải thích lại (liên hệ ALG-02; topic `big-o` ở tập 068 chưa qua gate tại thời điểm research). Cận lg N + 1 ở S2; không dùng docs Python cho "O(log n)" của bisect (S3 không ghi).
- **Nhịp 7 "truy cập theo chỉ số nhanh"**: S6 chỉ cho get_at(i): mảng O(1), linked list O(n), "Python list is a dynamic array". Câu "binary search trên linked list mất lợi thế" là suy luận và **không có** trong VO hay hình tập này; không nói chi tiết (để ALG-04). Chữ "mảng hay list Python" ở VO dựa vào S6.
- **Nhịp 7 "sai chứ không chỉ chậm"**: dựa vào E1 mục E (find bỏ sót 8 và 14 trên mảng chưa sắp xếp) và Javadoc S4 ("results are undefined"). Không nói "luôn sai" cho mọi mảng chưa sắp xếp, chỉ ví dụ cụ thể.
- **Nhịp 8 bisect**: "trả vị trí chèn" [S3]; không nói "trả -1", không nói docs ghi O(log n), không dùng `key` (3.10+). "12" lấy từ E1 mục D. Dòng "kiểm a[i] == x" là mẫu suy ra từ mục Searching Sorted Lists của S3; hình ghi dạng chú thích, không đặt vào code `find`.
- **Nhịp 8b (nếu thêm)**: số liệu và dòng `int mid =(low + high) / 2;` theo S1, ghi "Java", "theo Bloch". "Python không bị" chỉ dựa E1 (mục F) và S5 (`(low + high) // 2` trong CPython); **không** gán "theo tài liệu Python". Không nêu bug ID, ngày sửa, phiên bản JDK sửa. Không dùng tiêu đề "Nearly All Binary Searches ... are Broken" như thống kê. Không nói "Binary search có bug" mà là "một cách viết dòng tính mid có bug".
- **Chỗ đã đơn giản hoá:** "chia đôi" thay cho "binary search" trong VO; "số lần so sánh" thay cho "compares"; "tối đa" = trường hợp xấu nhất (cả tìm thấy và không thấy); bỏ biến thể lower/upper bound; bỏ kiểu khoảng nửa mở của `bisect_left` (video chỉ dùng khoảng đóng như `find` và `Arrays.binarySearch0` [S4]).
- **Ngoài kịch bản (ghi chú nội bộ, không lên video):** chi phí sắp xếp trước; nếu chỉ tìm một lần trên danh sách chưa sắp xếp thì sắp xếp rồi chia đôi không rẻ hơn tìm tuần tự (suy luận, ASSUMPTION, chưa nguồn). Không đưa vào nhịp nào.
- **Chưa đo:** thời lượng VO (xem ước lượng ở đầu file); cách đọc "lốc en", "low/high" cần nghe.
- **[UNVERIFIED]:** không có.
