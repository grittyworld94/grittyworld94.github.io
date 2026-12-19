import GlobepediaPolicyArchive from "@/app/_components/globepedia-policy-archive";
import { GLOBEPEDIA_DECEMBER_2026_POLICY } from "@/app/_policies/globepedia-revisions";
import { SITE_COPY } from "@/app/site-copy";
import { pageMetadata } from "@/app/site-metadata";

const copy = SITE_COPY.ko.globepedia;
export const metadata = pageMetadata("ko", GLOBEPEDIA_DECEMBER_2026_POLICY.path, copy.archivedDecemberPolicyNote, copy.archivedPrivacyPolicy);

export default function Page() {
  return <GlobepediaPolicyArchive locale="ko" revision={GLOBEPEDIA_DECEMBER_2026_POLICY} />;
}
