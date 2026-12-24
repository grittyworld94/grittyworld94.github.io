export const SITE_URL = "https://grittyworld94.github.io";
export const CONTACT_EMAIL = "grittyworld.94@gmail.com";
export const LOCALES = ["ko", "en"] as const;

export type Locale = (typeof LOCALES)[number];

export const GLOBEPEDIA = {
  path: "/apps/globepedia/",
  privacyPath: "/apps/globepedia/privacy/",
  upcomingPrivacyPath: "/apps/globepedia/privacy/account-services/",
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
// WORKS only when the app is approved for public promotion.
export const BALPOOM = {
  path: "/apps/balpoom/",
  privacyPath: "/apps/balpoom/privacy/",
  termsPath: "/apps/balpoom/terms/",
  accountDeletionPath: "/apps/balpoom/account-deletion/",
};

export const WORK_KINDS = ["app", "game"] as const;

export const WORKS = [
  {
    id: "globepedia",
    kind: "app",
    path: GLOBEPEDIA.path,
    privacyPath: GLOBEPEDIA.privacyPath,
    platforms: GLOBEPEDIA.platforms,
    stores: [
      { label: "App Store", urls: { ko: GLOBEPEDIA.storeLinks.ko.apple, en: GLOBEPEDIA.storeLinks.en.apple }, trackPlayCampaign: false },
      { label: "Google Play", urls: { ko: GLOBEPEDIA.storeLinks.ko.google, en: GLOBEPEDIA.storeLinks.en.google }, trackPlayCampaign: true },
    ],
    icon: "/globepedia/icon.webp",
    preview: {
      layout: "phones",
      images: [
        {
          src: { ko: "/globepedia/ko/globe.webp", en: "/globepedia/en/globe.webp" },
          alt: { ko: "글로브피디아의 3D 지구본", en: "The interactive globe in Globepedia" },
          width: 720,
          height: 1564,
        },
        {
          src: { ko: "/globepedia/ko/sky.webp", en: "/globepedia/en/sky.webp" },
          alt: { ko: "별자리 판화와 이야기", en: "Constellation illustrations and stories" },
          width: 720,
          height: 1564,
        },
      ],
    },
  },
] as const;

export type Work = (typeof WORKS)[number];

export function localizedPath(locale: Locale, path: string) {
  return locale === "ko" ? path : `/${locale}${path}`;
}

export function languagePaths(path: string) {
  const koreanPath = localizedPath("ko", path);
  return { ko: koreanPath, en: localizedPath("en", path), "x-default": koreanPath };
}

export function playStoreUrl(url: string, campaign: string) {
  const link = new URL(url);
  link.searchParams.set("utm_source", "grittyworld_website");
  link.searchParams.set("utm_medium", "web_referral");
  link.searchParams.set("utm_campaign", campaign);
  return link.href;
}
