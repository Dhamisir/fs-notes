import { pageMetadata } from "@/lib/seo";
import { StudyWeek } from "../StudyWeek";
import * as content from "./content";

const title = "Week 3 — Data Ethics & Privacy Considerations";

export const metadata = pageMetadata({
  title,
  description: "Study data ethics, personal information, privacy techniques, and fairness with Python.",
  path: "/data-science/module-2/fundamentals-of-data-science/week-3",
});

export default function Page() {
  return (
    <StudyWeek
      title={title}
      weekLabel="Week 3"
      content={content}
      labTitle="Python lab"
      labIntro="Run the blocks in order with synthetic data. The comments show what each example produces."
      practicalIntro="Use short Python snippets to answer the seven core exercises."
    />
  );
}
