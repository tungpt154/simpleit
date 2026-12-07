const stage = document.querySelector('#stage');
const ctx = stage.getContext('2d');
const W = stage.width;
const H = stage.height;
const CX = W / 2;
const ACCENT = '#6ff3da';
const INK = '#f2f6fa';
const MUTED = '#b5bfce';
const BORDER = 'rgba(218,234,255,.13)';
const CAPTION_BOTTOM = 1424;
const { duration, cuts, hits, cues, code, results } = await fetch('timeline.json').then(response => response.json());
const vietnamese = 'Đđ Àà Ảả Ạạ Ắắ Ặặ Ấấ Ậậ Ếế Ệệ Ốố Ộộ Ớớ Ợợ Ứứ Ựự';
await Promise.all([
  document.fonts.load('500 40px Inter', vietnamese),
  document.fonts.load('700 66px Inter', vietnamese),
  document.fonts.load('500 36px JetBrains', vietnamese),
]);

const layout = [];
const clamp = value => Math.max(0, Math.min(1, value));
const smooth = value => {
  const x = clamp(value);
  return x * x * (3 - 2 * x);
};
const eased = (t, start, length = 0.28) => smooth((t - start) / length);

function rect(x, y, width, height, radius, fill, border) {
  ctx.beginPath();
  ctx.roundRect(x, y, width, height, radius);
  ctx.fillStyle = fill;
  ctx.fill();
  if (border) {
    ctx.strokeStyle = border;
    ctx.lineWidth = 1;
    ctx.stroke();
  }
}

function text(value, x, y, { size = 45, color = INK, weight = 600, align = 'center', mono = false } = {}) {
  ctx.font = `${weight} ${size}px ${mono ? 'JetBrains' : 'Inter'}`;
  ctx.letterSpacing = mono ? '0.1px' : '0px';
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillStyle = color;
  ctx.fillText(value, x, y);
  const metrics = ctx.measureText(value);
  const matrix = ctx.getTransform();
  layout.push({
    text: value, kind: 'text',
    left: matrix.a * (x - metrics.actualBoundingBoxLeft) + matrix.e,
    right: matrix.a * (x + metrics.actualBoundingBoxRight) + matrix.e,
    top: matrix.d * (y - metrics.actualBoundingBoxAscent) + matrix.f,
    bottom: matrix.d * (y + metrics.actualBoundingBoxDescent) + matrix.f,
  });
}

function frame(name, y, width, height, { radius = 26, fill = '#121923', border = BORDER } = {}) {
  const x = CX - width / 2;
  rect(x, y, width, height, radius, fill, border);
  const matrix = ctx.getTransform();
  layout.push({
    kind: name, left: matrix.a * x + matrix.e, right: matrix.a * (x + width) + matrix.e,
    top: matrix.d * y + matrix.f, bottom: matrix.d * (y + height) + matrix.f,
  });
}

function background() {
  const lift = ctx.createRadialGradient(540, 300, 16, 540, 780, 1200);
  lift.addColorStop(0, '#202d3d');
  lift.addColorStop(0.48, '#101722');
  lift.addColorStop(1, '#090c11');
  ctx.fillStyle = lift;
  ctx.fillRect(0, 0, W, H);
  ctx.lineWidth = 1;
  for (const [minor, major] of [[48, .032], [192, .030]]) {
    ctx.strokeStyle = `rgba(218,235,255,${major})`;
    ctx.beginPath();
    for (let x = CX % minor; x < W; x += minor) {
      ctx.moveTo(x + 0.5, 0);
      ctx.lineTo(x + 0.5, H);
    }
    for (let y = 0; y < H; y += minor) {
      ctx.moveTo(0, y + 0.5);
      ctx.lineTo(W, y + 0.5);
    }
    ctx.stroke();
  }
  const vignette = ctx.createRadialGradient(CX, 936, 320, CX, 936, 1170);
  vignette.addColorStop(0, '#0000');
  vignette.addColorStop(1, '#0009');
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, W, H);
}

function heading(title, label) {
  const lines = Array.isArray(title) ? title : [title];
  layout.push({ kind: 'heading', left: 180, right: 900, top: 288, bottom: 505 });
  if (label) text(label, CX, 319, { size: 34, color: MUTED, weight: 520 });
  lines.forEach((line, index) => {
    const y = lines.length === 1 ? 421 : 399 + index * 78;
    text(line, CX, y, { size: 64, weight: 710 });
  });
}

function surface(name, y, width, height) {
  ctx.save();
  ctx.shadowColor = '#030609b0';
  ctx.shadowBlur = 54;
  ctx.shadowOffsetY = 24;
  frame(name, y, width, height);
  ctx.restore();
  rect(CX - width / 2 + 16, y + 1, width - 32, 1, 0, '#d1e9ff1f');
}

function codeWindow(label, lines, selected, y = 543) {
  const height = 143 + 53 * lines.length;
  surface('main', y, 720, height);
  text(label, CX, y + 47, { size: 34, color: MUTED, weight: 520 });
  rect(203, y + 85, 674, 1, 0, BORDER);
  lines.forEach((line, index) => {
    const lineY = y + 126 + index * 53;
    const active = selected.includes(index);
    if (active) {
      rect(191, lineY - 24, 697, 48, 9, '#183a40');
      rect(192, lineY - 16, 3, 32, 1, ACCENT);
    }
    text(line, 200, lineY, { mono: true, size: 36, weight: 500, align: 'left', color: active ? ACCENT : INK });
  });
  return y + height;
}

function strip(label, y, width = 638) {
  frame('strip', y, width, 72, { radius: 15, fill: '#1c2635' });
  text(label, CX, y + 36, { size: 40, weight: 630 });
}

function checklist(t, labels, switches) {
  const active = switches.filter(time => t >= time).length;
  labels.forEach((label, index) => {
    const y = 624 + index * 118;
    frame('item', y, 704, 91, {
      radius: 17,
      fill: index === active ? '#183a40' : '#1c2635',
      border: index === active ? '#6ff3da65' : BORDER,
    });
    text(label, CX, y + 45, {
      size: 38,
      color: index === active ? ACCENT : INK,
      weight: 650,
    });
  });
}

function route(y, label, result, t, hit) {
  if (t < hit) return;
  const progress = eased(t, hit, .24);
  rect(CX - 2, y - 28, 4, 24 * progress, 2, ACCENT);
  frame('route', y, 652, 104, { radius: 20, fill: '#1a3038', border: '#6ff3da40' });
  text(label, 446, y + 52, { size: 39, weight: 650 });
  rect(607, y + 17, 229, 70, 14, '#111e26');
  text(result.after, 721, y + 52, { size: 39, mono: true, weight: 650, color: ACCENT });
}

function comparison(rows) {
  const y = 614;
  surface('main', y, 720, 413);
  text('Trước', 641, y + 55, { size: 35, color: MUTED, weight: 560 });
  text('Sau', 797, y + 55, { size: 35, color: MUTED, weight: 560 });
  rows.forEach((row, index) => {
    const top = y + 94 + index * 141;
    frame('case', top, 662, 113, { radius: 17, fill: '#1b2735' });
    rect(719, top + 23, 1, 67, 0, '#405264');
    text(row.input, 232, top + 56, { size: 42, align: 'left', weight: 640 });
    text(row.before, 641, top + 56, { size: 36, mono: true, weight: 550 });
    text(row.after, 797, top + 56, { size: 36, mono: true, weight: 650, color: ACCENT });
  });
}

function lightSweep(t, y, height) {
  const progress = eased(t, .17, 1.15);
  if (progress === 0 || progress === 1) return;
  const beam = 65 + progress * 950;
  const light = ctx.createLinearGradient(beam - 160, 0, beam + 160, 0);
  light.addColorStop(0, '#a0ffed00');
  light.addColorStop(.5, '#a0ffed1c');
  light.addColorStop(1, '#a0ffed00');
  rect(180, y, 720, height, 26, light);
}

function animatePanel(t, scene) {
  const local = t - cuts[scene];
  const arrival = scene === 0 ? 1 : eased(t, cuts[scene], .32);
  const next = cuts[scene + 1] ?? duration + 1;
  const departure = 1 - eased(t, next - .18, .18);
  const Y = 850;
  const sizeY = .78 + .22 * Math.min(arrival, departure);
  const sizeX = .96 + .04 * arrival;
  const lift = scene === 2 || scene === 4 ? -18 : 26;
  ctx.translate(CX, Y + (1 - smooth(local / .32)) * lift * (scene > 0));
  ctx.scale(sizeX, sizeY);
  ctx.translate(-CX, -Y);
}

function drawScene(scene, t) {
  const headings = [
    [['Còn chỗ,', 'nhưng đã đóng'], 'Ví dụ giả định'],
    ['Hai tầng kiểm tra'],
    ['Trả về sớm'],
    [['Hết chỗ', 'hay còn chỗ?']],
    ['Cùng kết quả'],
    ['Kiểm tra đóng trước'],
    ['Lợi ích trong ví dụ'],
    [['Dễ bảo trì', 'và mở rộng']],
    [['Bỏ qua phần', 'không cần chạy']],
    ['Khi nào nên dùng?'],
    ['Những ca cần dừng'],
    ['Khi nào cần cân nhắc?'],
  ];
  if (headings[scene]) heading(...headings[scene]);
  ctx.save();
  animatePanel(t, scene);
  switch (scene) {
    case 0:
      surface('main', 604, 720, 496);
      strip('Còn chỗ', 654);
      strip('Đã đóng đăng ký', 755);
      rect(CX - 2, 865, 4, 35, 2, ACCENT);
      rect(253, 912, 574, 118, 18, '#1a3038');
      text('Kết quả nào?', CX, 972, { size: 51, weight: 690 });
      lightSweep(t, 604, 496);
      break;
    case 1: {
      const index = t >= hits.nestedOK ? 3 : t >= hits.nestedCheck ? 2 : 1;
      const bottom = codeWindow('Điều kiện lồng nhau', code.bad, [index], 549);
      const indent = index - 1;
      // The track mirrors the indentation of these three source lines.
      rect(232, bottom + 65, 616, 2, 1, '#354657');
      for (let notch = 0; notch < 3; notch++) {
        const x = 436 + notch * 104;
        rect(x - 8, bottom + 58, 16, 16, 8, notch === indent ? ACCENT : '#485a6c');
      }
      break;
    }
    case 2: {
      const bottom = codeWindow('Early return · trả về sớm', code.fixed,
        t >= hits.closedExit ? [2] : [1], 544);
      route(bottom + 37, results[0].label, results[0], t, hits.closedExit);
      break;
    }
    case 3: {
      const normal = t >= hits.normalExit;
      const bottom = codeWindow('Các nhánh còn lại', code.fixed,
        normal ? [5] : t >= hits.fullExit ? [4] : [3], 544);
      route(bottom + 37, results[normal ? 2 : 1].label, results[normal ? 2 : 1], t,
        normal ? hits.normalExit : hits.fullExit);
      break;
    }
    case 4:
      comparison([results[1], results[2]]);
      break;
    case 5:
      comparison([results[0], results[3]]);
      if (t >= hits.both) strip('Ưu tiên lý do đã đóng', 1077, 664);
      break;
    case 6: {
      const benefit = t >= hits.benefitMain ? 2 : t >= hits.benefitOutcome ? 1 : 0;
      const labels = ['Giảm độ lồng nhau', 'Dễ đọc: điều kiện cạnh kết quả', 'Nhánh hợp lệ nằm cuối hàm'];
      const selected = [[1, 3], [1, 2], [5]][benefit];
      const bottom = codeWindow('Sau khi viết lại', code.fixed, selected, 544);
      strip(labels[benefit], bottom + 37, 684);
      break;
    }
    case 7:
      checklist(t, ['Giảm độ phức tạp khi đọc luồng',
        'Dễ bảo trì và mở rộng', 'Giữ thứ tự ưu tiên'], [hits.maintain, hits.priority]);
      break;
    case 8: {
      const bottom = codeWindow('Dừng trước khi kiểm tra số chỗ', code.fixed, [1, 2], 544);
      strip('Đã đóng → bỏ qua bước sau', bottom + 37, 684);
      break;
    }
    case 9:
      checklist(t, ['Đầu vào không hợp lệ', 'Thiếu quyền',
        'Trạng thái chưa phù hợp'], [hits.permission, hits.state]);
      break;
    case 10:
      checklist(t, ['Trường hợp biên (edge case)', 'Nhiều điều kiện buộc dừng',
        'Kiểm ca có nhiều lý do cùng đúng'], [hits.manyGuards, hits.overlapCheck]);
      break;
    case 11:
      checklist(t, ['Nhiều điểm trả về rải rác', 'Dọn tài nguyên trên mọi lối thoát',
        'Python · with / try…finally'], [hits.resources, hits.cleanup]);
      break;
    default:
      surface('main', 601, 720, 478);
      text('Follow kênh và ấn thích', CX, 735, { size: 53, weight: 710 });
      text('để không bỏ lỡ video mới!', CX, 807, { size: 50, weight: 660 });
      rect(244, 881, 592, 1, 0, BORDER);
      text('Giọng đọc tạo bằng TTS (AI)', CX, 969, { size: 35, color: MUTED, weight: 530 });
  }
  ctx.restore();
}

function caption(cue, t) {
  const lines = cue.text.split('\n');
  const height = lines.length === 1 ? 86 : 133;
  const offset = 10 * (1 - eased(t, cue.t0, .16));
  const top = CAPTION_BOTTOM - height + offset;
  ctx.save();
  ctx.globalAlpha = 0.78 + 0.22 * eased(t, cue.t0, .16);
  frame('caption', top, 710, height, { radius: 23, fill: '#161e2b', border: '#d8eaff31' });
  rect(CX - 4, top - 3, 8, 8, 4, ACCENT);
  lines.forEach((line, i) => {
    text(line, CX, top + (lines.length === 1 ? 43 : 43 + i * 47), { size: 40, weight: 530 });
  });
  ctx.restore();
}

function render(t) {
  layout.length = 0;
  ctx.resetTransform();
  background();
  const scene = cuts.findLastIndex(time => time <= t);
  drawScene(scene, t);
  const cue = cues.find(item => item.burn && item.t0 <= t && t < item.t1);
  if (cue && !new URLSearchParams(location.search).has('nosub')) caption(cue, t);
}

window.DUR = duration;
window.render = render;
window.inspectLayout = time => {
  render(time);
  return layout.slice();
};
window.READY = true;
