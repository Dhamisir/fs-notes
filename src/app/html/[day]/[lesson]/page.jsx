import { notFound } from "next/navigation";
import { htmlDays, findHtmlDay, findHtmlLesson } from "@/app/html/data";
import { HtmlPreview } from "@/app/html/components/HtmlPreview";
import { CodeBlock } from "@/components/code/CodeBlock";
import { LessonContainer } from "@/components/notes/LessonContainer";
import { pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return htmlDays.flatMap((day) =>
    day.lessons.map((lesson) => ({ day: day.slug, lesson: lesson.slug })),
  );
}

export async function generateMetadata({ params }) {
  const { day: daySlug, lesson: lessonSlug } = await params;
  const lesson = findHtmlLesson(daySlug, lessonSlug);
  if (!lesson) return {};
  return pageMetadata({ title: lesson.title, description: lesson.intro, path: `/html/${daySlug}/${lessonSlug}` });
}

export default async function HtmlLessonPage({ params }) {
  const { day: daySlug, lesson: lessonSlug } = await params;
  const day = findHtmlDay(daySlug);
  const lesson = findHtmlLesson(daySlug, lessonSlug);
  if (!day || !lesson) notFound();

  return (
    <LessonContainer backHref={`/html/${day.slug}`} backLabel={day.title} title={lesson.title}>
      <p className="leading-7 text-muted-foreground">{lesson.intro}</p>
      <section>
        <h2 className="text-xl font-semibold text-[#2c3e50]">
          {lesson.assignment ? "What your page must include" : "Key points"}
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-6 leading-7 text-muted-foreground">
          {lesson.points.map((point) => <li key={point}>{point}</li>)}
        </ul>
      </section>
      {lesson.assignment ? (
        <>
          <section className="rounded-xl border border-blue-200 bg-blue-50 p-5">
            <h2 className="text-xl font-semibold text-blue-950">Your goal</h2>
            <p className="mt-2 leading-7 text-blue-900">{lesson.assignment.goal}</p>
          </section>
          <section>
            <h2 className="mb-3 text-xl font-semibold text-[#2c3e50]">Example of the expected result</h2>
            <p className="mb-3 text-sm leading-6 text-muted-foreground">
              Use this preview to understand the assignment. Your content and design can be different.
            </p>
            <HtmlPreview code={lesson.assignment.preview} title={`${lesson.title} expected result`} />
          </section>
          <section>
            <h2 className="text-xl font-semibold text-[#2c3e50]">Build it step by step</h2>
            <ol className="mt-3 list-decimal space-y-3 pl-6 leading-7 text-muted-foreground">
              {lesson.assignment.steps.map((step) => <li key={step}>{step}</li>)}
            </ol>
          </section>
          <section className="rounded-xl border bg-slate-50 p-5">
            <h2 className="text-xl font-semibold text-[#2c3e50]">Before you submit</h2>
            <ul className="mt-3 space-y-2 text-muted-foreground">
              {lesson.assignment.checklist.map((item) => (
                <li key={item} className="flex gap-3"><span aria-hidden="true">☐</span><span>{item}</span></li>
              ))}
            </ul>
          </section>
        </>
      ) : null}
      {lesson.example ? (
        <>
          <section>
            <h2 className="mb-3 text-xl font-semibold text-[#2c3e50]">What the browser shows</h2>
            <HtmlPreview code={lesson.example} title={lesson.title} />
          </section>
          <section>
            <h2 className="mb-3 text-xl font-semibold text-[#2c3e50]">HTML behind the preview</h2>
            <CodeBlock language="html" code={lesson.example} />
          </section>
        </>
      ) : null}
    </LessonContainer>
  );
}
