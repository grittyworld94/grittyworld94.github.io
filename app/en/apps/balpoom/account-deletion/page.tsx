import BalpoomLegalView, { balpoomLegalMetadata } from "@/app/_components/balpoom-legal-view";

export const metadata = balpoomLegalMetadata("en", "accountDeletion");

export default function Page() {
  return <BalpoomLegalView locale="en" kind="accountDeletion" />;
}
