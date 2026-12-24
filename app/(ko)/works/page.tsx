import { WorksView } from "@/app/_components/studio-view";
import { worksMetadata } from "@/app/site-metadata";

export const metadata = worksMetadata("ko");

export default function WorksPage() {
  return <WorksView locale="ko" />;
}
