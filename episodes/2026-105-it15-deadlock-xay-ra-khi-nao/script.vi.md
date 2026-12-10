# IT-15 · Deadlock xảy ra khi nào?

**Ý chính:** deadlock là khi các luồng chờ nhau giữ khoá theo vòng tròn nên không ai tiến được. Nó cần đủ 4 điều kiện, và phá một điều kiện (ví dụ lấy khoá theo cùng một thứ tự) là tránh được.

**Ví dụ:** giả định (2 luồng, 2 khoá trong Python 3), không phải hệ thống thật. Code chạy được: `research/code/deadlock_demo.py` (`python3 deadlock_demo.py buggy` và `fixed`).

## Phương án hook (chọn 1; cả ba đều được nội dung chứng minh)

| Hook | Câu mở (3 giây đầu) | Được chứng minh ở |
|---|---|---|
| **H1 (dùng trong bảng)** | "Hai luồng, hai khoá, và cả hai chờ nhau. Đây là tình huống giả định." | Nhịp 2 và 6–7 (demo: cả hai đều hết giờ do timeout của ví dụ) |
| H2 | "Mỗi luồng giữ một khoá và chờ khoá của luồng kia. Ví dụ giả định này sẽ không đi tiếp được." | Nhịp 2 và 6–7 |
| H3 | "Có khoá chưa chắc đã có deadlock. Cần đủ 4 điều kiện." | Nhịp 3–5 [S1] |

H1 không hứa "treo vĩnh viễn" hay hậu quả ngoài đời; chỉ nói điều demo cho thấy (hết giờ do timeout).

## Bảng script

| # | Thời điểm | VO (lời đọc) | On-screen (chữ/code) | Gợi ý visual | Nhãn |
|---|---|---|---|---|---|
| 1 | Theo VO | Hai luồng, hai khoá, và cả hai chờ nhau. Đây là tình huống giả định. | Ví dụ giả định / Luồng A, Luồng B / Khoá 1, Khoá 2 | Hai luồng và hai khoá hiện trọn trong khung ngay frame đầu, nhãn "Ví dụ giả định" | ASSUMPTION |
| 2 | Theo VO | Luồng A giữ khoá 1 và chờ khoá 2. Luồng B giữ khoá 2 và chờ khoá 1. Không ai nhả khoá, nên không ai đi tiếp. Đó là deadlock. | A giữ khoá 1, chờ khoá 2 / B giữ khoá 2, chờ khoá 1 / Deadlock | Hai mũi tên "giữ" và hai mũi tên "chờ" tạo chu trình A, khoá 2, B, khoá 1 | FACT [S1] |
| 3 | Theo VO | Nhưng có khoá chưa chắc đã có deadlock. Theo Coffman và cộng sự năm 1971, qua sách OSTEP, deadlock cần đủ 4 điều kiện cùng lúc. | Cần đủ 4 điều kiện / Coffman và cộng sự (1971), qua OSTEP | Bốn ô trống hiện dần; chú thích nguồn nhỏ | FACT [S1] [S2] |
| 4 | Theo VO | Một, mutual exclusion: mỗi khoá chỉ một luồng được giữ. Hai, hold and wait: vừa giữ khoá, vừa chờ khoá khác. Ba, no preemption: không thể giật khoá khỏi luồng đang giữ. Bốn, circular wait: các luồng chờ nhau thành vòng tròn. | 1 Mutual exclusion / 2 Hold and wait / 3 No preemption / 4 Circular wait | Bốn ô lần lượt sáng lên cùng lúc VO nêu tên, mỗi ô một biểu tượng đơn giản | FACT [S1] |
| 5 | Theo VO | Thiếu một điều kiện, deadlock không thể xảy ra. | Thiếu 1 điều kiện, không deadlock | Một ô tắt, chu trình đứt | FACT [S1] |
| 6 | Theo VO | Xem trong Python. Mỗi luồng lấy khoá thứ hai với timeout 1 giây. A lấy khoá 1 rồi khoá 2, B lấy khoá 2 rồi khoá 1. Mình thêm sleep 0.1 giây để hai luồng xen kẽ đúng lúc, vì deadlock không xảy ra mỗi lần chạy. | Code `worker` (xem bên dưới) / `second.acquire(timeout=1.0)` / `time.sleep(0.1)` / Ví dụ giả định | Trích `worker` và dòng tạo hai luồng; highlight `acquire(timeout=...)` rồi `sleep` | FACT [S1] [S3] · ASSUMPTION (ví dụ) |
| 7 | Theo VO | Kết quả: cả hai hết giờ do timeout của ví dụ. Timeout không sửa deadlock, nó chỉ giúp chương trình thoát khỏi chờ vô hạn. | Kết quả bản lỗi: A và B đều "HẾT GIỜ" (do timeout của ví dụ) / Timeout không sửa deadlock | Output thật của `deadlock_demo.py buggy` (2 dòng log), không gõ tay | Suy luận từ S3 + demo `research/code` |
| 8 | Theo VO | Cách sửa: cho B cũng lấy khoá 1 trước, rồi mới khoá 2. Khi mọi luồng lấy khoá cùng một thứ tự, vòng tròn chờ biến mất, và cả hai lấy được đủ hai khoá. | Sửa: A và B đều lấy khoá 1 rồi khoá 2 / Kết quả bản sửa: cả hai lấy được cả hai khoá | Diff một dòng (thứ tự khoá của B) và output thật của `deadlock_demo.py fixed` | FACT [S1] · demo `research/code` |
| 9 | Theo VO | Cách này phá điều kiện circular wait. Sách OSTEP nói đây có lẽ là kỹ thuật thực dụng nhất. Nhưng thứ tự khoá chỉ là quy ước, ai lờ nó thì vẫn có thể bị deadlock. | Phá circular wait / Thứ tự khoá chỉ là quy ước | Ô 4 (circular wait) tắt; dòng chữ "quy ước" hiện sau | FACT [S1] |
| 10 | Theo VO | Nhớ nhé: deadlock cần đủ 4 điều kiện, và phá một điều kiện là tránh được. | Đủ 4 điều kiện mới deadlock / Phá 1 điều kiện: tránh được | Bốn ô và câu chốt, nguồn: OSTEP ch. 32 | FACT [S1] |

(Không có outro trong script này; outro cố định do `render.py` thêm.)

## Code trên màn hình (từ `research/code/deadlock_demo.py`, Python 3)

Trích để hiện (không gõ tay; sinh từ file chạy được). Comment trong file không dấu; khi lên hình dùng bản trích gọn, giữ nguyên logic.

```python
TIMEOUT = 1.0  # giay

def worker(name, first, second, log):
    with first:
        time.sleep(0.1)
        if second.acquire(timeout=TIMEOUT):
            log.append(f"{name}: lay duoc ca hai khoa")
            second.release()
        else:
            log.append(f"{name}: HET GIO khi cho khoa thu hai")

# B lay khoa theo thu tu nguoc (loi) hoac cung thu tu voi A (sua)
order_b = (lock_1, lock_2) if fixed else (lock_2, lock_1)
```

## Đếm từ và thời lượng

- VO: **274 từ viết** (ước lượng thủ công, đã gồm số và từ tiếng Anh; chưa tính outro).
- Số trong VO: 1971, 4 (x2), 1 và 2 (nhiều lần), 1 giây, 0.1 giây. Nhiều thuật ngữ tiếng Anh nên có thể đọc chậm hơn đếm từ.
- Ước lượng thô: 80–90 giây. Mục tiêu ≤ 82 giây (tổng cả outro ≤ 88). **Cần tổng hợp giọng thử và đo `vo.json` sau fact-check.**
- Nếu vượt: cắt trước câu "Sách OSTEP nói đây có lẽ là kỹ thuật thực dụng nhất." (nhịp 9) rồi câu "vì deadlock không xảy ra mỗi lần chạy" (nhịp 6, chỉ cắt cùng lúc giữ hedge ở chỗ khác). Chỉ xoá hoặc rút ngắn, không thêm khẳng định.

## Khẳng định cần fact-check

| # | Khẳng định | Nhịp | Nguồn | Mức chắc chắn |
|---|---|---|---|---|
| C1 | Deadlock cần đủ 4 điều kiện: mutual exclusion, hold-and-wait, no preemption, circular wait | 3–4 | S1 (tr. 32.3, trích nguyên văn) | Cao |
| C2 | Thiếu một trong 4 điều kiện thì deadlock không thể xảy ra | 5, 10 | S1 ("If any of these four conditions are not met, deadlock cannot occur") | Cao |
| C3 | Bốn điều kiện thuộc về Coffman và cộng sự (1971) | 3 | S1 gán [C+71]; S2 chỉ xác nhận metadata và abstract, KHÔNG đọc toàn văn. VO chỉ nói "theo ... qua sách OSTEP" | Trung bình (gián tiếp, đã nêu rõ "qua OSTEP") |
| C4 | Mô tả từng điều kiện (giữ riêng, vừa giữ vừa chờ, không bị giật, chờ vòng tròn) là diễn đạt lại | 4 | S1 (trích nguyên văn ở sources.md) | Cao; diễn đạt lại, fact-checker so lại từng câu |
| C5 | Ví dụ T1 giữ L1 chờ L2, T2 giữ L2 chờ L1 tạo chu trình | 2 | S1; ví dụ gắn nhãn giả định | Cao |
| C6 | "Có khoá chưa chắc đã có deadlock" / deadlock không xảy ra mỗi lần chạy, chỉ khi lịch chạy xen kẽ đúng lúc | 3, 6 | S1 ("does not necessarily occur; rather, it may occur") | Cao |
| C7 | `acquire(timeout=...)` chờ tối đa số giây đó; trả `False` nếu hết giờ | 6–7 | S3 | Cao |
| C8 | Timeout không sửa deadlock, chỉ giúp thoát chờ vô hạn | 7 | Suy ra từ S3 + notes.md (mục Sắc thái); không có câu nguồn nguyên văn | Trung bình (lập luận từ ngữ nghĩa S3, không phải trích nguồn) |
| C9 | Demo bản lỗi: cả A và B hết giờ do timeout của ví dụ; bản sửa: cả hai lấy được cả hai khoá | 7–8 | `research/code/deadlock_demo.py`, `research/code/README.md` (chạy 10/10 lần). Thông tin phụ: `sleep(0.1)` để ép xen kẽ | Cao (đã chạy); chạy lại trước khi quay |
| C10 | Lấy khoá theo thứ tự cố định phá circular wait | 8–9 | S1 | Cao |
| C11 | OSTEP gọi cách này là "probably the most practical prevention technique" | 9 | S1 (trích nguyên văn); VO nói "có lẽ là ... thực dụng nhất", đã gán cho OSTEP | Cao |
| C12 | Thứ tự khoá chỉ là quy ước, ai lờ nó thì hỏng | 9 | S1 ("ordering is just a convention, and a sloppy programmer can easily ignore the locking protocol") | Cao |
| C13 | Hai luồng, hai khoá, Python 3 là ví dụ giả định, không phải hệ thống thật | 1, 6 | Brief + nhãn trên hình | Cao (nhãn bắt buộc có trên hình) |

Điểm cần lưu ý cho fact-checker: (a) mục 3 và 8 là hai chỗ không có trích nguồn trực tiếp; (b) nhịp 9 nói thứ tự khoá "phá circular wait" nhưng VO không khẳng định nó loại bỏ mọi deadlock; (c) VO không nhắc livelock, starvation, trylock, deadlock database, số liệu ngoài đời, hay "Python tự phát hiện deadlock" (đều bỏ có chủ ý theo notes.md); (d) cụm "hết giờ do timeout của ví dụ" phải xuất hiện đúng cả trên VO lẫn On-screen nhịp 7.

## Thuật ngữ tiếng Anh cho `pronunciation.tsv`

Giữ nguyên chữ Latin trong VO và phụ đề; thử biến thể bằng `en_check.py` nếu không ổn định:

| Thuật ngữ | Ghi chú đề xuất |
|---|---|
| deadlock | để nguyên; thử `dead lock` nếu ASR sai |
| Coffman | tên riêng; thử `Coffman` / `Cof man` |
| OSTEP | thử `O S T E P` (tách chữ) và `ostep`; nhiều khả năng không ổn định |
| mutual exclusion | để nguyên |
| hold and wait | để nguyên |
| no preemption | thử `no pre-emption` nếu sai |
| circular wait | để nguyên |
| timeout | để nguyên; thử `time out` |
| sleep | để nguyên |
| Python | để nguyên |

Số trong VO (cột `tts`): 1971 → "một nghìn chín trăm bảy mươi mốt"; 4 → "bốn"; 1 → "một"; 2 → "hai"; "0.1 giây" → "không phẩy một giây"; "1 giây" → "một giây". Các chữ "A", "B" đọc là chữ cái tiếng Anh ("ây", "bi" theo en_check; kiểm tra khi nghe thử). Chữ chạy `1`, `2` sau "khoá" cần kiểm trong `tts_text` của `vo.json`.
