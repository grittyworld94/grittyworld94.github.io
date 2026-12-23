export const SITE_URL = "https://grittyworld94.github.io";
export const CONTACT_EMAIL = "grittyworld.94@gmail.com";
export const LOCALES = ["ko", "en"] as const;

export type Locale = (typeof LOCALES)[number];

export const GLOBEPEDIA = {
  path: "/apps/globepedia/",
  privacyPath: "/apps/globepedia/privacy/",
  termsPath: "/apps/globepedia/terms/",
  accountDeletionPath: "/apps/globepedia/account-deletion/",
  platforms: "iOS · Android",
  storeLinks: {
    en: {
      apple: "https://apps.apple.com/us/app/globepedia-geography-quiz/id6800700904",
      google: "https://play.google.com/store/apps/details?id=com.grittyworld.globepedia&hl=en",
    },
    ko: {
      apple: "https://apps.apple.com/kr/app/globepedia/id6800700904",
      google: "https://play.google.com/store/apps/details?id=com.grittyworld.globepedia&hl=ko",
    },
  },
};

// Legal resources are published before the app introduction. Add Balpoom to
// APPS only when the app is approved for public promotion.
export const BALPOOM = {
  path: "/apps/balpoom/",
  privacyPath: "/apps/balpoom/privacy/",
  termsPath: "/apps/balpoom/terms/",
  accountDeletionPath: "/apps/balpoom/account-deletion/",
};

export const APPS = [{ id: "globepedia", ...GLOBEPEDIA }] as const;

export function localizedPath(locale: Locale, path: string) {
  return locale === "ko" ? path : `/${locale}${path}`;
}

export function languagePaths(path: string) {
  const koreanPath = localizedPath("ko", path);
  return { ko: koreanPath, en: localizedPath("en", path), "x-default": koreanPath };
}
