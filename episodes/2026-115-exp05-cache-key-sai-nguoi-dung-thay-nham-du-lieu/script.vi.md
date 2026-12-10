# Script (vi) — Một cache key sai khiến người dùng thấy nhầm dữ liệu

- **ID:** 2026-115-exp05-cache-key-sai-nguoi-dung-thay-nham-du-lieu
- **Phiên bản:** v1
- **Số từ (VO):** khoảng 263 từ viết (chưa tính outro cố định) → **Ước lượng:** 75–82 s lời đọc, nhiều thuật ngữ và số nên phải đo lại bằng TTS thử (`render.py --verify 3`) sau fact-check; mục tiêu ≤ 82 s, tổng cả outro ≤ 88 s. Nếu vượt, cắt hàng 7 hoặc 8 trước.
- **Ý chính:** Cache key thiếu ngữ cảnh (người dùng, ngôn ngữ, quyền) làm hai yêu cầu khác nhau trúng cùng một mục cache nên người dùng thấy dữ liệu của người khác; key phải gồm mọi đầu vào làm đổi kết quả, và dữ liệu riêng tư không được để ở cache dùng chung.
- **Cấu trúc:** Sự cố (1) → Triệu chứng (2) → Nguyên nhân (3–5) → Bài học (6–8).
- **Cờ bắt buộc:** toàn bộ là **tình huống giả định/mô phỏng**, dữ liệu giả (Alice, Bob, example.com), không công ty, không sự cố có thật. Mọi số là của mô phỏng [S8].

## Phương án hook
1. "Tình huống giả định. Alice mở trang hồ sơ. Vài giây sau, Bob mở cùng trang đó, và thấy tên với email của Alice." (tình huống cụ thể, nội dung chứng minh bằng mô phỏng 2/4 lần sai)
2. "Hai người, cùng một đường dẫn /profile, mà Bob lại thấy tên của Alice. Lỗi nằm ở một dòng tạo key." (nội dung chứng minh: key chỉ có path)
3. "4 lần gọi, 2 lần trả sai người. Trong mô phỏng này, chỉ vì cache key thiếu một thứ." (số của mô phỏng [S8], phải ghi "mô phỏng" trên hình)

**Chọn:** #1 — lý do: mở bằng tình huống cụ thể trong 3 giây đầu, đúng quy tắc chuỗi, không nêu số hay khẳng định cần nguồn ngoài mô phỏng, và cờ "giả định" nằm ngay câu đầu.

## Kịch bản

| # | Thời điểm | VO (lời đọc) | On-screen (chữ/code) | Visual gợi ý | Nhãn |
|---|---|---|---|---|---|
| 1 | 0–6s | Tình huống giả định. Alice mở trang hồ sơ. Vài giây sau, Bob mở cùng trang đó, và thấy tên với email của Alice. | `Tình huống giả định / mô phỏng` · `alice request /profile -> Alice` · `bob request /profile -> Alice` | Hai ô trình duyệt cạnh nhau (Alice, Bob), cùng URL `/profile`; ô Bob hiện tên và email của Alice (alice@example.com). Toàn bộ thông tin hiện trọn trong khung từ frame đầu. | ASSUMPTION (tình huống giả định) |
| 2 | 6–13s | Trong mô phỏng, 4 lần gọi thì 2 lần trả sai, và cả hai đều là lần của Bob. | `4 lần gọi: 2 lần SAI` · `mô phỏng` · 4 dòng log: `alice -> Alice OK`, `bob -> Alice SAI`, `alice -> Alice OK`, `bob -> Alice SAI` | Timeline 4 dòng log, hai dòng của Bob đánh dấu ✗ (không chỉ dựa vào màu). | FACT [S8] |
| 3 | 13–25s | Nguyên nhân: cache key chỉ có đường dẫn /profile. Alice và Bob đi cùng một key, nên cùng trúng một mục cache. Cả mô phỏng chỉ có 1 mục, và 1 lần đọc database. | `key = "/profile"` · `1 mục cache` · `1 lần đọc DB` · `mô phỏng` | Sơ đồ: hai mũi tên Alice, Bob cùng vào một ô key "/profile" rồi vào một mục cache duy nhất; ô DB chỉ sáng một lần. | FACT [S8]; khái niệm "cùng key, cùng giá trị" là định nghĩa, không gắn RFC (notes §2) |
| 4 | 25–38s | Với cache HTTP, key tối thiểu gồm method và URL. Header Vary mở rộng key, nhưng Vary Accept-Language chỉ tách theo ngôn ngữ. Hai người cùng ngôn ngữ vẫn chung một mục. | `key tối thiểu = method + URL` · `Vary: Accept-Language` · `Bob (vi) nhận trang của Alice` · `mô phỏng` | Hai tầng: trên là key = method + URL, dưới thêm ô "Accept-Language"; Bob (vi) vẫn rơi vào mục của Alice (ca B của mô phỏng). | FACT [S1][S2][S5]; ca B: FACT [S8] |
| 5 | 38–52s | Còn Cache-Control thì sao? private cấm cache dùng chung lưu response, nhưng trình duyệt của chính người dùng vẫn có thể lưu. no-cache không có nghĩa là không cache: nó chỉ buộc kiểm tra lại với máy chủ trước khi dùng. no-store cấm lưu, nhưng RFC cũng nói nó không đủ để bảo đảm riêng tư. | `private` → cache dùng chung: không lưu · `no-cache` ≠ không cache (phải kiểm tra lại) · `no-store` → không lưu, nhưng không đủ để bảo đảm riêng tư | Ba thẻ cho ba chỉ thị; thẻ `no-cache` có dấu ≠ giữa "no-cache" và "không cache". | FACT [S3] |
| 6 | 52–62s | Bài học một: key phải gồm mọi đầu vào làm đổi kết quả, như user id, ngôn ngữ, quyền. Sửa key, mô phỏng ra 2 mục, 2 lần đọc database, 0 lần sai. Cái giá là cache trúng ít hơn. | `key = (path, user_id)` · `2 mục · 2 lần đọc DB · 0 lần sai` · `mô phỏng` · `Cái giá: trúng cache ít hơn` | Dòng code `make_key` đổi từ `path` sang `(path, user_id)`, rồi log 4 dòng toàn OK. | FACT [S8] (số); danh sách đầu vào = nguyên tắc suy ra từ định nghĩa key, không trích RFC; đánh đổi hit rate: FACT [S8] |
| 7 | 62–72s | Bài học hai, theo quan điểm của mình: nội dung riêng của từng người thì đừng đưa vào cache dùng chung. Chỉ cache phần dùng chung, còn phần cá nhân thì lấy riêng. MDN cũng khuyên dùng private cho nội dung cá nhân hoá. | `Theo quan điểm của mình:` · `cache phần dùng chung · lấy riêng phần cá nhân` · `MDN: private cho nội dung cá nhân hoá` | Trang chia hai vùng: khung dùng chung (cache) và khối cá nhân (tải riêng); nhãn nguồn MDN nhỏ. | OPINION (đoạn đầu, nguyên tắc thiết kế); FACT [S6] (MDN khuyên `private`) |
| 8 | 72–82s | Bài học ba, mình khuyên: kiểm thử bằng hai người dùng, gọi lần lượt cùng một URL, kể cả khi đã là warm cache. Nếu nghi ngờ đã lộ dữ liệu, hãy xoá cache rồi rà lại key và header. | `Test: 2 người dùng · cùng URL · kể cả khi warm cache` · `Nghi ngờ lộ dữ liệu: xoá cache, rà key và header` | Checklist 2 dòng; dòng 2 gắn nhãn "khuyến nghị". | OPINION (đề xuất thực hành/vận hành, không nguồn riêng, notes §3.8, §5) |
| outro | outro | (Outro cố định tự thêm bởi `render.py`: "Follow kênh và ấn thích để không bỏ lỡ video mới!") | Nhãn "Giọng đọc tạo bằng TTS (AI)" ở cảnh cuối; `Tình huống giả định / mô phỏng` | Cảnh cuối chung của chuỗi. | — |

Nhãn: `FACT [S#]` · `OPINION` · `EXPERIENCE` · `ASSUMPTION` · `[UNVERIFIED]`. Không có `[UNVERIFIED]` và không có `EXPERIENCE` trong bản này (tình huống là giả định, không phải kinh nghiệm thật).

## Code trên màn hình
Bản chạy được: `research/code/cache_key_demo.py` (Python 3.9.6), output: `research/code/output.txt` [S8]. Chuỗi hiển thị lấy từ output, không gõ tay. Dòng đổi key (hàng 6):

```python
# key SAI
lambda path, uid: path
# key DUNG
lambda path, uid: (path, uid)
```

Log hiển thị (hàng 2, từ output.txt; phần chữ có thể Việt hoá có dấu trên hình, giữ nguyên số):

```text
alice request /profile -> Alice OK
bob   request /profile -> Alice SAI
alice request /profile -> Alice OK
bob   request /profile -> Alice SAI
so muc cache: 1 | so lan doc DB: 1 | so lan sai: 2
```

## Takeaway (1 câu)
Key phải gồm mọi đầu vào làm đổi kết quả, và nội dung riêng của từng người đừng để ở cache dùng chung.

## Ghi chú cho fact-checker
- **Đã đơn giản hoá:** "cache dùng chung" = shared cache của RFC 9111 [S1]; tôi cố ý không nhắc tên CDN/proxy cụ thể (notes §6, sources: không có docs vendor). "Key tối thiểu gồm method và URL" là mức tối thiểu theo RFC [S1], cache có thể thêm vật liệu khác. "Mở rộng key" của Vary [S5][S2]. Ca B (hàng 4) là mô hình tối giản, không phải CDN thật [S8].
- **Sắc thái giữ nguyên (notes §3):** `no-cache` ≠ không cache (cho phép lưu, phải validate trước khi dùng lại) [S3]; `private` chỉ cấm cache dùng chung, trình duyệt vẫn có thể lưu [S3]; `no-store` không được nói là tuyệt đối an toàn, RFC nói không đủ để bảo đảm riêng tư [S3]; `Vary` không thay `private` (ca B [S8]). Không nói "Vary: Cookie sai"; chỉ nói MDN khuyên `private` [S6].
- **Chưa đưa vào VO (để gọn):** `Authorization` [S4], `Vary: *` [S7], lưu ý cookie đơn lẻ không làm response thành private [S6], `no-cache, private` của MDN [S6]. Có thể thêm lại nếu còn chỗ, cần giữ sắc thái.
- **Chưa chắc / cần người kiểm:** (a) câu "key đúng làm cache trúng ít hơn" chỉ dựa trên số của mô phỏng [S8] (1 → 2 mục), không phải số đo ngoài đời; (b) hàng 8 (kiểm thử, xoá cache) là khuyến nghị thực hành đã gắn OPINION, không có nguồn riêng; (c) hàng 3 "cùng key thì cùng mục" áp cho cache tầng ứng dụng là định nghĩa khái niệm, không gắn RFC.
- **Phòng thủ:** không có hướng dẫn dò/khai thác cache người khác. Dữ liệu giả toàn bộ.
- **Phát âm (cho `pronunciation.tsv` và danh sách nghe publish.md):** cache, cache key, key, user id, database, CDN (không dùng trong VO), method, URL, header, Vary, Accept-Language, Cache-Control, private, no-cache, no-store, response, RFC, MDN, `/profile`, email, test. Cần thử `en_check.py` cho: `Vary`, `Accept-Language`, `Cache-Control`, `no-store`, `RFC`, `MDN`, `URL`. Số (4, 2, 1, 0) chuyển chữ qua `pronunciation.tsv`.
