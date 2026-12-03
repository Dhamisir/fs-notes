import { pageMetadata } from "@/lib/seo";
import { WeekOverview } from "../WeekOverview";
import { answerVisuals } from "./answer-visuals";
import { theoryTest, topics, weekPath } from "./content";

const title = "Week 8 — Applications of Linear Algebra";

export const metadata = pageMetadata({
  title,
  description: "Explore the Hill cipher, SVD image compression, pooling, and PageRank with worked examples and a 20-mark theory exam.",
  path: weekPath,
});

export default function WeekEightPage() {
  return (
    <WeekOverview
      weekLabel="Week 8"
      title={title}
      weekPath={weekPath}
      topics={topics}
      theoryTest={theoryTest}
      answerVisuals={answerVisuals}
    />
  );
}
