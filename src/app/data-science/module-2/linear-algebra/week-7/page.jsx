import { pageMetadata } from "@/lib/seo";
import { WeekOverview } from "../WeekOverview";
import { answerVisuals } from "./answer-visuals";
import { theoryTest, topics, weekPath } from "./content";

const title = "Week 7 — Singular Value Decomposition";

export const metadata = pageMetadata({
  title,
  description: "Explore SVD, orthogonal matrices, Gram–Schmidt, QR, and PCA with worked examples and a 20-mark theory exam.",
  path: weekPath,
});

export default function WeekSevenPage() {
  return (
    <WeekOverview
      weekLabel="Week 7"
      title={title}
      weekPath={weekPath}
      topics={topics}
      theoryTest={theoryTest}
      answerVisuals={answerVisuals}
    />
  );
}
