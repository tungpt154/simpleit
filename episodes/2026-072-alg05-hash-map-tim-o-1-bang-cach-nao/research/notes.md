# Research notes — ALG-05 · Hash Map tìm dữ liệu O(1) bằng cách nào?

Ngày research: 2026-12-06. ID nguồn → `research/sources.md`. Code/đầu ra → `research/code/` (E1).

## Ý chính (để scriptwriter bám)
Hash function biến **khoá** thành **chỉ số bucket** trong một mảng; tra cứu nhảy thẳng tới bucket đó thay vì duyệt cả danh sách. Hai khoá khác nhau có thể ra cùng bucket (**collision**, không tránh được hoàn toàn); xử lý bằng chaining (mỗi bucket giữ một chuỗi) hoặc open addressing (tìm ô khác trong mảng). O(1) là **kỳ vọng/trung bình**, dưới giả định hàm băm phân bố đều và load factor được giữ nhỏ; xấu nhất là O(n) (để dành ALG-27). [S1, S2, E1]

## Định nghĩa "so sánh" dùng trong video (BẮT BUỘC nhất quán)
Một lần so khoá trong bucket với khoá cần tìm (`a == k`) = 1 so sánh. Bước tính hash và nhảy tới bucket không tính. Với tìm tuần tự trên list, mỗi phần tử đọc ra so với x = 1 so sánh (cùng cách đếm như ALG-03). [E1]

## Tóm tắt dễ hiểu (mỗi ý gắn ID nguồn)

1. **Hai phần của tìm kiếm bằng băm:** (a) hàm băm đổi khoá thành chỉ số mảng; (b) cách xử lý collision. [S2, S1]. Chỉ số = hash mod M (kích thước mảng) [S1; CPython: "initial probe index is computed as hash mod the table size", S3].
2. **Tại sao collision không tránh được:** nếu số khoá có thể có u lớn hơn số bucket m, không hàm băm nào là đơn ánh (nguyên lý chuồng bồ câu) → luôn tồn tại hai khoá cùng bucket. [S1] Với dữ liệu thật còn chưa cần tới điều đó: ví dụ nhỏ 6 khoá vào 8 bucket vẫn đụng nhau (dog, owl cùng bucket 2) [E1].
3. **Ví dụ hiện trên hình (E1, M = 8, hash = tổng mã ký tự mod 8):** cat 312→0, dog 314→2, ant 323→3, bee 300→4, fox 333→5, owl 338→2. Bucket 2 chứa dog và owl. Tra `dog`: 1 so sánh; tra `owl`: 2 so sánh (so với dog trước rồi tới owl); mỗi khoá còn lại 1 so sánh; tổng 7, TB 1,17 thay vì phải so với cả 6 khoá; `get('emu')` rơi vào bucket 7 rỗng: 0 so sánh (không có) [E1]. Đây là ví dụ do code đếm; thứ tự trong bucket là thứ tự thêm vào (`append`).
4. **Chaining:** mỗi bucket giữ chuỗi các cặp có cùng chỉ số; tra = tính hash, rồi duyệt chuỗi ngắn đó. [S2 "linked list of the key-value pairs", S1 "store in another data structure (a chain)"]. Số so sánh tỉ lệ N/M (dưới giả định băm đều) [S2 Property L].
5. **Open addressing:** khoá va chạm được cất ở ô khác **trong chính mảng** [S1]. **Python `dict` dùng open addressing**, không phải chaining; mã nguồn CPython nêu lý do: "link overhead for chaining would be substantial (100% with typical malloc overhead)" [S3]. Dò ô tiếp theo bằng công thức `j = (5*j + 1) mod 2^i` kèm `perturb`, không phải dò tuyến tính [S3]. Nếu video nói "Python dict dùng open addressing" → ghi nguồn S3 ("theo mã nguồn CPython"). Hình minh hoạ chaining là **mô hình đơn giản**, không phải đúng cấu trúc `dict`.
6. **Vì sao O(1)?** Nếu khoá phân bố đều trên bucket, độ dài chuỗi ≈ n/m = load factor, giữ n/m = O(1) nên mỗi thao tác O(1) **kỳ vọng**. [S1: "chain size is n/m = O(1)", "O(1) in expectation"; S2 Prop. K, L dưới Assumption J]. Bảng tổng kết của MIT: Hash Table find(k) = 1(e) (e = expected), insert/delete = 1(a)(e) (a = amortized, e = expected). [S1]
7. **Load factor & resize:** "If n/m far from 1, rebuild with new ... size m" [S1] → chi phí amortized. CPython resize khi đầy 2/3 (`USABLE_FRACTION`) và "the table load factor is kept under 2/3" [S3]. Nếu bảng không lớn lên theo n, chuỗi dài ra: E1 với 1.000 khoá: M = 8 (n/M = 125) TB 63,00 so sánh, tối đa 127; M = 64: 15,13/40; M = 512: 2,60/7; M = 1024: 2,18/6; M = 4096: 1,07/2. (Không mô tả chi tiết resize theo brief; chỉ nói "bảng được nới ra khi đầy".)
8. **Hàm băm tệ → O(n):** nếu mọi khoá cùng một bucket (ví dụ h(k) = hằng số) chuỗi dài Θ(n) [S1]. E1: 1.000 khoá, h = 0: TB 500,5 so sánh, tối đa 1.000 = như tìm tuần tự. Hàm "tổng mã ký tự" cũng yếu: "listen" và "silent" cùng tổng 655; với khoá "user0..user999", M = 1024 TB 23,91 so sánh, tối đa 70 (so với hàm tốt hơn: 2,18/6) [E1]. Không nên nói hàm "tổng mã" là hàm băm dùng trong thực tế.
9. **Điều kiện của khoá trong Python:** khoá phải hashable: hash không đổi suốt đời và so sánh == được; hai khoá bằng nhau phải cùng hash [S4, S5]. list, dict, set không dùng làm khoá (TypeError: unhashable type) [S6, E1]; tuple chỉ hashable nếu phần tử hashable [S4]; E1: tuple (1, 2) dùng được. Lý do: nếu khoá đổi thì hash đổi → tra sai bucket ("the efficient implementation of dictionaries requires a key's hash value to remain constant" — câu này đọc ở bản docs qua webfetch, chưa trích lại từ văn bản tải về; nói bằng ý của S4 thay vì trích).
10. **hash() của str đổi giữa các lần chạy:** "salted with an unpredictable random value", cố định trong một tiến trình, khác giữa các lần chạy; mục đích bảo vệ chống DoS từ đầu vào chọn trước làm dict chậm O(n^2) [S5]. E1: `hash('cat')` với `PYTHONHASHSEED=1` và `2` ra hai số khác nhau. Hậu quả cho video: hình dùng hàm băm tự viết (tái lập được), và **không** hứa "hash('cat') luôn ra X". (Hash flooding ngoài phạm vi theo brief; chỉ nói được là "đó là lý do Python đổi mỗi lần chạy" nếu cần, kèm S5.)
11. **Số nhỏ hash chính nó:** `hash(0..3) = [0,1,2,3]` [S3, E1]; `hash(1) == hash(1.0) == hash(True)` và `{1: 'a'}[1.0]` trả 'a' [S6, E1]. Chỉ nhắc nếu có chỗ; dễ làm loãng tập.
12. **Thứ tự chèn của dict:** từ Python 3.7 duy trì thứ tự chèn [S6]; không liên quan "O(1)", chỉ nói nếu phòng hiểu lầm "hash thì mất thứ tự". Với `set`, thứ tự **không** được đảm bảo [S5].

## Sắc thái — scriptwriter KHÔNG được đơn giản hoá sai
- **Không nói "O(1) luôn luôn".** Đúng: O(1) **trung bình/kỳ vọng**, dưới giả định hàm băm phân bố tốt và load factor được kiểm soát [S1, S2]; xấu nhất O(n) [S1, E1]. Nói rõ ngay trong câu chứ không để ở cuối.
- **"O(1)" không có nghĩa "chỉ 1 so sánh"**: là chi phí không tăng theo n. Ví dụ E1: n = 1.000, M = 1024 TB 2,18 so sánh, nhiều nhất 6; n = 1.000.000 không chạy (không dùng).
- **Collision không phải lỗi** mà là chuyện bình thường, được xử lý bằng chaining hoặc open addressing [S1, S2]; không nói "collision làm mất dữ liệu".
- **Không nói "mỗi bucket chứa đúng một phần tử"**: chaining cho phép nhiều.
- **Hash ≠ mã hoá/bảo mật**: ở đây hash chỉ để chọn chỗ (ALG-05); hashing password là tập khác (SEC-05/06). Không nối hai khái niệm.
- **Không nói "hash function trả về chỉ số bucket"** nếu muốn chuẩn: hàm băm trả một số nguyên; chỉ số = số đó mod M. Trong code hình, `h()` gộp cả hai (nên gọi "hash rồi chia lấy dư").
- **Python `hash()` ≠ chỉ số**: `hash()` trả số nguyên lớn (64 bit trên bản này) và bị cắt cho vừa `Py_ssize_t` [S5]; dict lấy mod kích thước bảng [S3].
- **Mô hình chaining ≠ dict thật** (xem mục 5).
- **Không nói "dict luôn O(1) trong Python"** vì docs thời gian chạy chính thức chưa đọc được (xem "Không tìm được nguồn"); trích S1/S2.
- **Không so sánh tốc độ giây** (list vs dict); chỉ so số lần so sánh do code đếm.
- **Hash table có thứ tự thêm vào không phải phần của "O(1)"**; không nói hash table "sắp xếp".
- **Tìm min/max, duyệt có thứ tự trên hash table: O(n)** [S1 bảng: find_min/max = n]. Có thể nói "đổi lại, hash table không giỏi tìm theo thứ tự" nếu cần.
- **Open addressing "load factor < 1"** vs chaining "n/M có thể > 1" [S2]: nếu nhắc load factor, nhắc kèm định nghĩa n/M; không nhồi cả hai nghĩa.

## Hiểu lầm phổ biến
- "Hash map luôn O(1)" → sai, chỉ trung bình; hash tệ/nhồi nhiều khoá vào một bucket → O(n) [S1, E1].
- "Hash map không bao giờ có collision" → luôn có thể có [S1].
- "Python dict dùng linked list trong bucket" → dict dùng open addressing [S3]; chaining là cách giáo trình hay dạy [S1, S2].
- "hash('abc') luôn ra cùng số" → không giữa các lần chạy Python [S5, E1].
- "Dùng list làm khoá dict được nếu không sửa nó" → không, list không hashable [S6, E1].
- "Tìm trong hash map nhanh nên luôn thắng list" → chỉ so cho tra theo khoá (đúng); tìm theo thứ tự/min/max thì không [S1]. Chi phí bộ nhớ chưa có nguồn đo → không nói.

## Ví dụ thực tế cho mở đầu (hook)
- Hook gợi ý (số do code tính, E1): "Tìm một tên trong 1.000 tên: list phải so trung bình 500,5 lần, tối đa 1.000; hash table (M = 4096) TB 1,07 lần." Hoặc dẫn từ ví dụ 6 khoá 8 bucket để thấy dog/owl đụng nhau trước, rồi nhân lên 1.000 khoá. Lưu ý: so sánh 500,5 là tìm **tuần tự đủ mọi khoá** (trung bình của n khoá = (n+1)/2) và hash dùng hàm nhân 31, không phải hàm tổng trên hình; nếu cho lên hình, ghi rõ hàm.
- **Không** đưa ví dụ "công ty X dùng hash map để…" (không nguồn). Ví dụ công khai của Python: `dict`/`set` là hash table [S3, S6]; "Dùng `dict` để đếm/loại trùng" có trong `dictnotes.txt` [S7] (ví dụ của CPython, không phải số liệu).

## Code trên màn hình (ASCII, ≤ 26 ký tự/dòng; đã chạy, 14 dòng)
```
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
Chạy được ở Python 3 bất kỳ; chưa có `return None` tường minh (hàm trả `None` khi không thấy, assert `get('emu') is None` đã qua). Khoá ví dụ `["cat","dog","ant","bee","fox","owl"]` thêm theo thứ tự này.

## Số do code tính (để dùng trên hình; mọi số ở E1)
| Mục | Giá trị |
|---|---|
| 6 khoá, M = 8: bucket | cat 0, dog 2, ant 3, bee 4, fox 5, owl 2 |
| Số so sánh khi tra | 1 mỗi khoá, owl 2; tổng 7; TB 1,17 |
| n = 1.000, M = 8 / 64 / 512 / 1024 / 4096 (TB; tối đa so sánh) | 63,00; 127 / 15,13; 40 / 2,60; 7 / 2,18; 6 / 1,07; 2 |
| Hash tệ h(k) = 0 | TB 500,5; tối đa 1.000 |
| Tìm tuần tự list 1.000 phần tử | TB 500,5; tối đa 1.000 |

## Gợi ý cho script
1. Hook: cho thấy tìm trong 1.000 khoá chỉ cần ~1–3 so sánh (E1) vs list 500,5 trung bình. Hoặc hiện ngay bảng 8 bucket và 6 khoá.
2. Giải thích: khoá → hash → mod 8 → bucket; nhảy thẳng tới bucket thay vì duyệt cả list.
3. Collision: dog và owl cùng bucket 2 → chaining (chuỗi ngắn); tra owl = 2 so sánh. Nhắc open addressing là cách khác, và Python dict dùng cách này (S3).
4. Sắc thái: "O(1) trung bình" nhờ hàm băm tốt + bảng đủ rộng; hash tệ → mọi thứ vào một bucket → O(n) (teaser ALG-27).
5. Kết: khoá phải hashable/không đổi (list không dùng được) — chỉ nếu còn thời gian; mỗi con số trong VO tốn 2–3 giây (xem style.md).
