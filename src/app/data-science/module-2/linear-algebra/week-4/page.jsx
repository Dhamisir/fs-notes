import { pageMetadata } from "@/lib/seo";
import { WeekOverview } from "../WeekOverview";
import { theoryTest, topics, weekPath } from "./content";

const title = "Week 4 — Homogeneous Systems, Rank, and Nullity";

export const metadata = pageMetadata({
  title,
  description: "Explore homogeneous systems, equivalent systems, general solutions, rank–nullity, and feature redundancy with a 20-mark theory exam.",
  path: weekPath,
});

export default function WeekFourPage() {
  return <WeekOverview weekLabel="Week 4" title={title} weekPath={weekPath} topics={topics} theoryTest={theoryTest} />;
}
