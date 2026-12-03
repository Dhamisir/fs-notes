"use client";

import { useState } from "react";
import { FormulaBlock } from "@/components/notes/FormulaBlock";
import { cn } from "@/lib/utils";

const axes = ["x", "y", "z"];
const components = [2, -3, 6];
const squares = components.map((value) => value ** 2);
const sum = squares.reduce((total, value) => total + value, 0);
const magnitude = Math.sqrt(sum);
const stages = ["Order", "Square", "Add and root", "Normalize"];
const barColors = ["bg-sky-600", "bg-violet-600", "bg-emerald-600"];

function format(value) {
  return String(value).replace("-", "−");
}

export function VectorMagnitudeSolution() {
  const [stage, setStage] = useState(0);
  const [swapped, setSwapped] = useState(false);
  const [axis, setAxis] = useState(1);
  const ordered = swapped ? [components[1], components[0], components[2]] : components;

  return (
    <section className="mt-3 space-y-4 rounded-xl border bg-card p-3 sm:p-5" aria-label="Interactive worked solution">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-lg font-semibold">Work through the solution</h3>
        <span className="rounded-full bg-muted px-2.5 py-1 text-xs font-semibold">Step {stage + 1} of 4 · 1 mark</span>
      </div>

      <div className="flex flex-wrap gap-2" role="group" aria-label="Solution steps">
        {stages.map((label, index) => (
          <button
            key={label}
            type="button"
            aria-pressed={index === stage}
            onClick={() => setStage(index)}
            className={cn(
              "rounded-lg border px-3 py-2 text-sm font-semibold hover:border-primary focus-visible:outline-2 focus-visible:outline-offset-2",
              index === stage && "border-primary bg-primary text-primary-foreground",
            )}
          >
            {label}
          </button>
        ))}
      </div>

      {stage === 0 && (
        <div className="space-y-3">
          <p className="text-sm">Each slot names an axis. Swap the first two entries to see which movements change.</p>
          <dl className="grid grid-cols-3 gap-2">
            {axes.map((label, index) => (
              <div key={label} className={cn("rounded-lg border p-2 text-center sm:p-3", swapped && index < 2 && "border-sky-500 bg-sky-50 dark:bg-sky-950")}>
                <dt className="text-sm font-semibold">{label}</dt>
                <dd className="font-mono text-xl font-semibold">{format(ordered[index])}</dd>
              </div>
            ))}
          </dl>
          <button
            type="button"
            onClick={() => setSwapped(!swapped)}
            className="rounded-lg border px-3 py-2 text-sm font-semibold hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            {swapped ? "Restore x and y" : "Swap x and y"}
          </button>
          <p role="status" className="rounded-lg bg-muted p-3 text-sm">
            {swapped
              ? "The vector is now (−3, 2, 6). The movement along x changed from 2 to −3, while z stayed at 6."
              : "The original vector moves 2 along x, −3 along y, and 6 along z."}
          </p>
        </div>
      )}

      {stage === 1 && (
        <div className="space-y-3">
          <FormulaBlock formula="‖v‖ = √(x² + y² + z²) = √(2² + (−3)² + 6²)" />
          <p className="text-sm">Pick a component to see what it contributes inside the square root.</p>
          <div className="grid grid-cols-3 gap-2" role="group" aria-label="Component to square">
            {axes.map((label, index) => (
              <button
                key={label}
                type="button"
                aria-pressed={index === axis}
                onClick={() => setAxis(index)}
                className={cn(
                  "rounded-lg border px-1 py-2 font-mono text-sm hover:border-primary focus-visible:outline-2 focus-visible:outline-offset-2",
                  index === axis && "border-primary bg-muted font-bold",
                )}
              >
                {label} = {format(components[index])}
              </button>
            ))}
          </div>
          <p role="status" className="rounded-lg bg-muted p-3 text-sm">
            <strong className="font-mono">({format(components[axis])}) × ({format(components[axis])}) = {squares[axis]}.</strong>{" "}
            {components[axis] < 0 ? "Multiplying two negative numbers gives a positive square." : "Multiply the component by itself."}
          </p>
        </div>
      )}

      {stage === 2 && (
        <div className="space-y-3">
          <p className="text-sm">The three squared components fill one bar. Add them before taking the square root.</p>
          <figure>
            <div aria-hidden="true" className="flex h-7 overflow-hidden rounded-lg">
              {squares.map((value, index) => (
                <span key={axes[index]} className={barColors[index]} style={{ width: `${(value / sum) * 100}%` }} />
              ))}
            </div>
            <figcaption className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm">
              {squares.map((value, index) => (
                <span key={axes[index]} className="flex items-center gap-1.5">
                  <span aria-hidden="true" className={cn("size-2.5 rounded-sm", barColors[index])} />
                  {axes[index]}² = {value}
                </span>
              ))}
            </figcaption>
          </figure>
          <FormulaBlock label="Magnitude" formula={`√(${squares.join(" + ")}) = √${sum} = ${magnitude}`} />
        </div>
      )}

      {stage === 3 && (
        <div className="space-y-3">
          <p className="text-sm">Use the same divisor for all three components. This keeps the direction and makes the length 1.</p>
          <dl className="grid grid-cols-3 gap-2">
            {axes.map((label, index) => (
              <div key={label} className="rounded-lg border p-1.5 text-center sm:p-3">
                <dt className="text-sm font-semibold">{label}</dt>
                <dd className="mt-1 space-y-1 font-mono text-sm">
                  <span className="block">{format(components[index])} ÷ {magnitude}</span>
                  <strong className="block border-t pt-1">{format(components[index])}/{magnitude}</strong>
                </dd>
              </div>
            ))}
          </dl>
          <FormulaBlock label="Unit vector" formula={`v / ‖v‖ = (${components.map((value) => `${format(value)}/${magnitude}`).join(", ")})`} />
        </div>
      )}
    </section>
  );
}
