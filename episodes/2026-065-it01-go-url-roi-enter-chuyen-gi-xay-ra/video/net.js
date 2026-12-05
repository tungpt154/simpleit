// Sơ đồ IT-01: hành trình của một yêu cầu web. Mạng TỰ DỰNG (ẩn dụ), không phải mạng thật.
// Đơn vị G = 1 bước lưới = 100 đơn vị thế giới; x sang đông, y xuống nam. Tám hướng (0/45/90°).
// ST: id: [x, y, dòng nhỏ, tên ga, tier]; tier 1/2/3 = có nhãn, 9 = điểm uốn không vẽ (mốc cho đầu bút).
// Chữ trong ST là chữ từ cột On-screen của script (xem storyboard.md, bảng "Chữ trên màn hình").
(function () {
const G = 100;
const ST = {
  S1: [-1.2, 0.0, 'BƯỚC 1', 'TÁCH URL', 1],
  S2: [-1.2, 1.25, 'BƯỚC 2', 'DNS', 2],
  S3: [-1.2, 2.5, 'BƯỚC 3', 'TCP', 2],
  S4: [-0.5, 3.9, 'BƯỚC 4', 'TLS', 2],
  S5: [-0.5, 5.15, 'BƯỚC 5', 'HTTP', 2],
  S6: [-1.2, 6.55, 'BƯỚC 6', 'HIỂN THỊ', 1],
  CA: [1.5, 2.6, 'CACHE /', 'DÙNG LẠI KẾT NỐI', 3],
  // mốc uốn (không vẽ)
  HW1: [-1.7, 0.0, '', '', 9], HW2: [-1.7, 3.9, '', '', 9], HW3: [-1.7, 1.2, '', '', 9], HW4: [-1.7, 2.6, '', '', 9],
  CW1: [1.5, 0.0, '', '', 9], CW2: [1.5, 5.15, '', '', 9], CW3: [1.5, 1.2, '', '', 9], CW4: [1.5, 4.0, '', '', 9],
  RB1: [-1.2, 3.2, '', '', 9], PB1: [-0.5, 5.85, '', '', 9],
  // tuyến trang trí (không tên, không chạm ga nào)
  DA1: [-5.3, -2.4, '', '', 9], DA2: [-5.3, 1.6, '', '', 9], DA3: [-4.7, 2.2, '', '', 9], DA4: [-4.7, 7.6, '', '', 9],
  DB1: [5.9, -1.6, '', '', 9], DB2: [5.9, 3.4, '', '', 9], DB3: [5.2, 4.1, '', '', 9], DB4: [5.2, 8.4, '', '', 9],
};
const LINES = [
  // đáy: tuyến trang trí
  { id: 'D1', color: '#a9cfc8', mode: 'light', route: ['DA1', 'DA2', 'DA3', 'DA4'] },
  { id: 'D2', color: '#e2c98e', mode: 'light', route: ['DB1', 'DB2', 'DB3', 'DB4'] },
  // Yêu cầu (đỏ, accent): ga 1 -> 5; ga 4 -> 5 nằm trong "đường hầm" (HTTP đi trong kết nối đã mã hoá)
  { id: 'Y', color: '#e3002b', route: ['S1', 'S2', 'S3', 'RB1', 'S4', 'S5'], tunnel: [['S4', 'S5']] },
  // https (xanh lá): rời ga 1, ĐẾN ga 4 -> ga 4 thành điểm đổi tuyến
  { id: 'H', color: '#1f9d57', route: ['S1', 'HW1', 'HW3', 'HW4', 'HW2', 'S4'], noMinor: true },
  // Phản hồi (navy): rời ga 5, tới ga 6; trong hầm đến hết đoạn chéo
  { id: 'P', color: '#24346e', route: ['S5', 'PB1', 'S6'], tunnel: [['S5', 'PB1']] },
  // Cache (tím, mảnh): đi tắt ga 1 -> CACHE -> ga 5
  { id: 'C', color: '#7a5fa8', mode: 'light', route: ['S1', 'CW1', 'CW3', 'CA', 'CW4', 'CW2', 'S5'] },
];
function pt(it) {
  if (typeof it === 'string') { const s = ST[it]; if (!s) throw new Error('no station ' + it); return [s[0], s[1]]; }
  if (typeof it[0] === 'string') { const s = ST[it[0]]; return [s[0] + it[1], s[1] + it[2]]; }
  return [it[0], it[1]];
}
const sid = it => typeof it === 'string' ? it : (typeof it[0] === 'string' ? it[0] : null);
function expand(route) {
  const out = [], ids = []; let diagFirst = false;
  for (const it of route) {
    if (it === '/') { diagFirst = true; continue; }
    const p = pt(it);
    if (out.length) {
      const a = out[out.length - 1], dx = p[0] - a[0], dy = p[1] - a[1], ax = Math.abs(dx), ay = Math.abs(dy);
      if (ax > 1e-6 && ay > 1e-6 && Math.abs(ax - ay) > 1e-6) throw new Error('đoạn không nằm trên 8 hướng: ' + JSON.stringify([a, p]));
    }
    out.push(p); ids.push(sid(it)); diagFirst = false;
  }
  return { pts: out, ids };
}
window.NET = { G, ST, LINES, WATER: [], LINKS: [], pt, sid, expand };
})();
