import { HomeView } from "@/app/_components/site-views";
import { homeMetadata } from "@/app/site-metadata";

export const metadata = homeMetadata("ko");

export default function KoreanHomePage() {
  return <HomeView locale="ko" />;
}
