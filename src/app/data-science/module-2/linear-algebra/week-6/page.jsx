import { pageMetadata } from "@/lib/seo";
import { WeekOverview } from "../WeekOverview";
import { answerVisuals } from "./answer-visuals";
import { theoryTest, topics, weekPath } from "./content";

const title = "Week 6 — Diagonalization and Matrix Stability";

export const metadata = pageMetadata({
  title,
  description: "Explore diagonalization, matrix stability, PCA, whitening, and SVD with worked examples and a 20-mark theory exam.",
  path: weekPath,
});

export default function WeekSixPage() {
  return (
    <WeekOverview
      weekLabel="Week 6"
      title={title}
      weekPath={weekPath}
      topics={topics}
      theoryTest={theoryTest}
      answerVisuals={answerVisuals}
    />
  );
}
