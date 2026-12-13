import type { Locale } from "@/i18n/routing";

export const siteUrl = "https://www.freetoolsy.com";

export function toolPath(_locale: Locale, slug: string) {
  return `/tools/${slug}`;
}

export function categoryPath(_locale: Locale, id: string) {
  return `/categories/${id}`;
}

export function guidePath(slug: string) {
  return `/rehber/${slug}`;
}

export function guideUrl(locale: Locale, slug: string) {
  return `${siteUrl}${guidePath(slug)}`;
}

export function guideLocaleUrl(locale: Locale, slug: string) {
  return locale === "tr"
    ? `${siteUrl}/tr${guidePath(slug)}`
    : `${siteUrl}${guidePath(slug)}`;
}

export function toolUrl(locale: Locale, slug: string) {
  return locale === "tr"
    ? `${siteUrl}/tr/tools/${slug}`
    : `${siteUrl}/tools/${slug}`;
}

export function categoryUrl(locale: Locale, id: string) {
  return localizedUrl(locale, categoryPath(locale, id));
}

export function localizedUrl(locale: Locale, path: string) {
  return locale === "tr" ? `${siteUrl}/tr${path}` : `${siteUrl}${path}`;
}
