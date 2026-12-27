import type { Graffiti3DAngle, GraffitiConfig } from './graffitiConfig';

interface GlyphPos {
  char: string;
  x: number;
  y: number;
  angle: number;
  width: number;
}

function seededRandom(seed: number): () => number {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function get3DVector(angle: Graffiti3DAngle): { dx: number; dy: number } {
  switch (angle) {
    case 'br':
      return { dx: 1, dy: 1 };
    case 'bl':
      return { dx: -1, dy: 1 };
    case 'tr':
      return { dx: 1, dy: -1 };
    case 'tl':
      return { dx: -1, dy: -1 };
    case 'down':
      return { dx: 0, dy: 1.2 };
  }
}

export class GraffitiEngine {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private config: GraffitiConfig;
  private rafId: number | null = null;
  private startTime = performance.now();
  private customBgImage: HTMLImageElement | null = null;
  private halftonePattern: CanvasPattern | null = null;
  private lastHalftoneKey = '';

  constructor(canvas: HTMLCanvasElement, initialConfig: GraffitiConfig) {
    this.canvas = canvas;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Could not initialize 2D canvas context');
    this.ctx = ctx;
    this.config = { ...initialConfig };
    this.resize();
  }

  public getConfig(): GraffitiConfig {
    return { ...this.config };
  }

  public updateConfig(patch: Partial<GraffitiConfig>) {
    this.config = { ...this.config, ...patch };
    if (this.config.animation === 'static') {
      this.renderFrame(performance.now());
    }
  }

  public setCustomBgImage(img: HTMLImageElement | null) {
    this.customBgImage = img;
    if (this.config.animation === 'static') {
      this.renderFrame(performance.now());
    }
  }

  public resize() {
    const rect = this.canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.canvas.width = Math.max(1, Math.floor(rect.width * dpr));
    this.canvas.height = Math.max(1, Math.floor(rect.height * dpr));
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    this.renderFrame(performance.now());
  }

  public start() {
    if (this.rafId !== null) return;
    const loop = (now: number) => {
      if (this.config.animation !== 'static') {
        this.renderFrame(now);
      }
      this.rafId = requestAnimationFrame(loop);
    };
    this.rafId = requestAnimationFrame(loop);
    this.renderFrame(performance.now());
  }

  public stop() {
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }

  private getHalftonePattern(c1: string, c2: string): CanvasPattern | null {
    const key = `${c1}_${c2}`;
    if (this.halftonePattern && this.lastHalftoneKey === key) {
      return this.halftonePattern;
    }
    const off = document.createElement('canvas');
    off.width = 16;
    off.height = 16;
    const octx = off.getContext('2d');
    if (!octx) return null;
    octx.fillStyle = c1;
    octx.fillRect(0, 0, 16, 16);
    octx.fillStyle = c2;
    octx.beginPath();
    octx.arc(4, 4, 2.4, 0, Math.PI * 2);
    octx.arc(12, 12, 2.4, 0, Math.PI * 2);
    octx.fill();
    this.halftonePattern = this.ctx.createPattern(off, 'repeat');
    this.lastHalftoneKey = key;
    return this.halftonePattern;
  }

  private drawBackdrop(w: number, h: number, transparent: boolean) {
    const { backdrop, backdropBrightness } = this.config;
    const ctx = this.ctx;
    ctx.clearRect(0, 0, w, h);

    if (transparent || backdrop === 'transparent') {
      return;
    }

    const alpha = Math.max(0.08, Math.min(1, backdropBrightness / 100));

    if (backdrop === 'void') {
      ctx.fillStyle = '#050507';
      ctx.fillRect(0, 0, w, h);
      return;
    }

    if (backdrop === 'custom' && this.customBgImage) {
      const img = this.customBgImage;
      const scale = Math.max(w / img.width, h / img.height);
      const iw = img.width * scale;
      const ih = img.height * scale;
      ctx.drawImage(img, (w - iw) / 2, (h - ih) / 2, iw, ih);
      ctx.fillStyle = `rgba(0, 0, 0, ${1 - alpha})`;
      ctx.fillRect(0, 0, w, h);
      return;
    }

    if (backdrop === 'brick') {
      ctx.fillStyle = '#181012';
      ctx.fillRect(0, 0, w, h);
      const bw = 54;
      const bh = 24;
      const rand = seededRandom(42);
      for (let row = 0; row * bh < h + bh; row++) {
        const offset = (row % 2) * (bw / 2);
        for (let col = -1; col * bw < w + bw; col++) {
          const x = col * bw + offset;
          const y = row * bh;
          const shade = Math.floor(24 + rand() * 24);
          ctx.fillStyle = `rgb(${shade + 22}, ${shade + 4}, ${shade + 6})`;
          ctx.fillRect(x + 2, y + 2, bw - 4, bh - 4);
        }
      }
      ctx.fillStyle = `rgba(0, 0, 0, ${1 - alpha * 0.9})`;
      ctx.fillRect(0, 0, w, h);
      return;
    }

    if (backdrop === 'concrete') {
      ctx.fillStyle = '#242529';
      ctx.fillRect(0, 0, w, h);
      const rand = seededRandom(99);
      for (let i = 0; i < 450; i++) {
        const x = rand() * w;
        const y = rand() * h;
        const r = 1 + rand() * 3.5;
        ctx.fillStyle = rand() > 0.5 ? 'rgba(255,255,255,0.035)' : 'rgba(0,0,0,0.08)';
        ctx.fillRect(x, y, r, r);
      }
      ctx.fillStyle = `rgba(0, 0, 0, ${1 - alpha * 0.95})`;
      ctx.fillRect(0, 0, w, h);
      return;
    }

    if (backdrop === 'subway') {
      ctx.fillStyle = '#14171A';
      ctx.fillRect(0, 0, w, h);
      const tw = 64;
      const th = 28;
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
      ctx.lineWidth = 1.5;
      for (let row = 0; row * th < h + th; row++) {
        const offset = (row % 2) * (tw / 2);
        for (let col = -1; col * tw < w + tw; col++) {
          ctx.strokeRect(col * tw + offset, row * th, tw, th);
        }
      }
      ctx.fillStyle = `rgba(0, 0, 0, ${1 - alpha * 0.85})`;
      ctx.fillRect(0, 0, w, h);
    }
  }

  private computeGlyphPositions(
    ctx: CanvasRenderingContext2D,
    lines: string[],
    w: number,
    h: number,
    fontSize: number
  ): { glyphs: GlyphPos[]; totalWidth: number; totalHeight: number } {
    const { align, letterSpacing, lineHeight, curve } = this.config;
    const lineStep = fontSize * lineHeight;
    const totalHeight = lines.length * lineStep;
    const startY = h / 2 - totalHeight / 2 + lineStep * 0.52;

    const glyphs: GlyphPos[] = [];
    let maxLineWidth = 0;

    lines.forEach((line, lineIdx) => {
      const chars = Array.from(line);
      const widths = chars.map((ch) => ctx.measureText(ch).width);
      const lineWidth =
        widths.reduce((acc, cw) => acc + cw, 0) + Math.max(0, chars.length - 1) * letterSpacing;
      if (lineWidth > maxLineWidth) maxLineWidth = lineWidth;

      let cursorX = w / 2 - lineWidth / 2;
      if (align === 'left') cursorX = Math.max(48, w * 0.1);
      if (align === 'right') cursorX = Math.min(w - 48, w * 0.9) - lineWidth;

      const baseLineY = startY + lineIdx * lineStep;
      const halfSpan = Math.max(1, lineWidth / 2);

      chars.forEach((ch, idx) => {
        const cw = widths[idx];
        const cx = cursorX + cw / 2;
        const norm = (cx - w / 2) / halfSpan; // -1 to 1
        const curveOffset = (curve / 100) * 55 * (norm * norm - 0.35);
        const angle = (curve / 100) * 0.35 * norm;

        glyphs.push({
          char: ch,
          x: cx,
          y: baseLineY + curveOffset,
          angle,
          width: cw,
        });
        cursorX += cw + letterSpacing;
      });
    });

    return { glyphs, totalWidth: maxLineWidth, totalHeight };
  }

  private drawAddons(
    ctx: CanvasRenderingContext2D,
    w: number,
    h: number,
    totalWidth: number,
    totalHeight: number
  ) {
    const { addon, addonColor } = this.config;
    if (addon === 'none') return;

    ctx.save();
    ctx.fillStyle = addonColor;
    ctx.strokeStyle = '#000000';
    ctx.lineWidth = 3;
    ctx.lineJoin = 'round';

    const topY = Math.max(38, h / 2 - totalHeight / 2 - 22);
    const leftX = Math.max(36, w / 2 - totalWidth / 2 - 36);
    const rightX = Math.min(w - 36, w / 2 + totalWidth / 2 + 36);

    if (addon === 'crown') {
      ctx.save();
      ctx.translate(w / 2, topY);
      ctx.rotate(-0.08);
      ctx.beginPath();
      ctx.moveTo(-26, 14);
      ctx.lineTo(-32, -12);
      ctx.lineTo(-12, 2);
      ctx.lineTo(0, -18);
      ctx.lineTo(12, 2);
      ctx.lineTo(32, -12);
      ctx.lineTo(26, 14);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    } else if (addon === 'stars') {
      const drawStar = (sx: number, sy: number, r: number) => {
        ctx.save();
        ctx.translate(sx, sy);
        ctx.beginPath();
        for (let i = 0; i < 8; i++) {
          const rad = i % 2 === 0 ? r : r * 0.36;
          const a = (i * Math.PI) / 4;
          if (i === 0) ctx.moveTo(Math.cos(a) * rad, Math.sin(a) * rad);
          else ctx.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
        }
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      };
      drawStar(leftX, h / 2 - totalHeight * 0.28, 16);
      drawStar(rightX, h / 2 + totalHeight * 0.22, 18);
      drawStar(rightX - 18, topY + 6, 10);
    } else if (addon === 'arrows') {
      const drawArrow = (ax: number, ay: number, dir: number) => {
        ctx.save();
        ctx.translate(ax, ay);
        ctx.scale(dir, 1);
        ctx.beginPath();
        ctx.moveTo(-24, -4);
        ctx.lineTo(8, -4);
        ctx.lineTo(8, -12);
        ctx.lineTo(26, 0);
        ctx.lineTo(8, 12);
        ctx.lineTo(8, 4);
        ctx.lineTo(-24, 4);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      };
      drawArrow(leftX, h / 2, -1);
      drawArrow(rightX, h / 2, 1);
    } else if (addon === 'bolts') {
      const drawBolt = (bx: number, by: number) => {
        ctx.save();
        ctx.translate(bx, by);
        ctx.beginPath();
        ctx.moveTo(4, -20);
        ctx.lineTo(-10, 2);
        ctx.lineTo(0, 2);
        ctx.lineTo(-6, 20);
        ctx.lineTo(12, -4);
        ctx.lineTo(2, -4);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      };
      drawBolt(leftX, h / 2 - 8);
      drawBolt(rightX, h / 2 + 8);
    }
    ctx.restore();
  }

  public renderFrame(now: number, options?: { transparent?: boolean }) {
    const rect = this.canvas.getBoundingClientRect();
    const w = rect.width;
    const h = rect.height;
    if (w <= 0 || h <= 0) return;

    const ctx = this.ctx;
    const cfg = this.config;
    const elapsed = (now - this.startTime) / 1000;

    this.drawBackdrop(w, h, Boolean(options?.transparent));

    const rawLines = (cfg.text || 'GRAFFITI').split('\n');
    const lines = rawLines.length ? rawLines : ['GRAFFITI'];

    // Scale font size slightly for smaller viewports
    const scaleFactor = Math.min(1, w / 860);
    let fontSize = Math.round(cfg.fontSize * Math.max(0.55, scaleFactor));

    // Pulse animation
    if (cfg.animation === 'pulse') {
      fontSize = Math.round(fontSize * (1 + Math.sin(elapsed * 4) * 0.035));
    }

    const fontWeight = cfg.font.includes('Londrina Solid')
      ? '900'
      : cfg.font.includes('Syne')
        ? '800'
        : cfg.font.includes('Stardos')
          ? '700'
          : '400';
    ctx.font = `${fontWeight} ${fontSize}px ${cfg.font}`;
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'center';
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';

    const { glyphs, totalWidth, totalHeight } = this.computeGlyphPositions(ctx, lines, w, h, fontSize);
    const skewRad = (cfg.slant * Math.PI) / 180;

    // 1. Spray Paint Mist behind piece
    if (cfg.showSprayMist) {
      const rand = seededRandom(cfg.text.length * 37 + 11);
      ctx.save();
      const mistCount = 55;
      for (let i = 0; i < mistCount; i++) {
        const mx = w / 2 + (rand() - 0.5) * (totalWidth + 140);
        const my = h / 2 + (rand() - 0.5) * (totalHeight + 90);
        const mr = 8 + rand() * 34;
        const grad = ctx.createRadialGradient(mx, my, 0, mx, my, mr);
        grad.addColorStop(0, `${cfg.sprayColor}33`);
        grad.addColorStop(1, `${cfg.sprayColor}00`);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(mx, my, mr, 0, Math.PI * 2);
        ctx.fill();
      }
      // Fine splatter dots
      ctx.fillStyle = `${cfg.sprayColor}88`;
      for (let i = 0; i < 65; i++) {
        const sx = w / 2 + (rand() - 0.5) * (totalWidth + 160);
        const sy = h / 2 + (rand() - 0.5) * (totalHeight + 110);
        const sr = 0.8 + rand() * 2.4;
        ctx.beginPath();
        ctx.arc(sx, sy, sr, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    const drawGlyphsPass = (
      mode: 'stroke' | 'fill',
      offsetX: number,
      offsetY: number,
      strokeWidth = 0,
      strokeStyle: string | CanvasGradient = '#000000',
      fillStyle: string | CanvasGradient | CanvasPattern = '#FFFFFF'
    ) => {
      glyphs.forEach((g) => {
        ctx.save();
        const glitchX = cfg.animation === 'glitch' ? (Math.sin(elapsed * 24 + g.x) > 0.9 ? (Math.random() - 0.5) * 8 : 0) : 0;
        ctx.translate(g.x + offsetX + glitchX, g.y + offsetY);
        ctx.rotate(g.angle);
        ctx.transform(1, 0, Math.tan(skewRad), 1, 0, 0);
        if (mode === 'stroke') {
          ctx.lineWidth = strokeWidth;
          ctx.strokeStyle = strokeStyle;
          ctx.strokeText(g.char, 0, 0);
        } else {
          ctx.fillStyle = fillStyle;
          ctx.fillText(g.char, 0, 0);
        }
        ctx.restore();
      });
    };

    // 2. Outer Forcefield / Halo Layer
    if (cfg.showHalo) {
      const totalHaloWidth = (cfg.showOutline ? cfg.outlineWidth : 0) + cfg.haloWidth;
      drawGlyphsPass('stroke', 0, 0, totalHaloWidth, cfg.haloColor);
    }

    // 3. 3D Extrusion / Block Shadow Layer
    if (cfg.show3D && cfg.shadow3DDepth > 0) {
      const vec = get3DVector(cfg.shadow3DAngle);
      const steps = Math.max(2, Math.round(cfg.shadow3DDepth));
      const strokeW = cfg.showOutline ? cfg.outlineWidth : 4;
      for (let s = steps; s >= 1; s--) {
        const ox = vec.dx * s;
        const oy = vec.dy * s;
        drawGlyphsPass('stroke', ox, oy, strokeW, cfg.shadow3DColor);
        drawGlyphsPass('fill', ox, oy, 0, cfg.shadow3DColor, cfg.shadow3DColor);
      }
    }

    // 4. Main Outline (Keyline) Layer
    if (cfg.showOutline && cfg.outlineWidth > 0) {
      drawGlyphsPass('stroke', 0, 0, cfg.outlineWidth * 2, cfg.outlineColor);
    }

    // 5. Fill Layer (Solid, Gradient, Chrome, Halftone, or Rainbow Animated)
    if (cfg.showFill) {
      let fillStyle: string | CanvasGradient | CanvasPattern = cfg.fillColor;
      const topY = h / 2 - totalHeight / 2;
      const botY = h / 2 + totalHeight / 2;

      if (cfg.animation === 'rainbow') {
        const hueShift = (elapsed * 90) % 360;
        const grad = ctx.createLinearGradient(w / 2 - totalWidth / 2, topY, w / 2 + totalWidth / 2, botY);
        grad.addColorStop(0, `hsl(${hueShift}, 95%, 58%)`);
        grad.addColorStop(0.5, `hsl(${(hueShift + 120) % 360}, 95%, 58%)`);
        grad.addColorStop(1, `hsl(${(hueShift + 240) % 360}, 95%, 58%)`);
        fillStyle = grad;
      } else if (cfg.fillMode === 'gradient') {
        const grad = ctx.createLinearGradient(0, topY, 0, botY);
        grad.addColorStop(0, cfg.fillColor);
        grad.addColorStop(0.5, cfg.fillColor2);
        grad.addColorStop(1, cfg.fillColor3);
        fillStyle = grad;
      } else if (cfg.fillMode === 'chrome') {
        const grad = ctx.createLinearGradient(0, topY, 0, botY);
        grad.addColorStop(0, '#FFFFFF');
        grad.addColorStop(0.42, '#C8D0D8');
        grad.addColorStop(0.48, '#262930');
        grad.addColorStop(0.65, '#8FA0B5');
        grad.addColorStop(1, '#FFFFFF');
        fillStyle = grad;
      } else if (cfg.fillMode === 'halftone') {
        fillStyle = this.getHalftonePattern(cfg.fillColor, cfg.fillColor2) || cfg.fillColor;
      }

      drawGlyphsPass('fill', 0, 0, 0, '#000000', fillStyle);
    }

    // 6. Paint Drips
    if (cfg.showDrips && glyphs.length > 0) {
      const rand = seededRandom(cfg.text.length * 101 + 7);
      ctx.save();
      glyphs.forEach((g, idx) => {
        if (g.char.trim() === '' || rand() > 0.55) return;
        const dripX = g.x + (rand() - 0.5) * (g.width * 0.5);
        const startY = g.y + fontSize * 0.28;
        const len = (0.35 + rand() * 0.65) * cfg.dripLength;
        const r = 2.2 + rand() * 2.5;
        const color = idx % 2 === 0 ? cfg.fillColor : cfg.fillColor3;

        if (cfg.showOutline) {
          ctx.strokeStyle = cfg.outlineColor;
          ctx.lineWidth = r * 2 + 2.5;
          ctx.beginPath();
          ctx.moveTo(dripX, startY);
          ctx.lineTo(dripX, startY + len);
          ctx.stroke();
        }
        ctx.strokeStyle = color;
        ctx.lineWidth = r * 2;
        ctx.beginPath();
        ctx.moveTo(dripX, startY);
        ctx.lineTo(dripX, startY + len);
        ctx.stroke();
      });
      ctx.restore();
    }

    // 7. Inner Glossy Highlights
    if (cfg.showHighlight) {
      ctx.save();
      ctx.globalAlpha = 0.55;
      glyphs.forEach((g) => {
        if (g.char.trim() === '') return;
        ctx.save();
        ctx.translate(g.x - 2.5, g.y - 3);
        ctx.rotate(g.angle);
        ctx.transform(1, 0, Math.tan(skewRad), 1, 0, 0);
        ctx.strokeStyle = cfg.highlightColor;
        ctx.lineWidth = 1.6;
        ctx.strokeText(g.char, 0, 0);
        ctx.restore();
      });
      ctx.restore();
    }

    // 8. Street Add-ons (Crown, Stars, Arrows, Bolts)
    this.drawAddons(ctx, w, h, totalWidth, totalHeight);
  }

  public exportPng(transparent: boolean): string {
    if (transparent) {
      this.renderFrame(performance.now(), { transparent: true });
      const dataUrl = this.canvas.toDataURL('image/png');
      this.renderFrame(performance.now(), { transparent: false });
      return dataUrl;
    }
    this.renderFrame(performance.now(), { transparent: false });
    return this.canvas.toDataURL('image/png');
  }
}
