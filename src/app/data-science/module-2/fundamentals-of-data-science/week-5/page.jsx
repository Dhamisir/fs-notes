import { pageMetadata } from "@/lib/seo";
import { StudyWeek } from "../StudyWeek";
import * as content from "./content";

const title = "Week 5 — Representing Data";

export const metadata = pageMetadata({
  title,
  description: "Represent data with vectors and matrices, generate predictions, and join relational tables in SQLite.",
  path: "/data-science/module-2/fundamentals-of-data-science/week-5",
});

export default function Page() {
  return (
    <StudyWeek
      title={title}
      weekLabel="Week 5"
      content={content}
      labTitle="Python lab"
      labIntro="Run the NumPy, Pandas, Matplotlib, and SQLite examples in order. The comments show the expected output."
      practicalIntro="Use the student dataset below. Complete all four tasks together in one Python script."
    />
  );
}
