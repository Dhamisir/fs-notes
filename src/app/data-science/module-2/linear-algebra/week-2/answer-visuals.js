import { stages, step, flow, grid, table, plot, vector } from "../answer-diagrams.js";

const C = [[4, 1], [6, 9], [3, 7]];
const identity = [[1, 0], [0, 1]];

export const answerVisuals = {
  "matrix-fundamentals": stages(
    step("Count rows and columns", "3 × 2 gives 6 entries", grid(table("C · 3 rows · 2 columns", C))),
    step("Find row 3, column 2", "c₃₂ = 7", grid(table("C · selected entry", C, [5]))),
  ),
  "matrix-types": stages(
    step("Check the diagonal", "Square, diagonal, identity, and both triangular types", grid(table("I · diagonal entries", identity, [0, 3]))),
    step("Transpose and compare", "Symmetric, but not skew-symmetric", grid(table("Iᵀ", identity), table("−I", [[-1, 0], [0, -1]]))),
  ),
  "matrix-arithmetic": stages(
    step("Scale A", "−2A = [[−4, 6], [−8, −10]]", grid(
      table("A", [[2, -3], [4, 5]], [1]), table("Multiply every entry by −2", [[-4, 6], [-8, -10]], [1]),
    )),
    step("Add B", "−2A + B = [[−3, 9], [−3, −3]]", grid(
      table("B", [[1, 3], [5, 7]], [1]), table("Sum · 6 + 3 in the highlighted slot", [[-3, 9], [-3, -3]], [1]),
    )),
  ),
  "matrix-multiplication": stages(
    step("Follow row 1", "First row of AB = [4, 6]", grid(
      table("A · row 1", [[1, 2], [3, 4]], [0, 1]), table("B · columns", [[2, 0], [1, 3]]),
    )),
    step("Follow row 2", "AB = [[4, 6], [10, 12]]", grid(
      table("A · row 2", [[1, 2], [3, 4]], [2, 3]), table("AB · row 2", [[4, 6], [10, 12]], [2, 3]),
    )),
    step("Check dimensions", "XY is 3 × 5. YX is undefined.", flow(["XY · inner pair", "2 = 2"], ["YX · inner pair", "5 ≠ 3"])),
  ),
  transpose: stages(
    step("Turn columns into rows", "Aᵀ is 3 × 2", grid(
      table("A · column 2", [[2, 4, 6], [1, 3, 5]], [1, 4]), table("Aᵀ · row 2", [[2, 1], [4, 3], [6, 5]], [2, 3]),
    )),
    step("Transpose a product", "(AB)ᵀ = BᵀAᵀ", flow(["Before", "A then B"], ["Transpose and reverse", "Bᵀ then Aᵀ"])),
  ),
  determinants: stages(
    step("Follow the nonzero entry", "The first column is (1, 0, 0)", grid(
      table("A · first column", [[1, 2, 3], [0, 4, 5], [0, 0, 2]], [0, 3, 6]),
      table("Minor of the entry 1", [[4, 5], [0, 2]]),
    )),
    step("Multiply by the minor", "det(A) = 1 × 8 = 8", flow(["Minor", "4 × 2 − 5 × 0"], ["Minor determinant", "8"], ["First term", "1 × 8"])),
  ),
  "singular-matrices": stages(
    step("Test the given matrix", "det(A) = 0 → singular", grid(table("The diagonal products both equal 4", [[2, 4], [1, 2]], [0, 3]))),
    step("Test −7", "A negative determinant can still be nonzero", flow(["Determinant", "−7"], ["Zero test", "−7 ≠ 0"], ["Inverse", "Exists"])),
  ),
  "matrix-inverse": stages(
    step("Check the determinant", "det(A) = 3 × 4 − 2 × 1 = 10", grid(table("Original A", [[3, 2], [1, 4]], [0, 3]))),
    step("Swap and negate", "The diagonal swaps and the other signs flip", grid(table("After the swap and sign changes", [[4, -2], [-1, 3]], [0, 3]))),
    step("Divide each cell by 10", "Read the inverse entry by entry", grid(table("A⁻¹", [["4/10", "−2/10"], ["−1/10", "3/10"]]))),
  ),
  "matrix-powers": stages(
    step("Find the top-right entry", "1 × 3 + 3 × 1 = 6", grid(
      table("A · top row", [[1, 3], [0, 1]], [0, 1]), table("A · right column", [[1, 3], [0, 1]], [1, 3]),
    )),
    step("Assemble the result", "A² = [[1, 6], [0, 1]]", grid(table("A × A", [[1, 6], [0, 1]], [1]))),
  ),
  "geometric-transformations": {
    extent: 8,
    ...stages(
      step("Compute each coordinate", "The new point is (6, 8)", flow(["New x", "3 × 2 + 0 × 4 = 6"], ["New y", "0 × 2 + 2 × 4 = 8"])),
      step("Compare the points", "x triples; y doubles", plot(vector("Original", [2, 4]), vector("Scaled", [6, 8]))),
    ),
  },
  "exam-1": stages(
    step("Count the cells", "3 rows × 3 columns = 9 entries", grid(table("A", [[2, 0, 0], [0, 3, 0], [0, 0, 5]]))),
    step("Locate a₂₂", "Row 2, column 2 gives 3", grid(table("A · selected cell", [[2, 0, 0], [0, 3, 0], [0, 0, 5]], [4]))),
    step("Compare diagonal patterns", "A is diagonal and symmetric, and both triangular types", grid(
      table("A · diagonal 2, 3, 5", [[2, 0, 0], [0, 3, 0], [0, 0, 5]], [0, 4, 8]),
      table("Identity · diagonal 1, 1, 1", [[1, 0, 0], [0, 1, 0], [0, 0, 1]], [0, 4, 8]),
    ), "The highlighted diagonals differ, so A is not the identity."),
  ),
  "exam-2": stages(
    step("Scale and subtract", "2A − B = [[0, 3], [−1, 6]]", grid(
      table("2A", [[2, 4], [0, 6]], [1]), table("B", [[2, 1], [1, 0]], [1]), table("Difference", [[0, 3], [-1, 6]], [1]),
    )),
    step("Multiply row by column", "AB = [[4, 1], [3, 0]]", grid(
      table("A · first row", [[1, 2], [0, 3]], [0, 1]), table("B · first column", [[2, 1], [1, 0]], [0, 2]),
      table("AB · corresponding entry", [[4, 1], [3, 0]], [0]),
    )),
  ),
  "exam-3": stages(
    step("Transpose", "Aᵀ = [[2, 3], [1, 2]]", grid(table("A · first column", [[2, 1], [3, 2]], [0, 2]), table("Aᵀ · first row", [[2, 3], [1, 2]], [0, 1]))),
    step("Check invertibility", "det(A) = 1 → nonsingular", flow(["Main product", "2 × 2 = 4"], ["Other product", "1 × 3 = 3"], ["Difference", "4 − 3 = 1"])),
    step("Build the inverse", "Divide by 1 after the sign changes", grid(table("A⁻¹", [[2, -1], [-3, 2]], [1, 2]))),
  ),
  "exam-4": stages(
    step("Expand across row 1", "The signed terms are +20, −4, and 0", grid(table("First row supplies the multipliers", [[2, 1, 0], [1, 3, 1], [0, 2, 4]], [0, 1, 2]))),
    step("Add and transpose", "det(Aᵀ) = det(A) = 16", flow(["Signed terms", "20 − 4 + 0"], ["det(A)", "16"], ["det(Aᵀ)", "16"])),
  ),
  "exam-5": stages(
    step("Square the matrix", "A² = [[1, 4], [0, 1]]", grid(table("A", [[1, 2], [0, 1]], [1]), table("A × A", [[1, 4], [0, 1]], [1]))),
    step("Apply the scaling matrix", "The point (2, 1) moves to (4, 3)", plot(vector("Original", [2, 1]), vector("Scaled", [4, 3])),
      "The x-coordinate doubles and the y-coordinate triples."),
  ),
};
