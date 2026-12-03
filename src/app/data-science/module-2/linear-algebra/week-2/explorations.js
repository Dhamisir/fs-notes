const tile = (label, rows, active) => ({ label, rows, active });
const A = [[1, 2], [3, 4]];
const B = [[5, 6], [7, 8]];

export const explorations = {
  "matrix-types": {
    prompt: "Switch between shapes and entry patterns. A single matrix can fit several types.",
    options: [
      {
        label: "Row and column",
        matrices: [tile("Row matrix", [[2, 4, 6]]), tile("Column matrix", [[2], [4], [6]])],
        result: "1 × 3 and 3 × 1",
        explanation: "The same three numbers make different shapes. Both are rectangular here because rows and columns have different counts.",
      },
      {
        label: "Zero and identity",
        matrices: [tile("Zero matrix", [[0, 0, 0], [0, 0, 0]]), tile("Identity matrix", [[1, 0], [0, 1]], [0, 3])],
        result: "Every entry is 0 vs. ones along the diagonal",
        explanation: "A zero matrix can be rectangular. The identity is square and has 1 on the diagonal and 0 everywhere else.",
      },
      {
        label: "Diagonal and triangular",
        matrices: [
          tile("Diagonal", [[2, 0], [0, 3]], [0, 3]),
          tile("Upper triangular", [[2, 4], [0, 3]], [1]),
          tile("Lower triangular", [[2, 0], [4, 3]], [2]),
        ],
        result: "Look above and below the main diagonal",
        explanation: "An upper triangular matrix has zeros below the diagonal. A lower triangular matrix has zeros above it. A diagonal matrix has zeros on both sides, so it is both types.",
      },
      {
        label: "Symmetric and skew-symmetric",
        matrices: [
          tile("Symmetric", [[2, 5], [5, 7]], [1, 2]),
          tile("Skew-symmetric", [[0, 4], [-4, 0]], [1, 2]),
        ],
        result: "Mirrored entries: equal or opposite?",
        explanation: "The highlighted pair stays the same in the symmetric matrix. The pair has opposite signs in the skew-symmetric matrix, whose diagonal must be zero.",
      },
    ],
  },
  "matrix-arithmetic": {
    prompt: "Follow the highlighted positions to see which numbers you combine.",
    options: [
      {
        label: "Add",
        matrices: [tile("A", A, [0]), tile("B", B, [0]), tile("A + B", [[6, 8], [10, 12]], [0])],
        result: "Top-left entry: 1 + 5 = 6",
        explanation: "Use the same position in both matrices. Repeat for the other three positions.",
      },
      {
        label: "Subtract",
        matrices: [tile("A", A, [1]), tile("B", B, [1]), tile("A − B", [[-4, -4], [-4, -4]], [1])],
        result: "Top-right entry: 2 − 6 = −4",
        explanation: "Read the first matrix’s entry first. Swapping the order changes the sign.",
      },
      {
        label: "Scale, then add",
        matrices: [tile("2A", [[2, 4], [6, 8]], [3]), tile("B", B, [3]), tile("2A + B", [[7, 10], [13, 16]], [3])],
        result: "Bottom-right entry: (2 × 4) + 8 = 16",
        explanation: "Double every entry in A first. Then add B at matching positions.",
      },
    ],
  },
  "matrix-multiplication": {
    prompt: "Pick an output position. The highlights show the input row and column that produce it.",
    options: [
      {
        label: "Top left",
        matrices: [tile("Row 1 of A", A, [0, 1]), tile("Column 1 of B", B, [0, 2]), tile("AB", [[19, 22], [43, 50]], [0])],
        result: "1 × 5 + 2 × 7 = 19",
        explanation: "Pair row 1 of A with column 1 of B. Two entries in the row match two entries in the column.",
      },
      {
        label: "Bottom right",
        matrices: [tile("Row 2 of A", A, [2, 3]), tile("Column 2 of B", B, [1, 3]), tile("AB", [[19, 22], [43, 50]], [3])],
        result: "3 × 6 + 4 × 8 = 50",
        explanation: "The output’s row number selects the row of A. Its column number selects the column of B.",
      },
      {
        label: "Reverse the order",
        matrices: [tile("Row 1 of B", B, [0, 1]), tile("Column 1 of A", A, [0, 2]), tile("BA", [[23, 34], [31, 46]], [0])],
        result: "5 × 1 + 6 × 3 = 23",
        explanation: "The top-left entry changes from 19 to 23 because the row now comes from B and the column from A.",
      },
    ],
  },
  transpose: {
    prompt: "Follow a highlighted row as it becomes a column.",
    options: [
      {
        label: "Follow row 1",
        matrices: [
          tile("A · 2 × 3", [[1, 2, 3], [4, 5, 6]], [0, 1, 2]),
          tile("Aᵀ · 3 × 2", [[1, 4], [2, 5], [3, 6]], [0, 2, 4]),
        ],
        result: "Row 1 becomes column 1",
        explanation: "Read 1, 2, 3 across in A, then down in Aᵀ. The shape changes from 2 × 3 to 3 × 2.",
      },
      {
        label: "Follow row 2",
        matrices: [
          tile("A", [[1, 2, 3], [4, 5, 6]], [3, 4, 5]),
          tile("Aᵀ", [[1, 4], [2, 5], [3, 6]], [1, 3, 5]),
        ],
        result: "Row 2 becomes column 2",
        explanation: "Read 4, 5, 6 down the second column after transposing. Another transpose would restore the original row.",
      },
    ],
  },
  determinants: {
    prompt: "See the products you subtract in 2 × 2, then trace the smaller matrices inside a 3 × 3 expansion.",
    options: [
      {
        label: "2 × 2 diagonal products",
        matrices: [tile("Main diagonal", [[3, 2], [1, 4]], [0, 3]), tile("Other diagonal", [[3, 2], [1, 4]], [1, 2])],
        result: "det(A) = 3 × 4 − 2 × 1 = 10",
        explanation: "Multiply the highlighted pair on each diagonal, then subtract the second product from the first.",
      },
      {
        label: "3 × 3 minors",
        matrices: [
          tile("Expand along row 1", [[2, 1, 3], [1, 2, 0], [0, 1, 1]], [0, 1, 2]),
          tile("Minor of the first entry", [[2, 0], [1, 1]], [0, 3]),
        ],
        result: "det(B) = 2(2 × 1 − 0 × 1)\n− 1(1 × 1 − 0 × 0)\n+ 3(1 × 1 − 2 × 0) = 6",
        explanation: "Removing the first row and first column gives the displayed minor. Repeat for the other two entries and use the signs +, −, +.",
      },
      {
        label: "Diagonal shortcut",
        matrices: [tile("Only the diagonal contributes", [[2, 0, 0], [0, 3, 0], [0, 0, 4]], [0, 4, 8])],
        result: "det(D) = 2 × 3 × 4 = 24",
        explanation: "The off-diagonal entries are all zero, so only the diagonal product survives.",
      },
    ],
  },
  "singular-matrices": {
    prompt: "Change one entry. Watch whether the two determinant products still cancel.",
    options: [
      {
        label: "Products cancel",
        matrices: [tile("A", [[1, 2], [2, 4]], [3])],
        result: "1 × 4 − 2 × 2 = 0",
        explanation: "The two products cancel. The matrix is singular and has no inverse.",
      },
      {
        label: "Change 4 to 3",
        matrices: [tile("A", [[1, 2], [2, 3]], [3])],
        result: "1 × 3 − 2 × 2 = −1",
        explanation: "The determinant is negative but nonzero. The matrix is nonsingular and has an inverse.",
      },
    ],
  },
  "matrix-inverse": {
    prompt: "Work through the inverse recipe one operation at a time.",
    options: [
      {
        label: "Check the determinant",
        matrices: [tile("A", [[3, 2], [1, 4]], [0, 3])],
        result: "det(A) = 3 × 4 − 2 × 1 = 10",
        explanation: "The determinant is nonzero, so continue. If it were zero, stop because the inverse would not exist.",
      },
      {
        label: "Swap and negate",
        matrices: [tile("A", [[3, 2], [1, 4]], [0, 3]), tile("After swap and sign changes", [[4, -2], [-1, 3]], [0, 3])],
        result: "Swap 3 and 4. Negate 2 and 1.",
        explanation: "The main diagonal entries trade places. The two off-diagonal entries stay in place and change sign.",
      },
      {
        label: "Divide every entry",
        matrices: [tile("A⁻¹", [["4/10", "−2/10"], ["−1/10", "3/10"]])],
        result: "Divide each entry by det(A) = 10",
        explanation: "This completes the inverse. Multiplying A by A⁻¹ gives the identity.",
      },
    ],
  },
  "matrix-powers": {
    prompt: "Use the previous result as a factor. Watch the top-right entry when another copy of A is multiplied in.",
    options: [
      {
        label: "Square A",
        matrices: [tile("A", [[1, 2], [0, 1]], [0, 1]), tile("A² = AA", [[1, 4], [0, 1]], [1])],
        result: "Top right: 1 × 2 + 2 × 1 = 4",
        explanation: "Use row 1 of A and column 2 of A. Both entries in the row contribute.",
      },
      {
        label: "Cube A",
        matrices: [tile("A²", [[1, 4], [0, 1]], [0, 1]), tile("A³ = A²A", [[1, 6], [0, 1]], [1])],
        result: "Top right: 1 × 2 + 4 × 1 = 6",
        explanation: "Use row 1 of A² and column 2 of A. The new top-right entry is 6.",
      },
    ],
  },
  "geometric-transformations": {
    prompt: "Start with the same point and change how far it moves along each axis.",
    extent: 6,
    options: [
      {
        label: "Scale both axes",
        vectors: [{ label: "Original", to: [1, 2] }, { label: "Scaled", to: [2, 6] }],
        result: "x: 2 × 1 + 0 × 2 = 2\ny: 0 × 1 + 3 × 2 = 6",
        explanation: "The matrix doubles the horizontal coordinate and triples the vertical coordinate. The endpoint moves from (1, 2) to (2, 6).",
      },
      {
        label: "Scale only horizontally",
        vectors: [{ label: "Original", to: [1, 2] }, { label: "Scaled", to: [3, 2] }],
        result: "x: 3 × 1 + 0 × 2 = 3\ny: 0 × 1 + 1 × 2 = 2",
        explanation: "A factor of 3 stretches the x-coordinate, while a factor of 1 keeps y at 2.",
      },
    ],
  },
};
