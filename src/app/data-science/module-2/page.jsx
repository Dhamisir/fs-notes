import { ModuleIndex } from "../ModuleIndex";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Data Science Module 2",
  description: "Explore the subjects in Data Science Module 2.",
  path: "/data-science/module-2",
});

export default function ModuleTwoPage() {
  return (
    <ModuleIndex
      title="Module 2"
      backHref="/data-science"
      backLabel="Data Science"
      entries={[
        {
          title: "Linear Algebra",
          description: "Weekly notes and exam practice",
          href: "/data-science/module-2/linear-algebra",
        },
        {
          title: "Fundamentals of Data Science",
          description: "Weekly theory, Pandas labs, and exam practice",
          href: "/data-science/module-2/fundamentals-of-data-science",
        },
      ]}
    />
  );
}
