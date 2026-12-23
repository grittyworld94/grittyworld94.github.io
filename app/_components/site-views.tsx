import Link from "next/link";

import SitePage from "@/app/_components/site-page";
import { GlobepediaLanding } from "@/app/_components/globepedia-discovery-view";
import type { Locale } from "@/app/links";
import { APPS, CONTACT_EMAIL, GLOBEPEDIA, localizedPath } from "@/app/links";
import { SITE_COPY } from "@/app/site-copy";

export function HomeView({ locale }: { locale: Locale }) {
  const copy = SITE_COPY[locale];

  return (
    <SitePage locale={locale} path="/">
      <h1 className="lead">{copy.tagline}</h1>
      <p>{copy.about}</p>

      <h2 id="apps">{copy.apps}</h2>
      <ul className="apps">
        {APPS.map((app) => (
          <li key={app.id}>
            <Link className="app-name" href={localizedPath(locale, app.path)}>
              {copy[app.id].name}
            </Link>
            <span className="app-desc">{copy[app.id].summary}</span>
            <span className="app-platforms">{app.platforms}</span>
          </li>
        ))}
      </ul>

      <h2>{copy.contact}</h2>
      <p>
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
      </p>
      <p>{copy.homePolicyNote}</p>
    </SitePage>
  );
}

export function GlobepediaView({ locale }: { locale: Locale }) {
  const copy = SITE_COPY[locale];
  const app = copy.globepedia;

  return (
    <SitePage locale={locale} path={GLOBEPEDIA.path}>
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
        {APPS.map((app) => (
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
