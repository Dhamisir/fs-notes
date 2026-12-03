import { pageMetadata } from "@/lib/seo";
import { WeekOverview } from "../WeekOverview";
import { VectorMagnitudeSolution } from "./VectorMagnitudeSolution";
import { theoryTest, topics, weekPath } from "./content";

const title = "Week 1 — Introduction to Vectors";

export const metadata = pageMetadata({
  title,
  description: "Study vector fundamentals, dot and cross products, projections, linear combinations, and span. Practice with a 20-mark theory exam.",
  path: weekPath,
});

export default function WeekOnePage() {
  return (
    <WeekOverview
      weekLabel="Week 1"
      title={title}
      weekPath={weekPath}
      topics={topics}
      theoryTest={theoryTest}
      solutions={{ "vector-magnitude-and-unit-vector": <VectorMagnitudeSolution /> }}
    />
  );
}
