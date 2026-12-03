import { pageMetadata } from "@/lib/seo";
import { WeekOverview } from "../WeekOverview";
import { answerVisuals } from "./answer-visuals";
import { theoryTest, topics, weekPath } from "./content";

const title = "Week 2 — Matrix Algebra";

export const metadata = pageMetadata({
  title,
  description: "Study matrix types and operations, determinants, inverses, powers, and transformations with worked examples and a 20-mark theory exam.",
  path: weekPath,
});

export default function WeekTwoPage() {
  return (
    <WeekOverview
      weekLabel="Week 2"
      title={title}
      weekPath={weekPath}
      topics={topics}
      theoryTest={theoryTest}
      answerVisuals={answerVisuals}
    />
  );
}
