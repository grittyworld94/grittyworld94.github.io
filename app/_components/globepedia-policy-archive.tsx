import Link from "next/link";

import SitePage from "@/app/_components/site-page";
import OriginalPolicy from "@/app/_policies/globepedia-2026-08-13-ko.mdx";
import { GLOBEPEDIA_AUGUST_2026_POLICY, formatPolicyDate } from "@/app/_policies/globepedia-revisions";
import type { Locale } from "@/app/links";
import { GLOBEPEDIA, localizedPath } from "@/app/links";
import { SITE_COPY } from "@/app/site-copy";

export default function GlobepediaPolicyArchive({ locale }: { locale: Locale }) {
  const copy = SITE_COPY[locale];
  const revision = GLOBEPEDIA_AUGUST_2026_POLICY;

  return (
    <SitePage locale={locale} path={revision.path}>
      <article className="product-page">
        <Link className="backlink" href={localizedPath(locale, GLOBEPEDIA.privacyPath)}>
          &larr; {copy.globepedia.currentPrivacyPolicy}
        </Link>
        <h1>{copy.globepedia.archivedPrivacyPolicy}</h1>
        <p className="updated">
          {copy.effectiveDate} ·{" "}
          <time dateTime={revision.effectiveDate}>
            {formatPolicyDate(revision.effectiveDate, locale)}
          </time>
        </p>
        <p>{copy.globepedia.archivedPolicyNote}</p>
        <div lang="ko">
          <OriginalPolicy />
        </div>
      </article>
    </SitePage>
  );
}
