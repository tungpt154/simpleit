# Storyboard · SWE-14 (pen-plotter)

Lemo Opuscar **Pen Plotter**, 1080×1920, **30 fps** (ngoại lệ của dự án với 24 fps: STYLE.md của style này đặt 30 fps), tâm bố cục x=540. Lời đọc Hải Đăng (VieNeu), `vo.json` 75,6 s kể cả outro (VO kết thúc 72,2 s). Phim dài 76,8 s (giữ 1,2 s lúc tắt đèn). Không hiện mã tập. Code Python/SQL: IBM Plex Mono 30 px. Mỗi nhịp một tờ giấy cuộn vào dưới dầm của máy vẽ (cấp giấy 0,48 s ở khoảng nghỉ lời); tờ in sẵn khung và nhãn, bút vẽ phần lập luận. Nhãn **"Ví dụ giả định"** cố định ở đầu tờ 1–5 (nhịp 1–5), có từ khung 0. Chữ nhỏ nhất 30 px; phụ đề 40 px (≤ 2 dòng × 30 ký tự). Mọi chuỗi số/SQL do `research/code/onscreen_pen.py` sinh, `video/tools/make_onscreen.py` assert lại.

Safe zone: chữ trong x 180–900, y 250–1470 (phụ đề ≤ 1440). Ngoại lệ cho phép: dầm/xe của máy lướt qua chữ khi bút làm việc (vật thể trong ảnh), và tờ giấy đang cuộn (cấp giấy 0,48 s). Không có cận cảnh.

## Bảng nhịp

| Nhịp | Giây | Hình và hành động |
|---|---:|---|
| 1 Hook | 0,00–7,68 | Tờ in sẵn: nhãn "Ví dụ giả định", tiêu đề, "5 bài viết + tác giả", sổ 6 nét (1 dài + 5 ngắn, xám), "1 + 5 = 6 truy vấn". Bút chàm đi lại 6 nét cho đậm, rồi viết lại số 6. |
| 2 | 7,98–16,38 | Khung 6 câu SQL thật; bút gạch dưới từng câu khi lời nhắc "một truy vấn lấy danh sách", "với mỗi bài"; viết lại "1 + 5 = 6 truy vấn". |
| 3 | 16,68–25,80 | Bút chàm viết "N bản ghi → N+1 truy vấn"; đổi bút đỏ, khoanh N+1; về bút chàm viết "5 bài → 6", "20 bài → 21". |
| 4 | 26,10–36,18 | "Số truy vấn tăng theo N", "Không đo thời gian ở video này"; cột 6 nét (5 bài) và cột 21 nét (20 bài), hai con số. |
| 5 | 36,48–47,52 | Dòng "N+1: 6 truy vấn" + 6 nét xám in sẵn; bút viết "JOIN: 1 truy vấn" + 1 nét, "IN: 2 truy vấn" + 2 nét, "cùng kết quả (assert trong demo)". |
| 6 | 47,82–62,78 | Bảng Django/SQLAlchemy × JOIN/IN; bút gạch dưới từng tên hàm theo lời đọc; viết "Có đánh đổi: profile trước". |
| 7 | 63,08–72,20 | Lặng thật trước nhịp; "Theo mình: đếm truy vấn / mỗi lần xử lý"; `set_trace_callback`; 6 nét đếm. |
| 8 Outro | 72,80–76,80 | Tờ trắng, bút đen viết lời follow; nhãn "Giọng đọc tạo bằng TTS (AI)"; bút về giá; tắt đèn. |

## Chữ trên màn hình

Cột N = chữ mới của phim (cần delta fact-check). "—" = đã có trong script hoặc là số/SQL do code sinh (đã assert).

| Nhịp | Chữ | N |
|---|---|---|
| 1–5 | Ví dụ giả định (nhãn cố định; yêu cầu của fact-check) | — |
| 1 | N+1 query âm thầm / làm API chậm (tiêu đề; xuống dòng) | — |
| 1 | 5 bài viết + tác giả · 1 + 5 = 6 truy vấn | — |
| 2 | 6 câu SQL thật (`SELECT id, title, author_id FROM posts` và 5 câu `SELECT name FROM authors WHERE id = N`) | — (do code sinh) |
| 3 | N bản ghi → N+1 truy vấn · 5 bài → 6 · 20 bài → 21 | — |
| 4 | Số truy vấn tăng theo N · Không đo thời gian ở video này · 5 bài · 20 bài · 6 · 21 | — |
| 5 | N+1: 6 truy vấn · JOIN: 1 truy vấn · IN: 2 truy vấn · cùng kết quả (assert trong demo) | — |
| 6 | Django · SQLAlchemy · JOIN · IN · select_related · prefetch_related · joinedload · selectinload · Có đánh đổi: profile trước | — |
| 7 | Theo mình: đếm truy vấn / mỗi lần xử lý (dòng gốc: "đếm truy vấn mỗi lần xử lý") · set_trace_callback | — |
| 8 | Follow kênh và ấn thích / để không bỏ lỡ video mới! · Giọng đọc tạo bằng TTS (AI) | — |
| 7 | **Cách ghép chữ "mỗi lần xử lý" thành hai dòng "Theo mình: đếm truy vấn" / "mỗi lần xử lý"**: chỉ ngắt dòng, không đổi nghĩa | N (ngắt dòng) |
| 2 | **Dấu gạch dưới từng câu SQL**: ký hiệu đồ hoạ "câu này đã chạy" (không chữ) | N (ký hiệu) |
| 3 | **Khoanh đỏ N+1**: ký hiệu đồ hoạ "tên của vấn đề" (không chữ) | N (ký hiệu) |
| 4 | **Cột 6 nét và 21 nét**: mỗi nét = một truy vấn của ví dụ giả định; không hàm ý thời gian | N (ký hiệu) |
| 7 | **Sáu nét đếm** ở nhịp 7 = "đếm số câu SQL" ví dụ; số 6 là của ví dụ giả định, không phải mức "đúng" | N (ký hiệu) |

Chữ mới thật sự: không có chuỗi chữ nào ngoài script; chỉ có các ký hiệu đồ hoạ nêu trên và hai chỗ ngắt dòng cần fact-checker xác nhận (tiêu đề tách thành hai dòng; "Theo mình: …" tách hai dòng). Hình không hàm ý số liệu hiệu năng: không có số ms, không thang thời gian; nét dài/ngắn chỉ nhằm phân biệt "lấy danh sách" với "truy vấn con", không biểu diễn thời gian hay chi phí.

## Metadata đăng bài (nháp, để publisher-prep)
- Tiêu đề: N+1 query âm thầm làm API chậm thế nào?  (giữ định tính, không "chậm gấp X lần")
