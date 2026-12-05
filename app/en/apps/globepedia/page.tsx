import { GlobepediaView } from "@/app/_components/site-views";
import { GLOBEPEDIA } from "@/app/links";
import { SITE_COPY } from "@/app/site-copy";
import { pageMetadata } from "@/app/site-metadata";

const copy = SITE_COPY.en.globepedia;
export const metadata = pageMetadata("en", GLOBEPEDIA.path, copy.summary, copy.name);

export default function EnglishGlobepediaPage() {
  return <GlobepediaView locale="en" />;
}
