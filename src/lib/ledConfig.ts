export type PixelShape = 'circle' | 'square' | 'diamond' | 'hexagon' | 'solid';
export type ScrollDirection = 'left' | 'right' | 'static' | 'bounce' | 'up';
export type LedEffect = 'none' | 'blink' | 'pulse' | 'wave' | 'rainbow' | 'crt';
export type BorderStyle = 'none' | 'marquee' | 'neon' | 'strobe';
export type PresetVibe = 'party' | 'love' | 'chill' | 'gaming' | 'business' | 'everyday';

export interface LedConfig {
  text: string;
  font: string;
  fontSize: number; // 24 - 160
  color: string;
  bgColor: string;
  rainbowText: boolean;
  pixelShape: PixelShape;
  dotPitch: number; // 4 - 16 px per LED cell
  offOpacity: number; // 0 - 0.35 unlit grid visibility
  glow: number; // 0 - 100
  direction: ScrollDirection;
  speed: number; // 0 - 100
  effect: LedEffect;
  border: BorderStyle;
  mirrorX: boolean;
  mirrorY: boolean;
  crtScanlines: boolean;
  beatSync: boolean;
}

export const DEFAULT_CONFIG: LedConfig = {
  text: 'LEDBANNER.COM ⚡ LIVE MATRIX DISPLAY ★ ',
  font: '"Doto", monospace',
  fontSize: 88,
  color: '#CB009E',
  bgColor: '#000000',
  rainbowText: false,
  pixelShape: 'circle',
  dotPitch: 8,
  offOpacity: 0.14,
  glow: 48,
  direction: 'left',
  speed: 45,
  effect: 'none',
  border: 'none',
  mirrorX: false,
  mirrorY: false,
  crtScanlines: false,
  beatSync: false,
};

export interface PresetItem {
  id: string;
  name: string;
  tag: string;
  vibe: PresetVibe;
  description: string;
  config: Partial<LedConfig>;
}

export const VIBE_FILTERS: { id: 'all' | PresetVibe; label: string }[] = [
  { id: 'all', label: 'All 🌈' },
  { id: 'party', label: 'Party 🎉' },
  { id: 'love', label: 'Love 💖' },
  { id: 'chill', label: 'Chill ☕' },
  { id: 'gaming', label: 'Gaming 👾' },
  { id: 'business', label: 'Business 🛍️' },
  { id: 'everyday', label: 'Everyday 🚕' },
];

export const PRESETS: PresetItem[] = [
  {
    id: 'new-year-2027',
    name: 'New Year 2027',
    tag: 'CELEBRATION',
    vibe: 'party',
    description: 'Golden champagne pulse with chasing marquee bulbs.',
    config: {
      text: 'HAPPY NEW YEAR 2027 🎆🥂 ',
      font: '"Bungee", cursive',
      fontSize: 82,
      color: '#FFB000',
      bgColor: '#000000',
      rainbowText: false,
      pixelShape: 'circle',
      dotPitch: 6,
      glow: 74,
      direction: 'left',
      speed: 48,
      effect: 'pulse',
      border: 'marquee',
      crtScanlines: false,
    },
  },
  {
    id: 'birthday-bash',
    name: 'Birthday Bash',
    tag: 'BIRTHDAY',
    vibe: 'party',
    description: 'Full-spectrum rainbow wave with festive marquee lights.',
    config: {
      text: 'HAPPY BIRTHDAY 🎂🎉 ',
      font: '"Luckiest Guy", cursive',
      fontSize: 84,
      color: '#CB009E',
      bgColor: '#000000',
      rainbowText: true,
      pixelShape: 'circle',
      dotPitch: 6,
      glow: 68,
      direction: 'left',
      speed: 46,
      effect: 'wave',
      border: 'marquee',
      crtScanlines: false,
    },
  },
  {
    id: 'marry-me',
    name: 'Marry Me',
    tag: 'ROMANCE',
    vibe: 'love',
    description: 'Warm crimson script with a steady romantic pulse.',
    config: {
      text: 'MARRY ME? 💍',
      font: '"Pacifico", cursive',
      fontSize: 74,
      color: '#FF2A4B',
      bgColor: '#0F0004',
      rainbowText: false,
      pixelShape: 'solid',
      dotPitch: 6,
      glow: 72,
      direction: 'static',
      speed: 20,
      effect: 'pulse',
      border: 'neon',
      crtScanlines: false,
    },
  },
  {
    id: 'shop-open',
    name: 'Shop Open',
    tag: 'STOREFRONT',
    vibe: 'business',
    description: 'Crisp emerald storefront sign with a clean neon frame.',
    config: {
      text: 'OPEN ✨',
      font: '"Righteous", sans-serif',
      fontSize: 96,
      color: '#00FF66',
      bgColor: '#030804',
      rainbowText: false,
      pixelShape: 'circle',
      dotPitch: 6,
      glow: 64,
      direction: 'static',
      speed: 20,
      effect: 'none',
      border: 'neon',
      crtScanlines: false,
    },
  },
  {
    id: 'match-day',
    name: 'Match Day',
    tag: 'SPORTS',
    vibe: 'party',
    description: 'High-energy stadium cyan ticker for chants and cheers.',
    config: {
      text: 'GO TEAM GO! 🏆 ',
      font: '"Anton", sans-serif',
      fontSize: 92,
      color: '#00F0FF',
      bgColor: '#000000',
      rainbowText: false,
      pixelShape: 'square',
      dotPitch: 6,
      glow: 62,
      direction: 'left',
      speed: 58,
      effect: 'none',
      border: 'marquee',
      crtScanlines: false,
    },
  },
  {
    id: 'ride-pickup',
    name: 'Ride Pickup',
    tag: 'PICKUP',
    vibe: 'everyday',
    description: 'Bright amber terminal board for curbside pickups.',
    config: {
      text: 'YOUR RIDE IS HERE 🚕 ',
      font: '"VT323", monospace',
      fontSize: 102,
      color: '#FFB000',
      bgColor: '#000000',
      rainbowText: false,
      pixelShape: 'square',
      dotPitch: 6,
      glow: 48,
      direction: 'left',
      speed: 42,
      effect: 'none',
      border: 'neon',
      crtScanlines: false,
    },
  },
  {
    id: 'retro-arcade',
    name: 'Retro Arcade',
    tag: 'ARCADE',
    vibe: 'gaming',
    description: '8-bit violet CRT bounce with scanline texture.',
    config: {
      text: 'GAME ON 👾🕹️',
      font: '"Press Start 2P", monospace',
      fontSize: 54,
      color: '#8A2BE2',
      bgColor: '#0D001A',
      rainbowText: false,
      pixelShape: 'square',
      dotPitch: 5,
      glow: 65,
      direction: 'bounce',
      speed: 38,
      effect: 'crt',
      border: 'neon',
      crtScanlines: true,
    },
  },
  {
    id: 'flash-sale',
    name: 'Flash Sale',
    tag: 'PROMO',
    vibe: 'business',
    description: 'High-contrast blinking promo sign with strobe border.',
    config: {
      text: 'SALE 50% OFF 🔥',
      font: '"Anton", sans-serif',
      fontSize: 84,
      color: '#FFFFFF',
      bgColor: '#000000',
      rainbowText: false,
      pixelShape: 'square',
      dotPitch: 6,
      glow: 58,
      direction: 'static',
      speed: 30,
      effect: 'blink',
      border: 'strobe',
      crtScanlines: false,
    },
  },
  {
    id: 'concert-fandom',
    name: 'Concert Lightstick',
    tag: 'CONCERT',
    vibe: 'love',
    description: 'High-luminance magenta pulse with chasing marquee bulbs.',
    config: {
      text: 'ENCORE! WE LOVE YOU ❤️✨ ',
      font: '"Space Grotesk", sans-serif',
      fontSize: 90,
      color: '#CB009E',
      bgColor: '#000000',
      rainbowText: false,
      pixelShape: 'circle',
      dotPitch: 7,
      glow: 75,
      direction: 'left',
      speed: 52,
      effect: 'pulse',
      border: 'marquee',
      crtScanlines: false,
    },
  },
  {
    id: 'cyberpunk-terminal',
    name: 'Cyberpunk Terminal',
    tag: 'CYBER',
    vibe: 'gaming',
    description: 'Phosphor green CRT scanlines with 8-bit arcade type.',
    config: {
      text: '> ACCESS GRANTED_ SYSTEM ONLINE ⚡ ',
      font: '"VT323", monospace',
      fontSize: 104,
      color: '#00FF66',
      bgColor: '#030804',
      rainbowText: false,
      pixelShape: 'square',
      dotPitch: 6,
      glow: 55,
      direction: 'left',
      speed: 48,
      effect: 'crt',
      border: 'neon',
      crtScanlines: true,
    },
  },
  {
    id: 'airport-pickup',
    name: 'Airport Pickup',
    tag: 'TRAVEL',
    vibe: 'everyday',
    description: 'Maximum-contrast board for arrivals & cabs.',
    config: {
      text: 'WELCOME HOME — ALEX ✈️',
      font: '"Space Grotesk", sans-serif',
      fontSize: 64,
      color: '#FFFFFF',
      bgColor: '#000000',
      rainbowText: false,
      pixelShape: 'solid',
      dotPitch: 6,
      glow: 20,
      direction: 'bounce',
      speed: 24,
      effect: 'none',
      border: 'neon',
      crtScanlines: false,
    },
  },
  {
    id: 'stream-on-air',
    name: 'Desk Setup: ON AIR',
    tag: 'STREAMING',
    vibe: 'gaming',
    description: 'Studio status ticker for desks, OBS overlays, and Twitch.',
    config: {
      text: 'ON AIR 🔴 DO NOT DISTURB — LIVE NOW ',
      font: '"Orbitron", sans-serif',
      fontSize: 78,
      color: '#FF2A4B',
      bgColor: '#080002',
      rainbowText: false,
      pixelShape: 'hexagon',
      dotPitch: 7,
      glow: 62,
      direction: 'left',
      speed: 36,
      effect: 'none',
      border: 'none',
      crtScanlines: false,
    },
  },
  {
    id: 'lofi-coffee',
    name: 'Lo-Fi Coffee & Code',
    tag: 'LO-FI',
    vibe: 'chill',
    description: 'Warm amber dot-matrix glow for late-night desk setups.',
    config: {
      text: 'coffee & code ☕ stay awhile... ',
      font: '"Doto", monospace',
      fontSize: 84,
      color: '#FFB000',
      bgColor: '#090600',
      rainbowText: false,
      pixelShape: 'circle',
      dotPitch: 7,
      glow: 40,
      direction: 'left',
      speed: 28,
      effect: 'wave',
      border: 'none',
      crtScanlines: false,
    },
  },
  {
    id: 'hazard-strobe',
    name: 'Hazard & DJ Strobe',
    tag: 'DJ BOOTH',
    vibe: 'party',
    description: 'High-visibility amber strobe alert with diamond LEDs.',
    config: {
      text: 'WARNING: HIGH VOLTAGE ⚡ ',
      font: '"Press Start 2P", monospace',
      fontSize: 58,
      color: '#FF6A00',
      bgColor: '#000000',
      rainbowText: false,
      pixelShape: 'diamond',
      dotPitch: 7,
      glow: 70,
      direction: 'left',
      speed: 65,
      effect: 'blink',
      border: 'strobe',
      crtScanlines: false,
    },
  },
  {
    id: 'rainbow-festival',
    name: 'Festival Spectrum',
    tag: 'FESTIVAL',
    vibe: 'chill',
    description: 'Full-spectrum rainbow LED cycle with wave physics.',
    config: {
      text: 'PEACE, LOVE & LEDS 🎵🚀★ ',
      font: '"Silkscreen", monospace',
      fontSize: 80,
      color: '#CB009E',
      bgColor: '#000000',
      rainbowText: true,
      pixelShape: 'circle',
      dotPitch: 7,
      glow: 64,
      direction: 'left',
      speed: 55,
      effect: 'wave',
      border: 'marquee',
      crtScanlines: false,
    },
  },
];

export const FONT_OPTIONS = [
  { label: 'Doto (Dot Matrix)', value: '"Doto", monospace' },
  { label: 'Press Start 2P (8-Bit)', value: '"Press Start 2P", monospace' },
  { label: 'VT323 (Terminal)', value: '"VT323", monospace' },
  { label: 'Silkscreen (Pixel)', value: '"Silkscreen", monospace' },
  { label: 'Orbitron (Sci-Fi)', value: '"Orbitron", sans-serif' },
  { label: 'Space Grotesk (Bold)', value: '"Space Grotesk", sans-serif' },
  { label: 'Martian Mono (Tech)', value: '"Martian Mono", monospace' },
  { label: 'Bungee (Block)', value: '"Bungee", cursive' },
  { label: 'Luckiest Guy (Poster)', value: '"Luckiest Guy", cursive' },
  { label: 'Pacifico (Script)', value: '"Pacifico", cursive' },
  { label: 'Righteous (Retro)', value: '"Righteous", sans-serif' },
  { label: 'Anton (Impact)', value: '"Anton", sans-serif' },
];

export const EMOJI_GROUPS: { vibe: string; emojis: string[] }[] = [
  { vibe: 'Party', emojis: ['🎉', '🎆', '🥂', '🎂', '🏆', '🎵', '🔥'] },
  { vibe: 'Love', emojis: ['💖', '❤️', '💍', '✨'] },
  { vibe: 'Chill', emojis: ['☕', '🌙', '★', '🎧'] },
  { vibe: 'Gaming', emojis: ['👾', '🕹️', '⚡', '💀', '🔴'] },
  { vibe: 'Business', emojis: ['🛍️', '⚠️', '👑'] },
  { vibe: 'Everyday', emojis: ['🚕', '✈️', '🚀'] },
];

export const QUICK_EMOJIS = EMOJI_GROUPS.flatMap((g) => g.emojis);

export const COLOR_SWATCHES = [
  { name: 'Magenta', hex: '#CB009E' },
  { name: 'Electric Cyan', hex: '#00F0FF' },
  { name: 'Matrix Green', hex: '#00FF66' },
  { name: 'Amber', hex: '#FFB000' },
  { name: 'Signal Red', hex: '#FF2A4B' },
  { name: 'Pure White', hex: '#FFFFFF' },
  { name: 'Violet', hex: '#8A2BE2' },
];

export const BG_SWATCHES = [
  { name: 'OLED Black', hex: '#000000' },
  { name: 'Deep Charcoal', hex: '#0B0B0D' },
  { name: 'Night Violet', hex: '#0D001A' },
  { name: 'CRT Green', hex: '#030804' },
  { name: 'Dark Crimson', hex: '#0F0004' },
];

export function encodeConfigToUrl(config: LedConfig): string {
  const params = new URLSearchParams();
  params.set('t', config.text);
  params.set('f', config.font);
  params.set('fs', String(config.fontSize));
  params.set('c', config.color);
  params.set('bg', config.bgColor);
  if (config.rainbowText) params.set('rb', '1');
  params.set('ps', config.pixelShape);
  params.set('dp', String(config.dotPitch));
  params.set('oo', String(config.offOpacity));
  params.set('gl', String(config.glow));
  params.set('dir', config.direction);
  params.set('sp', String(config.speed));
  params.set('ef', config.effect);
  params.set('bd', config.border);
  if (config.mirrorX) params.set('mx', '1');
  if (config.mirrorY) params.set('my', '1');
  if (config.crtScanlines) params.set('crt', '1');
  const url = new URL(window.location.href);
  url.search = params.toString();
  url.hash = '';
  return url.toString();
}

export function decodeConfigFromUrl(search: string): Partial<LedConfig> {
  const params = new URLSearchParams(search);
  const out: Partial<LedConfig> = {};
  if (params.has('t')) out.text = params.get('t') || DEFAULT_CONFIG.text;
  if (params.has('f')) out.font = params.get('f') || DEFAULT_CONFIG.font;
  if (params.has('fs')) out.fontSize = clampNum(params.get('fs'), 24, 160, DEFAULT_CONFIG.fontSize);
  if (params.has('c')) out.color = params.get('c') || DEFAULT_CONFIG.color;
  if (params.has('bg')) out.bgColor = params.get('bg') || DEFAULT_CONFIG.bgColor;
  if (params.has('rb')) out.rainbowText = params.get('rb') === '1';
  if (params.has('ps')) out.pixelShape = (params.get('ps') as PixelShape) || DEFAULT_CONFIG.pixelShape;
  if (params.has('dp')) out.dotPitch = clampNum(params.get('dp'), 4, 18, DEFAULT_CONFIG.dotPitch);
  if (params.has('oo')) out.offOpacity = clampNum(params.get('oo'), 0, 0.4, DEFAULT_CONFIG.offOpacity);
  if (params.has('gl')) out.glow = clampNum(params.get('gl'), 0, 100, DEFAULT_CONFIG.glow);
  if (params.has('dir')) out.direction = (params.get('dir') as ScrollDirection) || DEFAULT_CONFIG.direction;
  if (params.has('sp')) out.speed = clampNum(params.get('sp'), 0, 100, DEFAULT_CONFIG.speed);
  if (params.has('ef')) out.effect = (params.get('ef') as LedEffect) || DEFAULT_CONFIG.effect;
  if (params.has('bd')) out.border = (params.get('bd') as BorderStyle) || DEFAULT_CONFIG.border;
  if (params.has('mx')) out.mirrorX = params.get('mx') === '1';
  if (params.has('my')) out.mirrorY = params.get('my') === '1';
  if (params.has('crt')) out.crtScanlines = params.get('crt') === '1';
  return out;
}

function clampNum(val: string | null, min: number, max: number, fallback: number): number {
  const n = Number(val);
  if (Number.isNaN(n)) return fallback;
  return Math.min(max, Math.max(min, n));
}
