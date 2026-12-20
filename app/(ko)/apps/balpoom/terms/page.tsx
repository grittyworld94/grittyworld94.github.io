import BalpoomLegalView, { balpoomLegalMetadata } from "@/app/_components/balpoom-legal-view";

export const metadata = balpoomLegalMetadata("ko", "terms");

export default function Page() {
  return <BalpoomLegalView locale="ko" kind="terms" />;
}
