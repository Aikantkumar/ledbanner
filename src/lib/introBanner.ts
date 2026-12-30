const PITCH = 5.5;

const glowSpriteCache = new Map<number, HTMLCanvasElement>();
const gridCache = new Map<string, HTMLCanvasElement>();

function getGlowSprite(radius: number): HTMLCanvasElement {
  const r = Math.max(1, Math.round(radius));
  const cached = glowSpriteCache.get(r);
  if (cached) return cached;
  const d = r * 2 + 4;
  const c = document.createElement('canvas');
  c.width = d;
  c.height = d;
  const cx = c.getContext('2d')!;
  const grad = cx.createRadialGradient(d / 2, d / 2, 0, d / 2, d / 2, r);
  grad.addColorStop(0, '#FFFFFF');
  grad.addColorStop(0.4, 'rgba(255,255,255,0.55)');
  grad.addColorStop(1, 'rgba(255,255,255,0)');
  cx.fillStyle = grad;
  cx.fillRect(0, 0, d, d);
  glowSpriteCache.set(r, c);
  return c;
}

function getGridSprite(W: number, H: number, pitch: number): HTMLCanvasElement {
  const key = `${W}|${H}|${pitch}`;
  const cached = gridCache.get(key);
  if (cached) return cached;
  const c = document.createElement('canvas');
  c.width = W;
  c.height = H;
  const cx = c.getContext('2d')!;
  cx.fillStyle = 'rgba(255, 255, 255, 0.05)';
  const rad = pitch * 0.28;
  for (let ry = 0; ry < H; ry += pitch) {
    for (let cx2 = 0; cx2 < W; cx2 += pitch) {
      cx.beginPath();
      cx.arc(cx2 + pitch * 0.5, ry + pitch * 0.5, rad, 0, Math.PI * 2);
      cx.fill();
    }
  }
  gridCache.set(key, c);
  return c;
}

type Cell = { x: number; y: number; r: number; g: number; b: number; a: number };

const SYSTEM_FONT = 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';

function computeTextCells(
  offCtx: CanvasRenderingContext2D,
  cols: number,
  rows: number,
  text: string,
  colorFn?: (nx: number, ch: string) => string
): Cell[] {
  offCtx.clearRect(0, 0, cols, rows);

  let fontSize = rows * 0.65;
  offCtx.font = `900 ${fontSize}px ${SYSTEM_FONT}`;
  let tw = offCtx.measureText(text).width;
  while (tw > cols * 0.94 && fontSize > 10) {
    fontSize -= 1;
    offCtx.font = `900 ${fontSize}px ${SYSTEM_FONT}`;
    tw = offCtx.measureText(text).width;
  }

  let lines: string[];
  if (tw > cols * 0.94) {
    const mid = Math.ceil(text.length / 2);
    lines = [text.slice(0, mid), text.slice(mid)];
  } else {
    lines = [text];
  }

  const lineHeight = rows / (lines.length * 1.1 + 0.4);
  const cells: Cell[] = [];

  for (let li = 0; li < lines.length; li++) {
    const line = lines[li];
    offCtx.font = `900 ${fontSize}px ${SYSTEM_FONT}`;
    const lineTw = offCtx.measureText(line).width;
    const centerY = (li + 1) * lineHeight;
    let curX = (cols - lineTw) / 2;

    for (const ch of line) {
      const cw = offCtx.measureText(ch).width;
      const cx = curX + cw / 2;
      if (colorFn) {
        offCtx.fillStyle = colorFn(cx / cols, ch);
      } else {
        offCtx.fillStyle = '#FFFFFF';
      }
      offCtx.fillText(ch, curX, centerY);
      curX += cw;
    }
  }

  const imgData = offCtx.getImageData(0, 0, cols, rows).data;
  for (let ry = 0; ry < rows; ry++) {
    for (let cx = 0; cx < cols; cx++) {
      const idx = (ry * cols + cx) * 4;
      const a = imgData[idx + 3];
      if (a < 60) continue;
      cells.push({
        x: cx,
        y: ry,
        r: imgData[idx],
        g: imgData[idx + 1],
        b: imgData[idx + 2],
        a: a / 255,
      });
    }
  }
  return cells;
}

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

function easeOutBack(t: number): number {
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2) + 1;
}

function drawLedDot(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  radius: number,
  r: number,
  g: number,
  b: number,
  alpha: number
): void {
  const sprite = getGlowSprite(radius);
  const hw = sprite.width / 2;
  const hh = sprite.height / 2;
  ctx.drawImage(sprite, x - hw, y - hh);
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.globalCompositeOperation = 'source-atop';
  ctx.fillStyle = `rgb(${r},${g},${b})`;
  ctx.fillRect(x - hw, y - hh, sprite.width, sprite.height);
  ctx.restore();
}

type PosGetter = (cell: Cell, i: number) => [number, number];

function drawCells(
  ctx: CanvasRenderingContext2D,
  cells: Cell[],
  pitch: number,
  getColor: (cell: Cell, i: number) => [number, number, number, number],
  getPos?: PosGetter
): void {
  const radius = pitch * 0.4;
  for (let i = 0; i < cells.length; i++) {
    const c = cells[i];
    const [r, g, b, a] = getColor(c, i);
    if (a <= 0) continue;
    let px = c.x * pitch + pitch * 0.5;
    let py = c.y * pitch + pitch * 0.5;
    if (getPos) {
      const [tx, ty] = getPos(c, i);
      px = tx * pitch + pitch * 0.5;
      py = ty * pitch + pitch * 0.5;
    }
    drawLedDot(ctx, px, py, radius, r, g, b, a);
  }
}

function isEmoji(ch: string): boolean {
  const cp = ch.codePointAt(0);
  return cp !== undefined && cp > 0xFFFF;
}

export function drawIntroFrame(
  ctx: CanvasRenderingContext2D,
  W: number,
  H: number,
  t: number,
  reducedMotion = false
): void {
  ctx.fillStyle = '#000000';
  ctx.fillRect(0, 0, W, H);

  const pitch = PITCH;
  const cols = Math.floor(W / pitch);
  const rows = Math.floor(H / pitch);
  if (cols < 4 || rows < 4) return;

  if (reducedMotion) {
    // Still frame: scene A fully assembled
    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, W, H);
    ctx.drawImage(getGridSprite(W, H, pitch), 0, 0);
    const rOff = document.createElement('canvas');
    rOff.width = cols;
    rOff.height = rows;
    const rCtx = rOff.getContext('2d')!;
    const cells = computeTextCells(rCtx, cols, rows, SCENE_A_TEXT, (nx) => {
      const hue = 180 + nx * 140;
      return `hsl(${hue % 360}, 100%, 60%)`;
    });
    drawCells(ctx, cells, pitch, (cell) => [cell.r, cell.g, cell.b, cell.a]);
    return;
  }

  ctx.drawImage(getGridSprite(W, H, pitch), 0, 0);

  const offscreen = document.createElement('canvas');
  offscreen.width = cols;
  offscreen.height = rows;
  const offCtx = offscreen.getContext('2d')!;

  const loopTime = ((t % 12000) + 12000) % 12000;
  const sceneDuration = 3000;
  const sceneIndex = Math.floor(loopTime / sceneDuration) % 4;
  const sceneProgress = (loopTime % sceneDuration) / sceneDuration;

  const FADE_SEC = 0.5;
  const fadeStart = 1 - FADE_SEC / 3;
  let alpha = 1.0;
  let nextAlpha = 0.0;
  let nextScene = (sceneIndex + 1) % 4;
  if (sceneProgress > fadeStart && !reducedMotion) {
    const fadeProgress = (sceneProgress - fadeStart) / (FADE_SEC / 3);
    alpha = 1 - fadeProgress;
    nextAlpha = fadeProgress;
  }

  const drawScene = (idx: number, sceneAlpha: number, prog: number) => {
    if (sceneAlpha <= 0) return;
    ctx.save();
    ctx.globalAlpha = sceneAlpha;
    if (idx === 0) drawSceneA(ctx, offCtx, cols, rows, pitch, prog);
    else if (idx === 1) drawSceneB(ctx, offCtx, cols, rows, pitch, prog);
    else if (idx === 2) drawSceneC(ctx, offCtx, cols, rows, pitch, prog, t);
    else if (idx === 3) drawSceneD(ctx, offCtx, cols, rows, pitch, prog);
    ctx.restore();
  };

  drawScene(sceneIndex, alpha, sceneProgress);
  if (nextAlpha > 0) {
    drawScene(nextScene, nextAlpha, 0);
  }
}

const SCENE_A_TEXT = '⚡ LEDBANNER.COM ⚡';
const assembleStartCache = new Map<string, { x: number; y: number }[]>();

function drawSceneA(
  ctx: CanvasRenderingContext2D,
  offCtx: CanvasRenderingContext2D,
  cols: number,
  rows: number,
  pitch: number,
  prog: number
): void {
  const key = `${cols}x${rows}`;
  let starts = assembleStartCache.get(key);
  if (!starts) {
    const cells = computeTextCells(offCtx, cols, rows, SCENE_A_TEXT, (nx) => {
      const hue = 180 + nx * 140;
      return `hsl(${hue % 360}, 100%, 60%)`;
    });
    starts = cells.map(() => ({
      x: Math.random() * cols,
      y: Math.random() * rows,
    }));
    assembleStartCache.set(key, starts);
  }

  const cells = computeTextCells(offCtx, cols, rows, SCENE_A_TEXT, (nx) => {
    const hue = 180 + nx * 140;
    return `hsl(${hue % 360}, 100%, 60%)`;
  });
  const ease = easeOutCubic(prog);

  drawCells(ctx, cells, pitch, (cell, i) => {
    const sx = starts[i].x;
    const sy = starts[i].y;
    const cx = sx + (cell.x - sx) * ease;
    const cy = sy + (cell.y - sy) * ease;

    const sweepX = (Math.sin(prog * Math.PI * 2) * 0.5 + 0.5) * cols;
    const sweepDist = Math.abs(cx - sweepX);
    const sweepBoost = Math.max(0, 1 - sweepDist / 6);
    const brightness = 1 + sweepBoost * 0.7;

    return [
      Math.min(255, cell.r * brightness),
      Math.min(255, cell.g * brightness),
      Math.min(255, cell.b * brightness),
      cell.a * Math.min(1, prog * 1.3),
    ];
  }, (cell, i) => {
    const sx = starts[i].x;
    const sy = starts[i].y;
    const ease = easeOutCubic(prog);
    return [sx + (cell.x - sx) * ease, sy + (cell.y - sy) * ease];
  });
}

const SCENE_B_TEXT = 'TEXT + EMOJIS 🎉🔥😍';

function drawSceneB(
  ctx: CanvasRenderingContext2D,
  offCtx: CanvasRenderingContext2D,
  cols: number,
  rows: number,
  pitch: number,
  prog: number
): void {
  const cells = computeTextCells(offCtx, cols, rows, SCENE_B_TEXT, (nx) => {
    const hue = 45 - nx * 20;
    return `hsl(${((hue % 360) + 360) % 360}, 100%, 55%)`;
  });

  const slideFrom = cols + 8;
  const slideOffset = slideFrom * (1 - easeOutCubic(prog));

  drawCells(ctx, cells, pitch, (cell, i) => {
    const cx = cell.x + slideOffset;
    if (cx < -2 || cx > cols + 2) return [0, 0, 0, 0];

    let y = cell.y;
    if (isEmoji(String.fromCodePoint(0))) {
      y = cell.y;
    }
    const ch = SCENE_B_TEXT[Math.floor(i / cells.length * SCENE_B_TEXT.length)] || '';
    if (isEmoji(ch)) {
      const bounceDelay = i * 0.1;
      const bt = prog - bounceDelay;
      if (bt > 0 && bt < 1) {
        y = cell.y - Math.sin(bt * Math.PI) * 3;
      }
    }

    return [cell.r, cell.g, cell.b, cell.a];
  }, (cell) => {
    const cx = cell.x + slideOffset;
    return [cx, cell.y];
  });
}

const SCENE_C_TEXT = 'MAKE IT GLOW ✨🚀';

function drawSceneC(
  ctx: CanvasRenderingContext2D,
  offCtx: CanvasRenderingContext2D,
  cols: number,
  rows: number,
  pitch: number,
  prog: number,
  t: number
): void {
  const cells = computeTextCells(offCtx, cols, rows, SCENE_C_TEXT, () => '#FFFFFF');

  const scale = 0.25 + 0.75 * easeOutBack(prog);
  const cx = cols / 2;
  const cy = rows / 2;

  drawCells(ctx, cells, pitch, (cell) => [cell.r, cell.g, cell.b, cell.a], (cell) => {
    return [cx + (cell.x - cx) * scale, cy + (cell.y - cy) * scale];
  });

  const bursts = [
    { cx: cols * 0.22, cy: rows * 0.28, start: 0.15, color: [255, 100, 60] },
    { cx: cols * 0.78, cy: rows * 0.32, start: 0.55, color: [100, 200, 255] },
    { cx: cols * 0.5, cy: rows * 0.22, start: 0.95, color: [255, 255, 120] },
    { cx: cols * 0.3, cy: rows * 0.45, start: 1.35, color: [200, 100, 255] },
    { cx: cols * 0.7, cy: rows * 0.45, start: 1.75, color: [60, 255, 120] },
  ];

  const sec = t / 1000;
  for (const burst of bursts) {
    const elapsed = sec - burst.start;
    if (elapsed < 0 || elapsed > 1.4) continue;
    const p = elapsed / 1.4;
    const radius = 3 + p * 14;
    const alpha = Math.max(0, 1 - p);
    const count = 10;
    const [r, g, b] = burst.color;
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2;
      const x = burst.cx + Math.cos(angle) * radius;
      const y = burst.cy + Math.sin(angle) * radius;
      drawLedDot(ctx, x * pitch + pitch * 0.5, y * pitch + pitch * 0.5, pitch * 0.35, r, g, b, alpha * 0.9);
    }
  }
}

const SCENE_D_TEXT = 'PICK A VIBE 🎨💜';

function drawSceneD(
  ctx: CanvasRenderingContext2D,
  offCtx: CanvasRenderingContext2D,
  cols: number,
  rows: number,
  pitch: number,
  prog: number
): void {
  const cells = computeTextCells(offCtx, cols, rows, SCENE_D_TEXT, (nx, ch) => {
    const hue = (nx * 360 + prog * 60) % 360;
    return `hsl(${hue}, 100%, 60%)`;
  });

  const waveAmp = Math.sin(prog * Math.PI * 4) * 1.5;
  drawCells(ctx, cells, pitch, (cell, i) => [cell.r, cell.g, cell.b, cell.a], (cell) => {
    return [cell.x, cell.y + Math.sin(cell.x * 0.4 + prog * Math.PI * 2) * waveAmp];
  });
}
