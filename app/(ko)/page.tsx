import { HomeView } from "@/app/_components/studio-view";
import { homeMetadata } from "@/app/site-metadata";

export const metadata = homeMetadata("ko");

export default function KoreanHomePage() {
  return <HomeView locale="ko" />;
}
