import { ModuleIndex } from "../../ModuleIndex";
import { pageMetadata } from "@/lib/seo";

const path = "/data-science/module-2/fundamentals-of-data-science";
const title = "Fundamentals of Data Science";

export const metadata = pageMetadata({ title, description: "Weekly theory and practical revision for Fundamentals of Data Science.", path });

export default function FundamentalsPage() {
  return (
    <ModuleIndex
      title={title}
      backHref="/data-science/module-2"
      backLabel="Module 2"
      entries={[
        { title: "Week 1", description: "Types of Data and Datasets", href: `${path}/week-1` },
        { title: "Week 2", description: "Data Quality & Issues", href: `${path}/week-2` },
        { title: "Week 3", description: "Data Ethics & Privacy Considerations", href: `${path}/week-3` },
        { title: "Week 4", description: "Data Models", href: `${path}/week-4` },
        { title: "Week 5", description: "Representing Data", href: `${path}/week-5` },
        { title: "Week 6", description: "Data Pipelines and Patterns (Part 1)", href: `${path}/week-6` },
        { title: "Week 7", description: "Data Pipelines and Patterns (Part 2)", href: `${path}/week-7` },
      ]}
    />
  );
}
