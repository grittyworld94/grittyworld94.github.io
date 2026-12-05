import GlobepediaPolicyArchive from "@/app/_components/globepedia-policy-archive";
import { GLOBEPEDIA_POLICY_ARCHIVE } from "@/app/_policies/globepedia-revisions";
import { SITE_COPY } from "@/app/site-copy";
import { pageMetadata } from "@/app/site-metadata";

const copy = SITE_COPY.ko.globepedia;
export const metadata = pageMetadata(
  "ko",
  GLOBEPEDIA_POLICY_ARCHIVE[0].path,
  copy.archivedPolicyNote,
  copy.archivedPrivacyPolicy,
);

export default function KoreanGlobepediaPolicyArchivePage() {
  return <GlobepediaPolicyArchive locale="ko" />;
}
