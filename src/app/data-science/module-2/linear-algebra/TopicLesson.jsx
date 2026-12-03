import Link from "next/link";
import { FormulaBlock } from "@/components/notes/FormulaBlock";
import { PracticeQuestion } from "@/components/notes/PracticeQuestion";
import { LessonExplorer } from "./LessonExplorer";

export function TopicLesson({ lesson, nextTopic, weekLabel, weekPath, exploration, answerVisual, children }) {
  const { title, theory, formula, comparison, example, question, answer } = lesson;

  return (
    <article className="flex flex-col gap-5">
      <Link href={weekPath} className="w-fit text-sm text-muted-foreground hover:underline">
        ← {weekLabel} topics
      </Link>
      <h1 className="text-3xl font-semibold tracking-tight">{title}</h1>
      {children ?? <LessonExplorer key={lesson.id} exploration={exploration} />}
      <section aria-labelledby="exam-notes" className="space-y-3 rounded-xl border bg-card p-3 sm:p-5">
        <h2 id="exam-notes" className="text-xl font-semibold">Exam notes</h2>
        {theory && (
          <ul className="list-disc space-y-2 pl-5 leading-relaxed">
            {theory.map((paragraph) => <li key={paragraph}>{paragraph}</li>)}
          </ul>
        )}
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
      {!children && (
        <details className="rounded-xl border bg-card p-3 sm:p-5">
          <summary className="cursor-pointer font-semibold focus-visible:outline-2 focus-visible:outline-offset-2">
            Show the worked example
          </summary>
          <ol className="mt-3 list-decimal space-y-2 pl-5">
            {example.map((step) => <li key={step} className="wrap-break-word">{step}</li>)}
          </ol>
        </details>
      )}
      <section aria-labelledby="topic-check" className="space-y-2">
        <h2 id="topic-check" className="text-xl font-semibold">Topic check</h2>
        <PracticeQuestion question={question} answer={answer}>
          <LessonExplorer key={lesson.id} exploration={answerVisual} solution />
        </PracticeQuestion>
      </section>
      <nav aria-label={`Continue ${weekLabel}`} className="border-t pt-4">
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
