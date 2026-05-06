export const LOCALES = ["ar", "en"] as const;
export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "ar";

export const LOCALE_META: Record<
  Locale,
  { dir: "rtl" | "ltr"; htmlLang: string; label: string; switchLabel: string }
> = {
  ar: { dir: "rtl", htmlLang: "ar", label: "العربية", switchLabel: "EN" },
  en: { dir: "ltr", htmlLang: "en", label: "English", switchLabel: "ع" },
};

export function isLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}

export function otherLocale(locale: Locale): Locale {
  return locale === "ar" ? "en" : "ar";
}

/**
 * Replace the locale segment in a path. Used by the language switcher
 * so it preserves the current page when toggling between AR and EN.
 */
export function withLocale(path: string, locale: Locale): string {
  const clean = path.replace(/^\/(ar|en)(\/|$)/, "/");
  const tail = clean === "/" ? "" : clean;
  return `/${locale}${tail}`;
}
