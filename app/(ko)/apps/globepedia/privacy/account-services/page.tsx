import GlobepediaPrivacyView from "@/app/_components/globepedia-privacy-view";
import { GLOBEPEDIA } from "@/app/links";
import { SITE_COPY } from "@/app/site-copy";
import { pageMetadata } from "@/app/site-metadata";

const copy = SITE_COPY.ko.globepedia;
export const metadata = pageMetadata("ko", GLOBEPEDIA.upcomingPrivacyPath, copy.upcomingPrivacyNotice, copy.upcomingPrivacyTitle);

export default function Page() {
  return <GlobepediaPrivacyView locale="ko" preview />;
}
