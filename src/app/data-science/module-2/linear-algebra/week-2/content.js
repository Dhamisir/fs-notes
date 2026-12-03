export const weekPath = "/data-science/module-2/linear-algebra/week-2";

export const topics = [
  {
    id: "matrix-fundamentals",
    title: "Matrix dimensions, entries, and equality",
    theory: [
      "A matrix is a rectangular arrangement of entries. Rows run across and columns run down. Write its dimensions as rows × columns. Multiplying those two numbers gives the entry count, not the dimensions.",
      "In aᵢⱼ, i identifies the row and j identifies the column. Count from 1 in the mathematical notation used here. Python lists count from 0.",
      "Two matrices are equal when their dimensions match and the entries at every matching position agree. In the examples, each inner list in [[2, 4], [6, 8]] represents one row.",
    ],
    formula: "Dimensions = m × n (m rows, n columns)\nNumber of entries = m × n evaluated as a number",
    example: [
      "Take A = [[2, 4, 6], [1, 3, 5]]. Count two rows and three entries per row. The dimensions are 2 × 3 and there are 6 entries.",
      "To find a₂₃, go to row 2, [1, 3, 5], and take the third entry, 5.",
      "Compare A with B = [[2, 4, 6], [1, 3, 7]]. Both are 2 × 3, but a₂₃ = 5 and b₂₃ = 7, so A ≠ B.",
    ],
    question: "For C = [[4, 1], [6, 9], [3, 7]], give its dimensions, entry count, and c₃₂.",
    answer: [
      "There are three inner lists and two numbers in each, so its dimensions are 3 × 2.",
      "The entry count is 3 × 2 = 6.",
      "Row 3 is [3, 7]. Its second entry is 7, so c₃₂ = 7.",
    ],
  },
  {
    id: "matrix-types",
    title: "Matrix types",
    theory: [
      "A row matrix has one row and a column matrix has one column. A square matrix has the same number of rows and columns. A rectangular matrix in this lesson has unequal row and column counts. A zero matrix has zero in every position and can have any shape.",
      "The main diagonal of a square matrix runs from the top left to the bottom right. In a diagonal matrix, every entry away from that diagonal is zero. Diagonal entries may be zero. An identity matrix is diagonal with all its diagonal entries equal to 1. Multiplying by the matching identity leaves the other matrix unchanged.",
      "An upper triangular matrix has zeros below the main diagonal. A lower triangular matrix has zeros above it. A diagonal matrix satisfies both tests.",
      "A symmetric matrix has Aᵀ = A, so entries mirrored across the diagonal are equal. A skew-symmetric matrix has Aᵀ = −A, so mirrored entries are opposites. Each diagonal entry must equal its own negative, which forces it to be zero.",
    ],
    formula: "Symmetric: Aᵀ = A\nSkew-symmetric: Aᵀ = −A\nFor an n × n matrix: AI = IA = A",
    example: [
      "Take D = [[1, 0, 0], [0, 2, 0], [0, 0, 3]]. It has three rows and three columns, so it is square.",
      "Every entry off the diagonal is zero. This makes D diagonal, upper triangular, and lower triangular.",
      "Swapping rows with columns gives back the same matrix, so D is symmetric. Its diagonal entries include 2 and 3, so D is not the identity.",
      "Compare S = [[0, 4], [−4, 0]]. Transposing swaps 4 and −4, so Sᵀ = [[0, −4], [4, 0]] = −S. This makes S skew-symmetric.",
    ],
    question: "Classify I = [[1, 0], [0, 1]] among square, diagonal, identity, symmetric, skew-symmetric, upper triangular, and lower triangular. Explain each group of choices.",
    answer: [
      "Two rows and two columns make I square. The off-diagonal entries are zero, so it is diagonal and both upper and lower triangular.",
      "The diagonal entries are both 1, so it is the identity. Transposing leaves it unchanged, so it is symmetric.",
      "The diagonal entries are nonzero and Iᵀ ≠ −I, so it is not skew-symmetric.",
    ],
  },
  {
    id: "matrix-arithmetic",
    title: "Addition, subtraction, and scalar multiplication",
    theory: [
      "For addition or subtraction, both matrices must have the same dimensions. Apply the operation at each matching row and column position.",
      "To multiply a matrix by a scalar, multiply every entry by that number. A linear combination uses scaling and then addition or subtraction. For 2A + B, first find 2A, then add B position by position.",
    ],
    formula: "(A + B)ᵢⱼ = aᵢⱼ + bᵢⱼ\n(A − B)ᵢⱼ = aᵢⱼ − bᵢⱼ\n(kA)ᵢⱼ = k × aᵢⱼ",
    example: [
      "Let A = [[1, 2], [3, 4]] and B = [[5, 6], [7, 8]]. Both are 2 × 2, so corresponding entries can be combined.",
      "A + B = [[1 + 5, 2 + 6], [3 + 7, 4 + 8]] = [[6, 8], [10, 12]].",
      "A − B = [[1 − 5, 2 − 6], [3 − 7, 4 − 8]] = [[−4, −4], [−4, −4]].",
      "Multiply every entry of A by 2 to get [[2, 4], [6, 8]]. Then 2A + B = [[2 + 5, 4 + 6], [6 + 7, 8 + 8]] = [[7, 10], [13, 16]].",
    ],
    question: "Given A = [[2, −3], [4, 5]] and B = [[1, 3], [5, 7]], calculate −2A and −2A + B.",
    answer: [
      "Apply −2 to each entry: −2A = [[(−2) × 2, (−2) × (−3)], [(−2) × 4, (−2) × 5]] = [[−4, 6], [−8, −10]].",
      "Add B at matching positions: [[−4 + 1, 6 + 3], [−8 + 5, −10 + 7]] = [[−3, 9], [−3, −3]].",
    ],
  },
  {
    id: "matrix-multiplication",
    title: "Matrix multiplication and order",
    theory: [
      "For AB, count the columns of A and the rows of B. These inner dimensions must match. The result has as many rows as A and as many columns as B.",
      "To find entry (i, j) of AB, take row i of A and column j of B. Multiply paired entries and add their products. Switching the order can change the result or make the multiplication undefined.",
    ],
    formula: "(m × n)(n × p) → m × p\n(AB)ᵢⱼ = aᵢ₁b₁ⱼ + ⋯ + aᵢₙbₙⱼ",
    example: [
      "Use A = [[1, 2], [3, 4]] and B = [[5, 6], [7, 8]]. The inner dimensions are both 2, and the result is 2 × 2.",
      "Top row: row [1, 2] times column [5, 7] gives 1 × 5 + 2 × 7 = 19. The same row times column [6, 8] gives 1 × 6 + 2 × 8 = 22.",
      "Bottom row: 3 × 5 + 4 × 7 = 43 and 3 × 6 + 4 × 8 = 50. Thus AB = [[19, 22], [43, 50]].",
      "For BA the top-left entry would be 5 × 1 + 6 × 3 = 23. Since it differs from 19, AB and BA are different.",
    ],
    question: "For A = [[1, 2], [3, 4]] and B = [[2, 0], [1, 3]], calculate AB. Separately, if X is 3 × 2 and Y is 2 × 5, state the shape of XY and whether YX exists.",
    answer: [
      "The first row of AB is [1 × 2 + 2 × 1, 1 × 0 + 2 × 3] = [4, 6].",
      "The second row is [3 × 2 + 4 × 1, 3 × 0 + 4 × 3] = [10, 12], so AB = [[4, 6], [10, 12]].",
      "For XY, the inner dimensions match at 2 and the outer dimensions are 3 and 5, so XY is 3 × 5. For YX, the inner dimensions would be 5 and 3, so YX is undefined.",
    ],
  },
  {
    id: "transpose",
    title: "Transpose and its properties",
    theory: [
      "A transpose turns row 1 into column 1, row 2 into column 2, and so on. An m × n matrix becomes n × m.",
      "Transposing twice restores the original matrix. Transposing a sum works on both summands individually. When transposing a product, reverse the factor order.",
      "Use Aᵀ = A to check symmetry and Aᵀ = −A to check skew-symmetry.",
    ],
    formula: "(Aᵀ)ᵢⱼ = aⱼᵢ\n(Aᵀ)ᵀ = A\n(A + B)ᵀ = Aᵀ + Bᵀ\n(AB)ᵀ = BᵀAᵀ",
    example: [
      "Take A = [[1, 2, 3], [4, 5, 6]]. The original is 2 × 3.",
      "Read each column of A as a row of Aᵀ: [1, 4], [2, 5], and [3, 6].",
      "Thus Aᵀ = [[1, 4], [2, 5], [3, 6]], which has three rows and two columns.",
    ],
    question: "Find the transpose of [[2, 4, 6], [1, 3, 5]]. If AB exists, write its transpose using the individual transposes.",
    answer: [
      "Use the original columns [2, 1], [4, 3], and [6, 5] as the new rows.",
      "Aᵀ = [[2, 1], [4, 3], [6, 5]], a 3 × 2 matrix.",
      "The product rule reverses the order, giving (AB)ᵀ = BᵀAᵀ.",
    ],
  },
  {
    id: "determinants",
    title: "Determinants of 2 × 2 and 3 × 3 matrices",
    theory: [
      "A determinant is a number computed from a square matrix. For 2 × 2, multiply the top-left and bottom-right entries, then subtract the other diagonal product.",
      "To expand a 3 × 3 determinant along the first row, remove the current entry’s row and column, compute the remaining 2 × 2 determinant, and multiply by the entry and its sign. The first-row signs are +, −, +. A row or column with zeros can make an expansion shorter.",
      "The determinant of a diagonal matrix is the product of its diagonal entries, so det(I) = 1. Transposing preserves the determinant. A square matrix with a complete zero row has determinant zero.",
    ],
    formula: "For [[a, b], [c, d]]: det(A) = ad − bc\nFor [[a, b, c], [d, e, f], [g, h, i]]:\ndet(A) = a(ei − fh) − b(di − fg) + c(dh − eg)",
    example: [
      "For [[3, 2], [1, 4]], the main diagonal product is 3 × 4 = 12. The other product is 2 × 1 = 2. The determinant is 12 − 2 = 10.",
      "Take B = [[2, 1, 3], [1, 2, 0], [0, 1, 1]]. First-row entry 2 leaves minor [[2, 0], [1, 1]], which has determinant 2 × 1 − 0 × 1 = 2.",
      "The entry 1 leaves [[1, 0], [0, 1]], with determinant 1. The entry 3 leaves [[1, 2], [0, 1]], also with determinant 1.",
      "Apply the signs +, −, +: det(B) = 2 × 2 − 1 × 1 + 3 × 1 = 4 − 1 + 3 = 6.",
    ],
    question: "Find the determinant of [[1, 2, 3], [0, 4, 5], [0, 0, 2]]. Explain how the zeros simplify your work.",
    answer: [
      "Expand along the first column, whose entries are 1, 0, and 0. Only the first entry contributes.",
      "Remove the first row and column to obtain [[4, 5], [0, 2]]. Its determinant is 4 × 2 − 5 × 0 = 8.",
      "The first term has positive sign, so the original determinant is 1 × 8 = 8.",
    ],
  },
  {
    id: "singular-matrices",
    title: "Singular and nonsingular matrices",
    theory: [
      "For a square matrix, a zero determinant means it is singular and has no inverse. A nonzero determinant means it is nonsingular and has an inverse.",
      "A negative determinant is still nonzero. Its sign alone does not make the matrix singular.",
    ],
    formula: "det(A) = 0 → singular; no inverse\ndet(A) ≠ 0 → nonsingular; inverse exists",
    example: [
      "For A = [[1, 2], [2, 4]], det(A) = 1 × 4 − 2 × 2 = 4 − 4 = 0. A is singular.",
      "For B = [[3, 2], [1, 4]], det(B) = 3 × 4 − 2 × 1 = 12 − 2 = 10. B is nonsingular and has an inverse.",
    ],
    question: "Classify [[2, 4], [1, 2]]. Would a square matrix with determinant −7 have an inverse?",
    answer: [
      "The determinant is 2 × 2 − 4 × 1 = 4 − 4 = 0, so the first matrix is singular and has no inverse.",
      "−7 is nonzero, so the second matrix is nonsingular and has an inverse.",
    ],
  },
  {
    id: "matrix-inverse",
    title: "The inverse of a 2 × 2 matrix",
    theory: [
      "The inverse A⁻¹ undoes A under matrix multiplication. Multiplying in either order gives the identity matrix. A 2 × 2 matrix has an inverse exactly when its determinant is nonzero.",
      "First compute ad − bc. If it is nonzero, swap a with d, negate b and c, then divide every resulting entry by the determinant.",
    ],
    formula: "AA⁻¹ = A⁻¹A = I\nFor A = [[a, b], [c, d]] and ad − bc ≠ 0:\nA⁻¹ = (1 / (ad − bc)) × [[d, −b], [−c, a]]",
    example: [
      "Start with A = [[2, 1], [1, 1]]. Its determinant is 2 × 1 − 1 × 1 = 1, so the inverse exists.",
      "Swap 2 and 1 on the main diagonal, and replace each off-diagonal 1 with −1. Divide by 1 to obtain A⁻¹ = [[1, −1], [−1, 2]].",
      "Check AA⁻¹ by multiplying rows by columns: [[2 × 1 + 1 × (−1), 2 × (−1) + 1 × 2], [1 × 1 + 1 × (−1), 1 × (−1) + 1 × 2]] = [[1, 0], [0, 1]].",
    ],
    question: "Find the inverse of [[3, 2], [1, 4]] and show the determinant you used.",
    answer: [
      "The determinant is 3 × 4 − 2 × 1 = 10, which is nonzero.",
      "Swap the diagonal entries and negate the off-diagonal entries to get [[4, −2], [−1, 3]].",
      "Divide every entry by 10: the inverse is [[4/10, −2/10], [−1/10, 3/10]].",
    ],
  },
  {
    id: "matrix-powers",
    title: "Matrix powers",
    theory: [
      "For a square matrix, A² means multiply A by A and A³ means multiply A² by A. Use the rows of the first factor and the columns of the second.",
      "Each entry of the result is built from products of several entries. Squaring each entry individually uses a different operation.",
    ],
    formula: "A² = AA\nA³ = (AA)A",
    example: [
      "Take A = [[1, 2], [0, 1]]. For A², use A as both factors.",
      "The first row is [1 × 1 + 2 × 0, 1 × 2 + 2 × 1] = [1, 4].",
      "The second row is [0 × 1 + 1 × 0, 0 × 2 + 1 × 1] = [0, 1]. Thus A² = [[1, 4], [0, 1]].",
      "For A³, use A² as the first factor. The rows are [1 × 1 + 4 × 0, 1 × 2 + 4 × 1] = [1, 6] and [0 × 1 + 1 × 0, 0 × 2 + 1 × 1] = [0, 1].",
    ],
    question: "Calculate A² for A = [[1, 3], [0, 1]]. Show how the top-right entry is obtained.",
    answer: [
      "The top row of A² is [1 × 1 + 3 × 0, 1 × 3 + 3 × 1] = [1, 6].",
      "The bottom row is [0 × 1 + 1 × 0, 0 × 3 + 1 × 1] = [0, 1]. Thus A² = [[1, 6], [0, 1]].",
    ],
  },
  {
    id: "geometric-transformations",
    title: "Geometric transformations",
    theory: [
      "Multiply a transformation matrix by a column vector to find the new coordinates. Each row determines one output coordinate.",
      "Scaling changes lengths along the axes. Rotation turns a vector or shape, reflection flips it across an axis or line, and shearing slants it.",
    ],
    formula: "Scaling: [[sₓ, 0], [0, sᵧ]] × [[x], [y]] = [[sₓx], [sᵧy]]",
    example: [
      "Use S = [[2, 0], [0, 3]] and the column vector v = [[1], [2]]. The diagonal entries tell you the horizontal and vertical scale factors.",
      "The top row gives 2 × 1 + 0 × 2 = 2. The bottom row gives 0 × 1 + 3 × 2 = 6.",
      "The new point is (2, 6). The horizontal coordinate doubled and the vertical coordinate tripled.",
    ],
    question: "Apply S = [[3, 0], [0, 2]] to the point (2, 4). Show the row-by-column calculations and explain the change.",
    answer: [
      "Treat (2, 4) as the column [[2], [4]]. The new horizontal coordinate is 3 × 2 + 0 × 4 = 6.",
      "The new vertical coordinate is 0 × 2 + 2 × 4 = 8. The result is (6, 8).",
      "The x-coordinate tripled and the y-coordinate doubled.",
    ],
  },
];

export const theoryTest = [
  {
    marks: 4,
    question: "For A = [[2, 0, 0], [0, 3, 0], [0, 0, 5]], state its dimensions and entry count, find a₂₂, and classify it among diagonal, identity, symmetric, and upper or lower triangular.",
    answer: [
      "There are 3 rows and 3 columns, so A is 3 × 3 with 3 × 3 = 9 entries. [1 mark]",
      "The second row is [0, 3, 0]. The second entry is 3, so a₂₂ = 3. [1 mark]",
      "Every off-diagonal entry is zero. A is diagonal, symmetric, and both upper and lower triangular. [1 mark]",
      "A is not the identity because its diagonal entries are 2, 3, and 5 rather than all 1. [1 mark]",
    ],
  },
  {
    marks: 4,
    question: "For A = [[1, 2], [0, 3]] and B = [[2, 1], [1, 0]], calculate 2A − B and AB, showing the calculations.",
    answer: [
      "Double each entry: 2A = [[2, 4], [0, 6]]. [1 mark]",
      "Subtract corresponding entries: 2A − B = [[2 − 2, 4 − 1], [0 − 1, 6 − 0]] = [[0, 3], [−1, 6]]. [1 mark]",
      "The inner dimensions are both 2. The first row of AB is [1 × 2 + 2 × 1, 1 × 1 + 2 × 0] = [4, 1]. [1 mark]",
      "The second row is [0 × 2 + 3 × 1, 0 × 1 + 3 × 0] = [3, 0]. Thus AB = [[4, 1], [3, 0]]. [1 mark]",
    ],
  },
  {
    marks: 4,
    question: "For A = [[2, 1], [3, 2]], find Aᵀ and det(A). Classify A as singular or nonsingular and find its inverse if it exists.",
    answer: [
      "Turn columns [2, 3] and [1, 2] into rows: Aᵀ = [[2, 3], [1, 2]]. [1 mark]",
      "Use ad − bc: det(A) = 2 × 2 − 1 × 3 = 4 − 3 = 1. [1 mark]",
      "Because det(A) ≠ 0, A is nonsingular and its inverse exists. [1 mark]",
      "Swap the diagonal entries, negate the other entries, and divide by 1. A⁻¹ = [[2, −1], [−3, 2]]. [1 mark]",
    ],
  },
  {
    marks: 4,
    question: "Find det(A) for A = [[2, 1, 0], [1, 3, 1], [0, 2, 4]] using the first row. Then state det(Aᵀ).",
    answer: [
      "First term: 2 × (3 × 4 − 1 × 2) = 2 × 10 = 20. [1 mark]",
      "Second term uses a minus sign: −1 × (1 × 4 − 1 × 0) = −4. The third term is zero because the top-right entry is zero. [1 mark]",
      "Add the signed terms: det(A) = 20 − 4 + 0 = 16. [1 mark]",
      "Transposing preserves the determinant, so det(Aᵀ) = 16. [1 mark]",
    ],
  },
  {
    marks: 4,
    question: "Calculate A² for A = [[1, 2], [0, 1]]. Separately, apply S = [[2, 0], [0, 3]] to the point (2, 1) and explain the geometric change.",
    answer: [
      "The first row of A² is [1 × 1 + 2 × 0, 1 × 2 + 2 × 1] = [1, 4]. [1 mark]",
      "The second row is [0 × 1 + 1 × 0, 0 × 2 + 1 × 1] = [0, 1]. Thus A² = [[1, 4], [0, 1]]. [1 mark]",
      "Multiply S by the column [[2], [1]]. The output coordinates are 2 × 2 + 0 × 1 = 4 and 0 × 2 + 3 × 1 = 3, giving (4, 3). [1 mark]",
      "The horizontal coordinate doubled and the vertical coordinate tripled, so this is scaling. [1 mark]",
    ],
  },
];
