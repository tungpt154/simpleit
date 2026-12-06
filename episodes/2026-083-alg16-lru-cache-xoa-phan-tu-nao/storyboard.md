# Storyboard — LRU Cache biết xóa phần tử nào? (Lemo-Opuscar · assembly-line-diagram · 1080×1920 · 24 fps)

Nguồn: `script.vi.md` (đã qua fact-check), mốc thời gian thật từ `assets/audio/vo.vi/vo.json` (73,0 s kể cả outro; giọng đọc render lại 2026-12-07) + `video/words.json` (Whisper). Treatment: `video/TREATMENT.md`. Phim = 73,0 s + 1,2 s giữ khung cuối = 74,2 s. Code/số trên hình do máy tính ra (`video/tools/make_onscreen.py`, có assert với `research/code/output.txt`).

## Chữ trên màn hình (để delta fact-check)

**Chữ có sẵn trong script** (copy nguyên văn): tiêu đề `LRU Cache biết xóa phần tử nào?`; `Key A, B, C, D là ví dụ giả định`; `LRU = least recently used`; `bỏ phần tử lâu nhất chưa được dùng`; `hợp khi lần dùng gần đây đoán tốt lần dùng sắp tới`; `Python docs, functools.lru_cache`; `ví dụ giả định, dung lượng 3`; năm dòng bước `put A  [A]` … `put D  [C, A, D]  · bỏ B`; `map: tìm theo key, trung bình O(1)`; `danh sách đôi: giữ thứ tự cũ → mới`; `head ⇄ C ⇄ A ⇄ D ⇄ tail`; `prev.next`, `next.prev`; `trích từ lớp LRU tự cài`; `get cũng làm mới thứ tự`; `put key đã có: làm mới, không bỏ ai`; `lru_cache(maxsize=2)`, `gọi 1, 2, 1, 3, 2, 1`; `CacheInfo(hits=1, misses=5, maxsize=2, currsize=2)`; `hit = lấy từ cache · miss = không có trong cache`; `Lib/functools.py (bản Python thuần), Python docs 3.15.2`; `kết quả chạy trên Python 3.9.6`; `allkeys-lru = xấp xỉ LRU`; `lấy mẫu ngẫu nhiên vài key, bỏ key lâu nhất chưa truy cập trong mẫu`; `LRU thật tốn thêm bộ nhớ`; `Redis docs, Key eviction`; `O(1) trung bình (phụ thuộc dict)`; `bản tự cài: không thread-safe`; `Bản Python thuần của lru_cache dùng khóa (RLock) khi cập nhật danh sách`; `LRU = bỏ phần tử lâu chưa dùng nhất`; `hash map + danh sách liên kết đôi → get/put O(1) trung bình`; outro cố định và `Giọng đọc tạo bằng TTS (AI)`.

**Chữ MỚI của phim (cần delta fact-check):**

| # | Nhịp | Chữ | Ghi chú |
|---|---|---|---|
| N1 | 1 | `CACHE: 3 CHỖ, ĐÃ ĐẦY` | bảng dưới băng; diễn đạt lại "ô cache 3 chỗ (đã đầy)" của script |
| N2 | 1 | `D đang chờ` | thẻ cạnh D; từ script "phần tử D đang chờ ở ngoài" |
| N3 | 1 | `?` | biển treo, hình hoá câu hỏi "bỏ cái nào?" |
| N4 | 2–9 | `LUẬT LRU` · `CHẠY THỬ` · `VÌ SAO NHANH` · `CODE` · `TRONG PYTHON` · `REDIS` · `LƯU Ý` · `TÓM LẠI` | bảng tên trạm, kèm số trạm 2–9 (số nhịp) |
| N5 | 2, 3, 9 | `lâu chưa dùng` (chip son) · `mới dùng` (chip bạc hà) | script nhịp 2 ("mới dùng", "lâu chưa dùng") |
| N6 | 4 | `head`, `tail`, chữ `A`, `C`, `D` trên node và ô map | khớp sentinel của `snippet.py` |
| N7 | 5 | 8 dòng code bỏ 4 dấu cách thụt chung; dòng `n.prev.next, n.next.prev = n.next, n.prev` ngắt thành `n.prev.next, n.next.prev =` + dòng tiếp thụt thêm 4 (có dấu ↩ vẽ bằng nét); không đổi ký tự nào | lý do: dòng gốc 49 ký tự vượt khung 720 px ở cỡ 32 px |
| N8 | 5 | băng nhỏ A B C minh hoạ "node đi về phía mới / bỏ node cũ nhất / làm mới" | minh hoạ, không phải trạng thái ví dụ ở nhịp 3 |
| N9 | 6 | nhãn `hit`/`miss` trên từng lời gọi: `1 miss, 2 miss, 1 hit, 3 miss, 2 miss, 1 miss` | do `make_onscreen.py` chạy `functools.lru_cache` thật, tổng 1 hit / 5 miss khớp `output.txt`; script ghi "chưa có nhật ký từng lời gọi" |
| N10 | 6 | băng 2 ô cho thấy thứ tự sau từng lời gọi: `[1]`, `[1,2]`, `[2,1]`, `[1,3]`, `[3,2]`, `[2,1]` và thùng bị bỏ (2, 1, 3) | cùng nguồn N9 (mô phỏng OrderedDict, assert khớp CacheInfo) |
| N11 | 7 | `thanh dài = lâu chưa truy cập` + lưới 12 thùng, 4 thùng khoanh vàng (mẫu), 1 thùng bị bỏ; thùng lâu nhất toàn bộ không nằm trong mẫu nên ở lại | số thùng và độ dài thanh là **minh hoạ**, không phải số liệu Redis (không nêu số mẫu thật) |
| N12 | 8 | hai thợ giật một thùng; ổ khóa | hình cho "chưa an toàn khi nhiều thread" và RLock |
| N13 | 7 | `số thùng chỉ để minh hoạ` | nhãn nhỏ dưới lưới 12 thùng (đề xuất m4 của delta fact-check); không nêu số liệu Redis |
| N14 | 6 | khung 6 ô nét đứt cho sáu thẻ lời gọi | không có chữ; giữ tâm 540 khi mới có một phần thẻ. Nhãn `kết quả chạy trên Python 3.9.6` (đã có trong danh sách chữ script) nay hiện từ ~44,8 s (lúc nói "gọi") và giữ ~3,3 s |

## Bố cục chung
Khổ 1080×1920, trục x=540. Phòng cắt lớp x 140–940 (đối xứng 540). Chữ trong x 180–900, y 250–1296; phụ đề đáy ≤ y 1436, canh giữa, ô số trạm ở giữa mép trên. Ngoại lệ: phụ đề và ô lấy cỡ chữ 40 px/30 px (xem `docs/04`; mục mở đã ghi ở `production-lemo.md`). Chỗ lệch tâm có chủ ý: thẻ chú giải đầu băng (`lâu chưa dùng` trái, `mới dùng` phải, đối xứng nhau), cột code căn trái trong khung 720 px.

## Nhịp (thời gian thật)
| # | Khoảng (s) | Hình | Chữ chính | Máy |
|---|---|---|---|---|
| 1 | 0–5,8 | Biển tiêu đề treo xích; biển `?`; băng 3 ô A B C đầy (C có cờ bạc hà); D chờ trên bậc; thợ giơ tay | tiêu đề, `CACHE: 3 CHỖ, ĐÃ ĐẦY`, `D đang chờ`, `Key A, B, C, D là ví dụ giả định` | đứng yên, mọi chữ hiện từ khung 0 |
| 2 | 6,1–13,2 | Hai chip đầu băng, câu luật | `LRU = least recently used`, `bỏ phần tử lâu nhất / chưa được dùng`, subline, SourceTag | tilt xuống |
| 3 | 13,2–23,0 | Thùng A, B, C rơi vào; A nhấc theo cung sang đầu mới; D treo; B bị bỏ vào thùng son; D rơi vào; vòng bạc hà trên A rồi C, A, D | năm dòng bước (dòng 5 hiện `· bỏ B` đúng lúc lời nói "bỏ B"), `ví dụ giả định, dung lượng 3` | tilt xuống; lặng thật 12,34–12,80 trước "Thêm A, B, C" |
| 4 | 23,0–33,0 | Cột map A C D, con trỏ vàng, `head ⇄ C ⇄ A ⇄ D ⇄ tail`; A nhấc lên sau lặng thật 28,64–29,11, hai con trỏ nối lại | `map: …`, `danh sách đôi: …`, `prev.next`, `next.prev` | tilt xuống |
| 5 | 33,0–40,3 | Khung code, dòng `_unlink(n); self._push(n)` nền bạc hà, băng nhỏ | `trích từ lớp LRU tự cài`, hai chú thích | tilt xuống |
| 6 | 40,3–48,6 | Sáu thẻ lời gọi + hit/miss, băng 2 ô theo từng lời gọi, hộp CacheInfo | `lru_cache(maxsize=2)`, `gọi …`, CacheInfo, chú thích, SourceTag, nhãn phiên bản | tilt xuống |
| 7 | 48,6–57,4 | Lưới 12 thùng, vòng vàng khoanh mẫu, thùng bị bỏ | `allkeys-lru = xấp xỉ LRU`, subline, `LRU thật tốn thêm bộ nhớ`, SourceTag | tilt xuống |
| 8 | 57,4–62,9 | Hai biển cảnh báo, hai thợ giật thùng, ổ khóa; lặng thật 56,92–57,46 trước "Lưu ý" | hai cảnh báo + subline RLock | tilt xuống |
| 9 | 62,9–70,2 | Băng C A D + map + con trỏ vàng, vòng bạc hà chạy dọc C → A → D | dòng chốt, hai chip | tilt xuống |
| 10 | 70,2–74,2 | Biển outro đứng trên hai trụ | outro, `Giọng đọc tạo bằng TTS (AI)` | tilt xuống, giữ 1,2 s |

## Ghi chú
- Màu: bạc hà = mới dùng, son = bị bỏ, vàng = con trỏ/được chọn; `miss` không dùng màu.
- Không còn cú "đẩy vào" ở hook và "kéo lùi" ở kết như treatment dự kiến ban đầu (bỏ để giữ hộp chữ đo được); thay bằng băng chạy, thợ cử động, cung nhấc A.

## Ngoại lệ ghi nhận sau sửa QA (2026-12-06)
- Nhịp 6, hoán đổi hai thùng khi `get` trúng (lời gọi 3, ~46,2–46,5 s): thùng 1 nhấc cung 50 px qua thùng 2, hai hộp chữ chạm/chồng ~0,2 s. Chủ ý (thùng nhấc qua thùng khác); nâng cung cao hơn sẽ đè hàng thẻ lời gọi nên giữ.
- Nhịp 6: thùng bị bỏ nằm ở đầu băng bên trái (như các nhịp khác); băng đã đổi sang 190–890 (tâm 540), thùng bỏ lệch trái có chủ ý, cùng chỗ với các nhịp khác.
- Thẻ phụ đề được ẩn khi máy đang nghiêng (cam 0,25–0,965 giữa hai nhịp, khoảng 0,3 s cuối của cụm cuối nhịp) để không đè nội dung phòng kế; cụm phụ đề đầu nhịp mới hiện ngay, không gõ dần.
- Chữ gõ dần vẫn lệch tâm trong lúc gõ (đã chấp nhận ở tập 084).
