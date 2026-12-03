import { stages, step, flow, grid, table, plot, vector, line } from "../answer-diagrams.js";

export const answerVisuals = {
  "matrix-form": stages(
    step("Separate inputs", "Read coefficients in x, y order", grid(
      table("A", [[2, -1], [0, 1]], [2]), table("Unknowns", [["x"], ["y"]]), table("b", [[4], [2]]),
    ), "The missing x term in y = 2 contributes a zero."),
    step("Attach constants", "The last column stores b", grid(table("[A | b]", [[2, -1, 4], [0, 1, 2]], [2, 5]))),
  ),
  "geometry-of-solutions": stages(
    step("Compare the equations", "Dividing the second equation by 2 gives the first", flow(["Second line", "2x − 2y = 4"], ["Divide by 2", "x − y = 2"])),
    step("See the shared points", "The lines coincide, so there are infinitely many solutions", plot(
      line("Both equations", [-2, -4], [4, 2]), vector("Point 1", [2, 0], [2, 0]), vector("Point 2", [3, 1], [3, 1]),
    )),
  ),
  "row-operations": stages(
    step("Scale the source row", "3R₁ = [3, 6 | 15]", grid(table("R₁", [[1, 2, 5]]), table("3R₁", [[3, 6, 15]]))),
    step("Subtract matching cells", "R₂ − 3R₁ = [0, 1 | 1]", grid(table("R₂, 3R₁, then the difference", [[3, 7, 16], [3, 6, 15], [0, 1, 1]], [6, 7, 8]))),
  ),
  "gaussian-elimination": stages(
    step("Eliminate x in row 2", "R₂ ← R₂ − 2R₁", grid(
      table("Before", [[1, 2, 5], [2, 5, 12]], [3]), table("After", [[1, 2, 5], [0, 1, 2]], [3, 5]),
    )),
    step("Back-substitute", "(x, y) = (1, 2)", flow(["Read y", "y = 2"], ["Use row 1", "x + 4 = 5"], ["Check row 2", "2 + 10 = 12"])),
  ),
  "rank-and-consistency": stages(
    step("Count pivots", "rank(A) = rank([A | b]) = 1", grid(table("One pivot; the final row is zero", [[1, -1, 4], [0, 0, 0]], [0]))),
    step("Choose the free entry", "Infinitely many solutions", flow(["Set y", "t"], ["Use x − y = 4", "x = 4 + t"], ["Solution", "(4 + t, t)"])),
  ),
  "gauss-jordan": stages(
    step("Make the second pivot 1", "R₂ ← R₂ ÷ 2", grid(table("Normalized second row", [[1, 3, 8], [0, 1, 2]], [4, 5]))),
    step("Clear above the pivot", "x = 2, y = 2", grid(table("R₁ ← R₁ − 3R₂", [[1, 0, 2], [0, 1, 2]], [1, 2, 5]))),
  ),
  "inverse-by-elimination": stages(
    step("Place the identity on the right", "Start with [A | I]", grid(table("Augmented blocks", [[1, 2, 1, 0], [0, 1, 0, 1]], [2, 3, 6, 7]))),
    step("Clear above the second pivot", "R₁ ← R₁ − 2R₂ gives [I | A⁻¹]", grid(table("Read the highlighted right block", [[1, 0, 1, -2], [0, 1, 0, 1]], [2, 3, 6, 7]))),
  ),
  "system-sizes": stages(
    step("Compare the counts", "5 > 3 → overdetermined", flow(["Equation count", "5"], ["Unknown count", "3"])),
    step("Check whether a solution exists", "The counts alone don’t settle consistency", flow(["Equal ranks", "Consistent"], ["Different ranks", "Inconsistent"])),
  ),
  "homogeneous-systems": stages(
    step("Identify the direction", "Null(A) = {t(1, −2) : t is real}", plot(line("2x + y = 0", [-2, 4], [2, -4]))),
    step("Check a nonzero point", "(1, −2) is in the null space", plot(
      line("Null line", [-2, 4], [2, -4]), vector("t = 1", [1, -2], [1, -2]),
    ), "The point gives 2(1) − 2 = 0."),
  ),
  "partial-pivoting": stages(
    step("Compare magnitudes", "|−4| = 4 is the largest", grid(table("Candidates, then absolute values", [[0.01, -4, 2], [0.01, 4, 2]], [1, 4]))),
    step("Swap in the signed value", "Use −4 as the pivot", grid(table("After swapping the first two rows", [[-4], [0.01], [2]], [0]))),
  ),
  "lu-decomposition": stages(
    step("Eliminate", "Multiplier = 3/1 = 3", grid(table("A", [[1, 2], [3, 7]], [2]), table("U", [[1, 2], [0, 1]], [2]))),
    step("Store and verify", "LU = [[1, 2], [3, 7]]", grid(table("L · multiplier 3", [[1, 0], [3, 1]], [2]), table("U", [[1, 2], [0, 1]]), table("LU", [[1, 2], [3, 7]]))),
  ),
  "linear-regression": {
    extent: 5,
    ...stages(
      step("Eliminate the intercept", "2β₁ = 2 → β₁ = 1", grid(table("Subtract the first row from the second", [[2, 2, 6], [0, 2, 2]], [4, 5]))),
      step("Find the intercept and predict", "ŷ = 2 + t gives ŷ = 5 at t = 3", plot(
        line("Fitted line", [-2, 0], [3, 5]), vector("Prediction", [3, 5], [3, 5]),
      ), "The plot’s horizontal axis is the input t; the vertical axis is the prediction."),
    ),
  },
  "computational-complexity": stages(
    step("Forward elimination", "Doubling n multiplies cubic growth by 8", flow(["Original", "n³"], ["Double n", "(2n)³"], ["Factor", "8"])),
    step("Back-substitution", "Doubling n multiplies quadratic growth by 4", flow(["Original", "n²"], ["Double n", "(2n)²"], ["Factor", "4"])),
  ),
  "machine-learning-applications": stages(
    step("Regression", "Solve for fit coefficients β", flow(["Predictors", "X"], ["Normal equation", "(XᵀX)β = Xᵀy"], ["Unknown", "β"])),
    step("PCA", "Solve for a nonzero direction v", flow(["Eigenvector relation", "Av = λv"], ["Move terms left", "(A − λI)v = 0"])),
  ),
  "exam-1": stages(
    step("Read the inputs", "Keep x, y, z in the same order", grid(
      table("A", [[1, 2, -1], [2, -1, 3], [-1, 3, 2]]), table("Unknowns", [["x"], ["y"], ["z"]]), table("b", [[4], [9], [-2]]),
    )),
    step("Join A and b", "The highlighted column contains the constants", grid(
      table("[A | b]", [[1, 2, -1, 4], [2, -1, 3, 9], [-1, 3, 2, -2]], [3, 7, 11]),
    )),
  ),
  "exam-2": stages(
    step("Set up", "Write one row for each equation", grid(table("[A | b]", [[1, 1, 1, 6], [2, 3, 1, 11], [1, 2, 3, 14]]))),
    step("Clear column 1", "R₂ ← R₂ − 2R₁ and R₃ ← R₃ − R₁", grid(table("After first elimination", [[1, 1, 1, 6], [0, 1, -1, -1], [0, 1, 2, 8]], [4, 8]))),
    step("Clear column 2", "R₃ ← R₃ − R₂", grid(table("Echelon form", [[1, 1, 1, 6], [0, 1, -1, -1], [0, 0, 3, 9]], [9, 10, 11]))),
    step("Work upward", "Solution = (1, 2, 3)", flow(["Bottom row", "3z = 9"], ["Middle row", "y − 3 = −1"], ["Top row", "x + 2 + 3 = 6"])),
  ),
  "exam-3": stages(
    step("Set b = 6", "Both ranks are 1 → infinitely many solutions", grid(table("After R₂ ← R₂ − 2R₁", [[1, 2, 3], [0, 0, 0]], [0, 5])),
      "The zero row adds no constraint, so y is free and x = 3 − 2y."),
    step("Set b = 9", "Augmented rank 2 > coefficient rank 1", grid(table("After the same row operation", [[1, 2, 3], [0, 0, 3]], [0, 5])), "The last row demands 0 = 3."),
  ),
  "exam-4": stages(
    step("Build L and U", "Use multiplier 4/2 = 2", grid(table("L · stores 2", [[1, 0], [2, 1]], [2]), table("U · stores the eliminated row", [[2, 1], [0, 1]], [2]))),
    step("Forward substitution", "Ly = b gives y = [5, 1]ᵀ", flow(["First row", "y₁ = 5"], ["Second row", "y₂ = 11 − 2(5) = 1"])),
    step("Back-substitution", "Ux = y gives x = [2, 1]ᵀ", flow(["Bottom row", "x₂ = 1"], ["Top row", "x₁ = (5 − 1)/2 = 2"])),
  ),
  "exam-5": stages(
    step("Choose the pivot", "Keep the sign of the selected entry", grid(table("Example candidates in one column", [[0.01], [-4], [2]], [1]))),
    step("Recognize the zero solution", "Ax = 0 always admits x = 0", flow(["Right-hand side", "0"], ["Always works", "x = 0"])),
    step("Compare the costs", "Elimination is cubic; back-substitution is quadratic", flow(["Forward elimination", "O(n³)"], ["Back-substitution", "O(n²)"])),
    step("Read the normal equation", "(XᵀX)β = Xᵀy solves for β", flow(["Unknown", "Fit coefficients"], ["Straight-line fit", "Intercept and slope"])),
  ),
};
