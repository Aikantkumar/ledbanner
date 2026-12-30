import type { LedConfig } from './ledConfig';
import { drawIntroFrame } from './introBanner';

export interface LedMatrixEngineOptions {
  fixedSize?: { width: number; height: number };
}

export class LedMatrixEngine {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private offscreen: HTMLCanvasElement;
  private offCtx: CanvasRenderingContext2D;

  private config: LedConfig;
  private fixedSize?: { width: number; height: number };
  private playing = true;
  private rafId: number | null = null;
  private lastTime = 0;
  private scrollOffset = 0;
  private bounceDir = 1;
  private beatLevel = 0;
  private introEnabled = false;
  private introTime = 0;

  constructor(canvas: HTMLCanvasElement, initialConfig: LedConfig, options?: LedMatrixEngineOptions) {
    this.canvas = canvas;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) throw new Error('Could not initialize 2D canvas context');
    this.ctx = ctx;

    this.offscreen = document.createElement('canvas');
    const offCtx = this.offscreen.getContext('2d', { willReadFrequently: true });
    if (!offCtx) throw new Error('Could not initialize offscreen 2D context');
    this.offCtx = offCtx;

    this.config = { ...initialConfig };
    this.fixedSize = options?.fixedSize;
    this.resize();
  }

  public updateConfig(next: Partial<LedConfig>) {
    this.config = { ...this.config, ...next };
  }

  public getConfig(): LedConfig {
    return { ...this.config };
  }

  public setPlaying(play: boolean) {
    this.playing = play;
  }

  public isPlaying(): boolean {
    return this.playing;
  }

  public setBeatLevel(level: number) {
    this.beatLevel = Math.max(0, Math.min(1, level));
  }

  public setIntro(enabled: boolean) {
    this.introEnabled = enabled;
    if (enabled) {
      this.introTime = 0;
    }
  }

  public resetScroll() {
    this.scrollOffset = 0;
    this.bounceDir = 1;
  }

  public resize() {
    if (this.fixedSize) {
      if (this.canvas.width !== this.fixedSize.width || this.canvas.height !== this.fixedSize.height) {
        this.canvas.width = this.fixedSize.width;
        this.canvas.height = this.fixedSize.height;
      }
      return;
    }

    const rect = this.canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(320, Math.floor(rect.width * dpr));
    const h = Math.max(160, Math.floor(rect.height * dpr));
    if (this.canvas.width !== w || this.canvas.height !== h) {
      this.canvas.width = w;
      this.canvas.height = h;
    }
  }

  public start() {
    if (this.rafId !== null) return;
    this.lastTime = performance.now();
    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - this.lastTime) / 1000);
      this.lastTime = now;
      this.render(now, dt);
      this.rafId = requestAnimationFrame(loop);
    };
    this.rafId = requestAnimationFrame(loop);
  }

  public stop() {
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }

  public render(now: number, dt: number) {
    const { width: W, height: H } = this.canvas;
    const cfg = this.config;
    const ctx = this.ctx;

    // Intro animation mode: replaces normal text rendering
    if (this.introEnabled) {
      if (this.playing) {
        this.introTime += dt * 1000;
      }
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const beatBright = Math.min(1.6, 1 + this.beatLevel * 0.6);
      ctx.save();
      ctx.globalAlpha = beatBright;
      drawIntroFrame(ctx, W, H, this.introTime, reducedMotion);
      ctx.restore();
      return;
    }

    // 1. Background fill
    ctx.fillStyle = cfg.bgColor;
    ctx.fillRect(0, 0, W, H);

    // Blink effect check
    const tSec = now / 1000;
    const blinkOff = cfg.effect === 'blink' && Math.floor(tSec * 4) % 2 === 1;

    // Pulse / Beat scale & glow modulation
    let pulseAlpha = 1;
    if (cfg.effect === 'pulse') {
      pulseAlpha = 0.55 + 0.45 * Math.sin(tSec * 4);
    }
    if (cfg.beatSync) {
      pulseAlpha = Math.min(1, 0.5 + this.beatLevel * 0.65);
    }

    const pitch = Math.max(4, Math.round(cfg.dotPitch * (W > 1200 ? 1.25 : 1)));
    const cols = Math.floor(W / pitch);
    const rows = Math.floor(H / pitch);

    // Draw unlit LED grid first if dot-matrix mode
    if (cfg.pixelShape !== 'solid' && cfg.offOpacity > 0) {
      ctx.fillStyle = `rgba(255, 255, 255, ${cfg.offOpacity * 0.45})`;
      const rOff = pitch * 0.34;
      for (let ry = 0; ry < rows; ry++) {
        const cy = ry * pitch + pitch * 0.5;
        for (let cx = 0; cx < cols; cx++) {
          const px = cx * pitch + pitch * 0.5;
          if (cfg.pixelShape === 'square') {
            ctx.fillRect(px - rOff, cy - rOff, rOff * 2, rOff * 2);
          } else {
            ctx.beginPath();
            ctx.arc(px, cy, rOff, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }
    }

    // Measure & render text onto offscreen buffer at grid resolution (or full resolution for solid)
    const displayText = cfg.text.length > 0 ? cfg.text : ' ';
    const scaleFactor = cfg.pixelShape === 'solid' ? 1 : 1 / pitch;
    const offH = cfg.pixelShape === 'solid' ? H : rows;
    const offW = cfg.pixelShape === 'solid' ? W : cols;

    if (this.offscreen.width !== offW || this.offscreen.height !== offH) {
      this.offscreen.width = offW;
      this.offscreen.height = offH;
    }

    const octx = this.offCtx;
    octx.clearRect(0, 0, offW, offH);

    // Font size scaled to canvas height
    const basePx = (cfg.fontSize / 100) * (H * 0.58);
    const drawPx = Math.max(8, basePx * scaleFactor);
    octx.font = `700 ${drawPx}px ${cfg.font}`;
    octx.textBaseline = 'middle';
    octx.textAlign = 'left';

    const textWidth = Math.max(1, octx.measureText(displayText).width);

    // Update scroll offset
    const pxPerSec = (cfg.speed / 100) * (offW * 0.85);
    if (this.playing && cfg.direction !== 'static') {
      if (cfg.direction === 'left') {
        this.scrollOffset -= pxPerSec * dt;
        if (this.scrollOffset < -textWidth) {
          this.scrollOffset += textWidth;
        }
      } else if (cfg.direction === 'right') {
        this.scrollOffset += pxPerSec * dt;
        if (this.scrollOffset > textWidth) {
          this.scrollOffset -= textWidth;
        }
      } else if (cfg.direction === 'bounce') {
        const range = Math.max(0, Math.abs(offW - textWidth));
        this.scrollOffset += pxPerSec * dt * this.bounceDir;
        if (textWidth <= offW) {
          if (this.scrollOffset > range) {
            this.scrollOffset = range;
            this.bounceDir = -1;
          } else if (this.scrollOffset < 0) {
            this.scrollOffset = 0;
            this.bounceDir = 1;
          }
        } else {
          if (this.scrollOffset > 0) {
            this.scrollOffset = 0;
            this.bounceDir = -1;
          } else if (this.scrollOffset < -range) {
            this.scrollOffset = -range;
            this.bounceDir = 1;
          }
        }
      } else if (cfg.direction === 'up') {
        this.scrollOffset -= pxPerSec * 0.55 * dt;
        if (this.scrollOffset < -offH) {
          this.scrollOffset = offH;
        }
      }
    }

    // Apply Mirror & Draw Text on Offscreen
    octx.save();
    if (cfg.mirrorX || cfg.mirrorY) {
      octx.translate(cfg.mirrorX ? offW : 0, cfg.mirrorY ? offH : 0);
      octx.scale(cfg.mirrorX ? -1 : 1, cfg.mirrorY ? -1 : 1);
    }

    if (!blinkOff) {
      // Fill style for text (emojis keep their native colors in 2D canvas!)
      if (cfg.rainbowText || cfg.effect === 'rainbow') {
        const grad = octx.createLinearGradient(0, 0, offW, 0);
        const shift = (tSec * 0.35) % 1;
        for (let i = 0; i <= 6; i++) {
          const hue = ((i / 6 + shift) * 360) % 360;
          grad.addColorStop(i / 6, `hsl(${hue}, 100%, 58%)`);
        }
        octx.fillStyle = grad;
      } else {
        octx.fillStyle = cfg.color;
      }

      const centerY = offH / 2;

      if (cfg.direction === 'static') {
        const startX = (offW - textWidth) / 2;
        this.drawWaveOrPlain(octx, displayText, startX, centerY, cfg.effect === 'wave', tSec, scaleFactor);
      } else if (cfg.direction === 'up') {
        const startX = Math.max(4 * scaleFactor, (offW - textWidth) / 2);
        this.drawWaveOrPlain(octx, displayText, startX, centerY + this.scrollOffset, cfg.effect === 'wave', tSec, scaleFactor);
      } else if (cfg.direction === 'bounce') {
        this.drawWaveOrPlain(octx, displayText, this.scrollOffset, centerY, cfg.effect === 'wave', tSec, scaleFactor);
      } else {
        // Seamless tiling for left / right
        let x = this.scrollOffset;
        while (x > 0) x -= textWidth;
        while (x < offW) {
          this.drawWaveOrPlain(octx, displayText, x, centerY, cfg.effect === 'wave', tSec, scaleFactor);
          x += textWidth;
        }
      }
    }
    octx.restore();

    // 2. Render Offscreen to Main Canvas (Solid Neon vs Dot-Matrix)
    const effectiveGlow = cfg.glow + (cfg.beatSync ? this.beatLevel * 40 : 0);

    ctx.save();
    ctx.globalAlpha = pulseAlpha;
    if (effectiveGlow > 0) {
      ctx.shadowColor = cfg.rainbowText || cfg.effect === 'rainbow' ? '#CB009E' : cfg.color;
      ctx.shadowBlur = (effectiveGlow / 100) * 28;
    }

    if (cfg.pixelShape === 'solid') {
      ctx.drawImage(this.offscreen, 0, 0);
    } else {
      const imgData = octx.getImageData(0, 0, cols, rows).data;
      const radius = pitch * 0.4;

      for (let ry = 0; ry < rows; ry++) {
        const cy = ry * pitch + pitch * 0.5;
        for (let cx = 0; cx < cols; cx++) {
          const idx = (ry * cols + cx) * 4;
          const a = imgData[idx + 3];
          if (a < 28) continue;

          const r = imgData[idx];
          const g = imgData[idx + 1];
          const b = imgData[idx + 2];
          const px = cx * pitch + pitch * 0.5;

          ctx.fillStyle = `rgba(${r},${g},${b},${(a / 255).toFixed(2)})`;
          this.drawLedCell(ctx, px, cy, radius, cfg.pixelShape);
        }
      }
    }
    ctx.restore();

    // 3. CRT Scanlines overlay
    if (cfg.crtScanlines || cfg.effect === 'crt') {
      ctx.fillStyle = 'rgba(0, 0, 0, 0.34)';
      for (let y = 0; y < H; y += 4) {
        ctx.fillRect(0, y, W, 2);
      }
    }

    // 4. Dynamic Chasing / Neon / Strobe Borders
    this.drawBorder(ctx, W, H, tSec, cfg);
  }

  private drawWaveOrPlain(
    octx: CanvasRenderingContext2D,
    text: string,
    x: number,
    y: number,
    isWave: boolean,
    tSec: number,
    scaleFactor: number
  ) {
    if (!isWave) {
      octx.fillText(text, x, y);
      return;
    }
    let curX = x;
    const amp = 14 * scaleFactor;
    for (const ch of text) {
      const cw = octx.measureText(ch).width;
      const dy = Math.sin(tSec * 5 + curX * 0.12) * amp;
      octx.fillText(ch, curX, y + dy);
      curX += cw;
    }
  }

  private drawLedCell(
    ctx: CanvasRenderingContext2D,
    cx: number,
    cy: number,
    r: number,
    shape: LedConfig['pixelShape']
  ) {
    if (shape === 'square') {
      ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
    } else if (shape === 'diamond') {
      ctx.beginPath();
      ctx.moveTo(cx, cy - r * 1.15);
      ctx.lineTo(cx + r * 1.15, cy);
      ctx.lineTo(cx, cy + r * 1.15);
      ctx.lineTo(cx - r * 1.15, cy);
      ctx.closePath();
      ctx.fill();
    } else if (shape === 'hexagon') {
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const angle = (Math.PI / 3) * i;
        const hx = cx + r * 1.08 * Math.cos(angle);
        const hy = cy + r * 1.08 * Math.sin(angle);
        if (i === 0) ctx.moveTo(hx, hy);
        else ctx.lineTo(hx, hy);
      }
      ctx.closePath();
      ctx.fill();
    } else {
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  private drawBorder(
    ctx: CanvasRenderingContext2D,
    W: number,
    H: number,
    tSec: number,
    cfg: LedConfig
  ) {
    if (cfg.border === 'none') return;

    ctx.save();
    const borderColor = cfg.rainbowText ? '#CB009E' : cfg.color;

    if (cfg.border === 'neon') {
      ctx.strokeStyle = borderColor;
      ctx.lineWidth = 4;
      ctx.shadowColor = borderColor;
      ctx.shadowBlur = 16;
      ctx.strokeRect(8, 8, W - 16, H - 16);
    } else if (cfg.border === 'strobe') {
      if (Math.floor(tSec * 8) % 2 === 0) {
        ctx.strokeStyle = borderColor;
        ctx.lineWidth = 6;
        ctx.shadowColor = borderColor;
        ctx.shadowBlur = 20;
        ctx.strokeRect(6, 6, W - 12, H - 12);
      }
    } else if (cfg.border === 'marquee') {
      const step = 22;
      const phase = Math.floor(tSec * 10) % 2;
      let idx = 0;
      const drawBulb = (bx: number, by: number) => {
        const on = idx % 2 === phase;
        idx++;
        ctx.fillStyle = on ? borderColor : 'rgba(255,255,255,0.12)';
        if (on) {
          ctx.shadowColor = borderColor;
          ctx.shadowBlur = 10;
        } else {
          ctx.shadowBlur = 0;
        }
        ctx.beginPath();
        ctx.arc(bx, by, 4, 0, Math.PI * 2);
        ctx.fill();
      };
      for (let x = 12; x <= W - 12; x += step) drawBulb(x, 12);
      for (let y = 12 + step; y <= H - 12; y += step) drawBulb(W - 12, y);
      for (let x = W - 12 - step; x >= 12; x -= step) drawBulb(x, H - 12);
      for (let y = H - 12 - step; y > 12; y -= step) drawBulb(12, y);
    }
    ctx.restore();
  }
}
