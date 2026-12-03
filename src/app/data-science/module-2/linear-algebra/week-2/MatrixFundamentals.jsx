"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

const matrix = [
  [2, 4, 6],
  [1, 3, 5],
];

function MatrixPreview({ label, values, highlightLast }) {
  return (
    <table className="w-full table-fixed border-separate border-spacing-1 text-center font-mono">
      <caption className="mb-2 text-left font-sans text-sm font-semibold">Matrix {label} · 2 × 3</caption>
      <tbody>
        {values.map((row, rowIndex) => (
          <tr key={rowIndex}>
            {row.map((value, columnIndex) => (
              <td
                key={columnIndex}
                className={cn(
                  "rounded-md border bg-background px-2 py-2",
                  highlightLast && rowIndex === 1 && columnIndex === 2 &&
                    "border-amber-500 bg-amber-100 font-bold text-amber-950 dark:bg-amber-950 dark:text-amber-100",
                )}
              >
                {value}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function MatrixFundamentals() {
  const [[row, column], setEntry] = useState([0, 1]);
  const [hasDifference, setHasDifference] = useState(false);
  const rowCount = matrix.length;
  const columnCount = matrix[0].length;
  const matrixB = [matrix[0], [1, 3, hasDifference ? 7 : 5]];

  return (
    <>
      <section aria-labelledby="matrix-map" className="rounded-2xl border bg-card p-3 sm:p-6">
        <h2 id="matrix-map" className="text-2xl font-semibold tracking-tight">A matrix is a grid of numbers</h2>
        <p className="mt-2 text-muted-foreground">Pick a number to see how its row and column give it an address.</p>

        <div className="mt-5 grid gap-4 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
          <table className="w-full table-fixed self-start border-separate border-spacing-1.5 text-center sm:border-spacing-2">
            <caption className="sr-only">Matrix A entry explorer</caption>
            <thead>
              <tr>
                <td />
                {matrix[0].map((_, columnIndex) => (
                  <th
                    key={columnIndex}
                    scope="col"
                    className={cn(
                      "rounded-md px-1 py-2 text-xs font-medium text-muted-foreground sm:text-sm",
                      column === columnIndex && "bg-violet-100 font-semibold text-violet-900 dark:bg-violet-950 dark:text-violet-200",
                    )}
                  >
                    Col {columnIndex + 1}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {matrix.map((values, rowIndex) => (
                <tr key={rowIndex}>
                  <th
                    scope="row"
                    className={cn(
                      "rounded-md px-1 text-xs font-medium text-muted-foreground sm:text-sm",
                      row === rowIndex && "bg-sky-100 font-semibold text-sky-900 dark:bg-sky-950 dark:text-sky-200",
                    )}
                  >
                    Row {rowIndex + 1}
                  </th>
                  {values.map((value, columnIndex) => {
                    const selected = row === rowIndex && column === columnIndex;
                    return (
                      <td key={columnIndex}>
                        <button
                          type="button"
                          aria-label={`Row ${rowIndex + 1}, column ${columnIndex + 1}, value ${value}`}
                          aria-pressed={selected}
                          onClick={() => setEntry([rowIndex, columnIndex])}
                          className={cn(
                            "w-full rounded-lg border bg-muted/30 py-3 font-mono text-lg transition-colors hover:border-primary focus-visible:outline-2 focus-visible:outline-offset-2",
                            row === rowIndex && "bg-sky-100 dark:bg-sky-950",
                            column === columnIndex && "bg-violet-100 dark:bg-violet-950",
                            selected && "border-sky-700 bg-sky-700 font-bold text-white dark:bg-sky-700",
                          )}
                        >
                          {value}
                        </button>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>

          <div className="rounded-xl border bg-background p-4" aria-live="polite" aria-atomic="true">
            <p className="font-mono text-2xl font-bold">a<sub>{row + 1},{column + 1}</sub> = {matrix[row][column]}</p>
            <p className="mt-3 text-sm leading-relaxed">
              Start at <strong>row {row + 1}</strong>. Move across to <strong>column {column + 1}</strong>.
              The value where they meet is <strong>{matrix[row][column]}</strong>.
            </p>
            <p className="mt-3 text-sm text-muted-foreground">
              In a<sub>ij</sub>, i is the row and j is the column. Both start at 1 in this notation.
            </p>
          </div>
        </div>

        <dl className="mt-5 grid gap-3 border-t pt-4 sm:grid-cols-2">
          <div>
            <dt className="text-sm font-medium text-muted-foreground">Dimensions tell you the shape</dt>
            <dd className="mt-1 font-mono font-semibold">{rowCount} rows × {columnCount} columns → {rowCount} × {columnCount}</dd>
          </div>
          <div>
            <dt className="text-sm font-medium text-muted-foreground">Entry count tells you how many numbers</dt>
            <dd className="mt-1 font-mono font-semibold">{rowCount} × {columnCount} = {rowCount * columnCount} entries</dd>
          </div>
        </dl>
        <p className="mt-3 text-sm text-muted-foreground">
          The practice question writes matrices as lists of rows. Matrix A is <code>[[2, 4, 6], [1, 3, 5]]</code>.
        </p>
      </section>

      <section aria-labelledby="matrix-equality" className="rounded-2xl border bg-card p-3 sm:p-6">
        <h2 id="matrix-equality" className="text-2xl font-semibold tracking-tight">When are two matrices equal?</h2>
        <p className="mt-2 text-muted-foreground">Check the shape first. Then match the numbers at the same position.</p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <MatrixPreview label="A" values={matrix} highlightLast={hasDifference} />
          <MatrixPreview label="B" values={matrixB} highlightLast={hasDifference} />
        </div>
        <button
          type="button"
          onClick={() => setHasDifference(!hasDifference)}
          className="mt-4 rounded-md border bg-background px-3 py-2 text-sm font-semibold hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2"
        >
          {hasDifference ? "Restore Matrix B’s last entry" : "Change Matrix B’s last entry"}
        </button>
        <p aria-live="polite" className="mt-3 rounded-lg bg-muted/60 px-3 py-2 text-sm leading-relaxed">
          {hasDifference
            ? "A ≠ B. Both are 2 × 3, but at row 2, column 3, A has 5 and B has 7."
            : "A = B. Both are 2 × 3, and all six matching entries are equal."}
        </p>
      </section>
    </>
  );
}
