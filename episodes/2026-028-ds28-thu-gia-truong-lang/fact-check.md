# Fact-check — 2026-028-ds28-thu-gia-truong-lang

- **Script đã kiểm:** script.vi.md (v1)
- **Người/agent kiểm:** fact-checker (độc lập)
- **Ngày:** 2026-10-26
- **Kết quả:** failed (1 major)

Phương pháp: tải lại S1 (FIPS 186-5 PDF), S2 (NIST CSRC Glossary — digital signature), S3 (SP 800-57 Pt1 Rev5 PDF), S4 (SP 800-175B Rev1 PDF); pdftotext và so khớp nguyên văn. Tất cả câu trích trong `research/sources.md` đều có trong nguồn. Đọc thêm FIPS 186-5 §3 "General Discussion" (ngoài phần researcher trích) — chính đoạn này dẫn tới lỗi major #7.

## Khẳng định

| # | Khẳng định (nguyên văn) | Vị trí | Loại | Nguồn | Verdict | Mức độ | Đề xuất |
|---|---|---|---|---|---|---|---|
| 1 | "Hai lá thư, cùng một nét chữ… một lá là giả." | Hook | ASSUMPTION | — | Nhịp 3–5 chứng minh | — | — |
| 2 | 9.000 người; kho có sổ quyền; người lạ gửi thư "Cụ Bá lệnh xuất 50 bao gạo", nét chữ giống hệt; chú Tào làm theo | Nhịp 2–5 | ASSUMPTION | — | Hư cấu; không mô tả cách giả chữ | — | — |
| 3 | Con dấu riêng chỉ cụ giữ; mẫu dấu treo ở đình để đối chiếu; không khớp thì không làm; cái giá: dấu thật vẫn có thể bị khắc giả | Nhịp 6 | ASSUMPTION | — | Có cái giá; ánh xạ dấu ↔ private key, mẫu dấu treo ở đình ↔ public key **phân phối qua kênh tin cậy** — đúng, nhưng phần Engineering không nói ra ý "kênh tin cậy" (xem #7) | — | — |
| 4 | Digital signature — chữ ký số | Nhịp 7 | FACT | S1 | verified; khớp glossary "chữ ký số" | — | — |
| 5 | "Mỗi người có một cặp khoá." | Nhịp 8 | FACT | S1, S4 | partially — chỉ **người ký** cần cặp khoá (S4: "the entity who 'owns' the key pair"); "mỗi người" dễ hiểu là ai cũng phải có | minor | "Người ký có một cặp khoá." |
| 6 | Khoá bí mật để ký, chỉ người ấy giữ; khoá công khai để kiểm, ai cũng có | Nhịp 8 | FACT | S1, S4 | verified (S1: "Public keys may be known by the public; private keys must be kept secret. Anyone can verify…") | — | — |
| 7 | "Kiểm khớp nghĩa là thư không bị sửa — integrity — và **đúng người ký** — authenticity." (kết hợp với "khoá công khai… ai cũng có") | Nhịp 8–9 | FACT | S1, S3 | partially — **gây hiểu lầm**. FIPS 186-5 §3: verifier "requires assurance that the signatory is the actual owner of the public/private key pair… This assurance can only be provided if the owner's identity and public key are bound together, such as in a certificate"; và "If a verifier does not obtain assurance… the problem of forging a signature is reduced to the problem of falsely claiming an identity." Kiểm khớp chỉ chứng minh "người giữ khoá bí mật **tương ứng với khoá công khai này** đã ký". Video không nói phải chắc khoá công khai đúng là của cụ Bá → người xem dễ hiểu sai rằng kẻ gian không thể đưa kèm "khoá công khai" của chính hắn rồi xưng là cụ Bá — đúng loại tấn công mà chuyện làng (tập 27: xưng "cháu cụ Bá") vừa dạy cách phòng | **major** | Nhịp 8 VO: "**Khoá công khai** để kiểm — ai cũng có, nhưng phải chắc đó đúng là khoá của cụ, như mẫu dấu treo ở chính đình làng." Nhịp 9 giữ nguyên, hoặc: "…và đúng người giữ khoá ấy đã ký — **authenticity**." On-screen nhịp 8 thêm: `public key` → kiểm · *phải lấy từ nơi tin cậy*. Bổ sung FIPS 186-5 §3 (General Discussion) vào sources.md |
| 8 | Chữ ký tính từ bản tóm tắt của nội dung thư; on-screen `hash(thư)` → ký (pseudo-code) | Nhịp 9 | FACT | S1 | verified ở mức "thường" (S1: "A hash function is often used… message digest"; EdDSA không hash trước — script không nói "luôn"; `hash(thư)` đã ghi là pseudo-code) | — | — |
| 9 | "Không có khoá bí mật thì không ký được: suy nó từ khoá công khai là bất khả thi về tính toán." | Nhịp 10 | FACT | S1, S3 | partially — "bất khả thi về tính toán" có nguyên văn trong S3 Glossary nhưng **chỉ cho việc suy khoá bí mật từ khoá công khai**. Dấu hai chấm biến nó thành *lý do* của "không ký được", trong khi chống giả chữ ký là một tính chất mạnh hơn (không suy ra được khoá vẫn chưa đủ để không giả được chữ ký). Câu đúng cho vế đầu có sẵn trong FIPS 186-5 §3: "The approved digital signature algorithms are designed to prevent an adversary who does not know the signatory's private key from generating a valid signature… signatures are designed so that they cannot be forged"; SP 800-175B: "If an adversary does not know the private key, the adversary cannot generate a valid signature". Ghi chú "Không tìm được nguồn" trong sources.md vì vậy không chính xác — nguồn hạng A có tồn tại | minor | "Thuật toán được thiết kế để ai không có khoá bí mật thì không tạo được chữ ký hợp lệ — và từ khoá công khai, suy ra khoá bí mật là bất khả thi về tính toán. Nhưng khoá lộ, kẻ gian ký như thật." Giữ on-screen "≠ tuyệt đối". Thêm câu FIPS 186-5 §3 vào sources.md (S1) |
| 10 | "Nhưng khoá lộ, kẻ gian ký như thật." | Nhịp 10 | FACT | S1 | verified ("dependent on maintaining the secrecy of the signatory's private keys") | — | — |
| 11 | Ký không phải mã hoá; thư có chữ ký ai cũng đọc được; muốn giấu phải mã hoá | Nhịp 11 | FACT | S2, S3 | verified (S2: "not confidentiality or replay attack protection" / "but not confidentiality protection"; S3 §3.1: "Confidentiality can be obtained using encryption") | — | — |
| 12 | Khác với làng: dấu in tờ nào cũng y hệt, không dính tới chữ; chữ ký số tính từ nội dung, sửa một chữ thì không khớp | Nhịp 12 | FACT | S1, S3 (+S4) | verified (S4 SP 800-175B: "Digitized signatures can be forged or duplicated, and can be appended to other electronic data… Digital signatures, however, are computed on each message… Even small changes to the message will result in a different signature"; S3 §3.2 "detect (with a high probability)") | — | — |
| 13 | "Nét chữ thì bắt chước được. Thứ cần là bằng chứng mà không giữ khoá thì không làm giả nổi." | Câu kết | OPINION | — | Đúng về kỹ thuật (FIPS 186-5 "designed so that they cannot be forged"); không tuyệt đối hoá | — | — |
| 14 | "Nhưng rồi… làng đông, chuyện lạ xảy ra mà không ai biết từ đâu." | Teaser | ASSUMPTION | — | Khớp outline tập 29 | — | — |

## Ẩn dụ (con dấu)
- Điểm tốt: chỗ gãy lớn nhất của ẩn dụ con dấu (dấu không gắn với nội dung, có thể "bê" sang tờ khác) đã được nói thẳng ở nhịp "Khác với làng" — đúng y mô tả "digitized signature" của SP 800-175B. Ký ≠ mã hoá được nói rõ cả bằng lời và hình (thư có chữ ký nằm mở, đọc rõ). Không còn ngụ ý "chữ ký số giấu nội dung".
- Điểm hở: chi tiết "mẫu dấu treo **ở đình**" chính là ẩn dụ đúng cho việc phân phối khoá công khai qua kênh tin cậy, nhưng lời phần Engineering bỏ mất ý này (#7). Một câu là sửa được.
- "Computationally infeasible": nguồn NIST được trích chỉ hỗ trợ cho việc suy khoá; nên dựa vế "không giả được chữ ký" vào FIPS 186-5 §3 (#9).

## Code
- Không có code chạy được; `hash(thư)` đã ghi rõ là pseudo-code. Đạt.

## Hook & tiêu đề
- Được nội dung chứng minh: có. Không clickbait, không gây sợ hãi vô căn cứ.

## Bảo mật, PII, ẩn danh
- [x] Không có thông tin nhạy cảm / PII
- [x] Checklist ẩn danh — không áp dụng
- [x] Checklist bảo mật (SEC): có phần phòng thủ (chữ ký số, giữ kín khoá); không mô tả cách giả chữ/khắc dấu/giả chữ ký; không exploit; không CVE
- [x] Kẻ gian là "người lạ" không mặt, không gắn vùng miền/nhóm người (bible §3)
- Cụ Bá, chú Tào đúng bible; "con dấu của trưởng làng ↔ chữ ký số" khớp bible §4. Không có tục ngữ bịa.

## Tổng kết
- Blocker: 0 · Major: 1 · Minor: 2
- Gate: **failed** — sửa #7 (và nên sửa #5, #9) rồi gửi lại fact-check.

## Re-check (v2) — 2026-10-26

- **Script đã kiểm:** script.vi.md (v2) · VO 331 từ · timeline kết thúc **94s**.
- Phương pháp: tải PDF FIPS 186-5 và SP 800-175B Rev. 1 từ nvlpubs.nist.gov, trích bằng pdftotext, tìm nguyên văn. Đã kiểm: FIPS 186-5 §3 "The approved digital signature algorithms are designed to prevent an adversary who does not know the signatory’s private key from generating a valid signature as the signatory on a different message. In other words, signatures are designed so that they cannot be forged."; "a verifier requires assurance that the signatory is the actual owner of the public/private key pair… This assurance can only be provided if the owner’s identity and public key are bound together, such as in a certificate…"; "If a verifier does not obtain assurance… the problem of forging a signature is reduced to the problem of falsely claiming an identity."; "The public key need not be kept secret, but its integrity must be maintained."; chú thích EdDSA "not hashed before…". SP 800-175B: "Digitized signatures can be forged or duplicated, and can be appended to other electronic data…"; "Even small changes to the message will result in a different signature. If an adversary does not know the private key, the adversary cannot generate a valid signature". **Tất cả có thật, đúng nguyên văn và ngữ cảnh.**

| Lỗi vòng 1 | Trạng thái | Ghi chú |
|---|---|---|
| #7 thiếu ý "khoá công khai phải đúng của người ký" (**major**) | resolved | Nhịp 8: "Khoá công khai để kiểm — ai cũng có, nhưng phải chắc đó đúng là khoá của cụ, như mẫu dấu treo ở chính đình làng"; on-screen *phải lấy từ nơi tin cậy*; visual gạch chéo "mẫu dấu lạ do người lạ tự mang tới". Nhịp 9 "đúng người giữ khoá ấy đã ký". Khớp FIPS 186-5 §3 (ownership/binding). Không nêu PKI/certificate — chấp nhận ở mức beginner. |
| #5 "Mỗi người có một cặp khoá" (minor) | resolved | "Người ký có một cặp khoá." |
| #9 "bất khả thi về tính toán" dùng sai chỗ (minor) | resolved | Nhịp 10: "Thuật toán được thiết kế để không có khoá bí mật thì không tạo được chữ ký hợp lệ" — khớp đúng chữ "designed to prevent… cannot be forged" của FIPS 186-5 §3; on-screen "không phải tuyệt đối" giữ sắc thái (FIPS: conformance không bảo đảm mọi triển khai an toàn). sources.md đã bỏ mục "không tìm được nguồn". |

**Thay đổi khác:** nhịp 9 "thường qua một bản tóm tắt" đúng (FIPS: hash "is often used"; EdDSA không hash trước). Nhịp 12 thêm S4 — đúng nguyên văn.

### Lỗi mới

| # | Vị trí | Vấn đề | Mức độ | Đề xuất sửa |
|---|---|---|---|---|
| N1 | Timeline | Kết thúc 94s, vượt ~90s (VO 331 từ sát trần). | minor | Cắt nhịp 2 còn 3–7s (chỉ câu mốc), dồn các nhịp sau sớm 3s; hoặc rút nhịp 5 VO còn "Cụ Bá chưa từng viết lá thư ấy." (ý "nhìn chữ không phân biệt được" đã có ở hook và on-screen). |

**Bảo mật (§9):** chỉ phòng thủ; không mô tả cách giả chữ ký/khắc dấu/đánh cắp khoá. Người lạ không mặt.

**Nhất quán:** sổ quyền, thẻ bài tập 27 xuất hiện đúng; "con dấu của trưởng làng ↔ chữ ký số" đúng bible §4; teaser dẫn đúng tập 29.

**Verdict:** **passed** — 0 blocker · 0 major · 1 minor mới (thời lượng).

## Changelog script v2.1 — 2026-10-29
- Script v2.1: nhịp 7 "Trong phần mềm" → "Trong hệ thống" (câu dẫn cố định, bible §5). Chỉ đổi cụm cố định, không đổi khẳng định kỹ thuật; `gates.fact_check` giữ `passed`.
