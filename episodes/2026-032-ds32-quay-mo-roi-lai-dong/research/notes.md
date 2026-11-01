# Research notes — ds32 "Quầy mở rồi lại đóng"

Truy cập nguồn: 2026-11-01. ID nguồn xem `sources.md`. Tập này **không có code trên màn hình** → không cần `research/code/`.

## 1. Tóm tắt dễ hiểu (cho scriptwriter)

- **Vấn đề (K1).** Khi nơi phục vụ được bật/tắt, thêm/bớt liên tục và đổi địa chỉ, bên gọi không thể chép tay địa chỉ một lần rồi dùng mãi — phải có cách *tìm* nơi đang chạy ngay lúc cần. Đó là **service discovery**, thường làm bằng một **service registry** (danh sách vị trí các instance). [S1 §4.2, S5, S10, S2]
- **Ai ghi vào danh sách (K2).** Hai cách:
  - *Tự đăng ký (self-registration)*: instance lúc mở tự báo "tôi ở đây", rồi định kỳ nhắn gia hạn; ngừng nhắn quá hạn thì bị gạch. Có trong chuẩn IETF (RFC 9664/9665: đăng ký kèm *lease*, phải *refresh*, hết hạn thì server **không được trả** bản ghi đó nữa) và Eureka (heartbeat 30 s, 90 s không thấy thì xoá — mặc định). [S3 §7, S4, S9, S12, S14]
  - *Bên thứ ba đăng ký (third-party registration)*: một bộ phận khác (vd. bộ điều khiển của nền tảng) theo dõi và ghi/xoá thay. Kubernetes làm kiểu này: control plane quản lý EndpointSlice; readiness probe hỏng thì IP Pod bị bỏ khỏi danh sách. [S6, S7, S19]
  - **Đóng đúng lệ thì báo luôn**: instance tắt có trật tự gửi lệnh huỷ đăng ký, bị gỡ ngay — chỉ instance "chết bất đắc kỳ tử" mới phải chờ im quá hạn. [S9 "Cancel"]
- **Cách hỏi danh sách (K3).** [S1 §4.2]
  - *Client-side*: bên gọi tự hỏi registry, tự chọn một instance rồi gọi thẳng (Eureka client có sẵn round-robin, giữ bản chép danh sách). [S1, S10, S9]
  - *Server-side*: bên gọi gửi tới một router/load balancer ở chỗ cố định; router hỏi registry rồi chuyển tiếp (Kubernetes: "place a network port or load balancer in between"). [S1, S5, S6]
- **Danh sách có thể trễ (K4).** Có nhiều bản chép (client giữ cache, nhiều server registry) và chỉ phát hiện "chết" sau khi im quá hạn, nên có lúc danh sách còn instance đã chết hoặc chưa có instance vừa mở. Eureka ghi rõ: thay đổi "may take up to 2 mins" để tới mọi client; Consul: mỗi node "may have catalog information that differs … at a specific moment"; NIST: registry phân tán thì "data inconsistency" trong ngắn hạn. [S9, S13, S17, S1]
- **Registry thành chỗ phải luôn sống (K5).** Mọi bên đều dựa vào nó để tìm nhau → nó phải có dự phòng. NIST gọi registry tập trung là "single point of failure"; Consul mất quá bán server thì cả cụm ngừng nhận ghi; bù lại client có bản chép nên còn chạy tạm được một lúc khi registry sập (nhưng bản chép cũ dần). [S1, S18, S10, S20]
- **Danh sách không chứng minh danh tính (K6 — ⚠ tập 32).** Danh sách chỉ nói "tìm ở đâu". Kể cả khi registry kiểm ai được ghi tên, người gọi vẫn phải tự kiểm bên trả lời có thật không lúc kết nối. RFC 9665 nói thẳng: xác thực trong SRP chỉ là "cùng một nguồn với lần đăng ký đầu — We have not established trust", việc xác thực thuộc về giao thức của chính dịch vụ. NIST liệt kê mối đe doạ: đăng ký nút độc hại, sửa registry để chuyển request sang nơi giả. → mầm ds33 (TLS). [S4, S1, S2 §15]

## 2. Ánh xạ làng → hệ thống (đề xuất, theo outline-s2 hàng 32)

| Trong làng | Trong hệ thống | Nguồn A |
|---|---|---|
| Quầy gốm mở theo mẻ, đóng khi hết hàng | instance được tạo/huỷ liên tục | S5, S1 |
| Đầu mối ở làng Gốm giữ danh sách quầy | service registry | S1, S14 |
| Quầy mở thì tự báo "tôi mở" | self-registration | S4, S9, S14 |
| Cứ một khắc nhắn "vẫn mở" | heartbeat / lease refresh / TTL check | S3, S9, S15 |
| Im quá lâu thì bị gạch | hết hạn lease → không trả về nữa / bị xoá | S3 §7, S9, S16 |
| Quầy dọn hàng có báo trước → gạch luôn | deregister khi tắt có trật tự | S9 |
| Người đưa tin hỏi đầu mối rồi tự chọn quầy | client-side discovery | S1, S10 |
| Đưa thư cho người gác bến, người ấy hỏi đầu mối rồi chuyển | server-side discovery (router/LB) | S1, S5 |
| Danh sách vẫn còn quầy vừa đóng một lúc | registry/cache trễ | S9, S17 |
| Đầu mối ốm thì cả làng không tìm được quầy | registry là phụ thuộc quan trọng, cần dự phòng | S1, S18 |
| Danh sách nói quầy ở đâu, không nói người đứng quầy là thật | registry ≠ xác thực danh tính khi kết nối | S4, S1 |

Gợi ý hình ảnh "gạch": dùng **gạch ngang dòng** (vẫn đọc được) — khớp cả hai kiểu hệ thống thật: Consul đánh dấu `critical` rồi (tuỳ cấu hình) mới xoá hẳn [S15, S16]; RFC 9664 "MUST NOT return … MAY delete" [S3 §7].

## 3. Nhịp "Khác với làng ở chỗ…" — phương án có nguồn

1. **(Đề xuất)** "Khác với làng ở chỗ: trong hệ thống, một máy vẫn có thể nhắn 'vẫn mở' đều đặn mà không phục vụ được ai — tin nhắn chỉ cho biết nó còn chạy; muốn biết có làm được việc thì phải kiểm riêng." — S13 (mặc định Eureka chỉ dựa heartbeat, "always announces that the application is in 'UP' state"), S1 ("running but unable to handle requests"), S7 (readiness probe là phép kiểm riêng). *Lưu ý:* có hệ thống gửi kèm kết quả tự kiểm vào tin nhắn (Spring `healthcheck.enabled`, Consul TTL check do ứng dụng tự báo) — nên nói "có thể", không nói "luôn". 
2. "Khác với làng ở chỗ: khi quá nhiều quầy cùng im một lúc, đầu mối có khi cố ý **không** gạch ai — vì nhiều khả năng đường hỏng chứ không phải quầy đóng." — S11 (Eureka self-preservation, ngưỡng mặc định >15%). Hay nhưng dài; cần nói rõ là *một số* hệ thống.
3. "Khác với làng ở chỗ: không có nhịp 'một khắc' chung — mỗi hệ thống tự đặt, từ vài chục giây tới vài giờ." — S9/S12 (30 s/90 s), S3 (tối thiểu 30 s, thường ~1 giờ), S4 (~2 giờ).

## 4. Ví dụ thực tế (để mở đầu hoặc minh hoạ)

- **Roblox, 10/2021 (B, postmortem công khai):** registry (Consul) — "a database of IP:Port combinations" mà các service dùng để tìm nhau — gặp sự cố hiệu năng; nền tảng ngừng **73 giờ**; Roblox tự kết luận "Consul was a single point of failure". Minh hoạ trực tiếp K5. [S19] Brief để so sánh sản phẩm ngoài phạm vi; nếu dùng, chỉ nêu như một sự cố có thật, không đánh giá công cụ, và phải dẫn S19.
- **Laptop rời Wi-Fi (A, ví dụ trong RFC):** bản ghi địa chỉ đã đăng ký "may remain on the authoritative DNS server indefinitely" nếu không có lease — đúng vấn đề "quầy đóng mà danh sách vẫn ghi". [S3 §1]
- Ví dụ truyện (quầy gốm theo mẻ lò) là `ASSUMPTION` hư cấu.

## 5. Hiểu lầm phổ biến & sắc thái (đừng đơn giản hoá sai)

1. **"Bị gạch ngay khi quầy đóng"** — sai với trường hợp chết đột ngột: chỉ bị gạch sau khi im quá hạn (Eureka mặc định 90 s, cộng thêm thời gian lan tới các bản chép, tới ~2 phút). Đóng có trật tự thì gỡ ngay. [S9, S12, S13]
2. **Heartbeat ≠ health check ≠ phục vụ được.** Heartbeat chứng tỏ tiến trình còn nhắn; health check/readiness kiểm có nhận việc được không. Kubernetes tách readiness probe; Eureka mặc định chỉ dùng heartbeat. [S7, S13, S1]
3. **Tự đăng ký không phải cách duy nhất, cũng không phải cách được khuyên nhất.** NIST SP 800-204 khuyên *tránh* self-registration và dùng đăng ký bên thứ ba, vì instance hỏng thì không tự gỡ được. Truyện dùng "quầy tự báo" là hợp lệ (có chuẩn IETF và Eureka làm thế), nhưng phần Engineering nên nhắc "hoặc có bên khác đăng ký thay". [S1, S4, S6]
4. **TTL (ds31) ≠ lease/heartbeat (ds32).** TTL: bên hỏi được giữ bản chép bao lâu; lease: registry giữ bản ghi bao lâu nếu không được gia hạn. RFC 9665: "completely different". Hai thứ cộng lại làm danh sách trễ hơn nữa. [S4]
5. **Registry không phải load balancer** — với client-side, bên gọi tự chọn; registry chỉ đưa danh sách. Server-side mới có router đứng giữa (thêm một chặng mạng — S21, B). [S1, S10]
6. **"Registry không bao giờ kiểm ai đăng ký"** — sai. Hệ thống nên giới hạn ai được ghi (S1, S2 §15, S3 §8). Điều đúng là: có tên trong danh sách ≠ bên trả lời là thật (S4). Xem ⚠ ở mục 1.
7. **Danh sách hết hạn nhanh = tốt hơn?** Đánh đổi: lease ngắn → ít dữ liệu cũ nhưng tải gia hạn nhiều, trễ một nhịp là bị gạch oan; lease dài → ngược lại. [S3 §4.3, §8]
8. **Registry sập ≠ cả hệ thống sập ngay** — client có bản chép vẫn gọi được nhau một lúc (S10), nhưng bản chép cũ dần (S20) và không đăng ký được instance mới; nếu nhiều thứ khác cũng dựa vào registry thì sập dây chuyền (S19).

## 6. Kiểm ⚠ của outline (hàng 32)

- ⚠ "registry không xác thực danh tính" → **giữ ý, đổi cách nói**: "danh sách chỉ nói quầy ở đâu, không chứng minh người đứng quầy là thật" (cách nói trong cột "Làng xoay xở" của outline là **đúng**); câu tóm tắt ở Ghi chú cho người viết và K6 của brief ("registry không xác thực danh tính") **quá tuyệt đối** — xem mục 5.6.

## 7. Đính chính cho brief / outline

- **Brief K6** → sửa thành: "Có tên trong registry không chứng minh bên trả lời ở địa chỉ đó là thật; registry nên kiểm ai được đăng ký, nhưng người gọi vẫn phải tự xác thực khi kết nối (seed ds33)." [S4, S1]
- **Brief K2** → thêm: "đóng có trật tự thì tự huỷ đăng ký ngay; 'bị gạch' có thể là đánh dấu không dùng rồi mới xoá" [S9, S3 §7, S16]; và ghi sắc thái NIST khuyên dùng đăng ký bên thứ ba [S1].
- **Outline cột "Nguồn hạng A dự kiến"**: RFC 6763 đã xác nhận nhưng **một mình không đủ** — RFC 6763 không định nghĩa heartbeat/lease; cần RFC 9664 (lease, refresh, garbage collect) và RFC 9665 (SRP: tự đăng ký + "not established trust"). Tài liệu Kubernetes Service/EndpointSlice đã xác nhận, nhưng Kubernetes minh hoạ **đăng ký bên thứ ba + readiness probe**, không phải "quầy tự báo + nhắn vẫn mở". Bổ sung NIST SP 800-204 §4.2 làm nguồn A chính cho client-side/server-side và tính sẵn sàng của registry.
- Không cần sửa câu kết ("Quầy thay đổi từng ngày thì danh sách phải do chính quầy báo.") về mặt sự thật, nhưng lưu ý câu này nghiêng về self-registration; nếu muốn tránh ngụ ý "chỉ có cách này", có thể thêm sắc thái ở phần Engineering (mục 5.3). `[OPINION]` của researcher, scriptwriter quyết.

## 8. Không tìm được nguồn

- K6 dạng tuyệt đối "registry không xác thực danh tính instance" — **unsupported** (bỏ; dùng dạng ở mục 7).
- Kiểu tấn công đích danh "chiếm chỗ quầy vừa đóng còn trong danh sách" — không có nguồn A/B; chỉ dùng trong truyện (ASSUMPTION), phần Engineering dùng ý chung của S1.
- Một con số chung cho chu kỳ heartbeat/thời gian bị gạch — không tồn tại; số nào lên màn hình phải ghi rõ của hệ thống nào + ID nguồn.
