import type { LightstickConfig, LightstickShape } from './lightstickConfig';

interface SparkParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  alpha: number;
}

// SOS pattern in 16-step beat units: ... --- ...
const SOS_PATTERN = [1, 0, 1, 0, 1, 0, 1, 1, 0, 1, 1, 0, 1, 1, 0, 1, 0, 1, 0, 1, 0, 0, 0, 0];

export class LightstickEngine {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private config: LightstickConfig;
  private rafId: number | null = null;
  private startTime = performance.now();
  private beatLevel = 0;
  private tapFlashUntil = 0;
  private manualTilt = 0;
  private particles: SparkParticle[] = [];

  constructor(canvas: HTMLCanvasElement, initialConfig: LightstickConfig) {
    this.canvas = canvas;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Could not initialize 2D canvas context');
    this.ctx = ctx;
    this.config = { ...initialConfig };
    this.initParticles();
    this.resize();
  }

  private initParticles() {
    this.particles = Array.from({ length: 28 }, () => ({
      x: Math.random(),
      y: Math.random(),
      vx: (Math.random() - 0.5) * 0.0006,
      vy: -0.0004 - Math.random() * 0.001,
      r: 1.2 + Math.random() * 2.4,
      alpha: 0.25 + Math.random() * 0.65,
    }));
  }

  public getConfig(): LightstickConfig {
    return { ...this.config };
  }

  public updateConfig(patch: Partial<LightstickConfig>) {
    this.config = { ...this.config, ...patch };
  }

  public setBeatLevel(level: number) {
    this.beatLevel = Math.max(0, Math.min(1, level));
  }

  public triggerFlash() {
    this.tapFlashUntil = performance.now() + 260;
  }

  public setManualTilt(normX: number) {
    // normX in [-1, 1]
    this.manualTilt = Math.max(-0.45, Math.min(0.45, normX * 0.45));
  }

  public resize() {
    const rect = this.canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.canvas.width = Math.max(1, Math.floor(rect.width * dpr));
    this.canvas.height = Math.max(1, Math.floor(rect.height * dpr));
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  public start() {
    if (this.rafId !== null) return;
    const loop = (now: number) => {
      this.renderFrame(now);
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

  private computeLightState(now: number): { intensity: number; primary: string; secondary: string } {
    const cfg = this.config;
    if (!cfg.powerOn) {
      return { intensity: 0.04, primary: '#2A282C', secondary: '#2A282C' };
    }

    const elapsed = (now - this.startTime) / 1000;
    const beatsPerSec = cfg.bpm / 60;
    const phase = elapsed * beatsPerSec;

    let intensity = 1;
    let primary = cfg.color;
    let secondary = cfg.dualTone ? cfg.secondaryColor : cfg.color;

    if (cfg.blinkMode === 'solid') {
      intensity = 1;
    } else if (cfg.blinkMode === 'breathe') {
      intensity = 0.3 + 0.7 * (0.5 + 0.5 * Math.sin(phase * Math.PI));
    } else if (cfg.blinkMode === 'heartbeat') {
      const f = phase % 1;
      // Double peak lub-dub
      const p1 = Math.exp(-Math.pow((f - 0.14) * 14, 2));
      const p2 = 0.75 * Math.exp(-Math.pow((f - 0.32) * 14, 2));
      intensity = 0.18 + 0.82 * Math.min(1, p1 + p2);
    } else if (cfg.blinkMode === 'strobe') {
      intensity = (phase * 2) % 1 < 0.45 ? 1 : 0.06;
    } else if (cfg.blinkMode === 'dual-flash') {
      const step = Math.floor(phase * 2) % 2;
      if (step === 1 && cfg.dualTone) {
        primary = cfg.secondaryColor;
        secondary = cfg.color;
      }
      intensity = (phase * 2) % 1 < 0.75 ? 1 : 0.15;
    } else if (cfg.blinkMode === 'rainbow') {
      const hue = (elapsed * (cfg.bpm * 0.8)) % 360;
      primary = `hsl(${hue}, 95%, 60%)`;
      secondary = `hsl(${(hue + 75) % 360}, 95%, 60%)`;
      intensity = 0.95;
    } else if (cfg.blinkMode === 'sos') {
      const idx = Math.floor(phase * 3) % SOS_PATTERN.length;
      intensity = SOS_PATTERN[idx] ? 1 : 0.08;
    } else if (cfg.blinkMode === 'sparkle') {
      intensity = 0.65 + 0.35 * Math.sin(phase * Math.PI * 2) * Math.cos(phase * 1.7);
    }

    if (cfg.beatSync) {
      intensity = Math.max(0.15, Math.min(1.2, intensity * (0.45 + this.beatLevel * 0.95)));
    }

    if (now < this.tapFlashUntil) {
      intensity = 1.25;
    }

    return { intensity, primary, secondary };
  }

  private drawHeadPath(ctx: CanvasRenderingContext2D, shape: LightstickShape, r: number) {
    ctx.beginPath();
    if (shape === 'orb') {
      ctx.arc(0, 0, r, 0, Math.PI * 2);
    } else if (shape === 'diamond') {
      ctx.moveTo(0, -r * 1.15);
      ctx.lineTo(r * 0.95, -r * 0.1);
      ctx.lineTo(0, r * 1.15);
      ctx.lineTo(-r * 0.95, -r * 0.1);
      ctx.closePath();
    } else if (shape === 'star') {
      for (let i = 0; i < 10; i++) {
        const rad = i % 2 === 0 ? r * 1.12 : r * 0.48;
        const a = (i * Math.PI) / 5 - Math.PI / 2;
        if (i === 0) ctx.moveTo(Math.cos(a) * rad, Math.sin(a) * rad);
        else ctx.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
      }
      ctx.closePath();
    } else if (shape === 'heart') {
      const s = r * 0.062;
      ctx.moveTo(0, 6 * s);
      ctx.bezierCurveTo(0, -4 * s, -16 * s, -4 * s, -16 * s, 6 * s);
      ctx.bezierCurveTo(-16 * s, 14 * s, 0, 20 * s, 0, 24 * s);
      ctx.bezierCurveTo(0, 20 * s, 16 * s, 14 * s, 16 * s, 6 * s);
      ctx.bezierCurveTo(16 * s, -4 * s, 0, -4 * s, 0, 6 * s);
      ctx.closePath();
      ctx.translate(0, -r * 0.55);
    } else if (shape === 'halo') {
      ctx.arc(0, 0, r, 0, Math.PI * 2);
    } else if (shape === 'bong') {
      // Hammer style
      const hw = r * 1.25;
      const hh = r * 0.65;
      ctx.roundRect(-hw, -hh, hw * 2, hh * 2, 18);
    }
  }

  public renderFrame(now: number) {
    const rect = this.canvas.getBoundingClientRect();
    const w = rect.width;
    const h = rect.height;
    if (w <= 0 || h <= 0) return;

    const ctx = this.ctx;
    const cfg = this.config;
    const elapsed = (now - this.startTime) / 1000;
    const { intensity, primary, secondary } = this.computeLightState(now);
    const glowScale = (cfg.glowIntensity / 100) * intensity;

    // 1. Dark Arena Backdrop
    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, w, h);

    // 2. Ambient Atmospheric Wash
    const stickX = w / 2;
    const stickY = h * 0.42;
    const washRadius = Math.max(w, h) * 0.58;
    const wash = ctx.createRadialGradient(stickX, stickY, 10, stickX, stickY, washRadius);
    wash.addColorStop(0, cfg.powerOn ? primary : '#111111');
    wash.addColorStop(0.4, cfg.powerOn ? `${secondary}44` : 'rgba(0,0,0,0)');
    wash.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.save();
    ctx.globalAlpha = Math.min(0.65, 0.42 * glowScale);
    ctx.fillStyle = wash;
    ctx.fillRect(0, 0, w, h);
    ctx.restore();

    // 3. Concert Ocean Particles
    if (cfg.showParticles && cfg.powerOn) {
      ctx.save();
      this.particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < -0.05) p.y = 1.05;
        if (p.x < -0.05) p.x = 1.05;
        if (p.x > 1.05) p.x = -0.05;

        const twinkle = cfg.blinkMode === 'sparkle' ? 0.4 + 0.6 * Math.abs(Math.sin(elapsed * 5 + p.x * 20)) : 1;
        ctx.globalAlpha = p.alpha * Math.min(1, intensity) * twinkle;
        ctx.fillStyle = p.x > 0.5 ? secondary : primary;
        ctx.beginPath();
        ctx.arc(p.x * w, p.y * h, p.r, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.restore();
    }

    // 4. Lightstick Geometry (pivoted from bottom grip)
    const unit = Math.min(w, h);
    const headRadius = Math.max(38, Math.min(72, unit * 0.19));
    const handleLen = Math.max(84, Math.min(145, unit * 0.36));
    const pivotY = stickY + headRadius + handleLen * 0.85;
    const autoSway = cfg.waveMotion ? Math.sin(elapsed * (cfg.bpm / 45)) * 0.18 : 0;
    const tilt = autoSway + this.manualTilt;

    ctx.save();
    ctx.translate(stickX, pivotY);
    ctx.rotate(tilt);
    ctx.translate(0, -(headRadius + handleLen * 0.85));

    // Handle / Grip
    const handleGrad = ctx.createLinearGradient(-13, 0, 13, 0);
    if (cfg.handleStyle === 'white') {
      handleGrad.addColorStop(0, '#B8B8C2');
      handleGrad.addColorStop(0.5, '#FFFFFF');
      handleGrad.addColorStop(1, '#9A9AA6');
    } else if (cfg.handleStyle === 'chrome') {
      handleGrad.addColorStop(0, '#444852');
      handleGrad.addColorStop(0.45, '#E4E8EE');
      handleGrad.addColorStop(1, '#2B2E36');
    } else {
      handleGrad.addColorStop(0, '#121214');
      handleGrad.addColorStop(0.5, '#2E2D32');
      handleGrad.addColorStop(1, '#09090B');
    }

    ctx.fillStyle = handleGrad;
    ctx.beginPath();
    ctx.roundRect(-12, headRadius * 0.72, 24, handleLen, 8);
    ctx.fill();

    // Collar / Power Ring
    ctx.fillStyle = cfg.powerOn ? primary : '#3B393D';
    ctx.beginPath();
    ctx.roundRect(-18, headRadius * 0.65, 36, 12, 4);
    ctx.fill();

    // Outer Glow Halo + Head Shell
    ctx.save();
    if (cfg.powerOn) {
      ctx.shadowColor = primary;
      ctx.shadowBlur = Math.max(8, 64 * glowScale);
    }

    const headGrad = ctx.createRadialGradient(
      -headRadius * 0.25,
      -headRadius * 0.25,
      4,
      0,
      0,
      headRadius * 1.1
    );
    if (cfg.powerOn) {
      headGrad.addColorStop(0, '#FFFFFF');
      headGrad.addColorStop(0.35, primary);
      headGrad.addColorStop(1, secondary);
    } else {
      headGrad.addColorStop(0, '#3B393D');
      headGrad.addColorStop(1, '#1A191C');
    }

    this.drawHeadPath(ctx, cfg.shape, headRadius);
    if (cfg.shape === 'halo') {
      ctx.lineWidth = headRadius * 0.34;
      ctx.strokeStyle = headGrad;
      ctx.stroke();
    } else {
      ctx.fillStyle = headGrad;
      ctx.globalAlpha = Math.max(0.25, Math.min(1, 0.35 + 0.65 * intensity));
      ctx.fill();
      ctx.globalAlpha = 1;
      ctx.lineWidth = 2.5;
      ctx.strokeStyle = cfg.powerOn ? 'rgba(255,255,255,0.65)' : 'rgba(255,255,255,0.18)';
      ctx.stroke();
    }
    ctx.restore();

    // Inner Emblem
    if (cfg.emblem.trim()) {
      ctx.save();
      ctx.font = `700 ${Math.round(headRadius * 0.56)}px "Space Grotesk", sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = cfg.powerOn ? '#FFFFFF' : '#66646A';
      if (cfg.powerOn) {
        ctx.shadowColor = secondary;
        ctx.shadowBlur = 14;
      }
      ctx.fillText(cfg.emblem.slice(0, 3), 0, cfg.shape === 'heart' ? -headRadius * 0.05 : 2);
      ctx.restore();
    }

    ctx.restore();

    // 5. Concert Banner Slogan Overlay
    if (cfg.showBannerText && cfg.bannerText.trim()) {
      ctx.save();
      const bannerSize = Math.max(18, Math.min(34, w * 0.036));
      ctx.font = `700 ${bannerSize}px "Space Grotesk", sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      const textY = h - 34;

      if (cfg.powerOn) {
        ctx.shadowColor = primary;
        ctx.shadowBlur = 18 * Math.min(1, intensity);
      }
      ctx.fillStyle = cfg.powerOn ? '#FFFFFF' : '#555359';
      ctx.fillText(cfg.bannerText.toUpperCase(), w / 2, textY);
      ctx.restore();
    }
  }
}
