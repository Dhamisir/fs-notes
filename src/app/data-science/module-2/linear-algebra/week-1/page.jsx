import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { pageMetadata } from "@/lib/seo";
import { PracticeQuestion } from "./PracticeQuestion";
import { theoryTest, topics, weekPath } from "./content";

export const metadata = pageMetadata({
  title: "Week 1 — Introduction to Vectors",
  description: "Study vector fundamentals, dot and cross products, projections, linear combinations, and span. Practice with a 20-mark theory exam.",
  path: weekPath,
});

export default function WeekOnePage() {
  return (
    <div className="flex flex-col gap-7">
      <header className="space-y-3">
        <Link href="/data-science/module-2/linear-algebra" className="text-sm text-muted-foreground hover:underline">
          ← Linear Algebra
        </Link>
        <h1 className="text-3xl font-semibold tracking-tight">Week 1 — Introduction to Vectors</h1>
      </header>

      <section aria-labelledby="syllabus" className="space-y-3">
        <h2 id="syllabus" className="text-xl font-semibold">Week 1 topics</h2>
        <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {topics.map(({ id, title }, index) => (
            <li key={id}>
              <Link
                href={`${weekPath}/${id}`}
                className="group flex h-full items-center gap-3 rounded-xl border bg-card p-4 text-card-foreground transition hover:border-primary/50 hover:bg-muted/60 focus-visible:outline-2 focus-visible:outline-offset-2"
              >
                <span className="grid size-8 shrink-0 place-items-center rounded-md bg-muted text-sm font-medium">{index + 1}</span>
                <span className="flex-1 font-semibold leading-snug">{title}</span>
                <ArrowUpRight aria-hidden="true" className="size-4 shrink-0 text-muted-foreground group-hover:text-foreground" />
              </Link>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="theory-test" className="scroll-mt-4 space-y-4 rounded-xl border bg-muted/40 p-3 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 id="theory-test" className="text-xl font-semibold">Week 1 theory exam</h2>
          <span className="rounded-full bg-primary px-3 py-1 text-sm font-semibold text-primary-foreground">20 marks</span>
        </div>
        <p className="text-sm text-muted-foreground">Attempt all five questions and show your working before checking the answers.</p>
        <ol className="list-decimal space-y-3 pl-6 marker:font-semibold">
          {theoryTest.map(({ marks, question, answer }) => (
            <li key={question}>
              <PracticeQuestion marks={marks} question={question} answer={answer} />
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="formula-sheet" className="space-y-3 border-t pt-5">
        <h2 id="formula-sheet" className="text-xl font-semibold">Formula revision sheet</h2>
        <dl className="grid gap-3 sm:grid-cols-2">
          {topics.filter(({ formula }) => formula).map(({ id, title, formula }) => (
            <div key={id} className="rounded-lg border p-3">
              <dt className="font-medium">{title}</dt>
              <dd className="mt-1 wrap-break-word text-muted-foreground">{formula}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="practical" className="space-y-2 border-t pt-5">
        <h2 id="practical" className="text-xl font-semibold">Python practical</h2>
        <p className="text-muted-foreground">The Python lesson and practical assessment are pending Week 1 course materials.</p>
      </section>
    </div>
  );
}
