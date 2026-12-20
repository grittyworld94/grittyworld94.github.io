import Link from "next/link";

import SitePage from "@/app/_components/site-page";
import Privacy from "@/app/_policies/balpoom-privacy-ko.mdx";
import Terms from "@/app/_policies/balpoom-terms-ko.mdx";
import AccountDeletion from "@/app/_policies/balpoom-account-deletion-ko.mdx";
import {
  BALPOOM_POLICY_EFFECTIVE_DATE,
  BALPOOM_POLICY_PUBLICATION_DATE,
} from "@/app/_policies/balpoom-revisions";
import type { Locale } from "@/app/links";
import { BALPOOM, localizedPath } from "@/app/links";
import { pageMetadata } from "@/app/site-metadata";

const DOCUMENTS = {
  privacy: {
    path: BALPOOM.privacyPath,
    Content: Privacy,
    ko: { title: "발품 개인정보처리방침", description: "발품의 개인정보 처리 및 이용자 권리 안내" },
    en: { title: "Balpoom Privacy Policy", description: "Balpoom’s privacy policy for the Korean service." },
  },
  terms: {
    path: BALPOOM.termsPath,
    Content: Terms,
    ko: { title: "발품 이용약관", description: "발품 서비스 이용 조건 및 포인트 이용 안내" },
    en: { title: "Balpoom Terms of Service", description: "Terms of use for the Korean Balpoom service." },
  },
  accountDeletion: {
    path: BALPOOM.accountDeletionPath,
    Content: AccountDeletion,
    ko: { title: "발품 계정 및 데이터 삭제 안내", description: "앱 또는 이메일을 통한 발품 계정과 데이터 삭제 요청 방법" },
    en: { title: "Balpoom Account Deletion", description: "How to request deletion of your Balpoom account and data." },
  },
} as const;

type LegalDocument = keyof typeof DOCUMENTS;

const COPY = {
  ko: {
    published: "게시일",
    effective: "시행일",
    pending: "시행일은 정식 출시 심사 제출 시 확정됩니다.",
    related: "관련 문서",
    original: "",
  },
  en: {
    published: "Published",
    effective: "Effective date",
    pending: "The effective date will be confirmed when the app is submitted for release.",
    related: "Related documents",
    original: "Balpoom is intended for use in South Korea. The Korean original is provided below.",
  },
} as const;

export function balpoomLegalMetadata(locale: Locale, kind: LegalDocument) {
  const document = DOCUMENTS[kind];
  const copy = document[locale];
  return {
    ...pageMetadata(locale, document.path, copy.description, copy.title),
    // The legal URLs are accessible directly before the public app introduction.
    robots: { index: false, follow: true },
  };
}

export default function BalpoomLegalView({ locale, kind }: { locale: Locale; kind: LegalDocument }) {
  const document = DOCUMENTS[kind];
  const { Content } = document;
  const copy = COPY[locale];
  const effectiveDate = BALPOOM_POLICY_EFFECTIVE_DATE;
  return (
    <SitePage locale={locale} path={document.path}>
      <article className="product-page">
        <h1>{document[locale].title}</h1>
        <p className="updated">
          {copy.published} · <time dateTime={BALPOOM_POLICY_PUBLICATION_DATE}>{BALPOOM_POLICY_PUBLICATION_DATE}</time>
          {kind !== "accountDeletion" && effectiveDate && (
            <> · {copy.effective} · <time dateTime={effectiveDate}>{effectiveDate}</time></>
          )}
        </p>
        {kind !== "accountDeletion" && !effectiveDate && <p className="updated">{copy.pending}</p>}
        {locale === "en" && <p>{copy.original}</p>}
        <div lang="ko">
          <Content />
        </div>
        <nav aria-label={copy.related}>
          <h2>{copy.related}</h2>
          <ul>
            {Object.entries(DOCUMENTS).filter(([key]) => key !== kind).map(([key, related]) => (
              <li key={key}>
                <Link href={localizedPath(locale, related.path)}>{related[locale].title}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </article>
    </SitePage>
  );
}
