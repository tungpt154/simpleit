# Fact-check — 2026-080-alg13-tim-phan-tu-trung-trong-1-trieu-ban-ghi

- **Script đã kiểm:** script.vi.md (v1, 2026-12-06)
- **Người/agent kiểm:** fact-checker (độc lập với người viết)
- **Ngày:** 2026-12-06
- **Kết quả:** **passed** (0 blocker, 0 major, 6 minor). Minor nên sửa trước storyboard; không chặn gate.

Nguồn đã tự mở lại 2026-12-06 (curl vào /tmp, trích văn bản bằng `python3 -I`): S1 (time-complexity), S2 (stdtypes, Set Types), S3 (glossary: hashable). S4, S5 không dùng trong VO/hình nên không mở lại. Tập 2026-068-alg02 kiểm trực tiếp trong repo.

## Khẳng định

| # | Khẳng định | Vị trí | Loại | Nguồn | Verdict | Mức độ | Đề xuất |
|---|---|---|---|---|---|---|---|
| 1 | "Bảng có 1 triệu id khách, vài id bị nhập hai lần" + nhãn "ví dụ giả định" | nhịp 1 | ASSUMPTION | — | verified | — | Nhãn đủ. |
| 2 | `so từng cặp: 499.999.500.000` vs `1.000.000 lần tra` | hình nhịp 1 | FACT | E1 | verified | minor m1 | Tự tính 1.000.000×999.999/2 = 499.999.500.000. Nhãn "mọi id khác nhau" không cần thiết và mâu thuẫn nhẹ với "vài id bị nhập hai lần": code cách 1 không `break`, nên số cặp là n(n-1)/2 bất kể có trùng hay không. Điều kiện thật là "quét hết mọi cặp". Xem m1. |
| 3 | "6 id đã phải so 15 cặp" | nhịp 2 | FACT | E1 | verified | — | 6×5/2 = 15; chạy lại snippet: `so cap: 15`. |
| 4 | "công thức cho khoảng 500 tỉ cặp" | nhịp 2 | FACT (tính) | E1 | verified | — | 499.999.500.000 ≈ 5×10^11 = 500 tỉ (tỉ = 10^9). "công thức cho" nói rõ không chạy thật; hình có nhãn. Không bịa số giây (đã bỏ). |
| 5 | Bảng n=1.000 → 499.500; n=6 → 15 | hình nhịp 2 | FACT | E1 | verified | — | 1000×999/2 = 499.500; output.txt khớp. |
| 6 | "cỡ bình phương của n, gọi là O(n²)" | nhịp 3 | FACT | E1 | verified | — | n(n-1)/2 = n²/2 − n/2 thuộc Θ(n²); Big O bỏ hằng 1/2 và hạng thấp. "Cỡ" đủ báo hiệu không bằng nhau. Chấp nhận. Subline ghi chú bỏ hằng; nếu hình viết `n(n-1)/2 = O(n^2)` thì không dùng dấu "=" trần mà không giải thích. |
| 7 | "Đó là tốc độ tăng, không phải số giây" | nhịp 3 | FACT | tập 068 | verified | — | Khớp ý chính tập ALG-02. |
| 8 | Chip "đã nói ở tập Big O" | nhịp 3 | tham chiếu | — | verified | — | `episodes/2026-068-alg02-big-o-thuc-su-do-cai-gi` có thật, tiêu đề "Big O thực sự đo cái gì?". Chip nên ghi tên đúng (hoặc "Big O") khi dựng; style.md cấm chip mã tập, nên không dùng "ALG-02". |
| 9 | "mỗi id hỏi set đã thấy chưa, rồi thêm vào; 1 triệu id thì 1 triệu lần tra" | nhịp 4 | FACT | E1 | verified | — | Khớp code: mỗi phần tử một `x in seen` và một `add`. |
| 10 | "Mỗi lần tra trung bình O(1)" | nhịp 4 | FACT | S1 | verified | — | S1: `x in s` O(1); phần set: "same caveats apply. In the worst case, O(1) operations instead take O(n)"; phần dict nói "average-case". Có chữ "trung bình". |
| 11 | "tổng trung bình O(n)" | nhịp 4, 9 | FACT (suy luận) | S1 | partially | minor m2 | n lần (tra O(1) trung bình + add O(1) amortized) = O(n) trung bình: suy luận đúng, nhưng không phải câu trong S1. Còn phụ thuộc giả định S1 (hash đủ tốt, hash và so sánh khoá O(1)). Đề xuất gắn nhãn "suy ra từ S1" trong ghi chú nguồn; VO giữ nguyên "trung bình". |
| 12 | `list 1.000.000 int: 8.000.056 byte` · `set ...: 33.554.648 byte` | nhịp 5 | FACT | E1 | verified | minor m3 | Tự chạy lại (Python 3.9.6): `getsizeof(list(range(10**6)))` = 8000056, `getsizeof(set(range(10**6)))` = 33554648. Nhãn "chỉ vùng chứa, một lần đo, một máy" đủ. Hai số đặt cạnh nhau tự ngầm gợi tỉ lệ (~4 lần); không ghi tỉ lệ là đúng. Số byte phụ thuộc phiên bản/nền tảng và cách tạo set; giữ "Python 3.9.6" trên hình. |
| 13 | "set phải giữ mọi id đã thấy" | nhịp 5 | FACT | S2, E1 | verified | — | Hệ quả của cách làm. |
| 14 | "`if x in list` ... mỗi lần tra là O(n)" | nhịp 6 | FACT | S1 | verified | — | S1: `x in l` O(n). |
| 15 | "nên tổng vẫn là O(n²)" | nhịp 6 | FACT (suy luận) | S1 | verified | — | n lần O(n) = O(n²) trong xấu nhất/khi quét hết; nhãn "suy luận" có trên hình. Với `in` thoát sớm khi gặp, chi phí trung bình vẫn Θ(n) mỗi lần với phần lớn trường hợp trùng ít; chấp nhận, nên giữ "vẫn là O(n²)" gắn với bối cảnh mọi id khác nhau hoặc ít trùng. |
| 16 | Code nhịp 6 là pseudo-code (không chạy được) | hình nhịp 6 | code | — | verified | minor m4 | Luật CLAUDE.md cho phép "ghi rõ là pseudo-code": hình có nhãn → **chấp nhận, không bắt thêm code chạy được**. Mảnh `for x in ids: if x in seen_list:` thiếu định nghĩa `seen_list` và `append`; nhãn "pseudo-code" phải hiện cùng khung, không chỉ ở chú thích nhỏ. Tuỳ chọn tốt hơn: researcher thêm 4–5 dòng chạy được vào E1 để thống nhất với các nhịp khác. |
| 17 | "phần tử của set phải hashable" | nhịp 7 | FACT | S2 | verified | — | S2: "The elements of a set must be hashable." |
| 18 | "hashable, tức có giá trị băm không đổi" | nhịp 7 | FACT | S3 | partially | minor m5 | S3: "hash value which never changes during its lifetime" **và** có `__eq__`, hai đối tượng bằng nhau phải cùng hash. Rút gọn không sai nghĩa nhưng thiếu nửa sau (so sánh bằng nhau thì cùng hash), nửa này chính là lý do `1`, `1.0`, `True` gộp ở nhịp 8. Chấp nhận cho VO; có thể thêm ở hình. |
| 19 | "List không phải, nên bỏ vào set sẽ báo TypeError" / `{[1,2]}` → `TypeError: unhashable type: 'list'` | nhịp 7 | FACT | S3, E1 | verified | — | Tự chạy: `unhashable type: 'list'`. S3: list không hashable. |
| 20 | "Đổi bản ghi sang tuple, hoặc chỉ lấy trường id" | nhịp 7 | FACT (cách xử lý) | S3, E1 | partially | minor m5 | S3: tuple chỉ hashable nếu phần tử hashable; chạy lại `{(1,[2])}` → TypeError. Hình ghi điều kiện, VO chưa. Đề xuất VO: "Đổi bản ghi sang tuple (nếu mọi phần tử trong tuple hashable), hoặc chỉ lấy trường id." Nếu cắt cho đủ giờ thì ít nhất giữ điều kiện trên hình. Không chặn gate vì hình có điều kiện và VO không nói "luôn đúng". |
| 21 | "Set không giữ thứ tự" | nhịp 7 | FACT | S2 | verified | — | S2: "do not record element position or order of insertion". |
| 22 | "1, 1.0 và True là cùng một phần tử" / `{1, 1.0, True}` → `{1}` | nhịp 8 | FACT | E1, S3 | verified | — | Tự chạy: `{1}`. Cơ chế: bằng nhau ⇒ cùng hash (S3). |
| 23 | "'a' và 'A' thì khác" / `"a" != "a "` | nhịp 8 | FACT | E1 | verified | — | Tự chạy: True, True. |
| 24 | "Cắt khoảng trắng hay đổi chữ thường là quyết định nghiệp vụ" | nhịp 8 | OPINION | — | verified (đã đánh dấu) | minor m6 | Đúng loại: khuyến nghị, không nguồn. Hình có nhãn "Khuyến nghị kỹ thuật, tuỳ bài toán", đủ luật 3. Nhưng VO không có dấu hiệu nói; đề xuất VO: "Theo mình, cắt khoảng trắng hay đổi chữ thường là quyết định nghiệp vụ." (hoặc "thường là quyết định nghiệp vụ"). |
| 25 | "O(1) chỉ là trung bình, xấu nhất vẫn có thể thành O(n)" / "khi mọi khoá cùng hash" | nhịp 9 | FACT | S1 | verified | — | S1: "when every key hashes to the same value, each of the O(1) operations below instead takes O(n) time" (dict) và set: "In the worst case, O(1) operations instead take O(n) time". Khớp. |
| 26 | Takeaway "trung bình O(n), đổi bằng bộ nhớ và phần tử hashable" | nhịp 9 | FACT | S1–S3, E1 | verified | — | Không nói "luôn nhanh hơn", không số giây, không "gấp N lần". |
| 27 | Tiêu đề "Tìm phần tử trùng trong 1 triệu bản ghi" | tiêu đề | — | — | verified | — | Nội dung chứng minh được. Không clickbait. |

## Đơn giản hoá
- O(n²) bỏ hằng 1/2 và hạng −n/2: chấp nhận ("cỡ").
- "hashable = giá trị băm không đổi": rút gọn S3, không sai nhưng thiếu nửa `__eq__` (m5).
- Big O nói về số phép toán trên CPython; S1 nêu rõ triển khai khác có thể khác. Nên giữ chữ "Python" trong SourceTag.
- Bỏ "set nhanh gấp N lần" là đúng: E1 chỉ có số đo máy này, không đưa lên.

## Code
- `research/code/snippet.py`: Python 3.9.6, `python3 -I`, chạy lại, `diff` với `snippet_output.txt` khớp (`trung: 7/3`, `trung: 3/7`, `so cap: 15 | so lan tra set: 6`). Khớp lời nói.
- `dedup_demo.py`: rc = 0 (assert qua). `diff` với `output.txt` chỉ khác ba dòng **thời gian đo** (0,107 s vs 0,104 s; 0,168 vs 0,173; ngoại suy ~18638 vs ~19197 s) do chênh giữa các lần chạy. Các con số này **không có trong VO/hình** (script đã bỏ), nên không ảnh hưởng. Nếu sau này đưa lên hình thì không dùng.
- Tự kiểm thêm: 499999500000, 15, 8000056, 33554648, `{[1,2]}` TypeError, `{1,1.0,True}` = `{1}`, `{(1,[2])}` TypeError, `"a"!="A"`, `"a"!="a "`.
- ASCII: đạt. Dòng `print` cuối dài 55 ký tự: script đã nêu việc tách khung.
- Mọi số trên màn hình có nguồn (E1 hoặc công thức).

## Hook & tiêu đề
Hook #1 (hai con số 500 tỉ vs 1 triệu) được nhịp 2–4 chứng minh; số "500 tỉ" nói rõ là số cặp, không phải số giây (nhịp 3). Không clickbait.

## Bảo mật, PII, ẩn danh
- [x] Không PII, credentials, tên công ty/sản phẩm.
- [x] Không EXPERIENCE nên không áp dụng ẩn danh.
- [x] Không nội dung an ninh mạng.
- [x] Dữ liệu ví dụ giả định, có nhãn.

## Trả lời các điểm yêu cầu soi
1. 500 tỉ: đúng theo công thức; điều kiện thật là quét hết mọi cặp, nhãn "mọi id khác nhau" thừa và gây mâu thuẫn (m1).
2. "cỡ bình phương n": chấp nhận.
3. "tổng trung bình O(n)": suy luận hợp lệ từ S1, giữ chữ "trung bình" (m2).
4. Nhịp 6: pseudo-code có nhãn thoả luật CLAUDE.md; chấp nhận (m4).
5. Nhịp 7: nên thêm điều kiện tuple vào VO; rút gọn hashable chấp nhận được, hơi thiếu (m5).
6. Nhịp 8: OPINION đã gắn trên hình; nên thêm dấu hiệu vào VO (m6).
7. Nhịp 5: không kèm tỉ lệ là đúng (m3 chỉ nhắc).
8. Chip tập Big O: tập 2026-068 tồn tại, tên khớp.

## Tổng kết
- (Gate: passed; xem "Delta sau gate" ở cuối file.)
- Blocker: 0 · Major: 0 · Minor: 6 (m1 nhãn "mọi id khác nhau"; m2 nhãn suy luận tổng O(n); m3 số byte ngầm tỉ lệ; m4 pseudo-code phải nhãn cùng khung; m5 điều kiện tuple + hashable thiếu `__eq__`; m6 dấu hiệu OPINION trong VO)

## Delta sau gate (2026-12-06, scriptwriter; chỉ làm rõ/làm mềm, không thêm khẳng định)
- **m1** (nhịp 1, hook #1, mục số liệu): nhãn "mọi id khác nhau" → "quét hết mọi cặp".
- **m2** (nhịp 4, 9): thêm SourceTag/nhãn "tổng trung bình O(n): suy ra từ nguồn" (S1); VO giữ chữ "trung bình".
- **m3** (nhịp 5): không đổi; giữ nhãn "Python 3.9.6, chỉ vùng chứa, một lần đo trên một máy"; không thêm tỉ lệ.
- **m4** (nhịp 6): chọn phương án pseudo-code: nhãn "PSEUDO-CODE" nằm trong khung code (tiêu đề khung, ≥ 30 px). Chú thích nhỏ còn lại: "suy luận từ bảng độ phức tạp của Python docs". Có tạo `research/code/list_in_demo.py` (6 dòng + assert) làm phương án thay thế, **CHƯA CHẠY** (không có shell trong lượt này); chưa được dùng trên hình cho đến khi fact-checker/bước sau chạy xác nhận.
- **m5** (nhịp 7 VO): "Đổi bản ghi sang tuple (nếu mọi phần tử trong tuple hashable), hoặc chỉ lấy trường id."
- **m6** (nhịp 8 VO): "Theo mình, cắt khoảng trắng hay đổi chữ thường là quyết định nghiệp vụ."
- Số từ VO: 258 → 267 (+9). Chưa đo thời lượng thật (xem báo cáo: TTS chưa chạy). Thứ tự cắt trong script vẫn áp dụng nếu `vo.json` > 82 s; cắt bước 4 (nhịp 8) phải giữ "Theo mình" nếu còn giữ vế quan điểm.
- Gate fact_check giữ `passed`; không chữ nào mới về sự thật.

## Delta chữ trên hình (2026-12-06, fact-checker, sau khi video đã dựng)
Phạm vi: bảng B (D1–D10) trong `storyboard.md`, `video/onscreen.json`, mọi chuỗi trong `video/film.js` (đối chiếu `L{}` dòng 123–134), phụ đề trong `video/timeline.json`. Tự chạy lại: `python3 -I research/code/list_in_demo.py` (Python 3.9.6, rc 0, in `trung: 3`, `trung: 7`); `snippet.py` (khớp `snippet_output.txt`); đếm bằng code: 15 cặp, hai cặp bằng nhau (chỉ số 0-5 giá trị 7; 1-3 giá trị 3), 1.000.000×999.999/2 = 499.999.500.000, 1.000×999/2 = 499.500. Mở lại S3 (glossary: hashable) để đối chiếu D7.

**Kết quả: passed. 0 blocker, 0 major, 4 minor mới (n1–n4), không cần dựng lại để qua gate.** Toàn bộ chữ khác trong film.js khớp script (tiêu đề, nhãn giả định, hai thẻ số + nhãn "quét hết mọi cặp", bảng n, SourceTag, nhãn bộ nhớ, `x in list = O(n)`, tuple, "Set không ghi thứ tự chèn", `{1, 1.0, True}` → `{1}`, `"a" != "A"`, `"a" != "a "`, nhãn OPINION, takeaway, "Xấu nhất...", dòng TTS AI). Phụ đề khớp VO script (chỉ khác dấu câu/ngắt dòng).

| # | Mục | Verdict | Ghi chú |
|---|---|---|---|
| D1 | Code nhịp 6, 8 dòng, nhãn `chạy thử Python 3.9.6` | verified | Bỏ dòng trống, comment, `assert dups == [3, 7]` không đổi nghĩa; 8 dòng còn lại khớp từng dòng file nguồn. Output thật `trung: 3`, `trung: 7`. Hình không hiện output nhịp 6 (không cần). Nhãn "chạy thử" đúng. n1: `research/code/README.md` chưa liệt kê `list_in_demo.py`. |
| D2 | `Cách 1: so từng cặp` / `Cách 2: dùng set` | verified | Khớp VO nhịp 2, 4. |
| D3 | `chạy thử Python 3.9.6` | verified | Khớp môi trường chạy. |
| D4 | Ma trận 6×6, ô 0/1, `15 cặp` | verified | Tam giác trên = 15 ô (đếm bằng code). Ô "1" đúng hai chỗ (7,7) và (3,3), còn lại "0". Hình sinh giá trị từ `ids`, không gõ tay. n2: chữ "1 = hai id bằng nhau" không có trên hình hay trong lời; người xem có thể hiểu 0/1 là số đếm. Nhãn `mỗi ô sáng là một cặp` đúng nhưng chưa giải nghĩa 0/1 (màu hổ phách giúp một phần). Không sai sự thật; nên thêm nhãn nếu dựng lại. |
| D5 | `####` mở ra `499.999.500.000` (12.92–14.72 s) | verified | Hiệu ứng kiểu bảng tính, không là khẳng định. Nhãn công thức/"không chạy" có từ frame đầu (hook) và lại ở 14.95 s (chậm hơn con số 0,2 s, chấp nhận). Nhãn "quét hết mọi cặp" đúng (m1 đã xử lý). |
| D6 | `n lần × O(n) = O(n²)` | verified | `×` và `²` chỉ là đổi ký hiệu, không đổi nghĩa (`x`/`^2` trong script là ASCII hoá). Suy luận hợp lệ từ S1 (`x in l` O(n)), đã có nhãn "suy luận từ bảng độ phức tạp của Python docs" (hiện 41.6 s). Dấu "=" kiểu Big O quen dùng. Giới hạn đã ghi (mục 15): đúng khi ít trùng/xấu nhất. Dải 6 ô `7 3 9 3 5 7` đúng với `seen_list` cuối vòng (code luôn append). |
| D7 | `phần tử của set phải hashable,` / `tức có giá trị băm không đổi` | verified, minor n3 | Khớp S3 "hash value which never changes during its lifetime". Thiếu nửa "so sánh bằng nhau thì cùng hash" (`__eq__`): rút gọn, không gây hiểu sai vì hình không nói "chỉ cần hash không đổi là đủ"; điều kiện tuple ("nếu phần tử hashable") hiện trên hình ở 50.82 s và khớp S3. n3: nếu muốn chặt hơn, thêm vế eq ở nhịp 8 (đã có `{1, 1.0, True}` minh hoạ). Không bắt buộc. |
| D8 | `Set: trung bình O(n)` / `đổi bằng bộ nhớ và phần tử hashable` | verified | Khớp VO nhịp 9, [S1–S3]. Đọc riêng thẻ đầu có thể hiểu "set là O(n)"; ngữ cảnh (tìm trùng) và lời đọc đủ rõ. Tuỳ chọn: "Tìm trùng bằng set: trung bình O(n)". |
| D9 | Hai thanh byte đúng tỉ lệ 8.000.056 : 33.554.648 (166,9 px : 700 px, ≈ 4,19) | verified, đề xuất GIỮ | Thanh tỉ lệ đúng là trung thực hơn thanh vẽ lệch; không có chữ tỉ lệ nên không vi phạm yêu cầu "không ghi tỉ lệ". Rủi ro tổng quát hoá được chặn bởi nhãn "một lần đo trên một máy, không phải quy luật chung" + VO. n4: nhãn giới hạn hiện lúc 33.64 s, trễ ≈ 2,3 s sau con số (31.3 s) và ≈ 0,4 s sau khi hai thanh xong (33.25 s); VO nhịp 5 cũng nói câu này ở 33.64–36.1 s. Chấp nhận; nếu dựng lại, đưa nhãn lên cùng lúc con số. |
| D10 | Ý nghĩa màu | verified (nit) | Chàm = so từng cặp/quét list/ô "0"/O(n²); xanh lá = set, tuple hợp lệ, cặp chuỗi khác nhau; hổ phách = ô trùng và `{1}` hợp nhất; đỏ = `TypeError`. Nhất quán, không có chữ chú giải nên không thể sai chữ. Nit: tam giác gấp góc tờ ghi chú ở nhịp 5 (film.js `P.red`) là trang trí đỏ, không phải lỗi; không cần sửa. Xanh lá cho thanh bộ nhớ set là "thuộc set", không phải "tốt", chấp nhận. |
| OP | OPINION nhịp 8 | verified | Phụ đề `Theo mình, cắt khoảng trắng / hay đổi chữ thường / là quyết định nghiệp vụ` hiện 62.08–65.0 s; nhãn `Khuyến nghị kỹ thuật, tuỳ bài toán` hiện từ 62.08 s và còn khi `chuẩn hoá (trim, lower) = quyết định nghiệp vụ` hiện (62.56 s). m6 đã đóng. |

Minor mới (không chặn): n1 README thiếu `list_in_demo.py`; n2 chưa giải nghĩa ô 0/1; n3 hashable thiếu `__eq__` (tuỳ chọn); n4 nhãn "một lần đo" trễ 2,3 s sau số byte. Không sửa video. `gates.fact_check` giữ `passed`.

## Delta chữ trên hình (lần 2) (2026-12-06, fact-checker)
Phạm vi: D8, D11, nhãn bộ nhớ, rà mọi chuỗi trong `video/film.js` (`L{}` dòng 123–136) và `video/onscreen.json`. Chạy lại `python3 -I` cho `dedup_demo.py`, `list_in_demo.py`, `snippet.py` (Python 3.9.6): khớp `output.txt`/`snippet_output.txt`; đếm cặp 15, 499.500, 499.999.500.000 vẫn đúng.

| Mục | Chữ trên hình | Verdict | Ghi chú |
|---|---|---|---|
| D8 | `Tìm trùng bằng set: trung bình O(n)` / `đổi bằng bộ nhớ và phần tử hashable` | verified | Set trung bình O(1) mỗi thao tác, n thao tác nên O(n) cả lượt [S1]; có chữ "trung bình" và "Tìm trùng", không nói luôn O(n). Đổi bằng bộ nhớ: 33.554.648 so với 8.000.056 byte. "hashable" đúng [S3]. Nit n3 (thiếu `__eq__`) vẫn tuỳ chọn. |
| D11 | `1 = hai id bằng nhau` | verified | Khớp ma trận so từng cặp (code `ids[i] == ids[j]`): ô 1 chỉ ở (7,7) và (3,3). Đóng n2. |
| Nhãn bộ nhớ | `list 1.000.000 int: 8.000.056 byte`, `set ...: 33.554.648 byte`; `sys.getsizeof, Python 3.9.6, chỉ vùng chứa, một lần đo trên một máy, không phải quy luật chung` | verified | Số khớp `output.txt` (8000056, 33554648), chạy lại cùng kết quả. Nhãn giới hạn nằm trong cùng nhóm vẽ với hai số (film.js dòng 240–246), đóng n4 nếu hiện cùng lúc; chưa đo thời điểm từng frame. |
| Rà chuỗi | toàn bộ `L{}`, `onscreen.json` (code1/code2/code6, res, bảng n, số, TypeError, `{1}`, `"a" != "A"`, outro) | verified | Không chuỗi nào lệch bảng B hay script; chỉ đổi ký hiệu (`×`, `²`, `→`). |

Kết quả: 0 blocker, 0 major, 0 minor mới. `gates.fact_check` giữ `passed`. Không sửa video.
