import type { Metadata } from "next";

import type { Locale } from "@/app/links";
import { SITE_URL, languagePaths, localizedPath } from "@/app/links";
import { SITE_COPY } from "@/app/site-copy";

export const baseMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "grittyworld",
    template: "%s — grittyworld",
  },
  verification: {
    google: "chn_cCFhb1O2QbHey_6SOAlQNrcnhIQyHRKw707KAdE",
  },
};

export function pageMetadata(
  locale: Locale,
  path: string,
  description: string,
  title?: string,
): Metadata {
  const canonical = localizedPath(locale, path);

  return {
    title: title ?? { absolute: "grittyworld" },
    description,
    alternates: { canonical, languages: languagePaths(path) },
    openGraph: {
      title: title ? `${title} — grittyworld` : "grittyworld",
      description,
      url: canonical,
      siteName: "grittyworld",
      locale: locale === "ko" ? "ko_KR" : "en_US",
      alternateLocale: [locale === "ko" ? "en_US" : "ko_KR"],
      type: "website",
    },
  };
}

export function homeMetadata(locale: Locale) {
  const copy = SITE_COPY[locale];
  return pageMetadata(locale, "/", `${copy.tagline} ${copy.about}`, copy.studioTitle);
}

export function worksMetadata(locale: Locale) {
  const copy = SITE_COPY[locale];
  return pageMetadata(locale, "/works/", copy.worksIntro, copy.allWorks);
}
