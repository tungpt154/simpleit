# Script (vi) — Thư giả của trưởng làng

- **ID:** 2026-028-ds28-thu-gia-truong-lang
- **Series:** Chuyện làng Đình Sinh — tập 28/30 (xem `series/dinh-sinh/bible.md`)
- **Phiên bản:** v2.1
- **Số âm tiết (VO):** ~331 → **Ước lượng:** ~85–90s
- **Ý chính:** Nét chữ bắt chước được; thứ cần là bằng chứng gắn với chính lá thư mà chỉ người giữ khoá mới làm ra — và bằng chứng ấy không giấu nội dung.

## Phương án hook
1. (Hình) Hai lá thư đặt cạnh nhau, nét chữ giống hệt; một thật, một giả. VO: "Hai lá thư, cùng một nét chữ… một lá là giả."
2. "Năm mươi bao gạo ra khỏi kho — bằng một lá thư."
3. "Chú Tào làm đúng lệnh. Chỉ là lệnh không phải của cụ Bá."
**Chọn:** #1 — câu hỏi "lá nào thật?" được trả lời ở nhịp 6–9.

## Kịch bản

| # | Thời điểm | VO (lời đọc) | On-screen (chữ/code) | Visual gợi ý | Nhãn |
|---|---|---|---|---|---|
| 1 | 0–3s | Hai lá thư, cùng một nét chữ… một lá là giả. | **Cùng nét chữ — một lá là giả** | Hai cuộn thư mở song song trên chiếu, nét bút lông giống hệt. | ASSUMPTION |
| 2 | 3–10s | Làng Đình Sinh, năm ấy vẫn chín nghìn người. | Cartouche: **Làng Đình Sinh · 9.000 người** | Cổng kho có người giữ sổ quyền (tập 27); thẻ bài treo ở cửa. | ASSUMPTION |
| 3 | 10–17s | Không vào được kho, người lạ đổi cách. Chú Tào nhận một lá thư: "Cụ Bá lệnh xuất năm mươi bao gạo." | **"Cụ Bá lệnh xuất 50 bao gạo."** | Bóng người lạ không mặt đặt cuộn thư vào hòm thư kho; chú Tào mở thư. | ASSUMPTION |
| 4 | 17–24s | Nét chữ giống hệt. Chú Tào làm theo; năm mươi bao gạo ra khỏi làng. | **50 bao gạo ra khỏi làng** | Xe bò chở gạo khuất sau luỹ tre; chú Tào yên tâm ghi sổ. | ASSUMPTION |
| 5 | 24–31s | Cụ Bá chưa từng viết lá thư ấy. Nhìn chữ, không ai phân biệt được. | **Nhìn chữ — không phân biệt được** | Cụ Bá cầm lá thư, nhíu mày, vuốt râu. | ASSUMPTION |
| 6 | 31–45s | Từ đó, cụ Bá có một con dấu riêng, chỉ cụ giữ. Mẫu dấu treo ở đình, ai cũng đối chiếu. Dấu không khớp mẫu: không làm. Cái giá: dấu thật vẫn có thể bị khắc giả. | **Con dấu: chỉ cụ giữ** · **Mẫu dấu: treo ở đình** | Con dấu đỏ son trong hộp gỗ của cụ; bảng mẫu dấu dưới mái đình; chú Tào cầm thư đối chiếu. | ASSUMPTION |
| 7 | 45–51s | *(tiếng mõ)* Trong hệ thống, con dấu ấy là **digital signature** — chữ ký số. | **DIGITAL SIGNATURE** · chữ ký số | Tờ giấy lật sang mặt sau: lá thư mực chàm với một dải ký hiệu ở cuối. | FACT [S1] |
| 8 | 51–60s | Người ký có một cặp khoá. **Khoá bí mật** để ký — chỉ người ấy giữ, như con dấu của cụ. **Khoá công khai** để kiểm — ai cũng có, nhưng phải chắc đó đúng là khoá của cụ, như mẫu dấu treo ở chính đình làng. | `private key` → ký · `public key` → kiểm · *phải lấy từ nơi tin cậy* | Con dấu thu nhỏ cạnh ô `private key`; bảng mẫu dấu dưới mái đình cạnh ô `public key`, có dấu tích "nguồn tin cậy"; bên cạnh, một "mẫu dấu" lạ do người lạ tự mang tới bị gạch chéo. | FACT [S1][S4] |
| 9 | 60–67s | Chữ ký tính từ chính nội dung thư, thường qua một bản tóm tắt. Kiểm khớp là thư không bị sửa — **integrity** — và đúng người giữ khoá ấy đã ký — **authenticity**. | `hash(thư)` → ký · `integrity` · `authenticity` | Lá thư được "nén" thành một dải mã ngắn, rồi mũi tên tới ô ký. | FACT [S1][S3] |
| 10 | 67–74s | Thuật toán được thiết kế để không có khoá bí mật thì không tạo được chữ ký hợp lệ. Nhưng khoá lộ, kẻ gian ký như thật. | **Được thiết kế để không giả được — không phải tuyệt đối** · khoá lộ = mất hết | Ổ khoá nặng; bên cạnh, một chiếc khoá bị đánh rơi — dấu cảnh báo đỏ. | FACT [S1][S4] |
| 11 | 74–79s | Ký không phải mã hoá. Thư có chữ ký, ai cầm cũng đọc được. Muốn giấu, phải mã hoá. | **Ký ≠ mã hoá** · ký không giấu nội dung | Lá thư có chữ ký nằm mở, chữ đọc rõ; bên cạnh, lá thư khác bị phủ mực (mã hoá). | FACT [S2][S3] |
| 12 | 79–86s | Khác với làng ở chỗ: con dấu in lên tờ nào cũng y hệt, chẳng gắn gì với chữ. Chữ ký số thì gắn với nội dung: sửa một chữ là không còn khớp. | **Khác với làng:** dấu không gắn với chữ — chữ ký số thì có | Một con dấu đóng lên ba tờ khác nhau, in y hệt; rồi lá thư số bị sửa một chữ, dải chữ ký chuyển đỏ "không khớp". | FACT [S1][S4] |
| 13 | 86–91s | Nét chữ thì bắt chước được. Thứ cần là bằng chứng mà không giữ khoá thì không làm giả nổi. | Cartouche đỏ son: *"Nét chữ thì bắt chước được. Thứ cần là bằng chứng mà không giữ khoá thì không làm giả nổi."* | Quay về mặt trước: chú Tào đối chiếu thư dưới mái đình; con dấu đỏ góc tranh. | OPINION (câu kết của series, đúng về kỹ thuật) |
| 14 | 91–94s | Nhưng rồi… làng đông, chuyện lạ xảy ra mà không ai biết từ đâu. | **Tập sau:** Làng ốm mà không ai biết | Chợ sáng vắng lạ, quầy hàng chậm; mọi người nhìn nhau ngơ ngác. | ASSUMPTION |

Nhãn: `FACT [S#]` · `OPINION` · `EXPERIENCE` · `ASSUMPTION` (hư cấu / minh hoạ)

## Code trên màn hình
Không có code chạy được. `hash(thư)` ở nhịp 9 là **ký hiệu minh hoạ (pseudo-code)**, không phải API. Thuật ngữ trên màn hình: `digital signature`, `private key`, `public key`, `hash`, `integrity`, `authenticity`.

## Takeaway (1 câu)
Chữ ký số chứng minh lá thư đúng của người ký và chưa bị sửa, vì nó được tính từ chính nội dung bằng khoá chỉ người ký giữ — nhưng nó không giấu nội dung; muốn giấu thì phải mã hoá.

## Ghi chú cho fact-checker
- Nội dung bảo mật: chỉ phòng thủ. Không mô tả cách giả nét chữ, khắc dấu hay giả chữ ký; người lạ không mặt, không gắn vùng miền/nhóm người.
- ⚠ Ký ≠ mã hoá (nhịp 11): S2 (SP 800-63-4: "not confidentiality or replay attack protection"; NISTIR 8011: "but not confidentiality protection"); S3 §3.1: confidentiality đạt được bằng encryption.
- ⚠ Chống giả mạo (nhịp 10, v2): dựa trên FIPS 186-5 §3 (S1: "The approved digital signature algorithms are designed to prevent an adversary who does not know the signatory's private key from generating a valid signature… signatures are designed so that they cannot be forged") và SP 800-175B (S4: "If an adversary does not know the private key, the adversary cannot generate a valid signature"). Chữ "được thiết kế để" và on-screen "không phải tuyệt đối" giữ sắc thái: đây là tính chất thiết kế của thuật toán được chuẩn hoá, phụ thuộc triển khai đúng (S1 Qualifications: "conformance to this standard does not ensure that a particular implementation is secure"). Khoá lộ → S1 ("security… is dependent on maintaining the secrecy of the signatory's private keys"). v1 dùng "bất khả thi về tính toán" — câu nguồn của cụm đó chỉ nói về việc suy khoá bí mật từ khoá công khai, nên đã bỏ.
- ⚠ Khoá công khai phải đúng của người ký (nhịp 8, v2 — sửa lỗi major của fact-check): S1 §3: "a verifier requires assurance that the signatory is the actual owner of the public/private key pair… This assurance can only be provided if the owner's identity and public key are bound together, such as in a certificate"; "If a verifier does not obtain assurance… the problem of forging a signature is reduced to the problem of falsely claiming an identity." Ở làng: mẫu dấu phải là mẫu treo ở chính đình làng (nguồn tin cậy), không phải mẫu do người mang thư tự đưa. Không nêu tên PKI/certificate trong VO để giữ số thuật ngữ.
- Nhịp 9: "bản tóm tắt" = message digest. S1 nói hash "is often used" (và EdDSA không hash trước khi đưa vào thuật toán) — v2 nói "thường qua một bản tóm tắt". "Đúng người giữ khoá ấy đã ký" (v2) thay "đúng người ký" để khớp ý S1 §3: kiểm khớp chỉ chứng minh người giữ khoá bí mật tương ứng đã ký. "Kiểm khớp nghĩa là thư không bị sửa" là đơn giản hoá của S3 ("detect (with a high probability)… modifications").
- Nhịp 12 (Khác với làng): con dấu vật lý không gắn với nội dung — đây là chỗ ẩn dụ gãy, nói rõ theo yêu cầu. S4 (SP 800-175B) nói đúng điều này về chữ ký dạng ảnh: "Digitized signatures can be forged or duplicated, and can be appended to other electronic data"; còn chữ ký số "are computed on each message… Even small changes to the message will result in a different signature."
- Outline ghi cái giá "dấu thật vẫn có thể bị khắc giả — chỗ phần mềm làm tốt hơn". Script giữ cái giá ở nhịp 6 nhưng **không** nói phần mềm "không thể bị giả": nhịp 10 nói rõ khoá lộ thì ký giả như thật. Đây là chỉnh nhỏ về sắc thái, không đổi ý outline.
- Câu kết đổi nhẹ từ outline ("…bằng chứng mà kẻ gian không làm giả được") thành "…mà không giữ khoá thì không làm giả nổi" để tránh tuyệt đối hoá và gắn với khoá bí mật.
- Non-repudiation (S1) không nói trong video để giữ ≤ 2–4 khái niệm.

## Lịch sử sửa
- **v2 (2026-10-26)** — theo `fact-check.md` (v1, gate failed):
  - #7 (**major**): nhịp 8 thêm "nhưng phải chắc đó đúng là khoá của cụ, như mẫu dấu treo ở chính đình làng"; on-screen thêm *phải lấy từ nơi tin cậy*; nhịp 9 đổi "đúng người ký" → "đúng người giữ khoá ấy đã ký". Nguồn: FIPS 186-5 §3 (S1), đã thêm vào `research/sources.md`.
  - #5 (minor): "Mỗi người có một cặp khoá" → "Người ký có một cặp khoá".
  - #9 (minor): nhịp 10 bỏ "bất khả thi về tính toán"; dựa vào FIPS 186-5 §3 ("signatures are designed so that they cannot be forged") và SP 800-175B ("If an adversary does not know the private key, the adversary cannot generate a valid signature"); on-screen giữ "không phải tuyệt đối". Bỏ mục "Không tìm được nguồn" trong `sources.md`.
  - Nhịp 9: "thường qua một bản tóm tắt" (S1: hash "is often used"; EdDSA không hash trước).
  - Nhịp 12: thêm nguồn S4 (digitized signature "can be appended to other electronic data").
  - Cắt vài chữ ở nhịp 2, 4, 5, 6, 12 để giữ VO ≤ ~330.
- **v2.1 (2026-10-29)** — nhịp 7: "Trong phần mềm" → "Trong hệ thống" theo bible §5 (câu dẫn cố định). Chỉ đổi cách dẫn, không đổi khẳng định kỹ thuật. Tạo lại VO (thêm nhịp outro).
