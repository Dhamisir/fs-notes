import { ChevronDown } from "lucide-react";

export function PracticeQuestion({ question, answer, marks, children }) {
  return (
    <div className="rounded-xl border bg-card p-3 text-card-foreground sm:p-4">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <p className="min-w-0 flex-1 wrap-break-word">{question}</p>
        {marks && <span className="shrink-0 rounded-full bg-muted px-2 py-1 text-xs font-semibold">{marks} marks</span>}
      </div>
      <details className="group mt-3">
        <summary className="flex w-fit cursor-pointer list-none items-center gap-2 rounded-lg border border-sky-200 bg-sky-50 px-3 py-2 text-sm font-semibold text-sky-950 transition-colors hover:bg-sky-100 focus-visible:outline-2 focus-visible:outline-offset-2 dark:border-sky-800 dark:bg-sky-950 dark:text-sky-100 dark:hover:bg-sky-900 [&::-webkit-details-marker]:hidden">
          <span className="group-open:hidden">Show answer</span>
          <span className="hidden group-open:inline">Hide answer</span>
          <ChevronDown aria-hidden="true" className="size-4 transition-transform group-open:rotate-180 motion-reduce:transition-none" />
        </summary>
        <div className={children ? "mt-3 grid items-start gap-3 xl:grid-cols-2" : "mt-3"}>
          {children && <div className="min-w-0">{children}</div>}
          <div className="min-w-0 rounded-xl border border-sky-200 bg-sky-50 p-2.5 dark:border-sky-800 dark:bg-sky-950/50 sm:p-4">
            <h3 className="mb-3 font-semibold text-sky-950 dark:text-sky-100">{marks ? "Worked solution and marks" : "Worked answer"}</h3>
            <ol className="space-y-2" role="list">
              {answer.map((step, index) => {
                const award = marks ? step.match(/\s+\[(\d+ marks?)\]$/) : null;
                const explanation = award ? step.slice(0, award.index) : step;

                return (
                  <li key={index} className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-2 rounded-lg border bg-card p-2.5 text-sm leading-relaxed sm:gap-3 sm:p-3">
                    <span className="grid size-6 place-items-center rounded-md bg-sky-100 text-xs font-bold text-sky-900 dark:bg-sky-900 dark:text-sky-100">
                      <span className="sr-only">Step </span>{index + 1}
                    </span>
                    <div className="flex min-w-0 flex-wrap items-baseline justify-between gap-2">
                      <p className="min-w-0 wrap-break-word whitespace-pre-line">{explanation}</p>
                      {award && (
                        <span className="shrink-0 rounded-full border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-xs font-semibold text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950 dark:text-emerald-100">
                          {award[1]}
                        </span>
                      )}
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </details>
    </div>
  );
}
