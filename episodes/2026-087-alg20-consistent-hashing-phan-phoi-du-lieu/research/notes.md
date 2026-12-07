# Notes — ALG-20 Consistent Hashing

Moi y gan ID nguon (xem `sources.md`). Du lieu demo la **gia dinh** (E1).

## Khang dinh chinh
1. **Hash mod N khi doi N:** gan het khoa doi cho. Azure: `hash(key) mod N` ... "adding or removing a shard reassigns most keys and triggers large-scale data migration" [S1]; Karger: "almost every item would be hashed to a new location" (vi du ham bam co dien) [S2]. Tu chay N=4->5: 7955/10000 (79,5%), ly thuyet N/(N+1)=80% [E1]. Voi N lon: N=99->100 mod doi 99,0% [E1].
   - Dien giai: khoa doi nut khi `h mod N != h mod (N+1)`; voi hash deu, phan khoa giu cho xap xi 1/(N+1) -> doi N/(N+1). (Suy luan toan; mo phong khop, E1.)
2. **Vong bam:** khong gian bam coi la vong (gia tri lon nhat quay ve nho nhat) [S4 §4.2]; moi nut co vi tri tren vong; khoa bam ra vi tri, di theo chieu kim dong ho toi nut dau tien [S4 §4.2, S3 §4.2 "successor(k) is the first node clockwise from k"].
3. **Them/bot nut chi anh huong lang gieng:** "departure or arrival of a node only affects its immediate neighbors and other nodes remain unaffected" [S4 §4.2]; khi nut n vao, mot so khoa cua successor chuyen sang n [S3 §4.2]; "No items move between old buckets" [S2 §4.2]. Mo phong: 0 khoa chuyen giua nut cu tren vong; mod N: 5980/10000 khoa chuyen giua nut cu [E1].
4. **Khoang 1/N khoa di chuyen:** Chord: "only an O(1/N) fraction of the keys are moved ... the minimum necessary to maintain a balanced load" [S3 §4.1]; Karger Thm 4.4: ky vong ti le giu cho = |V1∩V2|/|V1∪V2| (-> 1/(N+1) doi khi them 1 nut) [S2]. Mo phong (100 vnodes): N=4->5 20,5%, N=9->10 9,9%, N=99->100 0,9% [E1]. Chi la **ky vong/xap xi**; 20 bo khoa: 19,1%..20,7% [E1].
5. **Van de: phan bo khong deu neu moi nut 1 diem:** "random position assignment of each node on the ring leads to non-uniform data and load distribution" [S4 §4.2]; Chord §6.2: "some nodes store no keys" khi khong dung vnode [S3]. Mo phong 1 diem/nut: max/mean 1,81, min/mean 0,30 [E1].
6. **Virtual nodes:** moi nut vat ly nhan nhieu diem tren vong [S4 §4.2; S2 §4.2; S3 §4.2/Thm 1]. Giam lech tai (E1: 100 vnodes max/mean 1,10 min/mean 0,88; 200: 1,08/0,93). Khi them nut moi, no nhan tai "roughly equivalent" tu moi nut khac [S4]; so vnode co the theo nang luc nut [S4]. Danh doi: ton bo nho/bang dinh tuyen tang [S3 §6.2, "routing table space usage will increase" — Chord].
7. **Khong can bang tra rieng:** hash strategy "doesn't require maintenance of a separate mapping state" [S1] (so voi lookup/directory sharding).
8. **Vi sao quan trong:** di chuyen du lieu co gia: "Rebalancing moves data between shards and often causes downtime or reduced throughput" [S1]. Voi cache: khi ham doi, "all cached data is useless" [S2 §4] (bai bao ve cache web).

## Ngu canh lich su (de dung neu can, dung ten day du)
- Y tuong tu Karger et al., STOC 1997 (bai toan cache web, hot spot) [S2]; ung dung trong Chord 2001 [S3] va Dynamo 2007 [S4]. Khong khang dinh "ai dung hien nay".

## Hieu lam va sac thai (cho scriptwriter)
- "1/N khoa" la **ky vong/xap xi**, khong dam bao chinh xac; voi it vnode co the lech (1 diem/nut: 27,7% o N=4->5, 100 vnodes 20,5%, mot lan chay). Noi "khoang 1/N" / "xap xi", khong noi "dung 1/N".
- Mod N khong chi doi sang nut moi: khoa chuyen **giua cac nut cu** (5980/10000) — day chinh la phan lang phi. Tren vong khoa chi chuyen sang nut moi.
- Vong **khong** hoat dong "duoc" hoan hao: 1 diem/nut co the lech tai manh; virtual nodes la phan can thiet de can bang, khong phai tuy chon trang tri.
- Consistent hashing khong tu dong lam hai doi tuong "can bang": hot key (mot khoa rat nong) van don vao mot nut. (Suy luan; khong co nguon trong tap nay -> neu nhac phai ghi gioi han, hoac bo.)
- Khong phai moi he thong phan manh dung vong bam (vd co the dung slot/bang tra/range) — Azure liet ke lookup, range, hash, geographic [S1]. Khong ten he thong cu the.
- Ten goi: Dynamo 2007 la paper noi bo Amazon, khong dong nhat voi dich vu DynamoDB hom nay; khong noi.
- Paper Karger dung doan [0,1] va "gan nhat", khong ve "vong kim dong ho"; vong + successor la cach trinh bay cua Chord/Dynamo [S2 vs S3, S4]. Noi "vong bam" la dung va pho bien, nhung khong gan hinh vong cho Karger 1997.
- Thuat ngu: "vnode/virtual node" (Dynamo, Chord) vs "bucket/replicated points" (Karger).

## Goi y vi du mo dau (gia dinh, khong ten cong ty)
- Cache/shard 4 nut -> them nut thu 5: mod N lam ~80% khoa doi cho (cache nguoi: mat gan het); vong ~20%. Tat ca du lieu E1 la gia dinh, nhan ro "vi du mo phong".
- Khong co postmortem cong khai nao da doc trong tap nay; khong dung.

## Khong tim duoc nguon
Xem `sources.md` muc cuoi (he thong thuong mai cu the, so vnode "chuan", benchmark/do tre, "dung 1/N", hot key).
