# Script (vi) — Gọi API không có timeout nguy hiểm thế nào?

- **ID:** 2026-064-swe01-goi-api-khong-co-timeout
- **Phiên bản:** v1.2 (2026-11-28: rút gọn VO sau khi đo TTS: 88,2 s → ≈ 83 s; chỉ xoá/rút ngắn; xem `fact-check.md`). Trước đó v1.1: áp dụng 6 minor của fact-check.
- **Số từ (VO):** 296 âm tiết (đếm theo từ cách nhau bằng dấu cách; chữ số tính 1; "timeout" tính 1, khi đọc "tham-ao" thêm khoảng 8 âm tiết, "ReadTimeout" thêm 2) → **Ước lượng theo TTS đo thực (Hải Đăng):** VO kết thúc ≈ 82 s (trước rút gọn: 88,2 s), cộng outro cố định (~3 s) ≈ 85–86 s
- **Ý chính:** Một request không đặt timeout có thể chờ rất lâu, thậm chí vô hạn, và chờ lâu thì giữ luồng/kết nối; nên mỗi lời gọi mạng cần timeout rõ ràng.
- **Style dự kiến:** Lemo `dark-keynote`. Phần tử sống: vòng quay chờ không bao giờ xong + đồng hồ giây; đóng băng ở nhịp 7 (lúc timeout nổ); màu nhấn chỉ dùng cho phần sửa (nhịp 6–7, 9).

## Phương án hook
1. (tình huống, hình đầy đủ từ frame 0) "Dòng code này chạy đã 8 giây mà vẫn chưa xong. Không lỗi, không log, chỉ có vòng quay xoay mãi. Chuyện gì đang xảy ra?" — hình: dòng `requests.get(url)`, vòng quay, đồng hồ "8 giây" cùng hiện trọn.
2. (câu hỏi) "Bạn viết requests.get(url) và chương trình đứng im, không báo lỗi. Đợi bao lâu thì tính là hỏng?" — nhược: chưa đưa số đo, nội dung sau không trả lời "đợi bao lâu" bằng con số (chỉ trả lời "có thể rất lâu, tuỳ cấu hình").
3. (khẳng định gắn nguồn) "Theo tài liệu requests, không đặt timeout thì chương trình có thể treo vô hạn. Mình thử cho bạn xem." — nhược: nặng chữ, ít hình.

**Chọn:** #1 — lý do: tình huống cụ thể, số 8 giây và trạng thái "chưa xong, không lỗi" đều được demo chứng minh [S5], không dùng chữ tuyệt đối; hiện đủ code + vòng quay + đồng hồ ngay frame đầu (rule 1).

## Kịch bản

| # | Thời điểm | VO (lời đọc) | On-screen (chữ/code) | Visual gợi ý | Nhãn |
|---|---|---|---|---|---|
| 1 | 0–6,0s | Dòng code này chạy đã 8 giây mà vẫn chưa xong. Không lỗi, chỉ có vòng quay xoay mãi. Chuyện gì đang xảy ra? *(23)* | `requests.get(url)` · `Sau 8 giây: vẫn chờ` · nhãn nhỏ cạnh bộ đếm "8 giây": `server cục bộ · mô phỏng` | Frame 0 đã đủ: thẻ code (thấy cả hai mép), vòng quay đang xoay, đồng hồ "8 giây" ở giữa. Không cận cảnh cắt chữ. Vòng không bao giờ khép lại. | FACT [S5] |
| 2 | 6,3–14,6s | Mình gọi tới một server nhận kết nối nhưng không trả lời. Còn requests cứ ngồi chờ, vì mặc định không có timeout, tức là không giới hạn thời gian chờ. *(30)* | `Server im. Code đứng yên.` · `Không timeout =` / `có thể chờ rất lâu` | Sơ đồ 2 khối: Code → Server (im lặng, dấu "…"). Vòng quay vẫn xoay phía trên. | FACT [S1][S2] |
| 3 | 14,9–24,2s | Tài liệu requests nói rõ: gần như mọi request ở production đều nên đặt timeout. Nếu không, chương trình có thể treo rất lâu, thậm chí vô hạn. *(28)* | `Tài liệu requests (Quickstart)` | Thẻ trích dẫn ngắn tiếng Anh nguyên văn "…Failure to do so can cause your program to hang indefinitely" nhỏ, kèm tag nguồn S1. Vòng quay mờ dần. | FACT [S1][S2] |
| 4 | 24,5–32,1s | Vì sao nguy hiểm? Request đang chờ vẫn giữ luồng và kết nối. Nhiều request cùng chờ thì tài nguyên cạn dần, và lỗi có thể lan ra cả hệ thống. *(30)* | `Chờ lâu = giữ luồng` · `Cạn luồng →` / `lỗi có thể lan ra` | Nhiều vòng quay nhỏ xếp thành hàng, mỗi vòng giữ một "ổ cắm"; ổ cắm hết dần. Chữ thứ hai hiện sau chữ thứ nhất. | FACT [S3][S4] |
| 5 | 32,4–44,2s | Thử với 3 luồng và 6 việc, server vẫn im lặng. Ở giây thứ 2, mới có 3 việc được chạy. 3 luồng đều bị giữ, 3 việc còn lại xếp hàng. Đó là cách một request chờ lâu có thể kéo theo cả những việc khác. *(47)* | `3 luồng bị giữ` · `3 việc xếp hàng` · `mô phỏng, đo trên một máy` | 3 làn (luồng) đầy bởi 3 vòng quay, 3 khối "việc" đứng chờ ngoài hàng. Đồng hồ hiện "giây 2". | FACT [S5] |
| 6 | 44,5–52,7s | Cách sửa chỉ là một tham số: timeout bằng (3, 5). Số đầu là thời gian chờ kết nối. Số sau là thời gian chờ server gửi dữ liệu, tính giữa các byte. *(33)* | `requests.get(url,` / `    timeout=(3, 5))` · `(kết nối, đọc)` | Dòng code đổi: thêm `timeout=(3, 5)` tô màu nhấn (lần đầu dùng màu nhấn). Hai nhãn nhỏ chỉ vào 3 và 5. | FACT [S2][S5] |
| 7 | 53,0–62,3s | Chạy lại: sau khoảng 5 giây, requests ném ra ReadTimeout. Chương trình biết có chuyện và xử lý được, thay vì đứng im. Con số này mình đo trên một máy. *(31)* | `ReadTimeout sau ~5 giây` · `đo trên một máy` | Đồng hồ dừng ở ~5; vòng quay vỡ/đóng băng (freeze), dòng lỗi hiện bên dưới. | FACT [S1][S5] |
| 8 | 62,6–73,2s | Nhưng timeout không phải giới hạn tổng thời gian. Thời gian chờ đọc tính giữa các byte. Server nhỏ giọt mỗi 2 giây một byte thì không lỗi, dù cả request chạy tới 10 giây. Truyền None thì cũng chờ mãi. *(41)* | `Không phải tổng thời gian` · `10 giây mà không lỗi` · `timeout=None = chờ mãi` | Thanh thời gian: 1 byte rơi mỗi 2 giây, đồng hồ chạy tới 10, không có lỗi. Dòng `timeout=None` gạch ngang/xám (không dùng màu nhấn). | FACT [S1][S2][S5] |
| 9 | 73,5–81,8s | Số (3, 5) chỉ là ví dụ, giá trị đúng tuỳ dịch vụ. Còn với mỗi lời gọi mạng, hãy đặt timeout rõ ràng, đừng để code chờ mãi mà không ai hay. *(33)* | `Giá trị: tuỳ dịch vụ` · `Lời gọi mạng cần timeout` | Thẻ chốt, một dòng code mẫu mờ phía sau; màu nhấn ở chữ "timeout". Sau nhịp này outro cố định tự thêm. | FACT [S3]; "tuỳ dịch vụ" = ASSUMPTION có cơ sở (không có nguồn cho số chuẩn) |

Nhãn: `FACT [S#]` · `OPINION` · `EXPERIENCE` · `ASSUMPTION` · `[UNVERIFIED]` (phải xử lý trước fact-check). Kịch bản này không có `[UNVERIFIED]`.

Tổng: 23 + 30 + 28 + 30 + 47 + 33 + 31 + 41 + 33 = **296**. Cột thời điểm = ước lượng từ thời lượng TTS đã đo (`vo.json`, khe 0,3 s), VO kết thúc ≈ 82 s.

## Code trên màn hình
```python
# nhịp 1–2 (trước)
requests.get(url)

# nhịp 6–7 (sau)
requests.get(url,
    timeout=(3, 5))

# nhịp 8 (chữ chú thích, không chạy)
timeout=None  # = chờ mãi
```
Mọi dòng code trên màn hình đã được kiểm bằng `research/code/onscreen.py` (chạy với `research/code/.venv`): không timeout và `timeout=None` vẫn chờ sau 4 s; `(3, 5)` → ReadTimeout sau 5,0 s. Mỗi dòng ≤ 27 ký tự, ASCII. Tương ứng trong `research/code/demo.py`: mục 1 (`requests.get(...)` không timeout, chạy trong `child_no_timeout.py`), mục 2/3/4 (`requests.get(..., timeout=(3, 5))`). Trên hình viết `url` thay cho `f"http://127.0.0.1:{port}/"` cho gọn (đơn giản hoá). `timeout=None` chỉ có nguồn tài liệu [S2], chưa chạy trong demo.

## Takeaway (1 câu)
Mỗi lời gọi mạng cần timeout rõ ràng; giá trị bao nhiêu thì tuỳ dịch vụ.

## Ghi chú cho fact-checker
- Đã tránh: câu "timeout=5 nghĩa là request xong trong 5 giây" (chỉ nêu để phủ định ở nhịp 8); "chắc chắn treo" (dùng "có thể treo rất lâu, thậm chí vô hạn"); khẳng định mặc định không timeout cho thư viện khác `requests`.
- Nhịp 2: "mặc định thư viện này không có timeout" chỉ cho `requests` (S1, S2). "Server cục bộ nhận kết nối nhưng không trả lời" = server demo `silent_server`.
- Nhịp 3: "gần như mọi request ở production đều nên đặt" là diễn đạt lại câu trong Quickstart (S1), không phải Advanced; "treo rất lâu, thậm chí vô hạn" kết hợp S1 ("hang indefinitely", "may") và S2 ("minutes or more"). Câu VO tiếng Việt không đặt trong ngoặc kép, trích tiếng Anh trên hình ghi S1.
- Nhịp 4: "giữ luồng và kết nối", "tài nguyên cạn dần" (S3), "lỗi có thể lan ra cả hệ thống" (cascading failure, S4, chỉ ở dạng "có thể"). S3/S4 là trích đoạn đã tóm tắt, cần mở lại trang.
- Nhịp 5: demo mục 3 chạy với `timeout=(3, 5)` (mỗi việc chờ ~5 s rồi nhả luồng); VO nói "server im lặng, 3 luồng bị giữ" ở giây 2 là đúng với output, nhưng chỉ là minh hoạ, không chứng minh sập hệ thống. Nên giữ nhãn "đo trên một máy".
- Nhịp 6: "số đầu = chờ kết nối, số sau = chờ server gửi dữ liệu" theo S2 (read = chờ giữa các byte, thường là byte đầu). Đã nói "(3, 5) chỉ là ví dụ" ở nhịp 9; đang dùng "Số (3, 5)" thay "giá trị khuyến nghị".
- Nhịp 7: "ReadTimeout sau khoảng 5 giây" đo 5,03 s trên Python 3.9.6, requests 2.32.5, macOS arm64 [S5]; hình làm tròn "~5". Nhịp 1 "8 giây" là mốc kill của demo (còn chờ khi bị kill ở 8,0 s), không phải thời gian treo tối đa.
- Nhịp 8: "tính giữa các byte" cho read timeout (S1, S2); số 2 giây/byte, 10 giây là demo mục 4 (không lỗi, tổng 10,0 s). `timeout=None` chờ mãi: S2, chưa chạy trong demo. Câu "bắt buộc/nên" ở nhịp 9 dựa S3 ("a best practice in Amazon is to set a timeout on any remote call") và S1; đây là thực hành khuyến nghị, không phải luật.
- Chỗ đã đơn giản hoá: `url` thay URL thật; bỏ chi tiết connect timeout áp cho từng IP (S2), bỏ ConnectTimeout vs ReadTimeout (demo luôn kết nối được nên chỉ có ReadTimeout).
- Chỗ chưa chắc: không có nguồn cho giá trị timeout chuẩn (không đưa); không có postmortem công khai có tên (không đưa).
