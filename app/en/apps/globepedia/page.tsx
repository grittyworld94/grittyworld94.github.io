import { GlobepediaView } from "@/app/_components/site-views";
import { globepediaMetadata } from "@/app/globepedia-discovery";

export const metadata = globepediaMetadata("en");

export default function EnglishGlobepediaPage() {
  return <GlobepediaView locale="en" />;
}
