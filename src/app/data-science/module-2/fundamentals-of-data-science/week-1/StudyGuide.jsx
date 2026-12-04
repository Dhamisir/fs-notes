"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, Check, ChevronDown } from "lucide-react";
import { LessonExplorer } from "../../linear-algebra/LessonExplorer";
import { answerVisuals, explorations, topics } from "./content";

const progressKey = "fs-notes:fundamentals:week-1:completed";
const activities = [
  { id: "theory-test", title: "Theory assessment", detail: "20 marks" },
  { id: "lab", title: "Pandas lab" },
  { id: "practical-test", title: "Practical assessment", detail: "20 marks" },
];
const firstTopic = topics[0].id;

function readSelection() {
  const fragment = window.location.hash.slice(1);
  const topic = topics.find(({ id }) => fragment === `topic-${id}`);
  return topic?.id ?? activities.find(({ id }) => fragment === id)?.id ?? firstTopic;
}

export function StudyGuide({ theoryTest, pandasLab, practicalTest }) {
  const [selected, setSelected] = useState(firstTopic);
  const [completed, setCompleted] = useState([]);
  const [drafts, setDrafts] = useState({});
  const [attempts, setAttempts] = useState({});
  const [menuOpen, setMenuOpen] = useState(false);
  const headingRef = useRef(null);
  const reviewRef = useRef(null);
  const focusHeading = useRef(false);
  const focusReview = useRef(false);

  useEffect(() => {
    function syncSelection() {
      setSelected(readSelection());
      setMenuOpen(false);
    }

    syncSelection();
    try {
      const saved = JSON.parse(localStorage.getItem(progressKey) ?? "[]");
      if (Array.isArray(saved)) setCompleted(topics.filter(({ id }) => saved.includes(id)).map(({ id }) => id));
    } catch {
      // The guide still works when local storage is unavailable.
    }
    window.addEventListener("popstate", syncSelection);
    window.addEventListener("hashchange", syncSelection);
    return () => {
      window.removeEventListener("popstate", syncSelection);
      window.removeEventListener("hashchange", syncSelection);
    };
  }, []);

  useEffect(() => {
    if (focusHeading.current) {
      focusHeading.current = false;
      headingRef.current?.focus({ preventScroll: true });
      headingRef.current?.scrollIntoView({ block: "start" });
    }
    if (focusReview.current) {
      focusReview.current = false;
      reviewRef.current?.focus();
    }
  }, [selected, attempts, menuOpen]);

  const index = topics.findIndex(({ id }) => id === selected);
  const topic = topics[index];
  const activity = activities.find(({ id }) => id === selected);
  const allDone = completed.length === topics.length;
  const isComplete = completed.includes(selected);
  const attempt = attempts[selected];
  const draft = drafts[selected] ?? "";
  const next = topics[index + 1]?.id ?? activities[0].id;

  function select(id, hash) {
    if (window.location.hash !== hash) window.history.pushState(null, "", hash);
    if (id === selected) {
      headingRef.current?.focus({ preventScroll: true });
      headingRef.current?.scrollIntoView({ block: "start" });
    } else {
      focusHeading.current = true;
      setSelected(id);
    }
    setMenuOpen(false);
  }

  function jump(event, id, hash) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    select(id, hash);
  }

  function submit(event) {
    event.preventDefault();
    if (!draft.trim()) return;
    focusReview.current = true;
    setAttempts({ ...attempts, [selected]: draft.trim() });
  }

  function continueLesson() {
    if (!isComplete) {
      const updated = [...completed, selected];
      setCompleted(updated);
      try {
        localStorage.setItem(progressKey, JSON.stringify(updated));
      } catch {
        // Keep progress in memory if local storage is unavailable.
      }
    }
    select(next, topics[index + 1] ? `#topic-${next}` : `#${next}`);
  }

  return (
    <div className="grid items-start gap-5 lg:grid-cols-[17rem_minmax(0,1fr)]">
      <aside className="rounded-2xl border bg-card lg:sticky lg:top-5">
        <div className="px-4 py-4">
          <div className="hidden items-baseline justify-between gap-2 lg:flex">
            <h2 className="font-semibold">Topics</h2>
            <span className="text-xs text-muted-foreground">{completed.length} of {topics.length} complete</span>
          </div>
          <button
            type="button"
            aria-expanded={menuOpen}
            aria-controls="study-roadmap"
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex w-full items-center gap-3 text-left lg:hidden"
          >
            <span className="font-semibold">Topics</span>
            <span className="ml-auto text-sm text-muted-foreground">{completed.length} of {topics.length} complete</span>
            <ChevronDown size={16} aria-hidden="true" className={menuOpen ? "rotate-180" : ""} />
          </button>
          <progress
            aria-label="Topics completed"
            value={completed.length}
            max={topics.length}
            className="mt-3 block h-2 w-full overflow-hidden rounded-full bg-muted accent-teal-700 [&::-webkit-progress-bar]:bg-muted [&::-webkit-progress-value]:bg-teal-700"
          />
        </div>

        <nav id="study-roadmap" aria-label="Week 1 roadmap" className={`${menuOpen ? "block" : "hidden"} border-t p-2.5 lg:block`}>
          <ol className="space-y-1">
            {topics.map(({ id, title }, position) => {
              const current = selected === id;
              const done = completed.includes(id);
              const hash = `#topic-${id}`;
              return (
                <li key={id}>
                  <a href={hash} onClick={(event) => jump(event, id, hash)} aria-current={current ? "step" : undefined}
                    className={`flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm leading-snug ${current ? "bg-teal-50 font-semibold text-teal-950 dark:bg-teal-950 dark:text-teal-100" : "hover:bg-muted"}`}>
                    <span aria-hidden="true" className={`grid size-6 shrink-0 place-items-center rounded-full text-xs font-semibold ${done ? "bg-teal-700 text-white" : "bg-muted text-muted-foreground"}`}>
                      {done ? <Check size={14} /> : position + 1}
                    </span>
                    <span>{title}{done && <span className="sr-only"> (complete)</span>}</span>
                  </a>
                </li>
              );
            })}
          </ol>
          <ul className="mt-3 space-y-1 border-t pt-2">
            {activities.map(({ id, title }) => (
              <li key={id}>
                <a href={`#${id}`} onClick={(event) => jump(event, id, `#${id}`)} aria-current={selected === id ? "page" : undefined}
                  className={`block rounded-lg px-3 py-2 text-sm ${selected === id ? "bg-teal-50 font-semibold text-teal-950 dark:bg-teal-950 dark:text-teal-100" : "hover:bg-muted"}`}>
                  {title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </aside>

      <section key={selected} aria-labelledby="study-heading" className="min-w-0 space-y-4">
        <header className="rounded-2xl border border-teal-200 bg-teal-50/70 p-4 dark:border-teal-900 dark:bg-teal-950/40 sm:p-6">
          {(topic || activity.detail) && <p className="mb-1 text-sm font-medium text-teal-800 dark:text-teal-200">{topic ? `Topic ${index + 1} of ${topics.length}` : activity.detail}</p>}
          <h2 ref={headingRef} id="study-heading" tabIndex={-1} className="scroll-mt-5 text-2xl font-semibold tracking-tight sm:text-3xl">{topic?.title ?? activity.title}</h2>
          {selected === "theory-test" && allDone && <p className="mt-2 text-sm">All topics complete. Try the combined assessment when you’re ready.</p>}
        </header>

        {topic ? (
          <>
            <LessonExplorer exploration={explorations[selected]} />
            <section className="space-y-3 rounded-2xl border bg-card p-4 sm:p-6">
              <h3 className="text-lg font-semibold">Exam notes</h3>
              {topic.theory.map((note) => <p key={note} className="leading-relaxed">{note}</p>)}
              <details className="border-t pt-3">
                <summary className="cursor-pointer text-sm font-semibold">Show the worked example</summary>
                <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-relaxed">
                  {topic.example.map((line) => <li key={line}>{line}</li>)}
                </ol>
              </details>
              <div className="space-y-3 border-t pt-4">
                <h3 className="text-lg font-semibold">Topic check</h3>
                <p id="topic-question">{topic.question}</p>
                {attempt || isComplete ? (
                  <div className="space-y-4">
                    {attempt && <div className="rounded-lg bg-muted p-3 text-sm"><h4 className="mb-1 font-semibold">Your attempt</h4><p className="whitespace-pre-wrap wrap-break-word">{attempt}</p></div>}
                    <h4 ref={reviewRef} tabIndex={-1} className="font-semibold">Compare with the worked answer</h4>
                    <LessonExplorer exploration={answerVisuals[selected]} solution />
                    <ol aria-label="Written reasoning" className="list-decimal space-y-2 rounded-xl bg-muted/70 p-4 pl-9 text-sm leading-relaxed">
                      {topic.answer.map((line) => <li key={line}>{line}</li>)}
                    </ol>
                    <button type="button" onClick={continueLesson} className="inline-flex items-center gap-2 rounded-lg bg-teal-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-teal-800">
                      {isComplete ? "Continue" : "Complete & continue"} <ArrowRight size={16} aria-hidden="true" />
                    </button>
                  </div>
                ) : (
                  <form onSubmit={submit} className="space-y-2">
                    <label htmlFor="topic-answer" className="block text-sm font-medium">Your answer</label>
                    <textarea id="topic-answer" rows={3} required value={draft} aria-describedby="topic-question"
                      onChange={(event) => setDrafts({ ...drafts, [selected]: event.target.value })}
                      className="block w-full rounded-lg border bg-background p-3 focus-visible:outline-2 focus-visible:outline-teal-700" />
                    <button type="submit" disabled={!draft.trim()} className="rounded-lg bg-teal-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-teal-800 disabled:opacity-50">
                      Submit for self-check
                    </button>
                  </form>
                )}
              </div>
            </section>
          </>
        ) : ({ "theory-test": theoryTest, lab: pandasLab, "practical-test": practicalTest }[selected])}
      </section>
    </div>
  );
}
