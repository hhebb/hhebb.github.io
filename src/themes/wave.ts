import { gridMargin, lettering } from './lettering';
// Each stop is a row along the wave, with alternating light and shadow bands.
const stops: [number, number, number, number][] = [
  [-1, 19, 47, 78], [0, 32, 87, 125], [.09, 88, 195, 229],
  [.115, 135, 255, 255], [.15, 48, 118, 161], [.25, 22, 65, 100],
  [.38, 15, 41, 76], [.42, 42, 54, 88], [.437, 213, 188, 220],
  [.47, 86, 78, 123], [.49, 49, 38, 72], [.505, 248, 168, 158],
  [.565, 119, 59, 85], [.585, 60, 34, 62], [.61, 255, 160, 91],
  [.68, 160, 60, 75], [.7, 255, 119, 65], [.729, 255, 214, 72],
  [.785, 255, 82, 45], [.83, 223, 36, 59], [.91, 91, 26, 55],
  [1, 26, 23, 48], [2, 10, 14, 35]
];
const clamp = (v: number) => Math.max(0, Math.min(1, v));
const smooth = (v: number) => clamp(v) ** 2 * (3 - 2 * clamp(v));

const period = 12_000;

export function mountWave(canvas: HTMLCanvasElement) {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let visible = false;
  let frame = 0;
  let elapsed = 0;
  let last = 0;

  function tick(now: number) {
    if (now - last >= 1000 / 30 - 1) {
      elapsed = (elapsed + now - last) % period;
      last = now;
      drawWave(canvas, elapsed / period * 2 * Math.PI);
    }
    frame = requestAnimationFrame(tick);
  }

  function sync() {
    cancelAnimationFrame(frame);
    if (document.hidden || !visible || !canvas.clientWidth) return;
    drawWave(canvas, reduced.matches ? 0 : elapsed / period * 2 * Math.PI);
    if (!reduced.matches) {
      last = performance.now();
      frame = requestAnimationFrame(tick);
    }
  }

  new MutationObserver(sync).observe(document.documentElement, {
    attributes: true, attributeFilter: ['data-theme'],
  });
  new ResizeObserver(sync).observe(canvas);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  }).observe(canvas);
  reduced.addEventListener('change', sync);
  document.addEventListener('visibilitychange', sync);
}

// Pick a coarser, square lattice. Recompute the height from the wrapped copy.
function makeGrid(w: number, cols: number) {
  const copy = Array.from(document.querySelectorAll('.bio .plain'), el => el.textContent!.trim());
  const { rows, ink } = lettering(cols, copy);
  const field = document.createElement('canvas');
  field.width = cols;
  field.height = rows;
  const context = field.getContext('2d')!;
  const pixels = context.createImageData(cols, rows);

  // Rasterise once, matching the tile used by the rest of the page.
  const mask = document.createElement('canvas');
  const pitch = w / cols;
  document.body.style.setProperty('--cell', pitch + 'px');
  document.body.style.setProperty('--inset', pitch * gridMargin(cols) + 'px');
  const ratio = Math.min(2, window.devicePixelRatio || 1);
  mask.width = Math.round(w * ratio);
  mask.height = Math.round(pitch * rows * ratio);
  const dots = mask.getContext('2d')!;
  dots.scale(mask.width / cols, mask.height / rows);
  for (let y = 0; y < rows; y++) {
    dots.beginPath();
    for (let x = 0; x < cols; x++) {
      dots.roundRect(x + .055, y + .055, .89, .89, .19);
    }
    dots.fill();
  }
  return { w, ratio, rows, ink, field, context, pixels, mask };
}

// A ball under constant gravity loses vertical speed at each contact.
// Horizontal travel is uniform, so each bounce is shorter by the same ratio.
function flight(u: number) {
  let span = .46;
  let height = .76;
  while (u > span) {
    u -= span;
    span *= .74;
    height *= .74 ** 2;
  }
  const t = u / span;
  return 4 * height * t * (1 - t);
}

let grid: ReturnType<typeof makeGrid>;
function drawType(ctx: CanvasRenderingContext2D, w: number, time: number) {
  const canvas = ctx.canvas;
  const cols = Math.max(118, Math.min(330, Math.round(w / 6)));
  if (!grid || grid.w !== w || grid.ratio !== Math.min(2, window.devicePixelRatio || 1)) {
    grid = makeGrid(w, cols);
  }
  const { rows, ink, field, context, pixels, mask } = grid;
  if (canvas.width !== mask.width || canvas.height !== mask.height) {
    canvas.width = mask.width;
    canvas.height = mask.height;
  }
  const progress = time / (Math.PI * 2);
  const floor = rows - 5;
  const radius = Math.max(2, cols * .014);
  const ballY = floor - radius - flight(progress) * rows;
  for (let x = 0; x < cols; x++) {
    const u = (x + .5) / cols;
    const altitude = flight(u) * rows;
    const age = (progress - u + 1) % 1;
    const pulse = Math.exp(-age * 9);
    const apex = floor - radius - altitude;
    for (let y = 0; y < rows; y++) {
      const index = y * cols + x;
      const d = y + .5 - apex;
      const band = Math.exp(-Math.abs(d) / 6);
      const trail = (Math.abs(d) < .85 ? 1 : .18 * band) * (.35 + .65 * pulse);
      // Lower arcs are alternate launch speeds under the same gravity.
      const echo = Math.exp(-Math.abs(d - altitude * .16) / 1.35) * .43;
      const bounce = Math.exp(-Math.abs(d - altitude * .31) / 1.6) * .34;
      const ball = Math.hypot(x + .5 - progress * cols, y + .5 - ballY) <= radius;
      const light = band * (.22 + pulse * .44);
      const edge = smooth(Math.min(y, rows - 1 - y) / 5);
      const r = 15 + edge * (20 * light + 181 * echo + 215 * bounce + 18 * trail);
      const g = 24 + edge * (101 * light + 130 * trail + 96 * echo + 31 * bounce);
      const b = 37 + edge * (153 * light + 157 * trail + 198 * echo + 49 * bounce);
      // Letter cells sample the same trajectory, with a higher exposure.
      const k = index * 4;
      pixels.data[k] = ink[index] ? 199 + .55 * r : ball ? 255 : r;
      pixels.data[k+1] = ink[index] ? 211 + .36 * g : ball ? 117 : g;
      pixels.data[k+2] = ink[index] ? 221 + .35 * b : ball ? 65 : b;
      pixels.data[k+3] = 255;
    }
  }
  context.putImageData(pixels, 0, 0);
  ctx.save();
  ctx.resetTransform();
  ctx.imageSmoothingEnabled = false;
  ctx.drawImage(field, 0, 0, canvas.width, canvas.height);
  ctx.globalCompositeOperation = 'destination-in';
  ctx.drawImage(mask, 0, 0);
  ctx.restore();
  if (!canvas.hasAttribute('data-ready')) canvas.dataset.ready = '';
}

function drawWave(canvas: HTMLCanvasElement, time: number) {
  const w = canvas.clientWidth, h = canvas.clientHeight;
  const ctx = canvas.getContext('2d');
  if (!ctx || !w || !h) return;
  if (document.documentElement.dataset.theme === 'pixel') return drawType(ctx, w, time);
  const scale = Math.min(2, window.devicePixelRatio || 1);
  const width = Math.round(w * scale), height = Math.round(h * scale);
  if (canvas.width !== width || canvas.height !== height) {
    canvas.width = width;
    canvas.height = height;
  }
  ctx.setTransform(scale, 0, 0, scale, 0, 0);
  ctx.clearRect(0, 0, w, h);
  const small = w <= 760;
  const field = small ? Math.min(275, Math.max(200, w * .52)) : h;
  const pitch = small ? Math.max(10, w / 36) : Math.max(14, w / 74);
  // Rotate the lattice around the lower left, keeping the colour field in screen space.
  const tiled = document.documentElement.dataset.theme === 'tile';
  const angle = tiled ? Math.PI / 6 : 0;
  const c = Math.cos(angle), s = Math.sin(angle);
  const start = Math.floor(-h * s / pitch);
  const end = Math.ceil(w * c / pitch);
  const rows = Math.ceil((h * c + w * s) / pitch);
  ctx.translate(0, h);
  ctx.rotate(angle);
  for (let i = start; i <= end; i++) {
    for (let j = 0; j <= rows; j++) {
      const x = i * pitch, y = -j * pitch;
      const sx = x * c - y * s, sy = h + x * s + y * c;
      if (sx < -pitch || sx > w + pitch || sy < -pitch || sy > h + pitch) continue;
      const u = sx / w, v = 1 + (sy - h) / field;
      const phase = (small ? u : (u - .54) * 2.65) * Math.PI * 1.48;
      const top = .07 * Math.sin(phase * 1.42 - time) + .045 * Math.cos(phase * 2.5 - 2 * time);
      const opacity = small ? smooth((v + .15) / .43) :
        .06 + .94 * smooth((u - .36 + v * .08) / .4);
      const bottom = -.14 * Math.cos(phase - time - (v - .46) * 2.4) - .05 * u;
      if (!opacity) continue;
      const t = Math.max(-1, v - top - (bottom - top) * smooth((v - .16) / .28));
      const k = Math.max(1, stops.findIndex(s => s[0] >= t));
      const a = stops[k - 1], b = stops[k];
      const f = clamp((t - a[0]) / (b[0] - a[0]));
      const rgb = [1,2,3].map(n => Math.round(a[n] + (b[n] - a[n]) * f));
      ctx.fillStyle = 'rgb(' + rgb.join(',') + ')';
      ctx.globalAlpha = opacity * (.94 + .06 * Math.sin(i * 42 + j * 78));
      ctx.beginPath();
      if (tiled) {
        const size = pitch * .91;
        ctx.roundRect(x - size / 2, y - size / 2, size, size, size * .21);
      } else {
        ctx.arc(x, y, pitch * .452, 0, 2 * Math.PI);
      }
      ctx.fill();
    }
  }
}
