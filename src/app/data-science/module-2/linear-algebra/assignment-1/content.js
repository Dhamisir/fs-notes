export const assignment = [
  {
    number: 1,
    title: "Matrix operations",
    data: "A = [[1, 2, 0], [0, 1, 1], [0, 0, 1]]\nB = [[1, 0, 0], [1, 1, 0], [0, 0, 1]]\nb = (4, 3, 1)ᵀ",
    parts: [
      {
        id: "1a",
        title: "Multiply and transpose",
        marks: 5,
        prompt: "Find AB and BA, compare them, and verify (AB)ᵀ = BᵀAᵀ by computing both sides.",
        answer: [
          "To find entry (i, j) of a product, take row i of the left matrix and column j of the right matrix. For (AB)₁₁, this gives 1 × 1 + 2 × 1 + 0 × 0 = 1 + 2 = 3.",
          "The columns of B are (1, 1, 0)ᵀ, (0, 1, 0)ᵀ and (0, 0, 1)ᵀ. So column 1 of AB adds columns 1 and 2 of A, and the other columns are copied. AB = [[3, 2, 0], [1, 1, 1], [0, 0, 1]].",
          "The rows of B are (1, 0, 0), (1, 1, 0) and (0, 0, 1). So row 2 of BA adds rows 1 and 2 of A, giving (1 + 0, 2 + 1, 0 + 1) = (1, 3, 1). BA = [[1, 2, 0], [1, 3, 1], [0, 0, 1]]. The top-left entries are 3 and 1, so AB ≠ BA.",
          "Turn each column of AB into a row. The three columns (3, 1, 0)ᵀ, (2, 1, 0)ᵀ and (0, 1, 1)ᵀ give (AB)ᵀ = [[3, 1, 0], [2, 1, 0], [0, 1, 1]].",
          "Bᵀ = [[1, 1, 0], [0, 1, 0], [0, 0, 1]] and Aᵀ = [[1, 0, 0], [2, 1, 0], [0, 1, 1]]. Row 1 of BᵀAᵀ adds rows 1 and 2 of Aᵀ, giving (3, 1, 0). Rows 2 and 3 copy the corresponding rows of Aᵀ. This gives the same matrix as (AB)ᵀ.",
        ],
      },
      {
        id: "1b",
        title: "Invert A and solve Ax = b",
        marks: 5,
        prompt: "Use Gauss–Jordan elimination on [A | I], then use A⁻¹ to solve the system and verify by substitution.",
        answer: [
          "Start with [A | I]. Every row operation must affect both halves. The rows are (1, 2, 0 | 1, 0, 0), (0, 1, 1 | 0, 1, 0), and (0, 0, 1 | 0, 0, 1).",
          "Use R₂ ← R₂ − R₃. The second row becomes (0, 1, 0 | 0, 1, −1). This clears the entry above the third pivot.",
          "Use R₁ ← R₁ − 2R₂ with the updated row 2. The left side of row 1 becomes (1, 0, 0), and the right side becomes (1, 0 − 2, 0 − 2(−1)) = (1, −2, 2). The left block is now I, so A⁻¹ = [[1, −2, 2], [0, 1, −1], [0, 0, 1]].",
          "Multiply x = A⁻¹b. The entries are (4 − 6 + 2, 3 − 1, 1) = (0, 2, 1)ᵀ.",
          "Check in the original system. A(0, 2, 1)ᵀ = (0 + 2 × 2 + 0, 0 + 2 + 1, 0 + 0 + 1)ᵀ = (4, 3, 1)ᵀ = b.",
        ],
      },
    ],
  },
  {
    number: 2,
    title: "Quadratic curve fitting",
    data: "Model: y = c₀ + c₁x + c₂x²\nObservations: (1, 2), (2, 3), (3, 6)",
    parts: [
      {
        id: "2a",
        title: "Fit the three observations",
        marks: 6,
        prompt: "Build the augmented system and find the three coefficients by Gaussian elimination and back-substitution.",
        answer: [
          "Each observation contributes the row (1, x, x² | y). Substitution gives c₀ + c₁ + c₂ = 2, c₀ + 2c₁ + 4c₂ = 3, and c₀ + 3c₁ + 9c₂ = 6.",
          "Subtract row 1 from rows 2 and 3. The new rows are (0, 1, 3 | 1) and (0, 2, 8 | 4). Both have zero in the c₀ column.",
          "Subtract twice the new row 2 from row 3. The last row becomes (0, 0, 8 − 6 | 4 − 2) = (0, 0, 2 | 2). Each coefficient column now has a pivot, so there is one solution.",
          "Work upward. Row 3 gives 2c₂ = 2, so c₂ = 1. Row 2 gives c₁ + 3(1) = 1, so c₁ = −2. Row 1 gives c₀ − 2 + 1 = 2, so c₀ = 3.",
          "The model is y = x² − 2x + 3. Substituting x = 1, 2 and 3 gives 1 − 2 + 3 = 2, 4 − 4 + 3 = 3 and 9 − 6 + 3 = 6.",
        ],
      },
      {
        id: "2b",
        title: "Compare a conflict with a duplicate",
        marks: 4,
        prompt: "Replace (3, 6) with (2, 5), then repeat with (2, 3). Use elimination and pivots to explain how many solutions each system has.",
        answer: [
          "With (2, 5), rows 2 and 3 have the same coefficients (1, 2, 4) and right sides 3 and 5. Subtract row 1 from both to get (0, 1, 3 | 1) and (0, 1, 3 | 3).",
          "Subtract the new row 2 from row 3 to get (0, 0, 0 | 2). The only pivot in that row is in the augmented column, giving 0 = 2. A function cannot pass through both (2, 3) and (2, 5), so this system is inconsistent.",
          "If the third point is another (2, 3), both reduced rows are (0, 1, 3 | 1). Subtracting them gives a completely zero row, so there is no contradiction.",
          "Only the c₀ and c₁ columns have pivots. Set the free coefficient c₂ = t. Then c₁ + 3t = 1 gives c₁ = 1 − 3t, and c₀ + (1 − 3t) + t = 2 gives c₀ = 1 + 2t.",
          "The family is y = (1 + 2t) + (1 − 3t)x + tx². Any real t satisfies the equations. If a degree-two model is required, choose any nonzero t. All these curves meet at the same two distinct points.",
        ],
      },
    ],
  },
  {
    number: 3,
    title: "User engagement and steady state",
    data: "P = [[0.8, 0.3], [0.2, 0.7]]\nState order: (active, inactive)ᵀ",
    parts: [
      {
        id: "3a",
        title: "Diagonalize the transition matrix",
        marks: 5,
        prompt: "Find the characteristic polynomial, both eigenvalues and eigenvectors, and matrices S, D and S⁻¹ such that P = SDS⁻¹.",
        answer: [
          "Compute det(P − λI) = (0.8 − λ)(0.7 − λ) − 0.3 × 0.2 = λ² − 1.5λ + 0.56 − 0.06 = λ² − 1.5λ + 0.5.",
          "Factor (λ − 1)(λ − 0.5) = 0, yielding λ = 1 and λ = 0.5.",
          "For λ = 1, the first row of P − I gives −0.2x + 0.3y = 0. The other row is its negative. Take v₁ = (3, 2)ᵀ. For λ = 0.5, the first row gives 0.3x + 0.3y = 0 and the second gives the same constraint. Take v₂ = (1, −1)ᵀ.",
          "Put v₁ and v₂ into S = [[3, 1], [2, −1]] and keep the matching order in D = diag(1, 0.5). Since det(S) = −3 − 2 = −5, the inverse is (−1/5)[[−1, −1], [−2, 3]] = [[0.2, 0.2], [0.4, −0.6]].",
          "Check the factorization. SD = [[3, 0.5], [2, −0.5]]. Multiplying by S⁻¹ gives [[0.6 + 0.2, 0.6 − 0.3], [0.4 − 0.2, 0.4 + 0.3]] = P.",
        ],
      },
      {
        id: "3b",
        title: "Track the first two days and the limit",
        marks: 5,
        prompt: "Start with all users active. Find the day 1 and day 2 distributions, then solve Px = x and explain eigenvalue 1.",
        answer: [
          "The start is x₀ = (1, 0)ᵀ. Each column of P gives the next-day probabilities from one state. Thus x₁ = Px₀ = (0.8 × 1 + 0.3 × 0, 0.2 × 1 + 0.7 × 0)ᵀ = (0.8, 0.2)ᵀ.",
          "For day 2, multiply again: x₂ = (0.8 × 0.8 + 0.3 × 0.2, 0.2 × 0.8 + 0.7 × 0.2)ᵀ = (0.64 + 0.06, 0.16 + 0.14)ᵀ = (0.7, 0.3)ᵀ.",
          "Write x = (a, i)ᵀ and require Px = x with a + i = 1. The first row gives 0.8a + 0.3i = a, so 0.2a = 0.3i. The second gives the same equation.",
          "Set a = 1.5i. Then 2.5i = 1 gives i = 0.4 and a = 0.6. Check that P(0.6, 0.4)ᵀ = (0.48 + 0.12, 0.12 + 0.28)ᵀ = (0.6, 0.4)ᵀ.",
          "Eigenvalue 1 leaves the 60% active and 40% inactive distribution unchanged. The other eigenvalue is 0.5, so the difference from the steady state halves each day.",
        ],
      },
    ],
  },
  {
    number: 4,
    title: "Gram–Schmidt, QR, and projection",
    data: "a₁ = (1, 1, 1)ᵀ, a₂ = (1, 2, 0)ᵀ\nA = [a₁ a₂], b = (3, 0, 0)ᵀ",
    parts: [
      {
        id: "4a",
        title: "Find orthonormal columns",
        marks: 6,
        prompt: "Apply Gram–Schmidt to a₁ and a₂. Show both normalizations and verify orthogonality.",
        answer: [
          "The length of a₁ is √(1² + 1² + 1²) = √3. Divide by √3 to get q₁ = (1, 1, 1)ᵀ/√3.",
          "The coefficient on q₁ is a₂ · q₁ = (1 + 2 + 0)/√3 = √3. The projection onto q₁ is √3q₁ = (1, 1, 1)ᵀ.",
          "Subtract the projected component. The remainder v₂ = (1, 2, 0)ᵀ − (1, 1, 1)ᵀ = (0, 1, −1)ᵀ is perpendicular to a₁ because 0 + 1 − 1 = 0.",
          "The remainder has length √(0² + 1² + (−1)²) = √2. Thus q₂ = (0, 1, −1)ᵀ/√2. Both q₁ and q₂ have length 1, and q₁ · q₂ = (0 + 1 − 1)/√6 = 0.",
        ],
      },
      {
        id: "4b",
        title: "Build QR and project b",
        marks: 4,
        prompt: "Find Q and R, project b onto the column space of A, and verify that the residual is perpendicular to both original columns.",
        answer: [
          "Use Q = [q₁ q₂] with the columns from 4(a). In R = QᵀA, r₁₁ = (1 + 1 + 1)/√3 = √3 and r₁₂ = (1 + 2 + 0)/√3 = √3. Also r₂₁ = (0 + 1 − 1)/√2 = 0 and r₂₂ = (0 + 2 − 0)/√2 = √2. Thus R = [[√3, √3], [0, √2]].",
          "Check QR by reading the columns. The first is √3q₁ = (1, 1, 1)ᵀ. The second is √3q₁ + √2q₂ = (1, 1, 1)ᵀ + (0, 1, −1)ᵀ = (1, 2, 0)ᵀ. These are the columns of A.",
          "The projection coefficients are b · q₁ = (3 + 0 + 0)/√3 = √3 and b · q₂ = (0 + 0 − 0)/√2 = 0. So p = √3q₁ + 0q₂ = (1, 1, 1)ᵀ.",
          "The residual is b − p = (2, −1, −1)ᵀ. Its dot products with a₁ and a₂ are 2 − 1 − 1 = 0 and 2 − 2 + 0 = 0. The residual is perpendicular to the entire column space, so p is its closest point to b.",
        ],
      },
    ],
  },
  {
    number: 5,
    title: "SVD image compression",
    data: "Image size: 100 × 200\nSingular values: 8, 5, 3, 1, 1\nTarget energy: at least 95%",
    parts: [
      {
        id: "5a",
        title: "Calculate the norm and retained energy",
        marks: 3,
        prompt: "Find the Frobenius norm and the percentage of energy retained at ranks 1, 2 and 3.",
        answer: [
          "Square the singular values to get 64, 25, 9, 1 and 1. Their sum is 100, so the Frobenius norm is √100 = 10.",
          "At rank 1 the retained squared energy is 64, so the retained share is 64/100 × 100% = 64%.",
          "At rank 2 the running total is 64 + 25 = 89, giving 89%. At rank 3 it is 89 + 9 = 98, giving 98%.",
        ],
      },
      {
        id: "5b",
        title: "Choose a rank and count storage",
        marks: 2,
        prompt: "Find the smallest rank that reaches the 95% target and compare its storage with the original value count.",
        answer: [
          "Rank 1 keeps 64% and rank 2 keeps 89%. Both fall below 95%. Rank 3 keeps 98%, so 3 is the smallest rank that meets the target.",
          "A rank-3 representation stores 100 × 3 = 300 entries from U, three singular values, and 200 × 3 = 600 entries from V. The total is 300 + 3 + 600 = 903 values.",
          "The original stores 100 × 200 = 20,000 values. Rank 3 uses 903/20,000 × 100% = 4.515% of the original value count, a reduction of 19,097 values.",
        ],
      },
    ],
  },
  {
    number: 6,
    title: "Eigenvalues and matrix properties",
    data: "A = [[2, 1, 1], [1, 2, 1], [1, 1, 2]]",
    parts: [
      {
        id: "6a",
        title: "Find the eigenspaces",
        marks: 3,
        prompt: "Use the hint λ = 1 to find two eigenvectors. Use the trace to find the remaining eigenvalue, give an eigenvector for it, and decide whether A is diagonalizable.",
        answer: [
          "Subtract I from A. All three rows of A − I are (1, 1, 1), giving the single equation x + y + z = 0.",
          "Two independent solutions are v₁ = (1, −1, 0)ᵀ and v₂ = (1, 0, −1)ᵀ. Both make the sum zero and neither is a multiple of the other, so there are two independent eigenvectors for λ = 1.",
          "The trace is 2 + 2 + 2 = 6. The eigenvalue 1 already accounts for two entries in the eigenvalue sum, so the remaining entry is 6 − 1 − 1 = 4.",
          "For v₃ = (1, 1, 1)ᵀ, each row of A sums to 4, so Av₃ = (4, 4, 4)ᵀ = 4v₃. This vector is outside the plane x + y + z = 0.",
          "The eigenvector matrix P = [[1, 1, 1], [−1, 0, 1], [0, −1, 1]] has determinant 1 − (−1) + 1 = 3. It is invertible, so A is diagonalizable with P and D = diag(1, 1, 4).",
        ],
      },
      {
        id: "6b",
        title: "Use the eigenvalues to transform A",
        marks: 2,
        prompt: "Use the eigenvalues alone to find det(A), the eigenvalues of A⁻¹, and the eigenvalues of A² − 2I.",
        answer: [
          "Multiply the eigenvalues with multiplicity: det(A) = 1 × 1 × 4 = 4. The nonzero determinant also tells us A is invertible.",
          "If Av = λv, multiply by A⁻¹ to obtain v = λA⁻¹v. The eigenvalues of A⁻¹ are the reciprocals 1, 1 and 1/4.",
          "Apply A twice to the same v to get A²v = λ²v, then subtract 2v. Thus A² − 2I has eigenvalues λ² − 2. Substitute 1, 1 and 4 to get −1, −1 and 14.",
        ],
      },
    ],
  },
];
