import Link from "next/link";

import SitePage from "@/app/_components/site-page";
import { GlobepediaLanding } from "@/app/_components/globepedia-discovery-view";
import type { Locale } from "@/app/links";
import { WORKS, CONTACT_EMAIL, GLOBEPEDIA, localizedPath } from "@/app/links";
import { SITE_COPY } from "@/app/site-copy";

export function GlobepediaView({ locale }: { locale: Locale }) {
  const copy = SITE_COPY[locale];
  const app = copy.globepedia;

  return (
    <SitePage locale={locale} path={GLOBEPEDIA.path} theme="product">
      <article className="product-page gp-page">
        <Link href={localizedPath(locale, "/")} className="backlink">
          &larr; {copy.backHome}
        </Link>

        <GlobepediaLanding locale={locale} />

        <section aria-labelledby="support-title">
          <h2 id="support-title">{app.support}</h2>
          <ul>
            <li>
              <Link href={localizedPath(locale, GLOBEPEDIA.privacyPath)}>
                {copy.privacy}
              </Link>
            </li>
            <li><Link href={localizedPath(locale, GLOBEPEDIA.termsPath)}>{app.termsTitle}</Link></li>
            <li><Link href={localizedPath(locale, GLOBEPEDIA.accountDeletionPath)}>{app.accountDeletionTitle}</Link></li>
            <li>{copy.email} <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></li>
          </ul>
        </section>
      </article>
    </SitePage>
  );
}

export function PrivacyIndexView({ locale }: { locale: Locale }) {
  const copy = SITE_COPY[locale];

  return (
    <SitePage locale={locale} path="/privacy/">
      <Link href={localizedPath(locale, "/")} className="backlink">
        &larr; {copy.backHome}
      </Link>
      <h1>{copy.privacyDirectory}</h1>
      <p>{copy.privacyIntro}</p>
      <ul className="apps">
        {WORKS.map((app) => (
          <li key={app.id}>
            <Link className="policy-link" href={localizedPath(locale, app.privacyPath)}>
              {copy[app.id].privacyTitle}
            </Link>
          </li>
        ))}
      </ul>
    </SitePage>
  );
}
