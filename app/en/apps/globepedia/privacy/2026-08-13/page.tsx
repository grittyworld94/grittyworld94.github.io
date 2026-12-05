import GlobepediaPolicyArchive from "@/app/_components/globepedia-policy-archive";
import { GLOBEPEDIA_AUGUST_2026_POLICY } from "@/app/_policies/globepedia-revisions";
import { SITE_COPY } from "@/app/site-copy";
import { pageMetadata } from "@/app/site-metadata";

const copy = SITE_COPY.en.globepedia;
export const metadata = pageMetadata(
  "en",
  GLOBEPEDIA_AUGUST_2026_POLICY.path,
  copy.archivedPolicyNote,
  copy.archivedPrivacyPolicy,
);

export default function EnglishGlobepediaPolicyArchivePage() {
  return <GlobepediaPolicyArchive locale="en" />;
}
