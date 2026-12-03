import { ChevronDown } from "lucide-react";

export function PracticeQuestion({ question, answer, marks }) {
  return (
    <div className="rounded-xl border bg-card p-3 text-card-foreground sm:p-4">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <p className="min-w-0 flex-1">{question}</p>
        {marks && <span className="shrink-0 rounded-full bg-muted px-2 py-1 text-xs font-semibold">{marks} marks</span>}
      </div>
      <details className="group mt-3">
        <summary className="flex w-fit cursor-pointer list-none items-center gap-2 rounded-md border bg-background px-3 py-2 text-sm font-semibold transition hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 [&::-webkit-details-marker]:hidden">
          <span className="group-open:hidden">Show answer</span>
          <span className="hidden group-open:inline">Hide answer</span>
          <ChevronDown aria-hidden="true" className="size-4 transition-transform group-open:rotate-180 motion-reduce:transition-none" />
        </summary>
        <div className="mt-3 rounded-md border-s-2 border-primary bg-muted/60 p-3 text-sm leading-relaxed">
          <h3 className="font-semibold">{marks ? "Worked solution and marks" : "Worked answer"}</h3>
          <ol className="mt-2 list-decimal space-y-2 pl-5">
            {answer.map((step) => <li key={step} className="wrap-break-word">{step}</li>)}
          </ol>
        </div>
      </details>
    </div>
  );
}
