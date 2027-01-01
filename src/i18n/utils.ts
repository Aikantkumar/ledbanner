import { defaultLang, localeList, langInfo } from './config';

export function getLangFromUrl(pathname: string): string {
  for (const lang of localeList) {
    if (lang === defaultLang) continue;
    if (pathname === `/${lang}/` || pathname.startsWith(`/${lang}/`)) return lang;
  }
  return defaultLang;
}

export function localizePath(path: string, lang: string): string {
  if (lang === defaultLang) return path;
  return `/${lang}${path}`;
}

export function toBasePath(path: string, lang: string): string {
  if (lang === defaultLang) return path;
  const prefix = `/${lang}/`;
  if (path.startsWith(prefix)) return `/${path.slice(prefix.length)}`;
  if (path === `/${lang}/`) return '/';
  return path;
}

export interface LocalizedPageProps {
  lang: string;
  path: string;
}

export function getStaticPaths(opts: { basePath: string }) {
  const { basePath } = opts;
  return localeList.map((lang) => ({
    params: lang === defaultLang ? { lang: undefined } : { lang },
    props: {
      lang,
      path: localizePath(basePath, lang),
    } as LocalizedPageProps,
  }));
}

export function localeUrl(lang: string, path: string): string {
  return `https://ledbanner.com${localizePath(path, lang)}`;
}
