import { GlobepediaTermsView } from "@/app/_components/globepedia-legal-view";
import { GLOBEPEDIA } from "@/app/links";
import { SITE_COPY } from "@/app/site-copy";
import { pageMetadata } from "@/app/site-metadata";

const copy = SITE_COPY.en.globepedia;
export const metadata = pageMetadata("en", GLOBEPEDIA.termsPath, copy.termsDescription, copy.termsTitle);

export default function Page() {
  return <GlobepediaTermsView locale="en" />;
}
