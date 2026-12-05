import { pageMetadata } from "@/lib/seo";
import { StudyWeek } from "../StudyWeek";
import * as content from "./content";

const title = "Week 7 — Data Pipelines and Patterns (Part 2)";

export const metadata = pageMetadata({
  title,
  description: "Build reusable scikit-learn pipelines for mixed data, prevent leakage, and save fitted models.",
  path: "/data-science/module-2/fundamentals-of-data-science/week-7",
});

export default function Page() {
  return (
    <StudyWeek
      title={title}
      weekLabel="Week 7"
      content={content}
      labTitle="Python lab"
      labIntro="Run these examples in order. They use the customer records and Python methods described in the Week 7 lesson."
      practicalIntro="Use the same customer schema as the lab. These practice tasks apply the methods covered in the Week 7 lesson."
    />
  );
}
