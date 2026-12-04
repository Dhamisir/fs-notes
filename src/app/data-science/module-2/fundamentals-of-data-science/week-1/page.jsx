import Link from "next/link";
import { CodeViewer } from "@/components/code/CodeViewer";
import { VisualPracticeQuestion } from "../../linear-algebra/VisualPracticeQuestion";
import { pageMetadata } from "@/lib/seo";
import { StudyGuide } from "./StudyGuide";
import { questions, lab, exercise, tasks, examVisuals } from "./content";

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
      <StudyGuide
        theoryTest={
          <div className="space-y-3">
            {questions.map(([marks, question, answer], index) => <VisualPracticeQuestion key={question} marks={marks} question={question} answer={answer} exploration={examVisuals[index]} />)}
          </div>
        }
        pandasLab={
          <div className="space-y-4">
            <p>Inspect the wine dataset to understand its structure and quality.</p>
            {lab.map(([heading, note, code]) => (
              <section key={heading} className="space-y-2 rounded-xl border bg-card p-4">
                <h3 className="font-semibold">{heading}</h3>
                <p>{note}</p>
                <CodeViewer code={code} language="python" height={code.split("\n").length * 22 + 24} />
              </section>
            ))}
          </div>
        }
        practicalTest={
          <div className="space-y-3">
            <p>Use this separate employee practice dataset. Inspect the data as given.</p>
            <CodeViewer code={exercise} language="python" height={230} />
            <ol className="list-decimal space-y-2 pl-6">
              {tasks.map(([marks, task]) => <li key={task}>{task} <span className="text-sm text-muted-foreground">({marks} marks)</span></li>)}
            </ol>
          </div>
        }
      />
    </main>
  );
}
