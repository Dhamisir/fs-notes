import { pageMetadata } from "@/lib/seo";
import { WeekOverview } from "../WeekOverview";
import { answerVisuals } from "./answer-visuals";
import { theoryTest, topics, weekPath } from "./content";
import { EigenvaluePractical } from "./EigenvaluePractical";

const title = "Week 5 — Eigenvalues and Eigenvectors";

export const metadata = pageMetadata({
  title,
  description: "Explore eigenvectors, characteristic equations, PCA, regularization, and diagonalization with interactive examples and NumPy practice.",
  path: weekPath,
});

export default function WeekFivePage() {
  return (
    <WeekOverview
      weekLabel="Week 5"
      title={title}
      weekPath={weekPath}
      topics={topics}
      theoryTest={theoryTest}
      answerVisuals={answerVisuals}
      practicalHref="#numpy-practical"
    >
      <EigenvaluePractical />
    </WeekOverview>
  );
}
