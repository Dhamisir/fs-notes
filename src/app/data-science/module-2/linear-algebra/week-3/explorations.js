const tile = (label, rows, active) => ({ label, rows, active });

export const explorations = {
  "matrix-form": {
    prompt: "Read the equations by row, then see where the constants go.",
    options: [
      {
        label: "Separate the blocks",
        matrices: [
          tile("A · coefficients", [[1, 2], [3, 0]], [2, 3]),
          tile("Unknowns", [["x"], ["y"]]),
          tile("b · constants", [[5], [9]]),
        ],
        result: "x + 2y = 5\n3x + 0y = 9",
        explanation: "The second equation has no y term, so its y coefficient is zero. Both rows still use the same column order.",
      },
      {
        label: "Join A and b",
        matrices: [tile("[A | b]", [[1, 2, 5], [3, 0, 9]], [2, 5])],
        result: "[1, 2 | 5]\n[3, 0 | 9]",
        explanation: "The highlighted entries form the right-hand column. Each row still represents one complete equation.",
      },
    ],
  },
  "geometry-of-solutions": {
    prompt: "Keep x + y = 3 and change the second equation. Look for points shared by both lines.",
    extent: 4,
    options: [
      {
        label: "Intersecting",
        vectors: [
          { label: "x + y = 3", from: [-1, 4], to: [4, -1], line: true },
          { label: "x − y = 1", from: [-3, -4], to: [4, 3], line: true },
        ],
        result: "One solution: (2, 1)",
        explanation: "This point is on both lines. It gives 2 + 1 = 3 and 2 − 1 = 1.",
      },
      {
        label: "Parallel",
        vectors: [
          { label: "x + y = 3", from: [-1, 4], to: [4, -1], line: true },
          { label: "x + y = 5", from: [1, 4], to: [4, 1], line: true },
        ],
        result: "No solution",
        explanation: "The lines have the same slope but different intercepts. They never meet.",
      },
      {
        label: "Coincident",
        vectors: [{ label: "Both equations", from: [-1, 4], to: [4, -1], line: true }],
        result: "Infinitely many solutions",
        explanation: "The second equation, 2x + 2y = 6, reduces to x + y = 3. Both equations describe the visible line.",
      },
    ],
  },
  "row-operations": {
    prompt: "Track the constant on the right. It changes with the rest of the row.",
    options: [
      {
        label: "Swap rows",
        matrices: [tile("[A | b]", [[1, 1, 3], [2, 4, 10]], [0, 1, 2])],
        result: "R₁ ↔ R₂",
        explanation: "Put the row with first entry 1 on top. Move its constant 3 with it.",
      },
      {
        label: "Subtract a multiple",
        matrices: [tile("[A | b]", [[1, 1, 3], [0, 2, 4]], [3, 4, 5])],
        result: "R₂ ← R₂ − 2R₁\n[2 − 2, 4 − 2 | 10 − 6]",
        explanation: "The new row says 2y = 4. The constant changes from 10 to 4.",
      },
      {
        label: "Scale the row",
        matrices: [tile("[A | b]", [[1, 1, 3], [0, 1, 2]], [3, 4, 5])],
        result: "R₂ ← (1/2)R₂\n[0, 1 | 2]",
        explanation: "Divide all three entries in the second row by 2. It now reads y = 2.",
      },
    ],
  },
  "gaussian-elimination": {
    prompt: "Follow the pivots down the matrix, then read the equations back up.",
    options: [
      {
        label: "Clear column 1",
        matrices: [tile("After the first pivot", [[1, 2, 1, 3], [0, 1, 1, 2], [0, 1, 3, 4]], [4, 8])],
        result: "R₂ ← R₂ − 2R₁\nR₃ ← R₃ − R₁",
        explanation: "Both entries below the first pivot are now zero. Move to the pivot in row 2.",
      },
      {
        label: "Clear column 2",
        matrices: [tile("Row-echelon form", [[1, 2, 1, 3], [0, 1, 1, 2], [0, 0, 2, 2]], [9, 11])],
        result: "R₃ ← R₃ − R₂\n[0, 1, 3 | 4] − [0, 1, 1 | 2] = [0, 0, 2 | 2]",
        explanation: "The last constant is 4 − 2 = 2. Read the bottom equation as 2z = 2.",
      },
      {
        label: "Work back up",
        matrices: [tile("Final values", [[0], [1], [1]])],
        result: "z = 1 → y = 2 − z = 1 → x = 3 − 2y − z = 0",
        explanation: "Each row gives one new unknown after you substitute the values from the rows below.",
      },
    ],
  },
  "rank-and-consistency": {
    prompt: "Keep the same coefficient rows and change the second right-hand constant.",
    options: [
      {
        label: "Redundant equation",
        matrices: [tile("Echelon form", [[1, 2, 3], [0, 0, 0]], [5])],
        result: "0 = 0\nrank(A) = rank([A | b]) = 1",
        explanation: "No new constraint appears. One of the two variables is free, so there are infinitely many solutions.",
      },
      {
        label: "Contradiction",
        matrices: [tile("Echelon form", [[1, 2, 3], [0, 0, 3]], [5])],
        result: "0 = 3\nrank(A) = 1; rank([A | b]) = 2",
        explanation: "The last column supplies a pivot that is absent from A. The system has no solution.",
      },
      {
        label: "Pivot for each variable",
        matrices: [tile("Echelon form", [[1, 2, 3], [0, 1, 1]], [0, 4])],
        result: "rank(A) = rank([A | b]) = 2",
        explanation: "There is a pivot for each of the two unknowns and no contradiction. The system has exactly one solution.",
      },
    ],
  },
  "gauss-jordan": {
    prompt: "See why Gauss–Jordan can read the solution straight from the final column.",
    options: [
      {
        label: "Scale the second pivot",
        matrices: [tile("[A | b]", [[1, 2, 5], [0, 1, 2]], [4])],
        result: "R₂ ← R₂ ÷ 2",
        explanation: "The pivot becomes 1. Gaussian elimination could stop with the triangular form, but the 2 above this pivot is still present.",
      },
      {
        label: "Clear above the pivot",
        matrices: [tile("Reduced row-echelon form", [[1, 0, 1], [0, 1, 2]], [1, 2, 5])],
        result: "R₁ ← R₁ − 2R₂\nx = 1, y = 2",
        explanation: "Both pivot columns now have zeros away from their pivots. The right-hand entries give the answer directly.",
      },
    ],
  },
  "inverse-by-elimination": {
    prompt: "Watch the left and right blocks change under the same row operations.",
    options: [
      {
        label: "Start with A and I",
        matrices: [tile("[A | I]", [[1, 1, 1, 0], [1, 2, 0, 1]], [2, 3, 6, 7])],
        result: "The right block starts as I",
        explanation: "Put the identity beside A. Each row operation must act on both blocks.",
      },
      {
        label: "Clear below",
        matrices: [tile("[A | transformed I]", [[1, 1, 1, 0], [0, 1, -1, 1]], [4, 6, 7])],
        result: "R₂ ← R₂ − R₁",
        explanation: "The bottom-left entry becomes zero and the right side of row 2 changes to [−1, 1].",
      },
      {
        label: "Clear above",
        matrices: [tile("[I | A⁻¹]", [[1, 0, 2, -1], [0, 1, -1, 1]], [2, 3, 6, 7])],
        result: "R₁ ← R₁ − R₂\nA⁻¹ = [[2, −1], [−1, 1]]",
        explanation: "The left block is now the identity. Read the inverse from the right block.",
      },
    ],
  },
  "system-sizes": {
    prompt: "Compare the equation count with the unknown count, then examine consistency separately.",
    options: [
      {
        label: "More equations",
        matrices: [tile("Two equations, one unknown", [[1, 2], [1, 4]])],
        result: "x = 2 and x = 4\nm = 2, n = 1",
        explanation: "This overdetermined system is inconsistent. If both constants were 2 instead, it would have one exact solution.",
      },
      {
        label: "More unknowns",
        matrices: [tile("One equation, two unknowns", [[1, 1, 3]])],
        result: "x + y = 3\n(x, y) = (3 − t, t)",
        explanation: "This underdetermined system is consistent. You can set y to any real number t and determine x from the equation.",
      },
    ],
  },
  "homogeneous-systems": {
    prompt: "Change the free variable while keeping the right-hand sides equal to zero.",
    options: [
      {
        label: "Choose t = 0",
        matrices: [tile("[A | 0]", [[1, 2, 0], [2, 4, 0]], [2, 5])],
        result: "(x, y) = (0, 0)",
        explanation: "Both equations hold at the origin. Every homogeneous system has this solution.",
      },
      {
        label: "Choose t = 1",
        matrices: [tile("A vector in the null space", [[-2], [1]])],
        result: "−2 + 2(1) = 0\n2(−2) + 4(1) = 0",
        explanation: "The same system also accepts (−2, 1). Every multiple of this vector is a solution.",
      },
    ],
  },
  "partial-pivoting": {
    prompt: "Choose a pivot by size, then use its actual sign in the elimination step.",
    options: [
      {
        label: "Compare candidates",
        matrices: [tile("Available entries", [[0], [-8], [3]], [1])],
        result: "|0| = 0, |−8| = 8, |3| = 3",
        explanation: "The entry −8 has the largest absolute value. It is the best candidate among these three rows.",
      },
      {
        label: "Swap and eliminate",
        matrices: [tile("After swapping the first two rows", [[-8], [0], [3]], [0])],
        result: "Pivot = −8\n3 − (3/−8)(−8) = 0",
        explanation: "Swap −8 to the top. The sign stays negative, which makes the elimination multiplier −3/8.",
      },
    ],
  },
  "lu-decomposition": {
    prompt: "Track where the elimination result and its multiplier are stored.",
    options: [
      {
        label: "Build U",
        matrices: [tile("A", [[2, 1], [4, 3]], [2]), tile("U", [[2, 1], [0, 1]], [2])],
        result: "Multiplier = 4 ÷ 2 = 2",
        explanation: "Subtract twice the first row from the second. Store the upper triangular result in U.",
      },
      {
        label: "Store the multiplier",
        matrices: [tile("L", [[1, 0], [2, 1]], [2]), tile("U", [[2, 1], [0, 1]])],
        result: "LU = [[2, 1], [4, 3]]",
        explanation: "The 2 below the diagonal of L records the multiplier. LU reconstructs the original matrix A.",
      },
      {
        label: "Reuse the factors",
        matrices: [tile("b", [[5], [11]]), tile("y", [[5], [1]]), tile("x", [[2], [1]])],
        result: "Ly = b → y = [5, 1]ᵀ\nUx = y → x = [2, 1]ᵀ",
        explanation: "The lower system yields y₁ first. The upper system yields x₂ first. For another b, keep the same L and U.",
      },
    ],
  },
  "linear-regression": {
    prompt: "Follow three data points from the design matrix to a fitted line.",
    options: [
      {
        label: "Arrange the observations",
        matrices: [tile("X", [[1, 0], [1, 1], [1, 2]], [0, 2, 4]), tile("y", [[1], [2], [2]])],
        result: "ŷ = β₀ + β₁t",
        explanation: "The first column of ones multiplies the intercept. The second column contains the inputs and multiplies the slope.",
      },
      {
        label: "Build the equations",
        matrices: [tile("XᵀX", [[3, 3], [3, 5]]), tile("Xᵀy", [[5], [6]])],
        result: "3β₀ + 3β₁ = 5\n3β₀ + 5β₁ = 6",
        explanation: "Subtract the first equation from the second. The intercept cancels, leaving 2β₁ = 1.",
      },
      {
        label: "Read the fitted line",
        result: "β₀ = 7/6, β₁ = 1/2\nŷ = 7/6 + t/2",
        explanation: "The intercept is the prediction at t = 0. For each extra unit of t, the prediction rises by one half.",
      },
    ],
  },
  "computational-complexity": {
    prompt: "Grow a dense square system and compare the two cost models.",
    options: [
      {
        label: "Double the size",
        result: "Forward elimination: 2³ = 8 times\nBack-substitution: 2² = 4 times",
        explanation: "These are growth factors from the cubic and quadratic models, not exact counts of operations.",
      },
      {
        label: "Multiply the size by 10",
        result: "Forward elimination: 10³ = 1,000 times\nBack-substitution: 10² = 100 times",
        explanation: "At large sizes the cubic stage grows much faster. Reusing LU avoids repeating that stage for every new right-hand side.",
      },
    ],
  },
  "machine-learning-applications": {
    prompt: "Compare what solving a linear system gives you in two applications from the thread.",
    options: [
      {
        label: "Fit a regression line",
        result: "(XᵀX)β = Xᵀy",
        explanation: "The unknown vector β contains fit coefficients. For a straight line it gives the intercept and slope.",
      },
      {
        label: "Find a PCA direction",
        result: "Av = λv → (A − λI)v = 0",
        explanation: "For a given eigenvalue λ, a nonzero solution v provides an eigenvector direction. Moving all the terms left reveals a homogeneous system.",
      },
    ],
  },
};
