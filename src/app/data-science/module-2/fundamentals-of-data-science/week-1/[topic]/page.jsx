import { notFound, permanentRedirect } from "next/navigation";
import { topics } from "../content";

export function generateStaticParams() {
  return topics.map(({ id }) => ({ topic: id }));
}

export default async function TopicPage({ params }) {
  const { topic } = await params;
  if (!topics.some(({ id }) => id === topic)) notFound();

  permanentRedirect(`/data-science/module-2/fundamentals-of-data-science/week-1#topic-${topic}`);
}
