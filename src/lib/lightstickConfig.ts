export type LightstickShape = 'orb' | 'diamond' | 'star' | 'heart' | 'halo' | 'bong';
export type LightstickBlinkMode =
  | 'solid'
  | 'breathe'
  | 'heartbeat'
  | 'strobe'
  | 'dual-flash'
  | 'rainbow'
  | 'sos'
  | 'sparkle';
export type LightstickHandleStyle = 'black' | 'white' | 'chrome';

export interface LightstickConfig {
  bannerText: string;
  emblem: string;
  shape: LightstickShape;
  handleStyle: LightstickHandleStyle;
  color: string;
  secondaryColor: string;
  dualTone: boolean;
  blinkMode: LightstickBlinkMode;
  bpm: number; // 30 - 220
  glowIntensity: number; // 20 - 100
  waveMotion: boolean;
  showParticles: boolean;
  showBannerText: boolean;
  powerOn: boolean;
  beatSync: boolean;
}

export const DEFAULT_LIGHTSTICK_CONFIG: LightstickConfig = {
  bannerText: 'ENCORE TONIGHT ★',
  emblem: '⚡',
  shape: 'orb',
  handleStyle: 'black',
  color: '#CB009E',
  secondaryColor: '#00E5FF',
  dualTone: true,
  blinkMode: 'breathe',
  bpm: 118,
  glowIntensity: 85,
  waveMotion: true,
  showParticles: true,
  showBannerText: true,
  powerOn: true,
  beatSync: false,
};

export const LIGHTSTICK_SHAPES: { id: LightstickShape; label: string }[] = [
  { id: 'orb', label: 'Orb Dome' },
  { id: 'diamond', label: 'Diamond' },
  { id: 'star', label: 'Star' },
  { id: 'heart', label: 'Heart' },
  { id: 'halo', label: 'Halo Ring' },
  { id: 'bong', label: 'Hammer' },
];

export const LIGHTSTICK_BLINK_MODES: { id: LightstickBlinkMode; label: string; desc: string }[] = [
  { id: 'solid', label: 'Solid Glow', desc: 'Steady max brightness' },
  { id: 'breathe', label: 'Breathe', desc: 'Smooth concert swell' },
  { id: 'heartbeat', label: 'Heartbeat', desc: 'Double-pulse rhythm' },
  { id: 'strobe', label: 'Strobe', desc: 'Rapid drop flash' },
  { id: 'dual-flash', label: 'Dual Flash', desc: 'Alternating two-tone' },
  { id: 'rainbow', label: 'Rainbow', desc: 'Full spectrum cycle' },
  { id: 'sos', label: 'SOS Signal', desc: 'Morse encore pulse' },
  { id: 'sparkle', label: 'Sparkle', desc: 'Twinkling light ocean' },
];

export const LIGHTSTICK_PALETTES = [
  { name: 'Bora Purple', color: '#9D4EDD', secondary: '#FF2E93' },
  { name: 'Pink Venom', color: '#FF2E93', secondary: '#000000' },
  { name: 'Rose & Serenity', color: '#F7CAC9', secondary: '#92A8D1' },
  { name: 'Neon Pearl', color: '#39FF14', secondary: '#00E5FF' },
  { name: 'Ocean Blue', color: '#0077FF', secondary: '#00E5FF' },
  { name: 'Electric Gold', color: '#FFE600', secondary: '#FF6B00' },
  { name: 'Crimson Encore', color: '#FF1744', secondary: '#FF9100' },
  { name: 'Ice Mint', color: '#00FFD1', secondary: '#FFFFFF' },
];

export interface LightstickPreset {
  id: string;
  name: string;
  tag: string;
  description: string;
  config: Partial<LightstickConfig>;
}

export const LIGHTSTICK_PRESETS: LightstickPreset[] = [
  {
    id: 'stadium-purple',
    name: 'Stadium Purple Ocean',
    tag: 'Heartbeat',
    description: 'Classic purple dome lightstick with double-pulse heartbeat and star emblem.',
    config: {
      bannerText: 'WE PURPLE YOU ★',
      emblem: '★',
      shape: 'orb',
      color: '#9D4EDD',
      secondaryColor: '#FF2E93',
      dualTone: true,
      blinkMode: 'heartbeat',
      bpm: 108,
      glowIntensity: 92,
      waveMotion: true,
      showParticles: true,
    },
  },
  {
    id: 'festival-strobe',
    name: 'Mainstage Strobe Drop',
    tag: 'Strobe',
    description: 'High-BPM cyan & magenta diamond prism built for EDM and festival drops.',
    config: {
      bannerText: 'TURN IT UP ⚡',
      emblem: '⚡',
      shape: 'diamond',
      color: '#00E5FF',
      secondaryColor: '#CB009E',
      dualTone: true,
      blinkMode: 'dual-flash',
      bpm: 140,
      glowIntensity: 95,
      waveMotion: true,
      showParticles: true,
    },
  },
  {
    id: 'pink-hammer',
    name: 'Black & Pink Hammer',
    tag: 'Dual Tone',
    description: 'Bold hammer-head lightstick with glowing pink core and steady concert beam.',
    config: {
      bannerText: 'IN YOUR AREA ♥',
      emblem: '♥',
      shape: 'bong',
      handleStyle: 'black',
      color: '#FF2E93',
      secondaryColor: '#FFFFFF',
      dualTone: false,
      blinkMode: 'breathe',
      bpm: 96,
      glowIntensity: 88,
      waveMotion: true,
    },
  },
  {
    id: 'carat-diamond',
    name: 'Rose & Serenity Prism',
    tag: 'Sparkle',
    description: 'Shimmery dual-tone diamond with white grip and twinkling concert particles.',
    config: {
      bannerText: 'SHINING DIAMONDS ♦',
      emblem: '♦',
      shape: 'diamond',
      handleStyle: 'white',
      color: '#F7CAC9',
      secondaryColor: '#92A8D1',
      dualTone: true,
      blinkMode: 'sparkle',
      bpm: 112,
      glowIntensity: 86,
      showParticles: true,
    },
  },
  {
    id: 'rainbow-encore',
    name: 'Rainbow Encore Halo',
    tag: 'Rainbow',
    description: 'Continuous spectrum-cycling halo ring for encore chants and livestreams.',
    config: {
      bannerText: 'ONE MORE SONG!',
      emblem: '♫',
      shape: 'halo',
      handleStyle: 'chrome',
      color: '#00FFD1',
      secondaryColor: '#FF2E93',
      dualTone: true,
      blinkMode: 'rainbow',
      bpm: 120,
      glowIntensity: 90,
      waveMotion: true,
    },
  },
  {
    id: 'sos-beacon',
    name: 'SOS Encore Beacon',
    tag: 'SOS',
    description: 'Morse-code SOS pulsing star lightstick in high-visibility electric gold.',
    config: {
      bannerText: 'ENCORE! ENCORE!',
      emblem: '★',
      shape: 'star',
      handleStyle: 'black',
      color: '#FFE600',
      secondaryColor: '#FF6B00',
      dualTone: true,
      blinkMode: 'sos',
      bpm: 128,
      glowIntensity: 95,
      waveMotion: false,
    },
  },
];

export function encodeLightstickConfigToUrl(cfg: LightstickConfig): string {
  const compact = {
    t: cfg.bannerText,
    e: cfg.emblem,
    sh: cfg.shape,
    hs: cfg.handleStyle,
    c1: cfg.color,
    c2: cfg.secondaryColor,
    dt: cfg.dualTone ? 1 : 0,
    bm: cfg.blinkMode,
    bp: cfg.bpm,
    gl: cfg.glowIntensity,
    wm: cfg.waveMotion ? 1 : 0,
    sp: cfg.showParticles ? 1 : 0,
    sb: cfg.showBannerText ? 1 : 0,
    pw: cfg.powerOn ? 1 : 0,
  };
  const encoded = btoa(unescape(encodeURIComponent(JSON.stringify(compact))));
  if (typeof window !== 'undefined') {
    const url = new URL(window.location.href);
    url.searchParams.set('l', encoded);
    return url.toString();
  }
  return `?l=${encoded}`;
}

export function decodeLightstickConfigFromUrl(search: string): Partial<LightstickConfig> {
  try {
    const params = new URLSearchParams(search);
    const raw = params.get('l');
    if (!raw) return {};
    const d = JSON.parse(decodeURIComponent(escape(atob(raw))));
    const out: Partial<LightstickConfig> = {};
    if (typeof d.t === 'string') out.bannerText = d.t;
    if (typeof d.e === 'string') out.emblem = d.e;
    if (d.sh) out.shape = d.sh;
    if (d.hs) out.handleStyle = d.hs;
    if (typeof d.c1 === 'string') out.color = d.c1;
    if (typeof d.c2 === 'string') out.secondaryColor = d.c2;
    if (d.dt !== undefined) out.dualTone = Boolean(d.dt);
    if (d.bm) out.blinkMode = d.bm;
    if (typeof d.bp === 'number') out.bpm = d.bp;
    if (typeof d.gl === 'number') out.glowIntensity = d.gl;
    if (d.wm !== undefined) out.waveMotion = Boolean(d.wm);
    if (d.sp !== undefined) out.showParticles = Boolean(d.sp);
    if (d.sb !== undefined) out.showBannerText = Boolean(d.sb);
    if (d.pw !== undefined) out.powerOn = Boolean(d.pw);
    return out;
  } catch {
    return {};
  }
}
