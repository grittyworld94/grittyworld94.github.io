import { PrivacyIndexView } from "@/app/_components/site-views";
import { SITE_COPY } from "@/app/site-copy";
import { pageMetadata } from "@/app/site-metadata";

const copy = SITE_COPY.en;
export const metadata = pageMetadata("en", "/privacy/", copy.privacyIntro, copy.privacyDirectory);

export default function EnglishPrivacyIndexPage() {
  return <PrivacyIndexView locale="en" />;
}
