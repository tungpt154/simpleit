# Storyboard — IT-22 Kubernetes giải quyết bài toán gì?

Công cụ: **Lemo-Opuscar, style `swiss-motion`** (đổi so với gợi ý `briefing-board`; lý do ở `video/TREATMENT.md` §0). 1080×1920, 24 fps, 65,6 s (lời đọc 60,64 s + outro, tổng 64,04 s, đuôi 1,5 s). Mã nguồn: `video/`.

## Chữ trên màn hình (để delta fact-check; mọi chữ nằm trong bảng "Chữ trên màn hình" của `script.vi.md`, trừ các dòng đánh dấu ★)

| Nhịp | Chữ trên hình | Nguồn trong script | Ghi chú |
|---|---|---|---|
| 1 (khung 0) | `Ví dụ giả định` · `3 máy · 3 bản sao · 1 bản biến mất` + dấu ✗ vẽ bằng hai nét cam · `Ai tạo bản thay thế?` | nhịp 1 | hiện đủ từ khung 0, không viết dần |
| 2–7 | cờ `Ví dụ giả định` ở dải đầu (ba bản sao là ví dụ giả định) | nhịp 1 (nhãn ASSUMPTION) | ★ lặp lại cờ cho suốt phần ví dụ, không thêm ý mới; rút ở nhịp 8 |
| 2 | `Kubernetes` · `mã nguồn mở` · `tự động triển khai` · `mở rộng` · `quản lý container` · `node = máy trong cụm` | nhịp 2 (tách dòng "tự động triển khai · mở rộng · quản lý container" thành 3 dòng) | |
| 2+ | `node` (nhãn trên mỗi thẻ) | nhịp 2 | ★ nhãn của hình, từ "node" trong bảng |
| 3 | `desired state:` · `3` · `bản sao` · `kind: Deployment` · `…` · `replicas: 3` · `trích 2 dòng từ tài liệu Kubernetes` | nhịp 3 | hai dòng YAML trích nguyên văn (không sửa chữ), dấu `…` ở giữa |
| 4 | `POD` · `= đơn vị triển khai nhỏ nhất` · `Deployment → giữ số bản sao` | nhịp 4 | |
| 4+ | `Pod` (nhãn trên mỗi khối Pod) | nhịp 4 | ★ nhãn của hình |
| 5 | `CONTROLLER:` · `vòng lặp` · `hiện tại 2 ≠ mong muốn 3` · `như bộ điều nhiệt (docs)` · `→ tạo Pod mới` | nhịp 5 | số 2 và 3 là ví dụ giả định (cờ vẫn hiện) |
| 6 | `SCHEDULER:` · `chọn node cho Pod` · `không có node phù hợp` · `→ Pod chờ` | nhịp 6 | tách dòng "không có node phù hợp → Pod chờ" |
| 7 | `POD: tạm thời` · `SERVICE` · `→ một điểm truy cập không đổi` | nhịp 7 | |
| 8 | `Kubernetes` · `điều phối container` · `cần container runtime ở mỗi node` | nhịp 8 | |
| 9 | `KHAI BÁO mong muốn` · `→ kéo thực tế về GẦN đó` · nhãn thanh `mong muốn` / `thực tế` | nhịp 9 | ★ hai nhãn thanh dùng chính hai từ trong dòng trên |
| cuối | `Kubernetes` (lặp tiêu đề) · `Giọng đọc tạo bằng TTS (AI)` | — | ★ nhãn TTS theo chuẩn loạt; không có chữ mới về kỹ thuật |
| mọi nhịp | phụ đề burned-in = lời đọc (kể cả outro "Follow kênh và ấn thích để không bỏ lỡ video mới!") | `vo.json` | chữ số cho số |

Không có: Google, năm/phiên bản, `kubectl`, "tự phục hồi mọi lỗi", `reconcile_demo.py` (mô hình giả định không hiện trên hình). YAML: chỉ 2 dòng của S4.

### Chỗ đã cân nhắc về nội dung hình (không đổi nội dung kỹ thuật)
- **Pod mới vào node nào:** hình đưa Pod mới vào node có chỗ trống (node thứ 3) để minh hoạ "Scheduler chọn node". Script không nói cùng/khác node; hình là ví dụ giả định (cờ còn hiện). Nếu fact-check muốn bỏ ngụ ý này: đổi sang node 2 không giải quyết được gì; cách an toàn là coi cả cảnh là minh hoạ.
- **Nhịp 6, "không có node phù hợp → Pod chờ":** các khe còn lại gạch chéo ("đầy") và một Pod nét đứt chờ ở ngoài: minh hoạ một tình huống khác của câu nói, không phải Pod vừa vào.
- **Nhịp 7:** Pod cũ bị gập, Pod mới mọc cùng chỗ: chỉ biểu thị "bị thay bằng Pod mới" (S9), không nói chuyển node.

## Căn giữa (luật 10)
Mọi cụm chữ/hình/phụ đề đối xứng quanh x=540: chữ căn giữa theo tâm nét mực (đo `actualBoundingBox`), ba thẻ node tâm 308/540/772 (rộng 208, khe 24), thanh/khung ở x 204–876 hoặc 180–900, hiện/biến mất từ tâm ra hai bên (thẻ, thanh, phụ đề) hoặc theo chiều dọc. Lệch có chủ ý: (1) STYLE nói flush-left, ở đây căn giữa từng dòng; (2) lúc đẩy vào `replicas: 3` (20,6–22,3 s) thẻ YAML phóng 1,25× nên rộng 900 px (x 90–990), tràn vùng an toàn chữ nhưng vẫn đối xứng quanh 540; (3) khi trượt trang, nội dung trang chạy *dưới* dải đầu/dải đáy (giấy phẳng) nên có lúc bị cắt bởi hai dải, đó là chuyển cảnh.

## Beat sheet (giờ theo `words.json`, snap về lưới 0,125 s)

| # | Giờ (s) | Hình | Máy quay | Chữ chính |
|---|---|---|---|---|
| 1 | 0–7,3 | Trang P0: 3 thẻ node, Pod 1–2 mực, Pod 3 mờ nét đứt + dấu cắt cam (trôi tuyến tính ra khỏi lưới từ 3,25 s); gạch chân câu hỏi chạy ra từ tâm ở "Kubernetes" | đẩy tĩnh, khung 0 đủ chữ | Ví dụ giả định / 3 máy… / Ai tạo bản thay thế? |
| 2 | 7,3–14,4 | tiêu đề "Kubernetes" trồi lên; 4 dòng danh sách đúng từ nói; nhãn "node" lên 3 thẻ ở "node" | giữ | Kubernetes… |
| 3 | 14,4–22,5 | hard pan xuống P1: lưới 60 px mọc ra; "3" khổng lồ leo lên; thẻ YAML hiện bằng wipe, dòng `replicas: 3` đảo màu; **đẩy vào modul 1,25×** | pan + push | desired state: 3 bản sao… |
| 4 | 22,5–29,5 | hard pan P2: nhãn "Pod" lên Pod; thanh Deployment wipe từ tâm, 3 nét nối chạy lên | pan | POD / Deployment → … |
| 5 | 29,6–38,4 | khung vòng lặp nét đứt chạy; "hiện tại 2 ≠ mong muốn 3"; **nhát cắt** xoá bóng Pod (36,25 s); Pod mới cam trồi ở hàng chờ | giữ | CONTROLLER: vòng lặp… |
| 6 | 38,4–43,6 | hard pan P3: dải chọn quét 3 node, Pod vào node 3 (cam → mực); các khe gạch chéo; Pod nét đứt chờ | pan | SCHEDULER… |
| 7 | 43,6–50,0 | hard pan P4: ba Pod bị thay lần lượt (gập về đường giữa, Pod mới cam mọc); Service đứng yên | pan | POD: tạm thời / SERVICE… |
| 8 | 49,75–56,0 | hard pan P5: thanh điều phối trên, 3 node (Pod), thanh runtime phân đoạn dưới; cờ bị cắt | pan | Kubernetes điều phối… |
| 9 | 55,9–61 | khoảng lặng S1 55,875–56,125; hard pan P6: thanh "mong muốn" và thanh "thực tế" (cam) tăng tuyến tính, dừng *gần*, không trùng (còn 12 px mỗi bên) | pan | KHAI BÁO mong muốn… |
| 10 | 60,9–65,6 | **cuộn ngược 6 trang** về P0: lưới 3 node × 3 Pod mực (đủ), nhãn TTS, phụ đề outro | scroll dài | Kubernetes / TTS |
