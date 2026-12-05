import type { ReactNode } from "react";
import Link from "next/link";

import type { Locale } from "@/app/links";
import { CONTACT_EMAIL, LOCALES, localizedPath } from "@/app/links";
import { SITE_COPY } from "@/app/site-copy";

const LANGUAGE_NAMES = { en: "English", ko: "한국어" };

type SitePageProps = {
  locale: Locale;
  path: string;
  children: ReactNode;
};

export default function SitePage({ locale, path, children }: SitePageProps) {
  const copy = SITE_COPY[locale];
  const home = localizedPath(locale, "/");

  return (
    <div className="wrap">
      <header className="masthead">
        <Link href={home} className="wordmark">
          grittyworld
        </Link>
        <nav className="languages" aria-label={copy.languageLabel}>
          {LOCALES.map((language) =>
            language === locale ? (
              <span key={language} lang={language} aria-current="page">
                {LANGUAGE_NAMES[language]}
              </span>
            ) : (
              <Link
                key={language}
                href={localizedPath(language, path)}
                lang={language}
                hrefLang={language}
              >
                {LANGUAGE_NAMES[language]}
              </Link>
            ),
          )}
        </nav>
      </header>

      <main>{children}</main>

      <footer>
        <nav aria-label={copy.footerLabel}>
          <Link href={home}>{copy.home}</Link>
          <Link href={`${home}#apps`}>{copy.apps}</Link>
          <a href={`mailto:${CONTACT_EMAIL}`}>{copy.contact}</a>
        </nav>
        <p>&copy; 2026 grittyworld.</p>
      </footer>
    </div>
  );
}
