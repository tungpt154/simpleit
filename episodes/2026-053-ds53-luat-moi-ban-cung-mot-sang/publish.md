# Publish — 2026-053-ds53-luat-moi-ban-cung-mot-sang

> Agent chỉ chuẩn bị. Con người kiểm tra và tự đăng; `published` để trống. Chỉ bản vi, bản en tạm dừng.

## Điều kiện đầu vào

- Fact-check: **passed** (vòng 3, 2026-11-10, script **v1.2** concept xóm; 0 blocker · 0 major · 5 minor G1–G5; F1–F8a của vòng 1–2 đã đóng). Đúng `status.yaml`: `gates.fact_check: passed`.
- QA: **passed** (đúng `status.yaml`). QA lần 1 (2026-11-10) trên MP4 MD5 **614e4113fe2109e5e72a3442b2880f01** (khớp `exports/render-log.json`): **0 blocker, 0 major, 9 minor** (m1–m9). Ngày 2026-11-11 chủ kênh đã nghe VO và bản mix, xác nhận “ổn” (không ghi lỗi cụ thể, theo ghi chú trong `status.yaml`). Lưu ý: nội dung `qa.md` vẫn ghi “PENDING” vì viết trước lần nghe này; `qa.md` không được sửa ở bước này.
- Stage: `publish-ready` sau khi `publish.md` này được tạo. Đó chỉ là trạng thái “metadata đã chuẩn bị”, không phải cho phép đăng: người vẫn phải làm các việc ở cuối file.
- Ghi chú lệch tài liệu (không tự chọn im lặng): (a) `storyboard.md` vẫn ghi “chưa có VO … mốc ước lượng” (đã có VO, `vo.json` tổng 85,48s; QA m9); (b) `pronunciation.tsv` còn toàn hàng `ear?` (13 hàng), chưa cập nhật sau khi chủ kênh nghe; (c) `script.vi.md` header còn ghi ngày đo 2026-11-01 cho v1.2 và ước lượng thời lượng cũ (G1, G2); (d) `research/sources.md` chưa sửa G3: S7 mới chỉ ghi URL `usage/how-it-works`, S8 vẫn ghi URL đã chuyển hướng, ghi chú “dùng chung tài nguyên” ở dòng S4 còn cũ; (e) `brief.md` và `research/sources.md` còn chữ “chậm hơn” (script dùng “mất thêm thời gian”). Không mục nào đổi nội dung đăng; file này bám script v1.2 và fact-check vòng 3.
- Cột thời gian trong script (kết ở 85s) và mốc ước lượng trong storyboard (≈ 84s) là giả định. Mốc thật lấy từ `assets/audio/vo.vi/vo.json` (tổng 85,48s; MP4 86,000s theo qa.md). Checklist bên dưới dùng mốc `vo.json`.

## Điều kiện còn mở và checklist nghe tai

Chủ kênh đã nghe VO + mix và xác nhận ổn (2026-11-11). Checklist này dùng cho lần nghe xem bản **sắp đăng** (nghe lại khi lên app thật, đặc biệt nhịp có ASR nhận lệch). Các “ASR nhận lệch” chỉ là điểm cần nghe, không phải kết luận TTS sai; `pronunciation.tsv` còn `ear?` cho: canary release, canary, progressive rollout, rollback, blast radius, control, Cụ Bá, thầy Phúc, bắt mạch, Luật mới, Khác với làng, nhẩm tính, lỗi.

- [ ] 0,00–4,16s, nhịp 1 (hook, 16 từ trong ~4,2s, dày nhất tập): “Một sáng, năm chợ cùng đổi quả cân. Chiều đến, cả năm xóm đã bán sai.” (ASR: “chiều”→“cho”; **nghe “Chiều đến”**.) Hiểu được cả khi tắt tiếng.
- [ ] 4,46–9,26s, nhịp 2: “Sáng ấy, sau khi nghe các trưởng xóm, cụ Bá ban quả cân mới cho chợ cả năm xóm.” (ASR khớp; vẫn nghe “cụ Bá”.)
- [ ] 9,56–15,40s, nhịp 3: **nghe “bà Hai nhẩm tính”** (ASR: “và”, “nhậm kính”), “Cả năm xóm đã bán sai một ngày.”
- [ ] 16,17–22,89s, nhịp 4: **nghe “cụ Bá bảo: thử ở một quầy nhỏ”** (ASR: “bạo thừa”), “thầy Phúc bắt mạch”, “so riêng… cùng buổi, cùng chợ”.
- [ ] 23,98–33,18s, nhịp 5 (dày nhất về nội dung, ~40 âm tiết trong 9,2s): **nghe “cân lại lệch”, “quầy thử”, “ổn thì”** (ASR: “cần”, “quay”×2, “khi”); nghe ngắt câu tự nhiên; “Giá: phải có cách đo để so.”
- [ ] 33,48–40,20s, nhịp 6: tiếng mõ (mẫu log drum) mở nhịp quanh lúc lật mặt sau (~33,5s); **nghe “canary release”** (ASR: “connery”), “phát hành thử”, “phần còn lại vẫn dùng bản cũ”.
- [ ] 40,20–41,86s: khoảng không lời ~1,66s (qa.md ghi 40,4–41,9s không phụ đề). Người nghe quyết định có hẫng không.
- [ ] 41,86–50,42s, nhịp 7 (ASR khớp): vẫn nghe lại **“control”** (đọc kiểu Anh hay Việt), **“progressive rollout”**, **“rollback”**.
- [ ] 50,72–58,48s, nhịp 8 (**nặng nhất theo ASR**): **“Nhờ vậy”** (ASR: “vì”), **“lỗi”** (ASR: “lỗ”, “lối”; lỗi/lối đồng âm dễ nhầm), **“phạm vi”** (ASR: “với”), **“blast radius”**, “vài người vẫn chịu lỗi”. Nghe tiếng “tinh” nhẹ khi vòng thu nhỏ.
- [ ] 58,78–66,86s, nhịp 9: **nghe “Cái giá”** đầu câu (ASR: “kể”), **“mọi lỗi”** (ASR: “lối”), “đủ lớn, đủ lâu”, “chưa chắc bắt được mọi lỗi”. Nghe tiếng cát rơi khẽ.
- [ ] 67,16–74,52s, nhịp 10 (**nặng**): **nghe “Khác với làng ở chỗ”** (ASR: “khao”, “lặng”), **“dùng chung dữ liệu”** (ASR: “trung”), “quầy” (ASR: “quay”×2), “không cách ly tuyệt đối”, “Có hệ còn không chạy nổi hai bản cùng lúc”.
- [ ] 74,82–77,86s, nhịp 11 (câu kết): **nghe “Luật mới”** (ASR: “học”), “quầy” (ASR: “quay”), “đừng thử ở cả năm xóm”. Nghe giấy lật về mặt trước.
- [ ] 78,16–82,56s, nhịp 12 (teaser): “Nhưng rồi… lúc thu lại mới biết quả cân cũ đã cất kho, mất nửa ngày mới lấy ra.” (ASR khớp.) Hiện chữ “Tập sau: Không quay lại được”.
- [ ] 83,16–85,48s, outro: nguyên văn “Follow kênh và ấn thích để không bỏ lỡ video mới!”, không tiếng thừa cuối câu; hai dòng disclaimer hiện đủ. Phim kết ở 86,00s (đuôi ~0,3s sau cue cuối 85,72s theo qa.md).

Nghe cả bản mix: nhạc đàn tranh/sáo không lấn lời; âm hiệu (mõ nhịp 6, gỗ gõ khi đặt quả cân, giấy lật, cửa kho kẽo kẹt nhịp 12) không doạ. Cần xem bằng mắt các minor còn mở của qa.md (xem “Việc con người làm trước khi đăng”).

Nếu nghe thấy thiếu hoặc sai chữ, thuật ngữ không rõ, tạo lại beat tương ứng, chạy lại `build.sh` (extend-pauses, align, prepare), render và QA lại hash mới, cập nhật `pronunciation.tsv`. Không sửa phụ đề cho khớp một lời đọc sai.

## Thông tin chung

- Tập **53/60**, mùa 2, mở chương IV (phát hành & vận hành), “Luật mới ban cùng một sáng”. Khái niệm: **canary release** (phát hành thử): bản mới đến một phần nhỏ người dùng thật trước, phần còn lại vẫn dùng bản cũ; so số đo của phần thử riêng với phần còn lại (**control**); ổn thì mở rộng dần (**progressive rollout**), lệch thì thu về (**rollback**); nhờ vậy phạm vi ảnh hưởng của lỗi (**blast radius**) nhỏ lại. Cái giá: mỗi lần phát hành mất thêm thời gian, phải có hệ thống đo, phần thử phải đủ lớn và đủ lâu mới có tín hiệu, canary chưa chắc bắt mọi lỗi; phần thử và phần còn lại có thể dùng chung dữ liệu nên không cách ly tuyệt đối; có hệ không chạy nổi hai bản cùng lúc.
- **Canary là thực hành phổ biến, không có RFC hay tiêu chuẩn riêng.** Nguồn A bên dưới là tài liệu chính thức của nền tảng/công cụ (S5: “there is no agreed upon standard for a canary deployment”). Không viết “theo tiêu chuẩn …”.
- File: `exports/2026-053-ds53-luat-moi-ban-cung-mot-sang.vi.all.mp4` (tên theo mẫu các tập trước; **tên file chưa kiểm lượt này**, người đăng xác nhận), MD5 `614e4113fe2109e5e72a3442b2880f01`. Theo qa.md (tự đo, khớp `exports/render-log.json`): H.264, **1080×1920, 24 fps** (ngoại lệ Lemo theo `docs/06`, **chưa xác nhận trên từng nền tảng**), AAC 48 kHz stereo; video **86,000s** (≤ 90s, lề 4s); **−14,0 LUFS**, LRA 2,5 LU, true peak **−1,7 dBFS**, không clip. Số đo thuộc đúng hash trên; agent không đo lại lượt này.
- SRT: `captions/ds53.vi.srt` (tên file đã mở xác nhận lượt này), 35 cue theo qa.md, chữ khớp 1070/1070 ký tự với `text` trong `vo.json`. Phụ đề cháy đã có. Không có bản tiếng Anh.
- VO: Thanh Bình, VieNeu-TTS v3 Turbo (Apache-2.0 theo `assets/LICENSES.md`); licence được chủ series xác nhận ngày 2026-10-26 trong publish-notes. Tiếng mõ nhịp 6 là mẫu log drum VSCO Community Edition (CC0), không phải bản thu mõ Việt Nam; đàn tranh, sáo, chiêng nhỏ, trống khung từ VCSL (CC0); font Alfa Slab One, Noto Serif/Sans Mono/Sans Math/Sans Symbols 2 (SIL OFL 1.1); engine Lemo Opuscar (MIT). Chi tiết: `CREDITS.md`, `assets/LICENSES.md`.
- Ảnh bìa: **chưa có thông tin đã xem** (agent không mở poster lượt này). Con người chọn bìa và xem crop từng nền tảng (cụm hình chính nằm trong x ≈ 185–900 theo qa.md; vẫn phải xem preview app thật). Gợi ý khung hook nhịp 1 (năm quầy cùng đặt quả cân mới) hoặc khung nhịp 6 (lưới ô với ô `canary`, chữ CANARY RELEASE); con người quyết.
- Nhãn AI theo hướng dẫn nội bộ hiện hành (`series/dinh-sinh/publish-notes.md`): Facebook Reels **bật** khai báo AI; TikTok **bật AI-generated**; YouTube Shorts giữ dòng TTS trong mô tả, khai báo trung thực nếu Studio hỏi về giọng tổng hợp. Chính sách và giao diện nền tảng chưa được xác minh mới lượt này; người đăng kiểm lại.
- Lịch đăng do người chọn, giờ Việt Nam; agent không lên lịch hay đăng.
- Chân mô tả bắt buộc, nguyên văn trên cả ba nền tảng:

```text
Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).
```

- Nếu bị giới hạn ký tự (giới hạn từng nền tảng chưa xác minh): cắt đoạn diễn giải và bớt nguồn phụ trước (S12 hạng B, S1, S4); **giữ ít nhất một link hạng A** (S3 hoặc S10) và cả hai dòng chân mô tả. Nguồn đầy đủ ở mô tả YouTube/comment ghim. Không bỏ hết link nguồn trên bất kỳ nền tảng nào (season-2 §2.2).
- Hashtag: 5–6 thẻ, không dấu, chữ thường; `#chuyenlangdinhsinh` đứng đầu; riêng `#Shorts` viết hoa.
- Không thêm vào caption: phần trăm lưu lượng, thời gian canary “chuẩn”, độ lệch quả cân, số liệu thống kê, benchmark, tên công cụ/sản phẩm làm ví dụ (Argo, Flagger, Spinnaker…), tên công ty hay sự cố thật. Tên nhà cung cấp chỉ xuất hiện như **nhãn nguồn** (Kubernetes, Microsoft Learn, Google Cloud Deploy, Argo Rollouts docs, SRE Workbook) cạnh link. Không nhắc blue-green (ds54), feature flag (ds56), SLO (ds57), A/B testing. Không kể từ nguyên “canary”.
- Nguồn hạng A bắt buộc đưa vào mô tả (fact-check F8b): **S3 (hoặc S10)**, thêm S12 (hạng B, ghi rõ hạng) ở mô tả YouTube. **Không dùng S8** làm link (URL gốc AWS whitepaper đã chuyển hướng, không còn nội dung canary; fact-check G3).

### Nguồn

ID/URL theo `research/sources.md` của tập 53, chép nguyên văn. **Chưa kiểm lại link trong lượt chuẩn bị này** (agent không dùng công cụ web). Fact-check đã tự mở lại S1–S10, S12 ngày 2026-11-10; người đăng mở lại trước khi dán. “Hạng A” ở đây nghĩa là tài liệu chính thức của nhà cung cấp/dự án (`docs/07`), không phải đặc tả hay tiêu chuẩn.

| ID | Hạng | Nguồn / URL | Hỗ trợ |
|---|---|---|---|
| S1 | A | Google Cloud Deploy docs, “Use a canary deployment strategy” — https://docs.cloud.google.com/deploy/docs/deployment-strategies/canary | Định nghĩa: chia lưu lượng giữa bản đã triển khai và bản mới, ra cho một tập con người dùng trước; mở theo pha; phân tích để quyết bước tiếp |
| S2 | A | Kubernetes docs, Managing Workloads, “Canary deployments” — https://kubernetes.io/docs/concepts/workloads/management/#canary-deployments | Canary chạy cạnh bản trước, nhận lưu lượng thật trước khi ra toàn bộ |
| S3 | A | Kubernetes docs, Tutorial “Deploy a Release Using a Canary Deployment” — https://kubernetes.io/docs/tutorials/stateless-application/canary-deployment/ | Thử bản mới với một phần nhỏ lưu lượng thật; theo dõi lỗi; thu về nhanh nếu có sự cố; tăng dần nếu ổn |
| S4 | A | Argo Rollouts docs, Concepts — https://argo-rollouts.readthedocs.io/en/stable/concepts/ | Progressive delivery; canary phơi bày bản mới cho một tập con; có ứng dụng không chạy song song được nhiều phiên bản |
| S5 | A | Argo Rollouts docs, Canary Deployment Strategy — https://argo-rollouts.readthedocs.io/en/stable/features/canary/ | “No agreed upon standard for a canary deployment”; phân tích thất bại thì dừng rollout |
| S6 | A | Argo Rollouts docs, Analysis (Experiments) — https://argo-rollouts.readthedocs.io/en/stable/features/analysis/ | So baseline và canary chạy song song để so số đo |
| S7 | A | Flagger docs — https://docs.flagger.app/usage/how-it-works (theo `sources.md`; công thức thời gian tối thiểu nằm ở trang `usage/deployment-strategies`, chưa ghi trong `sources.md`, G3) | Chuyển lưu lượng dần, đo, promote hoặc abort; thời gian tối thiểu = interval × số bước. **Không đưa vào caption** |
| S8 | A (**không dùng làm link**) | AWS whitepaper, Deployment methods — https://docs.aws.amazon.com/whitepapers/latest/practicing-continuous-integration-continuous-delivery/deployment-methods.html (URL hiện chuyển hướng, không còn nội dung canary; trang tự ghi “historical reference”) | Chỉ ghi lại như `sources.md`; không nguồn duy nhất cho câu nào |
| S9 | A | AWS Well-Architected, OPS06-BP03 — https://docs.aws.amazon.com/wellarchitected/latest/operational-excellence-pillar/ops_mit_deploy_risks_deploy_mgmt_sys.html | Giới hạn phạm vi ảnh hưởng của lỗi; anti-pattern đẩy một lượt cho mọi khách |
| S10 | A | Microsoft Learn, Azure Well-Architected, “Architecture strategies for safe deployment practices” — https://learn.microsoft.com/en-us/azure/well-architected/operational-excellence/safe-deployments | “Progressive exposure”, “blast radius”; kiểm sức khoẻ trước mỗi pha; bake time tính bằng giờ/ngày; thu về có thể phức tạp khi đổi dữ liệu/schema |
| S11 | A (**không dùng** trong script) | NIST SP 800-204C — https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-204C.pdf | Chỉ nhắc tên canary rollout; không dùng |
| S12 | **B** | Google SRE Workbook, ch. 16 “Canarying Releases” — https://sre.google/workbook/canarying-releases/ | Định nghĩa canary/control; so với control; số chung làm loãng; phần thử đủ lớn, đủ lâu; không phương pháp nào là toàn năng; canary và control có thể dùng chung hạ tầng |
| S13 | B | Google SRE Book, ch. 8 “Release Engineering” — https://sre.google/sre-book/release-engineering/ | Chỉ bổ trợ, script không dựa vào |

### Bám fact-check

- Tập kể: canary release là đưa bản mới đến một phần nhỏ **người dùng thật** trước, phần còn lại vẫn dùng bản cũ (S1, S2, S3, S4, S12). Số đo của phần thử được **so riêng, cùng thời điểm** với phần còn lại (control) (S6, S12), không chỉ nhìn số chung của cả hệ thống (S12: số chung làm loãng lỗi). Ổn thì mở rộng dần (progressive rollout, S1, S10), lệch thì thu về (rollback, S3, S5, S12). Nhờ vậy phạm vi ảnh hưởng của lỗi (blast radius, S10, S9) nhỏ lại, nhưng đó vẫn là người dùng thật nên một số người vẫn chịu lỗi (S1, S2, S12).
- Cái giá: mỗi lần phát hành mất thêm thời gian (suy luận hợp lý từ S7, S10, S12 theo fact-check F1, không phải câu nguyên văn “canary chậm hơn”); phải có hệ thống đo (S12, S10, S7); phần thử đủ lớn, đủ lâu mới có tín hiệu (S12). Canary chưa chắc bắt được mọi lỗi (S12). Vế “có thể dùng chung dữ liệu, không cách ly tuyệt đối” chỉ có nguồn **hạng B** (S12), được fact-check chấp nhận; vế “có hệ không chạy nổi hai bản cùng lúc” có nguồn A (S4).
- **Không được viết:** “canary bắt hết lỗi”, “an toàn tuyệt đối”, “thử một quầy là không bao giờ sai”; “theo tiêu chuẩn …” hoặc RFC cho canary; “canary là A/B testing”; “lỗi của bản thử lan sang bản cũ” (video không nói, không vẽ); “thu về luôn nhanh/dễ” (rollback có dữ liệu/schema đổi là chuyện ds54, S10: “can be complex”); bất kỳ con số % lưu lượng, thời gian canary “chuẩn” hay độ lệch quả cân; “canary luôn bỏ sót lỗi khi đông khách” (hình nhịp 9d chỉ là một trường hợp chạy lúc vắng khách, S12); tên công cụ làm đề xuất sản phẩm; “chậm hơn” như một kết luận tuyệt đối (S12 nói canary lâu dài có thể cải thiện tốc độ phát hành).
- Khẳng định kỹ thuật FACT chỉ ở nhịp 6–10. Nhịp 1–5, 12 là ASSUMPTION/hư cấu: quả cân mới đúc lệch, cả năm xóm bán sai một ngày, bà Hai nhẩm tính, thầy Phúc bắt mạch, quầy thử, cụ Bá ra lệnh thu về, chú Tào lục kho. Cụ Bá ban sau khi nghe các trưởng xóm (không ai cản; đúng quy tắc quyền quyết định mùa 2).
- Câu kết “Luật mới thì thử ở một quầy trước, đừng thử ở cả năm xóm.” là OPINION của series (lời khuyên, đúng về kỹ thuật, không tuyệt đối hoá). Trong caption mở bằng “Theo mình”.
- An toàn nội dung: không phải nội dung bảo mật; không exploit, payload, CVE; không PII, không tên công ty hay sản phẩm.

## TikTok

Caption vi:

```text
Sáng ấy, cụ Bá ban quả cân mới cho chợ cả năm xóm. Quả cân đúc lệch một chút, đến chiều bà Hai nhẩm tính mới thấy: cả năm xóm đã bán sai một ngày. Lần sau cụ Bá bảo: thử ở một quầy nhỏ trước, thầy Phúc bắt mạch riêng rồi so với quầy cân cũ cùng buổi.

Trong hệ thống, đây là canary release (phát hành thử): bản mới đến một phần nhỏ người dùng thật trước, phần còn lại vẫn dùng bản cũ. So số đo riêng với phần còn lại (control); ổn thì mở rộng dần, lệch thì thu về. Lỗi chạm ít người hơn, nhưng vẫn là người dùng thật. Cái giá: mất thêm thời gian, phải có hệ thống đo, và canary chưa chắc bắt được mọi lỗi.

Theo mình: luật mới thì thử ở một quầy trước, đừng thử ở cả năm xóm.

Nguồn hạng A: Kubernetes, Deploy a Release Using a Canary Deployment
https://kubernetes.io/docs/tutorials/stateless-application/canary-deployment/

Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#chuyenlangdinhsinh #dinhsinh #canaryrelease #phathanhphanmem #kientruchethong
```

Bật nhãn AI-generated. Chuyện quả cân, quầy thử là chi tiết hư cấu. Bản en tạm dừng.

## YouTube Shorts

Tiêu đề chính: **Luật mới ban cùng một sáng: canary release là gì? (Đình Sinh #53)**

Biến thể: **Phát hành thử: thử ở một quầy trước, đừng thử ở cả năm xóm (Đình Sinh #53)**

Hai tiêu đề đều dưới 100 ký tự (khoảng 66 và 75 ký tự; người đăng đếm lại trong Studio).

Mô tả vi:

```text
Một sáng, cụ Bá ban quả cân mới cho chợ cả năm xóm sau khi nghe các trưởng xóm. Quả cân đúc lệch một chút; đến chiều, bà Hai nhẩm tính mới thấy: cả năm xóm đã bán sai một ngày. Lần sau, cụ Bá bảo thử ở một quầy nhỏ trước. Thầy Phúc bắt mạch quầy ấy, so riêng với quầy dùng cân cũ cùng buổi, cùng chợ. Lần này cân lại lệch, nên cụ Bá ra lệnh thu về; các quầy khác vẫn bán đúng.

Trong hệ thống, đây là canary release (phát hành thử): bản mới đến một phần nhỏ người dùng thật trước, phần còn lại vẫn dùng bản cũ. Số đo của phần thử được so riêng với phần còn lại (control). Ổn thì mở rộng dần (progressive rollout); lệch thì thu về (rollback).

Nhờ vậy lỗi chạm ít người hơn: phạm vi ảnh hưởng của lỗi (blast radius) nhỏ lại. Nhưng đó vẫn là người dùng thật, nên một số người vẫn chịu lỗi.

Cái giá: mỗi lần phát hành mất thêm thời gian, phải có hệ thống đo, và phần thử phải đủ lớn, đủ lâu mới có tín hiệu. Canary cũng chưa chắc bắt được mọi lỗi. Khác với làng, phần thử và phần còn lại trong hệ thống có thể dùng chung dữ liệu nên không cách ly tuyệt đối; có hệ còn không chạy nổi hai bản cùng lúc.

Canary là thực hành phổ biến, chưa có tiêu chuẩn riêng.

Theo mình: luật mới thì thử ở một quầy trước, đừng thử ở cả năm xóm.

Nguồn:
S3 (hạng A) — Kubernetes, Deploy a Release Using a Canary Deployment: https://kubernetes.io/docs/tutorials/stateless-application/canary-deployment/
S10 (hạng A) — Microsoft Learn, Azure Well-Architected, Architecture strategies for safe deployment practices: https://learn.microsoft.com/en-us/azure/well-architected/operational-excellence/safe-deployments
S1 (hạng A) — Google Cloud Deploy, Use a canary deployment strategy: https://docs.cloud.google.com/deploy/docs/deployment-strategies/canary
S4 (hạng A) — Argo Rollouts docs, Concepts (có hệ không chạy song song được hai bản): https://argo-rollouts.readthedocs.io/en/stable/concepts/
S12 (hạng B) — Google SRE Workbook, Canarying Releases: https://sre.google/workbook/canarying-releases/

Chuyện làng Đình Sinh, tập 53/60, mùa 2. Chuyện quả cân, quầy thử, cụ Bá và thầy Phúc là minh hoạ hư cấu.

Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#chuyenlangdinhsinh #dinhsinh #canaryrelease #phathanhphanmem #kientruchethong #Shorts
```

Upload SRT `ds53.vi.srt` nếu cần phụ đề rời; xem preview để tránh hiển thị hai lớp phụ đề. Giữ dòng TTS trong mô tả, khai báo giọng tổng hợp trung thực theo câu hỏi của Studio. Bản en tạm dừng.

## Facebook Reels

Caption vi:

```text
Sáng ấy, cụ Bá ban quả cân mới cho chợ cả năm xóm. Quả cân đúc lệch một chút, đến chiều bà Hai nhẩm tính mới thấy: cả năm xóm đã bán sai một ngày. Lần sau cụ Bá bảo: thử ở một quầy nhỏ trước, thầy Phúc bắt mạch riêng rồi so với quầy cân cũ cùng buổi.

Trong hệ thống, đây là canary release (phát hành thử): bản mới đến một phần nhỏ người dùng thật trước, phần còn lại vẫn dùng bản cũ. So số đo riêng với phần còn lại (control); ổn thì mở rộng dần (progressive rollout), lệch thì thu về (rollback). Lỗi chạm ít người hơn (blast radius nhỏ lại), nhưng vẫn là người dùng thật. Cái giá: mỗi lần phát hành mất thêm thời gian, phải có hệ thống đo, phần thử phải đủ lớn và đủ lâu, và canary chưa chắc bắt được mọi lỗi. Canary là thực hành phổ biến, chưa có tiêu chuẩn riêng.

Theo mình: luật mới thì thử ở một quầy trước, đừng thử ở cả năm xóm.

Nguồn hạng A: Kubernetes, Deploy a Release Using a Canary Deployment
https://kubernetes.io/docs/tutorials/stateless-application/canary-deployment/
Đọc thêm: Microsoft Learn, Azure Well-Architected, safe deployment practices
https://learn.microsoft.com/en-us/azure/well-architected/operational-excellence/safe-deployments

Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#chuyenlangdinhsinh #dinhsinh #canaryrelease #phathanhphanmem #kientruchethong
```

Bật công cụ khai báo AI khi đăng. Chuyện quả cân, quầy thử là chi tiết hư cấu. Bản en tạm dừng.

## Câu hỏi ghim và nội dung ghim

Câu hỏi: **Ở chỗ bạn, bản mới có được thử ở một nhóm nhỏ trước khi ra cho tất cả không, và bạn dựa vào số đo nào để quyết “ổn” hay “lệch”?**

Nội dung ghim:

> Canary release không có tiêu chuẩn riêng; các tài liệu chính thức mô tả theo cách của từng nền tảng (S5). Ý chung: bản mới đến một phần nhỏ lưu lượng thật trước, theo dõi, ổn thì tăng dần, có sự cố thì thu về (S3, S1). Điều đáng hỏi là “ổn” đo bằng gì: so số đo của phần thử riêng với phần còn lại cùng thời điểm, vì số chung của cả hệ thống làm loãng lỗi của phần nhỏ (S12, hạng B; S6). Phần thử vẫn là người dùng thật nên vài người vẫn chịu lỗi (S1, S12), phần thử phải đủ lớn, đủ lâu mới có tín hiệu, và canary chưa chắc bắt mọi lỗi (S12). Mỗi pha cần qua kiểm tra sức khoẻ trước khi mở rộng (S10). Có hệ không chạy nổi hai bản cùng lúc (S4). Nguồn A: S3 https://kubernetes.io/docs/tutorials/stateless-application/canary-deployment/ ; S10 https://learn.microsoft.com/en-us/azure/well-architected/operational-excellence/safe-deployments ; S1 https://docs.cloud.google.com/deploy/docs/deployment-strategies/canary . Nguồn B: S12 https://sre.google/workbook/canarying-releases/ . Chuyện quả cân và quầy thử trong truyện là minh hoạ hư cấu.

Khi trả lời comment: giữ đúng “không có tiêu chuẩn riêng cho canary”, “canary giảm phạm vi lỗi chứ không loại bỏ”, “chưa chắc bắt mọi lỗi”, “so riêng với phần còn lại, không chỉ nhìn số chung”. Không đưa con số % lưu lượng hay thời gian canary “chuẩn” (nguồn chỉ có ví dụ cấu hình). Không nói thu về luôn nhanh hay dễ (có dữ liệu/schema đổi thì phức tạp; để dành cho tập sau). Không khẳng định canary giống A/B testing hay blue-green, không so sánh chi tiết với feature flag. Không đề xuất hay quảng cáo một công cụ cụ thể; không khẳng định công cụ nào có hành vi nào khi chưa kiểm tài liệu của nó. Nếu người xem kể sự cố thật, không trích tên khách hàng/công ty hay dữ liệu nội bộ.

## Gợi ý tập tiếp theo

Tập 54 — **Không quay lại được**, theo teaser nhịp 12 (“lúc thu lại mới biết quả cân cũ đã cất kho, mất nửa ngày mới lấy ra”; on-screen “Tập sau: Không quay lại được”) và `outline-s2.md` hàng 54. Không hứa ngày phát hành; không nói trước kết luận kỹ thuật của ds54 (đúng ranh giới: ds53 không nói thu về dễ hay tức thì). Theo `status.yaml`, ds54 hiện cũng ở `publish-ready`, nên có thể đăng liền sau ds53 nếu người đăng muốn; thứ tự và lịch do người chọn.

## Việc con người làm trước khi đăng

1. Đối chiếu MD5 `614e4113fe2109e5e72a3442b2880f01` của MP4 với `exports/render-log.json`. Xác nhận `status.yaml`: fact_check passed, qa passed (chủ kênh nghe VO + mix 2026-11-11, “ổn”, chưa ghi lỗi cụ thể). Nếu sau lần nghe đó MP4 bị render lại, MD5 và số đo ở trên không còn đúng, cần QA lại hash mới. Cân nhắc cập nhật `qa.md` (đang ghi “PENDING”) cho khớp quyết định.
2. Nghe/xem lại liền toàn bộ 0,00–86,00s bản sắp đăng theo checklist ở trên. Ưu tiên nhịp 8 (50,72s: “Nhờ vậy”, “lỗi”, “phạm vi”, “blast radius”), nhịp 10 (67,16s: “Khác với làng”, “dùng chung dữ liệu”), nhịp 6 (33,48s: “canary release”), nhịp 9 (58,78s: “Cái giá”, “mọi lỗi”), nhịp 3 (9,56s: “bà Hai nhẩm tính”), nhịp 11 (74,82s: “Luật mới”), nhịp 5 (23,98s), nhịp 1 (0,00s: hook dày 16 từ). Cập nhật `pronunciation.tsv` (13 hàng còn `ear?`) theo kết quả nghe; thu lại beat nếu sai từ lõi, rồi render và QA lại.
3. Quyết định khoảng không lời ~1,66s (40,20–41,86s, sau nhịp 6, không phụ đề) và các khoảng nghỉ ngắn khác có hẫng không.
4. Xem lại minor của qa.md và quyết định có sửa không (người điều phối cho biết **m3, m4, m8 chưa sửa**; trạng thái các minor còn lại theo `qa.md`, agent chưa kiểm lại): m1 24 fps ngoại lệ Lemo, **chưa xác nhận từng nền tảng** (thử đăng nháp trước, kiểm bản sau khi nền tảng mã hoá lại); m2 **chữ mặt sau 30–40 px, nhỏ hơn mức 44 px của docs/05** (34–51s nhịp 6–7; 59–76s nhịp 9–10; nhỏ nhất “bản cũ/bản mới” ~30–32 px; mọi chữ ấy lặp lại lời đọc và phụ đề cỡ lớn, nhưng phải xem trên điện thoại thật); m3 (50,7–58s, nhịp 8) vòng đỏ quanh ô `canary` chạm viền ô trái/dưới và tràn ra x 873, có thể nhìn như “lỗi lan sang ô bên”, khối 6 người 2/6 tối màu dễ bị đọc như tỉ lệ; m4 (66–75s, nhịp 10) chữ “bản mới” gần chạm viền hộp, gạch chéo có thể đọc như “cũ hoặc mới”; m5 (64,5–67s, nhịp 9d) bóng lỗi lọt qua không có cue “vắng khách”; m6 (34–41s, nhịp 6) ngoặc `control` kéo dưới cả ô `canary`; m7 (28,5–30,5s) khung tờ lệnh dang dở thoáng qua; m8 (81–83s) dải hoạ tiết dưới vỡ thành hạt trước outro, có thể nhìn như lỗi render; m9 đồng bộ `storyboard.md` (còn ghi “chưa có VO”).
5. Xem preview trên ba app: hook 0–3s khi tắt tiếng, safe zone, phụ đề không bị UI che, không chồng lớp phụ đề; thử chữ mặt sau nhỏ (nhịp 6, 7, 9, 10) trên điện thoại thật. Kiểm lại ở khung 1080×1920 tâm bố cục x=540 (qa.md đo plaque phụ đề tâm 539,5 ở 81/81 frame).
6. Bật nhãn AI theo từng nền tảng như phần Thông tin chung; giữ nguyên hai dòng chân mô tả và tối thiểu một link hạng A (S3) trên mỗi caption. Không cắt hết nguồn.
7. Mở lại S3, S10, S1, S4, S12 (chưa kiểm link lượt này); đối chiếu caption không thêm số liệu, tên công cụ, hay khẳng định tuyệt đối (“bắt hết lỗi”, “an toàn tuyệt đối”). Không dùng link S8.
8. Chọn bìa (`exports/poster.jpg` nếu có; chưa xem lượt này) và crop; xác nhận tên file MP4 (chưa kiểm); tải SRT `captions/ds53.vi.srt`, đúng phiên bản.
9. Chọn lịch đăng; con người tự đăng. Chỉ sau khi đăng mới ghi URL thật vào `status.yaml` mục `published`. Agent không publish.
