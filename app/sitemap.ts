import type { MetadataRoute } from "next";

import { GLOBEPEDIA_POLICY_ARCHIVE } from "@/app/_policies/globepedia-revisions";
import { APPS, LOCALES, SITE_URL, languagePaths, localizedPath } from "@/app/links";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/privacy/",
    ...APPS.flatMap((app) => [app.path, app.privacyPath, app.termsPath, app.accountDeletionPath]),
    ...GLOBEPEDIA_POLICY_ARCHIVE.map((revision) => revision.path),
  ];

  return paths.flatMap((path) =>
    LOCALES.map((locale) => {
      const variants = languagePaths(path);
      return {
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
