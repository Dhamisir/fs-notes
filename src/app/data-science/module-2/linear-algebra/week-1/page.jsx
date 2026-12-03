import { Callout } from "@/components/notes/Callout";
import { LessonContainer } from "@/components/notes/LessonContainer";
import { pageMetadata } from "@/lib/seo";
import { theoryTest, topics } from "./content";

export const metadata = pageMetadata({
  title: "Week 1 — Introduction to Vectors",
  description: "Study vector fundamentals, dot and cross products, projections, linear combinations, and span. Practice with a 20-mark theory test.",
  path: "/data-science/module-2/linear-algebra/week-1",
});

function PracticeQuestion({ question, answer }) {
  return (
    <div className="rounded-lg border bg-card p-4 text-card-foreground">
      <p>{question}</p>
      <details className="mt-2">
        <summary className="w-fit cursor-pointer font-medium">Show answer</summary>
        <p className="mt-2">{answer}</p>
      </details>
    </div>
  );
}

export default function WeekOnePage() {
  return (
    <main className="px-4 py-8 sm:px-6">
      <LessonContainer
        backHref="/data-science/module-2/linear-algebra"
        backLabel="Linear Algebra"
        title="Week 1 — Introduction to Vectors"
      >
        <section aria-labelledby="syllabus">
          <h2 id="syllabus" className="text-xl font-semibold">Week 1 syllabus</h2>
          <ul className="mt-3 list-disc space-y-1 pl-5">
            {topics.map(({ id, title }) => (
              <li key={id}><a href={`#${id}`} className="hover:underline">{title}</a></li>
            ))}
          </ul>
        </section>

        {topics.map(({ id, title, theory, formula, comparison, example, question, answer }) => (
          <section key={id} aria-labelledby={id} className="space-y-3 border-t pt-5">
            <h2 id={id} className="scroll-mt-4 text-xl font-semibold">{title}</h2>
            {theory?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            {formula && <p className="break-words rounded-md bg-muted p-3 font-medium">{formula}</p>}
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
            <Callout variant="sqlExample">
              <h3 className="font-semibold">Worked teaching example</h3>
              <p className="mt-1">{example}</p>
            </Callout>
            <h3 className="font-semibold">Topic check</h3>
            <PracticeQuestion question={question} answer={answer} />
          </section>
        ))}

        <section aria-labelledby="formula-sheet" className="space-y-3 border-t pt-5">
          <h2 id="formula-sheet" className="text-xl font-semibold">Formula revision sheet</h2>
          <dl className="space-y-3">
            {topics.filter(({ formula }) => formula).map(({ id, title, formula }) => (
              <div key={id}>
                <dt className="font-medium">{title}</dt>
                <dd className="break-words text-muted-foreground">{formula}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section aria-labelledby="theory-test" className="space-y-3 rounded-xl border p-4 sm:p-5">
          <h2 id="theory-test" className="text-xl font-semibold">Combined theory test · 20 marks</h2>
          <p>Show your working and give a reason wherever the question asks for one.</p>
          <ol className="list-decimal space-y-3 pl-5">
            {theoryTest.map(({ marks, question, answer }) => (
              <li key={question}>
                <PracticeQuestion question={`(${marks} marks) ${question}`} answer={answer} />
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="practical" className="space-y-2 border-t pt-5">
          <h2 id="practical" className="text-xl font-semibold">Python practical</h2>
          <p>The Python lesson and practical assessment are pending Week 1 course materials.</p>
        </section>
      </LessonContainer>
    </main>
  );
}
