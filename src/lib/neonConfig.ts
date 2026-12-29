export type NeonBackingShape = 'none' | 'contour' | 'rectangle' | 'pill' | 'arch';
export type NeonBackingMaterial = 'clear' | 'black' | 'gold-mirror' | 'silver-mirror';
export type NeonAnimation = 'static' | 'rainbow' | 'breathe' | 'flicker' | 'strobe';
export type NeonBackdrop = 'void' | 'brick' | 'concrete' | 'greenery' | 'wood' | 'custom';
export type NeonJacket = 'white' | 'colored';
export type NeonAlign = 'left' | 'center' | 'right';
export type NeonSizeTier = 'S' | 'M' | 'L' | 'XL';

export interface NeonConfig {
  text: string;
  font: string;
  fontSize: number; // 30 - 130
  align: NeonAlign;
  letterSpacing: number; // -4 to 20
  lineHeight: number; // 0.85 to 1.6
  color: string;
  secondaryColor: string;
  dualTone: boolean;
  powerOn: boolean;
  jacket: NeonJacket;
  glow: number; // 0 - 100
  coreIntensity: number; // 0 - 100
  tubeThickness: number; // 1 - 6
  animation: NeonAnimation;
  animSpeed: number; // 1 - 10
  backingShape: NeonBackingShape;
  backingMaterial: NeonBackingMaterial;
  showStandoffs: boolean;
  showCord: boolean;
  backdrop: NeonBackdrop;
  roomBrightness: number; // 0 - 100 (0 = pitch dark, 100 = daylight)
  sizeTier: NeonSizeTier;
  showScaleRef: boolean;
  beatSync: boolean;
}

export const DEFAULT_NEON_CONFIG: NeonConfig = {
  text: 'Good Vibes\nOnly ⚡',
  font: '"Tilt Neon", sans-serif',
  fontSize: 84,
  align: 'center',
  letterSpacing: 2,
  lineHeight: 1.15,
  color: '#FF2E93',
  secondaryColor: '#00E5FF',
  dualTone: true,
  powerOn: true,
  jacket: 'white',
  glow: 78,
  coreIntensity: 85,
  tubeThickness: 3,
  animation: 'static',
  animSpeed: 5,
  backingShape: 'contour',
  backingMaterial: 'clear',
  showStandoffs: true,
  showCord: false,
  backdrop: 'brick',
  roomBrightness: 22,
  sizeTier: 'M',
  showScaleRef: false,
  beatSync: false,
};

export type NeonFontCategory = 'all' | 'tube' | 'script' | 'retro' | 'modern';

export interface NeonFontOption {
  label: string;
  value: string;
  style: string;
  category: Exclude<NeonFontCategory, 'all'>;
  weight?: number;
}

export const NEON_FONT_CATEGORIES: { id: NeonFontCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'tube', label: 'Tube & Outline' },
  { id: 'script', label: 'Script & Cursive' },
  { id: 'retro', label: 'Retro & Pixel' },
  { id: 'modern', label: 'Modern & Cyber' },
];

export const NEON_FONT_OPTIONS: NeonFontOption[] = [
  // Tube & Outline
  { label: 'Tilt Neon', value: '"Tilt Neon", sans-serif', style: 'Authentic Tube', category: 'tube' },
  { label: 'Neonderthaw', value: '"Neonderthaw", cursive', style: 'Neon Script', category: 'tube' },
  { label: 'Monoton', value: '"Monoton", sans-serif', style: 'Art Deco Double', category: 'tube' },
  { label: 'Nixie One', value: '"Nixie One", system-ui', style: 'Glass Nixie', category: 'tube' },
  { label: 'Londrina Outline', value: '"Londrina Outline", sans-serif', style: 'Hollow Tube', category: 'tube' },
  { label: 'Bungee Outline', value: '"Bungee Outline", sans-serif', style: 'Block Outline', category: 'tube' },

  // Script & Cursive
  { label: 'Sacramento', value: '"Sacramento", cursive', style: 'Flowing Script', category: 'script' },
  { label: 'Pacifico', value: '"Pacifico", cursive', style: 'Brush Script', category: 'script' },
  { label: 'Dancing Script', value: '"Dancing Script", cursive', style: 'Wedding Script', category: 'script', weight: 700 },
  { label: 'Great Vibes', value: '"Great Vibes", cursive', style: 'Calligraphy', category: 'script' },
  { label: 'Yellowtail', value: '"Yellowtail", cursive', style: '1950s Diner', category: 'script' },
  { label: 'Allura', value: '"Allura", cursive', style: 'Signature', category: 'script' },
  { label: 'Satisfy', value: '"Satisfy", cursive', style: 'Vintage Pen', category: 'script' },

  // Retro & Pixel
  { label: 'Righteous', value: '"Righteous", sans-serif', style: '70s Rounded', category: 'retro' },
  { label: 'Press Start 2P', value: '"Press Start 2P", monospace', style: '8-Bit Arcade', category: 'retro' },
  { label: 'Silkscreen', value: '"Silkscreen", monospace', style: 'Pixel Display', category: 'retro', weight: 700 },
  { label: 'VT323', value: '"VT323", monospace', style: 'CRT Terminal', category: 'retro' },
  { label: 'Doto', value: '"Doto", sans-serif', style: 'Dot-Matrix', category: 'retro', weight: 700 },

  // Modern & Cyber
  { label: 'Orbitron', value: '"Orbitron", sans-serif', style: 'Cyber Geometric', category: 'modern', weight: 700 },
  { label: 'Audiowide', value: '"Audiowide", sans-serif', style: 'Tech Sans', category: 'modern' },
  { label: 'Bebas Neue', value: '"Bebas Neue", sans-serif', style: 'Bold Condensed', category: 'modern' },
  { label: 'Space Grotesk', value: '"Space Grotesk", sans-serif', style: 'Studio Editorial', category: 'modern', weight: 700 },
  { label: 'Syne', value: '"Syne", sans-serif', style: 'Avant-Garde', category: 'modern', weight: 700 },
  { label: 'Major Mono Display', value: '"Major Mono Display", monospace', style: 'Monoline Caps', category: 'modern' },
  { label: 'Martian Mono', value: '"Martian Mono", monospace', style: 'Technical Mono', category: 'modern', weight: 500 },
];

export const NEON_COLORS = [
  { name: 'Warm White', hex: '#FFF4D6' },
  { name: 'Cool White', hex: '#F0F7FF' },
  { name: 'Electric Pink', hex: '#FF2E93' },
  { name: 'Hot Magenta', hex: '#CB009E' },
  { name: 'Ruby Red', hex: '#FF1E2D' },
  { name: 'Sunset Orange', hex: '#FF6B1A' },
  { name: 'Lemon Yellow', hex: '#FFE600' },
  { name: 'Acid Lime', hex: '#8CFF00' },
  { name: 'Mint Green', hex: '#00FF9D' },
  { name: 'Ice Blue', hex: '#00E5FF' },
  { name: 'Cobalt Blue', hex: '#2962FF' },
  { name: 'Ultra Violet', hex: '#9D00FF' },
];

export const NEON_EMOJI_GROUPS: { vibe: string; emojis: string[] }[] = [
  { vibe: 'Love', emojis: ['💖', '❤️', '💍', '✨'] },
  { vibe: 'Party', emojis: ['🎉', '🥂', '🎂', '🎵', '🍸'] },
  { vibe: 'Cafe', emojis: ['☕', '🍕', '🌙', '🔥'] },
  { vibe: 'Gaming', emojis: ['🎮', '👾', '⚡', '👑'] },
  { vibe: 'Business', emojis: ['🛍️', '💅', '★'] },
  { vibe: 'Home', emojis: ['🏡', '🦋', '✌️'] },
];

export const NEON_QUICK_SYMBOLS = NEON_EMOJI_GROUPS.flatMap((g) => g.emojis);

export const NEON_SIZE_SPECS: Record<NeonSizeTier, { label: string; widthIn: number; widthCm: number }> = {
  S: { label: 'Compact 18"', widthIn: 18, widthCm: 46 },
  M: { label: 'Medium 24"', widthIn: 24, widthCm: 61 },
  L: { label: 'Large 36"', widthIn: 36, widthCm: 91 },
  XL: { label: 'Statement 48"', widthIn: 48, widthCm: 122 },
};

export type NeonPresetVibe = 'love' | 'party' | 'cafe' | 'gaming' | 'business' | 'home';

export const NEON_VIBE_FILTERS: { id: 'all' | NeonPresetVibe; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'love', label: 'Love 💖' },
  { id: 'party', label: 'Party 🎉' },
  { id: 'cafe', label: 'Cafe ☕' },
  { id: 'gaming', label: 'Gaming 🎮' },
  { id: 'business', label: 'Business 🛍️' },
  { id: 'home', label: 'Home 🏠' },
];

export interface NeonPreset {
  id: string;
  name: string;
  tag: string;
  vibe: NeonPresetVibe;
  description: string;
  config: Partial<NeonConfig>;
}

export const NEON_PRESETS: NeonPreset[] = [
  {
    id: 'new-year',
    name: 'New Year',
    tag: 'Celebration',
    vibe: 'party',
    description: 'Warm champagne script with a gentle celebration breathe.',
    config: {
      text: 'Hello 2027 🥂',
      font: '"Yellowtail", cursive',
      fontSize: 88,
      color: '#FFF4D6',
      dualTone: false,
      animation: 'breathe',
      animSpeed: 3,
      backingShape: 'pill',
      backingMaterial: 'gold-mirror',
      backdrop: 'void',
      roomBrightness: 16,
      glow: 82,
    },
  },
  {
    id: 'marry-me',
    name: 'Marry Me',
    tag: 'Proposal',
    vibe: 'love',
    description: 'Electric pink signature script framed on a greenery arch.',
    config: {
      text: 'Marry Me? 💍',
      font: '"Allura", cursive',
      fontSize: 90,
      color: '#FF2E93',
      dualTone: false,
      animation: 'breathe',
      animSpeed: 3,
      backingShape: 'arch',
      backingMaterial: 'clear',
      backdrop: 'greenery',
      roomBrightness: 28,
      glow: 84,
    },
  },
  {
    id: 'birthday',
    name: 'Birthday',
    tag: 'Party',
    vibe: 'party',
    description: 'Playful brush script with animated rainbow flow on brick.',
    config: {
      text: 'Happy Birthday 🎂',
      font: '"Pacifico", cursive',
      fontSize: 82,
      color: '#FFE600',
      dualTone: false,
      animation: 'rainbow',
      animSpeed: 5,
      backingShape: 'contour',
      backingMaterial: 'clear',
      backdrop: 'brick',
      roomBrightness: 22,
      glow: 80,
    },
  },
  {
    id: 'open',
    name: 'Open',
    tag: 'Storefront',
    vibe: 'business',
    description: 'Crisp mint condensed display mounted on concrete.',
    config: {
      text: 'OPEN ✨',
      font: '"Bebas Neue", sans-serif',
      fontSize: 98,
      color: '#00FF9D',
      dualTone: false,
      animation: 'static',
      backingShape: 'rectangle',
      backingMaterial: 'black',
      backdrop: 'concrete',
      roomBrightness: 24,
      glow: 78,
    },
  },
  {
    id: 'game-room',
    name: 'Game Room',
    tag: 'Arcade',
    vibe: 'gaming',
    description: '8-bit pixel tube with rainbow glow on smoked black acrylic.',
    config: {
      text: 'GAME ON 👾',
      font: '"Press Start 2P", monospace',
      fontSize: 64,
      color: '#9D00FF',
      dualTone: false,
      animation: 'rainbow',
      animSpeed: 6,
      backingShape: 'rectangle',
      backingMaterial: 'black',
      backdrop: 'void',
      roomBrightness: 14,
      glow: 88,
    },
  },
  {
    id: 'music',
    name: 'Music',
    tag: 'Studio',
    vibe: 'party',
    description: 'Ice-blue tech sans with rhythmic breathing glow.',
    config: {
      text: 'Feel The Beat 🎵',
      font: '"Audiowide", sans-serif',
      fontSize: 76,
      color: '#00E5FF',
      dualTone: false,
      animation: 'breathe',
      animSpeed: 5,
      backingShape: 'pill',
      backingMaterial: 'silver-mirror',
      backdrop: 'concrete',
      roomBrightness: 18,
      glow: 82,
    },
  },
  {
    id: 'home',
    name: 'Home',
    tag: 'Living Room',
    vibe: 'home',
    description: 'Cozy warm-white script mounted on natural wood slats.',
    config: {
      text: 'Home Sweet Home 🏡',
      font: '"Dancing Script", cursive',
      fontSize: 78,
      color: '#FFF4D6',
      dualTone: false,
      animation: 'static',
      backingShape: 'contour',
      backingMaterial: 'clear',
      backdrop: 'wood',
      roomBrightness: 30,
      glow: 74,
    },
  },
  {
    id: 'salon',
    name: 'Salon',
    tag: 'Beauty',
    vibe: 'business',
    description: 'Hot magenta neon script on an arch backing over brick.',
    config: {
      text: 'Glow Up 💅',
      font: '"Neonderthaw", cursive',
      fontSize: 92,
      color: '#CB009E',
      dualTone: false,
      animation: 'breathe',
      animSpeed: 3,
      backingShape: 'arch',
      backingMaterial: 'gold-mirror',
      backdrop: 'brick',
      roomBrightness: 24,
      glow: 85,
    },
  },
  {
    id: 'diner',
    name: 'Diner',
    tag: 'Food & Drink',
    vibe: 'cafe',
    description: 'Retro sunset-orange sign with subtle vintage gas flicker.',
    config: {
      text: 'Pizza & Chill 🍕',
      font: '"Righteous", sans-serif',
      fontSize: 80,
      color: '#FF6B1A',
      dualTone: false,
      animation: 'flicker',
      animSpeed: 4,
      backingShape: 'pill',
      backingMaterial: 'black',
      backdrop: 'brick',
      roomBrightness: 22,
      glow: 78,
    },
  },
  {
    id: 'wedding-arch',
    name: 'Better Together',
    tag: 'Wedding / Arch',
    vibe: 'love',
    description: 'Warm white flowing script mounted on a lush greenery backdrop.',
    config: {
      text: 'Better\nTogether ✨',
      font: '"Great Vibes", cursive',
      fontSize: 92,
      color: '#FFF4D6',
      dualTone: false,
      animation: 'static',
      backingShape: 'arch',
      backingMaterial: 'clear',
      backdrop: 'greenery',
      roomBrightness: 35,
      glow: 75,
    },
  },
  {
    id: 'bedroom-vibes',
    name: 'Good Vibes Only',
    tag: 'Bedroom / Dual',
    vibe: 'home',
    description: 'Pinterest-classic dual-tone electric pink & ice blue on dark brick.',
    config: {
      text: 'Good Vibes\nOnly ⚡',
      font: '"Tilt Neon", sans-serif',
      fontSize: 84,
      color: '#FF2E93',
      secondaryColor: '#00E5FF',
      dualTone: true,
      animation: 'static',
      backingShape: 'contour',
      backingMaterial: 'clear',
      backdrop: 'brick',
      roomBrightness: 20,
      glow: 82,
    },
  },
  {
    id: 'coffee-corner',
    name: 'But First, Coffee',
    tag: 'Cafe / Retro',
    vibe: 'cafe',
    description: 'Warm sunset orange Art-Deco tube with subtle vintage flicker.',
    config: {
      text: 'BUT FIRST,\nCOFFEE ☕',
      font: '"Monoton", sans-serif',
      fontSize: 74,
      color: '#FF6B1A',
      dualTone: false,
      animation: 'flicker',
      animSpeed: 4,
      backingShape: 'pill',
      backingMaterial: 'black',
      backdrop: 'wood',
      roomBrightness: 26,
      glow: 76,
    },
  },
  {
    id: 'streamer-floro',
    name: 'FloRo Cyber Rig',
    tag: 'Gaming / RGB',
    vibe: 'gaming',
    description: 'Animated FloRo RGB rainbow flow across geometric arcade tubes.',
    config: {
      text: 'LEVEL UP\nLIVE 🎮',
      font: '"Orbitron", sans-serif',
      fontSize: 78,
      color: '#9D00FF',
      secondaryColor: '#00E5FF',
      dualTone: false,
      animation: 'rainbow',
      animSpeed: 6,
      backingShape: 'rectangle',
      backingMaterial: 'black',
      backdrop: 'concrete',
      roomBrightness: 15,
      glow: 90,
    },
  },
  {
    id: 'cocktail-lounge',
    name: 'Cocktail Hour',
    tag: 'Bar / Lounge',
    vibe: 'party',
    description: 'Hot magenta script on gold mirror acrylic with gentle dimmer breathe.',
    config: {
      text: 'Cocktail\nHour 🍸',
      font: '"Sacramento", cursive',
      fontSize: 96,
      color: '#CB009E',
      dualTone: false,
      animation: 'breathe',
      animSpeed: 3,
      backingShape: 'contour',
      backingMaterial: 'gold-mirror',
      backdrop: 'brick',
      roomBrightness: 18,
      glow: 85,
    },
  },
  {
    id: 'studio-minimal',
    name: 'Create.',
    tag: 'Studio / Minimal',
    vibe: 'business',
    description: 'Crisp cool-white editorial display on smoked black acrylic.',
    config: {
      text: 'CREATE ★',
      font: '"Space Grotesk", sans-serif',
      fontSize: 94,
      color: '#F0F7FF',
      dualTone: false,
      animation: 'static',
      backingShape: 'rectangle',
      backingMaterial: 'black',
      backdrop: 'void',
      roomBrightness: 10,
      glow: 70,
    },
  },
];

export function encodeNeonConfigToUrl(cfg: NeonConfig): string {
  const params = new URLSearchParams();
  params.set('t', cfg.text);
  params.set('f', cfg.font);
  params.set('fs', String(cfg.fontSize));
  params.set('al', cfg.align);
  params.set('ls', String(cfg.letterSpacing));
  params.set('lh', String(cfg.lineHeight));
  params.set('c', cfg.color);
  params.set('c2', cfg.secondaryColor);
  params.set('dt', cfg.dualTone ? '1' : '0');
  params.set('pw', cfg.powerOn ? '1' : '0');
  params.set('jk', cfg.jacket);
  params.set('gl', String(cfg.glow));
  params.set('ci', String(cfg.coreIntensity));
  params.set('tt', String(cfg.tubeThickness));
  params.set('an', cfg.animation);
  params.set('sp', String(cfg.animSpeed));
  params.set('bs', cfg.backingShape);
  params.set('bm', cfg.backingMaterial);
  params.set('so', cfg.showStandoffs ? '1' : '0');
  params.set('cd', cfg.showCord ? '1' : '0');
  params.set('bd', cfg.backdrop === 'custom' ? 'brick' : cfg.backdrop);
  params.set('rb', String(cfg.roomBrightness));
  params.set('sz', cfg.sizeTier);
  return `${window.location.origin}${window.location.pathname}?${params.toString()}`;
}

export function decodeNeonConfigFromUrl(search: string): Partial<NeonConfig> {
  const p = new URLSearchParams(search);
  const out: Partial<NeonConfig> = {};
  if (p.has('t')) out.text = p.get('t') || DEFAULT_NEON_CONFIG.text;
  if (p.has('f')) out.font = p.get('f') || DEFAULT_NEON_CONFIG.font;
  if (p.has('fs')) out.fontSize = Number(p.get('fs')) || DEFAULT_NEON_CONFIG.fontSize;
  if (p.has('al')) out.align = (p.get('al') as NeonAlign) || 'center';
  if (p.has('ls')) out.letterSpacing = Number(p.get('ls')) ?? 2;
  if (p.has('lh')) out.lineHeight = Number(p.get('lh')) || 1.15;
  if (p.has('c')) out.color = p.get('c') || DEFAULT_NEON_CONFIG.color;
  if (p.has('c2')) out.secondaryColor = p.get('c2') || DEFAULT_NEON_CONFIG.secondaryColor;
  if (p.has('dt')) out.dualTone = p.get('dt') === '1';
  if (p.has('pw')) out.powerOn = p.get('pw') === '1';
  if (p.has('jk')) out.jacket = (p.get('jk') as NeonJacket) || 'white';
  if (p.has('gl')) out.glow = Number(p.get('gl')) ?? 78;
  if (p.has('ci')) out.coreIntensity = Number(p.get('ci')) ?? 85;
  if (p.has('tt')) out.tubeThickness = Number(p.get('tt')) ?? 3;
  if (p.has('an')) out.animation = (p.get('an') as NeonAnimation) || 'static';
  if (p.has('sp')) out.animSpeed = Number(p.get('sp')) || 5;
  if (p.has('bs')) out.backingShape = (p.get('bs') as NeonBackingShape) || 'contour';
  if (p.has('bm')) out.backingMaterial = (p.get('bm') as NeonBackingMaterial) || 'clear';
  if (p.has('so')) out.showStandoffs = p.get('so') === '1';
  if (p.has('cd')) out.showCord = p.get('cd') === '1';
  if (p.has('bd')) out.backdrop = (p.get('bd') as NeonBackdrop) || 'brick';
  if (p.has('rb')) out.roomBrightness = Number(p.get('rb')) ?? 22;
  if (p.has('sz')) out.sizeTier = (p.get('sz') as NeonSizeTier) || 'M';
  return out;
}
