import Link from "next/link";
import { htmlDays } from "@/app/html/data";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "HTML Notes",
  description: "Learn HTML fundamentals, semantic structure, tables, accessible forms, media, metadata, accessibility, and SEO through a three-day course.",
  path: "/html",
});

export default function HtmlHome() {
  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-8">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-semibold tracking-tight text-[#2c3e50]">HTML</h1>
        <p className="text-muted-foreground">
          Learn to build meaningful, accessible web pages from structure to forms and advanced HTML.
        </p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        {htmlDays.map((day) => (
          <Link key={day.slug} href={`/html/${day.slug}`} className="rounded-xl border bg-card p-5 text-card-foreground shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
            <div className="text-lg font-semibold tracking-tight">{day.title}</div>
            <div className="mt-1 text-sm text-muted-foreground">{day.description}</div>
            <div className="mt-3 text-sm text-muted-foreground">{day.lessons.length} lessons →</div>
          </Link>
        ))}
      </div>
    </div>
  );
}
