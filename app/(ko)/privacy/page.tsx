import { PrivacyIndexView } from "@/app/_components/site-views";
import { SITE_COPY } from "@/app/site-copy";
import { pageMetadata } from "@/app/site-metadata";

const copy = SITE_COPY.ko;
export const metadata = pageMetadata("ko", "/privacy/", copy.privacyIntro, copy.privacyDirectory);

export default function KoreanPrivacyIndexPage() {
  return <PrivacyIndexView locale="ko" />;
}
