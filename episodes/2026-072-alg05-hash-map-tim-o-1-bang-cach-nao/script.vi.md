# Script (vi) — Hash Map tìm dữ liệu O(1) bằng cách nào?

- **ID:** 2026-072-alg05-hash-map-tim-o-1-bang-cach-nao
- **Phiên bản:** v1 (2026-12-06)
- **Số từ (VO):** 269 từ viết (đếm từ cách nhau bởi dấu cách trong cột VO; "O(1)", "O(n)" tính 1 từ; chưa tính outro tự động). Số trong VO giữ tối thiểu (1.000, 500,5, 1, 6, 8, 2, 2); phần còn lại để trên hình. **Ước lượng:** ≈ 78–88 s lời đọc (3,3 từ/s; chưa đo, xem "Độ dài lời đọc" trong `series/tech-shorts/style.md`), cộng outro ≈ 3 s. Rủi ro vượt 82 s: cắt theo thứ tự ở mục "Thứ tự cắt".
- **Ý chính:** Bảng băm (hash table) dùng hàm băm biến khoá thành chỉ số ô (bucket) rồi nhảy thẳng tới ô đó thay vì duyệt cả danh sách; hai khoá có thể cùng ô (collision, bình thường), nên tra cứu là O(1) **trung bình** khi hàm băm chia khá đều và bảng đủ rộng; hàm băm tệ thì xấu nhất O(n).
- **Định nghĩa "lần so sánh" (nhất quán):** mỗi lần đối chiếu một khoá trong ô (`a == k`) với khoá cần tìm = 1 lần; tính hash và nhảy tới ô không tính. Với list: mỗi phần tử đọc ra so với x = 1 lần (cùng cách đếm ALG-03) [E1].

## Phương án hook
1. **(số liệu đối lập, có "trung bình")** "Tìm một tên trong 1.000 tên. Tìm lần lượt, trung bình 500,5 lần so sánh. Dùng bảng băm, trung bình chỉ khoảng 1 lần." Chứng minh ở nhịp 6 (E1: list 500,5; bảng 4.096 ô: 1,07). Rủi ro: hai vế dùng hàm băm khác hàm ví dụ ở nhịp 2 (nhân 31, không phải tổng mã ký tự) và 1,07 phụ thuộc cỡ bảng; đã chặn bằng nhãn trên hình "n = 1.000 khoá mẫu user0…user999 · bảng 4.096 ô · hàm băm nhân 31" và chữ "trung bình".
2. **(hình ảnh cụ thể)** "Sáu khoá, tám ô. Hai khoá rơi cùng một ô. Vậy vì sao tra cứu vẫn nhanh?" Chứng minh ở nhịp 4–6. Rủi ro: không có con số đối lập ngay giây đầu.
3. **(phản trực giác)** "Tìm trong 1.000 khoá mà chỉ cần khoảng 1 lần so sánh." Rủi ro: dễ bị hiểu là "luôn 1 lần"; chỉ dùng cho caption kèm "trung bình".

**Chọn:** #1. Lý do: hai số đều do code đếm [E1], nêu "trung bình" ở cả hai vế, nội dung chứng minh được (nhịp 6), hiện đủ thông tin ở frame đầu. #2 để dành cho caption.

## Kịch bản

Thời điểm ước lượng ở khoảng 3,3 từ/s; storyboard lấy thời điểm thật từ `vo.json`. Style Lemo chọn sau script (ứng viên `precise-mechanism`: hình chủ đạo là dải 8 ô bucket, khoá chạy qua hàm băm rồi rơi vào ô). Không hiện mã tập.

| # | Thời điểm | VO (lời đọc) | On-screen (chữ/code) | Visual gợi ý | Nhãn |
|---|---|---|---|---|---|
| 1 | 0–8s | Tìm một tên trong 1.000 tên. Tìm lần lượt, trung bình 500,5 lần so sánh. Dùng bảng băm đủ rộng, trung bình chỉ khoảng 1 lần. | Tiêu đề: `Hash Map tìm dữ liệu O(1) bằng cách nào?`<br>Hai số đối lập, đủ ngay frame đầu: `Tìm lần lượt (list): trung bình 500,5 lần so sánh` · `Bảng băm: trung bình 1,07 lần so sánh`<br>Nhãn: "n = 1.000 khoá mẫu user0…user999 · bảng 4.096 ô · hàm băm nhân 31 · số lần so sánh do code đếm"<br>Tên thuật ngữ: `bảng băm (hash table)` | Hai con số lớn cạnh nhau (500,5 và 1,07) trên nền dải ô bucket mờ; không cận cảnh cắt thông tin | FACT [E1] |
| 2 | 8–18s | Cách làm: hàm băm biến khoá thành số, chia lấy dư cho số ô ra chỉ số ô. Ví dụ 6 khoá, 8 ô, hàm chỉ cộng mã ký tự để minh hoạ. | Dải 8 ô đánh số `0..7` (rỗng)<br>Dòng công thức: `khoá → số → số mod 8 → ô`<br>Ví dụ: `cat → 312 → 312 mod 8 = 0 → ô 0`<br>Danh sách khoá: `cat · dog · ant · bee · fox · owl`<br>Nhãn: "ví dụ giả định · hàm minh hoạ: tổng mã ký tự, không phải hàm dùng thực tế" | `strip`: từng khoá chạy qua hàm rồi rơi vào ô: cat 0, dog 2, ant 3, bee 4, fox 5 | FACT [S1, S2, E1] · ASSUMPTION (ví dụ giả định) |
| 3 | 18–23s | Tra dog: tính lại chỉ số, nhảy thẳng tới ô đó, không duyệt cả danh sách. | `get("dog")`: `314 mod 8 = 2 → nhảy tới ô 2`<br>Chú thích: "không duyệt cả 6 khoá" | `strip`: mũi tên từ "dog" nhảy thẳng tới ô 2, các ô khác mờ | FACT [S2, E1] |
| 4 | 23–35s | Nhưng dog và owl cùng rơi vào ô 2. Đó là collision, chuyện bình thường, không làm mất dữ liệu. Mỗi ô giữ một chuỗi ngắn, nên tra owl chỉ so thêm một khoá: 2 lần so sánh. | `owl → 338 → 338 mod 8 = 2 → ô 2`<br>Ô 2: `[dog, owl]` (chuỗi)<br>Tra `owl`: `so với dog (≠) → so với owl (=)` · `2 lần so sánh`<br>Nhãn: "collision = hai khoá khác nhau, cùng ô" · "mỗi ô giữ một chuỗi (chaining)"<br>Bảng đếm: `cat 1 · dog 1 · ant 1 · bee 1 · fox 1 · owl 2 · tổng 7 · trung bình 1,17` | `strip`: owl rơi vào ô 2 cạnh dog, hai khoá xếp thành chuỗi; hai bước so sánh sáng lần lượt | FACT [S1, S2, E1] |
| 5 | 35–42s | Code chỉ vài dòng: put cất cặp vào ô, get tính lại ô rồi duyệt chuỗi trong đó. | Code 14 dòng hiện trọn khung (xem mục Code); highlight `T[h(k)].append((k, v))` rồi `for a, v in T[h(k)]:` | `code`: highlight từng dòng theo lời đọc; cạnh code, dải ô nhỏ | FACT [E1] |
| 6 | 42–55s | Vì sao O(1)? Nếu hàm băm chia khoá khá đều và bảng đủ rộng, chuỗi mỗi ô vẫn ngắn, nên tra cứu là O(1) trung bình. Bảng chật thì chuỗi dài ra, vì vậy bảng thật được nới rộng khi đầy. | Bảng (n = 1.000 khoá, hàm băm nhân 31): cột `số ô` · `trung bình` · `nhiều nhất`<br>`8 · 63,00 · 127`<br>`64 · 15,13 · 40`<br>`512 · 2,60 · 7`<br>`1.024 · 2,18 · 6`<br>`4.096 · 1,07 · 2`<br>Dòng lớn: `O(1) trung bình`<br>Điều kiện: "hàm băm chia khá đều · bảng đủ rộng"<br>Chú thích: "list 1.000 phần tử: trung bình 500,5 · nhiều nhất 1.000"<br>SourceTag: MIT 6.006 · Sedgewick–Wayne | `table`: cột "trung bình" tụt từ 63,00 xuống 1,07 khi số ô tăng; highlight hàng 4.096 (khớp số hook) | FACT [S1, S2, S3, E1] |
| 7 | 55–62s | Ngược lại, hàm băm tệ dồn mọi khoá vào một ô thì chuỗi dài bằng cả danh sách, và tra cứu thành O(n). Tập sau sẽ nói kỹ. | Hàm tệ: `h(k) = 0` → mọi khoá vào ô 0<br>`1.000 khoá: trung bình 500,5 · nhiều nhất 1.000`<br>Dòng lớn: `xấu nhất: O(n)` | `strip`: 8 ô, mọi khoá chồng vào ô 0 thành chuỗi dài; ô còn lại rỗng | FACT [S1, E1] |
| 8 | 62–76s | Python dict cũng là bảng băm, nhưng theo mã nguồn CPython, nó dùng open addressing: khoá đụng độ được cất vào ô khác trong mảng, không dùng chuỗi. Hình trên chỉ là mô hình đơn giản. Khoá phải có mã băm không đổi, nên list không làm khoá được. | Hai thẻ: `Mô hình trong video: chaining (chuỗi trong ô)` · `Python dict (theo mã nguồn CPython): open addressing (ô khác trong mảng)`<br>Code: `{[1, 2]: "x"}` → `TypeError: unhashable type: 'list'`<br>Chú thích: "tuple (1, 2) làm khoá được; list, dict, set thì không"<br>SourceTag: CPython `dictobject.c` · Python docs | `statement`: hai thẻ cạnh nhau, thẻ dict đánh dấu "mô hình ≠ dict thật"; dưới là dòng lỗi | FACT [S3, S4, S6, E1] |
| 9 | 76–82s | Tóm lại: hàm băm chọn ô, ta nhảy thẳng tới đó, nên với hàm băm tốt, tra cứu là O(1) trung bình. | Dòng lớn: `Hàm băm chọn ô → nhảy thẳng tới ô → O(1) trung bình`<br>Subline: "hàm băm tệ: xấu nhất O(n) · bảng quá chật: trung bình chậm dần" | `takeaway`: dải ô thu nhỏ, hai số hook quay lại | FACT [S1, S2, E1] |

Nhãn: `FACT [S#]` · `OPINION` · `EXPERIENCE` · `ASSUMPTION` · `[UNVERIFIED]`. Tập này không có OPINION, EXPERIENCE hay UNVERIFIED. ASSUMPTION duy nhất: ví dụ 6 khoá/8 ô và hàm tổng mã ký tự là ví dụ giả định.

Câu outro cố định do `render.py` tự thêm sau nhịp 9, không nằm trong bảng.

## Thứ tự cắt nếu `vo.json` dài quá (chỉ xoá/rút ngắn, không thêm khẳng định)
1. Bỏ nhịp 5 (code đã hiện ở hình nhịp 6 làm nền; nếu cắt VO thì giữ code trên hình ở nhịp 4).
2. Rút nhịp 8: bỏ câu "Khoá phải có mã băm không đổi, nên list không làm khoá được." (giữ dòng lỗi trên hình).
3. Rút nhịp 3 thành một mệnh đề: "Tra dog: nhảy thẳng tới ô đó."
4. Rút nhịp 6: bỏ vế "Bảng chật thì chuỗi dài ra, vì vậy bảng thật được nới rộng khi đầy." (giữ bảng số trên hình).
Không cắt: chữ "trung bình" ở nhịp 1, 6, 9; vế "hàm chỉ ... để minh hoạ" ở nhịp 2; "mô hình đơn giản" và "theo mã nguồn CPython" ở nhịp 8; "xấu nhất O(n)" ở nhịp 7.

## Code trên màn hình
Python 3, ASCII, 14 dòng, dòng dài nhất 26 ký tự. Bản chạy được: `research/code/onscreen_alg05.py` (Python 3.9.6; có assert; đầu ra ở `research/code/output.txt`). Khoá thêm theo thứ tự `cat, dog, ant, bee, fox, owl`. `get` trả `None` khi không thấy (ngầm định).

```python
M = 8
T = [[] for _ in range(M)]

def h(k):
  s = sum(map(ord, k))
  return s % M

def put(k, v):
  T[h(k)].append((k, v))

def get(k):
  for a, v in T[h(k)]:
    if a == k:
      return v
```

Số liệu hiện trên hình (mọi số lấy từ `research/code/output.txt` [E1]):
- Ví dụ M = 8, hash = tổng mã ký tự mod 8: cat 312 → 0; dog 314 → 2; ant 323 → 3; bee 300 → 4; fox 333 → 5; owl 338 → 2. Số so sánh khi tra: 1 mỗi khoá, owl 2; tổng 7; trung bình 1,17. `get("emu")` (nếu cần): ô 7 rỗng, 0 so sánh.
- n = 1.000 khoá `user0..user999`, hàm băm nhân 31, mod M (trung bình; nhiều nhất): M = 8: 63,00; 127 · M = 64: 15,13; 40 · M = 512: 2,60; 7 · M = 1.024: 2,18; 6 · M = 4.096: 1,07; 2.
- h(k) = 0: trung bình 500,5; nhiều nhất 1.000. Tìm tuần tự list 1.000 phần tử: trung bình 500,5; nhiều nhất 1.000.
- `{[1, 2]: "x"}` → `TypeError: unhashable type: 'list'` (E1 mục D, kiểm bằng `dict` thật; hình dùng đúng dạng gán khoá).

Chữ không phải code: `khoá → số → số mod 8 → ô`; `O(1) trung bình`; `O(n)`.

Bỏ khỏi hình/VO (không có nguồn hoặc ngoài phạm vi): "O(1) luôn luôn", giá trị `hash()` cụ thể của str, mọi số giây/benchmark, trích bảng time-complexity của wiki Python, hash flooding chi tiết, resize chi tiết (chỉ nói "được nới rộng khi đầy"), `listen`/`silent`, "công ty X dùng hash map", lịch sử phát minh.

## Takeaway (1 câu)
Hàm băm biến khoá thành chỉ số ô để nhảy thẳng tới đó; khi hàm băm chia khá đều và bảng đủ rộng, tra cứu là O(1) trung bình (xấu nhất O(n)).

## Ghi chú cho TTS (`pronunciation.tsv` của tập; chưa nghe thử, đánh dấu `ear?`)
- **O(1)** → "ô của một"; **O(n)** → "ô của en".
- **collision** ("cô-li-giần"), **dog**, **owl** ("ao"), **put**, **get**, **dict** ("đích"), **CPython** ("xi pai-thơn"), **open addressing**, **list**, **Python**: giữ nguyên chữ hoặc phiên âm tạm; cần nghe thử.
- Số: **1.000** → "một nghìn"; **500,5** → "năm trăm phẩy năm"; **"khoảng 1 lần"** → "khoảng một lần"; **6**, **8**, **"ô 2"**, **"2 lần"** → chữ.
- Kiểm `tts_text` trong `vo.json` ở các câu có số, O(1), O(n).

## Ghi chú cho fact-checker (rủi ro fact-check)
- **Hook: hai hàm băm khác nhau.** Hook và nhịp 6 dùng hàm nhân 31 (n = 1.000, M = 4.096: 1,07), nhịp 2–4 dùng tổng mã ký tự (n = 6, M = 8). Hình đã ghi nhãn từng hàm. Kiểm: không câu nào ngụ ý cùng một hàm. "Khoảng 1 lần" = 1,07 trung bình, không phải "luôn 1 lần"; tối đa ở M = 4.096 là 2 [E1].
- **"Trung bình" 500,5 của list** là trung bình khi tra mọi khoá có mặt ((n+1)/2), nhiều nhất 1.000 [E1]. Hook không nói "tối đa".
- **"O(1) trung bình"** dựa vào S1 (find 1(e); "O(1) in expectation" với họ universal) và S2 (Assumption J). Câu VO nhịp 6 nêu điều kiện "hàm băm chia khá đều, bảng đủ rộng"; S1 dùng hàm chọn ngẫu nhiên từ họ universal, S2 dùng giả định phân bố đều — cách nói "chia khá đều" là đơn giản hoá, đối chiếu. Không dùng bảng time-complexity của wiki Python.
- **Nhịp 6 "chuỗi mỗi ô vẫn ngắn"**: S1 "chain size is n/m = O(1)" khi phân bố đều. Số E1 ở M cố định, n = 1.000; không có khẳng định đo "tăng n thì vẫn ~1" ở E1. VO không nói đã đo điều đó; chỉ nói theo điều kiện.
- **Nhịp 6 "bảng thật được nới rộng khi đầy"**: S1 ("rebuild with new size m"), S3 (CPython resize ở 2/3 đầy). Không nêu số 2/3 hay resize chi tiết. "Bảng thật" = bảng băm trong thực tế, không nói "mọi bảng".
- **Nhịp 4 "không làm mất dữ liệu", "chuyện bình thường"**: S1 (luôn tồn tại cặp khoá cùng hash), S2 (collision-resolution). "Một chuỗi ngắn": dưới điều kiện nhịp 6; ở ví dụ 6 khoá chuỗi dài nhất 2 [E1].
- **Nhịp 7 "chuỗi dài bằng cả danh sách"**: h(k) = hằng số → Θ(n) [S1]; E1: 1.000 khoá cùng ô, tra trung bình 500,5, nhiều nhất 1.000. "Tập sau sẽ nói kỹ" là hứa với ALG-27 (kiểm backlog khi storyboard; nếu đổi thứ tự thì sửa câu).
- **Nhịp 8**: "Python dict cũng là bảng băm" [S3, S6]; "dùng open addressing" **chỉ dựa vào comment mã nguồn CPython (nhánh main, chưa pin commit)** [S3], VO có "theo mã nguồn CPython". Không nói "docs Python ghi". Không nêu công thức dò `5*j+1`. "Hình trên chỉ là mô hình đơn giản" để tránh hiểu dict dùng chuỗi. "Mã băm không đổi" [S4]; list/dict/set không hashable [S4, S6, E1]; không nói "hashable" trong VO (chỉ trên hình nếu cần).
- **Hash ≠ mã hoá**: không nối với bảo mật; không nói `hash()` của str (bị ngẫu nhiên hoá giữa các lần chạy [S5]) trên hình; hình dùng hàm tự viết.
- **Chỗ đã đơn giản hoá:** "bảng băm" thay cho "hash table"; "ô" thay cho "bucket" (bucket hiện trên hình ở nhịp 2 nếu cần); "hàm băm" gộp bước "hash rồi mod" (hash trả số nguyên, chỉ số = số đó mod M [S1, S3]) — VO nhịp 2 tách hai bước; hình đúng như vậy.
- **Chưa đo:** thời lượng VO; cách đọc O(1), "collision", "dict".
- **[UNVERIFIED]:** không có.
