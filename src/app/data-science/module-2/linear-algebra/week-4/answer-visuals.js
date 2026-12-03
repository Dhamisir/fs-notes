import { stages, step, flow, grid, table, plot, vector, line } from "../answer-diagrams.js";

export const answerVisuals = {
  "homogeneous-systems": stages(
    step("Read the constants", "b = (0, 3) → non-homogeneous", grid(table("[A | b] · highlighted constants", [[1, 1, 0], [2, -1, 3]], [2, 5]))),
    step("Try the zero vector", "(0, 0) fails the second equation", flow(["Actual output", "(0, 0)"], ["Required output", "(0, 3)"])),
  ),
  "trivial-and-nontrivial": stages(
    step("Trivial point", "(0, 0) solves x + 2y = 0", plot(line("Solution line", [-4, 2], [4, -2]), vector("Trivial solution", [0, 0], [0, 0]))),
    step("Non-trivial point", "(−2, 1) also solves it", plot(line("Same solution line", [-4, 2], [4, -2]), vector("Non-trivial solution", [-2, 1], [-2, 1])),
      "Both points lie on the same line and give a right-hand side of zero."),
  ),
  "solving-homogeneous": stages(
    step("Eliminate the repeated coefficients", "R₂ ← R₂ − 2R₁ gives z = 0", grid(table("After elimination", [[1, 1, -1, 0], [0, 0, 1, 0]], [0, 6]))),
    step("Name the free variable", "Solution = t(−1, 1, 0)", flow(["Fixed", "z = 0"], ["Free", "y = t"], ["Back-substitute", "x = −t"])),
  ),
  "homogeneous-geometry": stages(
    step("Choose two inputs freely", "x = −s − t", flow(["Choose y", "s"], ["Choose z", "t"], ["Determine x", "−s − t"])),
    step("Build the plane", "Two independent directions give a plane through zero", grid(
      table("Direction for s", [[-1, 1, 0]]), table("Direction for t", [[-1, 0, 1]]),
    )),
  ),
  "homogeneous-applications": stages(
    step("Balance flows at the junction", "12 + 8 − q = 0", flow(["Road 1 in", "12"], ["Road 2 in", "8"], ["Road 3 out", "q"])),
    step("Compute outflow", "q = 20 cars per minute", flow(["Total in", "12 + 8 = 20"], ["Required out", "20"], ["Net change", "0"])),
  ),
  "equivalent-systems": stages(
    step("Scale the equation", "Divide both sides by 2", flow(["Before", "2x + 2y = 4"], ["After", "x + y = 2"])),
    step("Compare their geometry", "Both equations draw the same line", plot(line("Shared line", [-2, 4], [4, -2]))),
  ),
  "elementary-row-operations": stages(
    step("Apply the row replacement", "R₂ − 3R₁ = [0, 1 | 1]", grid(
      table("R₂, 3R₁, then the difference", [[3, 7, 13], [3, 6, 12], [0, 1, 1]], [6, 7, 8]),
    )),
    step("Undo the operation", "Add 3R₁ back to recover R₂", grid(
      table("New R₂, 3R₁, then restored R₂", [[0, 1, 1], [3, 6, 12], [3, 7, 13]], [6, 7, 8]),
    )),
  ),
  preconditioning: stages(
    step("Apply the singular multiplier", "The y = 3 constraint disappears", grid(
      table("Original [A | b]", [[1, 0, 2], [0, 1, 3]]), table("After multiplication", [[1, 0, 2], [0, 0, 0]], [3, 4, 5]),
    )),
    step("Find a false solution", "(2, 0) passes only the new system", plot(
      line("New solution line x = 2", [2, -4], [2, 4]), vector("Original solution", [2, 3], [2, 3]), vector("Newly admitted point", [2, 0], [2, 0]),
    )),
  ),
  "nonhomogeneous-systems": stages(
    step("Add to cancel y", "2x = 6 → x = 3", grid(table("First row, second row, then their sum", [[1, 1, 5], [1, -1, 1], [2, 0, 6]], [6, 7, 8]))),
    step("Locate the unique intersection", "(x, y) = (3, 2)", plot(
      line("x + y = 5", [1, 4], [4, 1]), line("x − y = 1", [-3, -4], [4, 3]), vector("Solution", [3, 2], [3, 2]),
    )),
  ),
  "particular-plus-homogeneous": stages(
    step("Choose a starting point", "xₚ = (3, 0)", flow(["Choose", "y = 0"], ["Solve", "x = 3"], ["Starting point", "(3, 0)"])),
    step("Move along the null direction", "The solution set is (3, 0) + t(1, 1)", plot(
      line("Solution line x − y = 3", [-1, -4], [4, 1]), vector("Particular point", [3, 0], [3, 0]), vector("Null-space move", [4, 1], [3, 0]),
    )),
  ),
  "shifted-null-space": stages(
    step("See the original null space", "x + y = 0 passes through (0, 0)", plot(line("Null-space line", [-4, 4], [4, -4]))),
    step("Shift to the particular point", "(4, 0) + t(−1, 1)", plot(
      line("Null-space line", [-4, 4], [4, -4]), line("Shifted line", [0, 4], [4, 0]), vector("Particular point", [4, 0], [4, 0]),
    ), "The shifted line keeps the direction but does not include the origin."),
  ),
  "general-solutions": stages(
    step("Eliminate y", "x + 2z = 3 → x = 3 − 2t", grid(table("Original first row and the row difference", [[1, 1, 1, 4], [1, 0, 2, 3]], [5]))),
    step("Back-substitute", "y = 1 + t", flow(["Set z", "t"], ["Substitute x", "3 − 2t"], ["Solve for y", "4 − (3 − 2t) − t"])),
    step("Separate the vector parts", "(3, 1, 0) + t(−2, 1, 1)", grid(table("Particular point", [[3, 1, 0]]), table("Homogeneous direction", [[-2, 1, 1]]))),
  ),
  rank: stages(
    step("Clear column 1", "Rows 2 and 3 become identical", grid(table("After eliminating below the first pivot", [[1, 2, 0], [0, 0, 1], [0, 0, 1]], [5, 8]))),
    step("Count pivots", "Rank = 2", grid(table("Pivot positions", [[1, 2, 0], [0, 0, 1], [0, 0, 0]], [0, 5]))),
  ),
  nullity: stages(
    step("Find the free columns", "One pivot, two free variables → nullity 2", grid(table("Only x is a pivot", [[1, 1, 1]], [0]))),
    step("Give each free variable a direction", "(x, y, z) = s(−1, 1, 0) + t(−1, 0, 1)", grid(
      table("Direction for s", [[-1, 1, 0]]), table("Direction for t", [[-1, 0, 1]]),
    )),
  ),
  "rank-nullity": stages(
    step("Use the column count", "7 − 4 = 3", flow(["Columns", "7"], ["Pivots", "4"], ["Free columns", "3"])),
    step("Interpret the result", "Nullity 3 gives infinitely many solutions of Ax = 0", flow(["Free parameters", "s, t, u"], ["Null-space dimension", "3"])),
  ),
  "machine-learning-applications": stages(
    step("Bound the rank", "Nullity ≥ 7 − 4 = 3", flow(["Feature columns", "7"], ["At most this many pivots", "4"], ["At least this many free", "3"])),
    step("See what regression cannot distinguish", "X(β + v) = Xβ if Xv = 0", flow(["Change coefficients by", "v"], ["Change in predictions", "Xv = 0"])),
  ),
  "exam-1": stages(
    step("Read the coefficients", "Both right-hand constants are zero", grid(table("Rows of [A | 0]", [[1, 1, 1, 0], [2, 2, 2, 0]], [3, 7]))),
    step("Eliminate and parameterize", "(x, y, z) = (−s − t, s, t)", grid(table("One pivot in column 1", [[1, 1, 1, 0], [0, 0, 0, 0]], [0]))),
    step("Compare two solutions", "Both choices satisfy the same homogeneous system", grid(
      table("s = t = 0 · trivial", [[0, 0, 0]]), table("s = 1, t = 0 · non-trivial", [[-1, 1, 0]]),
    )),
  ),
  "exam-2": stages(
    step("Set up [A | b]", "Keep the constants in the last column", grid(table("Original system", [[1, 2, -1, 1], [2, 4, 1, 5], [1, 2, 2, 4]], [3, 7, 11]))),
    step("Build echelon form", "The second and third rows match after the first elimination", grid(
      table("Then subtract R₂ from R₃", [[1, 2, -1, 1], [0, 0, 3, 3], [0, 0, 0, 0]], [6, 7]),
    )),
    step("Read the solution family", "(x, y, z) = (2 − 2t, t, 1)", flow(["Read z", "3z = 3"], ["Set y", "t"], ["Solve for x", "2 − 2t"])),
  ),
  "exam-3": stages(
    step("Find a starting point", "Set z = 0 to get (3, 1, 0)", flow(["From subtraction", "x + 2z = 3"], ["Set z to zero", "x = 3"], ["Back-substitute", "y = 1"])),
    step("Find the zero-output direction", "Setting z = t gives t(−2, 1, 1)", grid(table("Parameter direction", [[-2, 1, 1]]))),
    step("Combine and verify", "(3, 1, 0) + t(−2, 1, 1)", grid(table("Output of particular point", [[4], [7]]), table("Output of direction", [[0], [0]]))),
  ),
  "exam-4": stages(
    step("Row-reduce", "The last two rows first become identical", grid(table("After clearing column 1", [[1, 2, 0, 1], [0, 0, 1, 1], [0, 0, 1, 1]], [6, 10]))),
    step("Locate pivots", "Columns 1 and 3 → rank 2", grid(table("Echelon form", [[1, 2, 0, 1], [0, 0, 1, 1], [0, 0, 0, 0]], [0, 6]))),
    step("Count the free columns", "Rank + nullity = 2 + 2 = 4", flow(["Pivots", "1 and 3"], ["Free columns", "2 and 4"], ["Total columns", "4"])),
  ),
  "exam-5": stages(
    step("Compare solution lines", "Same direction, different starting points", plot(line("x + y = 0", [-4, 4], [4, -4]), line("x + y = 2", [-2, 4], [4, -2]))),
    step("See dependent features", "A duplicate contributes a relation instead of an extra direction", grid(table("Two equal feature columns", [[2, 2], [4, 4]], [1, 3]))),
    step("Interpret rank and nullity", "Two features with rank 1 have nullity 1", flow(["Independent directions", "1"], ["Independent relations", "1"], ["Coefficient change", "(1, −1) adds zero"])),
  ),
};
