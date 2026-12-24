import type { Metadata } from "next";

import type { Locale } from "@/app/links";
import { CONTACT_EMAIL, SITE_URL, WORKS, languagePaths, localizedPath } from "@/app/links";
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

function studioPageMetadata(locale: Locale, path: string, title: string, description: string): Metadata {
  const base = pageMetadata(locale, path, description, title);
  const image = { url: `/brand/share-${locale}.jpg`, width: 1200, height: 630, alt: "grittyworld" };
  return {
    ...base,
    title: { absolute: title },
    openGraph: { ...base.openGraph, title, images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image.url] },
    robots: { googleBot: { "max-image-preview": "large" } },
  };
}

export function homeMetadata(locale: Locale) {
  const copy = SITE_COPY[locale];
  const title = locale === "ko" ? "그릿한세상(grittyworld) | 앱·게임 개발 스튜디오" : "grittyworld | Independent App & Game Studio";
  return studioPageMetadata(locale, "/", title, `${copy.tagline} ${copy.about} ${copy.worksIntro}`);
}

export function worksMetadata(locale: Locale) {
  const copy = SITE_COPY[locale];
  const title = locale === "ko" ? "앱·게임 목록 | 그릿한세상" : "Apps & Games | grittyworld";
  const names = WORKS.map((work) => copy[work.id].name).join(", ");
  const description = `${copy.worksIntro} ${names}`;
  return studioPageMetadata(locale, "/works/", title, description);
}

export const ORGANIZATION_ID = `${SITE_URL}/#studio`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export function studioSchema(locale: Locale) {
  const copy = SITE_COPY[locale];
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": ORGANIZATION_ID,
        name: "grittyworld",
        alternateName: "그릿한세상",
        url: SITE_URL,
        logo: `${SITE_URL}/brand/logo.png`,
        email: CONTACT_EMAIL,
        description: `${copy.tagline} ${copy.about}`,
      },
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        name: "grittyworld",
        alternateName: "그릿한세상",
        url: `${SITE_URL}/`,
        inLanguage: ["ko", "en"],
        publisher: { "@id": ORGANIZATION_ID },
      },
    ],
  };
}

export function worksSchema(locale: Locale) {
  const url = `${SITE_URL}${localizedPath(locale, "/works/")}`;
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${url}#page`,
    url,
    name: SITE_COPY[locale].allWorks,
    inLanguage: locale,
    isPartOf: { "@id": WEBSITE_ID },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: WORKS.map((work, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: SITE_COPY[locale][work.id].name,
        url: `${SITE_URL}${localizedPath(locale, work.path)}`,
      })),
    },
  };
}
