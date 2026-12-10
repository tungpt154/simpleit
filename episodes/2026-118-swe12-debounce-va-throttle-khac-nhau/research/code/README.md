Chay: `python3 -B onscreen_sim.py` (Python 3.9.6, chi dung thu vien chuan; ket qua trong output.txt, onscreen.json).
Day la MO PHONG voi dau thoi gian GIA DINH (ms), dong ho gia, khong sleep. Khong phai lodash hay thu vien that.
Mo hinh: debounce = trailing-edge only; throttle = leading-edge only (cach "thuong dung" theo MDN, S1/S2).
Lodash mac dinh khac (debounce leading=false trailing=true; throttle ca hai true, S3), nen so ngay chay cua throttle thu vien that co the them mot lan cuoi dot.
Khong rut ra ket luan ve toc do hay gia tri wait "chuan".
