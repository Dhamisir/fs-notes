import { flow, grid, plot, step, table, vector } from "../answer-diagrams.js";

export const explorations = {
  "eigenvalues-and-eigenvectors": {
    prompt: "Compare what the same matrix does to an eigenvector and to another input.",
    extent: 4,
    options: [
      step("Apply A to (1, 1)", "(1, 1) → (3, 3)", plot(vector("Output", [3, 3]), vector("Input", [1, 1])),
        "The arrows lie on the same line. The output is 3 times the input."),
      step("Apply A to (1, 0)", "(1, 0) → (2, 1)", plot(vector("Input", [1, 0]), vector("Output", [2, 1])),
        "The output leaves the horizontal line, so this input is not an eigenvector."),
      step("Apply A to (1, −1)", "(1, −1) → (1, −1)", plot(vector("Input and output", [1, -1])),
        "The direction and length are unchanged. This eigenvalue is 1."),
    ],
  },
  "characteristic-equation": {
    prompt: "Find which diagonal shift makes A − λI have a nonzero solution.",
    options: [
      step("Shift the diagonal", "(4 − λ)(3 − λ) − 2", grid(table("A − λI", [["4 − λ", 1], [2, "3 − λ"]], [0, 3])),
        "Only the diagonal entries change because the off-diagonal entries of I are zero."),
      step("Solve for λ", "λ² − 7λ + 10 = (λ − 5)(λ − 2)", flow(["Roots", "5 and 2"], ["Sum", "7"], ["Product", "10"]),
        "Either factor being zero makes the determinant zero."),
      step("Find the two directions", "λ = 5 → (1, 1)\nλ = 2 → (1, −2)", plot(vector("λ = 5", [1, 1]), vector("λ = 2", [1, -2])),
        "Each root gives a separate system. Solve one row to find the corresponding direction."),
    ],
  },
  "beyond-two-by-two": {
    prompt: "Compare a diagonal shortcut, a block shortcut, and a repeated eigenvalue.",
    options: [
      step("Read the triangular diagonal", "λ = 4, 4, 2", grid(table("T", [[4, 1, 0], [0, 4, 0], [0, 0, 2]], [0, 4, 8])),
        "The determinant of T − λI multiplies these shifted diagonal entries."),
      step("Read the diagonal blocks", "Roots from the 2 × 2 block: 5, 2. Last block: 6.", grid(table("Two square blocks", [[4, 1, 0], [2, 3, 0], [0, 0, 6]], [0, 1, 3, 4, 8])),
        "The characteristic determinant factors by the two blocks. Combine their eigenvalues."),
      step("Count the free variable", "For λ = 4: algebraic 2, geometric 1", grid(table("T − 4I", [[0, 1, 0], [0, 0, 0], [0, 0, -2]], [1, 8])),
        "The nonzero rows fix y and z at zero. Only x can vary."),
    ],
  },
  "eigenvalue-properties": {
    prompt: "Start with 2, 4, and 6 and track how each eigenvalue changes.",
    options: [
      step("Trace and determinant", "Trace = 12, determinant = 48", flow(["Sum", "2 + 4 + 6"], ["Product", "2 × 4 × 6"])),
      step("Inverse and square", "Invert or square each λ separately", grid(table("A, A⁻¹, A²", [[2, 4, 6], ["1/2", "1/4", "1/6"], [4, 16, 36]], [3, 4, 5, 6, 7, 8]))),
      step("Scale and shift", "3A scales by 3; A + 2I adds 2", grid(table("A, 3A, A + 2I", [[2, 4, 6], [6, 12, 18], [4, 6, 8]], [3, 4, 5, 6, 7, 8]))),
    ],
  },
  "redundancy-and-regularization": {
    prompt: "Compare an exactly lost direction, a small eigenvalue, and a diagonal shift.",
    options: [
      step("See the lost direction", "(−2, 1) → (0, 0)", grid(table("Second column = 2 × first column", [[1, 2], [2, 4]], [1, 3])),
        "Multiply the first column by −2 and add the second. The result is zero."),
      step("Invert a small value", "0.001 → 1/0.001 = 1,000", flow(["Small eigenvalue", "0.001"], ["Reciprocal", "1,000"]),
        "Inversion can strongly amplify changes along that direction."),
      step("Add 2I", "Eigenvalues (0, 5) become (2, 7)", grid(table("Original", [[1, 2], [2, 4]], [0, 3]), table("After shifting the diagonal", [[3, 2], [2, 6]], [0, 3])),
        "The diagonal shift makes the adjusted matrix invertible. It does not undo the original redundancy."),
    ],
  },
  "transformations-and-pca": {
    prompt: "Follow two feature columns from covariance to a one-dimensional PCA representation.",
    options: [
      step("Read the covariance", "Variances: 5 and 2. Covariance: 2.", grid(table("Σ · diagonal entries", [[5, 2], [2, 2]], [0, 3]))),
      step("Find the directions", "PC1: λ = 6. PC2: λ = 1.", plot(vector("PC1 direction", [2, 1]), vector("PC2 direction", [1, -2])),
        "Normalize the two perpendicular directions to unit length before projecting."),
      step("Choose what to keep", "Keep PC1 → about 85.7% of variance", flow(["Total variance", "6 + 1 = 7"], ["PC1 share", "6/7"], ["Dimensions", "2 → 1"])),
    ],
  },
  diagonalization: {
    prompt: "Match each eigenvector column with its diagonal entry, then square the matrix.",
    options: [
      step("Pair P with D", "Column 1 ↔ 5; column 2 ↔ 2", grid(table("P · first eigenvector", [[1, 1], [1, -2]], [0, 2]), table("D · first eigenvalue", [[5, 0], [0, 2]], [0])),
        "Changing the eigenvector order requires changing the diagonal order too."),
      step("Square the diagonal", "D² = diag(25, 4)", grid(table("D²", [[25, 0], [0, 4]], [0, 3])),
        "The inner P⁻¹P cancels when you multiply A by itself."),
      step("Convert back", "A² = [[18, 7], [14, 11]]", grid(table("PD²P⁻¹", [[18, 7], [14, 11]]))),
    ],
  },
};
