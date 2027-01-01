export interface Lang {
  code: string;
  name: string;
  ogLocale: string;
}

export const LANGS: Lang[] = [
  { code: 'en', name: 'English', ogLocale: 'en_US' },
  { code: 'es', name: 'Español', ogLocale: 'es_ES' },
  { code: 'ja', name: '日本語', ogLocale: 'ja_JP' },
  { code: 'fr', name: 'Français', ogLocale: 'fr_FR' },
  { code: 'de', name: 'Deutsch', ogLocale: 'de_DE' },
  { code: 'pt', name: 'Português', ogLocale: 'pt_BR' },
  { code: 'ko', name: '한국어', ogLocale: 'ko_KR' },
  { code: 'it', name: 'Italiano', ogLocale: 'it_IT' },
];

export const defaultLang = 'en';

// Only languages whose dictionary files are complete live in localeList.
// Add a language here (and in astro.config.mjs locales) when its 5 dictionary
// files are finished and reviewed.
export const localeList: string[] = ['en', 'es', 'ja', 'de', 'fr', 'pt', 'ko', 'it'];

export function langInfo(code: string): Lang | undefined {
  return LANGS.find((l) => l.code === code);
}

export function isLocale(code: string): code is string {
  return localeList.includes(code);
}
