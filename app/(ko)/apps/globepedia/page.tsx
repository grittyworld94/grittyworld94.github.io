import { GlobepediaView } from "@/app/_components/site-views";
import { globepediaMetadata } from "@/app/globepedia-discovery";

export const metadata = globepediaMetadata("ko");

export default function KoreanGlobepediaPage() {
  return <GlobepediaView locale="ko" />;
}
