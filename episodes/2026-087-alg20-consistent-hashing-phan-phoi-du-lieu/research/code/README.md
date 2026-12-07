# research/code — ALG-20 (consistent hashing)

Tat ca du lieu la **gia dinh** (khoa `key-0`..`key-9999`, nut A..E). Khong co du lieu he thong that.

## File
- `consistent_hash_demo.py` — ban day du co assert: so khoa phai doi nut khi N -> N+1, `hash mod N` vs vong bam (successor theo chieu kim dong ho, wrap-around), vnodes 1/10/100/200; kiem tra tinh don dieu (khoa chuyen tren vong chi sang nut moi); N = 4, 9, 19, 99; 20 bo khoa khac nhau.
- `snippet.py` — ban rut gon (ASCII, ~25 dong) co the hien tren man hinh: N=4 -> 5, vnodes=100.
- `output.txt`, `snippet_output.txt` — output that.

## Moi truong
- macOS (Darwin), Python 3.9.6, chi thu vien chuan (`hashlib`, `bisect`, `statistics`). Chay 2026-12-06T14:26Z.
- Lenh: `python3 -I consistent_hash_demo.py` va `python3 -I snippet.py`. Tat dinh (SHA-256, khong dung `random`).

## Ket qua chinh (10.000 khoa, N=4 -> 5)
| Cach chia | Khoa doi nut |
|---|---|
| `hash mod N` | 7955 / 10000 (79,5%; ly thuyet N/(N+1) = 80%) |
| Vong, 100 vnodes/nut | 2049 / 10000 (20,5%; ky vong 1/(N+1) = 20%) |
| Vong, 1 diem/nut | 2774 (27,7%) — lech tai: max/mean 1,81, min/mean 0,30 |
| Vong, 10 vnodes | 1449 (14,5%) — max/mean 1,46, min/mean 0,75 |
| Vong, 200 vnodes | 1868 (18,7%) — max/mean 1,08, min/mean 0,93 |

- Tren vong: 0 khoa chuyen sang nut CU (don dieu). `mod N`: 5980 khoa chuyen giua hai nut cu.
- So tren vong la **mot lan chay**, dao dong quanh 1/(N+1) (20 bo khoa, 100 vnodes: 19,1%..20,7%, TB 19,9%). Khong noi "dung 20%" tren hinh; noi "khoang".
- N=99->100: mod 99,0% vs vong 0,9%.
