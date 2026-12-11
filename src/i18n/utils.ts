// Shared i18n helpers. Every page passes `lang` down; components never hardcode language.
import { en } from "./en";
import { th } from "./th";

export type Lang = "en" | "th";

/** A value that exists in both languages. Data files use this instead of duplicating whole objects. */
export type Localized<T = string> = { en: T; th: T };

export const languages: Lang[] = ["en", "th"];

const dictionaries = { en, th } as const;

/** UI strings (labels, headings, button text) for the given language. */
export function useTranslations(lang: Lang) {
  return dictionaries[lang];
}

/** Pick one language from a Localized value. */
export function l<T>(value: Localized<T>, lang: Lang): T {
  return value[lang];
}

/**
 * Build an internal URL that respects BASE_URL ("/" locally, "/Portfolio/" on GitHub Pages).
 * `path` is relative to the language root, e.g. "" (home), "about", "#projects".
 */
export function localizedPath(lang: Lang, path = ""): string {
  const base = import.meta.env.BASE_URL.replace(/\/?$/, "/");
  const langRoot = lang === "th" ? `${base}th/` : base;
  return `${langRoot}${path.replace(/^\//, "")}`;
}

/** Same page in the other language, used by the language switcher and hreflang tags. */
export function alternatePath(currentPath: string, target: Lang): string {
  const base = import.meta.env.BASE_URL.replace(/\/?$/, "/");
  let rest = currentPath.startsWith(base) ? currentPath.slice(base.length) : currentPath.replace(/^\//, "");
  rest = rest.replace(/^th(\/|$)/, "");
  return localizedPath(target, rest);
}
