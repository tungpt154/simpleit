# consistent-hashing — Consistent hashing: chia khoa cho nhieu nut ma it phai di chuyen

- **Tap dung:** ds44 (Dinh Sinh, mot phan), ALG-20 (`2026-087`) · **Cap nhat:** 2026-12-06 · **Trạng thái:** research xong; FACT-CHECK GATE của tập đã `passed` (2026-12-06, fact-checker độc lập — xem `fact-check.md` của tập). Gate kiểm các khẳng định dùng trong tập, không phải mọi dòng trong file này; dùng lại vẫn theo quy tắc ở README.
- **Mot cau:** `hash mod N` lam gan het khoa doi nut khi N doi; vong bam (consistent hashing) chi chuyen khoang 1/(N+1) khoa (ky vong) sang nut moi; virtual nodes can bang tai.

## Khang dinh (nguon da doc lai 2026-12-06)

| # | Khang dinh | Nguon (URL + muc) | Hang | Truy cap | Tu tap |
|---|---|---|---|---|---|
| K1 | `hash(key) mod N`: them/bot shard gan het khoa doi cho, di chuyen du lieu lon; consistent hashing giam xuong "small fraction"; khong can bang map rieng; rebalance co the gay downtime/giam throughput | https://learn.microsoft.com/en-us/azure/architecture/patterns/sharding (Scaling and data movement; Problems and considerations) | A | 2026-12-06 | alg20 S1, ds44 S1 |
| K2 | Ham bam co dien: khi range doi gan nhu moi item bam sang cho moi; "consistent hash function changes minimally as the range changes"; ky vong ti le item doi la toi thieu; Thm 4.4 ky vong giu cho = \|V1∩V2\|/\|V1∪V2\|; "No items move between old buckets" | https://www.cs.princeton.edu/courses/archive/fall09/cos518/papers/chash.pdf (Abstract, §4, §4.2, Thm 4.4) | A | 2026-12-06 | alg20 S2, ds44 S2 |
| K3 | Chord: khoa gan cho nut dau tien theo chieu kim dong ho (successor); nut vao/roi chi lam doi O(1/N) khoa, "the minimum necessary", chi toi/tu nut vao/roi; lech tai giam bang O(log N) virtual nodes; thuc nghiem: khong dung vnode thi co nut khong chua khoa | https://pdos.csail.mit.edu/papers/chord:sigcomm01/chord_sigcomm.pdf (§4.1, §4.2, Thm 1, §6.2) | A | 2026-12-06 | alg20 S3, ds44 S3 |
| K4 | Dynamo (Amazon, 2007): khong gian bam la vong, nut co vi tri, khoa di theo chieu kim dong ho; nut vao/roi chi anh huong lang gieng; mot diem/nut -> phan bo khong deu va khong xet nang luc; virtual nodes (nhieu diem/nut, theo nang luc); nut moi nhan tai tuong duong tu cac nut khac | https://www.allthingsdistributed.com/files/amazon-dynamo-sosp2007.pdf (§4.2) | A | 2026-12-06 | alg20 S4, ds44 S4 |
| K5 | Tu chay (gia dinh, Python 3.9.6, 10.000 khoa, SHA-256): N=4->5: mod 7955 (79,5%), vong 100 vnodes 2049 (20,5%), 0 khoa chuyen giua nut cu tren vong, 5980 chuyen giua nut cu voi mod; 1 diem/nut lech max/mean 1,81 min/mean 0,30, 100 vnodes 1,10/0,88; N=99->100 mod 99,0% vs vong 0,9%; 20 bo khoa 100 vnodes: 19,1-20,7% | `episodes/2026-087-alg20-consistent-hashing-phan-phoi-du-lieu/research/code/consistent_hash_demo.py` + `output.txt` | A (tu chay) | 2026-12-06 | alg20 E1 |

## Sac thai va hieu lam pho bien
- "1/N" la ky vong/xap xi; con so cu the dao dong theo vi tri diem va so vnode (E1: 14,5%..27,7% o N=4->5 tuy vnode).
- Mod N chuyen khoa ca giua nut cu; vong chi chuyen sang nut moi.
- 1 diem/nut co the lech tai manh; vnodes can thiet. Danh doi vnodes: nhieu trang thai dinh tuyen hon (Chord §6.2).
- Karger 1997 dung doan [0,1] + "gan nhat" va nhieu diem/bucket; vong + successor la tu Chord/Dynamo.
- Dynamo 2007 la he noi bo Amazon, khong dong nhat DynamoDB.
- Azure liet ke cac chien luoc khac (lookup, range, geographic) -> khong phai moi he thong phan manh dung vong bam.

## Khong duoc noi (chua co nguon)
- He thong/san pham thuong mai cu the nao dung consistent hashing hom nay (Cassandra, DynamoDB, Redis, Memcached, CDN...). Can doc docs chinh thuc truoc.
- Dung 1/N khoa luon di chuyen; so vnode "chuan"; benchmark/do tre; hot key duoc giai quyet.
- Sự cố thật do mod N (khong co postmortem cong khai da doc).

## Ví dụ và demo dung lai
- Code: `episodes/2026-087-alg20-consistent-hashing-phan-phoi-du-lieu/research/code/` (demo co assert + snippet ~25 dong ASCII).
- Demo ds44 (N=5->6, vnodes 1/10/100/200, 20 lan): `episodes/2026-044-ds44-them-mot-cuon-so-chep-lai-ca-kho/research/code/`.
