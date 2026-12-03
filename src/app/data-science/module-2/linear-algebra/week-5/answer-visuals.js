import { flow, grid, plot, stages, step, table, vector } from "../answer-diagrams.js";

const pairs = stages(
  step("Form the determinant", "(3 − λ)² − 1 = λ² − 6λ + 8", grid(table("Shift both diagonal positions", [["3 − λ", 1], [1, "3 − λ"]], [0, 3]))),
  step("Factor and solve", "(λ − 4)(λ − 2) = 0", flow(["First root", "4"], ["Second root", "2"])),
  step("Match the directions", "4 ↔ (1, 1); 2 ↔ (1, −1)", plot(vector("λ = 4", [1, 1]), vector("λ = 2", [1, -1]))),
);

const repeated = stages(
  step("Read the diagonal", "3, 3, 5 → the root 3 appears twice", grid(table("Triangular T", [[3, 1, 0], [0, 3, 0], [0, 0, 5]], [0, 4, 8]))),
  step("Count free variables", "Geometric multiplicity of 3 = 1", grid(table("T − 3I fixes y and z", [[0, 1, 0], [0, 0, 0], [0, 0, 2]], [1, 8])),
    "Only x is free."),
);

const shift = stages(
  step("Check the original", "det(A) = 0; eigenvalues 0 and 5", grid(table("A", [[1, 2], [2, 4]], [0, 3]))),
  step("Shift both eigenvalues", "0 + 2 = 2 and 5 + 2 = 7", grid(table("A + 2I", [[3, 2], [2, 6]], [0, 3])),
    "The adjusted matrix has no zero eigenvalue, so its inverse exists."),
);

export const answerVisuals = {
  "eigenvalues-and-eigenvectors": stages(
    step("Calculate the entries", "2 × 1 + 1 × (−1) = 1\n1 × 1 + 2 × (−1) = −1", grid(table("A", [[2, 1], [1, 2]]), table("v", [[1], [-1]]))),
    step("Compare input and output", "Av = 1v", plot(vector("Input and output", [1, -1])), "The arrow is unchanged, so its eigenvalue is 1."),
  ),
  "characteristic-equation": pairs,
  "beyond-two-by-two": repeated,
  "eigenvalue-properties": stages(
    step("Find the invariants", "Trace = 8 and determinant = 15", flow(["Sum", "3 + 5 = 8"], ["Product", "3 × 5 = 15"])),
    step("Apply each rule", "Square, double, or add 2 to each λ", grid(table("A², 2A, then A + 2I", [[9, 25], [6, 10], [5, 7]]))),
  ),
  "redundancy-and-regularization": shift,
  "transformations-and-pca": stages(
    step("Add the variances", "Total variance = 8 + 2 = 10", flow(["PC1 variance", "8"], ["PC2 variance", "2"], ["Total", "10"])),
    step("Keep the larger component", "PC1 retains 80%; PC2 accounts for 20%", flow(["PC1 share", "8/10 = 80%"], ["PC2 share", "2/10 = 20%"], ["Keep PC1 only", "2 dimensions → 1"])),
  ),
  diagonalization: stages(
    step("Construct P and D", "Columns (1, 1) and (1, −1) match 4 and 2", grid(table("P", [[1, 1], [1, -1]]), table("D", [[4, 0], [0, 2]], [0, 3]))),
    step("Square and reconstruct", "A² = [[10, 6], [6, 10]]", grid(table("D²", [[16, 0], [0, 4]], [0, 3]), table("PD²P⁻¹", [[10, 6], [6, 10]]))),
  ),
  "exam-1": pairs,
  "exam-2": stages(
    ...repeated.options,
    step("Invert each eigenvalue", "T⁻¹ has eigenvalues 1/3, 1/3, 1/5", grid(table("Before inversion", [[3, 3, 5]]), table("After inversion", [["1/3", "1/3", "1/5"]]))),
  ),
  "exam-3": shift,
  "exam-4": stages(
    step("Use the covariance matrix", "(5 − λ)(2 − λ) − 4 = (λ − 6)(λ − 1)", grid(table("Σ − λI", [["5 − λ", 2], [2, "2 − λ"]], [0, 3]))),
    step("Normalize PC1", "(2, 1) / √5", plot(vector("Eigenvector", [2, 1]), vector("Unit direction", [2 / Math.sqrt(5), 1 / Math.sqrt(5)])),
      "Both arrows point the same way. The shorter one has length 1."),
    step("Find retained variance", "6/(6 + 1) ≈ 85.7%", flow(["PC1", "6"], ["Total variance", "7"], ["Retained", "85.7%"])),
  ),
  "exam-5": stages(
    step("Put the eigenpairs in order", "P columns correspond to diagonal entries 5 and 2", grid(table("P", [[1, 1], [1, -2]]), table("D", [[5, 0], [0, 2]], [0, 3]))),
    step("Invert P and square D", "P⁻¹ = (1/3)[[2, 1], [1, −1]]", grid(table("3P⁻¹", [[2, 1], [1, -1]]), table("D²", [[25, 0], [0, 4]], [0, 3]))),
    step("Reconstruct A²", "A² = [[18, 7], [14, 11]]", grid(table("PD²", [[25, 4], [25, -8]]), table("PD²P⁻¹", [[18, 7], [14, 11]]))),
  ),
};
