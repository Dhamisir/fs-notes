"use client";

import { useId, useState } from "react";
import { cn } from "@/lib/utils";

const colors = [
  "border-sky-700 bg-sky-700 text-sky-700 dark:border-sky-400 dark:bg-sky-400 dark:text-sky-400",
  "border-violet-700 bg-violet-700 text-violet-700 dark:border-violet-400 dark:bg-violet-400 dark:text-violet-400",
  "border-emerald-700 bg-emerald-700 text-emerald-700 dark:border-emerald-400 dark:bg-emerald-400 dark:text-emerald-400",
];

function VectorPlot({ vectors, extent, ellipse }) {
  const toPercent = (coordinate) => 50 + (coordinate * 45) / extent;

  return (
    <figure>
      <div aria-hidden="true" className="relative mx-auto aspect-square w-full max-w-60 rounded-lg border bg-background">
        <div className="absolute inset-y-0 left-1/2 border-l border-muted-foreground/50" />
        <div className="absolute inset-x-0 top-1/2 border-t border-muted-foreground/50" />
        <span className="absolute right-2 top-1/2 text-xs text-muted-foreground">x</span>
        <span className="absolute top-1 left-[52%] text-xs text-muted-foreground">y</span>
        {ellipse && (
          <div
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-sky-500 bg-sky-500/10"
            style={{
              width: `${(ellipse.radii[0] * 90) / extent}%`,
              height: `${(ellipse.radii[1] * 90) / extent}%`,
              rotate: `${-ellipse.angle}rad`,
            }}
          />
        )}
        {vectors.map(({ label, from = [0, 0], to, line }, index) => {
          const [dx, dy] = [to[0] - from[0], to[1] - from[1]];
          const length = Math.hypot(dx, dy);
          return length ? (
            <div
              key={label}
              className={cn("absolute h-0.5 origin-left", colors[index])}
              style={{
                left: `${toPercent(from[0])}%`,
                top: `${toPercent(-from[1])}%`,
                width: `${(length * 45) / extent}%`,
                transform: `rotate(${Math.atan2(-dy, dx)}rad)`,
              }}
            >
              {!line && <span className="absolute right-0 top-1/2 size-2 -translate-y-1/2 rotate-45 border-t-2 border-r-2 border-current" />}
            </div>
          ) : (
            <span
              key={label}
              className={cn("absolute size-2 -translate-x-1/2 -translate-y-1/2 rounded-full", colors[index])}
              style={{ left: `${toPercent(from[0])}%`, top: `${toPercent(-from[1])}%` }}
            />
          );
        })}
      </div>
      <figcaption className="mt-3 flex flex-wrap justify-center gap-x-4 gap-y-1 text-xs">
        {ellipse && <span className="w-full text-center font-medium">{ellipse.label}</span>}
        {vectors.map(({ label, from, to }, index) => (
          <span key={label} className="flex items-center gap-2">
            <span aria-hidden="true" className={cn("size-2 rounded-full", colors[index])} />
            {label} {from && `(${from.join(", ")}) → `}({to.join(", ")})
          </span>
        ))}
      </figcaption>
    </figure>
  );
}

function MatrixTiles({ matrices }) {
  return (
    <div className="flex flex-wrap items-start gap-4">
      {matrices.map(({ label, rows, active = [] }) => (
        <table key={label} className="max-w-full border-separate border-spacing-1 text-center font-mono text-sm">
          <caption className="mb-1 text-left font-sans text-xs font-semibold">{label}</caption>
          <tbody>
            {rows.map((row, rowIndex) => (
              <tr key={rowIndex}>
                {row.map((value, columnIndex) => (
                  <td
                    key={columnIndex}
                    className={cn(
                      "min-w-8 rounded border bg-background px-1.5 py-1 sm:min-w-9",
                      active.includes(rowIndex * row.length + columnIndex) &&
                        "border-sky-300 bg-sky-100 font-bold text-sky-950 dark:border-sky-600 dark:bg-sky-950 dark:text-sky-100",
                    )}
                  >
                    {value}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      ))}
    </div>
  );
}

function PixelGrid({ pixels }) {
  const { label, rows, white } = pixels;

  return (
    <figure className="mx-auto w-full max-w-56">
      <div
        aria-hidden="true"
        className="grid overflow-hidden rounded-md border border-muted-foreground/50 bg-black"
        style={{ gridTemplateColumns: `repeat(${rows[0].length}, minmax(0, 1fr))` }}
      >
        {rows.flat().map((value, index) => (
          <div
            key={index}
            className="aspect-square border border-neutral-500/50"
            style={{ backgroundColor: `rgb(255 255 255 / ${value / white})` }}
          />
        ))}
      </div>
      <figcaption className="mt-2 text-center text-xs">{label}</figcaption>
    </figure>
  );
}

function BarChart({ bars }) {
  return (
    <ul className="space-y-2">
      {bars.map(([label, percentage]) => (
        <li key={label}>
          <div className="flex justify-between gap-2 text-xs font-medium">
            <span>{label}</span><span>{percentage}%</span>
          </div>
          <div aria-hidden="true" className="mt-1 h-2.5 overflow-hidden rounded-full bg-muted">
            <div className="h-full rounded-full bg-sky-600 dark:bg-sky-400" style={{ width: `${percentage}%` }} />
          </div>
        </li>
      ))}
    </ul>
  );
}

function CurvePlot({ graph }) {
  const { points, curves, caption } = graph;
  const x = (value) => 30 + value * 64;
  const y = (value) => 156 - value * 16;

  return (
    <figure>
      <svg aria-hidden="true" viewBox="0 0 280 182" className="mx-auto w-full max-w-72 rounded-lg border bg-background">
        <path d="M30 12V156H254" fill="none" className="stroke-muted-foreground" />
        {[1, 2, 3].map((tick) => (
          <text key={tick} x={x(tick)} y="174" textAnchor="middle" className="fill-muted-foreground text-xs">{tick}</text>
        ))}
        {[2, 4, 6, 8].map((tick) => (
          <text key={tick} x="22" y={y(tick) + 4} textAnchor="end" className="fill-muted-foreground text-xs">{tick}</text>
        ))}
        <text x="258" y="162" className="fill-muted-foreground text-xs">x</text>
        <text x="14" y="17" className="fill-muted-foreground text-xs">y</text>
        {curves?.map((curve, index) => (
          <polyline
            key={index}
            points={curve.map(([a, b]) => `${x(a)},${y(b)}`).join(" ")}
            fill="none"
            strokeWidth="2"
            className={["stroke-sky-600", "stroke-violet-600", "stroke-emerald-600"][index]}
          />
        ))}
        {points.map(([a, b]) => (
          <circle key={`${a}-${b}`} cx={x(a)} cy={y(b)} r="4" className="fill-foreground" />
        ))}
      </svg>
      <figcaption className="mt-2 text-center text-xs">{caption}</figcaption>
    </figure>
  );
}

export function LessonExplorer({ exploration, solution = false }) {
  const titleId = useId();
  const [selected, setSelected] = useState(0);
  const { prompt, options, extent = 4 } = exploration;
  const { result, explanation, matrices, vectors, flow, ellipse, pixels, bars, graph } = options[selected];
  const Heading = solution ? "h3" : "h2";

  return (
    <section aria-labelledby={titleId} className={cn("rounded-2xl border bg-card p-3", solution ? "sm:p-4" : "sm:p-6")}>
      <Heading id={titleId} className={cn("font-semibold tracking-tight", solution ? "text-lg" : "text-2xl")}>
        {solution ? "Visual walkthrough" : "Explore the idea"}
      </Heading>
      <p className="mt-2 text-sm text-muted-foreground">{prompt ?? "Choose a step to see how the answer is built."}</p>
      <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label={solution ? "Solution steps" : "Choose an example"}>
        {options.map(({ label }, index) => (
          <button
            key={label}
            type="button"
            aria-pressed={index === selected}
            onClick={() => setSelected(index)}
            className={cn(
              "rounded-lg border bg-background px-3 py-2 text-left text-sm font-semibold hover:border-primary focus-visible:outline-2 focus-visible:outline-offset-2",
              index === selected && "border-primary bg-primary text-primary-foreground",
            )}
          >
            {label}
          </button>
        ))}
      </div>
      <div className={cn("mt-4 grid items-center gap-4", !solution && (vectors || matrices || pixels) && "lg:grid-cols-2")}>
        {vectors && <VectorPlot vectors={vectors} extent={extent} ellipse={ellipse} />}
        {pixels && <PixelGrid pixels={pixels} />}
        {bars && <BarChart bars={bars} />}
        {graph && <CurvePlot graph={graph} />}
        {matrices && <MatrixTiles matrices={matrices} />}
        {flow && (
          <ol className="flex flex-wrap gap-2" aria-label="Calculation flow">
            {flow.map(([label, value], index) => (
              <li key={label} className="flex max-w-full items-center gap-2">
                {index > 0 && <span aria-hidden="true" className="shrink-0 text-muted-foreground">→</span>}
                <div className="min-w-0 rounded-lg border bg-sky-50 px-2 py-1.5 dark:bg-sky-950">
                  <p className="text-xs font-medium">{label}</p>
                  <p className="font-mono text-sm font-semibold wrap-break-word">{value}</p>
                </div>
              </li>
            ))}
          </ol>
        )}
        <div role="status" aria-atomic="true" className="min-w-0 rounded-xl border bg-muted/40 p-4">
          <p className="font-mono text-base font-bold wrap-break-word whitespace-pre-line">{result}</p>
          {explanation && <p className="mt-2 text-sm leading-relaxed">{explanation}</p>}
        </div>
      </div>
    </section>
  );
}
