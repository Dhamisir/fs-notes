import { pageMetadata } from "@/lib/seo";
import { StudyWeek } from "../StudyWeek";
import * as content from "./content";

const title = "Week 2 — Data Quality & Issues";

export const metadata = pageMetadata({
  title,
  description: "Study data quality, missingness, bias and outliers, then audit and clean employee data with Python.",
  path: "/data-science/module-2/fundamentals-of-data-science/week-2",
});

export default function Page() {
  return (
    <StudyWeek
      title={title}
      weekLabel="Week 2"
      content={content}
      labIntro="Run the blocks in order using the same seeded employee dataset. The comments show selected outputs and describe the plots."
      practicalIntro="Use a fresh copy of the original raw employee dataset for the assessment. Preserve it while testing each task."
    />
  );
}
