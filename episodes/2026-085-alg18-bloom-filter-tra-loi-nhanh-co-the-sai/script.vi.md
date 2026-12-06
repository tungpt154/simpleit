# Script (vi) — Bloom Filter trả lời nhanh nhưng có thể sai?

- **ID:** 2026-085-alg18-bloom-filter-tra-loi-nhanh-co-the-sai
- **Phiên bản:** v1 (2026-12-06)
- **Số từ (VO):** 268 từ viết (đếm từ cách nhau bởi dấu cách trong cột VO; số như "0.04%", "100000" tính 1 từ; chưa tính outro). **Ước lượng:** chưa đo thật. VO có khoảng 14 số (mỗi số tốn 2–3 s) và nhiều chữ cái đơn (m, k) nên **rủi ro vượt 82 s**; cắt theo mục "Thứ tự cắt". Cần tổng hợp thử bằng `render.py` ngay sau gate (xem `series/tech-shorts/style.md`).
- **Ý chính:** Bloom filter là mảng bit + k phép băm; chỉ có hai câu trả lời "chắc chắn không có" / "có thể có". Nó có thể sai theo một hướng (false positive), không bỏ sót phần tử đã thêm (khi không xoá bit); đổi bộ nhớ lấy độ chính xác.
- **Mọi dữ liệu trong demo là ví dụ giả định** (tên đăng nhập `an`, `binh`, `chi`, `user0...`, `guest0...`); nói ở nhịp 1, nhãn trên hình suốt video.

## Phương án hook
1. **(tình huống, giả định)** "Tên đăng nhập này có người dùng chưa? Bloom filter kiểm tra bằng một mảng bit nhỏ, nhưng đôi khi trả lời sai, và chỉ sai theo một hướng." Chứng minh ở nhịp 4–5 (hai loại câu trả lời, false positive, không false negative khi không xoá) [S1, E1]. Rủi ro: "tên đăng nhập" là ví dụ giả định, không nói về dịch vụ thật; đã gắn nhãn ở nhịp 1.
2. **(khẳng định gọn)** "Bloom filter chỉ có hai câu trả lời: chắc chắn không có, hoặc có thể có." Chứng minh ở nhịp 3–4 [S1, E1]. Rủi ro: trừu tượng, thiếu tình huống ở giây 0.
3. **(số đo)** "8 bit cho mỗi phần tử: sai khoảng 2.3%, nhưng không bỏ sót phần tử nào đã thêm." Chứng minh ở nhịp 5–6 [E1]. Rủi ro: người xem hiểu "luôn 2.3%"; phải ghi "cấu hình giả định, 1000 phần tử, 100000 truy vấn lạ" và điều kiện "không xoá bit".

**Chọn:** #1. Lý do: tình huống quen thuộc, hiện trọn trên frame đầu, nói rõ hướng sai ngay giây đầu, nội dung chứng minh đủ. #2 dùng cho caption; #3 để dành.

## Kịch bản

Thời điểm ước lượng ở ~3,3 từ/s; storyboard lấy thời điểm thật từ `vo.json`. Không hiện mã tập. Style Lemo đề xuất: `security-xray` (quyết sau script; theo brief).

| # | Thời điểm | VO (lời đọc) | On-screen (chữ/code) | Visual gợi ý | Nhãn |
|---|---|---|---|---|---|
| 1 | 0–9s | Tên đăng nhập này có người dùng chưa? Bloom filter kiểm tra bằng một mảng bit nhỏ, nhưng đôi khi trả lời sai, và chỉ sai theo một hướng, khi ta chỉ thêm phần tử. Tên trong video là ví dụ giả định. | Tiêu đề: `Bloom Filter: trả lời nhỏ gọn, có thể sai?`<br>Hộp hỏi: `"an" đã có chưa?` → mảng 16 ô bit nhỏ (xem nhịp 3)<br>Nhãn: "Mọi tên và số liệu trong video là ví dụ giả định" | `statement` + mảng bit: toàn bộ khung hiện trọn | FACT [S1] · ASSUMPTION (nhãn "giả định") |
| 2 | 9–13s | Nó chỉ có hai câu trả lời: chắc chắn không có, hoặc có thể có. | Hai thẻ: `chắc chắn không có` · `có thể có`<br>SourceTag: Broder & Mitzenmacher, khảo sát (Internet Mathematics, 2005) | `compare`: hai thẻ, thẻ "có thể có" viền cảnh báo | FACT [S1] |
| 3 | 13–21s | Một mảng m bit toàn 0. Thêm phần tử: băm k lần, đặt k bit thành 1. Ví dụ 16 bit, k bằng 3, thêm an, binh, chi. | `m = 16 bit`, `k = 3`<br>Mảng sau khi thêm `an`, `binh`, `chi`: `0111001011100010`<br>Code (xem mục Code): `add` | `diagram`: ba chữ, mỗi chữ có 3 mũi tên trỏ tới ô bit; ô được đặt thành 1 sáng lên (ô trùng nhau hiện rõ) | FACT [S1, E1] · ASSUMPTION (dữ liệu giả định) |
| 4 | 21–29s | Kiểm tra: chỉ cần một bit bằng 0 là chắc chắn không có, như chữ dung. Cả k bit bằng 1 là có thể có, như chữ an. | `dung` → có bit 0 → `definitely not`<br>`an` → 3 bit đều 1 → `maybe`<br>Code: `might_contain` | `diagram` + `code`: tia quét kiểm từng ô; `dung` dừng ở ô 0, `an` qua cả 3 ô | FACT [S1, E1] |
| 5 | 29–40s | Sai ở đâu? Bit có thể do phần tử khác đặt. Nếu k bit của chuỗi lạ tình cờ đều là 1, ta nhận "có thể có" sai: false positive. Phần tử đã thêm thì luôn đủ k bit bằng 1, nên không bị bỏ sót, miễn là không xoá bit. | Dòng 1: `chuỗi lạ + k bit trùng tình cờ = false positive`<br>Dòng 2: `đã thêm → đủ k bit = 1 → không bị bỏ sót (nếu không xoá bit)`<br>Nhãn: "false negative = 0 ở cả 4 cấu hình đo (không xoá bit)" | `diagram`: một chuỗi lạ có 3 mũi tên rơi vào các ô đã sáng do 3 chữ khác đặt; bên cạnh chuỗi đã thêm luôn có 3 ô sáng | FACT [S1, E1] |
| 6 | 40–54s | Đổi bộ nhớ lấy độ chính xác. Thử với 1000 phần tử giả định: 4 bit mỗi phần tử sai khoảng 15%, 8 bit khoảng 2.3%, 16 bit khoảng 0.05%. Số đo khớp gần công thức, vốn chỉ là xấp xỉ. | Bảng (1000 phần tử giả định, 100000 truy vấn lạ, seed cố định):<br>`4 bit/phần tử · k=3 · đo 15.1% · công thức 14.7%`<br>`8 bit · k=6 · đo 2.27% · công thức 2.16%`<br>`10 bit · k=7 · đo 0.80% · công thức 0.82%`<br>`16 bit · k=11 · đo 0.045% (45/100000) · công thức 0.046%`<br>Công thức: `f = (1 - e^(-kn/m))^k` (xấp xỉ)<br>Nhãn: "một cấu hình đo, không phải mọi trường hợp" | `table` / `chart`: thanh tỉ lệ sai giảm dần theo bit/phần tử; hai cột đo và công thức cạnh nhau | FACT [S1, E1] |
| 7 | 54–61s | Bigtable có thể dùng nó để biết một SSTable có thể chứa dữ liệu hay không, giảm số lần đọc đĩa. | Thẻ nguồn: "Bigtable (Google, OSDI 2006): Bloom filter (tuỳ chọn, theo locality group) giảm số lần đọc đĩa ở một số ứng dụng; phần lớn truy vấn hàng/cột không tồn tại không chạm đĩa"<br>Thẻ nhỏ: "Cassandra docs (đọc 2026-12-06; trang ghi prerelease): `bloom_filter_fp_chance` mặc định 0.01 (0.1 với LCS); cùng một bảng, 0.01 cần khoảng 3 lần bộ nhớ so với 0.1. Đây là số trong tài liệu Cassandra, không phải quy luật chung." | `statement`: hai thẻ nguồn; thẻ Cassandra chỉ để trên hình, không đọc | FACT [S2, S3] |
| 8 | 61–73s | Bloom filter không lưu phần tử nên không liệt kê được. Đặt bit về 0 để xoá sẽ làm hỏng bộ lọc, vì bit dùng chung; cần counting Bloom filter. | `không lưu phần tử → không liệt kê được`<br>`xoá bằng cách đặt bit về 0 → hỏng: 2 phần tử thật bị báo "chắc chắn không có"` (đo: sau khi xoá bit của `user0`, 1000 phần tử, k=6)<br>`counting Bloom filter = biến thể cho phép xoá` | `diagram`: hai chữ dùng chung một ô; xoá ô → chữ còn lại mất; hiện số `2` từ E1 | FACT (suy ra từ cấu trúc) [S1] cho "không liệt kê được"; FACT [S1 §2.5, E1] cho xoá |
| 9 | 73–80s | Tóm lại: chắc chắn không có thì bỏ qua việc tốn kém. Có thể có thì vẫn phải kiểm tra ở nguồn thật. | Dòng lớn: `Chắc chắn không có → bỏ qua · Có thể có → vẫn phải kiểm tra ở nguồn thật`<br>Nhãn nhỏ: "Dữ liệu minh hoạ là giả định" | `takeaway` | FACT (suy ra từ ngữ nghĩa "có thể có") [S1, S2, S3] · OPINION: không có |

Nhãn: `FACT [S#]` · `OPINION` · `EXPERIENCE` · `ASSUMPTION` · `[UNVERIFIED]`. Tập này không có OPINION, EXPERIENCE hay UNVERIFIED. Câu tóm tắt nhịp 9 là suy luận trực tiếp từ "có thể có" của S1 và cách dùng ở S2/S3, không phải khẳng định mới.

Câu outro cố định do `render.py` tự thêm sau nhịp 9, không nằm trong bảng.

## Thứ tự cắt nếu `vo.json` > 82 s (chỉ xoá/rút ngắn, không thêm khẳng định)
1. Nhịp 6: bỏ mục "16 bit khoảng 0.05%" khỏi VO (giữ trên hình).
2. Nhịp 7: bỏ vế "giảm số lần đọc đĩa" (giữ trên thẻ nguồn).
3. Nhịp 3: bỏ "thêm an, binh, chi" khỏi VO (giữ trên hình).
4. Nhịp 8: bỏ vế "cần counting Bloom filter" khỏi VO (giữ trên hình).
Không cắt: "ví dụ giả định" (nhịp 1), "miễn là không xoá bit" (nhịp 5), "vốn chỉ là xấp xỉ" (nhịp 6), "vẫn phải kiểm tra ở nguồn thật" (nhịp 9), "khoảng" ở các tỉ lệ sai.

## Code trên màn hình
Python 3, ASCII. Hiện **trích nguyên văn** từ `research/code/bloom_demo.py` (dòng 17–22, lớp `Bloom`; chạy bằng Python 3.9.6, `output.txt`, có assert) [E1]. Hàm `_idx` (băm k lần bằng SHA-256 có salt theo chỉ số i [S4]) không hiện trên hình, chỉ vẽ ở sơ đồ. Dòng dài nhất `return all(self.bits[p] for p in self._idx(item))` là 57 ký tự gồm thụt lề: storyboard giảm cỡ chữ hoặc tách dòng, **không** đổi nội dung code.

```python
    def add(self, item):
        for p in self._idx(item):
            self.bits[p] = 1

    def might_contain(self, item):
        return all(self.bits[p] for p in self._idx(item))
```

Đầu ra (E1, `output.txt`): `tiny: bits = 0111001011100010` · `tiny: an    -> maybe` · `tiny: dung  -> definitely not`.

Số liệu khác trên hình (mọi số lấy từ `research/code/output.txt` [E1]; n=1000, 100000 truy vấn lạ):
- 4 bit/phần tử (m=4000, k=3): công thức 0.1469 · đo 0.1508 · tỉ lệ bit bằng 1: 0.530
- 8 bit (m=8000, k=6): 0.0216 · 0.0227 · 0.534
- 10 bit (m=10000, k=7): 0.0082 · 0.0080 · 0.502
- 16 bit (m=16000, k=11): 0.0005 · 0.0004 · 0.495 (`output.txt` in %.4f; đếm thật 45/100000 = 0.045%, công thức 0.0459%; hình ghi 0.045% và 0.046%)
- false negative = 0 ở cả 4 cấu hình; xoá "ngây thơ" (đặt k bit của `user0` về 0, m=8000, k=6): 2 phần tử thật khác bị báo "chắc chắn không có".

Bỏ khỏi hình/VO (không có nguồn hoặc ngoài phạm vi): bài gốc Bloom 1970, tên sản phẩm/thư viện khác (Chrome, CDN, Redis, Guava...), benchmark tốc độ, so sánh byte với `set`, double hashing, kích thước counter, chứng minh công thức, "không bao giờ sai", "thay thế được database".

## Takeaway (1 câu)
Bloom filter chỉ nói "chắc chắn không có" hoặc "có thể có": nó cho phép bỏ qua việc tốn kém khi chắc chắn không có, còn "có thể có" thì vẫn phải kiểm tra ở nguồn thật.

## Ghi chú cho TTS
Xem `pronunciation.tsv` (chưa nghe thử, đánh dấu `ear?`). Cần kiểm `tts_text` ở nhịp 1 (Bloom filter, database), nhịp 3–4 (m, k, an, binh, chi, dung), nhịp 5 (false positive), nhịp 6 (15%, 2.3%, 0.05%), nhịp 7 (Bigtable, SSTable), nhịp 8 (counting Bloom filter).

## Ghi chú cho fact-checker
- **"Chỉ sai theo một hướng" / "không bị bỏ sót"**: chỉ đúng khi **không xoá bit** (S1 mô tả cấu trúc; E1 assert 0 false negative ở 4 cấu hình). Nhịp 5 có điều kiện "miễn là không xoá bit"; nhịp 8 nêu xoá làm hỏng (S1 §2.5, E1: 2 phần tử). VO không nói "không bao giờ sai". Xác nhận "không false negative" là hệ quả suy ra từ mô tả S1, không phải câu trích nguyên văn.
- **Hai câu trả lời "chắc chắn không có" / "có thể có"**: S1 §2: "clearly y is not a member" / "we assume that y is in S, although we are wrong with some probability". Đây là diễn đạt lại.
- **Cấu tạo (m bit toàn 0, k phép băm, đặt k bit)**: S1 §2. Chỉ dựa vào S1; **không** viết "bài gốc Bloom 1970 nói" (không đọc được bài gốc).
- **Công thức f = (1 - e^(-kn/m))^k** chỉ là xấp xỉ, giả định hàm băm ngẫu nhiên hoàn hảo và kn < m [S1]; hình ghi "xấp xỉ", VO nói "vốn chỉ là xấp xỉ". Kiểm lại số công thức trong bảng (14.7%, 2.16%, 0.82%, 0.05%) bằng tính lại từ `output.txt` (0.1469, 0.0216, 0.0082, 0.0005). Số đo 15.1% / 2.27% / 0.80% / 0.04% là làm tròn từ 0.1508 / 0.0227 / 0.0080 / 0.0004. VO nói "khoảng 15%", "2.3%", "0.04%": xác nhận cách làm tròn (0.0227 -> 2.3%; 0.0004 -> 0.04%).
- **Số đo là một cấu hình** (SHA-256 có salt, `user0..user999`, `guest0..guest99999`, Python 3.9.6): hình ghi nhãn "một cấu hình đo". Không là quy luật chung.
- **"Đổi bộ nhớ lấy độ chính xác"**: S1 ("space savings often outweigh... when probability of error is sufficiently low"), E1 (assert thứ tự 4 > 8 > 10 > 16 bit), S3 ("more accurate by consuming more RAM").
- **Bigtable (S2)**: "SSTable might contain any data for a specified row/column pair"; "drastically reduces the number of disk seeks"; "most lookups for non-existent rows or columns do not need to touch disk". VO nói "giảm số lần đọc đĩa" (không nói "drastically", không nói số). Nêu như hệ thống Google trong paper 2006, không nói "hiện nay".
- **Cassandra (S3)**: **nguồn chưa đọc nguyên trang** (kết quả fetch dạng tóm tắt). Fact-checker cần mở lại trang: `bloom_filter_fp_chance` mặc định 0.01 (0.1 với LeveledCompactionStrategy), "about three times as much memory" khi hạ 0.1 -> 0.01. Số này **chỉ ở trên hình**, kèm nhãn "số trong tài liệu Cassandra, không phải quy luật chung"; VO không đọc. Nếu không xác nhận được: xoá thẻ Cassandra, không ảnh hưởng VO.
- **"Không lưu phần tử nên không liệt kê được"**: suy ra từ S1 (cấu trúc chỉ là mảng bit để trả lời membership); xác nhận cách nói.
- **Xoá**: S1 §2.5 ("setting a location to 0 that is hashed to by some other element ... no longer correctly reflects all elements") và counting Bloom filter là giải pháp; E1: 2 phần tử thật bị báo "chắc chắn không có" (kết quả riêng của cấu hình m=8000, k=6, n=1000, xoá bit của `user0`).
- **"Có thể có thì vẫn phải kiểm tra ở nguồn thật"**: suy ra từ ngữ nghĩa "có thể có" (S1) và cách dùng ở S2/S3; không phải khẳng định số liệu mới.
- **Ví dụ "tên đăng nhập"**: giả định, không nói về dịch vụ thật; nhãn ở nhịp 1 và nhịp 9. VO nhịp 1 nói "kiểm tra bằng một mảng bit nhỏ" (không nói "nhanh hơn", không benchmark); tiêu đề hình dùng lại câu hỏi "trả lời nhanh nhưng có thể sai?" của backlog: **fact-checker cân nhắc** từ "nhanh" ở tiêu đề (không có benchmark trong tập này; có thể đổi thành "Bloom Filter: trả lời nhỏ gọn, có thể sai?").
- **Phạm vi**: không đi sâu chứng minh toán; không nêu Chrome/CDN/Redis/Guava; không bảo mật.
- **[UNVERIFIED]:** không có.
