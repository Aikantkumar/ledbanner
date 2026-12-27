export type GraffitiFontCategory =
  | 'all'
  | 'simple'
  | 'bubble'
  | 'throwup'
  | 'tag'
  | 'semi-wildstyle'
  | 'wildstyle'
  | 'stencil';
export type GraffitiFillMode = 'solid' | 'gradient' | 'chrome' | 'halftone';
export type Graffiti3DAngle = 'br' | 'bl' | 'tr' | 'tl' | 'down';
export type GraffitiBackdrop = 'void' | 'concrete' | 'brick' | 'subway' | 'transparent' | 'custom';
export type GraffitiAddon = 'none' | 'crown' | 'stars' | 'arrows' | 'bolts';
export type GraffitiAnimation = 'static' | 'pulse' | 'rainbow' | 'glitch';
export type GraffitiAlign = 'left' | 'center' | 'right';

export interface GraffitiConfig {
  text: string;
  font: string;
  fontSize: number; // 40 - 150
  align: GraffitiAlign;
  letterSpacing: number; // -8 to 24
  lineHeight: number; // 0.85 to 1.5
  slant: number; // -20 to 20 degrees
  curve: number; // -60 to 60 arch/sag

  // Layer 1: Fill
  showFill: boolean;
  fillMode: GraffitiFillMode;
  fillColor: string;
  fillColor2: string;
  fillColor3: string;

  // Layer 2: Main Outline (Keyline)
  showOutline: boolean;
  outlineColor: string;
  outlineWidth: number; // 1 - 18

  // Layer 3: Outer Forcefield / Halo
  showHalo: boolean;
  haloColor: string;
  haloWidth: number; // 2 - 28

  // Layer 4: 3D Extrusion / Block Shadow
  show3D: boolean;
  shadow3DColor: string;
  shadow3DDepth: number; // 2 - 32
  shadow3DAngle: Graffiti3DAngle;

  // Layer 5: Inner Glossy Highlights
  showHighlight: boolean;
  highlightColor: string;

  // Layer 6: Paint Drips & Spray Mist
  showDrips: boolean;
  dripLength: number; // 10 - 90
  showSprayMist: boolean;
  sprayColor: string;

  // Layer 7: Street Add-ons
  addon: GraffitiAddon;
  addonColor: string;

  // Layer 8: Wall / Backdrop
  backdrop: GraffitiBackdrop;
  backdropBrightness: number; // 10 - 100

  // Motion
  animation: GraffitiAnimation;
}

export const DEFAULT_GRAFFITI_CONFIG: GraffitiConfig = {
  text: 'STREET\nKING',
  font: '"Rubik Wet Paint", system-ui',
  fontSize: 108,
  align: 'center',
  letterSpacing: 4,
  lineHeight: 1.02,
  slant: -8,
  curve: 14,

  showFill: true,
  fillMode: 'gradient',
  fillColor: '#FF2E93',
  fillColor2: '#FFE600',
  fillColor3: '#00E5FF',

  showOutline: true,
  outlineColor: '#000000',
  outlineWidth: 7,

  showHalo: true,
  haloColor: '#FFFFFF',
  haloWidth: 16,

  show3D: true,
  shadow3DColor: '#550098',
  shadow3DDepth: 16,
  shadow3DAngle: 'br',

  showHighlight: true,
  highlightColor: '#FFFFFF',

  showDrips: true,
  dripLength: 42,
  showSprayMist: true,
  sprayColor: '#CB009E',

  addon: 'crown',
  addonColor: '#FFE600',

  backdrop: 'brick',
  backdropBrightness: 38,

  animation: 'static',
};

export interface GraffitiFontOption {
  label: string;
  value: string;
  style: string;
  category: Exclude<GraffitiFontCategory, 'all'>;
  weight?: number;
}

export const GRAFFITI_FONT_CATEGORIES: { id: GraffitiFontCategory; label: string }[] = [
  { id: 'all', label: 'All Styles' },
  { id: 'simple', label: 'Simple-Style' },
  { id: 'bubble', label: 'Bubble Letters' },
  { id: 'throwup', label: 'Throw-Ups' },
  { id: 'tag', label: 'Graffiti Tags' },
  { id: 'semi-wildstyle', label: 'Semi-Wildstyle' },
  { id: 'wildstyle', label: 'Wildstyle' },
  { id: 'stencil', label: 'Stencil & Urban' },
];

export const GRAFFITI_FONT_OPTIONS: GraffitiFontOption[] = [
  // Simple-Style (clean, readable foundational street fonts)
  { label: 'Bungee', value: '"Bungee", sans-serif', style: 'Clean Block', category: 'simple' },
  { label: 'Titan One', value: '"Titan One", sans-serif', style: 'Bold Street', category: 'simple' },
  { label: 'Luckiest Guy', value: '"Luckiest Guy", cursive', style: 'Classic Comic', category: 'simple' },
  { label: 'Righteous', value: '"Righteous", sans-serif', style: 'Smooth Simple', category: 'simple' },

  // Bubble Letters (rounded, plump classic bubble)
  { label: 'Rubik Bubbles', value: '"Rubik Bubbles", system-ui', style: 'Plump Bubble', category: 'bubble' },
  { label: 'Modak', value: '"Modak", system-ui', style: 'Heavy Bubble', category: 'bubble' },
  { label: 'Coiny', value: '"Coiny", system-ui', style: 'Soft Bubble', category: 'bubble' },
  { label: 'Chicle', value: '"Chicle", serif', style: 'Retro Bubble', category: 'bubble' },

  // Throw-Ups (fast, bold outline & 3D throwie styles)
  { label: 'Londrina Solid', value: '"Londrina Solid", sans-serif', style: 'Fast Throwie', category: 'throwup', weight: 900 },
  { label: 'Rampart One', value: '"Rampart One", sans-serif', style: '3D Throw-Up', category: 'throwup' },
  { label: 'Bungee Shade', value: '"Bungee Shade", sans-serif', style: 'Extruded Throwie', category: 'throwup' },
  { label: 'Rubik Puddles', value: '"Rubik Puddles", system-ui', style: 'Liquid Throw-Up', category: 'throwup' },

  // Graffiti Tags (marker-style handstyles & signatures)
  { label: 'Permanent Marker', value: '"Permanent Marker", cursive', style: 'Fat Marker Tag', category: 'tag' },
  { label: 'Sedgwick Ave', value: '"Sedgwick Ave Display", cursive', style: 'Street Handstyle', category: 'tag' },
  { label: 'Rock Salt', value: '"Rock Salt", cursive', style: 'Scratchy Brush', category: 'tag' },
  { label: 'Caveat Brush', value: '"Caveat Brush", cursive', style: 'Fast Script Tag', category: 'tag' },
  { label: 'Knewave', value: '"Knewave", system-ui', style: 'Chisel Tip Tag', category: 'tag' },

  // Semi-Wildstyle (angular, slanted, dynamic)
  { label: 'Rubik Wet Paint', value: '"Rubik Wet Paint", system-ui', style: 'Dripping Semi-Wild', category: 'semi-wildstyle' },
  { label: 'Black Ops One', value: '"Black Ops One", system-ui', style: 'Sharp Cut', category: 'semi-wildstyle' },
  { label: 'Syne Extra', value: '"Syne", sans-serif', style: 'Wide Angular', category: 'semi-wildstyle', weight: 800 },
  { label: 'Faster One', value: '"Faster One", system-ui', style: 'Speed Slash', category: 'semi-wildstyle' },

  // Wildstyle (complex, jagged, aggressive street-art lettering)
  { label: 'Rubik Beastly', value: '"Rubik Beastly", system-ui', style: 'Jagged Wildstyle', category: 'wildstyle' },
  { label: 'Rubik Burned', value: '"Rubik Burned", system-ui', style: 'Burner Wildstyle', category: 'wildstyle' },
  { label: 'Nosifer', value: '"Nosifer", sans-serif', style: 'Heavy Drip Wild', category: 'wildstyle' },
  { label: 'Creepster', value: '"Creepster", system-ui', style: 'Spiky Wildstyle', category: 'wildstyle' },

  // Stencil & Urban
  { label: 'Stardos Stencil', value: '"Stardos Stencil", system-ui', style: 'Spray Stencil', category: 'stencil', weight: 700 },
  { label: 'Rubik Glitch', value: '"Rubik Glitch", system-ui', style: 'Distorted Street', category: 'stencil' },
  { label: 'Anton', value: '"Anton", sans-serif', style: 'Poster Impact', category: 'stencil' },
  { label: 'Bebas Neue', value: '"Bebas Neue", sans-serif', style: 'Tall Subway', category: 'stencil' },
];

export const GRAFFITI_PALETTES = [
  { name: 'Miami Wild', fill1: '#FF2E93', fill2: '#FFE600', fill3: '#00E5FF', shadow: '#550098', halo: '#FFFFFF', spray: '#CB009E' },
  { name: 'Toxic Slime', fill1: '#39FF14', fill2: '#D4FF00', fill3: '#00C853', shadow: '#0A2E14', halo: '#000000', spray: '#39FF14' },
  { name: 'Subway Chrome', fill1: '#FFFFFF', fill2: '#A8B2BD', fill3: '#3B393D', shadow: '#000000', halo: '#CB009E', spray: '#00E5FF' },
  { name: 'Firebomb', fill1: '#FF2A00', fill2: '#FF9900', fill3: '#FFE600', shadow: '#2B0900', halo: '#FFFFFF', spray: '#FF5500' },
  { name: 'Ultraviolet', fill1: '#9D4EDD', fill2: '#FF007F', fill3: '#3A86FF', shadow: '#10002B', halo: '#FFFFFF', spray: '#9D4EDD' },
  { name: 'B&W Throw-Up', fill1: '#FFFFFF', fill2: '#E5E5E5', fill3: '#FFFFFF', shadow: '#000000', halo: '#89868A', spray: '#FFFFFF' },
];

export interface GraffitiPreset {
  id: string;
  name: string;
  tag: string;
  description: string;
  config: Partial<GraffitiConfig>;
}

export const GRAFFITI_PRESETS: GraffitiPreset[] = [
  {
    id: 'subway-wildstyle',
    name: 'Subway Wildstyle',
    tag: 'Wildstyle',
    description: 'Tri-tone neon gradient with deep violet 3D extrusion, drips, and crown.',
    config: {
      text: 'STREET\nKING',
      font: '"Rubik Wet Paint", system-ui',
      fontSize: 108,
      slant: -8,
      curve: 14,
      fillMode: 'gradient',
      fillColor: '#FF2E93',
      fillColor2: '#FFE600',
      fillColor3: '#00E5FF',
      show3D: true,
      shadow3DColor: '#550098',
      shadow3DDepth: 16,
      showHalo: true,
      haloColor: '#FFFFFF',
      showDrips: true,
      addon: 'crown',
      backdrop: 'brick',
    },
  },
  {
    id: 'bubble-throwup',
    name: '90s Bubble Throw-Up',
    tag: 'Bubble',
    description: 'Plump classic bubble letters with crisp keyline and starry forcefield.',
    config: {
      text: 'FRESH\nCREW',
      font: '"Rubik Bubbles", system-ui',
      fontSize: 104,
      slant: -4,
      curve: 0,
      fillMode: 'solid',
      fillColor: '#00E5FF',
      showOutline: true,
      outlineColor: '#000000',
      outlineWidth: 8,
      show3D: true,
      shadow3DColor: '#000000',
      shadow3DDepth: 14,
      showHalo: true,
      haloColor: '#FFE600',
      haloWidth: 18,
      showDrips: false,
      addon: 'stars',
      addonColor: '#FFE600',
      backdrop: 'subway',
    },
  },
  {
    id: 'chrome-burner',
    name: 'Midnight Chrome Burner',
    tag: 'Chrome',
    description: 'Reflective metallic chrome fill with magenta spray mist on raw concrete.',
    config: {
      text: 'NIGHT\nSHIFT',
      font: '"Titan One", sans-serif',
      fontSize: 102,
      slant: -12,
      curve: -10,
      fillMode: 'chrome',
      fillColor: '#FFFFFF',
      fillColor2: '#89868A',
      fillColor3: '#1F1E22',
      showOutline: true,
      outlineColor: '#000000',
      outlineWidth: 7,
      show3D: true,
      shadow3DColor: '#CB009E',
      shadow3DDepth: 18,
      showHalo: false,
      showDrips: true,
      dripLength: 32,
      showSprayMist: true,
      sprayColor: '#CB009E',
      addon: 'arrows',
      addonColor: '#FFFFFF',
      backdrop: 'concrete',
    },
  },
  {
    id: 'marker-tag',
    name: 'Alleyway Handstyle Tag',
    tag: 'Tag',
    description: 'Raw permanent marker handstyle with fast drips and zero 3D clutter.',
    config: {
      text: 'NO RULES',
      font: '"Sedgwick Ave Display", cursive',
      fontSize: 112,
      slant: -10,
      curve: 18,
      fillMode: 'solid',
      fillColor: '#FFFFFF',
      showOutline: true,
      outlineColor: '#000000',
      outlineWidth: 4,
      show3D: false,
      showHalo: false,
      showHighlight: false,
      showDrips: true,
      dripLength: 64,
      showSprayMist: true,
      sprayColor: '#FF2E93',
      addon: 'bolts',
      addonColor: '#FF2E93',
      backdrop: 'void',
    },
  },
  {
    id: 'toxic-slime',
    name: 'Toxic Acid Drip',
    tag: 'Drip',
    description: 'Radioactive green-to-yellow gradient with heavy paint drips and dark 3D.',
    config: {
      text: 'TOXIC\nWAVE',
      font: '"Modak", system-ui',
      fontSize: 110,
      slant: 0,
      curve: 0,
      fillMode: 'gradient',
      fillColor: '#39FF14',
      fillColor2: '#D4FF00',
      fillColor3: '#00C853',
      showOutline: true,
      outlineColor: '#000000',
      outlineWidth: 8,
      show3D: true,
      shadow3DColor: '#0A2E14',
      shadow3DDepth: 20,
      showHalo: true,
      haloColor: '#39FF14',
      haloWidth: 14,
      showDrips: true,
      dripLength: 75,
      showSprayMist: true,
      sprayColor: '#39FF14',
      addon: 'none',
      backdrop: 'brick',
    },
  },
  {
    id: 'stencil-underground',
    name: 'Underground Stencil',
    tag: 'Stencil',
    description: 'Halftone-textured spray stencil for posters, merch, and stickers.',
    config: {
      text: 'SECTOR\n09',
      font: '"Stardos Stencil", system-ui',
      fontSize: 106,
      slant: 0,
      curve: 0,
      fillMode: 'halftone',
      fillColor: '#FF2A00',
      fillColor2: '#FFE600',
      fillColor3: '#FF2A00',
      showOutline: true,
      outlineColor: '#000000',
      outlineWidth: 5,
      show3D: true,
      shadow3DColor: '#000000',
      shadow3DDepth: 10,
      showHalo: true,
      haloColor: '#FFFFFF',
      haloWidth: 14,
      showDrips: false,
      showSprayMist: true,
      sprayColor: '#FF2A00',
      addon: 'stars',
      addonColor: '#FFFFFF',
      backdrop: 'concrete',
    },
  },
];

export function encodeGraffitiConfigToUrl(cfg: GraffitiConfig): string {
  const compact = {
    t: cfg.text,
    f: cfg.font,
    fs: cfg.fontSize,
    al: cfg.align,
    ls: cfg.letterSpacing,
    lh: cfg.lineHeight,
    sl: cfg.slant,
    cv: cfg.curve,
    sf: cfg.showFill ? 1 : 0,
    fm: cfg.fillMode,
    c1: cfg.fillColor,
    c2: cfg.fillColor2,
    c3: cfg.fillColor3,
    so: cfg.showOutline ? 1 : 0,
    oc: cfg.outlineColor,
    ow: cfg.outlineWidth,
    sh: cfg.showHalo ? 1 : 0,
    hc: cfg.haloColor,
    hw: cfg.haloWidth,
    s3: cfg.show3D ? 1 : 0,
    sc: cfg.shadow3DColor,
    sd: cfg.shadow3DDepth,
    sa: cfg.shadow3DAngle,
    sgl: cfg.showHighlight ? 1 : 0,
    glc: cfg.highlightColor,
    sdr: cfg.showDrips ? 1 : 0,
    dl: cfg.dripLength,
    ssm: cfg.showSprayMist ? 1 : 0,
    spc: cfg.sprayColor,
    ad: cfg.addon,
    adc: cfg.addonColor,
    bk: cfg.backdrop,
    bb: cfg.backdropBrightness,
    an: cfg.animation,
  };
  const encoded = btoa(unescape(encodeURIComponent(JSON.stringify(compact))));
  if (typeof window !== 'undefined') {
    const url = new URL(window.location.href);
    url.searchParams.set('g', encoded);
    return url.toString();
  }
  return `?g=${encoded}`;
}

export function decodeGraffitiConfigFromUrl(search: string): Partial<GraffitiConfig> {
  try {
    const params = new URLSearchParams(search);
    const raw = params.get('g');
    if (!raw) return {};
    const d = JSON.parse(decodeURIComponent(escape(atob(raw))));
    const out: Partial<GraffitiConfig> = {};
    if (typeof d.t === 'string') out.text = d.t;
    if (typeof d.f === 'string') out.font = d.f;
    if (typeof d.fs === 'number') out.fontSize = d.fs;
    if (d.al) out.align = d.al;
    if (typeof d.ls === 'number') out.letterSpacing = d.ls;
    if (typeof d.lh === 'number') out.lineHeight = d.lh;
    if (typeof d.sl === 'number') out.slant = d.sl;
    if (typeof d.cv === 'number') out.curve = d.cv;
    if (d.sf !== undefined) out.showFill = Boolean(d.sf);
    if (d.fm) out.fillMode = d.fm;
    if (typeof d.c1 === 'string') out.fillColor = d.c1;
    if (typeof d.c2 === 'string') out.fillColor2 = d.c2;
    if (typeof d.c3 === 'string') out.fillColor3 = d.c3;
    if (d.so !== undefined) out.showOutline = Boolean(d.so);
    if (typeof d.oc === 'string') out.outlineColor = d.oc;
    if (typeof d.ow === 'number') out.outlineWidth = d.ow;
    if (d.sh !== undefined) out.showHalo = Boolean(d.sh);
    if (typeof d.hc === 'string') out.haloColor = d.hc;
    if (typeof d.hw === 'number') out.haloWidth = d.hw;
    if (d.s3 !== undefined) out.show3D = Boolean(d.s3);
    if (typeof d.sc === 'string') out.shadow3DColor = d.sc;
    if (typeof d.sd === 'number') out.shadow3DDepth = d.sd;
    if (d.sa) out.shadow3DAngle = d.sa;
    if (d.sgl !== undefined) out.showHighlight = Boolean(d.sgl);
    if (typeof d.glc === 'string') out.highlightColor = d.glc;
    if (d.sdr !== undefined) out.showDrips = Boolean(d.sdr);
    if (typeof d.dl === 'number') out.dripLength = d.dl;
    if (d.ssm !== undefined) out.showSprayMist = Boolean(d.ssm);
    if (typeof d.spc === 'string') out.sprayColor = d.spc;
    if (d.ad) out.addon = d.ad;
    if (typeof d.adc === 'string') out.addonColor = d.adc;
    if (d.bk) out.backdrop = d.bk;
    if (typeof d.bb === 'number') out.backdropBrightness = d.bb;
    if (d.an) out.animation = d.an;
    return out;
  } catch {
    return {};
  }
}
