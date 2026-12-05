import { FormulaBlock } from "@/components/notes/FormulaBlock";
import { PracticeQuestion } from "@/components/notes/PracticeQuestion";
import { LessonExplorer } from "../linear-algebra/LessonExplorer";

export function GuidedTopic({ guide, exploration }) {
  const { opening, definition, comparison, formula, calculation, worked, takeaway, mistake, practice } = guide;

  return (
    <>
      <section aria-label="Lesson introduction" className="space-y-3 rounded-2xl border bg-card p-4 sm:p-6">
        <p className="text-lg font-medium leading-relaxed">{opening}</p>
        <p className="leading-relaxed">{definition}</p>
      </section>

      {comparison && (
        <div className="overflow-x-auto rounded-2xl border bg-card">
          <table className="w-full border-collapse text-left text-sm leading-relaxed">
            <caption className="px-4 py-3 text-left font-semibold">{comparison.title}</caption>
            <thead className="bg-muted">
              <tr>{comparison.columns.map((column) => <th key={column} scope="col" className="px-3 py-2 align-top sm:px-4">{column}</th>)}</tr>
            </thead>
            <tbody>
              {comparison.rows.map(([label, ...values]) => (
                <tr key={label} className="border-t">
                  <th scope="row" className="px-3 py-2 align-top font-medium sm:px-4">{label}</th>
                  {values.map((value, index) => <td key={comparison.columns[index + 1]} className="px-3 py-2 align-top sm:px-4">{value}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <section className="space-y-4 rounded-2xl border bg-card p-4 sm:p-6">
        <h3 className="text-lg font-semibold">{worked.title}</h3>
        {formula && <FormulaBlock {...formula} />}
        {calculation && (
          <FormulaBlock
            label={calculation.label}
            formula={
              <math aria-label={calculation.description}>
                <mi>{calculation.variable}</mi>
                <mo>=</mo>
                <mfrac>
                  <mtext>{calculation.numerator}</mtext>
                  <mtext>{calculation.denominator}</mtext>
                </mfrac>
              </math>
            }
          />
        )}
        <ol className="list-decimal space-y-3 pl-5 leading-relaxed">
          {worked.steps.map(([label, detail]) => (
            <li key={label} className="pl-1">
              <strong className="block">{label}</strong>
              <p>{detail}</p>
            </li>
          ))}
        </ol>
      </section>

      <LessonExplorer exploration={exploration} />

      <aside className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-teal-200 bg-teal-50/70 p-4 dark:border-teal-900 dark:bg-teal-950/40">
          <h3 className="mb-1 font-semibold">Remember</h3>
          <p className="text-sm leading-relaxed">{takeaway}</p>
        </div>
        <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-4 dark:border-amber-900 dark:bg-amber-950/40">
          <h3 className="mb-1 font-semibold">Common mistake</h3>
          <p className="text-sm leading-relaxed">{mistake}</p>
        </div>
      </aside>

      <section className="space-y-3">
        <h3 className="text-lg font-semibold">Practice</h3>
        <p className="text-sm text-muted-foreground">Try each question first, then reveal its worked answer.</p>
        {practice.map(([question, ...answer]) => (
          <PracticeQuestion key={question} question={question} answer={answer} />
        ))}
      </section>
    </>
  );
}
