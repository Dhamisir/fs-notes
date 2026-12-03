export function FormulaBlock({ formula, label = "Formula" }) {
  return (
    <figure className="m-0 overflow-hidden rounded-lg border border-sky-200 bg-sky-50 text-sky-950 dark:border-sky-800 dark:bg-sky-950 dark:text-sky-50">
      <figcaption className="border-b border-sky-200 bg-sky-100 px-3 py-2 text-sm font-semibold dark:border-sky-800 dark:bg-sky-900">
        {label}
      </figcaption>
      <p className="px-3 py-3 font-mono text-sm leading-relaxed wrap-break-word whitespace-pre-line sm:text-base">
        {formula}
      </p>
    </figure>
  );
}
