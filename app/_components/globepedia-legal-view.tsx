import Link from "next/link";

import SitePage from "@/app/_components/site-page";
import TermsEnglish from "@/app/_policies/globepedia-terms-en.mdx";
import TermsKorean from "@/app/_policies/globepedia-terms-ko.mdx";
import { CURRENT_GLOBEPEDIA_POLICY_DATE, formatPolicyDate } from "@/app/_policies/globepedia-revisions";
import type { Locale } from "@/app/links";
import { CONTACT_EMAIL, GLOBEPEDIA, localizedPath } from "@/app/links";
import { SITE_COPY } from "@/app/site-copy";

export function GlobepediaTermsView({ locale }: { locale: Locale }) {
  const copy = SITE_COPY[locale];
  const Terms = locale === "ko" ? TermsKorean : TermsEnglish;
  const effectiveDate = CURRENT_GLOBEPEDIA_POLICY_DATE;

  return (
    <SitePage locale={locale} path={GLOBEPEDIA.termsPath}>
      <article className="product-page">
        <Link className="backlink" href={localizedPath(locale, `${GLOBEPEDIA.path}#support-title`)}>&larr; {copy.globepedia.name}</Link>
        <h1>{copy.globepedia.termsTitle}</h1>
        <p className="updated">
          {effectiveDate ? <>{copy.effectiveDate} · <time dateTime={effectiveDate}>{formatPolicyDate(effectiveDate, locale)}</time></> : copy.globepedia.accountPolicyDraft}
        </p>
        <Terms />
      </article>
    </SitePage>
  );
}

const DELETION_COPY = {
  ko: {
    intro: "글로브피디아 계정과 연결된 클라우드 학습 기록의 삭제를 요청할 수 있습니다. 앱이 없어도 이메일로 요청할 수 있습니다.",
    inApp: "앱에서 직접 삭제하기",
    inAppSteps: "나의 탐험 → 설정 → 계정 → 계정 삭제를 선택하고 본인 인증 및 삭제 확인을 완료합니다.",
    outsideApp: "홈페이지에서 삭제 요청하기",
    instructions: [
      "아래 이메일 버튼을 눌러 계정 삭제를 요청해 주세요. 사용한 로그인 방식(Google 또는 Apple)과 글로브피디아 계정에 표시된 이메일을 알고 있다면 기재해 주세요.",
      "Apple 비공개 이메일을 사용하거나 계정 이메일을 모르는 경우에도 요청할 수 있습니다. 회신을 통해 필요한 최소한의 본인 확인 절차를 안내합니다.",
      "본인 확인 후 서버 계정과 연결된 기록을 삭제하고, 처리 결과를 알려드립니다. 앱을 다시 설치할 필요는 없습니다.",
      "Apple 로그인 자동 철회가 불가능한 경우 계정 삭제 후 Apple에서 연결을 해제하는 방법도 안내합니다.",
    ],
    request: "계정 삭제 요청 이메일 보내기",
    subject: "글로브피디아 계정 삭제 요청",
    body: "글로브피디아 계정과 연결된 서버 기록의 삭제를 요청합니다.\n\n로그인 방식 (Google 또는 Apple):\n계정 이메일 (알고 있는 경우):\n",
    caution: "비밀번호, 인증 코드, 인증 토큰 또는 신분증을 이메일에 첨부하지 마세요.",
    deleted: "삭제되는 정보",
    deletedDetail: "인증 계정, 연결 정보 및 서버에 저장된 여권·업적·퀴즈·즐겨찾기·별자리·탐험팩 등 학습 기록이 삭제됩니다. 기기에 남은 오프라인 기록은 유지됩니다. 기기 기록도 제거하고 싶다면 앱 데이터를 초기화하거나 앱을 삭제해 주세요.",
    retention: "법적으로 보존이 필요한 정보와 복구용 백업, 처리 기록의 보유기간은 개인정보처리방침에서 확인할 수 있습니다.",
  },
  en: {
    intro: "You can request deletion of your Globepedia account and associated cloud learning records. You can email us even if you no longer have the app installed.",
    inApp: "Delete your account in the app",
    inAppSteps: "Go to My exploration → Settings → Account → Delete account, then complete the identity verification and deletion confirmation.",
    outsideApp: "Request deletion from the website",
    instructions: [
      "Use the email button below to request deletion. Include your sign-in method (Google or Apple) and the email displayed in your Globepedia account, if you know it.",
      "You can still request deletion if you use an Apple private relay address or do not know your account email. We will respond with the minimum identity verification steps needed.",
      "After verifying your identity, we will delete the server account and associated records and notify you of the result. You do not need to reinstall the app.",
      "If automatic Sign in with Apple revocation is unavailable, we will explain how to disconnect it after your account is deleted.",
    ],
    request: "Email an account deletion request",
    subject: "Globepedia account deletion request",
    body: "I request deletion of my Globepedia account and associated cloud records.\n\nSign-in method (Google or Apple):\nAccount email (if known):\n",
    caution: "Do not include passwords, verification codes, authentication tokens or identity documents in your email.",
    deleted: "Information we delete",
    deletedDetail: "We delete your authentication account, connection information and cloud learning records including passport stamps, achievements, quizzes, favorites, constellations and exploration packs. Existing offline records remain on your device. To remove those records too, clear the app's data or uninstall it.",
    retention: "See the Privacy Policy for legally required retention, recovery backups and request handling records.",
  },
} as const;

export function GlobepediaAccountDeletionView({ locale }: { locale: Locale }) {
  const site = SITE_COPY[locale];
  const copy = DELETION_COPY[locale];
  const emailRequest = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(copy.subject)}&body=${encodeURIComponent(copy.body)}`;

  return (
    <SitePage locale={locale} path={GLOBEPEDIA.accountDeletionPath}>
      <article className="product-page">
        <Link className="backlink" href={localizedPath(locale, `${GLOBEPEDIA.path}#support-title`)}>&larr; {site.globepedia.name}</Link>
        <h1>{site.globepedia.accountDeletionTitle}</h1>
        {!CURRENT_GLOBEPEDIA_POLICY_DATE && <p className="updated">{site.globepedia.accountPolicyDraft}</p>}
        <p>{copy.intro}</p>
        <h2>{copy.inApp}</h2>
        <p>{copy.inAppSteps}</p>
        <h2>{copy.outsideApp}</h2>
        <ol>{copy.instructions.map((instruction) => <li key={instruction}>{instruction}</li>)}</ol>
        <p><a className="request-link" href={emailRequest}>{copy.request}</a></p>
        <p><a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></p>
        <p>{copy.caution}</p>
        <h2>{copy.deleted}</h2>
        <p>{copy.deletedDetail}</p>
        <p>{copy.retention}</p>
        <p><Link href={localizedPath(locale, CURRENT_GLOBEPEDIA_POLICY_DATE ? GLOBEPEDIA.privacyPath : GLOBEPEDIA.upcomingPrivacyPath)}>{CURRENT_GLOBEPEDIA_POLICY_DATE ? site.globepedia.privacyTitle : site.globepedia.upcomingPrivacyTitle}</Link></p>
      </article>
    </SitePage>
  );
}
