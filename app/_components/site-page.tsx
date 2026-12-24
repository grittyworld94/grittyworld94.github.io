import type { ReactNode } from "react";
import Link from "next/link";

import type { Locale } from "@/app/links";
import { CONTACT_EMAIL, localizedPath } from "@/app/links";
import { SITE_COPY } from "@/app/site-copy";

const LANGUAGE_NAMES = { en: "English", ko: "한국어" };

type SitePageProps = {
  locale: Locale;
  path: string;
  theme?: "studio" | "product" | "document";
  children: ReactNode;
};

export default function SitePage({ locale, path, theme = "document", children }: SitePageProps) {
  const copy = SITE_COPY[locale];
  const home = localizedPath(locale, "/");
  const works = localizedPath(locale, "/works/");
  const otherLanguage = locale === "ko" ? "en" : "ko";
  const privacy = localizedPath(locale, "/privacy/");

  return (
    <div className={`site-shell site-shell--${theme}`}>
      <div className="wrap">
        <a className="skip-link" href="#main">{copy.skipToContent}</a>
        <header className="masthead">
          <Link href={home} className="wordmark" aria-label={`grittyworld · ${copy.home}`} translate="no">
            grittyworld<span aria-hidden="true">.</span>
          </Link>
          <nav className="primary-nav" aria-label={locale === "ko" ? "주 메뉴" : "Main navigation"}>
            <Link href={works} aria-current={path === "/works/" ? "page" : undefined}>{copy.works}</Link>
            <Link href={`${home}#updates`}>{copy.news}</Link>
            <Link href={`${home}#studio`}>{copy.studio}</Link>
            <Link href={`${home}#support`}>{copy.support}</Link>
          </nav>
          <Link
            className="language-switch"
            href={localizedPath(otherLanguage, path)}
            lang={otherLanguage}
            hrefLang={otherLanguage}
          >
            {LANGUAGE_NAMES[otherLanguage]}
          </Link>
        </header>

        <main id="main" tabIndex={-1}>{children}</main>

        <footer className="site-footer">
          <Link href={home} className="wordmark" aria-label={`grittyworld · ${copy.home}`} translate="no">
            grittyworld<span aria-hidden="true">.</span>
          </Link>
          <nav aria-label={copy.footerLabel}>
            <Link href={works}>{copy.works}</Link>
            <Link href={privacy}>{copy.privacy}</Link>
            <a href={`mailto:${CONTACT_EMAIL}`}>{copy.contact}</a>
          </nav>
          <p>&copy; 2026 grittyworld.</p>
        </footer>
      </div>
    </div>
  );
}
