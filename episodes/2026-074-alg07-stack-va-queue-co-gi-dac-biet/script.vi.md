# Script (vi) — Stack và Queue có gì đặc biệt?

- **ID:** 2026-074-alg07-stack-va-queue-co-gi-dac-biet
- **Phiên bản:** v1 (2026-12-06)
- **Số từ (VO):** 264 từ viết (đếm từ cách nhau bởi dấu cách trong cột VO; "pop(0)", "collections.deque", "100.000" tính 1 từ; chưa tính outro). Số trong VO ở mức tối thiểu (1, 2, 3 ở hook; 1.000; 100.000; 5 tỷ); phần còn lại để trên hình. **Ước lượng:** ≈ 76–86 s lời đọc (3,3 từ/s; chưa đo, xem "Độ dài lời đọc" trong `series/tech-shorts/style.md`), cộng outro ≈ 3 s. Rủi ro: hook có 6 chữ số đọc liên tiếp, các chữ cái A B C D E ở nhịp 6, và "BFS/DFS/LIFO/FIFO" đọc theo chữ cái; nếu `vo.json` > 82 s, cắt theo mục "Thứ tự cắt".
- **Ý chính:** Stack lấy ra phần tử vào sau cùng (LIFO), queue lấy ra phần tử vào đầu tiên (FIFO). Trong Python, list làm stack (`append`/`pop()`), còn queue nên dùng `collections.deque` (`popleft()`), vì `list.pop(0)` vẫn đúng thứ tự nhưng phải dịch mọi phần tử còn lại.
- **Ví dụ giả định (ghi rõ trong VO và trên hình):** chồng đĩa (stack), hàng chờ (queue), hoàn tác (undo). Không nêu sản phẩm, công ty cụ thể.

## Phương án hook
1. **(demo hai đầu ra, từ code)** "Đẩy 1, 2, 3 vào hai chỗ. Một chỗ lấy ra 3, 2, 1. Chỗ kia lấy ra 1, 2, 3. Đó là stack và queue." Chứng minh ngay ở frame đầu bằng code chạy [E1 mục A] và ở nhịp 2–3 [S1, S5]. Rủi ro: toàn con số, hơi "khô" khi đọc; bù bằng hình hai cột kết quả.
2. **(câu hỏi)** "Cùng đẩy vào 1, 2, 3, vì sao lấy ra lại có hai thứ tự khác nhau?" Chứng minh ở nhịp 2–3. Rủi ro: câu hỏi suông, ít tương phản.
3. **(sai lầm hay gặp)** "Dùng list làm hàng đợi vẫn ra đúng, nhưng có thể chậm khủng khiếp." Chứng minh ở nhịp 4–5 [S1, S3, E1]. Rủi ro: dễ bị hiểu "list sai"; notes yêu cầu không nói vậy, nên cần hedge dài.

**Chọn:** #1. Lý do: cụ thể, có code, hai kết quả đối lập do máy tính ra [E1], nội dung chứng minh trọn vẹn; hiện đủ thông tin ở frame đầu. #3 để dành cho caption (kèm hedge "với hàng dài").

## Kịch bản

Thời điểm ước lượng ở khoảng 3,3 từ/s; storyboard lấy thời điểm thật từ `vo.json`. Style Lemo (ứng viên `paper-popup`) chọn sau script. Không hiện mã tập.

| # | Thời điểm | VO (lời đọc) | On-screen (chữ/code) | Visual gợi ý | Nhãn |
|---|---|---|---|---|---|
| 1 | 0–8s | Đẩy 1, 2, 3 vào hai chỗ. Một chỗ lấy ra 3, 2, 1. Chỗ kia lấy ra 1, 2, 3. Đó là stack và queue. | Tiêu đề: `Stack và Queue có gì đặc biệt?`<br>Code 14 dòng hiện trọn khung (xem mục Code)<br>Hai cột kết quả, đủ ngay frame đầu: `stack ra: 3, 2, 1` · `queue ra: 1, 2, 3`<br>Nhãn: "kết quả do code chạy ra" | Code trọn khung; hai cột kết quả cạnh nhau; không cận cảnh cắt thông tin | FACT [E1] |
| 2 | 8–21s | Stack là vào sau, ra trước, gọi tắt LIFO. Ví dụ giả định: chồng đĩa, đĩa đặt lên cuối cùng được lấy ra đầu tiên. Trong Python, list dùng làm stack: append để đẩy vào, pop không chỉ số để lấy ra. | `Stack = LIFO (last-in, first-out)`<br>Nhãn "Ví dụ giả định: chồng đĩa"<br>`stack.append(x)` → đẩy · `stack.pop()` → lấy từ đỉnh<br>SourceTag: Python Tutorial 5.1.1 | Chồng 3 ô 1, 2, 3 xếp lên nhau; ô 3 (trên cùng) bay ra trước; code `append`/`pop` highlight | FACT [S5, S1, E1]; ASSUMPTION (ví dụ chồng đĩa, ghi "giả định") |
| 3 | 21–30s | Queue là vào trước, ra trước, gọi tắt FIFO. Cũng là ví dụ giả định: hàng chờ, ai đến trước được phục vụ trước. Với queue, dùng collections.deque và lấy bằng popleft. | `Queue = FIFO (first-in, first-out)`<br>Nhãn "Ví dụ giả định: hàng chờ"<br>`queue.append(x)` → vào cuối · `queue.popleft()` → lấy từ đầu<br>SourceTag: Python Tutorial 5.1.2; docs `collections.deque` | Hàng 3 ô nằm ngang; ô 1 (đầu hàng) ra trước; code `deque`/`popleft` highlight | FACT [S5, S1, S2, E1]; ASSUMPTION (ví dụ hàng chờ) |
| 4 | 30–47s | Sao không dùng list cho queue? Vẫn ra đúng thứ tự, nhưng lấy ở đầu list thì mọi phần tử còn lại phải dịch một ô. Rút hết hàng đợi 1.000 phần tử bằng pop(0), mô hình đếm ra gần nửa triệu lần dịch. Còn deque được thiết kế để lấy ở hai đầu đều nhanh. | `queue = [1, 2, 3]` rồi `queue.pop(0)` → 1, các ô còn lại dịch trái một ô<br>Bảng "số lần dịch phần tử khi rút hết hàng bằng `pop(0)` (mô hình đếm, không phải giây)": `n = 10: 45` · `n = 1.000: 499.500` · `n = 100.000: 4.999.950.000`<br>Công thức: `n(n-1)/2`<br>Chú thích: "list: cuối nhanh, đầu chậm · deque: hai đầu nhanh"<br>SourceTag: Python Tutorial 5.1.2; docs time complexity | Các ô dịch trái từng ô khi pop(0); bên cạnh deque lấy đầu không dịch ô nào; bảng số hiện dần | FACT [S1, S3, S4, S2, E1] |
| 5 | 47–55s | Hàng 10 phần tử chỉ cần 45 lần dịch; hàng 100.000 phần tử, mô hình đếm ra gần 5 tỷ lần dịch. Đổi lại, deque truy cập phần tử ở giữa chậm hơn list. | Dòng lớn: `n = 100.000 → 4.999.950.000 lần dịch (mô hình)`<br>Hai thẻ: `deque: hai đầu ~O(1), giữa O(n)` · `list: truy cập theo chỉ số nhanh, đầu chậm`<br>SourceTag: docs `collections`; docs time complexity | Hàng số lớn phóng lên; hai thẻ so sánh nhẹ | FACT [S2, S3, S4, E1] |
| 6 | 55–68s | Duyệt đồ thị theo chiều rộng, BFS, dùng queue: ra A B C D E. Duyệt theo chiều sâu, DFS, dùng stack tường minh: ra A B D C E. Hoàn tác, undo, giống stack, ví dụ giả định: việc gần nhất hoàn tác trước. | Đồ thị ví dụ: `A→B, A→C, B→D, C→E`<br>`BFS (queue): A B C D E` · `DFS (stack): A B D C E`<br>Chú thích: "DFS còn viết được bằng đệ quy; thứ tự thăm DFS phụ thuộc thứ tự đẩy (ở đây đẩy ngược để B trước C)"<br>Thẻ "Ví dụ giả định: undo": `go, type, delete` → hoàn tác `delete`, rồi `type`<br>SourceTag: Sedgewick & Wayne 4.1 | Đồ thị 5 nút, hai lượt duyệt tô sáng theo thứ tự; thẻ undo nhỏ phía dưới | FACT [S6, E1]; ASSUMPTION (undo, ghi "giả định") |
| 7 | 68–73s | Stack và queue là quy tắc lấy ra, không phải một cấu trúc lưu trữ riêng. | Dòng lớn: `Stack, queue = quy tắc lấy ra (hành vi)`<br>Subline: "list hay deque đều có thể đóng vai"<br>Chú thích: "pop()/popleft() trên rỗng → IndexError" | `statement`: nhãn "hành vi" cạnh hai ô "list" và "deque" | FACT [S2, E1]; |
| 8 | 73–80s | Tóm lại: stack ra phần tử vào sau cùng, queue ra phần tử vào đầu tiên. Dùng list cho stack, deque cho queue. | Dòng lớn: `Stack: vào sau, ra trước · Queue: vào trước, ra trước`<br>Subline: `list cho stack · deque cho queue`<br>Hai kết quả hook quay lại: `3, 2, 1` · `1, 2, 3` | `takeaway`: hai cột kết quả thu nhỏ | FACT [S1, S5, E1] |

Nhãn: `FACT [S#]` · `OPINION` · `EXPERIENCE` · `ASSUMPTION` · `[UNVERIFIED]`. Tập này không có OPINION, EXPERIENCE hay UNVERIFIED. ASSUMPTION = ba ví dụ đời thường giả định (chồng đĩa, hàng chờ, undo), đã ghi "Ví dụ giả định" trong VO và trên hình. Ghi chú cho nhịp 6: S5 chỉ nêu undo như bài tập; VO chỉ nói "giống stack, ví dụ giả định", không nói "trình soạn thảo nào dùng stack".

Câu outro cố định do `render.py` tự thêm sau nhịp 8, không nằm trong bảng.

## Thứ tự cắt nếu `vo.json` dài quá (chỉ xoá/rút ngắn, không thêm khẳng định)
1. Nhịp 7: bỏ hoàn toàn (giữ ý "hành vi" trên hình nhịp 8 nếu cần).
2. Nhịp 6: bỏ câu undo ("Hoàn tác, undo, ... trước."), giữ BFS/DFS.
3. Nhịp 5: bỏ câu "Đổi lại, deque truy cập phần tử ở giữa chậm hơn list." (giữ thẻ trên hình).
4. Nhịp 4: bỏ câu "Còn deque được thiết kế ... nhanh." (đã có ở nhịp 3 trên hình).
5. Rút nhịp 2/3: bỏ vế "gọi tắt LIFO/FIFO" (giữ trên hình).
Không cắt: chữ "ví dụ giả định", "mô hình đếm", "hàng 10 phần tử chỉ cần 45 lần dịch", "vẫn ra đúng thứ tự", "tường minh" ở nhịp 6.

## Code trên màn hình
Python 3, ASCII. Bản chạy được: `research/code/onscreen_alg07.py` (Python 3.9.6; chạy bằng `exec` đúng chuỗi `SNIPPET`, có assert, đầu ra ở `research/code/output.txt`). **Lưu ý cho storyboard:** dòng `from collections import deque` dài 29 ký tự (> 27 ký tự mà style cũ đo ở 34px); chọn cỡ chữ hoặc bố cục Lemo để dòng này không bị xuống dòng, hoặc chia code hai khối nhưng vẫn phải hiện trọn ở frame đầu (quy tắc "mở đầu hiện đủ thông tin"). Code 14 dòng.

```python
from collections import deque

stack = []
queue = deque()
for x in [1, 2, 3]:
    stack.append(x)
    queue.append(x)

print(stack.pop())
print(stack.pop())
print(stack.pop())
print(queue.popleft())
print(queue.popleft())
print(queue.popleft())
```

Đầu ra (E1 mục A): `3 2 1` rồi `1 2 3`.

Số liệu hiện trên hình (mọi số lấy từ `research/code/output.txt` [E1]):
- Mục A: stack ra `3, 2, 1`; queue ra `1, 2, 3`.
- Mục C (mô hình đếm theo S3 chú thích 2, không phải đo giây): rút hết n phần tử bằng `pop(0)` = n(n-1)/2 lần dịch: n = 10 → 45; n = 1.000 → 499.500; n = 100.000 → 4.999.950.000. Hình phải ghi "mô hình đếm". Cột deque: không hiện số "0 lần dịch" như khẳng định cài đặt; chỉ ghi "hai đầu ~O(1)" theo S2.
- Mục E: đồ thị `A: [B, C]`, `B: [D]`, `C: [E]`; BFS `A B C D E`; DFS `A B D C E`.
- Mục D: undo `go, type, delete` → hoàn tác `delete`, `type` (minh hoạ giả định).
- Mục F: `IndexError` khi rỗng.

Bỏ khỏi hình/VO (không có nguồn hoặc ngoài phạm vi): cơ chế call stack, stack overflow, frame (để ALG-08); "app X dùng stack cho undo"; "job queue/hàng đợi in dùng queue"; benchmark giây; message queue (SYS-09); priority queue/heap; cấu trúc nội bộ deque; "list làm queue là sai".

## Takeaway (1 câu)
Stack lấy ra phần tử vào sau cùng, queue lấy ra phần tử vào đầu tiên; trong Python, dùng list cho stack và `collections.deque` cho queue, vì `list.pop(0)` đúng thứ tự nhưng chậm khi hàng dài.

## Ghi chú cho TTS (`pronunciation.tsv` của tập; chưa nghe thử, đánh dấu `ear?`)
- stack, queue, deque, list, append, pop, popleft, Python, IndexError: giữ nguyên chữ hoặc phiên âm gần; cần nghe thử.
- LIFO, FIFO, BFS, DFS: đọc theo chữ hoặc "lai-phô", "phai-phô"; BFS, DFS đọc theo chữ cái.
- Dãy số hook ("1, 2, 3", "3, 2, 1"), "1.000", "100.000", "5 tỷ", chữ cái A B C D E: chuyển sang chữ trong `pronunciation.tsv`; kiểm `tts_text` trong `vo.json`.
- `pop(0)` đọc "pop không"; `collections.deque` đọc "collections đếch".

## Ghi chú cho fact-checker (rủi ro fact-check)
- **Ví dụ giả định**: chồng đĩa, hàng chờ, undo là minh hoạ; S5 chỉ nêu undo như câu hỏi bài tập. Kiểm: VO có chữ "ví dụ giả định" ở nhịp 2, 3, 6; không câu nào khẳng định phần mềm cụ thể dùng stack.
- **"Gần nửa triệu lần dịch" (nhịp 4) và "gần 5 tỷ" (nhịp 5)**: làm tròn từ 499.500 và 4.999.950.000 [E1 mục C, mô hình theo S3 chú thích 2]; VO nói "mô hình đếm", hình ghi "không phải giây". Không nói "chậm hơn bao nhiêu giây".
- **"Hàng ngắn thì không đáng kể"**: dựa notes mục "Hiểu lầm" (S1 chỉ nói slow); mức "không đáng kể" là diễn đạt, đối chiếu với n = 10 → 45 [E1].
- **"deque thiết kế để lấy hai đầu đều nhanh"**: S1 ("designed to have fast appends and pops from both ends"), S2 (~O(1) hai phía, "approximately"). Hình dùng "~O(1)", không "luôn một bước". `append` của list là amortized O(1) [S3 chú thích 1, S4]; VO không nói "O(1)" cho list.
- **"deque truy cập giữa chậm hơn list"**: S2 ("slows to O(n) in the middle; for fast random access use lists"), S4 (list index độc lập kích thước).
- **BFS/DFS (nhịp 6)**: BFS dùng queue, DFS dùng stack tường minh thay cho function call stack [S6]. Thứ tự `A B D C E` phụ thuộc cách đẩy hàng xóm (E1: đẩy ngược); đã ghi trên hình. VO nói "stack tường minh", không giải thích call stack.
- **"Stack và queue là cách lấy ra, không phải kiểu bộ nhớ" (nhịp 7)**: diễn giải ý "generalization of stacks and queues" [S2] và notes mục "Hiểu lầm"; S1 dùng list làm stack, deque làm queue. Đây là diễn giải, nhờ fact-checker xác nhận cách nói.
- **Python docs bản 3.15.2**, code chạy 3.9.6 (xem `sources.md`); trang time-complexity bản 3.9 chưa kiểm.
- **[UNVERIFIED]:** không có.
