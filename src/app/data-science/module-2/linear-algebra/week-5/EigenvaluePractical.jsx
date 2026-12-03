import { CodeBlock } from "@/components/code/CodeBlock";

const example = `import numpy as np

A = np.array([[4, 1], [2, 3]])
eigenvalues, eigenvectors = np.linalg.eig(A)

for i, eigenvalue in enumerate(eigenvalues):
    v = eigenvectors[:, i]
    print("Eigenvalue:", round(eigenvalue, 6))
    print("Eigenvector:", np.round(v, 6))
    print("Av equals λv:", np.allclose(A @ v, eigenvalue * v))
`;

const assessment = [
  "Use np.linalg.eig on [[3, 1], [1, 3]]. Print both eigenvalues with their matching eigenvectors and verify both pairs by comparing Av and λv.",
  "Find the eigenvalues of [[1, 2], [2, 4]] with NumPy. Add 2I and repeat. Report how each eigenvalue changed and which matrix has an inverse.",
  "Use np.linalg.eig on the covariance matrix [[5, 2], [2, 2]]. Identify PC1 and report the explained-variance percentages of both components.",
  "For the triangular matrix [[3, 1, 0], [0, 3, 0], [0, 0, 5]], compare NumPy’s eigenvalues with the diagonal. Explain why the repeated root does not guarantee two independent eigenvectors.",
];

export function EigenvaluePractical() {
  return (
    <section id="numpy-practical" aria-labelledby="numpy-title" className="scroll-mt-4 space-y-4 rounded-xl border bg-card p-3 sm:p-5">
      <h2 id="numpy-title" className="text-xl font-semibold">Python practical · Eigenpairs with NumPy</h2>
      <p>Use the same matrix as the characteristic equation lesson. Let NumPy find the eigenpairs, then verify each pair by multiplying it out.</p>
      <CodeBlock code={example} language="python" />
      <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed">
        <li><code>np.array</code> builds the matrix. <code>np.linalg.eig</code> returns eigenvalues and a matrix whose columns are the matching eigenvectors.</li>
        <li><code>eigenvectors[:, i]</code> takes every row of column i. Compare <code>A @ v</code> with <code>eigenvalue * v</code>. <code>np.allclose</code> allows for tiny rounding differences.</li>
        <li>Expect eigenvalues <strong>5 and 2</strong> and two <strong>True</strong> checks. For 5, NumPy returns a unit multiple of (1, 1); for 2, a unit multiple of (1, −2). The order or signs may differ. Keep each value paired with its own column.</li>
      </ul>
      <section aria-labelledby="numpy-test" className="space-y-3 rounded-lg border bg-muted/40 p-3 sm:p-4">
        <h3 id="numpy-test" className="text-lg font-semibold">Practical assessment · 20 marks</h3>
        <p className="text-sm text-muted-foreground">Write and run your code, then show the output and your reasoning.</p>
        <ol className="list-decimal space-y-3 pl-5">
          {assessment.map((question) => (
            <li key={question} className="rounded-lg border bg-card p-3">
              <span className="mr-2 rounded-full bg-muted px-2 py-1 text-xs font-semibold">5 marks</span>
              {question}
            </li>
          ))}
        </ol>
      </section>
    </section>
  );
}
