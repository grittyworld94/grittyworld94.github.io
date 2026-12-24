import Link from "next/link";

import SitePage from "@/app/_components/site-page";
import GlobepediaPolicyEnglish from "@/app/_policies/globepedia-en.mdx";
import GlobepediaPolicyKorean from "@/app/_policies/globepedia-ko.mdx";
import DecemberPolicyKorean from "@/app/_policies/globepedia-2026-12-05-ko.mdx";
import DecemberPolicyEnglish from "@/app/_policies/globepedia-2026-12-05-en.mdx";
import {
  CURRENT_GLOBEPEDIA_POLICY_DATE,
  GLOBEPEDIA_POLICY_ARCHIVE,
  GLOBEPEDIA_DECEMBER_2026_POLICY,
  formatPolicyDate,
} from "@/app/_policies/globepedia-revisions";
import type { Locale } from "@/app/links";
import { GLOBEPEDIA, localizedPath } from "@/app/links";
import { SITE_COPY } from "@/app/site-copy";

export default function GlobepediaPrivacyView({ locale, preview = false }: { locale: Locale; preview?: boolean }) {
  const copy = SITE_COPY[locale];
  const accountPolicyActive = CURRENT_GLOBEPEDIA_POLICY_DATE !== null;
  const showAccountPolicy = preview || accountPolicyActive;
  const Policy = showAccountPolicy
    ? (locale === "ko" ? GlobepediaPolicyKorean : GlobepediaPolicyEnglish)
    : (locale === "ko" ? DecemberPolicyKorean : DecemberPolicyEnglish);
  const effectiveDate = showAccountPolicy ? CURRENT_GLOBEPEDIA_POLICY_DATE : GLOBEPEDIA_DECEMBER_2026_POLICY.effectiveDate;
  const path = preview ? GLOBEPEDIA.upcomingPrivacyPath : GLOBEPEDIA.privacyPath;
  const changes = showAccountPolicy ? copy.globepedia.policyChanges : copy.globepedia.currentPolicyChanges;

  return (
    <SitePage locale={locale} path={path}>
      <article className="product-page">
        <Link href={localizedPath(locale, `${GLOBEPEDIA.path}#support-title`)} className="backlink">
          &larr; {copy.globepedia.name}
        </Link>
        <h1>{preview ? copy.globepedia.upcomingPrivacyTitle : copy.globepedia.privacyTitle}</h1>
        <p className="updated">
          {effectiveDate ? <>{copy.effectiveDate} · <time dateTime={effectiveDate}>{formatPolicyDate(effectiveDate, locale)}</time></> : copy.globepedia.accountPolicyDraft}
        </p>
        {!accountPolicyActive && !preview && (
          <section aria-labelledby="upcoming-policy">
            <h2 id="upcoming-policy">{copy.globepedia.upcomingPrivacyTitle}</h2>
            <p>{copy.globepedia.upcomingPrivacyNotice}</p>
            <p><Link href={localizedPath(locale, GLOBEPEDIA.upcomingPrivacyPath)}>{copy.globepedia.upcomingPrivacyTitle}</Link></p>
          </section>
        )}
        {preview && <p><Link href={localizedPath(locale, GLOBEPEDIA.privacyPath)}>{copy.globepedia.currentPrivacyPolicy}</Link></p>}
        <Policy />
        <section aria-labelledby="policy-history">
          <h2 id="policy-history">{copy.globepedia.policyHistory}</h2>
          <ul>
            {changes.map((change) => <li key={change}>{change}</li>)}
          </ul>
          <ul>
            {GLOBEPEDIA_POLICY_ARCHIVE.filter((revision) => revision.effectiveDate !== effectiveDate).map((revision) => (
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
