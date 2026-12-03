import Link from "next/link";
import { notFound } from "next/navigation";
import { Callout } from "@/components/notes/Callout";
import { pageMetadata } from "@/lib/seo";
import { FormulaBlock } from "../FormulaBlock";
import { PracticeQuestion } from "../PracticeQuestion";
import { topics, weekPath } from "../content";

export function generateStaticParams() {
  return topics.map(({ id }) => ({ topic: id }));
}

export async function generateMetadata({ params }) {
  const { topic } = await params;
  const lesson = topics.find(({ id }) => id === topic);
  if (!lesson) notFound();

  return pageMetadata({
    title: lesson.title,
    description: `Learn ${lesson.title.toLowerCase()} with a worked example and practice question.`,
    path: `${weekPath}/${lesson.id}`,
  });
}

export default async function TopicPage({ params }) {
  const { topic } = await params;
  const index = topics.findIndex(({ id }) => id === topic);
  if (index === -1) notFound();

  const { title, theory, formula, comparison, example, question, answer } = topics[index];
  const nextTopic = topics[index + 1];

  return (
    <article className="flex flex-col gap-5">
      <Link href={weekPath} className="w-fit text-sm text-muted-foreground hover:underline">
        ← Week 1 topics
      </Link>
      <h1 className="text-3xl font-semibold tracking-tight">{title}</h1>
      <section className="space-y-3 text-base leading-relaxed" aria-label="Explanation">
        {theory?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        {formula && <FormulaBlock formula={formula} />}
        {comparison && (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b bg-muted">
                  <th scope="col" className="p-2">Property</th>
                  <th scope="col" className="p-2">Dot product</th>
                  <th scope="col" className="p-2">Cross product</th>
                </tr>
              </thead>
              <tbody>
                {comparison.map(([property, dotProduct, crossProduct]) => (
                  <tr key={property} className="border-b align-top">
                    <th scope="row" className="p-2 font-medium">{property}</th>
                    <td className="p-2">{dotProduct}</td>
                    <td className="p-2">{crossProduct}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
      <Callout variant="sqlExample" className="text-slate-900">
        <h2 className="font-semibold">Worked teaching example</h2>
        <ol className="mt-2 list-decimal space-y-2 pl-5">
          {example.map((step) => <li key={step} className="wrap-break-word">{step}</li>)}
        </ol>
      </Callout>
      <section aria-labelledby="topic-check" className="space-y-2">
        <h2 id="topic-check" className="text-xl font-semibold">Topic check</h2>
        <PracticeQuestion question={question} answer={answer} />
      </section>
      <nav aria-label="Continue Week 1" className="border-t pt-4">
        <Link
          href={nextTopic ? `${weekPath}/${nextTopic.id}` : `${weekPath}#theory-test`}
          className="inline-flex rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:opacity-90"
        >
          {nextTopic ? `Next: ${nextTopic.title}` : "Go to the 20-mark exam"} →
        </Link>
      </nav>
    </article>
  );
}
