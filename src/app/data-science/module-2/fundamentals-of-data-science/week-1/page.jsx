import Link from "next/link";
import { CodeViewer } from "@/components/code/CodeViewer";
import { PracticeQuestion } from "@/components/notes/PracticeQuestion";
import { pageMetadata } from "@/lib/seo";
import { theory, questions, lab, exercise, tasks } from "./content";

const title = "Week 1 — Types of Data and Datasets";
const subjectPath = "/data-science/module-2/fundamentals-of-data-science";

export const metadata = pageMetadata({
  title,
  description: "Revise data types, formats and quality, then inspect a dataset with Pandas.",
  path: `${subjectPath}/week-1`,
});

export default function WeekOnePage() {
  return (
    <main data-smooth-scroll className="mx-auto flex max-w-6xl flex-col gap-7 px-3 py-6 sm:px-5 sm:py-8">
      <header className="space-y-3">
        <Link href={subjectPath} className="text-sm text-muted-foreground hover:underline">← Fundamentals of Data Science</Link>
        <h1 className="text-3xl font-semibold tracking-tight">{title}</h1>
      </header>
      <nav aria-label="Week 1 roadmap" className="flex flex-wrap gap-2">
        {[["theory", "Theory"], ["theory-test", "Theory assessment"], ["lab", "Pandas lab"], ["practical-test", "Practical assessment"]].map(([id, label]) => (
          <a key={id} href={`#${id}`} className="rounded-lg border bg-card px-3 py-2 text-sm font-medium hover:border-primary">{label}</a>
        ))}
      </nav>
      <section id="theory" className="scroll-mt-6 space-y-3">
        <h2 className="text-xl font-semibold">Theory</h2>
        {theory.map(([topic, note, examples]) => (
          <details key={topic} className="rounded-xl border bg-card p-4" open={topic === theory[0][0]}>
            <summary className="cursor-pointer font-semibold">{topic}</summary>
            <p className="my-3 leading-relaxed">{note}</p>
            <dl className="grid gap-2 sm:grid-cols-2">
              {examples.map(([term, example]) => (
                <div key={term} className="rounded-lg bg-muted p-3 text-sm">
                  <dt className="font-semibold">{term}</dt>
                  <dd className="mt-1">{example}</dd>
                </div>
              ))}
            </dl>
          </details>
        ))}
      </section>
      <section id="theory-test" className="scroll-mt-6 space-y-3">
        <h2 className="text-xl font-semibold">Theory assessment · 20 marks</h2>
        {questions.map(([marks, question, answer]) => <PracticeQuestion key={question} marks={marks} question={question} answer={answer} />)}
      </section>
      <section id="lab" className="scroll-mt-6 space-y-4">
        <h2 className="text-xl font-semibold">Pandas lab</h2>
        <p>Inspect the wine dataset to understand its structure and quality.</p>
        {lab.map(([heading, note, code]) => (
          <section key={heading} className="space-y-2 rounded-xl border bg-card p-4">
            <h3 className="font-semibold">{heading}</h3>
            <p>{note}</p>
            <CodeViewer code={code} language="python" />
          </section>
        ))}
      </section>
      <section id="practical-test" className="scroll-mt-6 space-y-3">
        <h2 className="text-xl font-semibold">Practical assessment · 20 marks</h2>
        <p>Use this separate employee practice dataset. Inspect the data as given.</p>
        <CodeViewer code={exercise} language="python" height={230} />
        <ol className="list-decimal space-y-2 pl-6">
          {tasks.map(([marks, task]) => <li key={task}>{task} <span className="text-sm text-muted-foreground">({marks} marks)</span></li>)}
        </ol>
      </section>
      <a className="w-fit text-sm underline underline-offset-4" href="https://chatgpt.com/share/6b1238e2-b4ec-83e8-bbac-f592b04ed41e">Week 1 revision thread</a>
    </main>
  );
}
