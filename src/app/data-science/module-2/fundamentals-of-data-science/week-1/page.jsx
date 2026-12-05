import { pageMetadata } from "@/lib/seo";
import { StudyWeek } from "../StudyWeek";
import * as content from "./content";

const title = "Week 1 — Types of Data and Datasets";

export const metadata = pageMetadata({
  title,
  description: "Revise data types, formats and quality, then inspect a dataset with Pandas.",
  path: "/data-science/module-2/fundamentals-of-data-science/week-1",
});

export default function Page() {
  return (
    <StudyWeek
      title={title}
      weekLabel="Week 1"
      content={content}
      labIntro="Inspect the wine dataset to understand its structure and quality."
      practicalIntro="Use this separate employee practice dataset. Inspect the data as given."
    />
  );
}
