import { notFound } from "next/navigation";
import { htmlDays, findHtmlDay } from "@/app/html/data";
import { DayIndex } from "@/components/notes/DayIndex";
import { pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return htmlDays.map((day) => ({ day: day.slug }));
}

export async function generateMetadata({ params }) {
  const { day: daySlug } = await params;
  const day = findHtmlDay(daySlug);
  if (!day) return {};
  return pageMetadata({ title: day.title, description: day.description, path: `/html/${day.slug}` });
}

export default async function HtmlDayPage({ params }) {
  const { day: daySlug } = await params;
  const day = findHtmlDay(daySlug);
  if (!day) notFound();
  return <DayIndex day={day} baseHref="/html" baseLabel="HTML" />;
}
