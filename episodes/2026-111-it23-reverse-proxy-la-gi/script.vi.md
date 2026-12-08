# Script (vi) — Reverse Proxy là gì?

- **ID:** 2026-111-it23-reverse-proxy-la-gi
- **Phiên bản:** v1.0 (2026-12-08)
- **Số từ (VO):** 226 từ viết (đếm tay theo từng nhịp: 34 + 25 + 20 + 26 + 25 + 26 + 29 + 27 + 14; chưa gồm outro cố định). Số trong VO: chỉ `502` (nhịp 8). Thuật ngữ đọc tiếng Anh nhiều (reverse proxy, forward proxy, backend, load balancing, TLS, HTTPS, header, Forwarded, X-Forwarded-For, spec). **Ước lượng:** 75–85 s lời đọc; bắt buộc đo lại bằng TTS (`render.py --verify 3`). Nếu quá 82 s, cắt theo thứ tự: nửa sau nhịp 8 (câu OPINION), nhịp 5, nhịp 4.
- **Ý chính:** Reverse proxy đứng trước các server backend, nhận request thay cho chúng rồi chuyển tới backend phù hợp và trả response về client.
- **Style (Lemo, gợi ý từ brief):** map-explainer; motion-producer được đổi nếu STYLE.md không hợp, phải ghi lý do và chọn style chưa dùng ở 5 tập gần nhất.

## Phương án hook
1. "Ví dụ giả định: một website có hai server. Đường dẫn app là giao diện, đường dẫn api là dữ liệu. Người dùng chỉ gõ một địa chỉ. Ai chia request về đúng server?" (tình huống cụ thể; được chứng minh bởi nhịp 2–4 và `output.txt` dòng 1–2)
2. "Một địa chỉ, hai server. Request vào app tới server A, request vào api tới server B. Ai chia đường ở giữa?" (ngắn hơn, cùng bằng chứng; nhưng chưa nói rõ "giả định" bằng lời, phải dựa vào nhãn trên hình)

**Chọn:** #1. Lý do: nói "ví dụ giả định" ngay câu đầu bằng lời (luật ví dụ giả định), nêu tình huống cụ thể, và câu hỏi cuối được trả lời trực tiếp ở nhịp 2. Không hứa gì ngoài nội dung (không "nhanh hơn", không "bảo mật hơn").

## Kịch bản

| # | Thời điểm | VO (lời đọc) | On-screen (chữ/code) | Visual gợi ý | Nhãn |
|---|---|---|---|---|---|
| 1 | 0–9s | Ví dụ giả định: một website có hai server. Đường dẫn app là giao diện, đường dẫn api là dữ liệu. Người dùng chỉ gõ một địa chỉ. Ai chia request về đúng server? | `GET /app/home?x=1` → backend A thấy `/home?x=1` / `GET /api/users` → backend B thấy `/users` / "Ví dụ giả định · minh hoạ, không phải production · Python 3.9.6" | Frame đầu hiện trọn bản đồ: một ô client ở trên, một ô chưa tên ở giữa, hai ô backend A (`/app`) và B (`/api`) ở dưới, cả hai dòng request và nhãn "giả định" nằm trọn trong khung | ASSUMPTION (ví dụ do mình dựng) · FACT (kết quả chạy `research/code/mini_reverse_proxy.py`, `output.txt` dòng 1–2) |
| 2 | 9–17s | Đó là việc của reverse proxy. Nó đứng trước các backend, nhận request thay chúng, chuyển tới backend phù hợp, rồi trả response về client. | REVERSE PROXY / nhận request → chuyển tới backend → trả response | Ô giữa được gán nhãn "reverse proxy"; mũi tên đi vào, đi tới backend, rồi mũi tên phản hồi quay ngược về client | FACT [S1, S8, S6] |
| 3 | 17–23s | Khác forward proxy: forward proxy do client chọn. Reverse proxy đứng phía server, nên client có thể không thấy backend. | FORWARD PROXY: phía client, client chọn / REVERSE PROXY: phía server, client có thể không thấy backend | Hai sơ đồ nhỏ cạnh nhau: proxy sát phía client (nhãn "client chọn") và proxy sát phía server; backend phía sau proxy mờ đi, có chữ "có thể" | FACT [S1, S5] |
| 4 | 23–31s | Trong demo Python này, request vào app tới backend A, request vào api tới backend B. Cắt tiền tố đường dẫn là lựa chọn của demo. | `/app/home?x=1` → A thấy `/home?x=1` / `/api/users` → B thấy `/users` / "Cắt tiền tố: lựa chọn của demo, không phải mọi proxy" | Hai mũi tên chạy theo hai đường, tiền tố `/app`, `/api` bị gỡ trên đường đi; nhãn nhỏ bên dưới ghi chú lựa chọn của demo | FACT (kết quả chạy `output.txt` dòng 1–2) · FACT [S6] (nginx có hành vi tương tự khi `proxy_pass` có URI, chỉ nói trên hình, không nói trong VO) |
| 5 | 31–39s | Công dụng thường gặp: chọn backend theo đường dẫn hoặc tên host, load balancing, cache, và giữ chứng chỉ TLS để nói HTTPS với client. | CÔNG DỤNG THƯỜNG GẶP / theo đường dẫn · theo tên host / load balancing / cache / giữ chứng chỉ TLS cho HTTPS | Bốn thẻ nhỏ lần lượt sáng quanh ô proxy; thẻ ghi "ví dụ nginx: `location` + `proxy_pass`" (chỉ là ví dụ cấu hình, không so sánh sản phẩm) | FACT [S1, S5, S6, S7, S8, S9] · tên host: FACT [S12] chỉ ở mức nginx (chọn server theo header Host) · TLS: FACT [S5, S10] chỉ ở mức "giữ certificate + key, phục vụ HTTPS cho client" |
| 6 | 39–48s | Backend thấy kết nối đến từ proxy. IP gốc có thể nằm trong header Forwarded, hoặc X-Forwarded-For, một header phổ biến nhưng không thuộc spec. | backend thấy: `127.0.0.1` (proxy) / `Forwarded` (RFC 7239) / `X-Forwarded-For` (de-facto, không thuộc spec hiện hành) / "địa chỉ trong demo: localhost" | Proxy gắn thêm một thẻ header vào request trước khi tới backend; backend hiện hai dòng: nguồn kết nối = proxy, IP gốc = trong header | FACT [S3, S4] · FACT (kết quả chạy `output.txt` dòng 1: `client_addr_seen`, `x_forwarded_for`) |
| 7 | 48–58s | Nhưng header này có thể bị giả. Trong demo, client gửi một IP giả, proxy chỉ nối thêm vào sau. Chỉ tin IP do proxy tin cậy thêm vào. | `X-Forwarded-For: 203.0.113.9, 127.0.0.1` / "203.0.113.9: địa chỉ dùng cho tài liệu" / chỉ tin IP do proxy tin cậy thêm | Client gửi một thẻ header giả; proxy nối thêm địa chỉ của bên vừa kết nối tới nó (ở demo là 127.0.0.1) ở cuối; phần do client gửi viền cảnh báo, phần proxy thêm viền xanh | FACT [S3 mục 8.1, S4] · FACT (kết quả chạy `output.txt` dòng 3) · FACT [S11] (203.0.113.9 là địa chỉ dùng cho tài liệu) |
| 8 | 58–66s | Backend B tắt thì demo trả 502, là lựa chọn của demo. Theo mình, nếu chỉ có một proxy, nó là điểm đơn lẻ có thể hỏng. | backend B tắt → demo trả `502` / "502: lựa chọn của demo" / "Theo mình: một proxy duy nhất = điểm đơn lẻ có thể hỏng" | Backend B chuyển xám, mũi tên tới B dừng, hiện mã `502`; thẻ "Theo mình" tách khỏi phần FACT | FACT (kết quả chạy `output.txt` dòng 5) · FACT [S2] chỉ để đối chiếu, VO không nói RFC quy định 502 cho trường hợp này · OPINION (câu "điểm đơn lẻ có thể hỏng", suy luận kiến trúc, chưa có nguồn A) |
| 9 | 66–72s | Nhớ nhé: reverse proxy đứng trước backend, nhận request thay chúng rồi chuyển đi. | REVERSE PROXY đứng trước backend, nhận request thay chúng | Bản đồ gọn lại còn client → proxy → backend, proxy sáng; sau đó outro cố định tự nối | FACT [S1, S8] |

Nhãn: `FACT [S#]` · `OPINION` · `EXPERIENCE` · `ASSUMPTION` · `[UNVERIFIED]`

Ghi chú hình thức: có 1 `OPINION` (nhịp 8). Không có `EXPERIENCE`. Không có `[UNVERIFIED]`. Thời điểm là ước lượng, cần đo lại sau TTS. Không nhắc HAProxy hay sản phẩm khác; nginx chỉ xuất hiện trên hình ở nhịp 4 và 5 làm ví dụ cấu hình.

## Code trên màn hình
Tất cả lấy từ `research/code/mini_reverse_proxy.py` (Python 3.9.6, chỉ thư viện chuẩn, đã chạy, có assert); output là dòng do code sinh trong `research/code/output.txt`, không gõ tay. Nhãn bắt buộc: "minh hoạ, không phải production; Python 3.9.6". Nếu hiện code, chỉ các đoạn ngắn nguyên văn:

```python
# nhịp 4: chọn backend theo tiền tố đường dẫn, cắt tiền tố
for prefix, upstream in routes.items():
    if self.path == prefix or self.path.startswith(prefix + "/"):
        rest = self.path[len(prefix):] or "/"
        break
```

```python
# nhịp 7: proxy nối thêm IP của kết nối vào X-Forwarded-For
prior = self.headers.get("X-Forwarded-For")
me = self.client_address[0]
req.add_header("X-Forwarded-For", f"{prior}, {me}" if prior else me)
```

Output hiện (nguyên văn `output.txt`): dòng 1 (`GET /app/home?x=1 -> 200 {...}`), dòng 2, dòng 3 (`XFF gia -> 203.0.113.9, 127.0.0.1`), dòng 5 (`backend B tat -> 502`). Chuỗi `XFF gia` / `backend B tat` là tiếng Việt không dấu của code gốc, không sửa; nếu cần chữ có dấu thì để trong nhãn phim, không thay output.

## Takeaway (1 câu)
Reverse proxy đứng trước backend, nhận request thay chúng rồi chuyển đi.

## Khẳng định cần fact-check

| ID | Khẳng định (trong VO/hình) | Nguồn | Mức chắc chắn |
|---|---|---|---|
| C1 | Reverse proxy (RFC 9110 gọi là gateway "a.k.a. reverse proxy") nhận request rồi chuyển tới server khác; nginx gửi request tới proxied server, lấy response, gửi lại client | S1, S8, S6 | verified |
| C2 | Forward proxy do client chọn (đứng phía client); reverse proxy đứng phía server | S1, S5 | verified |
| C3 | Client "có thể" không thấy backend (reverse proxy "can hide the identities of servers"); không nói "luôn" | S5 | verified (chỉ ở mức "có thể") |
| C4 | Công dụng thường gặp: chọn backend theo đường dẫn/tên host (nginx `location`, `server_name`; chọn server theo header Host) | S7, S6, S8, S12 | verified (nginx là ví dụ cấu hình, không nói mọi proxy) |
| C5 | Công dụng: load balancing qua nhiều máy | S1, S5, S8, S9 | verified |
| C6 | Công dụng: cache (nginx `proxy_cache`, mặc định tắt); không nói "nhanh hơn" | S1, S5, S6 | verified |
| C7 | Proxy có thể giữ chứng chỉ TLS và phục vụ HTTPS cho client (không nói gì về kết nối phía sau; không thêm "kết thúc TLS" hay "gửi HTTP thường") | S5, S10 | partial (S10 chỉ là cấu hình HTTPS server của nginx, không nhắc reverse proxy; S5 chỉ có từ "decryption"; ghép hai nguồn đủ cho câu hedge "công dụng thường gặp") |
| C8 | Backend thấy kết nối đến từ proxy; IP gốc có thể nằm trong `Forwarded` (RFC 7239) hoặc `X-Forwarded-For` | S3, S4, chạy code | verified |
| C9 | `X-Forwarded-For` là header de-facto, không thuộc spec; `Forwarded` là bản chuẩn hoá, ít dùng hơn | S4 | verified (trích MDN qua công cụ fetch, mở lại đối chiếu) |
| C10 | Header IP gốc có thể bị sửa/giả; chỉ tin IP do proxy tin cậy thêm | S3 mục 8.1, S4 | verified |
| C11 | Demo: client gửi `X-Forwarded-For: 203.0.113.9`, backend thấy `203.0.113.9, 127.0.0.1`; `203.0.113.9` là địa chỉ dùng cho tài liệu | `output.txt` dòng 3, S11 | verified (chạy thật 3.9.6); "địa chỉ dùng cho tài liệu" là ghi chú trên hình, nguồn RFC 5737 [S11]; proxy nối địa chỉ của bên vừa kết nối tới nó (`client_address`, ở demo là 127.0.0.1), không phải địa chỉ của chính proxy |
| C12 | Demo: `/app/home?x=1` tới A thấy `/home?x=1`; `/api/users` tới B thấy `/users`; cắt tiền tố là lựa chọn của demo | `output.txt` dòng 1–2, S6 | verified |
| C13 | Demo trả 502 khi backend tắt; là lựa chọn của demo, không nói RFC quy định | `output.txt` dòng 5, S2 | verified (đúng như phạm vi đã ghi) |
| C14 | "Một proxy duy nhất là điểm đơn lẻ có thể hỏng" | Không có nguồn A | OPINION (đã gắn nhãn "Theo mình" trong VO và hình; bỏ nếu fact-checker không chấp nhận) |
| C15 | Ví dụ mở đầu (website hai server `/app`, `/api`) là giả định, không phải chuyện thật | — | ASSUMPTION (đã ghi "ví dụ giả định" trong VO và trên hình) |

## Cần fact-check chú ý
- **MDN (S4, S5):** trích dẫn lấy qua công cụ fetch tóm tắt; fact-checker mở lại trang gốc, đối chiếu từng chữ các câu "de-facto standard", "Forwarded ... much less frequently used", "must only use IP addresses added by a trusted proxy", "reverse proxies can hide the identities of servers". Nhịp 6 nói "không thuộc spec": xác nhận đúng với lời MDN.
- **Nhịp 5, TLS (C7):** chỉ nói proxy "giữ chứng chỉ TLS để nói HTTPS với client"; không nói backend nhận HTTP thường, không nói có mã hoá lại hay không. Xác nhận S10 đủ đỡ câu này.
- **Nhịp 8, OPINION (C14):** câu "điểm đơn lẻ có thể hỏng" không có nguồn A; nếu không chấp nhận thì bỏ cả câu (vẫn đủ VO ngắn lại ~12 từ).
- **Nhịp 7, `203.0.113.9`:** ghi chú "địa chỉ dùng cho tài liệu" có nguồn RFC 5737 [S11] (đã thêm vào `sources.md`). Địa chỉ proxy nối vào cuối là địa chỉ của bên vừa kết nối tới proxy (`client_address`), ở demo là 127.0.0.1; hình không vẽ thành "địa chỉ của chính proxy".
- **Chọn backend theo tên host (C4):** VO nói "tên host" chỉ ở mức nginx (`server_name`, chọn server theo header Host [S12]); demo code chỉ làm theo đường dẫn.
- **Nhịp 3 (C3):** VO dùng "có thể không thấy backend"; kiểm hình không vẽ thành "luôn ẩn".
- **Nhịp 4:** nginx cắt phần khớp của `location` chỉ khi `proxy_pass` có URI [S6]; VO không nói chung cho mọi reverse proxy; câu trên hình ghi rõ "không phải mọi proxy".
- **Không có:** số liệu hiệu năng, "nhanh hơn", so sánh sản phẩm, HAProxy, round-robin, nội dung `Host` mặc định của nginx, `502` theo RFC; đã chủ động bỏ (không phải sót).

## Danh sách thuật ngữ tiếng Anh cho `pronunciation.tsv`
Giữ nguyên chữ Latin trong VO và phụ đề; thử biến thể bằng `scripts/tts/tts.sh scripts/tts/en_check.py "..."` nếu ASR không ổn; người nghe duyệt cuối (đưa lên đầu danh sách nghe của `publish.md` các dòng đánh dấu `?`).

| Thuật ngữ | Đề xuất ghi ban đầu (tts) | Ghi chú |
|---|---|---|
| reverse proxy | reverse proxy | đọc cả cụm |
| forward proxy | forward proxy | đọc cả cụm |
| proxy | proxy | |
| backend | backend | thử `back end` nếu sai |
| server | server | |
| client | client | |
| request | request | |
| response | response | |
| website | website | |
| load balancing | load balancing | |
| cache | cache | đọc "cash" |
| host | host | |
| TLS | T L S | tách chữ cái (đo) |
| HTTPS | H T T P S | tách chữ cái; `HTTP` viết liền không ổn định |
| IP | I P | tách chữ cái |
| header | header | |
| Forwarded | Forwarded | thử `for warded` |
| X-Forwarded-For | X forwarded for | bỏ gạch nối |
| de facto | de facto | trong VO viết "phổ biến", chỉ còn trên hình; kiểm nếu đổi VO |
| spec | spec | đọc "spec" |
| demo | demo | |
| Python | Python | |
| app | app | "đường dẫn app" |
| api | A P I | tách chữ cái; "đường dẫn api" |
| A, B (tên backend) | ây, bi (đọc theo chữ cái tiếng Anh) | trong "backend A", "backend B"; đo |
| `502` | năm không hai | số duy nhất trong VO; `pronunciation.tsv` chuyển thành chữ |

Số trong VO (viết chữ số): `502` (nhịp 8). Các số khác (`127.0.0.1`, `203.0.113.9`, `7239`, `3.9.6`, `1`) chỉ nằm trên hình, VO không đọc.
