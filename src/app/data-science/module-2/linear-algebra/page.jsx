import { ModuleIndex } from "../../ModuleIndex";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Linear Algebra",
  description: "Browse weekly Linear Algebra notes and practice.",
  path: "/data-science/module-2/linear-algebra",
});

export default function LinearAlgebraPage() {
  return (
    <ModuleIndex
      title="Linear Algebra"
      backHref="/data-science/module-2"
      backLabel="Module 2"
      entries={[
        {
          title: "Week 1",
          description: "Introduction to Vectors",
          href: "/data-science/module-2/linear-algebra/week-1",
        },
        {
          title: "Week 2",
          description: "Matrix Algebra",
          href: "/data-science/module-2/linear-algebra/week-2",
        },
        {
          title: "Week 3",
          description: "Systems of Linear Equations",
          href: "/data-science/module-2/linear-algebra/week-3",
        },
        {
          title: "Week 4",
          description: "Homogeneous Systems, Rank, and Nullity",
          href: "/data-science/module-2/linear-algebra/week-4",
        },
        {
          title: "Week 5",
          description: "Eigenvalues and Eigenvectors",
          href: "/data-science/module-2/linear-algebra/week-5",
        },
        {
          title: "Week 6",
          description: "Diagonalization and Matrix Stability",
          href: "/data-science/module-2/linear-algebra/week-6",
        },
        {
          title: "Week 7",
          description: "Singular Value Decomposition",
          href: "/data-science/module-2/linear-algebra/week-7",
        },
        {
          title: "Week 8",
          description: "Applications of Linear Algebra",
          href: "/data-science/module-2/linear-algebra/week-8",
        },
        {
          title: "Graded Assignment 1",
          description: "Six questions with worked solutions and interactive visuals",
          href: "/data-science/module-2/linear-algebra/assignment-1",
        },
      ]}
    />
  );
}
