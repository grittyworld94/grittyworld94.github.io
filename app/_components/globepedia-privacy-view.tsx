import Link from "next/link";

import SitePage from "@/app/_components/site-page";
import GlobepediaPolicyEnglish from "@/app/_policies/globepedia-en.mdx";
import GlobepediaPolicyKorean from "@/app/_policies/globepedia-ko.mdx";
import {
  CURRENT_GLOBEPEDIA_POLICY_DATE,
  GLOBEPEDIA_POLICY_ARCHIVE,
  formatPolicyDate,
} from "@/app/_policies/globepedia-revisions";
import type { Locale } from "@/app/links";
import { GLOBEPEDIA, localizedPath } from "@/app/links";
import { SITE_COPY } from "@/app/site-copy";

export default function GlobepediaPrivacyView({ locale }: { locale: Locale }) {
  const copy = SITE_COPY[locale];
  const Policy = locale === "ko" ? GlobepediaPolicyKorean : GlobepediaPolicyEnglish;
  const effectiveDate = CURRENT_GLOBEPEDIA_POLICY_DATE;

  return (
    <SitePage locale={locale} path={GLOBEPEDIA.privacyPath}>
      <article className="product-page">
        <Link href={localizedPath(locale, `${GLOBEPEDIA.path}#support-title`)} className="backlink">
          &larr; {copy.globepedia.name}
        </Link>
        <h1>{copy.globepedia.privacyTitle}</h1>
        <p className="updated">
          {effectiveDate ? <>{copy.effectiveDate} · <time dateTime={effectiveDate}>{formatPolicyDate(effectiveDate, locale)}</time></> : copy.globepedia.accountPolicyDraft}
        </p>
        <Policy />
        <section aria-labelledby="policy-history">
          <h2 id="policy-history">{copy.globepedia.policyHistory}</h2>
          <ul>
            {copy.globepedia.policyChanges.map((change) => <li key={change}>{change}</li>)}
          </ul>
          <ul>
            {GLOBEPEDIA_POLICY_ARCHIVE.map((revision) => (
              <li key={revision.effectiveDate}>
                <Link href={localizedPath(locale, revision.path)}>
                  {formatPolicyDate(revision.effectiveDate, locale)} · {revision.koreanOriginalOnly ? copy.globepedia.previousKoreanPolicy : copy.globepedia.previousPolicy}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </article>
    </SitePage>
  );
}
