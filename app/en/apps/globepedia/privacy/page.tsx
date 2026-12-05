import GlobepediaPrivacyView from "@/app/_components/globepedia-privacy-view";
import { GLOBEPEDIA } from "@/app/links";
import { SITE_COPY } from "@/app/site-copy";
import { pageMetadata } from "@/app/site-metadata";

const copy = SITE_COPY.en.globepedia;
export const metadata = pageMetadata("en", GLOBEPEDIA.privacyPath, copy.privacyDescription, copy.privacyTitle);

export default function EnglishGlobepediaPrivacyPage() {
  return <GlobepediaPrivacyView locale="en" />;
}
