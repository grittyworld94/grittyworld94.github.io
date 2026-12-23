import BalpoomLegalView, { balpoomLegalMetadata } from "@/app/_components/balpoom-legal-view";

export const metadata = balpoomLegalMetadata("en", "terms");

export default function Page() {
  return <BalpoomLegalView locale="en" kind="terms" />;
}
