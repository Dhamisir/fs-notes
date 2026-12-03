export const weekPath = "/data-science/module-2/linear-algebra/week-4";

export const topics = [
  {
    id: "homogeneous-systems",
    title: "Homogeneous systems",
    theory: [
      "A homogeneous system has zero on the right of every equation. In Ax = 0, A stores the coefficients and x is the column of unknowns.",
      "Putting every unknown equal to zero always satisfies the equations. Over the real numbers, a homogeneous system has either one solution or infinitely many.",
    ],
    formula: "Ax = 0",
    example: [
      "Consider x + y = 0 and 2x − y = 0. Since both constants are zero, this system is homogeneous.",
      "Substitute x = y = 0. The first left side is 0 + 0 = 0, and the second is 2(0) − 0 = 0.",
      "Adding the equations gives 3x = 0, so x = 0. The first equation then gives y = 0. Here the zero solution is the only one.",
    ],
    question: "Is x + y = 0 and 2x − y = 3 homogeneous? Does the zero vector solve it?",
    answer: [
      "The second constant is 3, so the right-hand vector (0, 3) is nonzero and the system is non-homogeneous.",
      "At (0, 0), the second left-hand side is 0, which does not equal 3.",
    ],
  },
  {
    id: "trivial-and-nontrivial",
    title: "Trivial and non-trivial solutions",
    theory: [
      "The trivial solution has every unknown equal to zero. A non-trivial solution has at least one nonzero unknown and still satisfies Ax = 0.",
      "A non-trivial solution exists exactly when there is a free variable, or rank(A) < n. If there are fewer equations than unknowns, this is guaranteed. For square A, it is equivalent to det(A) = 0.",
    ],
    formula: "Non-trivial solution ⇔ rank(A) < n\nFor square A: non-trivial solution ⇔ det(A) = 0",
    example: [
      "Take x + y + z = 0 and y − z = 0. There are three unknowns and only two equations.",
      "Set z = t. The second equation gives y = t, and the first gives x = −2t. The solution is t(−2, 1, 1).",
      "At t = 0 the solution is trivial. At t = 1 the nonzero vector (−2, 1, 1) satisfies both equations: −2 + 1 + 1 = 0 and 1 − 1 = 0.",
    ],
    question: "For x + 2y = 0, give the trivial solution and one non-trivial solution. Explain why both are homogeneous solutions.",
    answer: [
      "The trivial solution is (0, 0), since 0 + 2(0) = 0.",
      "Choose y = 1 to get x = −2. The non-trivial solution (−2, 1) gives −2 + 2(1) = 0. Both solve the same zero-right-hand-side equation.",
    ],
  },
  {
    id: "solving-homogeneous",
    title: "Solving homogeneous systems by elimination",
    theory: [
      "Row-reduce A to echelon form. Pivot columns identify pivot variables. A column without a pivot identifies a free variable.",
      "Assign one parameter to each free variable, then back-substitute to express the pivot variables. Verify the resulting vector in the original equations.",
    ],
    example: [
      "Start with coefficient rows [1, 2, −1], [2, 4, 1], and [1, 2, 2], all with constant 0.",
      "Use R₂ ← R₂ − 2R₁ and R₃ ← R₃ − R₁. Both updated rows are [0, 0, 3]. Subtract the new R₂ from R₃ to obtain a zero row.",
      "The pivots are in columns 1 and 3. Let y = t. Row 2 gives 3z = 0, so z = 0. Row 1 gives x + 2t = 0, so x = −2t.",
      "The solution is t(−2, 1, 0). Substitution gives −2t + 2t, −4t + 4t, and −2t + 2t, all zero.",
    ],
    question: "Solve x + y − z = 0 and 2x + 2y − z = 0. Identify the free variable.",
    answer: [
      "Subtract twice the first row from the second to obtain [0, 0, 1 | 0], so z = 0.",
      "Column 2 has no pivot. Set y = t, giving x = −t, and write the solution as t(−1, 1, 0).",
    ],
  },
  {
    id: "homogeneous-geometry",
    title: "Geometry of homogeneous solutions",
    theory: [
      "The null space is the set of all solutions of Ax = 0. It contains the origin. It is closed under addition and scaling, so it is a subspace.",
      "The number of free variables gives its dimension. Zero free variables give just the origin, one gives a line through it, and two give a plane through it.",
    ],
    formula: "Au = Av = 0 ⇒ A(u + v) = 0 and A(cu) = 0",
    example: [
      "Solve x + y = 0 by setting y = t. That gives (x, y) = t(−1, 1), a line through the origin.",
      "The points (−1, 1) and (−2, 2) lie on the line. Their sum (−3, 3) also satisfies x + y = 0.",
      "Multiplying (−1, 1) by −2 gives (2, −2), another point on the line. This illustrates both closure rules.",
    ],
    question: "Describe the geometry of x + y + z = 0 in ℝ³. How many parameters are needed?",
    answer: [
      "Set y = s and z = t, then x = −s − t. The solution is s(−1, 1, 0) + t(−1, 0, 1).",
      "There are two independent free directions, so the solutions form a plane through the origin.",
    ],
  },
  {
    id: "homogeneous-applications",
    title: "Real-world applications of homogeneous systems",
    theory: [
      "Conservation gives a zero balance: atoms entering minus atoms leaving, or current and traffic flowing in minus the amount flowing out.",
      "An eigenvector satisfies (A − λI)v = 0 with v ≠ 0. For a square A, a nonzero eigenvector is possible when det(A − λI) = 0. A nonzero vector in the null space of a data matrix also reveals a relationship among its features.",
    ],
    formula: "Inflow − outflow = 0\nAv = λv ⇒ (A − λI)v = 0",
    example: [
      "Write ethane combustion as a C₂H₆ + b O₂ → c CO₂ + d H₂O. Balance C, H, and O separately: 2a − c = 0, 6a − 2d = 0, and 2b − 2c − d = 0.",
      "The first two equations give c = 2a and d = 3a. The third then gives 2b = 4a + 3a = 7a.",
      "Choose a = 2 to obtain b = 7, c = 4, d = 6. Both sides now have 4 carbon atoms, 12 hydrogen atoms, and 14 oxygen atoms.",
    ],
    question: "At a junction, 12 and 8 cars per minute flow in. Write the zero-balance equation and find the required outflow q.",
    answer: [
      "With outflow counted negatively, the balance is 12 + 8 − q = 0.",
      "Rearrange to find q = 20 cars per minute. Kirchhoff’s current law uses the same balance for electrical current.",
    ],
  },
  {
    id: "equivalent-systems",
    title: "Equivalent systems of equations",
    theory: [
      "Systems in the same unknowns are equivalent if they have exactly the same solution set. They can have different equations and still be equivalent.",
      "Two inconsistent systems in the same unknowns are equivalent because both solution sets are empty.",
    ],
    example: [
      "Take x + y = 3 and x − y = 1. Adding the equations gives 2x = 4, so x = 2 and y = 1.",
      "Now consider x = 2 and y = 1. This system has the same single solution.",
      "Both systems describe the same pair (2, 1), so they are equivalent.",
    ],
    question: "Are x + y = 2 and 2x + 2y = 4 equivalent as single-equation systems in x and y? Explain.",
    answer: [
      "Divide the second equation by 2 to recover x + y = 2.",
      "The division is reversible. Every solution of either equation solves the other, so the systems are equivalent.",
    ],
  },
  {
    id: "elementary-row-operations",
    title: "Elementary row operations",
    theory: [
      "Swap two rows, scale a row by a nonzero number, or add a multiple of one row to a different row. Apply the operation to the right-hand column as well.",
      "Each operation is reversible. Swap again, multiply by the reciprocal, or subtract the multiple to undo it. Scaling by zero loses information.",
    ],
    formula: "Rᵢ ↔ Rⱼ\nRᵢ ← cRᵢ, c ≠ 0\nRᵢ ← Rᵢ + cRⱼ, i ≠ j",
    example: [
      "Start with [0, 2 | 4] and [1, 3 | 7]. Swap rows to put the 1 in the first pivot position.",
      "Scale the second row by 1/2 to get [0, 1 | 2].",
      "Use R₁ ← R₁ − 3R₂. The first row becomes [1, 0 | 7 − 6] = [1, 0 | 1]. Undoing this step means adding 3R₂ back to R₁.",
    ],
    question: "Starting with R₁ = [1, 2 | 4] and R₂ = [3, 7 | 13], apply R₂ ← R₂ − 3R₁. How do you reverse it?",
    answer: [
      "Subtract [3, 6 | 12] from [3, 7 | 13] to obtain [0, 1 | 1].",
      "Add 3R₁ to the new R₂ to recover [3, 7 | 13].",
    ],
  },
  {
    id: "preconditioning",
    title: "Equivalence and preconditioning",
    theory: [
      "An invertible left multiplier M transforms Ax = b into MAx = Mb without changing the solutions. Multiply by M⁻¹ to reverse it. A singular multiplier can lose constraints.",
      "Every elementary row operation can be performed by an elementary matrix. Preconditioning chooses an equivalent form with better numerical behavior, which can help iterative methods converge faster.",
      "Changing variables acts on the unknowns. For x = Sy, solve ASy = b, then convert back using x = Sy. This differs from left-multiplying both sides.",
    ],
    formula: "Ax = b ⇔ MAx = Mb, for invertible M\nChange of variables: x = Sy ⇒ ASy = b",
    example: [
      "Take A = [[1, 2], [3, 7]], b = [4, 13]ᵀ, and M = [[1, 0], [−3, 1]]. The second row of M replaces R₂ with R₂ − 3R₁.",
      "Compute MA = [[1, 2], [0, 1]] and Mb = [4, 1]ᵀ. In the second equation the coefficient is 7 − 3(2) = 1 and the constant is 13 − 3(4) = 1.",
      "The new system gives y = 1 and x = 2. Adding 3R₁ back to R₂ recovers the original system.",
    ],
    question: "What can go wrong if you pre-multiply x = 2, y = 3 by M = [[1, 0], [0, 0]]?",
    answer: [
      "The new equations are x = 2 and 0 = 0. The second constraint disappeared.",
      "The new system accepts (2, 0), which did not solve the original. M is singular, so it cannot be reversed.",
    ],
  },
  {
    id: "nonhomogeneous-systems",
    title: "Non-homogeneous systems",
    theory: [
      "Ax = b is non-homogeneous when b ≠ 0. It may have no solution, one solution, or infinitely many solutions. The zero vector cannot solve it.",
      "Keep the right-hand side in the augmented matrix. A row [0, …, 0 | c] with nonzero c is a contradiction. A zero row with zero constant adds no constraint.",
    ],
    formula: "Ax = b, b ≠ 0\n[0, …, 0 | c] with c ≠ 0 ⇒ no solution",
    example: [
      "Take x + 2y = 1 and 2x + 4y = 5. Use R₂ ← R₂ − 2R₁ on [A | b].",
      "The new row is [0, 0 | 5 − 2(1)] = [0, 0 | 3], which would require 0 = 3. The system is inconsistent.",
      "If the second constant were 2 instead, the same operation would give 0 = 0. Then y would be free and x = 1 − 2y.",
    ],
    question: "How many solutions do x + y = 5 and x − y = 1 have? Find the solution.",
    answer: [
      "Add the equations to remove y: 2x = 6, so x = 3.",
      "Substitute into x + y = 5 to get y = 2. The only solution is (3, 2).",
    ],
  },
  {
    id: "particular-plus-homogeneous",
    title: "Particular plus homogeneous solutions",
    theory: [
      "A particular solution xₚ is any one solution of Ax = b. For a consistent system, setting all free variables to zero is one way to find it.",
      "Add any xₕ with Axₕ = 0 to get another solution. Conversely, subtracting xₚ from any solution leaves a null-space vector, so this gives every solution.",
    ],
    formula: "Axₚ = b, Axₕ = 0\nAll solutions: x = xₚ + xₕ",
    example: [
      "Take x + 2y = 4. Set the free variable y = 0 to get the particular solution (4, 0).",
      "The corresponding homogeneous equation is x + 2y = 0. With y = t it gives (−2t, t).",
      "Add the vectors to obtain (4 − 2t, t). Substitution gives (4 − 2t) + 2t = 4 for every t.",
    ],
    question: "For x − y = 3, find one particular solution and express the full solution as particular plus homogeneous.",
    answer: [
      "Set y = 0 to get xₚ = (3, 0).",
      "For x − y = 0, use y = t and x = t. The complete solution is (3, 0) + t(1, 1).",
    ],
  },
  {
    id: "shifted-null-space",
    title: "Geometry of solution sets",
    theory: [
      "A consistent non-homogeneous solution set is the null space translated by a particular solution xₚ. It keeps the null space’s directions and dimension.",
      "Moving along a null-space direction leaves Ax unchanged. For b ≠ 0, the translated set does not contain the origin and is an affine set.",
    ],
    formula: "Solution set = xₚ + Null(A)\nA(x + v) = Ax when Av = 0",
    example: [
      "The equation x + y = 0 gives the line t(−1, 1) through the origin.",
      "The equation x + y = 2 has a particular point (2, 0), giving (2, 0) + t(−1, 1). This is a parallel line shifted away from the origin.",
      "Starting at (2, 0), add (−1, 1) to reach (1, 1). Both points give x + y = 2.",
    ],
    question: "For x + y = 4, describe the solution set and explain why it is not a subspace.",
    answer: [
      "Pick xₚ = (4, 0). The direction is (−1, 1), so the solution set is the line (4, 0) + t(−1, 1).",
      "It is parallel to x + y = 0 but excludes the origin, which gives 0 rather than 4.",
    ],
  },
  {
    id: "general-solutions",
    title: "General solution problems",
    theory: [
      "For Ax = b, row-reduce [A | b] and check for contradictions. Identify the free columns, assign parameters, and back-substitute.",
      "Separate the constant vector from the parameter directions. Check that A maps the constant vector to b and each parameter direction to zero.",
    ],
    example: [
      "Use the Week 4 practice system x + 2y − z = 1, 2x + 4y + z = 5, and x + 2y + 2z = 4.",
      "Use R₂ ← R₂ − 2R₁ and R₃ ← R₃ − R₁. Both rows become [0, 0, 3 | 3]. Subtract R₂ from R₃ to get a zero row.",
      "The pivots are in columns 1 and 3. Set y = t. Row 2 gives z = 1, and row 1 gives x = 2 − 2t.",
      "Write (x, y, z) = (2, 0, 1) + t(−2, 1, 0). The constant gives left sides 1, 5, 4. The parameter direction gives zero in each row.",
    ],
    question: "Solve x + y + z = 4 and 2x + y + 3z = 7 in vector form.",
    answer: [
      "Subtract the first equation from the second: x + 2z = 3. Set z = t, giving x = 3 − 2t.",
      "Substitute into the first equation: y = 4 − (3 − 2t) − t = 1 + t.",
      "The general solution is (3, 1, 0) + t(−2, 1, 1). The constant gives (4, 7), and the direction gives (0, 0).",
    ],
  },
  {
    id: "rank",
    title: "Rank of a matrix",
    theory: [
      "Rank counts pivots after row reduction. It equals the number of independent rows and also the number of independent columns.",
      "The rank of an m × n matrix is at most min(m, n), and transposing preserves rank. Ax = b is consistent exactly when the coefficient and augmented ranks agree.",
    ],
    formula: "rank(A) = number of pivots ≤ min(m, n)\nrank(Aᵀ) = rank(A)\nAx = b consistent ⇔ rank(A) = rank([A | b])",
    example: [
      "Use A = [[1, 2], [2, 4]]. Subtract twice the first row from the second to get [[1, 2], [0, 0]].",
      "Only the first row has a pivot, so rank(A) = 1. The second row gave no independent constraint.",
      "The 3 × 3 identity has three pivots and rank 3. Count pivots rather than entries.",
    ],
    question: "Find the rank of [[1, 2, 0], [2, 4, 1], [1, 2, 1]].",
    answer: [
      "Use R₂ ← R₂ − 2R₁ and R₃ ← R₃ − R₁. Both updated rows are [0, 0, 1].",
      "Subtract R₂ from R₃. There are pivots in columns 1 and 3, so the rank is 2.",
    ],
  },
  {
    id: "nullity",
    title: "Nullity of a matrix",
    theory: [
      "Nullity is the dimension of Null(A). In Ax = 0 it counts free variables, or columns with no pivot.",
      "With nullity zero, the homogeneous system has only the trivial solution. A consistent system with the same A then has a unique solution.",
    ],
    formula: "nullity(A) = dim Null(A) = number of free columns",
    example: [
      "Use the echelon rows [1, 2, 0, 1] and [0, 0, 1, 1]. The pivots are in columns 1 and 3.",
      "Columns 2 and 4 are free, so set x₂ = s and x₄ = t. The pivot equations give x₁ = −2s − t and x₃ = −t.",
      "The solution is s(−2, 1, 0, 0) + t(−1, 0, −1, 1). There are two free parameters, so nullity is 2.",
    ],
    question: "For the single homogeneous equation x + y + z = 0, give the nullity and a parameterization.",
    answer: [
      "There is one pivot and two free columns, so the nullity is 2.",
      "Set y = s and z = t, giving (x, y, z) = s(−1, 1, 0) + t(−1, 0, 1).",
    ],
  },
  {
    id: "rank-nullity",
    title: "Rank–nullity theorem",
    theory: [
      "For a matrix with n columns, every column is either a pivot column or a free column after elimination. Rank counts the first group, nullity the second.",
      "Use the column count rather than the row count. For a consistent Ax = b, the nullity gives the number of free parameters.",
    ],
    formula: "rank(A) + nullity(A) = n, the number of columns",
    example: [
      "A matrix with five columns and three pivots has rank 3.",
      "The other 5 − 3 = 2 columns are free, so nullity is 2 and 3 + 2 = 5.",
      "Any consistent system with this coefficient matrix has two free parameters and infinitely many solutions.",
    ],
    question: "A 4 × 7 matrix has rank 4. Find its nullity and explain what it says about Ax = 0.",
    answer: [
      "There are 7 columns, so nullity = 7 − 4 = 3.",
      "The homogeneous system has three independent free parameters and therefore infinitely many solutions.",
    ],
  },
  {
    id: "machine-learning-applications",
    title: "Rank, nullity, and machine-learning features",
    theory: [
      "Rows of a data matrix X represent samples and columns represent features. Rank measures independent feature directions. Nullity counts independent linear relations among columns.",
      "Exact unit conversions, such as centimetres to inches, create dependent feature columns. With such a dependency, distinct coefficient vectors can give the same predictions and XᵀX is singular.",
      "Options include dropping redundant features, using regularization, or reducing dimension. If there are n samples and p > n features, rank(X) ≤ n and nullity(X) ≥ p − n.",
    ],
    formula: "Xv = 0 ⇒ X(β + v) = Xβ\nnullity(X) = feature count − rank(X)",
    example: [
      "Suppose five features describe height in two units, weight in two units, and age. Exact unit conversions add no independent directions.",
      "If height, weight, and age are independent, rank is 3, so nullity is 5 − 3 = 2. Rounding measured values can make a dependency approximate rather than exact.",
      "For an exact duplicate feature, shifting a coefficient by +1 on one copy and −1 on the other leaves every prediction unchanged. The individual coefficients are not uniquely identifiable from the predictions.",
    ],
    question: "A data matrix has 4 samples and 7 features. What is the minimum nullity, and why can dependent columns cause trouble for regression?",
    answer: [
      "The rank is at most 4, so the nullity is at least 7 − 4 = 3.",
      "A nonzero null-space vector can be added to the coefficients without changing predictions. This prevents unique recovery of every individual coefficient from the data alone.",
    ],
  },
];

export const theoryTest = [
  {
    marks: 4,
    id: "exam-1",
    question: "For x + y + z = 0 and 2x + 2y + 2z = 0, write the coefficient rows, parameterize all solutions, and give a trivial and a non-trivial solution.",
    answer: [
      "The coefficient rows are [1, 1, 1] and [2, 2, 2], with both constants zero. [1 mark]",
      "Subtract twice the first row from the second to get a zero row. Columns 2 and 3 are free. [1 mark]",
      "Set y = s and z = t, so x = −s − t and the solution is (−s − t, s, t). [1 mark]",
      "The trivial solution uses s = t = 0. Choosing s = 1 and t = 0 gives (−1, 1, 0), which gives zero in both equations. [1 mark]",
    ],
  },
  {
    marks: 4,
    id: "exam-2",
    question: "Use elementary row operations to solve x + 2y − z = 1, 2x + 4y + z = 5, and x + 2y + 2z = 4.",
    answer: [
      "Start with [1, 2, −1 | 1], [2, 4, 1 | 5], and [1, 2, 2 | 4]. [1 mark]",
      "Use R₂ ← R₂ − 2R₁ and R₃ ← R₃ − R₁. Each becomes [0, 0, 3 | 3]. [1 mark]",
      "Subtract the new R₂ from R₃ to get a zero row. Then 3z = 3 gives z = 1 and column 2 is free. [1 mark]",
      "Set y = t. From x + 2t − 1 = 1, obtain x = 2 − 2t. Thus the solution is (2 − 2t, t, 1). [1 mark]",
    ],
  },
  {
    marks: 4,
    id: "exam-3",
    question: "For x + y + z = 4 and 2x + y + 3z = 7, find a particular solution, a homogeneous solution family, and the full solution.",
    answer: [
      "Subtract the first equation from the second to get x + 2z = 3. Set z = 0, giving x = 3 and y = 1. [1 mark]",
      "For the homogeneous system, subtraction gives x + 2z = 0. Set z = t, so x = −2t and y = t. [1 mark]",
      "Add the particular point and homogeneous direction: (3, 1, 0) + t(−2, 1, 1). [1 mark]",
      "The constant vector produces right-hand sides 4 and 7, and the direction produces −2 + 1 + 1 = 0 and −4 + 1 + 3 = 0. [1 mark]",
    ],
  },
  {
    marks: 4,
    id: "exam-4",
    question: "For A with rows [1, 2, 0, 1], [2, 4, 1, 3], and [1, 2, 1, 2], row-reduce and calculate rank and nullity. Verify the theorem.",
    answer: [
      "Apply R₂ ← R₂ − 2R₁ and R₃ ← R₃ − R₁. Both updated rows are [0, 0, 1, 1]. [1 mark]",
      "Subtract R₂ from R₃. The remaining pivots are in columns 1 and 3, so rank(A) = 2. [1 mark]",
      "Columns 2 and 4 are free. There are two free variables, so nullity(A) = 2. [1 mark]",
      "Verify rank(A) + nullity(A) = 2 + 2 = 4, the number of columns. [1 mark]",
    ],
  },
  {
    marks: 4,
    id: "exam-5",
    question: "Compare the solution geometry of x + y = 0 and x + y = 2. Explain what rank and nullity tell you when data columns are dependent.",
    answer: [
      "For x + y = 0, the solutions are t(−1, 1), a line through the origin. [1 mark]",
      "For x + y = 2, the solutions are (2, 0) + t(−1, 1), a parallel line shifted away from the origin. [1 mark]",
      "Rank counts independent feature directions. Dependent columns contribute fewer independent directions than there are features. [1 mark]",
      "Nullity counts independent column relations. Moving the coefficients along a null-space direction leaves the predictions unchanged. [1 mark]",
    ],
  },
];
