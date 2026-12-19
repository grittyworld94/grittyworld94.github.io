import { GlobepediaAccountDeletionView } from "@/app/_components/globepedia-legal-view";
import { GLOBEPEDIA } from "@/app/links";
import { SITE_COPY } from "@/app/site-copy";
import { pageMetadata } from "@/app/site-metadata";

const copy = SITE_COPY.ko.globepedia;
export const metadata = pageMetadata("ko", GLOBEPEDIA.accountDeletionPath, copy.accountDeletionDescription, copy.accountDeletionTitle);

export default function Page() {
  return <GlobepediaAccountDeletionView locale="ko" />;
}
