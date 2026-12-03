export const weekPath = "/data-science/module-2/linear-algebra/week-3";

export const topics = [
  {
    id: "matrix-form",
    title: "Linear systems, matrix form, and augmented matrices",
    theory: [
      "A system of linear equations asks for values that satisfy every equation at the same time. Each unknown appears to the first power and is multiplied by a coefficient.",
      "In Ax = b, each equation supplies one row of the coefficient matrix A. Keep the unknowns in the same order in every row. Write zero for a missing unknown. The column x contains the unknowns and b contains the right-hand constants.",
      "Adjoin the column b to A to get the augmented matrix. The bar separates the coefficients from the constants and the row operations act on both.",
    ],
    formula: "Ax = b\nAugmented matrix = [A | b]",
    example: [
      "Use x + 2y = 5 and 3x = 9. Keep the columns in the order x, y. The second equation is 3x + 0y = 9.",
      "The coefficient rows are [1, 2] and [3, 0]. The unknown column is [x, y]ᵀ, and the constants are [5, 9]ᵀ.",
      "The augmented rows are [1, 2 | 5] and [3, 0 | 9]. Each row can be read back as one equation.",
    ],
    question: "Write Ax = b and the augmented matrix for 2x − y = 4 and y = 2.",
    answer: [
      "Read the coefficients in the order x, y. The first row is [2, −1] and the second is [0, 1].",
      "Use x = [x, y]ᵀ as the unknown column and b = [4, 2]ᵀ as the constants column.",
      "Attach b to get the rows [2, −1 | 4] and [0, 1 | 2].",
    ],
  },
  {
    id: "geometry-of-solutions",
    title: "Geometry and the three solution types",
    theory: [
      "In two variables, each nondegenerate linear equation draws a line. Solutions are points shared by all the lines. In three variables, the corresponding picture uses planes.",
      "Intersecting lines have one solution, distinct parallel lines have none, and coincident lines have infinitely many. A system with at least one solution is consistent.",
    ],
    example: [
      "Start with x + y = 3. Pair it with x − y = 1, add the equations to get 2x = 4, then substitute x = 2 to find y = 1. The lines meet at (2, 1).",
      "Pair x + y = 3 with x + y = 5. The same left side cannot equal both 3 and 5. The lines are parallel and distinct.",
      "Pair x + y = 3 with 2x + 2y = 6. Dividing the second equation by 2 gives the first, so every point on the line satisfies both.",
    ],
    question: "Classify x − y = 2 paired with 2x − 2y = 4. Give two solutions.",
    answer: [
      "Divide the second equation by 2 to obtain x − y = 2. The two lines coincide.",
      "Choose y = 0 to get x = 2, or y = 1 to get x = 3. Both (2, 0) and (3, 1) satisfy the equations, and there are infinitely many more.",
    ],
  },
  {
    id: "row-operations",
    title: "Elementary row operations",
    theory: [
      "You can swap two rows, multiply a row by a nonzero number, or add a multiple of one row to another. Each operation is reversible, so it preserves the solution set.",
      "Apply the operation to the entire augmented row, including the constant. Multiplying a row by zero discards the equation and is not allowed.",
    ],
    formula: "Rᵢ ↔ Rⱼ\nRᵢ ← kRᵢ, k ≠ 0\nRᵢ ← Rᵢ + kRⱼ, i ≠ j",
    example: [
      "Start with rows [2, 4 | 10] and [1, 1 | 3]. Swap them to place a 1 at the top left.",
      "Replace R₂ by R₂ − 2R₁. Entry by entry, [2 − 2, 4 − 2 | 10 − 6] = [0, 2 | 4].",
      "Multiply R₂ by 1/2 to get [0, 1 | 2]. The new second row says y = 2.",
    ],
    question: "Given R₁ = [1, 2 | 5] and R₂ = [3, 7 | 16], calculate R₂ − 3R₁.",
    answer: [
      "Multiply the entire first row by 3 to get [3, 6 | 15].",
      "Subtract it from R₂: [3 − 3, 7 − 6 | 16 − 15] = [0, 1 | 1].",
    ],
  },
  {
    id: "gaussian-elimination",
    title: "Gaussian elimination and back-substitution",
    theory: [
      "Work left to right through the pivot columns. Use a nonzero pivot to eliminate entries below it. The resulting row-echelon form has pivots that move to the right as you go down, with zero rows at the bottom.",
      "For a unique solution, solve the bottom equation first. Substitute that value into the equation above and continue upward. Copy the right-hand constant carefully and verify the final values in the original equations.",
    ],
    formula: "Eliminate below the pivot: Rᵢ ← Rᵢ − (aᵢⱼ / aₖⱼ)Rₖ\nBack-substitute: start at the lowest pivot row and work upward.",
    example: [
      "From the Week 3 practice, start with [1, 2, 1 | 3], [2, 5, 3 | 8], [1, 3, 4 | 7].",
      "Use R₂ ← R₂ − 2R₁ to obtain [0, 1, 1 | 2], and R₃ ← R₃ − R₁ to obtain [0, 1, 3 | 4].",
      "Now R₃ ← R₃ − R₂ gives [0, 0, 2 | 2]. The right-hand side is 4 − 2 = 2.",
      "The bottom equation is 2z = 2, so z = 1. Then y + z = 2 gives y = 1. Finally x + 2y + z = 3 gives x = 0.",
      "Check (0, 1, 1) in the original rows. Their left sides are 0 + 2 + 1 = 3, 0 + 5 + 3 = 8, and 0 + 3 + 4 = 7.",
    ],
    question: "Solve x + 2y = 5 and 2x + 5y = 12 using elimination.",
    answer: [
      "Use [1, 2 | 5] and [2, 5 | 12]. Replace R₂ with R₂ − 2R₁ to get [0, 1 | 2].",
      "The bottom row gives y = 2. Then x + 2(2) = 5 gives x = 1.",
      "Check the second equation: 2(1) + 5(2) = 12.",
    ],
  },
  {
    id: "rank-and-consistency",
    title: "Rank, pivots, and consistency",
    theory: [
      "Rank counts independent rows or columns. After elimination, count pivot positions. For consistency, compare the rank of A with the rank of [A | b].",
      "If a row is [0, …, 0 | c] with c ≠ 0, it is a contradiction. A zero row [0, …, 0 | 0] adds no constraint. A consistent system has infinitely many solutions if at least one variable is free.",
    ],
    formula: "r = rank(A), rₐ = rank([A | b]), n = number of unknowns\nr < rₐ → no solution\nr = rₐ = n → unique solution\nr = rₐ < n → infinitely many solutions",
    example: [
      "For x + 2y = 3 and 2x + 4y = 6, subtract twice the first row from the second. The new row is [0, 0 | 0].",
      "Only one coefficient row is independent, so both ranks are 1, below the two unknowns. Set y = t and solve x = 3 − 2t.",
      "Change the second constant to 9. The same operation now produces [0, 0 | 3]. The augmented rank is 2 and the coefficient rank is 1. This system is inconsistent.",
    ],
    question: "Find both ranks and classify a system with echelon rows [1, −1 | 4] and [0, 0 | 0].",
    answer: [
      "The only pivot is in the first column, so rank(A) and rank([A | b]) are both 1.",
      "There are two unknowns and only one pivot. Set y = t, giving x = 4 + t and infinitely many solutions.",
    ],
  },
  {
    id: "gauss-jordan",
    title: "Gauss–Jordan elimination and RREF",
    theory: [
      "Gaussian elimination stops with zeros below the pivots. Gauss–Jordan continues until each pivot is 1 and its column has zeros above and below it.",
      "This reduced row-echelon form (RREF) makes pivot equations and free variables easy to read. For a unique square system, the left side becomes the identity and the right side gives the solution.",
    ],
    example: [
      "Assume elimination gives [1, 2 | 5] and [0, 2 | 4]. The second pivot is 2.",
      "Divide R₂ by 2, giving [0, 1 | 2].",
      "Remove the 2 above that pivot with R₁ ← R₁ − 2R₂. The new first row is [1, 0 | 1], so read x = 1 and y = 2 directly.",
    ],
    question: "Reduce [1, 3 | 8] and [0, 2 | 4] to RREF and read the solution.",
    answer: [
      "Divide R₂ by 2 to get [0, 1 | 2].",
      "Use R₁ ← R₁ − 3R₂ to get [1, 0 | 8 − 6] = [1, 0 | 2].",
      "The reduced rows say x = 2 and y = 2.",
    ],
  },
  {
    id: "inverse-by-elimination",
    title: "Finding an inverse with Gauss–Jordan",
    theory: [
      "Start with the square matrix A on the left and an identity matrix of the same size on the right. Perform the same row operations on both sides.",
      "If the left block becomes the identity, the right block is A⁻¹. If that reduction is impossible, A is singular and has no inverse.",
    ],
    formula: "[A | I] → [I | A⁻¹]",
    example: [
      "For A = [[1, 1], [1, 2]], start with [1, 1 | 1, 0] and [1, 2 | 0, 1].",
      "Use R₂ ← R₂ − R₁ to get [0, 1 | −1, 1].",
      "Use R₁ ← R₁ − R₂ to get [1, 0 | 2, −1]. The left block is I, so A⁻¹ = [[2, −1], [−1, 1]].",
    ],
    question: "Use [A | I] to invert A = [[1, 2], [0, 1]].",
    answer: [
      "Write [1, 2 | 1, 0] and [0, 1 | 0, 1]. The pivots are already 1.",
      "Use R₁ ← R₁ − 2R₂. The first row becomes [1, 0 | 1, −2]. The second stays [0, 1 | 0, 1].",
      "Read the right block: A⁻¹ = [[1, −2], [0, 1]].",
    ],
  },
  {
    id: "system-sizes",
    title: "Overdetermined and underdetermined systems",
    theory: [
      "With m equations and n unknowns, m > n is overdetermined and m < n is underdetermined. These labels describe size. Use consistency and rank to determine the solution type.",
      "An overdetermined system can be inconsistent, in which case least squares can provide an approximate fit. An underdetermined real system that is consistent has a free variable and infinitely many solutions. An additional criterion, such as regularization, can help select a solution.",
    ],
    example: [
      "One unknown with x = 2 and x = 4 is overdetermined and inconsistent. There is no single x that meets both conditions.",
      "If both equations instead say x = 2, the system is still overdetermined but has one exact solution.",
      "For x + y = 3 there is one equation for two unknowns. Set y = t to get (x, y) = (3 − t, t), an infinite family.",
    ],
    question: "Classify a system with 5 equations and 3 unknowns. Can its size alone determine whether it has an exact solution?",
    answer: [
      "Since 5 > 3, the system is overdetermined.",
      "Size alone gives no consistency test. The extra equations may agree with a solution or contradict it. Compare the two ranks to decide.",
    ],
  },
  {
    id: "homogeneous-systems",
    title: "Homogeneous systems and the null space",
    theory: [
      "A homogeneous system is Ax = 0. The zero vector always solves it. The null space is the collection of all vectors x satisfying this equation.",
      "A nonzero solution exists when the columns of A are linearly dependent, so at least one variable is free. For square A this is equivalent to A being singular.",
    ],
    formula: "Null(A) = { x : Ax = 0 }\nNonzero solution exists ⇔ rank(A) < n",
    example: [
      "Use x + 2y = 0 and 2x + 4y = 0. The second row becomes zero after subtracting twice the first.",
      "Let y = t. The first equation gives x = −2t, so every solution is t(−2, 1).",
      "For t = 0, get the trivial solution. For t = 1, check −2 + 2 = 0 and −4 + 4 = 0 to verify a nonzero solution.",
    ],
    question: "Find the null space of the single equation 2x + y = 0 and give a nonzero solution.",
    answer: [
      "Let x = t. Then y = −2t, so Null(A) = {t(1, −2) : t is real}.",
      "For t = 1, the vector (1, −2) gives 2(1) − 2 = 0 and is nonzero.",
    ],
  },
  {
    id: "partial-pivoting",
    title: "Partial pivoting",
    theory: [
      "At the current pivot column, compare the absolute values from the current row down. Swap the row containing the largest absolute value into the pivot position.",
      "This avoids dividing by zero when a nonzero candidate exists, and reduces the risk of using a very small pivot. The chosen pivot keeps its original sign.",
    ],
    example: [
      "Suppose the candidates in the current column are 0, −8, and 3. Their absolute values are 0, 8, and 3.",
      "Swap the row containing −8 into the pivot position. Use −8, not 8, in elimination.",
      "To eliminate 3 below that pivot, the multiplier is 3/(−8) = −3/8. The updated entry is 3 − (−3/8)(−8) = 0.",
    ],
    question: "Which entry should be the pivot when the candidates are 0.01, −4, and 2? Explain.",
    answer: [
      "Compare 0.01, 4, and 2 in absolute value. The largest is 4.",
      "Swap in the row containing −4 and use −4 as the pivot. This avoids dividing by the small candidate 0.01.",
    ],
  },
  {
    id: "lu-decomposition",
    title: "LU decomposition and repeated solves",
    theory: [
      "When elimination proceeds without row swaps, A can be factored as LU. U is upper triangular and L is lower triangular with 1s on the diagonal and the elimination multipliers below it.",
      "To solve Ax = b after factoring, solve Ly = b by forward substitution and then Ux = y by back-substitution. Reuse L and U for new right-hand sides.",
    ],
    formula: "A = LU\nSolve Ly = b, then Ux = y.",
    example: [
      "Use A = [[2, 1], [4, 3]]. The first-column multiplier is 4/2 = 2.",
      "Apply R₂ ← R₂ − 2R₁. The new row is [4 − 4, 3 − 2] = [0, 1], giving U = [[2, 1], [0, 1]]. Put the multiplier into L = [[1, 0], [2, 1]].",
      "Verify LU. Its rows are [2, 1] and [2 × 2 + 1 × 0, 2 × 1 + 1 × 1] = [4, 3], which reproduce A.",
      "For b = [5, 11]ᵀ, Ly = b gives y₁ = 5 and y₂ = 11 − 2(5) = 1. Then Ux = y gives x₂ = 1 and 2x₁ + 1 = 5, so x₁ = 2.",
    ],
    question: "Factor A = [[1, 2], [3, 7]] as LU and verify your factors.",
    answer: [
      "The multiplier is 3/1 = 3. Subtract 3R₁ from R₂ to get [0, 7 − 6] = [0, 1].",
      "Therefore U = [[1, 2], [0, 1]] and L = [[1, 0], [3, 1]].",
      "Multiplication gives rows [1, 2] and [3 × 1 + 1 × 0, 3 × 2 + 1 × 1] = [3, 7].",
    ],
  },
  {
    id: "linear-regression",
    title: "Linear regression and the normal equation",
    theory: [
      "In a straight-line model, β₀ is the intercept and β₁ is the slope. A row of the design matrix X is [1, t] for input t. Least squares chooses coefficients that minimize the sum of squared prediction errors.",
      "The normal equation is a linear system for the coefficients. Solve that system directly, or solve the original least-squares problem with a method such as QR for better numerical stability.",
    ],
    formula: "ŷ = β₀ + β₁t\n(XᵀX)β = Xᵀy",
    example: [
      "Use the points (0, 1), (1, 2), and (2, 2). The rows of X are [1, 0], [1, 1], [1, 2], and y = [1, 2, 2]ᵀ.",
      "The entries of XᵀX follow the sums 3, 0 + 1 + 2 = 3, and 0² + 1² + 2² = 5. The entries of Xᵀy are 1 + 2 + 2 = 5 and 0(1) + 1(2) + 2(2) = 6.",
      "The normal equations are 3β₀ + 3β₁ = 5 and 3β₀ + 5β₁ = 6. Subtract the first from the second to get 2β₁ = 1.",
      "Then β₁ = 1/2 and 3β₀ = 5 − 3/2 = 7/2, so β₀ = 7/6. The fitted line is ŷ = 7/6 + t/2.",
    ],
    question: "Given 2β₀ + 2β₁ = 6 and 2β₀ + 4β₁ = 8, find the fitted line and its prediction at t = 3.",
    answer: [
      "Subtract the first equation from the second: 2β₁ = 2, so β₁ = 1.",
      "Use the first equation: 2β₀ + 2 = 6, so β₀ = 2.",
      "The fitted line is ŷ = 2 + t. At t = 3 it predicts 5.",
    ],
  },
  {
    id: "computational-complexity",
    title: "Computational cost and factor reuse",
    theory: [
      "For a dense square system with n unknowns, forward elimination grows cubically, O(n³). Back-substitution grows quadratically, O(n²). These describe growth rates rather than exact operation counts.",
      "After LU is available, solving with one new right-hand side uses two triangular solves, so the per-right-hand-side cost stays O(n²).",
    ],
    formula: "Forward elimination: O(n³)\nBack-substitution: O(n²)\nNew right-hand side with existing LU: O(n²)",
    example: [
      "Multiply the problem size by 10. The cubic model grows from n³ to (10n)³ = 1,000n³.",
      "The quadratic model grows from n² to (10n)² = 100n².",
      "This is why saving the factors matters when the same A appears with many different constant columns.",
    ],
    question: "If the system size doubles, what are the growth factors for forward elimination and back-substitution?",
    answer: [
      "Forward elimination grows by 2³ = 8 under the cubic model.",
      "Back-substitution grows by 2² = 4 under the quadratic model.",
    ],
  },
  {
    id: "machine-learning-applications",
    title: "Linear systems in machine learning",
    theory: [
      "Linear and ridge regression use linear systems to fit coefficients. Neural networks rely on matrix-vector operations and may use linear systems during training. PageRank can be formulated as a linear system.",
      "PCA finds directions using eigenvectors. The equation Av = λv can be rewritten as (A − λI)v = 0, a homogeneous system. SVM optimization uses linear algebra, and Kalman filters repeatedly perform linear-system calculations.",
    ],
    example: [
      "Suppose a candidate PCA direction v satisfies Av = λv. Move the right side to the left: Av − λv = 0.",
      "Since Iv = v, factor v to get (A − λI)v = 0. Finding a nonzero direction then amounts to finding a nonzero vector in that null space.",
      "Contrast that with linear regression, where the normal equation has right-hand side Xᵀy and solves for fit coefficients.",
    ],
    question: "Explain how linear regression and PCA each connect to a linear system.",
    answer: [
      "Linear regression can solve (XᵀX)β = Xᵀy to find the coefficients of a least-squares fit.",
      "PCA uses eigenvectors for important directions. Rearranging Av = λv gives the homogeneous system (A − λI)v = 0.",
    ],
  },
];

export const theoryTest = [
  {
    marks: 4,
    id: "exam-1",
    question: "For x + 2y − z = 4, 2x − y + 3z = 9, and −x + 3y + 2z = −2, write the coefficient matrix, unknown and constant columns, and augmented matrix.",
    answer: [
      "Read across each equation in x, y, z order: A = [[1, 2, −1], [2, −1, 3], [−1, 3, 2]]. [1 mark]",
      "The unknown column is [x, y, z]ᵀ. [1 mark]",
      "The right-hand column is b = [4, 9, −2]ᵀ. [1 mark]",
      "Join the blocks row by row: [1, 2, −1 | 4], [2, −1, 3 | 9], [−1, 3, 2 | −2]. [1 mark]",
    ],
  },
  {
    marks: 4,
    id: "exam-2",
    question: "Solve x + y + z = 6, 2x + 3y + z = 11, and x + 2y + 3z = 14 by Gaussian elimination and back-substitution. Show the row operations.",
    answer: [
      "Write the augmented rows [1, 1, 1 | 6], [2, 3, 1 | 11], and [1, 2, 3 | 14]. [1 mark]",
      "Use R₂ ← R₂ − 2R₁ and R₃ ← R₃ − R₁ to obtain [0, 1, −1 | −1] and [0, 1, 2 | 8]. [1 mark]",
      "Use R₃ ← R₃ − R₂ to get [0, 0, 3 | 9]. Thus z = 3. [1 mark]",
      "Then y − 3 = −1 gives y = 2, and x + 2 + 3 = 6 gives x = 1. [1 mark]",
    ],
  },
  {
    marks: 4,
    id: "exam-3",
    question: "Compare x + 2y = 3 and 2x + 4y = b for b = 6 and b = 9. Give both ranks and classify each system.",
    answer: [
      "Use R₂ ← R₂ − 2R₁ to get [0, 0 | b − 6]. The coefficient rank is 1 in both cases. [1 mark]",
      "For b = 6, the new row is zero, so the augmented rank is also 1. [1 mark]",
      "One pivot for two unknowns leaves y free. The system has infinitely many solutions (3 − 2t, t). [1 mark]",
      "For b = 9, the row says 0 = 3. The augmented rank is 2 and the system has no solution. [1 mark]",
    ],
  },
  {
    marks: 4,
    id: "exam-4",
    question: "Factor A = [[2, 1], [4, 3]] as LU, and use the factors to solve Ax = [5, 11]ᵀ.",
    answer: [
      "The multiplier is 4/2 = 2. Use R₂ ← R₂ − 2R₁ to obtain U = [[2, 1], [0, 1]]. [1 mark]",
      "Store the multiplier below the diagonal of L: L = [[1, 0], [2, 1]]. [1 mark]",
      "Solve Ly = b: y₁ = 5 and 2(5) + y₂ = 11, so y₂ = 1. [1 mark]",
      "Solve Ux = y: x₂ = 1 and 2x₁ + 1 = 5, so x₁ = 2 and x = [2, 1]ᵀ. [1 mark]",
    ],
  },
  {
    marks: 4,
    id: "exam-5",
    question: "Explain partial pivoting, define a homogeneous system, state the costs of forward elimination and back-substitution, and say what the normal equation solves for.",
    answer: [
      "Partial pivoting swaps in the row with the largest absolute entry in the current pivot column from the current row down. [1 mark]",
      "A homogeneous system has zero right-hand side, Ax = 0, so the zero vector always solves it. [1 mark]",
      "For a dense n × n system, forward elimination is O(n³) and back-substitution is O(n²). [1 mark]",
      "The normal equation solves for the coefficients of a least-squares fit, such as the intercept and slope of a line. [1 mark]",
    ],
  },
];
