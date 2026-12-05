import { pageMetadata } from "@/lib/seo";
import { StudyWeek } from "../StudyWeek";
import * as content from "./content";

const title = "Week 4 — Data Models";

export const metadata = pageMetadata({
  title,
  description: "Study features and targets, covariance, correlation, VIF, and feature importance with Python.",
  path: "/data-science/module-2/fundamentals-of-data-science/week-4",
});

export default function Page() {
  return (
    <StudyWeek
      title={title}
      weekLabel="Week 4"
      content={content}
      labTitle="Python lab"
      labIntro="Run the blocks in order with the Week 4 sample salary dataset. Output comments show what to expect. The covariance, correlation, VIF, and Random Forest examples are the practice added in the Week 4 lesson."
      practicalIntro="Use the house-price dataset below. Complete all ten tasks in one Python script."
    />
  );
}
