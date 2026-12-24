import type { MetadataRoute } from "next";

import { TOPIC_IDS, topicPath } from "@/app/globepedia-discovery";
import { GLOBEPEDIA_POLICY_ARCHIVE } from "@/app/_policies/globepedia-revisions";
import { WORKS, GLOBEPEDIA, LOCALES, SITE_URL, languagePaths, localizedPath } from "@/app/links";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const topicPaths = TOPIC_IDS.map(topicPath);
  const paths = [
    "/",
    "/privacy/",
    "/works/",
    ...topicPaths,
    ...WORKS.flatMap((work) => [work.path, work.privacyPath]),
    GLOBEPEDIA.termsPath,
    GLOBEPEDIA.accountDeletionPath,
    GLOBEPEDIA.upcomingPrivacyPath,
    ...GLOBEPEDIA_POLICY_ARCHIVE.map((revision) => revision.path),
  ];

  return paths.flatMap((path) =>
    LOCALES.map((locale) => {
      const variants = languagePaths(path);
      const isUpdatedPage = path === "/" || path === "/works/" || path === GLOBEPEDIA.path || topicPaths.includes(path);
      return {
        ...(isUpdatedPage ? { lastModified: "2026-12-23" } : {}),
        url: `${SITE_URL}${localizedPath(locale, path)}`,
        alternates: {
          languages: {
            en: `${SITE_URL}${variants.en}`,
            ko: `${SITE_URL}${variants.ko}`,
            "x-default": `${SITE_URL}${variants["x-default"]}`,
          },
        },
      };
    }),
  );
}
