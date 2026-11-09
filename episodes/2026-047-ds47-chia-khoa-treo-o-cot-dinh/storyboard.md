# Storyboard — 2026-047-ds47-chia-khoa-treo-o-cot-dinh

- **Công cụ chính:** lemo-opuscar — style `dong-ho`, 1080×1920, 24 fps. Lý do: series flagship, một style cho cả mùa (`docs/06-tooling.md`); chuyện làng + lật mặt sau tờ tranh.
- **Block/component tái sử dụng:** engine `print.js` / `kit.js` / `cast.js` / `common.js` / `layout.js` (copy từ ds46); đạo cụ mới trong `video/props.js` (cột đình, hòm chìa, chìa, sổ, thẻ bài, ổ khoá).
- **Nhạc / SFX:** đàn tranh + sáo (VCSL CC0), mõ = log drum (VSCO CC0), giấy/gió procedural. License: `assets/LICENSES.md`.
- **Giọng đọc:** VieNeu-TTS v3 Turbo, Thanh Bình — `assets/audio/vo.vi/` (đã tạo; không thu lại). Mốc dưới lấy từ `vo.json` bản 80,28s; sau `extend-pauses` xem mục mốc hiện hành.

Bố cục, tiêu đề, hình chính và phụ đề căn x=540; xem các frame và kiểm sai số ≤1 px.

| Nhịp | Bắt đầu | Lời đọc | Chữ trên hình | Hình và hành động |
|---|---:|---|---|---|
| 1 | 0.00s | Mã khoá kho lương, khắc ngay trên cột đình. | **Mã khoá kho — khắc trên cột đình** | Cận cảnh cột đình đỏ son giữa tờ; trên thân cột một dãy nét khắc trang trí (không chữ số, không mật khẩu). Dân làng (`danNonLa`, `danQuaiThao`) đi ngang, ngước nhìn. |
| 2 | 2.46s | Ở xóm Chợ, bốn phường ngày ngày lấy hàng ở kho. | **Xóm Chợ** · `Than · Rèn · Nồi · Sửa xe` | Từ trên cao: bốn gian kho nhỏ. Bốn người phường (khói than, đe, chồng nồi, bánh xe) gánh hàng. Nhãn dưới từng gian. |
| 3 | 5.48s | Chú Tào hay quên, nên khắc mã lên cột, chép vào sổ mọi phường. | **Khắc lên cột · chép vào sổ mọi phường** | Chú Tào gãi đầu, cầm đục bên cột đình; bốn cuốn sổ phường mở, trang nào cũng cùng dãy nét khắc. |
| 4 | 9.06s | Ít thợ thì tiện. Thợ đông dần, người nghỉ từ mùa trước vẫn thuộc mã. | **Ít thợ: tiện · Thợ đông: ai cũng biết mã** | Vài thợ → thêm thợ, trên đầu mỗi người một bong bóng nhỏ hình dãy nét khắc. Một người quay lưng, gánh đồ đi xa, vẫn còn bong bóng ấy. |
| 5 | 12.80s | Một mã mở cả kho. Kho hao gạo, không biết lộ từ đâu. | **Một mã mở cả kho · lộ từ đâu?** | Mọi cửa gian cùng một ổ khoá; bao gạo vơi (không vẽ ai lấy). Chú Tào nhìn bốn sổ, lắc đầu. |
| 6 | 16.14s | Chú Tào bào chữ trên cột. Cụ Bá: "Sổ các phường còn đó. Phải đổi khoá." | **Bào chữ trên cột chưa đủ → phải đổi khoá** | Chú Tào cầm bào, vệt khắc mờ. Cụ Bá vuốt râu, chỉ bốn cuốn sổ vẫn mở trang có mã. |
| 7 | 20.68s | Cụ Bá đặt hòm giữ chìa, có người giữ. Phường trình thẻ bài, lấy chìa, người giữ ghi sổ. Mỗi phường một chìa riêng, chỉ mở gian mình cần. | **Hòm giữ chìa** · trình thẻ bài → lấy chìa → ghi sổ · **mỗi phường một chìa, chỉ mở gian mình cần** | Hòm gỗ có khoá ở đình, người giữ (`giuSoDinh`) ngồi cạnh sổ mượn. Bác Thiết trình thẻ bài (nhắc ds46), nhận chìa buộc dải đỏ; người giữ ghi một dòng. Ở kho: chìa vừa ổ gian sắt, không vừa ổ gian gạo. |
| 8 | 27.86s | Chìa đổi theo mùa, đổi khi có thợ nghỉ, và đổi ngay khi thấy dấu hiệu lộ. Giá: phiền hơn. | **Đổi chìa:** theo mùa · có thợ nghỉ · có dấu hiệu lộ → ngay · **Giá: phiền hơn** | Lá đổi màu; người giữ thay ổ và chìa. Người thợ nghỉ đi xa, chìa cũ bị gạch chéo. Người phường xếp hàng chờ ở hòm, nhíu mày. |
| 9 | 33.28s | *(tiếng mõ)* Trong hệ thống, đây là **secrets management**. Bí mật là mật khẩu, khoá, API key mà chương trình dùng để vào hệ thống khác. | **SECRETS MANAGEMENT** · quản lý bí mật · `secret` = mật khẩu · khoá · API key | Tờ lật mặt sau. Ô "service" mực chàm, mũi tên sang ô "database / service khác"; trên mũi tên biểu tượng chìa. Hòm giữ chìa thu nhỏ ở góc, chưa nối. |
| 10 | 40.14s | Mã trên cột là bí mật viết chết vào mã nguồn, file cấu hình: ai đọc được là vào được. | `hard-coded credentials` · CWE-798 · `password in config file` · CWE-260 | Biểu tượng cột cạnh tệp "code" có dòng `password = ••••••` (che kín). Bốn sổ cạnh bốn tệp config giống nhau; một con mắt nhỏ trên mỗi tệp. |
| 11 | 44.84s | Hòm chìa là nơi cất bí mật, kiểm bên xin là ai rồi mới trao, ghi mọi lần lấy. | `secrets manager` · kiểm danh tính + quyền → trao · `audit log` | Ô đỏ "secrets manager" (điểm nhấn đỏ duy nhất) giữa service và database; hòm cạnh ô đỏ; sổ mượn cạnh `audit log`, thêm dòng (có dòng "từ chối"). |
| 12 | 49.30s | Mỗi service một bí mật riêng, chỉ đủ quyền cho việc của nó: **least privilege**. | `one secret per service` · `least privilege` | Bốn ô service, mỗi ô một chìa màu; mỗi chìa chỉ nối đúng một ngăn database (gian kho). |
| 13 | 53.92s | Bí mật của service nên đổi định kỳ: **rotation**. Có người rời nhóm thì đổi; có dấu hiệu lộ thì đổi ngay. | `rotation` · định kỳ (chu kỳ do tổ chức tự định) · có người rời nhóm dùng chung → đổi · có dấu hiệu lộ → **đổi ngay** · mật khẩu của người dùng: không bắt đổi định kỳ, chỉ bắt đổi khi có dấu hiệu lộ · xoá bí mật khỏi code chưa đủ, phải đổi | Vòng mũi tên quanh chìa; người rời nhóm → chìa đổi màu; ký hiệu "!" → chìa đổi ngay. Không có con số chu kỳ. |
| 14 | 60.22s | Cái giá: nơi giữ bí mật thành chỗ phải canh rất kỹ. Và service phải chứng minh mình là ai mới được trao. | **Giá:** secrets manager = chỗ phải canh rất kỹ · bài toán chiếc chìa đầu tiên (`secret zero`) · thường: nơi đang chạy service đứng ra chứng nhận, cấp danh tính ngắn hạn | Ô đỏ được bao hai vòng rào. Ô service đưa thẻ bài cho ô đỏ rồi mới nhận chìa; câu hỏi "thẻ bài lấy từ đâu?"; mũi tên từ ô "nền tảng" tới ô service. |
| 15 | 65.88s | Khác với làng ở chỗ: trong hệ thống, người giữ hòm là chương trình; tốt nhất không ai nhìn thấy chìa. | **Khác với làng:** người giữ hòm là chương trình · tốt nhất **không người nào** nhìn thấy chìa | Người giữ hòm mờ, thay bằng bánh răng; chìa đi trong ống kín từ ô đỏ sang ô service, không qua tay người. |
| 16 | 70.82s | Chìa khoá ai cũng biết thì không còn là chìa khoá. | Cartouche đỏ son: *"Chìa khoá ai cũng biết thì không còn là chìa khoá."* | Quay mặt trước: cột đã bào nhẵn; hòm giữ chìa, bốn chìa bốn màu; con ấn đỏ góc tranh. |
| 17 | 73.20s | Nhưng rồi… không lấy được chìa, kẻ gian trộm luôn bản sao sổ nợ ở làng bên. | **Tập sau:** Mất sổ là lộ cả làng | Đêm, kho làng bên (nhắc ds30): cửa đóng, ổ nguyên; trên kệ một chỗ trống. `nguoiLa` ôm sổ đi trên bờ ruộng. Không vẽ cách vào kho. |

Outro từ 77.96s; hiện tuyên bố làng hư cấu và giọng TTS, cùng lời kêu gọi cố định. Tổng VO gốc 80.28s.

## Sơ đồ kỹ thuật cần dựng

```mermaid
flowchart LR
  SVC[service] -->|xin chìa| SM[secrets manager]
  SM -->|trao + audit| SVC
  SVC -->|một chìa / một gian| DB[database / service khác]
  PLAT[nền tảng] -->|danh tính ngắn hạn| SVC
```

Mặt sau: ô đỏ duy nhất = secrets manager. Không tên sản phẩm.

## Lưu ý dựng
- Mã trên cột = nét khắc trang trí, không đọc được, không phải mật khẩu thật. Dòng `password = ••••••` đã che.
- Không vẽ ai lấy gạo (nhịp 5) hay cách vào kho (nhịp 17). Người thợ nghỉ không phải kẻ lấy.
- Thẻ bài nhịp 7 = tờ nơi cấp thẻ ở đình (ds46), không phải thẻ chung đem đi khắp xóm.
- Chìa chỉ vừa đúng một gian (least privilege). "Ngay" chỉ gắn vế dấu hiệu lộ.
- `secret zero` chỉ là nhãn nhỏ. Không con số chu kỳ rotation.
- BACK = nhịp 9–15; tiếng mõ ngay trước nhịp 9. Plaque / phụ đề / cụm hình căn x=540.
- Chữ overlay copy cột on-screen của script v1.3, cắt ở dấu · / khớp câu.

## Metadata đăng bài (nháp)

Bản đầy đủ để người đăng dùng: `publish.md`.

- **Tiêu đề:** Chìa khoá treo ở cột đình
- **Mô tả:** Chú Tào khắc mã kho lên cột đình, chép vào sổ mọi phường. Bí mật viết chết thì ai đọc cũng vào được — cất chìa thế nào, đổi khi nào, và cái giá là gì?
- **Hashtag:** #chuyenlangdinhsinh #baomat #secrets #hethong #laptrinh
- Chân mô tả bắt buộc (làng hư cấu + TTS) theo `series/dinh-sinh/publish-notes.md`.

Khoảng nghỉ đọc plaque đã thêm sau nhịp 7, 8, 9, 13, 14, 15 và 16; lời nói giữ nguyên.

## Mốc hiện hành sau extend-pauses

- Nhịp 1: 0.000s; lời đọc 2.160s.
- Nhịp 2: 2.460s; lời đọc 2.720s.
- Nhịp 3: 5.480s; lời đọc 3.280s.
- Nhịp 4: 9.060s; lời đọc 3.440s.
- Nhịp 5: 12.800s; lời đọc 3.040s.
- Nhịp 6: 16.140s; lời đọc 4.240s.
- Nhịp 7: 20.680s; lời đọc 6.880s.
- Nhịp 8: 28.410s; lời đọc 5.120s.
- Nhịp 9: 34.180s; lời đọc 6.560s.
- Nhịp 10: 41.890s; lời đọc 4.400s.
- Nhịp 11: 46.590s; lời đọc 4.160s.
- Nhịp 12: 51.050s; lời đọc 4.320s.
- Nhịp 13: 55.670s; lời đọc 6.000s.
- Nhịp 14: 62.720s; lời đọc 5.360s.
- Nhịp 15: 69.030s; lời đọc 4.640s.
- Nhịp 16: 74.420s; lời đọc 2.080s.
- Nhịp 17: 77.650s; lời đọc 4.160s.
- Nhịp 18: 82.410s; lời đọc 2.320s.
- Tổng VO 84.73s.
