import { HomeView } from "@/app/_components/studio-view";
import { homeMetadata } from "@/app/site-metadata";

export const metadata = homeMetadata("en");

export default function EnglishHomePage() {
  return <HomeView locale="en" />;
}
