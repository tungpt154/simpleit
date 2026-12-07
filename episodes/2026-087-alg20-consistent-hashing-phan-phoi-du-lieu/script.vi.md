# Script (vi) — Consistent Hashing giúp phân phối dữ liệu ra sao?

- **ID:** 2026-087-alg20-consistent-hashing-phan-phoi-du-lieu
- **Phiên bản:** v2 (2026-12-06, sửa sau FAIL fact-check; xem "Sửa sau FAIL")
- **Số từ (VO):** ≈ 265 từ sau v2 (fact-checker đếm v1 = 247; v2 thêm ≈ 18 từ ở nhịp 3, 5, 6; "80%", "1,81", "1/(N+1)" tính 1 từ; chưa tính outro; cần đếm lại chính thức). **Ước lượng:** ≈ 82–92 s lời đọc (chưa đo thật; v1 là 78–88 s). VO có 16 con số (mỗi số tốn ~2–3 s, xem "Độ dài lời đọc" trong `series/tech-shorts/style.md`) nên **rủi ro vượt 82 s**: cắt theo "Thứ tự cắt".
- **Ý chính:** Chia dư theo N khiến gần hết khoá đổi nút khi đổi N; vòng băm chỉ chuyển khoảng 1/(N+1) khoá (kỳ vọng; N = số nút cũ trước khi thêm) và chỉ sang nút mới; virtual node cần để cân tải.
- **Mọi số liệu là mô phỏng, dữ liệu giả định** (10.000 khoá `key-0`..`key-9999`, nút A..E; nói ở nhịp 1, nhãn trên hình suốt video).

## Phương án hook
1. **(tình huống + số thật)** "Cụm cache 4 nút, thêm nút thứ 5. Chia dư theo N thì khoảng 80% khoá phải đổi nút. Vòng băm chỉ khoảng 20%." Hiện `7955 / 10000` và `2049 / 10000` [E1]. Chứng minh ở nhịp 2, 5, 6. Rủi ro: "80% / 20%" bị hiểu là hằng số; đã chặn bằng "khoảng", nhãn "mô phỏng" và nhịp 6 ("kỳ vọng, không đảm bảo").
2. **(phản trực giác)** "Thêm 1 nút mà 80% khoá đổi chỗ, vì sao?" Chứng minh ở nhịp 2–3 [S1, E1]. Rủi ro: là câu hỏi, thiếu con số đối chứng ở giây 0.
3. **(quy mô)** "99 nút, thêm nút thứ 100: chia dư đổi 99,0% khoá, vòng chỉ 0,9%." Chứng minh ở nhịp 6 [E1]. Rủi ro: số quá đẹp, dễ hiểu thành "luôn thế"; nhắc "mô phỏng".

**Chọn:** #1. Lý do: cụ thể, hai con số cạnh nhau hiện trọn ở frame đầu, khớp đúng `snippet_output.txt`. #3 dùng cho caption; #2 để dành.

## Kịch bản

Thời điểm ước lượng ở ~3,3 từ/s; storyboard lấy thời điểm thật từ `vo.json`. Không hiện mã tập. Style Lemo đề xuất: `risograph` (quyết sau script, xem brief).

| # | Thời điểm | VO (lời đọc) | On-screen (chữ/code) | Visual gợi ý | Nhãn |
|---|---|---|---|---|---|
| 1 | 0–9s | Cụm cache 4 nút, thêm nút thứ 5. Chia dư theo N thì khoảng 80% khoá phải đổi nút. Vòng băm chỉ khoảng 20%. Đây là mô phỏng, dữ liệu giả định. | Tiêu đề: `Consistent Hashing giúp phân phối dữ liệu ra sao?`<br>Hai dòng kết quả `snippet.py` hiện trọn: `mod N : 7955 / 10000` · `ring  : 2049 / 10000`<br>Nhãn: "Mô phỏng, dữ liệu giả định: 10.000 khoá, 4 → 5 nút, vòng 100 điểm/nút"<br>SourceTag: chạy thử Python 3.9.6 | `compare`: hai thanh 79,5% vs 20,5% cạnh nhau, số hiện trọn khung | FACT [E1] · ASSUMPTION (nhãn "giả định") |
| 2 | 9–19s | Cách quen thuộc: băm khoá rồi chia dư cho N. Đổi N từ 4 sang 5, phần dư đổi gần hết. Azure cũng nêu: thêm hoặc bớt shard sẽ gán lại hầu hết khoá. | `nút = h(khoá) % N`<br>`h % 4` → `h % 5` (khoá đổi nút khi hai kết quả khác nhau)<br>Trích: "adding or removing a shard reassigns most keys" (Azure Architecture Center, Sharding pattern)<br>Dòng phụ: "N/(N+1) = 80% khi N = 4 (N = số nút cũ)" | `diagram`: hàng khoá chạy qua `% 4` rồi `% 5`, phần lớn đổi màu | FACT [S1, S2, E1] · "N/(N+1) = 80%": suy luận toán, khớp E1 (không phải trích nguồn) |
| 3 | 19–26s | Còn phí hơn: 5980 khoá chỉ xáo giữa các nút cũ, không sang nút mới. Với cache, bản sao đó nằm ở nút không còn được tra tới. | `mod N: 7955 khoá đổi nút`<br>`→ 5980 chuyển giữa các nút cũ`<br>Nhãn: "mô phỏng, dữ liệu giả định" | `diagram`: mũi tên chéo giữa A, B, C, D (nút cũ), một ít mũi tên vào E | FACT [E1] · (diễn giải "cache nằm sai chỗ": suy luận từ S2 §4) |
| 4 | 26–37s | Vòng băm: coi không gian băm là một vòng tròn. Mỗi nút có vị trí trên vòng. Khoá băm ra một vị trí, rồi đi theo chiều kim đồng hồ tới nút đầu tiên. | `h(key)` → một điểm trên vòng<br>Mũi tên theo chiều kim đồng hồ → nút đầu tiên gặp<br>Dòng phụ: "giá trị băm lớn nhất quay về nhỏ nhất" | `ring`: vòng tròn, 4 nút, một khoá chạy tới nút kế | FACT [S3, S4] |
| 5 | 37–48s | Thêm nút E: chỉ khoá mà đi theo chiều kim đồng hồ gặp điểm của E đầu tiên mới đổi chủ, và đều sang E. Mô phỏng: 2049 khoá chuyển, 0 khoá chuyển giữa các nút cũ. | Vòng có thêm điểm E; các cung ngắn nằm ngược chiều kim đồng hồ ngay trước mỗi điểm E (khoá ở đó đi tiếp sẽ gặp E đầu tiên) đổi màu thành màu E<br>`ring: 2049 khoá chuyển (mỗi nút 100 điểm)`<br>`chuyển giữa nút cũ: 0`<br>Nhãn: "mô phỏng, dữ liệu giả định" | `ring`: thêm E, vài cung nhỏ đổi chủ; bên cạnh số `5980` (mod N) bị gạch mờ so với `0` | FACT [S2, S3, S4, E1] |
| 6 | 48–58s | Tỉ lệ này khoảng 1/(N+1), với N là số nút cũ. Đó là kỳ vọng chứ không đảm bảo. Từ 99 lên 100 nút: chia dư đổi 99,0% khoá, vòng chỉ 0,9%. | `N = 99 → 100`<br>`mod N: 99,0%` · `vòng (100 điểm/nút): 0,9%`<br>Dòng phụ: "≈ 1/(N+1) là kỳ vọng, N = số nút cũ (N = 4 → 20%); 20 bộ khoá giả định: 19,1%–20,7% (N = 4 → 5)"<br>Nhãn: "mô phỏng, dữ liệu giả định" | `compare`: hai thanh, thanh vòng gần như biến mất | FACT [S2, S3, E1] |
| 7 | 58–72s | Nhưng nếu mỗi nút chỉ một điểm, tải bị lệch: nút nặng nhất gấp 1,81 lần trung bình. Giải pháp là virtual node: mỗi nút có nhiều điểm trên vòng. Với 100 điểm, còn 1,10. Đổi lại, phải lưu nhiều điểm hơn. | `1 điểm/nút: nút nặng nhất = 1,81 × trung bình (nút nhẹ nhất 0,30)`<br>`100 điểm/nút (virtual node): 1,10 (nhẹ nhất 0,88)`<br>Dòng phụ: "đổi lại: vòng có 400 điểm thay vì 4" (E1: 4 nút × 100)<br>Nhãn: "mô phỏng, dữ liệu giả định" | `ring`: 4 điểm lệch cung, rồi mỗi nút rải thành nhiều chấm cùng màu, cung đều hơn | FACT [S3, S4, E1] |
| 8 | 72–80s | Tóm lại: chia dư xáo gần hết khoá khi đổi N. Vòng băm kèm virtual node chỉ chuyển khoảng 1/(N+1) khoá, và chỉ sang nút mới. | Dòng lớn: `Chia dư: đổi N → xáo gần hết` · `Vòng băm + virtual node: khoảng 1/(N+1) khoá (N = số nút cũ), chỉ sang nút mới`<br>Nhãn nhỏ: "Mô phỏng, dữ liệu giả định · kiến thức lập trình" | `takeaway` | FACT [S1–S4, E1] |

Nhãn: `FACT [S#]` · `OPINION` · `EXPERIENCE` · `ASSUMPTION` · `[UNVERIFIED]`. Tập này không có OPINION, EXPERIENCE hay UNVERIFIED. Câu outro cố định do `render.py` tự thêm sau nhịp 8, không nằm trong bảng.

## Thứ tự cắt nếu `vo.json` > 82 s (chỉ xoá/rút ngắn, không thêm khẳng định)
1. Nhịp 6: bỏ vế "Từ 99 lên 100 nút: chia dư đổi 99,0% khoá, vòng chỉ 0,9%." khỏi VO (giữ trên hình).
2. Nhịp 2: bỏ câu "Azure cũng nêu: thêm hoặc bớt shard sẽ gán lại hầu hết khoá." (giữ trích dẫn trên hình).
3. Nhịp 3: bỏ câu "Với cache, bản sao đó nằm ở nút không còn được tra tới."
4. Nhịp 7: bỏ "Đổi lại, phải lưu nhiều điểm hơn." (giữ dòng phụ 400 điểm trên hình).
Không cắt: "mô phỏng, dữ liệu giả định" (nhịp 1), "khoảng", "kỳ vọng chứ không đảm bảo" và "N là số nút cũ" (nhịp 6), "chỉ sang nút mới" (nhịp 8), "0 khoá chuyển giữa các nút cũ" (nhịp 5), "mỗi nút chỉ một điểm" (nhịp 7).

## Code trên màn hình
Python 3, ASCII. Bản chạy được: `research/code/snippet.py` (Python 3.9.6; đầu ra `research/code/snippet_output.txt`; số khác trên hình lấy từ `research/code/output.txt` do `consistent_hash_demo.py` chạy, có assert) [E1]. Dòng dài nhất của `build_ring` (khoảng 80 ký tự) vượt giới hạn dòng trên hình (~34 ký tự ở cỡ chữ đọc được): storyboard phải xuống dòng hiển thị hoặc giảm cỡ chữ mà không đổi nội dung code; phần `assert` cuối file có thể ẩn khỏi hình (không ảnh hưởng đầu ra).

```python
import bisect
import hashlib


def h(s):
    return int(hashlib.sha256(s.encode()).hexdigest(), 16)


def build_ring(nodes, vnodes=100):
    return sorted((h(n + "#" + str(v)), n) for n in nodes for v in range(vnodes))


def lookup(ring, key):
    i = bisect.bisect(ring, (h(key), ""))
    return ring[i % len(ring)][1]


keys = ["key-" + str(i) for i in range(10000)]
old, new = ["A", "B", "C", "D"], ["A", "B", "C", "D", "E"]

mod_moved = sum(h(k) % 4 != h(k) % 5 for k in keys)
r_old, r_new = build_ring(old), build_ring(new)
ring_moved = sum(lookup(r_old, k) != lookup(r_new, k) for k in keys)
print("mod N :", mod_moved, "/", len(keys))
print("ring  :", ring_moved, "/", len(keys))
assert ring_moved < mod_moved
```

Đầu ra (`snippet_output.txt`): `mod N : 7955 / 10000` · `ring  : 2049 / 10000` [E1].

Số khác trên hình (mọi số từ `research/code/output.txt` [E1], dữ liệu giả định, 10.000 khoá, seed cố định):
- N=4→5: mod N đổi 7955 (79,5%; lý thuyết N/(N+1) = 80%); vòng 100 điểm/nút 2049 (20,5%); 0 khoá chuyển sang nút cũ trên vòng; mod N 5980 khoá chuyển giữa nút cũ.
- N=99→100: mod N 0,990 (99,0%), vòng 100 điểm 0,009 (0,9%).
- Lệch tải (max/mean, min/mean): 1 điểm/nút 1,81 / 0,30; 100 điểm/nút 1,10 / 0,88.
- 20 bộ khoá khác nhau, vòng 100 điểm, N=4→5: 19,1%–20,7% (trung bình 19,9%).
- Số điểm trên vòng: 4 nút × 100 = 400 (suy ra từ code).

Bỏ khỏi hình/VO (không có nguồn hoặc ngoài phạm vi): tên hệ thống thương mại (kể cả Redis Cluster, Cassandra, DynamoDB), số vnode "chuẩn", benchmark/độ trễ, "luôn đúng 1/N", hot key, hình vòng gán cho Karger 1997, nhầm Dynamo 2007 với DynamoDB.

## Takeaway (1 câu)
Chia dư theo N khiến gần hết khoá đổi nút khi đổi N; vòng băm kèm virtual node chỉ chuyển khoảng 1/(N+1) khoá (N = số nút cũ), và chỉ sang nút mới (theo mô phỏng và kỳ vọng từ các paper).

## Ghi chú cho TTS
Xem `pronunciation.tsv` (chưa nghe thử, đánh dấu `ear?`). Cần kiểm `tts_text` ở nhịp 1 (80%, 20%, "N"), nhịp 3 (5980), nhịp 5 (2049), nhịp 6, 8 (1/(N+1), 99,0%, 0,9%), nhịp 7 (1,81, 1,10, virtual node).

## Ghi chú cho fact-checker
- **"Khoảng 80%" (nhịp 1)**: đo 79,5% (7955/10000), lý thuyết N/(N+1) = 80% là suy luận toán khớp mô phỏng, không phải trích dẫn nguyên văn [E1]. "Khoảng 20%": đo 20,5%, 20 bộ khoá 19,1%–20,7% [E1]; kỳ vọng 1/(N+1) theo Karger Thm 4.4 [S2].
- **"1/(N+1)" (nhịp 6, 8)**, N = số nút cũ (nhất quán nhịp 1, 2, 6): kỳ vọng S2 Thm 4.4; S3 "O(1/N)" với N = số nút sau khi thêm, tương đương. VO nói "khoảng", "kỳ vọng chứ không đảm bảo". Đo 1 điểm/nút ở N=4→5 là 27,7%, 10 điểm 14,5% (không đưa lên hình); nhãn nhịp 1 nay ghi "vòng 100 điểm/nút".
- **Nhịp 2 Azure**: câu trích đúng nguyên văn S1 "adding or removing a shard reassigns most keys and triggers large-scale data migration". VO diễn đạt "gán lại hầu hết khoá". "Phần dư đổi gần hết" là E1 + S2 ("almost every item would be hashed to a new location").
- **Nhịp 3**: "5980 khoá chỉ xáo giữa các nút cũ" là E1 (phần của 7955 khoá đổi nút, còn lại 1975 sang E). "Với cache, bản sao đó nằm ở nút không còn được tra tới" là diễn giải (suy luận từ S2 §4 "all cached data is useless" khi hàm đổi), không phải trích nguyên văn.
- **Nhịp 4**: vòng, kim đồng hồ, "nút đầu tiên": S3 §4.2 "successor(k) is the first node clockwise from k", S4 §4.2 ring. **Không** gán hình vòng/kim đồng hồ cho Karger 1997 (S2 dùng đoạn [0,1]); VO không nhắc Karger ở nhịp này.
- **Nhịp 5**: "0 khoá chuyển giữa các nút cũ" khớp E1 và S2 §4.2 "No items move between old buckets", S3 Thm 1 "only to or from the joining or leaving node". VO nay nói "chỉ khoá mà đi theo chiều kim đồng hồ gặp điểm của E đầu tiên mới đổi chủ" (đúng quy tắc successor của code `bisect` và S3/S4); mỗi điểm của E lấy cung ngay trước nó (ngược chiều kim đồng hồ) từ nút kế tiếp.
- **Nhịp 6**: 99,0% và 0,9% từ `output.txt` (dòng N=99→100) [E1]. Số 19,1%–20,7% chỉ ở dòng phụ.
- **Nhịp 7**: 1,81/0,30 và 1,10/0,88 từ E1. "Mỗi nút chỉ một điểm thì tải lệch" khớp S4 §4.2 ("non-uniform data and load distribution"), S3 §6.2 (có nút không chứa khoá). "Virtual node: nhiều điểm trên vòng" [S3, S4]. "Phải lưu nhiều điểm hơn": E1 (400 so với 4 điểm); S3 §6.2 nói "routing table space usage will increase" trong ngữ cảnh Chord, VO không nói "bộ nhớ" hay mở rộng sang hệ thống khác. **Không** nói con số 100 là chuẩn: nhãn "mô phỏng" kèm.
- **Phạm vi**: không nêu hệ thống thương mại, không nói consistent hashing giải quyết hot key, không benchmark.
- **Số trên hình khớp output**: hai dòng nhịp 1 khớp từng ký tự `snippet_output.txt`; các số còn lại nằm ở `output.txt` (không phải `snippet_output.txt`), đề nghị đối chiếu.
- **[UNVERIFIED]:** không có.

## Sửa sau FAIL (v1 → v2, 2026-12-06; chỉ đúng-hoá, không thêm khẳng định mới; gate vẫn chưa passed)
- **M1**: "1/N" → "1/(N+1)", N = số nút cũ (nhất quán nhịp 1, 2, 6 và 20%). Đổi ở: Ý chính; nhịp 6 (VO "Tỉ lệ này khoảng 1/(N+1), với N là số nút cũ. Đó là kỳ vọng chứ không đảm bảo." + dòng phụ hình "N = 4 → 20%"); nhịp 8 (VO + dòng lớn); Takeaway; ghi chú TTS; ghi chú fact-checker; mục "Không cắt" (thêm "N là số nút cũ"); `pronunciation.tsv`.
- **m1**: nhãn nhịp 1 thêm "vòng 100 điểm/nút" (chỉ trên hình, không đổi VO).
- **m2**: nhịp 3 VO "đó là dữ liệu nằm sai chỗ" → "bản sao đó nằm ở nút không còn được tra tới"; cập nhật câu trong "Thứ tự cắt" số 3 và ghi chú fact-checker.
- **m3**: nhịp 5 VO "nằm ngay trước các điểm của E" → "mà đi theo chiều kim đồng hồ gặp điểm của E đầu tiên". Đã đối chiếu code: `lookup` dùng `bisect` lấy điểm đầu tiên có băm lớn hơn băm khoá, tức successor theo chiều kim đồng hồ (khớp S3/S4). Cung đổi chủ là cung NGAY TRƯỚC điểm E (ngược chiều kim đồng hồ), không phải "ngay sau điểm E" (khoá sau điểm E vẫn đi tới nút kế tiếp cũ). Visual nhịp 5 ghi rõ như vậy.
- **n1**: nhãn nhịp 2 "N/(N+1) = 80%" ghi "suy luận toán, khớp E1 (không phải trích nguồn)"; dòng phụ thêm "(N = số nút cũ)".
- **m4** (cho storyboard): dòng `build_ring` ~80 ký tự phải xuống dòng hiển thị, không đổi nội dung code; phần `assert` ẩn được.
- **m5** (cho đếm từ): v1 đếm 247 (script ghi 248). v2 ≈ 265 từ, ước lượng 82–92 s: nhiều khả năng vượt 82 s, đo `vo.json` rồi cắt theo "Thứ tự cắt" (mục 1–4; mục 3 nay là câu nhịp 3 mới).
- Không đổi: code, số liệu, nguồn, nhãn nguồn khác, hook.
