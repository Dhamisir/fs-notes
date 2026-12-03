import { pageMetadata } from "@/lib/seo";
import { WeekOverview } from "../WeekOverview";
import { answerVisuals } from "./answer-visuals";
import { theoryTest, topics, weekPath } from "./content";

const title = "Week 3 — Systems of Linear Equations";

export const metadata = pageMetadata({
  title,
  description: "Explore linear systems, elimination, rank, LU decomposition, and regression with worked examples and a 20-mark theory exam.",
  path: weekPath,
});

export default function WeekThreePage() {
  return (
    <WeekOverview
      weekLabel="Week 3"
      title={title}
      weekPath={weekPath}
      topics={topics}
      theoryTest={theoryTest}
      answerVisuals={answerVisuals}
    />
  );
}
