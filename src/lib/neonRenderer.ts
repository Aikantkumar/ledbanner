import { NEON_FONT_OPTIONS, type NeonBackdrop, type NeonConfig } from './neonConfig';

export interface NeonSignEngineOptions {
  fixedSize?: { width: number; height: number };
}

export class NeonSignEngine {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private config: NeonConfig;
  private fixedSize?: { width: number; height: number };
  private rafId: number | null = null;
  private playing = true;
  private time = 0;
  private lastTs = 0;
  private beatLevel = 0;
  private customBgImage: HTMLImageElement | null = null;
  private cachedBackdropType: NeonBackdrop | null = null;
  private cachedBackdropCanvas: HTMLCanvasElement | null = null;
  private signBounds = { x: 0, y: 0, w: 300, h: 120 };

  constructor(canvas: HTMLCanvasElement, initialConfig: NeonConfig, options?: NeonSignEngineOptions) {
    this.canvas = canvas;
    const context = canvas.getContext('2d');
    if (!context) throw new Error('Could not initialize 2D context');
    this.ctx = context;
    this.config = { ...initialConfig };
    this.fixedSize = options?.fixedSize;
    this.resize();
  }

  public getConfig(): NeonConfig {
    return { ...this.config };
  }

  public updateConfig(patch: Partial<NeonConfig>) {
    this.config = { ...this.config, ...patch };
  }

  public setPlaying(playing: boolean) {
    this.playing = playing;
  }

  public isPlaying(): boolean {
    return this.playing;
  }

  public setBeatLevel(level: number) {
    this.beatLevel = Math.max(0, Math.min(1, level));
  }

  public setCustomBgImage(img: HTMLImageElement | null) {
    this.customBgImage = img;
    if (img) {
      this.config.backdrop = 'custom';
    }
  }

  public getComputedDimensions(): { widthCm: number; heightCm: number; widthIn: number; heightIn: number } {
    const map = { S: 18, M: 24, L: 36, XL: 48 } as const;
    const targetWIn = map[this.config.sizeTier];
    const ratio = this.signBounds.h > 0 ? this.signBounds.h / Math.max(1, this.signBounds.w) : 0.4;
    const hIn = Math.max(6, Math.round(targetWIn * ratio));
    return {
      widthIn: targetWIn,
      heightIn: hIn,
      widthCm: Math.round(targetWIn * 2.54),
      heightCm: Math.round(hIn * 2.54),
    };
  }

  public resize() {
    if (this.fixedSize) {
      if (this.canvas.width !== this.fixedSize.width || this.canvas.height !== this.fixedSize.height) {
        this.canvas.width = this.fixedSize.width;
        this.canvas.height = this.fixedSize.height;
        this.cachedBackdropCanvas = null;
      }
      return;
    }

    const rect = this.canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(320, Math.floor(rect.width * dpr));
    const h = Math.max(240, Math.floor(rect.height * dpr));
    if (this.canvas.width !== w || this.canvas.height !== h) {
      this.canvas.width = w;
      this.canvas.height = h;
      this.cachedBackdropCanvas = null;
    }
  }

  public start() {
    if (this.rafId !== null) return;
    this.lastTs = performance.now();
    const loop = (ts: number) => {
      const dt = Math.min(0.05, (ts - this.lastTs) / 1000);
      this.lastTs = ts;
      if (this.playing) {
        this.time += dt;
      }
      this.render(false);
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

  /** Export a transparent PNG containing only the acrylic backing + neon sign + glow */
  public exportTransparentPng(): string {
    const off = document.createElement('canvas');
    off.width = this.canvas.width;
    off.height = this.canvas.height;
    const prevCtx = this.ctx;
    this.ctx = off.getContext('2d')!;
    this.render(true);
    this.ctx = prevCtx;
    return off.toDataURL('image/png');
  }

  private ensureBackdropCanvas(w: number, h: number): HTMLCanvasElement {
    if (
      this.cachedBackdropCanvas &&
      this.cachedBackdropType === this.config.backdrop &&
      this.cachedBackdropCanvas.width === w &&
      this.cachedBackdropCanvas.height === h
    ) {
      return this.cachedBackdropCanvas;
    }

    const bg = document.createElement('canvas');
    bg.width = w;
    bg.height = h;
    const bctx = bg.getContext('2d')!;
    const type = this.config.backdrop;

    if (type === 'void') {
      bctx.fillStyle = '#070709';
      bctx.fillRect(0, 0, w, h);
    } else if (type === 'brick') {
      bctx.fillStyle = '#1d1615';
      bctx.fillRect(0, 0, w, h);
      const brickW = Math.max(54, Math.round(w * 0.065));
      const brickH = Math.max(24, Math.round(brickW * 0.42));
      const mortar = 3;
      let row = 0;
      for (let y = 0; y < h; y += brickH + mortar) {
        const offset = row % 2 === 0 ? 0 : -(brickW / 2);
        for (let x = offset; x < w; x += brickW + mortar) {
          const shade = ((Math.sin(x * 0.13 + y * 0.27) + 1) * 0.5) * 14;
          bctx.fillStyle = `rgb(${44 + shade}, ${28 + shade * 0.6}, ${26 + shade * 0.5})`;
          bctx.fillRect(x, y, brickW, brickH);
        }
        row++;
      }
    } else if (type === 'concrete') {
      const grad = bctx.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0, '#2a2b2f');
      grad.addColorStop(1, '#18191c');
      bctx.fillStyle = grad;
      bctx.fillRect(0, 0, w, h);
      // Subtle plaster grain
      bctx.fillStyle = 'rgba(255,255,255,0.025)';
      for (let i = 0; i < 1800; i++) {
        const gx = ((i * 7919) % w);
        const gy = ((i * 6271) % h);
        bctx.fillRect(gx, gy, 2, 2);
      }
    } else if (type === 'greenery') {
      bctx.fillStyle = '#0e2414';
      bctx.fillRect(0, 0, w, h);
      const step = Math.max(24, Math.round(w * 0.03));
      for (let y = 0; y < h + step; y += step * 0.75) {
        for (let x = 0; x < w + step; x += step * 0.75) {
          const hash = Math.sin(x * 0.19 + y * 0.31);
          const g = Math.round(48 + (hash + 1) * 26);
          const r = Math.round(16 + (hash + 1) * 10);
          bctx.fillStyle = `rgb(${r}, ${g}, 22)`;
          bctx.beginPath();
          bctx.ellipse(
            x + hash * 6,
            y - hash * 4,
            step * 0.52,
            step * 0.32,
            hash * 1.4,
            0,
            Math.PI * 2
          );
          bctx.fill();
        }
      }
    } else if (type === 'wood') {
      bctx.fillStyle = '#241810';
      bctx.fillRect(0, 0, w, h);
      const slatW = Math.max(26, Math.round(w * 0.032));
      for (let x = 0; x < w; x += slatW) {
        const tone = ((Math.sin(x * 0.21) + 1) * 0.5) * 16;
        bctx.fillStyle = `rgb(${52 + tone}, ${34 + tone * 0.7}, ${22 + tone * 0.5})`;
        bctx.fillRect(x, 0, slatW - 3, h);
      }
    }

    this.cachedBackdropCanvas = bg;
    this.cachedBackdropType = type;
    return bg;
  }

  private hslToHex(h: number, s: number, l: number): string {
    h = ((h % 360) + 360) % 360;
    s /= 100;
    l /= 100;
    const a = s * Math.min(l, 1 - l);
    const f = (n: number) => {
      const k = (n + h / 30) % 12;
      const color = l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
      return Math.round(255 * color)
        .toString(16)
        .padStart(2, '0');
    };
    return `#${f(0)}${f(8)}${f(4)}`;
  }

  private getLineColor(lineIdx: number, flickerFactor: number): string {
    if (!this.config.powerOn || flickerFactor < 0.08) {
      return this.config.jacket === 'white' ? '#E4E4E7' : this.config.color;
    }
    if (this.config.animation === 'rainbow') {
      const hue = (this.time * this.config.animSpeed * 32 + lineIdx * 55) % 360;
      return this.hslToHex(hue, 100, 60);
    }
    if (this.config.dualTone && lineIdx % 2 === 1) {
      return this.config.secondaryColor;
    }
    return this.config.color;
  }

  private getPowerFactor(): number {
    if (!this.config.powerOn) return 0;
    const sp = this.config.animSpeed;
    let factor = 1;
    if (this.config.animation === 'breathe') {
      factor = 0.45 + 0.55 * (0.5 + 0.5 * Math.sin(this.time * sp * 0.9));
    } else if (this.config.animation === 'flicker') {
      const n =
        Math.sin(this.time * 37) *
        Math.sin(this.time * 13.7 + 1.2) *
        Math.cos(this.time * 7.3);
      factor = n > 0.62 ? 0.18 : n > 0.42 ? 0.65 : 1;
    } else if (this.config.animation === 'strobe') {
      factor = Math.sin(this.time * sp * 3.5) > 0 ? 1 : 0.12;
    }

    if (this.config.beatSync) {
      factor = Math.min(1.25, factor * (0.55 + this.beatLevel * 0.85));
    }
    return factor;
  }

  public render(transparentOnly: boolean) {
    const ctx = this.ctx;
    const w = this.canvas.width;
    const h = this.canvas.height;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    ctx.clearRect(0, 0, w, h);

    // 1. Draw Backdrop
    if (!transparentOnly) {
      if (this.config.backdrop === 'custom' && this.customBgImage) {
        const img = this.customBgImage;
        const scale = Math.max(w / img.width, h / img.height);
        const dw = img.width * scale;
        const dh = img.height * scale;
        ctx.drawImage(img, (w - dw) / 2, (h - dh) / 2, dw, dh);
      } else {
        const bgCanvas = this.ensureBackdropCanvas(w, h);
        ctx.drawImage(bgCanvas, 0, 0);
      }

      // Room darkness / ambient dimmer overlay
      const darkness = Math.max(0, Math.min(0.88, (100 - this.config.roomBrightness) * 0.0082));
      ctx.fillStyle = `rgba(4, 4, 8, ${darkness})`;
      ctx.fillRect(0, 0, w, h);
    }

    // 2. Measure lines & layout (with auto-fit so text never spills outside board or canvas)
    const lines = (this.config.text || 'NEON').split('\n');
    const basePx = (this.config.fontSize / 100) * Math.min(h * 0.28, w * 0.14);
    let fontPx = Math.max(14, Math.round(basePx));
    const fontMeta = NEON_FONT_OPTIONS.find((f) => f.value === this.config.font);
    const fontWeight = fontMeta?.weight ?? 400;
    ctx.textBaseline = 'middle';

    const measureWithSize = (px: number) => {
      ctx.font = `${fontWeight} ${px}px ${this.config.font}`;
      const spacing = this.config.letterSpacing * dpr * (px / Math.max(1, basePx));
      const widths = lines.map((str) => {
        const chars = Array.from(str);
        if (!chars.length) return 0;
        let total = 0;
        for (let i = 0; i < chars.length; i++) {
          total += ctx.measureText(chars[i]).width;
          if (i < chars.length - 1) total += spacing;
        }
        return total;
      });
      const step = px * this.config.lineHeight;
      const pX = px * 0.55;
      const pY = px * 0.48;
      const maxW = Math.max(px * 1.4, ...widths);
      const totalH = lines.length * step;
      return { widths, step, pX, pY, maxW, totalH, spacing };
    };

    let m = measureWithSize(fontPx);
    const maxAllowedW = w * 0.88;
    const maxAllowedH = h * 0.84;
    const reqW = m.maxW + m.pX * 2;
    const reqH = m.totalH + m.pY * 2;
    if (reqW > maxAllowedW || reqH > maxAllowedH) {
      const fitScale = Math.min(maxAllowedW / Math.max(1, reqW), maxAllowedH / Math.max(1, reqH));
      fontPx = Math.max(10, Math.floor(fontPx * fitScale));
      m = measureWithSize(fontPx);
    }

    const lineStep = m.step;
    const lineWidths = m.widths;
    const maxLineW = m.maxW;
    const totalTextH = m.totalH;
    const padX = m.pX;
    const padY = m.pY;
    const effectiveSpacing = m.spacing;

    const boxW = Math.min(w * 0.9, maxLineW + padX * 2);
    const boxH = Math.min(h * 0.86, totalTextH + padY * 2);
    const boxX = (w - boxW) / 2;
    const boxY = (h - boxH) / 2 - (this.config.showScaleRef ? h * 0.05 : 0);

    this.signBounds = { x: boxX, y: boxY, w: boxW, h: boxH };

    const powerFactor = this.getPowerFactor();
    const glowAmt = (this.config.glow / 100) * powerFactor;

    // 3. Atmospheric Wall Wash (colored light cast onto the wall behind sign)
    if (!transparentOnly && this.config.powerOn && glowAmt > 0.05) {
      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      const primaryWash = this.getLineColor(0, powerFactor);
      const washGrad = ctx.createRadialGradient(
        w / 2,
        boxY + boxH / 2,
        boxH * 0.1,
        w / 2,
        boxY + boxH / 2,
        Math.max(boxW, boxH) * 0.85
      );
      washGrad.addColorStop(0, this.hexWithAlpha(primaryWash, 0.28 * glowAmt));
      washGrad.addColorStop(0.5, this.hexWithAlpha(primaryWash, 0.1 * glowAmt));
      washGrad.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = washGrad;
      ctx.fillRect(0, 0, w, h);
      ctx.restore();
    }

    // 4. Power Cord (optional realism)
    if (this.config.showCord) {
      ctx.save();
      ctx.strokeStyle = 'rgba(220, 220, 230, 0.28)';
      ctx.lineWidth = Math.max(2, 2 * dpr);
      ctx.beginPath();
      ctx.moveTo(w / 2, boxY + boxH - 4);
      ctx.bezierCurveTo(w / 2 - 12, boxY + boxH + 60, w / 2 + 18, h - 40, w / 2 + 8, h);
      ctx.stroke();
      ctx.restore();
    }

    // 5. Acrylic Backing Board
    if (this.config.backingShape !== 'none') {
      this.drawBackingBoard(ctx, boxX, boxY, boxW, boxH, dpr);
    }

    // 6. Render Neon Text Lines (Multi-pass bloom + glass tube + hot core)
    const startY = boxY + boxH / 2 - ((lines.length - 1) * lineStep) / 2;

    lines.forEach((line, idx) => {
      const lw = lineWidths[idx];
      let startX = w / 2 - lw / 2;
      if (this.config.align === 'left') startX = boxX + padX;
      if (this.config.align === 'right') startX = boxX + boxW - padX - lw;

      const y = startY + idx * lineStep;
      const lineColor = this.getLineColor(idx, powerFactor);
      const chars = Array.from(line);

      const drawChars = () => {
        let cx = startX;
        for (let i = 0; i < chars.length; i++) {
          const ch = chars[i];
          ctx.fillText(ch, cx, y);
          ctx.strokeText(ch, cx, y);
          cx += ctx.measureText(ch).width + effectiveSpacing;
        }
      };

      ctx.save();
      ctx.lineJoin = 'round';
      ctx.lineCap = 'round';

      if (this.config.powerOn && powerFactor > 0.08) {
        // Pass 1: Wide outer bloom
        ctx.shadowColor = lineColor;
        ctx.shadowBlur = fontPx * 0.65 * glowAmt;
        ctx.fillStyle = lineColor;
        ctx.strokeStyle = lineColor;
        ctx.lineWidth = this.config.tubeThickness * dpr * 1.4;
        drawChars();

        // Pass 2: Tighter intense neon halo
        ctx.shadowBlur = fontPx * 0.24 * glowAmt;
        ctx.lineWidth = this.config.tubeThickness * dpr;
        drawChars();

        // Pass 3: Hot white-ish filament core inside the tube
        const coreAlpha = Math.min(1, (this.config.coreIntensity / 100) * powerFactor);
        ctx.shadowBlur = fontPx * 0.06 * glowAmt;
        ctx.fillStyle = `rgba(255, 255, 255, ${coreAlpha * 0.92})`;
        ctx.strokeStyle = `rgba(255, 255, 255, ${coreAlpha * 0.65})`;
        ctx.lineWidth = Math.max(1, this.config.tubeThickness * dpr * 0.35);
        drawChars();
      } else {
        // Powered OFF state: physical silicone tube jacket
        ctx.shadowBlur = 0;
        const offColor = this.config.jacket === 'white' ? '#E4E4E7' : this.hexWithAlpha(this.config.color, 0.55);
        ctx.fillStyle = offColor;
        ctx.strokeStyle = 'rgba(0,0,0,0.28)';
        ctx.lineWidth = Math.max(1, 1 * dpr);
        drawChars();
      }

      ctx.restore();
    });

    // 7. Scale Reference Silhouette (optional sofa/console below sign)
    if (!transparentOnly && this.config.showScaleRef) {
      ctx.save();
      const refY = h * 0.85;
      const refW = Math.min(w * 0.58, 420 * dpr);
      const refX = (w - refW) / 2;
      ctx.strokeStyle = 'rgba(255,255,255,0.24)';
      ctx.fillStyle = 'rgba(255,255,255,0.06)';
      ctx.lineWidth = 1.5 * dpr;
      ctx.beginPath();
      ctx.roundRect(refX, refY, refW, h * 0.11, 4 * dpr);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = 'rgba(255,255,255,0.45)';
      ctx.font = `600 ${Math.round(10 * dpr)}px "Martian Mono", monospace`;
      ctx.textAlign = 'center';
      ctx.fillText('SOFA / CONSOLE SCALE REFERENCE (72 IN)', w / 2, refY + h * 0.055);
      ctx.restore();
    }
  }

  private drawBackingBoard(
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    w: number,
    h: number,
    dpr: number
  ) {
    ctx.save();
    ctx.beginPath();
    const shape = this.config.backingShape;
    if (shape === 'rectangle') {
      ctx.roundRect(x, y, w, h, 8 * dpr);
    } else if (shape === 'pill') {
      ctx.roundRect(x, y, w, h, Math.min(w, h) / 2);
    } else if (shape === 'arch') {
      const r = w / 2;
      ctx.moveTo(x, y + h);
      ctx.lineTo(x, y + Math.min(r, h * 0.55));
      ctx.quadraticCurveTo(x, y, x + w / 2, y);
      ctx.quadraticCurveTo(x + w, y, x + w, y + Math.min(r, h * 0.55));
      ctx.lineTo(x + w, y + h);
      ctx.closePath();
    } else {
      // Contour / Cut-to-shape organic pill
      ctx.roundRect(x + 4 * dpr, y + 4 * dpr, w - 8 * dpr, h - 8 * dpr, 24 * dpr);
    }

    const mat = this.config.backingMaterial;
    if (mat === 'clear') {
      ctx.fillStyle = 'rgba(255, 255, 255, 0.055)';
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.28)';
    } else if (mat === 'black') {
      ctx.fillStyle = 'rgba(12, 12, 14, 0.88)';
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.18)';
    } else if (mat === 'gold-mirror') {
      const g = ctx.createLinearGradient(x, y, x + w, y + h);
      g.addColorStop(0, 'rgba(212, 175, 55, 0.36)');
      g.addColorStop(0.5, 'rgba(255, 235, 160, 0.22)');
      g.addColorStop(1, 'rgba(170, 130, 30, 0.38)');
      ctx.fillStyle = g;
      ctx.strokeStyle = 'rgba(245, 210, 110, 0.55)';
    } else {
      const g = ctx.createLinearGradient(x, y, x + w, y + h);
      g.addColorStop(0, 'rgba(220, 225, 235, 0.34)');
      g.addColorStop(0.5, 'rgba(255, 255, 255, 0.18)');
      g.addColorStop(1, 'rgba(160, 170, 185, 0.34)');
      ctx.fillStyle = g;
      ctx.strokeStyle = 'rgba(235, 240, 250, 0.5)';
    }

    ctx.lineWidth = 1.5 * dpr;
    ctx.fill();
    ctx.stroke();

    // Metallic Standoff Screws
    if (this.config.showStandoffs) {
      const inset = 14 * dpr;
      const pts = [
        [x + inset, y + inset],
        [x + w - inset, y + inset],
        [x + inset, y + h - inset],
        [x + w - inset, y + h - inset],
      ];
      pts.forEach(([px, py]) => {
        ctx.beginPath();
        ctx.arc(px, py, 4.5 * dpr, 0, Math.PI * 2);
        ctx.fillStyle = '#D4D4D8';
        ctx.fill();
        ctx.strokeStyle = '#3F3F46';
        ctx.lineWidth = 1 * dpr;
        ctx.stroke();
      });
    }

    ctx.restore();
  }

  private hexWithAlpha(hex: string, alpha: number): string {
    const clean = hex.replace('#', '');
    const r = parseInt(clean.slice(0, 2), 16) || 255;
    const g = parseInt(clean.slice(2, 4), 16) || 46;
    const b = parseInt(clean.slice(4, 6), 16) || 147;
    return `rgba(${r}, ${g}, ${b}, ${Math.max(0, Math.min(1, alpha))})`;
  }
}
