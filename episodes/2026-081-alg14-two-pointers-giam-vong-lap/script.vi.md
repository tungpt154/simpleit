# Script (vi) — Two Pointers giúp giảm vòng lặp ra sao?

- **ID:** 2026-081-alg14-two-pointers-giam-vong-lap
- **Phiên bản:** v1 (2026-12-06)
- **Số từ (VO):** 267 từ viết (từ cách nhau bởi dấu cách; "499.500", "O(n" , "log", "n)" tính riêng từng token như khi đọc; chưa tính outro). **Ước lượng:** ≈ 80–90 s lời đọc, chưa đo thật. VO có nhiều số (1.000, 499.500, 999, 12, mảng 7 số) và công thức đọc thành nhiều chữ (O(n log n), n(n-1)/2) nên **rủi ro vượt 82 s**: cắt theo mục "Thứ tự cắt".
- **Ý chính:** Trên mảng ĐÃ sắp xếp, hai con trỏ (đầu và cuối) thay hai vòng lặp lồng O(n^2) bằng một lượt quét O(n), vì mỗi bước loại được một phần tử mà không bỏ sót đáp án; chưa sắp xếp thì phải sắp xếp trước (O(n log n)), và thiếu sắp xếp thì kết quả sai.
- **Mọi dữ liệu là ví dụ giả định; số bước/cặp là số đếm của code, không phải benchmark thời gian.**

## Phương án hook
1. **(số đếm, chọn)** "Mảng 1.000 số đã sắp xếp, không có cặp nào đạt tổng target. Hai vòng lặp lồng nhau xét hết 499.500 cặp. Hai con trỏ chỉ cần 999 bước." Chứng minh ở nhịp 2–4 [E1, S2]. Rủi ro: con số là trường hợp xấu nhất (không có đáp án) — đã nói "không có cặp nào" trong chính câu hook; "số đếm, không phải thời gian đo" ở cuối nhịp 1.
2. **(tình huống nhỏ)** "Mảng 1, 3, 4, 6, 8, 11, 15, tìm hai số cộng bằng 10: vòng lồng xét 12 cặp, hai con trỏ chỉ 6 bước." Chứng minh ở nhịp 4 [E1]. Rủi ro: tập nhỏ, ít gây ấn tượng; đây là ví dụ cụ thể để dùng làm caption.
3. **(phản trực giác)** "Hai con trỏ cho kết quả SAI nếu quên sắp xếp." Chứng minh ở nhịp 6 [E1]. Rủi ro: dễ bị hiểu là "thuật toán sai"; để dành cho caption/bình luận ghim.

**Chọn:** #1. Lý do: số đối chiếu rõ, mọi con số tự kiểm bằng `research/code/`, hiện trọn ở frame đầu, nối liền với nhịp sau.

## Kịch bản

Thời điểm ước lượng ở ~3,3 từ/s; storyboard lấy thời điểm thật từ `vo.json`. Không hiện mã tập. Style Lemo đề xuất: `neon-tubes` (quyết sau script, theo brief).

| # | Thời điểm | VO (lời đọc) | On-screen (chữ/code) | Visual gợi ý | Nhãn |
|---|---|---|---|---|---|
| 1 | 0–12s | Mảng 1.000 số đã sắp xếp, không có cặp nào đạt tổng target. Hai vòng lặp lồng nhau xét hết 499.500 cặp. Hai con trỏ chỉ cần 999 bước. Đây là số đếm trên ví dụ giả định. | Tiêu đề: `Two Pointers giúp giảm vòng lặp ra sao?`<br>Hai thẻ: `vòng lồng nhau: 499.500 cặp` · `hai con trỏ: 999 bước`<br>Dòng phụ: "n = 1000, không có cặp nào đạt target"<br>Nhãn: "Số đếm trên ví dụ giả định, không phải thời gian đo" | `compare`: hai thẻ cạnh nhau, thẻ phải nhỏ hơn rất nhiều; trọn khung ngay frame đầu | FACT [S2, E1] · ASSUMPTION (nhãn "giả định") |
| 2 | 12–19s | Cách thẳng: hai vòng for lồng nhau, thử mọi cặp. n(n-1)/2 cặp, tăng theo n bình phương. | `for i ...: for j ...` (pseudo-code, hai vòng lồng)<br>`n(n-1)/2 cặp ~ n^2`<br>Nhãn nhỏ cạnh công thức: "số cặp" (n(n-1)/2 là số đếm, không gắn nguồn)<br>SourceTag (chỉ cạnh `~ n^2`): Sedgewick & Wayne 1.4: brute force tỉ lệ N^2 | `statement`: hai vòng lồng nhau, lưới các cặp (i, j) tô sáng dần | FACT [S2, E1] |
| 3 | 19–31s | Hai con trỏ: i đứng ở đầu mảng, j ở cuối. Cộng a[i] với a[j]. Tổng bằng target thì xong. Nhỏ hơn thì i tiến một bước, lớn hơn thì j lùi một bước. | Code `snippet.py` dòng 1–11 (xem mục Code)<br>Chú thích: `s == target → xong` · `s < target → i += 1` · `s > target → j -= 1`<br>Nhãn nhỏ: "'two pointers' là cách gọi phổ biến" | `code`: hàm `two_sum`; hai dòng `i += 1` và `j -= 1` nhấn; hai con trỏ i, j hiện ở hai đầu mảng | FACT [S1, E1] · cách gọi tên: ASSUMPTION (không phải thuật ngữ chính thức) |
| 4 | 31–40s | Mảng 1, 3, 4, 6, 8, 11, 15, target 10. Chỉ 6 lần cộng là ra 4 cộng 6, trong khi vòng lồng nhau phải xét tới 12 cặp. | Mảng `[1, 3, 4, 6, 8, 11, 15]`, target `10`<br>Nhãn: "mỗi bước = một lần cộng"<br>6 bước: `1+15=16` · `1+11=12` · `1+8=9` · `3+8=11` · `3+6=9` · `4+6=10`<br>Kết quả code: `(2, 3)` (chỉ số của 4 và 6)<br>`hai con trỏ: 6 bước · vòng lồng: 12 cặp` | `array`: i và j chạy từ hai đầu vào giữa; từng bước hiện tổng và hướng đi (i tiến / j lùi) | FACT [E1] |
| 5 | 40–52s | Vì sao bỏ qua được các cặp? Vì mảng tăng dần. Giả sử 1 cộng 8 đã nhỏ hơn 10. Thì 1 cộng bất kỳ số nào còn lại giữa i và j, vốn không lớn hơn 8, cũng nhỏ hơn 10. Nên bỏ 1 không làm mất đáp án. | Ví dụ ở bước 3: `1 + 8 = 9 < 10`<br>Nhãn: "còn lại = các số giữa i và j"<br>`1 + 6, 1 + 4, 1 + 3 đều <= 9 < 10 → bỏ 1`<br>Dòng lớn: `bỏ một phần tử → không mất đáp án`<br>Dòng phụ nhỏ: "tổng > target thì bỏ số bên j, lập luận tương tự" | `array`: ô 1 mờ đi, các cặp (1, x) bị gạch cùng lúc; mũi tên i tiến | FACT [S1 (bất biến của 3-Sum), E1]. Phần giải thích cho 2-Sum là suy luận từ bất biến S1; E1 kiểm 20.000 ca ngẫu nhiên |
| 6 | 52–62s | Điều kiện: mảng phải đã sắp xếp. Với 1, 3, 4, 8, 6 và target 12, có 4 cộng 8, nhưng hai con trỏ báo không có. Sắp xếp trước thì tìm ra. | Mảng chưa sắp xếp `[1, 3, 4, 8, 6]`, target `12`<br>✗ `two_sum → None` (bỏ sót 4 + 8)<br>✓ sau `sorted(...)` → tìm ra<br>Nhãn: "chưa sắp xếp thì kết quả SAI" | `array`: i bỏ qua 1, 3, 4 vì ghép với 6 chưa đủ 12; j lùi khi 8 + 6 = 14 > 12 và hai con trỏ gặp nhau; cặp 4 và 8 không bao giờ được xét (màu danger); sau đó mảng xếp lại, con trỏ gặp 4 và 8 | FACT [E1] |
| 7 | 62–73s | Nếu chưa sắp xếp, phải sắp xếp trước, tốn O(n log n). Phần quét là O(n), nên tổng là O(n log n), vẫn nhanh hơn O(n^2) khi n lớn. | `sắp xếp O(n log n)` + `quét O(n)` = `O(n log n)`<br>`so với O(n^2) khi n lớn`<br>Dòng phụ: "O(n) chỉ là phần quét trên mảng đã sắp xếp"<br>SourceTag: Hoffmann, ETH Zürich, mục 12.3 | `statement`: hai khối nối nhau (sắp xếp, quét), khối sắp xếp to hơn | FACT [S1] |
| 8 | 73–83s | Tóm lại: ở bài tìm cặp, hai con trỏ giảm vòng lặp nhờ dữ liệu có thứ tự, mỗi bước loại một phần tử mà không mất đáp án. Không có thứ tự thì lập luận này không còn đúng. | Dòng lớn: `Có thứ tự → mỗi bước loại một phần tử → một lượt quét`<br>Nhãn nhỏ: "Ví dụ giả định · số đếm, không phải benchmark" | `takeaway` | FACT [S1, E1] |

Nhãn: `FACT [S#]` · `OPINION` · `EXPERIENCE` · `ASSUMPTION` · `[UNVERIFIED]`. Tập này không có OPINION, EXPERIENCE hay UNVERIFIED. Câu "ở bài tìm cặp" ở nhịp 8 cố ý giới hạn phạm vi, không nói "two pointers thay mọi vòng lồng".

Câu outro cố định do `render.py` tự thêm sau nhịp 8, không nằm trong bảng.

## Thứ tự cắt nếu `vo.json` > 82 s (chỉ xoá/rút ngắn, không thêm khẳng định)
0. (Đã áp dụng ở render đầu nếu cần; xem fact-check.md "Delta sau gate".)
1. Nhịp 4: bỏ câu "Mảng 1, 3, 4, 6, 8, 11, 15, target 10." khỏi VO (giữ mảng và target trên hình).
2. Nhịp 2: bỏ "tăng theo n bình phương" (giữ `~ n^2` trên hình).
3. Nhịp 8: rút còn "Tóm lại: hai con trỏ giảm vòng lặp nhờ dữ liệu có thứ tự."
4. Nhịp 1: bỏ "Hai con trỏ chỉ cần 999 bước." khỏi VO (giữ trên hình).
Không cắt: "không có cặp nào" (nhịp 1), "ví dụ giả định" (nhịp 1), "mảng phải đã sắp xếp" và "báo không có" (nhịp 6), "phải sắp xếp trước, tốn O(n log n)" và "phần quét" (nhịp 7), "ở bài tìm cặp" (nhịp 8).

## Code trên màn hình
Python 3, ASCII, dòng dài nhất 33 ký tự (`    return None` ngắn; dài nhất `    s = a[i] + a[j]` / `assert two_sum(a, 100) is None`, dòng assert không hiện trên hình). Bản chạy được: `research/code/snippet.py` (Python 3.9.6; đầu ra `research/code/snippet_output.txt`; số khác từ `research/code/output.txt`, `two_pointers_demo.py` có assert) [E1]. Trên hình hiện dòng 1–11 (hàm), có thể thêm dòng 13–14.

```python
def two_sum(a, target):
    i, j = 0, len(a) - 1
    while i < j:
        s = a[i] + a[j]
        if s == target:
            return i, j
        if s < target:
            i += 1
        else:
            j -= 1
    return None

a = [1, 3, 4, 6, 8, 11, 15]
print(two_sum(a, 10))
```

Đầu ra: `(2, 3)` [E1]. (Hai dòng `assert` cuối của `snippet.py` không hiện trên hình.)

Số liệu khác trên hình (mọi số lấy từ `research/code/output.txt` [E1]):
- n = 1000, không có cặp: vòng lồng `499500` cặp (n(n-1)/2), hai con trỏ `999` bước (n-1). Hình viết `499.500` theo VO; cùng giá trị.
- Ví dụ nhỏ `[1, 3, 4, 6, 8, 11, 15]`, target 10: vòng lồng 12 cặp, hai con trỏ 6 bước, tổng lần lượt 16, 12, 9, 11, 9, 10 (tính từ thuật toán trong `snippet.py`; fact-checker chạy lại để xác nhận từng tổng).
- Chưa sắp xếp `[1, 3, 4, 8, 6]`, target 12: brute `True`, hai con trỏ `False`; sau `sorted` thì `True`.
- Không dùng trên hình (nếu cần thì ghi caption): n = 10: 45 vs 9; n = 100: 4.950 vs 99; n = 10.000: 49.995.000 vs 9.999.

Bỏ khỏi hình/VO (không có nguồn hoặc ngoài phạm vi): tên công ty/sản phẩm, bài phỏng vấn "two sum", benchmark giây, "hai con trỏ thay mọi vòng lồng", "không thể nhanh hơn" (kể cả 3-Sum), "luôn nhanh hơn", hash map 2-Sum (không có nguồn A/B trong tập này), timsort O(n log n) tường minh, chỉ số gốc sau khi sắp xếp, liệt kê mọi cặp/trùng lặp, "two pointers là thuật ngữ chính thức".

## Takeaway (1 câu)
Ở bài tìm cặp có tổng bằng target, hai con trỏ giảm vòng lặp nhờ dữ liệu đã có thứ tự: mỗi bước loại một phần tử mà không mất đáp án, nên chỉ cần một lượt quét O(n) (cộng O(n log n) nếu phải sắp xếp trước).

## Ghi chú cho TTS
Xem `pronunciation.tsv` (chưa nghe thử, `ear?`). Cần kiểm `tts_text` ở nhịp 1 (1.000, 499.500, 999), nhịp 2 (n(n-1)/2, n bình phương), nhịp 3 (a[i], a[j], i, j), nhịp 4 (dãy số và dấu phẩy), nhịp 7 (O(n log n), O(n^2)).

## Ghi chú cho fact-checker
- **Giải thích 2-Sum là suy luận (nhịp 5):** nguồn A (S1) chỉ viết trực tiếp cho **3-Sum**: hai con trỏ là vòng trong, bất biến "There exists no suitable triple that contains s_i and s_l for any l < j or l > k". VO nói "không làm mất đáp án" cho 2-Sum là suy ra từ bất biến đó (bỏ s_i vì mọi cặp còn lại đều nhỏ hơn target), không phải câu trích nguyên văn. E1 kiểm 20.000 ca ngẫu nhiên giống brute. Xin soi: cách nói "bất kỳ số nào còn lại không lớn hơn 8" (đúng với đoạn i+1..j của mảng tăng dần, kể cả trùng lặp).
- **Phạm vi O(n) (nhịp 7):** O(n) chỉ phần quét trên mảng đã sắp xếp; chưa sắp xếp thì tổng O(n log n) [S1 "initial sorting can be done in O(n log n) time"]. VO không gắn O(n log n) riêng cho `sorted()`/timsort (S3/S4 không nêu tường minh). "vẫn nhanh hơn O(n^2) khi n lớn" là so sánh tiệm cận.
- **Hook 499.500 / 999 (nhịp 1):** là trường hợp xấu nhất (không có đáp án), số đếm của code [E1], không phải thời gian; VO nói "không có cặp nào" và "số đếm". 499.500 = n(n-1)/2 với n = 1000; 999 = n-1 (tối đa n-1 bước vì mỗi bước bỏ một chỉ số, i < j).
- **"6 bước" vs "12 cặp" (nhịp 4):** E1 in `twoptr (2, 3, 6)` và `brute (2, 3, 12)`. "6 bước" là số lần tính tổng (6 tổng liệt kê trên hình); "12 cặp" là số cặp brute xét (theo thứ tự i rồi j) cho tới khi gặp (4, 6). Xin xác nhận định nghĩa "bước" nhất quán giữa nhịp 1 (999 = số lần cộng tối đa) và nhịp 4.
- **Tên "two pointers":** cách gọi phổ biến (nhãn nhỏ nhịp 3), không có nguồn A/B định nghĩa; VO nhịp 1 dùng "hai con trỏ", tiêu đề hình giữ "Two Pointers" theo hook của backlog.
- **S2 (nhịp 2):** chỉ dùng cho "brute force ~ N^2"; S2 không mô tả hai con trỏ tuyến tính (bản nhanh của S2 là sắp xếp + tìm nhị phân). Không trích S2 cho nhịp 3–7.
- **Nhịp 6:** phản ví dụ `[1,3,4,8,6]`, target 12 theo E1 (brute True, hai con trỏ False). Đã tự lần theo thuật toán: tổng 7, 9, 10, 14 rồi dừng, trả `None`.
- **Không có cam kết "nhanh hơn trên máy thật"**; hình ghi nhãn "số đếm, không phải benchmark".
- **[UNVERIFIED]:** không có.
