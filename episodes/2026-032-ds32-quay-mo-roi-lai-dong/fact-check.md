# Fact-check — 2026-032-ds32-quay-mo-roi-lai-dong

- **Script đã kiểm gần nhất:** script.vi.md v3 (2026-11-03, concept xóm); các vòng trước lưu bên dưới.
- **Người/agent kiểm:** fact-checker (độc lập)
- **Ngày kiểm gần nhất:** 2026-11-03
- **Kết quả hiện tại:** passed — re-check v3: 0 blocker · 0 major · 0 minor chặn sản xuất.

Phương pháp: tự tải lại mọi nguồn, không dựa vào phần tóm tắt của researcher, rồi so khớp nguyên văn từng câu trích trong `research/sources.md`.
- S1 NIST SP 800-204: tải PDF gốc, chạy `pdftotext`, grep nguyên văn. Trang CSRC: "Date Published: August 2019", không thấy ghi chú bị thay thế (superseded) hay rút lại (withdrawn).
- S2–S4 (RFC 6763, 9664, 9665): bản `.txt` từ rfc-editor.org. RFC 9664/9665 đều là Standards Track, June 2025. Đã đọc ngữ cảnh quanh "We have not established trust" (FCFS Naming, SIG(0)), quanh "relying on whatever service is advertised to provide authentication as a part of its protocol", và quanh "The function of Lease times and the function of TTLs are completely different".
- S5–S7: file markdown nguồn trong `kubernetes/website` (nhánh `main`). Các câu trích đều có. Vài câu bị xuống dòng hoặc chèn `glossary_tooltip` nhưng nội dung khớp.
- S9, S10: markdown gốc của wiki Eureka. S12: `LeaseInfo.java` có `DEFAULT_LEASE_RENEWAL_INTERVAL = 30`, `DEFAULT_LEASE_DURATION = 90`.
- S13 Spring Cloud Netflix và S14–S18 Consul: tải HTML bằng curl, bóc text, khớp nguyên văn.
- **S20, S21** (research ghi là đọc qua công cụ có tóm tắt): đã tự tải lại HTML gốc. Bốn câu trích của S20 có nguyên văn, `ms.date` = 2021-11-19. Các câu trích của S21 cũng có nguyên văn ("service instances register themselves", "must be highly available", "critical system component", "couples the client to the Service Registry", "More network hops are required than when using Client Side Discovery"). Giữ hạng **B** cho cả hai: S20 là sách hướng dẫn kiến trúc chung, S21 là trang mẫu thiết kế của tác giả sách. Script không gắn nhãn S19–S21 cho câu nào.

## Khẳng định

| # | Khẳng định (nguyên văn) | Vị trí | Loại | Nguồn | Verdict | Mức độ | Đề xuất |
|---|---|---|---|---|---|---|---|
| 1 | "Trang sổ ghi quầy này đang mở. Quầy đã đóng từ hôm qua." | Hook (VO + on-screen) | ASSUMPTION | — | Nhịp 4–5 chứng minh hook. Không clickbait. | — | Xem #M5 (hình trang ghi) |
| 2 | Làng có năm xóm; xóm Gốm tự giữ trang ghi chỗ quầy, chép tay; 3 quầy cả tháng mới đổi; 20 quầy sáng mở chiều đóng, chép không kịp | Nhịp 2–4 | ASSUMPTION | — | Hư cấu. Khớp outline-s2 hàng 31–32 và season-2 §3 (xóm Gốm "quầy mở/đóng theo mẻ"). Vấn đề được kể là nguồn gốc chép không kịp, không phải bản chép bị cache (TTL), nên đúng với ví dụ "laptop rời Wi-Fi" của RFC 9664 §1 [S3]. | — | — |
| 3 | Thư tới quầy đã đóng; quầy mới mở thì không ai biết | Nhịp 5 | ASSUMPTION | — | Hư cấu. Đúng hai mặt của danh sách tĩnh (S2: "stale and out-of-date the moment it's displayed"). | — | — |
| 4 | Lệ mới: mở thì tự báo đầu mối; mỗi khắc nhắn "vẫn mở"; dọn hàng thì xin gạch tên; im quá lâu thì bị gạch ngang; người đưa tin hỏi đầu mối trước | Nhịp 6 | ASSUMPTION | (ánh xạ: S3, S4, S9) | Ánh xạ đúng: self-registration (S9 "Register"), gia hạn (S9 "Renew", S3 Refresh), huỷ đăng ký khi tắt có trật tự (S9 "Cancel"), hết hạn thì không trả về nữa (S3 §7 "MUST NOT return … MAY delete"), client-side (S1). "Một khắc" chỉ là nhịp truyện, phần Engineering không có con số nào. Phần truyện bỏ "(hoặc có người khác báo thay)" của outline. Chấp nhận được vì nhịp 9 đã bù. | — | — |
| 5 | Cái giá: đầu mối ốm là không ai tìm được quầy; quầy sập lò, danh sách vẫn ghi mở một lúc | Nhịp 7 | ASSUMPTION | (ánh xạ: S1, S9, S17) | Ánh xạ đúng: S1 "single point of failure", S9 "may take up to 2 mins". "Không ai tìm được" mạnh hơn hệ thống có cache phía client (S10), nhưng đây là truyện và nhịp 11 không tuyệt đối hoá. Chấp nhận. | — | — |
| 6 | "service discovery: tìm xem dịch vụ đang chạy ở những đâu, ngay lúc cần. Danh sách ấy là service registry." · on-screen `service registry` = danh sách chỗ các máy đang chạy | Nhịp 8 | FACT | S1, S5 | verified. S1: "services could be frequently added or removed and dynamically assigned to any network location … service discovery mechanism, which is typically implemented using the service registry". S5: "can create and destroy Pods dynamically". "Máy" = instance là quy ước sẵn có của series (ds02, glossary). | — | — |
| 7 | "Máy tự báo khi mở là self-registration, hoặc có bên khác đăng ký thay. Rồi gửi heartbeat định kỳ để gia hạn; im quá hạn thì bị gạch." · on-screen `third-party registration`, `heartbeat` = nhắn định kỳ để gia hạn, tắt có trật tự → tự gỡ ngay | Nhịp 9 | FACT | S1, S3, S4, S6, S9, S16 | **partially.** Từng ý đều có nguồn: S9 "register… renew the lease by sending heartbeats… removes the instance"; S3 Refresh/§7; S4 lease bị gỡ nếu không gia hạn; S6 control plane quản lý EndpointSlice; S1 third-party registration; S9 "cancel request… on shutdown". Vấn đề nằm ở thứ tự câu: "…hoặc có bên khác đăng ký thay. **Rồi** gửi heartbeat…" khiến người nghe hiểu là cả kiểu bên thứ ba cũng do máy gửi heartbeat để gia hạn. Thực tế ở kiểu bên thứ ba (Kubernetes, S6/S7), bên đăng ký tự kiểm (readiness probe) chứ máy không gia hạn lease với registry. Ghi chú cho fact-checker của chính script cũng nói "video không ngụ ý kiểu này cũng gửi heartbeat", nhưng câu VO hiện tại ngụ ý đúng điều đó. | minor | Đổi thứ tự để heartbeat gắn với self-registration. Ví dụ VO: "Máy tự báo khi mở là **self-registration**, rồi gửi **heartbeat** định kỳ để gia hạn; im quá hạn thì bị gạch. Cũng có thể có bên khác đăng ký và theo dõi thay." On-screen: đặt `third-party registration` thành dòng riêng, sau dòng `heartbeat`. Số âm tiết gần như không đổi. |
| 8 | "Bên gọi tự hỏi danh sách rồi chọn máy: client-side. Hay gửi tới một bộ định tuyến đứng giữa, nó hỏi thay: server-side." | Nhịp 10 | FACT | S1, S5, S9 | verified. S1: client-side "queries the service registry… contacts the target service directly"; dedicated router "queries the service registry… and forwards that request". S5: "place a network port or load balancer in between". S9/S10: client giữ bản chép và tự chọn (round-robin). Không gộp registry với load balancer. | — | — |
| 9 | "Cái giá: registry thành chỗ phải luôn sống, cần dự phòng. Danh sách có thể trễ một lúc." · on-screen: còn máy đã chết, chưa có máy vừa mở | Nhịp 11 | FACT | S1, S9, S17, S18 | verified. S1: "single point of failure", "ensure its availability and resilience", và registry phân tán thì "data inconsistency" trong ngắn hạn. S18: mất quorum là cụm ngừng hoạt động. S9: thay đổi "may take up to 2 mins" mới tới mọi client, áp dụng cho cả đăng ký lẫn gỡ. S17: "may occasionally return a stale result". "Phải luôn sống" là một yêu cầu thiết kế (S20/S21, hạng B: "must be highly available"), không khẳng định registry sập thì cả hệ thống sập ngay. Đạt bible §7.4. | — | — |
| 10 | "Danh sách chỉ nói máy ở đâu, không chứng minh bên trả lời là thật. Người gọi phải tự kiểm khi kết nối." | Nhịp 12 | FACT | S4, S1 | verified (ở mức đủ dùng). S4 §1 (FCFS Naming): "'authenticate' here just means that we can tell that an update came from the same source as the original registration. We have not established trust", và "relying on whatever service is advertised to provide authentication as a part of its protocol rather than in the service advertisement". S1 §3.2.2: các mối đe doạ "Registering malicious nodes… redirecting communication to them", "redirection to malicious services". Câu này **không** nói registry không kiểm ai đăng ký, nên không mâu thuẫn S1 ("validation checks to ensure that only legitimate services are performing the registration"). Tuy vậy, chữ "**phải**" là một khuyến nghị chung, còn S4 nói trong ngữ cảnh SRP/mDNS. Nguồn A trực tiếp hơn có trong chính S1 nhưng chưa được ghi vào `sources.md`: "Service to Service communication should take place after mutual authentication and be encrypted (e.g., using mutual TLS (mTLS) protocol)". | minor | Bổ sung nguyên văn trên vào cột "Hỗ trợ khẳng định" của S1 trong `sources.md` (K6). Giữ nhãn FACT [S4][S1]. Không cần sửa VO. |
| 11 | "Khác với làng ở chỗ: máy có thể vẫn nhắn 'vẫn mở' đều đặn mà không phục vụ được ai. Muốn biết làm được việc không, phải kiểm riêng." · on-screen `heartbeat` ≠ `health check` | Nhịp 13 (KV) | FACT | S13, S1, S7 | verified. S13: "By default, Eureka uses the client heartbeat to determine if a client is up… Eureka always announces that the application is in 'UP' state". S1: "running but unable to handle requests". S7: readiness probe là phép kiểm riêng, hỏng thì bị bỏ khỏi EndpointSlice. Script dùng "có thể", không dùng "luôn", nên không sai với các hệ thống gửi kèm kết quả tự kiểm (Spring `healthcheck.enabled`, Consul TTL check). Nhịp KV có nguồn hạng A, đạt season-2 §2.1. | — | — |
| 12 | "Quầy đổi từng ngày thì danh sách không chép tay được. Mở thì báo, im lâu thì gạch." | Câu kết | OPINION (câu của series) | (S2, S1, S3) | Đúng về kỹ thuật: danh sách tĩnh cũ ngay khi hiện ra (S2), cần đăng ký động (S1). "Mở thì báo" không có chủ ngữ, nên đúng cho cả tự đăng ký lẫn bên thứ ba báo thay. "Im lâu thì gạch" khớp cả hết hạn lease (S3) lẫn readiness probe hỏng (S7, máy không trả lời phép kiểm). **Không** ngụ ý tự đăng ký là cách duy nhất hay tốt nhất. Đạt yêu cầu. | — | Xem #M3 (dòng "Ý chính" ngoài video) |
| 13 | "Nhưng rồi… có kẻ đứng đúng chỗ quầy vừa đóng, xưng là quầy xóm Gốm." · on-screen "Tập sau: Thư đi qua nhiều tay" | Teaser | ASSUMPTION | — | Khớp outline-s2 hàng 32 (teaser) và hàng 33 (tên tập). Chỉ có trong truyện, không mô tả cách tấn công, phần Engineering không nhắc kiểu tấn công này (không có nguồn A/B, đúng ghi chú sau research). | — | — |
| 14 | Thuật ngữ trên màn hình: `service discovery`, `service registry`, `self-registration`, `third-party registration`, `heartbeat`, `client-side discovery`, `server-side discovery`, `health check` | On-screen | FACT | S1, S9, S21 (B) | verified. Tên gọi đúng với S1 ("third-party registration pattern", "self-registration", "client-side/server-side discovery pattern"), S9 ("heartbeats") và S21. | — | — |
| 15 | Metadata: "314 từ trong cột VO… lệnh trong bible §6 ra 316" · ước lượng ~88s + outro ~3s | Đầu script | — | — | **Không khớp.** Chạy lại đúng lệnh bible §6 (`awk -F'|' '/^\| [0-9]/{print $4}' script.vi.md \| wc -w`) ra **329**. Tách theo khoảng trắng ra 319, bỏ `*(tiếng mõ)*` còn **317**. Cộng phần đọc dài của ~8 thuật ngữ tiếng Anh thì ra khoảng **~335 âm tiết**, vượt nhẹ trần ~330. Timeline kết thúc ở 88s, tính cả outro là 91s. | minor | Sửa số trong metadata. Đọc thử TTS bấm giờ. Nếu VO vượt 90s (chưa tính outro), cắt bớt ở nhịp 6 (38 từ, dài nhất), ví dụ bỏ "Người đưa tin hỏi đầu mối trước" khỏi VO, để lại hình người đưa tin dừng ở bàn đầu mối. |

## Kiểm từng ⚠ (outline-s2 hàng 32 + "Ghi chú cho người viết"; season-2 §2.4)

| ⚠ | Kết quả | Căn cứ |
|---|---|---|
| Có tên trong danh sách không chứng minh bên trả lời là thật; người gọi phải tự xác thực khi kết nối | **Đạt** (nhịp 12) | S4 "We have not established trust"; S1 mối đe doạ + khuyến nghị mutual authentication (đề xuất bổ sung trích dẫn, #10) |
| Registry vẫn nên kiểm ai được đăng ký | **Đạt.** Video không nói ngược lại. Nhịp 12 chỉ nói về phía người gọi, không ngụ ý registry không cần kiểm. | S1 "validation checks to ensure that only legitimate services are performing the registration" |
| TTL ≠ lease | **Đạt về lời và chữ.** Không câu VO hay on-screen nào nhắc TTL hoặc "dùng đến ngày…". "Im quá hạn → bị gạch" là việc của người giữ danh sách (lease). Rủi ro còn lại nằm ở **hình**: nhịp 1–2 dùng lại "trang ghi chỗ quầy" của ds31, mà ở ds31 trang này có dòng "dùng đến ngày…" (TTL). Xem #M5. | S4 "The function of Lease times and the function of TTLs are completely different… its sole purpose is to determine when the authoritative DNS server will delete stale records" |
| "Vẫn nhắn vẫn mở" ≠ phục vụ được | **Đạt** (nhịp 13, dùng "có thể") | S13, S1, S7 |
| Ghi chú sau research: thêm đăng ký bên thứ ba | **Đạt một phần.** Có trên màn hình và trong VO, nhưng câu heartbeat bị gắn sang kiểu bên thứ ba (#7) | S1, S6 |
| Ghi chú sau research: đóng có trật tự thì tự huỷ; "gạch" = đánh dấu rồi mới xoá | **Đạt** ("dọn hàng thì xin gạch tên"; on-screen "tắt có trật tự → tự gỡ ngay"; hình gạch ngang vẫn đọc được) | S9 Cancel; S3 §7; S16 |
| Không có con số heartbeat chung | **Đạt.** Không có số nào trên video. Eureka 30 s/90 s chỉ nằm trong ghi chú. | S9, S12, S3, S4 |
| ds31 ⚠ liên quan (không ngụ ý DNS không xử lý được thay đổi nhanh) | **Đạt.** Câu kết nói "không chép tay được", tức danh sách tĩnh, không nói gì về DNS. RFC 9664/9665 chính là cách đăng ký động dựa trên DNS. | S3, S4 |

## Nguồn hạng A cho từng giải pháp (season-2 §2.1)

| Giải pháp / nhịp | Nguồn A |
|---|---|
| Service discovery + registry (nhịp 8) | S1, S5 |
| Self-registration / third-party registration (nhịp 9) | S1, S4, S6, S9 |
| Heartbeat/lease, hết hạn thì bị gạch, huỷ khi tắt (nhịp 9) | S3, S4, S9, S12, S16 |
| Client-side / server-side (nhịp 10) | S1, S5 |
| Cái giá: dự phòng, trễ (nhịp 11) | S1, S9, S17, S18 |
| Danh sách ≠ danh tính (nhịp 12) | S4, S1 |
| "Khác với làng" (nhịp 13) | S13, S1, S7 |

Mọi nhãn FACT chỉ dùng nguồn hạng A. Đạt.

## Lỗi minor ngoài bảng

| # | Vị trí | Vấn đề | Mức độ | Đề xuất |
|---|---|---|---|---|
| M3 | `script.vi.md` dòng "Ý chính" (đầu file) và `brief.md` "Ý chính" | Hai dòng này không lên video, nhưng publisher-prep có thể chép vào caption. Script ghi "danh sách quầy phải lấy tin từ chính chỗ quầy", brief ghi "danh sách phải do chính chúng tự đăng ký". Cả hai ngụ ý tự đăng ký là cách duy nhất, trái với ghi chú sau research (NIST khuyên đăng ký bên thứ ba) và trái với câu kết đã sửa. | minor | Viết lại theo Takeaway, vốn đã đúng: "…máy tự đăng ký (hoặc được bên khác đăng ký thay), gia hạn định kỳ, im quá hạn thì bị gạch…". |
| M5 | Nhịp 1–2, cột Visual | Hình "trang ghi chỗ quầy đã quen từ ds31" ở ds31 có kèm dòng "dùng đến ngày…" (TTL, outline-s2 hàng 31). Nếu storyboard dùng lại nguyên hình, người xem sẽ thấy thời hạn TTL ngay cạnh chuyện "im quá hạn thì bị gạch" (lease). Đây đúng là chỗ ⚠ TTL ≠ lease dễ bị gộp, chỉ khác là gộp bằng hình. | minor | Thêm vào Visual nhịp 1–2: "trang ghi chỗ quầy **không** có dòng 'dùng đến ngày…'". Khi viết xong ds31, đối chiếu lại (script đã tự ghi chú việc này). |

Đã xét và **chấp nhận**, không tính lỗi:
- Hook nói "Trang sổ", còn nhịp 2 nói "trang ghi chỗ quầy". Hai cách gọi gần nhau. Nếu muốn khớp ds31 (nơi "sổ ở đình" là cấp trên) thì có thể đổi hook thành "Trang ghi chỗ quầy…". Tuỳ scriptwriter.
- "Ngay lúc cần" ở nhịp 8: client thường giữ bản chép và cập nhật định kỳ (S9), nhưng nhịp 11 đã nói danh sách có thể trễ. Đây là đơn giản hoá, không thành sai.
- Eureka self-preservation (S11) là ngoại lệ của "im quá hạn thì bị gạch". Câu trong video không dùng "luôn", nên không sai.

## Code
- Không có code trên màn hình. `research/code/` rỗng, đúng với `notes.md` ("không cần `research/code/`"). Không có gì để chạy.

## Hook & tiêu đề
- Được nội dung chứng minh: **có**. Hook (sổ ghi "mở", quầy đã đóng) được nhịp 4–5 (chép tay không kịp) và nhịp 7, 11 (danh sách trễ) chứng minh. Tiêu đề "Quầy mở rồi lại đóng" mô tả đúng vấn đề instance động. Không clickbait.

## Bảo mật, PII, ẩn danh
- [x] Không có thông tin nhạy cảm / PII. Không tên công ty, sản phẩm hay sự cố thật trên video. S19 (Roblox) không được dùng.
- [x] Checklist ẩn danh: không áp dụng (không có EXPERIENCE).
- [x] Nội dung chạm bảo mật (nhịp 12, teaser) chỉ ở mức phòng thủ: nêu nguyên tắc "người gọi tự kiểm khi kết nối", không mô tả cách tấn công, không payload. Kiểu "chiếm chỗ quầy vừa đóng" chỉ có trong truyện (ASSUMPTION), đúng ghi chú sau research.
- [x] Nhân vật (Mít, ông Sành, chị Lái, Quýt, ông Lành) đúng bible §4 và season-2 cast. Quy ước ẩn dụ (không dùng "bảng" cho registry, "dấu" chỉ là chữ ký) được giữ.

## Tổng kết
- Blocker: 0 · Major: 0 · Minor: 5 (#7 nhịp 9 câu heartbeat; #10 bổ sung trích dẫn S1 mTLS; #15 số từ/thời lượng; M3 dòng "Ý chính"; M5 hình TTL ở nhịp 1–2)
- **Verdict: passed.** Các lỗi minor nên sửa trước storyboard, nhất là #7 và M5, vì đây là sắc thái ⚠ mà season-2 §2 yêu cầu kiểm kỹ. Gate không phải chờ re-check, trừ khi sửa làm đổi khẳng định kỹ thuật.

## Re-check (v2) — 2026-11-01

- **Script đã kiểm:** script.vi.md (v2). Chạy lại lệnh bible §6 ra **325** (≤ ~330). Timeline kết thúc 86s, outro ~86–89s.
- Phương pháp: so v2 với v1 và đọc lại cột VO, on-screen và visual của các nhịp 1, 2, 6, 9, 12. Câu mTLS mới thêm vào S1 đã được grep lại trong bản text NIST SP 800-204 tải ở vòng 1: có nguyên văn.

| Lỗi vòng 1 | Trạng thái | Ghi chú |
|---|---|---|
| #7 nhịp 9: câu heartbeat gắn sang kiểu bên thứ ba (minor) | resolved | VO: "…là **self-registration**, rồi gửi **heartbeat** định kỳ để gia hạn; im quá hạn thì bị gạch. Hoặc có bên khác theo dõi, đăng ký thay." Heartbeat giờ chỉ gắn với tự đăng ký (S9, S3, S4). "Bên khác theo dõi, đăng ký thay" khớp S1 (third-party registration) và S6/S7 (control plane quản lý EndpointSlice theo readiness). On-screen tách hai dòng. Hình bên thứ ba không có nhịp tim. Không câu nào ngụ ý tự đăng ký là cách duy nhất hay tốt nhất. Nhãn FACT [S1][S3][S4][S6][S9][S16] vẫn đúng. |
| #10 nguồn cho "người gọi phải tự kiểm khi kết nối" (minor) | resolved | `sources.md` S1 đã có nguyên văn "Service to Service communication should take place after mutual authentication and be encrypted (e.g., using mutual TLS (mTLS) protocol)", đã đối chiếu với PDF. |
| #15 số từ / thời lượng (minor) | resolved | Lệnh ra 325, metadata ghi "~324". Chênh 1, không đáng kể. Câu "Người đưa tin hỏi đầu mối trước" đã chuyển lên on-screen nhịp 6, hình người đưa tin dừng ở bàn đầu mối vẫn giữ, nên client-side vẫn được dựng trong truyện. Vẫn cần đọc thử TTS bấm giờ (việc của QA). |
| M3 "Ý chính" script + brief (minor) | resolved | Cả hai dòng đều đã ghi "Máy tự đăng ký (hoặc được bên khác đăng ký thay)…", khớp Takeaway. |
| M5 hình TTL ở nhịp 1–2 (minor) | resolved | Visual nhịp 1 và nhịp 2 ghi rõ trang ghi **không** có dòng "dùng đến ngày…", chỉ có tên quầy và chỗ quầy. ⚠ TTL ≠ lease nay đạt cả về lời, chữ lẫn hình. |

**Hook mới:** "Trang ghi chỗ quầy vẫn còn quầy này. Quầy đã đóng từ hôm qua." (on-screen: **Trang ghi vẫn còn quầy này — quầy đã đóng**). Loại: ASSUMPTION. Nhịp 4–5 chứng minh hook (chép tay không kịp, thư tới quầy đã đóng), không clickbait. Cách nói này tốt hơn v1:
- Tên gọi thống nhất với ds31 và nhịp 2.
- Trang ghi *chỗ* quầy chứ không ghi trạng thái "mở", nên đúng với registry/DNS: bản ghi cho biết vị trí, không cho biết trạng thái. Hook vẫn mô tả đúng vấn đề bản ghi cũ còn sót (S3 §1, S2).
- Không dính tới TTL.

### Lỗi mới
Không có.

**Verdict:** **passed**: 0 blocker · 0 major · 0 minor còn mở. `gates.fact_check` giữ `passed`.


## Re-check (v3, concept xóm) — 2026-11-03

**Reviewer:** `factcheck_ds32`, độc lập với người dựng. **Verdict: passed** — 0 blocker, 0 major; không phát hiện sai kỹ thuật mới. Không sửa script.

### Phạm vi và bằng chứng

Đọc toàn bộ VO, on-screen, visual và ghi chú v3; đọc lại bible, season-2 và outline-s2 hiện hành. Tự mở lại các nguồn gốc dưới đây bằng công cụ web, đọc các đoạn liên quan, không dùng riêng tóm tắt của researcher. RFC 9664 bản `.txt` trả HTTP429, đã chuyển sang bản HTML chính thức cùng RFC và đọc §7 thành công. Không có code trên màn hình hay `research/code/`, nên không có demo cần chạy.

Lệnh nguyên văn bible §6, chạy trong repo:

```sh
awk -F'|' '/^\| [0-9]/{print $4}' episodes/2026-032-ds32-quay-mo-roi-lai-dong/script.vi.md | wc -w
```

**Kết quả: 321**, khớp header và dưới trần330. Chưa tính outro; vẫn phải đo thời lượng TTS thật trước storyboard.

| Phần đã đối chiếu | Kết quả v3 / căn cứ đã tự mở |
|---|---|
| Thay đổi concept ở nhịp2/6/15 và tên trên hình | “Làng giờ có năm xóm”, “Xóm Gốm”, “ông Sành” khớp season-2 §1/§3/§4. Ông Sành đổi lệ **nội bộ xóm Gốm**, không phủ quyết việc chung của cụ Bá. Không số dân, không thị trấn/vùng Đình Sinh trên VO/on-screen. “Ba quầy”, “hai mươi quầy”, “một khắc” vẫn là ASSUMPTION. Không đổi claim kỹ thuật. |
| Nhịp8–10: registry, self/third-party, client/server-side | Đối chiếu [NIST SP800-204 §4.2](https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-204.pdf) (S1): cơ chế tra vị trí khi instance thay đổi; hai kiểu discovery và đăng ký bên thứ ba. [EndpointSlices](https://kubernetes.io/docs/concepts/services-networking/endpoint-slices/) (S6) xác nhận controller quản lý danh sách. Câu heartbeat chỉ gắn self-registration; câu bên thứ ba riêng biệt. Đạt. |
| Nhịp6/9: gia hạn, im quá hạn bị gạch, tự gỡ khi đóng có trật tự | [RFC9664 §7](https://www.rfc-editor.org/rfc/rfc9664.html#section-7) (S3): hết lease thì không được trả bản ghi nữa, không bắt buộc xoá hẳn. [Eureka Register/Renew/Cancel](https://github.com/Netflix/eureka/wiki/Understanding-eureka-client-server-communication) (S9): tự đăng ký, gia hạn bằng heartbeat và cancel khi shutdown. Hình **gạch ngang còn đọc được** phù hợp. Không đưa chu kỳ mặc định lên video. |
| Nhịp7/11: phụ thuộc registry, cần dự phòng, dữ liệu có thể trễ | [NIST §4.2](https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-204.pdf) (S1) bàn availability/resilience và rủi ro tập trung. [Eureka Time Lag](https://github.com/Netflix/eureka/wiki/Understanding-eureka-client-server-communication) (S9) xác nhận cập nhật không đồng thời tới mọi client. “Phải luôn sống” là yêu cầu thiết kế, không phải khẳng định registry hỏng là mọi request dừng ngay. Đạt. |
| Nhịp12: có tên không chứng minh bên trả lời thật | [RFC9665 §1](https://www.rfc-editor.org/rfc/rfc9665.txt) (S4) tách bảo vệ đăng ký khỏi tin cậy dịch vụ; xác thực thuộc giao thức dịch vụ. [NIST §4.3](https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-204.pdf) (S1) yêu cầu xác thực khi các service giao tiếp. Không nói registry được bỏ kiểm ai đăng ký. Đạt. |
| Nhịp13: heartbeat không chứng minh phục vụ được | [Spring Cloud Netflix, Eureka’s Health Checks](https://docs.spring.io/spring-cloud-netflix/reference/spring-cloud-netflix.html) (S13, trang5.0.3) phân biệt heartbeat mặc định với health status. [Pod Lifecycle / readiness](https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle/) (S7) là phép kiểm riêng. Dùng “có thể” nên không tuyệt đối hoá; không phủ nhận hệ thống báo kèm health status. Đạt. |
| TTL ≠ lease | [RFC9665 §5](https://www.rfc-editor.org/rfc/rfc9665.txt) (S4) tách thời hạn lease ở nơi giữ đăng ký khỏi TTL gửi cho bên hỏi. Visual nhịp1–2 **cấm dòng “dùng đến ngày…”**, không nhắc TTL trên hình/VO tập32. Đạt. |
| Hook, câu kết, teaser, bảo mật | Hook quầy đã đóng được chuyện chép không kịp chứng minh. Câu kết là OPINION của series, không ngụ ý tự đăng ký là cách duy nhất. Teaser khớp ds31 bản hiện tại và tên tập33; kẻ giả quầy chỉ là hư cấu. Không code khai thác, payload, PII hay hệ thống thật. Đạt. |

### Ghi chú bắt buộc cho storyboard/production

- Nhịp10: **tách luồng hỏi danh sách và luồng request**. Client-side: client↔registry (tra), rồi client→máy (request). Server-side: client→router; router↔registry (tra); router→máy (request). Cụm gợi ý trong script “đứng giữa→registry→máy” phải được dựng thành các bước hỏi/chọn, **không** thành request chạy xuyên registry; registry không phải load balancer. Đây là làm rõ hình theo VO đã verified, không sửa nội dung.
- Nhịp9: nửa third-party xuất hiện riêng, không có heartbeat từ máy ở nửa đó. Nhịp6/9: gạch ngang, không xoá chữ. Nhịp1/2: không tái dùng TTL của ds31.
- Brief còn vài câu mô tả cũ “làng Gốm/các làng” ở metadata; khi dựng lấy **script v3 và season-2 hiện hành** làm chuẩn. Không cần đổi claim kỹ thuật vì việc này.

**Gate:** đổi `gates.fact_check` từ pending sang **passed**. Giữ `qa: pending`; chưa có kết luận giọng đọc, hình hay độ dài bản render. Không chuyển publish-ready.
