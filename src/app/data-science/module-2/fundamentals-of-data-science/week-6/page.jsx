import { pageMetadata } from "@/lib/seo";
import { StudyWeek } from "../StudyWeek";
import * as content from "./content";

const title = "Week 6 — Data Pipelines and Patterns (Part 1)";

export const metadata = pageMetadata({
  title,
  description: "Follow the data science lifecycle from a business question to a reproducible purchase prediction notebook.",
  path: "/data-science/module-2/fundamentals-of-data-science/week-6",
});

export default function Page() {
  return (
    <StudyWeek
      title={title}
      weekLabel="Week 6"
      content={content}
      labTitle="Python lab"
      labIntro="Run the customer purchase prediction notebook from top to bottom. It uses 80 synthetic visitors, and the comments show what to expect."
      practicalIntro="Use the 10-visitor dataset below for the coding questions. The last question uses its own confusion matrix."
    />
  );
}
