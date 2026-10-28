# Script (vi) — Ai cũng hỏi giá gạo

- **ID:** 2026-016-ds16-ai-cung-hoi-gia-gao
- **Series:** Chuyện làng Đình Sinh — tập 16/30 (xem `series/dinh-sinh/bible.md`)
- **Phiên bản:** v2.1
- **Số âm tiết (VO):** ~328 → **Ước lượng:** ~85–90s
- **Ý chính:** Câu hỏi lặp đi lặp lại thì giữ sẵn câu trả lời ở chỗ gần — nhanh hơn, đỡ việc cho kho, nhưng có thể cũ.

## Phương án hook
1. (Hình) Chú Tào đứng ở cửa kho, trước mặt là một hàng người, ai cũng mở miệng hỏi cùng một câu. VO: "Một câu hỏi. Chú Tào trả lời từ sáng đến tối."
2. "Ở làng Đình Sinh, việc bận nhất của thủ kho không phải là trông kho."
3. "Cả chợ chạy vào kho… chỉ để hỏi một con số."
**Chọn:** #1 — hình lặp lại (cùng một bong bóng thoại trên mọi đầu người) tự kể chuyện khi tắt tiếng; được chứng minh ngay ở nhịp 4–5.

## Kịch bản

| # | Thời điểm | VO (lời đọc) | On-screen (chữ/code) | Visual gợi ý | Nhãn |
|---|---|---|---|---|---|
| 1 | 0–3s | Một câu hỏi. Chú Tào trả lời từ sáng đến tối. | **Một câu hỏi — trả lời cả ngày** | Cửa kho lương; hàng người, trên đầu ai cũng một bong bóng thoại giống hệt: "Giá gạo?" | ASSUMPTION |
| 2 | 3–11s | Làng Đình Sinh, năm ấy có năm nghìn người. Sổ đã chia về từng xóm. Nhưng giá gạo hôm nay thì chỉ kho lương biết. | Cartouche: **Làng Đình Sinh · 5.000 người** | Năm cuốn sổ xóm trên năm bàn; mũi tên chỉ về kho lương, chú Tào cầm bảng con ghi giá. | ASSUMPTION |
| 3 | 11–17s | Lúc chợ vắng: vài người ghé hỏi. Chú Tào vừa đong gạo vừa trả lời. | **Chợ vắng — không sao** | Chú Tào đong gạo, ngẩng lên đáp một câu. | ASSUMPTION |
| 4 | 17–26s | Lúc chợ đông: ai mua bán cũng chạy vào kho. "Giá gạo hôm nay bao nhiêu?" Cùng một câu, cùng một con số, trả lời trăm lần. | **Chợ đông — một câu, trăm lần** | Bong bóng thoại nhân lên; vạch đếm trên cột kho dày đặc. | ASSUMPTION |
| 5 | 26–36s | Bà Hai chạy đi chạy về, khách đứng chờ ở quầy. Trong kho, gạo cần xuất thì nằm đó — chú Tào còn bận trả lời. | **Ai cũng chờ — kho đứng việc** | Chia đôi khung: quầy bà Hai có khách chờ; trong kho bao gạo xếp chờ xuất, chú Tào quay lưng với chúng. | ASSUMPTION |
| 6 | 36–48s | Chú Tào nghĩ ra một cách: viết giá lên tấm bảng ở cổng chợ. Ai cần thì nhìn bảng. Bảng chưa có thứ mình cần thì mới vào kho hỏi, rồi chép lên cho người sau. Cái giá phải trả: bảng chỉ đúng khi giá chưa đổi. | **Bảng giá ở cổng chợ** · *cái giá: bảng có thể sai* | Tấm bảng gỗ ở cổng chợ, phấn trắng: "Gạo tẻ: …". Dân đứng nhìn bảng rồi quay đi; một người chép thêm dòng "Gạo nếp". | ASSUMPTION |
| 7 | 48–53s | *(tiếng mõ)* Trong hệ thống, tấm bảng ấy gọi là **cache** — bộ nhớ đệm. | **CACHE** · bộ nhớ đệm | Tờ giấy lật sang mặt sau, sơ đồ mực chàm: ô "App", ô "Cache" (biểu tượng bảng giá), ô "Database" (biểu tượng kho lương); App hỏi Cache trước, rồi mới hỏi Database. | FACT [S1] |
| 8 | 53–61s | Cache giữ tạm bản sao của dữ liệu hay được hỏi, ở chỗ gần hơn nơi gốc. Nhờ vậy trả lời nhanh hơn — **latency** giảm — và nơi gốc đỡ phải gánh. | `latency` ↓ · tải lên database ↓ | Mũi tên ngắn từ App sang Cache; mũi tên tới Database mảnh dần. | FACT [S1][S3] |
| 9 | 61–69s | Nhìn bảng thấy ngay: **cache hit**. Bảng chưa có: **cache miss** — phải vào kho, rồi ghi lên bảng cho lần sau. | `cache hit` ✓ · `cache miss` → database → ghi vào cache | Hai nhánh: dấu ✓ cạnh biểu tượng bảng; nhánh miss: App hỏi bảng trước, rồi mới vào kho, rồi ghi lên bảng. | FACT [S2][S4] |
| 10 | 69–77s | Cache hợp với dữ liệu đọc nhiều, ít đổi — **read-heavy** — như giá gạo. Nếu hầu như lần nào cũng miss, cái bảng chỉ thêm việc. | `read-heavy` · đọc ≫ ghi | Cán cân: bên "đọc" nặng trĩu, bên "ghi" nhẹ tênh. | FACT [S1][S2] |
| 11 | 77–81s | Và vì là bản sao, dữ liệu trong cache có thể cũ hơn nơi gốc. | **Bản sao có thể cũ** | Con số trên bảng nhạt dần so với con số trong kho. | FACT [S2][S3] |
| 12 | 81–86s | Khác với làng ở chỗ: chỗ trong cache có hạn, thường nhỏ hơn nơi gốc. Đầy rồi thì phải xoá bớt — thường là thứ lâu rồi không ai hỏi. | **Khác với làng:** cache có chỗ hạn chế — đầy thì xoá bớt, thường là thứ lâu không ai hỏi | Tấm bảng nhỏ lại; dòng lâu không ai nhìn bị xoá phấn. | FACT [S2] |
| 13 | 86–90s | Câu hỏi giống nhau không cần đi tận kho để trả lời. | Cartouche đỏ son: *"Câu hỏi giống nhau không cần đi tận kho để trả lời."* | Mặt trước tờ tranh: cổng chợ thông thoáng, chú Tào yên tâm xuất gạo; dấu đỏ góc tranh. | OPINION (câu kết của series, đúng về kỹ thuật) |
| 14 | 90–93s | Nhưng rồi… giá gạo tăng sáng nay, bảng vẫn ghi giá cũ. | **Tập sau:** Bảng giá nói dối | Trong kho, chú Tào sửa con số; ngoài cổng, bảng vẫn con số cũ. | ASSUMPTION |

Nhãn: `FACT [S#]` · `OPINION` · `EXPERIENCE` · `ASSUMPTION` (hư cấu / minh hoạ)

## Code trên màn hình
Không có code. Thuật ngữ trên màn hình: `cache`, `latency`, `cache hit`, `cache miss`, `read-heavy`.

## Takeaway (1 câu)
Dữ liệu được hỏi nhiều mà ít đổi thì giữ sẵn một bản sao ở gần (cache) — nhanh hơn và đỡ cho nơi gốc, nhưng phải nhớ bản sao có thể cũ.

## Ghi chú cho fact-checker
- Mốc 5.000 người, "trăm lần" là **minh hoạ**, không phải số liệu.
- Cách làng làm (nhìn bảng; chưa có thì vào kho rồi chép lên bảng) tương ứng **cache-aside / lazy loading** [S2][S4]; không nêu tên pattern trên màn hình để giữ ≤ 2 thuật ngữ mới chính (cache, hit/miss).
- Nhịp 8: "gần hơn nơi gốc" lấy từ S1 ("closer to the application than the original source"); "nơi gốc đỡ phải gánh" từ S1 ("reduces the latency and contention … in the original data store") và S3. Không nêu con số cải thiện cụ thể.
- Nhịp 10: "hầu như lần nào cũng miss, cái bảng chỉ thêm việc" là diễn giải của S2 ("Most requests don't experience a cache hit … overhead … might outweigh the benefits").
- Nhịp 11 là cái giá của giải pháp, đồng thời là mầm tập 17 (stale data). Tập này **không** giải thích cách làm mới cache.
- Nhịp 12 ("Khác với làng"): bảng ở làng có thể viết bao nhiêu dòng cũng được; cache thật có dung lượng giới hạn và loại bớt mục (eviction) — S2: "Most caches have a limited size … it evicts data. Most caches adopt a least-recently-used policy". "Thứ lâu rồi không ai hỏi" là đơn giản hoá LRU (least-recently-used); một số cache cho cấu hình chính sách khác.
- Câu kết khớp S1: kho (database) vẫn là nơi lưu chính — S1: "don't use the cache as the authoritative store of critical information" (ý này để tập 17 nói rõ).

## Lịch sử sửa
- **v2 (2026-10-26)** — theo `fact-check.md` (minor #11): nhịp 12 bỏ "nhỏ hơn nơi gốc **nhiều**" → "chỗ trong cache có hạn, thường nhỏ hơn nơi gốc"; "thứ ít dùng" → "thứ lâu rồi không ai hỏi" (sát nghĩa LRU hơn). Cập nhật on-screen/visual nhịp 12 và ghi chú fact-checker tương ứng.
- **v2.1 (2026-10-28)** — nhịp 7: "Trong phần mềm" → "Trong hệ thống" theo bible §5 (câu dẫn cố định). Chỉ đổi cách dẫn, không đổi khẳng định kỹ thuật. Tạo lại VO (thêm nhịp outro).
- v2.1 (2026-10-28, lead) — đồng bộ cột Visual nhịp 7/9 và on-screen nhịp 12 với storyboard sau re-check; VO không đổi.
