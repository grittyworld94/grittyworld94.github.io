import BalpoomLegalView, { balpoomLegalMetadata } from "@/app/_components/balpoom-legal-view";

export const metadata = balpoomLegalMetadata("ko", "accountDeletion");

export default function Page() {
  return <BalpoomLegalView locale="ko" kind="accountDeletion" />;
}
