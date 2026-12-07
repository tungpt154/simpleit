const canvas = document.querySelector('#stage');
const ctx = canvas.getContext('2d');
const CX = canvas.width / 2;
const INK = '#201733';
const PAPER = '#fff6db';
const WHITE = '#fffdf6';
const PINK = '#ff8da8';
const MINT = '#b8f6bd';
const SUNNY = '#ffee9c';
const { duration, cuts, hits, cues, code, fixtures } = await fetch('timeline.json').then(response => response.json());

const characters = 'Đđ Àà Ảả Ạạ Ắắ Ặặ Ấấ Ậậ Ếế Ệệ Ốố Ộộ Ớớ Ợợ Ứứ Ựự';
await Promise.all([
  document.fonts.load('860 72px Inter', characters),
  document.fonts.load('750 39px Inter', characters),
  document.fonts.load('600 41px JetBrains', characters),
]);

const sets = {
  quiz: { base: '#bcaaff', pattern: '#a993ee', floor: '#a58ae9', type: 'stripes' },
  test: { base: '#a3e9f3', pattern: '#7bd7e7', floor: '#65bfd3', type: 'dots' },
  fix: { base: '#ffe085', pattern: '#f8cd65', floor: '#edb852', type: 'stripes' },
  close: { base: '#ffb8d1', pattern: '#f69abf', floor: '#ef83ad', type: 'dots' },
};
const layouts = [];
const clamp = x => Math.max(0, Math.min(1, x));

function pop(t, hit) {
  const x = clamp((t - hit) / .30) - 1;
  return 1 + 2.3 * x ** 3 + 1.3 * x ** 2;
}

function shape(x, y, w, h, r, fill, stroke = null, outline = 0) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.fillStyle = fill;
  ctx.fill();
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = outline;
    ctx.stroke();
  }
}

function bounds(kind, left, top, right, bottom, value) {
  const m = ctx.getTransform();
  layouts.push({
    kind, text: value,
    left: m.a * left + m.e, right: m.a * right + m.e,
    top: m.d * top + m.f, bottom: m.d * bottom + m.f,
  });
}

function card(kind, y, w, h, fill = PAPER, offset = 12) {
  const x = CX - w / 2;
  shape(x + offset, y + offset, w, h, 28, INK);
  shape(x, y, w, h, 28, fill, INK, 6);
  bounds(kind, x, y, x + w, y + h);
}

function word(value, x, y, {
  size = 52, weight = 820, fill = INK, mono = false, outline = false, align = 'center',
} = {}) {
  ctx.font = `${weight} ${size}px ${mono ? 'JetBrains' : 'Inter'}`;
  ctx.letterSpacing = mono ? '0.1px' : '0px';
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.lineJoin = 'round';
  if (outline) {
    ctx.strokeStyle = INK;
    ctx.lineWidth = size * .125;
    ctx.strokeText(value, x, y);
  }
  ctx.fillStyle = fill;
  ctx.fillText(value, x, y);
  const metrics = ctx.measureText(value);
  const padding = outline ? size * .0625 : 0;
  bounds('text',
    x - metrics.actualBoundingBoxLeft - padding, y - metrics.actualBoundingBoxAscent - padding,
    x + metrics.actualBoundingBoxRight + padding, y + metrics.actualBoundingBoxDescent + padding, value);
}

function title(lines, { badge, size = 70 } = {}) {
  const y = lines.length === 1 ? 430 : 374;
  bounds('title', 181, 305, 899, badge ? 588 : 530);
  lines.forEach((value, index) => word(value, CX, y + 94 * index, { size, fill: WHITE, outline: true }));
  if (badge) {
    card('badge', 523, 386, 64, PAPER, 5);
    word(badge, CX, 555, { size: 32, weight: 770 });
  }
}

function drawStage(t, set) {
  const { width, height } = canvas;
  ctx.fillStyle = set.base;
  ctx.fillRect(0, 0, width, height);
  ctx.fillStyle = set.pattern;
  if (set.type === 'stripes') {
    const shift = (t * 24) % 164;
    for (let x = -164 + shift; x < width + 810; x += 164) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x + 54, 0);
      ctx.lineTo(x - 710, height);
      ctx.lineTo(x - 764, height);
      ctx.fill();
    }
  } else {
    for (let row = 0; row < 13; row++) {
      for (let x = -4 + (row % 2) * 60; x < width; x += 120) {
        ctx.beginPath();
        ctx.arc(x, 24 + row * 116, 14, 0, 2 * Math.PI);
        ctx.fill();
      }
    }
  }
  ctx.fillStyle = set.floor;
  ctx.fillRect(0, 1188, width, height - 1188);
  ctx.fillStyle = INK;
  ctx.fillRect(0, 1185, width, 6);
}

function ellipse(x, y, rx, ry, color, outlined = false) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, 2 * Math.PI);
  ctx.fillStyle = color;
  ctx.fill();
  if (outlined) {
    ctx.strokeStyle = INK;
    ctx.lineWidth = 7;
    ctx.stroke();
  }
}

function host(t, { y = 1169, size = .74, excited = false } = {}) {
  const beat = (t * 2) % 1;
  const hop = 8 * (4 * beat * (1 - beat));
  ctx.save();
  ctx.translate(CX, y - hop);
  ctx.scale(size, size);
  ellipse(7, 7 + hop, 76, 12, '#0003');
  ellipse(-29, -4, 24, 12, SUNNY, true);
  ellipse(29, -4, 24, 12, SUNNY, true);
  ellipse(-65, excited ? -120 : -65, 20, 19, PINK, true);
  ellipse(65, excited ? -120 : -65, 20, 19, PINK, true);
  shape(-64, -154, 128, 148, 57, PINK, INK, 8);
  ellipse(0, -53, 34, 27, '#ffbfd0');
  ctx.beginPath();
  ctx.arc(0, -134, 54, Math.PI * 1.06, Math.PI * 1.94);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 9;
  ctx.stroke();
  shape(-67, -134, 25, 43, 11, SUNNY, INK, 6);
  shape(42, -134, 25, 43, 11, SUNNY, INK, 6);
  ellipse(-19, -106, 7, 13, INK);
  ellipse(19, -106, 7, 13, INK);
  ellipse(-21, -111, 2.5, 3.4, WHITE);
  ellipse(17, -111, 2.5, 3.4, WHITE);
  if (excited) {
    ellipse(0, -82, 11, 9, INK);
  } else {
    ctx.beginPath();
    ctx.arc(0, -88, 10, .16, Math.PI - .16);
    ctx.lineCap = 'round';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 5;
    ctx.stroke();
  }
  ctx.restore();
}

function badgeRow(y, left, right, color = PAPER) {
  card('result', y, 670, 126, color);
  word(left, 244, y + 63, { size: 44, mono: true, weight: 650, align: 'left' });
  shape(513, y + 18, 3, 90, 1, INK);
  word(right, 691, y + 63, { size: 45, weight: 800 });
}

function tryCard(y, row, t, hit) {
  card('test', y, 668, 114, PAPER, 8);
  word(`bool(${row.input})`, 238, y + 57, { size: 41, mono: true, weight: 650, align: 'left' });
  const resultVisible = t >= hit;
  const bump = .84 + .16 * pop(t, hit);
  ctx.save();
  ctx.translate(740, y + 57);
  ctx.scale(bump, bump);
  shape(-108, -38, 216, 76, 16, resultVisible ? SUNNY : '#ded5ea', INK, 4);
  word(resultVisible ? row.output : '?', 0, 0, { size: 43, mono: true, weight: 700 });
  ctx.restore();
}

function codeCard(lines, mark, after) {
  card('code', 570, 710, 409, '#fdf7ea');
  word(`DEFAULT = ${JSON.stringify(fixtures.fallback)}`, 237, 628,
    { size: 36, weight: 600, mono: true, align: 'left' });
  shape(221, 678, 638, 4, 2, INK);
  lines.forEach((line, index) => {
    const y = 727 + index * 57;
    if (mark === index) shape(219, y - 24, 640, 49, 11, after ? MINT : SUNNY);
    word(line, 237, y, { size: 39, weight: 600, mono: true, align: 'left' });
  });
}

function caption(cue, t) {
  const rows = cue.text.split('\n');
  const rise = 5 * (1 - pop(t, cue.t0));
  const top = 1416 - (rows.length === 1 ? 75 : 136) + rise;
  card('caption', top, 708, rows.length === 1 ? 75 : 136, '#382654', 8);
  rows.forEach((row, i) => word(row, CX, top + 39 + 54 * i, {
    size: 38, weight: 790, fill: WHITE, outline: true,
  }));
}

function render(t) {
  layouts.length = 0;
  ctx.resetTransform();
  const scene = cuts.findLastIndex(start => t >= start);
  drawStage(t, scene < 3 ? sets.quiz : scene === 3 ? sets.test : scene < 7 ? sets.fix : sets.close);
  switch (scene) {
    case 0:
      title(['Xóa lời chào,', 'nó lại hiện?'], { badge: 'Ví dụ giả định' });
      card('input', 680, 676, 136);
      word('Để trống', CX, 748, { size: 57 });
      card('result', 855, 676, 137, SUNNY);
      word(fixtures.oldEmpty, CX, 923, { size: 62 });
      host(t, { excited: true });
      break;
    case 1:
      title(['Cài đặt lời chào'], { size: 66 });
      badgeRow(634, 'None', 'Chưa đặt');
      badgeRow(810, "''", 'Để trống', t >= hits.emptyMeaning ? SUNNY : PAPER);
      host(t, { excited: t >= hits.emptyMeaning && t - hits.emptyMeaning < .5 });
      break;
    case 2:
      title(['Vì sao lại hiện?']);
      codeCard(code.bad, 1, false);
      if (t >= hits.override) {
        card('result', 1010, 660, 102, SUNNY, 8);
        word(`''  →  ${fixtures.oldEmpty}`, CX, 1061, { size: 46, weight: 760 });
      }
      break;
    case 3:
      title(['Cùng kết quả', 'khi thử đúng sai'], { size: 65 });
      fixtures.truth.forEach((row, i) => tryCard(586 + i * 148, row, t, hits.truthReveal + i * .5));
      if (t >= hits.falsy) {
        const size = 65 + 9 * pop(t, hits.falsy);
        word('falsy', CX, 1120, { size, outline: true, fill: SUNNY, mono: true, weight: 790 });
      }
      break;
    case 4:
      title(['Kiểm tra đúng None'], { size: 64 });
      codeCard(code.fixed, t >= hits.identity ? 1 : -1, true);
      host(t, { excited: t >= hits.identity && t - hits.identity < .5 });
      break;
    case 5:
      title(['Chạy lại']);
      badgeRow(634, 'None', fixtures.fixedDefault);
      badgeRow(810, "''", t >= hits.keepEmpty && fixtures.fixedEmpty === '' ? 'Để trống' : '?', MINT);
      host(t, { excited: t >= hits.keepEmpty && t - hits.keepEmpty < .5 });
      break;
    case 6:
      title(['Rỗng vẫn có thể', 'hợp lệ'], { size: 70 });
      card('main', 649, 698, 335, PAPER);
      word('Trong ví dụ này', CX, 733, { size: 42 });
      shape(277, 803, 526, 106, 21, MINT, INK, 5);
      word('is None', CX, 855, { size: 62, mono: true, weight: 720 });
      host(t);
      break;
    default:
      card('outro', 594, 698, 394, PAPER);
      word('Follow kênh và ấn thích', CX, 729, { size: 48 });
      word('để không bỏ lỡ video mới!', CX, 799, { size: 48 });
      shape(264, 870, 552, 4, 2, INK);
      word('Giọng đọc tạo bằng TTS (AI)', CX, 946, { size: 34, weight: 740 });
      host(t, { y: 1175, size: .63, excited: t < cuts[scene] + .5 });
  }
  const cue = cues.find(item => item.burn && item.t0 <= t && t < item.t1);
  if (cue && !new URLSearchParams(location.search).has('nosub')) caption(cue, t);
}

window.DUR = duration;
window.render = render;
window.inspectLayout = time => {
  render(time);
  return layouts.slice();
};
window.READY = true;
