# Fact-check — 2026-074-alg07-stack-va-queue-co-gi-dac-biet

- **Script đã kiểm:** script.vi.md (v1, 2026-12-06)
- **Người/agent kiểm:** fact-checker (độc lập với người viết)
- **Ngày:** 2026-12-06
- **Kết quả:** **passed** (0 blocker, 0 major, 4 minor, 3 nit). Các minor nên sửa trước storyboard, không chặn gate.

Nguồn đã **tự mở lại** ngày 2026-12-06: S1 (Python Tutorial 3.15.2, 5.1.1/5.1.2), S2 (docs `collections`, deque), S3 (time-complexity, kể cả chú thích [2] và việc không có hàng deque), S5 (algs4 1.3: định nghĩa LIFO/FIFO, bài tập Undo), S6 (algs4 4.1: BFS dùng queue, DFS stack tường minh). S4 (FAQ list CPython) không mở lại: chỉ hỗ trợ ý phụ "list truy cập theo chỉ số nhanh". Trích dẫn trong `sources.md` khớp với trang đã mở.

## Khẳng định

V = verified, P = partially.

| # | Khẳng định (nguyên văn) | Vị trí | Loại | Nguồn | Verdict | Mức độ | Đề xuất |
|---|---|---|---|---|---|---|---|
| 1 | "Đẩy 1, 2, 3 vào hai chỗ. Một chỗ lấy ra 3, 2, 1. Chỗ kia lấy ra 1, 2, 3." / `stack ra: 3, 2, 1` · `queue ra: 1, 2, 3` | VO + on-screen nhịp 1 | FACT (hook) | E1 [A] | V | — | Tự chạy lại: stack (list) ra 3 2 1, queue (deque) ra 1 2 3. Hook được chứng minh ở nhịp 2–3 và bằng code. |
| 2 | Code 14 dòng hiện ở frame đầu | on-screen nhịp 1 | code | E1 | V | — | `python3 -I onscreen_alg07.py`: rc = 0, output **giống hệt** `output.txt` (diff rỗng), Python 3.9.6. `exec` đúng chuỗi SNIPPET, assert đạt. Dòng `from collections import deque` dài 29 ký tự, script đã cảnh báo storyboard. |
| 3 | "Stack là vào sau, ra trước, gọi tắt LIFO." / `Stack = LIFO (last-in, first-out)` | nhịp 2 | FACT | S1, S5 | V | — | S5: "based on the last-in-first-out (LIFO) policy". |
| 4 | "Ví dụ giả định: chồng đĩa, đĩa đặt lên cuối cùng được lấy ra đầu tiên." | nhịp 2 | ASSUMPTION | — | V | — | Có cờ "ví dụ giả định" ở VO và nhãn trên hình. Không khẳng định phần mềm cụ thể. |
| 5 | "list dùng làm stack: append để đẩy vào, pop không chỉ số để lấy ra." / `stack.append(x)` · `stack.pop()` | nhịp 2 | FACT | S1 | V | — | S1: "To add an item to the top of the stack, use append(). To retrieve an item from the top of the stack, use pop() without an explicit index." |
| 6 | "Queue là vào trước, ra trước, gọi tắt FIFO." / `Queue = FIFO` | nhịp 3 | FACT | S1, S5 | V | — | S5: "based on the first-in-first-out (FIFO) policy". |
| 7 | "Cũng là ví dụ giả định: hàng chờ, ai đến trước được phục vụ trước." | nhịp 3 | ASSUMPTION | — | V | — | Có cờ. |
| 8 | "Với queue, dùng collections.deque và lấy bằng popleft." / `queue.append(x)` · `queue.popleft()` | nhịp 3 | FACT | S1, S2 | V | — | S1: "To implement a queue, use collections.deque", ví dụ `popleft()`. |
| 9 | "Vẫn ra đúng thứ tự, nhưng lấy ở đầu list thì mọi phần tử còn lại phải dịch một ô." / `queue = [1, 2, 3]` rồi `queue.pop(0)` → 1, các ô dịch trái một ô | nhịp 4 | FACT | S1, S3 [2], E1 [B] | V | — | S1: "slow (because all of the other elements have to be shifted by one)". E1 [C] khẳng định thứ tự FIFO vẫn đúng. |
| 10 | "Rút hết hàng đợi 1.000 phần tử bằng pop(0), mô hình đếm ra gần nửa triệu lần dịch." / `n = 10: 45` · `n = 1.000: 499.500` · `n = 100.000: 4.999.950.000`, công thức `n(n-1)/2` | VO + on-screen nhịp 4 | FACT (mô hình) | S3 [2], E1 [C] | V | — | Tự tính lại: 0+1+…+(n-1) = n(n-1)/2: 45 / 499.500 / 4.999.950.000 (khớp output). 499.500 so với 500.000 là "gần nửa triệu", làm tròn đúng chiều ("gần", không phải "hơn"). Chú thích [2] của S3: pop(k) dịch n-k-1 phần tử, trường hợp xấu là k = 0. Mỗi lần rút phần tử đầu thì n giảm, nên tổng là cấp số cộng như mô hình. Bảng ghi "mô hình đếm, không phải giây" là đúng. |
| 11 | "Còn deque được thiết kế để lấy ở hai đầu đều nhanh." / "list: cuối nhanh, đầu chậm · deque: hai đầu nhanh" | nhịp 4 | FACT | S1, S2 | V | — | S1: "designed to have fast appends and pops from both ends". S2: "approximately the same O(1)". |
| 12 | "Hàng ngắn thì không đáng kể" | VO nhịp 5 | FACT/diễn đạt | E1 [C] (n = 10 → 45) | P | minor (m2) | Không nguồn nào nói "không đáng kể"; đây là nhận xét theo mô hình (45 lần dịch). Nên gắn vào số: xem m2. |
| 13 | "100.000 phần tử là gần 5 tỷ lần dịch." / `n = 100.000 → 4.999.950.000 lần dịch (mô hình)` | nhịp 5 | FACT (mô hình) | E1 [C] | V (số) · P (cách nói) | minor (m2) | 4.999.950.000 < 5 tỷ nên "gần 5 tỷ" đúng. Hình có "(mô hình)". Lời nhịp 5 bỏ chữ "mô hình" (nhắc ở nhịp 4); nghe riêng dễ hiểu là đo thật. Xem m2. |
| 14 | "Đổi lại, deque truy cập phần tử ở giữa chậm hơn list." / `deque: hai đầu ~O(1), giữa O(n)` · `list: truy cập theo chỉ số nhanh, đầu chậm` | nhịp 5 | FACT | S2, S4 | V | — | S2: "Indexed access is O(1) at both ends but slows to O(n) in the middle. For fast random access, use lists instead." Dùng "~O(1)" khớp "approximately". Không nói list O(1) bằng chữ O, đúng cam kết. |
| 15 | "Duyệt đồ thị theo chiều rộng, BFS, dùng queue: ra A B C D E." / `BFS (queue): A B C D E` | nhịp 6 | FACT | S6, E1 [E] | V | — | S6: "a queue of all vertices that have been marked...". Thứ tự khớp E1 trên đồ thị `A→B, A→C, B→D, C→E`. |
| 16 | "Duyệt theo chiều sâu, DFS, dùng stack tường minh: ra A B D C E." / chú thích "DFS còn viết được bằng đệ quy; thứ tự phụ thuộc thứ tự đẩy" | nhịp 6 | FACT | S6, E1 [E] | V | nit (n1) | S6: DFS "with an explicit stack instead of recursion". Thứ tự `A B D C E` đúng với cách đẩy ngược trong E1 và đã ghi trên hình. VO nói "ra A B D C E" không hedge, chỉ hình có hedge: xem n1. |
| 17 | "Hoàn tác, undo, giống stack, ví dụ giả định: việc gần nhất hoàn tác trước." / `go, type, delete` → hoàn tác `delete`, rồi `type` | nhịp 6 | ASSUMPTION | S5 (chỉ bài tập), E1 [D] | V | — | Có cờ "ví dụ giả định". Không khẳng định phần mềm nào dùng stack cho undo; S5 chỉ là câu hỏi bài tập, script đã tránh dùng nó như bằng chứng. SourceTag nhịp 6 chỉ ghi S6 (đúng). |
| 18 | "Stack và queue là cách lấy ra, không phải một kiểu bộ nhớ riêng." / `Stack, queue = cách lấy ra (hành vi)` · "list hay deque đều có thể đóng vai" | nhịp 7 | FACT/diễn giải | S2, S5 | P | minor (m1) | Ý đúng: S5 định nghĩa stack/queue theo "policy"; S2 "generalization of stacks and queues"; list làm queue (S1, chậm), deque làm stack (E1 [G]) đều chạy được. Vấn đề diễn đạt: "kiểu bộ nhớ" dễ bị nghe thành "stack memory" (vùng nhớ của chương trình) và làm người xem tưởng stack/queue không liên quan gì tới bộ nhớ; "cách lấy ra" bỏ mất vế quy tắc đẩy vào. Xem m1. |
| 19 | Chú thích "pop()/popleft() trên rỗng → IndexError" | on-screen nhịp 7 | FACT | S2, E1 [F] | V | — | Tự chạy: `[].pop()` → "pop from empty list"; `deque().popleft()` → IndexError (S2 cũng ghi). |
| 20 | "Tóm lại: stack ra phần tử vào sau cùng, queue ra phần tử vào đầu tiên. Dùng list cho stack, deque cho queue." | nhịp 8 | FACT | S1, S5 | V | — | Là tóm tắt mặc định của docs. Ý "list cho queue vẫn đúng thứ tự nhưng chậm" đã có ở nhịp 4, không bị bóp thành "sai". Nên giữ hedge "với hàng dài" ở caption. |
| 21 | SourceTag: Python Tutorial 5.1.1 / 5.1.2; docs `collections.deque`; docs time complexity; Sedgewick & Wayne 4.1 | nhịp 2–6 | FACT (trích nguồn) | S1, S2, S3, S6 | V | minor (m3) | Tên trang khớp. S3 mở ở bản 3.15 (nội dung mới), code chạy 3.9.6, trang time-complexity bản 3.9 chưa đối chiếu; xem m3. |
| 22 | Không có OPINION/EXPERIENCE, PII, nội dung an ninh mạng | toàn script | — | — | V | — | Không có thông tin định danh, tên công ty/sản phẩm, exploit. |

## Rủi ro tác giả nêu

- **"Gần nửa triệu", "gần 5 tỷ":** đúng (499.500 và 4.999.950.000, đều nhỏ hơn mốc làm tròn). Cả hai là số **lần dịch phần tử theo mô hình**, không phải thời gian. Hình có nhãn; VO nhịp 4 có "mô hình đếm", nhịp 5 thì không (m2).
- **Các cờ "ví dụ giả định":** chồng đĩa (nhịp 2), hàng chờ (nhịp 3), undo (nhịp 6) đều có cờ trong VO và trên hình. Không câu nào khẳng định sản phẩm thật nào dùng stack hay queue. Đạt.
- **Nhịp 7:** nội dung đúng nhưng cách nói gây mơ hồ (m1).
- **"Hàng ngắn không đáng kể":** diễn đạt, không nguồn; chỉnh nhẹ (m2).
- **Bản docs:** nguồn 3.15.2 và code 3.9.6. `append/pop/popleft` ổn định; trang time-complexity bản cũ chưa đối chiếu (m3).

## Đơn giản hoá

- "Dịch một ô" thay cho "shift"; "lần dịch" = số phần tử bị di chuyển một ô (mô hình): chấp nhận, bảng đã định nghĩa.
- "Stack tường minh" thay "explicit stack" mà không giải thích call stack: chấp nhận, đúng ràng buộc script (call stack để ALG-08).
- Bỏ chi tiết cài đặt deque, amortized O(1) của `append` list: chấp nhận; VO không nói O(1) cho list.
- Bỏ phân biệt đồ thị có hướng (S6 là undirected graphs): không biến thành sai (n1).

## Code

- File: `research/code/onscreen_alg07.py`, `output.txt`, `README.md` · Python 3.9.6, `python3 -I`, macOS arm64 · chạy lại 2026-12-06.
- Kết quả: rc = 0, `diff` với `output.txt` rỗng. Khớp lời nói: nhịp 1 (3 2 1 / 1 2 3), nhịp 4–5 (45 / 499.500 / 4.999.950.000), nhịp 6 (BFS `A B C D E`, DFS `A B D C E`, undo `delete`, `type`), nhịp 7 (IndexError).
- Tự kiểm thêm: `sum(range(1000)) = 499500`, `sum(range(100000)) = 4999950000`; `[].pop()` → IndexError.
- Mô hình `CountingList` là mô hình đếm theo S3 [2], không đo thật; README và script đã nói rõ.

## Hook & tiêu đề

Hook "Đẩy 1, 2, 3 vào hai chỗ…" hiện đủ thông tin ở frame đầu và được code chứng minh. Không clickbait. Tiêu đề "Stack và Queue có gì đặc biệt?" được trả lời ở nhịp 2–3 và nhịp 7–8 (đặc biệt ở thứ tự lấy ra).

## Bảo mật, PII, ẩn danh

- [x] Không có PII, credentials, tên công ty/khách hàng
- [x] Ẩn danh hoá: không áp dụng (không có EXPERIENCE)
- [x] Bảo mật: không áp dụng (không có nội dung an ninh mạng)

## `pronunciation.tsv`

Không mục nào đổi nghĩa kỹ thuật: `pop(0)` → "pop không" (đúng nghĩa chỉ số 0), `popleft` → "pop left", `A B C D E` / `A B D C E` đọc theo chữ cái có thứ tự đúng, `5 tỷ` → "năm tỷ" (4.999.950.000 → "gần năm tỷ" đúng), `1.000`, `100.000`, `3, 2, 1`, `1, 2, 3` đúng. Có một vấn đề về mức độ phù hợp:
- **m4 — `deque` → "đếch".** Docs đọc "deck" nên âm gần đúng, nhưng "đếch" là từ lóng thô trong tiếng Việt, không phù hợp video giáo dục (`collections đếch` ở nhịp 3, và "deque" ở nhịp 3–5). Đề xuất đổi sang "đéc" hoặc "dếch" hoặc "deck" (nghe thử), tránh chính tả trùng từ lóng; kiểm cả phụ đề (phụ đề dùng chữ `deque`, không phải chữ TTS). Không làm sai kỹ thuật.
- Tất cả `ear?` vẫn cần nghe ("queue" có thể bị đọc "kiu", "append", "undo").

## Độ dài lời đọc (chưa TTS)

Đếm lại VO: 265 từ viết (khớp 264 script ghi), ≈ 80 s ở 3,3 từ/s. Theo `series/tech-shorts/style.md`, số và từ viết tắt kéo dài hơn: tập này có "1.000", "100.000", "5 tỷ", LIFO, FIFO, BFS, DFS, hai chuỗi 5 chữ cái, "pop không" nên rủi ro thực tế là **82–90 s** cộng outro, có thể vượt mục tiêu 82 s / 88 s cả outro. Không phải lỗi sự thật. Cần chạy TTS và đo `vo.json`; nếu vượt thì cắt theo mục "Thứ tự cắt" của script (1 → 5). Lưu ý khi cắt: không cắt các cụm bắt buộc script đã liệt kê; nếu cắt nhịp 6 câu undo thì ASSUMPTION undo biến mất, không sao.

## Lỗi và đề xuất (nguyên văn thay thế)

### Minor
- **m1 — Nhịp 7 "kiểu bộ nhớ riêng".** Đề xuất VO: "Stack và queue là quy tắc lấy ra, không phải một cấu trúc lưu trữ riêng." Trên hình: `Stack, queue = quy tắc lấy ra (hành vi)`. Cân nhắc dòng "list hay deque đều có thể đóng vai" giữ nguyên. Tránh chữ "bộ nhớ" vì dễ nhầm với "stack memory" (vùng nhớ chương trình), nội dung của ALG-08.
- **m2 — Nhịp 5 "hàng ngắn không đáng kể" và "gần 5 tỷ lần dịch" mất chữ "mô hình".** Đề xuất VO: "Hàng 10 phần tử chỉ cần 45 lần dịch; hàng 100.000 phần tử, mô hình đếm ra gần 5 tỷ lần dịch." (nếu quá dài thì: "Hàng ngắn thì chẳng đáng kể; 100.000 phần tử, mô hình ra gần 5 tỷ lần dịch."). Không nói số giây.
- **m3 — Bản docs.** Ghi vào `sources.md`/README: trang time-complexity đọc ở bản 3.15, chưa đối chiếu bản 3.9 (nơi code chạy), hoặc đối chiếu bằng cách mở bản 3.9 của trang. Nội dung dùng ở đây (pop(k) dịch phần tử) là hành vi ổn định, nên không ảnh hưởng kết luận.
- **m4 — Phát âm `deque` → "đếch".** Xem mục `pronunciation.tsv`.

### Nit (không chặn)
- **n1 — Nhịp 6.** VO nói "ra A B D C E" không hedge; thứ tự phụ thuộc cách đẩy hàng xóm và chỉ hình có chú thích. Giữ chú thích trên hình đủ lâu, hoặc VO: "ra, ví dụ, A B D C E". Đồ thị trên hình là có hướng, S6 nói về đồ thị vô hướng; thuật toán như nhau, không sai.
- **n2 — Nhịp 1.** Dòng `from collections import deque` dài 29 ký tự; nhớ không để xuống dòng, và ở frame đầu không cắt code.
- **n3 — Nhịp 8.** "Dùng list cho stack, deque cho queue" là khuyến nghị mặc định theo docs; giữ nguyên, đừng bỏ "với hàng dài" khỏi caption/publish.

## Tổng kết
- Blocker: 0 · Major: 0 · Minor: 4 (m1–m4) · Nit: 3 (n1–n3).
- Gate: **passed** → `status.yaml: gates.fact_check: passed`, `stage: storyboard`. Nên áp m1, m2, m4 (và ghi chú m3) trước storyboard; nếu áp thì chỉ kiểm lại nhịp 5, 7 và `pronunciation.tsv`. Việc đo thời lượng VO bằng TTS là bước kế tiếp trước treatment.
- 2026-12-06: lead áp m1, m2, m4 vào script.vi.md/pronunciation.tsv (nhịp 5, 7; deque → đéc) sau gate; chỉ đổi cách nói theo đề xuất fact-checker.

## Delta chữ trên màn hình

Ngày 2026-12-06. Đối chiếu bảng "Chữ trên màn hình" (`storyboard.md`) với chuỗi thực render trong `video/hud.js`, `video/onscreen.json`, `script.vi.md`, `research/sources.md`, `research/code/output.txt` (E1) và `onscreen_alg07.py` (dòng 103: DFS đẩy `reversed(graph[u])`).

| Chữ trên hình | Đối chiếu | Verdict |
|---|---|---|
| Hook: tiêu đề, 14 dòng code, `3, 2, 1` / `1, 2, 3` | Khớp `onscreen.json` và output [A] | Đúng |
| `Python Tutorial 5.1.1` (stack), `Python Tutorial 5.1.2; docs collections.deque` (queue) | Khớp S1, S2; ID đúng | Đúng |
| Bảng pop(0): `45`, `499.500`, `4.999.950.000`, `n(n-1)/2`, `(mô hình đếm, không phải giây)`, `lần dịch (mô hình)` | Khớp output [C]; có nhãn mô hình; nguồn `Python Tutorial 5.1.2; docs time complexity` = S1, S3 | Đúng |
| `list: cuối nhanh, đầu chậm` / `deque: hai đầu nhanh` | S1, S3 [1][2]; không nói "luôn" | Đúng |
| `deque: hai đầu ~O(1), giữa O(n)`; `list: truy cập theo chỉ số nhanh, đầu chậm` | S2 ("approximately O(1)", "slows to O(n) in the middle"), S4 | Đúng, dùng "~" |
| BFS `A B C D E`; DFS `A B D C E`; chú thích "thứ tự thăm DFS phụ thuộc thứ tự đẩy (ở đây đẩy ngược ...)"; nguồn `Sedgewick & Wayne 4.1` | Khớp output [E] và S6; chú thích đúng với code `reversed` (xử lý n1 cũ) | Đúng |
| `Ví dụ giả định: chồng đĩa / hàng chờ / undo`; `go, type, delete` → `delete`, `type` | Có nhãn giả định; khớp output [D]; không nêu sản phẩm thật | Đúng |
| `Stack, queue = quy tắc lấy ra (hành vi)`; `list hay deque đều có thể đóng vai`; `pop()/popleft() trên rỗng → IndexError` | Khớp output [F], S2; không còn chữ "bộ nhớ" (m1 đã áp) | Đúng |
| `list cho stack · deque cho queue` (takeaway) | Khớp S1 nhưng thiếu điều kiện "với hàng dài" | Minor (d1) |

Không có chữ "luôn" hoặc "không bao giờ"; không có khẳng định mới thiếu nguồn.

### Lỗi delta
- **d1 — Minor.** Dòng takeaway `list cho stack · deque cho queue` hiện như quy tắc tuyệt đối. Đề xuất: `list cho stack · deque cho queue (với hàng dài)`, hoặc để điều kiện ở caption/publish (như n3 cũ). Script cũng chưa có điều kiện này trên hình, nên không chặn.
- **d2 — Nit (tài liệu).** Hàng B2–B3 của storyboard ghi dòng nguồn queue là `docs time complexity`. Hình thực là `docs collections.deque` (đúng với S2). Chỉ cần sửa storyboard. Ở thẻ B5, script nêu SourceTag `docs collections; docs time complexity` nhưng hình không hiện tag này; không sai, chỉ thiếu.

### Kết luận delta
Blocker 0 · Major 0 · Minor 1 (d1) · Nit 1 (d2). Gate `fact_check` giữ `passed`; không đổi `status.yaml`.
