const stage = document.querySelector('#stage');
const ctx = stage.getContext('2d');
const W = stage.width;
const H = stage.height;
const CX = W / 2;
const ACCENT = '#76f6bd';
const ALERT = '#ff8b8d';
const INK = '#f2f6fa';
const MUTED = '#b5bfce';
const BORDER = 'rgba(218,234,255,.13)';
const CAPTION_BOTTOM = 1424;
const { duration, cuts, hits, cues, code } = await fetch('timeline.json').then(response => response.json());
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
  layout.push({ kind: 'heading', left: 180, right: 900, top: 316, bottom: 495 });
  if (label) text(label, CX, 345, { size: 34, color: MUTED, weight: 520 });
  text(title, CX, 426, { size: 65, weight: 710 });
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

function icon(kind, x, y, color) {
  ctx.beginPath();
  ctx.strokeStyle = color;
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  if (kind === 'tick') {
    ctx.moveTo(x - 13, y);
    ctx.lineTo(x - 4, y + 9);
    ctx.lineTo(x + 15, y - 11);
  } else if (kind === 'cross') {
    ctx.moveTo(x - 10, y - 10);
    ctx.lineTo(x + 10, y + 10);
    ctx.moveTo(x + 10, y - 10);
    ctx.lineTo(x - 10, y + 10);
  } else {
    ctx.roundRect(x - 13, y - 17, 26, 34, 4);
    ctx.moveTo(x - 6, y);
    ctx.lineTo(x + 6, y);
    ctx.moveTo(x - 6, y + 8);
    ctx.lineTo(x + 6, y + 8);
  }
  ctx.stroke();
}

function row(y, value, glyph, color = MUTED, width = 608) {
  frame('row', y, width, 102, { radius: 17, fill: '#1a2431' });
  const x = CX - width / 2 + 53;
  rect(x - 26, y + 25, 52, 52, 13, '#243345');
  icon(glyph, x, y + 51, color);
  text(value, x + 49, y + 51, { size: 43, align: 'left', color: INK });
}

function receipt({ title, top, successful, shown = true }) {
  surface('main', top, 720, 425);
  text(title, CX, top + 64, { size: 38, color: MUTED, weight: 530 });
  row(top + 120, successful ? 'Tệp đã được tạo' : 'Đã xuất báo cáo',
    successful ? 'file' : 'tick', successful ? MUTED : ACCENT);
  if (shown) {
    row(top + 254, successful ? 'Đã xuất báo cáo' : 'Tệp chưa được tạo',
      successful ? 'tick' : 'cross', successful ? ACCENT : ALERT);
  }
}

function trace(y) {
  frame('trace', y, 662, 149, {
    radius: 18, fill: '#2d202b', border: '#ff8b8d45',
  });
  text('PermissionError', CX, y + 49, { size: 38, mono: true, color: ALERT });
  text('Không có quyền ghi', CX, y + 105, { size: 38, color: INK });
}

function highlight(y, amount) {
  rect(200, y - 24, 680, 48, 10, `rgba(118,246,189,${0.06 + 0.10 * amount})`);
  rect(200, y - 18, 4, 36, 2, ACCENT);
}

function codeWindow(lines, active, t, moveAt, y, height) {
  surface('main', y, 720, height);
  text('Trích hàm xuất', CX, y + 47, { size: 34, color: MUTED, weight: 520 });
  rect(208, y + 85, 664, 1, 0, BORDER);
  lines.forEach((line, i) => {
    const lineY = y + 123 + i * 52;
    if (i === active) highlight(lineY, 1 - eased(t, moveAt, .52));
    text(line, 218, lineY, { mono: true, size: 36, weight: 500, align: 'left', color: i === active ? ACCENT : INK });
  });
}

function lightSweep(t, y, height) {
  const progress = eased(t, .17, 1.15);
  if (progress === 0 || progress === 1) return;
  const beam = 65 + progress * 950;
  const light = ctx.createLinearGradient(beam - 160, 0, beam + 160, 0);
  light.addColorStop(0, '#c1ffea00');
  light.addColorStop(.5, '#c1ffea1c');
  light.addColorStop(1, '#c1ffea00');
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
    ['Tệp đâu rồi?', 'Ví dụ giả định'],
    ['Ghi báo cáo', 'Ví dụ giả định'],
    ['Lỗi bị bỏ qua'],
    ['Cùng một lần chạy'],
    ['Để lỗi truyền lên'],
    ['Ghi được tệp'],
  ];
  if (headings[scene]) heading(...headings[scene]);
  ctx.save();
  animatePanel(t, scene);
  switch (scene) {
    case 0:
      receipt({ title: 'Tác vụ báo thành công', top: 621, successful: false });
      lightSweep(t, 621, 425);
      break;
    case 1:
      surface('main', 650, 720, 350);
      row(703, 'Ghi báo cáo', 'file');
      if (t >= hits.permission) trace(839);
      break;
    case 2: {
      const moveAt = t >= hits.falseSuccess ? hits.falseSuccess : hits.skip;
      const active = t >= hits.falseSuccess ? 5 : t >= hits.skip ? 4 : 2;
      codeWindow(code.bad, active, t, moveAt, 536, 432);
      if (t >= hits.falseSuccess) row(1009, 'Đã xuất báo cáo', 'tick', ACCENT);
      break;
    }
    case 3:
      receipt({ title: 'Tác vụ báo thành công', top: 621, successful: false });
      break;
    case 4:
      codeWindow(code.fixed, 1, t, cuts[scene], 578, 301);
      if (t >= hits.propagate) {
        text('Trích kết quả', CX, 939, { size: 34, color: MUTED, weight: 530 });
        trace(983);
      }
      break;
    case 5:
      receipt({ title: 'Ghi báo cáo', top: 621, successful: true, shown: t >= hits.trueSuccess });
      break;
    case 6:
      surface('main', 635, 720, 402);
      text('Báo xong sau', CX, 782, { size: 80, weight: 710 });
      text('khi ghi xong', CX, 895, { size: 80, weight: 710, color: ACCENT });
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
