import { PracticeQuestion } from "@/components/notes/PracticeQuestion";
import { LessonExplorer } from "./LessonExplorer";

export function VisualPracticeQuestion({ question, answer, marks, exploration, children }) {
  return (
    <PracticeQuestion question={question} answer={answer} marks={marks}>
      {children ?? <LessonExplorer exploration={exploration} solution />}
    </PracticeQuestion>
  );
}
