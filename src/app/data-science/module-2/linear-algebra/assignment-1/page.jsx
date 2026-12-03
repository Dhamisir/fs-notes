import Link from "next/link";
import { PracticeQuestion } from "@/components/notes/PracticeQuestion";
import { pageMetadata } from "@/lib/seo";
import { LessonExplorer } from "../LessonExplorer";
import { assignment } from "./content";
import { walkthroughs } from "./walkthroughs";

const title = "Linear Algebra — Graded Assignment 1";
const totalMarks = assignment.reduce(
  (total, { parts }) => total + parts.reduce((sum, { marks }) => sum + marks, 0),
  0,
);

export const metadata = pageMetadata({
  title,
  description: "Work through all six Linear Algebra assignment questions with interactive diagrams and detailed solutions.",
  path: "/data-science/module-2/linear-algebra/assignment-1",
});

export default function AssignmentPage() {
  return (
    <article className="flex flex-col gap-7">
      <header className="space-y-3">
        <Link href="/data-science/module-2/linear-algebra" className="text-sm text-muted-foreground hover:underline">
          ← Linear Algebra
        </Link>
        <h1 className="text-3xl font-semibold tracking-tight">{title}</h1>
        <p className="text-sm text-muted-foreground">
          {assignment.length} questions · {totalMarks} marks. Try each part before opening its visual walkthrough and written solution.
        </p>
      </header>

      <nav aria-label="Assignment questions" className="grid gap-2 sm:grid-cols-2">
        {assignment.map(({ number, title }) => (
          <a
            key={number}
            href={`#question-${number}`}
            className="rounded-lg border bg-card px-3 py-2 text-sm font-medium hover:border-primary focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            {number}. {title}
          </a>
        ))}
      </nav>

      {assignment.map(({ number, title, data, parts }) => (
        <section key={number} aria-labelledby={`question-${number}`} className="space-y-3 border-t pt-5">
          <h2 id={`question-${number}`} className="scroll-mt-6 text-xl font-semibold">
            Question {number} — {title}
          </h2>
          <p className="whitespace-pre-line wrap-break-word rounded-lg bg-muted px-3 py-2 font-mono text-sm">{data}</p>
          {parts.map(({ id, title: partTitle, prompt, marks, answer }) => (
            <PracticeQuestion
              key={id}
              marks={marks}
              question={<><span className="block font-semibold">{number}({id.at(-1)}) — {partTitle}</span><span className="mt-1 block">{prompt}</span></>}
              answer={answer}
            >
              <LessonExplorer exploration={walkthroughs[id]} solution />
            </PracticeQuestion>
          ))}
        </section>
      ))}

      <footer className="space-y-2 border-t pt-4 text-sm text-muted-foreground">
        <p>The shared thread reports 5 marks for Question 6 in the assignment and 6 in the portal rubric. The page uses the assignment total of 50.</p>
        <a className="underline underline-offset-4" href="https://chatgpt.com/share/6b116be4-d3cc-83ee-a061-daf5b3ab7cf3">Shared assignment thread</a>
      </footer>
    </article>
  );
}
