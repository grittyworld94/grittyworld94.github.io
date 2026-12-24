import { notFound } from "next/navigation";

export const viewport = { themeColor: "#0d141d", colorScheme: "dark" } as const;

import { GlobepediaTopicView } from "@/app/_components/globepedia-discovery-view";
import { TOPIC_IDS, globepediaMetadata, type TopicId } from "@/app/globepedia-discovery";

type Props = { params: Promise<{ topic: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return TOPIC_IDS.map((topic) => ({ topic }));
}

export async function generateMetadata({ params }: Props) {
  const { topic } = await params;
  if (!TOPIC_IDS.includes(topic as TopicId)) notFound();
  return globepediaMetadata("en", topic as TopicId);
}

export default async function EnglishTopicPage({ params }: Props) {
  const { topic } = await params;
  if (!TOPIC_IDS.includes(topic as TopicId)) notFound();
  return <GlobepediaTopicView locale="en" topic={topic as TopicId} />;
}
