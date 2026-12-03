import { ModuleIndex } from "./ModuleIndex";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Data Science",
  description: "Browse the FS Notes Data Science modules.",
  path: "/data-science",
});

export default function DataSciencePage() {
  return (
    <ModuleIndex
      title="Data Science"
      backHref="/"
      backLabel="Home"
      entries={[
        { title: "Module 1", description: "No lessons available yet" },
        { title: "Module 2", description: "Linear Algebra", href: "/data-science/module-2" },
      ]}
    />
  );
}
