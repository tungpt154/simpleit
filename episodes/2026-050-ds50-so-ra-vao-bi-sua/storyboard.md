# Storyboard — Sổ ra vào bị sửa

Lemo Opuscar · tranh Đông Hồ · 1080×1920 · 24 fps. Mốc dưới lấy từ VO Thanh Bình (`assets/audio/vo.vi/vo.json`, tổng 76,26s trước khi thêm nghỉ đọc plaque). Bố cục, tiêu đề, hình chính và phụ đề căn x=540; xem các frame và kiểm sai số ≤1 px. Không sửa nội dung kỹ thuật đã fact-check.

| Nhịp | Bắt đầu | Lời đọc | Chữ trên hình | Hình và hành động |
|---|---:|---|---|---|
| 1 | 0.00s | Kho thiếu một bao gạo. Sổ ra vào thì trang nào cũng sạch. | **Kho thiếu gạo · sổ vẫn sạch** | Kho lương; chú Tào chỉ vào khoảng trống giữa hai chồng bao gạo, mặt ngơ ngác; cuốn sổ ra vào mở trên bàn, các dòng mực ngay ngắn. |
| 2 | 3.34s | Sổ ra vào kho cũng là sổ trực: ai vào, lấy gì, lúc nào. | Sổ ra vào = một loại **sổ trực**: `ai · lấy gì · lúc nào` | Cổng kho lương, người ra vào gánh gạo; cuốn sổ đặt ngay trong kho, cạnh cửa. Một góc khung: một cuốn sổ trực ở trạm (nhắc ds29) đặt cạnh, để người xem thấy cùng một loại sổ. |
| 3 | 7.08s | Sổ để ngay trong kho, ai vào cũng tự ghi, tự sửa trang mình. Một người lạ lấy hai bao, sửa thành một. Chẳng ai biết trang nào bị sửa. | **Sổ trong kho · ai vào cũng sửa được trang mình** | Người lạ mặt trống (`nguoiLa`) vác hai bao ra; cận cảnh trang sổ: nét "2 bao" thành "1 bao" (chỉ thấy kết quả, không thấy cách làm). Rồi chú Tào và cụ Bá lật sổ, trang nào cũng giống nhau, lắc đầu. |
| 4 | 14.58s | Cụ Bá đổi lệ: sổ chỉ ghi thêm, đặt ở điếm canh, anh Tuần ghi thay. Người vào kho không chạm tới sổ. | **Lệ mới:** chỉ ghi thêm · sổ ở điếm canh · **người vào kho không cầm sổ** | Cụ Bá vuốt râu; cuốn sổ chuyển ra điếm canh ngoài cổng kho. Người vào kho đứng ngoài ô cửa điếm nói việc mình, anh Tuần (đèn lồng) viết thêm một dòng; người đó không chạm vào sổ. Anh Tuần không vào kho trong tập này. |
| 5 | 20.56s | Mỗi trang mới ghi mã tóm tắt của trang trước. Sửa trang cũ là mã lệch. Nhưng ai cầm cả cuốn vẫn tính lại được mã mọi trang sau. | Mỗi trang ghi **mã tóm tắt** của trang trước · sửa trang cũ → **mã lệch** · ⚠ cầm cả cuốn thì tính lại được hết | Đầu mỗi trang có một ô nhỏ ghi mã tóm tắt của trang trước, nối bằng một sợi chỉ đỏ sang trang trước. Một trang cũ bị sửa: sợi chỉ sang trang kế đứt. Rồi một bàn tay không mặt viết lại ô mã ở mọi trang sau, các sợi chỉ liền lại (chỉ hình kết quả, không có các bước). |
| 6 | 27.34s | Nên mỗi tối, mã trang mới nhất gửi sang xóm Lụa giữ. Giá: thêm người, thêm việc, và phải có người thật sự so. | **Mã trang mới nhất → xóm Lụa giữ** · **Giá:** thêm người, thêm việc · phải có người **so** | Chiều tối, anh Tuần chép mã ở trang mới nhất ra một mảnh giấy nhỏ, người đưa tin mang qua cánh đồng sang xóm Lụa; người xóm Lụa cất mảnh giấy (không mang cả cuốn sổ). Rồi một người xóm Lụa cầm mảnh giấy đặt cạnh cuốn sổ để so. |
| 7 | 34.20s | *(tiếng mõ)* Trong hệ thống, đây là **audit log**: ghi ai làm gì, lúc nào, kết quả ra sao. | **AUDIT LOG** · `ai` · `làm gì` · `lúc nào` · `kết quả` | Tờ giấy lật sang mặt sau: một ô đỏ "audit log" (điểm nhấn đỏ duy nhất), biểu tượng cuốn sổ ra vào thu nhỏ cạnh ô; bốn nhãn nhỏ toả ra. |
| 8 | 38.82s | Log chỉ ghi thêm, có bản ở hệ thống khác, người bị ghi không quản log của mình: tách nhiệm vụ. | `append-only` = chỉ ghi thêm · một bản ở **hệ thống khác** · `separation of duties` = tách nhiệm vụ | Ô "service" (biểu tượng kho) chỉ có mũi tên **một chiều** vào ô log (biểu tượng điếm canh) đặt ở một khối khác; người quản trị của service đứng ngoài khối log. |
| 9 | 43.60s | Mỗi mục mang mã tóm tắt, gọi là hash, tính từ mã mục trước và nội dung mục này. Đó là hash chain: sửa mục cũ là lệch mã. | `hash` = mã tóm tắt · `hash chain` · *(rút gọn, minh hoạ)* `33e264a2 → a2aab424 → a9fbc78c → c351df0e` · mục 2 "lấy 2 bao" → "lấy 1 bao" ⇒ **LỆCH** | Bốn ô mục log nối nhau bằng mũi tên; mỗi ô chỉ hiện mã 8 ký tự (lấy từ `research/code/output.txt`, kịch bản 0) và, riêng ô 2, nội dung "lấy 2 bao"; **không** hiện tên người. Ô 2 đổi chữ, mũi tên sang ô 3 chuyển nét đứt kèm chữ "LỆCH" (kịch bản 1b). Biểu tượng sợi chỉ đỏ của nhịp 5 cạnh mũi tên. |
| 10 | 50.30s | Hash không có khoá, nên cần một mốc ngoài tay người giữ log, như mã mới nhất. Mốc chỉ che các mục ghi trước lần gửi. | `f16b2c71` ≠ `c351df0e` (mã người ngoài giữ) ⇒ **LỘ** · mốc chỉ che mục ghi **trước** lần gửi | Cả chuỗi ô được viết lại, tự kiểm hiện chữ "ĐÚNG" màu xanh (kịch bản 2); bên ngoài khối log, biểu tượng xóm Lụa cầm mảnh giấy `c351df0e` đặt cạnh mã mới `f16b2c71`: không khớp. Rồi một ô mục mới thêm sau mảnh giấy, để màu nhạt, nằm ngoài vòng khoanh của mảnh giấy (chưa được che; kịch bản 3). |
| 11 | 57.00s | Cách này phát hiện việc sửa, không ngăn được việc sửa. | `tamper-evident` ≠ `tamper-proof` · *(dòng nhỏ)* muốn ngăn sửa: phương tiện ghi một lần | Mục log vẫn bị sửa được (nét mực vẫn đổi), nhưng ngay lập tức một vòng đỏ khoanh chỗ lệch. Không vẽ ổ khoá lên sổ. |
| 12 | 59.94s | Khác với làng ở chỗ: tính lại mã cả cuốn, làng mất cả đêm. Máy làm xong rất nhanh, không ai thấy, mà tự kiểm vẫn đúng. | **Khác với làng:** làng tính lại cả cuốn mất cả đêm · máy tính lại rất nhanh → **tự kiểm vẫn đúng**, chỉ mốc ngoài mới bắt được | Chia đôi khung: trái, một bóng người không mặt thức cả đêm bên ngọn đèn, viết lại ô mã từng trang, trăng lặn dần (một việc dài, dễ bị bắt gặp); phải, chuỗi ô log tính lại trong một nhịp, chữ tự kiểm "ĐÚNG" màu xanh. Mảnh giấy xóm Lụa lại hiện ở góc. Không có con số tốc độ. |
| 13 | 66.80s | Sổ ghi việc của ai thì người đó không được giữ. | Cartouche đỏ son: *"Sổ ghi việc của ai thì người đó không được giữ."* | Quay về mặt trước: điếm canh sáng đèn, anh Tuần ghi sổ; người vào kho đứng ngoài ô cửa; xa xa xóm Lụa cất mảnh giấy mã; con ấn đỏ góc tranh. |
| 14 | 69.18s | Nhưng rồi… người lạ đã ở trong luỹ tre, kho chỉ hỏi tên: trong luỹ là người nhà. | **Tập sau:** Trong luỹ tre là người nhà? | Người lạ mặt trống **đã ở bên trong luỹ tre** (không vẽ cách vào); ở hậu cảnh xa, ông Cổng soi thẻ bài của dân làng ở trạm ở cổng Đình Sinh (ds36), khớp hook ds51. Tới cửa kho, người lạ xưng một cái tên; người giữ kho dò sổ quyền theo cái tên ấy rồi mở cửa, không soi thẻ bài. (Không vẽ thẻ bài của người lạ.) |
| 15 | 73.94s | Follow kênh và ấn thích để không bỏ lỡ video mới! | `disclaimer_fiction` + `disclaimer_tts` | Outro: giấy điệp, con ấn đỏ lớn, hai dòng miễn trừ. |

Outro từ 77.14s; hiện tuyên bố làng hư cấu và giọng TTS, cùng lời kêu gọi cố định. Tổng VO 79.46s sau nghỉ đọc plaque.

## Sơ đồ kỹ thuật cần dựng

```mermaid
flowchart LR
  subgraph service [service / kho]
    Who[ai] --> What[làm gì]
    What --> When[lúc nào]
    When --> Out[kết quả]
  end
  service -->|append-only một chiều| log
  subgraph log [audit log / điếm canh]
    E1[33e264a2] --> E2[a2aab424]
    E2 --> E3[a9fbc78c]
    E3 --> E4[c351df0e]
  end
  E4 -->|mã mới nhất| witness[xóm Lụa giữ c351df0e]
  witness -.->|so| E4
```

Hash trên hình: kịch bản 0 `33e264a2 → a2aab424 → a9fbc78c → c351df0e`; sau tính lại `f16b2c71` ≠ `c351df0e`. Ô 2 chỉ hiện "lấy 2 bao" / "lấy 1 bao", không hiện tên.

## Lưu ý dựng

- Tiếng mõ và lật mặt sau chỉ ở nhịp 7. Mặt sau: giấy dó, nét đen/xanh, **một** điểm nhấn đỏ (ô audit log).
- Không vẽ cách sửa, không vẽ ổ khoá, không hiện trường `ai` của demo.
- Người lạ mặt trống; anh Tuần không vào kho; xóm Lụa chỉ giữ mảnh giấy mã.
- Teaser: người lạ đã ở trong luỹ, không vẽ cách vào, không vẽ thẻ của người lạ.
- Chữ trên màn hình copy cột on-screen của script; căn x=540.
- Hash = "mã tóm tắt"; không dùng chữ "dấu" (trừ con ấn đỏ).
- BACK = nhịp 7–12. FLIP quanh đầu nhịp 7.

## Metadata đăng bài (nháp)
- Tiêu đề: Sổ ra vào bị sửa
- Mô tả: Kho thiếu một bao gạo mà sổ vẫn sạch. Audit log chống sửa thế nào — và vì sao cách này chỉ phát hiện, không ngăn được việc sửa?
- Hashtag: #DinhSinh #AuditLog #BaoMat #SystemDesign

Khoảng nghỉ đọc plaque đã thêm sau nhịp 4, 5, 8, 9, 11 và 13; lời nói giữ nguyên.

## Mốc hiện hành sau extend-pauses

- Nhịp 1: 0.00s; lời đọc 3.04s.
- Nhịp 2: 3.34s; lời đọc 3.44s.
- Nhịp 3: 7.08s; lời đọc 7.20s.
- Nhịp 4: 14.58s; lời đọc 5.68s.
- Nhịp 5: 21.16s; lời đọc 6.48s.
- Nhịp 6: 28.34s; lời đọc 6.56s.
- Nhịp 7: 35.20s; lời đọc 4.32s.
- Nhịp 8: 39.82s; lời đọc 4.48s.
- Nhịp 9: 45.10s; lời đọc 6.40s.
- Nhịp 10: 52.30s; lời đọc 6.40s.
- Nhịp 11: 59.00s; lời đọc 2.64s.
- Nhịp 12: 62.34s; lời đọc 6.56s.
- Nhịp 13: 69.20s; lời đọc 2.08s.
- Nhịp 14: 72.38s; lời đọc 4.16s.
- Nhịp 15: 77.14s; lời đọc 2.32s.

