import { GlobepediaView } from "@/app/_components/site-views";
import { GLOBEPEDIA } from "@/app/links";
import { SITE_COPY } from "@/app/site-copy";
import { pageMetadata } from "@/app/site-metadata";

const copy = SITE_COPY.ko.globepedia;
export const metadata = pageMetadata("ko", GLOBEPEDIA.path, copy.summary, copy.name);

export default function KoreanGlobepediaPage() {
  return <GlobepediaView locale="ko" />;
}
