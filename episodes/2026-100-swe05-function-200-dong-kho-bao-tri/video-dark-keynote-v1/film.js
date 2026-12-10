const stage = document.querySelector('#stage');
const ctx = stage.getContext('2d');
const W = stage.width;
const H = stage.height;
const CX = W / 2;
const ACCENT = '#b5a3ff';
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

function statCard(y, label, value, mono = false) {
  surface('result', y, 700, 152);
  text(label, CX, y + 48, { size: 34, color: MUTED, weight: 530 });
  text(value, CX, y + 104, { mono, size: 42, weight: 680 });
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
      rect(191, lineY - 24, 697, 48, 9, '#262644');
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

function extracted(t) {
  const gap = 91 + 39 * eased(t, cuts[3], .64);
  const lift = 24 * (1 - eased(t, cuts[3], .64));
  for (const [index, name] of ['clean_names', 'count_items', 'format_report'].entries()) {
    const y = 818 + gap * (index - 1) + lift;
    const width = 694 - 62 * eased(t, cuts[3], .64);
    frame('function', y, width, 82, { radius: 16, fill: '#202735' });
    text(name, CX, y + 41, { mono: true, size: 42, color: index === 2 ? ACCENT : INK });
  }
}

function lightSweep(t, y, height) {
  const progress = eased(t, .17, 1.15);
  if (progress === 0 || progress === 1) return;
  const beam = 65 + progress * 950;
  const light = ctx.createLinearGradient(beam - 160, 0, beam + 160, 0);
  light.addColorStop(0, '#d1c6ff00');
  light.addColorStop(.5, '#d1c6ff1c');
  light.addColorStop(1, '#d1c6ff00');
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
    [['Hàm 200 dòng,', 'sửa ở đâu?'], 'Ví dụ giả định'],
    ['Một hàm, nhiều việc'],
    ['Sửa câu chữ ở đâu?'],
    ['Tách theo công việc'],
    [['Kiểm tra riêng', 'phép tính']],
    ['Cùng dữ liệu thử'],
  ];
  if (headings[scene]) heading(...headings[scene]);
  ctx.save();
  animatePanel(t, scene);
  switch (scene) {
    case 0:
      surface('main', 629, 720, 397);
      text('Đổi cách trình bày', CX, 736, { size: 49, weight: 690 });
      for (const [index, size] of [308, 398, 264, 336].entries()) {
        const y = 807 + 42 * index;
        rect(CX - size / 2, y, size, 8, 4, index === 3 ? ACCENT : '#45536a');
      }
      lightSweep(t, 629, 397);
      break;
    case 1: {
      const emphasis = t >= hits.format ? 2 : t >= hits.count ? 1 : 0;
      const highlighted = [[1, 2, 3], [4], [5, 6, 7]][emphasis];
      const bottom = codeWindow('Bản rút gọn', code.bad, highlighted);
      strip(['Làm sạch tên', 'Tính số món', 'Trình bày'][emphasis], bottom + 24);
      break;
    }
    case 2: {
      const bottom = codeWindow('Bản rút gọn', code.bad, [7]);
      strip('Trình bày', bottom + 24);
      break;
    }
    case 3:
      if (t < hits.orchestrate) {
        extracted(t);
      } else {
        codeWindow('Sau khi tách', code.fixed, [1, 2, 3], 579);
      }
      break;
    case 4:
      surface('main', 657, 720, 416);
      text(results.isolatedCall, CX, 779, { mono: true, size: 42, weight: 560 });
      if (t >= hits.isolated) {
        rect(240, 841, 600, 1, 0, BORDER);
        text(results.isolatedValue, CX, 944, { mono: true, size: 108, color: ACCENT, weight: 650 });
      }
      break;
    case 5:
      statCard(610, 'Trước', results.before);
      statCard(791, 'Sau', results.after);
      strip('Khớp trong các ca đã thử', 988);
      break;
    case 6:
      surface('main', 625, 720, 421);
      text('Tách theo công việc', CX, 778, { size: 53, weight: 710 });
      rect(248, 843, 584, 1, 0, BORDER);
      text('Chạy lại ca kiểm tra', CX, 917, { size: 51, weight: 680, color: ACCENT });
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
