const tile = (label, rows, active) => ({ label, rows, active });
const line = (label, from, to) => ({ label, from, to, line: true });

export const explorations = {
  "homogeneous-systems": {
    prompt: "Change only the constants. Does the zero vector still solve the system?",
    options: [
      {
        label: "Both constants are zero",
        matrices: [tile("[A | b]", [[1, 1, 0], [2, -1, 0]], [2, 5])],
        result: "At (0, 0), A x = (0, 0) = b",
        explanation: "Every term on the left vanishes, so the equations are satisfied.",
      },
      {
        label: "Change the second constant",
        matrices: [tile("[A | b]", [[1, 1, 0], [2, -1, 3]], [5])],
        result: "At (0, 0), A x = (0, 0) ≠ (0, 3)",
        explanation: "The zero vector now fails the second equation. A single nonzero constant makes the system non-homogeneous.",
      },
    ],
  },
  "trivial-and-nontrivial": {
    prompt: "Try different values of t in the homogeneous solution t(−2, 1, 1).",
    options: [
      {
        label: "Set t = 0",
        matrices: [tile("Solution vector", [[0], [0], [0]])],
        result: "0(−2, 1, 1) = (0, 0, 0)",
        explanation: "All variables are zero. This is the trivial solution.",
      },
      {
        label: "Set t = 2",
        matrices: [tile("Solution vector", [[-4], [2], [2]])],
        result: "2(−2, 1, 1) = (−4, 2, 2)",
        explanation: "The equations still give −4 + 2 + 2 = 0 and 2 − 2 = 0. This solution is non-trivial because its entries aren’t all zero.",
      },
    ],
  },
  "solving-homogeneous": {
    prompt: "Follow the pivots to find which unknown can vary.",
    options: [
      {
        label: "Original coefficients",
        matrices: [tile("A", [[1, 2, -1], [2, 4, 1], [1, 2, 2]], [0, 3, 6])],
        result: "Clear entries below the first pivot",
        explanation: "Subtract twice R₁ from R₂ and once R₁ from R₃. Both updated rows become [0, 0, 3].",
      },
      {
        label: "Read the echelon form",
        matrices: [tile("Echelon form", [[1, 2, -1], [0, 0, 3], [0, 0, 0]], [0, 5])],
        result: "Pivot columns 1 and 3 → y is free",
        explanation: "For y = t, row 2 gives z = 0, and row 1 gives x = −2t. Every solution is t(−2, 1, 0).",
      },
    ],
  },
  "homogeneous-geometry": {
    prompt: "See how removing an independent constraint changes the intersection.",
    options: [
      {
        label: "Two independent lines",
        vectors: [line("x + y = 0", [-3, 3], [3, -3]), line("x − y = 0", [-3, -3], [3, 3])],
        result: "One point: (0, 0)",
        explanation: "The lines intersect only at the origin. There are no free directions.",
      },
      {
        label: "Repeat the same constraint",
        vectors: [line("Both equations", [-3, 3], [3, -3])],
        result: "One free direction: t(−1, 1)",
        explanation: "The second equation is now 2x + 2y = 0, so both equations give the same line. Varying t stays on it.",
      },
    ],
  },
  "homogeneous-applications": {
    prompt: "Look for a quantity whose net change is zero.",
    options: [
      {
        label: "Balance traffic or current",
        result: "12 + 8 − q = 0 → q = 20",
        explanation: "The inflows add to 20, so the outflow must be 20. An electrical junction uses the same incoming-minus-outgoing balance.",
      },
      {
        label: "Balance atoms",
        result: "2a − c = 0\n6a − 2d = 0\n2b − 2c − d = 0",
        explanation: "For ethane combustion, each equation sets the difference in one atom count to zero. The worked example finds coefficients (2, 7, 4, 6).",
      },
      {
        label: "Find an eigenvector",
        result: "Av = λv → (A − λI)v = 0",
        explanation: "Moving all terms left exposes a homogeneous system. An eigenvector is a nonzero solution.",
      },
    ],
  },
  "equivalent-systems": {
    prompt: "Change the equations and see whether the set of solutions moves.",
    options: [
      {
        label: "Original equations",
        vectors: [line("x + y = 3", [-1, 4], [4, -1]), line("x − y = 1", [-3, -4], [4, 3])],
        result: "The lines meet at (2, 1)",
        explanation: "Adding the equations gives x = 2. Substitution gives y = 1.",
      },
      {
        label: "Equivalent equations",
        vectors: [line("x = 2", [2, -4], [2, 4]), line("y = 1", [-4, 1], [4, 1])],
        result: "The new lines also meet at (2, 1)",
        explanation: "The lines are different, but their shared point is identical. Equivalence compares the whole solution set.",
      },
    ],
  },
  "elementary-row-operations": {
    prompt: "Follow the highlighted row through three reversible changes.",
    options: [
      {
        label: "Swap",
        matrices: [tile("After swapping [0, 2 | 4] and [1, 3 | 7]", [[1, 3, 7], [0, 2, 4]], [0, 1, 2])],
        result: "R₁ ↔ R₂",
        explanation: "Put the nonzero first entry at the top. Swapping again undoes the operation.",
      },
      {
        label: "Scale",
        matrices: [tile("After halving the bottom row", [[1, 3, 7], [0, 1, 2]], [3, 4, 5])],
        result: "R₂ ← (1/2)R₂",
        explanation: "The constant 4 becomes 2 along with the other entries. Doubling restores the row.",
      },
      {
        label: "Replace",
        matrices: [tile("After subtracting 3R₂ from R₁", [[1, 0, 1], [0, 1, 2]], [0, 1, 2])],
        result: "R₁ ← R₁ − 3R₂",
        explanation: "The new constant is 7 − 3(2) = 1. Adding 3R₂ back would restore the previous first row.",
      },
    ],
  },
  preconditioning: {
    prompt: "Compare a transformation you can reverse with one that drops a constraint.",
    options: [
      {
        label: "Invertible multiplier",
        matrices: [tile("Original [A | b]", [[1, 2, 4], [3, 7, 13]]), tile("After left multiplication", [[1, 2, 4], [0, 1, 1]], [3, 4, 5])],
        result: "M = [[1, 0], [−3, 1]]",
        explanation: "M subtracts 3R₁ from R₂. Adding 3R₁ back reverses the change, so both systems have exactly the same solutions.",
      },
      {
        label: "Singular multiplier",
        matrices: [tile("Original [A | b]", [[1, 2, 4], [3, 7, 13]]), tile("After discarding row 2", [[1, 2, 4], [0, 0, 0]], [3, 4, 5])],
        result: "M = [[1, 0], [0, 0]]",
        explanation: "The second equation disappears. The transformed system admits points such as (4, 0), which do not solve the original.",
      },
    ],
  },
  "nonhomogeneous-systems": {
    prompt: "Keep the left sides fixed and see what a different constant changes.",
    options: [
      {
        label: "Compatible constants",
        matrices: [tile("After subtracting 2R₁ from R₂", [[1, 2, 1], [0, 0, 0]], [5])],
        result: "2 − 2(1) = 0 → 0 = 0",
        explanation: "The second row adds no information, so the remaining equation has infinitely many solutions.",
      },
      {
        label: "Contradictory constants",
        matrices: [tile("After subtracting 2R₁ from R₂", [[1, 2, 1], [0, 0, 3]], [5])],
        result: "5 − 2(1) = 3 → 0 = 3",
        explanation: "The same coefficients produce a contradiction when the constants disagree. There is no solution.",
      },
    ],
  },
  "particular-plus-homogeneous": {
    prompt: "Start at one solution of x + 2y = 4, then move along a zero-output direction.",
    options: [
      {
        label: "Particular solution",
        matrices: [tile("Set y = 0", [[4], [0]])],
        result: "xₚ = (4, 0), giving 4 + 2(0) = 4",
        explanation: "This point is one valid start. It is enough to find any particular solution.",
      },
      {
        label: "Add a homogeneous move",
        matrices: [tile("Start", [[4], [0]]), tile("Add", [[-2], [1]]), tile("Result", [[2], [1]])],
        result: "(4, 0) + (−2, 1) = (2, 1)",
        explanation: "The move gives −2 + 2(1) = 0, so the output stays 4. The new point also solves the original equation.",
      },
    ],
  },
  "shifted-null-space": {
    prompt: "Change the constant and watch the line shift without turning.",
    options: [
      {
        label: "Right-hand side 0",
        vectors: [line("x + y = 0", [-3, 3], [3, -3])],
        result: "Null space: t(−1, 1)",
        explanation: "The line passes through the origin and has direction (−1, 1).",
      },
      {
        label: "Right-hand side 2",
        vectors: [line("x + y = 0", [-3, 3], [3, -3]), line("x + y = 2", [-2, 4], [4, -2])],
        result: "Shifted line: (2, 0) + t(−1, 1)",
        explanation: "Both lines have the same direction. The shifted line passes through (2, 0) and excludes the origin.",
      },
    ],
  },
  "general-solutions": {
    prompt: "Read the pivot equations and try two values of the free variable.",
    options: [
      {
        label: "Read the reduced system",
        matrices: [tile("Row-echelon form", [[1, 2, -1, 1], [0, 0, 3, 3], [0, 0, 0, 0]], [0, 6])],
        result: "z = 1, y = t, x = 2 − 2t",
        explanation: "The second row fixes z. The first row gives x after you select any y.",
      },
      {
        label: "Set t = 0",
        result: "(2 − 2t, t, 1) = (2, 0, 1)",
        explanation: "This is the particular solution. The original equations give 1, 5, and 4.",
      },
      {
        label: "Set t = 1",
        result: "(2 − 2t, t, 1) = (0, 1, 1)",
        explanation: "This different point also gives 1, 5, and 4 in the original equations. The difference (−2, 1, 0) contributes zero.",
      },
    ],
  },
  rank: {
    prompt: "Compare two matrices of the same size. Count their independent constraints after elimination.",
    options: [
      {
        label: "Repeated information",
        matrices: [tile("A", [[1, 2], [2, 4]]), tile("After elimination", [[1, 2], [0, 0]], [0])],
        result: "One pivot → rank 1",
        explanation: "The bottom row was twice the top one. Subtraction leaves only one independent row.",
      },
      {
        label: "Independent rows",
        matrices: [tile("A", [[1, 2], [2, 5]]), tile("After elimination", [[1, 2], [0, 1]], [0, 3])],
        result: "Two pivots → rank 2",
        explanation: "Changing the 4 to 5 leaves a 1 in the second pivot position. The second row adds independent information.",
      },
    ],
  },
  nullity: {
    prompt: "Keep four columns and change how many have pivots.",
    options: [
      {
        label: "Two pivot columns",
        matrices: [tile("Echelon form", [[1, 2, 0, 1], [0, 0, 1, 1]], [0, 6])],
        result: "Free columns: 2 and 4 → nullity 2",
        explanation: "Choose x₂ and x₄ independently. The two pivot equations then determine x₁ and x₃.",
      },
      {
        label: "Three pivot columns",
        matrices: [tile("Echelon form", [[1, 2, 0, 1], [0, 0, 1, 1], [0, 0, 0, 1]], [0, 6, 11])],
        result: "Free column: 2 → nullity 1",
        explanation: "The new last row fixes x₄ = 0 for the homogeneous system. Only x₂ can now vary.",
      },
    ],
  },
  "rank-nullity": {
    prompt: "Keep five columns. Every extra pivot replaces one free column.",
    options: [
      {
        label: "Three pivots",
        matrices: [tile("P = pivot · F = free", [["P", "F", "P", "F", "P"]], [0, 2, 4])],
        result: "3 + 2 = 5",
        explanation: "Rank is 3 and nullity is 2. The two free columns account for the remaining two dimensions.",
      },
      {
        label: "Four pivots",
        matrices: [tile("P = pivot · F = free", [["P", "P", "P", "F", "P"]], [0, 1, 2, 4])],
        result: "4 + 1 = 5",
        explanation: "Rank has grown by one and nullity has fallen by one. The total column count stays five.",
      },
    ],
  },
  "machine-learning-applications": {
    prompt: "Change the model coefficients on two duplicate features and compare the predictions.",
    options: [
      {
        label: "Coefficients 3 and 1",
        matrices: [tile("Two copies of one feature", [[2, 2], [4, 4]]), tile("Predictions", [[8], [16]])],
        result: "2(3) + 2(1) = 8\n4(3) + 4(1) = 16",
        explanation: "The columns are identical, so the two coefficients contribute through their sum.",
      },
      {
        label: "Coefficients 4 and 0",
        matrices: [tile("Same feature matrix", [[2, 2], [4, 4]]), tile("Same predictions", [[8], [16]])],
        result: "2(4) + 2(0) = 8\n4(4) + 4(0) = 16",
        explanation: "The change (1, −1) lies in the null space. Rank 1 and nullity 1 explain why separate coefficients cannot be identified from these predictions.",
      },
    ],
  },
};
