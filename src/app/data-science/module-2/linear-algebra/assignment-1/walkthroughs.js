import { flow, grid, plot, stages, step, table, vector } from "../answer-diagrams.js";

const A = [[1, 2, 0], [0, 1, 1], [0, 0, 1]];
const B = [[1, 0, 0], [1, 1, 0], [0, 0, 1]];
const AB = [[3, 2, 0], [1, 1, 1], [0, 0, 1]];
const BA = [[1, 2, 0], [1, 3, 1], [0, 0, 1]];
const transposedProduct = [[3, 1, 0], [2, 1, 0], [0, 1, 1]];
const identity = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
const inverseA = [[1, -2, 2], [0, 1, -1], [0, 0, 1]];
const observations = [[1, 2], [2, 3], [3, 6]];

const sampleCurve = (coefficient) => Array.from({ length: 25 }, (_, index) => {
  const x = 0.25 + index * 0.12;
  return [x, 1 + x + coefficient * (x - 1) * (x - 2)];
});

const userShares = (active, inactive) => ({ bars: [["Active users", active], ["Inactive users", inactive]] });
const retainedEnergy = [["Rank 1", 64], ["Rank 2", 89], ["Rank 3", 98]];

export const walkthroughs = {
  "1a": stages(
    step("See where 1 + 2 comes from", "(AB)₁₁ = (1 × 1) + (2 × 1) + (0 × 0) = 3",
      grid(table("First row of A", A, [0, 1, 2]), table("First column of B", B, [0, 3, 6])),
      "Pair each highlighted entry with the entry in the same position. Multiply the pairs, then add."),
    step("Read the full AB", "Column 1 is A’s first column plus its second column",
      grid(table("AB", AB, [0, 3, 6])),
      "Columns 2 and 3 are copied directly from A."),
    step("Reverse the factors", "AB ≠ BA",
      grid(table("AB", AB, [0, 4]), table("BA", BA, [0, 4])),
      "The highlighted entries differ. Reversing the factors changes which rows and columns combine."),
    step("Transpose and compare", "(AB)ᵀ = BᵀAᵀ",
      grid(table("(AB)ᵀ", transposedProduct, [0, 1, 2]), table("BᵀAᵀ", transposedProduct, [0, 1, 2])),
      "AB’s first column (3, 1, 0) becomes the first row. In BᵀAᵀ the same row comes from adding rows 1 and 2 of Aᵀ."),
  ),
  "1b": stages(
    step("Start with [A | I]", "Use the same row operation on both blocks",
      grid(table("Left block A", A), table("Right block I", identity))),
    step("Subtract row 3 from row 2", "R₂ ← R₂ − R₃",
      grid(table("Left after row operation", [[1, 2, 0], [0, 1, 0], [0, 0, 1]], [3, 4, 5]),
        table("Right after row operation", [[1, 0, 0], [0, 1, -1], [0, 0, 1]], [3, 4, 5]))),
    step("Clear the 2 above the pivot", "R₁ ← R₁ − 2R₂  →  [I | A⁻¹]",
      grid(table("Left block I", identity, [0, 1, 2]), table("Right block A⁻¹", inverseA, [0, 1, 2]))),
    step("Solve and substitute", "x = (0, 2, 1)ᵀ",
      flow(["Right side b", "(4, 3, 1)"], ["Apply A⁻¹", "(0, 2, 1)"], ["Apply original A", "(4, 3, 1)"])),
  ),
  "2a": stages(
    step("Build the augmented system", "Each row is (1, x, x² | y)",
      grid(table("c₀ · c₁ · c₂ | right-hand side", [[1, 1, 1, 2], [1, 2, 4, 3], [1, 3, 9, 6]], [3, 7, 11])),
      "The rightmost entries come from the observed heights 2, 3 and 6."),
    step("Eliminate the first column", "R₂ ← R₂ − R₁ and R₃ ← R₃ − R₁",
      grid(table("After clearing c₀", [[1, 1, 1, 2], [0, 1, 3, 1], [0, 2, 8, 4]], [4, 8]))),
    step("Get one pivot per coefficient", "R₃ ← R₃ − 2R₂",
      grid(table("Triangular system", [[1, 1, 1, 2], [0, 1, 3, 1], [0, 0, 2, 2]], [0, 5, 10]))),
    step("Back-substitute", "(c₀, c₁, c₂) = (3, −2, 1)",
      flow(["Bottom row", "2c₂ = 2"], ["Middle row", "c₁ + 3 = 1"], ["Top row", "c₀ − 2 + 1 = 2"])),
    step("Check the curve", "y = x² − 2x + 3",
      { graph: { points: observations, curves: [sampleCurve(1)], caption: "The curve passes through (1, 2), (2, 3), and (3, 6)." } }),
  ),
  "2b": stages(
    step("Plot the conflicting points", "At x = 2 the data demand both y = 3 and y = 5",
      { graph: { points: [[1, 2], [2, 3], [2, 5]], caption: "Two points at x = 2 have different heights." } },
      "A quadratic function gives only one output for each input."),
    step("See the contradictory pivot", "R₃ ← R₃ − R₂ produces 0 = 2",
      grid(table("Only the augmented entry in the last row is nonzero", [[1, 1, 1, 2], [0, 1, 3, 1], [0, 0, 0, 2]], [11])),
      "The last row is impossible, so the system has no solution."),
    step("Replace the conflict with a duplicate", "The last row is 0 = 0",
      grid(table("Only two coefficient pivots remain", [[1, 1, 1, 2], [0, 1, 3, 1], [0, 0, 0, 0]], [0, 5])),
      "The c₂ column has no pivot. Another copy of (2, 3) imposes no additional constraint."),
    step("Compare three valid curves", "c₂ = t, c₁ = 1 − 3t, c₀ = 1 + 2t",
      { graph: { points: [[1, 2], [2, 3]], curves: [sampleCurve(0.5), sampleCurve(1), sampleCurve(1.5)],
        caption: "Three quadratics for t = 0.5, 1, and 1.5 all pass through the two required points." } }),
  ),
  "3a": stages(
    step("Expand and factor the determinant", "(λ − 1)(λ − 0.5) = 0",
      grid(table("P − λI", [["0.8 − λ", 0.3], [0.2, "0.7 − λ"]], [0, 3])),
      "The diagonal product gives λ² − 1.5λ + 0.56. Subtract 0.06 from the off-diagonal product."),
    step("Read the two directions", "λ = 1 → (3, 2) · λ = 0.5 → (1, −1)",
      plot(vector("v₁", [3, 2]), vector("v₂", [1, -1])),
      "The first direction is unchanged. One step halves the second direction."),
    step("Build and verify the factors", "P = SDS⁻¹",
      grid(table("S", [[3, 1], [2, -1]]), table("D", [[1, 0], [0, 0.5]], [0, 3]),
        table("S⁻¹", [[0.2, 0.2], [0.4, -0.6]])),
      "Keep each eigenvalue in the diagonal position matching its column in S."),
  ),
  "3b": stages(
    step("Start with all users active", "x₀ = (1, 0)ᵀ", userShares(100, 0)),
    step("Apply P for day 1", "x₁ = (0.8, 0.2)ᵀ", userShares(80, 20),
      "Only the active column contributes at the start."),
    step("Apply P again for day 2", "x₂ = (0.7, 0.3)ᵀ", userShares(70, 30),
      "Active share = 0.8 × 0.8 + 0.3 × 0.2. Inactive share = 0.2 × 0.8 + 0.7 × 0.2."),
    step("Check the steady state", "Px = x at (0.6, 0.4)ᵀ", userShares(60, 40),
      "At equilibrium the flow out of active users is 0.2 × 0.6 = 0.12, equal to the flow back from inactive users, 0.3 × 0.4 = 0.12."),
  ),
  "4a": {
    extent: 2.5,
    ...stages(
      step("Normalize the first column", "q₁ = (1, 1, 1)/√3",
        flow(["First column", "(1, 1, 1)"], ["Length", "√3"], ["Normalize", "Divide by √3"])),
      step("Break a₂ into two components", "a₂ = (1, 1, 1) + (0, 1, −1)",
        plot(vector("Projection", [Math.sqrt(3), 0]), vector("a₂", [Math.sqrt(3), Math.sqrt(2)]),
          vector("Perpendicular remainder", [Math.sqrt(3), Math.sqrt(2)], [Math.sqrt(3), 0])),
        "The plot uses orthonormal coordinates in the plane of the two columns. The horizontal length is √3 and the vertical length is √2."),
      step("Normalize the remainder", "q₂ = (0, 1, −1)/√2",
        flow(["Remainder", "(0, 1, −1)"], ["Length", "√2"], ["Verify dot product", "(0 + 1 − 1)/√6 = 0"])),
    ),
  },
  "4b": {
    extent: 3,
    ...stages(
      step("Read the coordinates in Q", "R = [[√3, √3], [0, √2]]",
        grid(table("Q", [["1/√3", 0], ["1/√3", "1/√2"], ["1/√3", "−1/√2"]]),
          table("R = QᵀA", [["√3", "√3"], [0, "√2"]], [2])),
        "The zero means a₁ has no component in the q₂ direction."),
      step("Project onto the column space", "p = (1, 1, 1) and b − p = (2, −1, −1)",
        plot(vector("Projection p", [Math.sqrt(3), 0]), vector("Original b", [Math.sqrt(3), Math.sqrt(6)]),
          vector("Residual", [Math.sqrt(3), Math.sqrt(6)], [Math.sqrt(3), 0])),
        "This cross-section uses q₁ horizontally and the unit residual direction vertically. The q₂ coefficient of b is zero."),
      step("Verify the right angle", "(b − p) · a₁ = 0 and (b − p) · a₂ = 0",
        flow(["First column", "2 − 1 − 1 = 0"], ["Second column", "2 − 2 + 0 = 0"], ["Conclusion", "p is the closest point"])),
    ),
  },
  "5a": stages(
    step("Square and add the singular values", "64 + 25 + 9 + 1 + 1 = 100",
      grid(table("Singular value → squared contribution", [[8, 64], [5, 25], [3, 9], [1, 1], [1, 1]])),
      "The Frobenius norm is the square root of the total, so it equals 10."),
    step("Compare cumulative energy", "The first three ranks keep 64%, 89%, and 98%",
      { bars: retainedEnergy },
      "Each new rank adds the next squared singular value to the running total."),
  ),
  "5b": stages(
    step("Find the first rank above the target", "Rank 2: 89% < 95% · Rank 3: 98% ≥ 95%",
      { bars: retainedEnergy }),
    step("Count the three factors", "300 + 3 + 600 = 903",
      flow(["U₃", "100 × 3 = 300"], ["Singular values", "3"], ["V₃", "200 × 3 = 600"])),
    step("Compare storage counts", "903/20,000 × 100 = 4.515%",
      { bars: [["Original value count", 100], ["Rank-3 value count", 4.515]] }),
  ),
  "6a": stages(
    step("Find the repeated eigenspace", "All three rows say x + y + z = 0",
      grid(table("A − I", [[1, 1, 1], [1, 1, 1], [1, 1, 1]], [0, 1, 2])),
      "Two free coordinates give two independent directions for λ = 1."),
    step("Find the remaining eigenvalue", "Trace = 6 → λ₃ = 6 − 1 − 1 = 4",
      grid(table("Two zero-sum vectors and the all-ones vector", [[1, 1, 1], [-1, 0, 1], [0, -1, 1]], [2, 5, 8])),
      "The highlighted column has all entries equal. Each row of A sends it to 4."),
    step("Check for an eigenbasis", "det(P) = 3 ≠ 0",
      flow(["First direction", "(1, −1, 0)"], ["Second direction", "(1, 0, −1)"], ["Third direction", "(1, 1, 1)"]),
      "Three independent columns give an eigenbasis, so A is diagonalizable."),
  ),
  "6b": stages(
    step("Multiply with multiplicity", "det(A) = 1 × 1 × 4 = 4",
      grid(table("Eigenvalues of A", [[1, 1, 4]], [0, 1, 2]))),
    step("Take reciprocals", "Eigenvalues of A⁻¹: 1, 1, 1/4",
      grid(table("Original row, then inverse row", [[1, 1, 4], [1, 1, "1/4"]], [3, 4, 5]))),
    step("Square and subtract two", "Eigenvalues of A² − 2I: −1, −1, 14",
      grid(table("Original row, then transformed row", [[1, 1, 4], [-1, -1, 14]], [3, 4, 5])),
      "The eigenvectors stay the same. Apply λ² − 2 to each eigenvalue."),
  ),
};
