import { WorksView } from "@/app/_components/studio-view";
import { worksMetadata } from "@/app/site-metadata";

export const metadata = worksMetadata("en");

export default function WorksPage() {
  return <WorksView locale="en" />;
}
